/* PROOF OF FLIGHT — Synthétiseur de clics mécaniques Braun (Web Audio pur, opt-in) */
(function () {
  var audioCtx = null;

  function getCtx() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
    return audioCtx;
  }

  function playMechanicalClick(kind, enabled) {
    if (!enabled) return;
    var ctx = getCtx();
    if (!ctx) return;

    var now = ctx.currentTime;
    var bufferSize = Math.floor(ctx.sampleRate * 0.018);
    var noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    var data = noiseBuffer.getChannelData(0);
    for (var i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.22));
    }

    var noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    var filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value =
      kind === 'switch' ? 1850 : kind === 'flip' ? 1350 : kind === 'confirm' ? 2400 : 1600;
    filter.Q.value = 2.4;

    var noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(kind === 'switch' ? 0.16 : 0.11, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);

    var osc = ctx.createOscillator();
    var oscGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(
      kind === 'switch' ? 320 : kind === 'flip' ? 240 : kind === 'confirm' ? 480 : 280,
      now,
    );
    osc.frequency.exponentialRampToValueAtTime(kind === 'confirm' ? 620 : 95, now + 0.024);
    oscGain.gain.setValueAtTime(kind === 'confirm' ? 0.055 : 0.08, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.03);
  }

  window.POF_AUDIO = { play: playMechanicalClick };
})();
