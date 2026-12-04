const CACHE = 'necromance-ba101227c611';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-DUYaQc0d.js","/assets/CombatMaterials-_59zM3Ns.js","/assets/DisplayStudy-DNvjNJx1.js","/assets/PreparationPortrait-DxWq-Dua.js","/assets/ProceduralWeaponAndPaperDollRenderer-DYHfSkLi.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-CemI2ZN9.css","/assets/battle-CryTxesb.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleDeviceLab-CjMiaJTa.js","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-B215v32s.js","/assets/bellTowerMidbossTrial-BSB-RmEv.js","/assets/combatLab-CbeMw73m.css","/assets/combatLab-tLAt0AAR.js","/assets/cycle-presentation-DI6Z1roy.js","/assets/cycle-presentation-kXQebdDw.css","/assets/depthExplorationTrial-CpoKDnaP.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-BjNGiR_w.js","/assets/dist-CdVIFc8p.js","/assets/loadoutQualityLab-BhiR5je2.js","/assets/main-BHvVwXC3.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-grDMtKEd.js","/assets/necromanceOpening-CoKWzugx.js","/assets/necromanceOpening-D70jAeAr.css","/assets/necromanceTactics-3mFsVq4_.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-wO7IERj9.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-DkHEj-On.js","/assets/ui-theme-B5m3H5FL.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
