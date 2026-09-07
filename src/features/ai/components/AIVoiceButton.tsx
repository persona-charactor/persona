import React, { useState } from 'react';
import { Mic, Volume2, VolumeX } from 'lucide-react';
import { SpeechService } from '../../../core/voice/speechService';

interface AIVoiceButtonProps {
  onTranscription: (text: string) => void;
  personaId?: string;
}

export const AIVoiceButton: React.FC<AIVoiceButtonProps> = ({
  onTranscription
}) => {
  const [speechService] = useState(() => new SpeechService());
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [ttsEnabled, setTtsEnabled] = useState(true);

  const toggleListening = () => {
    if (isListening) {
      speechService.stopListening();
      setIsListening(false);
      setInterimText('');
      return;
    }

    const started = speechService.startListening(
      (text, isFinal) => {
        setInterimText(text);
        if (isFinal) {
          setIsListening(false);
          setInterimText('');
          onTranscription(text);
        }
      },
      (error) => {
        setIsListening(false);
        setInterimText('');
        console.warn('[Persona Voice Error]:', error);
      },
      () => {
        setIsListening(false);
      }
    );

    if (started) {
      setIsListening(true);
    }
  };

  return (
    <div className="flex items-center gap-1.5">
      {interimText && (
        <span className="text-xs text-primary font-mono truncate max-w-[140px] animate-pulse">
          "{interimText}"
        </span>
      )}

      <button
        type="button"
        onClick={toggleListening}
        title={isListening ? 'Stop voice recording' : 'Voice directive (Web Speech)'}
        className={`relative p-2 rounded-lg transition-all ${
          isListening
            ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40 shadow-sm shadow-rose-500/20'
            : 'text-muted-foreground hover:text-foreground hover:bg-white/5 active:scale-95'
        }`}
      >
        {isListening ? (
          <>
            <Mic className="w-4 h-4 text-rose-400 animate-pulse" />
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" />
            </span>
          </>
        ) : (
          <Mic className="w-4 h-4" />
        )}
      </button>

      <button
        type="button"
        onClick={() => setTtsEnabled(!ttsEnabled)}
        title={ttsEnabled ? 'Voice response synthesis enabled' : 'Voice synthesis muted'}
        className={`p-2 rounded-lg transition-all ${
          ttsEnabled
            ? 'text-primary hover:bg-white/5'
            : 'text-muted-foreground/40 hover:text-muted-foreground'
        }`}
      >
        {ttsEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
      </button>
    </div>
  );
};
