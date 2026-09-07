import React from 'react';

interface SettingToggleRowProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const SettingToggleRow: React.FC<SettingToggleRowProps> = ({
  title,
  description,
  icon,
  checked,
  onChange
}) => {
  return (
    <div className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-white/[0.03] transition-colors">
      <div className="flex items-center gap-3 pr-4">
        {icon && (
          <div className="w-6 h-6 rounded-lg flex items-center justify-center text-[var(--accent)] opacity-85">
            {icon}
          </div>
        )}
        <div>
          <div className="text-xs font-medium text-[var(--text-primary)]">{title}</div>
          {description && (
            <p className="text-[11px] text-[var(--text-muted)] tracking-tight">{description}</p>
          )}
        </div>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
          checked ? 'bg-[var(--accent)]' : 'bg-white/20'
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
            checked ? 'translate-x-4' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
};
