const fs = require('fs');
const path = require('path')

const file_path = path.join(__dirname, '..', '..', 'data', 'tasks.json');

const readFile = () => {
    if(!fs.existsSync(file_path)){
        return [];
    }
    const file = fs.readFileSync(file_path, 'utf8');
    return JSON.parse(file);
}

const writeFile = (file) => {
    const jsonFile = JSON.stringify(file, null, 2);
    fs.writeFileSync(file_path, jsonFile, 'utf8');
    return true;
}

module.exports = {readFile, writeFile};