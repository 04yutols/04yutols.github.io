const CACHE = 'necromance-1352c6fe1d8b';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-lnmN2q4M.js","/assets/CombatMaterials-SnTQRI0L.js","/assets/DisplayStudy-BR7I_xzm.js","/assets/PreparationPortrait-DTgUH3mE.js","/assets/ProceduralWeaponAndPaperDollRenderer-2lRv3p1D.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-feathers-m3nDwQ-X.webp","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-D9JzQ262.css","/assets/battle-DdgFh7R3.js","/assets/battleDeviceLab-BEPU96dF.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-D1n9rmmS.js","/assets/bellTowerMidbossTrial-BdxU-qsk.js","/assets/breaker-knight-form-BImT_b18.webp","/assets/breaker-knight-normal-BDjAizni.webp","/assets/combatLab-CbeMw73m.css","/assets/combatLab-D0dASVzQ.js","/assets/cutin-bg-DdXoOQCq.webp","/assets/cycle-presentation-BfgsUUf_.css","/assets/cycle-presentation-Da23L72R.js","/assets/depthExplorationTrial-CG8x8H-q.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-BNoL-F-6.js","/assets/display-D4CX6ZRI.css","/assets/dist-8gy3r5xa.js","/assets/dist-CkFlFSYd.js","/assets/ember-flame-Du0QU5ue.webp","/assets/ghost-general-form-DvZyoX3D.webp","/assets/ghost-general-normal-CXEFCiaD.webp","/assets/healer-form-Cl1zPcQT.webp","/assets/healer-normal-BZlPyvZn.webp","/assets/loadoutQualityLab-CldTab3W.js","/assets/mage-form-tSewmv7z.webp","/assets/mage-normal-DkaydENe.webp","/assets/main-CwbUMTzE.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-tEwX8PkO.js","/assets/necromanceOpening-B37KDccJ.js","/assets/necromanceOpening-BANLn3Nu.css","/assets/necromanceTactics-1_59wHew.js","/assets/normal-390x844-CevHO4Zd.png","/assets/oath-hero-form-CVKw-Zjx.webp","/assets/oath-hero-normal-CEqaLQCa.webp","/assets/pixelLab-DR0gnOTE.js","/assets/rift-knight-form-B-Qfskg_.webp","/assets/rift-knight-normal-FZZUiwDH.webp","/assets/ruins-corridor-C22D3jZh.jpg","/assets/sanctuary-form-neFswD7X.webp","/assets/sanctuary-normal-JTYXGJK-.webp","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-AlYX9aPL.js","/assets/soul-marshal-form-BtKkZnQ2.webp","/assets/soul-marshal-normal-D0d8JDyF.webp","/assets/soul-master-form-DaA5Xrsm.webp","/assets/soul-master-normal-YlD6ZnzO.webp","/assets/time-warden-form-iGr8Zh7U.webp","/assets/time-warden-normal-DYIcGfsm.webp","/assets/ui-theme-Bhy7r08m.js","/assets/ui-theme-vRVPFaHX.css","/assets/warden-form-BWNkzsEn.webp","/assets/warden-normal-Dl5pG_KD.webp","/assets/warrior-form-Bft23fkW.webp","/assets/warrior-normal-D3hlSkeT.webp","/assets/wedge-form-C-0Tb32X.webp","/assets/wedge-normal-CV5B1QbE.webp","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
