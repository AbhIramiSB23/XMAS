
import { useEffect, useState } from "react";

const CountdownUnlock = () => {
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const christmas = new Date(now.getFullYear(), 11, 25);

      const nextChristmas =
        now >= new Date(now.getFullYear(), 11, 26)
          ? new Date(now.getFullYear() + 1, 11, 25)
          : christmas;

      const difference = nextChristmas - now;

      if (difference <= 0) {
        setUnlocked(true);
        return;
      }

      setUnlocked(false);

      setTime({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateTimer();

    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="premium-unlock">
      <div className="section-inner premium-inner">

        <div className="premium-countdown">
          <p className="eyebrow eyebrow-light">A Christmas Surprise</p>

          <h2>Something Lovely Is Waiting</h2>

          <p className="premium-intro">
            Count down to Christmas Day and discover our premium bouquet.
          </p>

          {unlocked ? (
            <h3 className="countdown-message">
              Merry Christmas! Your bouquet is unlocked! 🎄
            </h3>
          ) : (
            <>
              <div className="countdown-timer">
                {Object.entries(time).map(([label, value]) => (
                  <div className="countdown-tile" key={label}>
                    <strong>{String(value).padStart(2, "0")}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>

              <p className="countdown-unlock-date">
                Unlocks December 25 ✦
              </p>
            </>
          )}
        </div>

        <div className={`premium-bouquet ${unlocked ? "is-unlocked" : "is-locked"}`}>

          <div className="premium-bouquet-photo">
            <img
              src="https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1000&q=85"
              alt="Christmas bouquet"
            />

            {!unlocked && (
              <div className="premium-lock-overlay">
                <strong>Wrapped Until Christmas ✦</strong>
              </div>
            )}
          </div>

          <div className="premium-bouquet-info">
            <p className="eyebrow">Premium Christmas Bouquet</p>

            <h3>Midnight Noël</h3>

            <p>
              Beautiful winter flowers with greenery and Christmas magic.
            </p>

            {unlocked ? (
              <div className="premium-reveal-details">
                <strong>₹3,490</strong>
                <span>Now Unlocked!</span>
              </div>
            ) : (
              <span className="premium-status">
                A Little Surprise Is On Its Way
              </span>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default CountdownUnlock;
