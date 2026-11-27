// Speech synthesis, speech recognition, and smart pronunciation validation

export function speakTamil(text, onEnd = null) {
  if (!('speechSynthesis' in window)) {
    console.warn("Speech Synthesis is not supported in this browser.");
    if (onEnd) onEnd();
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ta-IN';
  utterance.rate = 0.85; // Slightly slower, clear rate for children
  utterance.pitch = 1.05;

  const voices = window.speechSynthesis.getVoices();
  const tamilVoice = voices.find(v => v.lang.startsWith('ta') || v.name.toLowerCase().includes('tamil'));
  if (tamilVoice) {
    utterance.voice = tamilVoice;
  }

  utterance.onend = () => {
    if (onEnd) onEnd();
  };

  utterance.onerror = (e) => {
    console.warn("Speech synthesis error:", e);
    if (onEnd) onEnd();
  };

  window.speechSynthesis.speak(utterance);
}

// Levenshtein similarity algorithm
export function calculateSimilarity(str1, str2) {
  if (!str1 || !str2) return 0;
  const s1 = str1.normalize('NFC').trim().toLowerCase();
  const s2 = str2.normalize('NFC').trim().toLowerCase();
  
  if (s1 === s2) return 1.0;
  if (s1.includes(s2) || s2.includes(s1)) return 0.95;

  const m = s1.length;
  const n = s2.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
      dp[i][j] = min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }

  function min(a, b, c) {
    return Math.min(a, Math.min(b, c));
  }

  const dist = dp[m][n];
  const maxLen = Math.max(m, n);
  return 1.0 - (dist / maxLen);
}

export function validateChildSpeech(letterObj, spokenText, alternatives = []) {
  if (!letterObj) return { isCorrect: false, accuracy: 0 };

  const candidates = [spokenText, ...alternatives].filter(Boolean);
  if (candidates.length === 0) return { isCorrect: false, accuracy: 0 };

  // Targets to match: letter itself, transliteration, example word, and known phonetics
  const targets = [
    letterObj.letter,
    letterObj.transliteration,
    letterObj.example_word_ta,
    ...(letterObj.phonetics || [])
  ].filter(Boolean);

  let highestScore = 0;
  let bestMatch = null;

  for (const cand of candidates) {
    const cleanCand = cand.normalize('NFC').replace(/[^\w\s\u0B80-\u0BFF]/g, '').trim().toLowerCase();
    for (const target of targets) {
      const cleanTarget = target.normalize('NFC').replace(/[^\w\s\u0B80-\u0BFF]/g, '').trim().toLowerCase();

      // Direct or substring match
      if (cleanCand === cleanTarget || cleanCand.includes(cleanTarget) || cleanTarget.includes(cleanCand)) {
        return { isCorrect: true, accuracy: 1.0, matchedTerm: cand };
      }

      const sim = calculateSimilarity(cleanCand, cleanTarget);
      if (sim > highestScore) {
        highestScore = sim;
        bestMatch = cand;
      }
    }
  }

  // Child-friendly similarity tolerance threshold (>= 0.60)
  const isCorrect = highestScore >= 0.60;
  return {
    isCorrect,
    accuracy: Math.round(highestScore * 100) / 100,
    matchedTerm: bestMatch
  };
}

export class TamilSpeechRecognizer {
  constructor() {
    this.recognition = null;
    this.isListening = false;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.lang = 'ta-IN';
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
      this.recognition.maxAlternatives = 5;
    }
  }

  isSupported() {
    return !!this.recognition;
  }

  start({ onResult, onError, onStart, onEnd }) {
    if (!this.recognition) {
      if (onError) onError(new Error("Web Speech Recognition not supported in this browser."));
      return;
    }

    if (this.isListening) {
      try { this.recognition.abort(); } catch (e) {}
    }

    this.recognition.onstart = () => {
      this.isListening = true;
      if (onStart) onStart();
    };

    this.recognition.onresult = (event) => {
      this.isListening = false;
      const results = event.results[0];
      const transcript = results[0].transcript;
      const alternatives = [];
      for (let i = 0; i < results.length; i++) {
        alternatives.push(results[i].transcript);
      }
      if (onResult) onResult({ transcript, alternatives });
    };

    this.recognition.onerror = (event) => {
      this.isListening = false;
      if (onError) onError(event);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      if (onEnd) onEnd();
    };

    try {
      this.recognition.start();
    } catch (e) {
      this.isListening = false;
      if (onError) onError(e);
    }
  }

  stop() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {}
      this.isListening = false;
    }
  }
}
