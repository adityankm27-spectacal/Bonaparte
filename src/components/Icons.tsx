/* Minimal inline stroke icons */
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

export const IconHome = () => (
  <svg viewBox="0 0 24 24" {...S}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /></svg>
);
export const IconDumbbell = () => (
  <svg viewBox="0 0 24 24" {...S}><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" /></svg>
);
export const IconCalendar = () => (
  <svg viewBox="0 0 24 24" {...S}><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 9h18M8 3v4M16 3v4" /></svg>
);
export const IconUser = () => (
  <svg viewBox="0 0 24 24" {...S}><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.5-6 8-6s8 2 8 6" /></svg>
);
export const IconPlus = () => (
  <svg viewBox="0 0 24 24" {...S}><path d="M12 5v14M5 12h14" /></svg>
);
export const IconFlame = () => (
  <svg viewBox="0 0 24 24" {...S}><path d="M12 3c1 3-2 4-2 7a2 2 0 1 0 4 0c0-1-.5-2-1-2 3 1 4 3.5 4 6a5 5 0 1 1-10 0c0-4 3.5-5 5-11Z" /></svg>
);
export const IconChevron = () => (
  <svg viewBox="0 0 24 24" {...S}><path d="M9 6l6 6-6 6" /></svg>
);
export const IconTrash = () => (
  <svg viewBox="0 0 24 24" {...S}><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" /></svg>
);
export const IconCheck = () => (
  <svg viewBox="0 0 24 24" {...S}><path d="M5 12l5 5L20 6" /></svg>
);
export const IconMeal = () => (
  <svg viewBox="0 0 24 24" {...S}><path d="M4 4v7a3 3 0 0 0 6 0V4M7 4v6M17 4c-1.5 0-2.5 2-2.5 5s1 4 2.5 4 2.5-1 2.5-4V4M17 13v7M7 13v7" /></svg>
);
