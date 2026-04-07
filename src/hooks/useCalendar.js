import { useState, useCallback, useMemo } from 'react';

export const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];

export const DAYS_SHORT = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

export const HOLIDAYS = {
  '1-1': { label: "New Year's Day", emoji: '🎉' },
  '2-14': { label: "Valentine's Day", emoji: '❤️' },
  '3-8': { label: "Women's Day", emoji: '💐' },
  '4-22': { label: 'Earth Day', emoji: '🌍' },
  '5-1': { label: 'Labour Day', emoji: '🌷' },
  '6-21': { label: 'Summer Solstice', emoji: '☀️' },
  '7-4': { label: 'Independence Day', emoji: '🎆' },
  '10-31': { label: 'Halloween', emoji: '🎃' },
  '11-11': { label: 'Veterans Day', emoji: '🎖️' },
  '12-25': { label: 'Christmas', emoji: '🎄' },
  '12-31': { label: "New Year's Eve", emoji: '🥂' },
};

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
  // 0=Sun...6=Sat, convert to Mon-based: Mon=0...Sun=6
  const day = new Date(year, month, 1).getDay();
  return (day + 6) % 7;
}

export function useCalendar() {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  const [notes, setNotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cal-notes') || '{}'); }
    catch { return {}; }
  });
  const [theme, setTheme] = useState('blue');

  const saveNotes = useCallback((newNotes) => {
    setNotes(newNotes);
    localStorage.setItem('cal-notes', JSON.stringify(newNotes));
  }, []);

  const calendarDays = useMemo(() => {
    const daysInMonth = getDaysInMonth(viewYear, viewMonth);
    const firstDay = getFirstDayOfMonth(viewYear, viewMonth);
    const prevMonthDays = getDaysInMonth(viewYear, viewMonth - 1);

    const days = [];

    // Prev month trailing days
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({ day: prevMonthDays - i, month: viewMonth - 1, year: viewMonth === 0 ? viewYear - 1 : viewYear, current: false });
    }

    // Current month
    for (let d = 1; d <= daysInMonth; d++) {
      days.push({ day: d, month: viewMonth, year: viewYear, current: true });
    }

    // Next month fill to complete grid (always 6 rows = 42 cells)
    const remaining = 42 - days.length;
    for (let d = 1; d <= remaining; d++) {
      days.push({ day: d, month: viewMonth + 1, year: viewMonth === 11 ? viewYear + 1 : viewYear, current: false });
    }

    return days;
  }, [viewYear, viewMonth]);

  const toTimestamp = useCallback((d) => new Date(d.year, d.month, d.day).getTime(), []);

  const isToday = useCallback((d) => {
    return d.day === today.getDate() && d.month === today.getMonth() && d.year === today.getFullYear();
  }, [today]);

  const isStart = useCallback((d) => {
    if (!startDate) return false;
    return d.day === startDate.day && d.month === startDate.month && d.year === startDate.year;
  }, [startDate]);

  const isEnd = useCallback((d) => {
    if (!endDate) return false;
    return d.day === endDate.day && d.month === endDate.month && d.year === endDate.year;
  }, [endDate]);

  const isInRange = useCallback((d) => {
    const effectiveEnd = endDate || hoverDate;
    if (!startDate || !effectiveEnd) return false;
    const t = toTimestamp(d);
    const s = toTimestamp(startDate);
    const e = toTimestamp(effectiveEnd);
    return t > Math.min(s, e) && t < Math.max(s, e);
  }, [startDate, endDate, hoverDate, toTimestamp]);

  const handleDayClick = useCallback((d) => {
    if (!d.current) return;
    if (!startDate || (startDate && endDate)) {
      setStartDate(d);
      setEndDate(null);
    } else {
      const t = toTimestamp(d);
      const s = toTimestamp(startDate);
      if (t < s) {
        setEndDate(startDate);
        setStartDate(d);
      } else if (t === s) {
        setStartDate(null);
        setEndDate(null);
      } else {
        setEndDate(d);
      }
    }
  }, [startDate, endDate, toTimestamp]);

  const clearSelection = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
  }, []);

  const goToPrevMonth = useCallback(() => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  }, [viewMonth]);

  const goToNextMonth = useCallback(() => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  }, [viewMonth]);

  const goToToday = useCallback(() => {
    setViewMonth(today.getMonth());
    setViewYear(today.getFullYear());
  }, [today]);

  const getHoliday = useCallback((d) => {
    return HOLIDAYS[`${d.month + 1}-${d.day}`] || null;
  }, []);

  const getNoteKey = useCallback((d) => {
    return `${d.year}-${String(d.month + 1).padStart(2,'0')}-${String(d.day).padStart(2,'0')}`;
  }, []);

  const getMonthNoteKey = useCallback(() => {
    return `month-${viewYear}-${viewMonth}`;
  }, [viewYear, viewMonth]);

  const rangeLabel = useMemo(() => {
    if (!startDate) return null;
    const fmt = (d) => `${MONTHS[d.month].slice(0,3)} ${d.day}, ${d.year}`;
    if (!endDate) return fmt(startDate);
    const s = toTimestamp(startDate);
    const e = toTimestamp(endDate);
    const diff = Math.round(Math.abs(e - s) / (1000 * 60 * 60 * 24)) + 1;
    return `${fmt(startDate)} → ${fmt(endDate)} (${diff} day${diff !== 1 ? 's' : ''})`;
  }, [startDate, endDate, toTimestamp]);

  return {
    today, viewYear, viewMonth, calendarDays,
    startDate, endDate, hoverDate, setHoverDate,
    notes, saveNotes,
    theme, setTheme,
    isToday, isStart, isEnd, isInRange,
    handleDayClick, clearSelection,
    goToPrevMonth, goToNextMonth, goToToday,
    getHoliday, getNoteKey, getMonthNoteKey, rangeLabel,
    MONTHS, DAYS_SHORT,
  };
}
