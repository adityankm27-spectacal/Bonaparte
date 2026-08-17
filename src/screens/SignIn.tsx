import { useState } from 'react';
import { useStore } from '../store/StoreContext';

export default function SignIn() {
  const { signInWithGoogle } = useStore();
  const [busy, setBusy] = useState(false);

  async function go() {
    setBusy(true);
    await signInWithGoogle();
    // Google redirects the whole page away — busy just guards against a double-click.
  }

  return (
    <div className="screen" style={{ paddingBottom: 40, display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '100vh' }}>
      <div className="center" style={{ justifyContent: 'center', marginBottom: 6 }}>
        <span style={{ fontSize: 30 }}>🌙</span>
      </div>
      <h1 style={{ textAlign: 'center' }}>THE <span className="grad-text">ULTIMATE</span></h1>
      <p className="muted small" style={{ textAlign: 'center', marginTop: 6, marginBottom: 28 }}>
        Sign in to sync your workouts, splits & food log across every device.
      </p>

      <button className="btn block" onClick={go} disabled={busy} style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
      }}>
        <GoogleG />
        {busy ? 'Redirecting…' : 'Continue with Google'}
      </button>

      <p className="tiny mute2 mt16" style={{ textAlign: 'center' }}>
        Your data stays private to your account.
      </p>
    </div>
  );
}

function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z"/>
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.81.54-1.85.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.95v2.33A9 9 0 0 0 9 18z"/>
      <path fill="#FBBC05" d="M3.97 10.72A5.4 5.4 0 0 1 3.68 9c0-.6.1-1.18.29-1.72V4.95H.95A9 9 0 0 0 0 9c0 1.45.35 2.83.95 4.05l3.02-2.33z"/>
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.59-2.59C13.46.89 11.43 0 9 0A9 9 0 0 0 .95 4.95l3.02 2.33C4.68 5.16 6.66 3.58 9 3.58z"/>
    </svg>
  );
}
