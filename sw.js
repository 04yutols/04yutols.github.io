const CACHE = 'necromance-e9351cdcc76e';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-PBcaCzN7.js","/assets/CombatMaterials-Q9z5rDo4.js","/assets/DisplayStudy-CJhxZ5ah.js","/assets/PreparationPortrait-3LDlrYON.js","/assets/ProceduralWeaponAndPaperDollRenderer-DS8w8SoF.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-BeR5t8cZ.js","/assets/battle-D9JzQ262.css","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleDeviceLab-Dco_iRIU.js","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-SFGEBRnQ.js","/assets/bellTowerMidbossTrial-Dih7WiPg.js","/assets/combatLab-CbeMw73m.css","/assets/combatLab-IZs2vSr-.js","/assets/cycle-presentation-8I-5cspN.js","/assets/cycle-presentation-C6ktTRUK.css","/assets/depthExplorationTrial-BWQybQMR.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-D2v7NkZ4.js","/assets/dist-DwFgd4Gi.js","/assets/loadoutQualityLab-DWTu3foM.js","/assets/main-DbopgSIX.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-qOzxQqDw.js","/assets/necromanceOpening-D-eNtK93.js","/assets/necromanceOpening-LNWRdmmB.css","/assets/necromanceTactics-C42KTM6l.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-COBY2fLr.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-CYiiEdD9.js","/assets/ui-theme-DqYVKUxm.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
