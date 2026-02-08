import { contextBridge, ipcRenderer } from 'electron';

declare global {
  interface Window {
    aegisDesktop?: {
      notify: (title: string, body: string) => void;
    };
  }
}

contextBridge.exposeInMainWorld('aegisDesktop', {
  notify: (title: string, body: string) =>
    ipcRenderer.send('desktop-notification', { title, body }),
});

