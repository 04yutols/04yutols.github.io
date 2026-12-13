const CACHE = 'necromance-ed1c6caf4b6d';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-DqaSDPH-.js","/assets/CombatMaterials-C7LXYJFc.js","/assets/DisplayStudy-BIkYn__f.js","/assets/PreparationPortrait-DPrlVUOv.js","/assets/ProceduralWeaponAndPaperDollRenderer-c3TK6Yjc.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-D9JzQ262.css","/assets/battle-DNNjzyUo.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleDeviceLab-DatbAve5.js","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-ByD6yrd2.js","/assets/bellTowerMidbossTrial-DaMZ-KRo.js","/assets/combatLab-9F8sI5ge.js","/assets/combatLab-CbeMw73m.css","/assets/cycle-presentation-6pt80Mo1.js","/assets/cycle-presentation-DC8lZsuq.css","/assets/depthExplorationTrial-D8IVje4u.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-C2Fpxegf.js","/assets/dist-CRzzFf5J.js","/assets/loadoutQualityLab-DCZFC71L.js","/assets/main-D5yB4Rts.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-DHABfqHG.js","/assets/necromanceOpening-BocCN1kt.css","/assets/necromanceOpening-aWNK68Ed.js","/assets/necromanceTactics-Dtf0ZM_q.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-CCGsOxZ_.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-u23PrMBL.js","/assets/ui-theme-CIs_-Kfz.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
