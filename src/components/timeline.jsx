import { motion } from "framer-motion";

const events = [
  { time: "15:30", name: "Düğün töreni" },
  { time: "17:00", name: "Kokteyl saati" },
  { time: "19:00", name: "Akşam yemeği" },
  { time: "20:00", name: "İlk dans" },
  { time: "20:15", name: "Parti" },
  { time: "01:45", name: "Kapanış" },
];

function Timeline() {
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
          program
        </motion.span>

        <motion.h2
          style={styles.heading}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          Etkinlik programı
        </motion.h2>

        <motion.div
          style={styles.dateBadge}
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          26 Eylül 2026
        </motion.div>

        <div style={styles.list}>
          {events.map((event, i) => (
            <motion.div
              key={i}
              style={styles.row}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
            >
              <span style={styles.time}>{event.time}</span>
              <div style={styles.dotWrapper}>
                <div style={styles.dot} />
                {i < events.length - 1 && <div style={styles.connector} />}
              </div>
              <span style={styles.eventName}>{event.name}</span>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

const styles = {
  outer: {
    width: "100%",
    backgroundColor: "#100E0C",
  },
  inner: {
    maxWidth: "600px",
    margin: "0 auto",
    padding: "100px 32px",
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
    fontSize: "clamp(28px, 7vw, 42px)",
    color: "#F5F0E8",
    fontWeight: "400",
    marginBottom: "28px",
  },
  dateBadge: {
    display: "inline-block",
    border: "1px solid rgba(201, 169, 110, 0.4)",
    borderRadius: "24px",
    padding: "8px 28px",
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "16px",
    color: "#C9A96E",
    letterSpacing: "2px",
    marginBottom: "48px",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "left",
  },
  row: {
    display: "flex",
    alignItems: "flex-start",
    gap: "20px",
    width: "100%",
    maxWidth: "360px",
    position: "relative",
  },
  time: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "16px",
    color: "#C9A96E",
    minWidth: "52px",
    paddingTop: "2px",
    letterSpacing: "1px",
  },
  dotWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: "6px",
  },
  dot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    backgroundColor: "#C9A96E",
    flexShrink: 0,
  },
  connector: {
    width: "1px",
    height: "36px",
    background: "linear-gradient(to bottom, #C9A96E, rgba(201,169,110,0.1))",
    margin: "4px 0",
  },
  eventName: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "20px",
    color: "#F5F0E8",
    paddingBottom: "24px",
    letterSpacing: "0.5px",
  },
};

export default Timeline;
