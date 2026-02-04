const fs = require('fs');
const path = require('path');

const DIST_ICONS_DIR = path.join(__dirname, '../dist/esm/icons');
const SRC_ICONS_DIR = path.join(__dirname, '../src/icons');
const SRC_ALL_ICONS_FILE = path.join(__dirname, '../src/all-icons.ts');
const SRC_INDEX_FILE = path.join(__dirname, '../src/index.ts');

if (!fs.existsSync(SRC_ICONS_DIR)) {
    fs.mkdirSync(SRC_ICONS_DIR, { recursive: true });
}

const icons = fs.readdirSync(DIST_ICONS_DIR).filter(file => file.endsWith('.js') && file !== 'index.js');
const exportStatements = [];

console.log(`Found ${icons.length} icons to convert.`);

icons.forEach(file => {
    const content = fs.readFileSync(path.join(DIST_ICONS_DIR, file), 'utf8');

    // Regex to capture IconName and the JSON object for paths
    // Format: const r=C("AccidentIcon",{"bulk.rounded":...}) or const e=r("House01Icon",...)
    // matches <variable>("IconName",{...})
    const match = content.match(/\w+\("([^"]+)",(\{.*\})\)/);

    if (match) {
        const iconName = match[1]; // e.g., AccidentIcon
        const iconDataStr = match[2]; // The JSON object string

        // Formatted TSX content
        const tsxContent = `import createPlutarIconComponent from "../create-plutar-icon-component";

const ${iconName} = createPlutarIconComponent("${iconName}", ${iconDataStr});

export default ${iconName};
`;

        const outputFilename = file.replace('.js', '.tsx');
        fs.writeFileSync(path.join(SRC_ICONS_DIR, outputFilename), tsxContent);

        // Add to export list
        // original file name is kebab-case e.g. accident-icon.js
        // We want to export { default as AccidentIcon } from "./icons/accident-icon";
        const basename = file.replace('.js', '');
        exportStatements.push(`export { default as ${iconName} } from "./icons/${basename}";`);
    } else {
        console.error(`Could not parse ${file}`);
    }
});

// Create all-icons.ts
const allIconsContent = `${exportStatements.join('\n')}
`;

fs.writeFileSync(SRC_ALL_ICONS_FILE, allIconsContent);

// Create index.ts
// We export all icons and the generic Icon component
const indexContent = `export * from "./all-icons";
export { default as Icon } from "./Icon";
export * from "./types";
`;

fs.writeFileSync(SRC_INDEX_FILE, indexContent);


console.log('Conversion complete!');
