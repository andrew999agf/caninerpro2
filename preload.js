// Preload script for Electron
const { contextBridge } = require('electron');
const fs = require('fs');
const path = require('path');

// Simple approach: data folder next to the exe
const dataDir = path.join(path.dirname(process.execPath), 'data');

contextBridge.exposeInMainWorld('electron', {
    platform: process.platform,
    version: process.version
});

contextBridge.exposeInMainWorld('api', {
    fs: {
        existsSync: fs.existsSync,
        readFileSync: fs.readFileSync,
        writeFileSync: fs.writeFileSync,
        mkdirSync: fs.mkdirSync
    },
    path: {
        join: path.join,
        dirname: path.dirname
    },
    dataDir: dataDir
});

console.log('Preload script loaded successfully');
console.log('Data directory:', dataDir);