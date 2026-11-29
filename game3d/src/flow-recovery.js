// Bounded landing preparation for Flow. Both motor forms preserve the actual
// angle and angular velocity at entry. No function here changes the COM.
const TAU=Math.PI*2,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x));
const smooth=u=>u*u*(3-2*u),integral=u=>u*u*u-.5*u*u*u*u;
function quintic(angle,rate,goal,duration){const d=goal-angle,v=rate*duration;return{kind:'quintic',duration,c:[angle,v,0,10*d-6*v,-15*d+8*v,6*d-3*v],goal};}
function roots(a,b,c){if(Math.abs(a)<1e-10)return Math.abs(b)>1e-10?[-c/b]:[];const d=b*b-4*a*c;return d>=0?[(-b-Math.sqrt(d))/(2*a),(-b+Math.sqrt(d))/(2*a)]:[];}
function curveMetrics(plan,direction){
 const c=plan.c,points=[0,1,...roots(20*c[5],12*c[4],6*c[3]).filter(u=>u>0&&u<1)],aps=[0,1,...roots(60*c[5],24*c[4],6*c[3]).filter(u=>u>0&&u<1)];
 let peak=0,minimum=Infinity,acceleration=0,jerk=0;
 for(const u of points){const r=sampleAngularRecovery(plan,u*plan.duration).rate;peak=Math.max(peak,Math.abs(r));minimum=Math.min(minimum,direction*r);}
 for(const u of aps){const a=(6*c[3]*u+12*c[4]*u*u+20*c[5]*u*u*u)/(plan.duration*plan.duration);acceleration=Math.max(acceleration,Math.abs(a));}
 for(const u of[0,1,...(Math.abs(c[5])>1e-10?[-c[4]/(5*c[5])].filter(v=>v>0&&v<1):[])])jerk=Math.max(jerk,Math.abs((6*c[3]+24*c[4]*u+60*c[5]*u*u)/plan.duration**3));
 return{peak,minimum,acceleration,jerk};
}
export function sampleAngularRecovery(plan,age){
 const t=clamp(age,0,plan.duration);
 if(plan.kind==='quintic'){
  const u=t/plan.duration,c=plan.c;return{angle:c[0]+c[1]*u+c[3]*u**3+c[4]*u**4+c[5]*u**5,rate:(c[1]+3*c[3]*u*u+4*c[4]*u**3+5*c[5]*u**4)/plan.duration};
 }
 const {angle,rate,plateau,ramp,fall,duration}=plan,cruise=duration-ramp-fall;
 if(t<=ramp){const u=t/ramp;return{angle:angle+rate*t+(plateau-rate)*ramp*integral(u),rate:rate+(plateau-rate)*smooth(u)};}
 const first=.5*(rate+plateau)*ramp;
 if(t<=ramp+cruise)return{angle:angle+first+plateau*(t-ramp),rate:plateau};
 const u=clamp((t-ramp-cruise)/fall,0,1);return{angle:angle+first+plateau*cruise+plateau*fall*(u-integral(u)),rate:plateau*(1-smooth(u))};
}
export function planAngularRecovery({angle,rate,target,nominal,horizon}){
 if(horizon<.15)return null;
 if(!nominal&&Math.abs(rate)<1.5){
  const plan=quintic(angle,rate,angle+wrap(target-angle),horizon),m=curveMetrics(plan,0);
  return m.peak<=2&&m.acceleration<=360?{...plan,...m,direction:0,sourceRate:rate,nominal}:null;
 }
 // A carried spin may initially be faster than the newly selected shape.
 // It is preserved and reduced continuously, never clipped at a button press.
 const direction=Math.sign(Math.abs(rate)>.2*Math.abs(nominal)?rate:nominal||rate),speed=Math.max(.01,Math.abs(nominal||rate)),cap=Math.max(Math.abs(rate),1.35*speed);
 const forward=((direction*(target-angle))%TAU+TAU)%TAU;let best=null;
 const offer=(plan,m,plateau=0)=>{
  if(m.minimum< -1e-7||m.peak>cap+1e-6||m.acceleration>360+1e-6)return;
  const briefRamp=plan.kind==='velocity'&&Math.min(plan.ramp,plan.fall)<.12;
  const cost=.15*m.peak/speed+.30*m.acceleration/360+.02*(m.jerk||0)/10000+(briefRamp?.4:0)+.001*plan.duration+.002*Math.abs(plateau)/speed;
  if(!best||cost<best.cost)best={...plan,...m,direction,sourceRate:rate,nominal,cap,cost};
 };
 for(let turn=0;turn<2;turn++){
  const delta=direction*(forward+turn*TAU),natural=2*delta/rate,ds=[horizon,natural];for(let d=.25;d<horizon;d+=.025)ds.push(d);
  for(const duration of ds){if(!Number.isFinite(duration)||duration<.15||duration>horizon+1e-8)continue;const p=quintic(angle,rate,angle+delta,duration);offer(p,curveMetrics(p,direction));}
  for(const ramp of[.05,.075,.10,.15,.20,.25,.30])for(const fall of[.05,.075,.10,.15,.20,.25,.30]){
   if(ramp+fall>horizon)continue;
   const plateau=(delta-.5*rate*ramp)/(horizon-.5*(ramp+fall));
   if(direction*plateau< -1e-7)continue;
   const p={kind:'velocity',angle,rate,plateau,ramp,fall,duration:horizon,goal:angle+delta};
   offer(p,{peak:Math.max(Math.abs(rate),Math.abs(plateau)),minimum:Math.min(direction*rate,direction*plateau,0),acceleration:Math.max(1.5*Math.abs(plateau-rate)/ramp,1.5*Math.abs(plateau)/fall),jerk:Math.max(6*Math.abs(plateau-rate)/(ramp*ramp),6*Math.abs(plateau)/(fall*fall))},plateau);
  }
 }
 return best;
}
