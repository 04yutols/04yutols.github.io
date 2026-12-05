const CACHE = 'necromance-22a172575315';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-CpwrU8Po.js","/assets/CombatMaterials-CfkgU6KU.js","/assets/DisplayStudy-ChHH3dCc.js","/assets/PreparationPortrait-Bm_dxc4p.js","/assets/ProceduralWeaponAndPaperDollRenderer-9M17FUXz.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-BamTndO-.js","/assets/battle-CemI2ZN9.css","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleDeviceLab-bN5LITiL.js","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-BEc7Mma0.js","/assets/bellTowerMidbossTrial-DC3SrNik.js","/assets/combatLab-CbeMw73m.css","/assets/combatLab-KzpgBOQf.js","/assets/cycle-presentation-BmyKfTbH.js","/assets/cycle-presentation-DQrW3YBf.css","/assets/depthExplorationTrial-BNZNDwbo.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-DCqmQ1nf.js","/assets/dist-DnYJWTxA.js","/assets/loadoutQualityLab-Ez1XqcuZ.js","/assets/main-BCAB0uqe.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-DrBYuRdA.js","/assets/necromanceOpening-B83wkh6J.css","/assets/necromanceOpening-BosRk2Px.js","/assets/necromanceTactics-ut3SHHol.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-B4aoFzDI.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-ClpFYRO8.js","/assets/ui-theme-BwWaOyoR.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
