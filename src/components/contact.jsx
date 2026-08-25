import { motion } from "framer-motion";

function Contact() {
  return (
    <div style={styles.outer}>
      <section style={styles.inner}>
        <motion.div style={styles.topLine} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} />

        <motion.span style={styles.label} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }}>
          iletişim
        </motion.span>

        <motion.h2 style={styles.heading} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}>
          Organizasyon bilgileri
        </motion.h2>

        <motion.p style={styles.text} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.4 }}>
          Herhangi bir sorunuz olursa Ömer ve Zeynep ile her zaman iletişime geçebilirsiniz
        </motion.p>

        <motion.div style={styles.phones} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.5 }}>
          <motion.a href="tel:+31658462113" style={styles.phone} whileHover={{ color: "#F5F0E8", letterSpacing: "2px" }} transition={{ duration: 0.3 }}>
            +31 658 462 113
          </motion.a>
          <motion.a href="tel:+447662993881" style={styles.phone} whileHover={{ color: "#F5F0E8", letterSpacing: "2px" }} transition={{ duration: 0.3 }}>
            +44 766 299 3881
          </motion.a>
        </motion.div>

        <motion.div style={styles.divider} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.6 }} />

        <motion.p style={styles.giftText} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.7 }}>
          Varlığınız düğünümüz için tek ihtiyacımız olan şeydir. Hediye vermek isterseniz, birlikte yürüyeceğimiz yolculuğumuza yapacağınız bir katkı bizim için çok değerli olacaktır.
        </motion.p>

        <motion.p style={styles.giftQuote} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.8 }}>
          Bu anı bizimle kutladığınız için teşekkür ederiz.
        </motion.p>

        <motion.div style={styles.footer} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.9 }}>
          <span style={styles.footerText}>Ömer &amp; Zeynep</span>
          <span style={styles.footerDot}>·</span>
          <span style={styles.footerText}>26.09.2026</span>
          <span style={styles.footerDot}>·</span>
          <span style={styles.footerText}>The Barn Tea</span>
        </motion.div>
      </section>
    </div>
  );
}

const styles = {
  outer: { width: "100%", backgroundColor: "#100E0C" },
  inner: { maxWidth: "600px", margin: "0 auto", padding: "100px 32px 60px", textAlign: "center" },
  topLine: { width: "60px", height: "1px", backgroundColor: "#C9A96E", margin: "0 auto 32px", transformOrigin: "left" },
  label: { display: "block", fontFamily: "'Lato', sans-serif", fontSize: "10px", color: "#C9A96E", letterSpacing: "5px", textTransform: "uppercase", marginBottom: "16px" },
  heading: { fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "clamp(28px, 7vw, 42px)", color: "#F5F0E8", fontWeight: "400", marginBottom: "24px" },
  text: { fontFamily: "'Lato', sans-serif", fontSize: "14px", color: "rgba(245,240,232,0.55)", lineHeight: 1.8, marginBottom: "28px" },
  phones: { display: "flex", flexDirection: "column", gap: "8px", marginBottom: "36px" },
  phone: { display: "block", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "clamp(22px, 5vw, 28px)", color: "#C9A96E", textDecoration: "none", letterSpacing: "1px", transition: "all 0.3s" },
  divider: { width: "40px", height: "1px", backgroundColor: "rgba(201,169,110,0.4)", margin: "0 auto 32px", transformOrigin: "left" },
  giftText: { fontFamily: "'Lato', sans-serif", fontSize: "14px", color: "rgba(245,240,232,0.55)", lineHeight: 1.9, marginBottom: "20px" },
  giftQuote: { fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "20px", color: "#C9A96E", marginBottom: "20px" },
  footer: { borderTop: "1px solid rgba(201,169,110,0.15)", marginTop: "60px", paddingTop: "24px", display: "flex", justifyContent: "center", alignItems: "center", gap: "12px", flexWrap: "wrap" },
  footerText: { fontFamily: "'Lato', sans-serif", fontSize: "11px", color: "rgba(201,169,110,0.5)", letterSpacing: "2px", textTransform: "uppercase" },
  footerDot: { color: "rgba(201,169,110,0.3)", fontSize: "12px" },
};

export default Contact;
