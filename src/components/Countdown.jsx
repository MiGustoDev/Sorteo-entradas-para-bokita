import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

function getTimeLeft(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  return {
    expired: diff === 0,
    days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0'),
    hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0'),
    mins: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0'),
    secs: String(Math.floor((diff / 1000) % 60)).padStart(2, '0'),
  };
}

function RollingDigit({ value }) {
  return (
    <span className="cd-num-wrap">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          className="cd-num"
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -12, opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Countdown({ targetDate }) {
  const targetMs = targetDate.getTime();
  const [time, setTime] = useState(() => getTimeLeft(targetMs));

  useEffect(() => {
    setTime(getTimeLeft(targetMs));
    const id = setInterval(() => {
      const next = getTimeLeft(targetMs);
      setTime(next);
      if (next.expired) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, [targetMs]);

  const units = [
    { key: 'days', value: time.days, label: 'Días' },
    { key: 'hours', value: time.hours, label: 'Hs' },
    { key: 'mins', value: time.mins, label: 'Min' },
    { key: 'secs', value: time.secs, label: 'Seg' },
  ];

  return (
    <motion.div
      className="countdown-box"
      aria-label="Tiempo restante para participar"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="countdown-head">
        <span className="pulse-dot" aria-hidden="true" />
        <span className="countdown-label">
          {time.expired ? 'INSCRIPCIÓN FINALIZADA' : 'EL SORTEO CIERRA EN'}
        </span>
      </div>

      <div className="countdown-grid">
        {units.map((u, idx) => (
          <div className="cd-group" key={u.key}>
            <div className="cd-item">
              <RollingDigit value={u.value} />
              <span className="cd-unit">{u.label}</span>
            </div>
            {idx < units.length - 1 && (
              <span className="cd-sep" aria-hidden="true">
                :
              </span>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
