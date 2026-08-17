import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useStore } from './store/StoreContext';
import BottomNav from './components/BottomNav';
import SignIn from './screens/SignIn';
import Onboarding from './screens/Onboarding';
import Home from './screens/Home';
import Splits from './screens/Splits';
import SplitEditor from './screens/SplitEditor';
import WorkoutSession from './screens/WorkoutSession';
import CalendarScreen from './screens/CalendarScreen';
import DayDetail from './screens/DayDetail';
import Profile from './screens/Profile';
import DietScreen from './screens/DietScreen';
import NutritionSetup from './screens/NutritionSetup';

export default function App() {
  const { profile, needsAuth, loading } = useStore();
  const loc = useLocation();
  const hideNav = loc.pathname.startsWith('/session') || loc.pathname === '/onboarding';

  if (needsAuth) {
    return <div className="app-frame"><SignIn /></div>;
  }
  if (loading) {
    return (
      <div className="app-frame">
        <div className="screen" style={{ display: 'grid', placeItems: 'center', minHeight: '100vh' }}>
          <span className="muted small">Loading your data…</span>
        </div>
      </div>
    );
  }

  if (!profile && loc.pathname !== '/onboarding') {
    return <div className="app-frame"><Onboarding /></div>;
  }

  return (
    <div className="app-frame">
      <Routes>
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/" element={<Home />} />
        <Route path="/splits" element={<Splits />} />
        <Route path="/splits/:id" element={<SplitEditor />} />
        <Route path="/session/:workoutId" element={<WorkoutSession />} />
        <Route path="/diet" element={<DietScreen />} />
        <Route path="/diet/setup" element={<NutritionSetup />} />
        <Route path="/calendar" element={<CalendarScreen />} />
        <Route path="/day/:date" element={<DayDetail />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      {!hideNav && <BottomNav />}
    </div>
  );
}
