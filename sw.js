const CACHE = 'necromance-dacdceaef113';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-BpSoNkPX.js","/assets/CombatMaterials-D0bWK05v.js","/assets/DisplayStudy-8WLwI0Bt.js","/assets/PreparationPortrait-BxEYuK4i.js","/assets/ProceduralWeaponAndPaperDollRenderer-EV7bgPHE.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-BTevwJ5E.js","/assets/battle-CemI2ZN9.css","/assets/battleDeviceLab-B08kOQLP.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-Vadw1_U5.js","/assets/bellTowerMidbossTrial-BwwD8fpU.js","/assets/combatLab-C0VyJ-NC.js","/assets/combatLab-CbeMw73m.css","/assets/cycle-presentation-BAt5xR3A.js","/assets/cycle-presentation-DnGGdAwA.css","/assets/depthExplorationTrial-Bj_KXhAg.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-BNr2Nka2.js","/assets/dist-Cn2m0xSH.js","/assets/loadoutQualityLab-CC-nCxEs.js","/assets/main-Dd60F6nM.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-BNHyYPjI.js","/assets/necromanceOpening-Bm576EeA.js","/assets/necromanceOpening-BocCN1kt.css","/assets/necromanceTactics-LiBCWejd.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-BbuX-GBw.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-CCqDo_Dr.js","/assets/ui-theme-BFd1uwIu.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
