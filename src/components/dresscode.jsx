import { motion } from "framer-motion";
import groupImg from "../assets/group.jpg";
import menImg from "../assets/men.jpg";
import ladiesImg from "../assets/ladies.jpg";

function DressCode() {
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
          kıyafet
        </motion.span>

        <motion.h2
          style={styles.heading}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          Kıyafet kuralları
        </motion.h2>

        <motion.p
          style={styles.text}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Kıyafetinizin kutlamamızın stilini yansıtmasını çok isteriz!
        </motion.p>

        <motion.div
          style={styles.groupWrapper}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.01 }}
        >
          <img src={groupImg} alt="Kıyafet stili" style={styles.groupImage} />
          <div style={styles.imageOverlay} />
        </motion.div>

        <div style={styles.outfitRow}>
          <motion.div
            style={styles.outfitCard}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.02 }}
          >
            <div style={styles.outfitImageWrapper}>
              <img src={menImg} alt="Erkek kıyafet" style={styles.outfitImage} />
              <div style={styles.imageOverlay} />
            </div>
            <div style={styles.cardLabel}>
              <span style={styles.cardTitle}>Erkekler için</span>
              <span style={styles.cardSub}>Takım elbise veya şık günlük</span>
            </div>
          </motion.div>

          <motion.div
            style={styles.outfitCard}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.02 }}
          >
            <div style={styles.outfitImageWrapper}>
              <img src={ladiesImg} alt="Bayan kıyafet" style={styles.outfitImage} />
              <div style={styles.imageOverlay} />
            </div>
            <div style={styles.cardLabel}>
              <span style={styles.cardTitle}>Bayanlar için</span>
              <span style={styles.cardSub}>Anarkali takım, lehengha veya sari</span>
            </div>
          </motion.div>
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
    fontSize: "clamp(28px, 7vw, 42px)",
    color: "#F5F0E8",
    fontWeight: "400",
    marginBottom: "16px",
  },
  text: {
    fontFamily: "'Lato', sans-serif",
    fontSize: "14px",
    color: "rgba(245,240,232,0.6)",
    letterSpacing: "1px",
    marginBottom: "36px",
  },
  groupWrapper: {
    borderRadius: "16px",
    overflow: "hidden",
    marginBottom: "16px",
    position: "relative",
    cursor: "default",
  },
  groupImage: {
    width: "100%",
    display: "block",
    objectFit: "cover",
    maxHeight: "280px",
  },
  imageOverlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to top, rgba(13,11,9,0.4) 0%, transparent 60%)",
  },
  outfitRow: {
    display: "flex",
    gap: "12px",
  },
  outfitCard: {
    flex: 1,
    borderRadius: "12px",
    overflow: "hidden",
    border: "1px solid rgba(201,169,110,0.15)",
    cursor: "default",
  },
  outfitImageWrapper: {
    position: "relative",
    overflow: "hidden",
  },
  outfitImage: {
    width: "100%",
    height: "200px",
    display: "block",
    objectFit: "cover",
  },
  cardLabel: {
    padding: "14px 12px",
    backgroundColor: "#161210",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  cardTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "16px",
    color: "#C9A96E",
    fontWeight: "500",
  },
  cardSub: {
    fontFamily: "'Lato', sans-serif",
    fontSize: "11px",
    color: "rgba(245,240,232,0.55)",
    letterSpacing: "0.5px",
    lineHeight: 1.5,
  },
};

export default DressCode;
