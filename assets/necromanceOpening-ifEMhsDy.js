import"./modulepreload-polyfill-P2Xu9kJm.js";import{A as e,C as t,D as n,E as r,L as i,O as a,P as o,R as s,S as c,T as l,b as u,c as d,d as f,f as p,h as m,i as h,k as g,m as _,n as v,p as y,r as b,s as x,t as S,v as C,w as ee,x as w,z as T}from"./dist-DCqmQ1nf.js";import{$i as E,$t as D,Ai as O,Bn as k,Dr as A,Ft as j,Gn as M,Hn as te,Jn as ne,Kn as re,Kt as ie,Or as N,Ot as ae,Qt as P,Un as oe,Ut as se,Vn as ce,Wn as le,Yn as ue,Zt as de,_ as fe,_r as pe,an as me,ar as he,cn as ge,cr as _e,ct as ve,dr as ye,en as be,fn as xe,ft as Se,g as Ce,gt as we,h as Te,hr as Ee,in as De,lr as Oe,mr as ke,mt as Ae,n as je,nn as Me,nr as Ne,on as Pe,pn as Fe,pr as Ie,pt as Le,qn as Re,rn as ze,sn as Be,sr as Ve,t as He,tn as Ue,tr as We,ur as Ge,ut as Ke,v as qe,x as Je,y as Ye,zn as Xe}from"./dist-DnYJWTxA.js";import{n as F}from"./UIPrimitives-Aur4kFkU.js";import"./ui-theme-BwWaOyoR.js";import{t as Ze}from"./PreparationPortrait-Bm_dxc4p.js";import{$ as Qe,A as $e,B as et,C as tt,D as nt,E as rt,F as it,G as at,H as ot,I as st,J as ct,K as lt,L as ut,M as dt,N as ft,O as I,P as pt,Q as mt,R as ht,S as gt,T as _t,U as vt,V as yt,W as bt,X as xt,Y as St,Z as Ct,_ as wt,a as L,b as Tt,c as Et,d as Dt,f as Ot,g as kt,h as At,i as jt,j as Mt,k as Nt,l as Pt,m as Ft,n as It,o as Lt,p as Rt,q as zt,r as Bt,s as Vt,t as Ht,u as Ut,v as Wt,w as Gt,x as Kt,y as qt,z as Jt}from"./cycle-presentation-BmyKfTbH.js";/* empty css                */var Yt=class{static resources(e){return`<section class="nc-party" aria-label="部隊の現在資源">${e.map(e=>`<div data-expedition-actor="${F(e.id)}">
      <strong>${F(e.name)}</strong><small>${F(e.detail)}</small>
      <span>HP ${e.hp}/${e.maxHp}</span><span>SP ${e.sp}/${e.maxSp}</span></div>`).join(``)}
      <section class="nc-resource-actions" aria-label="冒険中の準備"><button type="button" data-tab="prep" data-prep-category="recovery">回復・再構成</button><button type="button" data-tab="roster">死霊の編成</button></section></section>`}static field(e,t,n,r=``,i){return`<section class="nc-area-scene" aria-label="現地" data-field-site="${F(e)}"${i?` data-field-art="${i}"`:``}>
      <div class="nc-field-landscape" role="region" aria-label="現地の風景">
        ${t}
        ${n?`<div class="nc-field-markers" role="region" aria-label="現地の行動">${n}</div>`:``}
      </div>
      ${r}
    </section>`}static marker(e,t,n=`ahead`){return`<div class="nc-field-marker" data-field-marker="${e}" data-field-position="${n}">${t}</div>`}static returnButton(e){return`<button type="button" data-route-detail="${e}" aria-haspopup="dialog"
      ${e===`return`?`data-route-choice="return"`:`data-run="campaign-return"`}>拠点へ帰還する</button>`}static render(e){let t=e.routes.some(e=>e.kind===`身体の扱い`),n=e=>{let t=e.kind===`身体の扱い`,n=!!e.marker;return`<button type="button" class="nc-choice${t?` nc-body-choice`:``}" data-route-choice="${F(e.id)}"
        ${e.recommended&&n&&!e.backtrack?`data-field-next`:``}
        aria-label="${F(e.label)}"
        data-choice-kind="${F(e.kind)}"${e.reason?` disabled aria-description="${F(e.reason)}"`:``}>
        ${e.art??``}
        <strong>${F(e.label)}</strong>
        ${e.discovery?`<span>${F(e.discovery)}</span>`:``}
        ${e.description&&!n?`<span>${F(e.description)}</span>`:``}
        ${e.reason?`<small>${F(e.reason)}</small>`:``}</button>`},r=e.routes.filter(e=>e.marker&&!e.backtrack).sort((e,t)=>Number(!!t.recommended)-Number(!!e.recommended)),i=e.routes.find(e=>e.backtrack),a=r.filter(e=>e.marker===`path`).map(e=>`<button type="button" data-route-detail="${F(e.id)}" aria-haspopup="dialog">${F(e.title)}</button>`).join(``),o=e.routes.filter(e=>e.kind===`身体の扱い`),s=e.routes.filter(e=>!e.marker&&e.kind!==`身体の扱い`&&e.kind!==`帰還`),c=e.routes.find(e=>e.kind===`帰還`),l=e.party[0],u=`深度 ${e.depth} / ${e.safe?`安全点`:`遠征中`}`,d=e.area.footprint,f=e.observation?`<p class="nc-field-context" data-field-observation>${F(e.observation)}</p>`:``;return`<section class="nc-exploration" aria-label="冒険の状況" data-exploration-mode="area">
      ${t?`<div class="nc-location"><span data-exploration-location>${F(e.location)}</span><span>${u}</span></div>
        <section class="nc-choice-group" aria-label="身体の扱い"><h2>身体の扱い</h2><div class="nc-choice-list">${o.map(n).join(``)}</div></section>`:`<p class="nc-area-address"><small>エリア探索</small><span>${F(e.area.region)} / ${F(e.area.name)}</span></p>
          <div class="nc-field-bar"><p>${u}</p><p>HP ${l.hp}/${l.maxHp} · SP ${l.sp}/${l.maxSp}</p></div>
          ${e.area.progress}
          ${e.arrival||d?`<div class="nc-field-trace">
            ${e.arrival?`<p data-field-arrival><small>来た場所</small> ${F(e.arrival)}</p>`:``}
            ${d?`<p data-street-progress><small>街道の踏破</small> ${d.done} / ${d.total}</p>`:``}
          </div>`:``}
          ${this.field(e.siteId,e.scenery,r.map(e=>this.marker(e.marker,n(e),e.position)).join(``),f,e.safe?void 0:`street`)}`}
      ${c||i?`<nav class="nc-field-return nc-return-controls" aria-label="帰路">
        ${i?n(i):``}
        ${c?this.returnButton(`return`):``}
      </nav>`:``}
      ${e.resultHtml??``}
      ${e.storyHtml}
      ${a?`<details class="nc-field-details"><summary>経路の手掛かり</summary><div>${a}</div></details>`:``}
      ${this.resources(e.party)}
      ${e.worldHtml}
      ${s.length?`<section class="nc-choice-group" aria-label="補給・報告"><h2>補給・報告</h2><div class="nc-choice-list">${s.map(n).join(``)}</div></section>`:``}
      ${e.contextHtml}
    </section>`}},Xt=class{options;sheet=document.createElement(`dialog`);opener=null;scrollContainer=null;scrollTop=0;restoreFocus=!0;constructor(e){this.options=e,this.sheet.className=`nb-bottom-sheet`,this.sheet.setAttribute(`aria-label`,e.title),e.maxHeightVh&&(this.sheet.style.maxHeight=`${e.maxHeightVh}dvh`),this.sheet.innerHTML=`
      <header class="nb-sheet-header">
        <div>
          <h2 class="nb-sheet-title">${F(e.title)}</h2>
          ${e.subtitle?`<span class="nb-sheet-subtitle">${F(e.subtitle)}</span>`:``}
        </div>
        ${e.dismissible===!1?``:`<button type="button" class="nb-sheet-close-btn" autofocus>閉じる</button>`}
      </header>
      <div class="nb-sheet-body">${e.contentHtml}</div>
      ${e.footerHtml?`<footer class="nb-sheet-footer">${e.footerHtml}</footer>`:``}`,this.sheet.querySelector(`.nb-sheet-close-btn`)?.addEventListener(`click`,()=>{this.sheet.hasAttribute(`aria-busy`)||this.close()}),this.sheet.addEventListener(`cancel`,t=>{(e.dismissible===!1||this.sheet.hasAttribute(`aria-busy`))&&t.preventDefault()}),this.sheet.addEventListener(`click`,t=>{if(e.dismissible===!1||this.sheet.hasAttribute(`aria-busy`)||t.target!==this.sheet)return;let n=this.sheet.getBoundingClientRect();(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)&&this.close()}),this.sheet.addEventListener(`close`,()=>{this.sheet.open||(this.sheet.remove(),this.restoreFocus&&(this.scrollContainer?.isConnected&&(this.scrollContainer.scrollTop=this.scrollTop),this.opener?.isConnected&&this.opener.focus({preventScroll:!0})),this.options.onClose?.())})}getElement(){return this.sheet}lock(){this.sheet.setAttribute(`aria-busy`,`true`),this.sheet.querySelectorAll(`button`).forEach(e=>{e.disabled=!0}),this.sheet.querySelector(`[data-sheet-busy]`)?.removeAttribute(`hidden`)}open(e=document.body,t=null,n=null){this.sheet.open||(this.opener=t??(document.activeElement instanceof HTMLElement?document.activeElement:null),this.scrollContainer=n,this.scrollTop=n?.scrollTop??0,this.restoreFocus=!0,e.append(this.sheet),this.sheet.showModal())}close(e=!0){this.sheet.open&&(this.restoreFocus=e,this.sheet.close())}setContent(e){let t=this.sheet.querySelector(`.nb-sheet-body`);t&&(t.innerHTML=e)}},Zt={VICTORY:`勝利`,DEFEAT:`敗北`,RETREAT:`撤退`},Qt={IN_PROGRESS:`冒険中`,RETURNED:`帰還`,DEFEAT:`敗北・安全点へ退避`},$t=e=>(e>=0?`+`:``)+e,en=e=>e>0?`+`+e:`0`,tn=e=>e>0?String(e):`0`,nn=e=>e>0?`+`+e:String(e);function rn(e){return e===`remnants`?`<svg class="nc-ledger-icon nc-ledger-icon-remnant" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,2 20,9 16,21 8,21 4,9" fill="none" stroke="currentColor" stroke-width="1.8"/><polyline points="12,2 12,13 20,9" fill="none" stroke="currentColor" stroke-width="1.3"/><line x1="12" y1="13" x2="8" y2="21" stroke="currentColor" stroke-width="1.3"/></svg>`:e===`medicine`?`<svg class="nc-ledger-icon nc-ledger-icon-medicine" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="3" rx="1" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 6v3l-4.5 6.5A3 3 0 0 0 8 20h8a3 3 0 0 0 2.5-4.5L14 9V6" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="8" y1="14.5" x2="16" y2="14.5" stroke="currentColor" stroke-width="1.4"/></svg>`:`<svg class="nc-ledger-icon nc-ledger-icon-col" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="1.2"/><line x1="12" y1="8.5" x2="12" y2="15.5" stroke="currentColor" stroke-width="1.5"/></svg>`}var an=e=>Zt[e.outcome]+(e.outcome===`VICTORY`?` +`+e.col+` Col / 成長 +`+e.xp+` XP`:` / 勝利報酬なし`),on=(e,t,n)=>`<button type="button" data-result-go="${e}"${n?` data-result-item="`+F(n)+`"`:``}>${F(t)}</button>`,sn={ACQUIRE:`死霊にする`,MATERIAL:`素材を採る`,PASS:`見送る`},cn=(e,t)=>{let n=new Map;for(let r of e)for(let e of r.grants){let i=e.recipientId+`_`+e.track,a=n.get(i);n.set(i,{name:e.track===`HERO`?`勇者`:e.track===`NECROMANCY`?`死霊術`:t.actors.undeadById[e.recipientId]?.name??`育成した個体`,before:a?.before??e.before,after:e.after,xp:(a?.xp??0)+r.xp,discarded:(a?.discarded??0)+e.discardedXp})}return n.size?`<ul>${[...n.values()].map(e=>`<li>${F(e.name)} Lv.${e.before.level} → ${e.after.level} / +${e.xp} XP${e.discarded?`（上限で破棄 `+e.discarded+`）`:``}</li>`).join(``)}</ul>`:`<p>成長の付与はありません。</p>`};function ln(e,t){let n=e.flatMap(e=>e.body?[e.body]:[]);return n.length?`<ul>${n.map(e=>{let n=e.individualId?t.actors.undeadById[e.individualId]:void 0;return`<li data-result-body="${F(e.opportunityId)}">${F(N.species(e.speciesId).skeletonDefinition.nameJa)}：${e.bindingAttempt?.success===!1?`死霊化できなかった`:e.choice===`ACQUIRE`?F(n?.name??`獲得した個体`)+`を獲得済み。`+(n?t.ownership.deployedIds.includes(n.individualId)?`現在は配備中。`:`現在は待機中。`:`現在は所持していません。`):e.choice===`MATERIAL`?`素材採取済み`:e.choice===`PASS`?`見送り済み`:`身体の扱いが未選択`}
      ${n?on(`individual`,`この個体を確認`,n.individualId):``}</li>`}).join(``)}</ul>`:`<p>通常獲得できる身体はありません。</p>`}function un(e,t){let n=e.flatMap(e=>e.drops);return n.length?n.map(e=>{let n=t.inventory.equipment?.items.find(n=>n.id===t.inventory.equipment.equipped[e.item.slot]),r=t.inventory.equipment?.items.find(t=>t.id===e.item.id);return`<details data-result-drop="${F(e.item.id)}"><summary>${F(e.item.name)} / ${e.autoDismantled?`所持上限で自動分解`:r?`獲得済み`:`現在は所持なし`}</summary>
      ${e.autoDismantled?`<p>+`+e.colGained+` Col / 研究素材 +`+e.remnantsGained+`。通貨計に含まれます。</p>`:Pt.readOnly(n,e.item,t.rules.rulesetVersion)+(r?on(`equipment`,`武具を確認`,e.item.id):`<p>獲得時の記録です。再取得は行いません。</p>`)}</details>`}).join(``):`<p>新規武具はありません。</p>`}function dn(e,t){let n=e.body?.bindingAttempt;if(!n||t.combat?.encounterId!==e.encounterId||!(t.campaign?.active?t.campaign.depth===t.combat.depth:t.story?.encounters[e.encounterId]?.siteId===t.expedition.siteId))return``;let r=e.body?.individualId?t.actors.undeadById[e.body.individualId]?.name:void 0,i=n.success?r?r+`を死霊として迎えました。安全点で配備できます。`:``:`死霊化できませんでした。戦利品は受け取り済みです。`;return i?`<p class="nc-binding-result" data-binding-result role="status">${F(i)}</p>`:``}function fn(e,t){return`<details class="nc-battle-result" data-battle-result="${F(e.id)}"><summary>直前の戦闘：${F(an(e))}</summary>
    ${cn([e],t)}<p>戦闘のSP支出 ${e.spSpent} / 解決行動 ${e.actions}回。</p>
    ${ln([e],t)}${un([e],t)}${e.outcome===`VICTORY`?`<p>戦利品と成長は受け取り済みです。</p>`:``}</details>`}function pn(e,t,n,r){let i=N.species(e.body.speciesId).skeletonDefinition.nameJa,a=e.drops.filter(e=>!e.autoDismantled).map(e=>e.item.name).join(`、`),o=r===void 0?``:`<p data-binding-chance="${r}">死霊化の成功率 ${r/100}%。失敗すると身体は失われます。</p>`;return`<section class="nc-battle-settlement" data-battle-settlement aria-label="戦利品と身体の扱い">
    <header><h2>勝利</h2><p>${F(i)}</p></header>
    <section aria-label="獲得した戦利品">
      <h3>戦利品</h3><p class="nc-settlement-rewards"><span>+${e.col} Col</span><span>+${e.xp} XP</span></p>
      ${a?`<p class="nc-settlement-loot">`+F(a)+`</p>`:``}
      <details><summary>戦利品と成長の内訳</summary>${cn([e],t)}${un([e],t)}</details>
    </section>
    <section aria-label="身体の扱い"><h3>身体の扱い <small>所持 ${t.ownership.ownedIds.length} / 12体</small></h3>
      ${o}${t.ownership.ownedIds.length>=12?`<p>所持枠がいっぱいです。</p>`:``}
      <div class="nc-settlement-actions">${n}</div>
    </section>
  </section>`}function mn(e){return`<section class="nc-result-card" aria-label="冒険の結果">
    <button type="button" data-result-open="${F(e.id)}" aria-label="今回の成果・消耗を確認">
      <strong>${Qt[e.status]}の成果</strong><small>深度 ${e.highestDepth} · 収入 +${e.colGained} Col${e.regionCleared?` · `+F(e.regionCleared.regionLabel)+`を制覇`:``}${e.completedRequests?.length?` · 依頼完了`:``}${e.baseRecovery?.length?` · HP・SP回復`:``}</small>
    </button></section>`}function hn(t,n,r,i=!1){let a=n.journeys.find(e=>e.id===r)??n.journeys.at(-1);if(!a)return`<section class="nc-result-history"><h2>冒険の記録</h2><p>出発後の成果と消耗をここに記録します。</p></section>`;let s=a.status===`IN_PROGRESS`,c=I(t),l=cn(a.battles,t),u=a.battles.at(-1),d=new Set(a.storyResults.map(e=>e.resultId)),f=new Set(a.storyResults.map(e=>e.definitionId)),p=[...new Set([...Nt(t).filter(e=>f.has(e.id)).map(e=>e.title),...o(t,`HISTORY`).entries.filter(e=>d.has(e.sourceResultId)).map(e=>e.title)])],m=e(t)&&a.highestDepth===1,h=!s&&m&&f.has(`NBO_RETURN`),g=a.battles.filter(e=>e.outcome===`VICTORY`).length,_=a.areaLabel??(a.areaId===`OLD_SLUICE`?`旧水門跡`:a.areaId===`OLD_TOWN_GUARDHOUSE`?`旧市街の番所（仮）`:a.areaId===`BELL_TOWER_RUINS`?`鐘楼跡（仮）`:a.areaId===`COLLAPSED_BARRACKS`?`崩れた兵舎`:a.areaId===`INNER_OSSUARY`?`王都内郭の納骨路`:a.areaId===`EXECUTION_HALL`?`執行の間`:a.location),v=!!(a.areaCleared||a.bossDefeated),y=a.regionCleared,b=a.remnantsGained,x=a.remnantsSpent,S=b-x,C=Math.max(0,S),ee=a.remnantsFromBoard??0,w=a.remnantsFromBattle??Math.max(0,b-ee),E=a.medicineFound??0,D=a.medicineUsed,O=E-D,k=Math.max(0,O),A=a.colGained,j=a.colSpent,M=A-j,te=Math.max(0,M),ne=a.colFromBoard??0,re=a.colFromBattle??Math.max(0,A-ne),ie=a.inventory?.remnants.before??Math.max(0,t.inventory.wallet.researchRemnants-(b-x)),N=a.inventory?.remnants.after??t.inventory.wallet.researchRemnants,ae=a.inventory?.medicine.before??0,P=a.inventory?.medicine.after??Math.max(0,ae+E-D),oe=a.inventory?.col.before??Math.max(0,t.inventory.wallet.col-(A-j)),se=a.inventory?.col.after??t.inventory.wallet.col,ce=s?Qt.IN_PROGRESS:a.status===`DEFEAT`?Qt.DEFEAT:y?`地域制覇`:a.areaFirstClear||h?`エリア突破`:v?`ボス撃破`:g===0&&a.status===`RETURNED`?`早帰り`:Qt[a.status],le=s?v?`${_}のボスを撃破した。拠点へ戻ると精算される。`:`${_}を探索中。現在までの入手と消耗を記録している。`:a.status===`DEFEAT`?`${_}から安全点へ退避した。`:y?`${y.regionLabel}を制覇して帰還した。`:v?C>0||k>0||te>0?`${_}のボスを撃破し、物資を持ち帰った。`:`${_}のボスを撃破して帰還した。`:D>0&&k===0?`${C>0?`研究残滓を${C}個持ち帰り、`:``}${E>0?`携行薬は現地で使い切った。`:`持参した携行薬を現地で使って帰還した。`}`:C>0&&k>0?`研究残滓と携行薬を持ち帰った。`:C>0&&g===0?`研究残滓を${C}個拾って早めに帰還した。`:k>0?`携行薬を${k}個持ち帰った。`:`${_}から帰還した。`,ue=s?`冒険の記録`:`帰還精算`,de=[{id:`remnants`,name:`研究残滓`,usage:`拠点の鍛冶で武具を強化する素材`,found:b,used:x,carried:C,net:S,before:ie,after:N,board:ee,battle:w},{id:`medicine`,name:`携行薬`,usage:`探索中に主人公のHPを手当てする道具`,found:E,used:D,carried:k,net:O,before:ae,after:P,board:E,battle:0},{id:`col`,name:`Col`,usage:`補給隊での購入や鍛冶の費用`,found:A,used:j,carried:te,net:M,before:oe,after:se,board:ne,battle:re}],fe=e=>{let t=[e.board>0?`<span class="nc-origin-tag is-board" data-ledger-source="board">区画 +${e.board}</span>`:``,e.battle>0?`<span class="nc-origin-tag is-battle" data-ledger-source="battle">戦闘 +${e.battle}</span>`:``].filter(Boolean);return t.length?`<div class="nc-ledger-origins">${t.join(``)}</div>`:``},pe=c?h?`<button type="button" class="nb-primary-btn nc-settlement-confirm" data-result-go="explore" data-journey-continue>次のエリアを選ぶ</button><button type="button" class="nc-settlement-secondary" data-result-go="home">確認して拠点へ</button>`:`<button type="button" class="nb-primary-btn nc-settlement-confirm" data-result-go="home">確認して拠点へ</button>`:`<button type="button" class="nb-primary-btn nc-settlement-confirm" data-result-go="explore">探索に戻る</button>`;return`<section class="nc-result-history nc-sluice-settlement" aria-label="${ue}" data-journey-result="${F(a.id)}" data-journey-status="${a.status}"${s?``:` data-return-settlement="${F(a.areaId??`area`)}"`}>
    <header class="nc-settlement-head">
      <div class="nc-settlement-badges">
        <span class="nc-settlement-badge${!s&&(v||h)?` is-clear`:``}">${F(ce)}</span>
        <span class="nc-settlement-badge is-muted" data-result-area>${F(_)} · ${g}戦勝利</span>
      </div>
      <h2>${ue}</h2>
      <p class="nc-settlement-lead">${F(le)}</p>
      ${h?`<p class="nc-settlement-opening" data-result-opening>崩落街道を突破しました。次のエリアに出発できます。</p>`:``}
      ${y?`<p class="nc-settlement-region-clear" data-result-region-clear="${F(y.regionId)}">${F(y.regionLabel)}を制覇しました。深淵執行者を退け、この地域の踏破を記録しています。</p>`:``}
      ${a.completedRequests?.map(e=>`<p class="nc-settlement-request" data-result-request>依頼完了「${F(e)}」</p>`).join(``)??``}
    </header>
    <section class="nc-settlement-box" aria-label="物資の収支">
      <h3>${s?`現在までの入手と消耗`:`入手と持ち帰りの内訳`}</h3>
      <table class="nc-settlement-ledger">
        <thead>
          <tr>
            <th scope="col">品目</th>
            <th scope="col">入手</th>
            <th scope="col">使った</th>
            <th scope="col" class="is-carried-col">${s?`収支`:`持ち帰り`}</th>
            <th scope="col">所持数</th>
          </tr>
        </thead>
        <tbody>
          ${de.map(e=>{let t=s?e.net:e.carried;return`<tr data-ledger-item="${e.id}" class="${t>0?`is-carried`:e.used>0?`is-used`:`is-zero`}">
            <th scope="row">
              <span class="nc-ledger-name">${rn(e.id)}<span>${F(e.name)}</span></span>
              ${fe(e)}
              <small class="nc-ledger-usage">${F(e.usage)}</small>
            </th>
            <td data-ledger-found>${en(e.found)}</td>
            <td data-ledger-used class="${e.used>0?`is-used-num`:``}">${tn(e.used)}</td>
            <td data-ledger-carried class="is-carried-col${t>0?` is-gain`:t<0?` is-used-num`:``}"><strong>${nn(t)}</strong></td>
            <td data-ledger-stock>${e.before}→<strong>${e.after}</strong></td>
          </tr>`}).join(``)}
        </tbody>
      </table>
    </section>
    <div class="no-controls nc-settlement-confirm-wrap">
      ${pe}
    </div>
    <details data-journey-detail class="nc-settlement-detail"><summary>${s?`戦果・成長・現在の状態`:`戦果・成長・拠点での回復`}</summary>
      <div class="nc-settlement-usage-detail">
        <h3>品目の用途</h3>
        <ul>${de.map(e=>`<li><strong>${F(e.name)}</strong>：${F(e.usage)}</li>`).join(``)}</ul>
      </div>
      <p>今回の勝利 ${g}戦${u?` / 最後の戦闘は`+Zt[u.outcome]:``}。</p>
      ${m?``:`<p data-result-opening>序盤の調査：${a.openingComplete?`達成済み`:`未達。続きの調査が残っています。`}</p>`}
      <p data-result-wallet>収入 +${a.colGained} Col / 支出 ${a.colSpent} Col / 収支 ${$t(a.colGained-a.colSpent)} Col</p>
      ${a.baseRecovery?.length?`<p data-base-recovered>拠点でHPとSPが回復しました。</p>`:``}
      ${a.baseRecovery?.length?`<ul>`+a.baseRecovery.map(e=>`<li>`+F(a.resources.find(t=>t.ownerId===e.ownerId)?.name??`主人公`)+`　HP `+e.before.hp+` → `+e.after.hp+` / SP `+e.before.sp+` → `+e.after.sp+`</li>`).join(``)+`</ul>`:``}
      <h3>成長</h3>${l}
      <h3>獲得した個体と身体</h3>${ln(a.battles,t)}
      <h3>獲得した武具</h3>${un(a.battles,t)}
      <h3>消耗と手当て</h3><p>戦闘のSP支出 ${a.battles.reduce((e,t)=>e+t.spSpent,0)} / 携行薬 ${a.medicineUsed}個使用 / 回復 ${a.recoveries}回。</p>
      ${!m&&a.startTick!==null&&a.endTick!==null?`<p>世界時間の経過 `+(a.endTick-a.startTick)+` tick。</p>`:``}
      <ul>${a.resources.map(e=>`<li>${F(e.name)}：${e.before?`出発時 HP `+e.before.hp+` / SP `+e.before.sp:`今回の新規個体`} → ${s?`現在`:`終了時`} HP ${e.after.hp}/${e.maxHp} / SP ${e.after.sp}/${e.maxSp}${e.dispersed?` / 離散`:``}</li>`).join(``)}</ul>
      <details><summary>進行の詳細（${p.length}件）</summary>${p.length?`<ul>`+p.map(e=>`<li>`+F(e)+`</li>`).join(``)+`</ul>`:`<p>新しく確定した本人の調査・事件はありません。</p>`}</details>
      <p>現在の次の目的：${F(t.campaign?.active?i?T(t).label+`で探索を続ける`:`拠点へ帰還して深度1のエリアを選ぶ`:ht(t,i))}</p>
      <div class="nc-settlement-detail-links">${on(`equipment`,`装備へ`)}${on(`formation`,`死霊の編成へ`)}${on(`explore`,c?`マップへ`:`探索へ`)}${on(`recovery`,`回復・再構成へ`)}</div>
    </details>
    <details><summary>過去の冒険を見直す</summary>${[...n.journeys].reverse().map(e=>`<button type="button" data-result-open="${F(e.id)}">${Qt[e.status]} / ${F(e.areaLabel??(e.areaId===`OLD_SLUICE`?`旧水門跡`:e.areaId===`OLD_TOWN_GUARDHOUSE`?`旧市街の番所（仮）`:e.areaId===`BELL_TOWER_RUINS`?`鐘楼跡（仮）`:e.areaId===`COLLAPSED_BARRACKS`?`崩れた兵舎`:e.areaId===`INNER_OSSUARY`?`王都内郭の納骨路`:e.areaId===`EXECUTION_HALL`?`執行の間`:e.location))} / ${e.battles.length}戦</button>`).join(``)}</details>
  </section>`}var gn=A.snapshot(),_n=Te.snapshot().chapters,vn={NR_FALLEN_CAPITAL:`陥没した王都`,NR_GHOST_CITY:`幽霊都市`,NR_FORGOTTEN_RIDGE:`忘却の山稜`,NR_WAR_FORT:`魔将の砦`,NR_OLD_TEMPLE:`旧神の神殿`,NR_WAILING_BASIN:`慟哭の堆積盆地`,NR_DEEP_GATEWAY:`直轄深域の関門`,NR_CORRUPT_FOREST:`腐海の森`,NR_CASTLE_GATE:`絶望の城門`,NR_CASTLE_LABS:`魔王城深部`,NR_THRONE_APPROACH:`玉座への通路`,NR_THRONE:`玉座の間`},yn=A.site(`D1_ENTRY`).depth,bn=_n.find(e=>e.minDepth<=yn&&yn<=e.maxDepth).regionId;function xn(e){let t=_n.find(t=>t.minDepth<=e&&e<=t.maxDepth)?.regionId;return t?{id:t,label:vn[t]??`確保済みの連絡路`}:void 0}function Sn(e,t=!1){let n={id:bn,label:vn[bn],cleared:bn===`NR_FALLEN_CAPITAL`&&!!g(e,`NR_FALLEN_CAPITAL`)};if(!t)return[n];let r=e.campaign&&dt(e,!0).some(e=>e.id===`campaign-enter`)?xn(e.campaign.connectedThrough):void 0;return r&&r.id!==n.id?[n,{...r,cleared:!1}]:[n]}function Cn(e){return`<div class="nc-terrain-board nc-world-map-board">
    <div class="nc-terrain-art" aria-hidden="true"><svg viewBox="0 0 390 380" preserveAspectRatio="none">
      <rect width="390" height="380" fill="#233945"/>
      <path d="M0 47 84 20 163 39 229 14 315 32 390 78V333l-56 28-66-26-73 29-64-30-68 11-63-29Z" fill="#344f4d"/>
      <path d="M0 105 64 68 133 73 176 53 244 76 316 57 390 92v150l-66 32-63-24-65 38-77-19-44 23L0 268Z" fill="#405e55"/>
      <path d="m17 133 52-31 73 7 40-28 60 34 64-20 53 30v83l-69 38-54-29-51 38-64-24-53 25-51-25Z" fill="#537261"/>
      <path d="M-5 65 77 39l83 20 69-26 74 18 91 45M-5 91l72-35 74 16 34-15 61 21 67-13 88 40M-5 294l64 25 73-16 64 37 71-34 58 28 64-25M-5 275l76 31 56-21 70 37 57-35 67 29 71-28" fill="none" stroke="#9cb2a1" stroke-opacity=".45"/>
      <path d="M86 306 126 266 120 216 147 176 142 125 170 71M285 345l-19-58 21-33-8-46 34-51 24-56" fill="none" stroke="#adc1a9" stroke-width="3" stroke-opacity=".46"/>
    </svg></div>
    <ul class="nc-terrain-pins" aria-label="選べる地域">
      ${e.map((t,n)=>`<li style="--nc-pin-x:${n?74:e.length>1?26:49}%;--nc-pin-y:${n?32:43}%">
        <button type="button" class="nc-terrain-pin" data-map-region="${F(t.id)}"${t.cleared?` data-region-cleared="true"`:``}><span class="nc-terrain-mark" aria-hidden="true"></span><strong>${F(t.label)}${t.cleared?`（制覇済み）`:``}</strong></button></li>`).join(``)}
      <li style="--nc-pin-x:33%;--nc-pin-y:80%"><div class="nc-terrain-pin" aria-current="location"><span class="nc-terrain-mark" aria-hidden="true"></span><strong>縁辺の拠点</strong></div></li>
    </ul>
  </div>`}var wn={B0:[25,80],D1_ENTRY:[45,59],OLD_SLUICE:[68,36],OLD_TOWN_GUARDHOUSE:[46,20],BELL_TOWER_RUINS:[75,16],COLLAPSED_BARRACKS:[82,50],INNER_OSSUARY:[65,72],EXECUTION_HALL:[83,82],"campaign-enter":[18,34]},Tn={"B0:D1_ENTRY":`M98 306 110 286 127 279 132 261 154 252 157 238 176 225`,"D1_ENTRY:OLD_SLUICE":`M176 225 196 206 218 190 236 168 252 152 265 138`,"OLD_SLUICE:OLD_TOWN_GUARDHOUSE":`M265 138 244 122 224 106 202 92 179 76`,"OLD_TOWN_GUARDHOUSE:BELL_TOWER_RUINS":`M179 76 212 68 242 64 268 62 292 61`,"BELL_TOWER_RUINS:COLLAPSED_BARRACKS":`M292 61 308 100 318 148 320 191`,"COLLAPSED_BARRACKS:INNER_OSSUARY":`M320 191 304 226 282 254 254 275`,"INNER_OSSUARY:EXECUTION_HALL":`M254 275 280 292 304 304 324 313`,"B0:campaign-enter":`M98 306 120 279 100 258 111 232 116 194 97 174 101 158 70 130`};function En(e,t,n,r){let i=t.map(e=>{let t=e.a+`:`+e.b;return`<path class="nc-terrain-road" data-terrain-road="${t}" data-road-state="${e.b===r?`selected`:n.has(e.b)?`visited`:`known`}" d="${Tn[t]}"/>`}).join(``),a=e.map(e=>{let t=wn[e.id],r=`class="nc-terrain-pin" data-nearby-site="${e.id}"${n.has(e.id)?` data-terrain-visited`:``}${e.id===`B0`?` data-safe aria-current="location"`:``}`,i=`<span class="nc-terrain-mark" aria-hidden="true"></span>
      <strong aria-hidden="true">${F(e.caption)}</strong>
      <span class="nb-visually-hidden">${F(e.label)} · ${F(e.status)}</span>`;return`<li style="--nc-pin-x:${t[0]}%;--nc-pin-y:${t[1]}%">${e.buttonAttributes?`<button type="button" ${r} ${e.buttonAttributes}>${i}</button>`:`<div ${r}>${i}</div>`}</li>`}).join(``);return`<div class="nc-terrain-board" data-terrain-scope="region">
    <div class="nc-terrain-art">${On.replace(`<!-- routes -->`,i)}
      <span style="top:11%;left:7%">灰の崖</span><span style="top:68%;right:7%">縁辺の谷</span></div>
    <ul class="nc-terrain-pins" aria-label="地図の地点">${a}</ul></div>`}function Dn(r,i,a,o,s){let d=n(r),f=new Set(r.expedition.visitedSiteIds);ee(r).visited&&f.add(`OLD_SLUICE`),l(r).visited&&f.add(`OLD_TOWN_GUARDHOUSE`),u(r).visited&&f.add(`BELL_TOWER_RUINS`),w(r).visited&&f.add(`COLLAPSED_BARRACKS`),t(r).visited&&f.add(`INNER_OSSUARY`),c(r).visited&&f.add(`EXECUTION_HALL`);let p=o?[{id:`B0`,label:d.location.label,status:`現在地 · 安全点`,caption:`現在地`}]:[];s&&p.push({id:`D1_ENTRY`,label:Jt,caption:Jt,status:`エリア`,buttonAttributes:`data-map-area-intro aria-pressed="${a===`D1_ENTRY`}"`});for(let e of i){if(e.id!==`D1_ENTRY`&&e.id!==`OLD_SLUICE`&&e.id!==`OLD_TOWN_GUARDHOUSE`&&e.id!==`BELL_TOWER_RUINS`&&e.id!==`COLLAPSED_BARRACKS`&&e.id!==`INNER_OSSUARY`&&e.id!==`EXECUTION_HALL`&&e.id!==`campaign-enter`)continue;let t=e.id===`D1_ENTRY`?Jt:e.id===`OLD_SLUICE`?Ae.label:e.id===`OLD_TOWN_GUARDHOUSE`?we.label:e.id===`BELL_TOWER_RUINS`?ve.label:e.id===`COLLAPSED_BARRACKS`?Ke.label:e.id===`INNER_OSSUARY`?Le.label:e.id===`EXECUTION_HALL`?Se.label:`連絡路`;p.push({id:e.id,label:e.name,caption:t,status:e.status,buttonAttributes:`data-map-destination="${e.id}" data-route-choice="${e.id}" aria-pressed="${a===e.id}"`})}let m=[],h=gn.edges.find(e=>e.a===`B0`&&e.b===`D1_ENTRY`);return o&&h&&(e(r)||r.story?.facts[h.requiresFact])&&p.some(e=>e.id===`D1_ENTRY`)&&m.push({a:`B0`,b:`D1_ENTRY`}),o&&p.some(e=>e.id===`OLD_SLUICE`)&&m.push({a:`D1_ENTRY`,b:`OLD_SLUICE`}),o&&p.some(e=>e.id===`OLD_TOWN_GUARDHOUSE`)&&m.push({a:`OLD_SLUICE`,b:`OLD_TOWN_GUARDHOUSE`}),o&&p.some(e=>e.id===`BELL_TOWER_RUINS`)&&m.push({a:`OLD_TOWN_GUARDHOUSE`,b:`BELL_TOWER_RUINS`}),o&&p.some(e=>e.id===`COLLAPSED_BARRACKS`)&&m.push({a:`BELL_TOWER_RUINS`,b:`COLLAPSED_BARRACKS`}),o&&p.some(e=>e.id===`INNER_OSSUARY`)&&m.push({a:`COLLAPSED_BARRACKS`,b:`INNER_OSSUARY`}),o&&p.some(e=>e.id===`EXECUTION_HALL`)&&m.push({a:`INNER_OSSUARY`,b:`EXECUTION_HALL`}),o&&p.some(e=>e.id===`campaign-enter`)&&m.push({a:`B0`,b:`campaign-enter`}),En(p,m,f,a)}var On=`<svg viewBox="0 0 390 382" preserveAspectRatio="none" aria-hidden="true">
<defs>
<linearGradient id="terrain-region-earth" x2=".84" y2="1">
<stop stop-color="#576959"/><stop offset=".65" stop-color="#435649"/><stop offset="1" stop-color="#30493d"/>
</linearGradient>
<linearGradient id="terrain-region-fog" x2="0" y2="1">
<stop stop-color="#1b302d" stop-opacity=".8"/><stop offset="1" stop-color="#233631" stop-opacity="0"/>
</linearGradient>
<pattern id="terrain-region-grain" width="7" height="9" patternUnits="userSpaceOnUse">
<path d="M1 2h1m2 4h1m1-4h1M1 8h1" stroke="#cecea4" stroke-opacity=".2"/>
</pattern>
<pattern id="terrain-region-hatch" width="5" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
<path d="M0 0v7" stroke="#bebd99" stroke-opacity=".22"/>
</pattern>
</defs>
<rect width="390" height="382" fill="url(#terrain-region-earth)"/>
<path d="M0 0h113l20 50-8 35-32 35 6 55-21 48-34 9L0 210ZM390 0h-49l-41 21-18 39 12 50-19 35 14 46 34 12 35 42 32-2ZM390 267l-45 12-48 40-41 63h134ZM0 286l32 9 21 26 8 61H0Z" fill="#314438"/>
<path d="M0 6 100 14l21 37-9 36-34 32 5 58-20 31L0 192ZM390 19l-37-2-41 18-15 29 11 47-20 36 12 35 37 12 36 41 17-3ZM390 286l-40 10-43 42-20 44h103ZM0 306l26 11 14 31 2 34H0Z" fill="#465745"/>
<path d="M0 22 87 21l21 31-10 29-33 34 4 55-13 22L0 179ZM390 32l-34-1-32 14-14 22 11 46-21 37 12 20 38 15 40 44ZM390 298l-37 13-36 37-15 34h88ZM0 326l22 17 6 39H0Z" fill="#56664e"/>
<path d="M0 35 78 36l18 20-9 22-34 33 1 59L0 168ZM390 46l-30-2-28 12-12 18 12 42-17 33 12 15 33 13 30 33ZM390 307l-34 16-25 34-8 25h67Z" fill="url(#terrain-region-hatch)"/>
<g fill="none" stroke="#c4c4a0" stroke-opacity=".43" stroke-width="1">
<path d="M0 6 100 14l21 37-9 36-34 32 5 58-20 31L0 192M0 22 87 21l21 31-10 29-33 34 4 55-13 22L0 179M0 29 81 29l20 23-8 25-34 37 2 57-9 11L0 172M0 35 78 36l18 20-9 22-34 33 1 59L0 168"/>
<path d="M390 19l-37-2-41 18-15 29 11 47-20 36 12 35 37 12 36 41 17-3M390 32l-34-1-32 14-14 22 11 46-21 37 12 20 38 15 40 44M390 40l-29-2-32 14-11 19 11 43-21 34 13 18 33 14 36 41M390 46l-30-2-28 12-12 18 12 42-17 33 12 15 33 13 30 33"/>
<path d="M390 279l-44 12-46 40-24 51m114-96-40 10-43 42-20 44m103-84-37 13-36 37-15 34m88-75-34 16-25 34-8 25M0 300l24 9 15 19 10 54M0 306l26 11 14 31 2 34M0 326l22 17 6 39"/>
</g>
<path d="M262-4 252 31 266 62 250 88 254 114 225 144 217 164 220 182 207 198 207 215 188 224 175 239 144 245 126 266 95 277 70 270 41 274 11 262-2 263" fill="none" stroke="#293f35" stroke-width="19" opacity=".68"/>
<path d="M262-4 252 31 266 62 250 88 254 114 225 144 217 164 220 182 207 198 207 215 188 224 175 239 144 245 126 266 95 277 70 270 41 274 11 262-2 263" fill="none" stroke="#86a69a" stroke-width="8" opacity=".75"/>
<path d="M262-4 252 31 266 62 250 88 254 114 225 144 217 164 220 182 207 198 207 215 188 224 175 239 144 245 126 266 95 277 70 270 41 274 11 262-2 263" fill="none" stroke="#bdd3bc" stroke-width="1" opacity=".85"/>
<path d="M206 179l19 9m-16-13 19 9m-12-13-8 15m13-11-7 13m13-12-9 15" fill="none" stroke="#d6b887" stroke-width="1.3"/>
<path d="M166 211v-15l7-6 7 4v10h7v-14l8-4 8 7v19l-10 4h-20Z" fill="#35433a" stroke="#c1b599"/>
<path d="M174 194v11m18-15v12m6-10v13M83 325v-11l6-5 6 5v10m17 2v-12l6-5 7 4v13M266 137v-12l9-6 11 5v12m-16-7 5-6 5 5m-96-73c14-13 30-19 45-17m-42 23c10-11 32-17 43-16" fill="none" stroke="#c1b599" stroke-width="1.25"/>
<path d="M52 115l8-15 9 17m-4 8 8-10 6 13m256 22 10-17 8 19m-34 5 8-13 9 15m-85 163 11-17 9 17m-9-19 10-15 12 17m-190-88 7-12 8 14" fill="#778466" stroke="#b1b197"/>
<rect width="390" height="382" fill="url(#terrain-region-grain)"/>
<rect width="390" height="105" fill="url(#terrain-region-fog)"/>
<!-- routes -->
</svg>`,kn=(e,t)=>gt(e,t);function An(e,t,n=[`現在`,`比較先`]){return`<table class="nc-prep-table"><thead><tr><th>能力</th><th>${F(n[0])}</th><th>${F(n[1])}</th></tr></thead><tbody>${qe.map(n=>`<tr><th scope="row">${At[n]}</th><td>${kn(n,e[n])}</td><td>${kn(n,t[n])}${t[n]===e[n]?``:` (`+tt(n,t[n]-e[n])+`)`}</td></tr>`).join(``)}</tbody></table>`}function jn(e,t,n,r,i){let a=[...new Set([...Ft[n],...qe])].filter(n=>e[n]!==t[n]),o=i?a.slice(0,i):a;return o.length?`<table class="nc-gear-deltas" aria-label="主な能力差">
    <thead><tr><th scope="col">能力</th><th scope="col">${F(r[0])}</th><th scope="col">${F(r[1])}</th><th scope="col">差</th></tr></thead>
    <tbody>${o.map(n=>{let r=t[n]-e[n],i=r>0?`is-pos`:r<0?`is-neg`:`is-eq`;return`<tr data-gear-stat="${n}">
        <th scope="row">${At[n]}</th>
        <td>${kn(n,e[n])}</td>
        <td>${kn(n,t[n])}</td>
        <td class="${i}" data-gear-delta="${r}">${tt(n,r)}</td>
      </tr>`}).join(``)}</tbody>
  </table>`:`<p class="nc-gear-same-note">能力値に変化はありません。</p>`}function Mn(e){let t=[...new Set([...Ft[e.slot],...qe])].filter(t=>e.stats[t]!==0);return t.length?`<dl class="nc-gear-stat-list">${t.map(t=>`<div><dt>${At[t]}</dt><dd>${kn(t,e.stats[t])}</dd></div>`).join(``)}</dl>`:`<p class="nc-gear-same-note">補正値はありません。</p>`}var Nn=(e,t)=>`${e.toLocaleString(`ja-JP`)} Col / 研究残滓 ${t}`,Pn=({col:e,researchRemnants:t})=>Nn(e,t),Fn=(e,t)=>e.equipmentClass===`WORN`&&t?.equipmentClass===`SHOP`,In=(e,t)=>`<p class="nc-forge-target"><strong>${F(e.name)}</strong> +${e.plusLevel}${t?` → ${Fn(e,t)?F(t.name)+` `:``}+${t.plusLevel}`:``}
    <small>${Rt[e.slot]} · <span class="nc-rarity-text" data-rarity="${e.rarity}">${Ot[e.rarity]}</span></small></p>`;function Ln(e,t){let n=e.inventory.equipment?.items.find(e=>e.id===t.itemId);if(!n)return;let r=ct(e,t),i=Pn(e.inventory.wallet),a=t.kind===`UPGRADE_ITEM`,o,s=!1,c=n.rarity===`FLOOR_UNIQUE`;if(a){let t;try{t=y(e,n)}catch(e){if(Mt(e)!==`EQUIPMENT_MAX_PLUS`)throw e}let r=t?.cost,a=t?.upgraded;s=Fn(n,a),o=In(n,a)+(r&&a?`
      <dl><div><dt>必要な費用</dt><dd data-forge-cost>${Nn(r.col,r.remnants)}</dd></div>
        <div><dt>現在の所持</dt><dd data-forge-balance>${i}</dd></div></dl>
      ${jn(n.stats,a.stats,n.slot,[`現在`,s?`作り直し後`:`強化後`])}
      <details><summary>武具の18能力を比べる</summary>${An(n.stats,a.stats)}</details>`:``)}else{let e=Ye.dismantleValue(n),t=c?`<p class="nc-forge-unique-warn" data-unique-dismantle-warn>警告：これは「${Ot.FLOOR_UNIQUE}」レア度の希少な武具です。分解すると完全に失われ、元に戻せません。本当に「${Ot.FLOOR_UNIQUE}」武具を分解しますか？</p>`:``;o=In(n)+t+`<p>分解すると、この武具は所持品からなくなります。</p>
      <dl><div><dt>レア度</dt><dd><span class="nc-rarity-badge" data-rarity="${n.rarity}">${Ot[n.rarity]}</span></dd></div>
        <div><dt>受け取る資源</dt><dd data-forge-gain>${Nn(e.col,e.remnants)}</dd></div>
        <div><dt>現在の所持</dt><dd data-forge-balance>${i}</dd></div></dl>`}return{title:s?`店売りの武具へ作り直す`:a?`武具を強化`:c?`ユニーク武具を分解`:`武具を分解`,contentHtml:`<div class="nc-forge-sheet">${o}</div>`,footerHtml:`<div class="nc-forge-confirm">${r?`<p id="nc-forge-blocked">${F(r)}</p>`:``}
      <button type="button" data-forge-commit="${t.kind}" ${r?`disabled aria-describedby="nc-forge-blocked"`:``}>
        ${s?`作り直す`:a?`強化する`:c?`ユニーク武具を分解する`:`分解する`}</button>
      <p role="status" data-sheet-busy hidden>保存しています…</p></div>`}}function Rn(e,t,n){let r=t.inventory.equipment,i=e.inventory.equipment.items.find(e=>e.id===n.itemId),a=r.items.find(e=>e.id===i.id),o=e.inventory.wallet,s=t.inventory.wallet,c=Nn(Math.abs(s.col-o.col),Math.abs(s.researchRemnants-o.researchRemnants)),l=Fn(i,a);return{title:l?`店売りの武具へ作り直しました`:a?`強化しました`:`分解しました`,contentHtml:`<div class="nc-forge-sheet" data-forge-result>
      ${In(i,a)}
      ${a?jn(i.stats,a.stats,i.slot,[l?`作り直し前`:`強化前`,l?`作り直し後`:`強化後`]):`<p>この武具を所持品から取り除きました。${Rt[i.slot]}の所持数は ${r.items.filter(e=>e.slot===i.slot).length} 点です。</p>`}
      <dl><div><dt>${a?`支払った費用`:`受け取った資源`}</dt><dd>${c}</dd></div>
        <div><dt>現在の所持</dt><dd data-forge-balance>${Pn(s)}</dd></div></dl>
      </div>`}}function zn(e){return Ue(e)?ue:be(e)?ne:ge(e)?Re:Be(e)?re:ze(e)?le:me(e)?Xe:Pe(e)?te:De(e)?M:P(e)?k:Me(e)?oe:ce}function Bn(e,t,n,r){let i=zn(e.rules.rulesetVersion),a={kind:`UPGRADE_EXECUTION`,rulesetVersion:i},o=xe(e.rules.rulesetVersion)||Ee(e.rules.rulesetVersion,i),s=e.expedition.siteId===`B0`&&!e.campaign?.active,c=!!e.story?.results.NBO_RETURN,l=x(e,e.identity.protagonistId),u=s&&c&&o,d=c?s?o?e.inventory.equipment?`手持ちの武具を使って、装備の変更と鍛冶を始められます。`:`武具を使えるようにして、最初の武具5点を受け取れます。`:`この保存では、先に拠点で冒険の最新版に切り替えてください。`:`縁辺の拠点へ帰還すると、武具の変更と鍛冶を始められます。`:`崩落街道の調査を終えて拠点に帰ると、武具の変更・鍛冶・店が使えるようになります。`;return`<section class="nc-forge" aria-label="武具の案内">
      <h2>${F(n)}</h2>
      <p>現在の武器は深度 ${e.inventory.weapon.depth}。主人公の攻撃 ${l.atk}。</p>
      <p>${d}</p>
      ${u?`<details><summary>引き継ぐ内容を確認</summary>
        <p>切替前の保存を保管し、所持個体・育成・調査の進捗を引き継ぎます。離散していない本人と死霊のHP/SPを上限へ整えます。</p>
        </details>${t(`enable-equipment`,r,a)}`:``}
      </section>`}function Vn(e){return`<div class="nc-gear-modes" role="tablist" aria-label="武具の操作モード">${[[`equip`,`装備`],[`forge`,`鍛冶`],[`shop`,`店`]].map(([t,n])=>`<button type="button" role="tab" data-gear-mode="${t}" aria-selected="${e===t}" class="${e===t?`is-active`:``}">${n}</button>`).join(``)}</div>`}function Hn(e,t,n){let r=e.inventory.equipment,i=(i,a)=>{let o=r.items.find(e=>e.id===r.equipped[i]),s=f(e,i),c=Tt(i),l=t===`equip`&&n===i,u=r.items.filter(e=>e.slot===i).length;return`<button type="button"
      class="nc-silhouette-slot ${a}${s?``:` is-locked`}${l?` is-just-equipped`:``}"
      data-gear-open-slot="${i}"
      data-rarity="${o.rarity}"
      data-slot-locked="${!s}"
      ${l?`data-just-equipped="true"`:``}>
      <span class="nc-slot-head">
        <span class="nc-slot-label">${Rt[i]}</span>
        <span class="nc-slot-count">${u}点</span>
      </span>
      <strong class="nc-slot-item-name">${F(o.name)} <span class="nc-slot-plus">+${o.plusLevel}</span></strong>
      ${l?`<small class="nc-slot-equipped-flash">装着しました</small>`:``}
      ${s?`<small class="nc-slot-rarity-meta" data-rarity="${o.rarity}">${Ot[o.rarity]} · ${qt(o)}</small>`:`<small class="nc-slot-lock-cond">${F(c)}撃破で解放</small>`}
    </button>`};return`<section class="nc-silhouette-stage" aria-label="${t===`forge`?`鍛冶する部位を選ぶ`:`装備スロット`}">
    ${i(`HEAD`,`slot-head`)}
    ${i(`WEAPON`,`slot-weapon`)}
    <div class="nc-silhouette-hero" aria-hidden="true">${xt(e)}</div>
    ${i(`BODY`,`slot-body`)}
    ${i(`ARM`,`slot-arm`)}
    ${i(`ACCESSORY`,`slot-accessory`)}
  </section>`}function Un(e){let t=e.inventory.equipment,n=e.identity.protagonistId,r=d(e,n),i=x(e,n),a=wt(e.rules.rulesetVersion),o=Wt(t.items,t.equipped,e.rules.rulesetVersion),s=[[`HP`,i.maxHp],[`SP`,i.maxSp],[`攻撃`,i.atk],[`防御`,i.def],[`素早さ`,i.agi]];return`<section class="nc-gear-stats-panel" aria-label="${a?`主人公の能力値と発動中の固有特性`:`主人公の能力値`}">
    <dl class="nc-gear-summary-grid">${s.map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join(``)}</dl>
    ${a?`<div class="nc-gear-active-passives" aria-label="発動中の固有特性">
      <h3>発動中の固有特性</h3>
      ${o.length?`<ul>${o.map(e=>`<li data-active-passive="${e}">${F(Kt(e))}</li>`).join(``)}</ul>`:`<p class="nc-gear-empty-passive">発動中の固有特性はありません</p>`}
    </div>`:``}
    <details class="nc-gear-all-stats">
      <summary>${a?`詳細（全能力・装備と特性込み）`:`詳細（全能力・装備込み）`}</summary>
      <dl class="nc-gear-all-stats-grid">${kt.map(({key:e,label:t})=>`<div><dt>${t}</dt><dd>${kn(e,r[e])}</dd></div>`).join(``)}</dl>
    </details>
  </section>`}function Wn(e,t,n){return`<div class="nc-gear-card-list" role="listbox" aria-label="所持武具一覧">${e.map(e=>{let r=e.id===t,i=e.id===n,a=qt(e);return`<button type="button"
      class="nc-gear-card${i?` is-selected`:``}${r?` is-equipped`:``}"
      data-gear-select-item="${F(e.id)}"
      data-rarity="${e.rarity}"
      aria-pressed="${i}">
      <span class="nc-gear-card-top">
        <span class="nc-rarity-badge" data-rarity="${e.rarity}">${Ot[e.rarity]}</span>
        ${r?`<span class="nc-gear-equipped-tag">装着中</span>`:``}
        <span class="nc-gear-growth-tag">${a}</span>
      </span>
      <strong class="nc-gear-card-name">${F(e.name)} <span class="nc-gear-card-plus">+${e.plusLevel}</span></strong>
    </button>`}).join(``)}</div>`}function Gn(e,t,n){let r=e.inventory.equipment,i=fe.includes(t.equipmentSlot)?t.equipmentSlot:`WEAPON`,a=r.items.find(e=>e.id===r.equipped[i]),o=_t(r.items.filter(e=>e.slot===i),a.id),s=o.find(e=>e.id===t.gearSelectedItem)??a,c=m(e),l=Ye.maxPlusFor(s,e.rules.rulesetVersion,c),u=qt(s),d=wt(e.rules.rulesetVersion),p=Gt(r.items,r.equipped,i,s.signaturePassive,e.rules.rulesetVersion),h=f(e,i);return`<section class="nc-gear-slot-view" data-gear-slot="${i}" aria-label="${Rt[i]}の装備選択">
    <div class="nc-gear-slot-header">
      <button type="button" class="nc-gear-back" data-gear-back>シルエットへ戻る</button>
      <h2>${Rt[i]} <small>${o.length}点</small></h2>
    </div>
    ${h?``:`<p class="nc-gear-lock-banner">未解放部位（店の解放条件：${F(Tt(i))}撃破）</p>`}
    ${Wn(o,a.id,s.id)}
    <section class="nc-gear-detail" data-rarity="${s.rarity}" aria-label="選択した武具の詳細">
      <header class="nc-gear-detail-head">
        <h3>${F(s.name)}</h3>
        <div class="nc-gear-detail-badges">
          <span class="nc-rarity-badge" data-rarity="${s.rarity}">${Ot[s.rarity]}</span>
          <span class="nc-gear-growth-tag">${u}</span>
          <span class="nc-gear-plus-tag">強化 +${s.plusLevel} / 上限 +${l}</span>
        </div>
      </header>
      ${s.signaturePassive?`<p class="nc-gear-passive-line${d?``:` is-inactive`}" data-gear-passive="${s.signaturePassive}" data-gear-passive-active="${d}">
        固有特性：<strong>${F(d?Kt(s.signaturePassive):Dt[s.signaturePassive])}</strong>
        ${d?``:`<span class="nc-gear-passive-inactive">（${Ut}）</span>`}
        ${p?`<span class="nc-gear-passive-dup">すでに発動中（重複しない）</span>`:``}
      </p>`:``}
      <div class="nc-gear-detail-block">
        <h4>武具の能力値</h4>
        ${Mn(s)}
      </div>
      <div class="nc-gear-detail-block">
        <h4>装着中との差分</h4>
        ${s.id===a.id?`<p class="nc-gear-same-note">現在装着中の武具です。</p>`:jn(a.stats,s.stats,i,[`装着中`,`選択中`])}
      </div>
      <div class="nc-gear-detail-actions">
        ${s.id===a.id?`<button type="button" class="nc-gear-primary-btn" disabled>装着中</button>`:n(`equip-item`,`装着する`,{kind:`EQUIP_ITEM`,itemId:s.id})}
      </div>
    </section>
  </section>`}function Kn(e,t,n){let r=e.inventory.equipment,i=fe.includes(t.equipmentSlot)?t.equipmentSlot:`WEAPON`,a=r.items.find(e=>e.id===r.equipped[i]),o=_t(r.items.filter(e=>e.slot===i),a.id),s=o.find(e=>e.id===t.gearSelectedItem)??a,c=m(e),l=Ye.maxPlusFor(s,e.rules.rulesetVersion,c),u=qt(s),d=wt(e.rules.rulesetVersion),p=f(e,i),h=s.id===a.id,g,_=!1;try{g=y(e,s)}catch(e){if(Mt(e)===`EQUIPMENT_MAX_PLUS`)_=!0;else throw e}let v=!!(g&&Fn(s,g.upgraded)),b=Ye.dismantleValue(s);return`<section class="nc-gear-slot-view" data-gear-slot="${i}" aria-label="${Rt[i]}の鍛冶">
    <div class="nc-gear-slot-header">
      <button type="button" class="nc-gear-back" data-gear-back>シルエットへ戻る</button>
      <h2>${Rt[i]}の鍛冶 <small>${o.length}点</small></h2>
    </div>
    ${p?``:`<p class="nc-gear-lock-banner">未解放部位（店の解放条件：${F(Tt(i))}撃破）</p>`}
    ${Wn(o,a.id,s.id)}
    <section class="nc-gear-detail nc-forge-detail" data-rarity="${s.rarity}" aria-label="鍛冶の詳細">
      <header class="nc-gear-detail-head">
        <h3>${F(s.name)}</h3>
        <div class="nc-gear-detail-badges">
          <span class="nc-rarity-badge" data-rarity="${s.rarity}">${Ot[s.rarity]}</span>
          <span class="nc-gear-growth-tag">${u}</span>
          <span class="nc-gear-plus-tag">強化 +${s.plusLevel} / 上限 +${l}</span>
        </div>
      </header>
      ${s.signaturePassive?`<p class="nc-gear-passive-line${d?``:` is-inactive`}" data-gear-passive="${s.signaturePassive}" data-gear-passive-active="${d}">
        固有特性：<strong>${F(d?Kt(s.signaturePassive):Dt[s.signaturePassive])}</strong>
        ${d?``:`<span class="nc-gear-passive-inactive">（${Ut}）</span>`}
      </p>`:``}
      ${_?`
        <div class="nc-gear-detail-block nc-forge-cap-box">
          <p class="nc-gear-cap-reason" data-forge-cap-reason>この地域では上限です（+${s.plusLevel} / 上限 +${l}）。</p>
          <button type="button" class="nc-gear-primary-btn" disabled>強化する</button>
        </div>
      `:g?`
        <div class="nc-gear-detail-block">
          <h4>${v?`店売りの武具へ作り直す`:`強化（+${s.plusLevel} → +${g.cost.nextPlusLevel}）`}</h4>
          ${v?`<p class="nc-forge-rebuild-target" data-forge-rebuild-target>作り直し先：<strong>${F(g.upgraded.name)} +${g.upgraded.plusLevel}</strong></p>`:``}
          <dl class="nc-forge-cost-list">
            <div><dt>1回の費用</dt><dd data-forge-cost>${Nn(g.cost.col,g.cost.remnants)}</dd></div>
            <div><dt>現在の所持</dt><dd data-forge-balance>${Pn(e.inventory.wallet)}</dd></div>
          </dl>
          ${jn(s.stats,g.upgraded.stats,i,[`現在`,v?`作り直し後`:`強化後`])}
          <div class="nc-gear-detail-actions">
            ${v?`<button type="button" class="nc-gear-primary-btn" data-forge-action="UPGRADE_ITEM" data-forge-item="${F(s.id)}">作り直す</button>`:n(`forge-upgrade`,`強化する（+${g.cost.nextPlusLevel}）`,{kind:`UPGRADE_ITEM`,itemId:s.id})}
          </div>
        </div>
      `:``}
      <div class="nc-gear-detail-block nc-forge-dismantle-box">
        <h4>分解</h4>
        <p class="nc-forge-dismantle-gain">分解で獲得：${Nn(b.col,b.remnants)}</p>
        ${h?`<button type="button" class="nc-gear-dismantle-btn" disabled>分解する</button><small class="nc-gear-dismantle-note">装着中の武具は分解できません。</small>`:`<button type="button" class="nc-gear-dismantle-btn" data-forge-action="DISMANTLE_ITEM" data-forge-item="${F(s.id)}">分解する</button>`}
      </div>
    </section>
  </section>`}function qn(e,t,n){if(!Ue(e.rules.rulesetVersion))return`<section class="nc-gear-shop-notice" aria-label="武具店"><p>この保存の実行版では店を利用できません。</p></section>`;if(e.expedition.siteId!==`B0`||e.campaign?.active)return`<section class="nc-gear-shop-notice" aria-label="武具店"><p>縁辺の拠点へ帰還すると、店で通常品を購入できます。</p></section>`;let r=e.inventory.equipment,i=fe.includes(t.shopSlot)?t.shopSlot:`WEAPON`,a=m(e),o=f(e,i),s=Tt(i),c=r.items.length>=Je.maxInventoryItems,l=t.lastBoughtItemId?r.items.find(e=>e.id===t.lastBoughtItemId):void 0,u=`<div class="nc-gear-wallet-bar" data-shop-wallet>
    <span>所持 <strong>${e.inventory.wallet.col.toLocaleString(`ja-JP`)} Col</strong></span>
    <span>所持品 <strong>${r.items.length} / ${Je.maxInventoryItems}</strong> 枠</span>
  </div>`,d=l?`<div class="nc-shop-bought-banner" data-shop-bought>
    <p>「${F(l.name)}」を購入し、所持品に入れました。</p>
    <button type="button" class="nc-shop-equip-shortcut" data-gear-goto-equip="${F(l.id)}" data-gear-goto-slot="${l.slot}">装着する</button>
  </div>`:``,p=fe.map(t=>{let n=f(e,t);return`<button type="button"
      class="nc-shop-slot-btn${n?``:` is-locked`}"
      data-shop-slot="${t}"
      aria-pressed="${t===i}"
      data-shop-locked="${!n}">
      <span>${Rt[t]}</span>
      ${n?``:`<small>未解放</small>`}
    </button>`}).join(``),h=Ce.map(t=>{let r=_(e,i,t),o=qt({archetype:t,rarity:`COMMON`}),s=Ye.maxPlusFor({archetype:t,rarity:`COMMON`},e.rules.rulesetVersion,a),c=Ft[i].filter(e=>r.item.stats[e]!==0).slice(0,4).map(e=>`<span><small>${At[e]}</small> ${kn(e,r.item.stats[e])}</span>`).join(``);return`<article class="nc-shop-archetype-card${r.unlocked?``:` is-locked`}" data-rarity="COMMON" data-shop-archetype="${t}">
      <header class="nc-shop-card-head">
        <div>
          <h3>${F(r.item.name)}</h3>
          <div class="nc-gear-detail-badges">
            <span class="nc-rarity-badge" data-rarity="COMMON">${Ot.COMMON}</span>
            <span class="nc-gear-growth-tag">${o}</span>
            <span class="nc-gear-plus-tag">上限 +${s}</span>
          </div>
        </div>
        <strong class="nc-shop-card-price" data-shop-price>${r.price.toLocaleString(`ja-JP`)} Col</strong>
      </header>
      <div class="nc-shop-card-stats" aria-label="基礎能力の目安">${c}</div>
      <div class="nc-shop-card-action">
        ${n(`buy-item-`+t,`購入する（${r.price} Col）`,{kind:`BUY_ITEM`,slot:i,archetype:t})}
      </div>
    </article>`}).join(``);return`<section class="nc-gear-shop" aria-label="武具店">
    ${u}
    ${d}
    <div class="nc-forge-slots nc-shop-slots" role="group" aria-label="購入する部位">${p}</div>
    ${o?``:`<p class="nc-shop-locked-note" data-shop-unlock-note>未解放：${F(s)}を倒すと「${Rt[i]}」を購入できます。</p>`}
    ${c?`<p class="nc-shop-locked-note" data-shop-full-note>所持品が上限（${Je.maxInventoryItems}枠）に達しています。鍛冶で分解して空きを作ってください。</p>`:``}
    <div class="nc-shop-archetype-list">${h}</div>
  </section>`}function Jn(e,t,n,r){if(!pe(e.rules.rulesetVersion)||!e.inventory.equipment)return Bn(e,n,`武具の解放`,Ue(e.rules.rulesetVersion)?`武具・鍛冶・店を始める`:`装備・鍛冶を始める`);let i=t.gearMode===`forge`||t.gearMode===`shop`?t.gearMode:`equip`,a=t.gearView===`slot`?`slot`:`silhouette`,o=e.inventory.equipment,s;if(i===`shop`)s=qn(e,t,n);else if(i===`forge`){let r=`<div class="nc-gear-wallet-bar" data-forge-wallet>
      <span>所持 <strong>${Pn(e.inventory.wallet)}</strong></span>
      <span>所持品 <strong>${o.items.length} / ${Je.maxInventoryItems}</strong> 枠</span>
    </div>`;s=a===`slot`?r+Kn(e,t,n):r+`<p class="nc-gear-mode-hint">強化・分解する部位を選んでください。</p>`+Hn(e,`forge`)}else s=a===`slot`?Gn(e,t,n):Hn(e,`equip`,r)+Un(e);return`<section class="nc-forge nc-gear-screen" data-gear-screen-mode="${i}" data-gear-screen-view="${a}" aria-label="武具">
    ${Vn(i)}
    ${s}
  </section>`}var Yn=e=>e>0?`+`+e:String(e),Xn=e=>pe(e.rules.rulesetVersion)&&!!e.inventory.equipment;function Zn(e){let{hero:t,necromancy:n,highestSafeDepth:r}=e.progression,i=e.identity.protagonistId,a={...e,progression:{...e.progression,hero:{level:1,xp:0}}},o=Xn(e)?[d(a,i),d(e,i)]:void 0,[s,c]=o?o.map(({maxHp:e,patk:t,pdef:n,agi:r})=>({maxHp:e,atk:t,def:n,agi:r})):[x(a,i),x(e,i)],l=N.levelCap(r),u=(e,t)=>`<div><dt>${e}</dt><dd>Lv.${t.level} · ${t.level>=l?`現在の成長上限`:`${t.xp} / ${O.requiredXp(t.level)} XP`}</dd></div>`,f=[[`maxHp`,`HP上限`],[`atk`,o?`物理攻撃`:`攻撃`],[`def`,o?`物理防御`:`防御`],[`agi`,`素早さ`]];return`<section class="nc-growth" aria-label="勇者と死霊術の成長">
    <h2>${F(e.identity.name)}の成長</h2>
    <dl class="nc-growth-tracks">${u(`勇者`,t)}${u(`死霊術`,n)}</dl>
    <h3>勇者の成長で伸びた能力</h3>
    <p>同じ装備と死霊術で、勇者Lv.1のときと比べています。</p>
    <table class="nc-growth-table" aria-label="勇者レベルによる能力差">
      <thead><tr><th scope="col">本人の能力</th><th scope="col">Lv.1</th><th scope="col">現在</th><th scope="col">差</th></tr></thead>
      <tbody>${f.map(([e,t])=>`<tr data-hero-growth-stat="${e}"><th scope="row">${t}</th>
        <td data-base>${s[e]}</td><td data-current>${c[e]}</td><td data-delta="${c[e]-s[e]}">${Yn(c[e]-s[e])}</td></tr>`).join(``)}</tbody>
    </table>
    ${o?`<details><summary>本人の18能力を比べる</summary>${An(...o,[`勇者Lv.1`,`現在`])}</details>`:``}
    <div class="nc-growth-links">
      <button type="button" data-tab="prep" data-prep-category="training">技と訓練</button>
      ${Xn(e)?`<button type="button" data-tab="prep" data-prep-category="link">死霊の連結を確認</button>`:`<p>武具が使えるようになると、死霊術の連結を配分できます。</p>`}
    </div>
  </section>`}function Qn(e,t,n){let r=e.progression.necromancy.level,i=Ye.availableLinkPoints(r),a=e.progression.linkAllocation??Ye.defaultLinkAllocation(r),o=Math.floor(i*.2),s=Math.floor(i*.4),c={current:{label:`現在の配分`,points:a},balanced:{label:`均等`,points:Ye.defaultLinkAllocation(r)},assault:{label:`攻撃重視`,points:{hpPoints:o,atkPoints:i-2*o,defPoints:o}},guardian:{label:`防御重視`,points:{hpPoints:s,atkPoints:o,defPoints:i-s-o}},vitality:{label:`HP重視`,points:{hpPoints:i-2*o,atkPoints:o,defPoints:o}}},l=Object.entries(c).map(([e,{label:t}])=>[e,t]),u=Lt(l,t.linkPreset),f=c[u].points,p=f.hpPoints!==a.hpPoints||f.atkPoints!==a.atkPoints||f.defPoints!==a.defPoints,m=e.identity.protagonistId,h=d(e,m),g=p?d({...e,progression:{...e.progression,linkAllocation:f}},m):h,_=t=>e.actors.undeadById[t].dispersedExpeditionId===null?e.ownership.deployedIds.includes(t)?`出撃中`:`待機中`:`離散中`,v=e.ownership.ownedIds.map(t=>[t,`${e.actors.undeadById[t].name} ${it(e,t)} · ${_(t)}`]),y=Lt(v,t.linkIndividual??e.ownership.deployedIds[0]),b=e.actors.undeadById[y],x=[[`maxHp`,`HP上限`,`linkHpBps`,`hpPoints`],[`atk`,`攻撃`,`linkAtkBps`,`atkPoints`],[`def`,`防御`,`linkDefBps`,`defPoints`]],S=(e,t)=>(t>0?`+`:``)+kn(e,t),C=`<p>死霊を獲得すると、個体ごとの変化をここで確認できます。</p>`;if(b){let e=[b.origin.speciesId,b.growth.level,r],t=Ye.undeadStats18(...e,h),n=p?Ye.undeadStats18(...e,g):t;C=`<p>${_(y)} · Lv.${b.growth.level} · ${b.growth.xp} XP</p>
      <table class="nc-growth-table" aria-label="死霊の連結による能力差">
        <thead><tr><th scope="col">能力</th><th scope="col">基礎</th><th scope="col">現在</th><th scope="col">配分後</th><th scope="col">差</th></tr></thead>
        <tbody>${x.map(([e,r])=>`<tr data-link-stat="${e}"><th scope="row">${r}</th><td data-base>${t.base[e]}</td>
          <td><span data-current>${t.effective[e]}</span><small data-current-bonus>(${Yn(t.effective[e]-t.base[e])})</small></td>
          <td><span data-candidate>${n.effective[e]}</span><small data-candidate-bonus>(${Yn(n.effective[e]-n.base[e])})</small></td>
          <td data-delta="${n.effective[e]-t.effective[e]}">${Yn(n.effective[e]-t.effective[e])}</td></tr>`).join(``)}</tbody>
      </table><p class="nc-growth-caption">括弧内は基礎からの上昇</p>`}return`<section class="nc-growth nc-link-growth" aria-label="死霊術の連結配分">
    <div class="nc-link-head"><h2>死霊術の連結配分</h2><p>Lv.${r} · 配分枠 ${i}点</p></div>
    <div class="nc-link-tools">
      <label class="nc-growth-choice">配分方針${L(`linkPreset`,`配分方針`,l,u)}</label>
      ${b?`<label class="nc-growth-choice">確認する死霊${L(`linkIndividual`,`確認する死霊`,v,y)}</label>`:``}
    </div>
    ${C}
    ${n(`allocate-link`,`配分を確定する`,{kind:`ALLOCATE_LINK_POINTS`,...f},i?p?void 0:`現在と同じ配分です。`:`死霊術が成長すると配分できます。`)}
    <details><summary>配分の点数と連結率</summary>
      <table class="nc-growth-table" aria-label="点数と連結率">
        <thead><tr><th scope="col">能力</th><th scope="col">現在</th><th scope="col">配分後</th></tr></thead>
        <tbody>${x.map(([,e,t,n])=>`<tr data-link-rate="${t}"><th scope="row">${e}</th><td data-current-rate="${h[t]}">${a[n]}点 · ${S(t,h[t])}</td>
          <td data-candidate-rate="${g[t]}">${f[n]}点 · ${S(t,g[t])}</td></tr>`).join(``)}</tbody>
      </table>
      <p>連結率は装備の補正を含みます。種と個体育成で決まる基礎値に一度だけかかり、配分は所持しているすべての死霊に反映されます。</p>
    </details>
  </section>`}function $n(e,t){if(!e.ownership.ownedIds.includes(t))return;let n=e.ownership.deployedIds;return{kind:`PREPARE`,core:e.progression.core,deployedIds:n.includes(t)?n.filter(e=>e!==t):[...n,t]}}function er(e,t,n){let r={...N.snapshot().tuning.party,deployed:p(e)},{ownedIds:i,deployedIds:a}=e.ownership,o=e.actors.undeadById,s=Object.fromEntries(i.map(e=>[e,o[e].dispersedExpeditionId===null?a.includes(e)?`DEPLOYED`:`RESERVE`:`DISPERSED`])),c=t=>it(e,t),l=[[`all`,`すべて`,i],[`deployed`,`出撃枠`,a],[`reserve`,`待機中`,i.filter(e=>s[e]===`RESERVE`)],[`dispersed`,`離散中`,i.filter(e=>s[e]===`DISPERSED`)]],[u,,f]=l.find(([e])=>e===t.rosterCategory)??l[0],m=l.map(([e,t,n])=>[e,`${t}（${n.length}）`]),h=Math.max(1,Math.ceil(f.length/3)),g=Math.max(0,Math.min(h-1,Number(t.rosterPage)||0)),_=f.slice(g*3,(g+1)*3),v=_.includes(t.rosterId)?t.rosterId:_[0],y=v?o[v]:void 0,b={all:`所持している死霊はまだいません。`,deployed:`主人公のみで出撃します。`,reserve:`出撃枠に加えられる待機中の死霊はいません。`,dispersed:`離散中の死霊はいません。`}[u],S=``;if(y){let r=`policy-`+v,l=Lt(Object.entries(jt),t[r]??y.policy),u=[[``,`比較なし`],...i.filter(e=>e!==v).map(e=>[e,o[e].name+` `+c(e)])],f=Lt(u,t[`compare-`+v]),p=pe(e.rules.rulesetVersion)?Ye.undeadStats18(y.origin.speciesId,y.growth.level,e.progression.necromancy.level,d(e,e.identity.protagonistId)):N.undeadStats(y.origin.speciesId,y.growth.level,e.progression.necromancy.level),m=x(e,v),h=e.inventory.resourcesByOwner[v],g=t=>{let n=x(e,t),r=e.inventory.resourcesByOwner[t];return`<tr><th scope="row">${F(o[t].name)} ${c(t)}</th><td>${r.hp}/${n.maxHp}</td><td>${n.atk}</td><td>${n.def}</td><td>${n.agi}</td></tr>`};S=`<section class="nc-roster-detail" id="nc-roster-individual" aria-label="選択した個体">
      <div class="nc-roster-detail-header"><h3 tabindex="-1">${F(y.name)} <small>${c(v)}</small></h3>
        <button type="button" data-roster-back>一覧へ戻る</button></div>
      <p><b data-roster-detail-state="${s[v]}">${nt[s[v]]}</b> · Lv.${y.growth.level} · HP ${h.hp}/${m.maxHp} · SP ${h.sp}/${m.maxSp}</p>
      ${s[v]===`DISPERSED`?`<section class="nc-roster-reconstruct" aria-label="離散した個体の再構成">
        <p>安全点で同じ核から体を戻します。費用はかかりません。レベル・経験値・方針を引き継ぎます。${a.includes(v)?`出撃枠に入っています。`:`再構成すると出撃枠へ加えられます。`}</p>
        ${n(`reconstruct`,`同じ核から再構成する`,{kind:`RECONSTRUCT`,individualId:v})}</section>`:``}
      <p>固有技　${F(Ht(N.species(y.origin.speciesId).abilityId))}</p>
      <label class="nc-roster-field">個体の方針
        ${L(r,`個体の方針`,Object.entries(jt),l)}</label>
      <small class="nc-roster-policy">現在の方針　${F(jt[y.policy])}。方針に合う有効な行動がない場合は通常攻撃などを使います。</small>
      ${n(`policy`,`選んだ方針を確定する`,{kind:`PREPARE_TACTICS`,loadout:e.progression.training.loadout,policies:{[v]:l}},l===y.policy?`別の方針を選ぶと確定できます。`:void 0)}
      <details><summary>種・個体育成・連結の内訳</summary><p>個体 Lv.${y.growth.level} / 経験値 ${y.growth.xp}。術者の死霊術 Lv.${e.progression.necromancy.level}。</p>
        <p>種と個体育成の基礎　HP ${p.base.maxHp} / 攻撃 ${p.base.atk} / 防御 ${p.base.def}。</p>
        <p>連結後の実効　HP ${p.effective.maxHp} / 攻撃 ${p.effective.atk} / 防御 ${p.effective.def}。連結は基礎へ一度だけ作用します。</p>
        ${Xn(e)?`<button type="button" data-tab="prep" data-prep-category="link" data-link-member="${F(v)}">この個体で配分を比べる</button>`:``}
        ${n(`catch-up`,`追いつき育成を確認・確定する`,{kind:`CATCH_UP`,individualId:v},y.growth.level>=je.catchUpLevel(e.progression.highestSafeDepth)?`追いつき水準に到達済みです。`:void 0)}</details>
      <label class="nc-roster-field">比較対象${L(`compare-`+v,`比較対象`,u,f)}</label>
      ${f?`<table class="nc-prep-table"><thead><tr><th>個体</th><th>HP</th><th>攻撃</th><th>防御</th><th>速度</th></tr></thead><tbody>`+g(v)+g(f)+`</tbody></table>`:``}</section>`}return rt.render({count:i.length,max:r.owned,deployed:a.length,limit:r.deployed,page:g,pages:h,emptyText:b,slots:Array.from({length:r.deployed},(e,t)=>{let n=a[t],r=o[n];return r?{id:n,name:r.name,number:c(n),dispersed:s[n]===`DISPERSED`}:null}),filtersHtml:`<div class="nc-roster-filter">${L(`rosterCategory`,`一覧のカテゴリ`,m,u)}</div>`,cards:_.map(t=>{let n=o[t];return{id:t,number:c(t),name:n.name,species:N.species(n.origin.speciesId).skeletonDefinition.nameJa,speciesId:n.origin.speciesId,level:n.growth.level,policy:jt[n.policy],selected:v===t,state:s[t],deployed:a.includes(t),reason:ct(e,$n(e,t))}}),detailHtml:S})}function tr(e,t=!1){return`<div class="nc-story-line" data-story-role="${F(e.role)}"${t?` data-current-story-line`:``}>
    ${e.speaker?`<strong>${F(e.speaker)}</strong>`:``}
    <p>${F(e.text)}</p>
  </div>`}function nr(e,t,n){let r=e.pages.filter(e=>e.seen&&e.pageIndex<=t);return`<section class="nc-story-conversation" aria-label="${F(e.title)}">
    ${n?`<div class="nc-story-art" aria-hidden="true">${n}</div>`:``}
    <div class="nc-story-lines">${r.map(e=>tr(e,e.pageIndex===t)).join(``)}</div>
  </section>`}function rr(e){return e.read?`<details class="nc-story-transcript" data-story-transcript>
    <summary>記録を読み返す</summary>
    <div class="nc-story-lines">${e.pages.map(e=>tr(e)).join(``)}</div>
  </details>`:``}var ir=de.snapshot().movementTicks,ar={VICTORY:`回収場の護衛戦に勝利して帰還`,RETREAT:`回収場から撤退して帰還`,PASSAGE_BLOCKED:`脇道が塞がっていたため帰還`,PROVISIONS_UNAVAILABLE:`準備の予算が足りず出発を見送り`},or={MANUAL:`手動で中断中`,READING:`会話を表示中`,INPUT_WAIT:`主人公の手番を待っています`};function sr(e,t){if(!e.world)return``;let n=(t===`hub`||t===`prep`)&&s(e).reportAvailable;return`<button type="button" class="nc-world-entry" data-open-world="${t}" aria-haspopup="dialog">
    ${e.world.contact?`補給隊・世界時間`:t===`field`?`補給隊`:`補給隊・世界時間`}${n?`<small data-supply-notice>補給隊の報告が届きました。</small>`:``}</button>`}function cr(e,t){let n=[],r=t.contact;return e.ownership.opportunities.some(e=>e.choice===null)||(t.reportAvailable&&n.push({id:`report`,label:`届いた報告を読む`,operation:{kind:`WORLD_OBSERVE_SUPPLY`}}),r?.canTalk&&n.push({id:`talk`,label:`回収場の様子を聞く`,operation:{kind:`WORLD_CONTACT_SUPPLY`}}),i(e)&&n.push({id:`salvage`,label:`共有の回収場へ向かう`,operation:{kind:`WORLD_CLAIM_SALVAGE`},confirmation:{heading:`共有の回収場`,conditions:`寄り道して物資を探します。補給隊が先に到着すると、物資を受け取れないことがあります。`,label:`回収場へ向かう`}})),n}function lr(e,t){let n=[],r=t.contact;if(e.ownership.opportunities.some(e=>e.choice===null))return n;if(r?.shop){let{price:t,stock:i}=r.shop;n.push({id:`buy`,label:`携行薬を1個買う（${t} Col）`,operation:{kind:`WORLD_BUY_MEDICINE`},confirmation:{heading:`携行薬を1個買う`,conditions:`価格 ${t} Col / 在庫 ${i}個。所持金 ${e.inventory.wallet.col} Col。`,label:`1個買う`}})}return n}function ur(e,t){let n=[],r=t.contact;if(e.ownership.opportunities.some(e=>e.choice===null))return n;if(r&&!I(e)){let{hp:t}=e.inventory.resourcesByOwner[e.identity.protagonistId];n.push({id:`use`,label:`携行薬を使う`,operation:{kind:`WORLD_USE_MEDICINE`},confirmation:{heading:`携行薬で手当て`,conditions:`主人公のHP ${t} → ${t+r.treatment}。携行薬 ${r.medicine} → ${Math.max(0,r.medicine-1)}個。`,label:`1個使う`}})}return e.expedition.location===`SAFE`&&n.push({id:`wait`,label:`安全点で待つ`,operation:{kind:`WORLD_WAIT`,ticks:ir},confirmation:{heading:`安全点で待つ`,conditions:`待っている間、補給隊の仕事も進みます。`,label:`${ir} tick待つ`}}),n}function dr(e){return e===`report`?`補給隊の報告`:e===`shop`?`薬売り場`:`補給隊・世界時間`}function fr(e,t,n=``,r=`summary`){let i=s(e),a=(r===`report`?cr(e,i):r===`shop`?lr(e,i):ur(e,i)).map(t=>({...t,...pt(e,t.operation)})),o=a.find(e=>e.id===t),c=new Map,l=(e,t)=>(e.reason||c.set(e.id,e.operation),`<button class="nc-world-confirm" type="button" data-world-commit="${e.id}"${e.reason?` disabled`:``}>${F(t)}</button>`);if(o?.confirmation){let{heading:e,conditions:t,label:n}=o.confirmation;return{confirmed:c,html:`<section class="nc-world-panel" data-world-confirmation data-world-mode="${r}">
        <h3>${F(e)}</h3>
        <p>${F(t)}</p>
        ${o.ticks===null?``:`<p>世界時間 ${i.tick} → ${i.tick+o.ticks} tick</p>`}
        ${o.reason?`<p>${F(o.reason)}</p>`:``}
        <div class="nc-world-confirm-actions"><button type="button" data-world-back="${o.id}">戻る</button>${l(o,n)}</div>
      </section>`}}let u=i.contact,d=I(e),f=u?.report??i.report,p=u?.fieldReport,m=i.optional,h=a.map(e=>e.confirmation?`<div><button type="button" data-world-choice="${e.id}"${e.reason?` disabled`:``}>${F(e.label)}</button>
        ${e.reason?`<small>${F(e.reason)}</small>`:``}</div>`:`<div>${l(e,e.label)}${e.reason?`<small>${F(e.reason)}</small>`:``}</div>`).join(``);return r===`shop`?{confirmed:c,html:`<section class="nc-world-panel" data-world-shop data-world-mode="shop">
        ${n?`<p class="nc-world-result" role="status">${F(n)}</p>`:``}
        <div class="nc-world-facts">
          <p><strong>所持金</strong> ${e.inventory.wallet.col.toLocaleString(`ja-JP`)} Col</p>
          ${u?`<p><strong>携行薬</strong> ${u.medicine}個</p>`:``}
        </div>
        ${u?.shop?`<p><strong>拠点の薬売り場</strong> 在庫 ${u.shop.stock}個 / 1個 ${u.shop.price} Col</p>
             <p>携行薬は探索中、戦闘の合間に主人公のHPを手当てする道具です。</p>`:`<p>現在利用できる薬売り場はありません。補給隊の報告を確認すると拠点で取引できます。</p>`}
        <div class="nc-world-actions">${h}</div>
      </section>`}:r===`report`?{confirmed:c,html:`<section class="nc-world-panel" data-world-report data-world-mode="report">
        ${n?`<p class="nc-world-result" role="status">${F(n)}</p>`:``}
        <div class="nc-world-facts">
          <p><strong>世界時間</strong> ${i.tick} tick</p>
        </div>
        ${i.reportAvailable?`<p class="nc-world-result">補給隊から新しい報告が届いています。</p>`:``}
        ${f?`<p><strong>拠点で確認した報告</strong><br>${F(ar[String(f.outcome)]??`補給隊の報告`)} / 確認 ${f.observedAtTick} tick</p>`:`<p>まだ確認済みの報告はありません。</p>`}
        ${!d&&p?`<p><strong>現地で聞いた話</strong><br>${p.recovered?`回収は補給隊が済ませました。`:p.passage===`BLOCKED`?`脇道は塞がっているそうです。`:`回収場までの脇道が見つかったそうです。`} / 確認 ${p.observedAtTick} tick</p>`:``}
        ${m?`<p data-salvage-result><strong>共有の回収場</strong><br>${m.status===`WON`?`物資 ${m.quantity}個を確保しました。`:m.status===`EXPIRED`?`回収期限が過ぎました。`:`物資は先に回収されていました。`}</p>`:``}
        <div class="nc-world-actions">${h}</div>
        <details class="nc-world-help"><summary>補給隊について</summary>
          <p>護衛と荷役が脇道を調べ、持ち帰った物資を拠点の在庫に加えます。${u?`遠征中に行き会ったときは、その場で話を聞けます。`:``}</p>
        </details>
      </section>`}:{confirmed:c,html:`<section class="nc-world-panel" data-world-summary data-world-mode="summary">
      ${n?`<p class="nc-world-result" role="status">${F(n)}</p>`:``}
      <div class="nc-world-facts">
        <p><strong>世界時間</strong> ${i.tick} tick</p>
        ${u?`<p><strong>携行薬</strong> ${u.medicine}個</p>`:``}
      </div>
      <p>${F(i.pauseReasons.map(e=>or[e]).join(`・`)||`移動や待機を確定すると時間が進みます。`)}</p>
      <div class="nc-world-actions">
        <div><button type="button" data-world-view="report">補給隊の報告を見る${i.reportAvailable?`（新着あり）`:``}</button></div>
        ${u?.shop?`<div><button type="button" data-world-view="shop">薬売り場を開く（在庫 ${u.shop.stock}個）</button></div>`:``}
        ${h}
      </div>
    </section>`}}var pr={UNKNOWN:`未確認`,ENTRY:`入口`,BATTLE:`戦闘`,REFUGE:`安全点`,EXIT:`帰還`,TALK:`会話`,RECORD:`調査`,SUPPLIES:`アイテム`,RESCUE:`救援戦`,RECOVERY:`回復`,QUIET:`何もなし`},mr={MEDICINE:`携行薬`,REMNANT:`研究残滓`},hr=[{direction:`左`,hint:`荷の匂いと下り坂の風。物資を拾って戻れそうだ。`},{direction:`中央`,hint:`静かな腰掛けと薬箱の気配。一息ついて奥を見据えられる。`},{direction:`右`,hint:`濃い怨気と施錠扉。もう一戦の先に見返りがありそうだ。`}],gr=[{direction:`左・表`,hint:`風の抜ける踊り場と表階段。手当てしながら銘板・三へ向かえる。`},{direction:`右・裏`,hint:`表門で得た鍵で開く裏口。怨霊の先で銘板・二と納骨堂へ続く。`}];function _r(e,t,n,r,i){let a=new Map(e.tiles.map(e=>[e.id,e])),o=Math.max(...e.tiles.map(e=>e.row)),s=o<=5?290:o===6?356:54+o*46,c=e=>o<=3?244-e*66:o<=5?263-e*47:o===6?326-e*48:s-26-e*46,l=e.areaId===`OLD_SLUICE`,u=e.areaId===`OLD_TOWN_GUARDHOUSE`,d=e.areaId===`BELL_TOWER_RUINS`,f=e.areaId===`COLLAPSED_BARRACKS`,p=e.areaId===`INNER_OSSUARY`,m=e.areaId===`EXECUTION_HALL`,h=e=>d||f||p||m?Math.max(15,Math.min(85,e)):e,g=Math.max(0,e.requiredClues-e.clues.length),_=e.tiles.filter(e=>e.compact).length>4,v=e.tiles.flatMap(t=>t.next.map(n=>{let r=a.get(n),i=e.path.indexOf(t.id);return`<line data-path="${i>=0&&e.path[i+1]===n?`visited`:t.id===e.current&&e.next.includes(n)?`open`:r.locked?`locked`:t.status===`bypassed`||t.status===`visited`?`bypassed`:`future`}" x1="${h(t.x)}" y1="${c(t.row)}" x2="${h(r.x)}" y2="${c(r.row)}"></line>`})).join(``),y=e.tiles.map(t=>{let r=t.status===`open`,i=r?`button`:`div`,a=t.kind===`UNKNOWN`,o=t.request?`request`:t.id===`deepest`||t.id===`sluice_boss`||t.id===`guardhouse_boss`||t.id===`c_boss`||t.id===`barracks_boss`||t.id===`ossuary_boss`||t.id===`execution_boss`?`boss`:``,s=a&&(o===`request`&&e.path.length===1||o===`boss`&&!!e.clue&&e.unlocked),l=t.pickupItem?mr[t.pickupItem]:``,u=l||(t.id===`execution_boss`&&t.kind===`BATTLE`?`地域ボス戦`:t.id===`c_boss`&&t.kind===`BATTLE`?`中ボス戦`:(t.id===`sluice_boss`||t.id===`guardhouse_boss`||t.id===`barracks_boss`||t.id===`ossuary_boss`)&&t.kind===`BATTLE`?`ボス戦`:pr[t.kind]),d=r&&t.next.length>1,f=t.status===`current`?`現在地 · `+u:t.request?`依頼 · `+u:u+(t.clueKnown?` · 発見済`:d?` · 分岐`:``),p=_&&t.compact&&t.status!==`current`?u:f,m=t.locked?t.id===`c_boss`?`・未開放（鐘の銘板 ${e.clues.length} / ${e.requiredClues}、残り${g}枚）`:t.id===`barracks_boss`||t.id===`ossuary_boss`?`・未開放（手掛かり ${e.clues.length} / ${e.requiredClues}、残り${g}件）`:t.id===`execution_boss`?`・施錠中（執行殿の通行鍵が必要）`:`・施錠中（裏口の鍵が必要）`:``,v=(t.explored?`再調査の区画`:`未開拓の区画`)+(o===`request`?`・依頼`:o===`boss`?`・最奥`:``)+m+`、${t.row+1}段目の左から${e.tiles.filter(e=>e.row===t.row&&e.x<t.x).length+1}番`,y=a?v:`${t.label}、${l?`アイテム・`:``}${f}${m}`,b=r?` type="button" data-route-choice="board-${t.id}"${n?` disabled`:``}`:``,x=r?` aria-label="${F(y)}"`:a?` role="img" aria-label="${F(y)}"`:``;return`<${i} class="nc-district-tile" data-district-tile="${t.id}" data-state="${t.status}" data-event-kind="${t.kind}"
        style="--tile-x:${h(t.x)}%;--tile-y:${c(t.row)}px" data-explored="${t.explored}"${t.locked?` data-district-locked="true"`:``}${o?` data-district-special="${o}"`:``}${s?` data-discovery-pulse`:``}${t.request?` data-district-request`:``}${t.compact?` data-district-compact`:``}${t.status===`current`?` aria-current="location"`:``}${b}${x}>${a?`<span class="nc-district-question" aria-hidden="true">?</span>`:`<strong>${F(t.label)}</strong><small>${F(p)}</small>`}</${i}>`}).join(``),b=e.current&&a.get(e.current),x=`growthGate`in e?e.growthGate:void 0,S=m?e.cleared?`執行の間を突破`:e.keys.includes(`EXECUTION_HALL_SEAL`)?`執行殿開放 · 通行鍵あり`:`封印台で通行鍵を得る`:p?e.cleared?`王都内郭の納骨路を突破`:e.unlocked?`最奥開放 · 手掛かり ${e.clues.length} / ${e.requiredClues}`:`最奥への手掛かり ${e.clues.length} / ${e.requiredClues}（残り ${g}）`:f?e.cleared?`崩れた兵舎を突破`:e.unlocked?`最奥開放 · 手掛かり ${e.clues.length} / ${e.requiredClues}`:`最奥への手掛かり ${e.clues.length} / ${e.requiredClues}（残り ${g}）`:d?e.cleared?`鐘楼跡（仮）を突破`:e.unlocked?`頂上開放 · 銘板 ${e.clues.length} / ${e.requiredClues}`:`鐘の銘板 ${e.clues.length} / ${e.requiredClues}（残り ${g}）`:u?e.cleared?`旧市街の番所（仮）を突破`:`戦ったあとで進路を選ぶ`:l?e.cleared?`旧水門跡を突破`:`手前で回収 · 奥へ挑戦`:e.cleared?`崩落街道を突破`:e.unlocked?`最奥開通`:`最奥への手掛かり ${e.clues.length} / ${e.requiredClues}`,C=``;if(x&&!e.unlocked){let e=x.requiredXp-x.cumulativeXp,t=g?`残り ${g} 件`:`達成`,n=e>0?`残り ${e} XP`:`達成`;C=`<p data-guardian-gate-status>最奥へ進むには、手掛かりをすべて集め、勇者の累積XPを${x.requiredXp}まで上げる必要があります。手掛かり ${t} · 勇者の累積XP ${x.cumulativeXp} / ${x.requiredXp}（${n}）</p>`}let ee=e.clue?d?`${e.clue}を発見（${e.clues.length} / ${e.requiredClues}）`:`${e.clue}を発見`:e.keyFound?`${e.keyFound}を入手`:e.next.length?`進める区画 ${e.next.length}`:``,w=e.pickup?`${mr[e.pickup.item]}を${e.pickup.quantity}個回収した。`:e.restoredHp===void 0?b&&b.kind===`SUPPLIES`?`回収済み。`:``:e.restoredHp?`HPが${e.restoredHp}回復した。`:`HPは満タンです。`,T=n?`<p>冒険を再開すると進めます。</p>`:m?e.current===`execution_boss`&&e.next.includes(`execution_exit`)?`<p>深淵執行者を撃破しました。帰還口から拠点へ戻ると、陥没した王都の制覇が記録されます。</p>`:e.next.includes(`execution_boss`)?`<p>深淵執行者へ挑むか、帰還口から拠点へ戻るかを選べます。</p>`:e.current===`execution_seal`&&e.keyFound?`<p data-execution-key-status>封印台から執行殿の通行鍵を入手した。石段と前室の先で深淵執行者へ挑める。</p>`:``:p?e.current===`ossuary_boss`&&e.next.includes(`ossuary_exit`)?`<p>王都内郭の納骨路を突破しました。帰還口から拠点へ戻れます。</p>`:e.next.includes(`ossuary_boss`)?`<p>納骨路の重殻蟲へ挑むか、帰還口から拠点へ戻るかを選べます。</p>`:``:f?e.current===`barracks_boss`&&e.next.includes(`barracks_exit`)?`<p>崩れた兵舎を突破しました。帰還口から拠点へ戻れます。</p>`:e.next.includes(`barracks_boss`)?`<p>兵舎の骸骨隊長へ挑むか、帰還口から拠点へ戻るかを選べます。</p>`:``:d?e.current===`c_boss`&&e.next.includes(`c_exit`)?`<p>鐘楼跡（仮）の中ボスを撃破しました。帰還口から拠点へ戻れます。</p>`:e.current===`c_top_front`&&!e.unlocked?`<p data-bell-plaque-status>鐘の銘板 ${e.clues.length} / ${e.requiredClues} 枚（残り ${g} 枚）。鐘楼の頂上へ進むには、表と裏の経路で銘板を3枚すべて集める必要があります。今は帰還口から拠点へ戻れます。</p>`:e.next.includes(`c_boss`)?`<p data-bell-plaque-status>鐘の銘板が3枚そろい、鐘楼の頂上が開放されています。鐘守の怨霊（仮）へ挑むか、帰還口から拠点へ戻るかを選べます。</p>`:e.current===`c_front_gate`&&e.keyFound?`<p data-bell-key-status>表門の甲殻蟲から裏口の鍵を入手した。中層の広場から裏口へ進める。</p>`:``:u?e.current===`guardhouse_boss`&&e.next.includes(`guardhouse_exit`)?`<p>旧市街の番所（仮）を突破しました。帰還口から拠点へ戻れます。</p>`:e.next.includes(`guardhouse_boss`)?`<p>番所の最奥へ挑むか、帰還口から拠点へ戻るかを選べます。</p>`:``:l?e.current===`sluice_boss`&&e.next.includes(`sluice_exit`)?`<p>旧水門跡を突破しました。街道へ帰還から拠点へ戻れます。</p>`:e.next.includes(`sluice_boss`)?`<p>旧水門の最奥へ挑むか、街道へ帰還するかを選べます。</p>`:``:e.current===`deepest`&&e.next.includes(`exit`)?`<p>街道出口から帰還すると、次のエリアに出発できます。</p>`:e.next.includes(`deepest`)?`<p>最奥へ進むか、街道出口から帰還するかを選べます。</p>`:``,E=r?.[0],D=r?.slice(1)??[],O=E&&E.maxHp>0?Math.max(0,Math.min(100,Math.round(E.hp/E.maxHp*100))):100,k=O<=40?`low`:O<=75?`mid`:`high`,A=E?`<div class="nc-district-vitals" data-district-vitals aria-label="現在の消耗">
    <div class="nc-district-vitals-hero">
      <span class="nc-district-vitals-label">現在HP</span>
      <strong data-district-hero-hp="${E.hp}/${E.maxHp}" data-hp-tone="${k}">${E.hp} / ${E.maxHp}</strong>
      <span class="nc-district-hp-bar" aria-hidden="true"><span data-hp-tone="${k}" style="width:${O}%"></span></span>
      <small>SP ${E.sp}/${E.maxSp}${i===void 0?``:` · 薬 ${i}`}</small>
    </div>
    ${D.length?`<div class="nc-district-vitals-allies">${D.map(e=>`<span>${F(e.name)} ${e.hp}/${e.maxHp}</span>`).join(``)}</div>`:``}
  </div>`:``,j=u&&e.current===`guardhouse_courtyard`?`<ul class="nc-district-branch-signs" data-branch-signs aria-label="各方向の気配">
    ${hr.map(e=>`<li><strong>${e.direction}</strong><span>${e.hint}</span></li>`).join(``)}
  </ul>`:d&&e.current===`c_mid_plaza`?`<ul class="nc-district-branch-signs" data-branch-signs aria-label="各方向の気配">
    ${gr.map(e=>`<li><strong>${e.direction}</strong><span>${e.hint}</span></li>`).join(``)}
  </ul>`:``,M=d?`鐘の銘板 ${e.clues.length} / ${e.requiredClues} 枚${g>0?`（残り ${g} 枚）`:`（開放済み）`}`:`最奥への手掛かり ${e.clues.length}件`,te=d?`まだ銘板は見つかっていません。表と裏の経路で3枚集めると頂上が開きます。`:`まだ手掛かりはありません。`;return`<section class="nc-district" data-district-area="${F(e.areaId)}" aria-label="${F(e.areaLabel)}の区画タイル">
    <div class="nc-district-cover">${t}<div><small>深度1 · 第${e.sortie}回の探索</small>
      <h2>${F(e.areaLabel)}</h2><p>現在地 <strong data-exploration-location>${F(b?b.label:`縁辺の拠点`)}</strong></p></div></div>
    <div class="nc-district-status"><strong data-district-clues>${S}</strong><span role="status">${F(ee)}</span></div>
    <div class="nc-district-grid"${_?` data-district-dense`:``} style="--grid-height:${s}px">
      <svg viewBox="0 0 100 ${s}" preserveAspectRatio="none" aria-hidden="true">${v}</svg>${y}
    </div>
    ${A}
    <div class="nc-district-event" aria-live="polite">
      ${e.observation?`<p data-district-observation>${F(e.observation)}${w?` <strong>${F(w)}</strong>`:``}</p>`:``}
      ${j}
      ${C}${T}
    </div>
    ${e.requiredClues>0?`<details class="nc-district-record"><summary>${M}</summary>
      ${e.clues.length?`<ul>${e.clues.map(e=>`<li>${F(e)}</li>`).join(``)}</ul>`:`<p>${te}</p>`}
    </details>`:``}
  </section>`}var vr={home:`拠点`,roster:`死霊`,quests:`依頼`,explore:`探索`},yr={...vr,prep:`拠点`};function br(e){switch(e){case`home`:return`<svg class="nb-nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10V21H9V15H15V21H20V10L12 3L4 10Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 7V10" stroke="currentColor" stroke-width="1.8"/></svg>`;case`roster`:return`<svg class="nb-nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C7.5 3 4 6.5 4 11C4 13.5 5.2 15.8 7 17.2V20H17V17.2C18.8 15.8 20 13.5 20 11C20 6.5 16.5 3 12 3Z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="11" r="1.5" fill="currentColor"/><circle cx="15" cy="11" r="1.5" fill="currentColor"/><path d="M10 17V20M14 17V20" stroke="currentColor" stroke-width="1.6"/></svg>`;case`prep`:return`<svg class="nb-nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2L4 5V11C4 16.5 7.5 21.2 12 22C16.5 21.2 20 16.5 20 11V5L12 2Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 7V15M9 10H15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;case`quests`:return`<svg class="nb-nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 4H7.5C5.5 4 4 5.5 4 7.5S5.5 11 7.5 11H19V20H6C4.5 20 3 18.8 3 17.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M19 4C20.7 4 22 5.3 22 7V17C22 18.7 20.7 20 19 20" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="8" y1="7" x2="15" y2="7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><line x1="8" y1="15" x2="15" y2="15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;case`explore`:return`<svg class="nb-nav-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><polygon points="12,6 14.5,10.5 19,12 14.5,13.5 12,18 9.5,13.5 5,12 9.5,10.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`}}var xr=(e,t,n=!1)=>`<button type="button" data-tab="${e}" ${n?`aria-current="page"`:``}>${br(e)}<span>${F(t)}</span></button>`,R=e=>`<section class="no-panel">`+e+`</section>`,z=(...e)=>`<div class="no-controls">`+e.join(``)+`</div>`,B=(e,t)=>`<p><small>${F(e)}</small> ${F(t)}</p>`,Sr=(e,t=!1)=>`<div class="no-objective">`+B(`現在の目的`,ht(e,t))+`</div>`,Cr=`費用なし。安全点で確定できます。`,wr={directory:`拠点`,equipment:`武具`,forge:`武具`,shop:`武具`,training:`技`,loadout:`技の装着`,formation:`死霊術の中核`,growth:`成長`,link:`死霊連結`,recovery:`回復`,supply:`補給`,world:`世界時間`,weapon:`武器の能力`};function Tr(e,t=wr[e],n=``,r=!1,i=``){return`<button type="button" class="nc-facility-card${r?` is-locked`:``}" data-tab="prep" data-prep-category="${e}"${r?` data-facility-locked="true" disabled`:``}><strong>${F(t)}</strong><small>${F(r&&i?i:n)}</small></button>`}function Er(e){let t=pe(e.rules.rulesetVersion)&&!!e.inventory.equipment,n=!t&&!!e.story?.results.NBO_RETURN,r=!t&&!n,i=t?Ue(e.rules.rulesetVersion)?`装備・鍛冶・店`:`装備・鍛冶`:`タップして解放`,a=e.identity.protagonistId,o=e.inventory.resourcesByOwner[a],c=x(e,a),l=o.hp<c.maxHp||o.sp<c.maxSp||e.ownership.ownedIds.some(t=>{if(e.actors.undeadById[t].dispersedExpeditionId!==null)return!1;let n=x(e,t),r=e.inventory.resourcesByOwner[t];return r.hp<n.maxHp||r.sp<n.maxSp}),u=e.ownership.ownedIds.some(t=>e.actors.undeadById[t].dispersedExpeditionId!==null)?`離散あり · 再構成`:l?`消耗あり · 全回復`:`満タン · 状態確認`,d=!!e.world?.contact,f=e.world?s(e):void 0,p=d?`薬売り場 · 携行薬 ${f?.contact?.medicine??0}個${f?.reportAvailable?` · 新着報告`:``}`:``,m=e.world?`${e.world.tick} tick${e.world.manualPause?`（停止中）`:``}`:`世界時計へ切替`;return`<div class="nc-facility-grid" aria-label="拠点の施設">
    ${Tr(`equipment`,`武具`,i,r,`崩落街道を突破して帰還で解放`)}
    ${Tr(`training`,`技`,`習得・装着`)}
    ${Tr(`growth`,`成長`,`勇者 Lv.${e.progression.hero.level} / 死霊術 Lv.${e.progression.necromancy.level}`)}
    ${Tr(`link`,`死霊連結`,`配分枠 ${Ye.availableLinkPoints(e.progression.necromancy.level)}点`,!t,`武具の解放で利用可能`)}
    ${Tr(`recovery`,`回復`,u)}
    ${Tr(`supply`,`補給`,p,!d,`補給隊の開放で利用可能`)}
    ${Tr(`formation`,`死霊術の中核`,`現在：${It[e.progression.core]}`)}
    ${Tr(`world`,`世界時間`,m)}
    ${Tr(`weapon`,`武器の能力`,`深度 ${e.inventory.weapon.depth} の基準`)}
  </div>`}var Dr=[`HP`,`SP`,`攻撃`,`防御`,`速度`,`技量`];function Or(e,t){let n=x(e,t),r=e.inventory.resourcesByOwner[t];return[r.hp+`/`+n.maxHp,r.sp+`/`+n.maxSp,n.atk,n.def,n.agi,n.dex]}function kr(e,t){let n=Or(e,t);return`<dl class="no-stats">`+Dr.map((e,t)=>`<div><dt>${e}</dt><dd>${n[t]}</dd></div>`).join(``)+`</dl>`}function Ar(e){let t=e.inventory.weapon.depth,n=e.inventory.equipment,r=n?.items.find(e=>e.id===n.equipped.WEAPON),i=r?r.name+` +`+r.plusLevel:`装備中の主武器`;return`<section class="nc-home-hero" aria-label="勇者の姿と主武器">${xt(e)}<div>
    <h2>勇者 Lv.${e.progression.hero.level}</h2><p>${F(i)}</p>
    <p>武器深度 ${t} / 死霊術 Lv.${e.progression.necromancy.level}</p>
    <p>比較するだけでは装着は変わりません。装着を確定してから出撃します。</p></div></section>`}function jr(e,t,n){return er(e,t,n)}function Mr(e,t){if(e===`directory`)return``;let n=e===`training`?Tr(`loadout`,`技の装着`):e===`loadout`?Tr(`training`,`技の習得`):``;return`<div class="nc-facility-nav" role="group" aria-label="施設内の移動">${t?`<button type="button" data-tab="home">拠点へ戻る</button>`:`<button type="button" data-tab="explore">探索へ戻る</button>`}${n}</div>`}function Nr(e,t,n,r,i){let a=e.progression.training;if(r===`directory`)return Er(e);if(r===`equipment`||r===`forge`||r===`shop`)return Jn(e,r===`forge`||r===`shop`?{...t,gearMode:r}:t,n,i);if(r===`growth`)return Zn(e);if(r===`link`)return Qn(e,t,n);if(r===`supply`){if(!e.world)return R(`<h2>補給</h2><p>世界時計に切り替えると補給隊と薬売り場を利用できます。</p>`);let t=s(e),r=t.contact,i=r?.shop;return(i?`<section class="no-panel nc-supply-shop" aria-label="薬売り場">
          <h2>薬売り場</h2>
          <dl class="nc-supply-facts">
            <div><dt>所持金</dt><dd>${e.inventory.wallet.col.toLocaleString(`ja-JP`)} Col</dd></div>
            <div><dt>携行薬</dt><dd>${r.medicine}個</dd></div>
            <div><dt>在庫</dt><dd>${i.stock}個</dd></div>
            <div><dt>価格</dt><dd>${i.price} Col / 1個</dd></div>
          </dl>
          <p>携行薬は探索中、戦闘の合間に主人公のHPを手当てする道具です。</p>
          ${n(`supply-buy-medicine`,`携行薬を1個買う（${i.price} Col）`,{kind:`WORLD_BUY_MEDICINE`})}
        </section>`:`<section class="no-panel nc-supply-shop" aria-label="薬売り場">
          <h2>薬売り場</h2>
          <p>${r?`補給隊の報告を確認すると、拠点の薬売り場で携行薬を購入できます。`:`この保存では補給隊の取引が未解放です。`}</p>
          ${r?`<p>現在の携行薬：${r.medicine}個</p>`:``}
        </section>`)+`<section class="no-panel nc-supply-report-entry" aria-label="補給隊の報告">
        <h2>補給隊の報告</h2>
        <p>${t.reportAvailable?`補給隊から新しい報告が届いています。`:`報告の確認や回収場の様子は別画面で確認できます。`}</p>
        <button type="button" class="nc-world-entry" data-open-world-report="supply" aria-haspopup="dialog">
          補給隊の報告を開く${t.reportAvailable?`<small data-supply-notice>新着報告あり</small>`:``}
        </button>
      </section>`}if(r===`world`){if(!e.world)return R(`<h2>世界時計への切り替え</h2><p>縁辺の拠点で切り替えると、この時点から補給隊が動き始めます。切り替え前の保存を保管します。</p>`)+z(n(`upgrade-world`,`世界時計へ切り替える`,{kind:`UPGRADE_EXECUTION`,rulesetVersion:j}));let t=s(e),r=e.world.manualPause;return R(`<h2>世界時間</h2>`+B(`現在`,t.tick+` tick`+(r?` / 停止中`:``))+(t.b0Stock===null?``:B(`拠点の回収物在庫`,String(t.b0Stock)))+sr(e,`prep`))+z(n(`world-pause`,r?`世界時間を再開`:`世界時間を停止`,{kind:`WORLD_SET_PAUSE`,paused:!r}),n(`world-wait`,ir+` tick待つ`,{kind:`WORLD_WAIT`,ticks:ir}))+(!t.contact&&e.expedition.siteId===`B0`?z(n(`upgrade-world`,`補給隊の取引に対応する`,{kind:`UPGRADE_EXECUTION`,rulesetVersion:j})):``)}if(r===`recovery`){let t=e.identity.protagonistId,r=x(e,t),i=e.inventory.resourcesByOwner[t],a=i.hp<r.maxHp||i.sp<r.maxSp,o=[`<article class="nc-recovery-card" data-recovery-actor="hero" data-recovery-state="${a?`injured`:`full`}">
        <div class="nc-recovery-card-head">
          <strong>${F(e.identity.name)}</strong>
          <span class="nc-recovery-badge ${a?`is-injured`:`is-full`}">${a?`要回復`:`満タン`}</span>
        </div>
        <p class="nc-recovery-meta">主人公 · 勇者 Lv.${e.progression.hero.level}</p>
        <p class="nc-recovery-vitals">HP ${i.hp} / ${r.maxHp} · SP ${i.sp} / ${r.maxSp}</p>
      </article>`];for(let t of e.ownership.ownedIds){let n=e.actors.undeadById[t],r=x(e,t),i=e.inventory.resourcesByOwner[t],a=n.dispersedExpeditionId!==null,s=!a&&(i.hp<r.maxHp||i.sp<r.maxSp),c=a?`is-dispersed`:s?`is-injured`:`is-full`,l=a?`離散中`:s?`要回復`:`満タン`,u=e.ownership.deployedIds.includes(t)?`出撃中`:`待機中`;o.push(`<article class="nc-recovery-card" data-recovery-actor="${F(t)}" data-recovery-state="${a?`dispersed`:s?`injured`:`full`}">
        <div class="nc-recovery-card-head">
          <strong>${F(n.name)}</strong>
          <span class="nc-recovery-badge ${c}">${l}</span>
        </div>
        <p class="nc-recovery-meta">${u} · Lv.${n.growth.level}</p>
        <p class="nc-recovery-vitals">${a?`安全点で再構成が必要です`:`HP ${i.hp} / ${r.maxHp} · SP ${i.sp} / ${r.maxSp}`}</p>
      </article>`)}let s=e.ownership.ownedIds.filter(t=>e.actors.undeadById[t].dispersedExpeditionId!==null);return R(`<h2>パーティの状態</h2><div class="nc-recovery-cards" aria-label="各キャラクターの回復状態">`+o.join(``)+`</div><p>下の固定ボタンで主人公と離散していない死霊のHP・SPをまとめて全回復できます。</p>`+B(`条件`,Cr))+(s.length?R(`<h2>離散した死霊の再構成</h2><p>安全点で同じ核・個体から再構成します。同じ遠征への再投入はできません。</p>`+s.map(t=>`<p>`+F(e.actors.undeadById[t].name)+`</p>`+n(`recovery-reconstruct-`+t,`この個体を再構成する`,{kind:`RECONSTRUCT`,individualId:t})).join(``)):``)}if(r===`weapon`){let n=e.inventory.weapon.depth,r=[...new Set([n,Math.min(n+1,100),Math.min(n+2,100)])].map(e=>[String(e),`深度 `+e+` の基準`]),i=Number(Lt(r,t.weaponDepth)),a=e.progression.hero.level;return Ar(e)+z(L(`weaponDepth`,`比較する武器深度`,r,String(i)))+R(`<h2>武器の基準と勇者の攻撃</h2>`+B(`現在　深度 `+n,`武器基準 `+E.getWeaponBaseAtk(n)+` / 本人攻撃 `+N.heroStats(a,n).atk)+B(`比較　深度 `+i,`武器基準 `+E.getWeaponBaseAtk(i)+` / 本人攻撃 `+N.heroStats(a,i).atk)+`<p>深度別に武器の基準値と本人の攻撃を比べられます。</p>`)}if(r===`loadout`){let r=[[`hero1`,`勇者枠 1`],[`hero2`,`勇者枠 2`],[`necromancy`,`死霊術枠`],[`free`,`自由枠`]],i=Lt(r,t.slot),o={hero1:a.loadout.hero[0],hero2:a.loadout.hero[1],necromancy:a.loadout.necromancy,free:a.loadout.free},s=o[i],c=[[``,`空にする`],...[...new Set([`NRA_BIND`,...Object.values(C).flat()])].filter(e=>{let t=N.ability(e);return i===`free`||t.source===(i===`necromancy`?`NECROMANCY`:`HERO`)}).map(e=>[e,Ht(e)])],l=`loadout-`+i,u=Lt(c,t[l]??s??``),d={...o,[i]:u||null},f={hero:[d.hero1,d.hero2].filter(e=>!!e),necromancy:d.necromancy,free:d.free},p=u===(s??``)?`比較する技を選ぶと確定できます。`:i===`hero2`&&!o.hero1?`先に勇者枠 1 に装着してください。`:u&&!a.learned.includes(u)?`未習得。技と訓練で学べます。`:u&&N.ability(u).requiredCore&&N.ability(u).requiredCore!==e.progression.core?`中核が異なります。編成で中核を変更してください。`:void 0,m=t=>{if(!t)return`空き`;let n=N.calculateAbility(t,e.progression,e.inventory.weapon.depth);return Ht(t)+` / `+Vt[n.source]+` / `+Bt[n.effect]+`基礎 `+n.rawPower+` / `+n.spCost+` SP`};return z(L(`slot`,`技の装着枠`,r,i),L(l,`比較する技`,c,u))+R(`<h2>装着中と候補を比較</h2>`+B(`装着中`,m(s))+B(`候補`,m(u))+`<p>基礎値は実際の対象・効果で変動する前の値です。</p>`)+`<div class="no-footer">`+B(`条件`,Cr)+z(n(`equip-slot`,`装着を確定`,{kind:`PREPARE_TACTICS`,loadout:f,policies:{}},p))+`</div>`}if(r===`training`){let r=[[`HERO`,`勇者`],[`CORE`,`死霊術の中核`],[`RESONANCE`,`共鳴`],[`WEAPON`,`武器`]],i=Lt(r,t.lesson),o=[...C[i]],s=r.find(([e])=>e===i)[1],c=o.every(e=>a.learned.includes(e)),l=o.every(e=>a.loadout.hero.includes(e)),u=n(`train-hero`,s+`の技を学ぶ`,{kind:`TRAIN`,lessonId:i},c?`習得済みです。`:void 0),d=i===`HERO`?n(`equip-hero`,`習得した技を装着`,{kind:`PREPARE_TACTICS`,policies:{},loadout:{...a.loadout,hero:o}},l?`装着済みです。`:c?void 0:`先に勇者の技を習得してください。`):``;return z(L(`lesson`,`訓練の種類`,r,i))+R(`<h2>`+s+`の技</h2>`+B(`成長`,`勇者 Lv.`+e.progression.hero.level+` / 死霊術 Lv.`+e.progression.necromancy.level)+B(`習得対象`,o.map(Ht).join(` / `))+B(`装着中`,a.loadout.hero.map(Ht).join(` / `)||`追加の勇者技なし`)+B(`条件`,Cr))+`<div class="no-footer">`+z(u,d)+`</div>`}let o=e.progression.core,c=t.core||o,l=[a.loadout.necromancy,a.loadout.free].some(e=>{let t=e&&N.ability(e).requiredCore;return t&&t!==c});return R(`<h2>出撃する死霊</h2>`+B(`編成`,e.ownership.deployedIds.length+` / `+p(e))+`<p>${F(e.ownership.deployedIds.map(t=>e.actors.undeadById[t].name).join(` / `)||`主人公のみ`)}</p>`)+R(`<h2>死霊術の中核</h2>`+B(`現在`,It[o])+B(`条件`,Cr)+z(L(`core`,`変更する中核`,Object.entries(It),c),n(`core`,`中核を確定`,{kind:`PREPARE`,deployedIds:e.ownership.deployedIds,core:c},c===o?`変更する中核を選んでください。`:l?`別の中核を要する技を装着枠から外してください。`:void 0)))+`<div class="no-footer">`+z(xr(`roster`,`死霊を選ぶ`))+`</div>`}function Pr(e,t,n){let r=n.status===`AVAILABLE`,i=n.status===`COMPLETED`,a=r?`受注可能`:i?`完了`:`受注済み`;return`<section class="no-panel nc-opening-request" data-opening-request="${n.status}" data-request-id="${F(n.id)}" aria-label="${F(n.title)}">
    <small>${a}</small><h2 tabindex="-1">${F(n.title)}</h2>
    ${i?`<p>${F(n.completionText)}</p>`:`<p>${F(n.brief)}</p>
      ${B(`目的地`,`${Jt}の${n.approachLabel}から「${n.tileLabel}」へ向かう。`)}
      ${B(`達成条件`,n.objectiveText)}`}
    ${r?t(`opening-request-accept-`+n.id,`受注する`,{kind:`OPENING_ACCEPT_REQUEST`,requestId:n.id}):``}
    ${n.status===`ACCEPTED`?I(e)?`<button type="button" data-request-map>行き先をマップで見る</button>`:`<button type="button" data-tab="explore">探索に戻る</button>`:``}
  </section>`}function Fr(e,t,n,r,i,o=!1){let s=[[`goal`,`現在の目的`],[`completed`,`達成した依頼`],[`story`,`見聞きした物語`],[`results`,`冒険の記録`]],c=Lt(s,t.questCategory),l=z(L(`questCategory`,`依頼のカテゴリ`,s,c));if(c===`results`)return l+hn(e,r,t.journeyResult,o);if(c===`goal`){let t=a(e).filter(e=>e.status!==`COMPLETED`);return l+t.map(t=>Pr(e,n,t)).join(``)+Sr(e,o)+(t.some(e=>e.status===`ACCEPTED`)?``:z(xr(`explore`,`探索を開く`)))}if(c===`completed`){let r=a(e).filter(e=>e.status===`COMPLETED`),i=[...r,...Nt(e)];if(!i.length)return l+R(`<p>達成した依頼はまだありません。</p>`);let o=i.map(e=>[e.id,e.title]),s=Lt(o,t.result),c=r.find(e=>e.id===s);return l+z(L(`result`,`達成した依頼`,o,s))+(c?Pr(e,n,c):R(`<h2>${F(i.find(e=>e.id===s).title)}</h2>`+B(`状態`,`達成済み。主人公の調査記録に保存されています。`)))}let u=i.entries.map(e=>[e.entryId,e.title]).reverse(),d=Lt(u,t.story),f=i.entries.find(e=>e.entryId===d);return l+(f?z(L(`story`,`見聞きした物語`,u,d))+R(`<h2>${F(f.title)}</h2>`+B(`記録`,f.read?`確認済み`:`未読の台詞あり`)+`<p>${F(f.objective)}</p>`+rr(f))+`<div class="no-footer">`+z(n(`open-story`,f.read?`会話を最初から見る`:f.pages.some(e=>e.seen)?`続きから読む`:`記録を読む`,{kind:`STORY_OPEN`,entryId:d,pageIndex:f.read?0:null}),n(`skip-story`,`既読にする`,{kind:`STORY_SKIP`,entryId:d},f.read?`確認済みです。`:void 0))+`</div>`:R(`<p>見聞きした物語がここに記録されます。</p>`))}function Ir(e,t,n){let r=e.entries.find(t=>t.entryId===e.cursor?.entryId)??e.entries.filter(e=>e.siteId===t&&!e.read).at(-1);if(!e.entries.length)return``;let i=r?.siteId===t?r:void 0,a=i?n(`local-story`,i.pages.some(e=>e.seen)?`会話の続きを聞く`:t===`B0`&&i.sceneId===`NBO_TEXT_BEGIN`?`序章を読む`:`会話を聞く`,{kind:`STORY_OPEN`,entryId:i.entryId,pageIndex:null}):``;return`<section class="nc-story-notice" aria-label="物語">
    ${i?`<strong>${F(i.title)}</strong>`:``}<div>
    ${a}<button type="button" data-story-journal>物語の記録</button></div></section>`}function Lr(e){return[e.identity.protagonistId,...e.ownership.deployedIds].map(t=>{let n=t===e.identity.protagonistId,r=e.actors.undeadById[t],i=x(e,t),a=e.inventory.resourcesByOwner[t];return{id:t,name:n?e.identity.name:r.name,detail:n?`主人公 / 勇者 Lv.`+e.progression.hero.level+` / 死霊術 Lv.`+e.progression.necromancy.level:r.dispersedExpeditionId===null?jt[r.policy]+` / Lv.`+r.growth.level:`離散中`,hp:a.hp,maxHp:i.maxHp,sp:a.sp,maxSp:i.maxSp}})}function Rr(e,t,r,i,a=!1){let s=T(e),c=n(e).pendingAcquisitions[0];if(!a){let n=xn(s.depth),a=n?`<p class="nc-area-address"><small>エリア探索</small><span>${F(n.label)}</span></p>`:``,o=`<div class="nc-field-context" data-trial-depth-restriction><h2>深度 ${s.depth}</h2>
      <p>この試遊版では深度1のエリアのみ出撃できます。旧連絡路の探索と深度2以降への移動は制限されています。</p>
      <p>進行と所持品を保ったまま拠点へ帰還できます。</p></div>`,l=c?o:Yt.field(`CAMPAIGN_D`+s.depth,Ct(e),``,o,s.chapterId===`CH01`?`corridor`:void 0);return`<section class="nc-campaign-exploration" data-exploration-mode="area">`+a+l+(c?R(`<p>残った身体の扱いを決めてください。</p>`+z(...c.choices.map(e=>{let n=e===`ACQUIRE`?`死霊にする`:e===`MATERIAL`?`素材を採る`:`見送る`;return t(`campaign-body-`+e,n,{kind:`ACQUIRE`,opportunityId:c.opportunityId,choice:e})}))):`<nav class="nc-field-return nc-return-controls" aria-label="帰路">`+Yt.returnButton(`campaign-return`)+`</nav>`)+i+r+Yt.resources(Lr(e))+sr(e,`field`)+`</section>`}let l=s.nextDepth??s.depth+1,u=s.resistanceObserved?`天の亀裂を見上げる`:s.peaceObserved?`親友の声を聞く`:s.monarchObserved?`玉座の間を見渡す`:`魔王の最期を見届ける`,d=s.commanderEncounter?`軍団長が剣を引くのを見届ける`:s.chapterId===`CH12`?u:s.chapterId===`CH11`?`玉座へ続く通路を確かめる`:s.chapterId===`CH10`?`武具と記録の印を照合する`:s.chapterId===`CH09`?`親友と進む覚悟を確かめる`:s.chapterId===`CH08`?s.depth===_e.traceDepth?`住人の話を聞き、根の痕跡を調べる`:`先代団長の魂を解放する`:s.chapterId===`CH07`?s.depth===Ge.reunionDepth?`飛空艇の首領と話す`:`遠くの人影に目を向ける`:s.chapterId===`CH06`?`総長に取引の記録を届ける`:s.chapterId===`CH05`?`騎士にとどめを刺し、武具を調べる`:s.chapterId===`CH04`?`伝承の守り手に話を聞く`:s.chapterId===`CH03`?`若い騎士と追跡を続ける`:`地下拠点で話を聞く`,f=s.canAwakenForm?t(`campaign-awaken-form`,`親友と力を重ねる`,{kind:`CAMPAIGN_CONTACT`}):s.canSurvey?t(`campaign-survey`,s.surveyLabel??`下り道を調べる`,{kind:`CAMPAIGN_SURVEY`}):s.canDescend?t(`campaign-descend`,`深度 `+l+` へ進む`,{kind:`CAMPAIGN_DESCEND`}):s.canConfront?t(`campaign-confront`,s.commanderEncounter?`軍団長と剣を交える`:s.chapterId===`CH12`?`魔王に挑む`:s.chapterId===`CH08`?`先代団長と対峙する`:`変貌した騎士と戦う`,{kind:`CAMPAIGN_CONFRONT`}):s.canContact?t(`campaign-contact`,d,{kind:`CAMPAIGN_CONTACT`}):``,p=he(e.rules.rulesetVersion),m=Ee(e.rules.rulesetVersion,p)&&!c?z(t(`campaign-update`,`物語の最新版へ切り替える`,{kind:`UPGRADE_EXECUTION`,rulesetVersion:p})):``,h=s.commanderEncounter?s.commanderStopped?`軍団長が剣を下ろそうとしています。`:`軍団長が砦の通路を塞いでいます。構えを崩し、主人公の一撃を当てると対決を終えられます。`:s.depth===Oe.campDepth?`安全点です。回復や編成を済ませてから砦へ向かえます。`:s.depth===Oe.blockadeDepth?`砦の正面は封鎖されています。外壁沿いに水路と巡回路が見えます。`:s.depth===Oe.traditionDepth?s.traditionObserved?`砦で聞いた伝承を記録しました。`:`砦の奥で、伝承の守り手がこちらを見ています。`:`魂の行方を聞き、旧神の神殿へ続く道を見つけました。`,g=s.depth===Ie.campDepth?`神殿手前の安全点です。回復や死霊の追いつき育成を済ませて奥へ進めます。`:s.depth===Ie.knightDepth?s.knightObserved?`騎士との決着と、残された武具の調査を記録しました。`:s.knightStopped?`変貌した騎士は動けなくなっています。主人公が決着をつけ、残された武具を調べます。`:s.knightWitnessed?`武具の呪いで変わった騎士が、神殿の奥に残っています。`:`致命傷を負った若い騎士の身体が、古い武具の呪いで変わっていきます。`:s.knightObserved?`武具の記録を携え、帰路を確かめます。`:`崩れた祭廊の先へ、道を探します。`,_=s.depth===We.campDepth?`盆地の中継所は安全点です。集落の様子を確かめる前に回復と編成ができます。`:s.depth===We.rescueDepth?s.tradeRecordObserved?`運び出された荷の記録を確保しました。総長のいる場所へ向かいます。`:e.campaign.huntVictories.includes(s.depth)?`避難者は退避しました。残された荷の記録を確かめます。`:`集落の出口で避難者が足止めされています。荷の記録を保管した建物へは脇道からも近づけます。`:s.tradeOutcomeObserved?`取引をめぐる事件を記録しました。盆地を抜ける道を確かめます。`:`運び出された荷の記録を、ギルド総長に届けます。`,v=s.depth===Ge.campDepth?`関門手前の安全点です。回復と編成を済ませてから進めます。`:s.depth===Ge.reunionDepth?s.banditReunited?`首領が、荷揚げ口に近づける道を示しました。`:`以前出会った盗賊団の飛空艇が関門のそばに停まっています。`:s.depth===Ge.blockadeDepth?`盗賊団の案内で荷揚げ口まで来ました。脇の巡回路には魔物がいます。`:s.depth===Ge.surveillanceDepth?s.surveillanceObserved?`関門を離れるときに見た人影を記録しました。`:`関門を離れると、離れた道に人影が見えます。`:`関門を越え、腐海の森へ続く道を見つけました。`,y=s.depth===_e.traceDepth?s.forestTraceObserved?`根の奥に残る濁りに、砦で聞いた魂の伝承を思い出しました。`:`森に暮らす魔族が、ここで生きる道もあると声を掛けます。根の奥には濁りが残っています。`:s.depth===_e.campDepth?`根の退避点です。装備と編成を整えてから森の奥へ向かえます。`:s.forestReleaseObserved?`先代団長の魂を解放しました。城門へ続く道を確かめます。`:s.predecessorStopped?`先代団長の身体が止まりました。根に残る縛りを解きます。`:s.depth===_e.predecessorDepth?`濁りの奥で、魂を縛られた先代団長が立ちはだかります。`:`濁りを避け、根が重なる斜面の先を調べます。`,b=s.depth===Ne.campDepth?`城外の安全点です。装備や編成を整えてから、城門へ向かえます。`:s.depth===Ne.resolveDepth?s.heroResolveObserved?`親友と、玉座まで進む覚悟を確かめました。`:`城門が見えてきました。同じ身体にいる親友が、ここまでの犠牲を思い返しています。`:s.castleDefenseEncounter?s.castleDefenseCleared?`防備を突破しました。開いた城門から先へ進めます。`:`城門を守る魔物が通路を塞いでいます。撃退すると城門を通れます。`:s.castleDefenseCleared?`城門を越え、城の奥へ続く道に出ました。`:`城壁に沿って、外門へ向かう道を探します。`,x=s.depth===ke.researchCampDepth?`城内で確保した安全点です。研究区画へ入る前に回復と編成ができます。`:s.depth===ke.researchBlockadeDepth?`研究区画の通路に毒霧が漏れています。保守通路を探すか、警備の魔物を退けて進みます。`:s.researchTraceObserved?`武具と同じ印の記録を残しました。城の奥へ向かいます。`:`研究記録に、神殿で見た武具と似た印があります。`,S=s.depth===ke.approachStartsAt?`城内の安全点です。装備と編成を整えてから最後の防備に向かえます。`:s.throneDefenseEncounter?s.throneDefenseCleared?`防備を越えました。玉座前の退避点へ進めます。`:`玉座へ続く通路に、魔物が立ちはだかっています。`:s.throneApproachObserved?`玉座への通路と帰路を確かめました。ここで装備と編成を整えられます。`:`玉座の手前に着きました。帰路と最後の通路を確かめます。`,C=s.monarchStopped?`戦いは決しました。魔王が最後に口を開きます。`:`玉座に魔王が待ち受けています。`,ee=s.chapterId===`CH12`||s.chapterId===`EX`?C:s.chapterId===`CH11`?S:s.chapterId===`CH10`?x:s.chapterId===`CH09`?b:s.chapterId===`CH08`?y:s.chapterId===`CH07`?v:s.chapterId===`CH06`?_:s.chapterId===`CH05`?g:s.chapterId===`CH04`?h:s.chapterId===`CH01`?`下り道を確認し、幽霊都市の地下拠点へ向かいます。`:s.chapterId===`CH03`?s.ridgeObserved?s.canSurvey?`追ってきた足跡が稜線の先へ続いています。`:`山稜での追跡を記録しました。`:`村の方に煙が見えます。追跡を続けると村から離れます。`:s.depth===9?s.contactObserved?`地下拠点での最初の会話を記録しました。`:`地下拠点で道を聞きます。`:s.rescueEncounter?e.campaign.huntVictories.includes(s.depth)?`避難者は退避しました。先へ進めます。`:`避難区画の出口を魔物が塞いでいます。`:`都市の外壁から山稜へ登る道を探します。`,w=s.blockadeCost,E=w!=null&&s.chapterId===`CH10`?`保守通路を探せます。警備の魔物との戦闘では毒に注意が必要です。`:w!=null&&s.chapterId===`CH07`?`荷揚げ口を調べて進むか、巡回路の魔物と戦えます。`:w==null?s.rescueEncounter?s.chapterId===`CH06`?`救援に向かった場合も、その後に荷の記録を調べます。`:`救援を選ぶと避難者を守りながら戦います。`:`足場を調べるか、魔物を退けると先へ進めます。`:`水路を調べて進むか、巡回路の魔物と戦えます。`,D=s.chapterId===`CH10`?s.researchPatrolRank===`ELITE`?`警備の強敵を退ける`:`警備の魔物を退ける`:s.gatewayPatrolRank===`ELITE`?`巡回路の強敵を退ける`:`巡回路の魔物を退ける`,O=s.throneDefenseEncounter?`玉座への防備を突破する`:s.castleDefenseEncounter?`城門を守る魔物と戦う`:w==null?s.rescueEncounter?`避難者を救援する`:s.surveyLabel&&s.canSurvey?`魔物を退けて道を確保する`:`生息地の魔物と戦う`:D+`（`+w+` Col）`,k=s.departureBlock===`RECOVERY_REQUIRED`?`準備画面で主人公を回復してから先へ進めます。`:s.departureBlock===`RECONSTRUCTION_REQUIRED`?`死霊画面で離散した死霊を再構成してから先へ進めます。`:``,A=s.refitWeaponDepth,j=A?t(`campaign-refit`,`予備武器に持ち替える`,{kind:`CAMPAIGN_REFIT`}):``,M=e.progression.hero.level,te=A?B(`予備武器での本人攻撃`,N.heroStats(M,e.inventory.weapon.depth).atk+` → `+N.heroStats(M,A).atk):``,ne=s.commanderEncounter&&s.commanderObserved||s.monarchObserved&&(s.chapterId===`CH12`||s.chapterId===`EX`),re=e.presentation?.narrative?.entries.filter(e=>e.siteId===`CAMPAIGN_D`+s.depth).at(-1),ie=e.progression.formLearning,ae=ie?.scope===`STORY_COOPERATION`&&re?.sourceResultId===ie.sourceResultId,P=ne||ae?o(e,`HISTORY`).entries.find(e=>e.entryId===re?.entryId):void 0,oe=s.canHunt||w!=null&&s.canSurvey?t(`campaign-hunt`,O,{kind:`CAMPAIGN_HUNT`},s.canHunt?void 0:`所持金が足りません。`):``,se=s.surveyLabel&&s.canSurvey&&(s.canHunt||w!=null),ce=`<div class="nc-field-context"><h2>深度 ${s.depth}</h2>
    ${P?``:`<p>`+F(ee)+`</p>`}
    ${se?`<p>`+F(E)+`</p>`:``}${k?`<p>`+F(k)+`</p>`:``}
    </div>`,le=c?ce:Yt.field(`CAMPAIGN_D`+s.depth,Ct(e),(f?Yt.marker(s.canDescend?`path`:s.canConfront?`encounter`:`inspect`,f,oe&&!s.canDescend?`left`:`ahead`):``)+(oe?Yt.marker(`encounter`,oe,f?`right`:`ahead`):``),ce,s.chapterId===`CH01`?`corridor`:void 0),ue=xn(s.depth);return`<section class="nc-campaign-exploration" data-exploration-mode="area">`+(ue?`<p class="nc-area-address"><small>エリア探索</small><span>${F(ue.label)}</span></p>`:``)+le+(P?R(`<h3>`+F(P.title)+`</h3>`+P.pages.map(e=>`<p>`+F(e.text)+`</p>`).join(``)+(ae?`<p data-form-learned>魔神化を習得しました。戦闘で勇者と死霊術の力が働くと、発動できます。</p>`:``)):``)+(j?R(te+j):``)+(c?R(`<p>残った身体の扱いを決めてください。</p>`+z(...c.choices.map(e=>{let n=e===`ACQUIRE`?`死霊にする`:e===`MATERIAL`?`素材を採る`:`見送る`;return t(`campaign-body-`+e,n,{kind:`ACQUIRE`,opportunityId:c.opportunityId,choice:e})}))):`<nav class="nc-field-return nc-return-controls" aria-label="帰路">`+Yt.returnButton(`campaign-return`)+`</nav>`)+i+r+Yt.resources(Lr(e))+sr(e,`field`)+m+`</section>`}function zr(e){let t=r(e);if(t)return`<p data-district-clues>${t.cleared?`突破済み`:t.unlocked?`最奥開通`:`最奥への手掛かり `+t.clues.length+` / `+t.requiredClues}</p>`;let{done:n,total:i}=et(e);return`<div class="nc-area-progress" data-area-progress>
    <span>エリア探索率</span><strong>${Math.round(100*n/i)}%</strong>
    <progress max="${i}" value="${n}" aria-label="${Jt}のエリア探索率"></progress>
  </div>`}function Br(e,i,o=!1){let d=n(e),f=Sn(e,o),m=f.find(e=>e.id===i.mapRegion);if(!m)return{html:`<section class="nc-departure-map" aria-label="マップ" data-map-level="world">
    <div class="nc-departure-terrain">
      <div class="nc-terrain-heading"><small>地域を選ぶ</small><h2>魔界の地図</h2></div>
      ${Cn(f)}
      <div class="nc-terrain-position nc-location"><span><small>現在地</small> <strong data-exploration-location>${F(d.location.label)}</strong></span>
        <small>拠点 / 安全点</small></div>
    </div>${sr(e,`map`)}</section>`,primaryAction:void 0};let h=dt(e,o),g=r(e),_=o&&e.campaign?xn(e.campaign.connectedThrough):void 0,v=m.id===bn,y=h.filter(e=>st(e)&&(e.id===`campaign-enter`?_?.id===m.id:v)),b=i.mapDestination?y.find(e=>e.id===i.mapDestination):y.length===1&&!g?.unitedFlow?y[0]:void 0,x=v?h.find(e=>e.id===`begin`):void 0,S=x&&{label:x.label,description:x.description,reason:ct(e,x.operation,o)},C=S&&i.mapDestination===`D1_ENTRY`,T=b?ct(e,b.operation,o):C?S.reason:i.mapDestinationName?`この行き先へは今は出発できません。行き先を選び直してください。`:``,E=e.world?s(e):void 0,D=ee(e),O=l(e),k=u(e),A=w(e),j=t(e),M=c(e),[te,...ne]=Lr(e),re=e.inventory.equipment,ie=re?.items.find(e=>e.id===re.equipped.WEAPON),N=t=>t===`OLD_SLUICE`?`崩落街道の先にある古い水門。手前で強化素材を回収するか、奥の怨霊とボスへ挑める。`:t===`OLD_TOWN_GUARDHOUSE`?`旧水門跡の先にある旧市街の番所。見張り場の戦闘後、消耗に合わせて三つの進路を選べる。`:t===`BELL_TOWER_RUINS`?`旧市街の番所の先にある鐘楼跡。表と裏の経路で鐘の銘板を3枚集めると、頂上の中ボスへ挑める。`:t===`COLLAPSED_BARRACKS`?`鐘楼跡の先にある崩れた兵舎。手掛かりを2件そろえると、奥の骸骨隊長へ挑める。`:t===`INNER_OSSUARY`?`崩れた兵舎の先にある王都内郭の納骨路。手掛かりを2件そろえると、奥の重殻蟲へ挑める。`:t===`EXECUTION_HALL`?`王都内郭の納骨路の先にある執行の間。封印台で通行鍵を得て、地域ボス「深淵執行者」へ挑める。`:t===`campaign-enter`&&e.campaign?g?.unitedFlow&&e.campaign.connectedThrough===1?`崩落街道の先に開いた道。`:`連絡路の深度 `+e.campaign.connectedThrough+` から再開`:g?.unitedFlow?`王都の入口から崩落街道を探索する。`:d.complete?`王都の入口を再訪。街道や見つけた横道へ。`:e.story?.results.NBO_FIRST?`街道の調査を続ける。`:`王都の入口から崩れた街道へ。`,ae=y.map(t=>({id:t.id,name:t.id===`D1_ENTRY`?Jt+` · `+t.title:t.id===`OLD_SLUICE`||t.id===`OLD_TOWN_GUARDHOUSE`||t.id===`BELL_TOWER_RUINS`||t.id===`COLLAPSED_BARRACKS`||t.id===`INNER_OSSUARY`||t.id===`EXECUTION_HALL`?t.title:$e(e,t),status:t.id===`OLD_SLUICE`?D.cleared?`突破済み`:D.visited?`訪問済み`:`未踏`:t.id===`OLD_TOWN_GUARDHOUSE`?O.cleared?`突破済み`:O.visited?`訪問済み`:`未踏`:t.id===`BELL_TOWER_RUINS`?k.cleared?`突破済み`:k.visited?`訪問済み`:`未踏`:t.id===`COLLAPSED_BARRACKS`?A.cleared?`突破済み`:A.visited?`訪問済み`:`未踏`:t.id===`INNER_OSSUARY`?j.cleared?`突破済み`:j.visited?`訪問済み`:`未踏`:t.id===`EXECUTION_HALL`?M.regionCleared?`地域制覇済み`:M.cleared?`突破済み`:M.visited?`訪問済み`:`未踏`:t.id===`campaign-enter`?g?.unitedFlow&&e.campaign?.connectedThrough===1?`出発可能`:`確保済み`:e.expedition.visitedSiteIds?.some(e=>e===t.id)?`訪問済み`:`未踏`})),P=ae.find(e=>e.id===b?.id),oe=P?.id===`D1_ENTRY`?a(e).filter(e=>e.status===`ACCEPTED`):[],se=h.filter(e=>e.id!==`begin`&&!st(e)&&(e.id===`campaign-update`?_?.id===m.id:v)).map(t=>{let n=ct(e,t.operation,o);return`<div><button type="button" data-route-choice="${F(t.id)}"${n?` disabled aria-description="${F(n)}"`:``}>${F(t.label)}</button>
      <p>${F(n||t.description)}</p></div>`}).join(``),ce=`<section class="nc-map-selection" aria-label="再出撃の確認" data-departure-summary>
    <p>HP ${te.hp}/${te.maxHp} · SP ${te.sp}/${te.maxSp}${E?.contact?` · 携行薬 `+E.contact.medicine+`個`:``}</p>
    <p data-map-party>${ne.length?`出撃する死霊 `+ne.length+` / `+p(e)+`体 · `+ne.map(e=>F(e.name)).join(`、`):`主人公のみで出撃`}</p>
    ${ie?`<p data-map-weapon>主武器 ${F(ie.name)} +${ie.plusLevel}</p>`:``}
    ${ne.length?`<details><summary>死霊の方針・HP・SP</summary><ul>${ne.map(e=>`<li data-expedition-actor="${F(e.id)}">${F(e.name)} · ${F(e.detail)} · HP ${e.hp}/${e.maxHp} · SP ${e.sp}/${e.maxSp}</li>`).join(``)}</ul></details>`:``}
    ${re?`<details><summary>装着中の武具5点</summary><ul>${fe.map(e=>{let t=re.items.find(t=>t.id===re.equipped[e]);return`<li>${F(t.name)} +${t.plusLevel}</li>`}).join(``)}</ul></details>`:``}
    <div class="nc-map-preparation" aria-label="出発前の準備">
      <button type="button" data-map-preparation="prep">武具</button>
      <button type="button" data-map-preparation="roster">死霊の編成</button>
      <button type="button" data-map-preparation="growth">成長</button>
    </div>
  </section>`;return{html:`<section class="nc-departure-map" aria-label="マップ" data-map-level="region">
    <div class="nc-departure-terrain">
      <div class="nc-terrain-heading nc-region-heading"><div><small>エリアを選ぶ</small><h2>${F(m.label)}${m.cleared?`（制覇済み）`:``}</h2></div>
        <button type="button" data-map-world>地域選択へ</button></div>
      ${Dn(e,ae,C?`D1_ENTRY`:b?.id,v,!!S)}
      <div class="nc-terrain-position nc-location"><span><small>現在地</small> <strong data-exploration-location>${F(d.location.label)}</strong></span>
        <small>拠点 / 安全点</small></div>
      ${P?`<section class="nc-terrain-detail" aria-label="選んだ行き先">
        <small>${F(P.status)}</small><h3>${F(P.name)}</h3>
        <p${P.id===`campaign-enter`?` data-departure-destination`:``}>${F(N(P.id))}</p>
        ${P.id===`D1_ENTRY`?zr(e):P.id===`OLD_SLUICE`?`<p data-district-clues>${D.cleared?`突破済み`:D.visited?`発見済み ${D.exploredCount} / ${D.totalCount}`:`探索可能`}</p>`:P.id===`OLD_TOWN_GUARDHOUSE`?`<p data-district-clues>${O.cleared?`突破済み`:O.visited?`発見済み ${O.exploredCount} / ${O.totalCount}`:`探索可能`}</p>`:P.id===`BELL_TOWER_RUINS`?`<p data-district-clues>${k.cleared?`突破済み`:k.visited?`発見済み ${k.exploredCount} / ${k.totalCount} · 鐘の銘板 ${k.cluesCount} / ${k.requiredClues}`:`探索可能`}</p>`:P.id===`COLLAPSED_BARRACKS`?`<p data-district-clues>${A.cleared?`突破済み`:A.visited?`発見済み ${A.exploredCount} / ${A.totalCount} · 手掛かり ${A.cluesCount} / ${A.requiredClues}`:`探索可能`}</p>`:P.id===`INNER_OSSUARY`?`<p data-district-clues>${j.cleared?`突破済み`:j.visited?`発見済み ${j.exploredCount} / ${j.totalCount} · 手掛かり ${j.cluesCount} / ${j.requiredClues}`:`探索可能`}</p>`:P.id===`EXECUTION_HALL`?`<p data-district-clues>${M.regionCleared?`陥没した王都を制覇済み`:M.cleared?`突破済み`:M.visited?`発見済み ${M.exploredCount} / ${M.totalCount}`:`地域ボスへ挑戦可能`}</p>`:``}
        ${oe.map(e=>`<p>依頼「${F(e.title)}」 · 行き先 ${F(e.tileLabel)}</p>`).join(``)}
      </section>`:C?`<section class="nc-terrain-detail" aria-label="選んだ行き先">
        <h3>${Jt}</h3><p>${F(S.description)}</p>${zr(e)}
      </section>`:``}
    </div>
    ${y.length>1&&!b&&!T?`<p>出発する地点を選んでください。</p>`:``}
    ${P?.id!==`campaign-enter`&&ae.some(e=>e.id===`campaign-enter`)?`<p class="nc-terrain-resume" data-departure-destination>${F(N(`campaign-enter`))}</p>`:``}
    ${T?`<p role="status">${F(T)}</p>`:``}
    ${se?`<div class="nc-map-actions">${se}</div>`:``}
    ${ce}${sr(e,`map`)}
    </section>`,primaryAction:C&&x?{id:`begin`,label:x.label,operation:x.operation,disabled:!!T,reason:T}:b&&!T?{id:`depart-map`,label:`エリアに入る`,operation:b.operation}:y.length?{id:`depart-map`,label:`エリアに入る`,disabled:!0,reason:T||`マップで行き先を選んでください。`}:void 0}}function Vr(e,t,i,a,o=!1){let c=i.lastBattle,l=c&&e.combat?.encounterId===c.encounterId&&(e.campaign?.active?e.campaign.depth===e.combat.depth:e.story?.encounters[c.encounterId]?.siteId===e.expedition.siteId)?fn(c,e):``;if(e.campaign?.active)return Rr(e,t,l,a,o);let u=n(e),d=dt(e,o).filter(e=>e.id!==`B0`),f=r(e);if(f?.current&&!u.pendingAcquisitions.length){let n=f.unitedFlow?[]:d.filter(e=>e.operation.kind===`OPENING_INVESTIGATE`),r=d.find(e=>e.id===`return`),i=Lr(e),o=e.world?s(e).contact?.medicine:void 0;return`<section class="nc-exploration" data-exploration-mode="district-board" aria-label="深度1の探索">
      ${_r(f,Ct(e),!!e.world?.manualPause,i,o)}
      ${n.length?`<div class="nc-choice-list">${n.map(e=>t(e.id,e.label,e.operation)).join(``)}</div>`:``}
      ${r&&!f.next.includes(`exit`)&&!f.next.includes(`sluice_exit`)&&!f.next.includes(`guardhouse_exit`)&&!f.next.includes(`c_exit`)&&!f.next.includes(`barracks_exit`)&&!f.next.includes(`ossuary_exit`)&&!f.next.includes(`execution_exit`)?`<nav class="nc-field-return nc-return-controls" aria-label="帰路">${Yt.returnButton(`return`)}</nav>`:``}
      ${l}${a}${Yt.resources(i)}${sr(e,`field`)}
    </section>`}let p=yt(e),m=at(e,d)?.id,h=bt(e)[0],g=d.map(t=>{let n=ct(e,t.operation,o),r={id:t.id,title:t.title,label:t.label,kind:ft(e,t),description:t.description,reason:n,recommended:t.id===m&&!n};if(t.operation.kind===`OPENING_MOVE`){r.marker=`path`;let n=e.expedition.visitedSiteIds?.some(e=>e===t.id);r.backtrack=t.title===h,r.backtrack&&(r.label=t.title+`へ戻る`),t.id===`D1_SIDE_SHELL`?(r.label=`殻の跡をたどる`,r.position=`left`):t.id===`D1_SIDE_WISP`&&(r.label=`淡い灯を追う`,r.position=`right`),r.discovery=(r.backtrack?t.id===p?.id?`来た道`:`帰路`:t.id===`D1_SAFE`?`安全点`:r.kind===`寄り道`?`脇道`:u.location.id===`D1_STREET`?`本道`:`道`)+(n?` · 訪問済み`:` · 未踏`)}else if(t.operation.kind===`OPENING_INVESTIGATE`)r.marker=`inspect`,r.description=t.id===`SURVEY_STREET`?`瓦礫の先へ抜けられるか探る。`:``;else if(t.operation.kind===`OPENING_ENCOUNTER`){let e=A.encounter(t.operation.definitionId),n=e.origin===`UNKNOWN`?void 0:e.speciesId,i=ae(`ENEMY`,n);r.marker=`encounter`,r.label=t.title+`と戦う`,r.discovery=r.kind===`任意の再戦`?`任意の再戦`:e.rank===`ELITE`?`強敵`:``,r.art=`<svg class="nc-field-enemy" viewBox="0 0 72 68" aria-hidden="true">`+St[i]+`</svg>`}return r}),_=Lr(e),v=lt(e,u.location.id),y=u.location.id===`D1_STREET`?e.story?.results.NBO_SURVEY?`瓦礫の先に石畳が続く。脇には殻を引きずった跡と、淡い灯が見える。`:`瓦礫が街道を塞いでいる。隙間から向こう側が見える。`:``,b=(u.pendingAcquisitions.length?`<p class="nc-advice">所持 `+e.ownership.ownedIds.length+` / 12体。身体の扱いは一つだけ選べます。選択後に前進・帰還ができます。</p>`:``)+(u.location.safe?`<p class="nc-advice">ここは安全点です。準備で回復・編成できます。移動や再読込だけでは回復しません。</p>`:``);return Yt.render({siteId:u.location.id,location:u.location.label,depth:u.location.depth,safe:u.location.safe,scenery:Ct(e),observation:y,party:_,routes:g,arrival:p?.label,area:{region:xn(u.location.depth??1)?.label??``,name:Jt,progress:zr(e),footprint:v},contextHtml:b,resultHtml:l,storyHtml:a,worldHtml:sr(e,`field`)})}function Hr(e,t,i,s,c=v(e),l=!1,u){let d=new Map,f=(t,n,r,i=ct(e,r,l))=>(i||d.set(t,r),`<div class="no-action"><button type="button" data-run="${t}" ${i?`disabled aria-description="`+F(i)+`"`:``}>${F(n)}</button>${i?`<small>`+F(i)+`</small>`:``}</div>`),p=n(e),m=e.campaign?.active?T(e):void 0,h=r(e),_=m?.label??h?.tiles.find(e=>e.status===`current`)?.label??p.location.label,y=m?`CAMPAIGN_D`+m.depth:h?.areaId===`OLD_SLUICE`?`OLD_SLUICE`:h?.areaId===`OLD_TOWN_GUARDHOUSE`?`OLD_TOWN_GUARDHOUSE`:h?.areaId===`BELL_TOWER_RUINS`?`BELL_TOWER_RUINS`:h?.areaId===`COLLAPSED_BARRACKS`?`COLLAPSED_BARRACKS`:h?.areaId===`INNER_OSSUARY`?`INNER_OSSUARY`:h?.areaId===`EXECUTION_HALL`?`EXECUTION_HALL`:p.location.id,b=o(e,`HISTORY`),S=b.entries.find(e=>e.entryId===b.cursor?.entryId),C=S?.siteId===y&&t===(I(e)?`home`:`explore`),ee=b.cursor,w,E,O=Object.hasOwn(wr,i.prepCategory)?i.prepCategory:`directory`;if(ee&&S&&(C||t===`quests`&&i.questCategory!==`results`)){let n=C?Ct(e)+xt(e):``,r=ee.pageIndex,i=`<div class="nc-story-controls">
      ${f(`close-story`,t===`quests`?`一覧へ戻る`:`閉じる`,{kind:`STORY_CLOSE`})}
      ${f(`next-story`,r+1<S.pages.length?`話を続ける`:`読み終える`,{kind:`STORY_NEXT`})}
    </div>`;return{site:_,commands:d,primaryAction:E,storyActions:i,html:`<main class="no-stage nb-zero-stage" data-screen="${t}" data-dialogue-view="${C?`scene`:`record`}">
        <h1 class="nb-stage-title" tabindex="-1">${F(S.title)}</h1>
        ${s?`<div role="status" class="no-notice">${F(s)}</div>`:``}
        ${nr(S,r,n)}
      </main>`}}switch(t){case`roster`:w=jr(e,i,f),i.returnToMap&&I(e)?E={id:`primary-back-to-map`,label:`マップへ戻る`,tab:`explore`}:i.prepReturnToResult&&(E={id:`primary-results`,label:`冒険の成果へ戻る`,tab:`quests`});break;case`prep`:w=Nr(e,i,f,O,u),O===`recovery`?E={id:`primary-recover`,label:`主人公と死霊を全回復`,operation:{kind:`RECOVER`}}:i.returnToMap&&I(e)?E={id:`primary-back-to-map`,label:`マップへ戻る`,tab:`explore`}:i.prepReturnToResult?E={id:`primary-results`,label:`冒険の成果へ戻る`,tab:`quests`}:I(e)||(E={id:`primary-explore-cta`,label:`探索へ戻る`,tab:`explore`});break;case`quests`:w=Fr(e,i,f,c,b,l);break;case`explore`:{if(I(e)){let t=Br(e,i,l);w=t.html,E=t.primaryAction;break}let t=p.pendingAcquisitions[0];if(t&&c.lastBattle?.body?.opportunityId===t.opportunityId){let n=e.world?.manualPause?`冒険を再開してから選べます。`:``,r=t.choices.map(e=>{let r=sn[e],i={kind:`ACQUIRE`,opportunityId:t.opportunityId,choice:e};if(m)return f(`campaign-body-`+e,r,i,n);let a=t.opportunityId+`_`+e;return`<button type="button" data-route-choice="`+F(a)+`" data-choice-kind="身体の扱い"`+(n?` disabled aria-description="`+F(n)+`"`:``)+`>`+F(r)+`</button>`}).join(``);w=pn(c.lastBattle,e,r,t.bindingChanceBps);break}w=Vr(e,f,c,Ir(b,y,f),l),!l&&e.campaign?.active&&!t&&(E={id:`primary-return-home`,label:`拠点へ帰還する`,operation:{kind:`CAMPAIGN_RETURN`}});break}case`home`:{let t=!I(e),n=e.campaign?.active?{kind:`CAMPAIGN_RETURN`}:{kind:`RETURN`},r=t?ct(e,n,l):``,i=t?R(`<h2>現在は遠征中です</h2><p>拠点の表示を開いています。帰還はまだ確定していません。</p>`+(r?`<p>`+F(r)+`</p>`:``)+`<button type="button" data-tab="explore">冒険へ戻る</button>`)+`<section class="nc-hub-preparation" aria-label="拠点の施設">
          <h2>拠点の施設</h2>
          ${Er(e)}
        </section>`:``,o=e.identity.protagonistId,s=e.inventory.resourcesByOwner[o],u=x(e,o),d=c.journeys.at(-1),m=g(e),h=m?`<section class="no-panel nc-region-clear-banner" data-region-cleared="${F(m.regionId)}" aria-label="地域の制覇記録">
        <small>地域制覇</small>
        <h2>${F(m.regionLabel)}を制覇した</h2>
        <p>執行の間で深淵執行者を退け、${F(m.regionLabel)}の制覇を記録しました。</p>
      </section>`:``,_=a(e),v=_.find(e=>e.status===`ACCEPTED`)??_.find(e=>e.status===`AVAILABLE`),S=v?`<button type="button" class="nc-hub-request-banner" data-request-journal="${F(v.id)}">
            <span class="nc-hub-request-head">
              <small>${v.status===`ACCEPTED`?`進行中の依頼`:`受注可能な依頼`}</small>
              <strong>${F(v.title)}</strong>
            </span>
            <small class="nc-hub-request-progress">${F(v.status===`ACCEPTED`?`受注済み · `+v.objectiveText:`未受注 · `+v.objectiveText)}</small>
          </button>`:``;w=t?i:`<section class="nc-home" aria-label="拠点での準備">
        <div class="nc-hub-journey">
          ${Ct(e)}
          <div class="nc-hub-party">${xt(e)}<div>
            ${p.canBegin?`<div class="no-objective">`+B(`現在の目的`,`王都の入口を目指す`)+`</div>`:Sr(e,l)}
            <p>勇者 Lv.${e.progression.hero.level} · HP ${s.hp}/${u.maxHp} · SP ${s.sp}/${u.maxSp}</p>
          </div></div>
          ${S}
        </div>
        ${h}
        <button type="button" data-tab="explore" data-hub-action="descent">冒険に出る <small>マップ</small></button>
        <section class="nc-hub-preparation" aria-label="拠点の施設">
          <h2>拠点の施設</h2>
          ${Er(e)}
        </section>
        ${d?mn(d):``}
        ${e.rules.rulesetVersion===`NB-SUPPLY-CONTACT-1.0.0`?f(`upgrade-cycle`,`冒険の最新版へ切り替える`,{kind:`UPGRADE_EXECUTION`,rulesetVersion:j}):``}
        ${Ir(b,y,f)}
        </section>`,E=t?{id:`primary-return-home`,label:`拠点へ帰還する`,operation:n,disabled:!!r,reason:r}:void 0;break}}let k=e.combat?.phase===`SETTLED`&&[`DEFEAT`,`RETREAT`].includes(e.combat.outcome??``)&&[`home`,`explore`].includes(t)?`<section class="nc-recovery" aria-label="再挑戦の準備">
    <h2>${e.combat.outcome===`DEFEAT`?`敗北後の立て直し`:`撤退後の立て直し`}</h2>
    <p>現在地：${F(_)} / ${e.expedition.location===`SAFE`?`安全点`:`遠征中`}。${D(e.rules.rulesetVersion)?`拠点に着くとHPとSPが回復します。`:`帰還・再読込だけでは回復しません。`}</p>
    <p>所持死霊 ${e.ownership.ownedIds.length}体 / ${e.inventory.wallet.col} Col。個体と育成は保存されています。</p>
    ${kr(e,e.identity.protagonistId)}
    <p>${e.expedition.location===`SAFE`?`回復・必要な再構成と準備を済ませ、探索から再挑戦できます。`:`戦闘から退いただけで、まだ遠征中です。安全点への帰還を選んでください。`}</p>
    ${z(e.expedition.location===`FIELD`?f(`recovery-return`,`帰還して準備する`,{kind:e.campaign?.active?`CAMPAIGN_RETURN`:`RETURN`}):`<button type="button" data-recovery-go="recovery">回復・再構成を確認</button>`,`<button type="button" data-recovery-go="training">技と準備を見直す</button>`)}
    </section>`:``,A=t===`explore`&&p.pendingAcquisitions.length>0,M=t===`quests`&&i.questCategory===`results`?c.journeys.find(e=>e.id===i.journeyResult)??c.journeys.at(-1):void 0,te=!!M,ne=M?.status===`IN_PROGRESS`,re=t===`roster`||A,ie=t===`home`&&I(e)&&c.journeys.length>0&&s.startsWith(`拠点へ帰還しました。`)||te&&s.startsWith(`拠点へ帰還しました。`)||A&&s.startsWith(`勝利`)?``:s,N=t===`explore`&&c.lastBattle?dn(c.lastBattle,e):``;if(E?.operation){let t=ct(e,E.operation,l);t?(E.disabled=!0,E.reason=t):d.set(E.id,E.operation)}return{site:_,commands:d,primaryAction:E,html:`<main class="no-stage nb-zero-stage" data-screen="${t}"${t===`prep`?` data-prep-view="${O}"`:``}>
      <header class="nb-stage-header ${re?`nb-visually-hidden`:``}">
        ${t===`prep`||te||t===`explore`&&I(e)?``:`<small class="nb-stage-badge">${yr[t]}</small>`}
        <h1 tabindex="-1" class="nb-stage-title">${te?ne?`冒険の記録`:`帰還精算`:t===`roster`?`死霊の編成`:t===`prep`?wr[O]:t===`explore`&&I(e)?`マップ`:F(_)}</h1>
        ${t===`prep`?Mr(O,I(e)):``}
      </header>
      <div role="status" class="no-notice" ${ie?``:`hidden`}>${F(ie)}</div>
      ${N}
      ${t===`home`?``:k}
      ${w}
      ${t===`home`?k:``}
    </main>`}}function Ur(){try{let e=new URLSearchParams(window.location.search);return e.get(`legacyCampaign`)===`1`?(sessionStorage.setItem(ut,`1`),!0):e.get(`legacyCampaign`)===`0`?(sessionStorage.removeItem(ut),!1):sessionStorage.getItem(ut)===`1`}catch{return!1}}var Wr=Ur(),V=document.querySelector(`#nb-opening`);V&&V.classList.add(`nb-zero-base-root`);var H=new h(new b(indexedDB)),U={},W=new Qe,Gr=`necromance-opening-motion`;try{W.set(`motion`,localStorage.getItem(Gr)!==`off`)}catch{}var Kr=new S,G={},qr=``,K,q=`home`,J=``,Jr=!1,Y=`loading`,Yr=[],Xr=`<button type="button" data-reset-save aria-haspopup="dialog">セーブを消して最初から始める</button>`,Zr=!1,Qr=!1,$r,ei=320,ti=48,ni=ei,ri=new Map,ii,X,ai,oi,si,ci,li;function ui(){window.clearTimeout(ci),ci=void 0,si=void 0}function di(e){ui(),si=e,ci=window.setTimeout(()=>{si=void 0,ci=void 0;let t=V.querySelector(`[data-gear-open-slot="${e}"][data-just-equipped]`);t&&(delete t.dataset.justEquipped,t.classList.remove(`is-just-equipped`),t.querySelector(`.nc-slot-equipped-flash`)?.remove())},2800)}var Z=()=>K?.combat&&K.combat.phase!==`SETTLED`,fi=`necromance-opening-reader`;function pi(e,t){try{let[n,r,i]=(sessionStorage.getItem(fi)??``).split(`|`);if(n===e.worldId&&r===t&&(i===`home`||i===`explore`))return I(e)?`home`:`explore`}catch{}return`quests`}function mi(e){try{let t=e.presentation?.narrative?.cursor;t?sessionStorage.setItem(fi,[e.worldId,t.entryId,q].join(`|`)):sessionStorage.removeItem(fi)}catch{}}var hi=[],gi=0,_i=0;function vi(e,t){if(e.length===0)return null;let n=[...e].sort((e,t)=>e-t);return n[Math.min(n.length-1,Math.max(0,Math.ceil(t/100*n.length)-1))]}Object.defineProperty(window,"__nbOpeningMetrics",{configurable:!0,value:{samples:hi,get hiddenPauses(){return gi},get resumes(){return _i},clear(){hi.length=0,gi=0,_i=0},summary(){let e=hi.map(e=>e.inputAcceptedMs),t=hi.map(e=>e.saveCommittedMs),n=hi.map(e=>e.presentationStartedMs),r=hi.map(e=>e.controlRestoredMs);return{count:hi.length,inputAcceptedP50Ms:vi(e,50),inputAcceptedP95Ms:vi(e,95),saveCommittedP50Ms:vi(t,50),saveCommittedP95Ms:vi(t,95),presentationStartedP50Ms:vi(n,50),presentationStartedP95Ms:vi(n,95),controlRestoredP50Ms:vi(r,50),controlRestoredP95Ms:vi(r,95),maxInputAcceptedMs:e.length?Math.max(...e):null,hiddenPauses:gi,resumes:_i}}}});function yi(){if(window.clearTimeout($r),Jr||Y!==`ready`||document.hidden||K?.world?.manualPause||K?.presentation?.narrative?.cursor||K?.combat?.phase!==`AUTO_PENDING`)return;let e=K.revision;$r=window.setTimeout(()=>{Jr||Y!==`ready`||document.hidden||K?.revision!==e||K.world?.manualPause||K.presentation?.narrative?.cursor||K.combat?.phase!==`AUTO_PENDING`||$({kind:`ADVANCE`})},ni)}document.addEventListener(`visibilitychange`,()=>{H.setWorldHidden(document.hidden),document.hidden?(gi++,W.stopSword()):_i++,yi()});function bi(){if(typeof crypto.randomUUID==`function`)return crypto.randomUUID();let e=crypto.getRandomValues(new Uint8Array(16));e[6]=e[6]&15|64,e[8]=e[8]&63|128;let t=Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``);return[t.slice(0,8),t.slice(8,12),t.slice(12,16),t.slice(16,20),t.slice(20)].join(`-`)}function xi(t,n=``,r){let i=`<button type="button" class="nc-session-button" data-session-settings aria-haspopup="dialog">${K?.world?.manualPause?`中断中`:K?.world?`中断・設定`:`表示設定`}</button>`;if(r)return`<header class="nb-frame-header nc-battle-header">
    <h1 tabindex="-1">${F(r.where)}</h1><span data-count>${r.count} CTB</span>${i}
  </header><div data-opening-stage class="nb-zero-stage-container">${t}</div><footer class="nb-frame-footer"></footer>`;let a=K?.inventory?.wallet?.col??0,o=K?.inventory?.wallet?.researchRemnants??0,s=K&&q===`explore`&&!I(K),c=K&&e(K)&&!K.campaign?.active&&q===`quests`&&U.questCategory===`results`,l=!s&&!c&&!Z()&&!Qr?K?.world:void 0,u=`<strong class="nb-zero-header-title">ネクロマンスブレイブ</strong>`,d=l?`<button type="button" class="nc-clock-entry" data-open-world="clock" aria-haspopup="dialog" aria-label="世界時間 ${l.tick} tick">
      ${u}<span class="nb-zero-header-meta"><b data-world-tick>${l.tick}</b> tick</span></button>`:u+(!s&&!K?.world?`<span class="nb-zero-header-meta">魔界の序盤</span>`:``);return`
    <header class="nb-frame-header nb-zero-header${s?` nb-field-header`:``}">
      <div class="nb-zero-header-left">
        <span class="nb-header-gem"></span>
        ${d}
      </div>
      <div class="nb-zero-header-right">
        <div class="nb-res-pill">
          <span class="nb-res-label">Col</span>
          <span class="nb-res-num">${a.toLocaleString()}</span>
        </div>
        <div class="nb-res-pill is-magic">
          <span class="nb-res-label">残滓</span>
          <span class="nb-res-num">${o}</span>
        </div>
      </div>
      ${i}
    </header>
    <div data-opening-stage class="nb-zero-stage-container">${t}</div>
    <footer class="nb-frame-footer nb-zero-thumb-console">${n}</footer>
  `.trim()}function Si(e){return e.rules.rulesetVersion===`NB-NARRATIVE-1.0.0`||Fe(e.rules.rulesetVersion)}function Ci(e){return e.campaign?.active?T(e).label:n(e).location.label}function wi(){let e={loading:[`保存を確認しています`,`この端末の冒険を探しています。`],starting:[`冒険を始めています`,`この端末に冒険を保存しています。`],restoring:[`端末の保存を復元しています`,`現在のデータを退避し、選んだバックアップに戻しています。`],ready:[`ネクロマンスブレイブ`,`親友の魂とともに、魔族の勇者は魔界を下る。`],recovery:[`端末の保存を確認`,J],unsupported:[`この画面では開けない保存`,J]}[Y],t=Y===`loading`||Y===`starting`||Y===`restoring`,n=Y===`ready`?`<button type="button" class="nc-entry-action" data-start>冒険を始める</button>`:Y===`recovery`?`<button type="button" class="nc-entry-action" data-reload>保存を読み直す</button>`:``,r=Y===`recovery`&&Yr.length?`
    <section class="nc-entry-backups" aria-label="端末のバックアップ">
      <h2>端末のバックアップ</h2>
      ${Yr.map(({index:e,save:t})=>`<button type="button" data-review-backup="${e}" aria-haspopup="dialog">${F(Ci(t))} · 保存番号 ${t.revision}</button>`).join(``)}
    </section>`:``;return`
    <main class="nc-entry" aria-labelledby="nc-entry-heading">
      <div class="nc-entry-scene" aria-hidden="true">${mt(`outpost`)}</div>
      <div class="nc-entry-content">
        <h1 id="nc-entry-heading" tabindex="-1">${F(e[0])}</h1>
        <p${t?` role="status"`:``}>${F(e[1])}</p>
        ${n}
        ${r}
        ${!t&&H.hasStoredSave()?Xr:``}
        ${t?``:`<a class="nc-entry-back" href="./">タイトル選択へ戻る</a>`}
      </div>
    </main>`}function Q(e=!1){let t=e&&q===`roster`?V.querySelector(`[data-screen="roster"]`):null,n=e&&q===`prep`&&U.prepCategory===`link`?V.querySelector(`.nc-link-growth`):null,r=(t??n)?.closest(`[data-opening-stage]`)?.scrollTop,i=document.activeElement,a=t&&i instanceof HTMLElement&&i.dataset.rosterAction?i.dataset.actorId:void 0,o=e&&i instanceof HTMLElement&&V.contains(i)?[`select`,`run`,`command`,`tab`,`battlePanel`,`routeChoice`,`mapRegion`,`gearMode`,`gearOpenSlot`,`gearSelectItem`,`shopSlot`,`rosterPage`,`rosterInspect`].find(e=>i.dataset[e]):void 0,s=o&&i instanceof HTMLElement?i.dataset[o]:void 0;X?.close(!1),X=void 0,ai=void 0,oi=void 0,ri=new Map,ii=void 0;let c=K;V.dataset.sessionMotionEnabled=String(W.motion);let l=Y!==`ready`||!c;if(l)V.dataset.openingEntry=Y,V.innerHTML=wi();else if(Z()||Qr){delete V.dataset.openingEntry;let e=Et(c,G,Zr,W,!0);ri=e.commands,V.innerHTML=xi(e.html+(J&&!Qr?`<p role="status" class="no-notice">${F(J)}</p>`:``),``,e),Ti(e.highlightedTarget,e.targetCandidates),W.attachSword(V,c)}else{delete V.dataset.openingEntry;let e=Hr(c,q,U,J,Kr.read(c),Wr,si);ri=e.commands,ii=e.primaryAction;let t=``;if(e.primaryAction){let n=e.primaryAction,r=n.tab?`data-tab="${F(n.tab)}"`:``,i=n.disabled?`disabled aria-description="${F(n.reason??``)}"`:``;t=`<div class="nb-primary-action-deck"><button type="button" class="nb-primary-btn" data-primary-action="${F(n.id)}" ${r} ${i}><span>${F(n.label)}</span></button></div>`}V.innerHTML=xi(e.html,`${e.storyActions??t}<nav class="no-nav" aria-label="冒険の画面">${Object.entries(vr).map(([e,t])=>xr(e,e===`explore`&&I(c)?`マップ`:t,q===e)).join(``)}</nav>`)}l||Z()||Qr||Ze(V);let u=V.querySelector(`[data-screen="roster"]`),d=(u??(n&&V.querySelector(`.nc-link-growth`)))?.closest(`[data-opening-stage]`);d&&r!==void 0&&(d.scrollTop=r);let f=a?u?.querySelector(`[data-roster-action][data-actor-id="${CSS.escape(a)}"]:not(:disabled)`):o&&s?V.querySelector(`[data-${o.replace(/[A-Z]/g,e=>`-`+e.toLowerCase())}="${CSS.escape(s)}"]:not(:disabled)`):null,p;u&&o===`run`&&s===`policy`?p=u.querySelector(`[data-select^="policy-"]`):u&&(a||o===`rosterPage`)&&(p=u.querySelector(o===`rosterPage`?`[data-roster-page]:enabled`:`[data-roster-action]:enabled`)??u.querySelector(`[data-select="rosterCategory"]`));let m=s===`allocate-link`?V.querySelector(`[data-select="linkPreset"]`):null;e&&(f??p??m??V.querySelector(`h1`))?.focus({preventScroll:!0})}function Ti(e,t){V.querySelectorAll(`[data-art-actor]`).forEach(n=>{let r=!!e&&n.dataset.artActor===e;n.toggleAttribute(`data-battle-targeted`,r);let i=n.querySelector(`[data-arena-target]`);i&&(i.hidden=!t.includes(n.dataset.artActor),i.setAttribute(`aria-pressed`,String(r)))})}function Ei(e,t=!1){let n=V.querySelector(`[data-live-battle]`),r=n?.querySelector(`[data-battle-controls]`);if(!K||!n||!r)return;let i=r.querySelector(`.nc-battle-sheet-body`)?.scrollTop??0,a=Et(K,G,Zr,W,!0);ri=a.commands,r.innerHTML=a.controlsHtml,n.dataset.battleSheetOpen=String(a.sheetOpen),Ti(a.highlightedTarget,a.targetCandidates);let o=r.querySelector(`.nc-battle-sheet-body`);if(o&&!t&&(o.scrollTop=i),t){let e=n.closest(`[data-opening-stage]`);e&&(e.scrollTop=0)}e&&r.querySelector(e)?.focus({preventScroll:!0})}function Di(){G={};let e=qr||`[data-battle-panel="skills"]`;Ei(e,!0),V.querySelector(e)?.scrollIntoView({block:`nearest`}),qr=``}function Oi(e){if(!I(e)||e.combat&&e.combat.phase!==`SETTLED`||e.world?.manualPause||e.presentation?.narrative?.cursor||e.ownership.opportunities.some(e=>e.choice===null))return;let t=e.rules.rulesetVersion;if([`NB-SUPPLY-CONTACT-1.5.0`,`NB-SUPPLY-CONTACT-1.6.0`,`NB-SUPPLY-CONTACT-1.7.0`,`NB-SUPPLY-CONTACT-1.8.0`,`NB-SUPPLY-CONTACT-1.9.0`,`NB-SUPPLY-CONTACT-1.10.0`,`NB-SUPPLY-CONTACT-1.11.0`].includes(t))return se;if([`NB-CAMPAIGN-ENTRY-1.13.0`,`NB-EQUIPMENT-1.2.0`,`NB-WORLD-FACTIONS-1.2.0`,`NB-CAMPAIGN-ENTRY-1.14.0`,`NB-EQUIPMENT-1.3.0`,`NB-WORLD-FACTIONS-1.3.0`,`NB-CAMPAIGN-ENTRY-1.15.0`,`NB-EQUIPMENT-1.4.0`,`NB-WORLD-FACTIONS-1.4.0`].includes(t))return ye(t)}async function ki(e=!1,t){if(!Jr){Jr=!0,Y=t===void 0?`loading`:`restoring`,Yr=[],Q(e);try{let e=t===void 0?await H.load():await H.restoreBackup(t);if(e?.rules.rulesetVersion===`NB-SUPPLY-CONTACT-1.2.0`)await H.dispatch(ot(e,{kind:`UPGRADE_EXECUTION`,rulesetVersion:ie})),e=H.snapshot();else if(e){let t=Oi(e);t&&(await H.dispatch(ot(e,{kind:`UPGRADE_EXECUTION`,rulesetVersion:t})),e=H.snapshot())}if(delete U.mapDestination,delete U.mapDestinationName,delete U.mapRegion,delete U.returnToMap,delete U.prepReturnToResult,delete U.journeyResult,li=void 0,W.cues=[],G={},qr=``,K=e,e&&!Si(e))Y=`unsupported`,J=`この保存の実行版に対応する画面で開いてください。`;else if(e&&Kr.read(e),Y=`ready`,J=t===void 0?``:`バックアップから冒険を復元しました。`,Zr=!!Z(),e?.presentation?.narrative?.cursor){let t=e.presentation.narrative.cursor.entryId;q=pi(e,t),U.questCategory=`story`,U.story=t}else e&&!I(e)?q=`explore`:t!==void 0&&(q=`home`)}catch(e){K=void 0,Y=`recovery`,t===void 0?(Yr=H.backupCandidates().filter(e=>Si(e.save)),J=Yr.length?`現在の保存を開けません。読み直すか、端末のバックアップを確認してください。`:`保存を読み込めませんでした。ブラウザーの保存設定を確認して読み直してください。`):J=Mt(e)===`STORAGE_CONFLICT`?`別のタブで進行が更新されました。保存を読み直してください。`:`バックアップを復元できませんでした。端末の空き容量や保存設定を確認して、保存を読み直してください。`}finally{Jr=!1,Q(e),V.querySelector(`[data-current-story-line]`)?.scrollIntoView({block:`nearest`}),yi()}}}function Ai(e,t){let n=Yr.find(e=>e.index===t)?.save;if(!n)return;let r=Ci(n),i=n.inventory.resourcesByOwner[n.identity.protagonistId],a=n.combat&&n.combat.phase!==`SETTLED`;ji(e,`バックアップを復元`,`
    <dl>
      <div><dt>再開場所</dt><dd>${F(r)}${a?`・戦闘の途中`:``}</dd></div>
      <div><dt>保存番号</dt><dd>${n.revision}</dd></div>
      <div><dt>主人公の状態</dt><dd>HP ${i.hp} / SP ${i.sp}</dd></div>
    </dl>
    <p>現在のデータを退避し、この時点に戻ります。それ以降の進行は引き継がれません。</p>
    <button type="button" data-restore-backup="${t}">このバックアップに戻す</button>`)}async function $(e){if(Jr||Y!==`ready`)return!1;let t=zt(e,Wr);if(t)return J=t,Q(!0),!1;let n=performance.now();Jr=!0,V.setAttribute(`aria-busy`,`true`),V.setAttribute(`aria-disabled`,`true`);let r=performance.now(),i=r;J=``,window.clearTimeout($r),W.stopSword(),H.setWorldHidden(document.hidden);let a=!1,o=!1,s=!1,c=!1,l=!1;try{if(!e&&!K){Y=`starting`,Q(!0);let e=crypto.getRandomValues(new Uint32Array(1))[0];K=await H.start({worldId:bi(),seed:e,rulesetVersion:He}),Y=`ready`,i=performance.now(),l=!0}else if(e&&K){let t=Z(),n=K,r=e.kind===`STORY_OPEN`&&!n.presentation?.narrative?.cursor?Ii():void 0,u=await H.dispatch(ot(K,e));i=performance.now(),K=H.snapshot(),e.kind===`STORY_OPEN`&&(r&&(li={tab:q,position:r}),U.story=e.entryId,mi(K)),n.presentation?.narrative?.cursor&&!K.presentation?.narrative?.cursor&&(o=!0,mi(K)),Kr.observe(n,K),I(n)&&!I(K)&&delete U.journeyResult,I(K)||(delete U.mapDestination,delete U.mapDestinationName,delete U.mapRegion,delete U.returnToMap);let d=e.kind===`WORLD_SET_PAUSE`;d||W.record(n,K,u);let f=e.kind===`ADVANCE`&&n.campaign?.active&&n.combat&&K.combat?.phase!==`SETTLED`&&(n.combat.depth===ke.defenseDepth||n.combat.depth===Ve.depth)&&n.combat.participants.some(e=>e.id===n.combat.activeId&&e.role===`UNDEAD`)&&n.combat.control?.pendingDirective?.actorId!==n.combat.activeId&&W.cues.every(e=>[`hit`,`guard`,`support`,`ineffective`].includes(e.kind));d||(ni=f?ti:ei),a=!d&&W.cues.length>0&&!f,(e.kind===`OPENING_ENCOUNTER`||!t&&Z()||e.kind===`CAMPAIGN_HUNT`||e.kind===`CAMPAIGN_CONFRONT`||e.kind.startsWith(`ACT`))&&(G={},qr=``);let p=Kr.read(K).journeys.at(-1),m=p?.status===`RETURNED`&&p.endRevision===K.revision,h=m||e.kind===`RETURN`||e.kind===`CAMPAIGN_RETURN`||e.kind===`OPENING_BOARD_STEP`&&(e.tileId===`exit`||e.tileId===`sluice_exit`||e.tileId===`guardhouse_exit`||e.tileId===`c_exit`);if(e.kind!==`UPGRADE_EXECUTION`){let e=Oi(K);if(e){let t=K;await H.dispatch(ot(K,{kind:`UPGRADE_EXECUTION`,rulesetVersion:e})),K=H.snapshot(),Kr.observe(t,K)}}if(c=m&&e.kind!==`CAMPAIGN_RETURN`,c?(q=`quests`,U.questCategory=`results`,U.journeyResult=p?.id??``):h?q=`home`:t&&!Z()&&(q=`explore`),e.kind===`UPGRADE_EXECUTION`&&pe(e.rulesetVersion)&&!n.inventory.equipment)q=`prep`,U.prepCategory=`equipment`,U.gearMode=U.gearMode===`forge`||U.gearMode===`shop`?U.gearMode:`equip`,U.gearView=`silhouette`,delete U.gearSelectedItem,J=`切替前の保存を保管し、武具・鍛冶を利用できるようにしました。`;else if(e.kind===`BUY_ITEM`){let e=K.inventory.equipment,t=e?.items.at(-1);t?(U.lastBoughtItemId=t.id,J=`${t.name}を購入しました（所持品 ${e.items.length}/${Je.maxInventoryItems}枠）。`):J=`武具を購入しました。`}else if(e.kind===`WORLD_BUY_MEDICINE`)J=`携行薬を1個買いました。`;else if(e.kind===`CAMPAIGN_REFIT`)J=`予備武器に持ち替えました。`;else if(e.kind===`EQUIP_ITEM`){let t=K.inventory.equipment?.items.find(t=>t.id===e.itemId);U.gearView=`silhouette`,delete U.gearSelectedItem,t&&di(t.slot),J=t?`${t.name}を装着しました。`:`装備を変更しました。`}else if(e.kind===`UPGRADE_ITEM`){let t=n.inventory.equipment?.items.find(t=>t.id===e.itemId),r=K.inventory.equipment?.items.find(t=>t.id===e.itemId),i=t?.equipmentClass===`WORN`&&r?.equipmentClass===`SHOP`;J=r?i?`${r.name}へ作り直しました。`:`${r.name}を +${r.plusLevel} に強化しました。`:`武具を強化しました。`}else if(e.kind===`DISMANTLE_ITEM`)delete U.gearSelectedItem;else if(q===`roster`&&e.kind===`PREPARE`){let e=K.ownership.deployedIds.find(e=>!n.ownership.deployedIds.includes(e)),t=n.ownership.deployedIds.find(e=>!K.ownership.deployedIds.includes(e));e&&(J=K.actors.undeadById[e].name+`を出撃枠に加えました。`),t&&(J=K.actors.undeadById[t].name+`を出撃枠から外しました。`)}else if(q===`roster`&&e.kind===`PREPARE_TACTICS`)J=`個体の方針を更新しました。`;else if(q===`roster`&&e.kind===`RECONSTRUCT`)J=K.actors.undeadById[e.individualId].name+`を同じ核から再構成しました。`,U.rosterCategory===`dispersed`&&Li(K,e.individualId,!0),s=!0;else if(e.kind===`ALLOCATE_LINK_POINTS`)delete U.linkPreset,J=`死霊術の連結配分を更新しました。`;else if(e.kind===`WORLD_USE_MEDICINE`||e.kind===`RECOVER`){let t=n.inventory.resourcesByOwner[n.identity.protagonistId],r=K.inventory.resourcesByOwner[K.identity.protagonistId],i=[r.hp>t.hp?`HP +${r.hp-t.hp}`:``,r.sp>t.sp?`SP +${r.sp-t.sp}`:``].filter(Boolean);J=e.kind===`WORLD_USE_MEDICINE`?`主人公の傷を手当てしました。`:`主人公と離散していない死霊のHPとSPを回復しました。`,i.length&&(J+=` 主人公 `+i.join(` / `))}else if(h)J=D(K.rules.rulesetVersion)?`拠点へ帰還しました。`:`拠点へ帰還しました。傷がある場合は準備で回復できます。`;else if(t&&!Z()){Qr=q===`explore`&&W.canPlaySword(K);let e=Kr.read(K).lastBattle;J=K.combat?.outcome===`VICTORY`&&e?an(e):K.combat?.outcome===`DEFEAT`?`安全点に退避しました。準備で回復できます。`:`戦闘から退きました。`;let t=W.cues.at(-1);t&&K.combat?.outcome!==`VICTORY`&&(J+=` `+W.description(t,e=>e===n.identity.protagonistId?`主人公`:n.actors.undeadById[e]?.name??(n.combat?.participants.find(t=>t.id===e)?.role===`RESCUE`?`救援対象`:`敵`),Ht))}else if(e.kind===`ACQUIRE`){let t=K.ownership.opportunities.find(t=>t.opportunityId===e.opportunityId);J=t?.bindingAttempt?``:e.choice===`ACQUIRE`&&t?.individualId?K.actors.undeadById[t.individualId].name+`を獲得しました。安全点で配備できます。`:e.choice===`MATERIAL`?`研究素材を採取しました。`:e.choice===`PASS`?`身体を見送りました。`:``}K.events.outbox.slice(n.events.outbox.length).some(e=>e.kind===`BASE_RECOVERED`)&&(J=(J?J+` `:``)+`拠点でHPとSPが回復しました。`),Zr=!1,l=!0}}catch(t){let n=Mt(t);(!e||!n||[`STORAGE_CONFLICT`,`STORE_STOPPED`,`SUPPLY_SIMULATION_FAULT`].includes(n)||e.kind===`ADVANCE`&&n!==`WORLD_HIDDEN_PAUSED`)&&(Y=`recovery`),J=t instanceof DOMException&&t.name===`QuotaExceededError`?`端末の保存容量が足りません。空き容量を確認してから、保存を読み直してください。`:n?vt(t):`保存を確定できませんでした。保存を読み直してください。`}finally{if(Jr=!1,V.removeAttribute(`aria-busy`),V.removeAttribute(`aria-disabled`),Q(!0),c&&V.querySelector(`.nb-stage-title`)?.focus(),s&&Ri(),o){let e=q===`quests`?`[data-run="open-story"]`:`[data-run="local-story"]`;li?.tab===q?zi(li.position,e):V.querySelector(e)?.focus({preventScroll:!0}),li=void 0}else(e?.kind===`STORY_OPEN`||e?.kind===`STORY_NEXT`)&&V.querySelector(`[data-current-story-line]`)?.scrollIntoView({block:`nearest`});let t=performance.now(),l={index:hi.length+1,operationKind:e?.kind??`START`,inputAcceptedMs:Number((r-n).toFixed(3)),saveCommittedMs:Number((i-n).toFixed(3)),presentationStartedMs:Number((t-n).toFixed(3)),controlRestoredMs:Number((t-n).toFixed(3)),hadPlayback:a,revision:K?.revision??0};hi.push(l),a&&W.play(V,K,Qr?()=>{l.controlRestoredMs=Number((performance.now()-n).toFixed(3)),Qr=!1,Q(!0)}:void 0),yi()}return l}function ji(e,t,n,r=!0,i){let a=new Xt({title:t,contentHtml:n,dismissible:r,footerHtml:i,onClose:()=>{X===a&&(X=void 0),ai?.sheet===a&&(ai=void 0),oi?.sheet===a&&(oi=void 0)}});return X=a,a.open(V,e,V.querySelector(`[data-opening-stage]`)),a}function Mi(e,t){let{forgeAction:n,forgeItem:r}=t.dataset;if(!r||n!==`UPGRADE_ITEM`&&n!==`DISMANTLE_ITEM`)return;let i={kind:n,itemId:r},a=Ln(e,i);a&&(oi={sheet:ji(t,a.title,a.contentHtml,!0,a.footerHtml),operation:i})}async function Ni(e,{sheet:t,operation:n}){let r=Ii();if(t.lock(),!await $(n)||!K)return;let i=zi(r,n.kind===`DISMANTLE_ITEM`?`[data-gear-back]`:V.querySelector(`[data-forge-action="UPGRADE_ITEM"]`)?`[data-forge-action="UPGRADE_ITEM"]`:`[data-run="forge-upgrade"]`)??V.querySelector(`[data-gear-back]`)??V.querySelector(`h1`);if(!i)return;i.scrollIntoView({block:`nearest`});let a=Rn(e,K,n);ji(i,a.title,a.contentHtml)}function Pi(e,t=``,n=`summary`){let r=e.dataset.openWorld??e.dataset.openWorldReport??e.dataset.openWorldShop;if(!K?.world||!r)return;let{html:i,confirmed:a}=fr(K,void 0,t,n);ai={sheet:ji(e,dr(n),i),source:r,viewMode:n,confirmed:a}}async function Fi(e,t){if(!K?.world)return;let n=e.dataset.worldView;if(n===`summary`||n===`report`||n===`shop`){t.viewMode=n;let{html:e,confirmed:r}=fr(K,void 0,``,n);t.confirmed=r;let i=t.sheet.getElement().querySelector(`.nb-sheet-title`);i&&(i.textContent=dr(n)),t.sheet.setContent(e);let a=t.sheet.getElement().querySelector(`.nb-sheet-body`);a&&(a.scrollTop=0);return}let r=e.dataset.worldChoice;if(r||`worldBack`in e.dataset){let{html:n,confirmed:i}=fr(K,r,``,t.viewMode);t.confirmed=i,t.sheet.setContent(n);let a=t.sheet.getElement().querySelector(`.nb-sheet-body`);a&&(a.scrollTop=0);let o=r?`[data-world-back]`:`[data-world-choice="${CSS.escape(e.dataset.worldBack??``)}"]`;a?.querySelector(o)?.focus({preventScroll:!0});return}let i=t.confirmed.get(e.dataset.worldCommit??``);if(!i)return;let a=Ii(),o=t.viewMode;if(await $(i),Y!==`ready`||!K.world)return;let s=zi(a,o===`report`?`[data-open-world-report="${CSS.escape(t.source)}"], [data-open-world="${CSS.escape(t.source)}"]`:o===`shop`?`[data-open-world-shop="${CSS.escape(t.source)}"], [data-open-world="${CSS.escape(t.source)}"]`:`[data-open-world="${CSS.escape(t.source)}"]`);s&&Pi(s,J,o)}function Ii(){let e=V.querySelector(`[data-opening-stage]`);return{scrollTop:e?.scrollTop??0,disclosures:Array.from(e?.querySelectorAll(`details`)??[],e=>e.open)}}function Li(e,t,n=!1){let r=e.ownership.ownedIds.indexOf(t);return r<0?!1:(U.rosterId=t,n&&(U.rosterCategory=`all`,U.rosterPage=String(Math.floor(r/3))),!0)}function Ri(){let e=V.querySelector(`.nc-roster-detail h3`);e?.scrollIntoView({block:`start`}),e?.focus({preventScroll:!0})}function zi(e,t=`[data-session-settings]`){let n=V.querySelector(`[data-opening-stage]`),r=V.querySelector(t);return n&&(n.querySelectorAll(`details`).forEach((t,n)=>{e.disclosures[n]!==void 0&&(t.open=e.disclosures[n])}),n.scrollTop=e.scrollTop),r?.focus({preventScroll:!0}),r}function Bi(e){W.set(`motion`,e),e||W.stopSword(),V.dataset.sessionMotionEnabled=String(e),V.querySelector(`.nc-battle`)?.setAttribute(`data-motion-enabled`,String(e));try{localStorage.setItem(Gr,e?`on`:`off`)}catch{}}async function Vi(){let e=Ii();if(K?.world&&!K.world.manualPause&&await $({kind:`WORLD_SET_PAUSE`,paused:!0}),Y!==`ready`||!K||K.world&&!K.world.manualPause)return;let t=zi(e);if(!t)return;let n=!!K.world?.manualPause;ji(t,n?`中断・設定`:`表示設定`,`
    ${n?`<p>冒険を中断しています。</p>`:``}
    <label class="nc-session-motion">演出の動き
      <select data-session-motion>
        <option value="on"${W.motion?` selected`:``}>あり</option>
        <option value="off"${W.motion?``:` selected`}>なし</option>
      </select>
    </label>
    ${n?`<button type="button" data-resume-session autofocus>冒険を再開</button>`:``}
    ${Xr}`,!n)}async function Hi(){if(H.hasStoredSave()&&window.confirm(`この端末の冒険とバックアップを削除します。削除したセーブは元に戻せません。削除しますか？`)){Jr=!0,window.clearTimeout($r);try{await H.deleteSave(),window.location.reload()}catch(e){Jr=!1,Y=`recovery`,J=Mt(e)===`STORAGE_CONFLICT`?`別のタブで進行が更新されました。保存を読み直してください。`:`セーブを削除できませんでした。保存設定を確認してください。`,Q(!0)}}}async function Ui(){let e=Ii();await $({kind:`WORLD_SET_PAUSE`,paused:!1}),Y===`ready`&&K?.world&&!K.world.manualPause&&zi(e)}function Wi(e,t){return e.campaign?.active?t===`campaign-return`?{id:t,title:`拠点へ帰還`,label:`拠点へ帰還する`,description:Wr?D(e.rules.rulesetVersion)?`拠点に着くとHP・SPが回復します。`:`来た道をたどって拠点に戻ります。`:`進行と所持品を保ったまま拠点に戻ります。`+(D(e.rules.rulesetVersion)?`拠点に着くとHP・SPが回復します。`:``),operation:{kind:`CAMPAIGN_RETURN`}}:void 0:dt(e,Wr).find(e=>e.id===t&&(e.operation.kind===`OPENING_MOVE`||e.operation.kind===`RETURN`))}function Gi(e,t){let i=Wi(e,t);if(!i)return;let a=ct(e,i.operation,Wr),o=r(e),s=o?.unitedFlow&&o.tiles.find(e=>e.id===o.current)?.label,c=e.campaign?.active?T(e).label:s||n(e).location.label,l=i.operation.kind===`RETURN`&&!o?.unitedFlow?bt(e):[],u=i.operation.kind===`OPENING_MOVE`?`ここへ進む`:i.label;return{title:i.title,html:`
    <dl>
      <div><dt>出発地点</dt><dd>${F(c)}</dd></div>
      ${l.length?`<div><dt>帰還経路</dt><dd>${l.map(F).join(` → `)}</dd></div>`:``}
    </dl>
    <p>${F(i.description)}</p>
    ${a?`<p>${F(a)}</p>`:`<button type="button" data-confirm-route="${F(i.id)}">${F(u)}</button>`}`}}V.addEventListener(`click`,e=>{if(Jr)return;let t=e.target instanceof Element?e.target.closest(`button`):null;if(!t||t.disabled||Qr)return;if(`resetSave`in t.dataset&&(!X||X.getElement().contains(t))){Hi();return}if(Y===`recovery`){X?X.getElement().contains(t)&&t.dataset.restoreBackup!==void 0&&ki(!0,Number(t.dataset.restoreBackup)):t.dataset.reviewBackup===void 0?`reload`in t.dataset&&ki(!0):Ai(t,Number(t.dataset.reviewBackup));return}if(Y!==`ready`)return;if(`start`in t.dataset&&!K){$();return}if(!K)return;if(X?.getElement().open){if(!X.getElement().contains(t))return;if(oi?.sheet===X){t.dataset.forgeCommit===oi.operation.kind&&Ni(K,oi);return}if(ai?.sheet===X){e.detail<2&&Fi(t,ai);return}if(`resumeSession`in t.dataset&&K.world?.manualPause){Ui();return}if(t.dataset.confirmRoute){let e=Wi(K,t.dataset.confirmRoute);e&&(X.close(!1),X=void 0,$(e.operation))}return}if(`sessionSettings`in t.dataset){Vi();return}if(t.dataset.openWorldReport){Pi(t,``,`report`);return}if(t.dataset.openWorldShop){Pi(t,``,`shop`);return}if(t.dataset.openWorld){Pi(t,``,`summary`);return}if(t.dataset.forgeAction){Mi(K,t);return}if(`storyJournal`in t.dataset){q=`quests`,U.questCategory=`story`,J=``,Q(!0);return}if(t.dataset.requestJournal){q=`quests`,U.questCategory=`goal`,J=``,Q(!0),V.querySelector(`[data-request-id="${CSS.escape(t.dataset.requestJournal)}"] h2`)?.focus();return}if(I(K)&&!Z()){if(q===`quests`&&`requestMap`in t.dataset){let e=dt(K,Wr).find(e=>e.id===`D1_ENTRY`&&st(e));q=`explore`,U.mapRegion=bn,e?(U.mapDestination=e.id,U.mapDestinationName=$e(K,e)):(delete U.mapDestination,delete U.mapDestinationName),J=``,Q(!0),V.querySelector(`[data-map-destination][aria-pressed="true"]`)?.focus();return}if(q===`explore`&&(t.dataset.mapRegion||`mapWorld`in t.dataset)){let e=U.mapRegion,n=Sn(K,Wr).find(e=>e.id===t.dataset.mapRegion);n?U.mapRegion=n.id:delete U.mapRegion,delete U.mapDestination,delete U.mapDestinationName,Q(!0),`mapWorld`in t.dataset&&e&&V.querySelector(`[data-map-region="${CSS.escape(e)}"]`)?.focus();return}if(q===`explore`&&`mapAreaIntro`in t.dataset&&U.mapRegion===bn&&dt(K,Wr).some(e=>e.id===`begin`)){U.mapDestination=`D1_ENTRY`,Q(!0),V.querySelector(`[data-primary-action="begin"]:enabled`)?.focus();return}if(t.dataset.mapDestination&&q===`explore`){let e=dt(K,Wr).find(e=>e.id===t.dataset.mapDestination&&st(e));e&&(U.mapDestination=e.id,U.mapDestinationName=$e(K,e),Q(!0));return}let e=t.dataset.mapPreparation;if(q===`explore`&&(e===`prep`||e===`roster`||e===`growth`)){q=e===`roster`?`roster`:`prep`,U.returnToMap=`1`,delete U.prepReturnToResult,q===`prep`&&(U.prepCategory=e===`growth`?`growth`:`equipment`,U.prepCategory===`equipment`&&(U.gearMode=`equip`,U.gearView=`silhouette`,delete U.gearSelectedItem)),J=``,Q(!0);return}if(t.dataset.primaryAction===`primary-back-to-map`&&U.returnToMap){q=`explore`,delete U.returnToMap,J=``,Q(!0),V.querySelector(`[data-map-destination][aria-pressed="true"]`)?.focus();return}}if(t.dataset.routeDetail&&q===`explore`&&!Z()){let e=Gi(K,t.dataset.routeDetail);e&&ji(t,e.title,e.html);return}if(t.dataset.resultOpen){q=`quests`,U.questCategory=`results`,U.journeyResult=t.dataset.resultOpen,Q(!0);return}if(t.dataset.resultGo){let e=t.dataset.resultGo;if(delete U.returnToMap,delete U.prepReturnToResult,e!==`explore`&&e!==`home`&&q===`quests`&&U.questCategory===`results`&&(U.prepReturnToResult=`1`),e===`home`)q=`home`,delete U.questCategory;else if(e===`explore`)q=`explore`,delete U.questCategory,`journeyContinue`in t.dataset&&(U.mapRegion=Wr&&K.campaign?xn(K.campaign.connectedThrough)?.id??bn:bn,delete U.mapDestination,delete U.mapDestinationName);else if(e===`individual`||e===`formation`)q=`roster`,U.rosterCategory=`all`,U.rosterPage=`0`,t.dataset.resultItem&&Li(K,t.dataset.resultItem,!0);else if(q=`prep`,U.prepCategory=e===`forge`||e===`shop`?`equipment`:e,e===`equipment`||e===`forge`||e===`shop`){U.gearMode=e===`forge`||e===`shop`?e:`equip`;let n=K.inventory.equipment?.items.find(e=>e.id===t.dataset.resultItem);n?(U.gearView=`slot`,U.equipmentSlot=n.slot,U.gearSelectedItem=n.id):(U.gearView=`silhouette`,delete U.gearSelectedItem)}Q(!0),e===`individual`&&Ri();return}if(t.dataset.recoveryGo&&!Z()){delete U.prepReturnToResult,q=`prep`,U.prepCategory=t.dataset.recoveryGo,Q(!0);return}let n=t.dataset.rosterInspect??t.dataset.rosterSlot;if(n&&q===`roster`){Li(K,n,!!t.dataset.rosterSlot)&&(Q(!0),Ri());return}if(q===`roster`&&`rosterBack`in t.dataset){let e=V.querySelector(`[data-roster-card][data-selected="true"] [data-roster-inspect]`);e?.focus(),e?.scrollIntoView({block:`nearest`});return}if(q===`roster`&&t.dataset.rosterPick){U.rosterCategory=`reserve`,U.rosterPage=`0`,Q(!0),V.querySelector(`[data-select="rosterCategory"]`)?.focus();return}if(q===`roster`&&t.dataset.rosterGoto){U.rosterPage=t.dataset.rosterGoto,t.focus({preventScroll:!0}),Q(!0);return}if(t.dataset.routeChoice&&q===`explore`&&!Z()&&!K.campaign?.active){let e=dt(K,Wr).find(e=>e.id===t.dataset.routeChoice);e&&$(e.operation);return}if(t.dataset.tab&&Object.hasOwn(yr,t.dataset.tab)){let e=q,n=t.dataset.tab,r=t.dataset.prepCategory;n===`prep`&&(!r||r===`directory`)?(q=`home`,delete U.prepReturnToResult,delete U.returnToMap):(q=n,q===`prep`?(r===`forge`||r===`shop`?(U.prepCategory=`equipment`,U.gearMode=r,U.gearView=`silhouette`,delete U.gearSelectedItem,delete U.lastBoughtItemId):r===`equipment`?(U.prepCategory=`equipment`,e!==`prep`&&(U.gearMode=`equip`,U.gearView=`silhouette`,delete U.gearSelectedItem,delete U.lastBoughtItemId)):U.prepCategory=r,e!==`prep`&&delete U.prepReturnToResult):delete U.prepReturnToResult,q===`quests`&&e!==`quests`&&(U.questCategory=`goal`),q===`prep`&&t.dataset.linkMember&&(U.linkIndividual=t.dataset.linkMember),q!==`prep`&&q!==`roster`&&delete U.returnToMap),ui(),J=``,Q(!0),V.querySelector(`h1`)?.focus({preventScroll:!0});return}if(t.dataset.primaryAction){let e=t.dataset.primaryAction,n=ri.get(e);if(n){$(n);return}if(ii?.id===e&&ii.tab&&Object.hasOwn(yr,ii.tab)){q=ii.tab,Q(!0);return}}if(t.dataset.quickSlot){let e=t.dataset.quickSlot;U.quickSlot=U.quickSlot===e?``:e,Q(!0);return}if(t.dataset.quickClose){U.quickSlot=``,Q(!0);return}if(t.dataset.quickAction&&K){let e=t.dataset.quickAction,n=Number(t.dataset.slot)-1,r=t.dataset.actorId,i=[...K.ownership.deployedIds];if(e===`remove`){let e=i[n];e&&$({kind:`PREPARE`,core:K.progression.core,deployedIds:i.filter(t=>t!==e)}),U.quickSlot=``;return}if(e===`swap`&&r){n<i.length?i[n]=r:i.push(r),$({kind:`PREPARE`,core:K.progression.core,deployedIds:i}),U.quickSlot=``;return}if(e===`reconstruct`&&r){$({kind:`RECONSTRUCT`,individualId:r});return}}if(t.dataset.gearMode){let e=t.dataset.gearMode;(e===`equip`||e===`forge`||e===`shop`)&&(U.gearMode=e,U.gearView=`silhouette`,delete U.gearSelectedItem,delete U.lastBoughtItemId,ui(),J=``,Q(!0));return}if(t.dataset.gearOpenSlot){let e=fe.find(e=>e===t.dataset.gearOpenSlot);if(!e)return;U.equipmentSlot=e,U.gearView=`slot`,delete U.gearSelectedItem,ui(),J=``,Q(!0);return}if(`gearBack`in t.dataset){U.gearView=`silhouette`,delete U.gearSelectedItem,J=``,Q(!0);return}if(t.dataset.gearSelectItem){U.gearSelectedItem=t.dataset.gearSelectItem,Q(!0);return}if(t.dataset.gearGotoEquip){let e=t.dataset.gearGotoEquip,n=fe.find(e=>e===t.dataset.gearGotoSlot);U.gearMode=`equip`,U.gearView=`slot`,n&&(U.equipmentSlot=n),U.gearSelectedItem=e,delete U.lastBoughtItemId,J=``,Q(!0);return}if(t.dataset.shopSlot){let e=fe.find(e=>e===t.dataset.shopSlot);if(!e||e===U.shopSlot)return;U.shopSlot=e,Q(!0);return}if(t.dataset.equipItemId){$({kind:`EQUIP_ITEM`,itemId:t.dataset.equipItemId});return}let r=ri.get((Z()?t.dataset.command:t.dataset.run)??``);if(r)q===`roster`&&t.dataset.run===`policy`&&t.focus({preventScroll:!0}),t.dataset.run===`allocate-link`&&t.focus({preventScroll:!0}),$(r);else if(q===`roster`&&t.dataset.rosterAction&&t.dataset.actorId){let e=$n(K,t.dataset.actorId);t.focus({preventScroll:!0}),e&&$(e)}else if(t.dataset.battlePanel&&Z()){let{battlePanel:e}=t.dataset,n=`[data-battle-panel="${CSS.escape(e)}"]`;G.battlePanel&&G.battlePanel!==`actions`||(qr=n),G.battlePanel=e,Ei(e===`actions`?qr||`[data-battle-panel="skills"]`:`.nc-battle-sheet h2`,!0)}else if(t.dataset.arenaTarget&&!t.hidden&&Z()){let e=V.querySelector(`[data-select^="battleTarget-"]`);e?.dataset.select&&Array.from(e.options).some(e=>e.value===t.dataset.arenaTarget)&&(G[e.dataset.select]=t.dataset.arenaTarget,Ei())}else t.dataset.battleTargetSkill&&Z()?(G.battleSkill=t.dataset.battleTargetSkill,G.battlePanel=`skills`,qr=`[data-battle-target-skill="${CSS.escape(G.battleSkill)}"]`,Ei(`.nc-battle-sheet h2`,!0)):`battleClose`in t.dataset&&Z()&&Di()}),V.addEventListener(`keydown`,e=>{e.key!==`Escape`||Jr||X||!V.querySelector(`[data-battle-sheet-open="true"]`)||(e.preventDefault(),Di())}),V.addEventListener(`toggle`,e=>{let t=e.target;if(!(t instanceof HTMLDetailsElement)||!V.contains(t))return;let n=t.dataset.forgeDisclosure;n===`forgeStats`&&(U[n]=t.open?`open`:`closed`)},!0),V.addEventListener(`change`,e=>{if(Jr||Y!==`ready`||!(e.target instanceof HTMLSelectElement))return;if(X?.getElement().open){`sessionMotion`in e.target.dataset&&X.getElement().contains(e.target)&&Bi(e.target.value===`on`);return}let t=e.target.dataset.select;t&&(t===`rosterCategory`&&(U.rosterPage=`0`),t===`media-motion`&&Z()?Bi(e.target.value===`on`):t.startsWith(`media-`)&&Z()?W.set(t.slice(6),e.target.value===`on`):(Z()?G:U)[t]=e.target.value,Z()?Ei(`[data-select="${CSS.escape(t)}"]`):Q(!0))}),ki();