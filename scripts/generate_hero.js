const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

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
            handleMessage(msg);
        } catch (e) { }
    }
});

function sendMessage(msg) {
    server.stdin.write(JSON.stringify(msg) + '\n');
}

function handleMessage(msg) {
    if (msg.id === 1 && msg.result) {
        console.error("Initialized.");
        // Call tool
        sendMessage({
            jsonrpc: "2.0",
            method: "tools/call",
            params: {
                name: "21st_magic_component_builder",
                arguments: {
                    message: "Create a modern, dark-themed SaaS hero section with a gradient headline, subtext, and 'Get Started' button.",
                    searchQuery: "saas hero",
                    absolutePathToCurrentFile: "C:\\Users\\PC\\Desktop\\cvapp\\components\\ui\\hero.tsx",
                    absolutePathToProjectDirectory: "C:\\Users\\PC\\Desktop\\cvapp",
                    standaloneRequestQuery: "Create a modern SaaS hero section with gradient text and a primary CTA button."
                }
            },
            id: 2
        });
    } else if (msg.id === 2) {
        if (msg.error) {
            console.error("Error:", JSON.stringify(msg.error));
            process.exit(1);
        }
        fs.writeFileSync('hero_component.json', JSON.stringify(msg.result, null, 2));
        console.log("Component generated.");
        process.exit(0);
    }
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

setTimeout(() => { process.exit(1); }, 60000);
