import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import coupleImg from "../assets/couple_ust.webp";

const words = ["Düğün", "törenimize", "davetlisiniz!"];

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} style={styles.section}>
      {/* Parallax fotoğraf */}
      <motion.div style={{ ...styles.imageWrapper, y: imgY }}>
        <img src={coupleImg} alt="Ömer ve Zeynep" style={styles.image} />
        <div style={styles.overlay} />
      </motion.div>

      {/* İçerik */}
      <motion.div style={{ ...styles.content, y: textY, opacity }}>
        {/* Üst bilgi çubuğu */}
        <motion.div
          style={styles.infoBar}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div style={styles.infoItem}>
            <span style={styles.infoValue}>26.09.2026</span>
            <span style={styles.infoLabel}>tarih</span>
          </div>
          <div style={styles.goldLine} />
          <div style={styles.infoItem}>
            <span style={styles.infoValue}>The Barn Tea</span>
            <span style={styles.infoLabel}>mekan</span>
          </div>
        </motion.div>

        {/* İsimler */}
        <motion.h2
          style={styles.names}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          Ömer & Zeynep
        </motion.h2>

        {/* Altın çizgi */}
        <motion.div
          style={styles.divider}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Başlık — kelime kelime animasyon */}
        <div style={styles.headlineWrapper}>
          {words.map((word, i) => (
            <motion.span
              key={i}
              style={styles.headlineWord}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
          ))}
        </div>

        {/* Alt metin */}
        <motion.p
          style={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.7 }}
        >
          Hayatımızın en güzel gününü birlikte kutlayalım
        </motion.p>

        {/* Scroll göstergesi */}
        <motion.div
          style={styles.scrollIndicator}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.2 }}
        >
          <motion.div
            style={styles.scrollDot}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

const styles = {
  section: {
    position: "relative",
    width: "100%",
    height: "100vh",
    minHeight: "600px",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  imageWrapper: {
    position: "absolute",
    inset: "-10%",
    zIndex: 0,
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to bottom, rgba(13,11,9,0.55) 0%, rgba(13,11,9,0.35) 50%, rgba(13,11,9,0.8) 100%)",
  },
  content: {
    position: "relative",
    zIndex: 1,
    textAlign: "center",
    padding: "0 24px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0",
  },
  infoBar: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    marginBottom: "32px",
  },
  infoItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "3px",
  },
  infoValue: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "16px",
    color: "#F5F0E8",
    letterSpacing: "2px",
    fontWeight: "400",
  },
  infoLabel: {
    fontFamily: "'Lato', sans-serif",
    fontSize: "10px",
    color: "#C9A96E",
    letterSpacing: "3px",
    textTransform: "uppercase",
  },
  goldLine: {
    width: "1px",
    height: "36px",
    background: "linear-gradient(to bottom, transparent, #C9A96E, transparent)",
  },
  names: {
    fontFamily: "'Cormorant Garamond', serif",
    fontStyle: "italic",
    fontSize: "clamp(40px, 12vw, 80px)",
    color: "#C9A96E",
    fontWeight: "400",
    letterSpacing: "2px",
    lineHeight: 1,
    marginBottom: "20px",
  },
  divider: {
    width: "80px",
    height: "1px",
    backgroundColor: "#C9A96E",
    marginBottom: "24px",
    transformOrigin: "left",
  },
  headlineWrapper: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "0 12px",
    marginBottom: "20px",
    overflow: "hidden",
    padding: "4px 0",
  },
  headlineWord: {
    display: "inline-block",
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "clamp(22px, 5vw, 34px)",
    color: "#F5F0E8",
    fontWeight: "600",
    letterSpacing: "1px",
  },
  subtitle: {
    fontFamily: "'Lato', sans-serif",
    fontSize: "13px",
    color: "rgba(245, 240, 232, 0.6)",
    letterSpacing: "3px",
    textTransform: "uppercase",
    marginBottom: "48px",
  },
  scrollIndicator: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
  },
  scrollDot: {
    width: "1px",
    height: "48px",
    background: "linear-gradient(to bottom, #C9A96E, transparent)",
  },
};

export default Hero;
