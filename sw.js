const CACHE = 'necromance-2c6429eccdc1';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-DY0Buh79.js","/assets/CombatMaterials-Caaun5iX.js","/assets/DisplayStudy-BLbJRAdC.js","/assets/PreparationPortrait-B05kX3BG.js","/assets/ProceduralWeaponAndPaperDollRenderer-UKBqJxBc.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-CmfARx7e.js","/assets/battle-D9JzQ262.css","/assets/battleDeviceLab-B__onvaL.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-ra0oN88u.js","/assets/bellTowerMidbossTrial-Bge-osT7.js","/assets/combatLab-CTzyILmc.js","/assets/combatLab-CbeMw73m.css","/assets/cycle-presentation-CGG0NLyu.css","/assets/cycle-presentation-Cgvpabal.js","/assets/depthExplorationTrial-Drrn5N1k.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-6ShgDPVu.js","/assets/dist-DZTTagw0.js","/assets/loadoutQualityLab-Bp4hNgD8.js","/assets/main-BGeQIDQl.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-C_bo_cJt.js","/assets/necromanceOpening-BocCN1kt.css","/assets/necromanceOpening-DD5G1pda.js","/assets/necromanceTactics-UmyOf2kT.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-lanKKogB.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-DNJZAzbH.js","/assets/ui-theme-vRVPFaHX.css","/assets/ui-theme-wIfNeIN3.js","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
