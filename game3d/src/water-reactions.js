const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));

// Render-only consequences of the actual incoming velocity. This never
// changes the trajectory, rescue rules or timing of the encounter.
export function describeWaterEntry(velocity={}){
  const x=Number(velocity.x)||0,y=Number(velocity.y)||0,z=Number(velocity.z)||0;
  const horizontal=Math.hypot(x,z),vertical=Math.abs(Math.min(0,y));
  const speed=Math.hypot(horizontal,vertical),steepness=vertical/Math.max(.001,speed);
  return {speed,horizontal,vertical,steepness,
    direction:[horizontal>.001?x/horizontal:1,horizontal>.001?z/horizontal:0],
    power:clamp(.54+speed*.035,.62,1.26),
    jet:clamp(.48+steepness*.68,.48,1.16),
    carry:clamp(horizontal*.20,0,2.6),
    spread:clamp(.28+horizontal*.045,.28,.92),
  };
}
