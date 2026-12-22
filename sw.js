const CACHE = 'necromance-5187f3d21b64';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-CPNsLoSe.js","/assets/CombatMaterials-DPjDUiH2.js","/assets/DisplayStudy-CRJMt9ZG.js","/assets/PreparationPortrait-C95o-O6p.js","/assets/ProceduralWeaponAndPaperDollRenderer-yDLGvzt9.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-D9JzQ262.css","/assets/battle-hXqn5dPt.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleDeviceLab-DTm71UB_.js","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-QdTirqHY.js","/assets/bellTowerMidbossTrial-epeFR2Qo.js","/assets/breaker-knight-form-BImT_b18.webp","/assets/breaker-knight-normal-BDjAizni.webp","/assets/combatLab-CbeMw73m.css","/assets/combatLab-DuSpSJkR.js","/assets/cycle-presentation-B6e2UgYl.css","/assets/cycle-presentation-DKZsXPTT.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/depthExplorationTrial-l4NfkuDt.js","/assets/display-B5PwSGRP.js","/assets/display-D4CX6ZRI.css","/assets/dist-Bppv70da.js","/assets/dist-D77MicEk.js","/assets/healer-form-Cl1zPcQT.webp","/assets/healer-normal-BZlPyvZn.webp","/assets/loadoutQualityLab-Ct6sZevU.js","/assets/mage-form-tSewmv7z.webp","/assets/mage-normal-DkaydENe.webp","/assets/main-CCdu-Rjz.js","/assets/main-npLkc6RI.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-DaJO5dOD.js","/assets/necromanceOpening-Bhc8N-_N.js","/assets/necromanceOpening-LNWRdmmB.css","/assets/necromanceTactics-rcd59iWe.js","/assets/normal-390x844-CevHO4Zd.png","/assets/pixelLab-6HTh40_u.js","/assets/ruins-corridor-C22D3jZh.jpg","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-DK9MfPHK.js","/assets/soul-marshal-form-BtKkZnQ2.webp","/assets/soul-marshal-normal-D0d8JDyF.webp","/assets/ui-theme-BlNKGIzK.js","/assets/ui-theme-vRVPFaHX.css","/assets/warden-form-BWNkzsEn.webp","/assets/warden-normal-Dl5pG_KD.webp","/assets/warrior-form-Bft23fkW.webp","/assets/warrior-normal-D3hlSkeT.webp","/assets/wedge-form-C-0Tb32X.webp","/assets/wedge-normal-CV5B1QbE.webp","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
