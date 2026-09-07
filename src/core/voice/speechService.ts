export interface VoiceCommandMatch {
  action: 'open_settings' | 'open_switcher' | 'focus_search' | 'today_query' | 'ai_chat';
  query?: string;
}

export class SpeechService {
  private recognition: any = null;
  private isListening = false;

  isSpeechRecognitionSupported(): boolean {
    return typeof window !== 'undefined' &&
      ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);
  }

  isSpeechSynthesisSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  startListening(
    onResult: (text: string, isFinal: boolean) => void,
    onError: (error: string) => void,
    onEnd?: () => void
  ): boolean {
    if (!this.isSpeechRecognitionSupported()) {
      onError('Speech recognition is not supported in this browser environment.');
      return false;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';

      this.recognition.onresult = (event: any) => {
        let interimText = '';
        let finalText = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalText += event.results[i][0].transcript;
          } else {
            interimText += event.results[i][0].transcript;
          }
        }

        const text = finalText || interimText;
        onResult(text, Boolean(finalText));
      };

      this.recognition.onerror = (event: any) => {
        this.isListening = false;
        onError(event.error || 'Speech recognition error');
      };

      this.recognition.onend = () => {
        this.isListening = false;
        if (onEnd) onEnd();
      };

      this.recognition.start();
      this.isListening = true;
      return true;
    } catch (err) {
      this.isListening = false;
      onError(err instanceof Error ? err.message : String(err));
      return false;
    }
  }

  stopListening(): void {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch {
        // Ignored
      }
    }
    this.isListening = false;
  }

  speak(text: string, personaId?: string): void {
    if (!this.isSpeechSynthesisSupported() || !text) return;

    try {
      window.speechSynthesis.cancel(); // Stop any pending utterance

      // Strip markdown symbols and plan codes for speech output
      const cleanText = text
        .replace(/[*_#`~]/g, '')
        .replace(/\[.*?\]\(.*?\)/g, '')
        .replace(/\{.*?\}/gs, '')
        .trim();

      const utterance = new SpeechSynthesisUtterance(cleanText);

      // Modulate voice acoustics based on persona archetype
      switch (personaId) {
        case 'vigilante':
          utterance.rate = 1.05;
          utterance.pitch = 0.9;
          break;
        case 'stoic':
          utterance.rate = 0.92;
          utterance.pitch = 0.95;
          break;
        case 'strategist':
          utterance.rate = 1.0;
          utterance.pitch = 1.05;
          break;
        case 'ronin':
          utterance.rate = 0.96;
          utterance.pitch = 0.92;
          break;
        default:
          utterance.rate = 1.0;
          utterance.pitch = 1.0;
      }

      window.speechSynthesis.speak(utterance);
    } catch {
      // Speech synthesis fallback
    }
  }

  stopSpeaking(): void {
    if (this.isSpeechSynthesisSupported()) {
      window.speechSynthesis.cancel();
    }
  }

  parseDeterministicCommand(text: string): VoiceCommandMatch | null {
    const clean = text.toLowerCase().trim();

    if (clean === 'open settings' || clean === 'settings') {
      return { action: 'open_settings' };
    }
    if (clean === 'change persona' || clean === 'switch persona' || clean === 'select persona') {
      return { action: 'open_switcher' };
    }
    if (clean === 'search' || clean === 'focus search') {
      return { action: 'focus_search' };
    }
    if (clean.includes('what should i do today') || clean.includes('what to do today') || clean === 'today') {
      return { action: 'today_query', query: 'What should I focus on today?' };
    }

    return { action: 'ai_chat', query: text };
  }
}
