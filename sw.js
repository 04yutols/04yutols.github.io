const CACHE = 'necromance-045648d81fa9';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-CHl_Z3I_.js","/assets/CombatMaterials-BIwsq8wI.js","/assets/DisplayStudy-BKsWaHAS.js","/assets/PreparationPortrait-D2dgecVh.js","/assets/ProceduralWeaponAndPaperDollRenderer-vpqqmcg0.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-CemI2ZN9.css","/assets/battle-JthI1hyD.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleDeviceLab-CC7__B8x.js","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-DuZFbJIU.js","/assets/bellTowerMidbossTrial-Dl0BV6bf.js","/assets/combatLab-CbeMw73m.css","/assets/combatLab-NzmgF-S0.js","/assets/cycle-presentation-CblUpLo7.js","/assets/cycle-presentation-DzhKPsT5.css","/assets/depthExplorationTrial-BxsPm9yz.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-B6ttVmT9.js","/assets/dist-CnOgXLfD.js","/assets/loadoutQualityLab-Dxi1nHyi.js","/assets/main-CP2EIfJe.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-DpxP5B3Q.js","/assets/necromanceOpening-B44aiKvK.js","/assets/necromanceOpening-BocCN1kt.css","/assets/necromanceTactics-B9RrhgZV.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-D0kdVCYj.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-CjqC3T3p.js","/assets/ui-theme-DnJ7fMvh.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
