// Simple, pleasant click/pop sounds using Web Audio API
let audioCtx = null;

function getCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

// Normal soft click — like a gentle button press
export function playTapSound() {
  try {
    const ctx = getCtx();
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.value = 600;
    gain.gain.setValueAtTime(0.15, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.start(t);
    osc.stop(t + 0.08);
  } catch (e) {}
}

// Pleasant 2-note correct chime + Voice
export function playCorrectSound() {
  playVoice('correct');
  try {
    const ctx = getCtx();
    [[660, 0], [880, 0.1]].forEach(([freq, delay]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = ctx.currentTime + delay;
      gain.gain.setValueAtTime(0.13, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      osc.start(t);
      osc.stop(t + 0.25);
    });
  } catch (e) {}
}

// Soft low note for wrong + Voice
export function playWrongSound() {
  playVoice('wrong');
  try {
    const ctx = getCtx();
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, t);
    osc.frequency.exponentialRampToValueAtTime(220, t + 0.18);
    gain.gain.setValueAtTime(0.1, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    osc.start(t);
    osc.stop(t + 0.2);
  } catch (e) {}
}

// ----------------------------------------------------
// Voice Narration System
// ----------------------------------------------------
let currentAudio = null;
let isMuted = false;
let currentTrackId = null;

export function toggleMute() {
  isMuted = !isMuted;
  if (isMuted && currentAudio) {
    currentAudio.pause();
  } else if (!isMuted && currentTrackId) {
    // Replay on unmute
    playVoice(currentTrackId);
  }
  return isMuted;
}

export function isAudioMuted() {
  return isMuted;
}

export function playVoice(trackId) {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  
  currentTrackId = trackId;
  
  if (isMuted || !trackId) return;

  try {
    currentAudio = new Audio(`/audio/${trackId}.mp3`);
    currentAudio.play().catch(e => console.warn('Audio play blocked:', e));
  } catch (e) {
    console.warn("Audio play failed", e);
  }
}

export function stopVoice() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  currentTrackId = null;
}


