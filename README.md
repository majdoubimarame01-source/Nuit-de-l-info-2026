# Namib — Compagnon de terrain · Casino IA & Serveur MCP

Application PWA hors ligne pour l’expédition et la gestion du risque en milieu désertique (Nuit de l’Info 2026), intégrant directement deux défis au cœur du projet principal :

1. **Défi CGI — All in sur l’expérience utilisateur (*Le Salon du Mirage*)** : détournement ludique et pédagogique du casino (`0 €` réel) combinant **Critère de Kelly**, **Ruine du Joueur** (Monte-Carlo 100 trajectoires), **Bluff d’asymétrie**, **Tirage en croix 3 cartes & 12 Arcanes TCG**, **Croupier IA adaptatif**, plus **7 bonus Casino** (page 404 vectorielle `/roulette-introuvable`, sons Web Audio, Dés aléatoires, 5 avatars, Easter Eggs `777` et `Quinte Flush Royale`). Voir le guide jury complet : [GUIDE_JURY_CASINO.md](./GUIDE_JURY_CASINO.md).
2. **Défi Campus Saint Denis — IA qu’à demander (*Serveur MCP*)** : serveur **Model Context Protocol (MCP)** branché en temps réel sur l’application via **deux transports** :
   - **Transport HTTP Streamable (`/mcp`)** intégré au serveur web (`npm start`) — prêt pour les clients MCP HTTP et le déploiement en ligne.
   - **Transport stdio** (`npm run mcp`) — prêt pour Claude Desktop, Cursor, Codex ou tout client MCP local.

Dépôt Git public : **https://github.com/majdoubimarame01-source/Nuit-de-l-info-2026**

---

## Démarrage rapide

Prérequis : **Node.js 20+**

```powershell
npm install
npm start
```

1. Ouvre **http://127.0.0.1:4173** dans ton navigateur.
2. Va dans **Plus → Connecter une IA · MCP** et clique sur **Autoriser le partage MCP pour cet onglet**.
3. Connecte ton client IA via l’une des deux options ci-dessous.

---

## Option A · Transport HTTP Streamable (`/mcp`) (Local ou En ligne)

Lorsque `npm start` tourne, l’endpoint MCP HTTP est actif sur :
- Local : **`http://127.0.0.1:4173/mcp`**

Exemple de configuration client MCP HTTP (Cursor / Claude / client HTTP) :

```json
{
  "mcpServers": {
    "namib-http": {
      "url": "http://127.0.0.1:4173/mcp"
    }
  }
}
```

### Déploiement en ligne sécurisé (`MCP_API_TOKEN`)
Pour exposer le serveur en ligne (Render, Railway, Fly.io, VPS) tout en protégeant `/mcp` :

```powershell
$env:HOST = "0.0.0.0"
$env:PORT = "4173"
$env:MCP_API_TOKEN = "votre-jeton-secret"
npm start
```

Le endpoint `/mcp` exige alors l’en-tête HTTP `Authorization: Bearer votre-jeton-secret` (sinon `401 Unauthorized`).

---

## Option B · Transport stdio local

### Codex CLI
```powershell
codex mcp add namib -- node "C:/chemin/vers/Nuit-de-l-info-2026-main/mcp-server.mjs"
codex mcp list
```

### Claude Desktop / Cursor / Clients stdio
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

*(En mode stdio, `mcp-server.mjs` lance aussi le site web sur `http://127.0.0.1:4173`. Ne lance pas `npm start` en parallèle sur le même port, ou change `$env:PORT = "4174"`.)*

---

## Capacités exposées par le serveur MCP

### Outils (4 tools)
1. `consulter_tableau_de_bord` *(lecture)* : score de vigilance, mode (`EXPERT` / `ESSENTIEL` / `SURVIE`), recommandation prioritaire, réserve d’eau, météo estimée et état simulé du camp (énergie, QrX16, CH2019).
2. `consulter_parcours_et_reperes` *(lecture)* : état de l’enregistrement GPS, distance approximative, nombre de parcours enregistrés et compteurs de repères (eau, danger, camp). **Aucune coordonnée GPS ni nom de parcours n’est exposé.**
3. `consulter_cotes_et_jetons` *(lecture)* : cotes bayésiennes de survie en direct, jetons virtuels de préparation (0 € réel) et statistiques du Salon du Mirage.
4. `proposer_scenario_de_vigilance` *(action contrôlée)* : propose un scénario issu d’une liste fermée (`normal`, `fatigue`, `dehydration`, `heat`). **Le site affiche une alerte de confirmation humaine et attend le clic de l’utilisateur (expiration 60 s).**

### Ressources & Prompts MCP
- **Ressources** :
  - `namib://protocole/securite` : charte de cloisonnement et règles de confidentialité.
  - `namib://salon-mirage/methode-kelly` : détail mathématique du calcul bayésien et du critère de Kelly.
- **Prompts** :
  - `audit-expedition-namib` : audit complet multi-outils de l’expédition.
  - `defi-croupier-kelly` : analyse de marge de sécurité façon Croupier IA + proposition de stress-test confirmé par l’utilisateur.

### Exemples de questions à poser à l’IA
- *« Fais un audit complet de mon expédition Namib : ai-je assez d’eau et quelle est ma cote de sortie ? »*
- *« Combien de repères d’eau et de danger ai-je posés sur mon parcours ? »*
- *« Joue le Croupier IA du Salon du Mirage, évalue ma cote Kelly et lance un test de chaleur (`heat`) si je confirme. »* *(L’IA propose le scénario et attend votre clic « Appliquer le scénario » dans le navigateur.)*

---

## Mode de restitution & test rapide (Jury)

1. Démarrer l’application et le serveur MCP HTTP en un seul appel :
   ```powershell
   npm install
   npm start
   ```
2. Ouvrir **http://127.0.0.1:4173**, aller dans **Plus → Connecter une IA · MCP** et cliquer sur **Autoriser le partage MCP pour cet onglet**.
3. Vérifier immédiatement les outils exposés en HTTP (`tools/list`) :
   ```powershell
   node -e "fetch('http://127.0.0.1:4173/mcp',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json, text/event-stream'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/list'})}).then(r=>r.text()).then(console.log)"
   ```
4. **Déploiement en ligne** (Render, Railway, Fly.io ou VPS Node 20+) : utiliser `npm start` comme commande de démarrage avec `HOST=0.0.0.0`, `PORT=4173` (ou le port imposé par l’hébergeur) et `MCP_API_TOKEN=<jeton-secret>` pour obtenir une URL publique `https://<votre-app>/mcp`.
5. Voir aussi [GUIDE_JURY_CASINO.md](./GUIDE_JURY_CASINO.md) pour le défi *Le Salon du Mirage* (critère de Kelly, Ruine du Joueur, Arcanes IA).

---

## Architecture de sécurité (Anti-abus & Anti-injection)
- **Opt-in par onglet** : le partage MCP est désactivé par défaut et disparaît à la fermeture de l’onglet ou du serveur.
- **Filtrage par liste blanche côté serveur** (`makeMcpSnapshot` dans `server.mjs`) : les coordonnées GPS, messages privés, contacts SOS, publications et textes libres sont systématiquement exclus pour prévenir toute fuite ou injection de prompt.
- **Validation stricte des entrées (Zod)** : liste fermée pour `proposer_scenario_de_vigilance`.
- **Confirmation humaine obligatoire** : aucune modification d’état sans validation explicite dans l’interface (`#mcpApprovalCard`), avec expiration automatique au bout de 60 s.
- **Protection HTTP** : validation d’`Origin` contre les requêtes cross-site non autorisées et authentification Bearer à temps constant (`crypto.timingSafeEqual`) via `MCP_API_TOKEN`.

---

## Vérifications automatisées

```powershell
npm run test:mcp
node qa/run-qa.mjs --all
```
