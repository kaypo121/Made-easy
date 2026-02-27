const fs = require('fs');
try {
    const data = fs.readFileSync('lint-report.json', 'utf8');
    const report = JSON.parse(data);
    report.forEach(file => {
        if (file.errorCount > 0 || file.warningCount > 0) {
            console.log(`File: ${file.filePath}`);
            file.messages.forEach(msg => {
                console.log(`  ${msg.line}:${msg.column} ${msg.ruleId} - ${msg.message}`);
            });
        }
    });
} catch (e) {
    console.error('Error parsing report:', e);
}
