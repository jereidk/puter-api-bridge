const { exec } = require('child_process');
const port = process.env.PORT || 8741;
const command = `npx puter-api start --foreground --port ${port} --host 0.0.0.0`;
console.log(`🚀 Iniciando Puter API Bridge en puerto ${port}...`);
const child = exec(command);
child.stdout.on('data', (data) => console.log(data));
child.stderr.on('data', (data) => console.error(data));
