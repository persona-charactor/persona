import React from 'react';
import { Clock } from './Clock';
import type { PersonaDefinition } from '../../../core/types/persona';

interface TimeWeatherPanelProps {
  persona: PersonaDefinition;
  format?: '12h' | '24h';
  showSeconds?: boolean;
  showDate?: boolean;
}

export const TimeWeatherPanel: React.FC<TimeWeatherPanelProps> = ({
  persona,
  format = '24h',
  showSeconds = false,
  showDate = true
}) => {
  return (
    <Clock
      persona={persona}
      format={format}
      showSeconds={showSeconds}
      showDate={showDate}
    />
  );
};

