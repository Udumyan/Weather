import { useEffect, useState } from "react";
import "../Clock.css";
const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="clock">
      <p className="clock-date">{time.toLocaleDateString()}</p>
      <p className="clock-time">{time.toLocaleTimeString()}</p>
    </div>
  );
};

export default Clock;

