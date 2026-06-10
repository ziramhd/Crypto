# 🌐 CryptoSphere - Plateforme Crypto Sécurisée

Bienvenue sur **CryptoSphere**, votre hub moderne de veille, d'analyse de marché réelle, d'apprentissage et de sécurité contre les arnaques de la finance décentralisée.

Ce projet a été développé en utilisant **React**, **Vite**, **TypeScript** et **Tailwind CSS**.

---

## ⚠️ Pourquoi double-cliquer sur `index.html` affiche une page vide ?

Les applications web modernes basées sur des frameworks comme **React** et des outils de développement comme **Vite** utilisent des modules JavaScript natifs (`ES Modules`). 
Pour des raisons de sécurité, les navigateurs internet récents bloquent le chargement de ces modules s'ils sont ouverts directement depuis un dossier local (protocole `file://`).

Pour faire fonctionner l'application sur votre ordinateur, vous devez simplement démarrer un petit serveur local à l'aide de **Node.js** en suivant les étapes très simples ci-dessous.

---

## 🛠️ Comment lancer l'application sur votre machine (en 2 minutes !)

### Étape 1 : Installer Node.js (si ce n'est pas déjà fait)
Pour exécuter l'application, vous avez besoin de **Node.js** (qui inclut `npm`).
* Téléchargez et installez la version recommandée (LTS) depuis le site officiel : [https://nodejs.org](https://nodejs.org)

### Étape 2 : Extraire le fichier ZIP
1. Extrayez l'intégralité de l'archive ZIP téléchargée dans un dossier de votre choix sur votre ordinateur.
2. Ouvrez une invite de commande ou votre terminal habituel (sur Windows : tapez `cmd` ou lancez *PowerShell* ; sur macOS/Linux : ouvrez le *Terminal*).
3. Naviguez vers le dossier extrait à l'aide de la commande `cd` :
   ```bash
   cd /chemin/vers/votre/dossier/CryptoSphere
   ```

### Étape 3 : Installer les dépendances
Exécutez la commande suivante dans votre terminal pour installer automatiquement toutes les dépendances requises (React, Lucide, Tailwind, etc.) :
```bash
npm install
```

### Étape 4 : Lancer l'application
Démarrez le serveur de développement local avec la commande suivante :
```bash
npm run dev
```

Une fois lancée, la console vous donnera un lien local (généralement **`http://localhost:3000`** ou **`http://localhost:5173`**). Copiez et collez ce lien dans votre navigateur préféré pour explorer **CryptoSphere** !

---

## 🏗️ Compiler pour la mise en production (facultatif)

Si vous souhaitez héberger ce site sur un serveur web en ligne (par exemple Netlify, Vercel ou votre hébergeur privé), lancez :
```bash
npm run build
```
Cette commande va générer un dossier autonome nommé **`dist/`** contenant tout le code HTML, CSS et JavaScript optimisé de manière ultra-rapide. Il vous suffira de copier le contenu de ce dossier `dist/` sur votre hébergeur.

---

## 🎨 Fonctionnalités incluses

* 📊 **Calculateur et Suivi de Portefeuille interactif** avec indicateurs réels.
* 🌗 **Mode Sombre / Mode Clair interactif** mémorisé automatiquement dans votre navigateur.
* 📈 **Marché en Temps Réel** alimenté par l'API officielle de Binance (avec fallback intelligent en cas de coupure réseau).
* 🛡️ **Scanner de Menaces et d'Arnaques** avec analyse heuristique de contrats intelligents et détection de faux domaines suspectés.
* 🎓 **Académie Interactive** avec un catalogue de cours théoriques intégrés.
* 💬 **Forum Communautaire Cypherpunk** complet pour poser des questions ou débattre de la DeFi.
