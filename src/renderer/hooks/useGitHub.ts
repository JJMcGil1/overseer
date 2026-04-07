import { useState, useEffect, useCallback } from 'react'

interface UseGitHubResult<T> {
  data: T | null
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useGitHub<T>(
  endpoint: string,
  params?: object,
  deps: any[] = []
): UseGitHubResult<T> {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetch = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await window.overseer.githubRequest('GET', endpoint, params)
      if (res.error) {
        setError(res.error)
      } else {
        setData(res.data)
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [endpoint, ...deps])

  useEffect(() => {
    fetch()
  }, [fetch])

  return { data, loading, error, refetch: fetch }
}

export function useGitHubPaginated<T>(
  endpoint: string,
  params?: object,
  deps: any[] = []
): UseGitHubResult<T[]> {
  const [data, setData] = useState<T[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetch = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await window.overseer.githubPaginate(endpoint, params)
      if (res.error) {
        setError(res.error)
      } else {
        setData(res.data)
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [endpoint, ...deps])

  useEffect(() => {
    fetch()
  }, [fetch])

  return { data, loading, error, refetch: fetch }
}
