import { useState } from 'react';
import { useStore } from '../store/StoreContext';
import ProfileForm from '../components/ProfileForm';
import { bmr, maintenanceCalories, targetCalories, ACTIVITY, GOAL_ADJUST } from '../lib/calories';

export default function Profile() {
  const { profile, setProfile, workouts, splits, reset, isCloudSynced, signOutUser } = useStore();
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  if (!profile) return null;

  return (
    <div className="screen">
      <div className="top">
        <div>
          <div className="hi">Account</div>
          <div className="name">Profile</div>
        </div>
        <div className="avatar">{profile.name.slice(0, 1).toUpperCase()}</div>
      </div>

      {!editing ? (
        <>
          <div className="hero">
            <div className="tiny mute2">MAINTENANCE CALORIES</div>
            <div className="big-num">{maintenanceCalories(profile)}</div>
            <div className="small muted">Target for {GOAL_ADJUST[profile.goal].label.toLowerCase()}: <b style={{ color: 'var(--text)' }}>{targetCalories(profile)} kcal</b></div>
            <div className="divider" />
            <div className="grid3">
              <div><div className="tiny mute2">BMR</div><div style={{ fontWeight: 800 }}>{bmr(profile)}</div></div>
              <div><div className="tiny mute2">ACTIVITY</div><div style={{ fontWeight: 800 }}>{ACTIVITY[profile.activity].label}</div></div>
              <div><div className="tiny mute2">GOAL</div><div style={{ fontWeight: 800, textTransform: 'capitalize' }}>{profile.goal}</div></div>
            </div>
          </div>

          <div className="grid2 mt16">
            <div className="stat"><div className="k">Weight</div><div className="v">{profile.weightKg}</div><div className="u">kg</div></div>
            <div className="stat"><div className="k">Height</div><div className="v">{profile.heightCm}</div><div className="u">cm</div></div>
            <div className="stat"><div className="k">Workouts</div><div className="v">{workouts.filter((w) => w.completedAt).length}</div></div>
            <div className="stat"><div className="k">Splits</div><div className="v">{splits.length}</div></div>
          </div>

          <button className="btn block mt24" onClick={() => setEditing(true)}>Edit profile</button>
          {isCloudSynced && (
            <button className="btn ghost block mt12" onClick={() => signOutUser()}>Sign out</button>
          )}
          <button className="btn ghost block mt12" style={{ color: 'var(--bad)' }}
            onClick={() => { if (confirm('Erase all data and start over?')) reset(); }}>
            Reset all data
          </button>
          <p className="tiny mute2 mt16" style={{ textAlign: 'center' }}>
            🌙 THE ULTIMATE · {isCloudSynced ? 'synced to your account' : 'data stored on this device'}
          </p>
        </>
      ) : (
        <>
          {saved && <div className="card" style={{ background: 'var(--grad-hero)', marginBottom: 12 }}><span className="small">✓ Saved</span></div>}
          <ProfileForm
            initial={profile}
            submitLabel="Save changes"
            onSubmit={(p) => { setProfile(p); setEditing(false); setSaved(true); setTimeout(() => setSaved(false), 2000); }}
          />
          <button className="btn ghost block mt12" onClick={() => setEditing(false)}>Cancel</button>
        </>
      )}
    </div>
  );
}
