const CACHE = 'necromance-69437ed8bdfd';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-Do9SdFIJ.js","/assets/CombatMaterials-DgC7cxOT.js","/assets/DisplayStudy-NpwbdZDM.js","/assets/PreparationPortrait-Cg0TZR2v.js","/assets/ProceduralWeaponAndPaperDollRenderer-Bz4lZ-n8.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-CemI2ZN9.css","/assets/battle-CqnVjO7I.js","/assets/battleDeviceLab-BJ9f3rs8.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-BiCkC2t9.js","/assets/bellTowerMidbossTrial-CbvD9Lsr.js","/assets/combatLab-B9b0N5P2.js","/assets/combatLab-CbeMw73m.css","/assets/cycle-presentation-DzhKPsT5.css","/assets/cycle-presentation-j1k27Kb0.js","/assets/depthExplorationTrial-BaSyhxq4.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-CvQ8BSNM.js","/assets/dist-D5SRecxN.js","/assets/loadoutQualityLab-BtnScOTw.js","/assets/main-DfYuTlf3.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-DpjZhbmh.js","/assets/necromanceOpening-62oF2xhF.js","/assets/necromanceOpening-BocCN1kt.css","/assets/necromanceTactics-CtHoMmbg.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-4FdUxeVd.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-BcZvIxad.js","/assets/ui-theme-CtABOi1N.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
