import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function WelcomeModal() {
  const [open, setOpen] = useState(true);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          style={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            style={styles.modal}
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Köşe süslemeleri */}
            <div style={{ ...styles.corner, top: 12, left: 12, borderTop: "1px solid #C9A96E", borderLeft: "1px solid #C9A96E" }} />
            <div style={{ ...styles.corner, top: 12, right: 12, borderTop: "1px solid #C9A96E", borderRight: "1px solid #C9A96E" }} />
            <div style={{ ...styles.corner, bottom: 12, left: 12, borderBottom: "1px solid #C9A96E", borderLeft: "1px solid #C9A96E" }} />
            <div style={{ ...styles.corner, bottom: 12, right: 12, borderBottom: "1px solid #C9A96E", borderRight: "1px solid #C9A96E" }} />

            <motion.span
              style={styles.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              26 · 09 · 2026
            </motion.span>

            <motion.div
              style={styles.dividerTop}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />

            <motion.h2
              style={styles.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              Ömer & Zeynep
            </motion.h2>

            <motion.p
              style={styles.subtitle}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              Düğün törenimize<br />davetlisiniz
            </motion.p>

            <motion.div
              style={styles.dividerTop}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            />

            <motion.button
              style={styles.button}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              whileHover={{ backgroundColor: "#C9A96E", color: "#0D0B09" }}
              whileTap={{ scale: 0.96 }}
            >
              Daveti Keşfet
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const styles = {
  backdrop: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(13, 11, 9, 0.92)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: "24px",
  },
  modal: {
    backgroundColor: "#161210",
    border: "1px solid rgba(201, 169, 110, 0.25)",
    borderRadius: "4px",
    padding: "40px 28px",
    maxWidth: "360px",
    width: "100%",
    textAlign: "center",
    position: "relative",
  },
  corner: {
    position: "absolute",
    width: "16px",
    height: "16px",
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
  dividerTop: {
    width: "40px",
    height: "1px",
    backgroundColor: "rgba(201,169,110,0.4)",
    margin: "0 auto 20px",
    transformOrigin: "center",
  },
  title: {
    fontFamily: "'Cormorant Garamond', serif",
    fontStyle: "italic",
    fontSize: "clamp(32px, 8vw, 44px)",
    color: "#C9A96E",
    fontWeight: "400",
    marginBottom: "16px",
    lineHeight: 1,
  },
  subtitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "clamp(16px, 4vw, 20px)",
    color: "#F5F0E8",
    fontWeight: "400",
    lineHeight: 1.5,
    marginBottom: "20px",
    opacity: 0.85,
  },
  button: {
    marginTop: "8px",
    backgroundColor: "transparent",
    color: "#C9A96E",
    border: "1px solid rgba(201,169,110,0.5)",
    padding: "12px 32px",
    fontFamily: "'Lato', sans-serif",
    fontSize: "10px",
    letterSpacing: "4px",
    textTransform: "uppercase",
    cursor: "pointer",
    borderRadius: "2px",
    transition: "all 0.3s",
  },
};

export default WelcomeModal;
