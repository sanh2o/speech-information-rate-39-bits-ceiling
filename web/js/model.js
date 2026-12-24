export function infoRateBps(syllPerSec, bitsPerSyll) {
  return syllPerSec * bitsPerSyll;
}
export function spreadStats(langs) {
  const rates = langs.map(l => l.rate);
  const bps = langs.map(l => infoRateBps(l.rate, l.bits_syl));
  const cv = (arr) => {
    const m = arr.reduce((a,b)=>a+b,0) / arr.length;
    const sd = Math.sqrt(arr.reduce((a,b)=>a+(b-m)*(b-m),0) / arr.length);
    return sd / m;
  };
  return { meanBps: bps.reduce((a,b)=>a+b,0)/bps.length, cvRate: cv(rates), cvBps: cv(bps) };
}
