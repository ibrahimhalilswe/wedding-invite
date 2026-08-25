import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import music from "../assets/music.mp3";

function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio(music);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    return () => {
      audioRef.current.pause();
      audioRef.current = null;
    };
  }, []);

  function toggle() {
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setPlaying(!playing);
  }

  return (
    <motion.button
      onClick={toggle}
      style={styles.button}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.1 }}
      title={playing ? "Müziği durdur" : "Müziği çal"}
    >
      {playing ? "⏸" : "▶"}
    </motion.button>
  );
}

const styles = {
  button: {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    zIndex: 999,
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    backgroundColor: "#C9A96E",
    color: "#0D0B09",
    border: "none",
    fontSize: "18px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 20px rgba(201,169,110,0.4)",
  },
};

export default MusicPlayer;