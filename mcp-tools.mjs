import { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";

export const SCENARIOS = ["normal", "fatigue", "dehydration", "heat"];
export const SCENARIO_LABELS = {
  normal: "Situation normale",
  fatigue: "Fatigue extrême simulée",
  dehydration: "Déshydratation simulée",
  heat: "Température critique simulée"
};

function textResult(value) {
  return { content: [{ type: "text", text: JSON.stringify(value, null, 2) }] };
}

export function createNamibMcpServer(bridge) {
  const server = new McpServer(
    { name: "namib-compagnon-de-terrain", version: "1.1.0" },
    {
      instructions:
        "Namib fournit des résumés locaux de terrain (cockpit de survie, parcours, cotes bayésiennes et Salon du Mirage). Les indicateurs de vigilance, d’eau, de météo et d’équipement peuvent être simulés ou périmés. Ils ne remplacent pas une observation ni les secours. L’action de scénario exige toujours une confirmation explicite dans l’interface Namib."
    }
  );

  server.registerTool(
    "consulter_tableau_de_bord",
    {
      title: "Consulter le tableau de bord Namib",
      description:
        "Lire les indicateurs actuels du cockpit Namib : score de vigilance, recommandation, réserve d’eau, estimation météo et état simulé du camp. Nécessite que l’utilisateur ait activé le partage MCP dans l’onglet Namib.",
      inputSchema: z.object({}),
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true }
    },
    async () => textResult(bridge.getSnapshot())
  );

  server.registerTool(
    "consulter_parcours_et_reperes",
    {
      title: "Consulter les parcours et repères",
      description:
        "Consulter l’activité du parcours Namib : enregistrement en cours, distance approximative, nombre de parcours conservés et comptes de repères d’eau, de danger et de camp. Les coordonnées GPS et les noms des parcours ne sont jamais exposés.",
      inputSchema: z.object({}),
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true }
    },
    async () => {
      const state = bridge.getSnapshot();
      return textResult({ capturedAt: state.capturedAt, track: state.track });
    }
  );

  server.registerTool(
    "consulter_cotes_et_jetons",
    {
      title: "Consulter les cotes IA et jetons du Salon du Mirage",
      description:
        "Lire les cotes probabilistes bayésiennes de survie, les jetons virtuels de préparation (0 euro réel), les arcanes débloqués et les statistiques du Croupier IA dans Namib.",
      inputSchema: z.object({}),
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true }
    },
    async () => {
      const state = bridge.getSnapshot();
      return textResult({ capturedAt: state.capturedAt, vigilance: state.vigilance, casino: state.casino || null });
    }
  );

  server.registerTool(
    "proposer_scenario_de_vigilance",
    {
      title: "Proposer un scénario de vigilance (confirmation requise)",
      description:
        "Demander à Namib d’appliquer un scénario de démonstration. Le site affiche une bannière de confirmation et attend le choix explicite de l’utilisateur ; aucune donnée n’est modifiée avant son accord. Ces scénarios ne décrivent pas une urgence réelle.",
      inputSchema: z.object({
        scenario: z
          .enum(SCENARIOS)
          .describe("normal pour rétablir le scénario nominal, fatigue, dehydration ou heat pour une simulation de vigilance")
      }),
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false }
    },
    async ({ scenario }) => {
      const decision = await bridge.requestScenario(scenario);
      if (!decision.accepted) {
        return textResult({
          applied: false,
          message: decision.reason || "Demande refusée dans Namib ; aucun scénario n’a été modifié."
        });
      }
      return textResult({
        applied: true,
        scenario: SCENARIO_LABELS[scenario],
        message: "L’utilisateur a confirmé et le scénario a été appliqué dans Namib."
      });
    }
  );

  server.registerResource(
    "protocole-securite-mcp",
    "namib://protocole/securite",
    {
      title: "Charte de sécurité et confidentialité MCP Namib",
      description: "Règles de cloisonnement, données filtrées et confirmation humaine avant action.",
      mimeType: "text/plain"
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/plain",
          text: [
            "NAMIB MCP · CHARTE DE SÉCURITÉ",
            "1. Partage opt-in par défaut : aucun indicateur n’est lisible sans activation explicite dans l’onglet Namib.",
            "2. Liste blanche stricte : coordonnées GPS, messages privés, contacts d’urgence, publications du forum et noms de parcours sont filtrés côté serveur.",
            "3. Action bornée : seul proposer_scenario_de_vigilance (enum fermé : normal, fatigue, dehydration, heat) peut modifier l’interface, après validation humaine explicite sous 60 secondes.",
            "4. Aucune action critique réelle : MCP ne déclenche jamais d’alerte SOS, d’appel ou d’envoi radio réel."
          ].join("\n")
        }
      ]
    })
  );

  server.registerResource(
    "methode-kelly-salon-mirage",
    "namib://salon-mirage/methode-kelly",
    {
      title: "Modèle probabiliste & Critère de Kelly du Salon du Mirage",
      description: "Explication du calcul de cote bayésienne et de l’allocation anti-ruine.",
      mimeType: "text/plain"
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/plain",
          text: [
            "SALON DU MIRAGE · MODÈLE MATHÉMATIQUE",
            "- Cote de survie : estime P(sûr), P(aléa) et P(critique) à partir de la température, l’humidité, le vent, l’autonomie en eau, le score de vigilance, l’énergie camp, QrX16 et l’ancrage du camp.",
            "- Critère de Kelly : f* = max(0, (p * b - (1 - p)) / b) avec b = 1.25. Permet d’éviter la Ruine du Joueur lors d’engagements risqués.",
            "- Aucun argent réel : uniquement des jetons virtuels de préparation."
          ].join("\n")
        }
      ]
    })
  );

  server.registerPrompt(
    "audit-expedition-namib",
    {
      title: "Audit complet de l’expédition Namib",
      description: "Demande à l’assistant IA de lire le cockpit, le parcours et les cotes puis de formuler un bilan prudent."
    },
    () => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: "Appelle consulter_tableau_de_bord, consulter_parcours_et_reperes et consulter_cotes_et_jetons, puis résume l’état actuel de l’expédition Namib, le niveau de risque et les actions prioritaires sans rien inventer."
          }
        }
      ]
    })
  );

  server.registerPrompt(
    "defi-croupier-kelly",
    {
      title: "Défi du Croupier IA & Stress-Test",
      description: "Analyse les cotes du Salon du Mirage et propose un scénario de démonstration à tester dans Namib."
    },
    () => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: "Consulte consulter_cotes_et_jetons et consulter_tableau_de_bord. Évalue la marge de sécurité façon Croupier IA (critère de Kelly) et demande à l’utilisateur s’il souhaite lancer un test de résistance via proposer_scenario_de_vigilance."
          }
        }
      ]
    })
  );

  return server;
}
