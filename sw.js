const CACHE = 'necromance-71144c24f2fa';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-B3MzkSF-.js","/assets/CombatMaterials-DoX6cVJA.js","/assets/DisplayStudy-CjRqMEZQ.js","/assets/PreparationPortrait-D6p5qQE_.js","/assets/ProceduralWeaponAndPaperDollRenderer-DvDOyF56.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-BUOTd7tM.js","/assets/battle-D9JzQ262.css","/assets/battleDeviceLab-15ppQnR6.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-BCpMpoF1.js","/assets/bellTowerMidbossTrial-B05eEV8W.js","/assets/combatLab-CbeMw73m.css","/assets/combatLab-xh9eXG97.js","/assets/cycle-presentation-Dnmykvd2.js","/assets/cycle-presentation-ndbsGLz9.css","/assets/depthExplorationTrial-00PJIMGy.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/display-Xy5ZA2rm.js","/assets/dist-BA4yKyfN.js","/assets/dist-BxsO1Jj1.js","/assets/loadoutQualityLab-CUn7gJDX.js","/assets/main-hpRZ0LMD.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-C-ua45Zm.js","/assets/necromanceOpening-7iKiqyJk.js","/assets/necromanceOpening-LNWRdmmB.css","/assets/necromanceTactics-DJhhAY3_.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-DFAj8iw3.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-dwvxE3QS.js","/assets/ui-theme-Cm3gqxbd.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
