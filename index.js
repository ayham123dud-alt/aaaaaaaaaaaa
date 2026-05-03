// Web Audio API setup
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

// Function to resume audio context (required for modern browsers)
function resumeAudioContext() {
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }
}

// Note frequencies
const noteFrequencies = {
    'C4': 261.63,
    'C#4': 277.18,
    'D4': 293.66,
    'D#4': 311.13,
    'E4': 329.63,
    'F4': 349.23,
    'F#4': 369.99,
    'G4': 392.00,
    'G#4': 415.30,
    'A4': 440.00,
    'A#4': 466.16,
    'B4': 493.88,
    'C5': 523.25
};

// Function to play a note
function playNote(frequency, duration = 0.5) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

// Add event listeners to keys
document.querySelectorAll('.key').forEach(key => {
    key.addEventListener('mousedown', () => {
        resumeAudioContext();
        const note = key.dataset.note;
        const frequency = noteFrequencies[note];
        if (frequency) {
            playNote(frequency);
            key.classList.add('active');
        }
    });

    key.addEventListener('mouseup', () => {
        key.classList.remove('active');
    });

    key.addEventListener('mouseleave', () => {
        key.classList.remove('active');
    });

    // Touch events for mobile
    key.addEventListener('touchstart', (e) => {
        e.preventDefault();
        resumeAudioContext();
        const note = key.dataset.note;
        const frequency = noteFrequencies[note];
        if (frequency) {
            playNote(frequency);
            key.classList.add('active');
        }
    });

    key.addEventListener('touchend', () => {
        key.classList.remove('active');
    });
});

// Keyboard support
const keyMap = {
    'a': 'C4',
    'w': 'C#4',
    's': 'D4',
    'e': 'D#4',
    'd': 'E4',
    'f': 'F4',
    't': 'F#4',
    'g': 'G4',
    'y': 'G#4',
    'h': 'A4',
    'u': 'A#4',
    'j': 'B4',
    'k': 'C5'
};

document.addEventListener('keydown', (e) => {
    resumeAudioContext();
    const note = keyMap[e.key.toLowerCase()];
    if (note) {
        const frequency = noteFrequencies[note];
        if (frequency) {
            playNote(frequency);
            // Highlight the corresponding key
            const keyElement = document.querySelector(`[data-note="${note}"]`);
            if (keyElement) {
                keyElement.classList.add('active');
                setTimeout(() => keyElement.classList.remove('active'), 150);
            }
        }
    }
});