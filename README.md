# Namib · compagnon de terrain et serveur MCP

Namib relie son cockpit, son parcours et la Table du Croupier IA à un assistant MCP. Trois outils lisent l’application ; un quatrième peut proposer un scénario que la personne confirme dans l’interface.

## Installer et connecter un client MCP

Prérequis : Node.js 20 ou plus récent.

```powershell
npm install
```

### Codex

Depuis le dossier du projet, ajoute le serveur stdio à Codex :

```powershell
codex mcp add namib -- node "C:/chemin/vers/Nuit-de-l-info-2026-main/mcp-server.mjs"
codex mcp list
```

Recharge la connexion MCP dans Codex après l’ajout. Sur la machine du projet, le serveur est déjà enregistré sous `namib`.

### Autres clients MCP locaux

Configure `node` avec le chemin absolu vers `mcp-server.mjs`, par exemple :

```json
{
  "mcpServers": {
    "namib": {
      "command": "node",
      "args": ["C:/chemin/vers/Nuit-de-l-info-2026-main/mcp-server.mjs"]
    }
  }
}
```

Le client démarre le serveur MCP en **stdio** ; celui-ci sert aussi le site sur `http://127.0.0.1:4173`. Ouvre cette adresse dans le navigateur, puis va dans **Plus → Connecter une IA · MCP** et active le partage pour cet onglet. Ne démarre pas en parallèle `node server.mjs` sur le même port. Si 4173 est déjà pris, arrête l’autre serveur ou définis `$env:PORT = "4174"` dans PowerShell avant le démarrage.

## Outils disponibles

- `consulter_tableau_de_bord` : vigilance, recommandation, eau, météo estimée et état simulé du camp.
- `consulter_parcours_et_reperes` : suivi, distance approximative, nombre de parcours et comptes de repères.
- `consulter_cotes_et_jetons` : cotes estimées et statistiques de jetons virtuels du Croupier IA.
- `proposer_scenario_de_vigilance` : propose `normal`, `fatigue`, `dehydration` ou `heat` ; attend une confirmation dans l’interface et expire après une minute.

## Partage et sécurité

Le partage est désactivé par défaut et limité à l’onglet qui l’autorise. Il s’arrête avec le serveur ou le partage. Le serveur écoute uniquement sur `127.0.0.1`. Les outils ne reçoivent ni coordonnées GPS, ni messages, ni contacts d’urgence, ni publications, ni noms de parcours. Le seul outil d’action propose un scénario dans une liste fermée et attend l’accord de la personne.

La météo peut venir du cache ; vigilance, hydratation et certains équipements sont simulés. MCP n’envoie pas d’alerte et ne contacte pas les secours.

## Vérifications

```powershell
npm run test:mcp
node qa/run-qa.mjs --all
```

## Démarrer le site sans MCP

```powershell
npm start
```
