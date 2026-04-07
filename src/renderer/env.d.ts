/// <reference types="vite/client" />

interface Window {
  overseer: {
    saveToken: (token: string) => Promise<void>
    loadToken: () => Promise<boolean>
    clearToken: () => Promise<void>
    githubRequest: (method: string, endpoint: string, params?: object) => Promise<any>
    githubPaginate: (endpoint: string, params?: object) => Promise<any>
  }
}
