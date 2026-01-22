# 🧙‍♂️ GitIgnore Wizard

<div align="center">

![GitIgnore Wizard](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**Générez automatiquement des fichiers .gitignore adaptés à votre projet**  
**Automatically generate .gitignore files tailored to your project**

[English](#english) | [Français](#français)

</div>

---

## English

### 🎯 What is GitIgnore Wizard?

**GitIgnore Wizard** is a modern, privacy-focused web application that helps developers generate comprehensive `.gitignore` files by analyzing their project folders. Simply drop your project folder, and it will detect the languages, frameworks, and tools you're using, then generate a perfectly tailored `.gitignore` file.

#### ✨ Key Features

- 🎯 **Smart Detection**: Automatically identifies 30+ programming languages, frameworks, and tools
- 🔒 **100% Local**: All analysis happens in your browser - no files are uploaded anywhere
- 🎨 **Modern UI**: Beautiful dark theme with glassmorphism effects and smooth animations
- 📋 **Copy & Download**: One-click copy to clipboard or download as `.gitignore`
- 🌍 **Bilingual**: Full support for English and French
- ⚡ **Lightning Fast**: Built with React + Vite for optimal performance

#### 🛠️ Supported Technologies

**Languages**: JavaScript, TypeScript, Python, Java, C/C++, C#, Go, Rust, Ruby, PHP, Swift, Kotlin, Dart

**Frameworks**: React, Vue.js, Angular, Next.js, Django, Flask, Node.js

**Tools**: Vite, Webpack, Babel, Composer, Maven, Gradle, Cargo

**IDEs**: VS Code, JetBrains, Visual Studio

**And more!**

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

1. **Open the application** in your browser
2. **Click "Select Folder"** or drag and drop your project folder onto the drop zone
3. **Wait for analysis** - the app will scan your files and detect technologies
4. **Review results** - see detected technologies and the generated `.gitignore`
5. **Copy or Download** - use the buttons to copy to clipboard or download the file

### 🔧 How It Works

1. **File Analysis**: The app reads file extensions, directory names, and specific filenames (like `package.json`, `requirements.txt`)
2. **Technology Detection**: Based on the analysis, it identifies which languages, frameworks, and tools are used
3. **Template Generation**: It combines relevant `.gitignore` templates for all detected technologies
4. **Deduplication**: Smart algorithm removes duplicate rules while preserving structure
5. **Output**: Clean, organized `.gitignore` ready to use

### 🏗️ Architecture

```
gitignore_wizard/
├── src/
│   ├── components/          # React components
│   │   ├── Header.jsx       # App header
│   │   ├── DropZone.jsx     # Folder selection UI
│   │   └── ResultsDisplay.jsx # Results & actions
│   ├── utils/
│   │   ├── fileAnalyzer.js  # File analysis logic
│   │   └── gitignoreTemplates.js # Template database
│   ├── App.jsx              # Main app component
│   ├── App.css              # Styles & animations
│   └── main.jsx             # Entry point
├── tailwind.config.js       # Tailwind configuration
└── vite.config.js           # Vite configuration
```

### 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Add support for more technologies
- Improve translations
- Enhance UI/UX

### 📄 License

MIT License - feel free to use this in your own projects!

### 🏷️ Tags

`#react` `#tooling` `#git` `#developer-experience` `#vite` `#tailwindcss` `#privacy` `#open-source`

---

## Français

### 🎯 Qu'est-ce que GitIgnore Wizard ?

**GitIgnore Wizard** est une application web moderne et respectueuse de la confidentialité qui aide les développeurs à générer des fichiers `.gitignore` complets en analysant leurs dossiers de projet. Il suffit de déposer votre dossier de projet, et l'application détectera les langages, frameworks et outils que vous utilisez, puis générera un fichier `.gitignore` parfaitement adapté.

#### ✨ Fonctionnalités Principales

- 🎯 **Détection Intelligente**: Identifie automatiquement plus de 30 langages, frameworks et outils
- 🔒 **100% Local**: Toute l'analyse se fait dans votre navigateur - aucun fichier n'est envoyé sur le web
- 🎨 **Interface Moderne**: Thème sombre élégant avec effets de glassmorphisme et animations fluides
- 📋 **Copier & Télécharger**: Copie dans le presse-papiers ou téléchargement en un clic
- 🌍 **Bilingue**: Support complet en français et anglais
- ⚡ **Ultra Rapide**: Construit avec React + Vite pour des performances optimales

#### 🛠️ Technologies Supportées

**Langages**: JavaScript, TypeScript, Python, Java, C/C++, C#, Go, Rust, Ruby, PHP, Swift, Kotlin, Dart

**Frameworks**: React, Vue.js, Angular, Next.js, Django, Flask, Node.js

**Outils**: Vite, Webpack, Babel, Composer, Maven, Gradle, Cargo

**IDEs**: VS Code, JetBrains, Visual Studio

**Et bien plus encore!**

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

1. **Ouvrez l'application** dans votre navigateur
2. **Cliquez sur "Sélectionner un dossier"** ou glissez-déposez votre dossier de projet
3. **Attendez l'analyse** - l'application scanne vos fichiers et détecte les technologies
4. **Examinez les résultats** - voyez les technologies détectées et le `.gitignore` généré
5. **Copiez ou Téléchargez** - utilisez les boutons pour copier ou télécharger le fichier

### 🔧 Comment Ça Marche

1. **Analyse des Fichiers**: L'app lit les extensions de fichiers, noms de dossiers et fichiers spécifiques (comme `package.json`, `requirements.txt`)
2. **Détection des Technologies**: Basé sur l'analyse, elle identifie les langages, frameworks et outils utilisés
3. **Génération de Templates**: Elle combine les templates `.gitignore` pertinents pour toutes les technologies détectées
4. **Déduplication**: Un algorithme intelligent supprime les règles en double tout en préservant la structure
5. **Sortie**: Un `.gitignore` propre et organisé, prêt à l'emploi

### 🏗️ Architecture

```
gitignore_wizard/
├── src/
│   ├── components/          # Composants React
│   │   ├── Header.jsx       # En-tête de l'app
│   │   ├── DropZone.jsx     # Interface de sélection
│   │   └── ResultsDisplay.jsx # Résultats & actions
│   ├── utils/
│   │   ├── fileAnalyzer.js  # Logique d'analyse
│   │   └── gitignoreTemplates.js # Base de templates
│   ├── App.jsx              # Composant principal
│   ├── App.css              # Styles & animations
│   └── main.jsx             # Point d'entrée
├── tailwind.config.js       # Configuration Tailwind
└── vite.config.js           # Configuration Vite
```

### 🤝 Contribuer

Les contributions sont les bienvenues! N'hésitez pas à:
- Signaler des bugs
- Suggérer de nouvelles fonctionnalités
- Ajouter le support de nouvelles technologies
- Améliorer les traductions
- Améliorer l'UI/UX

### 📄 Licence

Licence MIT - utilisez librement dans vos propres projets!

### 🏷️ Tags

`#react` `#tooling` `#git` `#developer-experience` `#vite` `#tailwindcss` `#privacy` `#open-source`

---

<div align="center">

Made with 💜 by the developer community

**Star ⭐ this repo if you find it useful!**

</div>
