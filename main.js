const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 850,
        backgroundColor: '#1e1e1e',
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    // 直接从 UAIDE.js 读取内容并嵌入
    const fs = require('fs');
    const psideCode = fs.readFileSync(path.join(__dirname, 'UAIDE.js'), 'utf-8');

    win.loadURL(`data:text/html;charset=utf-8,
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                html, body { height: 100%; overflow: hidden; background: #1e1e1e; }
                #pside-container { height: 100vh; }
            </style>
        </head>
        <body>
            <div id="pside-container"></div>
            <script>${psideCode}<\/script>
        </body>
        </html>
    `.replace(/\n/g, ''));
}

app.whenReady().then(createWindow);