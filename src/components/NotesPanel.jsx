import React, { useState, useEffect } from 'react';
import { FileText, X, Trash2, PenLine, CalendarDays, AlignLeft } from 'lucide-react';
import styles from './NotesPanel.module.css';
import { MONTHS } from '../hooks/useCalendar';

export default function NotesPanel({
  startDate, endDate, clearSelection, rangeLabel,
  notes, saveNotes, getNoteKey, getMonthNoteKey,
  viewMonth, viewYear,
}) {
  const [activeTab, setActiveTab] = useState('month'); // 'month' | 'range' | 'day'
  const [selectedDayForNote, setSelectedDayForNote] = useState(null);

  const monthKey = getMonthNoteKey();
  const rangeKey = startDate && endDate
    ? `range-${getNoteKey(startDate)}-${getNoteKey(endDate)}`
    : null;
  const dayKey = selectedDayForNote ? getNoteKey(selectedDayForNote) : null;

  // Auto-switch to range tab when selection is made
  useEffect(() => {
    if (startDate && endDate) setActiveTab('range');
    else if (startDate) setActiveTab('day');
  }, [startDate, endDate]);

  const getValue = (key) => key ? (notes[key] || '') : '';
  const setValue = (key, val) => {
    if (!key) return;
    const updated = { ...notes, [key]: val };
    if (!val) delete updated[key];
    saveNotes(updated);
  };

  const clearNote = (key) => {
    if (!key) return;
    const updated = { ...notes };
    delete updated[key];
    saveNotes(updated);
  };

  // Get all day notes for this month
  const dayNotes = Object.entries(notes)
    .filter(([k, v]) => {
      const prefix = `${viewYear}-${String(viewMonth + 1).padStart(2,'0')}-`;
      return k.startsWith(prefix) && v;
    })
    .map(([k, v]) => ({ key: k, day: parseInt(k.split('-')[2]), text: v }))
    .sort((a, b) => a.day - b.day);

  const tabs = [
    { id: 'month', label: 'Month Notes', icon: AlignLeft },
    { id: 'range', label: 'Selection', icon: CalendarDays, disabled: !startDate },
    { id: 'entries', label: `Entries (${dayNotes.length})`, icon: FileText },
  ];

  return (
    <div className={styles.panel}>
      <div className={styles.panelHeader}>
        <PenLine size={15} />
        <span>Notes</span>
      </div>

      <div className={styles.tabs}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.activeTab : ''} ${tab.disabled ? styles.disabledTab : ''}`}
            onClick={() => !tab.disabled && setActiveTab(tab.id)}
          >
            <tab.icon size={11} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className={styles.tabContent}>
        {activeTab === 'month' && (
          <div className={styles.noteArea}>
            <div className={styles.noteLabel}>
              {MONTHS[viewMonth]} {viewYear} — General Notes
            </div>
            <textarea
              className={styles.textarea}
              placeholder={`Jot down notes for ${MONTHS[viewMonth]}…`}
              value={getValue(monthKey)}
              onChange={(e) => setValue(monthKey, e.target.value)}
              rows={6}
            />
            {getValue(monthKey) && (
              <button className={styles.clearBtn} onClick={() => clearNote(monthKey)}>
                <Trash2 size={11} /> Clear
              </button>
            )}
          </div>
        )}

        {activeTab === 'range' && (
          <div className={styles.noteArea}>
            {!startDate ? (
              <div className={styles.emptyHint}>
                <CalendarDays size={28} opacity={0.3} />
                <p>Click a date to start selecting a range</p>
              </div>
            ) : (
              <>
                <div className={styles.rangeInfo}>
                  <span className={styles.rangeLabel}>{rangeLabel}</span>
                  <button className={styles.clearSelection} onClick={clearSelection}>
                    <X size={11} /> Clear
                  </button>
                </div>
                {rangeKey && (
                  <>
                    <textarea
                      className={styles.textarea}
                      placeholder="Notes for this date range…"
                      value={getValue(rangeKey)}
                      onChange={(e) => setValue(rangeKey, e.target.value)}
                      rows={5}
                    />
                    {getValue(rangeKey) && (
                      <button className={styles.clearBtn} onClick={() => clearNote(rangeKey)}>
                        <Trash2 size={11} /> Clear note
                      </button>
                    )}
                  </>
                )}
                {!endDate && (
                  <p className={styles.hint}>Click another date to complete the range</p>
                )}
                {/* Also allow a note for start date */}
                <div className={styles.divider} />
                <div className={styles.noteLabel}>Note for {startDate && `${MONTHS[startDate.month]} ${startDate.day}`}</div>
                <textarea
                  className={styles.textarea}
                  placeholder="Day-specific note…"
                  value={startDate ? getValue(getNoteKey(startDate)) : ''}
                  onChange={(e) => startDate && setValue(getNoteKey(startDate), e.target.value)}
                  rows={3}
                />
              </>
            )}
          </div>
        )}

        {activeTab === 'entries' && (
          <div className={styles.entriesList}>
            {dayNotes.length === 0 ? (
              <div className={styles.emptyHint}>
                <FileText size={28} opacity={0.3} />
                <p>No notes yet for {MONTHS[viewMonth]}</p>
              </div>
            ) : (
              dayNotes.map(({ key, day, text }) => (
                <div key={key} className={styles.entry}>
                  <div className={styles.entryHeader}>
                    <span className={styles.entryDay}>{MONTHS[viewMonth].slice(0,3)} {day}</span>
                    <button className={styles.entryDelete} onClick={() => clearNote(key)}>
                      <Trash2 size={10} />
                    </button>
                  </div>
                  <p className={styles.entryText}>{text}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
