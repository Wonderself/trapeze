// Small welcome-only client. Never import the engine or a player from here.
const BUILD_ID = typeof __TRAPEZE_BUILD_ID__ === 'undefined' ? 'dev' : __TRAPEZE_BUILD_ID__;
let registering, preparing;
const PACK_IDS=['welcome','shared','character:marc','character:claire','environment:marina','environment:airshow','environment:regatta'];
const cachedPacks=new Set();let cacheStatus='unprepared';
const status = value => {
  cacheStatus=value;
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.offlineGame=value;
    document.documentElement.dataset.offlineCache=value;
    document.documentElement.dataset.offlinePacks=JSON.stringify([...cachedPacks]);
  }
};
// This describes downloaded byte caches only. Decode and GPU residency remain
// the responsibility of playerBoot/stage/world and are never inferred here.
export function offlineGameState(){return{buildId:BUILD_ID,kind:'byte-cache',status:cacheStatus,complete:cacheStatus==='ready',cachedPacks:[...cachedPacks]};}
const supported = () => typeof navigator !== 'undefined' && 'serviceWorker' in navigator;
const correctWorker = worker => worker?.state === 'activated' && new URL(worker.scriptURL).searchParams.get('v') === BUILD_ID;
async function activated(registration) {
  const end = Date.now() + 60000;
  while (Date.now() < end) {
    if (correctWorker(registration.active)) return registration.active;
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  throw new Error('The welcome service worker did not activate');
}
export function registerWelcomeServiceWorker() {
  if (!supported()) return Promise.resolve(null);
  if (!registering) registering = navigator.serviceWorker.register('./sw.js?v=' + encodeURIComponent(BUILD_ID))
    .then(async registration => { await activated(registration); return registration; })
    .catch(() => { registering = null; status('unavailable'); return null; });
  return registering;
}
export function prepareOfflineGame({character,environment}={}) {
  if (preparing) return preparing;
  cachedPacks.clear();
  status('preparing');
  preparing = (async () => {
    const registration = await registerWelcomeServiceWorker();
    if (!registration) throw new Error('Offline installation is unavailable');
    const worker = await activated(registration);
    await new Promise((resolve, reject) => {
      const channel = new MessageChannel();
      const timeout = setTimeout(() => { channel.port1.close(); reject(new Error('Offline installation timed out')); }, 120000);
      channel.port1.onmessage = event => {
        if (event.data?.buildId !== BUILD_ID) return;
        if(event.data.type==='TRAPEZE_PACK_READY'){
          for(const pack of event.data.completed||[])cachedPacks.add(pack);status('preparing');return;
        }
        clearTimeout(timeout); channel.port1.close();
        const complete=Array.isArray(event.data.packs)&&new Set(event.data.packs).size===PACK_IDS.length&&PACK_IDS.every(pack=>event.data.packs.includes(pack));
        if (event.data.type === 'TRAPEZE_GAME_READY'&&complete) {for(const pack of event.data.packs)cachedPacks.add(pack);resolve();} else reject(new Error('Offline installation is incomplete'));
      };
      worker.postMessage({type:'TRAPEZE_PREPARE_GAME',buildId:BUILD_ID,priority:{character,environment}}, [channel.port2]);
    });
    status('ready'); return true;
  })().catch(() => { status('unavailable'); return false; }).finally(() => { preparing = null; });
  return preparing;
}
