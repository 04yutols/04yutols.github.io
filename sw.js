const CACHE = 'necromance-22d310947c03';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-BDWhPAFc.js","/assets/CombatMaterials-C-QHfm34.js","/assets/DisplayStudy-DC3VLafg.js","/assets/PreparationPortrait-CKCIHzf7.js","/assets/ProceduralWeaponAndPaperDollRenderer-CT7WFLkm.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-B-L0QNmT.js","/assets/battle-D9JzQ262.css","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleDeviceLab-C3g8eVFf.js","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-Du4ro_YQ.js","/assets/bellTowerMidbossTrial-D-A9gdX4.js","/assets/combatLab-BD_AB5FY.js","/assets/combatLab-CbeMw73m.css","/assets/cycle-presentation-C6ktTRUK.css","/assets/cycle-presentation-COmyl8p2.js","/assets/depthExplorationTrial-BioWkWmQ.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-C3F8nP5F.js","/assets/dist-YV1JyntT.js","/assets/loadoutQualityLab-CYD8MifU.js","/assets/main-DTba6PBQ.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-g83ey55u.js","/assets/necromanceOpening-Cq9YjL2S.js","/assets/necromanceOpening-DvtS0v4H.css","/assets/necromanceTactics-DNn_TOL0.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-DnQ8WjAt.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-DHD0ItJw.js","/assets/ui-theme-DZZ_4PPw.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
