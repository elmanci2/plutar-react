const fs = require('fs');
const path = require('path');

const SRC_ICONS_DIR = path.join(__dirname, '../src/icons');

const files = fs.readdirSync(SRC_ICONS_DIR).filter(file => file.endsWith('.tsx'));

console.log(`Updating ${files.length} files...`);

files.forEach(file => {
    const filePath = path.join(SRC_ICONS_DIR, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Replace import
    content = content.replace(
        'import createHugeIconComponent from "../create-hugeicon-component";',
        'import createPlutarIconComponent from "../create-plutar-icon-component";'
    );

    // Replace function call
    content = content.replace(
        /createHugeIconComponent\(/g,
        'createPlutarIconComponent('
    );

    fs.writeFileSync(filePath, content);
});

console.log('Update complete.');
