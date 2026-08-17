import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/StoreContext';
import ProfileForm from '../components/ProfileForm';

export default function Onboarding() {
  const { setProfile } = useStore();
  const nav = useNavigate();

  return (
    <div className="screen" style={{ paddingBottom: 40 }}>
      <div className="center" style={{ justifyContent: 'center', marginBottom: 6 }}>
        <span style={{ fontSize: 30 }}>🌙</span>
      </div>
      <h1 style={{ textAlign: 'center' }}>THE <span className="grad-text">ULTIMATE</span></h1>
      <p className="muted small" style={{ textAlign: 'center', marginTop: 6, marginBottom: 22 }}>
        Your workouts, splits & calories — all in one place. Let’s set up your profile.
      </p>
      <ProfileForm
        submitLabel="Get started →"
        onSubmit={(p) => { setProfile(p); nav('/'); }}
      />
    </div>
  );
}
