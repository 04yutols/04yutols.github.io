const CACHE = 'necromance-91f6935853b0';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-DE9R9RIt.js","/assets/CombatMaterials-KK6Lr34F.js","/assets/DisplayStudy-DfJW7kWQ.js","/assets/PreparationPortrait-Bmn3erP3.js","/assets/ProceduralWeaponAndPaperDollRenderer-CSd8fJJ_.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-CNoMJZlK.js","/assets/battle-CemI2ZN9.css","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleDeviceLab-DBfKR-9U.js","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-B42Pa3-P.js","/assets/bellTowerMidbossTrial-Ciyp3mga.js","/assets/combatLab-COXzhlJh.js","/assets/combatLab-CbeMw73m.css","/assets/cycle-presentation-BMnji20H.css","/assets/cycle-presentation-Da9uujLG.js","/assets/depthExplorationTrial-C8VB5LHl.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-CW2Msj9f.js","/assets/dist-CnC_J-yC.js","/assets/loadoutQualityLab-17DDd43F.js","/assets/main-kDey1mnq.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-Crbd2q1a.js","/assets/necromanceOpening-BocCN1kt.css","/assets/necromanceOpening-DwXKu5Qi.js","/assets/necromanceTactics-CQNk85NG.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-DG0buVUG.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-t47kcGiA.js","/assets/ui-theme-Bfhg5CXU.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
