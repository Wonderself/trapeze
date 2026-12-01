// Input may arrive between two rendered frames. Keep real held time even when
// the display stalls, while deterministic simulation callers retain their clock.
export function elapsedChargeSeconds(simStartedAt,simNow,realStartedAtMs,realNowMs){
 const simulation=Number.isFinite(simStartedAt)&&Number.isFinite(simNow)?Math.max(0,simNow-simStartedAt):0;
 const real=Number.isFinite(realStartedAtMs)&&Number.isFinite(realNowMs)?Math.max(0,(realNowMs-realStartedAtMs)/1000):0;
 return Math.max(simulation,real);
}
