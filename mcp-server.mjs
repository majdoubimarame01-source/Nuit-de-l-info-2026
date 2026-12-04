import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";
import { createAppServer, createMcpBridge } from "./server.mjs";

const SCENARIOS = ["normal", "fatigue", "dehydration", "heat"];
const SCENARIO_LABELS = {
  normal: "Situation normale",
  fatigue: "Fatigue extrême simulée",
  dehydration: "Déshydratation simulée",
  heat: "Température critique simulée"
};

function textResult(value) {
  return { content: [{ type: "text", text: JSON.stringify(value, null, 2) }] };
}

function createNamibMcpServer(bridge) {
  const server = new McpServer(
    { name: "namib-compagnon-de-terrain", version: "1.0.0" },
    { instructions: "Namib fournit des résumés locaux de terrain. Les indicateurs de vigilance, d’eau, de météo et d’équipement peuvent être simulés ou périmés. Ils ne remplacent pas une observation ni les secours. L’action de scénario exige toujours une confirmation explicite dans l’interface Namib." }
  );

  server.registerTool(
    "consulter_tableau_de_bord",
    { description: "Lire les indicateurs actuels du cockpit Namib : score de vigilance, recommandation, réserve d’eau, estimation météo et état simulé du camp. Nécessite que l’utilisateur ait activé le partage MCP dans l’onglet Namib.", inputSchema: z.object({}) },
    async () => textResult(bridge.getSnapshot())
  );

  server.registerTool(
    "consulter_parcours_et_reperes",
    { description: "Consulter l’activité du parcours Namib : enregistrement en cours, distance approximative, nombre de parcours conservés et comptes de repères d’eau, de danger et de camp. Les coordonnées GPS et les noms des parcours ne sont jamais exposés.", inputSchema: z.object({}) },
    async () => {
      const state = bridge.getSnapshot();
      return textResult({ capturedAt: state.capturedAt, track: state.track });
    }
  );

  server.registerTool(
    "consulter_cotes_et_jetons",
    { description: "Lire les cotes probabilistes de survie, les jetons virtuels de préparation (sans argent réel) et les statistiques du Croupier IA dans Namib.", inputSchema: z.object({}) },
    async () => {
      const state = bridge.getSnapshot();
      return textResult({ capturedAt: state.capturedAt, vigilance: state.vigilance, casino: state.casino || null });
    }
  );

  server.registerTool(
    "proposer_scenario_de_vigilance",
    {
      description: "Demander à Namib d’appliquer un scénario de démonstration. Le site affiche une confirmation et attend le choix de l’utilisateur ; aucune donnée n’est modifiée avant son accord. Ces scénarios ne décrivent pas une urgence réelle.",
      inputSchema: z.object({
        scenario: z.enum(SCENARIOS).describe("normal pour rétablir le scénario nominal, fatigue, dehydration ou heat pour une simulation de vigilance")
      })
    },
    async ({ scenario }) => {
      const decision = await bridge.requestScenario(scenario);
      if (!decision.accepted) return textResult({ applied: false, message: decision.reason || "Demande refusée dans Namib ; aucun scénario n’a été modifié." });
      return textResult({ applied: true, scenario: SCENARIO_LABELS[scenario], message: "L’utilisateur a confirmé et le scénario a été appliqué dans Namib." });
    }
  );

  return server;
}

async function main() {
  const bridge = createMcpBridge();
  const webServer = createAppServer({ mcpBridge: bridge });
  const parsedPort = Number(process.env.PORT || 4173);
  const port = Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort < 65536 ? parsedPort : 4173;
  await new Promise((resolve, reject) => {
    webServer.once("error", reject);
    webServer.listen(port, "127.0.0.1", resolve);
  });
  process.stderr.write("Namib est servi sur http://127.0.0.1:" + port + " · partage MCP désactivé par défaut.\n");
  process.stdin.once("end", () => webServer.close());
  serveStdio(() => createNamibMcpServer(bridge), { onerror: (error) => process.stderr.write("MCP · " + error.message + "\n") });
}

main().catch((error) => {
  process.stderr.write("Namib MCP · " + error.message + "\n");
  process.exitCode = 1;
});
