let sharedAudioCtx: AudioContext | null = null;
let lastPlayedAt = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

/**
 * Synthesizes a realistic crystal glass breaking / shattering sound
 * using layered high-frequency transients, resonant shard chimes,
 * and scattered micro-shard grains via the Web Audio API.
 */
export function playGlassBreakSound(): void {
  const nowMs = performance.now();
  if (nowMs - lastPlayedAt < 55) return;
  lastPlayedAt = nowMs;

  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.32, now);
  masterGain.connect(ctx.destination);

  // 1. Sharp initial crystal crack noise burst (0 - 65ms)
  const crackDuration = 0.085;
  const crackBufferSize = Math.floor(ctx.sampleRate * crackDuration);
  const crackBuffer = ctx.createBuffer(1, crackBufferSize, ctx.sampleRate);
  const crackData = crackBuffer.getChannelData(0);
  for (let i = 0; i < crackBufferSize; i++) {
    const env = Math.pow(1 - i / crackBufferSize, 2.6);
    crackData[i] = (Math.random() * 2 - 1) * env;
  }

  const crackSrc = ctx.createBufferSource();
  crackSrc.buffer = crackBuffer;

  const crackFilter = ctx.createBiquadFilter();
  crackFilter.type = 'highpass';
  crackFilter.frequency.setValueAtTime(2400, now);

  const crackGain = ctx.createGain();
  crackGain.gain.setValueAtTime(0.95, now);
  crackGain.gain.exponentialRampToValueAtTime(0.01, now + crackDuration);

  crackSrc.connect(crackFilter);
  crackFilter.connect(crackGain);
  crackGain.connect(masterGain);
  crackSrc.start(now);

  // 2. Resonant glass shard chimes (high pitched crystalline partials)
  const shardBaseFreqs = [2380, 3190, 4120, 4950, 5860, 6920, 8150];
  shardBaseFreqs.forEach((baseFreq, index) => {
    const delay = index === 0 ? 0 : 0.012 + Math.random() * 0.09;
    const startTime = now + delay;
    const duration = 0.07 + Math.random() * 0.13;
    const pitchJitter = 0.92 + Math.random() * 0.18;

    const osc = ctx.createOscillator();
    osc.type = index % 2 === 0 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(baseFreq * pitchJitter, startTime);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * pitchJitter * 0.94, startTime + duration);

    const shardGain = ctx.createGain();
    const peak = Math.max(0.08, 0.28 - index * 0.025);
    shardGain.gain.setValueAtTime(0.001, startTime);
    shardGain.gain.linearRampToValueAtTime(peak, startTime + 0.002);
    shardGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(shardGain);
    shardGain.connect(masterGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.01);
  });

  // 3. Secondary scattered glass tinkle fragments (40ms - 220ms)
  const scatterOffsets = [0.035, 0.072, 0.115, 0.165];
  scatterOffsets.forEach((offset) => {
    const grainLen = 0.035;
    const bufSize = Math.floor(ctx.sampleRate * grainLen);
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      const env = Math.pow(1 - i / bufSize, 2.2);
      ch[i] = (Math.random() * 2 - 1) * env;
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(4200 + Math.random() * 3400, now + offset);
    bp.Q.setValueAtTime(3.2, now + offset);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.35, now + offset);
    g.gain.exponentialRampToValueAtTime(0.005, now + offset + grainLen);

    src.connect(bp);
    bp.connect(g);
    g.connect(masterGain);
    src.start(now + offset);
  });
}
