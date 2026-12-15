// Keep a deadline across display refreshes so fractional frame intervals
// don't accumulate drift. Drop missed frames after a stall or tab switch.
export function createFrameLimit() {
  let deadline = 0;
  let interval = 0;
  return (now: number, fps: 30 | 60) => {
    const step = 1000 / fps;
    if (step !== interval) {
      deadline = now;
      interval = step;
    }
    if (now + 0.5 < deadline) return false;
    deadline = (now - deadline >= step ? now : deadline) + step;
    return true;
  };
}
