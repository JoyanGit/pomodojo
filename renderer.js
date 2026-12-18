// Timer configuration
const timerDefaults = {
  pomodoro: 25,
  shortBreak: 5,
  longBreak: 15
};

let timerConfig = { ...timerDefaults };
let currentTimer = 'pomodoro';
let timeRemaining = 0; // Will be set from loadSettings
let totalTime = 0; // Will be set from loadSettings
let timerInterval = null;
let isRunning = false;
let soundEnabled = true;
let sessionsCompleted = 0;
let sessionCurrent = 1;
let sessionTotal = 4;
let isCompactMode = false;
let volume = 0.7; // 70% default volume

// Audio context (initialize on first user interaction)
let audioContext = null;

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
}

// Circle progress
const CIRCLE_CIRCUMFERENCE = 339.292;

// DOM elements
const timeDisplay = document.getElementById('timeDisplay');
const timerLabel = document.getElementById('timerLabel');
const playPauseBtn = document.getElementById('playPauseBtn');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');
const resetBtn = document.getElementById('resetBtn');
const skipBtn = document.getElementById('skipBtn');
const soundBtn = document.getElementById('soundBtn');
const menuBtn = document.getElementById('menuBtn');
const minimizeBtn = document.getElementById('minimizeBtn');
const closeBtn = document.getElementById('closeBtn');
const settingsPanel = document.getElementById('settingsPanel');
const backBtn = document.getElementById('backBtn');
const circleProgress = document.getElementById('circleProgress');
const progressLine = document.getElementById('progressLine');
const sessionCurrentEl = document.getElementById('sessionCurrent');
const sessionTotalEl = document.getElementById('sessionTotal');
const sessionsCompletedEl = document.getElementById('sessionsCompleted');
const compactToggle = document.getElementById('compactToggle');
const compactBtnFooter = document.getElementById('compactBtnFooter');
const compactSkipBtn = document.getElementById('compactSkipBtn');
const volumeSlider = document.getElementById('volumeSlider');
const volumeValue = document.getElementById('volumeValue');
const volumeSliderContainer = document.getElementById('volumeSliderContainer');

// Theme elements
const themeItems = document.querySelectorAll('.theme-item');

// Timer inputs
const pomodoroInput = document.getElementById('pomodoroInput');
const shortBreakInput = document.getElementById('shortBreakInput');
const longBreakInput = document.getElementById('longBreakInput');

// Load settings
function loadSettings() {
  const saved = localStorage.getItem('timerConfig');
  if (saved) {
    timerConfig = JSON.parse(saved);
  }
  
  const savedSessions = localStorage.getItem('sessionsCompleted');
  if (savedSessions) {
    sessionsCompleted = parseInt(savedSessions);
    sessionsCompletedEl.textContent = sessionsCompleted;
  }
  
  const savedSound = localStorage.getItem('soundEnabled');
  if (savedSound !== null) {
    soundEnabled = savedSound === 'true';
    updateSoundButton();
  }
  
  const savedVolume = localStorage.getItem('volume');
  if (savedVolume !== null) {
    volume = parseFloat(savedVolume);
    // Convert linear volume to logarithmic slider position
    const sliderValue = volumeToSlider(volume);
    volumeSlider.value = sliderValue;
    volumeValue.textContent = Math.round(volume * 100) + '%';
  }
  
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    applyTheme(savedTheme);
  }
  
  const savedCompact = localStorage.getItem('compactMode');
  if (savedCompact === 'true') {
    isCompactMode = true;
    document.body.classList.add('compact-mode');
    compactToggle.textContent = '⤢';
    // Apply compact size immediately
    setTimeout(() => {
      window.electronAPI.resizeWindow(220, 100);
    }, 100);
  }
  
  updateInputs();
  
  // Set initial timer values from config
  timeRemaining = timerConfig[currentTimer] * 60;
  totalTime = timeRemaining;
  
  updateDisplay();
  updateSessionDisplay();
}

// Convert linear volume (0-1) to logarithmic slider value (0-100)
function volumeToSlider(vol) {
  if (vol <= 0) return 0;
  // Logarithmic scaling: slider = 100 * (10^(vol-1))
  return Math.round(100 * Math.pow(10, vol - 1));
}

// Convert logarithmic slider value (0-100) to linear volume (0-1)
function sliderToVolume(slider) {
  if (slider <= 0) return 0;
  // Inverse: vol = 1 + log10(slider/100)
  return Math.max(0, Math.min(1, 1 + Math.log10(slider / 100)));
}

function updateSoundButton() {
  const svg = soundBtn.querySelector('svg');
  if (soundEnabled) {
    soundBtn.classList.remove('muted');
    if (svg) {
      svg.innerHTML = '<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>';
    } else {
      soundBtn.textContent = '🔊';
    }
  } else {
    soundBtn.classList.add('muted');
    if (svg) {
      svg.innerHTML = '<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>';
    } else {
      soundBtn.textContent = '🔇';
    }
  }
}

// Update inputs
function updateInputs() {
  pomodoroInput.value = timerConfig.pomodoro;
  shortBreakInput.value = timerConfig.shortBreak;
  longBreakInput.value = timerConfig.longBreak;
}

// Format time
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Update display
function updateDisplay() {
  timeDisplay.textContent = formatTime(timeRemaining);
  
  // Update label
  if (currentTimer === 'pomodoro') {
    timerLabel.textContent = 'POMODORO';
  } else if (currentTimer === 'shortBreak') {
    timerLabel.textContent = 'SHORT BREAK';
  } else {
    timerLabel.textContent = 'LONG BREAK';
  }
  
  updateCircleProgress();
  document.title = `${formatTime(timeRemaining)} - PomoDojo`;
}

// Update circle progress
function updateCircleProgress() {
  const progress = timeRemaining / totalTime;
  const offset = CIRCLE_CIRCUMFERENCE * (1 - progress);
  circleProgress.style.strokeDashoffset = offset;
  
  // Update progress line (inverted - fills from 0 to 100%)
  const lineProgress = ((totalTime - timeRemaining) / totalTime) * 100;
  progressLine.style.width = lineProgress + '%';
  
  console.log('Progress updated:', { progress, offset, lineProgress, timeRemaining, totalTime });
}

// Update session display
function updateSessionDisplay() {
  sessionCurrentEl.textContent = sessionCurrent;
  sessionTotalEl.textContent = sessionTotal;
  sessionsCompletedEl.textContent = sessionsCompleted;
}

// Start/Pause timer
function toggleTimer() {
  if (isRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

function startTimer() {
  isRunning = true;
  playIcon.style.display = 'none';
  pauseIcon.style.display = 'block';
  playPauseBtn.classList.add('playing');
  
  // Preserve compact-mode and theme classes
  document.body.classList.remove('running', 'break');
  if (currentTimer === 'pomodoro') {
    document.body.classList.add('running');
  } else {
    document.body.classList.add('break');
  }
  
  timerInterval = setInterval(() => {
    timeRemaining--;
    updateDisplay();
    
    if (timeRemaining <= 0) {
      completeTimer();
    }
  }, 1000);
}

function pauseTimer() {
  isRunning = false;
  playIcon.style.display = 'block';
  pauseIcon.style.display = 'none';
  playPauseBtn.classList.remove('playing');
  
  // Only remove running/break classes, preserve compact-mode and theme
  document.body.classList.remove('running', 'break');
  clearInterval(timerInterval);
}

// Complete timer
function completeTimer() {
  pauseTimer();
  
  // Play elegant sound
  playElegantSound();
  
  // Update sessions
  if (currentTimer === 'pomodoro') {
    sessionsCompleted++;
    localStorage.setItem('sessionsCompleted', sessionsCompleted.toString());
    sessionCurrent++;
    
    // Switch to break
    if (sessionCurrent > sessionTotal) {
      sessionCurrent = 1;
      currentTimer = 'longBreak';
    } else {
      currentTimer = 'shortBreak';
    }
  } else {
    // Switch back to pomodoro
    currentTimer = 'pomodoro';
  }
  
  // Send notification
  const title = currentTimer === 'pomodoro' ? 'Break Complete!' : 'Pomodoro Complete!';
  const body = currentTimer === 'pomodoro' 
    ? 'Ready to start working?' 
    : 'Time for a break!';
  window.electronAPI.sendNotification(title, body);
  
  // Reset timer (don't change window size)
  timeRemaining = timerConfig[currentTimer] * 60;
  totalTime = timeRemaining;
  updateDisplay();
  updateSessionDisplay();
}

// Reset timer
function resetTimer() {
  pauseTimer();
  timeRemaining = timerConfig[currentTimer] * 60;
  totalTime = timeRemaining;
  updateDisplay();
}

// Skip to next timer
function skipTimer() {
  pauseTimer();
  
  if (currentTimer === 'pomodoro') {
    sessionCurrent++;
    if (sessionCurrent > sessionTotal) {
      sessionCurrent = 1;
      currentTimer = 'longBreak';
    } else {
      currentTimer = 'shortBreak';
    }
  } else {
    currentTimer = 'pomodoro';
  }
  
  timeRemaining = timerConfig[currentTimer] * 60;
  totalTime = timeRemaining;
  updateDisplay();
  updateSessionDisplay();
}

// Toggle sound
function toggleVolumeSlider() {
  volumeSliderContainer.classList.toggle('active');
}

// Play elegant sound (bell-like)
function playElegantSound() {
  if (!soundEnabled) {
    console.log('Sound disabled');
    return;
  }
  
  console.log('=== ATTEMPTING TO PLAY SOUND ===');
  
  try {
    let ctx = getAudioContext();
    console.log('Audio context state:', ctx.state);
    
    // Resume if suspended
    if (ctx.state === 'suspended') {
      console.log('Resuming suspended audio context...');
      ctx.resume().then(() => {
        console.log('Audio context resumed, now playing...');
        playBellTones(ctx);
      }).catch(err => {
        console.error('Failed to resume audio context:', err);
      });
    } else {
      console.log('Audio context ready, playing immediately...');
      playBellTones(ctx);
    }
  } catch (err) {
    console.error('Error in playElegantSound:', err);
  }
}

function playBellTones(ctx) {
  console.log('Playing bell tones...');
  
  // Create a more pleasant bell sound using multiple harmonics
  const playBellNote = (frequency, startTime, duration) => {
    // Fundamental
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    
    // Harmonics for bell-like timbre
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    
    const osc3 = ctx.createOscillator();
    const gain3 = ctx.createGain();
    
    // Connect oscillators
    osc1.connect(gain1);
    osc2.connect(gain2);
    osc3.connect(gain3);
    
    // Master gain and filter
    const masterGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    
    gain1.connect(filter);
    gain2.connect(filter);
    gain3.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);
    
    // Set frequencies (fundamental + harmonics for bell sound)
    osc1.frequency.value = frequency;
    osc2.frequency.value = frequency * 2.76; // Bell-like harmonic
    osc3.frequency.value = frequency * 5.4;  // Higher harmonic
    
    osc1.type = 'sine';
    osc2.type = 'sine';
    osc3.type = 'sine';
    
    // Filter settings
    filter.type = 'lowpass';
    filter.frequency.value = 3000;
    filter.Q.value = 1;
    
    // Envelope - bell-like decay
    const now = ctx.currentTime + startTime;
    
    // Fundamental - loud and long
    gain1.gain.setValueAtTime(0.6, now);
    gain1.gain.exponentialRampToValueAtTime(0.01, now + duration);
    
    // First harmonic - medium
    gain2.gain.setValueAtTime(0.3, now);
    gain2.gain.exponentialRampToValueAtTime(0.01, now + duration * 0.8);
    
    // Second harmonic - quiet and short
    gain3.gain.setValueAtTime(0.15, now);
    gain3.gain.exponentialRampToValueAtTime(0.01, now + duration * 0.5);
    
    // Master gain with volume control
    masterGain.gain.setValueAtTime(volume, now);
    masterGain.gain.exponentialRampToValueAtTime(0.01, now + duration);
    
    // Start and stop
    osc1.start(now);
    osc2.start(now);
    osc3.start(now);
    
    osc1.stop(now + duration);
    osc2.stop(now + duration);
    osc3.stop(now + duration);
  };
  
  // Play 3 bell notes with pleasant intervals - doubled duration
  const notes = [
    { freq: 523.25, time: 0, duration: 4.0 },     // C5
    { freq: 659.25, time: 0.8, duration: 4.0 },   // E5
    { freq: 783.99, time: 1.6, duration: 5.0 }    // G5
  ];
  
  notes.forEach((note, i) => {
    playBellNote(note.freq, note.time, note.duration);
    console.log(`Bell note ${i + 1} scheduled: ${note.freq}Hz`);
  });
}

// Theme functions
function applyTheme(themeName) {
  // Preserve compact-mode and running/break classes
  const wasCompact = document.body.classList.contains('compact-mode');
  const wasRunning = document.body.classList.contains('running');
  const wasBreak = document.body.classList.contains('break');
  
  // Remove all theme classes
  document.body.className = '';
  
  // Re-apply theme and preserved states
  document.body.classList.add(`theme-${themeName}`);
  if (wasCompact) document.body.classList.add('compact-mode');
  if (wasRunning) document.body.classList.add('running');
  if (wasBreak) document.body.classList.add('break');
  
  themeItems.forEach(item => {
    item.classList.remove('active');
    if (item.dataset.theme === themeName) {
      item.classList.add('active');
    }
  });
  
  localStorage.setItem('theme', themeName);
}

// Toggle settings
function toggleSettings() {
  settingsPanel.classList.toggle('active');
}

// Save timer settings
function saveTimerSettings() {
  timerConfig.pomodoro = parseInt(pomodoroInput.value) || 25;
  timerConfig.shortBreak = parseInt(shortBreakInput.value) || 5;
  timerConfig.longBreak = parseInt(longBreakInput.value) || 15;
  
  localStorage.setItem('timerConfig', JSON.stringify(timerConfig));
  
  // Reset current timer with new duration
  timeRemaining = timerConfig[currentTimer] * 60;
  totalTime = timeRemaining;
  updateDisplay();
  
  console.log('Timer settings saved:', timerConfig);
  console.log('Current timer updated to:', timeRemaining, 'seconds');
}

// Toggle compact mode
function toggleCompactMode() {
  console.log('=== TOGGLE COMPACT MODE CALLED ===');
  console.log('Current isCompactMode:', isCompactMode);
  
  isCompactMode = !isCompactMode;
  console.log('New isCompactMode:', isCompactMode);
  
  document.body.classList.toggle('compact-mode', isCompactMode);
  compactToggle.textContent = isCompactMode ? '⤢' : '⤡';
  
  if (isCompactMode) {
    console.log('Switching to compact: 220x100');
    window.electronAPI.resizeWindow(220, 100);
  } else {
    console.log('Switching to full: 460x650');
    window.electronAPI.resizeWindow(460, 650);
  }
  
  localStorage.setItem('compactMode', isCompactMode.toString());
  console.log('=== TOGGLE COMPLETE ===');
}

// Also try to initialize on play button
playPauseBtn.addEventListener('click', () => {
  // Initialize audio context on first click
  if (!audioContext) {
    audioContext = getAudioContext();
    console.log('Audio context initialized from play button');
  }
  toggleTimer();
});

// Initialize
loadSettings();
playPauseBtn.addEventListener('click', () => {
  // Initialize audio context on first click
  if (!audioContext) {
    audioContext = getAudioContext();
    console.log('Audio context initialized from play button');
  }
  toggleTimer();
});

resetBtn.addEventListener('click', resetTimer);
skipBtn.addEventListener('click', skipTimer);
soundBtn.addEventListener('click', toggleVolumeSlider);

// Volume slider with logarithmic scaling
volumeSlider.addEventListener('input', (e) => {
  const sliderValue = parseInt(e.target.value);
  volume = sliderToVolume(sliderValue);
  volumeValue.textContent = sliderValue + '%';
  localStorage.setItem('volume', volume.toString());
  
  // If volume is 0, mute
  if (sliderValue === 0) {
    soundEnabled = false;
    updateSoundButton();
  } else if (!soundEnabled) {
    soundEnabled = true;
    updateSoundButton();
  }
  localStorage.setItem('soundEnabled', soundEnabled.toString());
});

// Close volume slider when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.volume-control')) {
    volumeSliderContainer.classList.remove('active');
  }
});

// Test sound button
document.getElementById('testSoundBtn').addEventListener('click', () => {
  console.log('Test sound button clicked');
  playElegantSound();
});

menuBtn.addEventListener('click', toggleSettings);
backBtn.addEventListener('click', toggleSettings);

minimizeBtn.addEventListener('click', (e) => {
  e.preventDefault();
  window.electronAPI.minimizeWindow();
});

closeBtn.addEventListener('click', (e) => {
  e.preventDefault();
  window.electronAPI.closeWindow();
});

// Theme selection
themeItems.forEach(item => {
  item.addEventListener('click', () => {
    applyTheme(item.dataset.theme);
  });
});

// Timer input changes
pomodoroInput.addEventListener('change', saveTimerSettings);
shortBreakInput.addEventListener('change', saveTimerSettings);
longBreakInput.addEventListener('change', saveTimerSettings);

// Compact mode toggle
console.log('Setting up compact button listeners...');
console.log('compactToggle:', compactToggle);
console.log('compactBtnFooter:', compactBtnFooter);

compactToggle.addEventListener('click', (e) => {
  console.log('Compact toggle (header) clicked');
  e.stopPropagation();
  toggleCompactMode();
});

compactBtnFooter.addEventListener('click', (e) => {
  console.log('Compact button (footer) clicked');
  e.stopPropagation();
  toggleCompactMode();
});

// Compact skip button
compactSkipBtn.addEventListener('click', (e) => {
  console.log('Compact skip button clicked');
  e.stopPropagation();
  skipTimer();
});

// Initialize audio context on any click
let audioInitialized = false;
document.addEventListener('click', () => {
  if (!audioInitialized) {
    getAudioContext();
    console.log('Audio context initialized on click');
    audioInitialized = true;
  }
});

// Also try to initialize on play button
playPauseBtn.addEventListener('click', () => {
  // Initialize audio context on first click
  if (!audioContext) {
    audioContext = getAudioContext();
    console.log('Audio context initialized from play button');
  }
  toggleTimer();
});
