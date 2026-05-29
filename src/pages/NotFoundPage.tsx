import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <main className="container mx-auto p-8 text-center">
      <h1 className="text-3xl font-bold">404</h1>
      <Link to="/" className="text-primary underline">
        Go home
      </Link>
    </main>
  )
}
