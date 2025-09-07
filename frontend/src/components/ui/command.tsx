import React from 'react';

type CommandProps = React.HTMLAttributes<HTMLDivElement> & { children: React.ReactNode };
type CommandInputProps = React.InputHTMLAttributes<HTMLInputElement>;
type CommandListProps = React.HTMLAttributes<HTMLDivElement> & { children: React.ReactNode };
type CommandItemProps = React.HTMLAttributes<HTMLDivElement> & { children: React.ReactNode; onSelect?: () => void };

export const Command: React.FC<CommandProps> = ({ children, className = '', ...rest }) => (
  <div className={`rounded-md border border-border/30 bg-background ${className}`} {...rest}>{children}</div>
);

export const CommandInput: React.FC<CommandInputProps> = ({ className = '', ...rest }) => (
  <div className="p-2 border-b border-border/20">
    <input
      {...rest}
      className={`w-full bg-transparent outline-none text-sm ${className}`}
    />
  </div>
);

export const CommandList: React.FC<CommandListProps> = ({ children, className = '', ...rest }) => (
  <div className={`max-h-56 overflow-auto p-2 ${className}`} {...rest}>{children}</div>
);

export const CommandItem: React.FC<CommandItemProps> = ({ children, className = '', onSelect, ...rest }) => (
  <div
    role="button"
    tabIndex={0}
    onClick={onSelect}
    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect && onSelect()}
    className={`px-3 py-2 rounded hover:bg-muted/50 cursor-pointer text-sm ${className}`}
    {...rest}
  >
    {children}
  </div>
);

export default Command;


