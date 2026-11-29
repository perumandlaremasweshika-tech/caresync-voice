import { useState } from "react";
import "./App.css";

function App() {
  const [patient, setPatient] = useState("");
  const [medicine, setMedicine] = useState("");
  const [time, setTime] = useState("");
  const [language, setLanguage] = useState("Telugu");
  const [duration, setDuration] = useState("");
  const [verified, setVerified] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);
  const [reminder, setReminder] = useState(null);

function createReminder(e) {
  e.preventDefault();

  if (!verified) {
    alert("Please verify the medication instructions first.");
    return;
  }

  if (!patient || !medicine || !duration || Number(duration) < 1 || !time) {
    alert("Please fill in all fields with valid details.");
    return;
  }

  setAcknowledged(false);
  setVerified(false);
  setReminder({ patient, medicine, duration, time, language });
}


function speakReminder() {
  if (!reminder || !window.speechSynthesis) {
    alert("Voice playback is not supported");
    return;
  }

  const formattedTime = new Date(
    `2000-01-01T${reminder.time}`
  ).toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
const spokenMedicine =
  reminder.medicine.toUpperCase() === "BP"
    ? "బి పి"
    : reminder.medicine;

const message =
  reminder.language === "Telugu"
    ? `నమస్కారం ${reminder.patient}. దయచేసి మీ మందు ${spokenMedicine} ను ${formattedTime} గంటలకు తీసుకోండి.`
    : reminder.language === "Hindi"
    ? `नमस्ते ${reminder.patient}. कृपया अपनी दवा ${reminder.medicine} ${formattedTime} बजे लें।`
    : `Hello ${reminder.patient}. Please take your medicine ${reminder.medicine} at ${formattedTime}.`;
  

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(message);
  speech.rate = 0.85;
speech.pitch = 1;

  speech.lang =
    reminder.language === "Telugu" ? "te-IN" :
    reminder.language === "Hindi" ? "hi-IN" : "en-IN";

  window.speechSynthesis.speak(speech);
}
  
  

  return (
    <main className="app">
      <header>
        <h1>♡ CareSync Voice</h1>
        <p>Your health, our priority.</p>
      </header>

      <section className="form-card">
        <h2>Create Medication Reminder</h2>
        <p>Enter the prescribed medication details.</p>

        <form onSubmit={createReminder}>
          <label>Patient Name</label>
          <input
            value={patient}
            onChange={(e) => setPatient(e.target.value)}
            placeholder="Enter patient name"
          />

          <label>Medicine Name</label>
          <input
            value={medicine}
            onChange={(e) => setMedicine(e.target.value)}
            placeholder="Enter prescribed medicine"
          />
          
          <label>Medication Duration (days)</label>
          <input
            type="number"
            min="1"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="Enter number of days"
         />

          <label>Reminder Time</label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <label>Preferred Language</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option>Telugu</option>
            <option>Hindi</option>
            <option>English</option>
          </select> 
          <button type="submit">Create Reminder</button>
          <label className="verification">
  <input
    type="checkbox"
    checked={verified}
    onChange={(e) => setVerified(e.target.checked)}
  />
  I confirm that the medication details match the prescription.
</label>
        </form>
      </section>

{reminder && (
  <section className="reminder-card">
    <h2>Medication Reminder</h2>

    <p>
      <strong>Patient:</strong> {reminder.patient}
    </p>

    <p>
      <strong>Medicine:</strong> {reminder.medicine}
    </p>

    <p>
      <strong>Duration:</strong> {reminder.duration} days
    </p>

    <p>
      <strong>Time:</strong> {reminder.time}
    </p>

    <p>
      <strong>Language:</strong> {reminder.language}
    </p>

    <button onClick={speakReminder}>
      Play Voice Reminder
    </button>

    <button onClick={() => setAcknowledged(true)}>
      ✓ I have received this reminder
    </button>

    {acknowledged && (
      <p
        className="success-message"
        style={{ color: "green", fontWeight: "bold" }}
      >
        ✓ Acknowledged — Patient received the reminder.
      </p>
    )}

    <p>Making healthcare communication easier.</p>
  </section>
)}

<p className="disclaimer">
  Demo only. Verify medication instructions with healthcare staff.
</p> 

      <footer>Making healthcare communication easier.</footer>
    </main>
  );
}

export default App;