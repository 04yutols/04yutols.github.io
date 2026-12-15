const CACHE = 'necromance-aea3db61994f';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-DY0Buh79.js","/assets/CombatMaterials-Byad2CiA.js","/assets/DisplayStudy-D1W5rLy9.js","/assets/PreparationPortrait-BF3G8CXU.js","/assets/ProceduralWeaponAndPaperDollRenderer-UKBqJxBc.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-D9JzQ262.css","/assets/battle-YiM8aJiT.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleDeviceLab-GCRAGU35.js","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-CGteVJsr.js","/assets/bellTowerMidbossTrial-wvYdW7dm.js","/assets/combatLab-CTzyILmc.js","/assets/combatLab-CbeMw73m.css","/assets/cycle-presentation-CqTGu01t.js","/assets/cycle-presentation-D1UJlB5Q.css","/assets/depthExplorationTrial-Drrn5N1k.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-6ShgDPVu.js","/assets/dist-tOA5TV-k.js","/assets/loadoutQualityLab-twdU-xAV.js","/assets/main-3MY56xAh.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-DebmqXHr.js","/assets/necromanceOpening-BocCN1kt.css","/assets/necromanceOpening-ZqH5yuIG.js","/assets/necromanceTactics-DCDFvqZS.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-lanKKogB.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-DNJZAzbH.js","/assets/ui-theme-vRVPFaHX.css","/assets/ui-theme-wIfNeIN3.js","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
const OPTIONAL = ["/pixel-studio/catalog.json","/pixel-studio/sword/rig.json","/pixel-studio/sword/combat-rig.json","/pixel-studio/sword/polish-rig.json"];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(async cache => {
  await cache.addAll(ASSETS);
  await Promise.allSettled(OPTIONAL.map(url => cache.add(url)));
})));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('necromance-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(event.request, { ignoreVary: true, ignoreSearch: event.request.mode === 'navigate' });
    if (cached) return cached;
    let response;
    try { response = await fetch(event.request); }
    catch (error) {
      if (event.request.mode === 'navigate' && new URL(event.request.url).pathname === '/') {
        const fallback = await cache.match('/index.html');
        if (fallback) return fallback;
      }
      throw error;
    }
    if (response.ok && OPTIONAL.includes(new URL(event.request.url).pathname)) await cache.put(event.request, response.clone());
    return response;
  }));
});
