/**
 * Lightweight browser-native Web Speech API wrapper.
 * Zero extra download overhead — ideal for low-bandwidth and shared devices.
 */

export function isSpeechSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance !== "undefined"
  );
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser synthesis cancellation errors.
  }
}

function pickPreferredVoice(preferredLang: string): SpeechSynthesisVoice | null {
  try {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    const target = preferredLang.toLowerCase();
    return (
      voices.find((v) => v.lang.toLowerCase() === target) ??
      voices.find((v) => v.lang.toLowerCase().startsWith("en-in")) ??
      voices.find((v) => v.lang.toLowerCase().startsWith("en")) ??
      null
    );
  } catch {
    return null;
  }
}

export interface SpeakOptions {
  text: string;
  lang?: string;
  rate?: number;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

export function speakText({
  text,
  lang = "en-IN",
  rate = 0.92,
  onEnd,
  onError,
}: SpeakOptions): boolean {
  const cleanText = text.trim();
  if (!cleanText || !isSpeechSupported()) {
    onError?.(
      "Voice pronunciation is not supported in this browser. Try Chrome, Edge, or Safari."
    );
    return false;
  }

  try {
    window.speechSynthesis.cancel();

    const utterance = new window.SpeechSynthesisUtterance(cleanText);
    utterance.lang = lang;
    utterance.rate = rate;

    const voice = pickPreferredVoice(lang);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onend = () => {
      onEnd?.();
    };
    utterance.onerror = (event) => {
      // Switching tracks triggers "canceled" / "interrupted" — not a user-facing failure.
      if (event.error === "canceled" || event.error === "interrupted") {
        onEnd?.();
        return;
      }
      onError?.("Could not play audio on this device right now.");
      onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onError?.("Audio playback failed in this browser session.");
    onEnd?.();
    return false;
  }
}
