// Audio Synthesis utility using Web Audio API and Speech Synthesis

// Initialize Web Audio Context lazily
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

// Play a synthesized sound effect
export const playSoundEffect = (type, isEnabled = true) => {
  if (!isEnabled) return;
  
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    if (type === "click") {
      // Short blip
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(400, now + 0.08);
      
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } 
    else if (type === "correct") {
      // Upward sparkling chime
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + idx * 0.07);
        
        gain.gain.setValueAtTime(0.08, now + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.25);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.25);
      });
    } 
    else if (type === "wrong") {
      // Disappointing buzz/slide down
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.linearRampToValueAtTime(90, now + 0.4);
      
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    } 
    else if (type === "catch") {
      // Cute bubble pop
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.12);
      
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    } 
    else if (type === "powerup") {
      // Dramatic rising frequency sweep (Monster transformation style)
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(100, now);
      osc.frequency.exponentialRampToValueAtTime(800, now + 0.6);
      
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(105, now);
      osc2.frequency.exponentialRampToValueAtTime(805, now + 0.6);
      
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
      
      osc.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now);
      osc2.start(now);
      osc.stop(now + 0.6);
      osc2.stop(now + 0.6);
    }
    else if (type === "achievement") {
      // Heroic triumphant fanfare
      const playTones = (freq, start, duration) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(0.1, now + start);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + start);
        osc.stop(now + start + duration);
      };
      playTones(392.00, 0, 0.15);     // G4
      playTones(523.25, 0.15, 0.15);  // C5
      playTones(659.25, 0.3, 0.15);   // E5
      playTones(783.99, 0.45, 0.5);    // G5 (held)
    }
  } catch (error) {
    console.warn("Audio Context blocked or unsupported:", error);
  }
};

// Vocalize Minionese words in a squeaky Minion voice using SpeechSynthesis
export const speakMinionWord = (text, phonetic, isEnabled = true) => {
  if (!isEnabled) return;
  
  if ("speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
      
      // Use the phonetic transcription if available for a funnier/better accent
      const spokenText = phonetic ? phonetic.replace(/\//g, "") : text;
      
      const utterance = new SpeechSynthesisUtterance(spokenText);
      utterance.pitch = 2.0; // Maximum pitch for squeaky voice
      utterance.rate = 1.4;  // Speed up to sound more hyperactive
      utterance.volume = 0.8;
      
      // Try to find a high-pitched English, Spanish or Italian voice, since Minionese is a blend
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        // Prefer Spanish or Italian voices if available as they pronounce vowels clearly
        const matchVoice = voices.find(v => v.lang.startsWith("es") || v.lang.startsWith("it") || v.lang.includes("Google"));
        if (matchVoice) {
          utterance.voice = matchVoice;
        }
      }
      
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("SpeechSynthesis error:", e);
    }
  } else {
    // If TTS is not supported, generate a procedural high pitched wobble beep!
    playSoundEffect("catch", isEnabled);
  }
};
