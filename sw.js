const CACHE = 'necromance-df5a71d56638';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-Dnll6G_S.js","/assets/CombatMaterials-CnaGSUyv.js","/assets/DisplayStudy-ffoiAMIO.js","/assets/PreparationPortrait-CjBPXVmX.js","/assets/ProceduralWeaponAndPaperDollRenderer-wRXC53Np.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-CMDh5UBa.js","/assets/battle-CemI2ZN9.css","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleDeviceLab-DHU44NXH.js","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-C7FPs2h2.js","/assets/bellTowerMidbossTrial-R8klmKco.js","/assets/combatLab-B6MekHjl.js","/assets/combatLab-CbeMw73m.css","/assets/cycle-presentation-BBgcGDRO.js","/assets/cycle-presentation-kXQebdDw.css","/assets/depthExplorationTrial-DLQdHdAB.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-D4CX6ZRI.css","/assets/dist-B6yttp9W.js","/assets/dist-BGVT80ru.js","/assets/loadoutQualityLab-DtrZyTf4.js","/assets/main-06Q_I6Vg.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-D9_eQSrV.js","/assets/necromanceOpening-BeL5_5Wc.js","/assets/necromanceOpening-D70jAeAr.css","/assets/necromanceTactics-CPHSHy1A.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-C9aix8GV.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-CtL9Pd_o.js","/assets/ui-theme-2s5tmJz2.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
