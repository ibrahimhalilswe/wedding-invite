import Hero from "./components/hero";
import Message from "./components/message";
import Timeline from "./components/timeline";
import Countdown from "./components/countdown";
import DressCode from "./components/dresscode";
import RSVP from "./components/rsvp";
import Contact from "./components/contact";
import WelcomeModal from "./components/welcomemodal";
import MusicPlayer from "./components/musicplayer";

function App() {
  return (
    <main style={{ backgroundColor: "#0D0B09" }}>
      <WelcomeModal />
      <Hero />
      <Message />
      <Timeline />
      <Countdown />
      <DressCode />
      <RSVP />
      <Contact />
      <MusicPlayer />
    </main>
  );
}

export default App;
