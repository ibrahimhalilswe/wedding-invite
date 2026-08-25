import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function RSVP() {
  const [form, setForm] = useState({ name: "", attendance: "", guestCount: "", dietary: "", drink: "" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  const fields = [
    { name: "name", label: "Adınız Soyadınız", type: "text", required: true },
    { name: "guestCount", label: "Ailenizden kaç kişi gelecek?", type: "number" },
    { name: "dietary", label: "Diyet kısıtlamalarınız var mı?" },
    { name: "drink", label: "İçecek tercihiniz nedir?" },
  ];

  return (
    <div style={styles.outer}>
      <section style={styles.inner}>
        <motion.span
          style={styles.label}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          katılım
        </motion.span>

        <motion.h2
          style={styles.heading}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          Lütfen katılımınızı onaylayın
        </motion.h2>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="thank"
              style={styles.thankYou}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div style={styles.thankIcon}>✦</div>
              <p style={styles.thankTitle}>Teşekkürler, {form.name || "sevgili misafirimiz"}!</p>
              <p style={styles.thankSub}>Yanıtınızı aldık. Yakında görüşmek üzere!</p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              style={styles.form}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {fields.map((field, i) => (
                <motion.div
                  key={field.name}
                  style={styles.field}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 * i }}
                >
                  <label style={styles.fieldLabel}>{field.label}</label>
                  <div style={styles.inputWrapper}>
                    <input
                      type={field.type || "text"}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                      onFocus={() => setFocused(field.name)}
                      onBlur={() => setFocused("")}
                      required={field.required}
                      style={styles.input}
                      min={field.type === "number" ? "0" : undefined}
                    />
                    <motion.div
                      style={styles.inputLine}
                      animate={{ scaleX: focused === field.name ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                    <div style={styles.inputLineBase} />
                  </div>
                </motion.div>
              ))}

              <motion.div
                style={styles.field}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <label style={styles.fieldLabel}>Gelecek misiniz?</label>
                <div style={styles.radioGroup}>
                  {[
                    { value: "yes", label: "Evet, geleceğim" },
                    { value: "no", label: "Maalesef gelemeyeceğim :(" },
                    { value: "later", label: "Biraz sonra bildiririm" },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      style={{
                        ...styles.radioLabel,
                        color: form.attendance === opt.value ? "#C9A96E" : "rgba(245,240,232,0.6)",
                        borderColor: form.attendance === opt.value ? "rgba(201,169,110,0.5)" : "rgba(245,240,232,0.1)",
                      }}
                    >
                      <input type="radio" name="attendance" value={opt.value} checked={form.attendance === opt.value} onChange={handleChange} style={{ display: "none" }} />
                      <span style={{ ...styles.radioCircle, borderColor: form.attendance === opt.value ? "#C9A96E" : "rgba(245,240,232,0.3)", backgroundColor: form.attendance === opt.value ? "#C9A96E" : "transparent" }} />
                      {opt.label}
                    </label>
                  ))}
                </div>
              </motion.div>

              <motion.button
                type="submit"
                style={styles.button}
                whileHover={{ backgroundColor: "#C9A96E", color: "#0D0B09" }}
                whileTap={{ scale: 0.97 }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                GÖNDER
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}

const styles = {
  outer: { width: "100%", backgroundColor: "#0D0B09" },
  inner: { maxWidth: "600px", margin: "0 auto", padding: "100px 32px", textAlign: "center" },
  label: { display: "block", fontFamily: "'Lato', sans-serif", fontSize: "10px", color: "#C9A96E", letterSpacing: "5px", textTransform: "uppercase", marginBottom: "16px" },
  heading: { fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "clamp(26px, 6vw, 38px)", color: "#F5F0E8", fontWeight: "400", marginBottom: "48px" },
  form: { display: "flex", flexDirection: "column", gap: "32px", textAlign: "left" },
  field: { display: "flex", flexDirection: "column", gap: "12px" },
  fieldLabel: { fontFamily: "'Lato', sans-serif", fontSize: "11px", color: "#C9A96E", letterSpacing: "2px", textTransform: "uppercase" },
  inputWrapper: { position: "relative" },
  input: { width: "100%", background: "transparent", border: "none", outline: "none", padding: "8px 0", fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", color: "#F5F0E8" },
  inputLineBase: { position: "absolute", bottom: 0, left: 0, right: 0, height: "1px", backgroundColor: "rgba(245,240,232,0.15)" },
  inputLine: { position: "absolute", bottom: 0, left: 0, right: 0, height: "1px", backgroundColor: "#C9A96E", transformOrigin: "left", zIndex: 1 },
  radioGroup: { display: "flex", flexDirection: "column", gap: "10px" },
  radioLabel: { display: "flex", alignItems: "center", gap: "12px", fontFamily: "'Lato', sans-serif", fontSize: "14px", padding: "12px 16px", border: "1px solid", borderRadius: "8px", cursor: "pointer", transition: "all 0.2s" },
  radioCircle: { width: "14px", height: "14px", borderRadius: "50%", border: "1.5px solid", flexShrink: 0, transition: "all 0.2s" },
  button: { backgroundColor: "transparent", color: "#C9A96E", border: "1px solid #C9A96E", padding: "16px", fontFamily: "'Lato', sans-serif", fontSize: "11px", letterSpacing: "4px", fontWeight: "700", cursor: "pointer", borderRadius: "4px", marginTop: "8px", transition: "all 0.3s" },
  thankYou: { padding: "60px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" },
  thankIcon: { color: "#C9A96E", fontSize: "28px", marginBottom: "8px" },
  thankTitle: { fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "28px", color: "#F5F0E8" },
  thankSub: { fontFamily: "'Lato', sans-serif", fontSize: "13px", color: "rgba(245,240,232,0.55)", letterSpacing: "1px" },
};

export default RSVP;
