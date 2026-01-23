import { PYTHON_STDLIB } from './pythonStdlib';

/**
 * Extracts import statements from Python file content
 * @param {string} fileContent - Content of a Python file
 * @returns {Set<string>} Set of imported module names
 */
export function extractImports(fileContent) {
    const imports = new Set();

    // Regular expression patterns for Python imports
    // Pattern 1: import module or import module as alias
    const importPattern = /^\s*import\s+([\w.]+)(?:\s+as\s+\w+)?/gm;

    // Pattern 2: from module import ... or from module.submodule import ...
    const fromImportPattern = /^\s*from\s+([\w.]+)\s+import\s+/gm;

    // Extract all 'import module' statements
    let match;
    while ((match = importPattern.exec(fileContent)) !== null) {
        const moduleName = match[1].split('.')[0]; // Get base module name
        imports.add(moduleName);
    }

    // Extract all 'from module import ...' statements
    while ((match = fromImportPattern.exec(fileContent)) !== null) {
        const moduleName = match[1].split('.')[0]; // Get base module name
        imports.add(moduleName);
    }

    return imports;
}

/**
 * Analyzes Python files to extract external package dependencies
 * @param {FileList} files - Array of files from folder upload
 * @returns {Promise<Object>} Analysis results with external packages
 */
export async function analyzePythonFiles(files) {
    const allImports = new Set();
    const errors = [];
    let processedFiles = 0;

    // Process each file
    for (const file of Array.from(files)) {
        // Only process .py files
        if (!file.name.toLowerCase().endsWith('.py')) {
            continue;
        }

        try {
            // Read file content as text
            const content = await readFileAsText(file);

            // Extract imports from this file
            const imports = extractImports(content);

            // Add to all imports
            imports.forEach(imp => allImports.add(imp));

            processedFiles++;
        } catch (error) {
            errors.push({
                file: file.name,
                error: error.message,
            });
        }
    }

    // Filter out Python standard library modules
    const externalPackages = Array.from(allImports).filter(
        moduleName => !PYTHON_STDLIB.has(moduleName)
    );

    return {
        totalFiles: Array.from(files).filter(f => f.name.toLowerCase().endsWith('.py')).length,
        processedFiles,
        externalPackages: externalPackages.sort(), // Sort alphabetically
        errors,
    };
}

/**
 * Generates requirements.txt content from a list of packages
 * @param {Array<string>} packages - Array of package names
 * @returns {string} Formatted requirements.txt content
 */
export function generateRequirementsTxt(packages) {
    if (!packages || packages.length === 0) {
        return '# No external packages detected';
    }

    // Sort packages alphabetically and join with newlines
    return packages.sort().join('\n');
}

/**
 * Helper function to read file as text
 * @param {File} file - File object to read
 * @returns {Promise<string>} File content as text
 */
function readFileAsText(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (e) => {
            resolve(e.target.result);
        };

        reader.onerror = () => {
            reject(new Error(`Failed to read file: ${file.name}`));
        };

        reader.readAsText(file);
    });
}
