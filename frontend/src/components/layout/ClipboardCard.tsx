import { type ReactNode } from 'react';

interface ClipboardCardProps {
  eyebrow: string;
  title: string;
  children: ReactNode;
}

const ClipboardCard = ({ eyebrow, title, children }: ClipboardCardProps) => (
  <div className="w-full max-w-md">
    {/* clip bar */}
    <div className="flex justify-center gap-3 mb-[-1px] relative z-10">
      <div className="w-10 h-5 bg-ink rounded-t-sm shadow-sm" />
    </div>
    <div className="bg-paper border border-hairline rounded-sm shadow-[0_1px_0_0_#D8D4C8] px-8 pt-8 pb-9 relative">
      {/* perforation edge */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-[repeating-linear-gradient(to_bottom,#D8D4C8_0,#D8D4C8_4px,transparent_4px,transparent_9px)]" />
      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent mb-2">
        {eyebrow}
      </p>
      <h1 className="font-display text-2xl font-semibold text-ink mb-7">{title}</h1>
      {children}
    </div>
  </div>
);

export default ClipboardCard;