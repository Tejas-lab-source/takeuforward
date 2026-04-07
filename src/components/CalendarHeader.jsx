import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sun } from 'lucide-react';
import styles from './CalendarHeader.module.css';

const MONTH_IMAGES = {
  0: { url: 'https://images.unsplash.com/photo-1551582045-6ec9c11d8697?w=800&q=80', caption: 'Winter Peaks' },
  1: { url: 'https://images.unsplash.com/photo-1612637968894-660373e23b03?w=800&q=80', caption: 'Misty Forests' },
  2: { url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80', caption: 'Spring Bloom' },
  3: { url: 'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=800&q=80', caption: 'Cherry Blossoms' },
  4: { url: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80', caption: 'Golden Meadows' },
  5: { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', caption: 'Ocean Horizon' },
  6: { url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80', caption: 'Mountain Vista' },
  7: { url: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=800&q=80', caption: 'Lavender Fields' },
  8: { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80', caption: 'Autumn Trail' },
  9: { url: 'https://images.unsplash.com/photo-1476611317561-60117649dd94?w=800&q=80', caption: 'Fall Colors' },
  10: { url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80', caption: 'Foggy Forest' },
  11: { url: 'https://images.unsplash.com/photo-1457269449834-928af64c684d?w=800&q=80', caption: 'Snow Silence' },
};

export default function CalendarHeader({ viewMonth, viewYear, MONTHS, goToPrevMonth, goToNextMonth, goToToday, theme, setTheme }) {
  const img = MONTH_IMAGES[viewMonth];
  const [imgLoaded, setImgLoaded] = useState(false);

  const themes = [
    { id: 'blue', color: '#1a6fc4' },
    { id: 'forest', color: '#1a7c52' },
    { id: 'rose', color: '#c4365a' },
    { id: 'amber', color: '#b45309' },
    { id: 'violet', color: '#7c3aed' },
  ];

  return (
    <div className={styles.header}>
      <div className={styles.imageWrap}>
        <div className={`${styles.imageSkeleton} ${imgLoaded ? styles.hidden : ''}`} />
        <img
          src={img.url}
          alt={img.caption}
          className={`${styles.heroImage} ${imgLoaded ? styles.loaded : ''}`}
          onLoad={() => setImgLoaded(true)}
        />
        <div className={styles.imageOverlay} />
        <div className={styles.imageBadge}>{img.caption}</div>
        <div className={styles.chevronShape} />
      </div>

      <div className={styles.monthBanner}>
        <div className={styles.monthNav}>
          <button className={styles.navBtn} onClick={goToPrevMonth} aria-label="Previous month">
            <ChevronLeft size={18} />
          </button>
          <div className={styles.monthInfo}>
            <span className={styles.yearLabel}>{viewYear}</span>
            <span className={styles.monthLabel}>{MONTHS[viewMonth].toUpperCase()}</span>
          </div>
          <button className={styles.navBtn} onClick={goToNextMonth} aria-label="Next month">
            <ChevronRight size={18} />
          </button>
        </div>

        <div className={styles.controls}>
          <button className={styles.todayBtn} onClick={goToToday}>
            <Sun size={13} />
            Today
          </button>
          <div className={styles.themeSwatches}>
            {themes.map(t => (
              <button
                key={t.id}
                className={`${styles.swatch} ${theme === t.id ? styles.activeSwatch : ''}`}
                style={{ background: t.color }}
                onClick={() => setTheme(t.id)}
                aria-label={`Theme ${t.id}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
