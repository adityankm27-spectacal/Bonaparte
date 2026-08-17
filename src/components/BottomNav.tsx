import { NavLink } from 'react-router-dom';
import { IconHome, IconDumbbell, IconCalendar, IconUser, IconMeal } from './Icons';

export default function BottomNav() {
  return (
    <nav className="nav">
      <NavLink to="/" end>{() => (<><IconHome /><span>Home</span></>)}</NavLink>
      <NavLink to="/splits">{() => (<><IconDumbbell /><span>Splits</span></>)}</NavLink>
      <NavLink to="/diet">{() => (<><IconMeal /><span>Diet</span></>)}</NavLink>
      <NavLink to="/calendar">{() => (<><IconCalendar /><span>History</span></>)}</NavLink>
      <NavLink to="/profile">{() => (<><IconUser /><span>Profile</span></>)}</NavLink>
    </nav>
  );
}
