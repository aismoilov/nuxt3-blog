const FALLBACK_BASE_URL = 'https://6082e3545dbd2c001757abf5.mockapi.io/'

export async function apiClient<T = unknown>(input: string, opts?: Record<string, any>): Promise<T> {
  const runtimeConfig = useRuntimeConfig()
  const BASE_URL = runtimeConfig?.public?.apiBaseURL ?? FALLBACK_BASE_URL

  const headers = {
    accept: 'application/json',
    ...(opts?.headers as any)
  }

  try {
    return await $fetch<T>(input, {
      baseURL: BASE_URL,
      headers,
      ...(opts ?? {})
    } as any)
  } catch (err) {
    console.error('apiClient error', err)
    throw err
  }
}
