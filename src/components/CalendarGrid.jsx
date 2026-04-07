import React from 'react';
import styles from './CalendarGrid.module.css';

export default function CalendarGrid({
  calendarDays, DAYS_SHORT,
  isToday, isStart, isEnd, isInRange,
  handleDayClick, setHoverDate,
  getHoliday, getNoteKey, notes,
  startDate, endDate,
}) {
  return (
    <div className={styles.gridWrap}>
      {/* Day headers */}
      <div className={styles.dayHeaders}>
        {DAYS_SHORT.map((d, i) => (
          <div
            key={d}
            className={`${styles.dayHeader} ${i >= 5 ? styles.weekend : ''}`}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className={styles.grid}>
        {calendarDays.map((d, idx) => {
          const start = isStart(d);
          const end = isEnd(d);
          const inRange = isInRange(d);
          const today = isToday(d);
          const holiday = d.current ? getHoliday(d) : null;
          const noteKey = getNoteKey(d);
          const hasNote = d.current && notes[noteKey];
          const isSat = idx % 7 === 5;
          const isSun = idx % 7 === 6;

          const effectiveEnd = endDate;
          // Determine if start/end are same day
          const singleDay = startDate && endDate &&
            startDate.day === endDate.day &&
            startDate.month === endDate.month;

          return (
            <div
              key={`${d.year}-${d.month}-${d.day}-${idx}`}
              className={[
                styles.cell,
                !d.current && styles.otherMonth,
                today && styles.today,
                start && styles.start,
                end && styles.end,
                inRange && styles.inRange,
                (start && !effectiveEnd) && styles.startOnly,
                (isSat || isSun) && d.current && styles.weekendCell,
                holiday && styles.hasHoliday,
              ].filter(Boolean).join(' ')}
              onClick={() => handleDayClick(d)}
              onMouseEnter={() => d.current && setHoverDate(d)}
              onMouseLeave={() => setHoverDate(null)}
              title={holiday ? `${holiday.emoji} ${holiday.label}` : undefined}
            >
              {/* Range background spans full cell */}
              {inRange && <span className={styles.rangeBg} />}
              {start && effectiveEnd && <span className={`${styles.rangeBg} ${styles.rangeStart}`} />}
              {end && <span className={`${styles.rangeBg} ${styles.rangeEnd}`} />}

              <span className={styles.dayNum}>{d.day}</span>

              {holiday && (
                <span className={styles.holidayDot} title={holiday.label}>{holiday.emoji}</span>
              )}

              {hasNote && (
                <span className={styles.noteDot} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
