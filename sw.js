const CACHE = 'necromance-b522209f9e07';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-CpNt4pSK.js","/assets/CombatMaterials-BmRgfs-L.js","/assets/DisplayStudy-DsxhowBY.js","/assets/PreparationPortrait-CkQujojy.js","/assets/ProceduralWeaponAndPaperDollRenderer-Cqi6Qsaw.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-CemI2ZN9.css","/assets/battle-DtxeMWtg.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleDeviceLab-CqWygjCj.js","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-CjZKFwBM.js","/assets/bellTowerMidbossTrial-CeYSFzIe.js","/assets/combatLab-CbeMw73m.css","/assets/combatLab-Cr8WnYkG.js","/assets/cycle-presentation-KnZ3PuMm.js","/assets/cycle-presentation-kXQebdDw.css","/assets/depthExplorationTrial-DJ1bhANA.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-5tTg9dod.js","/assets/dist-BETBlTFF.js","/assets/loadoutQualityLab-DCDdullt.js","/assets/main-B23sXAQs.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-dV5_tcRj.js","/assets/necromanceOpening-B7JF6dc5.js","/assets/necromanceOpening-D70jAeAr.css","/assets/necromanceTactics-DpNTjUp4.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-BRoF2Rdg.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-C6IAVhpD.js","/assets/ui-theme-D--O864D.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
