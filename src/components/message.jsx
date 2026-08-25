import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const wordVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function AnimatedText({ text, style }) {
  return (
    <motion.p
      style={style}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      {text.split(" ").map((word, i) => (
        <motion.span key={i} variants={wordVariant} style={{ display: "inline-block", marginRight: "5px" }}>
          {word}
        </motion.span>
      ))}
    </motion.p>
  );
}

function Message() {
  return (
    <div style={styles.outer}>
      <section style={styles.inner}>
        <motion.div
          style={styles.topLine}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.span
          style={styles.label}
          initial={{ opacity: 0, letterSpacing: "8px" }}
          whileInView={{ opacity: 1, letterSpacing: "5px" }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          davet mektubu
        </motion.span>

        <motion.h2
          style={styles.heading}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          Sevgili arkadaşlar ve aile!
        </motion.h2>

        <AnimatedText
          style={styles.text}
          text="Bu bahar gerçekleşecek çok özel bir etkinliği duyurmaktan büyük mutluluk duyuyoruz — düğün resepsiyonumuz! En sevdiklerimiz olmadan bu gün asla tam olamazdı; bu nedenle sizi aramızda görmek ve bu neşeli anı birlikte kutlamak için sıcacık davet ediyoruz."
        />

        <AnimatedText
          style={{ ...styles.text, color: "#C9A96E", fontStyle: "italic" }}
          text="Bu unutulmaz anı sizinle paylaşmak için sabırsızlanıyoruz!"
        />

        <motion.div
          style={styles.ornament}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          ✦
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
    maxWidth: "640px",
    margin: "0 auto",
    padding: "100px 32px",
    textAlign: "center",
  },
  topLine: {
    width: "60px",
    height: "1px",
    backgroundColor: "#C9A96E",
    margin: "0 auto 32px",
    transformOrigin: "left",
  },
  label: {
    display: "block",
    fontFamily: "'Lato', sans-serif",
    fontSize: "10px",
    color: "#C9A96E",
    letterSpacing: "5px",
    textTransform: "uppercase",
    marginBottom: "20px",
  },
  heading: {
    fontFamily: "'Cormorant Garamond', serif",
    fontStyle: "italic",
    fontSize: "clamp(28px, 7vw, 42px)",
    color: "#F5F0E8",
    fontWeight: "400",
    marginBottom: "36px",
    lineHeight: 1.2,
  },
  text: {
    fontFamily: "'Lato', sans-serif",
    fontSize: "15px",
    color: "rgba(245, 240, 232, 0.75)",
    lineHeight: 1.9,
    marginBottom: "20px",
  },
  ornament: {
    marginTop: "40px",
    color: "#C9A96E",
    fontSize: "20px",
    opacity: 0.6,
  },
};

export default Message;
