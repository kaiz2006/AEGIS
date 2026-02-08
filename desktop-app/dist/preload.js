"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
electron_1.contextBridge.exposeInMainWorld('aegisDesktop', {
    notify: (title, body) => electron_1.ipcRenderer.send('desktop-notification', { title, body }),
});
