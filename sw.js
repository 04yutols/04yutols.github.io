const CACHE = 'necromance-73784bb0d150';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-D7qiP7E5.js","/assets/CombatMaterials-BCNA1N9o.js","/assets/DisplayStudy-DVmLkWzc.js","/assets/PreparationPortrait-k8pITTRX.js","/assets/ProceduralWeaponAndPaperDollRenderer-BmNq7KOg.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-D9JzQ262.css","/assets/battle-lVxsOVqz.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleDeviceLab-CASNu-BA.js","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-ZEM03xJT.js","/assets/bellTowerMidbossTrial-Bc7E8c67.js","/assets/combatLab-CbeMw73m.css","/assets/combatLab-wEDREHVt.js","/assets/cycle-presentation-8O3chPkU.js","/assets/cycle-presentation-Bjx7SjvH.css","/assets/depthExplorationTrial-D3ntQjlV.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-CzlUPj9R.js","/assets/dist-DmuUNgyf.js","/assets/loadoutQualityLab-7z_u7QqJ.js","/assets/main-BE8p7_dl.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-CD2pSDq2.js","/assets/necromanceOpening-BocCN1kt.css","/assets/necromanceOpening-Dw6qCJzV.js","/assets/necromanceTactics-PGT-U7fG.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-BFFadFtB.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-B1_dO01j.js","/assets/ui-theme-Dead88l_.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
