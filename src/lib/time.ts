export const WEEKDAYS_NL = [
  'zondag',
  'maandag',
  'dinsdag',
  'woensdag',
  'donderdag',
  'vrijdag',
  'zaterdag',
] as const;

export const MONTHS_NL = [
  'januari',
  'februari',
  'maart',
  'april',
  'mei',
  'juni',
  'juli',
  'augustus',
  'september',
  'oktober',
  'november',
  'december',
] as const;

export const formatDateNl = (date: Date): string =>
  `${WEEKDAYS_NL[date.getDay()]} ${date.getDate()} ${MONTHS_NL[date.getMonth()]}`;

export const pad2 = (value: number): string => String(Math.floor(value)).padStart(2, '0');

export const minutesOfDay = (date: Date): number =>
  date.getHours() * 60 + date.getMinutes() + date.getSeconds() / 60 + date.getMilliseconds() / 60000;

export interface Duration {
  totalSeconds: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const toDuration = (seconds: number): Duration => {
  const total = Math.max(0, Math.ceil(seconds));
  return {
    totalSeconds: total,
    hours: Math.floor(total / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
};

/** "04:32" or "1:12:30" for longer stretches. */
export const formatCountdown = (seconds: number): string => {
  const { hours, minutes, seconds: secs } = toDuration(seconds);
  if (hours > 0) return `${hours}:${pad2(minutes)}:${pad2(secs)}`;
  return `${pad2(minutes)}:${pad2(secs)}`;
};

/** "nog 12 min" / "nog 45 sec" — used for compact status lines. */
export const formatRemainingNl = (seconds: number): string => {
  const { hours, minutes, seconds: secs } = toDuration(seconds);
  if (hours > 0) return `nog ${hours} uur ${minutes} min`;
  if (minutes > 0) return `nog ${minutes} min`;
  return `nog ${secs} sec`;
};

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));
