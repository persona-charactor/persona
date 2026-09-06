import React from 'react';
import { useClock } from '../hooks/useClock';
import type { PersonaDefinition } from '../../../core/types/persona';

interface GreetingProps {
  persona: PersonaDefinition;
}

export const Greeting: React.FC<GreetingProps> = ({ persona }) => {
  const { greetingText } = useClock({ persona });

  return (
    <div className="text-center max-w-xl mx-auto space-y-1">
      <p className="text-sm md:text-base font-light text-[var(--text-secondary)] tracking-tight">
        {greetingText}
      </p>
    </div>
  );
};
