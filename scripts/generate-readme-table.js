const fs = require('fs');
const path = require('path');

const SRC_ICONS_DIR = path.join(__dirname, '../src/icons');
const README_FILE = path.join(__dirname, '../README.md');

const files = fs.readdirSync(SRC_ICONS_DIR).filter(file => file.endsWith('.tsx'));

console.log(`Found ${files.length} icons. Generating table...`);

// Helper to convert kebab-case file name to PascalCase component name
// e.g. accident-icon.tsx -> AccidentIcon
const toPascalCase = (str) => {
    return str.replace(/(^\w|-\w)/g, (g) => g.replace(/-/, "").toUpperCase());
}

// Helper to create a description from filename
// e.g. accident-icon.tsx -> Accident Icon
const toDescription = (str) => {
    // remove extension
    const name = str.replace('.tsx', '');
    // replace dashes with spaces and capitalize
    return name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}


let table = `
## Available Icons

| Icon Name | Component Name | Description |
|---|---|---|
`;

files.sort().forEach(file => {
    const filenameWithoutExt = file.replace('.tsx', '');
    const componentName = toPascalCase(filenameWithoutExt);
    const description = toDescription(file);

    table += `| ${filenameWithoutExt} | \`${componentName}\` | ${description} |\n`;
});

// Append to README
const readmeContent = fs.readFileSync(README_FILE, 'utf8');

// Check if table already exists to avoid duplication if run multiple times (simple check)
if (readmeContent.includes('## Available Icons')) {
    console.log('Icon table already exists in README. Updating...');
    const newContent = readmeContent.split('## Available Icons')[0] + table;
    fs.writeFileSync(README_FILE, newContent);
} else {
    fs.appendFileSync(README_FILE, table);
}

console.log('README updated with icon list.');
