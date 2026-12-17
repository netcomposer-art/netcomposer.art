const n=`var FS=29761,PI=3.141592653589793,HALFPI=1.5707963267948966,TWOPI=6.283185307179586,Q=0.7071067811865476,CEILING=0.8912509381337456,MASTER=0.8,BW=0.9995;
var NC_NONE=[];
var NC_IO=new Float64Array(2);
var NC_CLK=new Float64Array(8);
NC_CLK[2]=2/sampleRate;
NC_CLK[5]=120;
var NC_LFO=new Float64Array(33);
function ncFlush(x) {
    return (x > -1e-15 && x < 1e-15) ? 0 : x;
  }
function ncCutoffHz(v) {
    return v <= 0 ? 0 : Math.round(20000 * Math.pow(150 / 20000, v / 100));
  }
function ncCoef(seconds, sr) {
    return 1 - Math.exp(-1 / (seconds * sr));
  }
function ncLine(paper, sr) {
    var kMax = (sr / FS) * 1.5;
    var n = Math.ceil(paper * kMax + 8 * (sr / FS) + 16);
    if (n < 16) n = 16;
    return { buf: new Float32Array(n), w: 0, n: n, paper: paper };
  }
function ncIdx(w, n, ago) {
    var i = (w - ago) % n;
    if (i < 0) i += n;
    return i;
  }
function ncReadFrac(line, ago) {
    if (ago < 1) ago = 1;
    var max = line.n - 2;
    if (ago > max) ago = max;
    var i0 = Math.floor(ago);
    var f = ago - i0;
    var a = ncIdx(line.w, line.n, i0);
    var b = a === 0 ? line.n - 1 : a - 1;
    return line.buf[a] * (1 - f) + line.buf[b] * f;
  }
function ncWrite(line, x) {
    line.buf[line.w] = x;
    var w = line.w + 1;
    line.w = w >= line.n ? 0 : w;
  }
function ncLattice(line, x, g, len) {
    var d = ncReadFrac(line, len);
    var v = ncFlush(x - g * d);
    var y = ncFlush(g * v + d);
    ncWrite(line, v);
    return y;
  }
function ncZeroLine(line) {
    line.buf.fill(0);
    line.w = 0;
  }
function ncLowpassCreate(sr) {
    return {
      type: 'lowpass', sr: sr,
      z1L: 0, z2L: 0, z1R: 0, z2R: 0,
      b0: 1, b1: 0, b2: 0, a1: 0, a2: 0,
      openS: 1, openT: 1, logS: 6.907755278982137, logT: 6.907755278982137,
      cutoffT: 0, bypass: 1, bypassT: 1,
      kFast: ncCoef(0.02, sr), kSlow: ncCoef(0.08, sr), immediate: false
    };
  }
function ncLowpassCoeffs(st, hz) {
    var w0 = TWOPI * hz / st.sr;
    var c = Math.cos(w0);
    var s = Math.sin(w0);
    var alpha = s / (2 * Q);
    var b0 = (1 - c) * 0.5;
    var b1 = 1 - c;
    var a0 = 1 + alpha;
    st.b0 = b0 / a0;
    st.b1 = b1 / a0;
    st.b2 = b0 / a0;
    st.a1 = (-2 * c) / a0;
    st.a2 = (1 - alpha) / a0;
  }
function ncLowpassApply(st, p, snap) {
    var c = p.cutoff == null ? st.cutoffT : +p.cutoff;
    if (!(c > 0)) c = 0;
    if (c > 100) c = 100;
    st.cutoffT = c;
    if (c <= 0) st.openT = 1;
    else {
      st.openT = 0;
      var hz = p.cutoff_hz;
      if (!(hz > 0)) hz = ncCutoffHz(c);
      var ny = st.sr * 0.49;
      if (hz > ny) hz = ny;
      if (hz < 20) hz = 20;
      st.logT = Math.log(hz);
    }
    if (snap) { st.openS = st.openT; st.logS = st.logT; }
  }
function ncApplyGlide(st) {
    var a = st.auto;
    if (!a || !(a.from > 0) || !(a.to > 0)) return;
    var param = st.type === 'bandpass' ? 'centre_hz' : 'cutoff_hz';
    if (a.param !== param) return;
    var u = st.pos || 0;
    if (u < 0) u = 0;
    if (u > 1) u = 1;
    var hz = Math.exp(Math.log(a.from) + (Math.log(a.to) - Math.log(a.from)) * u);
    var ny = st.sr * 0.49;
    if (hz > ny) hz = ny;
    if (hz < 20) hz = 20;
    st.logT = Math.log(hz);
    st.openT = 0;
  }
function ncStamp(chain, order) {
    var pos = chain.pos || 0;
    if (pos < 0) pos = 0;
    if (pos > 1) pos = 1;
    var m, st;
    for (m = 0; m < order.length; m++) {
      st = chain.box[order[m]];
      if (st) st.pos = pos;
    }
    if (chain.step) {
      pos += chain.step;
      if (pos > 1) pos = 1;
      chain.pos = pos;
    }
  }
function ncLowpassStep(st, io, out) {
    var xL = io[0], xR = io[1];
    if (st.auto) ncApplyGlide(st);
    var k = st.immediate ? 1 : st.kFast;
    st.openS += (st.openT - st.openS) * k;
    st.logS += (st.logT - st.logS) * k;
    if (st.openS > 0.9999 && st.openT > 0.5) {
      st.z1L = 0; st.z2L = 0; st.z1R = 0; st.z2R = 0;
      out[0] = xL; out[1] = xR;
      return;
    }
    var hz = Math.exp(st.logS);
    ncLowpassCoeffs(st, hz);
    var yL = st.b0 * xL + st.z1L;
    st.z1L = ncFlush(st.b1 * xL - st.a1 * yL + st.z2L);
    st.z2L = ncFlush(st.b2 * xL - st.a2 * yL);
    var yR = st.b0 * xR + st.z1R;
    st.z1R = ncFlush(st.b1 * xR - st.a1 * yR + st.z2R);
    st.z2R = ncFlush(st.b2 * xR - st.a2 * yR);
    var o = st.openS;
    out[0] = o * xL + (1 - o) * yL;
    out[1] = o * xR + (1 - o) * yR;
  }
function ncDelayCreate(sr) {
    var n = Math.ceil(4.9 * sr) + 8;
    return {
      type: 'delay', sr: sr, n: n, w: 0,
      bufL: new Float32Array(n), bufR: new Float32Array(n),
      dlyS: 0.75 * sr, dlyT: 0.75 * sr, fbS: 0.35, fbT: 0.35, wetS: 0, wetT: 0,
      bypass: 1, bypassT: 1, kFast: ncCoef(0.02, sr), kSlow: ncCoef(0.08, sr), immediate: false
    };
  }
function ncDelayApply(st, p, snap) {
    var s = p.delay_s == null ? st.dlyT / st.sr : +p.delay_s;
    if (!(s > 0)) s = 0;
    if (s > 4.9) s = 4.9;
    var samples = s * st.sr;
    if (samples < 1) samples = 1;
    var max = st.n - 4;
    if (samples > max) samples = max;
    st.dlyT = samples;
    var fb = p.feedback == null ? st.fbT : +p.feedback;
    if (!(fb > 0)) fb = 0;
    if (fb > 0.9) fb = 0.9;
    st.fbT = fb;
    var wet = p.wet == null ? st.wetT : +p.wet;
    if (!(wet > 0)) wet = 0;
    if (wet > 1) wet = 1;
    st.wetT = wet;
    if (snap) { st.dlyS = st.dlyT; st.fbS = st.fbT; st.wetS = st.wetT; }
  }
function ncDelayStep(st, io, out) {
    var xL = io[0], xR = io[1];
    var kf = st.immediate ? 1 : st.kFast;
    var ks = st.immediate ? 1 : st.kSlow;
    st.dlyS += (st.dlyT - st.dlyS) * ks;
    st.fbS += (st.fbT - st.fbS) * kf;
    st.wetS += (st.wetT - st.wetS) * kf;
    var ago = st.dlyS;
    var i0 = Math.floor(ago);
    var f = ago - i0;
    if (i0 < 1) { i0 = 1; f = 0; }
    var max = st.n - 3;
    if (i0 > max) { i0 = max; f = 0; }
    var aL = ncIdx(st.w, st.n, i0);
    var bL = aL === 0 ? st.n - 1 : aL - 1;
    var dL = st.bufL[aL] * (1 - f) + st.bufL[bL] * f;
    var dR = st.bufR[aL] * (1 - f) + st.bufR[bL] * f;
    var fb = st.fbS;
    st.bufL[st.w] = ncFlush(xL + fb * dL);
    st.bufR[st.w] = ncFlush(xR + fb * dR);
    var w = st.w + 1;
    st.w = w >= st.n ? 0 : w;
    var wet = st.wetS;
    var dryG = Math.cos(wet * HALFPI);
    var wetG = Math.sin(wet * HALFPI);
    out[0] = dryG * xL + wetG * dL;
    out[1] = dryG * xR + wetG * dR;
  }
function ncDiff2(decay) {
    var g = decay + 0.15;
    if (g < 0.25) g = 0.25;
    if (g > 0.5) g = 0.5;
    return g;
  }
function ncPlateCreate(sr) {
    var preN = Math.ceil(0.2 * sr) + 8;
    return {
      type: 'plate', sr: sr,
      pre: { buf: new Float32Array(preN), w: 0, n: preN, paper: 0 },
      bw: 0,
      inAp: [ncLine(142, sr), ncLine(107, sr), ncLine(379, sr), ncLine(277, sr)],
      ap1: [ncLine(672, sr), ncLine(908, sr)],
      d1: [ncLine(4453, sr), ncLine(4217, sr)],
      ap2: [ncLine(1800, sr), ncLine(2656, sr)],
      d2: [ncLine(3720, sr), ncLine(3163, sr)],
      damp: [0, 0], leftEnd: 0, rightEnd: 0, phase: 0,
      preS: 0, preT: 0, sizeS: 0.5, sizeT: 0.5, decayS: 0.5, decayT: 0.5,
      dampS: 0, dampT: 0, mixS: 0, mixT: 0,
      bypass: 1, bypassT: 1, kFast: ncCoef(0.02, sr), kSlow: ncCoef(0.08, sr), immediate: false
    };
  }
function ncPlateApply(st, p, snap) {
    function clamp(v, d, lo, hi) {
      var x = v == null ? d : +v;
      if (x !== x) x = d;
      if (x < lo) x = lo;
      if (x > hi) x = hi;
      return x;
    }
    st.preT = clamp(p.predelay, st.preT, 0, 0.2);
    st.sizeT = clamp(p.size, st.sizeT, 0, 1);
    st.decayT = clamp(p.decay, st.decayT, 0, 1);
    st.dampT = clamp(p.damping, st.dampT, 0, 1);
    st.mixT = clamp(p.mix, st.mixT, 0, 1);
    if (snap) {
      st.preS = st.preT; st.sizeS = st.sizeT; st.decayS = st.decayT;
      st.dampS = st.dampT; st.mixS = st.mixT;
    }
  }
function ncTank(st, side, x, modLen, scale, g2) {
    x = ncLattice(st.ap1[side], x, -0.7, modLen);
    var d1 = st.d1[side];
    var d = ncReadFrac(d1, d1.paper * scale);
    ncWrite(d1, x);
    var dmp = st.dampS;
    var y = ncFlush((1 - dmp) * d + dmp * st.damp[side]);
    st.damp[side] = y;
    x = ncLattice(st.ap2[side], y, g2, st.ap2[side].paper * scale);
    var d2 = st.d2[side];
    d = ncReadFrac(d2, d2.paper * scale);
    ncWrite(d2, x);
    return d;
  }
function ncPlateStep(st, io, out) {
    var xL = io[0], xR = io[1];
    var kf = st.immediate ? 1 : st.kFast;
    var ks = st.immediate ? 1 : st.kSlow;
    st.preS += (st.preT - st.preS) * kf;
    st.sizeS += (st.sizeT - st.sizeS) * ks;
    st.decayS += (st.decayT - st.decayS) * kf;
    st.dampS += (st.dampT - st.dampS) * kf;
    st.mixS += (st.mixT - st.mixS) * kf;
    var L, LL, D, ago, i0, f, a, b, n, w, d, v, y, tx, dmp, t1, t2, t3, t4, t5, t6, t7;
    var mono = 0.5 * (xL + xR);
    var preSamps = st.preS * st.sr;
    var preOut;
    if (preSamps < 1) {
      L = st.pre; a = (L.w - 1) % L.n; if (a < 0) a += L.n;
      preOut = mono * (1 - preSamps) + L.buf[a] * preSamps;
    } else {
    L = st.pre; ago = preSamps; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    preOut = L.buf[a] * (1 - f) + L.buf[b] * f;
    }
    L = st.pre; L.buf[L.w] = mono; w = L.w + 1; L.w = w >= L.n ? 0 : w;
    y = BW * preOut + (1 - BW) * st.bw; if (y > -1e-15 && y < 1e-15) y = 0;
    st.bw = y;
    var size = st.sizeS;
    var scale = (0.5 + size) * (st.sr / FS);
    var x = st.bw;
    LL = st.inAp[0];
    L = LL; ago = st.inAp[0].paper * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    d = L.buf[a] * (1 - f) + L.buf[b] * f;
    v = x - 0.75 * d; if (v > -1e-15 && v < 1e-15) v = 0;
    y = 0.75 * v + d; if (y > -1e-15 && y < 1e-15) y = 0;
    L = LL; L.buf[L.w] = v; w = L.w + 1; L.w = w >= L.n ? 0 : w;
    x = y;
    LL = st.inAp[1];
    L = LL; ago = st.inAp[1].paper * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    d = L.buf[a] * (1 - f) + L.buf[b] * f;
    v = x - 0.75 * d; if (v > -1e-15 && v < 1e-15) v = 0;
    y = 0.75 * v + d; if (y > -1e-15 && y < 1e-15) y = 0;
    L = LL; L.buf[L.w] = v; w = L.w + 1; L.w = w >= L.n ? 0 : w;
    x = y;
    LL = st.inAp[2];
    L = LL; ago = st.inAp[2].paper * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    d = L.buf[a] * (1 - f) + L.buf[b] * f;
    v = x - 0.625 * d; if (v > -1e-15 && v < 1e-15) v = 0;
    y = 0.625 * v + d; if (y > -1e-15 && y < 1e-15) y = 0;
    L = LL; L.buf[L.w] = v; w = L.w + 1; L.w = w >= L.n ? 0 : w;
    x = y;
    LL = st.inAp[3];
    L = LL; ago = st.inAp[3].paper * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    d = L.buf[a] * (1 - f) + L.buf[b] * f;
    v = x - 0.625 * d; if (v > -1e-15 && v < 1e-15) v = 0;
    y = 0.625 * v + d; if (y > -1e-15 && y < 1e-15) y = 0;
    L = LL; L.buf[L.w] = v; w = L.w + 1; L.w = w >= L.n ? 0 : w;
    x = y;
    var decay = st.decayS;
    if (decay < 0) decay = 0;
    if (decay > 1) decay = 1;
    var fb = decay > 0.97 ? 0.97 : decay;
    var g2 = decay + 0.15; if (g2 < 0.25) g2 = 0.25; if (g2 > 0.5) g2 = 0.5;
    var exc = 8 * (st.sr / FS);
    var modL = st.ap1[0].paper * scale + exc * Math.sin(st.phase);
    var modR = st.ap1[1].paper * scale + exc * Math.cos(st.phase);
    if (modL < 1) modL = 1;
    if (modR < 1) modR = 1;
    var leftIn, leftEnd, rightIn, rightEnd;
    leftIn = x + fb * st.rightEnd; if (leftIn > -1e-15 && leftIn < 1e-15) leftIn = 0;
    LL = st.ap1[0];
    L = LL; ago = modL; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    d = L.buf[a] * (1 - f) + L.buf[b] * f;
    v = leftIn - -0.7 * d; if (v > -1e-15 && v < 1e-15) v = 0;
    y = -0.7 * v + d; if (y > -1e-15 && y < 1e-15) y = 0;
    L = LL; L.buf[L.w] = v; w = L.w + 1; L.w = w >= L.n ? 0 : w;
    tx = y;
    D = st.d1[0];
    L = D; ago = D.paper * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    d = L.buf[a] * (1 - f) + L.buf[b] * f;
    L = D; L.buf[L.w] = tx; w = L.w + 1; L.w = w >= L.n ? 0 : w;
    dmp = st.dampS;
    y = (1 - dmp) * d + dmp * st.damp[0]; if (y > -1e-15 && y < 1e-15) y = 0;
    st.damp[0] = y;
    LL = st.ap2[0];
    L = LL; ago = st.ap2[0].paper * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    d = L.buf[a] * (1 - f) + L.buf[b] * f;
    v = y - g2 * d; if (v > -1e-15 && v < 1e-15) v = 0;
    y = g2 * v + d; if (y > -1e-15 && y < 1e-15) y = 0;
    L = LL; L.buf[L.w] = v; w = L.w + 1; L.w = w >= L.n ? 0 : w;
    tx = y;
    D = st.d2[0];
    L = D; ago = D.paper * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    d = L.buf[a] * (1 - f) + L.buf[b] * f;
    L = D; L.buf[L.w] = tx; w = L.w + 1; L.w = w >= L.n ? 0 : w;
    leftEnd = d;
    rightIn = x + fb * leftEnd; if (rightIn > -1e-15 && rightIn < 1e-15) rightIn = 0;
    LL = st.ap1[1];
    L = LL; ago = modR; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    d = L.buf[a] * (1 - f) + L.buf[b] * f;
    v = rightIn - -0.7 * d; if (v > -1e-15 && v < 1e-15) v = 0;
    y = -0.7 * v + d; if (y > -1e-15 && y < 1e-15) y = 0;
    L = LL; L.buf[L.w] = v; w = L.w + 1; L.w = w >= L.n ? 0 : w;
    tx = y;
    D = st.d1[1];
    L = D; ago = D.paper * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    d = L.buf[a] * (1 - f) + L.buf[b] * f;
    L = D; L.buf[L.w] = tx; w = L.w + 1; L.w = w >= L.n ? 0 : w;
    dmp = st.dampS;
    y = (1 - dmp) * d + dmp * st.damp[1]; if (y > -1e-15 && y < 1e-15) y = 0;
    st.damp[1] = y;
    LL = st.ap2[1];
    L = LL; ago = st.ap2[1].paper * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    d = L.buf[a] * (1 - f) + L.buf[b] * f;
    v = y - g2 * d; if (v > -1e-15 && v < 1e-15) v = 0;
    y = g2 * v + d; if (y > -1e-15 && y < 1e-15) y = 0;
    L = LL; L.buf[L.w] = v; w = L.w + 1; L.w = w >= L.n ? 0 : w;
    tx = y;
    D = st.d2[1];
    L = D; ago = D.paper * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    d = L.buf[a] * (1 - f) + L.buf[b] * f;
    L = D; L.buf[L.w] = tx; w = L.w + 1; L.w = w >= L.n ? 0 : w;
    rightEnd = d;
    st.leftEnd = leftEnd;
    st.rightEnd = rightEnd;
    st.phase += TWOPI / st.sr;
    if (st.phase >= TWOPI) st.phase -= TWOPI;
    L = st.d1[1]; ago = 266 * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    t1 = L.buf[a] * (1 - f) + L.buf[b] * f;
    L = st.d1[1]; ago = 2974 * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    t2 = L.buf[a] * (1 - f) + L.buf[b] * f;
    L = st.ap2[1]; ago = 1913 * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    t3 = L.buf[a] * (1 - f) + L.buf[b] * f;
    L = st.d2[1]; ago = 1996 * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    t4 = L.buf[a] * (1 - f) + L.buf[b] * f;
    L = st.d1[0]; ago = 1990 * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    t5 = L.buf[a] * (1 - f) + L.buf[b] * f;
    L = st.ap2[0]; ago = 187 * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    t6 = L.buf[a] * (1 - f) + L.buf[b] * f;
    L = st.d2[0]; ago = 1066 * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    t7 = L.buf[a] * (1 - f) + L.buf[b] * f;
    var yl = 0.6 * (t1 + t2 - t3 + t4 - t5 - t6 - t7);
    L = st.d1[0]; ago = 353 * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    t1 = L.buf[a] * (1 - f) + L.buf[b] * f;
    L = st.d1[0]; ago = 3627 * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    t2 = L.buf[a] * (1 - f) + L.buf[b] * f;
    L = st.ap2[0]; ago = 1228 * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    t3 = L.buf[a] * (1 - f) + L.buf[b] * f;
    L = st.d2[0]; ago = 2673 * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    t4 = L.buf[a] * (1 - f) + L.buf[b] * f;
    L = st.d1[1]; ago = 2111 * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    t5 = L.buf[a] * (1 - f) + L.buf[b] * f;
    L = st.ap2[1]; ago = 335 * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    t6 = L.buf[a] * (1 - f) + L.buf[b] * f;
    L = st.d2[1]; ago = 121 * scale; if (ago < 1) ago = 1; n = L.n; if (ago > n - 2) ago = n - 2;
    i0 = Math.floor(ago); f = ago - i0; a = (L.w - i0) % n; if (a < 0) a += n; b = a === 0 ? n - 1 : a - 1;
    t7 = L.buf[a] * (1 - f) + L.buf[b] * f;
    var yr = 0.6 * (t1 + t2 - t3 + t4 - t5 - t6 - t7);
    var m = st.mixS;
    var dryG = Math.cos(m * HALFPI);
    var wetG = Math.sin(m * HALFPI);
    out[0] = dryG * xL + wetG * yl;
    out[1] = dryG * xR + wetG * yr;
  }
function ncBiquad() { return { b0: 1, b1: 0, b2: 0, a1: 0, a2: 0, z1L: 0, z2L: 0, z1R: 0, z2R: 0 }; }
function ncBiquadSet(f, kind, hz, db, q, sr) {
    var A = Math.pow(10, db / 40);
    var w0 = 6.283185307179586 * hz / sr;
    var c = Math.cos(w0), s = Math.sin(w0);
    var b0, b1, b2, a0, a1, a2, alpha;
    if (kind === 0) {
      alpha = s / 2 * Math.SQRT2;
      var sq = 2 * Math.sqrt(A) * alpha;
      b0 = A * ((A + 1) - (A - 1) * c + sq);
      b1 = 2 * A * ((A - 1) - (A + 1) * c);
      b2 = A * ((A + 1) - (A - 1) * c - sq);
      a0 = (A + 1) + (A - 1) * c + sq;
      a1 = -2 * ((A - 1) + (A + 1) * c);
      a2 = (A + 1) + (A - 1) * c - sq;
    } else if (kind === 2) {
      alpha = s / 2 * Math.SQRT2;
      var sq2 = 2 * Math.sqrt(A) * alpha;
      b0 = A * ((A + 1) + (A - 1) * c + sq2);
      b1 = -2 * A * ((A - 1) + (A + 1) * c);
      b2 = A * ((A + 1) + (A - 1) * c - sq2);
      a0 = (A + 1) - (A - 1) * c + sq2;
      a1 = 2 * ((A - 1) - (A + 1) * c);
      a2 = (A + 1) - (A - 1) * c - sq2;
    } else {
      alpha = s / (2 * q);
      b0 = 1 + alpha * A;
      b1 = -2 * c;
      b2 = 1 - alpha * A;
      a0 = 1 + alpha / A;
      a1 = -2 * c;
      a2 = 1 - alpha / A;
    }
    f.b0 = b0 / a0; f.b1 = b1 / a0; f.b2 = b2 / a0; f.a1 = a1 / a0; f.a2 = a2 / a0;
  }
function ncBiquadStep(f, io, out) {
    var xL = io[0], xR = io[1];
    var yL = f.b0 * xL + f.z1L;
    f.z1L = ncFlush(f.b1 * xL - f.a1 * yL + f.z2L);
    f.z2L = ncFlush(f.b2 * xL - f.a2 * yL);
    var yR = f.b0 * xR + f.z1R;
    f.z1R = ncFlush(f.b1 * xR - f.a1 * yR + f.z2R);
    f.z2R = ncFlush(f.b2 * xR - f.a2 * yR);
    out[0] = yL; out[1] = yR;
  }
function ncEqCreate(sr) {
    return {
      type: 'eq', sr: sr, f: [ncBiquad(), ncBiquad(), ncBiquad(), ncBiquad(), ncBiquad()],
      lowS: 0, lowT: 0, midS: 0, midT: 0, hiS: 0, hiT: 0, logHzS: 6.907755278982137, logHzT: 6.907755278982137,
      lowHz: 250, highHz: 4000, midQ: 0.9, range: 12,
      lmS: 0, lmT: 0, lmLogS: 5.991464547107982, lmLogT: 5.991464547107982, lmQ: 0.9, lmOn: false,
      hmS: 0, hmT: 0, hmLogS: 8.160518247477505, hmLogT: 8.160518247477505, hmQ: 0.9, hmOn: false,
      lowLogS: 5.521460917862246, lowLogT: 5.521460917862246, lowHzT: 250, hiLogS: 8.294049640102028, hiLogT: 8.294049640102028, highHzT: 4000,
      flat: true, dirty: true, tick: 0,
      bypass: 1, bypassT: 1, kFast: ncCoef(0.02, sr), kSlow: ncCoef(0.08, sr), immediate: false
    };
  }
function ncEqApply(st, p, snap) {
    function clamp(v, d, lo, hi) {
      var x = v == null ? d : +v;
      if (x !== x) x = d;
      return x < lo ? lo : x > hi ? hi : x;
    }
    var v2 = p.low_hz != null || p.high_hz != null || p.mid_q != null;
    if (v2) st.range = 18;
    if (p.low_hz != null) { st.lowHzT = clamp(p.low_hz, st.lowHzT, 30, 600); st.lowLogT = Math.log(st.lowHzT); if (snap || st.flat) { st.lowLogS = st.lowLogT; st.lowHz = st.lowHzT; } }
    if (p.high_hz != null) { st.highHzT = clamp(p.high_hz, st.highHzT, 2000, 16000); st.hiLogT = Math.log(st.highHzT); if (snap || st.flat) { st.hiLogS = st.hiLogT; st.highHz = st.highHzT; } }
    if (p.mid_q != null) st.midQ = clamp(p.mid_q, st.midQ, 0.3, 6);
    if (p.lm_q != null) st.lmQ = clamp(p.lm_q, st.lmQ, 0.3, 6);
    if (p.hm_q != null) st.hmQ = clamp(p.hm_q, st.hmQ, 0.3, 6);
    var r = st.range;
    st.lowT = clamp(p.low_db, st.lowT, -r, r);
    st.midT = clamp(p.mid_db, st.midT, -r, r);
    st.hiT = clamp(p.high_db, st.hiT, -r, r);
    st.lmT = clamp(p.lm_db, st.lmT, -r, r);
    st.hmT = clamp(p.hm_db, st.hmT, -r, r);
    var hz = clamp(p.mid_hz, Math.exp(st.logHzT), 200, 5000);
    st.logHzT = Math.log(hz);
    if (p.lm_hz != null) st.lmLogT = Math.log(clamp(p.lm_hz, 400, 60, 1500));
    if (p.hm_hz != null) st.hmLogT = Math.log(clamp(p.hm_hz, 3500, 800, 12000));
    st.dirty = true;
    if (snap) { st.lowS = st.lowT; st.midS = st.midT; st.hiS = st.hiT; st.logHzS = st.logHzT; st.lmS = st.lmT; st.hmS = st.hmT; st.lmLogS = st.lmLogT; st.hmLogS = st.hmLogT; }
  }
function ncEqStep(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    var moving = st.lowS !== st.lowT || st.midS !== st.midT || st.hiS !== st.hiT || st.logHzS !== st.logHzT;
    if (moving) {
      st.lowS += (st.lowT - st.lowS) * k;
      st.midS += (st.midT - st.midS) * k;
      st.hiS += (st.hiT - st.hiS) * k;
      st.logHzS += (st.logHzT - st.logHzS) * k;
      if (Math.abs(st.lowT - st.lowS) < 1e-4) st.lowS = st.lowT;
      if (Math.abs(st.midT - st.midS) < 1e-4) st.midS = st.midT;
      if (Math.abs(st.hiT - st.hiS) < 1e-4) st.hiS = st.hiT;
      if (Math.abs(st.logHzT - st.logHzS) < 1e-5) st.logHzS = st.logHzT;
    }
    if (st.lmS !== st.lmT || st.lmLogS !== st.lmLogT || st.hmS !== st.hmT || st.hmLogS !== st.hmLogT || st.lowLogS !== st.lowLogT || st.hiLogS !== st.hiLogT) {
      st.lmS += (st.lmT - st.lmS) * k; if (Math.abs(st.lmT - st.lmS) < 1e-4) st.lmS = st.lmT;
      st.lmLogS += (st.lmLogT - st.lmLogS) * k; if (Math.abs(st.lmLogT - st.lmLogS) < 1e-5) st.lmLogS = st.lmLogT;
      st.hmS += (st.hmT - st.hmS) * k; if (Math.abs(st.hmT - st.hmS) < 1e-4) st.hmS = st.hmT;
      st.hmLogS += (st.hmLogT - st.hmLogS) * k; if (Math.abs(st.hmLogT - st.hmLogS) < 1e-5) st.hmLogS = st.hmLogT;
      if (st.lowLogS !== st.lowLogT) { st.lowLogS += (st.lowLogT - st.lowLogS) * k; if (Math.abs(st.lowLogT - st.lowLogS) < 1e-5) st.lowLogS = st.lowLogT; st.lowHz = st.lowLogS === st.lowLogT ? st.lowHzT : Math.exp(st.lowLogS); }
      if (st.hiLogS !== st.hiLogT) { st.hiLogS += (st.hiLogT - st.hiLogS) * k; if (Math.abs(st.hiLogT - st.hiLogS) < 1e-5) st.hiLogS = st.hiLogT; st.highHz = st.hiLogS === st.hiLogT ? st.highHzT : Math.exp(st.hiLogS); }
      moving = true;
    }
    var flat = st.lowS === 0 && st.midS === 0 && st.hiS === 0 && st.lmS === 0 && st.hmS === 0;
    if (flat) {
      if (!st.flat) { ncEqClear(st); st.flat = true; st.lmOn = false; st.hmOn = false; }
      out[0] = xL; out[1] = xR;
      return;
    }
    if (st.flat) { st.flat = false; st.dirty = true; st.tick = 0; }
    var redo = false;
    if (moving) { st.dirty = true; redo = (st.tick++ & 15) === 0; }
    else if (st.dirty) { redo = true; st.dirty = false; st.tick = 0; }
    var lm = st.lmS !== 0, hm = st.hmS !== 0;
    if (lm && !st.lmOn) { st.f[3].z1L = 0; st.f[3].z2L = 0; st.f[3].z1R = 0; st.f[3].z2R = 0; st.lmOn = true; redo = true; } else if (!lm) st.lmOn = false;
    if (hm && !st.hmOn) { st.f[4].z1L = 0; st.f[4].z2L = 0; st.f[4].z1R = 0; st.f[4].z2R = 0; st.hmOn = true; redo = true; } else if (!hm) st.hmOn = false;
    if (redo) {
      ncBiquadSet(st.f[0], 0, st.lowHz, st.lowS, 0.7071, st.sr);
      ncBiquadSet(st.f[1], 1, Math.exp(st.logHzS), st.midS, st.midQ, st.sr);
      ncBiquadSet(st.f[2], 2, st.highHz, st.hiS, 0.7071, st.sr);
      if (lm) ncBiquadSet(st.f[3], 1, Math.exp(st.lmLogS), st.lmS, st.lmQ, st.sr);
      if (hm) ncBiquadSet(st.f[4], 1, Math.exp(st.hmLogS), st.hmS, st.hmQ, st.sr);
    }
    (NC_IO[0] = xL, NC_IO[1] = xR, ncBiquadStep(st.f[0], NC_IO, out));
    if (lm) (NC_IO[0] = out[0], NC_IO[1] = out[1], ncBiquadStep(st.f[3], NC_IO, out));
    (NC_IO[0] = out[0], NC_IO[1] = out[1], ncBiquadStep(st.f[1], NC_IO, out));
    if (hm) (NC_IO[0] = out[0], NC_IO[1] = out[1], ncBiquadStep(st.f[4], NC_IO, out));
    (NC_IO[0] = out[0], NC_IO[1] = out[1], ncBiquadStep(st.f[2], NC_IO, out));
  }
function ncEqClear(st) {
    var i;
    for (i = 0; i < 5; i++) { st.f[i].z1L = 0; st.f[i].z2L = 0; st.f[i].z1R = 0; st.f[i].z2R = 0; }
  }
function ncPassSet(f, kind, hz, q, sr) {
    var w0 = 6.283185307179586 * hz / sr;
    var c = Math.cos(w0), s = Math.sin(w0);
    var alpha = s / (2 * q), a0 = 1 + alpha;
    if (kind === 'hp') {
      f.b0 = (1 + c) * 0.5 / a0; f.b1 = -(1 + c) / a0; f.b2 = (1 + c) * 0.5 / a0;
    } else {
      f.b0 = alpha / a0; f.b1 = 0; f.b2 = -alpha / a0;
    }
    f.a1 = -2 * c / a0; f.a2 = (1 - alpha) / a0;
  }
function ncPassCreate(type, sr) {
    var hp = type === 'highpass';
    return {
      type: type, sr: sr, f: ncBiquad(), tick: 0, dirty: true,
      openS: hp ? 1 : 0, openT: hp ? 1 : 0,
      logS: hp ? 2.995732273553991 : 6.907755278982137, logT: hp ? 2.995732273553991 : 6.907755278982137,
      qS: hp ? 0.7071 : 0.7, qT: hp ? 0.7071 : 0.7, mixS: 1, mixT: 1,
      bypass: 1, bypassT: 1, kFast: ncCoef(0.02, sr), kSlow: ncCoef(0.08, sr), immediate: false
    };
  }
function ncPassApply(st, p, snap) {
    function clamp(v, d, lo, hi) {
      var x = v == null ? d : +v;
      if (x !== x) x = d;
      return x < lo ? lo : x > hi ? hi : x;
    }
    var ny = st.sr * 0.45;
    if (st.type === 'highpass') {
      var c = clamp(p.cutoff, st.openT ? 0 : 1, 0, 100);
      st.openT = c <= 0 ? 1 : 0;
      if (c > 0) {
        var hz = clamp(p.cutoff_hz, 20 * Math.pow(100, c / 100), 20, 2000);
        st.logT = Math.log(hz > ny ? ny : hz);
      }
      st.qT = clamp(p.q, st.qT, 0.5, 8);
    } else {
      var hz2 = clamp(p.centre_hz, Math.exp(st.logT), 100, 8000);
      st.logT = Math.log(hz2 > ny ? ny : hz2);
      st.qT = clamp(p.q, st.qT, 0.4, 8);
      st.mixT = clamp(p.mix, st.mixT, 0, 1);
    }
    st.dirty = true;
    if (snap) { st.openS = st.openT; st.logS = st.logT; st.qS = st.qT; st.mixS = st.mixT; }
  }
function ncPassStep(st, io, out) {
    var xL = io[0], xR = io[1];
    if (st.auto) ncApplyGlide(st);
    var k = st.immediate ? 1 : st.kFast;
    var moving = st.openS !== st.openT || st.logS !== st.logT || st.qS !== st.qT || st.mixS !== st.mixT;
    if (moving) {
      st.openS += (st.openT - st.openS) * k;
      st.logS += (st.logT - st.logS) * k;
      st.qS += (st.qT - st.qS) * k;
      st.mixS += (st.mixT - st.mixS) * k;
      if (Math.abs(st.openT - st.openS) < 1e-4) st.openS = st.openT;
      if (Math.abs(st.logT - st.logS) < 1e-5) st.logS = st.logT;
      if (Math.abs(st.qT - st.qS) < 1e-5) st.qS = st.qT;
      if (Math.abs(st.mixT - st.mixS) < 1e-6) st.mixS = st.mixT;
    }
    if (st.openS === 1) {
      var f0 = st.f;
      f0.z1L = 0; f0.z2L = 0; f0.z1R = 0; f0.z2R = 0;
      st.dirty = true;
      out[0] = xL; out[1] = xR;
      return;
    }
    var redo = false;
    if (moving) { st.dirty = true; redo = (st.tick++ & 15) === 0; }
    else if (st.dirty) { redo = true; st.dirty = false; st.tick = 0; }
    if (redo) ncPassSet(st.f, st.type === 'highpass' ? 'hp' : 'bp', Math.exp(st.logS), st.qS, st.sr);
    (NC_IO[0] = xL, NC_IO[1] = xR, ncBiquadStep(st.f, NC_IO, out));
    var o = st.type === 'highpass' ? st.openS : 1 - st.mixS;
    if (o > 0) {
      out[0] = o * xL + (1 - o) * out[0];
      out[1] = o * xR + (1 - o) * out[1];
    }
  }
function ncLogCosh(u) {
    var a = u < 0 ? -u : u;
    return a + Math.log(1 + Math.exp(-2 * a)) - 0.6931471805599453;
  }
function ncTanhAdaa(st, ch, u) {
    var f = ncLogCosh(u);
    var d = u - st.u[ch];
    var y = (d > 1e-5 || d < -1e-5) ? (f - st.f[ch]) / d : Math.tanh(0.5 * (u + st.u[ch]));
    st.u[ch] = u;
    st.f[ch] = f;
    return y;
  }
function ncDriveCreate(sr) {
    return {
      type: 'drive', sr: sr, u: [0, 0], f: [0, 0],
      driveS: 0, driveT: 0, outS: 0, outT: 0, mixS: 1, mixT: 1,
      bypass: 1, bypassT: 1, kFast: ncCoef(0.02, sr), kSlow: ncCoef(0.08, sr), immediate: false
    };
  }
function ncDriveApply(st, p, snap) {
    function clamp(v, d, lo, hi) {
      var x = v == null ? d : +v;
      if (x !== x) x = d;
      return x < lo ? lo : x > hi ? hi : x;
    }
    st.driveT = clamp(p.drive_db, st.driveT, 0, 24);
    st.outT = clamp(p.output_db, st.outT, -12, 12);
    st.mixT = clamp(p.mix, st.mixT, 0, 1);
    if (snap) { st.driveS = st.driveT; st.outS = st.outT; st.mixS = st.mixT; }
  }
function ncDriveStep(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    st.driveS += (st.driveT - st.driveS) * k;
    st.outS += (st.outT - st.outS) * k;
    st.mixS += (st.mixT - st.mixS) * k;
    if (Math.abs(st.driveT - st.driveS) < 1e-5) st.driveS = st.driveT;
    if (Math.abs(st.outT - st.outS) < 1e-5) st.outS = st.outT;
    if (Math.abs(st.mixT - st.mixS) < 1e-6) st.mixS = st.mixT;
    var trim = st.outS === 0 ? 1 : Math.pow(10, st.outS / 20);
    if (st.driveS === 0) {
      st.u[0] = 0; st.u[1] = 0; st.f[0] = 0; st.f[1] = 0;
      out[0] = xL * trim; out[1] = xR * trim;
      return;
    }
    var g = Math.pow(10, st.driveS / 20) - 1;
    // tanh(g x) * r / tanh(g r) keeps a −12 dBFS (r = 0.25) level where it was.
    var comp = 0.25 / Math.tanh(0.25 * g) / g;
    var a = ncTanhAdaa(st, 0, g * xL);
    var b = ncTanhAdaa(st, 1, g * xR);
    var m = st.mixS;
    out[0] = trim * ((1 - m) * xL + m * g * comp * a);
    out[1] = trim * ((1 - m) * xR + m * g * comp * b);
  }
function ncCompCreate(sr) {
    return {
      type: 'compressor', sr: sr, yl: 0, gr: 0,
      thrS: 0, thrT: 0, ratioS: 1, ratioT: 1, mkS: 0, mkT: 0, att: 10, rel: 150,
      aA: ncCoef(0.010, sr), aR: ncCoef(0.150, sr),
      bypass: 1, bypassT: 1, kFast: ncCoef(0.02, sr), kSlow: ncCoef(0.08, sr), immediate: false
    };
  }
function ncCompApply(st, p, snap) {
    function clamp(v, d, lo, hi) {
      var x = v == null ? d : +v;
      if (x !== x) x = d;
      return x < lo ? lo : x > hi ? hi : x;
    }
    st.thrT = clamp(p.threshold_db, st.thrT, -60, 0);
    st.ratioT = clamp(p.ratio, st.ratioT, 1, 20);
    st.mkT = clamp(p.makeup_db, st.mkT, 0, 24);
    st.att = clamp(p.attack_ms, st.att, 0.1, 100);
    st.rel = clamp(p.release_ms, st.rel, 10, 1000);
    st.aA = ncCoef(st.att / 1000, st.sr);
    st.aR = ncCoef(st.rel / 1000, st.sr);
    if (snap) { st.thrS = st.thrT; st.ratioS = st.ratioT; st.mkS = st.mkT; }
  }
function ncCompStep(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    st.thrS += (st.thrT - st.thrS) * k;
    st.ratioS += (st.ratioT - st.ratioS) * k;
    st.mkS += (st.mkT - st.mkS) * k;
    if (Math.abs(st.ratioT - st.ratioS) < 1e-6) st.ratioS = st.ratioT;
    if (Math.abs(st.mkT - st.mkS) < 1e-6) st.mkS = st.mkT;
    if (Math.abs(st.thrT - st.thrS) < 1e-6) st.thrS = st.thrT;
    if (st.ratioS === 1 && st.mkS === 0 && st.yl === 0) { out[0] = xL; out[1] = xR; return; }
    var aL = xL < 0 ? -xL : xL, aR = xR < 0 ? -xR : xR;
    var peak = aL > aR ? aL : aR;
    var xg = peak > 1e-6 ? 8.685889638065035 * Math.log(peak) : -120;
    var T = st.thrS, R = st.ratioS, W = 6, over = xg - T, yg;
    if (2 * over < -W) yg = xg;
    else if (2 * over > W) yg = T + over / R;
    else { var t = over + W / 2; yg = xg + (1 / R - 1) * t * t / (2 * W); }
    var want = xg - yg;
    var yl = st.yl;
    yl += (want - yl) * (want > yl ? st.aA : st.aR);
    if (yl < 1e-9) yl = 0;
    st.yl = yl;
    st.gr = yl;
    var g = Math.exp((st.mkS - yl) * 0.11512925464970229);
    out[0] = xL * g; out[1] = xR * g;
  }
function ncWidthCreate(sr) {
    return {
      type: 'width', sr: sr, wS: 1, wT: 1, balS: 0, balT: 0,
      bypass: 1, bypassT: 1, kFast: ncCoef(0.02, sr), kSlow: ncCoef(0.08, sr), immediate: false
    };
  }
function ncWidthApply(st, p, snap) {
    var w = p.width == null ? st.wT : +p.width;
    if (w !== w) w = st.wT;
    st.wT = w < 0 ? 0 : w > 2 ? 2 : w;
    var b = p.balance == null ? st.balT : +p.balance;
    if (b !== b) b = st.balT;
    st.balT = b < -1 ? -1 : b > 1 ? 1 : b;
    if (snap) { st.wS = st.wT; st.balS = st.balT; }
  }
function ncWidthStep(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    st.wS += (st.wT - st.wS) * k;
    st.balS += (st.balT - st.balS) * k;
    if (Math.abs(st.wT - st.wS) < 1e-6) st.wS = st.wT;
    if (Math.abs(st.balT - st.balS) < 1e-6) st.balS = st.balT;
    var yL = xL, yR = xR;
    if (st.wS !== 1) {
      var m = 0.5 * (xL + xR), s = 0.5 * (xL - xR) * st.wS;
      yL = m + s; yR = m - s;
    }
    var b = st.balS;
    if (b > 0) yL *= 1 - b;
    else if (b < 0) yR *= 1 + b;
    out[0] = yL; out[1] = yR;
  }
function ncLimiterCreate(sr) {
    var la = Math.round(0.0015 * sr);
    if (la < 1) la = 1;
    var gains = new Float32Array(la);
    var i;
    for (i = 0; i < la; i++) gains[i] = 1;
    return {
      la: la, w: 0, env: 1, lo: 1, ceiling: CEILING,
      rel: ncCoef(0.05, sr),
      bufL: new Float32Array(la), bufR: new Float32Array(la), gains: gains
    };
  }
function ncLimiterStep(lim, io, out) {
    var xL = io[0], xR = io[1];
    var aL = xL < 0 ? -xL : xL;
    var aR = xR < 0 ? -xR : xR;
    var peak = aR > aL ? aR : aL;
    var req = peak > lim.ceiling ? lim.ceiling / peak : 1;
    var w = lim.w;
    var dL = lim.bufL[w];
    var dR = lim.bufR[w];
    var gMin = req;
    var gains = lim.gains;
    var k, la = lim.la;
    for (k = 0; k < la; k++) if (gains[k] < gMin) gMin = gains[k];
    var env = lim.env;
    if (gMin < env) env = gMin;
    else env += (gMin - env) * lim.rel;
    lim.env = env;
    if (env < lim.lo) lim.lo = env;
    gains[w] = req;
    lim.bufL[w] = xL;
    lim.bufR[w] = xR;
    w++;
    lim.w = w >= la ? 0 : w;
    out[0] = dL * env;
    out[1] = dR * env;
  }
function ncVendorWidgetCreate(type, sr) {
    if (type === 'lowpass') return ncLowpassCreate(sr);
    if (type === 'delay') return ncDelayCreate(sr);
    if (type === 'plate') return ncPlateCreate(sr);
    if (type === 'eq') return ncEqCreate(sr);
    if (type === 'highpass' || type === 'bandpass') return ncPassCreate(type, sr);
    if (type === 'drive') return ncDriveCreate(sr);
    if (type === 'compressor') return ncCompCreate(sr);
    if (type === 'width') return ncWidthCreate(sr);
    return null;
  }
function ncVendorWidgetApply(st, p, snap, bypass, auto) {
    p = p || {};
    if (st.type === 'lowpass') ncLowpassApply(st, p, snap);
    else if (st.type === 'delay') ncDelayApply(st, p, snap);
    else if (st.type === 'plate') ncPlateApply(st, p, snap);
    else if (st.type === 'eq') ncEqApply(st, p, snap);
    else if (st.type === 'highpass' || st.type === 'bandpass') ncPassApply(st, p, snap);
    else if (st.type === 'drive') ncDriveApply(st, p, snap);
    else if (st.type === 'compressor') ncCompApply(st, p, snap);
    else if (st.type === 'width') ncWidthApply(st, p, snap);
    if (bypass != null) {
      st.bypassT = bypass ? 0 : 1;
      if (snap) st.bypass = st.bypassT;
    }
    if (auto !== undefined) st.auto = auto || null;
  }
function ncVendorClearState(st) {
    if (!st) return;
    if (st.type === 'lowpass') { st.z1L = 0; st.z2L = 0; st.z1R = 0; st.z2R = 0; return; }
    if (st.type === 'delay') { st.bufL.fill(0); st.bufR.fill(0); st.w = 0; return; }
    if (st.type === 'eq') { ncEqClear(st); return; }
    if (st.type === 'highpass' || st.type === 'bandpass') { st.f.z1L = 0; st.f.z2L = 0; st.f.z1R = 0; st.f.z2R = 0; return; }
    if (st.type === 'drive') { st.u[0] = 0; st.u[1] = 0; st.f[0] = 0; st.f[1] = 0; return; }
    if (st.type === 'compressor') { st.yl = 0; st.gr = 0; return; }
    if (st.type === 'plate') {
      ncZeroLine(st.pre);
      var i;
      for (i = 0; i < 4; i++) ncZeroLine(st.inAp[i]);
      for (i = 0; i < 2; i++) {
        ncZeroLine(st.ap1[i]); ncZeroLine(st.d1[i]); ncZeroLine(st.ap2[i]); ncZeroLine(st.d2[i]);
      }
      st.bw = 0; st.damp[0] = 0; st.damp[1] = 0; st.leftEnd = 0; st.rightEnd = 0; st.phase = 0;
    }
  }
function ncVendorWidgetStep(st, io, out) {
    var byType = NC_STEP_BY_TYPE[st.type];
    if (byType !== undefined) { byType(st, io, out); return; }
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    st.bypass += (st.bypassT - st.bypass) * k;
    out[0] = xL; out[1] = xR;
    var b = st.bypass;
    if (b >= 0.999) return;
    if (b <= 0.001) { out[0] = xL; out[1] = xR; return; }
    var dryG = Math.cos(b * HALFPI);
    var wetG = Math.sin(b * HALFPI);
    out[0] = dryG * xL + wetG * out[0];
    out[1] = dryG * xR + wetG * out[1];
  }
function ncVendorStep_lowpass(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    st.bypass += (st.bypassT - st.bypass) * k;
    ncLowpassStep(st, io, out);
    var b = st.bypass;
    if (b >= 0.999) return;
    if (b <= 0.001) { out[0] = xL; out[1] = xR; return; }
    var dryG = Math.cos(b * HALFPI);
    var wetG = Math.sin(b * HALFPI);
    out[0] = dryG * xL + wetG * out[0];
    out[1] = dryG * xR + wetG * out[1];
  }
function ncVendorStep_delay(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    st.bypass += (st.bypassT - st.bypass) * k;
    ncDelayStep(st, io, out);
    var b = st.bypass;
    if (b >= 0.999) return;
    if (b <= 0.001) { out[0] = xL; out[1] = xR; return; }
    var dryG = Math.cos(b * HALFPI);
    var wetG = Math.sin(b * HALFPI);
    out[0] = dryG * xL + wetG * out[0];
    out[1] = dryG * xR + wetG * out[1];
  }
function ncVendorStep_plate(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    st.bypass += (st.bypassT - st.bypass) * k;
    ncPlateStep(st, io, out);
    var b = st.bypass;
    if (b >= 0.999) return;
    if (b <= 0.001) { out[0] = xL; out[1] = xR; return; }
    var dryG = Math.cos(b * HALFPI);
    var wetG = Math.sin(b * HALFPI);
    out[0] = dryG * xL + wetG * out[0];
    out[1] = dryG * xR + wetG * out[1];
  }
function ncVendorStep_eq(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    st.bypass += (st.bypassT - st.bypass) * k;
    ncEqStep(st, io, out);
    var b = st.bypass;
    if (b >= 0.999) return;
    if (b <= 0.001) { out[0] = xL; out[1] = xR; return; }
    var dryG = Math.cos(b * HALFPI);
    var wetG = Math.sin(b * HALFPI);
    out[0] = dryG * xL + wetG * out[0];
    out[1] = dryG * xR + wetG * out[1];
  }
function ncVendorStep_highpass(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    st.bypass += (st.bypassT - st.bypass) * k;
    ncPassStep(st, io, out);
    var b = st.bypass;
    if (b >= 0.999) return;
    if (b <= 0.001) { out[0] = xL; out[1] = xR; return; }
    var dryG = Math.cos(b * HALFPI);
    var wetG = Math.sin(b * HALFPI);
    out[0] = dryG * xL + wetG * out[0];
    out[1] = dryG * xR + wetG * out[1];
  }
function ncVendorStep_bandpass(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    st.bypass += (st.bypassT - st.bypass) * k;
    ncPassStep(st, io, out);
    var b = st.bypass;
    if (b >= 0.999) return;
    if (b <= 0.001) { out[0] = xL; out[1] = xR; return; }
    var dryG = Math.cos(b * HALFPI);
    var wetG = Math.sin(b * HALFPI);
    out[0] = dryG * xL + wetG * out[0];
    out[1] = dryG * xR + wetG * out[1];
  }
function ncVendorStep_drive(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    st.bypass += (st.bypassT - st.bypass) * k;
    ncDriveStep(st, io, out);
    var b = st.bypass;
    if (b >= 0.999) return;
    if (b <= 0.001) { out[0] = xL; out[1] = xR; return; }
    var dryG = Math.cos(b * HALFPI);
    var wetG = Math.sin(b * HALFPI);
    out[0] = dryG * xL + wetG * out[0];
    out[1] = dryG * xR + wetG * out[1];
  }
function ncVendorStep_compressor(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    st.bypass += (st.bypassT - st.bypass) * k;
    ncCompStep(st, io, out);
    var b = st.bypass;
    if (b >= 0.999) return;
    if (b <= 0.001) { out[0] = xL; out[1] = xR; return; }
    var dryG = Math.cos(b * HALFPI);
    var wetG = Math.sin(b * HALFPI);
    out[0] = dryG * xL + wetG * out[0];
    out[1] = dryG * xR + wetG * out[1];
  }
function ncVendorStep_width(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    st.bypass += (st.bypassT - st.bypass) * k;
    ncWidthStep(st, io, out);
    var b = st.bypass;
    if (b >= 0.999) return;
    if (b <= 0.001) { out[0] = xL; out[1] = xR; return; }
    var dryG = Math.cos(b * HALFPI);
    var wetG = Math.sin(b * HALFPI);
    out[0] = dryG * xL + wetG * out[0];
    out[1] = dryG * xR + wetG * out[1];
  }
var NC_STEP_BY_TYPE = Object.assign(Object.create(null), { lowpass: ncVendorStep_lowpass, delay: ncVendorStep_delay, plate: ncVendorStep_plate, eq: ncVendorStep_eq, highpass: ncVendorStep_highpass, bandpass: ncVendorStep_bandpass, drive: ncVendorStep_drive, compressor: ncVendorStep_compressor, width: ncVendorStep_width });
function ncChainCreate(sr) {
    return {
      sr: sr, box: {}, order: [], nextOrder: null,
      lim: ncLimiterCreate(sr), tmp: [0, 0],
      immediate: false, fadePhase: 'idle', fadePos: 0,
      fadeLen: Math.max(1, Math.round(0.004 * sr)), master: MASTER
    };
  }
function ncKeep(chain) {
    for (var id in chain.box) if (chain.order.indexOf(id) < 0) delete chain.box[id];
  }
function ncFade(chain) {
    if (chain.immediate || chain.fadePhase === 'idle') return 1;
    if (chain.fadePhase === 'out' && !chain.nextOrder) return 1;
    var len = chain.fadeLen;
    chain.fadePos++;
    var p = chain.fadePos / len;
    if (p > 1) p = 1;
    var g;
    if (chain.fadePhase === 'out') {
      g = 0.5 * (1 + Math.cos(PI * p));
      if (chain.fadePos >= len) {
        chain.order = chain.nextOrder;
        chain.nextOrder = null;
        ncKeep(chain);
        chain.fadePhase = 'in';
        chain.fadePos = 0;
      }
      return g;
    }
    g = 0.5 * (1 - Math.cos(PI * p));
    if (chain.fadePos >= len) { chain.fadePhase = 'idle'; chain.fadePos = 0; }
    return g;
  }
function ncChainSet(chain, widgets, immediate) {
    chain.box = {};
    chain.order = [];
    chain.nextOrder = null;
    chain.fadePhase = 'idle';
    chain.fadePos = 0;
    chain.immediate = !!immediate;
    chain.lim = ncLimiterCreate(chain.sr);
    var list = widgets || [];
    var i;
    for (i = 0; i < list.length && chain.order.length < 10; i++) {
      var w = list[i];
      if (!w || w.type === 'limiter' || w.fixed || chain.box[w.id]) continue;
      var st = ncWidgetCreate(w.type, chain.sr);
      if (!st) continue;
      ncWidgetApply(st, w.params || {}, true, !!w.bypass, w.auto);
      chain.box[w.id] = st;
      chain.order.push(w.id);
    }
  }
function ncChainAdd(chain, w) {
    if (!w || w.type === 'limiter' || w.fixed) return;
    var n = 0;
    for (var id in chain.box) if (id !== w.id) n++;
    if (n >= 10) return;
    var st = ncWidgetCreate(w.type, chain.sr);
    if (!st) return;
    ncWidgetApply(st, w.params || {}, true, !!w.bypass, w.auto);
    chain.box[w.id] = st;
  }
function ncSame(a, b) {
    if (a.length !== b.length) return false;
    var i;
    for (i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
function ncChainOrder(chain, ids, immediate) {
    var next = [];
    var i;
    for (i = 0; i < ids.length && next.length < 10; i++) if (chain.box[ids[i]]) next.push(ids[i]);
    if (immediate || chain.immediate) {
      chain.order = next;
      chain.nextOrder = null;
      chain.fadePhase = 'idle';
      chain.fadePos = 0;
      ncKeep(chain);
      return;
    }
    if (ncSame(chain.order, next) && chain.fadePhase === 'idle') return;
    chain.nextOrder = next;
    if (chain.fadePhase !== 'out') { chain.fadePhase = 'out'; chain.fadePos = 0; }
  }
function ncChainPatch(chain, id, params, bypass, immediate, auto) {
    var st = chain.box[id];
    if (!st) return;
    ncWidgetApply(st, params || {}, !!immediate, bypass, auto);
  }
function ncChainClear(chain) {
    for (var id in chain.box) ncClearState(chain.box[id]);
    chain.lim = ncLimiterCreate(chain.sr);
    chain.fadePhase = 'idle';
    chain.fadePos = 0;
    chain.nextOrder = null;
  }
function ncTrackSlot(track) {
    if (track == null) return -1;
    if (typeof track !== 'number' || track !== track || track < 0 || track >= 8) return -2;
    return track | 0;
  }
function ncTrackRender(chain, inL, inR, outL, outR) {
    var n = outL.length;
    var order = chain.order;
    var i, m, st, yL, yR, tmp, xL, xR;
    if (!order.length) {
      for (i = 0; i < n; i++) {
        xL = inL ? inL[i] : 0;
        xR = inR ? inR[i] : xL;
        if (xL !== xL || xL === Infinity || xL === -Infinity) xL = 0;
        if (xR !== xR || xR === Infinity || xR === -Infinity) xR = 0;
        outL[i] = xL;
        if (outR && outR !== outL) outR[i] = xR;
      }
      return;
    }
    tmp = chain.tmp;
    for (m = 0; m < order.length; m++) {
      st = chain.box[order[m]];
      if (st) st.immediate = chain.immediate;
    }
    for (i = 0; i < n; i++) {
      yL = inL ? inL[i] : 0;
      yR = inR ? inR[i] : yL;
      if (yL !== yL || yL === Infinity || yL === -Infinity) yL = 0;
      if (yR !== yR || yR === Infinity || yR === -Infinity) yR = 0;
      if (chain.pos || chain.step) ncStamp(chain, order);
      for (m = 0; m < order.length; m++) {
        st = chain.box[order[m]];
        if (!st) continue;
        (NC_IO[0] = yL, NC_IO[1] = yR, ncWidgetStep(st, NC_IO, tmp));
        yL = tmp[0];
        yR = tmp[1];
      }
      outL[i] = yL;
      if (outR && outR !== outL) outR[i] = yR;
    }
  }
function ncMixRender(tracks, master, inputs, outL, outR) {
    var n = outL.length;
    var busL = master._busL;
    var busR = master._busR;
    if (!busL || busL.length < n) {
      busL = master._busL = new Float32Array(n < 128 ? 128 : n);
      busR = master._busR = new Float32Array(busL.length);
    }
    var i, t, input, inL, inR, tr, tmpL, tmpR, dL, dR, dry;
    for (i = 0; i < n; i++) { busL[i] = 0; busR[i] = 0; }
    for (t = 0; t < 8; t++) {
      input = inputs[t] || NC_NONE;
      inL = input[0] || null;
      inR = input[1] || inL;
      tr = tracks[t];
      if (!tr || (!inL && !tr.order.length)) continue;
      tmpL = tr._outL;
      tmpR = tr._outR;
      if (!tmpL || tmpL.length < n) {
        tmpL = tr._outL = new Float32Array(n < 128 ? 128 : n);
        tmpR = tr._outR = new Float32Array(tmpL.length);
      }
      if (tr._vL === undefined || tr._vn !== n || tr._vb !== tmpL) { tr._vL = tmpL.subarray(0, n); tr._vR = tmpR.subarray(0, n); tr._vn = n; tr._vb = tmpL; }
      ncTrackRender(tr, inL, inR, tr._vL, tr._vR);
      for (i = 0; i < n; i++) { busL[i] += tmpL[i]; busR[i] += tmpR[i]; }
    }
    dry = inputs[8] || NC_NONE;
    dL = dry[0] || null;
    dR = dry[1] || dL;
    if (dL) {
      for (i = 0; i < n; i++) {
        busL[i] += dL[i];
        busR[i] += dR ? dR[i] : dL[i];
      }
    }
    if (master._vL === undefined || master._vn !== n || master._vb !== busL) { master._vL = busL.subarray(0, n); master._vR = busR.subarray(0, n); master._vn = n; master._vb = busL; }
    ncRender(master, master._vL, master._vR, outL, outR);
  }
function ncRender(chain, inL, inR, outL, outR) {
    var n = outL.length;
    var tmp = chain.tmp;
    var order = chain.order;
    var m, i, st;
    for (m = 0; m < order.length; m++) {
      st = chain.box[order[m]];
      if (st) st.immediate = chain.immediate;
    }
    for (i = 0; i < n; i++) {
      NC_CLK[4] = NC_CLK[3] + i;
      var xL = inL ? inL[i] : 0;
      var xR = inR ? inR[i] : xL;
      if (xL !== xL || xL === Infinity || xL === -Infinity) xL = 0;
      if (xR !== xR || xR === Infinity || xR === -Infinity) xR = 0;
      var       yL = xL, yR = xR;
      order = chain.order;
      if (chain.pos || chain.step) ncStamp(chain, order);
      for (m = 0; m < order.length; m++) {
        st = chain.box[order[m]];
        if (!st) continue;
        (NC_IO[0] = yL, NC_IO[1] = yR, ncWidgetStep(st, NC_IO, tmp));
        yL = tmp[0];
        yR = tmp[1];
      }
      var g = ncFade(chain) * chain.master;
      (NC_IO[0] = yL * g, NC_IO[1] = yR * g, ncLimiterStep(chain.lim, NC_IO, tmp));
      outL[i] = tmp[0];
      if (outR && outR !== outL) outR[i] = tmp[1];
    }
  }
function asIsMod(type) { return type === 'flanger' || type === 'chorus' || type === 'phaser' || type === 'juno' || type === 'ensemble' || type === 'hall' || type === 'choir'; }
function asClamp(v, d, lo, hi) {
    var x = v == null ? d : +v;
    if (x !== x) x = d;
    return x < lo ? lo : x > hi ? hi : x;
  }
function asTap(buf, w, n, ago) {
    if (ago < 1) ago = 1;
    if (ago > n - 2) ago = n - 2;
    var p = w - ago;
    if (p < 0) p += n;
    var i0 = Math.floor(p);
    var f = p - i0;
    var i1 = i0 + 1;
    if (i1 >= n) i1 = 0;
    return buf[i0] * (1 - f) + buf[i1] * f;
  }
function asSmooth(st, k) {
    st.rateS += (st.rateT - st.rateS) * k;
    st.depthS += (st.depthT - st.depthS) * k;
    st.fbS += (st.fbT - st.fbS) * k;
    st.mixS += (st.mixT - st.mixS) * k;
    if (Math.abs(st.mixT - st.mixS) < 1e-6) st.mixS = st.mixT;
  }
function asModBase(type, sr, seconds, rate, depth, fb, mix) {
    var n = Math.ceil(seconds * sr) + 4;
    return {
      type: type, sr: sr, n: n, w: 0, ph: 0,
      bufL: new Float32Array(n), bufR: new Float32Array(n),
      rateS: rate, rateT: rate, depthS: depth, depthT: depth, fbS: fb, fbT: fb, mixS: mix, mixT: mix,
      bypass: 1, bypassT: 1, kFast: ncCoef(0.02, sr), kSlow: ncCoef(0.08, sr), immediate: false
    };
  }
function asModApply(st, p, snap, fbLo) {
    st.rateT = asClamp(p.rate_hz, st.rateT, 0.01, 20);
    st.depthT = asClamp(p.depth, st.depthT, 0, 1);
    st.fbT = asClamp(p.feedback, st.fbT, fbLo, 0.9);
    st.mixT = asClamp(p.mix, st.mixT, 0, 1);
    if (snap) { st.rateS = st.rateT; st.depthS = st.depthT; st.fbS = st.fbT; st.mixS = st.mixT; }
  }
function asAdvance(st) {
    var ph = st.ph + st.rateS / st.sr;
    st.ph = ph >= 1 ? ph - 1 : ph;
  }
function asFlangerCreate(sr) { return asModBase('flanger', sr, 0.008, 0.2, 0.7, 0.5, 0.5); }
function asFlangerStep(st, io, out) {
    var xL = io[0], xR = io[1];
    asSmooth(st, st.immediate ? 1 : st.kFast);
    var ms = st.sr / 1000;
    var dL = (0.3 + st.depthS * 5 * (0.5 + 0.5 * Math.sin(TWOPI * st.ph))) * ms;
    var dR = (0.3 + st.depthS * 5 * (0.5 + 0.5 * Math.sin(TWOPI * (st.ph + 0.25)))) * ms;
    var wL = asTap(st.bufL, st.w, st.n, dL);
    var wR = asTap(st.bufR, st.w, st.n, dR);
    st.bufL[st.w] = ncFlush(xL + st.fbS * wL);
    st.bufR[st.w] = ncFlush(xR + st.fbS * wR);
    st.w = st.w + 1 >= st.n ? 0 : st.w + 1;
    asAdvance(st);
    var dg = Math.cos(st.mixS * HALFPI), wg = Math.sin(st.mixS * HALFPI);
    out[0] = dg * xL + wg * wL;
    out[1] = dg * xR + wg * wR;
  }
function asChorusCreate(sr) {
    var st = asModBase('chorus', sr, 0.022, 0.8, 0.5, 0, 0.4);
    st.spreadS = 0.7; st.spreadT = 0.7;
    return st;
  }
function asChorusApply(st, p, snap) {
    asModApply(st, p, snap, 0);
    st.spreadT = asClamp(p.spread, st.spreadT, 0, 1);
    if (snap) st.spreadS = st.spreadT;
  }
function asChorusStep(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    asSmooth(st, k);
    st.spreadS += (st.spreadT - st.spreadS) * k;
    var ms = st.sr / 1000;
    st.bufL[st.w] = ncFlush(xL);
    st.bufR[st.w] = ncFlush(xR);
    var w = st.w + 1 >= st.n ? 0 : st.w + 1;
    var sumL = 0, sumR = 0, gl = 0, gr = 0, i, ago, pan, a, b;
    for (i = 0; i < 3; i++) {
      ago = (10 + st.depthS * 8 * (0.5 + 0.5 * Math.sin(TWOPI * (st.ph + i / 3)))) * ms;
      pan = (i - 1) * st.spreadS;            // −1 left … +1 right
      a = Math.cos((pan + 1) * 0.25 * PI);   // equal power
      b = Math.sin((pan + 1) * 0.25 * PI);
      sumL += a * asTap(st.bufL, w, st.n, ago);
      sumR += b * asTap(st.bufR, w, st.n, ago);
      gl += a * a; gr += b * b;
    }
    st.w = w;
    asAdvance(st);
    var dg = Math.cos(st.mixS * HALFPI), wg = Math.sin(st.mixS * HALFPI);
    out[0] = dg * xL + wg * (gl > 0 ? sumL / Math.sqrt(gl) : 0);
    out[1] = dg * xR + wg * (gr > 0 ? sumR / Math.sqrt(gr) : 0);
  }
function asPhaserCreate(sr) {
    var st = asModBase('phaser', sr, 0, 0.4, 0.7, 0.3, 0.5);
    st.bufL = null; st.bufR = null;
    st.stages = 6;
    st.zL = new Float64Array(8); st.zR = new Float64Array(8);
    st.yL = 0; st.yR = 0;
    return st;
  }
function asPhaserApply(st, p, snap) {
    asModApply(st, p, snap, 0);
    var s = p.stages == null ? st.stages : +p.stages;
    st.stages = s === 4 || s === 8 ? s : 6;
  }
function asAllpassCoef(fc, sr) {
    var ny = sr * 0.45;
    if (fc > ny) fc = ny;
    var t = Math.tan(PI * fc / sr);
    return (t - 1) / (t + 1);
  }
function asPhaserStep(st, io, out) {
    var xL = io[0], xR = io[1];
    asSmooth(st, st.immediate ? 1 : st.kFast);
    var oct = 5 * st.depthS;
    var aL = asAllpassCoef(150 * Math.pow(2, oct * (0.5 + 0.5 * Math.sin(TWOPI * st.ph))), st.sr);
    var aR = asAllpassCoef(150 * Math.pow(2, oct * (0.5 + 0.5 * Math.sin(TWOPI * (st.ph + 0.25)))), st.sr);
    var yL = xL + st.fbS * st.yL, yR = xR + st.fbS * st.yR, y, i;
    for (i = 0; i < st.stages; i++) {
      y = aL * yL + st.zL[i]; st.zL[i] = ncFlush(yL - aL * y); yL = y;
      y = aR * yR + st.zR[i]; st.zR[i] = ncFlush(yR - aR * y); yR = y;
    }
    st.yL = ncFlush(yL); st.yR = ncFlush(yR);
    asAdvance(st);
    var dg = Math.cos(st.mixS * HALFPI), wg = Math.sin(st.mixS * HALFPI);
    out[0] = dg * xL + wg * yL;
    out[1] = dg * xR + wg * yR;
  }
function asJunoMode(mode) {
    if (mode === 3) return { hz: 9.0, centre: 3.3, swing: 0.25, sine: true };
    return { hz: mode === 2 ? 0.83 : 0.5, centre: 3.5, swing: 1.85, sine: false };
  }
function asJunoCreate(sr) {
    var st = asModBase('juno', sr, 0.012, 0.5, 1, 0, 0.5);
    st.mode = 1; st.cfg = asJunoMode(1); st.hissS = 0.2; st.hissT = 0.2;
    st.lpL = 0; st.lpR = 0; st.lpK = 1 - Math.exp(-TWOPI * 7500 / sr);
    st.env = 0; st.envK = ncCoef(0.05, sr);
    // The wet keeps off the bass (a one-pole high-pass near 250 Hz), so the dry low end never combs away.
    st.hpL = 0; st.hpR = 0; st.hpK = 1 - Math.exp(-TWOPI * 250 / sr);
    st.seed = 22222;
    return st;
  }
function asJunoApply(st, p, snap) {
    var m = p.mode == null ? st.mode : Math.round(+p.mode);
    st.mode = m === 2 || m === 3 ? m : 1;
    st.cfg = asJunoMode(st.mode);
    st.rateT = st.cfg.hz;
    st.mixT = asClamp(p.mix, st.mixT, 0, 1);
    st.hissT = asClamp(p.hiss, st.hissT, 0, 1);
    if (snap) { st.rateS = st.rateT; st.mixS = st.mixT; st.hissS = st.hissT; }
  }
function asJunoNoise(st) {
    st.seed = (st.seed * 1103515245 + 12345) & 0x7fffffff;
    return st.seed / 0x3fffffff - 1;
  }
function asJunoStep(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    asSmooth(st, k);
    st.hissS += (st.hissT - st.hissS) * k;
    var cfg = st.cfg, ms = st.sr / 1000, x = 0.5 * (xL + xR);
    st.bufL[st.w] = ncFlush(x);
    var w = st.w + 1 >= st.n ? 0 : st.w + 1;
    var l, r;
    if (cfg.sine) { l = Math.sin(TWOPI * st.ph); r = -l; }
    else { l = 1 - 4 * Math.abs(st.ph - 0.5); r = -l; }
    var wL = asTap(st.bufL, w, st.n, (cfg.centre + cfg.swing * l) * ms);
    var wR = asTap(st.bufL, w, st.n, (cfg.centre + cfg.swing * r) * ms);
    // The hiss rides under the sound (as a BBD's noise is masked by it) and goes when the sound does.
    var ax = x < 0 ? -x : x;
    st.env = ncFlush(st.env + st.envK * (ax - st.env));
    var hiss = st.hissS * 0.0015 * (st.env * 20 < 1 ? st.env * 20 : 1) * asJunoNoise(st);
    st.lpL = ncFlush(st.lpL + st.lpK * (wL + hiss - st.lpL));
    st.lpR = ncFlush(st.lpR + st.lpK * (wR + hiss - st.lpR));
    st.hpL = ncFlush(st.hpL + st.hpK * (st.lpL - st.hpL));
    st.hpR = ncFlush(st.hpR + st.hpK * (st.lpR - st.hpR));
    st.w = w;
    asAdvance(st);
    // Dry and wet side by side (the Juno adds them); Mix 50% is the classic even blend, kept at unity loudness.
    var dg = Math.cos(st.mixS * HALFPI), wg = Math.sin(st.mixS * HALFPI);
    out[0] = dg * xL + wg * (st.lpL - st.hpL);
    out[1] = dg * xR + wg * (st.lpR - st.hpR);
  }
function asEnsembleCreate(sr) {
    var st = asModBase('ensemble', sr, 0, 0.35, 0.0018, 0, 0.4);
    st.n = 4096; while (st.n < Math.ceil(0.02 * sr) + 4) st.n *= 2;
    st.bufL = new Float32Array(st.n); st.bufR = new Float32Array(st.n); st.i = 0;
    return st;
  }
function asEnsembleApply(st, p, snap) {
    st.rateT = asClamp(p.rate_hz, st.rateT, 0.01, 5);
    st.depthT = asClamp(p.depth_s, st.depthT, 0, 0.005);
    st.mixT = asClamp(p.mix, st.mixT, 0, 1);
    if (snap) { st.rateS = st.rateT; st.depthS = st.depthT; st.mixS = st.mixT; }
  }
function asEnsembleStep(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    st.rateS += (st.rateT - st.rateS) * k;
    st.depthS += (st.depthT - st.depthS) * k;
    st.mixS += (st.mixT - st.mixS) * k;
    if (Math.abs(st.mixT - st.mixS) < 1e-6) st.mixS = st.mixT;
    var n = st.n, i = st.i, w = i % n, sr = st.sr;
    st.bufL[w] = xL; st.bufR[w] = xR;
    var sw = Math.sin(TWOPI * st.ph);
    // Delays 7 ms ± depth; the left reads the right's line, the right the left's.
    var pos = i - (0.007 + st.depthS * sw) * sr, i0 = Math.floor(pos), fr = pos - i0;
    var a0 = ((i0 % n) + n) % n, a1 = (((i0 + 1) % n) + n) % n;
    var tL = st.bufR[a0] * (1 - fr) + st.bufR[a1] * fr;
    pos = i - (0.007 - st.depthS * sw) * sr; i0 = Math.floor(pos); fr = pos - i0;
    a0 = ((i0 % n) + n) % n; a1 = (((i0 + 1) % n) + n) % n;
    var tR = st.bufL[a0] * (1 - fr) + st.bufL[a1] * fr;
    st.i = i + 1 >= 1073741824 ? 0 : i + 1; // 2^30 is a multiple of n (a power of two): the ring stays in step
    asAdvance(st);
    var m = st.mixS;
    out[0] = xL * (1 - m) + tL * m;
    out[1] = xR * (1 - m) + tR * m;
  }
function asHallCreate(sr) {
    var paper = [1433, 1601, 1867, 2053, 2251, 2399, 2617, 2797], lens = new Int32Array(8), bufs = [], k;
    for (k = 0; k < 8; k++) { lens[k] = Math.round(Math.round(paper[k] * 1.3) * sr / 48000); bufs.push(new Float32Array(lens[k] + 64)); }
    var preN = Math.ceil(0.2 * sr) + 2;
    var st = {
      type: 'hall', sr: sr, lens: lens, bufs: bufs, idx: new Int32Array(8), lp: new Float64Array(8), g: new Float64Array(8),
      preL: new Float32Array(preN), preR: new Float32Array(preN), preN: preN, pw: 0, pre: 1,
      time: 3.2, damp: 6000, a: 0, mixS: 0.32, mixT: 0.32, preT: 0.025,
      bypass: 1, bypassT: 1, kFast: ncCoef(0.02, sr), kSlow: ncCoef(0.08, sr), immediate: false
    };
    asHallTune(st);
    return st;
  }
function asHallTune(st) {
    for (var k = 0; k < 8; k++) st.g[k] = Math.pow(10, -3 * st.lens[k] / st.sr / st.time);
    st.a = Math.exp(-2 * PI * st.damp / st.sr);
    // The prototype's ring of floor(pre × rate) + 1 samples: its delay.
    var d = Math.floor(st.preT * st.sr) + 1;
    st.pre = d > st.preN - 1 ? st.preN - 1 : d;
  }
function asHallApply(st, p, snap) {
    st.time = asClamp(p.time_s, st.time, 0.5, 12);
    st.damp = asClamp(p.damping_hz, st.damp, 500, 20000);
    st.preT = asClamp(p.predelay, st.preT, 0, 0.2);
    st.mixT = asClamp(p.mix, st.mixT, 0, 1);
    if (snap) st.mixS = st.mixT;
    asHallTune(st);
  }
function asHallStep(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    st.mixS += (st.mixT - st.mixS) * k;
    if (Math.abs(st.mixT - st.mixS) < 1e-6) st.mixS = st.mixT;
    var n = st.preN, r = st.pw - st.pre;
    if (r < 0) r += n;
    var inL = st.preL[r], inR = st.preR[r];
    st.preL[st.pw] = xL; st.preR[st.pw] = xR;
    st.pw = st.pw + 1 >= n ? 0 : st.pw + 1;
    var bufs = st.bufs, idx = st.idx, lp = st.lp, g = st.g, lens = st.lens, a = st.a, b = 1 - a, i;
    var y0 = bufs[0][idx[0]], y1 = bufs[1][idx[1]], y2 = bufs[2][idx[2]], y3 = bufs[3][idx[3]];
    var y4 = bufs[4][idx[4]], y5 = bufs[5][idx[5]], y6 = bufs[6][idx[6]], y7 = bufs[7][idx[7]];
    var s = y0; s += y1; s += y2; s += y3; s += y4; s += y5; s += y6; s += y7; s *= 2 / 8;
    var wl = 0, wr = 0, y, v;
    for (i = 0; i < 8; i++) {
      y = i === 0 ? y0 : i === 1 ? y1 : i === 2 ? y2 : i === 3 ? y3 : i === 4 ? y4 : i === 5 ? y5 : i === 6 ? y6 : y7;
      v = (y - s) * g[i];
      v = v * b + lp[i] * a;
      lp[i] = ncFlush(v);
      bufs[i][idx[i]] = lp[i] + (i % 2 ? inR : inL) * 0.35;
      idx[i] = (idx[i] + 1) % lens[i];
      if (i % 2) wr += y; else wl += y;
    }
    var m = st.mixS;
    out[0] = xL * (1 - m * 0.5) + wl * m * 0.5;
    out[1] = xR * (1 - m * 0.5) + wr * m * 0.5;
  }
function asHallClear(st) {
    for (var k = 0; k < 8; k++) { st.bufs[k].fill(0); st.idx[k] = 0; st.lp[k] = 0; }
    st.preL.fill(0); st.preR.fill(0); st.pw = 0;
  }
function asVowel(v, j, what) {
    if (what === 3) return v === 1 ? 0.335 : 0.237; // -9.5 dB, -12.5 dB
    if (v === 2) return [[450, 6, 1], [800, 7, 0.5], [2600, 9, 0.15]][j][what];
    if (v === 3) return [[330, 6, 1], [700, 7, 0.35], [2450, 9, 0.12]][j][what];
    return [[650, 6, 1], [1080, 7, 0.55], [2650, 9, 0.25]][j][what];
  }
function asChoirCreate(sr) {
    var st = { type: 'choir', sr: sr, vowel: 1, mixS: 1, mixT: 1, trim: 0.335,
      c: new Float64Array(12), z: new Float64Array(12),
      bypass: 1, bypassT: 1, kFast: ncCoef(0.02, sr), kSlow: ncCoef(0.08, sr), immediate: false };
    asChoirTune(st);
    return st;
  }
function asChoirTune(st) {
    var j, fr, g, kk, a1;
    for (j = 0; j < 3; j++) {
      fr = asVowel(st.vowel, j, 0);
      if (fr > st.sr * 0.45) fr = st.sr * 0.45;
      g = Math.tan(PI * fr / st.sr); kk = 1 / asVowel(st.vowel, j, 1);
      a1 = 1 / (1 + g * (g + kk));
      st.c[4 * j] = a1; st.c[4 * j + 1] = g * a1; st.c[4 * j + 2] = g * (g * a1); st.c[4 * j + 3] = asVowel(st.vowel, j, 2);
    }
    st.trim = asVowel(st.vowel, 0, 3);
  }
function asChoirApply(st, p, snap) {
    var v = p.vowel == null ? st.vowel : Math.round(+p.vowel);
    var next = v === 2 || v === 3 ? v : 1;
    if (next !== st.vowel) { st.vowel = next; asChoirTune(st); }
    st.mixT = asClamp(p.mix, st.mixT, 0, 1);
    if (snap) st.mixS = st.mixT;
  }
function asChoirStep(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    st.mixS += (st.mixT - st.mixS) * k;
    if (Math.abs(st.mixT - st.mixS) < 1e-6) st.mixS = st.mixT;
    var c = st.c, z = st.z, sumL = 0, sumR = 0, j, o, a, b, v1, v2, v3, x, side;
    for (side = 0; side < 2; side++) {
      x = side === 0 ? xL : xR;
      for (j = 0; j < 3; j++) {
        o = 6 * side + 2 * j;
        a = z[o]; b = z[o + 1];
        v3 = x - b;
        v1 = c[4 * j] * a + c[4 * j + 1] * v3;
        v2 = b + c[4 * j + 1] * a + c[4 * j + 2] * v3;
        z[o] = ncFlush(2 * v1 - a);
        z[o + 1] = ncFlush(2 * v2 - b);
        if (side === 0) sumL += v1 * c[4 * j + 3]; else sumR += v1 * c[4 * j + 3];
      }
    }
    var m = st.mixS, t = st.trim * m;
    out[0] = xL * (1 - m) + (0.35 * xL + 1.6 * sumL) * t;
    out[1] = xR * (1 - m) + (0.35 * xR + 1.6 * sumR) * t;
  }
function asDelayLRApply(st, p, snap) {
    if (st.lrOffT === undefined) { st.lrPP = 0; st.lrOffS = 0; st.lrOffT = 0; st.lrWdS = 1; st.lrWdT = 1; }
    // hacks.ts sends them only when moved: a missing one is its default (Off, 0, 100 %).
    st.lrPP = p.pingpong != null && +p.pingpong ? 1 : 0;
    st.lrOffT = asClamp(p.offset_s == null ? 0 : +p.offset_s * st.sr, 0, 0, 0.2 * st.sr);
    if (st.lrOffT > st.n - 8 - st.dlyT) st.lrOffT = st.n - 8 - st.dlyT;
    if (st.lrOffT < 0) st.lrOffT = 0;
    st.lrWdT = asClamp(p.width == null ? 1 : p.width, 1, 0, 2);
    if (snap) { st.lrOffS = st.lrOffT; st.lrWdS = st.lrWdT; }
  }
function asDelayLROn(st) {
    return st.lrOffT !== undefined && (st.lrPP === 1 || st.lrOffS !== 0 || st.lrOffT !== 0 || st.lrWdS !== 1 || st.lrWdT !== 1);
  }
function asDelayLRStep(st, io, out) {
    var xL = io[0], xR = io[1];
    var kf = st.immediate ? 1 : st.kFast;
    var ks = st.immediate ? 1 : st.kSlow;
    st.dlyS += (st.dlyT - st.dlyS) * ks;
    st.fbS += (st.fbT - st.fbS) * kf;
    st.wetS += (st.wetT - st.wetS) * kf;
    var off = st.lrOffS + (st.lrOffT - st.lrOffS) * ks;
    if (off - st.lrOffT < 1e-6 && off - st.lrOffT > -1e-6) off = st.lrOffT;
    st.lrOffS = off;
    var wd = st.lrWdS + (st.lrWdT - st.lrWdS) * kf;
    if (wd - st.lrWdT < 1e-9 && wd - st.lrWdT > -1e-9) wd = st.lrWdT;
    st.lrWdS = wd;
    var n = st.n, max = n - 3;
    var ago = st.dlyS;
    var i0 = Math.floor(ago);
    var f = ago - i0;
    if (i0 < 1) { i0 = 1; f = 0; }
    if (i0 > max) { i0 = max; f = 0; }
    var aL = ncIdx(st.w, n, i0);
    var bL = aL === 0 ? n - 1 : aL - 1;
    var dL = st.bufL[aL] * (1 - f) + st.bufL[bL] * f;
    var agoR = ago + off;
    var r0 = Math.floor(agoR);
    var fR = agoR - r0;
    if (r0 < 1) { r0 = 1; fR = 0; }
    if (r0 > max) { r0 = max; fR = 0; }
    var aR = ncIdx(st.w, n, r0);
    var bR = aR === 0 ? n - 1 : aR - 1;
    var dR = st.bufR[aR] * (1 - fR) + st.bufR[bR] * fR;
    var fb = st.fbS;
    if (st.lrPP === 1) {
      st.bufL[st.w] = ncFlush((xL + xR) * 0.5 + fb * dR);
      st.bufR[st.w] = ncFlush(fb * dL);
    } else {
      st.bufL[st.w] = ncFlush(xL + fb * dL);
      st.bufR[st.w] = ncFlush(xR + fb * dR);
    }
    var w = st.w + 1;
    st.w = w >= n ? 0 : w;
    var eL = dL, eR = dR;
    if (wd !== 1) { var md = (dL + dR) * 0.5; eL = md + (dL - md) * wd; eR = md + (dR - md) * wd; }
    var wet = st.wetS;
    var dryG = Math.cos(wet * HALFPI);
    var wetG = Math.sin(wet * HALFPI);
    out[0] = dryG * xL + wetG * eL;
    out[1] = dryG * xR + wetG * eR;
  }
function asDriveBiasApply(st, p, snap) {
    // hacks.ts sends it only when moved: a missing one is 0.
    st.biasT = asClamp(p.bias == null ? 0 : +p.bias, 0, 0, 1);
    if (snap) st.biasS = st.biasT;
  }
function asDriveBiasOn(st) {
    if (st.biasT !== undefined && (st.biasS !== 0 || st.biasT !== 0)) return true;
    // the site's step plays: its antialiasing f is F at bias 0
    if (st.fB !== undefined) st.fB = 0;
    return false;
  }
function asDcBlock(st, x, i, w) {
    var dc = st.dc, y = x - dc[i] + st.dcR * dc[i + 2];
    if (y > -1e-15 && y < 1e-15) y = 0;
    dc[i] = x; dc[i + 2] = y;
    return w === 1 ? y : x + (y - x) * w;
  }
function asBiasF(u, B, tb) {
    var v = u + B, a = v < 0 ? -v : v;
    return a + Math.log(1 + Math.exp(-2 * a)) - 0.6931471805599453 - tb * u;
  }
function asBiasAdaa(st, ch, u, B, tb) {
    var F = asBiasF(u, B, tb);
    var d = u - st.u[ch];
    var y = (d > 1e-5 || d < -1e-5) ? (F - st.f[ch]) / d : Math.tanh(0.5 * (u + st.u[ch]) + B) - tb;
    st.u[ch] = u; st.f[ch] = F;
    return y;
  }
function asDriveBiasStep(st, io, out) {
    var xL = io[0], xR = io[1];
    var k = st.immediate ? 1 : st.kFast;
    st.driveS += (st.driveT - st.driveS) * k;
    st.outS += (st.outT - st.outS) * k;
    st.mixS += (st.mixT - st.mixS) * k;
    if (Math.abs(st.driveT - st.driveS) < 1e-5) st.driveS = st.driveT;
    if (Math.abs(st.outT - st.outS) < 1e-5) st.outS = st.outT;
    if (Math.abs(st.mixT - st.mixS) < 1e-6) st.mixS = st.mixT;
    st.biasS += (st.biasT - st.biasS) * k;
    if (Math.abs(st.biasT - st.biasS) < 1e-6) st.biasS = st.biasT;
    var B = st.biasS * 0.6; // nc-fx's BIAS_MAX
    if (B === 0) { st.dc[0] = 0; st.dc[1] = 0; st.dc[2] = 0; st.dc[3] = 0; }
    var trim = st.outS === 0 ? 1 : Math.pow(10, st.outS / 20);
    if (st.driveS === 0) {
      st.u[0] = 0; st.u[1] = 0; st.f[0] = 0; st.f[1] = 0; st.fB = 0;
      out[0] = xL * trim; out[1] = xR * trim;
      return;
    }
    var g = Math.pow(10, st.driveS / 20) - 1;
    var comp = 0.25 / Math.tanh(0.25 * g) / g;
    var tb = Math.tanh(B), w = B >= 0.03 ? 1 : B / 0.03; // full from 5 % bias
    // The antialiasing divides F(u) - F(u_prev) by u - u_prev, so both must use this sample's bias: while the bias
    // moves (or right after the site's unbiased step, whose f is F at bias 0), F(u_prev) is worked out again with it.
    // Without this the mismatch is divided by tiny input steps near the peaks: loud crackle (Peter, 2026-12-11).
    if (B !== st.fB) { st.f[0] = asBiasF(st.u[0], B, tb); st.f[1] = asBiasF(st.u[1], B, tb); st.fB = B; }
    var a = g * comp * asBiasAdaa(st, 0, g * xL, B, tb);
    var b = g * comp * asBiasAdaa(st, 1, g * xR, B, tb);
    if (B !== 0) { a = asDcBlock(st, a, 0, w); b = asDcBlock(st, b, 1, w); }
    var m = st.mixS;
    out[0] = trim * ((1 - m) * xL + m * a);
    out[1] = trim * ((1 - m) * xR + m * b);
  }
function asPanCreate(sr) {
    var st = { type: 'panner', sr: sr, A: new Float64Array(33), C: null, G: null,
      bypass: 1, bypassT: 1, kFast: ncCoef(0.02, sr), kSlow: ncCoef(0.08, sr), immediate: false };
    // The worklet's shared clock and Global LFOs (rt-patches.js prelude); a build without them gets its own, still.
    st.C = typeof NC_CLK !== 'undefined' ? NC_CLK : new Float64Array(8);
    st.G = typeof NC_LFO !== 'undefined' ? NC_LFO : new Float64Array(33);
    if (typeof NC_CLK === 'undefined') { st.C[2] = 2 / sr; st.C[5] = 120; }
    var A = st.A;
    A[2] = 0.1; A[4] = 0.6; A[7] = 0.02; A[29] = sr;
    A[16] = 1; A[19] = 1; A[20] = 1; A[23] = 1; A[25] = 1;
    A[13] = 1 - Math.exp(-48 / (A[7] * sr));
    A[15] = 1 - Math.exp(-48 / (0.02 * sr));
    return st;
  }
function asPanApply(st, p, snap) {
    var A = st.A, sr = A[29], x;
    x = p.source == null ? A[0] : Math.round(+p.source);
    A[0] = x >= 0 && x <= 4 ? x : x === x ? -1 : A[0];
    x = p.shape == null ? A[1] : Math.round(+p.shape);
    A[1] = x >= 0 && x <= 3 ? x : A[1];
    A[2] = asClamp(p.rate_hz, A[2], 0.01, 10);
    A[3] = asClamp(p.sync_beats, A[3], 0, 128);
    A[4] = asClamp(p.depth, A[4], 0, 1);
    A[5] = asClamp(p.centre, A[5], -1, 1);
    A[6] = asClamp(p.phase, A[6], 0, 1);
    A[7] = asClamp(p.smooth_s, A[7], 0.001, 0.5);
    A[13] = 1 - Math.exp(-48 / (A[7] * sr));
    x = p.stereo == null ? A[8] : +p.stereo;
    A[8] = x >= 0.5 ? 1 : 0;
    if (snap) A[24] = 0;
  }
function asPanRnd(A, lfo) {
    var h = (Math.imul(lfo + 1, 0x9e3779b1) ^ Math.imul(Math.floor(A[31]) | 0, 0x85ebca6b)) >>> 0;
    h = Math.imul(h ^ (h >>> 16), 0x7feb352d) >>> 0;
    h = Math.imul(h ^ (h >>> 15), 0x846ca68b) >>> 0;
    h = (h ^ (h >>> 16)) >>> 0;
    A[32] = (h / 0xffffffff) * 2 - 1;
  }
function asPanWave(A, C, G) {
    var src = A[0], frame = A[27], beat = C[0] + (frame - C[1]) * C[2], c, p, a, b, t;
    if (src >= 1) {
      if (G[0] !== 1) { A[28] = 0; return; } // no Global LFOs here (no Studio): held at Centre
      var o = 1 + 8 * (src - 1), lfo = src - 1, seconds = frame / A[29], grid = G[o + 4], wave = G[o];
      if (grid > 0) {
        var start = Math.floor(beat / grid + 1e-9) * grid;
        seconds -= ((beat - start) * 60) / Math.max(1, A[30]);
        beat = start;
      }
      c = G[o + 1] >= 0.5 ? beat / G[o + 3] : seconds * G[o + 2];
      p = c - Math.floor(c);
      if (wave === 0) a = Math.sin(2 * Math.PI * p);
      else if (wave === 1) a = p < 0.25 ? 4 * p : p < 0.75 ? 2 - 4 * p : 4 * p - 4;
      else if (wave === 2) a = 2 * p - 1;
      else if (wave === 3) a = 1 - 2 * p;
      else if (wave === 4) a = p < 0.5 ? 1 : -1;
      else if (wave === 5) { A[31] = c; asPanRnd(A, lfo); a = A[32]; }
      else {
        A[31] = c; asPanRnd(A, lfo); a = A[32];
        A[31] = Math.floor(c) + 1; asPanRnd(A, lfo); b = A[32];
        t = p * p * (3 - 2 * p);
        a = a + (b - a) * t;
      }
      a = G[o + 6] + G[o + 5] * a;
      A[28] = a < -1 ? -1 : a > 1 ? 1 : a;
      return;
    }
    if (src < 0) { A[28] = 0; return; } // a source this build doesn't know: held at Centre
    c = A[3] > 0 ? beat / A[3] + A[6] : A[9] + A[6];
    p = c - Math.floor(c);
    if (A[1] === 0) a = Math.sin(2 * Math.PI * p);
    else if (A[1] === 1) a = p < 0.25 ? 4 * p : p < 0.75 ? 2 - 4 * p : 4 * p - 4;
    else if (A[1] === 2) { a = 3 * Math.sin(2 * Math.PI * p); a = a < -1 ? -1 : a > 1 ? 1 : a; }
    else {
      A[31] = c; asPanRnd(A, 4); a = A[32];
      A[31] = Math.floor(c) + 1; asPanRnd(A, 4); b = A[32];
      t = p * p * (3 - 2 * p);
      a = a + (b - a) * t;
    }
    A[28] = a;
  }
function asPanPoint(A, C, G) {
    asPanWave(A, C, G);
    var t = A[5] + A[4] * A[28];
    t = t < -1 ? -1 : t > 1 ? 1 : t;
    A[26] = t;
    var m = A[8];
    if (A[24] === 0) { A[11] = t; A[12] = t; A[14] = m; }
    else {
      var k = A[13];
      A[11] += (t - A[11]) * k;
      A[12] += (A[11] - A[12]) * k;
      if (Math.abs(t - A[11]) < 1e-9) A[11] = t;
      if (A[11] === t && Math.abs(t - A[12]) < 1e-9) A[12] = t;
      A[14] += (m - A[14]) * A[15];
      if (Math.abs(m - A[14]) < 1e-6) A[14] = m;
    }
    // the own LFO moves on 16 samples
    var ph = A[9] + 16 * A[2] / A[29];
    A[9] = ph >= 1 ? ph - Math.floor(ph) : ph;
    A[20] = A[16]; A[21] = A[17]; A[22] = A[18]; A[23] = A[19];
    var q = A[12], gL = 1, gR = 1, w = 1;
    if (q !== 0) {
      var th = (q + 1) * 0.7853981633974483;
      gL = 1.4142135623730951 * Math.cos(th);
      gR = 1.4142135623730951 * Math.sin(th);
      w = Math.cos(q * 1.5707963267948966);
    }
    var b = A[14];
    if (b === 0) { A[16] = (gL + w) * 0.5; A[17] = (gL - w) * 0.5; A[18] = (gR - w) * 0.5; A[19] = (gR + w) * 0.5; }
    else if (b === 1) { A[16] = gL; A[17] = 0; A[18] = 0; A[19] = gR; }
    else {
      A[16] = (gL + w) * 0.5 + (gL - (gL + w) * 0.5) * b;
      A[17] = (gL - w) * 0.5 - (gL - w) * 0.5 * b;
      A[18] = (gR - w) * 0.5 - (gR - w) * 0.5 * b;
      A[19] = (gR + w) * 0.5 + (gR - (gR + w) * 0.5) * b;
    }
    A[25] = A[16] === 1 && A[17] === 0 && A[18] === 0 && A[19] === 1 && A[20] === 1 && A[21] === 0 && A[22] === 0 && A[23] === 1 ? 1 : 0;
    A[24] = 1;
    A[10] = 0;
  }
function asPannerStep(st, io, out) {
    var xL = io[0], xR = io[1];
    var A = st.A;
    if (A[10] >= 16 || A[24] === 0) { A[27] = st.C[4]; A[30] = st.C[5]; asPanPoint(A, st.C, st.G); }
    var j = A[10] + 1;
    A[10] = j;
    if (A[25] === 1) { out[0] = xL; out[1] = xR; return; }
    var f = j * 0.0625;
    var a = A[20] + (A[16] - A[20]) * f, b = A[21] + (A[17] - A[21]) * f;
    var c = A[22] + (A[18] - A[22]) * f, d = A[23] + (A[19] - A[23]) * f;
    out[0] = a * xL + b * xR;
    out[1] = c * xL + d * xR;
  }
function asFiltCreate(sr) {
    var st = { type: 'filter', sr: sr, A: new Float64Array(104), C: null, G: null,
      bypass: 1, bypassT: 1, kFast: ncCoef(0.02, sr), kSlow: ncCoef(0.08, sr), immediate: false };
    st.C = typeof NC_CLK !== 'undefined' ? NC_CLK : new Float64Array(8);
    st.G = typeof NC_LFO !== 'undefined' ? NC_LFO : new Float64Array(33);
    if (typeof NC_CLK === 'undefined') { st.C[2] = 2 / sr; st.C[5] = 120; }
    var A = st.A;
    A[0] = -1; A[2] = 0.1; A[4] = 1; A[12] = 2000; A[13] = Math.log2(2000); A[14] = A[13]; A[15] = 1; A[16] = 1;
    A[21] = 1; A[22] = 1; A[23] = 1; A[25] = 1; A[26] = 2000; A[29] = sr;
    A[33] = 1 - Math.exp(-16 / (0.02 * sr));
    A[39] = 1 - Math.exp(-16 / (0.002 * sr));
    A[35] = Math.round(0.01 * sr);
    A[40] = 1; A[42] = -1; A[72] = 1; A[74] = -1;
    return st;
  }
function asFiltApply(st, p, snap) {
    var A = st.A, x;
    x = p.source == null ? A[0] : Math.round(+p.source);
    A[0] = x >= 0 && x <= 4 ? x : x === x ? -1 : A[0];
    x = p.shape == null ? A[1] : Math.round(+p.shape);
    A[1] = x >= 0 && x <= 3 ? x : A[1];
    A[2] = asClamp(p.rate_hz, A[2], 0.01, 10);
    A[3] = asClamp(p.sync_beats, A[3], 0, 128);
    A[4] = asClamp(p.depth_oct, A[4], 0, 4);
    x = asClamp(p.cutoff_hz, A[12], 20, 20000);
    if (x !== A[12]) { A[12] = x; A[13] = Math.log2(x); }
    A[15] = asClamp(p.resonance, A[15], 0.1, 20);
    A[17] = asClamp(p.drive, A[17], 0, 100);
    A[19] = asClamp(p.morph, A[19], 0, 1);
    A[21] = asClamp(p.mix, A[21], 0, 1);
    x = p.type == null ? A[24] : Math.round(+p.type);
    A[24] = x >= 0 && x <= 2 ? x : A[24];
    x = p.model == null ? A[25] : Math.round(+p.model);
    A[25] = x >= 0 && x <= 3 ? x : A[25];
    if (snap) { A[11] = 0; A[34] = 0; }
  }
function asFiltClearSet(A, O) {
    for (var i = O + 14; i < O + 22; i++) A[i] = 0;
    A[O + 2] = -1;
  }
function asFiltCoef(A, O) {
    var sr = A[29], model = A[O], mode = A[O + 1], cutoff = A[26], resonance = A[16];
    if (model === 0) {
      // Chromium's BiquadDSPKernel and Biquad::SetLowpassParams / SetHighpassParams (Q in dB) / SetBandpassParams.
      var fq = cutoff / (sr / 2), b0 = 0, b1 = 0, b2 = 0, a0 = 1, a1 = 0, a2 = 0, th, al, cw, be;
      fq = fq < 0 ? 0 : fq > 1 ? 1 : fq;
      if (mode === 2) {
        if (fq > 0 && fq < 1) {
          var q = resonance > 0 ? resonance : 0;
          if (q > 0) { th = 3.141592653589793 * fq; al = Math.sin(th) / (2 * q); cw = Math.cos(th); b0 = al; b2 = -al; a0 = 1 + al; a1 = -2 * cw; a2 = 1 - al; }
          else b0 = 1;
        }
      } else if (fq === 1) b0 = mode === 0 ? 1 : 0;
      else if (fq > 0) {
        var res = Math.pow(10, 0.05 * resonance);
        th = 3.141592653589793 * fq; al = Math.sin(th) / (2 * res); cw = Math.cos(th);
        be = mode === 0 ? (1 - cw) / 2 : (1 + cw) / 2;
        b0 = be; b1 = mode === 0 ? 2 * be : -2 * be; b2 = be; a0 = 1 + al; a1 = -2 * cw; a2 = 1 - al;
      } else b0 = mode === 0 ? 0 : 1;
      var ia = 1 / a0;
      A[O + 22] = b0 * ia; A[O + 23] = b1 * ia; A[O + 24] = b2 * ia; A[O + 25] = a1 * ia; A[O + 26] = a2 * ia;
      // resonanceTrim('clean', type, q): the peak is Q dB; none up to 6 dB, then 0.4 dB per dB.
      A[O + 13] = mode !== 2 && resonance > 6 ? Math.pow(10, -(resonance - 6) * 0.4 / 20) : 1;
      return;
    }
    // AnalogFilterCore.process, before its loop.
    var f = cutoff > 5 ? cutoff : 5;
    if (f > sr * .45) f = sr * .45;
    if (!(f === f)) f = 1000;
    var g1 = Math.tan(Math.PI * f / sr);
    var r = resonance > 0 ? (resonance < 24 ? resonance : 24) : 0;
    var shape = (1 - Math.pow(10, -r / 20)) / .9;
    var drive = A[18], d = drive > 0 ? (drive < 100 ? drive : 100) : 0;
    var boost = Math.pow(10, d * .24 / 20);
    var k1, base;
    if (model === 2) { k1 = 1 / (.7071 * Math.pow(10, r / 20)); base = .5; }
    else if (model === 1) { k1 = 4.2 * shape; base = 1; }
    else { k1 = 3.5 * shape; base = .6; }
    A[O + 8] = base * boost; A[O + 9] = model === 2 ? Math.pow(boost, -.45) : 1;
    if (A[O + 2] < 0) { A[O + 2] = g1; A[O + 3] = k1; }
    var g0 = A[O + 2], k0 = A[O + 3];
    A[O + 4] = g0; A[O + 5] = (g1 - g0) / 16; A[O + 6] = k0; A[O + 7] = (k1 - k0) / 16;
    A[O + 10] = model === 3 ? 1 / (1.5 * base) : 1 / base;
    var morph = A[20], m = mode === 1 ? 1 - (morph > 0 ? (morph < 1 ? morph : 1) : 0) : (morph > 0 ? (morph < 1 ? morph : 1) : 0);
    A[O + 11] = m < .5 ? 1 : 2 - 2 * m; A[O + 12] = m < .5 ? 2 * m : 1;
    A[O + 2] = g1; A[O + 3] = k1;
    // resonanceTrim(model, type, q): Ladder, Punch and band pass are exempt; the SVF's peak is about Q - 3 dB.
    A[O + 13] = model === 2 && mode !== 2 && resonance - 3 > 6 ? Math.pow(10, -(resonance - 3 - 6) * 0.4 / 20) : 1;
  }
function asFiltPoint(A, C, G) {
    var w = 0;
    if (A[0] >= 0 && A[4] > 0) { asPanWave(A, C, G); w = A[28]; }
    var sw = A[4] * w;
    A[7] = A[13] + sw;
    if (A[11] === 0) { A[14] = A[13]; A[8] = sw; A[16] = A[15]; A[18] = A[17]; A[20] = A[19]; A[22] = A[21]; A[23] = A[21]; }
    else {
      var k = A[33];
      A[14] += (A[13] - A[14]) * k;
      if (Math.abs(A[13] - A[14]) < 1e-9) A[14] = A[13];
      A[8] += (sw - A[8]) * A[39];
      if (Math.abs(sw - A[8]) < 1e-9) A[8] = sw;
      A[16] += (A[15] - A[16]) * k;
      if (Math.abs(A[15] - A[16]) < 1e-9) A[16] = A[15];
      A[18] += (A[17] - A[18]) * k;
      if (Math.abs(A[17] - A[18]) < 1e-9) A[18] = A[17];
      A[20] += (A[19] - A[20]) * k;
      if (Math.abs(A[19] - A[20]) < 1e-9) A[20] = A[19];
      A[23] = A[22];
      A[22] += (A[21] - A[22]) * k;
      if (Math.abs(A[21] - A[22]) < 1e-6) A[22] = A[21];
    }
    // the own LFO moves on 16 samples (as the Panner's)
    var ph = A[9] + 16 * A[2] / A[29];
    A[9] = ph >= 1 ? ph - Math.floor(ph) : ph;
    // still (no wave, the glide done): the cutoff exactly as set, so the core sees the VCF's number
    var f = A[14] === A[13] && A[8] === 0 ? A[12] : Math.pow(2, A[14] + A[8]);
    A[26] = f < 20 ? 20 : f > 20000 ? 20000 : f;
    var O = A[36] === 0 ? 40 : 72, P = O === 40 ? 72 : 40;
    if (A[34] <= 0 && (A[O] !== A[25] || A[O + 1] !== A[24])) {
      if (A[11] === 0) { A[O] = A[25]; A[O + 1] = A[24]; asFiltClearSet(A, O); }
      else { A[P] = A[25]; A[P + 1] = A[24]; asFiltClearSet(A, P); A[36] = 1 - A[36]; A[34] = A[35]; P = O; O = 112 - O; }
    }
    asFiltCoef(A, O);
    if (A[34] > 0) asFiltCoef(A, P);
    A[11] = 1;
    A[10] = 0;
  }
function asFiltTick(A, O, S, j) {
    var x = A[5], model = A[O], mode = A[O + 1], y = 0;
    var s1 = A[S], s2 = A[S + 1], s3 = A[S + 2], s4 = A[S + 3];
    if (model === 0) {
      // Chromium's Biquad::Process: float in, float out, double coefficients and states.
      x = Math.fround(x);
      y = Math.fround(A[O + 22] * x + A[O + 23] * s1 + A[O + 24] * s2 - A[O + 25] * s3 - A[O + 26] * s4);
      A[S] = x; A[S + 1] = s1; A[S + 2] = y; A[S + 3] = s3;
      A[5] = y * A[O + 13];
      return;
    }
    // AnalogFilterCore.process, its loop body (i + 1 = j).
    var g = A[O + 4] + A[O + 5] * j, k = A[O + 6] + A[O + 7] * j;
    var pre = A[O + 8], inv = A[O + 10];
    if (model === 2) {
      var v0 = x * pre;
      v0 = v0 < -3 ? -1 : v0 > 3 ? 1 : v0 * (27 + v0 * v0) / (27 + 9 * v0 * v0);
      v0 *= inv;
      var a1 = 1 / (1 + g * (g + k)), a2 = g * a1, a3 = g * a2;
      var v3 = v0 - s2;
      var v1 = a1 * s1 + a2 * v3, v2 = s2 + a2 * s1 + a3 * v3;
      s1 = 2 * v1 - s1; s2 = 2 * v2 - s2;
      var b = s1 * .25;
      b = b < -3 ? -1 : b > 3 ? 1 : b * (27 + b * b) / (27 + 9 * b * b);
      s1 = b * 4;
      if (mode === 2) y = k * v1;
      else y = A[O + 11] * v2 + A[O + 12] * (v0 - k * v1 - v2);
    } else {
      var G1 = g / (1 + g), H = 1 - G1;
      var S0 = H * (G1 * (G1 * (G1 * s1 + s2) + s3) + s4);
      var G4 = G1 * G1 * G1 * G1;
      var xin = model === 1 ? x * (1 + .3 * k) : mode === 0 ? x * (1 + .6 * k) : x;
      var u = (xin - k * S0) / (1 + k * G4);
      u *= pre;
      if (model === 1) u = u < -3 ? -1 : u > 3 ? 1 : u * (27 + u * u) / (27 + 9 * u * u);
      else u = u < -1 ? -1 : u > 1 ? 1 : 1.5 * u - .5 * u * u * u;
      u *= inv;
      var v = (u - s1) * G1; var y1 = v + s1; s1 = y1 + v;
      v = (y1 - s2) * G1; var y2 = v + s2; s2 = y2 + v;
      v = (y2 - s3) * G1; var y3 = v + s3; s3 = y3 + v;
      v = (y3 - s4) * G1; var y4 = v + s4; s4 = y4 + v;
      y = mode === 0 ? y4 : mode === 1 ? u - 4 * y1 + 6 * y2 - 4 * y3 + y4 : 4 * (y2 - 2 * y3 + y4);
      y *= model === 1 ? 2 : 1.8;
    }
    A[S] = s1; A[S + 1] = s2; A[S + 2] = s3; A[S + 3] = s4;
    A[5] = Math.fround(y * A[O + 9]) * A[O + 13];
  }
function asFiltCheck(A, O, S) {
    var s1 = A[S], s2 = A[S + 1], s3 = A[S + 2], s4 = A[S + 3];
    if (A[O] === 0) {
      // Chromium's: a silent input's tail stops short of float subnormals. And never NaN.
      if (!(s1 * 0 === 0 && s2 * 0 === 0 && s3 * 0 === 0 && s4 * 0 === 0)) { A[S] = 0; A[S + 1] = 0; A[S + 2] = 0; A[S + 3] = 0; }
      else if (s1 === 0 && s2 === 0 && (s3 !== 0 || s4 !== 0) && Math.abs(s3) < 1.1754943508222875e-38 && Math.abs(s4) < 1.1754943508222875e-38) { A[S + 2] = 0; A[S + 3] = 0; }
      return;
    }
    if (!(s1 * 0 === 0 && s2 * 0 === 0 && s3 * 0 === 0 && s4 * 0 === 0) || Math.abs(s1) + Math.abs(s2) + Math.abs(s3) + Math.abs(s4) > 1e4) {
      s1 = 0; s2 = 0; s3 = 0; s4 = 0;
    }
    if (Math.abs(s1) < 1e-20) s1 = 0; if (Math.abs(s2) < 1e-20) s2 = 0;
    if (Math.abs(s3) < 1e-20) s3 = 0; if (Math.abs(s4) < 1e-20) s4 = 0;
    A[S] = s1; A[S + 1] = s2; A[S + 2] = s3; A[S + 3] = s4;
  }
function asFilterStep(st, io, out) {
    var xL = io[0], xR = io[1];
    var A = st.A;
    if (A[38] === 1) { asFiltClearSet(A, 40); asFiltClearSet(A, 72); A[11] = 0; A[34] = 0; A[37] = 0; A[38] = 0; } // woken: from silence
    if (A[10] >= 16 || A[11] === 0) { A[27] = st.C[4]; A[30] = st.C[5]; asFiltPoint(A, st.C, st.G); }
    var j = A[10] + 1;
    A[10] = j;
    var O = A[36] === 0 ? 40 : 72;
    A[5] = xL; asFiltTick(A, O, O + 14, j); var wL = A[5];
    A[5] = xR; asFiltTick(A, O, O + 18, j); var wR = A[5];
    if (A[34] > 0) {
      // the crossfade from the set that played before (smoothstep, 1 to 0)
      var P = 112 - O;
      A[5] = xL; asFiltTick(A, P, P + 14, j); var oL = A[5];
      A[5] = xR; asFiltTick(A, P, P + 18, j); var oR = A[5];
      var u = A[34] / A[35];
      u = u * u * (3 - 2 * u);
      wL = wL + (oL - wL) * u; wR = wR + (oR - wR) * u;
      A[34] = A[34] - 1;
    }
    var i = A[37] + 1;
    if (i >= 128) { i = 0; asFiltCheck(A, 40, 54); asFiltCheck(A, 40, 58); asFiltCheck(A, 72, 86); asFiltCheck(A, 72, 90); }
    A[37] = i;
    var m = A[23] + (A[22] - A[23]) * j * 0.0625;
    if (m === 1) { out[0] = wL; out[1] = wR; return; }
    out[0] = (1 - m) * xL + m * wL;
    out[1] = (1 - m) * xR + m * wR;
  }
function ncWidgetCreate(type, sr) {
    var st;
    if (type === 'flanger') st = asFlangerCreate(sr);
    else if (type === 'chorus') st = asChorusCreate(sr);
    else if (type === 'phaser') st = asPhaserCreate(sr);
    else if (type === 'juno') st = asJunoCreate(sr);
    else if (type === 'ensemble') st = asEnsembleCreate(sr);
    else if (type === 'hall') st = asHallCreate(sr);
    else if (type === 'choir') st = asChoirCreate(sr);
    else if (type === 'panner') st = asPanCreate(sr);
    else if (type === 'filter') st = asFiltCreate(sr);
    else st = ncVendorWidgetCreate(type, sr);
    // Level taps (the Hacks cards' meters): mt 1 while the page meters this hack; pi / po its input and output
    // sample peaks since the processor last read them. Set here, so every state has them from the start.
    if (st) { st.mt = 0; st.pi = 0; st.po = 0; st.pg = 0; }
    // the Drive's Bias state (asDriveBiasApply), made here so nothing allocates once it plays
    if (st && st.type === 'drive') { st.biasS = 0; st.biasT = 0; st.fB = 0; st.dc = new Float64Array(4); st.dcR = 1 - TWOPI * 10 / sr; }
    return st;
  }
function ncWidgetApply(st, p, snap, bypass, auto) {
    p = p || {};
    if (st.type === 'flanger') asModApply(st, p, snap, -0.9);
    else if (st.type === 'chorus') asChorusApply(st, p, snap);
    else if (st.type === 'phaser') asPhaserApply(st, p, snap);
    else if (st.type === 'juno') asJunoApply(st, p, snap);
    else if (st.type === 'ensemble') asEnsembleApply(st, p, snap);
    else if (st.type === 'hall') asHallApply(st, p, snap);
    else if (st.type === 'choir') asChoirApply(st, p, snap);
    else if (st.type === 'panner') asPanApply(st, p, snap);
    else if (st.type === 'filter') asFiltApply(st, p, snap);
    ncVendorWidgetApply(st, p, snap, bypass, auto);
    if (st.type === 'delay') asDelayLRApply(st, p, snap);
    else if (st.type === 'drive') asDriveBiasApply(st, p, snap);
  }
function ncClearState(st) {
    if (st && asIsMod(st.type)) {
      if (st.bufL) { st.bufL.fill(0); st.bufR.fill(0); st.w = 0; }
      if (st.zL) { st.zL.fill(0); st.zR.fill(0); st.yL = 0; st.yR = 0; }
      if (st.type === 'juno') { st.lpL = 0; st.lpR = 0; st.hpL = 0; st.hpR = 0; st.env = 0; }
      if (st.type === 'ensemble') st.i = 0;
      if (st.type === 'hall') asHallClear(st);
      if (st.type === 'choir') st.z.fill(0);
      return;
    }
    if (st && st.type === 'filter') { asFiltClearSet(st.A, 40); asFiltClearSet(st.A, 72); st.A[11] = 0; st.A[34] = 0; return; }
    ncVendorClearState(st);
    if (st && st.type === 'drive' && st.dc) { st.dc.fill(0); st.fB = -1; } // f was zeroed: work it out again
  }
function ncWidgetStep(st, io, out) {
    var xL = io[0], xR = io[1];
    if (st.type === 'delay' && asDelayLROn(st)) {
      // The site's ncWidgetStep, with its Delay step swapped for the left-right one (same bypass, same order).
      var kd = st.immediate ? 1 : st.kFast;
      st.bypass += (st.bypassT - st.bypass) * kd;
      (NC_IO[0] = xL, NC_IO[1] = xR, asDelayLRStep(st, NC_IO, out));
      var bd = st.bypass;
      if (bd < 0.999) {
        if (bd <= 0.001) { out[0] = xL; out[1] = xR; }
        else {
          var dg = Math.cos(bd * HALFPI);
          var wg = Math.sin(bd * HALFPI);
          out[0] = dg * xL + wg * out[0];
          out[1] = dg * xR + wg * out[1];
        }
      }
    } else if (st.type === 'drive' && asDriveBiasOn(st)) {
      // The site's ncWidgetStep, with its Drive step swapped for the biased one (same bypass, same order).
      var kb = st.immediate ? 1 : st.kFast;
      st.bypass += (st.bypassT - st.bypass) * kb;
      (NC_IO[0] = xL, NC_IO[1] = xR, asDriveBiasStep(st, NC_IO, out));
      var bb = st.bypass;
      if (bb < 0.999) {
        if (bb <= 0.001) { out[0] = xL; out[1] = xR; }
        else {
          var dgb = Math.cos(bb * HALFPI);
          var wgb = Math.sin(bb * HALFPI);
          out[0] = dgb * xL + wgb * out[0];
          out[1] = dgb * xR + wgb * out[1];
        }
      }
    } else if (st.type === 'panner') {
      // The Panner: the same bypass as the others; fully off (and staying off) it sleeps: the input as it is.
      var kq = st.immediate ? 1 : st.kFast;
      st.bypass += (st.bypassT - st.bypass) * kq;
      var bq = st.bypass;
      if (st.bypassT === 0 && bq <= 0.001) { out[0] = xL; out[1] = xR; }
      else {
        (NC_IO[0] = xL, NC_IO[1] = xR, asPannerStep(st, NC_IO, out));
        if (bq < 0.999) {
          if (bq <= 0.001) { out[0] = xL; out[1] = xR; }
          else {
            var dgq = Math.cos(bq * HALFPI);
            var wgq = Math.sin(bq * HALFPI);
            out[0] = dgq * xL + wgq * out[0];
            out[1] = dgq * xR + wgq * out[1];
          }
        }
      }
    } else if (st.type === 'filter') {
      // The Filter: the same bypass as the others; fully off (and staying off) it sleeps, and wakes from silence.
      var kf = st.immediate ? 1 : st.kFast;
      st.bypass += (st.bypassT - st.bypass) * kf;
      var bf = st.bypass;
      if (st.bypassT === 0 && bf <= 0.001) { out[0] = xL; out[1] = xR; st.A[38] = 1; }
      else {
        (NC_IO[0] = xL, NC_IO[1] = xR, asFilterStep(st, NC_IO, out));
        if (bf < 0.999) {
          if (bf <= 0.001) { out[0] = xL; out[1] = xR; }
          else {
            var dgf = Math.cos(bf * HALFPI);
            var wgf = Math.sin(bf * HALFPI);
            out[0] = dgf * xL + wgf * out[0];
            out[1] = dgf * xR + wgf * out[1];
          }
        }
      }
    } else if (!asIsMod(st.type)) (NC_IO[0] = xL, NC_IO[1] = xR, ncVendorWidgetStep(st, NC_IO, out));
    else {
      var k = st.immediate ? 1 : st.kFast;
      st.bypass += (st.bypassT - st.bypass) * k;
      if (st.type === 'flanger') (NC_IO[0] = xL, NC_IO[1] = xR, asFlangerStep(st, NC_IO, out));
      else if (st.type === 'chorus') (NC_IO[0] = xL, NC_IO[1] = xR, asChorusStep(st, NC_IO, out));
      else if (st.type === 'juno') (NC_IO[0] = xL, NC_IO[1] = xR, asJunoStep(st, NC_IO, out));
      else if (st.type === 'ensemble') (NC_IO[0] = xL, NC_IO[1] = xR, asEnsembleStep(st, NC_IO, out));
      else if (st.type === 'hall') (NC_IO[0] = xL, NC_IO[1] = xR, asHallStep(st, NC_IO, out));
      else if (st.type === 'choir') (NC_IO[0] = xL, NC_IO[1] = xR, asChoirStep(st, NC_IO, out));
      else (NC_IO[0] = xL, NC_IO[1] = xR, asPhaserStep(st, NC_IO, out));
      var b = st.bypass;
      if (b < 0.999) {
        if (b <= 0.001) { out[0] = xL; out[1] = xR; }
        else {
          var dryG = Math.cos(b * HALFPI);
          var wetG = Math.sin(b * HALFPI);
          out[0] = dryG * xL + wetG * out[0];
          out[1] = dryG * xR + wetG * out[1];
        }
      }
    }
    // Level taps: only while the page meters this hack (mt 1); no output sample changes.
    if (st.mt === 1) {
      var a = xL < 0 ? -xL : xL, c = xR < 0 ? -xR : xR;
      if (c > a) a = c;
      if (a > st.pi) st.pi = a;
      a = out[0] < 0 ? -out[0] : out[0]; c = out[1] < 0 ? -out[1] : out[1];
      if (c > a) a = c;
      if (a > st.po) st.po = a;
      // A compressor's gain reduction (dB) for its gauge (Peter, 2026-11-27), while it is switched on.
      if (st.type === 'compressor' && st.bypass > 0.5 && st.gr > (st.pg || 0)) st.pg = st.gr;
      // A Panner's position for its dot, as position + 2 (1..3), so its report never reads as silence.
      else if (st.type === 'panner') st.pg = st.A[12] + 2;
      // A Filter's cutoff now (Hz) for its curve's dot.
      else if (st.type === 'filter') st.pg = st.A[26];
    }
  }
// One AudioWorklet for the whole hack stack. DSP functions are prepended by engine.js.
function ncNow() {
  if (typeof performance !== 'undefined' && performance.now) return performance.now();
  try {
    if (typeof Temporal !== 'undefined' && Temporal.Now) return Number(Temporal.Now.instant().epochNanoseconds / 1000n) / 1000;
  } catch (err) {}
  return 0;
}
class NCHackProcessor extends AudioWorkletProcessor {
  constructor(options) {
    super();
    this.chain = ncChainCreate(sampleRate);
    this.tracks = [];
    var t;
    for (t = 0; t < 8; t++) this.tracks.push(ncChainCreate(sampleRate));
    var opt = options && options.processorOptions;
    this.piece = opt && +opt.piece > 0 ? +opt.piece : 0;
    if (opt && opt.widgets) ncChainSet(this.chain, opt.widgets, opt.immediate !== false);
    this.warm = 8;
    this.cpuN = 0;
    this.cpuSum = 0;
    this.cpuMax = 0;
    this.cpuOn = false;
    this.clock = ncNow() > 0;
    // Limiter gain for the scope: off until the page asks, then the lowest gain every 8 blocks.
    this.grOn = false;
    this.grMin = 1;
    this.grN = 0;
    this.mOn = false;
    this.mN = 0;
    this.mEvery = Math.max(128, Math.round(sampleRate / 30));
    this.mBuf = new Float32Array(30);
    this.mMsg = { lv: this.mBuf, ids: NC_NONE, n: 0 };
    this.mQuiet = false;
    this.frame = typeof currentFrame === 'number' ? currentFrame : 0;
    var self = this;
    this.port.onmessage = function (e) { self.onMsg(e.data || {}); };
    this.port.postMessage({ ready: 1, sr: sampleRate, clock: this.clock });
  }
  onMsg(msg) {
    if (msg.op === 'clock') {
      var pos = +msg.pos;
      var step = +msg.step;
      if (!(pos > 0)) pos = 0;
      if (pos > 1) pos = 1;
      if (!(step > 0) || step !== step) step = 0;
      this.chain.pos = pos;
      this.chain.step = step;
      var ti;
      for (ti = 0; ti < this.tracks.length; ti++) {
        this.tracks[ti].pos = pos;
        this.tracks[ti].step = step;
      }
      if (msg.ack) this.port.postMessage({ ack: msg.ack });
      return;
    }
    var slot = ncTrackSlot(msg.track);
    if (slot === -2) {
      if (msg.ack) this.port.postMessage({ ack: msg.ack });
      return;
    }
    var chain = slot >= 0 ? this.tracks[slot] : this.chain;
    if (msg.op === 'chain') ncChainSet(chain, msg.widgets, !!msg.hold);
    else if (msg.op === 'add') ncChainAdd(chain, msg.widget);
    else if (msg.op === 'order') ncChainOrder(chain, msg.ids || [], !!msg.immediate);
    else if (msg.op === 'patch') ncChainPatch(chain, msg.id, msg.params, msg.bypass, !!msg.immediate, msg.auto);
    else if (msg.op === 'clear') ncChainClear(chain);
    else if (msg.op === 'cpu') { this.cpuOn = !!msg.on; this.cpuSum = 0; this.cpuMax = 0; this.cpuN = 0; this.warm = 8; }
    else if (msg.op === 'meter') { this.mOn = msg.on === true; this.mN = 0; this.mQuiet = false; for (var mk in this.chain.box) this.chain.box[mk].mt = this.mOn ? 1 : 0; }
    else if (msg.op === 'beat') { var bf = +msg.bpm, bb = +msg.beat, bt = +msg.time; if (bf >= 20 && bf <= 400 && bb === bb && bt === bt) { NC_CLK[0] = bb; NC_CLK[1] = Math.round(bt * sampleRate); NC_CLK[5] = bf; NC_CLK[2] = bf / (60 * sampleRate); } }
    else if (msg.op === 'lfos') { var ld = msg.d, li, lv; NC_LFO.fill(0); if (ld && ld.length >= 33) for (li = 0; li < 33; li++) { lv = +ld[li]; NC_LFO[li] = lv === lv ? lv : 0; } }
    else if (msg.op === 'scope') { this.grOn = !!msg.on; this.grMin = 1; this.grN = 0; }
    if (msg.ack) this.port.postMessage({ ack: msg.ack });
  }
  meterReport() {
    this.mN = 0;
    var order = this.chain.order, buf = this.mBuf, n = order.length < 10 ? order.length : 10, loud = false, m, st;
    for (m = 0; m < n; m++) {
      st = this.chain.box[order[m]];
      if (!st) { buf[3 * m] = 0; buf[3 * m + 1] = 0; buf[3 * m + 2] = 0; continue; }
      if (st.mt !== 1) st.mt = 1;
      buf[3 * m] = st.pi; buf[3 * m + 1] = st.po; buf[3 * m + 2] = st.pg || 0;
      if (st.pi > 1e-5 || st.po > 1e-5 || st.pg > 1e-5) loud = true;
      st.pi = 0; st.po = 0; st.pg = 0;
    }
    this.mMsg.ids = order; this.mMsg.n = n;
    if (loud || !this.mQuiet) this.port.postMessage(this.mMsg);
    this.mQuiet = !loud;
  }
  process(inputs, outputs) {
    var t0 = this.cpuOn ? ncNow() : 0;
    var output = outputs[0] || NC_NONE;
    var outL = output[0];
    var outR = output[1] || outL;
    if (!outL) return true;
    if (this.piece > 0) {
      var u = currentTime / this.piece;
      if (!(u > 0)) u = 0;
      if (u > 1) u = 1;
      var stepU = u >= 1 ? 0 : 1 / (this.piece * sampleRate);
      this.chain.pos = u;
      this.chain.step = stepU;
      var ti;
      for (ti = 0; ti < this.tracks.length; ti++) {
        this.tracks[ti].pos = u;
        this.tracks[ti].step = stepU;
      }
    }
    NC_CLK[3] = typeof currentFrame === 'number' ? currentFrame : this.frame;
    this.frame = NC_CLK[3] + outL.length;
    ncMixRender(this.tracks, this.chain, inputs, outL, outR);
    if (this.mOn && (this.mN += outL.length) >= this.mEvery) this.meterReport();
    if (this.grOn) {
      var lim = this.chain.lim;
      if (lim.lo < this.grMin) this.grMin = lim.lo;
      lim.lo = 1;
      if (++this.grN >= 8) {
        this.port.postMessage({ gr: this.grMin });
        this.grMin = 1;
        this.grN = 0;
      }
    }
    if (!this.clock || !this.cpuOn) return true;
    var dt = ncNow() - t0;
    if (this.warm > 0) { this.warm--; return true; }
    this.cpuSum += dt;
    if (dt > this.cpuMax) this.cpuMax = dt;
    this.cpuN++;
    if (this.cpuN >= 32) {
      var budget = (outL.length / sampleRate) * 1000;
      this.port.postMessage({
        cpu: {
          avg: this.cpuSum / this.cpuN,
          max: this.cpuMax,
          budget: budget,
          sr: sampleRate,
          n: this.cpuN,
          block: outL.length
        }
      });
      this.cpuSum = 0;
      this.cpuMax = 0;
      this.cpuN = 0;
    }
    return true;
  }
}
registerProcessor('nc-hack-stack', NCHackProcessor);
`;export{n as hacksWorkletSource};
