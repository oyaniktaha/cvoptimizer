const { spawn } = require('child_process');
const fs = require('fs');

const apiKey = "7629713d087edb68fd25740048a21fc70bb7562b7f57877134e24548735b8aa4";
const command = 'npx';
const args = ['-y', '@21st-dev/magic@latest', `API_KEY=${apiKey}`];

const server = spawn(command, args, {
    stdio: ['pipe', 'pipe', process.stderr],
    shell: true
});

let buffer = '';

server.stdout.on('data', (data) => {
    const chunk = data.toString();
    buffer += chunk;

    const lines = buffer.split('\n');
    buffer = lines.pop();

    for (const line of lines) {
        if (!line.trim()) continue;
        try {
            const msg = JSON.parse(line);
            if (msg.id === 2 && msg.result) {
                fs.writeFileSync('mcp_tools.json', JSON.stringify(msg.result, null, 2));
                process.exit(0);
            }
        } catch (e) { }
    }
});

function sendMessage(msg) {
    server.stdin.write(JSON.stringify(msg) + '\n');
}

sendMessage({
    jsonrpc: "2.0",
    method: "initialize",
    params: {
        protocolVersion: "2024-11-05",
        capabilities: {},
        clientInfo: { name: "antigravity", version: "1.0" }
    },
    id: 1
});

setTimeout(() => {
    sendMessage({
        jsonrpc: "2.0",
        method: "tools/list",
        id: 2
    });
}, 2000); // Wait for init response or just send sequentially

setTimeout(() => { process.exit(1); }, 30000);
