/**
 * Analyzes a folder's contents to detect file types, languages, and frameworks
 * @param {FileList} files - Array of files from the folder
 * @returns {Object} Analysis results with detected technologies
 */
export function analyzeFiles(files) {
    const extensions = new Set();
    const directories = new Set();
    const fileNames = new Set();
    let totalFiles = 0;

    // Analyze each file
    Array.from(files).forEach(file => {
        totalFiles++;

        // Extract file extension
        const parts = file.name.split('.');
        if (parts.length > 1) {
            const ext = parts[parts.length - 1].toLowerCase();
            extensions.add(ext);
        }

        // Extract directory names from the path
        const pathParts = file.webkitRelativePath.split('/');
        pathParts.slice(0, -1).forEach(dir => {
            if (dir) directories.add(dir.toLowerCase());
        });

        // Track specific filenames
        fileNames.add(file.name.toLowerCase());
    });

    // Detect languages and frameworks based on extensions and files
    const detected = detectTechnologies(extensions, directories, fileNames);

    return {
        totalFiles,
        extensions: Array.from(extensions),
        directories: Array.from(directories),
        detected,
    };
}

/**
 * Detects technologies based on file extensions, directories, and filenames
 */
function detectTechnologies(extensions, directories, fileNames) {
    const technologies = [];

    // Programming Languages
    if (extensions.has('js') || extensions.has('mjs') || extensions.has('cjs')) {
        technologies.push('JavaScript');
    }
    if (extensions.has('ts') || extensions.has('tsx')) {
        technologies.push('TypeScript');
    }
    if (extensions.has('py') || extensions.has('pyw') || extensions.has('pyc')) {
        technologies.push('Python');
    }
    if (extensions.has('java') || extensions.has('class') || extensions.has('jar')) {
        technologies.push('Java');
    }
    if (extensions.has('c') || extensions.has('h')) {
        technologies.push('C');
    }
    if (extensions.has('cpp') || extensions.has('cc') || extensions.has('cxx') || extensions.has('hpp')) {
        technologies.push('C++');
    }
    if (extensions.has('cs') || extensions.has('csproj')) {
        technologies.push('C#');
    }
    if (extensions.has('go')) {
        technologies.push('Go');
    }
    if (extensions.has('rs')) {
        technologies.push('Rust');
    }
    if (extensions.has('rb') || extensions.has('rake')) {
        technologies.push('Ruby');
    }
    if (extensions.has('php')) {
        technologies.push('PHP');
    }
    if (extensions.has('swift')) {
        technologies.push('Swift');
    }
    if (extensions.has('kt') || extensions.has('kts')) {
        technologies.push('Kotlin');
    }
    if (extensions.has('dart')) {
        technologies.push('Dart');
    }

    // Frontend Frameworks & Tools
    if (fileNames.has('package.json')) {
        technologies.push('Node.js');
    }
    if (directories.has('node_modules')) {
        technologies.push('Node.js');
    }
    if (extensions.has('jsx') || fileNames.has('react-app-env.d.ts')) {
        technologies.push('React');
    }
    if (extensions.has('vue')) {
        technologies.push('Vue.js');
    }
    if (fileNames.has('angular.json')) {
        technologies.push('Angular');
    }
    if (fileNames.has('next.config.js') || fileNames.has('next.config.mjs')) {
        technologies.push('Next.js');
    }
    if (fileNames.has('vite.config.js') || fileNames.has('vite.config.ts')) {
        technologies.push('Vite');
    }

    // Backend Frameworks
    if (fileNames.has('requirements.txt') || fileNames.has('pipfile') || directories.has('venv') || directories.has('.venv')) {
        if (!technologies.includes('Python')) technologies.push('Python');
    }
    if (fileNames.has('manage.py') || fileNames.has('django.config')) {
        technologies.push('Django');
    }
    if (fileNames.has('app.py') && extensions.has('py')) {
        technologies.push('Flask');
    }
    if (fileNames.has('pom.xml') || fileNames.has('build.gradle')) {
        if (!technologies.includes('Java')) technologies.push('Java');
    }
    if (fileNames.has('cargo.toml') || fileNames.has('cargo.lock')) {
        if (!technologies.includes('Rust')) technologies.push('Rust');
    }
    if (fileNames.has('go.mod') || fileNames.has('go.sum')) {
        if (!technologies.includes('Go')) technologies.push('Go');
    }
    if (fileNames.has('composer.json')) {
        technologies.push('Composer');
    }

    // Databases
    if (extensions.has('db') || extensions.has('sqlite') || extensions.has('sqlite3')) {
        technologies.push('SQLite');
    }

    // IDEs & Editors
    if (directories.has('.vscode')) {
        technologies.push('VS Code');
    }
    if (directories.has('.idea')) {
        technologies.push('JetBrains IDEs');
    }
    if (directories.has('.vs')) {
        technologies.push('Visual Studio');
    }

    // Operating Systems
    if (fileNames.has('.ds_store') || fileNames.has('._*')) {
        technologies.push('macOS');
    }
    if (fileNames.has('thumbs.db') || fileNames.has('desktop.ini')) {
        technologies.push('Windows');
    }

    // Build Tools
    if (fileNames.has('webpack.config.js')) {
        technologies.push('Webpack');
    }
    if (fileNames.has('.babelrc') || fileNames.has('babel.config.js')) {
        technologies.push('Babel');
    }

    // Version Control
    if (directories.has('.git')) {
        technologies.push('Git');
    }

    return [...new Set(technologies)]; // Remove duplicates
}
