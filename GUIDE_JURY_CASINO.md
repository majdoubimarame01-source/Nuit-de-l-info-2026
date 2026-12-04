# Guide pour le Jury · Défi Casino & IA (UFR mathématique et informatique - Strasbourg / CGI)

## 1. Où trouver la fonctionnalité et comment l’utiliser
La fonctionnalité **Table du Croupier IA** est intégrée au cœur de **Namib — Compagnon de terrain** :
- **Sur l’écran d’accueil (État terrain)** : la carte **Cote de sortie IA** affiche la probabilité estimée en direct et la carte **♠ Salon Croupier IA** affiche vos jetons virtuels et votre rang (clic direct pour ouvrir le salon).
- **Dans le Cockpit** : le panneau **♠ Cote de sortie & Croupier IA** visualise la répartition bayésienne *Sûr / Aléa / Critique* en temps réel, propose le levier d’action prioritaire, un bouton d’accès au salon et le bouton **Dés aléatoires** (`🎲`).
- **Dans Plus → Table du Croupier IA** : accès complet aux trois ateliers sur tapis vert (`♠ Duel de Bluff IA`, `🎡 Roue de l’Aléa`, `🃏 Cartes Tactiques`).
- **Dans Préparer la mission** : chaque point validé fait progresser la cote, un bouton renvoie vers la Roulette IA, et atteindre `11/11` déclenche le bonus **Quinte Flush Royale (+50 jetons)**.
- **Aucune somme d’argent réel** : uniquement des **jetons virtuels de préparation** gagnés par les bons réflexes dans l’application (suivi d’eau, repères GPS, check-in de vigilance, entraide communauté, défis).

---

## 2. Mécaniques Casino détournées & Valeur ajoutée
1. **Duel de Bluff & Poker décisionnel (`♠ Duel de Bluff IA`)** :
   - 3 cartes face visible affichent la télémétrie réelle de Namib (météo/chaleur, réserve d’eau/hydratation, énergie du camp/QrX16) et 1 carte face cachée du Croupier contient un aléa ou une opportunité.
   - Le joueur mise des jetons virtuels et choisit **Suivre**, **Tu bluffes !** (démasquer un excès d’optimisme ou une fausse panique) ou **Se coucher (Prudence)**.
   - **Valeur ajoutée** : entraîne le jugement terrain face aux biais cognitifs (excès de confiance sous forte chaleur ou panique injustifiée) et permet d’appliquer directement le bon réflexe dans Namib (boire 250 ml, déclencher la veille CH2019, journaliser).
2. **Roue de l’Aléa pondérée & Simulation Monte-Carlo (`🎡 Roue de l’Aléa`)** :
   - La taille des secteurs de la roue (dessinée sur `<canvas>`) évolue dynamiquement selon vos vrais paramètres Namib (eau, température, vent, checklist, camp).
   - Le joueur peut parier sur la zone prédite, lancer la roue ou exécuter **100 simulations Monte-Carlo**, puis basculer l’aléa tiré dans le Cockpit pour tester les modes de sécurité.
   - **Valeur ajoutée** : rend immédiatement lisible et intuitive la notion de probabilité composée de risque.
3. **Cartes Tactiques (TCG de survie) & Carte Mystère adaptative (`🃏 Cartes Tactiques`)** :
   - 12 cartes à collectionner (`♠ ♥ ♦ ♣`, raretés *Commune*, *Rare*, *As du Désert*) dont le statut (`✅ ACTIF` ou `⚠️ À RENFORCER`) réagit en direct à l’état réel de Namib.
   - Une **Carte Mystère du Jour** générée dynamiquement selon le point le plus fragile de l’utilisateur.

---

## 3. Composante d’Intelligence Artificielle
- **Modèle probabiliste bayésien / logistique local (`computeSurvivalOdds`)** : agrège température, humidité, vent/orage, autonomie en eau, score de vigilance, énergie camp, batterie QrX16, alerte CH2019, ancrage du camp et taux de préparation pour calculer les probabilités *Sûr / Aléa / Critique* et déterminer par analyse de sensibilité le levier n°1 d’amélioration.
- **Modèle d’adversaire adaptatif du Croupier IA (`aiProfile`)** : observe les décisions du joueur (*taux de prudence*, *taux d’agressivité*, *bluffs démasqués*) et adapte la personnalité du Croupier (*Bluffeur Audacieux*, *Piégeur Analytique*, *Croupier Bayésien Adaptatif*) ainsi que sa fréquence de bluff.
- **Ciblage adaptatif du Deck & Carte Mystère** : identifie automatiquement la faille prioritaire du profil (camp manquant, autonomie hydrique courte, surchauffe, faune venimeuse) pour composer le défi du jour.
- **Relais IA serveur optionnel (`POST /api/casino/coach` dans `server.mjs`)** : lorsque `OPENAI_API_KEY` est configuré côté serveur, l’API OpenAI Responses enrichit les répliques du Croupier et l’analyse de la roue ; sans clé ou hors ligne, le moteur IA local prend le relais de façon transparente.
- **Pont MCP étendu (`mcp-server.mjs`)** : nouvel outil `consulter_cotes_et_jetons` exposant de façon sécurisée les cotes et jetons à un assistant IA externe.

---

## 4. Liste des références Casino supplémentaires (Bonus)
1. **Page 404 thématisée Casino (`server.mjs`)** : toute route inconnue demandée en HTML (ex. `/jackpot` ou `/introuvable`) affiche une page 404 *"Rien ne va plus — Hors tapis"* avec jetons `4-0-4`, enseignes `♠ ♥ ♦ ♣` et retour au camp.
2. **Effets sonores Casino synthétisés (Web Audio API)** : tintement de jetons, cliquetis de roulette décélérant, retournement de carte, lancer de dés, accord de victoire et fanfare jackpot (avec bouton Muet `🔊/🔇`).
3. **Mode Aléatoire (« Dés de Terrain » `🎲`)** : dans le Cockpit et à la table de bluff, lance 2 dés pour générer aléatoirement un scénario réaliste (chaleur/serpent, déshydratation/orage, fatigue/panne ou retour nominal).
4. **Avatars thématisés Casino & Expédition** : 5 avatars sélectionnables (*As de Pique · Éclaireur*, *Dame de Cœur · Hydratation*, *Roi de Carreau · Stratège*, *Valet de Trèfle · Pisteur*, *Joker · Maître du Bluff*).
5. **Easter Egg « 777 · Jackpot de Survie »** : taper `777` ou `jackpot` dans l’Assistant de survie, ou cliquer 7 fois sur la boussole du logo en haut à gauche, déclenche le Jackpot `777` (`+77 jetons`).
6. **Easter Egg « Quinte Flush Royale »** : compléter les `11/11` points de *Préparer la mission* octroie un bonus unique de `+50 jetons`.
7. **Esthétique Tapis Vert & Cartes 3D** : tapis feutre émeraude, bordures dorées, jetons en pointillés, cartes à retournement 3D CSS (`perspective` + `rotateY(180deg)`), respectant le mode plein soleil et `prefers-reduced-motion`.

---

## 5. Comment lancer le projet
Prérequis : **Node.js 20+**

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
