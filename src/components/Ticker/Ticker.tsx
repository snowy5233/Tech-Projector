import './ticker.css';

export interface TickerProps {
  text: string;
}

const SEPARATOR = ' • ';

/** Berichten scheiden met `|`: elk bericht scrolt los achter elkaar aan. */
const parseMessages = (text: string): string[] =>
  text
    .split('|')
    .map((message) => message.trim())
    .filter(Boolean);

/** Scrollende mededeling onderaan het scherm. Meerdere berichten
 * scheiden met een pipe: `eerste|tweede|derde`. */
export const Ticker = ({ text }: TickerProps) => {
  const messages = parseMessages(text);
  if (messages.length === 0) return null;

  const combined = messages.join(SEPARATOR) + SEPARATOR;
  // Duur schaalt mee met de tekstlengte: ~0.12s per teken, minimaal 24s.
  const duration = Math.max(24, Math.round(combined.length * 0.12));

  return (
    <div className="ticker" aria-hidden="true">
      <p
        className="ticker__text u-mono"
        style={{ animationDuration: `${duration}s` }}
      >
        {combined}
      </p>
    </div>
  );
};
