import React, { useEffect } from 'react';
import './index.css';
import CalendarHeader from './components/CalendarHeader';
import CalendarGrid from './components/CalendarGrid';
import NotesPanel from './components/NotesPanel';
import { useCalendar, MONTHS, DAYS_SHORT } from './hooks/useCalendar';
import styles from './App.module.css';

const THEME_VARS = {
  blue:   { accent: '#1a6fc4', accentLight: '#4a9ae8', accentDark: '#0d4a8a', accentPale: '#e8f2fd', rangeBg: '#cce3f8' },
  forest: { accent: '#1a7c52', accentLight: '#34a872', accentDark: '#0e5236', accentPale: '#e4f5ed', rangeBg: '#b8e8d4' },
  rose:   { accent: '#c4365a', accentLight: '#e05c7a', accentDark: '#8a1e3c', accentPale: '#fce8ed', rangeBg: '#f5c2cf' },
  amber:  { accent: '#b45309', accentLight: '#d97706', accentDark: '#7c3400', accentPale: '#fef3e2', rangeBg: '#fde6b8' },
  violet: { accent: '#7c3aed', accentLight: '#9d63f5', accentDark: '#4c1d95', accentPale: '#f0eaff', rangeBg: '#ddd6fe' },
};

export default function App() {
  const cal = useCalendar();

  // Apply theme CSS vars
  useEffect(() => {
    const vars = THEME_VARS[cal.theme] || THEME_VARS.blue;
    const root = document.documentElement;
    root.style.setProperty('--accent', vars.accent);
    root.style.setProperty('--accent-light', vars.accentLight);
    root.style.setProperty('--accent-dark', vars.accentDark);
    root.style.setProperty('--accent-pale', vars.accentPale);
    root.style.setProperty('--range-bg', vars.rangeBg);
  }, [cal.theme]);

  return (
    <div className={styles.appBg}>
      {/* Spiral rings decorative */}
      <div className={styles.rings}>
        {Array.from({length: 14}).map((_, i) => (
          <div key={i} className={styles.ring} />
        ))}
      </div>

      <div className={styles.calendarCard}>
        <CalendarHeader
          viewMonth={cal.viewMonth}
          viewYear={cal.viewYear}
          MONTHS={MONTHS}
          goToPrevMonth={cal.goToPrevMonth}
          goToNextMonth={cal.goToNextMonth}
          goToToday={cal.goToToday}
          theme={cal.theme}
          setTheme={cal.setTheme}
        />

        <div className={styles.body}>
          <CalendarGrid
            calendarDays={cal.calendarDays}
            DAYS_SHORT={DAYS_SHORT}
            isToday={cal.isToday}
            isStart={cal.isStart}
            isEnd={cal.isEnd}
            isInRange={cal.isInRange}
            handleDayClick={cal.handleDayClick}
            setHoverDate={cal.setHoverDate}
            getHoliday={cal.getHoliday}
            getNoteKey={cal.getNoteKey}
            notes={cal.notes}
            startDate={cal.startDate}
            endDate={cal.endDate}
          />
        </div>

        <NotesPanel
          startDate={cal.startDate}
          endDate={cal.endDate}
          clearSelection={cal.clearSelection}
          rangeLabel={cal.rangeLabel}
          notes={cal.notes}
          saveNotes={cal.saveNotes}
          getNoteKey={cal.getNoteKey}
          getMonthNoteKey={cal.getMonthNoteKey}
          viewMonth={cal.viewMonth}
          viewYear={cal.viewYear}
        />
      </div>

      <footer className={styles.footer}>
        Click a date to select · Click again to set range · Notes persist locally
      </footer>
    </div>
  );
}
