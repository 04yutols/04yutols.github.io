const CACHE = 'necromance-9f53fedaf005';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-CVQGkPA3.js","/assets/CombatMaterials-CsWwH85J.js","/assets/DisplayStudy-Bd3JWhBP.js","/assets/PreparationPortrait-iSRR_jkt.js","/assets/ProceduralWeaponAndPaperDollRenderer-BwAMlHLn.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-CnptWT2J.js","/assets/battle-D9JzQ262.css","/assets/battleDeviceLab-5TNEDoHm.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-BKkG4_sg.js","/assets/bellTowerMidbossTrial-CO30PS1A.js","/assets/combatLab-CbeMw73m.css","/assets/combatLab-D2vpOw4o.js","/assets/cycle-presentation-Brha-gyq.css","/assets/cycle-presentation-DUaPJ_p4.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/depthExplorationTrial-kHnatoye.js","/assets/display-D4CX6ZRI.css","/assets/dist-BLuO_Se2.js","/assets/dist-Df3vVL87.js","/assets/loadoutQualityLab-Do9WKWAU.js","/assets/main-BOpCPUIk.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-B0DK-Xft.js","/assets/necromanceOpening-DvtS0v4H.css","/assets/necromanceOpening-GkD9nJAj.js","/assets/necromanceTactics-9k3P61cK.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-B-2BZRJF.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-CzG4h3RH.js","/assets/ui-theme-Dioeet6E.js","/assets/ui-theme-vRVPFaHX.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
