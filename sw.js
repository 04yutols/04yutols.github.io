const CACHE = 'necromance-255863d208db';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-D9z3RM9u.js","/assets/BattleVisualPolicy-D3FU8GNm.js","/assets/CombatMaterials-BQS2rjPZ.js","/assets/DisplayStudy-CIcYp-yZ.js","/assets/PreparationPortrait-BARW1IhZ.js","/assets/ProceduralWeaponAndPaperDollRenderer-DHnHeeHY.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-Cvf9l90g.js","/assets/battle-D9JzQ262.css","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleDeviceLab-PXz2gu9y.js","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-DM72G3uX.js","/assets/bellTowerMidbossTrial-lIgD13Ub.js","/assets/breaker-knight-form-BImT_b18.webp","/assets/breaker-knight-normal-BDjAizni.webp","/assets/combatLab-B472e_VL.js","/assets/combatLab-CbeMw73m.css","/assets/demonFormTrial-DKXwVhD4.js","/assets/depthExplorationTrial-BQ50Gn8E.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/display-BQIn4eHP.js","/assets/display-D4CX6ZRI.css","/assets/dist-CeLA5SC2.js","/assets/dist-Ws2rJUxy.js","/assets/final-vfx-BBurnxsk.js","/assets/final-vfx-FrBB-rIZ.css","/assets/ghost-general-form-DvZyoX3D.webp","/assets/ghost-general-normal-CXEFCiaD.webp","/assets/healer-form-Cl1zPcQT.webp","/assets/healer-normal-BZlPyvZn.webp","/assets/loadoutQualityLab-DVCZc1uU.js","/assets/mage-form-tSewmv7z.webp","/assets/mage-normal-DkaydENe.webp","/assets/main-CytdlRqq.js","/assets/main-DJtADu0n.css","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-BNoROL4N.js","/assets/necromanceOpening-bvYxEPrd.css","/assets/necromanceOpening-dZfo3Upm.js","/assets/necromanceTactics-CgtHN2TZ.js","/assets/normal-390x844-CevHO4Zd.png","/assets/oath-hero-form-CVKw-Zjx.webp","/assets/oath-hero-normal-CEqaLQCa.webp","/assets/pixelLab-C6b3ENJx.js","/assets/rift-knight-form-B-Qfskg_.webp","/assets/rift-knight-normal-FZZUiwDH.webp","/assets/ruins-corridor-C22D3jZh.jpg","/assets/sanctuary-form-neFswD7X.webp","/assets/sanctuary-normal-JTYXGJK-.webp","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-DWDiUTM4.js","/assets/soul-marshal-form-BtKkZnQ2.webp","/assets/soul-marshal-normal-D0d8JDyF.webp","/assets/soul-master-form-DaA5Xrsm.webp","/assets/soul-master-normal-YlD6ZnzO.webp","/assets/time-warden-form-iGr8Zh7U.webp","/assets/time-warden-normal-DYIcGfsm.webp","/assets/ui-theme-vRVPFaHX.css","/assets/warden-form-BWNkzsEn.webp","/assets/warden-normal-Dl5pG_KD.webp","/assets/warrior-form-Bft23fkW.webp","/assets/warrior-normal-D3hlSkeT.webp","/assets/wedge-form-C-0Tb32X.webp","/assets/wedge-normal-CV5B1QbE.webp","/assets/zero-base-components-CzhglY6S.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
