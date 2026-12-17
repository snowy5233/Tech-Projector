/** Optional `?at=HH:MM` (and `?dow=0-6`) so a phase can be previewed on the projector. */
export const readClockOffsetMs = (): number => {
  const params = new URLSearchParams(window.location.search);
  const at = params.get('at');
  if (!at) return 0;

  const match = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(at);
  if (!match) return 0;

  const simulated = new Date();
  simulated.setHours(Number(match[1]), Number(match[2]), Number(match[3] ?? 0), 0);

  const dow = params.get('dow');
  if (dow !== null) {
    const wanted = Number(dow);
    if (Number.isInteger(wanted) && wanted >= 0 && wanted <= 6) {
      const delta = (wanted - simulated.getDay() + 7) % 7;
      simulated.setDate(simulated.getDate() + delta);
    }
  }

  return simulated.getTime() - Date.now();
};


