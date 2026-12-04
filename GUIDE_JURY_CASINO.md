# Guide pour le Jury · Défi Casino & IA (UFR mathématique et informatique - Strasbourg / CGI)

## 1. Où trouver la fonctionnalité et comment l’utiliser
La fonctionnalité **Le Salon du Mirage** est intégrée au cœur de **Namib — Compagnon de terrain** :
- **Sur l’écran d’accueil (État terrain)** : la carte **Cote de sortie IA** affiche la probabilité estimée en direct et la carte **Salon du Mirage** affiche vos jetons virtuels et votre rang (clic direct pour ouvrir le salon).
- **Dans le Cockpit** : le panneau **Cote de sortie & Kelly** visualise la répartition bayésienne *Sûr / Aléa / Critique* en temps réel, propose l’accès direct au salon et le bouton **Dés aléatoires**.
- **Dans Plus → Salon du Mirage · IA** : accès complet aux trois ateliers sur tapis vert (*Bluff & Kelly*, *Roue & Ruine*, *Arcanes IA*).
- **Dans Préparer la mission** : chaque point validé fait progresser la cote, un bouton renvoie vers la Roulette IA, et atteindre `11/11` déclenche le bonus **Quinte Flush Royale (+50 jetons)**.
- **Aucune somme d’argent réel** : uniquement des **jetons virtuels de préparation** gagnés par les bons réflexes dans l’application (suivi d’eau, repères GPS, check-in de vigilance, entraide communauté, épreuves).

---

## 2. Mécaniques Casino détournées & Originalité (Théorie des Jeux & Probabilités)
1. **Le Bluff du Mirage & Critère de Kelly (`Bluff & Kelly`)** :
   - 3 cartes face visible affichent la télémétrie réelle de Namib (météo/chaleur, réserve d’eau/hydratation, énergie du camp/QrX16) et 1 **Carte Mirage** face cachée du Croupier contient un aléa ou une opportunité.
   - Le joueur calibre sa mise (y compris via le bouton dynamique **Mise Kelly** calculant la fraction optimale anti-ruine $f^* = \frac{p \cdot b - (1 - p)}{b}$ adaptée au ratio de gain de l’action : `1.25:1` pour *Engager*, `2.5:1` pour *Contester le Mirage*) puis choisit **Engager**, **Contester le Mirage** ou **Sécuriser**.
   - Au débriefing, l’IA compare la mise du joueur à l’optimum théorique de Kelly et attribue un **bonus de précision (+10 jetons)** lorsque le risque est bien calibré, tout en expliquant le risque de *Ruine du Joueur* en cas de sur-engagement.
2. **Roue de l’Aléa & Courbe de la Ruine du Joueur (`Roue & Ruine`)** :
   - La taille des secteurs de la roue (dessinée sur `<canvas>`) évolue dynamiquement selon vos vrais paramètres Namib (eau, température, vent, checklist, camp).
   - Le simulateur **Monte-Carlo (100 trajectoires sur 5 étapes)** trace sur un second `<canvas>` 25 trajectoires de réserve face à la ligne rouge de **Ruine du Joueur (réserve à 0)** pour visualiser concrètement l’impact de la préparation.
3. **Tirage en Croix IA & Grimoire des 12 Arcanes (`Arcanes IA`)** :
   - L’IA compose un **Tirage en Croix en 3 cartes retournables en 3D** (carte par carte ou via le bouton **Tout révéler**) reflétant votre état réel : *I · Atout Actuel*, *II · Angle Mort IA* et *III · Épreuve du Croupier* adaptée à votre faille prioritaire (validée avec `+20 jetons` par jour puis réentraînement libre).
   - En dessous, les 12 Arcanes tactiques du désert affichent leur statut en direct (`ACTIF` ou `À RENFORCER`) et peuvent être forgés avec les jetons d’entraînement.

---

## 3. Composante d’Intelligence Artificielle
- **Modèle probabiliste bayésien local (`computeSurvivalOdds`)** : agrège température, humidité, vent/orage, autonomie en eau, score de vigilance, énergie camp, batterie QrX16, alerte CH2019, ancrage du camp et taux de préparation pour calculer les probabilités *Sûr / Aléa / Critique* et déterminer par analyse de sensibilité le levier n°1 d’amélioration.
- **Calibrateur de Kelly (`computeKellyStake`)** : calcule en direct l’allocation optimale anti-ruine selon l’espérance mathématique de la situation.
- **Modèle d’adversaire adaptatif du Croupier IA (`aiProfile`)** : observe les décisions du joueur (*taux de prudence*, *précision de Kelly*, *mirages contestés*) et adapte la personnalité du Croupier (*Bluffeur Audacieux*, *Piégeur Analytique*, *Croupier Bayésien Adaptatif*).
- **Relais IA serveur optionnel (`POST /api/casino/coach` dans `server.mjs`)** : lorsque `OPENAI_API_KEY` est configuré côté serveur, l’API OpenAI Responses enrichit les répliques du Croupier et l’analyse de la roue ; sans clé ou hors ligne, le moteur IA local prend le relais automatiquement.
- **Pont MCP étendu (`mcp-server.mjs`)** : nouvel outil `consulter_cotes_et_jetons` exposant les cotes et jetons à un assistant IA externe.

---

## 4. Liste des références Casino supplémentaires (Bonus)
1. **Page 404 thématisée Casino (`server.mjs`)** : toute route inconnue demandée en HTML (ex. `/roulette-introuvable`) affiche une page 404 *« Rien ne va plus — Hors tapis »* avec jetons `4-0-4`, enseignes vectorielles et retour au camp.
2. **Effets sonores Casino synthétisés (Web Audio API)** : tintement de jetons, cliquetis de roulette décélérant, retournement de carte, lancer de dés, accord de victoire et fanfare jackpot (avec bouton Muet).
3. **Mode Aléatoire (« Dés aléatoires »)** : dans le Cockpit et au Salon, lance 2 dés pour générer aléatoirement un scénario terrain réaliste.
4. **Avatars thématisés Casino & Expédition** : 5 avatars vectoriels sélectionnables (*As de Pique*, *Dame de Cœur*, *Roi de Carreau*, *Valet de Trèfle*, *Automate · Maître de Kelly*).
5. **Easter Egg « 777 · Jackpot de Survie »** : taper `777` ou `jackpot` dans l’Assistant de survie, ou cliquer 7 fois sur la boussole du logo en haut à gauche, déclenche le Jackpot `777` (`+77 jetons`).
6. **Easter Egg « Quinte Flush Royale »** : compléter les `11/11` points de *Préparer la mission* octroie un bonus unique de `+50 jetons`.
7. **Esthétique Tapis Vert & Cartes 3D sans aucun emoji** : tapis feutre émeraude, bordures dorées, jetons en pointillés, icônes SVG vectorielles sur mesure et cartes à retournement 3D CSS respectant `prefers-reduced-motion`.

---

## 5. Comment lancer le projet
- **Dépôt Git public** : https://github.com/majdoubimarame01-source/Nuit-de-l-info-2026
- **Prérequis** : **Node.js 20+**

```powershell
npm install
npm start
```
Puis ouvrir **http://127.0.0.1:4173** dans le navigateur.

- *(Optionnel — IA distante OpenAI)* :
  ```powershell
  $env:OPENAI_API_KEY = "votre-cle"
  node server.mjs
  ```
- *(Optionnel — Serveur MCP)* : `npm run mcp`
- *(Pour tester la page 404 Casino)* : ouvrir **http://127.0.0.1:4173/roulette-introuvable**
