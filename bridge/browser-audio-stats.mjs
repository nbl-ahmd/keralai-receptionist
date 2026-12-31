// Client-supplied diagnostics: keep only known fields with bounded values.
export function clientAudioStats(value) {
  const count = v => Number.isSafeInteger(v) && v >= 0 ? v : null;
  const state = v => ['running','suspended','closed','interrupted'].includes(v) ? v : null;
  return { captured:count(value?.captured), received:count(value?.received), played:count(value?.played),
    peak:Number.isFinite(value?.peak) ? Math.round(Math.min(1,Math.max(0,value.peak))*1000)/1000 : null,
    input:state(value?.input), output:state(value?.output), micMuted:value?.micMuted===true };
}
