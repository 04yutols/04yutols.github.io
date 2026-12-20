const CACHE = 'necromance-9affc2fde89c';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-NLAsc4uv.js","/assets/CombatMaterials-BajASTvJ.js","/assets/DisplayStudy-Cr5ajq-Q.js","/assets/PreparationPortrait-CKwPdw7W.js","/assets/ProceduralWeaponAndPaperDollRenderer-CJ8N6Z7B.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-BwnfRswc.js","/assets/battle-D9JzQ262.css","/assets/battleDeviceLab-BsI52VNk.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-CUmE324S.js","/assets/bellTowerMidbossTrial-DaJuXT0b.js","/assets/combatLab-CbeMw73m.css","/assets/combatLab-DYWa3Q-g.js","/assets/cycle-presentation-Bnh8-pwM.js","/assets/cycle-presentation-ndbsGLz9.css","/assets/depthExplorationTrial-DZY3HPGM.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/display-DopWOUWD.js","/assets/dist-BdW0Q6Pa.js","/assets/dist-CNLoZIpH.js","/assets/loadoutQualityLab-wBryGU7u.js","/assets/main-akj5thAu.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-BQgcTzeZ.js","/assets/necromanceOpening-Bvqm211H.js","/assets/necromanceOpening-LNWRdmmB.css","/assets/necromanceTactics-C-P84xx4.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-BxHTXyVg.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-CdPJJrVz.js","/assets/ui-theme-DsuvcgX2.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
const OPTIONAL = ["/pixel-studio/catalog.json","/pixel-studio/sword/rig.json","/pixel-studio/sword/combat-rig.json","/pixel-studio/sword/polish-rig.json"];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(async cache => {
  await cache.addAll(ASSETS);
  await Promise.allSettled(OPTIONAL.map(url => cache.add(url)));
})));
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
