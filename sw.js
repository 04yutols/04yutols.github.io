const CACHE = 'necromance-256956164e6c';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-D_ycGjwJ.js","/assets/CombatMaterials-DCOBwCOB.js","/assets/DisplayStudy-3rqsDNkm.js","/assets/PreparationPortrait-DN6i5OnM.js","/assets/ProceduralWeaponAndPaperDollRenderer-C3yF0a4Z.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-BJCiUQCv.js","/assets/battle-D9JzQ262.css","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleDeviceLab-CzJZfRbI.js","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-EKJtqUSq.js","/assets/bellTowerMidbossTrial-Cm8RIQR7.js","/assets/combatLab-CbeMw73m.css","/assets/combatLab-HccOUdve.js","/assets/cycle-presentation-C6ktTRUK.css","/assets/cycle-presentation-Ce2gPDL0.js","/assets/depthExplorationTrial-DAuu95zO.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-Cm_QYtAv.js","/assets/dist-CwNsBXiB.js","/assets/loadoutQualityLab-Dkt5-zHT.js","/assets/main-BJrOFOk4.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-CeWZ2yt0.js","/assets/necromanceOpening-B-5o14La.js","/assets/necromanceOpening-DvtS0v4H.css","/assets/necromanceTactics-C6GbLE_G.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-ohv3DYWy.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-Bitg7jSU.js","/assets/ui-theme-BzMmjDE_.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
