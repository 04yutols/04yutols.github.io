const CACHE = 'necromance-9450e3c97312';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-ChqfeyT4.js","/assets/CombatMaterials-ERAMxsS2.js","/assets/DisplayStudy-p2bHac5o.js","/assets/PreparationPortrait-CVloLK3a.js","/assets/ProceduralWeaponAndPaperDollRenderer-DypCKIAy.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-CemI2ZN9.css","/assets/battle-Dl9yhZcY.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleDeviceLab-Ct-IJ_m_.js","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-CQqDqJ6X.js","/assets/bellTowerMidbossTrial-Be_cvoZe.js","/assets/combatLab-C_2jDIcI.js","/assets/combatLab-CbeMw73m.css","/assets/cycle-presentation-DQrW3YBf.css","/assets/cycle-presentation-OYsyIpIC.js","/assets/depthExplorationTrial-CMf4f-jw.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-BwD3jKLm.js","/assets/dist-DlNMUt3L.js","/assets/loadoutQualityLab-CXZkcMWn.js","/assets/main-BBxRiR3P.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-CP6aVkjc.js","/assets/necromanceOpening-BtR5uN8f.js","/assets/necromanceOpening-Bu6fUWKl.css","/assets/necromanceTactics-D0UiPDed.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-D7qZ0Ocw.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-CZjYKica.js","/assets/ui-theme-B2uDRrb4.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
