const CACHE = 'necromance-7f1bf83a5877';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-DoEkk5t3.js","/assets/CombatMaterials-B5KS6k18.js","/assets/DisplayStudy-BBTCuHRW.js","/assets/PreparationPortrait-wZyPwXLb.js","/assets/ProceduralWeaponAndPaperDollRenderer-CKw-XPQb.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-BJqLU42w.js","/assets/battle-CemI2ZN9.css","/assets/battleDeviceLab-B_gFYG3m.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-DKKyM34r.js","/assets/bellTowerMidbossTrial-DVCYZOfQ.js","/assets/combatLab-BJb7WAhP.js","/assets/combatLab-CbeMw73m.css","/assets/cycle-presentation-BEe4y8NM.js","/assets/cycle-presentation-kXQebdDw.css","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/depthExplorationTrial-I4rh6mfZ.js","/assets/display-D4CX6ZRI.css","/assets/dist-C1dIG827.js","/assets/dist-CCgNRg6s.js","/assets/loadoutQualityLab-Bo-Zpnnh.js","/assets/main-BFtrj1zD.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-C71O_lGv.js","/assets/necromanceOpening-D70jAeAr.css","/assets/necromanceOpening-lo8Zt_Sq.js","/assets/necromanceTactics-C7mTrk-v.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-89srclIa.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-DJN0SX0z.js","/assets/ui-theme-DL6EMM4g.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
const OPTIONAL = ["/pixel-studio/catalog.json","/pixel-studio/sword/rig.json","/pixel-studio/sword/combat-rig.json","/pixel-studio/sword/polish-rig.json"];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS))));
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
