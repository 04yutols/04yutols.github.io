const CACHE = 'necromance-d6ac2570a8c1';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-B0lIGqUu.js","/assets/CombatMaterials-C0cZ9Pz-.js","/assets/DisplayStudy-D0oRsrgH.js","/assets/PreparationPortrait-BglbWlp-.js","/assets/ProceduralWeaponAndPaperDollRenderer-DNoQyLEe.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-CemI2ZN9.css","/assets/battle-DblKBEBv.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleDeviceLab-C2k1lk7R.js","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-BNX7RFOx.js","/assets/bellTowerMidbossTrial-_39XKwvi.js","/assets/combatLab-CbeMw73m.css","/assets/combatLab-DtLPkEkr.js","/assets/cycle-presentation-DnGGdAwA.css","/assets/cycle-presentation-Drs0gZCb.js","/assets/depthExplorationTrial-Cl6RyC-T.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-DIvluHmp.js","/assets/dist-WeNjsMSy.js","/assets/loadoutQualityLab-UcAj_Nt7.js","/assets/main-DNyE0AMK.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-D4nzUvRi.js","/assets/necromanceOpening-9qDeyH5-.js","/assets/necromanceOpening-BocCN1kt.css","/assets/necromanceTactics-DeXQhQUS.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-CnZsHrNO.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-BfGT7bDz.js","/assets/ui-theme-nbgRYr4n.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
