import { useEffect, useState } from 'react';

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

  return (
    <div className="countdown-box" aria-label="Tiempo restante para participar">
      <span className="countdown-label">
        {time.expired ? 'INSCRIPCIÓN FINALIZADA' : 'EL SORTEO CIERRA EN:'}
      </span>
      <div className="countdown-grid">
        <div className="cd-item">
          <span className="cd-num">{time.days}</span>
          <span className="cd-unit">Días</span>
        </div>
        <span className="cd-sep">:</span>
        <div className="cd-item">
          <span className="cd-num">{time.hours}</span>
          <span className="cd-unit">Hs</span>
        </div>
        <span className="cd-sep">:</span>
        <div className="cd-item">
          <span className="cd-num">{time.mins}</span>
          <span className="cd-unit">Min</span>
        </div>
        <span className="cd-sep">:</span>
        <div className="cd-item">
          <span className="cd-num">{time.secs}</span>
          <span className="cd-unit">Seg</span>
        </div>
      </div>
    </div>
  );
}
