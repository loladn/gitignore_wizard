# 🧰 Dev Toolkit

<div align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**Outils essentiels pour développeurs • Essential developer tools**

[English](#english) | [Français](#français)

</div>

---

## English

### 🎯 What is Dev Toolkit?

**Dev Toolkit** is a modern, privacy-focused web application that provides essential developer tools, all running 100% locally in your browser. No data ever leaves your machine!

#### 🛠️ Available Tools

**1. 📄 GitIgnore Wizard**
- Automatically generate `.gitignore` files by analyzing your project folder
- Detects 30+ programming languages, frameworks, and tools
- Smart template combination with deduplication
- One-click copy or download

**2. 🐍 Requirements.txt Generator**
- Analyze Python projects to extract dependencies
- Automatically filters out Python standard library modules
- Generates clean `requirements.txt` files
- Perfect for Python projects without existing requirements

#### ✨ Key Features

- 🔒 **100% Local & Private**: All analysis happens in your browser - zero server uploads
- 🎨 **Modern Dark UI**: Beautiful glassmorphism effects with smooth animations
- ⚡ **Lightning Fast**: Built with React + Vite for optimal performance
- 🌍 **Bilingual Interface**: Full support for English and French
- 📋 **Easy Export**: Copy to clipboard or download with one click

### 🚀 Installation

#### Prerequisites

- Node.js 18+ and npm

#### Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/gitignore_wizard.git
cd gitignore_wizard

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

#### Build for Production

```bash
npm run build
npm run preview
```

### 📖 Usage

#### GitIgnore Wizard

1. Click the **GitIgnore Wizard** tab
2. Select or drag-drop your project folder
3. Wait for automatic technology detection
4. Review detected technologies and generated `.gitignore`
5. Copy or download the result

**Supported Technologies**: JavaScript, TypeScript, Python, Java, C/C++, C#, Go, Rust, Ruby, PHP, Swift, Kotlin, Dart, React, Vue.js, Angular, Next.js, Django, Flask, Node.js, Vite, VS Code, and more!

#### Requirements.txt Generator

1. Click the **Requirements.txt Gen** tab
2. Select your Python project folder
3. The tool will scan all `.py` files for imports
4. Standard library modules are automatically filtered out
5. Copy or download the generated `requirements.txt`

**How it works**: Uses regex to extract `import` and `from ... import` statements, then filters against a comprehensive list of Python 3.x standard library modules.

### 🏗️ Architecture

```
gitignore_wizard/
├── src/
│   ├── components/
│   │   ├── Header.jsx              # App header
│   │   ├── GitIgnoreWizard.jsx     # .gitignore generator tool
│   │   ├── RequirementsGenerator.jsx # requirements.txt tool
│   │   ├── DropZone.jsx            # Folder selection UI
│   │   └── ResultsDisplay.jsx      # Results & actions
│   ├── utils/
│   │   ├── fileAnalyzer.js         # File analysis logic
│   │   ├── gitignoreTemplates.js   # .gitignore templates
│   │   ├── pythonAnalyzer.js       # Python import extraction
│   │   └── pythonStdlib.js         # Python stdlib reference
│   ├── App.jsx                     # Main app with tabs
│   ├── App.css                     # Styles & animations
│   └── main.jsx                    # Entry point
├── tailwind.config.js              # Tailwind configuration
└── vite.config.js                  # Vite configuration
```

### 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new tools or features
- Add support for more technologies
- Improve translations
- Enhance UI/UX

### 📄 License

MIT License - feel free to use this in your own projects!

### 🏷️ Tags

`#react` `#tooling` `#git` `#python` `#developer-experience` `#vite` `#tailwindcss` `#privacy` `#open-source`

---

## Français

### 🎯 Qu'est-ce que Dev Toolkit ?

**Dev Toolkit** est une application web moderne et respectueuse de la confidentialité qui fournit des outils essentiels pour développeurs, tous fonctionnant 100% localement dans votre navigateur. Aucune donnée ne quitte jamais votre machine !

#### 🛠️ Outils Disponibles

**1. 📄 GitIgnore Wizard**
- Génère automatiquement des fichiers `.gitignore` en analysant votre dossier de projet
- Détecte plus de 30 langages, frameworks et outils
- Combinaison intelligente de templates avec déduplication
- Copie ou téléchargement en un clic

**2. 🐍 Générateur Requirements.txt**
- Analyse les projets Python pour extraire les dépendances
- Filtre automatiquement les modules de la bibliothèque standard Python
- Génère des fichiers `requirements.txt` propres
- Parfait pour les projets Python sans requirements existants

#### ✨ Fonctionnalités Principales

- 🔒 **100% Local et Privé**: Toute l'analyse se fait dans votre navigateur - zéro upload serveur
- 🎨 **Interface Sombre Moderne**: Beaux effets de glassmorphisme avec animations fluides
- ⚡ **Ultra Rapide**: Construit avec React + Vite pour des performances optimales
- 🌍 **Interface Bilingue**: Support complet en français et anglais
- 📋 **Export Facile**: Copie dans le presse-papiers ou téléchargement en un clic

### 🚀 Installation

#### Prérequis

- Node.js 18+ et npm

#### Démarrage Rapide

```bash
# Cloner le dépôt
git clone https://github.com/yourusername/gitignore_wizard.git
cd gitignore_wizard

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

L'application sera disponible sur `http://localhost:5173`

#### Build pour Production

```bash
npm run build
npm run preview
```

### 📖 Utilisation

#### GitIgnore Wizard

1. Cliquez sur l'onglet **GitIgnore Wizard**
2. Sélectionnez ou glissez-déposez votre dossier de projet
3. Attendez la détection automatique des technologies
4. Examinez les technologies détectées et le `.gitignore` généré
5. Copiez ou téléchargez le résultat

**Technologies supportées**: JavaScript, TypeScript, Python, Java, C/C++, C#, Go, Rust, Ruby, PHP, Swift, Kotlin, Dart, React, Vue.js, Angular, Next.js, Django, Flask, Node.js, Vite, VS Code, et plus encore!

#### Générateur Requirements.txt

1. Cliquez sur l'onglet **Requirements.txt Gen**
2. Sélectionnez votre dossier de projet Python
3. L'outil scannera tous les fichiers `.py` pour les imports
4. Les modules de la bibliothèque standard sont automatiquement filtrés
5. Copiez ou téléchargez le `requirements.txt` généré

**Comment ça marche**: Utilise des regex pour extraire les instructions `import` et `from ... import`, puis filtre par rapport à une liste complète des modules de la bibliothèque standard Python 3.x.

### 🏗️ Architecture

```
gitignore_wizard/
├── src/
│   ├── components/
│   │   ├── Header.jsx              # En-tête de l'app
│   │   ├── GitIgnoreWizard.jsx     # Outil générateur .gitignore
│   │   ├── RequirementsGenerator.jsx # Outil requirements.txt
│   │   ├── DropZone.jsx            # Interface de sélection
│   │   └── ResultsDisplay.jsx      # Résultats et actions
│   ├── utils/
│   │   ├── fileAnalyzer.js         # Logique d'analyse
│   │   ├── gitignoreTemplates.js   # Templates .gitignore
│   │   ├── pythonAnalyzer.js       # Extraction imports Python
│   │   └── pythonStdlib.js         # Référence stdlib Python
│   ├── App.jsx                     # App principale avec onglets
│   ├── App.css                     # Styles et animations
│   └── main.jsx                    # Point d'entrée
├── tailwind.config.js              # Configuration Tailwind
└── vite.config.js                  # Configuration Vite
```

### 🤝 Contribuer

Les contributions sont les bienvenues! N'hésitez pas à:
- Signaler des bugs
- Suggérer de nouveaux outils ou fonctionnalités
- Ajouter le support de nouvelles technologies
- Améliorer les traductions
- Améliorer l'UI/UX

### 📄 Licence

Licence MIT - utilisez librement dans vos propres projets!

### 🏷️ Tags

`#react` `#tooling` `#git` `#python` `#developer-experience` `#vite` `#tailwindcss` `#privacy` `#open-source`

---

<div align="center">

Made with 💜 by the developer community

**Star ⭐ this repo if you find it useful!**

</div>
