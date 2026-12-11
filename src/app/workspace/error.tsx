'use client' // Error boundaries must be Client Components

import { useEffect } from 'react'

/**
 * Last line of defence for the workspace. It is often embedded in other people's pages (Notion,
 * blogs), where a crash used to leave the framework's bare error screen inside their page.
 * Now it stays on-brand and offers a way back.
 */
export default function WorkspaceError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => { console.error(error) }, [error])

  return (
    <div style={{
      position: 'fixed', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      gap: 14, padding: 24, textAlign: 'center', background: '#0d0d14', color: '#e9e6f5', fontFamily: 'system-ui, sans-serif',
    }}>
      <div style={{ fontSize: 40 }} aria-hidden>🎧</div>
      <h1 style={{ margin: 0, fontSize: 20, fontWeight: 600 }}>The workspace hit a snag</h1>
      <p style={{ margin: 0, maxWidth: 360, fontSize: 14, lineHeight: 1.5, color: 'rgba(233,230,245,.6)' }}>
        Nothing you saved is lost. Try again, or reload the page if it keeps happening.
      </p>
      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={() => retry()} style={{ padding: '10px 20px', borderRadius: 999, border: 'none', background: '#7c6cf6', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
          Try again
        </button>
        <button onClick={() => window.location.reload()} style={{ padding: '10px 20px', borderRadius: 999, border: '1px solid rgba(255,255,255,.18)', background: 'transparent', color: '#e9e6f5', fontSize: 14, cursor: 'pointer' }}>
          Reload
        </button>
      </div>
    </div>
  )
}
