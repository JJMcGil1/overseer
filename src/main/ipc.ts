import { ipcMain, safeStorage } from 'electron'
import { readFileSync, writeFileSync, unlinkSync, existsSync, mkdirSync } from 'fs'
import { join } from 'path'
import { app } from 'electron'
import { Octokit } from '@octokit/rest'

function getTokenPath(): string {
  const dir = join(app.getPath('userData'), 'auth')
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
  return join(dir, 'token.enc')
}

let cachedToken: string | null = null

function loadToken(): string | null {
  if (cachedToken) return cachedToken
  const tokenPath = getTokenPath()
  if (!existsSync(tokenPath)) return null
  try {
    const encrypted = readFileSync(tokenPath)
    cachedToken = safeStorage.decryptString(encrypted)
    return cachedToken
  } catch {
    return null
  }
}

export function registerIpcHandlers(): void {
  ipcMain.handle('auth:save-token', async (_event, token: string) => {
    const tokenPath = getTokenPath()
    const encrypted = safeStorage.encryptString(token)
    writeFileSync(tokenPath, encrypted)
    cachedToken = token
  })

  ipcMain.handle('auth:load-token', async () => {
    return loadToken() !== null
  })

  ipcMain.handle('auth:clear-token', async () => {
    const tokenPath = getTokenPath()
    if (existsSync(tokenPath)) unlinkSync(tokenPath)
    cachedToken = null
  })

  ipcMain.handle('github:request', async (_event, method: string, endpoint: string, params?: object) => {
    const token = loadToken()
    if (!token) throw new Error('Not authenticated')

    const octokit = new Octokit({ auth: token })

    try {
      const response = await octokit.request(`${method} ${endpoint}`, params || {})
      return { data: response.data, status: response.status }
    } catch (error: any) {
      return { error: error.message, status: error.status || 500 }
    }
  })

  ipcMain.handle('github:paginate', async (_event, endpoint: string, params?: object) => {
    const token = loadToken()
    if (!token) throw new Error('Not authenticated')

    const octokit = new Octokit({ auth: token })

    try {
      const data = await octokit.paginate(`GET ${endpoint}`, { per_page: 100, ...params })
      return { data }
    } catch (error: any) {
      return { error: error.message, status: error.status || 500 }
    }
  })
}
