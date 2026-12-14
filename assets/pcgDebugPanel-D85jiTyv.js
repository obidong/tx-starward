import{S as C,a as L,B as it,H as ht,M as gt,E as N,b as V,c as rt,d as lt,C as at,e as nt,R as ct,r as ot}from"./cosmos-Z3mNZ-z6.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./three-vendor-D15Ik6NT.js";const dt=Object.fromEntries(ht.map(M=>[M.id,M.labelZh])),ut=Object.fromEntries(gt.map(M=>[M.id,M.labelZh])),vt={solitary:"孤星深空区",planet_moon:"行星-伴星双体区",multi_planet:"多行星星团区",ringed_system:"稀行星环星系"},F=[{id:"auto",label:"随机",radius:null},{id:"mini",label:"微型 2.3km",radius:2300},{id:"compact",label:"紧凑 3.5km",radius:3500},{id:"standard",label:"标准 4.7km",radius:4700},{id:"giant",label:"巨型 6.1km",radius:6100}];function pt(){return{biomeOverride:"auto",exoticStarOverride:"auto",exoticWorldOverride:"auto",sizePreset:"auto",radiusOverride:null,hydrologyOverride:"auto",mountainStyleOverride:"auto",ringMode:"auto",cloudCoverageOverride:null,skyMegaTypeOverride:"auto",skyEraOverride:"auto",skyEthosOverride:"auto",skyComplexityOverride:"auto",skyCurvatureOverride:"auto",skyRepetitionOverride:"auto",skyVariantSalt:0,surfaceMegaTypeOverride:"auto",surfEraOverride:"auto",surfEthosOverride:"auto",surfComplexityOverride:"auto",surfCurvatureOverride:"auto",surfRepetitionOverride:"auto",surfVariantSalt:0}}class Et{constructor(e){this.opts=e,this.sessionActive=!1,this.drawerOpen=!1,this.activeTab="sky_mega",this.skyClassFilter="all",this.skyCategoryFilter="all",this.surfCategoryFilter="all",this.skySearch="",this.surfSearch="",this.overrides=pt(),this._buildDom(),this._bindEvents()}_buildDom(){const e=document.createElement("div");e.id="cosmos-debug-mode-bar",e.className="cosmos-debug-bar hidden",e.innerHTML=`
      <div class="pcg-bar-status">
        <span class="pcg-status-dot"></span>
        <span class="pcg-status-text">PCG 调试模式</span>
      </div>
      <button id="btn-pcg-toggle-drawer" class="pcg-bar-btn is-drawer-toggle" type="button">调试台 [F2]</button>
      <div class="pcg-bar-divider"></div>
      <div class="pcg-view-group" role="group" aria-label="快捷检验视角">
        <button id="btn-view-orbit" class="pcg-view-btn" type="button" data-view="orbit_globe">高轨全景</button>
        <button id="btn-view-sky-mega" class="pcg-view-btn" type="button" data-view="sky_mega_closeup">轨道巨构</button>
        <button id="btn-view-trench" class="pcg-view-btn" type="button" data-view="trench_flythrough">深沟穿行</button>
        <button id="btn-view-surf-mega" class="pcg-view-btn" type="button" data-view="surface_mega_vista">地表巨构</button>
        <button id="btn-view-surf-close" class="pcg-view-btn" type="button" data-view="surface_mega_closeup">地表特写</button>
        <button id="btn-view-exotic-star" class="pcg-view-btn" type="button" data-view="exotic_star_vista">奇异天体</button>
        <button id="btn-view-ground" class="pcg-view-btn" type="button" data-view="surface_ground">地表仰望</button>
      </div>
      <div class="pcg-bar-divider"></div>
      <button id="btn-pcg-exit-debug" class="pcg-bar-btn is-danger" type="button">退出调试</button>
    `,document.body.appendChild(e),this.barEl=e,this.toggleDrawerBtn=e.querySelector("#btn-pcg-toggle-drawer"),this.exitBtn=e.querySelector("#btn-pcg-exit-debug"),this.viewBtns=Array.from(e.querySelectorAll(".pcg-view-btn"));const t=document.createElement("aside");t.id="cosmos-debug-sandbox-panel",t.className="cosmos-debug-panel hidden",t.setAttribute("aria-label","太虚 PCG 算法检验台"),t.innerHTML=`
      <div class="pcg-panel-head">
        <div class="pcg-head-row">
          <div>
            <div class="pcg-panel-title">太虚 PCG 殿堂巨构检验台</div>
            <div class="pcg-panel-sub">全量 ${C.length}+${L.length} 奇观巨构 · 古今文明 / 神木巨骸 / 空间异常 / 奇异天体</div>
          </div>
          <button id="btn-pcg-close-drawer" class="close-btn" type="button" title="收起调试台 [F2]">✕</button>
        </div>
        <div class="pcg-tabs" role="tablist">
          <button id="tab-pcg-planet" class="pcg-tab" type="button" role="tab" data-tab="planet">星球与天体</button>
          <button id="tab-pcg-sky" class="pcg-tab is-active" type="button" role="tab" data-tab="sky_mega">轨道奇观 (${C.length})</button>
          <button id="tab-pcg-surf" class="pcg-tab" type="button" role="tab" data-tab="surface_mega">地表奇观 (${L.length})</button>
        </div>
      </div>
      <div class="pcg-panel-body">
        <!-- Tab 1: Planet PCG -->
        <section id="pcg-pane-planet" class="pcg-pane hidden">
          <div class="pcg-action-row">
            <button id="btn-pcg-roll-planet" class="pcg-act-btn is-primary" type="button">🎲 随机新星球</button>
            <button id="btn-pcg-reroll-variant" class="pcg-act-btn" type="button">🎲 同生态换种子</button>
            <button id="btn-pcg-reset-locks" class="pcg-act-btn is-muted" type="button">重置锁定</button>
          </div>

          <div class="pcg-seed-row">
            <input id="pcg-seed-input" class="pcg-input" type="text" maxlength="24" placeholder="输入星球种子如 YG-4092" />
            <button id="btn-pcg-apply-seed" class="pcg-act-btn" type="button">应用种子</button>
          </div>

          <div id="pcg-planet-genome" class="pcg-genome-card"></div>

          <div class="pcg-sec">
            <div class="pcg-sec-head">
              <span class="pcg-sec-label">生态与世界类型</span>
              <span class="pcg-sec-hint" id="pcg-biome-lock-state">随机 (纯PCG)</span>
            </div>
            <div class="pcg-pill-grid" id="pcg-biome-pills"></div>
          </div>

          <div class="pcg-sec">
            <div class="pcg-sec-head">
              <span class="pcg-sec-label">奇异恒星类型 (Exotic Star)</span>
              <span class="pcg-sec-hint" id="pcg-exotic-star-state">自动</span>
            </div>
            <div class="pcg-pill-row" id="pcg-exotic-star-pills"></div>
          </div>

          <div class="pcg-sec">
            <div class="pcg-sec-head">
              <span class="pcg-sec-label">异星奇观形态 (Exotic World)</span>
              <span class="pcg-sec-hint" id="pcg-exotic-world-state">自动</span>
            </div>
            <div class="pcg-pill-row" id="pcg-exotic-world-pills"></div>
          </div>

          <div class="pcg-sec">
            <div class="pcg-sec-head">
              <span class="pcg-sec-label">星体半径与尺寸</span>
              <span class="pcg-sec-hint" id="pcg-radius-val">随机</span>
            </div>
            <div class="pcg-pill-row" id="pcg-size-pills"></div>
            <div class="pcg-slider-row">
              <input id="pcg-radius-slider" type="range" min="1850" max="6800" step="50" value="4200" />
            </div>
          </div>

          <div class="pcg-sec">
            <div class="pcg-sec-head">
              <span class="pcg-sec-label">水文海洋与湖泊分布</span>
              <span class="pcg-sec-hint" id="pcg-hydro-lock-state">随机</span>
            </div>
            <div class="pcg-pill-row" id="pcg-hydro-pills"></div>
          </div>

          <div class="pcg-sec">
            <div class="pcg-sec-head">
              <span class="pcg-sec-label">山峰地貌构造风格</span>
              <span class="pcg-sec-hint" id="pcg-mtn-lock-state">随机</span>
            </div>
            <div class="pcg-pill-row" id="pcg-mtn-pills"></div>
          </div>

          <div class="pcg-sec">
            <div class="pcg-sec-head">
              <span class="pcg-sec-label">行星环与体积云覆盖</span>
              <span class="pcg-sec-hint" id="pcg-cloud-val">云量: 随机</span>
            </div>
            <div class="pcg-pill-row" id="pcg-ring-pills">
              <button type="button" class="pcg-pill is-active" data-ring="auto">随机星环 (~15%)</button>
              <button type="button" class="pcg-pill" data-ring="ring">强制星环</button>
              <button type="button" class="pcg-pill" data-ring="no_ring">无星环</button>
            </div>
            <div class="pcg-slider-row">
              <input id="pcg-cloud-slider" type="range" min="0" max="82" step="2" value="48" />
              <button id="btn-pcg-cloud-auto" class="pcg-mini-chip" type="button">自动云量</button>
            </div>
          </div>
        </section>

        <!-- Tab 2: Sky Megastructures (8 Flagships) -->
        <section id="pcg-pane-sky" class="pcg-pane">
          <div class="pcg-action-row">
            <button id="btn-pcg-random-sky" class="pcg-act-btn is-primary" type="button">🎲 随机轨道巨构</button>
            <button id="btn-pcg-mutate-sky" class="pcg-act-btn" type="button">🎲 变体形态</button>
            <button id="btn-pcg-jump-trench" class="pcg-act-btn" type="button">✈ 深沟</button>
            <button id="btn-pcg-clear-sky" class="pcg-act-btn is-muted" type="button">隐藏</button>
          </div>

          <div class="pcg-search-row">
            <input id="pcg-sky-search" class="pcg-input" type="text" placeholder="搜索轨道/恒星巨构，如 星环 / 戴森 / 黑洞..." />
          </div>

          <div class="pcg-pill-row" id="pcg-sky-cat-pills">
            <button type="button" class="pcg-pill is-active" data-sky-cat="all">全部 (${C.length})</button>
            <button type="button" class="pcg-pill" data-sky-cat="scifi">科幻 (${C.filter(r=>r.category==="scifi").length})</button>
            <button type="button" class="pcg-pill" data-sky-cat="organic">神兽 (${C.filter(r=>r.category==="organic").length})</button>
            <button type="button" class="pcg-pill" data-sky-cat="anomaly">异常 (${C.filter(r=>r.category==="anomaly").length})</button>
          </div>

          <div class="pcg-pill-row" id="pcg-sky-class-pills">
            <button type="button" class="pcg-pill is-active" data-sky-class="all">全轨道 (${C.length})</button>
            <button type="button" class="pcg-pill" data-sky-class="orbital">近地轨道 (${C.filter(r=>r.orbitClass==="orbital").length})</button>
            <button type="button" class="pcg-pill" data-sky-class="stellar">恒星级/深空 (${C.filter(r=>r.orbitClass!=="orbital").length})</button>
          </div>

          <div class="pcg-sec">
            <div class="pcg-sec-head"><span class="pcg-sec-label">纪元状态（实时切换 3D 骨架与撕裂装甲）</span></div>
            <div class="pcg-pill-row" id="pcg-sky-era-pills"></div>
          </div>
          <div class="pcg-sec">
            <div class="pcg-sec-head"><span class="pcg-sec-label">材质母题 (7区物理材质)</span></div>
            <div class="pcg-pill-row" id="pcg-sky-ethos-pills"></div>
          </div>
          <div class="pcg-sec">
            <div class="pcg-sec-head"><span class="pcg-sec-label">繁简 / 曲直 / 单复</span></div>
            <div class="pcg-pill-row" id="pcg-sky-complex-pills"></div>
            <div class="pcg-pill-row" id="pcg-sky-curve-pills"></div>
            <div class="pcg-pill-row" id="pcg-sky-rep-pills"></div>
          </div>

          <div id="pcg-sky-genome" class="pcg-genome-card"></div>
          <div class="pcg-list-meta" id="pcg-sky-meta"></div>
          <div class="pcg-catalog-list" id="pcg-sky-list"></div>
        </section>

        <!-- Tab 3: Surface Megastructures (8) -->
        <section id="pcg-pane-surf" class="pcg-pane hidden">
          <div class="pcg-action-row">
            <button id="btn-pcg-random-surf" class="pcg-act-btn is-primary" type="button">🎲 随机地表巨构</button>
            <button id="btn-pcg-mutate-surf" class="pcg-act-btn" type="button">🎲 随机变体形态</button>
            <button id="btn-pcg-clear-surf" class="pcg-act-btn is-muted" type="button">移除</button>
          </div>

          <div class="pcg-search-row">
            <input id="pcg-surf-search" class="pcg-input" type="text" placeholder="搜索地表巨构名称 / ID，如 天宫 / 金字塔 / 世界树..." />
          </div>

          <div class="pcg-pill-row" id="pcg-surf-cat-pills">
            <button type="button" class="pcg-pill is-active" data-surf-cat="all">全部 (${L.length})</button>
            <button type="button" class="pcg-pill" data-surf-cat="civilization">古今文明 (${L.filter(r=>r.category==="civilization").length})</button>
            <button type="button" class="pcg-pill" data-surf-cat="organic">神木巨骸 (${L.filter(r=>r.category==="organic").length})</button>
            <button type="button" class="pcg-pill" data-surf-cat="anomaly">奇观异常 (${L.filter(r=>r.category==="anomaly").length})</button>
            <button type="button" class="pcg-pill" data-surf-cat="scifi">未来科幻 (${L.filter(r=>r.category==="scifi").length})</button>
          </div>

          <div class="pcg-pill-row" id="pcg-surf-era-pills"></div>
          <div class="pcg-sec">
            <div class="pcg-sec-head"><span class="pcg-sec-label">材质母题 (左右互搏)</span></div>
            <div class="pcg-pill-row" id="pcg-surf-ethos-pills"></div>
          </div>
          <div class="pcg-sec">
            <div class="pcg-sec-head"><span class="pcg-sec-label">繁简 / 曲直 / 单复</span></div>
            <div class="pcg-pill-row" id="pcg-surf-complex-pills"></div>
            <div class="pcg-pill-row" id="pcg-surf-curve-pills"></div>
            <div class="pcg-pill-row" id="pcg-surf-rep-pills"></div>
          </div>

          <div id="pcg-surf-genome" class="pcg-genome-card"></div>
          <div class="pcg-list-meta" id="pcg-surf-meta"></div>
          <div class="pcg-catalog-list" id="pcg-surf-list"></div>
        </section>
      </div>
    `,document.body.appendChild(t),this.panelEl=t,this.closeDrawerBtn=t.querySelector("#btn-pcg-close-drawer"),this.tabBtns=Array.from(t.querySelectorAll(".pcg-tab")),this.panes={planet:t.querySelector("#pcg-pane-planet"),sky_mega:t.querySelector("#pcg-pane-sky"),surface_mega:t.querySelector("#pcg-pane-surf")},this.btnRollPlanet=t.querySelector("#btn-pcg-roll-planet"),this.btnRerollVariant=t.querySelector("#btn-pcg-reroll-variant"),this.btnResetLocks=t.querySelector("#btn-pcg-reset-locks"),this.seedInput=t.querySelector("#pcg-seed-input"),this.btnApplySeed=t.querySelector("#btn-pcg-apply-seed"),this.planetGenomeEl=t.querySelector("#pcg-planet-genome"),this.biomePillsEl=t.querySelector("#pcg-biome-pills"),this.biomeLockStateEl=t.querySelector("#pcg-biome-lock-state"),this.exoticStarPillsEl=t.querySelector("#pcg-exotic-star-pills"),this.exoticStarStateEl=t.querySelector("#pcg-exotic-star-state"),this.exoticWorldPillsEl=t.querySelector("#pcg-exotic-world-pills"),this.exoticWorldStateEl=t.querySelector("#pcg-exotic-world-state"),this.sizePillsEl=t.querySelector("#pcg-size-pills"),this.radiusValEl=t.querySelector("#pcg-radius-val"),this.radiusSlider=t.querySelector("#pcg-radius-slider"),this.hydroPillsEl=t.querySelector("#pcg-hydro-pills"),this.hydroLockStateEl=t.querySelector("#pcg-hydro-lock-state"),this.mtnPillsEl=t.querySelector("#pcg-mtn-pills"),this.mtnLockStateEl=t.querySelector("#pcg-mtn-lock-state"),this.ringPillsEl=t.querySelector("#pcg-ring-pills"),this.cloudSlider=t.querySelector("#pcg-cloud-slider"),this.cloudValEl=t.querySelector("#pcg-cloud-val"),this.btnCloudAuto=t.querySelector("#btn-pcg-cloud-auto"),this.btnRandomSky=t.querySelector("#btn-pcg-random-sky"),this.btnMutateSky=t.querySelector("#btn-pcg-mutate-sky"),this.btnJumpTrench=t.querySelector("#btn-pcg-jump-trench"),this.btnClearSky=t.querySelector("#btn-pcg-clear-sky"),this.skySearchInput=t.querySelector("#pcg-sky-search"),this.skyCatPillsEl=t.querySelector("#pcg-sky-cat-pills"),this.skyClassPillsEl=t.querySelector("#pcg-sky-class-pills"),this.skyEraPillsEl=t.querySelector("#pcg-sky-era-pills"),this.skyEthosPillsEl=t.querySelector("#pcg-sky-ethos-pills"),this.skyComplexPillsEl=t.querySelector("#pcg-sky-complex-pills"),this.skyCurvePillsEl=t.querySelector("#pcg-sky-curve-pills"),this.skyRepPillsEl=t.querySelector("#pcg-sky-rep-pills"),this.skyGenomeEl=t.querySelector("#pcg-sky-genome"),this.skyMetaEl=t.querySelector("#pcg-sky-meta"),this.skyListEl=t.querySelector("#pcg-sky-list"),this.btnRandomSurf=t.querySelector("#btn-pcg-random-surf"),this.btnMutateSurf=t.querySelector("#btn-pcg-mutate-surf"),this.btnClearSurf=t.querySelector("#btn-pcg-clear-surf"),this.surfSearchInput=t.querySelector("#pcg-surf-search"),this.surfCatPillsEl=t.querySelector("#pcg-surf-cat-pills"),this.surfEraPillsEl=t.querySelector("#pcg-surf-era-pills"),this.surfEthosPillsEl=t.querySelector("#pcg-surf-ethos-pills"),this.surfComplexPillsEl=t.querySelector("#pcg-surf-complex-pills"),this.surfCurvePillsEl=t.querySelector("#pcg-surf-curve-pills"),this.surfRepPillsEl=t.querySelector("#pcg-surf-rep-pills"),this.surfGenomeEl=t.querySelector("#pcg-surf-genome"),this.surfMetaEl=t.querySelector("#pcg-surf-meta"),this.surfListEl=t.querySelector("#pcg-surf-list"),this._populateStaticPills()}_populateStaticPills(){if(this.biomePillsEl){const t=[{id:"auto",nameZh:"随机 (纯PCG)"},...it];this.biomePillsEl.innerHTML="";for(const r of t){const a=document.createElement("button");a.type="button",a.className="pcg-pill",a.dataset.biome=r.id,a.textContent=r.nameZh,this.biomePillsEl.appendChild(a)}}if(this.sizePillsEl){this.sizePillsEl.innerHTML="";for(const t of F){const r=document.createElement("button");r.type="button",r.className="pcg-pill",r.dataset.size=t.id,r.textContent=t.label,this.sizePillsEl.appendChild(r)}}if(this.hydroPillsEl){const t=[{id:"auto",labelZh:"随机"},...ht];this.hydroPillsEl.innerHTML="";for(const r of t){const a=document.createElement("button");a.type="button",a.className="pcg-pill",a.dataset.hydro=r.id,a.textContent=r.labelZh,this.hydroPillsEl.appendChild(a)}}if(this.mtnPillsEl){const t=[{id:"auto",labelZh:"随机"},...gt];this.mtnPillsEl.innerHTML="";for(const r of t){const a=document.createElement("button");a.type="button",a.className="pcg-pill",a.dataset.mtn=r.id,a.textContent=r.labelZh,this.mtnPillsEl.appendChild(a)}}const e=(t,r,a,d)=>{if(!t)return;const y=[{id:"auto",labelZh:a},...d];t.innerHTML="";for(const p of y){const n=document.createElement("button");n.type="button",n.className="pcg-pill",n.dataset[r]=p.id,n.textContent=p.labelZh,t.appendChild(n)}};e(this.skyEraPillsEl,"skyEra","随机纪元",rt),e(this.surfEraPillsEl,"surfEra","随机纪元",rt),e(this.skyEthosPillsEl,"skyEthos","随机材质",lt),e(this.surfEthosPillsEl,"surfEthos","随机材质",lt),e(this.skyComplexPillsEl,"skyComplex","随机繁简",at),e(this.surfComplexPillsEl,"surfComplex","随机繁简",at),e(this.skyCurvePillsEl,"skyCurve","随机曲直",nt),e(this.surfCurvePillsEl,"surfCurve","随机曲直",nt),e(this.skyRepPillsEl,"skyRep","随机单复",ct),e(this.surfRepPillsEl,"surfRep","随机单复",ct),e(this.exoticStarPillsEl,"exoticStar","自动",N),e(this.exoticWorldPillsEl,"exoticWorld","自动",V)}_bindEvents(){var y,p,n,h,m,f,b,E,k,v,u,l,S,O,P,$,q,B,Z,D,I,z,H,W,Y,U,j,K,J,X,Q,tt,et,st;const e=i=>i.stopPropagation();for(const i of[this.barEl,this.panelEl])i.addEventListener("pointerdown",e),i.addEventListener("wheel",e,{passive:!0});const t=i=>{i==null||i.addEventListener("keydown",s=>{s.isComposing||s.keyCode===229||s.key==="Escape"&&(s.preventDefault(),s.stopPropagation(),i.blur())})};t(this.seedInput),t(this.skySearchInput),t(this.surfSearchInput),(y=this.toggleDrawerBtn)==null||y.addEventListener("click",()=>{this.toggleDrawerBtn.blur(),this.setDrawerOpen(!this.drawerOpen)}),(p=this.closeDrawerBtn)==null||p.addEventListener("click",()=>{this.closeDrawerBtn.blur(),this.setDrawerOpen(!1)}),(n=this.exitBtn)==null||n.addEventListener("click",()=>{var i,s;this.exitBtn.blur(),this.exitSession(),(s=(i=this.opts).onExitToTitle)==null||s.call(i)});for(const i of this.viewBtns)i.addEventListener("click",()=>{var o,c;i.blur();const s=i.dataset.view;s&&((c=(o=this.opts).onFrameViewpoint)==null||c.call(o,s))});for(const i of this.tabBtns)i.addEventListener("click",()=>{i.blur();const s=i.dataset.tab;s&&this.setActiveTab(s)});(h=this.btnRollPlanet)==null||h.addEventListener("click",()=>{this.btnRollPlanet.blur();const i=ot();this.overrides.skyVariantSalt=0,this.overrides.surfVariantSalt=0,this._triggerRebuild(i,null)}),(m=this.btnRerollVariant)==null||m.addEventListener("click",()=>{var o,c;this.btnRerollVariant.blur();const i=(c=(o=this.opts).getCurrentSpec)==null?void 0:c.call(o);this.overrides.biomeOverride==="auto"&&i&&(this.overrides.biomeOverride=i.isVacuumWorld?"vacuum_crater":i.biome);const s=ot();this._triggerRebuild(s,null)}),(f=this.btnResetLocks)==null||f.addEventListener("click",()=>{var s,o,c;this.btnResetLocks.blur(),this.overrides=pt();const i=((c=(o=(s=this.opts).getCurrentSpec)==null?void 0:o.call(s))==null?void 0:c.seed)||"YG-4092";this._triggerRebuild(i,null)});const r=()=>{var s;const i=(((s=this.seedInput)==null?void 0:s.value)||"").trim();i&&(this.overrides.skyVariantSalt=0,this.overrides.surfVariantSalt=0,this._triggerRebuild(i,null))};(b=this.btnApplySeed)==null||b.addEventListener("click",()=>{this.btnApplySeed.blur(),r()}),(E=this.seedInput)==null||E.addEventListener("keydown",i=>{i.isComposing||i.keyCode===229||i.key==="Enter"&&(i.preventDefault(),i.stopPropagation(),r(),this.seedInput.blur())}),(k=this.biomePillsEl)==null||k.addEventListener("click",i=>{const s=i.target.closest("button[data-biome]");s&&(s.blur(),this.overrides.biomeOverride=s.dataset.biome,this._triggerRebuildCurrent(null))}),(v=this.exoticStarPillsEl)==null||v.addEventListener("click",i=>{const s=i.target.closest("button[data-exotic-star]");s&&(s.blur(),this.overrides.exoticStarOverride=s.dataset.exoticStar,this._triggerRebuildCurrent(null))}),(u=this.exoticWorldPillsEl)==null||u.addEventListener("click",i=>{const s=i.target.closest("button[data-exotic-world]");s&&(s.blur(),this.overrides.exoticWorldOverride=s.dataset.exoticWorld,this._triggerRebuildCurrent(null))}),(l=this.sizePillsEl)==null||l.addEventListener("click",i=>{const s=i.target.closest("button[data-size]");if(!s)return;s.blur();const o=F.find(c=>c.id===s.dataset.size)||F[0];this.overrides.sizePreset=o.id,this.overrides.radiusOverride=o.radius,this._triggerRebuildCurrent(null)}),(S=this.radiusSlider)==null||S.addEventListener("input",()=>{const i=Number(this.radiusSlider.value);this.overrides.sizePreset="custom",this.overrides.radiusOverride=i,this.radiusValEl&&(this.radiusValEl.textContent=`${(i/1e3).toFixed(2)} km (${i}m)`)}),(O=this.radiusSlider)==null||O.addEventListener("change",()=>{this.radiusSlider.blur(),this._triggerRebuildCurrent(null)}),(P=this.hydroPillsEl)==null||P.addEventListener("click",i=>{const s=i.target.closest("button[data-hydro]");s&&(s.blur(),this.overrides.hydrologyOverride=s.dataset.hydro,this._triggerRebuildCurrent(null))}),($=this.mtnPillsEl)==null||$.addEventListener("click",i=>{const s=i.target.closest("button[data-mtn]");s&&(s.blur(),this.overrides.mountainStyleOverride=s.dataset.mtn,this._triggerRebuildCurrent(null))}),(q=this.ringPillsEl)==null||q.addEventListener("click",i=>{const s=i.target.closest("button[data-ring]");s&&(s.blur(),this.overrides.ringMode=s.dataset.ring,this._triggerRebuildCurrent(null))}),(B=this.cloudSlider)==null||B.addEventListener("input",()=>{const i=Number(this.cloudSlider.value);this.overrides.cloudCoverageOverride=Number((i/100).toFixed(2)),this.cloudValEl&&(this.cloudValEl.textContent=`云量锁定: ${i}%`)}),(Z=this.cloudSlider)==null||Z.addEventListener("change",()=>{this.cloudSlider.blur(),this._triggerRebuildCurrent(null)}),(D=this.btnCloudAuto)==null||D.addEventListener("click",()=>{this.btnCloudAuto.blur(),this.overrides.cloudCoverageOverride=null,this._triggerRebuildCurrent(null)}),(I=this.btnRandomSky)==null||I.addEventListener("click",()=>{var c,g,x,w;this.btnRandomSky.blur();const i=(w=(x=(g=(c=this.opts).getCurrentSpec)==null?void 0:g.call(c))==null?void 0:x.skyMegastructure)==null?void 0:w.type,s=C.filter(_=>_.id!==i),o=s[Math.floor(Math.random()*s.length)]||C[0];this.overrides.skyMegaTypeOverride=o.id,this.overrides.skyVariantSalt=(this.overrides.skyVariantSalt||0)+1,this._triggerRebuildCurrent("sky_mega_closeup")}),(z=this.btnMutateSky)==null||z.addEventListener("click",()=>{var s,o,c,g;this.btnMutateSky.blur();const i=((g=(c=(o=(s=this.opts).getCurrentSpec)==null?void 0:o.call(s))==null?void 0:c.skyMegastructure)==null?void 0:g.type)||"orbital_ring";this.overrides.skyMegaTypeOverride=i,this.overrides.skyVariantSalt=(this.overrides.skyVariantSalt||0)+1,this._triggerRebuildCurrent("sky_mega_closeup")}),(H=this.btnJumpTrench)==null||H.addEventListener("click",()=>{var i,s;this.btnJumpTrench.blur(),(s=(i=this.opts).onFrameViewpoint)==null||s.call(i,"trench_flythrough")}),(W=this.btnClearSky)==null||W.addEventListener("click",()=>{this.btnClearSky.blur(),this.overrides.skyMegaTypeOverride="none",this._triggerRebuildCurrent(null)}),(Y=this.skySearchInput)==null||Y.addEventListener("input",()=>{this.skySearch=this.skySearchInput.value.trim().toLowerCase(),this._renderSkyCatalog()}),(U=this.skyCatPillsEl)==null||U.addEventListener("click",i=>{const s=i.target.closest("button[data-sky-cat]");s&&(s.blur(),this.skyCategoryFilter=s.dataset.skyCat,this._syncFilterPills(),this._renderSkyCatalog())}),(j=this.skyClassPillsEl)==null||j.addEventListener("click",i=>{const s=i.target.closest("button[data-sky-class]");s&&(s.blur(),this.skyClassFilter=s.dataset.skyClass,this._syncFilterPills(),this._renderSkyCatalog())});const a=(i,s,o)=>{i==null||i.addEventListener("click",c=>{var _,T,R,A;const g=c.target.closest(`button[data-${s}]`);if(!g)return;g.blur();const x=s.replace(/-([a-z])/g,(bt,G)=>G.toUpperCase());this.overrides[o]=g.dataset[x];const w=(A=(R=(T=(_=this.opts).getCurrentSpec)==null?void 0:T.call(_))==null?void 0:R.skyMegastructure)==null?void 0:A.type;w&&this.overrides.skyMegaTypeOverride==="auto"&&(this.overrides.skyMegaTypeOverride=w),this._triggerRebuildCurrent(null)})};a(this.skyEraPillsEl,"sky-era","skyEraOverride"),a(this.skyEthosPillsEl,"sky-ethos","skyEthosOverride"),a(this.skyComplexPillsEl,"sky-complex","skyComplexityOverride"),a(this.skyCurvePillsEl,"sky-curve","skyCurvatureOverride"),a(this.skyRepPillsEl,"sky-rep","skyRepetitionOverride"),(K=this.skyListEl)==null||K.addEventListener("click",i=>{const s=i.target.closest("button[data-focus-sky]");if(s){s.blur();const c=s.dataset.focusSky;this.spawnSkyMegastructure(c,!0);return}const o=i.target.closest("button[data-spawn-sky]");if(o){o.blur();const c=o.dataset.spawnSky;this.spawnSkyMegastructure(c,!1)}}),(J=this.btnRandomSurf)==null||J.addEventListener("click",()=>{var c,g,x,w;this.btnRandomSurf.blur();const i=(w=(x=(g=(c=this.opts).getCurrentSpec)==null?void 0:g.call(c))==null?void 0:x.surfaceMegastructure)==null?void 0:w.type,s=L.filter(_=>_.id!==i),o=s[Math.floor(Math.random()*s.length)]||L[0];this.overrides.surfaceMegaTypeOverride=o.id,this.overrides.surfVariantSalt=(this.overrides.surfVariantSalt||0)+1,this._triggerRebuildCurrent("surface_mega_vista")}),(X=this.btnMutateSurf)==null||X.addEventListener("click",()=>{var s,o,c,g;this.btnMutateSurf.blur();const i=(g=(c=(o=(s=this.opts).getCurrentSpec)==null?void 0:o.call(s))==null?void 0:c.surfaceMegastructure)==null?void 0:g.type;if(i)this.overrides.surfaceMegaTypeOverride=i;else{const x=L[Math.floor(Math.random()*L.length)];this.overrides.surfaceMegaTypeOverride=x.id}this.overrides.surfVariantSalt=(this.overrides.surfVariantSalt||0)+1,this._triggerRebuildCurrent("surface_mega_vista")}),(Q=this.btnClearSurf)==null||Q.addEventListener("click",()=>{this.btnClearSurf.blur(),this.overrides.surfaceMegaTypeOverride="none",this._triggerRebuildCurrent(null)}),(tt=this.surfSearchInput)==null||tt.addEventListener("input",()=>{this.surfSearch=this.surfSearchInput.value.trim().toLowerCase(),this._renderSurfCatalog()}),(et=this.surfCatPillsEl)==null||et.addEventListener("click",i=>{const s=i.target.closest("button[data-surf-cat]");s&&(s.blur(),this.surfCategoryFilter=s.dataset.surfCat,this._syncFilterPills(),this._renderSurfCatalog())});const d=(i,s,o)=>{i==null||i.addEventListener("click",c=>{var _,T,R,A;const g=c.target.closest(`button[data-${s}]`);if(!g)return;g.blur();const x=s.replace(/-([a-z])/g,(bt,G)=>G.toUpperCase());this.overrides[o]=g.dataset[x];const w=(A=(R=(T=(_=this.opts).getCurrentSpec)==null?void 0:T.call(_))==null?void 0:R.surfaceMegastructure)==null?void 0:A.type;w&&this.overrides.surfaceMegaTypeOverride==="auto"&&(this.overrides.surfaceMegaTypeOverride=w),this._triggerRebuildCurrent(null)})};d(this.surfEraPillsEl,"surf-era","surfEraOverride"),d(this.surfEthosPillsEl,"surf-ethos","surfEthosOverride"),d(this.surfComplexPillsEl,"surf-complex","surfComplexityOverride"),d(this.surfCurvePillsEl,"surf-curve","surfCurvatureOverride"),d(this.surfRepPillsEl,"surf-rep","surfRepetitionOverride"),(st=this.surfListEl)==null||st.addEventListener("click",i=>{const s=i.target.closest("button[data-focus-surf]");if(s){s.blur();const c=s.dataset.focusSurf;this.spawnSurfaceMegastructure(c,!0);return}const o=i.target.closest("button[data-spawn-surf]");if(o){o.blur();const c=o.dataset.spawnSurf;this.spawnSurfaceMegastructure(c,!1)}})}_triggerRebuildCurrent(e){var r,a,d;const t=((d=(a=(r=this.opts).getCurrentSpec)==null?void 0:a.call(r))==null?void 0:d.seed)||"YG-4092";this._triggerRebuild(t,e)}_triggerRebuild(e,t){var r,a;(a=(r=this.opts).onRebuildPcg)==null||a.call(r,e,{...this.overrides},t),this.refresh()}spawnSkyMegastructure(e,t=!1){e&&(this.overrides.skyMegaTypeOverride=e,this._triggerRebuildCurrent(t?"sky_mega_closeup":null))}spawnSurfaceMegastructure(e,t=!1){e&&(this.overrides.surfaceMegaTypeOverride=e,this._triggerRebuildCurrent(t?"surface_mega_vista":null))}enterSession({openDrawer:e=!0}={}){var t;this.sessionActive=!0,this.drawerOpen=!!e,this.barEl.classList.remove("hidden"),this.panelEl.classList.toggle("hidden",!this.drawerOpen),(t=this.toggleDrawerBtn)==null||t.classList.toggle("is-active",this.drawerOpen),this.refresh(),this._emitState()}exitSession(){var e;this.sessionActive=!1,this.drawerOpen=!1,this.barEl.classList.add("hidden"),this.panelEl.classList.add("hidden"),(e=this.toggleDrawerBtn)==null||e.classList.remove("is-active",!1),this._emitState()}setDrawerOpen(e){var t;if(!this.sessionActive){this.enterSession({openDrawer:e});return}this.drawerOpen=!!e,this.panelEl.classList.toggle("hidden",!this.drawerOpen),(t=this.toggleDrawerBtn)==null||t.classList.toggle("is-active",this.drawerOpen),this.drawerOpen&&this.refresh(),this._emitState()}toggleDrawer(){this.sessionActive?this.setDrawerOpen(!this.drawerOpen):this.enterSession({openDrawer:!0})}setActiveTab(e){if(this.panes[e]){this.activeTab=e;for(const t of this.tabBtns)t.classList.toggle("is-active",t.dataset.tab===e);for(const[t,r]of Object.entries(this.panes))r==null||r.classList.toggle("hidden",t!==e);this.refresh()}}isSessionActive(){return this.sessionActive}isDrawerOpen(){return this.sessionActive&&this.drawerOpen}_emitState(){var e,t;(t=(e=this.opts).onStateChange)==null||t.call(e,{active:this.sessionActive,drawerOpen:this.sessionActive&&this.drawerOpen})}_syncFilterPills(){var a,d,y,p,n,h,m,f,b,E,k,v,u;const e=this.overrides;if((a=this.biomePillsEl)==null||a.querySelectorAll("button[data-biome]").forEach(l=>{l.classList.toggle("is-active",l.dataset.biome===e.biomeOverride)}),this.biomeLockStateEl)if(e.biomeOverride==="auto")this.biomeLockStateEl.textContent="随机 (纯PCG)";else{const l=it.find(S=>S.id===e.biomeOverride);this.biomeLockStateEl.textContent=`锁定: ${(l==null?void 0:l.nameZh)||e.biomeOverride}`}(d=this.sizePillsEl)==null||d.querySelectorAll("button[data-size]").forEach(l=>{l.classList.toggle("is-active",l.dataset.size===e.sizePreset)});const t=(p=(y=this.opts).getCurrentSpec)==null?void 0:p.call(y);if(this.radiusSlider&&t){const l=e.radiusOverride??t.planetRadius??4200;this.radiusSlider.value=String(Math.max(1850,Math.min(6800,Math.round(l))))}if(this.radiusValEl&&(e.radiusOverride?this.radiusValEl.textContent=`锁定 ${(e.radiusOverride/1e3).toFixed(2)} km`:t?this.radiusValEl.textContent=`随机 (${(t.planetRadius/1e3).toFixed(2)} km)`:this.radiusValEl.textContent="随机"),(n=this.hydroPillsEl)==null||n.querySelectorAll("button[data-hydro]").forEach(l=>{l.classList.toggle("is-active",l.dataset.hydro===e.hydrologyOverride)}),this.hydroLockStateEl&&(this.hydroLockStateEl.textContent=e.hydrologyOverride==="auto"?"随机":`锁定: ${dt[e.hydrologyOverride]||e.hydrologyOverride}`),(h=this.mtnPillsEl)==null||h.querySelectorAll("button[data-mtn]").forEach(l=>{l.classList.toggle("is-active",l.dataset.mtn===e.mountainStyleOverride)}),this.mtnLockStateEl&&(this.mtnLockStateEl.textContent=e.mountainStyleOverride==="auto"?"随机":`锁定: ${ut[e.mountainStyleOverride]||e.mountainStyleOverride}`),(m=this.ringPillsEl)==null||m.querySelectorAll("button[data-ring]").forEach(l=>{l.classList.toggle("is-active",l.dataset.ring===e.ringMode)}),this.cloudSlider){const l=e.cloudCoverageOverride!==null?e.cloudCoverageOverride:Number(((f=t==null?void 0:t.atmosphere)==null?void 0:f.cloudCoverage)??.45);this.cloudSlider.value=String(Math.round(Math.max(0,Math.min(.82,l))*100))}this.cloudValEl&&(e.cloudCoverageOverride!==null?this.cloudValEl.textContent=`云量锁定: ${Math.round(e.cloudCoverageOverride*100)}%`:((b=t==null?void 0:t.atmosphere)==null?void 0:b.enabled)===!1?this.cloudValEl.textContent="无大气层 (真空)":this.cloudValEl.textContent=`云量: 随机 (${Math.round((((E=t==null?void 0:t.atmosphere)==null?void 0:E.cloudCoverage)??0)*100)}%)`),(k=this.skyCatPillsEl)==null||k.querySelectorAll("button[data-sky-cat]").forEach(l=>{l.classList.toggle("is-active",l.dataset.skyCat===this.skyCategoryFilter)}),(v=this.surfCatPillsEl)==null||v.querySelectorAll("button[data-surf-cat]").forEach(l=>{l.classList.toggle("is-active",l.dataset.surfCat===this.surfCategoryFilter)}),(u=this.skyClassPillsEl)==null||u.querySelectorAll("button[data-sky-class]").forEach(l=>{l.classList.toggle("is-active",l.dataset.skyClass===this.skyClassFilter)});const r=(l,S,O)=>{const P=S.replace(/-([a-z])/g,($,q)=>q.toUpperCase());l==null||l.querySelectorAll(`button[data-${S}]`).forEach($=>{$.classList.toggle("is-active",$.dataset[P]===O)})};if(r(this.exoticStarPillsEl,"exotic-star",e.exoticStarOverride),r(this.exoticWorldPillsEl,"exotic-world",e.exoticWorldOverride),this.exoticStarStateEl){const l=N.find(S=>S.id===e.exoticStarOverride);this.exoticStarStateEl.textContent=e.exoticStarOverride==="auto"?"自动":`锁定: ${(l==null?void 0:l.labelZh)||e.exoticStarOverride}`}if(this.exoticWorldStateEl){const l=V.find(S=>S.id===e.exoticWorldOverride);this.exoticWorldStateEl.textContent=e.exoticWorldOverride==="auto"?"自动":`锁定: ${(l==null?void 0:l.labelZh)||e.exoticWorldOverride}`}r(this.skyEraPillsEl,"sky-era",e.skyEraOverride),r(this.skyEthosPillsEl,"sky-ethos",e.skyEthosOverride),r(this.skyComplexPillsEl,"sky-complex",e.skyComplexityOverride),r(this.skyCurvePillsEl,"sky-curve",e.skyCurvatureOverride),r(this.skyRepPillsEl,"sky-rep",e.skyRepetitionOverride),r(this.surfEraPillsEl,"surf-era",e.surfEraOverride),r(this.surfEthosPillsEl,"surf-ethos",e.surfEthosOverride),r(this.surfComplexPillsEl,"surf-complex",e.surfComplexityOverride),r(this.surfCurvePillsEl,"surf-curve",e.surfCurvatureOverride),r(this.surfRepPillsEl,"surf-rep",e.surfRepetitionOverride)}_renderPlanetGenome(){var E,k,v,u,l,S;if(!this.planetGenomeEl)return;const e=(k=(E=this.opts).getCurrentSpec)==null?void 0:k.call(E),t=(u=(v=this.opts).getUniverseSummary)==null?void 0:u.call(v);if(!e){this.planetGenomeEl.innerHTML='<div class="pcg-genome-empty">尚未加载星球</div>';return}this.seedInput&&document.activeElement!==this.seedInput&&(this.seedInput.value=e.seed||"");const r=((e.planetRadius||4200)/1e3).toFixed(2),a=e.terrain||{},d=e.atmosphere||{},y=dt[a.hydrologyMode]||a.hydrologyMode||"未知",p=ut[a.mountainStyle]||a.mountainStyle||"未知",n=vt[e.sectorArchetype]||e.sectorArchetype||"孤星深空区",h=Math.max(0,((t==null?void 0:t.totalBodiesInNeighborhood)||1)-1),m=((l=N.find(O=>{var P;return O.id===(((P=e.starConfig)==null?void 0:P.exoticStarType)||"standard")}))==null?void 0:l.labelZh)||"标准恒星",f=((S=V.find(O=>O.id===(e.exoticWorldType||"standard")))==null?void 0:S.labelZh)||"标准行星";this.planetGenomeEl.innerHTML=`
      <div class="pcg-genome-title">
        <span>${e.nameZh}</span>
        <span class="pcg-genome-code">${e.seed} · ${e.sizeClassZh||"标准星体"}</span>
      </div>
      <div class="pcg-genome-grid">
        <div><span>生态地貌</span><b>${e.biomeNameZh}</b></div>
        <div><span>半径 / 星环</span><b>${r} km · ${e.hasPlanetaryRing?"有星环":"无星环"}</b></div>
        <div><span>水文分布</span><b>${y} (海 ${Math.round((a.oceanCoverage||0)*100)}% / 湖 ${Math.round((a.lakeDensity||0)*100)}%)</b></div>
        <div><span>山峰构造</span><b>${p} (峰 ${Number(a.peakScale||1).toFixed(2)}× / 陡 ${Number(a.mountainSharpness||1).toFixed(2)})</b></div>
        <div><span>大气与体积云</span><b>${d.enabled===!1?"真空无大气":`厚 ${d.height}m · 云底 ${d.cloudBase}m / 厚 ${d.cloudThickness}m · ${Math.round((d.cloudCoverage||0)*100)}%`}</b></div>
        <div><span>星区 / 天体</span><b>${n} · ${m} / ${f}</b></div>
      </div>
      ${h>0?'<div class="pcg-genome-foot"><button id="btn-pcg-fly-neighbor" class="pcg-mini-chip is-cyan" type="button">飞往最近邻星检验 ↗</button></div>':""}
    `;const b=this.planetGenomeEl.querySelector("#btn-pcg-fly-neighbor");b==null||b.addEventListener("click",()=>{var O,P;b.blur(),(P=(O=this.opts).onFlyNeighbor)==null||P.call(O)})}_renderSkyGenome(){var p,n;if(!this.skyGenomeEl)return;const e=(n=(p=this.opts).getCurrentSpec)==null?void 0:n.call(p),t=e==null?void 0:e.skyMegastructure;if(!t){this.skyGenomeEl.innerHTML=`
        <div class="pcg-genome-title">
          <span>当前轨道巨构：无（原生纯净星空）</span>
        </div>
        <div class="pcg-genome-empty">点击下方任意巨构的「生成」或「特写」即可立即检验。</div>
      `;return}const r=t.variant||{},a=t.isSunLocked?"真日锁定恒星级":t.orbitClass==="orbital"?"近地轨道型":"恒星宏伟型",d=((t.distance||0)/1e3).toFixed(1),y=((t.scale||0)/1e3).toFixed(1);this.skyGenomeEl.innerHTML=`
      <div class="pcg-genome-title">
        <span>${t.nameZh}</span>
        <span class="pcg-genome-code">${t.type}</span>
      </div>
      <div class="pcg-genome-grid">
        <div><span>轨道 / 纪元</span><b>${a} · ${r.eraLabelZh||"-"}</b></div>
        <div><span>材质母题</span><b>${r.materialEthosLabelZh||"-"}</b></div>
        <div><span>繁简 / 曲直</span><b>${r.complexityLabelZh||"-"} · ${r.curvatureLabelZh||"-"}</b></div>
        <div><span>单复 / 对称</span><b>${r.repetitionLabelZh||"-"} · ${r.symmetry||"-"}对称</b></div>
        <div><span>尺度 / 位置</span><b>${t.isSunLocked?"195 km 真日环抱":`${y} km · ${t.distance===0?"赤道环绕星球":`${d} km`}`}</b></div>
        <div><span>完整度 / 盐值</span><b>${Math.round((r.completeness??1)*100)}% · 变体 #${this.overrides.skyVariantSalt||0}</b></div>
      </div>
    `}_renderSurfGenome(){var a,d;if(!this.surfGenomeEl)return;const e=(d=(a=this.opts).getCurrentSpec)==null?void 0:d.call(a),t=e==null?void 0:e.surfaceMegastructure;if(!t){this.surfGenomeEl.innerHTML=`
        <div class="pcg-genome-title">
          <span>当前地表巨构：无（原生自然地表）</span>
        </div>
        <div class="pcg-genome-empty">点击下方任意遗址的「生成」或「传送观赏」即可低空检验。</div>
      `;return}const r=t.variant||{};this.surfGenomeEl.innerHTML=`
      <div class="pcg-genome-title">
        <span>${t.nameZh}</span>
        <span class="pcg-genome-code">${t.type}</span>
      </div>
      <div class="pcg-genome-grid">
        <div><span>纪元 / 材质</span><b>${r.eraLabelZh||"-"} · ${r.materialEthosLabelZh||"-"}</b></div>
        <div><span>繁简 / 曲直</span><b>${r.complexityLabelZh||"-"} · ${r.curvatureLabelZh||"-"}</b></div>
        <div><span>单复 / 地貌</span><b>${r.repetitionLabelZh||"-"} · ${t.padMode==="cliff_escarpment"?"90m悬崖峭壁":`基台 ${t.padRadius||110}m`}</b></div>
        <div><span>完整度 / 盐值</span><b>${Math.round((r.completeness??1)*100)}% · 变体 #${this.overrides.surfVariantSalt||0}</b></div>
      </div>
    `}_renderSkyCatalog(){var a,d,y,p;if(!this.skyListEl)return;const e=((p=(y=(d=(a=this.opts).getCurrentSpec)==null?void 0:d.call(a))==null?void 0:y.skyMegastructure)==null?void 0:p.type)||null,t=this.skySearch,r=C.filter(n=>!(this.skyCategoryFilter!=="all"&&n.category!==this.skyCategoryFilter||this.skyClassFilter!=="all"&&n.orbitClass!==this.skyClassFilter||t&&!n.nameZh.toLowerCase().includes(t)&&!n.id.toLowerCase().includes(t)));this.skyMetaEl&&(this.skyMetaEl.textContent=`显示 ${r.length} / ${C.length} 种轨道巨构`),this.skyListEl.innerHTML="";for(const n of r){const h=document.createElement("div");h.className="pcg-cat-row",n.id===e&&h.classList.add("is-active");const m=document.createElement("div");m.className="pcg-cat-info";const f=document.createElement("div");f.className="pcg-cat-top";const b=document.createElement("span");b.className="pcg-cat-name",b.textContent=n.nameZh;const E=document.createElement("span");E.className=`pcg-cat-badge ${n.orbitClass==="orbital"?"is-orbital":"is-stellar"}`,E.textContent=n.orbitClass==="orbital"?"近地轨道":"恒星宏伟",f.appendChild(b),f.appendChild(E);const k=document.createElement("div");k.className="pcg-cat-id",k.textContent=n.id,m.appendChild(f),m.appendChild(k);const v=document.createElement("div");v.className="pcg-cat-actions";const u=document.createElement("button");u.id=`btn-spawn-sky-${n.id}`,u.type="button",u.className="pcg-row-btn",u.dataset.spawnSky=n.id,u.textContent="生成";const l=document.createElement("button");l.id=`btn-focus-sky-${n.id}`,l.type="button",l.className="pcg-row-btn is-accent",l.dataset.focusSky=n.id,l.textContent="特写",v.appendChild(u),v.appendChild(l),h.appendChild(m),h.appendChild(v),this.skyListEl.appendChild(h)}}_renderSurfCatalog(){var a,d,y,p;if(!this.surfListEl)return;const e=((p=(y=(d=(a=this.opts).getCurrentSpec)==null?void 0:d.call(a))==null?void 0:y.surfaceMegastructure)==null?void 0:p.type)||null,t=this.surfSearch,r=L.filter(n=>!(this.surfCategoryFilter!=="all"&&n.category!==this.surfCategoryFilter||t&&!n.nameZh.toLowerCase().includes(t)&&!n.id.toLowerCase().includes(t)));this.surfMetaEl&&(this.surfMetaEl.textContent=`显示 ${r.length} / ${L.length} 种可降落地表巨构`),this.surfListEl.innerHTML="";for(const n of r){const h=document.createElement("div");h.className="pcg-cat-row",n.id===e&&h.classList.add("is-active");const m=document.createElement("div");m.className="pcg-cat-info";const f=document.createElement("div");f.className="pcg-cat-top";const b=document.createElement("span");b.className="pcg-cat-name",b.textContent=n.nameZh;const E=document.createElement("span");E.className="pcg-cat-badge is-surface",E.textContent=`基台 ${n.padRadius}m`,f.appendChild(b),f.appendChild(E);const k=document.createElement("div");k.className="pcg-cat-id",k.textContent=n.id,m.appendChild(f),m.appendChild(k);const v=document.createElement("div");v.className="pcg-cat-actions";const u=document.createElement("button");u.id=`btn-spawn-surf-${n.id}`,u.type="button",u.className="pcg-row-btn",u.dataset.spawnSurf=n.id,u.textContent="生成";const l=document.createElement("button");l.id=`btn-focus-surf-${n.id}`,l.type="button",l.className="pcg-row-btn is-accent",l.dataset.focusSurf=n.id,l.textContent="传送观赏",v.appendChild(u),v.appendChild(l),h.appendChild(m),h.appendChild(v),this.surfListEl.appendChild(h)}}setUiHidden(e){const t=!!e;this.barEl&&(this.barEl.style.display=t?"none":""),this.panelEl&&(this.panelEl.style.display=t?"none":"")}refresh(){this._syncFilterPills(),this._renderPlanetGenome(),this._renderSkyGenome(),this._renderSurfGenome(),this._renderSkyCatalog(),this._renderSurfCatalog()}dispose(){var e,t;(e=this.barEl)==null||e.remove(),(t=this.panelEl)==null||t.remove()}}export{Et as CosmosPcgDebugPanel};
