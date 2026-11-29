const clamp=(value,low,high)=>Math.max(low,Math.min(high,value));
const number=value=>Number.isFinite(Number(value))?Number(value):0;
export const inFlight=phase=>['launch','rise','apex','reach','fly','fall','open','extend','figure'].includes(phase);

// A shared render/audio description of a real release. These coefficients
// never change the flight solver or manufacture height, speed or a rotation.
export function describeLaunch(options={}){
  const vx=number(options.velocity?.x),vy=number(options.velocity?.y),vz=number(options.velocity?.z);
  const speed=options.velocity?Math.hypot(vx,vy,vz):Math.max(0,number(options.speed)),lift=clamp(Math.max(0,vy)/Math.max(1,speed),0,1);
  const effort=clamp(options.effort==null?.5:number(options.effort),0,1);
  const requested=options.launchMode||options.mode;
  const mode=requested==='monkey'||number(options.boost)>0?'monkey':['charged','high'].includes(requested)?'high':['tap','fast'].includes(requested)?'fast':lift>.72?'high':'fast';
  const power=clamp(.76+speed*.015+effort*.13,.78,1.12)*(options.quality==='fumble'?.77:1);
  const high=mode==='high',monkey=mode==='monkey';
  return {mode,speed,lift,effort,power,
    fov:Math.min(6,(monkey?6:high?5.8:6)*power),
    decay:monkey?.80:high?.70:.43,
    lag:clamp((high?1.07:1.20)*power,.7,1.35),
    liftLag:(high?1.20:.82)*power,
    airDuration:monkey?.64:high?.53:.34,
    airBrightness:high?1900:monkey?2850:3300,
    ropePitch:clamp(175+speed*5+effort*38,185,310),
  };
}

export function describeFlightPressure(context={}){
  const speed=Number.isFinite(context.speed)?Math.max(0,context.speed):Math.hypot(number(context.velocity?.x),number(context.velocity?.y),number(context.velocity?.z));
  const vy=number(context.velocity?.y),attached=['swing','anticipation','catch'].includes(context.phase);
  const effort=clamp(Math.max(number(context.anticipation),number(context.setEffort),number(context.monkeyCharge),number(context.pump)),0,1);
  const load=clamp((speed*speed/(Math.max(.75,number(context.bodyLength)||1.3)*9.81)+Math.cos(number(context.bodySwingAngle)))/6,0,1);
  return {speed,verticalSpeed:vy,attached,effort,load,
    flex:clamp(Math.abs(number(context.bodyLengthRate))/2.2,0,1),
    rotation:clamp(Math.max(Math.abs(number(context.twistRate)),Math.abs(number(context.attitudeOmega)))/15,0,1),
    apex:inFlight(context.phase)?Math.exp(-Math.pow(vy/2.2,2)):0,
    wind:inFlight(context.phase)?clamp(speed/13,0,1.25)**2*(.70+.30*clamp(Math.abs(vy)/10,0,1)):attached?clamp(speed/13,0,1)**2*.22:0,
  };
}
