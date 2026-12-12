'use client'

import { Alert, Button, Card, Checkbox, Input, Divider, Title } from '@velocityuikit/velocityui'
import Link from 'next/link'
import { useState } from 'react'

export default function LoginExamplePage() {
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const [success, setSuccess] = useState('')
  const [remember, setRemember] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (loading) return
    setLoading(true)
    setError(false)
    setTimeout(() => {
      setLoading(false)
      if (password.length < 8) setError(true)
      else {
        setPassword('')
        setSuccess('Email')
      }
    }, 600)
  }

  return (
    <div className="flex flex-col gap-10">
      <div>
        <Title as="h1" size="xl">
          Sign in
        </Title>
        <p className="mt-2 text-vui-text-muted">
          Use sample details to try signing in. A password under eight characters shows the error state.
        </p>
      </div>

      <div className="flex justify-center">
        {success ? (
          <Card className="w-full max-w-sm">
            <Card.Body>
              <Alert variant="success">{success} sign-in simulated. No account was accessed.</Alert>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <Button variant="outline" onClick={() => {
                  setSuccess('')
                  if (!remember) setEmail('')
                }}>Try again</Button>
                <Link className="text-sm text-vui-primary underline" href="/examples/dashboard">Open dashboard</Link>
              </div>
            </Card.Body>
          </Card>
        ) : (
          <Card variant="shadow" size="lg" className="w-full max-w-sm">
            <Card.Header>
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-vui-primary">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                    <polyline points="10 17 15 12 10 7" />
                    <line x1="15" y1="12" x2="3" y2="12" />
                  </svg>
                </div>
                <h2 className="text-lg font-semibold text-vui-text">Welcome back</h2>
                <p className="mt-1 text-sm text-vui-text-muted">Sign in to the demo workspace</p>
              </div>
            </Card.Header>

            <Card.Body>
              {error && (
                <div className="mb-4">
                  <Alert variant="danger">
                    Enter at least eight characters for the demo password.
                  </Alert>
                </div>
              )}
              <form autoComplete="off" onSubmit={handleSubmit} className="flex flex-col gap-4">
                <Input
                  label="Email"
                  disabled={loading}
                  value={email}
                  onChange={event => setEmail(event.target.value)}
                  type="email"
                  placeholder="you@example.com"
                  fullWidth
                  required
                />
                <Input
                  label="Password"
                  disabled={loading}
                  value={password}
                  autoComplete="new-password"
                  onChange={event => { setPassword(event.target.value); setError(false) }}
                  type="password"
                  placeholder="••••••••"
                  fullWidth
                  required
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Checkbox
                    label="Remember me"
                    checked={remember}
                    disabled={loading}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  <Link href="/examples/forgot-password" className="text-sm text-vui-primary hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <Button type="button" variant="outline" fullWidth disabled={loading} onClick={() => {
                  setEmail('maya@example.com')
                  setPassword('sample-only')
                  setError(false)
                }}>Fill sample details</Button>
                <Button type="submit" fullWidth loading={loading}>
                  {loading ? 'Signing in...' : 'Sign in'}
                </Button>
              </form>

              <Divider label="or" className="my-4" />

              <div className="flex flex-col gap-2">
                <Button variant="outline" fullWidth disabled={loading} onClick={() => { setPassword(''); setSuccess('Google') }}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="mr-2"
                  >
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Continue with Google
                </Button>
                <Button variant="outline" fullWidth disabled={loading} onClick={() => { setPassword(''); setSuccess('GitHub') }}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="mr-2"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  Continue with GitHub
                </Button>
              </div>
            </Card.Body>

            <Card.Footer>
              <p className="text-center text-sm text-vui-text-muted">
                Don&apos;t have an account?{' '}
                <Link href="/examples/register" className="font-medium text-vui-primary hover:underline">
                  Sign up
                </Link>
              </p>
            </Card.Footer>
          </Card>
        )}
      </div>
    </div>
  )
}

