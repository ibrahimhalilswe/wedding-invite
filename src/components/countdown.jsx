import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import coupleImg from "../assets/couple.jpg";

const TARGET_DATE = new Date("2026-09-26T15:30:00");

function calcTimeLeft() {
  const diff = TARGET_DATE - new Date();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function AnimatedNumber({ value }) {
  const display = String(value).padStart(2, "0");
  return (
    <div style={{ position: "relative", overflow: "hidden", height: "1.1em" }}>
      <AnimatePresence mode="popLayout">
        <motion.span
          key={display}
          style={{ display: "block" }}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {display}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function Countdown() {
  const [timeLeft, setTimeLeft] = useState(calcTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calcTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { value: timeLeft.days, label: "Gün" },
    { value: timeLeft.hours, label: "Saat" },
    { value: timeLeft.minutes, label: "Dakika" },
    { value: timeLeft.seconds, label: "Saniye" },
  ];

  return (
    <div style={styles.outer}>
      <section style={styles.inner}>
        <motion.span
          style={styles.label}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          geri sayım
        </motion.span>

        <motion.h2
          style={styles.heading}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Etkinliğe kalan süre
        </motion.h2>

        <motion.div
          style={styles.countdownRow}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {units.map((unit, i) => (
            <div key={unit.label} style={{ display: "flex", alignItems: "flex-start" }}>
              <div style={styles.unitGroup}>
                <div style={styles.numberBox}>
                  <AnimatedNumber value={unit.value} />
                </div>
                <span style={styles.unitLabel}>{unit.label}</span>
              </div>
              {i < units.length - 1 && <span style={styles.colon}>:</span>}
            </div>
          ))}
        </motion.div>

        <motion.div
          style={styles.imageWrapper}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={coupleImg} alt="Ömer ve Zeynep" style={styles.image} />
          <div style={styles.imageOverlay} />
        </motion.div>
      </section>
    </div>
  );
}

const styles = {
  outer: {
    width: "100%",
    backgroundColor: "#0D0B09",
  },
  inner: {
    maxWidth: "600px",
    margin: "0 auto",
    padding: "100px 24px",
    textAlign: "center",
  },
  label: {
    display: "block",
    fontFamily: "'Lato', sans-serif",
    fontSize: "10px",
    color: "#C9A96E",
    letterSpacing: "5px",
    textTransform: "uppercase",
    marginBottom: "16px",
  },
  heading: {
    fontFamily: "'Cormorant Garamond', serif",
    fontStyle: "italic",
    fontSize: "clamp(26px, 6vw, 38px)",
    color: "#F5F0E8",
    fontWeight: "400",
    marginBottom: "40px",
  },
  countdownRow: {
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "4px",
    marginBottom: "48px",
  },
  unitGroup: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
  },
  numberBox: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "clamp(44px, 13vw, 72px)",
    color: "#F5F0E8",
    fontWeight: "300",
    lineHeight: 1.1,
    minWidth: "clamp(52px, 15vw, 88px)",
  },
  unitLabel: {
    fontFamily: "'Lato', sans-serif",
    fontSize: "9px",
    color: "#C9A96E",
    letterSpacing: "2px",
    textTransform: "uppercase",
    marginTop: "6px",
  },
  colon: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "clamp(36px, 10vw, 60px)",
    color: "#C9A96E",
    lineHeight: 1.1,
    paddingBottom: "24px",
    alignSelf: "flex-start",
    marginTop: "2px",
  },
  imageWrapper: {
    borderRadius: "16px",
    overflow: "hidden",
    position: "relative",
  },
  image: {
    width: "100%",
    display: "block",
    objectFit: "cover",
  },
  imageOverlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to top, rgba(13,11,9,0.5) 0%, transparent 50%)",
  },
};

export default Countdown;
