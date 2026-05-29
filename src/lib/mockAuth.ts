export function createMockToken(email: string): string {
  const header = btoa(JSON.stringify({ alg: 'none', typ: 'JWT' }))
  const payload = btoa(
    JSON.stringify({
      sub: `user-${Date.now()}`,
      email,
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24,
    }),
  )
  return `${header}.${payload}.mock-signature`
}
