import { contextBridge, ipcRenderer } from 'electron'

const api = {
  saveToken: (token: string): Promise<void> => ipcRenderer.invoke('auth:save-token', token),
  loadToken: (): Promise<boolean> => ipcRenderer.invoke('auth:load-token'),
  clearToken: (): Promise<void> => ipcRenderer.invoke('auth:clear-token'),
  githubRequest: (method: string, endpoint: string, params?: object): Promise<any> =>
    ipcRenderer.invoke('github:request', method, endpoint, params),
  githubPaginate: (endpoint: string, params?: object): Promise<any> =>
    ipcRenderer.invoke('github:paginate', endpoint, params)
}

contextBridge.exposeInMainWorld('overseer', api)

export type OverseerAPI = typeof api
