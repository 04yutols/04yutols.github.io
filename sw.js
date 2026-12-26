const CACHE = 'necromance-2363b09c86be';
const ASSETS = ["/","/index.html","/necromance-opening.html","/pixel-lab.html","/skill-lab.html","/combat-lab.html","/battle-flow-lab.html","/battle-device-lab.html","/progression-device.html","/necromance-display.html","/necromance-tactics.html","/pixel-pilot/catalog.json","/assets/BattleStage-CQPSoGnK.js","/assets/BattleVisualPolicy-o_Ae3GyO.js","/assets/CombatMaterials-SmShzBn8.js","/assets/DisplayStudy-C75YtSHQ.js","/assets/PreparationPortrait-BnLek4RO.js","/assets/ProceduralWeaponAndPaperDollRenderer-DPTQI5OY.js","/assets/UIPrimitives-Aur4kFkU.js","/assets/ash-feathers-m3nDwQ-X.webp","/assets/ash-gate-B_jy3k5E.jpg","/assets/battle-C7QafLNs.js","/assets/battle-D9JzQ262.css","/assets/battleDeviceLab-BJMrVxEl.js","/assets/battleDeviceLab-BzkR8ojX.css","/assets/battleFlowLab--35yeapV.css","/assets/battleFlowLab-BYNwnEzG.js","/assets/bellTowerMidbossTrial-Hyna8qTG.js","/assets/breaker-knight-form-BImT_b18.webp","/assets/breaker-knight-normal-BDjAizni.webp","/assets/combatLab-CT1-DLDf.js","/assets/combatLab-CbeMw73m.css","/assets/cutin-bg-DdXoOQCq.webp","/assets/demonFormTrial-5A7XiMTb.js","/assets/depthExplorationTrial-Drs6pDuu.css","/assets/depthExplorationTrial-qoxAxzcz.js","/assets/display-D4CX6ZRI.css","/assets/display-DYZ0f6pS.js","/assets/dist-BLretrOJ.js","/assets/dist-DqZ2Bjqc.js","/assets/ember-flame-Du0QU5ue.webp","/assets/final-vfx-BCcHs4P6.css","/assets/final-vfx-BgD9ULt9.js","/assets/ghost-general-form-DvZyoX3D.webp","/assets/ghost-general-normal-CXEFCiaD.webp","/assets/healer-form-Cl1zPcQT.webp","/assets/healer-normal-BZlPyvZn.webp","/assets/loadoutQualityLab-By_fO-1c.js","/assets/mage-form-tSewmv7z.webp","/assets/mage-normal-DkaydENe.webp","/assets/main-DJtADu0n.css","/assets/main-DPXnWe3X.js","/assets/modulepreload-polyfill-P2Xu9kJm.js","/assets/necromanceDisplay-mKfem-5x.js","/assets/necromanceOpening-CYBmsk7_.js","/assets/necromanceOpening-Cx5Oe6r8.css","/assets/necromanceTactics-B2q4YqbD.js","/assets/normal-390x844-CevHO4Zd.png","/assets/oath-hero-form-CVKw-Zjx.webp","/assets/oath-hero-normal-CEqaLQCa.webp","/assets/pixelLab-BAIL-vaL.js","/assets/rift-knight-form-B-Qfskg_.webp","/assets/rift-knight-normal-FZZUiwDH.webp","/assets/ruins-corridor-C22D3jZh.jpg","/assets/sanctuary-form-neFswD7X.webp","/assets/sanctuary-normal-JTYXGJK-.webp","/assets/skill-lab-D7G8VdQL.css","/assets/skillLab-C2jJ-Wcv.js","/assets/soul-marshal-form-BtKkZnQ2.webp","/assets/soul-marshal-normal-D0d8JDyF.webp","/assets/soul-master-form-DaA5Xrsm.webp","/assets/soul-master-normal-YlD6ZnzO.webp","/assets/time-warden-form-iGr8Zh7U.webp","/assets/time-warden-normal-DYIcGfsm.webp","/assets/ui-theme-vRVPFaHX.css","/assets/warden-form-BWNkzsEn.webp","/assets/warden-normal-Dl5pG_KD.webp","/assets/warrior-form-Bft23fkW.webp","/assets/warrior-normal-D3hlSkeT.webp","/assets/wedge-form-C-0Tb32X.webp","/assets/wedge-normal-CV5B1QbE.webp","/assets/zero-base-components-CzhglY6S.css","/floors/floor_001_manifest.json","/floors/floor_002_manifest.json","/floors/floor_003_manifest.json","/floors/floor_004_manifest.json","/floors/floor_005_manifest.json","/floors/floor_006_manifest.json","/floors/floor_007_manifest.json","/floors/floor_008_manifest.json","/floors/floor_009_manifest.json","/floors/floor_010_manifest.json"];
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
