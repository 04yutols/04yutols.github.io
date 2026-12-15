const CACHE = 'necromance-f0e11f906719';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-DY0Buh79.js","/assets/CombatMaterials-Caaun5iX.js","/assets/DisplayStudy-BLbJRAdC.js","/assets/PreparationPortrait-B05kX3BG.js","/assets/ProceduralWeaponAndPaperDollRenderer-UKBqJxBc.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-CmfARx7e.js","/assets/battle-D9JzQ262.css","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleDeviceLab-V52b7IKZ.js","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-CFx-tX_D.js","/assets/bellTowerMidbossTrial--PXepiEr.js","/assets/combatLab-CTzyILmc.js","/assets/combatLab-CbeMw73m.css","/assets/cycle-presentation-CGG0NLyu.css","/assets/cycle-presentation-DnVY1RYA.js","/assets/depthExplorationTrial-Drrn5N1k.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-6ShgDPVu.js","/assets/dist-DZTTagw0.js","/assets/loadoutQualityLab-Bp4hNgD8.js","/assets/main-Bk6qKnTA.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-C_bo_cJt.js","/assets/necromanceOpening-BocCN1kt.css","/assets/necromanceOpening-BpGgd6hi.js","/assets/necromanceTactics-DJ-dybxX.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-lanKKogB.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-DNJZAzbH.js","/assets/ui-theme-vRVPFaHX.css","/assets/ui-theme-wIfNeIN3.js","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
