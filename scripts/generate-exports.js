const fs = require('fs');
const path = require('path');

const SRC_ICONS_DIR = path.join(__dirname, '../src/icons');
const SRC_ALL_ICONS_FILE = path.join(__dirname, '../src/all-icons.ts');
const SRC_INDEX_FILE = path.join(__dirname, '../src/index.ts');

const files = fs.readdirSync(SRC_ICONS_DIR).filter(file => file.endsWith('.tsx'));

console.log(`Scanning ${files.length} icon files...`);

// Helper to convert kebab-case file name to PascalCase component name
const toPascalCase = (str) => {
    return str.replace(/(^\w|-\w)/g, (g) => g.replace(/-/, "").toUpperCase());
}

const exportStatements = files.map(file => {
    const filenameWithoutExt = file.replace('.tsx', '');
    const componentName = toPascalCase(filenameWithoutExt);
    return `export { default as ${componentName} } from "./icons/${filenameWithoutExt}";`;
});

// Create all-icons.ts
const allIconsContent = `${exportStatements.join('\n')}
`;

fs.writeFileSync(SRC_ALL_ICONS_FILE, allIconsContent);

// Create index.ts
const indexContent = `export * from "./all-icons";
export { default as Icon } from "./Icon";
export * from "./types";
`;

fs.writeFileSync(SRC_INDEX_FILE, indexContent);

console.log('Exports generated successfully.');
