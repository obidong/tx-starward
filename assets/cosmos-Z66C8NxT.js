const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./planetShatterFx-BhyPqMvl.js","./three-vendor-BGoFg-_n.js","./pcgDebugPanel-CnDUPUB7.js","./modulepreload-polyfill-B5Qt9EMX.js"])))=>i.map(i=>d[i]);
var a0=Object.defineProperty;var s0=(n,t,e)=>t in n?a0(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Os=(n,t,e)=>s0(n,typeof t!="symbol"?t+"":t,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{V as z,S as It,F as vs,M as zt,D as ss,R as co,a as bi,N as Ql,b as ji,c as Rr,U as Br,d as $a,H as xi,e as dn,W as ka,L as Me,C as hn,f as ga,g as ot,h as eo,i as Cn,A as n0,j as i0,k as r0,l as l0,P as c0,m as u0,n as d0,o as Kl,B as qi,p as Pt,q as ne,r as Jl,s as Ja,t as h0,G as Mt,u as ea,v as Dt,w as Tt,x as bo,y as xo,T as Ss,z as Io,I as za,O as m0,E as oe,J as Ct,K as Cs,Q as Ia,X as f0,Y as p0,Z as _i,_ as v0,$ as g0,a0 as y0,a1 as b0,a2 as x0,a3 as rn,a4 as tc,a5 as _0,a6 as w0,a7 as $,a8 as uo,a9 as M0,aa as is,ab as Ut,ac as wi,ad as qt,ae as ec,af as ya,ag as S0,ah as mn,ai as C0,aj as mo,ak as P0,al as k0,am as oc,an as ac,ao as _o,ap as A0,aq as T0,ar as z0,as as R0,at as B0,au as F0,av as D0,aw as fn,ax as sc,ay as nc,az as I0,aA as E0,aB as N0,aC as L0}from"./three-vendor-BGoFg-_n.js";const G0="modulepreload",W0=function(n,t){return new URL(n,t).href},Fr={},Dr=function(t,e,o){let a=Promise.resolve();if(e&&e.length>0){let s=function(u){return Promise.all(u.map(d=>Promise.resolve(d).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};const r=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));a=s(e.map(u=>{if(u=W0(u,o),u in Fr)return;Fr[u]=!0;const d=u.endsWith(".css"),m=d?'[rel="stylesheet"]':"";if(!!o)for(let f=r.length-1;f>=0;f--){const v=r[f];if(v.href===u&&(!d||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${m}`))return;const h=document.createElement("link");if(h.rel=d?"stylesheet":G0,d||(h.as="script"),h.crossOrigin="",h.href=u,l&&h.setAttribute("nonce",l),document.head.appendChild(h),d)return new Promise((f,v)=>{h.addEventListener("load",f),h.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${u}`)))})}))}function i(s){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=s,window.dispatchEvent(r),!r.defaultPrevented)throw s}return a.then(s=>{for(const r of s||[])r.status==="rejected"&&i(r.reason);return t().catch(i)})};function Ra(n){const t=String(n??"YG-4092");let e=1779033703,o=3144134277,a=1013904242,i=2773480762;for(let s=0;s<t.length;s++){const r=t.charCodeAt(s);e=o^Math.imul(e^r,597399067),o=a^Math.imul(o^r,2869860233),a=i^Math.imul(a^r,951274213),i=e^Math.imul(i^r,2716044179)}return e=Math.imul(a^e>>>18,597399067),o=Math.imul(i^o>>>22,2869860233),a=Math.imul(e^a>>>17,951274213),i=Math.imul(o^i>>>19,2716044179),e^=o^a^i,o^=e,a^=e,i^=e,[e>>>0,o>>>0,a>>>0,i>>>0]}function Vo(n){const[t,e,o,a]=Array.isArray(n)?n:Ra(n);let i=t>>>0,s=e>>>0,r=o>>>0,c=a>>>0;const l=()=>{i|=0,s|=0,r|=0,c|=0;const u=(i+s|0)+c|0;return c=c+1|0,i=s^s>>>9,s=r+(r<<3)|0,r=r<<21|r>>>11,r=r+u|0,(u>>>0)/4294967296};for(let u=0;u<12;u++)l();return l}class O0{constructor(){this.pausedAt=null,this.pauseOffset=0,this.inPhotoMode=!1,this.isPhotoOverride=!1,this.photoFrozenSimTime=this.getRealTimeSec(),this.sunAzimuthOffsetDeg=0,this.sunElevationOverrideDeg=null,this.hazeMultiplier=1}getRealTimeSec(){return Date.now()*.001}getSessionTime(){return this.pausedAt??this.getRealTimeSec()-this.pauseOffset}setPaused(t,e=this.getSessionTime()){t!==(this.pausedAt!==null)&&(t?this.pausedAt=this.isPhotoOverride?this.getSessionTime():e:(this.pauseOffset=this.getRealTimeSec()-this.pausedAt,this.pausedAt=null))}enterPhotoMode(){this.inPhotoMode=!0,this.photoFrozenSimTime=this.getSessionTime(),this.isPhotoOverride=!0}exitPhotoMode(){this.inPhotoMode=!1,this.isPhotoOverride=!1,this.sunAzimuthOffsetDeg=0,this.sunElevationOverrideDeg=null,this.hazeMultiplier=1}setPhotoOverrides(t={}){if(this.isPhotoOverride||(this.photoFrozenSimTime=this.getSessionTime()),this.isPhotoOverride=!0,t.sunAzimuthOffsetDeg!==void 0&&(this.sunAzimuthOffsetDeg=Number(t.sunAzimuthOffsetDeg)||0),t.sunElevationOverrideDeg!==void 0&&(this.sunElevationOverrideDeg=t.sunElevationOverrideDeg===null?null:Number(t.sunElevationOverrideDeg)),t.hazeMultiplier!==void 0){const e=Number(t.hazeMultiplier);this.hazeMultiplier=Number.isFinite(e)?e:1}}resetPhotoCelestialToLive(){this.isPhotoOverride=!1,this.sunAzimuthOffsetDeg=0,this.sunElevationOverrideDeg=null,this.hazeMultiplier=1}getSimTime(){return this.isPhotoOverride?this.photoFrozenSimTime:this.getSessionTime()}getShaderTimeSec(){return(this.getSimTime()%3600+3600)%3600}getSunDirection(t,e=new z){const o=this.getSimTime(),a=(t==null?void 0:t.sunBaseAzimuth)??.25,i=(t==null?void 0:t.sunBaseElevation)??.44,s=(t==null?void 0:t.sunCycleSpeed)??.006,r=a+Math.sin(o*s*.35)*.22,c=this.isPhotoOverride?this.sunAzimuthOffsetDeg*Math.PI/180:0,l=r+c;let u;this.isPhotoOverride&&this.sunElevationOverrideDeg!==null&&this.sunElevationOverrideDeg!==void 0&&Number.isFinite(this.sunElevationOverrideDeg)?u=this.sunElevationOverrideDeg*Math.PI/180:(this.isPhotoOverride,u=Math.max(.46,i+Math.sin(o*s*.22+a)*.08));const d=Math.cos(u),m=Math.sin(l)*d,p=Math.sin(u),h=-Math.cos(l)*d;return e.set(m,p,h).normalize()}getHazeMultiplier(){return this.isPhotoOverride?this.hazeMultiplier:1}}const pn=["orbital_ring","halo_ring","oneill_cluster","stanford_torus","wormhole_stargate","dyson_shell","dyson_swarm","penrose_blackhole","jormungandr_world_serpent","death_lines_void_filaments","dual_vector_foil_plane","four_d_fragment_bubble","precursor_star_roads","cosmic_string_rift"],vn=["liminal_pool_viaduct","ivory_catenary_spire","cliff_monolith_sanctuary","planetary_engine_thruster","blame_abyssal_wall","space_elevator_anchor","ancient_stargate_ruin","crashed_oneill_wreck","imperial_celestial_palace","olympian_pantheon_acropolis","aztec_solar_teocalli","giza_solar_pyramid_complex","babylon_hanging_ziggurat","khmer_angkor_mandala","indian_inverted_stepwell","petra_canyon_sanctuary","persian_muqarnas_dome","gothic_cathedral_citadel","yggdrasil_world_tree","fusang_ten_suns_tree","jianmu_sky_pillar","cosmic_leviathan_fall","dark_bramble_canopy","magnetosphere_aurora_harp"],U0={dyson_cage:"dyson_shell",alderson_disk:"halo_ring",niven_ringworld:"halo_ring",bishop_ring:"orbital_ring",shkadov_thruster:"dyson_swarm",matrioshka_brain:"dyson_shell"},H0={dreamcore_pool:"liminal_pool_viaduct",white_spire:"ivory_catenary_spire",cliff_city:"cliff_monolith_sanctuary",planetary_engine:"planetary_engine_thruster",intake_silos:"blame_abyssal_wall"};function Us(n){if(!n||n==="none")return null;const t=String(n);return pn.includes(t)?t:U0[t]||null}function Mi(n){if(!n||n==="none")return null;const t=String(n);return vn.includes(t)?t:H0[t]||null}const V0=[{seed:"ORBIT-01",title:"天垣·赤道星环城 × 行星发动机",subtitle:"翠微青山 · 32段退台装甲星环 + 1.1km 穿云行星发动机堡垒",archetypeHint:"orbital_ring"},{seed:"POOL-1001",title:"净水穹廊·梦核无边天池",subtitle:"镜面盐湖 · 920m 碧水焦散天池 + 双层曲面高架廊桥",archetypeHint:"liminal_pool_viaduct"},{seed:"SPIRE-2048",title:"天穹白塔·悬链穿云巨尖",subtitle:"翠微青山 · 4.2km 穿云凹槽白塔 + 2.2km 悬链天索群",archetypeHint:"ivory_catenary_spire"},{seed:"CLIFF-3090",title:"悬崖巨碑·240米绝壁圣域",subtitle:"玄武岩柱林 · 240m 悬崖绝壁 + 920m 悬挑露台与参差巨碑群",archetypeHint:"cliff_monolith_sanctuary"},{seed:"SILO-5050",title:"深渊进气塔·650米悬挑巨壁",subtitle:"硅基巨构表壳 · 6座 650m 粗野主义悬挑进气塔与三层桁架天桥",archetypeHint:"blame_abyssal_wall"},{seed:"YG-4092",title:"瑶光·恒星戴森球壳奇观",subtitle:"翠微青山 · 锁定真太阳的 31km 戴森巨构球壳 + 太空电梯锚塔",archetypeHint:"dyson_shell"},{seed:"HALO-9904",title:"先行者光环·内壁生态环带",subtitle:"沧澜珊瑚浅海 · 24段U型装甲光环 + 内壁海洋云层生态",archetypeHint:"halo_ring"},{seed:"ONEILL-5520",title:"奥尼尔双生生态圆筒",subtitle:"浮空喀斯特 · 反向自转重装生态筒 + 蓝宝石光伏反射镜翼",archetypeHint:"oneill_cluster"},{seed:"STANFORD-618",title:"斯坦福环城枢纽",subtitle:"晶簇冻原 · 16段阶梯环城 + 六向沃伦桁架轮辐与中央星港",archetypeHint:"stanford_torus"},{seed:"STARGATE-999",title:"虫洞星门阵列",subtitle:"黑曜石沙海 · 16段重型加速器环 + 引力透镜爱因斯坦环",archetypeHint:"wormhole_stargate"},{seed:"SWARM-1088",title:"戴森光帆蜂群·恒星阵列",subtitle:"丹霞赤壁峡谷 · 160座蓝宝石/金箔采能帆阵包裹主恒星",archetypeHint:"dyson_swarm"},{seed:"PENROSE-0001",title:"彭罗斯黑洞吸积能环",subtitle:"赤霄火山口 · 史瓦西视界 + 多普勒吸积盘 + 铜石墨散热环",archetypeHint:"penrose_blackhole"},{seed:"ELEVATOR-7318",title:"九霄天梯·6.2公里轨道锚塔",subtitle:"甲烷群岛海 · 940m 环堡港口 + 6.2km 3D桁架金芯太空缆",archetypeHint:"space_elevator_anchor"},{seed:"CITADEL-8808",title:"太古圣环·900米玉金圣城",subtitle:"翠玉云峰 · 900m 鎏金环湖圣殿 + 440m 巨型远古星门",archetypeHint:"ancient_stargate_ruin"},{seed:"WRECK-5510",title:"坠毁殖民筒·1.3公里残骸峡谷",subtitle:"丹霞赤壁峡谷 · 1.3km 倾覆奥尼尔筒体 + 裸露可穿行3D龙骨",archetypeHint:"crashed_oneill_wreck"},{seed:"BLAME-9000",title:"硅基巨构表壳·无尽都市层",subtitle:"硅基巨构表壳 · 战损赤道轨道环 + 650m 进气巨塔峡谷",archetypeHint:"blame_abyssal_wall"},{seed:"PALACE-9999",title:"东方·九霄天阙重檐星宫",subtitle:"白玉云海 · 三层汉白玉须弥座 + 太和重檐大殿 + 浑天星仪",archetypeHint:"imperial_celestial_palace"},{seed:"PANTHEON-404",title:"西方·星穹万神殿卫城穹廊",subtitle:"沧澜珊瑚浅海 · 双环柱廊 + 古典山花门廊 + 420m 肋拱穹顶",archetypeHint:"olympian_pantheon_acropolis"},{seed:"AZTEC-1325",title:"美洲·羽蛇太阳圣坛梯城",subtitle:"翠微青山 · 九重塔鲁德-塔布莱罗金字塔 + 运河水上园田",archetypeHint:"aztec_solar_teocalli"},{seed:"GIZA-2560",title:"埃及·拉神大金字塔方尖圣域",subtitle:"黑曜石沙海 · 裂隙金字塔悬浮琥珀金顶 + 700m 仪仗神道",archetypeHint:"giza_solar_pyramid_complex"},{seed:"BABYLON-777",title:"巴比伦·七彩通天塔空中花园",subtitle:"丹霞赤壁峡谷 · 七重琉璃星占阶梯塔 + 悬空瀑布绿洲平台",archetypeHint:"babylon_hanging_ziggurat"},{seed:"ANGKOR-1150",title:"高棉·吴哥曼陀罗莲花圣山",subtitle:"翠微青山 · 矩形护城圣池 + 三重回廊 + 五座莲苞尖塔群",archetypeHint:"khmer_angkor_mandala"},{seed:"STEPWELL-3500",title:"印度·倒金字塔深渊阶井",subtitle:"丹霞赤壁峡谷 · 300m 地下分形阶井 + 翡翠焦散圣水潭",archetypeHint:"indian_inverted_stepwell"},{seed:"PETRA-312",title:"佩特拉·玫瑰绝壁凿岩圣城",subtitle:"丹霞赤壁峡谷 · 240m 悬崖凿刻古典柱廊立面 + 峡谷广场",archetypeHint:"petra_canyon_sanctuary"},{seed:"ISFAHAN-1611",title:"波斯·蜂巢星穹绿松石巨殿",subtitle:"镜面盐湖 · 绿松石大穹顶 + 3D 穆卡纳斯蜂巢伊万拱门",archetypeHint:"persian_muqarnas_dome"},{seed:"GOTHIC-1163",title:"哥特·星穹飞扶壁尖塔圣城",subtitle:"玄武岩柱林 · 双层飞扶壁中殿 + 玫瑰花窗 + 中世纪城镇屋群",archetypeHint:"gothic_cathedral_citadel"},{seed:"YGGDRASIL-09",title:"北欧·尤克特拉希尔世界树",subtitle:"白玉云海 · 2.6km 穿云神树 + 三眼圣泉 + 树皮悬空栈道",archetypeHint:"yggdrasil_world_tree"},{seed:"FUSANG-10",title:"东方·扶桑十日黄金神木",subtitle:"沧澜珊瑚浅海 · 双生青铜巨桑 + 十日金乌日冕 + 海面牌坊木船",archetypeHint:"fusang_ten_suns_tree"},{seed:"JIANMU-88",title:"山海·建木通天无影神柱",subtitle:"白玉云海 · 3km 紫檀直干无影树 + 青蛇盘绕冠盖 + 黄华黑实",archetypeHint:"jianmu_sky_pillar"},{seed:"SERPENT-360",title:"尘世巨蟒·耶梦加得环星蛇",subtitle:"晶簇冻原 · 360° 首尾相衔环星巨蟒 + 背脊灯塔残骸对比",archetypeHint:"jormungandr_world_serpent"},{seed:"LEVIATHAN-01",title:"星海·巨鲲太古陨落巨骸",subtitle:"紫宸荧光菌林 · 1.6km 巨兽肋骨穹窿 + 荧光孢子帘 + 科考营地",archetypeHint:"cosmic_leviathan_fall"},{seed:"BRAMBLE-42",title:"深空·黑棘星域幽光藤穹",subtitle:"紫宸荧光菌林 · 多公里扭曲荆棘迷宫 + 透明孢子囊 + 诱光球",archetypeHint:"dark_bramble_canopy"},{seed:"BLACKLINE-05",title:"三体·黑域死线群（灰星真空）",subtitle:"真空死线灰星 · 五根绝对零反光纯黑死线刺破灰暗极地直入深空",archetypeHint:"death_lines_void_filaments"},{seed:"FOIL-2D",title:"三体·二向箔二维化星系画卷",subtitle:"黑曜石沙海 · 零厚度发光梵高星云画卷 + 半坍缩行星剥离粒子流",archetypeHint:"dual_vector_foil_plane"},{seed:"FOURD-4D",title:"三体·四维碎块与透视魔戒",subtitle:"浮空喀斯特 · 虹彩肥皂泡高维多面体 + X光透视内外同观魔戒",archetypeHint:"four_d_fragment_bubble"},{seed:"STARROAD-01",title:"光环·先驱者神经物理星路网",subtitle:"沧澜珊瑚浅海 · 35km 发光编织星路双弧 + 黑洞光环锚点",archetypeHint:"precursor_star_roads"},{seed:"STRING-01",title:"宇宙弦·时空拓扑裂隙",subtitle:"晶簇冻原 · 110km 笔直白紫奇点裂隙 + RGB 色散双像折射带",archetypeHint:"cosmic_string_rift"},{seed:"AURORA-77",title:"极光竖琴·磁暴天穹共鸣阵",subtitle:"晶簇冻原 · 950m 电磁共振环 + 3km 立体极光幕 + 悬浮水银球",archetypeHint:"magnetosphere_aurora_harp"},{seed:"REDGIANT-01",title:"天体·红巨星沸腾巨日末世",subtitle:"赤霄火山口 · 遮天蔽日深红沸腾对流巨日 + 柔光日冕",archetypeHint:"red_giant"},{seed:"NEBULA-WD",title:"天体·白矮星猫眼彩环星云",subtitle:"镜面盐湖 · 炽白矮星核心 + 多层电离彩壳行星状星云",archetypeHint:"white_dwarf_nebula"},{seed:"PULSAR-01",title:"天体·脉冲星磁星双极灯塔",subtitle:"晶簇冻原 · 高速自转中子星 + 140km 相对论蓝紫灯塔光束",archetypeHint:"pulsar_magnetar"},{seed:"VAMPIRE-L1",title:"天体·洛希吸积流吸血鬼双星",subtitle:"玄武岩柱林 · 泪滴供星喷涌 L1 等离子桥注入致密伴星吸积盘",archetypeHint:"roche_vampire_binary"},{seed:"QUASAR-01",title:"天体·类星体白洞相对论喷流",subtitle:"黑曜石沙海 · 炽白青核心 + 金紫暴烈吸积盘 + 160km 极地喷流",archetypeHint:"quasar_whitehole"},{seed:"EYEBALL-01",title:"异星·潮汐锁定晨昏极光眼球星",subtitle:"晶簇冻原 · 昼夜晨昏线环绕金青色极光带",archetypeHint:"eyeball_planet"},{seed:"SHATTER-01",title:"异星·洛希极限碎裂浮岛星",subtitle:"赤霄火山口 · 180+ 熔岩底面碎裂地壳浮岛环绕天际",archetypeHint:"shattered_roche_planet"},{seed:"HOURGLASS-02",title:"异星·沙漏双子等离子桥行星",subtitle:"丹霞赤壁峡谷 · 姐妹伴星近距悬空 + 流动沙暴等离子柱桥",archetypeHint:"hourglass_twins"},{seed:"HOLLOW-BH",title:"异星·碎壳空心黑洞核心星",subtitle:"玄武岩柱林 · 轨道裂谷火山灯笼卫星 + 深层引力核心辉光",archetypeHint:"brittle_blackhole_core"}],Fs={orbital_ring:"赤道轨道星环城",halo_ring:"先行者生态光环",oneill_cluster:"奥尼尔双生圆筒",stanford_torus:"斯坦福环城枢纽",wormhole_stargate:"虫洞星门阵列",dyson_shell:"恒星戴森球壳",dyson_swarm:"戴森光帆蜂群",penrose_blackhole:"彭罗斯黑洞能环",jormungandr_world_serpent:"尘世巨蟒耶梦加得",death_lines_void_filaments:"黑域死线群",dual_vector_foil_plane:"二向箔二维画卷",four_d_fragment_bubble:"四维碎块与魔戒",precursor_star_roads:"先驱者星路网",cosmic_string_rift:"宇宙弦时空裂隙"},$i={liminal_pool_viaduct:"净水穹廊天池",ivory_catenary_spire:"天穹悬链白塔",cliff_monolith_sanctuary:"绝壁悬崖巨碑群",planetary_engine_thruster:"穿云行星发动机",blame_abyssal_wall:"深渊悬挑进气巨壁",space_elevator_anchor:"太空电梯轨道锚塔",ancient_stargate_ruin:"远古环湖星门圣殿",crashed_oneill_wreck:"坠毁殖民筒巨骸",imperial_celestial_palace:"东方·九霄天阙重檐星宫",olympian_pantheon_acropolis:"西方·星穹万神殿卫城穹廊",aztec_solar_teocalli:"美洲·羽蛇太阳圣坛阿兹特克梯城",giza_solar_pyramid_complex:"埃及·拉神大金字塔方尖圣域",babylon_hanging_ziggurat:"巴比伦·七彩通天塔与空中花园",khmer_angkor_mandala:"高棉·吴哥曼陀罗圣山",indian_inverted_stepwell:"印度·倒金字塔深渊阶井",petra_canyon_sanctuary:"佩特拉·玫瑰绝壁凿岩圣城",persian_muqarnas_dome:"波斯·蜂巢星穹绿松石巨殿",gothic_cathedral_citadel:"哥特·星穹飞扶壁尖塔圣城",yggdrasil_world_tree:"北欧·尤克特拉希尔世界树",fusang_ten_suns_tree:"东方·扶桑十日神木",jianmu_sky_pillar:"山海·建木通天无影神柱",cosmic_leviathan_fall:"星海·巨鲲太古陨落巨骸",dark_bramble_canopy:"深空·黑棘星域幽光藤穹",magnetosphere_aurora_harp:"奇观·磁暴极光共振竖琴"},ln=[{id:"pristine",labelZh:"完好全盛"},{id:"constructing",labelZh:"未完在建"},{id:"fractured",labelZh:"战损崩解"}],Bn=[{id:"ivory_travertine",labelZh:"梦核纯白微砖",index:0},{id:"monolith_obsidian",labelZh:"极简黑曜冷银",index:1},{id:"aerospace_titanium",labelZh:"硬核星航钛陶",index:2},{id:"sacred_celadon_gold",labelZh:"太古玉魄鎏金",index:3},{id:"imperial_vermilion_jade",labelZh:"东方朱红琉璃鎏金",index:4},{id:"pentelic_marble_bronze",labelZh:"古典白大理石青铜",index:5},{id:"obsidian_jade_limestone",labelZh:"阿兹特克赤砂青玉",index:6},{id:"giza_sandstone_electrum",labelZh:"埃及金砂岩琥珀金",index:7}],Fn=[{id:"minimal_pure",labelZh:"极简留白"},{id:"balanced",labelZh:"均衡建构"},{id:"tectonic_layered",labelZh:"繁复精密"}],Dn=[{id:"catenary_curved",labelZh:"悬链流线曲面"},{id:"angular_folded",labelZh:"粗野折线切面"}],In=[{id:"singular_hero",labelZh:"孤高单一母体"},{id:"staggered_ensemble",labelZh:"参差韵律群落"}],Z0=["none","mirror_escort_swarm","defense_gimbal_rings","radial_tether_spokes","shepherd_station_fleet","shattered_debris_halo"],Y0=[3,4,5,6,8,10,12,16],j0=["","一","二","三","四","五","六","七","八","九","十","十二","十六"],ts={verdant_hills:{biomeNameZh:"翠微青山",hasWater:!0,waterLevel:-16,heightScale:52,freq:.0024,ridgeWeight:.42,terraceSteps:0,atmoProfile:"elysia",farPalette:{low:3826732,mid:6063930,high:11889987,peak:14655083},palette:{skyZenith:1925032,skyHorizon:10211560,fogColor:7252688,sunColor:16775920,groundLow:3892777,groundMid:6393403,groundHigh:12742977,groundAccent:14916451,waterColor:1530490,emissiveAccent:3732223}},mirror_salt_flat:{biomeNameZh:"镜面盐湖",hasWater:!0,waterLevel:0,heightScale:36,freq:.0022,ridgeWeight:.35,terraceSteps:0,atmoProfile:"elysia",farPalette:{low:10270921,mid:7573923,high:4545902,peak:14282229},palette:{skyZenith:463398,skyHorizon:3895180,fogColor:2509667,sunColor:16775920,groundLow:12769504,groundMid:9349045,groundHigh:4742766,groundAccent:6485480,waterColor:1722462,emissiveAccent:3732223}},basalt_pillars:{biomeNameZh:"玄武岩柱林",hasWater:!0,waterLevel:-6,heightScale:52,freq:.003,ridgeWeight:.55,terraceSteps:10,atmoProfile:"sahra",farPalette:{low:2961723,mid:5000793,high:7367790,peak:10917256},palette:{skyZenith:921631,skyHorizon:6836809,fogColor:4076083,sunColor:16758635,groundLow:2237483,groundMid:3816775,groundHigh:6052707,groundAccent:16751938,waterColor:1516592,emissiveAccent:16755268}},floating_karst:{biomeNameZh:"浮空喀斯特",hasWater:!0,waterLevel:-8,heightScale:72,freq:.0026,ridgeWeight:.72,terraceSteps:7,atmoProfile:"elysia",farPalette:{low:2900564,mid:4942461,high:8231336,peak:12966630},palette:{skyZenith:726576,skyHorizon:5400990,fogColor:2899046,sunColor:16775920,groundLow:2569541,groundMid:4809075,groundHigh:9020338,groundAccent:10190079,waterColor:1715786,emissiveAccent:11963647}},methane_archipelago:{biomeNameZh:"甲烷群岛海",hasWater:!0,waterLevel:0,heightScale:46,freq:.0024,ridgeWeight:.42,terraceSteps:0,atmoProfile:"vesper",farPalette:{low:2180934,mid:3434848,high:6195834,peak:10470578},palette:{skyZenith:334372,skyHorizon:3112312,fogColor:1855314,sunColor:16774374,groundLow:1980475,groundMid:3037524,groundHigh:6063480,groundAccent:5177289,waterColor:866368,emissiveAccent:3801034}},crystal_tundra:{biomeNameZh:"晶簇冻原",hasWater:!1,waterLevel:-20,heightScale:58,freq:.0027,ridgeWeight:.68,terraceSteps:0,atmoProfile:"nivalis",farPalette:{low:5995673,mid:9416908,high:12769771,peak:15792383},palette:{skyZenith:462116,skyHorizon:5011624,fogColor:2572902,sunColor:16775920,groundLow:7574704,groundMid:10798299,groundHigh:14479615,groundAccent:5891071,waterColor:1785692,emissiveAccent:6091519}},crimson_caldera:{biomeNameZh:"赤霄火山口",hasWater:!1,waterLevel:-24,heightScale:68,freq:.0025,ridgeWeight:.65,terraceSteps:6,atmoProfile:"crimson",farPalette:{low:2496538,mid:5057065,high:7881531,peak:11562584},palette:{skyZenith:1508875,skyHorizon:8006437,fogColor:4658968,sunColor:16749140,groundLow:1905430,groundMid:4006436,groundHigh:7027252,groundAccent:16732454,waterColor:4855308,emissiveAccent:16736809}},obsidian_dunes:{biomeNameZh:"黑曜石沙海",hasWater:!1,waterLevel:-25,heightScale:48,freq:.0021,ridgeWeight:.38,terraceSteps:0,atmoProfile:"sahra",farPalette:{low:2499113,mid:4866629,high:7890263,peak:11901052},palette:{skyZenith:854810,skyHorizon:7559491,fogColor:4009771,sunColor:16765578,groundLow:1512988,groundMid:2960179,groundHigh:5524296,groundAccent:16103778,waterColor:1315868,emissiveAccent:16759378}},sandstone_canyon:{biomeNameZh:"丹霞赤壁峡谷",hasWater:!0,waterLevel:-12,heightScale:62,freq:.0025,ridgeWeight:.62,terraceSteps:9,atmoProfile:"sahra",farPalette:{low:9391154,mid:12544577,high:14258011,peak:15912864},palette:{skyZenith:1451074,skyHorizon:13932138,fogColor:10052936,sunColor:16770232,groundLow:8537132,groundMid:12083769,groundHigh:14256724,groundAccent:16761976,waterColor:1989739,emissiveAccent:16754770}},biolum_mycelium:{biomeNameZh:"紫宸荧光菌林",hasWater:!0,waterLevel:-10,heightScale:46,freq:.0024,ridgeWeight:.44,terraceSteps:4,atmoProfile:"vesper",farPalette:{low:2629189,mid:4534894,high:7294361,peak:11701478},palette:{skyZenith:723492,skyHorizon:4931461,fogColor:2827348,sunColor:15130879,groundLow:2366013,groundMid:4008803,groundHigh:6834316,groundAccent:5439449,waterColor:1387594,emissiveAccent:5177307}},coral_pelagic:{biomeNameZh:"沧澜珊瑚浅海",hasWater:!0,waterLevel:4,heightScale:44,freq:.0026,ridgeWeight:.48,terraceSteps:0,atmoProfile:"elysia",farPalette:{low:14075804,mid:4887658,high:4158813,peak:15260094},palette:{skyZenith:1068428,skyHorizon:8378600,fogColor:5091012,sunColor:16775920,groundLow:14272926,groundMid:4099937,groundHigh:6519400,groundAccent:16743275,waterColor:883340,emissiveAccent:4390896}},jade_cloud_peaks:{biomeNameZh:"白玉云海奇峰",hasWater:!0,waterLevel:-14,heightScale:74,freq:.0027,ridgeWeight:.78,terraceSteps:5,atmoProfile:"nivalis",farPalette:{low:4156260,mid:7249041,high:11192254,peak:15135470},palette:{skyZenith:1259609,skyHorizon:10473942,fogColor:7055024,sunColor:16776693,groundLow:3892831,groundMid:6986126,groundHigh:11586755,groundAccent:7405536,waterColor:1596523,emissiveAccent:6750179}},ringworld_interior:{biomeNameZh:"环形世界内陆",hasWater:!0,waterLevel:-2,heightScale:42,freq:.0023,ridgeWeight:.4,terraceSteps:0,atmoProfile:"elysia",farPalette:{low:2974022,mid:4947283,high:8754290,peak:14279640},palette:{skyZenith:728895,skyHorizon:5940932,fogColor:3829644,sunColor:16775920,groundLow:3038790,groundMid:4947283,groundHigh:9281146,groundAccent:4911832,waterColor:1596536,emissiveAccent:4718566}},blame_megacity_crust:{biomeNameZh:"硅基巨构地壳",hasWater:!1,waterLevel:-30,heightScale:54,freq:.0024,ridgeWeight:.38,terraceSteps:5,atmoProfile:"cyber_obsidian",farPalette:{low:461328,mid:988447,high:1581358,peak:2371648},palette:{skyZenith:263950,skyHorizon:1781058,fogColor:857892,sunColor:16774374,groundLow:527378,groundMid:1054240,groundHigh:1712944,groundAccent:2503492,waterColor:726044,emissiveAccent:2402559}}},Ir={elysia:{betaR:[68e-6,185e-6,495e-6],mieBeta:36e-6,absorb:[6e-6,135e-7,7e-7],mieG:.76,cloudColor:16777215},sahra:{betaR:[36e-5,23e-5,115e-6],mieBeta:88e-6,absorb:[95e-7,18e-6,29e-6],mieG:.76,cloudColor:16770764},nivalis:{betaR:[1e-4,31e-5,65e-5],mieBeta:46e-6,absorb:[68e-7,12e-6,17e-6],mieG:.78,cloudColor:15923967},vesper:{betaR:[105e-6,33e-5,51e-5],mieBeta:64e-6,absorb:[85e-7,75e-7,2e-5],mieG:.76,cloudColor:14942199},crimson:{betaR:[46e-5,17e-5,125e-6],mieBeta:98e-6,absorb:[12e-6,27e-6,39e-6],mieG:.79,cloudColor:16766916},cyber_obsidian:{betaR:[16e-6,38e-6,96e-6],mieBeta:85e-7,absorb:[22e-6,18e-6,8e-6],mieG:.76,cloudColor:4083043}},ic=new Set(["orbital_ring","halo_ring","stanford_torus","oneill_cluster","wormhole_stargate","jormungandr_world_serpent","four_d_fragment_bubble","precursor_star_roads"]),Si=new Set(["dyson_shell","dyson_swarm"]),q0={jormungandr_world_serpent:"organic",death_lines_void_filaments:"anomaly",dual_vector_foil_plane:"anomaly",four_d_fragment_bubble:"anomaly",precursor_star_roads:"anomaly",cosmic_string_rift:"anomaly"},$0={imperial_celestial_palace:"civilization",olympian_pantheon_acropolis:"civilization",aztec_solar_teocalli:"civilization",giza_solar_pyramid_complex:"civilization",babylon_hanging_ziggurat:"civilization",khmer_angkor_mandala:"civilization",indian_inverted_stepwell:"civilization",petra_canyon_sanctuary:"civilization",persian_muqarnas_dome:"civilization",gothic_cathedral_citadel:"civilization",yggdrasil_world_tree:"organic",fusang_ten_suns_tree:"organic",jianmu_sky_pillar:"organic",cosmic_leviathan_fall:"organic",dark_bramble_canopy:"organic",magnetosphere_aurora_harp:"anomaly"},Ci={orbital_ring:32e3,halo_ring:27e3,stanford_torus:17500,oneill_cluster:16e3,wormhole_stargate:18500,jormungandr_world_serpent:3e4,four_d_fragment_bubble:22e3,precursor_star_roads:42e3,dyson_shell:64e3,dyson_swarm:68e3,penrose_blackhole:48e3,death_lines_void_filaments:65e3,dual_vector_foil_plane:48e3,cosmic_string_rift:72e3},Pi=["verdant_hills","mirror_salt_flat","basalt_pillars","floating_karst","methane_archipelago","crystal_tundra","crimson_caldera","obsidian_dunes","sandstone_canyon","biolum_mycelium","coral_pelagic","jade_cloud_peaks"],Er=["瑶光","天枢","玉衡","开阳","太微","紫薇","勾陈","玄冥","赤霄","扶摇","昆仑","蓬莱","青丘","归墟","重明","太虚","幽都","少司","云梦","沧溟","星河","九霄","羲和","烛龙"],X0=["I","II","III","IV","V","VI","VII","IX","Alpha","Prime","Zero"],gn=["YG","TX","KX","ZY","LX","QM","CX","BH","SY","JW"],rc={liminal_pool_viaduct:465,ivory_catenary_spire:475,cliff_monolith_sanctuary:460,space_elevator_anchor:445,planetary_engine_thruster:480,blame_abyssal_wall:470,ancient_stargate_ruin:450,crashed_oneill_wreck:475,imperial_celestial_palace:525,olympian_pantheon_acropolis:515,aztec_solar_teocalli:520,giza_solar_pyramid_complex:540,babylon_hanging_ziggurat:500,khmer_angkor_mandala:520,indian_inverted_stepwell:480,petra_canyon_sanctuary:485,persian_muqarnas_dome:495,gothic_cathedral_citadel:510,yggdrasil_world_tree:520,fusang_ten_suns_tree:505,jianmu_sky_pillar:490,cosmic_leviathan_fall:535,dark_bramble_canopy:515,magnetosphere_aurora_harp:490},lc={cliff_monolith_sanctuary:"cliff_escarpment",petra_canyon_sanctuary:"cliff_escarpment"},o1=pn.map(n=>({id:n,nameZh:Fs[n]||n,category:q0[n]||"scifi",orbitClass:ic.has(n)?"orbital":"stellar",isSunLocked:Si.has(n),baseScale:Ci[n]||36e3})),a1=vn.map(n=>({id:n,nameZh:$i[n]||n,category:$0[n]||"scifi",padRadius:rc[n]||480,padMode:lc[n]||"flat_terrace"})),Q0=[{id:"standard",labelZh:"标准主序恒星"},{id:"red_giant",labelZh:"红巨星膨胀巨日"},{id:"white_dwarf_nebula",labelZh:"白矮星彩环星云"},{id:"pulsar_magnetar",labelZh:"脉冲星磁星灯塔"},{id:"roche_vampire_binary",labelZh:"洛希吸积双星"},{id:"foil_collapsing_star",labelZh:"二向箔坍缩恒星"},{id:"quasar_whitehole",labelZh:"类星体白洞喷流"}],K0=[{id:"standard",labelZh:"标准生态/岩质行星"},{id:"eyeball_planet",labelZh:"潮汐锁定眼球星"},{id:"shattered_roche_planet",labelZh:"洛希潮汐碎裂星"},{id:"hourglass_twins",labelZh:"沙漏双生伴星"},{id:"brittle_blackhole_core",labelZh:"空心黑洞碎壳星"},{id:"grey_star_void",labelZh:"死线灰星真空界"}],s1=[...Pi.map(n=>{var t;return{id:n,nameZh:((t=ts[n])==null?void 0:t.biomeNameZh)||n,worldType:"natural",isVacuum:!1}}),{id:"ringworld_interior",nameZh:ts.ringworld_interior.biomeNameZh,worldType:"ringworld_interior",isVacuum:!1},{id:"blame_megacity_crust",nameZh:ts.blame_megacity_crust.biomeNameZh,worldType:"blame_megacity_crust",isVacuum:!1},{id:"vacuum_crater",nameZh:"真空陨坑星体",worldType:"natural",isVacuum:!0}],n1=[{id:"pelagic_archipelago",labelZh:"群岛深海"},{id:"continental_oceans",labelZh:"大陆海洋"},{id:"inland_lakes",labelZh:"内陆湖泊群"},{id:"arid_oasis",labelZh:"干旱绿洲湖"},{id:"dry",labelZh:"无水荒漠"}],i1=[{id:"cordillera_belts",labelZh:"褶皱山脉带"},{id:"clustered_massifs",labelZh:"群峰地块"},{id:"alpine_spires",labelZh:"尖峰林立"},{id:"rolling_highlands",labelZh:"丘陵高原"}],r1=ln;function Ca(){const n=gn[Math.floor(Math.random()*gn.length)],t=1e3+Math.floor(Math.random()*9e3);return`${n}-${t}`}function to(n,t){return t[Math.floor(n()*t.length)%t.length]}function J0(n,t){let e=Math.abs(n),o=Math.abs(t);for(;o!==0;){const a=o;o=e%o,e=a}return e}function Bo(n,t,e){const o=n>>16&255,a=n>>8&255,i=n&255,s=t>>16&255,r=t>>8&255,c=t&255,l=Math.round(o+(s-o)*e)&255,u=Math.round(a+(r-a)*e)&255,d=Math.round(i+(c-i)*e)&255;return l<<16|u<<8|d}function Hs(n,t){let e=0;for(let a=0;a<t.length;a++)e+=t[a][1];let o=n()*e;for(let a=0;a<t.length;a++)if(o-=t[a][1],o<=0)return t[a][0];return t[t.length-1][0]}function En(n,t,e,o,a={}){var it,J,Q,et;const i=a.eraState?ln.find(gt=>gt.id===a.eraState)||ln[0]:to(n,ln),s=i.id,r=i.labelZh;let c;e==="liminal_pool_viaduct"?c=[["ivory_travertine",.56],["sacred_celadon_gold",.22],["monolith_obsidian",.14],["aerospace_titanium",.08]]:e==="ivory_catenary_spire"?c=[["ivory_travertine",.52],["monolith_obsidian",.22],["sacred_celadon_gold",.16],["aerospace_titanium",.1]]:e==="cliff_monolith_sanctuary"?c=[["ivory_travertine",.42],["monolith_obsidian",.34],["sacred_celadon_gold",.16],["aerospace_titanium",.08]]:e==="ancient_stargate_ruin"?c=[["sacred_celadon_gold",.44],["ivory_travertine",.32],["monolith_obsidian",.18],["aerospace_titanium",.06]]:e==="imperial_celestial_palace"||e==="fusang_ten_suns_tree"?c=[["imperial_vermilion_jade",.72],["sacred_celadon_gold",.2],["ivory_travertine",.08]]:e==="olympian_pantheon_acropolis"||e==="gothic_cathedral_citadel"?c=[["pentelic_marble_bronze",.72],["ivory_travertine",.2],["monolith_obsidian",.08]]:e==="aztec_solar_teocalli"||e==="khmer_angkor_mandala"?c=[["obsidian_jade_limestone",.72],["sacred_celadon_gold",.18],["giza_sandstone_electrum",.1]]:e==="giza_solar_pyramid_complex"||e==="babylon_hanging_ziggurat"||e==="indian_inverted_stepwell"||e==="petra_canyon_sanctuary"||e==="persian_muqarnas_dome"?c=[["giza_sandstone_electrum",.72],["sacred_celadon_gold",.18],["obsidian_jade_limestone",.1]]:e==="blame_abyssal_wall"||e==="wormhole_stargate"||e==="penrose_blackhole"?c=[["monolith_obsidian",.5],["aerospace_titanium",.28],["ivory_travertine",.12],["sacred_celadon_gold",.1]]:c=[["aerospace_titanium",.42],["monolith_obsidian",.26],["ivory_travertine",.18],["sacred_celadon_gold",.14]];const l=a.materialEthos&&((it=Bn.find(gt=>gt.id===a.materialEthos))==null?void 0:it.id)||Hs(n,c),u=Bn.find(gt=>gt.id===l)||Bn[0],d=u.id,m=u.index,p=u.labelZh;let h;e==="liminal_pool_viaduct"||e==="ivory_catenary_spire"||e==="cliff_monolith_sanctuary"?h=[["minimal_pure",.56],["balanced",.3],["tectonic_layered",.14]]:e==="dyson_shell"||e==="orbital_ring"||e==="planetary_engine_thruster"?h=[["minimal_pure",.2],["balanced",.42],["tectonic_layered",.38]]:h=[["minimal_pure",.32],["balanced",.4],["tectonic_layered",.28]];const f=a.complexityPole&&((J=Fn.find(gt=>gt.id===a.complexityPole))==null?void 0:J.id)||Hs(n,h),v=Fn.find(gt=>gt.id===f)||Fn[1],g=v.id,_=v.labelZh,x=Number((g==="minimal_pure"?.08+n()*.2:g==="balanced"?.4+n()*.24:.72+n()*.26).toFixed(3)),S=e==="liminal_pool_viaduct"||e==="ivory_catenary_spire"||e==="halo_ring"||e==="stanford_torus"?.72:e==="cliff_monolith_sanctuary"||e==="blame_abyssal_wall"||e==="planetary_engine_thruster"?.26:.5,b=a.curvaturePole&&((Q=Dn.find(gt=>gt.id===a.curvaturePole))==null?void 0:Q.id)||(n()<S?"catenary_curved":"angular_folded"),M=Dn.find(gt=>gt.id===b)||Dn[0],y=M.id,w=M.labelZh,C=e==="cliff_monolith_sanctuary"||e==="dyson_swarm"||e==="oneill_cluster"?.78:e==="ivory_catenary_spire"||e==="liminal_pool_viaduct"?.62:.46,P=a.repetitionPole&&((et=In.find(gt=>gt.id===a.repetitionPole))==null?void 0:et.id)||(n()<C?"staggered_ensemble":"singular_hero"),k=In.find(gt=>gt.id===P)||In[0],A=k.id,R=k.labelZh,F=a.tierCount??1+Math.floor(n()*5),I=a.symmetry??to(n,Y0),E=a.knotP??2+Math.floor(n()*6),D=[];for(let gt=3;gt<=11;gt++)gt!==E&&J0(E,gt)===1&&D.push(gt);const B=a.knotQ??to(n,D);let T;a.completeness!==void 0?T=a.completeness:s==="pristine"||s==="overdrive"?T=.85+n()*.15:s==="constructing"?T=.42+n()*.34:s==="fractured"?T=.38+n()*.4:T=.6+n()*.34,T=Number(Math.min(1,Math.max(.32,T)).toFixed(3));const W=Number((a.aspectScale??.72+n()*.72).toFixed(3));let N;a.damageRatio!==void 0?N=a.damageRatio:s==="fractured"?N=.4+n()*.36:s==="ancient_dormant"?N=.16+n()*.28:s==="constructing"?N=.08+n()*.22:N=n()*.08,N=Number(Math.min(.8,Math.max(0,N)).toFixed(3));const L=a.addonType??to(n,Z0),Z=a.debrisCount??0,V=a.greebleMode??m,H=a.energyWaveform??(s==="overdrive"?2:s==="fractured"?3:Math.floor(n()*4)),O=e==="wormhole_stargate"||e==="planetary_engine_thruster"||e==="penrose_blackhole";let U;a.beamIntensity!==void 0?U=a.beamIntensity:d==="ivory_travertine"&&g==="minimal_pure"?U=0:s==="overdrive"?U=.9+n()*.45:O?U=.65+n()*.55:s==="ancient_dormant"?U=n()*.2:U=.15+n()*.45,U=Number(Math.min(1.5,Math.max(0,U)).toFixed(3));const q=[14541544,2765630,6056054,10135966,3685960,13218951],Y=[9492735,16765578,7792856,15267071,16751454,12113151],tt=Bo(to(n,q),o.groundHigh,.18),at=Bo(o.emissiveAccent,to(n,Y),.55);let st;return s==="constructing"||T<.62?st=`${Math.round(T*100)}%骨架`:g==="minimal_pure"?st=A==="staggered_ensemble"?"极简群落":"极简纯构":y==="catenary_curved"?st="流线悬构":y==="angular_folded"?st="折线切构":st=`${j0[F]||String(F)}重`,{seedInt:t,eraState:s,eraLabelZh:r,subMorphLabelZh:st,materialEthos:d,materialEthosIndex:m,materialEthosLabelZh:p,complexityPole:g,complexityLabelZh:_,complexity:x,curvaturePole:y,curvatureLabelZh:w,repetitionPole:A,repetitionLabelZh:R,tierCount:F,symmetry:I,knotP:E,knotQ:B,completeness:T,aspectScale:W,damageRatio:N,debrisCount:Z,greebleMode:V,energyWaveform:H,beamIntensity:U,addonType:L,secondaryColor:tt,accentGlowColor:at}}function Nn(n,t){return`${t.eraLabelZh}·${t.subMorphLabelZh}${n}`}const ki={"ORBIT-01":{nameZh:"天垣·I",worldType:"natural",biome:"verdant_hills",skyMegaType:"orbital_ring",surfaceMegaType:"planetary_engine_thruster",sunBaseAzimuth:-.62,sunBaseElevation:.56,skyMegaAzDeg:0,skyMegaElDeg:26,isBinary:!1,skyVariant:{eraState:"constructing",materialEthos:"aerospace_titanium",complexityPole:"tectonic_layered",completeness:.72,symmetry:6},surfVariant:{eraState:"pristine",materialEthos:"aerospace_titanium",complexityPole:"tectonic_layered"}},"POOL-1001":{nameZh:"沧溟·净池",worldType:"natural",biome:"mirror_salt_flat",skyMegaType:"orbital_ring",surfaceMegaType:"liminal_pool_viaduct",sunBaseAzimuth:-.45,sunBaseElevation:.64,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"ivory_travertine",complexityPole:"minimal_pure",curvaturePole:"catenary_curved"}},"SPIRE-2048":{nameZh:"天枢·白塔",worldType:"natural",biome:"verdant_hills",skyMegaType:"halo_ring",surfaceMegaType:"ivory_catenary_spire",sunBaseAzimuth:-.52,sunBaseElevation:.58,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"ivory_travertine",complexityPole:"minimal_pure",curvaturePole:"catenary_curved"}},"CLIFF-3090":{nameZh:"玄冥·绝壁",worldType:"natural",biome:"basalt_pillars",skyMegaType:"orbital_ring",surfaceMegaType:"cliff_monolith_sanctuary",sunBaseAzimuth:-.58,sunBaseElevation:.54,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"monolith_obsidian",complexityPole:"balanced",curvaturePole:"angular_folded"}},"SILO-5050":{nameZh:"归墟·进气塔",worldType:"blame_megacity_crust",biome:"blame_megacity_crust",skyMegaType:"orbital_ring",surfaceMegaType:"blame_abyssal_wall",sunBaseAzimuth:-.6,sunBaseElevation:.52,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"monolith_obsidian",complexityPole:"tectonic_layered",curvaturePole:"angular_folded"}},"YG-4092":{nameZh:"瑶光·Prime",worldType:"natural",biome:"verdant_hills",skyMegaType:"dyson_shell",surfaceMegaType:"space_elevator_anchor",sunBaseAzimuth:-.48,sunBaseElevation:.56,isBinary:!1,skyVariant:{eraState:"constructing",materialEthos:"aerospace_titanium"},surfVariant:{eraState:"pristine",materialEthos:"aerospace_titanium"}},"HALO-9904":{nameZh:"沧澜·光环",worldType:"natural",biome:"coral_pelagic",skyMegaType:"halo_ring",surfaceMegaType:"ancient_stargate_ruin",sunBaseAzimuth:-.5,sunBaseElevation:.6,isBinary:!1,skyVariant:{eraState:"constructing",materialEthos:"aerospace_titanium"},surfVariant:{eraState:"pristine",materialEthos:"sacred_celadon_gold"}},"ONEILL-5520":{nameZh:"扶摇·双筒",worldType:"natural",biome:"floating_karst",skyMegaType:"oneill_cluster",surfaceMegaType:"ivory_catenary_spire",sunBaseAzimuth:-.56,sunBaseElevation:.58,isBinary:!1,skyVariant:{eraState:"pristine",materialEthos:"aerospace_titanium"}},"STANFORD-618":{nameZh:"玉衡·环城",worldType:"natural",biome:"crystal_tundra",skyMegaType:"stanford_torus",surfaceMegaType:"space_elevator_anchor",sunBaseAzimuth:-.55,sunBaseElevation:.55,isBinary:!1,skyVariant:{eraState:"pristine",materialEthos:"ivory_travertine"}},"STARGATE-999":{nameZh:"幽都·星门",worldType:"natural",biome:"obsidian_dunes",skyMegaType:"wormhole_stargate",surfaceMegaType:"ancient_stargate_ruin",sunBaseAzimuth:-.64,sunBaseElevation:.52,isBinary:!1,skyVariant:{eraState:"pristine",materialEthos:"monolith_obsidian"}},"SWARM-1088":{nameZh:"羲和·光帆",worldType:"natural",biome:"sandstone_canyon",skyMegaType:"dyson_swarm",surfaceMegaType:"planetary_engine_thruster",sunBaseAzimuth:-.5,sunBaseElevation:.54,isBinary:!1,skyVariant:{eraState:"pristine",materialEthos:"aerospace_titanium"}},"PENROSE-0001":{nameZh:"烛龙·视界",worldType:"natural",biome:"crimson_caldera",skyMegaType:"penrose_blackhole",surfaceMegaType:"blame_abyssal_wall",sunBaseAzimuth:-.6,sunBaseElevation:.5,isBinary:!1,skyVariant:{eraState:"pristine",materialEthos:"monolith_obsidian"}},"ELEVATOR-7318":{nameZh:"九霄·天梯",worldType:"natural",biome:"methane_archipelago",skyMegaType:"orbital_ring",surfaceMegaType:"space_elevator_anchor",sunBaseAzimuth:-.46,sunBaseElevation:.6,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"aerospace_titanium"}},"CITADEL-8808":{nameZh:"昆仑·圣城",worldType:"natural",biome:"jade_cloud_peaks",skyMegaType:"halo_ring",surfaceMegaType:"ancient_stargate_ruin",sunBaseAzimuth:-.52,sunBaseElevation:.62,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"sacred_celadon_gold"}},"WRECK-5510":{nameZh:"赤壁·巨骸",worldType:"natural",biome:"sandstone_canyon",skyMegaType:"orbital_ring",surfaceMegaType:"crashed_oneill_wreck",sunBaseAzimuth:-.66,sunBaseElevation:.52,isBinary:!1,skyVariant:{eraState:"fractured",materialEthos:"aerospace_titanium"},surfVariant:{eraState:"fractured",materialEthos:"aerospace_titanium"}},"BLAME-9000":{nameZh:"太虚·硅城",worldType:"blame_megacity_crust",biome:"blame_megacity_crust",skyMegaType:"orbital_ring",surfaceMegaType:"blame_abyssal_wall",sunBaseAzimuth:-.64,sunBaseElevation:.48,isBinary:!1,skyVariant:{eraState:"fractured",materialEthos:"monolith_obsidian"},surfVariant:{eraState:"pristine",materialEthos:"monolith_obsidian"}},"PALACE-9999":{nameZh:"紫微·九霄星宫",worldType:"natural",biome:"jade_cloud_peaks",skyMegaType:"halo_ring",surfaceMegaType:"imperial_celestial_palace",sunBaseAzimuth:-.5,sunBaseElevation:.56,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"imperial_vermilion_jade",complexityPole:"tectonic_layered"}},"PANTHEON-404":{nameZh:"泰阿·万神卫城",worldType:"natural",biome:"coral_pelagic",skyMegaType:"orbital_ring",surfaceMegaType:"olympian_pantheon_acropolis",sunBaseAzimuth:-.46,sunBaseElevation:.6,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"pentelic_marble_bronze",complexityPole:"balanced"}},"AZTEC-1325":{nameZh:"羽蛇·太阳圣城",worldType:"natural",biome:"verdant_hills",skyMegaType:"orbital_ring",surfaceMegaType:"aztec_solar_teocalli",sunBaseAzimuth:-.54,sunBaseElevation:.58,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"obsidian_jade_limestone",complexityPole:"tectonic_layered"}},"GIZA-2560":{nameZh:"拉神·金字塔域",worldType:"natural",biome:"obsidian_dunes",skyMegaType:"orbital_ring",surfaceMegaType:"giza_solar_pyramid_complex",sunBaseAzimuth:-.56,sunBaseElevation:.52,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"giza_sandstone_electrum",complexityPole:"balanced"}},"BABYLON-777":{nameZh:"巴比伦·空中悬园",worldType:"natural",biome:"sandstone_canyon",skyMegaType:"halo_ring",surfaceMegaType:"babylon_hanging_ziggurat",sunBaseAzimuth:-.48,sunBaseElevation:.54,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"giza_sandstone_electrum",complexityPole:"tectonic_layered"}},"ANGKOR-1150":{nameZh:"吴哥·曼陀罗山",worldType:"natural",biome:"verdant_hills",skyMegaType:null,surfaceMegaType:"khmer_angkor_mandala",sunBaseAzimuth:-.44,sunBaseElevation:.58,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"obsidian_jade_limestone",complexityPole:"tectonic_layered"}},"STEPWELL-3500":{nameZh:"月亮·倒锥阶井",worldType:"natural",biome:"sandstone_canyon",skyMegaType:null,surfaceMegaType:"indian_inverted_stepwell",sunBaseAzimuth:-.42,sunBaseElevation:.68,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"giza_sandstone_electrum",complexityPole:"tectonic_layered"}},"PETRA-312":{nameZh:"佩特拉·玫瑰绝壁",worldType:"natural",biome:"sandstone_canyon",skyMegaType:null,surfaceMegaType:"petra_canyon_sanctuary",sunBaseAzimuth:-.58,sunBaseElevation:.56,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"giza_sandstone_electrum",complexityPole:"balanced"}},"ISFAHAN-1611":{nameZh:"伊斯法罕·松石星穹",worldType:"natural",biome:"mirror_salt_flat",skyMegaType:null,surfaceMegaType:"persian_muqarnas_dome",sunBaseAzimuth:-.46,sunBaseElevation:.6,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"sacred_celadon_gold",complexityPole:"tectonic_layered"}},"GOTHIC-1163":{nameZh:"圣穹·飞扶壁城",worldType:"natural",biome:"basalt_pillars",skyMegaType:null,surfaceMegaType:"gothic_cathedral_citadel",sunBaseAzimuth:-.56,sunBaseElevation:.5,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"pentelic_marble_bronze",complexityPole:"tectonic_layered"}},"YGGDRASIL-09":{nameZh:"世界树·九界圣株",worldType:"natural",biome:"jade_cloud_peaks",skyMegaType:null,surfaceMegaType:"yggdrasil_world_tree",sunBaseAzimuth:-.52,sunBaseElevation:.54,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"sacred_celadon_gold"}},"FUSANG-10":{nameZh:"扶桑·十日汤谷",worldType:"natural",biome:"coral_pelagic",skyMegaType:null,surfaceMegaType:"fusang_ten_suns_tree",sunBaseAzimuth:-.48,sunBaseElevation:.52,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"imperial_vermilion_jade"}},"JIANMU-88":{nameZh:"建木·都广无影",worldType:"natural",biome:"jade_cloud_peaks",skyMegaType:null,surfaceMegaType:"jianmu_sky_pillar",sunBaseAzimuth:-.32,sunBaseElevation:.72,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"sacred_celadon_gold"}},"SERPENT-360":{nameZh:"尘世·环星巨蟒",worldType:"natural",biome:"crystal_tundra",skyMegaType:"jormungandr_world_serpent",surfaceMegaType:"yggdrasil_world_tree",sunBaseAzimuth:-.54,sunBaseElevation:.52,isBinary:!1,forceNoRing:!0},"LEVIATHAN-01":{nameZh:"归墟·巨鲲陨骨",worldType:"natural",biome:"biolum_mycelium",skyMegaType:null,surfaceMegaType:"cosmic_leviathan_fall",sunBaseAzimuth:-.6,sunBaseElevation:.46,isBinary:!1,surfVariant:{eraState:"fractured",materialEthos:"monolith_obsidian"}},"BRAMBLE-42":{nameZh:"黑棘·幽光藤穹",worldType:"natural",biome:"biolum_mycelium",skyMegaType:null,surfaceMegaType:"dark_bramble_canopy",sunBaseAzimuth:-.56,sunBaseElevation:.42,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"monolith_obsidian"}},"BLACKLINE-05":{nameZh:"黑域·五根死线",worldType:"natural",biome:"crystal_tundra",isVacuum:!0,exoticStarType:"standard",exoticWorldType:"grey_star_void",skyMegaType:"death_lines_void_filaments",surfaceMegaType:null,forceNoRing:!0,sunBaseAzimuth:-.45,sunBaseElevation:.62,isBinary:!1},"FOIL-2D":{nameZh:"歌者·二向箔画卷",worldType:"natural",biome:"obsidian_dunes",exoticStarType:"foil_collapsing_star",exoticWorldType:"standard",skyMegaType:"dual_vector_foil_plane",surfaceMegaType:null,sunBaseAzimuth:-.48,sunBaseElevation:.52,isBinary:!1},"FOURD-4D":{nameZh:"四维·碎块魔戒",worldType:"natural",biome:"floating_karst",skyMegaType:"four_d_fragment_bubble",surfaceMegaType:null,sunBaseAzimuth:-.52,sunBaseElevation:.54,isBinary:!1},"STARROAD-01":{nameZh:"先行者·星路长弧",worldType:"natural",biome:"coral_pelagic",skyMegaType:"precursor_star_roads",surfaceMegaType:"ancient_stargate_ruin",sunBaseAzimuth:-.46,sunBaseElevation:.54,isBinary:!1},"STRING-01":{nameZh:"奇点·宇宙弦裂隙",worldType:"natural",biome:"crystal_tundra",skyMegaType:"cosmic_string_rift",surfaceMegaType:null,sunBaseAzimuth:-.58,sunBaseElevation:.52,isBinary:!1},"AURORA-77":{nameZh:"极光·磁暴竖琴",worldType:"natural",biome:"crystal_tundra",skyMegaType:null,surfaceMegaType:"magnetosphere_aurora_harp",sunBaseAzimuth:-.66,sunBaseElevation:.16,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"aerospace_titanium"}},"REDGIANT-01":{nameZh:"赤霄·红巨星末日",worldType:"natural",biome:"crimson_caldera",exoticStarType:"red_giant",exoticWorldType:"standard",sunColor:16734762,skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.25,sunBaseElevation:.24,isBinary:!1},"NEBULA-WD":{nameZh:"猫眼·白矮星云",worldType:"natural",biome:"mirror_salt_flat",exoticStarType:"white_dwarf_nebula",exoticWorldType:"standard",sunColor:10082559,skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.22,sunBaseElevation:.28,isBinary:!1},"PULSAR-01":{nameZh:"脉冲·磁星灯塔",worldType:"natural",biome:"crystal_tundra",exoticStarType:"pulsar_magnetar",exoticWorldType:"standard",sunColor:8440063,skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.2,sunBaseElevation:.3,isBinary:!1},"VAMPIRE-L1":{nameZh:"洛希·吸积双星",worldType:"natural",biome:"basalt_pillars",exoticStarType:"roche_vampire_binary",exoticWorldType:"standard",sunColor:16751186,skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.24,sunBaseElevation:.26,isBinary:!1},"QUASAR-01":{nameZh:"白洞·类星喷流",worldType:"natural",biome:"obsidian_dunes",exoticStarType:"quasar_whitehole",exoticWorldType:"standard",sunColor:12775679,skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.24,sunBaseElevation:.28,isBinary:!1},"EYEBALL-01":{nameZh:"晨昏·潮汐眼球星",worldType:"natural",biome:"crystal_tundra",exoticStarType:"standard",exoticWorldType:"eyeball_planet",skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.4,sunBaseElevation:.08,isBinary:!1},"SHATTER-01":{nameZh:"洛希·碎裂浮岛星",worldType:"natural",biome:"crimson_caldera",exoticStarType:"standard",exoticWorldType:"shattered_roche_planet",skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.45,sunBaseElevation:.44,isBinary:!1,forceNoRing:!0},"HOURGLASS-02":{nameZh:"沙漏·双子等离子星",worldType:"natural",biome:"sandstone_canyon",exoticStarType:"standard",exoticWorldType:"hourglass_twins",skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.42,sunBaseElevation:.46,isBinary:!1,forceNoRing:!0},"HOLLOW-BH":{nameZh:"空心·黑洞碎壳星",worldType:"natural",biome:"basalt_pillars",exoticStarType:"standard",exoticWorldType:"brittle_blackhole_core",skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.48,sunBaseElevation:.42,isBinary:!1}};function tu(n){return ki[n]?ki[n]:n.includes("POOL")?{surfaceMegaType:"liminal_pool_viaduct"}:n.includes("SPIRE")?{surfaceMegaType:"ivory_catenary_spire"}:n.includes("CLIFF")?{surfaceMegaType:"cliff_monolith_sanctuary"}:n.includes("SILO")||n.includes("BLAME")?{surfaceMegaType:"blame_abyssal_wall"}:n.includes("PALACE")?{surfaceMegaType:"imperial_celestial_palace"}:n.includes("PANTHEON")?{surfaceMegaType:"olympian_pantheon_acropolis"}:n.includes("AZTEC")?{surfaceMegaType:"aztec_solar_teocalli"}:n.includes("GIZA")?{surfaceMegaType:"giza_solar_pyramid_complex"}:n.includes("BABYLON")?{surfaceMegaType:"babylon_hanging_ziggurat"}:n.includes("ANGKOR")?{surfaceMegaType:"khmer_angkor_mandala"}:n.includes("STEPWELL")?{surfaceMegaType:"indian_inverted_stepwell"}:n.includes("PETRA")?{surfaceMegaType:"petra_canyon_sanctuary"}:n.includes("ISFAHAN")||n.includes("PERSIAN")?{surfaceMegaType:"persian_muqarnas_dome"}:n.includes("GOTHIC")?{surfaceMegaType:"gothic_cathedral_citadel"}:n.includes("YGGDRASIL")?{surfaceMegaType:"yggdrasil_world_tree"}:n.includes("FUSANG")?{surfaceMegaType:"fusang_ten_suns_tree"}:n.includes("JIANMU")?{surfaceMegaType:"jianmu_sky_pillar"}:n.includes("LEVIATHAN")?{surfaceMegaType:"cosmic_leviathan_fall"}:n.includes("BRAMBLE")?{surfaceMegaType:"dark_bramble_canopy"}:n.includes("AURORA")?{surfaceMegaType:"magnetosphere_aurora_harp"}:n.includes("DYSON")?{skyMegaType:"dyson_shell"}:n.includes("SWARM")?{skyMegaType:"dyson_swarm"}:n.includes("HALO")?{skyMegaType:"halo_ring"}:n.includes("ONEILL")?{skyMegaType:"oneill_cluster"}:n.includes("PENROSE")?{skyMegaType:"penrose_blackhole"}:n.includes("SERPENT")||n.includes("JORMUNGANDR")?{skyMegaType:"jormungandr_world_serpent"}:n.includes("BLACKLINE")||n.includes("DEATHLINE")?{skyMegaType:"death_lines_void_filaments",exoticWorldType:"grey_star_void",isVacuum:!0,surfaceMegaType:null}:n.includes("FOIL")?{skyMegaType:"dual_vector_foil_plane",exoticStarType:"foil_collapsing_star"}:n.includes("FOURD")?{skyMegaType:"four_d_fragment_bubble"}:n.includes("STARROAD")?{skyMegaType:"precursor_star_roads"}:n.includes("STRING")?{skyMegaType:"cosmic_string_rift"}:n.includes("REDGIANT")?{exoticStarType:"red_giant",sunColor:16734762}:n.includes("NEBULA")?{exoticStarType:"white_dwarf_nebula",sunColor:10082559}:n.includes("PULSAR")?{exoticStarType:"pulsar_magnetar",sunColor:8440063}:n.includes("VAMPIRE")?{exoticStarType:"roche_vampire_binary",sunColor:16751186}:n.includes("QUASAR")?{exoticStarType:"quasar_whitehole",sunColor:12775679}:n.includes("EYEBALL")?{exoticWorldType:"eyeball_planet"}:n.includes("SHATTER")?{exoticWorldType:"shattered_roche_planet"}:n.includes("HOURGLASS")?{exoticWorldType:"hourglass_twins"}:n.includes("HOLLOW")?{exoticWorldType:"brittle_blackhole_core"}:null}function Nr(n,t,e,o,a,i=!1,s=4200){const r=ic.has(n),c=r?"orbital":"stellar",l=Math.max(1600,Number(s)||4200);let u;if(r)if((n==="orbital_ring"||n==="jormungandr_world_serpent")&&!i)u=0;else{const f=Math.max(l*1.85,l*1.38+o*1.08),v=Math.max(f+l*.6,l*3.8+o*.75);u=f+a()*(v-f)}else{const f=Math.max(l*3.8,l*2.2+o*1.15),v=Math.max(f+l*1.8,Math.min(26e3,l*5.8+o*1.25));u=f+a()*(v-f)}const d=t*Math.PI/180,m=e*Math.PI/180,p=Math.cos(m),h=[Math.round(p*Math.sin(d)*u),Math.round(Math.sin(m)*u),Math.round(-p*Math.cos(d)*u)];return{orbitClass:c,distance:Math.round(u),position:h}}function Ai(n,t={lat:0,lon:0},e={}){const o=String(n||"YG-4092").trim()||"YG-4092",a=o.toUpperCase(),i=Vo(o),[s,r,c]=Ra(o),l=tu(a),u=(e==null?void 0:e.role)||"primary",d=e!=null&&e.biomeOverride&&e.biomeOverride!=="auto"?String(e.biomeOverride):null;let p=(e!=null&&e.worldTypeOverride&&e.worldTypeOverride!=="auto"?String(e.worldTypeOverride):null)||(l==null?void 0:l.worldType),h=l==null?void 0:l.biome,f=null;if(d&&(d==="ringworld_interior"?(p="ringworld_interior",h="ringworld_interior",f=!1):d==="blame_megacity_crust"?(p="blame_megacity_crust",h="blame_megacity_crust",f=!1):d==="vacuum_crater"?(p="natural",(!h||h==="ringworld_interior"||h==="blame_megacity_crust")&&(h=to(i,Pi)),f=!0):ts[d]&&(p="natural",h=d,f=!1)),!p)if(u==="moon")p=i()<.08?"blame_megacity_crust":"natural";else{const Nt=i();Nt<.06?p="ringworld_interior":Nt<.14?p="blame_megacity_crust":p="natural"}h||(p==="ringworld_interior"?h="ringworld_interior":p==="blame_megacity_crust"?h="blame_megacity_crust":h=to(i,Pi));const v=ts[h]||ts.mirror_salt_flat,g=!!ki[a];let _,x="标准生态行星";if(p==="ringworld_interior")_=6800,x="环形人造世界";else if(Number.isFinite(e==null?void 0:e.radiusOverride)&&e.radiusOverride>=1600)_=Math.round(e.radiusOverride),_<2900?x="微型矮行星":_<4150?x="紧凑岩质行星":_<5350?x="标准生态行星":x="巨型生态行星";else if(u==="moon")_=Math.round(1850+i()*850),x="伴星卫星";else if(g)_=Math.round(4550+i()*1450),x=_>5300?"巨型生态行星":"标准生态行星";else{const Nt=i();Nt<.16&&u!=="primary"?(_=Math.round(2200+i()*800),x="微型矮行星"):Nt<.44&&u!=="primary"?(_=Math.round(3050+i()*1050),x="紧凑岩质行星"):Nt<.8?(_=Math.round(4450+i()*950),x="标准生态行星"):(_=Math.round(5400+i()*1250),x="巨型生态行星")}const S=_/4200,b=e!=null&&e.exoticStarOverride&&e.exoticStarOverride!=="auto"?String(e.exoticStarOverride):null,M=e!=null&&e.exoticWorldOverride&&e.exoticWorldOverride!=="auto"?String(e.exoticWorldOverride):null,y=b&&Q0.some(Nt=>Nt.id===b)?b:(l==null?void 0:l.exoticStarType)||"standard",w=M&&K0.some(Nt=>Nt.id===M)?M:(l==null?void 0:l.exoticWorldType)||"standard",C=a.startsWith("VACUUM")||a.startsWith("AIRLESS")||a.startsWith("MOON"),P=u==="moon"?.38:.14;let k=C||!!(l!=null&&l.isVacuum)||w==="grey_star_void"||!g&&p==="natural"&&i()<P;typeof(e==null?void 0:e.isVacuumOverride)=="boolean"?k=e.isVacuumOverride:f!==null&&w!=="grey_star_void"&&!(l!=null&&l.isVacuum)&&(k=f);const R=l?v.palette.emissiveAccent:to(i,[3732223,16755268,10190079,3801034,16734774,16769126]),F=i()*.22,I=w==="grey_star_void",E={skyZenith:k?131848:v.palette.skyZenith,skyHorizon:k?592916:Bo(v.palette.skyHorizon,R,F*.45),fogColor:k?527122:Bo(v.palette.fogColor,R,F*.25),sunColor:(l==null?void 0:l.sunColor)!==void 0?l.sunColor:k?16774888:v.palette.sunColor,groundLow:I?5791078:k?2500912:v.palette.groundLow,groundMid:I?8159884:k?4540754:v.palette.groundMid,groundHigh:I?10660018:k?7041146:v.palette.groundHigh,groundAccent:I?13160150:k?10133674:Bo(v.palette.groundAccent,R,.35),waterColor:v.palette.waterColor,emissiveAccent:R},D=I?{low:5396320,mid:7765126,high:10265260,peak:12765392}:k?{low:2237739,mid:4211789,high:6712181,peak:10133674}:{low:v.farPalette.low,mid:v.farPalette.mid,high:v.farPalette.high,peak:Bo(v.farPalette.peak,R,.14)},B=(l==null?void 0:l.atmoProfile)||v.atmoProfile||"elysia",T=Ir[B]||Ir.elysia,W=!k,N=.88+i()*.24,L=Math.round(_*(.28+i()*.06)),Z=Math.max(.8,Math.min(1.25,4400/_)),V=Math.round(_*(.125+i()*.032)),H=Math.round(_*(.052+i()*.022)),O=W?Number((.26+i()*.18).toFixed(3)):0,U=W&&Number.isFinite(e==null?void 0:e.cloudCoverageOverride)?Number(Math.min(.85,Math.max(0,e.cloudCoverageOverride)).toFixed(3)):O,q={enabled:W,height:L,HR:Math.round(L*.21),HM:Math.round(L*.075),mieG:Number((T.mieG+(i()-.5)*.03).toFixed(3)),betaR:W?[Number((T.betaR[0]*N*Z).toExponential(3)),Number((T.betaR[1]*(.94+i()*.12)*Z).toExponential(3)),Number((T.betaR[2]*(.92+i()*.16)*Z).toExponential(3))]:[0,0,0],mieBeta:W?Number((T.mieBeta*(.85+i()*.3)*Z).toExponential(3)):0,absorb:W?T.absorb.map(Nt=>Number((Nt*Z).toExponential(3))):[0,0,0],cloudBase:V,cloudThickness:H,cloudAlt:V+Math.round(H*.38),cloudCoverage:U,cloudDensity:W?Number((.038+i()*.018).toFixed(4)):0,cloudScale:Math.round(_*(.2+i()*.06)),cloudColor:T.cloudColor},Y=Number((t==null?void 0:t.lat)??0),tt=Number((t==null?void 0:t.lon)??0),at=`${o}@${Math.round(Y*10)},${Math.round(tt*10)}`;Vo(at);let st="dry",it=0,J=0;if(!k&&p!=="blame_megacity_crust"){const Nt=i();h==="coral_pelagic"||h==="methane_archipelago"?st=Nt<.72?"pelagic_archipelago":"continental_oceans":h==="mirror_salt_flat"?st=Nt<.58?"inland_lakes":"continental_oceans":h==="crimson_caldera"||h==="obsidian_dunes"?st=Nt<.42?"dry":Nt<.8?"arid_oasis":"inland_lakes":h==="sandstone_canyon"||h==="crystal_tundra"?st=Nt<.22?"dry":Nt<.56?"inland_lakes":Nt<.82?"arid_oasis":"continental_oceans":Nt<.22?st="pelagic_archipelago":Nt<.58?st="continental_oceans":Nt<.86?st="inland_lakes":Nt<.96?st="arid_oasis":st="dry",e!=null&&e.hydrologyOverride&&e.hydrologyOverride!=="auto"&&(st=String(e.hydrologyOverride))}st==="pelagic_archipelago"?(it=Number((.62+i()*.2).toFixed(3)),J=Number((.2+i()*.25).toFixed(3))):st==="continental_oceans"?(it=Number((.32+i()*.26).toFixed(3)),J=Number((.4+i()*.38).toFixed(3))):st==="inland_lakes"?(it=0,J=Number((.55+i()*.38).toFixed(3))):st==="arid_oasis"?(it=0,J=Number((.18+i()*.22).toFixed(3))):(it=0,J=0);const Q=["cordillera_belts","clustered_massifs","alpine_spires","rolling_highlands"];let et=to(i,Q);e!=null&&e.mountainStyleOverride&&e.mountainStyleOverride!=="auto"&&Q.includes(e.mountainStyleOverride)&&(et=e.mountainStyleOverride);const gt=Number((1.15+i()*2.35).toFixed(3)),_t=Number((4.6+i()*6.4).toFixed(3)),St=Number((2.1+i()*3.7).toFixed(3)),kt=Number((1.15+i()*1.15).toFixed(3)),Rt=Number(((.7+i()*.85)*Math.pow(S,.6)).toFixed(3)),Et=v.heightScale*(.48+.38*Math.pow(S,.7))*(.85+i()*.34),te={heightScale:Number(Et.toFixed(2)),freq:v.freq*(.92+i()*.18),ridgeWeight:k?.5:v.ridgeWeight,terraceSteps:k?0:v.terraceSteps,waterLevel:v.waterLevel,hasWater:st!=="dry",hydrologyMode:st,oceanCoverage:it,lakeDensity:J,continentFreq:gt,lakeFreq:_t,mountainStyle:et,mountainFreq:St,mountainSharpness:kt,peakScale:Rt,isVacuum:k,planetRadius:_,curvatureRadius:p==="ringworld_interior"?4600:_},Ht=e!=null&&e.forceNoRing?!1:e!=null&&e.forceRing?!0:l!=null&&l.forceNoRing?!1:!eu(p)&&_>=3600&&i()<.15,Wt=Ht?{innerMul:Number((1.42+i()*.18).toFixed(3)),outerMul:Number((2.15+i()*.45).toFixed(3)),tiltX:Number((.28+i()*.55).toFixed(3)),tiltZ:Number(((i()-.5)*.55).toFixed(3)),colorA:Bo(14206632,E.groundHigh,.25),colorB:Bo(7240591,R,.22)}:null,Kt=(l==null?void 0:l.isBinary)!==void 0?l.isBinary:i()<.22,se=to(i,[6732031,16739146,13737727,16765301]),ue={sunColor:E.sunColor,sunAngularSize:.032+i()*.024,exoticStarType:y,isBinary:Kt,secondaryColor:se,secondaryOffset:{az:.14+i()*.12,el:-.06+i()*.1},moons:[]},K=.004+i()*.006,Lt=(l==null?void 0:l.sunBaseAzimuth)!==void 0?l.sunBaseAzimuth:(i()-.5)*.72,fe=(l==null?void 0:l.sunBaseElevation)!==void 0?l.sunBaseElevation:.48+i()*.26,Oe=e!=null&&e.skyMegaTypeOverride&&e.skyMegaTypeOverride!=="auto"?String(e.skyMegaTypeOverride):null;let Gt=null;Oe==="none"?Gt=null:Oe?Gt=Us(Oe)||"orbital_ring":(l==null?void 0:l.skyMegaType)!==void 0?Gt=Us(l.skyMegaType):(u==="primary"||i()<.3)&&(Gt=to(i,pn));let Ze=null,De=null;const wo=Math.max(.14,Math.min(.42,_/18500));if(Gt){const Nt=(e==null?void 0:e.skyVariantSalt)!==void 0&&e.skyVariantSalt!==null&&e.skyVariantSalt!==""&&e.skyVariantSalt!==0,ce=Nt?`:v${e.skyVariantSalt}`:"",Vt=Vo(`${o}:skyMega:${Gt}${ce}`),Ue=!Nt&&(l==null?void 0:l.skyMegaAzDeg)!==void 0?l.skyMegaAzDeg:(i()-.5)*44,oo=!Nt&&(l==null?void 0:l.skyMegaElDeg)!==void 0?l.skyMegaElDeg:18+i()*22,Ft=Nt?{}:{...(l==null?void 0:l.skyVariant)||{}};e!=null&&e.skyEraOverride&&e.skyEraOverride!=="auto"&&(Ft.eraState=String(e.skyEraOverride)),e!=null&&e.skyEthosOverride&&e.skyEthosOverride!=="auto"&&(Ft.materialEthos=String(e.skyEthosOverride)),e!=null&&e.skyComplexityOverride&&e.skyComplexityOverride!=="auto"&&(Ft.complexityPole=String(e.skyComplexityOverride)),e!=null&&e.skyCurvatureOverride&&e.skyCurvatureOverride!=="auto"&&(Ft.curvaturePole=String(e.skyCurvatureOverride)),e!=null&&e.skyRepetitionOverride&&e.skyRepetitionOverride!=="auto"&&(Ft.repetitionPole=String(e.skyRepetitionOverride));const Bt=Nt?Ra(`${o}:sky:${Gt}${ce}`)[0]:r,ie=En(Vt,Bt,Gt,E,Ft),dt=Nn(Fs[Gt]||"太虚巨构",ie),re=(Ci[Gt]||36e3)*wo,fo=Math.round(Math.max(_*.95,Math.min(_*3.2,re*(.86+i()*.26)))),Jt=Nr(Gt,Ue,oo,fo,i,!1,_),Mo=Si.has(Gt),Ea=!Oe&&!!Us(l==null?void 0:l.secondarySkyMegaType);let _a=dt;if(Ea){const To=Us(l.secondarySkyMegaType),qe=Vo(`${o}:skyMega2`),sa=En(qe,c,To,E),Na=Nn(Fs[To]||"伴生巨构",sa),zn=Ue>=0?-1:1,wa=Ue+zn*(42+qe()*38),zo=Math.min(54,Math.max(14,oo+(qe()-.35)*18)),No=(Ci[To]||28e3)*wo,ls=Math.round(Math.max(_*.85,Math.min(_*2.5,No*(.76+qe()*.2)))),na=Nr(To,wa,zo,ls,qe,!0,_);De={type:To,nameZh:Na,orbitClass:na.orbitClass,isSunLocked:Si.has(To),distance:na.distance,position:na.position,scale:ls,elevationDeg:zo,azimuthDeg:wa,tiltRad:.2+qe()*.65,spinSpeed:.01+qe()*.032,primaryColor:Bo(4873070,E.groundHigh,.3),glowColor:sa.accentGlowColor,variant:sa},_a=`${dt} + ${Na}`}Ze={type:Gt,nameZh:_a,orbitClass:Jt.orbitClass,isSunLocked:Mo,distance:Jt.distance,position:Jt.position,scale:fo,elevationDeg:oo,azimuthDeg:Ue,tiltRad:.18+i()*.58,spinSpeed:.012+i()*.035,primaryColor:Bo(5399930,E.groundHigh,.3),glowColor:E.emissiveAccent,variant:ie}}const pe=e!=null&&e.surfaceMegaTypeOverride&&e.surfaceMegaTypeOverride!=="auto"?String(e.surfaceMegaTypeOverride):null;let _e=null;pe==="none"?_e=null:pe?_e=Mi(pe)||"planetary_engine_thruster":(l==null?void 0:l.surfaceMegaType)!==void 0?_e=Mi(l.surfaceMegaType):(u==="primary"||i()<.42)&&(_e=to(i,vn));let Te=null;if(_e){const Nt=(e==null?void 0:e.surfVariantSalt)!==void 0&&e.surfVariantSalt!==null&&e.surfVariantSalt!==""&&e.surfVariantSalt!==0,ce=Nt?`:v${e.surfVariantSalt}`:"",Vt=Vo(`${o}:surfMega:${_e}${ce}`),Ue=Nt?{}:{...(l==null?void 0:l.surfVariant)||{}};e!=null&&e.surfEraOverride&&e.surfEraOverride!=="auto"&&(Ue.eraState=String(e.surfEraOverride)),e!=null&&e.surfEthosOverride&&e.surfEthosOverride!=="auto"&&(Ue.materialEthos=String(e.surfEthosOverride)),e!=null&&e.surfComplexityOverride&&e.surfComplexityOverride!=="auto"&&(Ue.complexityPole=String(e.surfComplexityOverride)),e!=null&&e.surfCurvatureOverride&&e.surfCurvatureOverride!=="auto"&&(Ue.curvaturePole=String(e.surfCurvatureOverride)),e!=null&&e.surfRepetitionOverride&&e.surfRepetitionOverride!=="auto"&&(Ue.repetitionPole=String(e.surfRepetitionOverride));const oo=Nt?Ra(`${o}:surf:${_e}${ce}`)[0]:c,Ft=En(Vt,oo,_e,E,Ue),Bt=rc[_e]||460,ie=lc[_e]||"flat_terrace",dt=Math.round(-380+(Vt()-.5)*120),re=Math.round(-1040+(Vt()-.5)*140),fo=ie==="cliff_escarpment"?0:Number(((Vt()-.5)*.85).toFixed(3));Te={type:_e,nameZh:Nn($i[_e]||"地表巨构",Ft),anchorX:dt,anchorZ:re,yaw:fo,scale:1,padRadius:Bt,padMode:ie,primaryColor:Bo(14210768,E.groundHigh,.22),glowColor:Ft.accentGlowColor,variant:Ft}}const Ye=(l==null?void 0:l.nameZh)||`${Er[s%Er.length]}·${to(i,X0)}`,je=/^[A-Z0-9-]{3,16}$/.test(a)?a:`${gn[s%gn.length]}-${String(s%9e3+1e3)}`;return{seed:o,nameZh:Ye,codeEn:je,sizeClassZh:x,worldType:p,exoticWorldType:w,isRingworld:p==="ringworld_interior",isVacuumWorld:k,sectorArchetype:(e==null?void 0:e.sectorArchetype)||"solitary",biome:h,biomeNameZh:k?`${v.biomeNameZh} · 真空陨坑`:v.biomeNameZh,planetRadius:_,hasPlanetaryRing:Ht,ringConfig:Wt,atmosphere:q,farPalette:D,palette:E,terrain:te,starConfig:ue,sunCycleSpeed:K,sunBaseAzimuth:Lt,sunBaseElevation:fe,skyMegastructure:Ze,secondarySkyMegastructure:De,surfaceMegastructure:Te}}function eu(n){return n==="ringworld_interior"}const cc=64,uc=32,ia=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]];function Ln(n){return n*n*n*(n*(n*6-15)+10)}function ra(n,t,e,o){let a=Math.imul(n,374761393)+Math.imul(t,668265263)+Math.imul(e,2147483647)+Math.imul(o,1274126177)|0;return a=Math.imul(a^a>>>13,1274126177),a=a^a>>>16,(a>>>0)%12}function gs(n,t,e,o,a){const i=n*o,s=t*o,r=e*o,c=Math.floor(i),l=Math.floor(s),u=Math.floor(r),d=i-c,m=s-l,p=r-u,h=Ln(d),f=Ln(m),v=Ln(p),g=o-1,_=c&g,x=l&g,S=u&g,b=_+1&g,M=x+1&g,y=S+1&g,w=ia[ra(_,x,S,a)],C=ia[ra(b,x,S,a)],P=ia[ra(_,M,S,a)],k=ia[ra(b,M,S,a)],A=ia[ra(_,x,y,a)],R=ia[ra(b,x,y,a)],F=ia[ra(_,M,y,a)],I=ia[ra(b,M,y,a)],E=w[0]*d+w[1]*m+w[2]*p,D=C[0]*(d-1)+C[1]*m+C[2]*p,B=P[0]*d+P[1]*(m-1)+P[2]*p,T=k[0]*(d-1)+k[1]*(m-1)+k[2]*p,W=A[0]*d+A[1]*m+A[2]*(p-1),N=R[0]*(d-1)+R[1]*m+R[2]*(p-1),L=F[0]*d+F[1]*(m-1)+F[2]*(p-1),Z=I[0]*(d-1)+I[1]*(m-1)+I[2]*(p-1),V=E+h*(D-E),H=B+h*(T-B),O=W+h*(N-W),U=L+h*(Z-L),q=V+f*(H-V),Y=O+f*(U-O);return q+v*(Y-q)}function es(n,t){const e=n*n*n,o=new Float32Array(e*3);let a=0;for(let i=0;i<n;i++)for(let s=0;s<n;s++)for(let r=0;r<n;r++){let c=Math.imul(r,374761393)+Math.imul(s,668265263)+Math.imul(i,2147483647)+Math.imul(t,1274126177)|0;c=Math.imul(c^c>>>13,1274126177);const l=Math.imul((c^c>>>16)+1013904223,1664525),u=Math.imul((l^l>>>15)+1442695041,2246822519);o[a++]=(c>>>0)/4294967296,o[a++]=(l>>>0)/4294967296,o[a++]=(u>>>0)/4294967296}return o}function os(n,t,e,o,a){const i=n*o,s=t*o,r=e*o,c=Math.floor(i),l=Math.floor(s),u=Math.floor(r);let d=1e9;const m=o*o,p=o-1;for(let f=-1;f<=1;f++){const v=u+f,_=(v&p)*m;for(let x=-1;x<=1;x++){const S=l+x,b=S&p,M=_+b*o;for(let y=-1;y<=1;y++){const w=c+y,C=w&p,P=(M+C)*3,k=w+a[P]-i,A=S+a[P+1]-s,R=v+a[P+2]-r,F=k*k+A*A+R*R;F<d&&(d=F)}}}const h=Math.sqrt(d);return Math.max(0,Math.min(1,1-h))}function ou(n,t,e){const o=Math.max(1e-4,e-t),a=(n-t)/o;return a<0?0:a>1?1:a}function au(){const n=cc,t=n*n*n,e=new Uint8Array(t*4),o=new Float32Array(t),a=1/n,i=es(4,131),s=es(8,257),r=es(16,521);let c=1e9,l=-1e9,u=0,d=0;for(let p=0;p<n;p++){const h=p*a;for(let f=0;f<n;f++){const v=f*a;for(let g=0;g<n;g++){const _=g*a,x=gs(_,v,h,2,11),S=gs(_,v,h,4,29),b=gs(_,v,h,8,47),M=gs(_,v,h,16,71),y=x*.56+S*.26+b*.12+M*.06,w=Math.max(0,Math.min(1,y*1.48+.5)),C=os(_,v,h,4,i),P=os(_,v,h,8,s),k=os(_,v,h,16,r),A=C*.625+P*.25+k*.125,R=ou(w,-(1-A)*.65,1);o[u++]=R,R<c&&(c=R),R>l&&(l=R),e[d++]=0,e[d++]=Math.round(C*255),e[d++]=Math.round(P*255),e[d++]=Math.round(k*255)}}}const m=1/Math.max(.05,l-c);for(let p=0;p<t;p++){const h=Math.max(0,Math.min(1,(o[p]-c)*m));e[p*4]=Math.round(h*255)}return e}function su(){const n=uc,t=n*n*n,e=new Uint8Array(t*4),o=new Float32Array(t),a=new Float32Array(t),i=1/n,s=es(4,701),r=es(8,829),c=es(16,977);let l=1e9,u=-1e9,d=1e9,m=-1e9,p=0,h=0;for(let g=0;g<n;g++){const _=g*i;for(let x=0;x<n;x++){const S=x*i;for(let b=0;b<n;b++){const M=b*i,y=os(M,S,_,4,s),w=os(M,S,_,8,r),C=os(M,S,_,16,c),P=y*.55+w*.3+C*.15,k=w*.62+C*.38;o[p]=P,a[p]=k,P<l&&(l=P),P>u&&(u=P),k<d&&(d=k),k>m&&(m=k),p++;const A=Math.max(0,Math.min(1,gs(M,S,_,4,887)*1.45+.5));e[h++]=0,e[h++]=0,e[h++]=Math.round(A*255),e[h++]=255}}}const f=1/Math.max(.05,u-l),v=1/Math.max(.05,m-d);for(let g=0;g<t;g++){const _=Math.max(0,Math.min(1,(o[g]-l)*f)),x=Math.max(0,Math.min(1,(a[g]-d)*v));e[g*4]=Math.round(_*255),e[g*4+1]=Math.round(x*255)}return e}function nu(){return{noise:au(),detail:su()}}const iu=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,ru=`
uniform sampler2D tDiffuse;
uniform float uSpeed;
uniform float uPulse;
uniform float uWarp;
uniform float uGradeMode;
uniform float uVignette;
uniform float uExposure;
uniform float uTime;
uniform float uAspect;

varying vec2 vUv;

float gwHash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float gwHash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float gwNoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(
      mix(gwHash31(i + vec3(0,0,0)), gwHash31(i + vec3(1,0,0)), f.x),
      mix(gwHash31(i + vec3(0,1,0)), gwHash31(i + vec3(1,1,0)), f.x),
      f.y
    ),
    mix(
      mix(gwHash31(i + vec3(0,0,1)), gwHash31(i + vec3(1,0,1)), f.x),
      mix(gwHash31(i + vec3(0,1,1)), gwHash31(i + vec3(1,1,1)), f.x),
      f.y
    ),
    f.z
  );
}

float gwFbm3(vec3 p) {
  float s = 0.0;
  float a = 0.55;
  for (int i = 0; i < 3; i++) {
    s += a * gwNoise3(p);
    p = p * 2.08 + vec3(7.3, -11.1, 5.7);
    a *= 0.48;
  }
  return s;
}

vec3 ACESFilmicRRT_ODT(vec3 v) {
  const mat3 ACESInputMat = mat3(
    0.59719, 0.07600, 0.02840,
    0.35458, 0.90834, 0.13383,
    0.04823, 0.01566, 0.83777
  );
  const mat3 ACESOutputMat = mat3(
     1.60475, -0.10208, -0.00327,
    -0.53108,  1.10813, -0.07276,
    -0.07367, -0.00605,  1.07602
  );
  v = ACESInputMat * max(v, vec3(0.0));
  vec3 a = v * (v + 0.0245786) - 0.000090537;
  vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
  v = a / b;
  return clamp(ACESOutputMat * v, 0.0, 1.0);
}

vec3 linearToSRGB(vec3 c) {
  vec3 lo = c * 12.92;
  vec3 hi = 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
  return mix(lo, hi, step(vec3(0.0031308), c));
}

vec3 applyColorGrade(vec3 col, float mode) {
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  if (mode > 0.5 && mode < 1.5) {
    // 1: Cyber neon cyan
    vec3 shadow = vec3(0.04, 0.13, 0.24) * max(luma, 0.08);
    vec3 highlight = vec3(0.75, 0.98, 1.08) * luma;
    col = mix(col * 0.95, mix(shadow, highlight, smoothstep(0.04, 0.92, luma)), 0.34);
    col.b *= 1.08;
    col.g *= 1.04;
  } else if (mode >= 1.5 && mode < 2.5) {
    // 2: Dune warm amber gold
    vec3 dune = vec3(luma * 1.22, luma * 0.92, luma * 0.58);
    col = mix(col, dune, 0.42);
    col = pow(max(col, vec3(0.0)), vec3(0.95, 0.98, 1.06));
  } else if (mode >= 2.5 && mode < 3.5) {
    // 3: Taixu ink cyan wash
    vec3 ink = mix(vec3(0.05, 0.10, 0.14), vec3(0.86, 0.95, 0.97), smoothstep(0.05, 0.88, luma));
    col = mix(col, ink * (0.45 + 0.85 * luma), 0.52);
  } else if (mode >= 3.5) {
    // 4: Silver halide monochrome
    float c = smoothstep(0.03, 0.95, luma) * max(luma, 0.01);
    col = vec3(mix(luma, c, 0.48));
  }
  return col;
}

void main() {
  vec2 dir = vUv - 0.5;
  float r = length(dir);
  vec2 pAspect = dir * vec2(uAspect, 1.0);
  float pr = length(pAspect);
  float ang = atan(pAspect.y, pAspect.x);

  float speed = clamp(uSpeed, 0.0, 1.5);
  float pulse = clamp(uPulse, 0.0, 1.0);
  float warp = clamp(uWarp, 0.0, 1.0);
  float warpTunnel = clamp(max(pulse, warp), 0.0, 1.0);

  // EVE Online gravitational warp-bubble lensing bow-wave (zero cartoon radial speed dashes!)
  float bubbleR = mix(0.56, 0.38, warpTunnel);
  float bubbleRing = exp(-pow((pr - bubbleR) * 5.0, 2.0));
  float jumpPinch = smoothstep(0.65, 1.0, warp) * smoothstep(0.0, 0.65, r);
  vec2 radUnit = dir / max(r, 1e-4);
  vec2 uvBase = vUv + radUnit * (bubbleRing * 0.017 * warpTunnel - jumpPinch * 0.055 * r);

  // Restrained peripheral optical stretch & dispersion (center stays razor-sharp)
  float radialMask = smoothstep(0.18, 0.80, r);
  float blur = (speed * 0.013 + warpTunnel * 0.062) * radialMask;
  float caAmt = (speed * 0.0012 + warpTunnel * 0.0062 + bubbleRing * 0.0045 * warpTunnel) * smoothstep(0.16, 0.76, r);
  vec2 caOff = dir * caAmt;

  vec3 col = vec3(0.0);
  if (blur > 0.0002) {
    for (int i = 0; i < 10; i++) {
      float t = (float(i) + 0.5) / 10.0;
      vec2 u = uvBase - dir * (blur * t);
      float cr = texture2D(tDiffuse, clamp(u + caOff, 0.001, 0.999)).r;
      float cg = texture2D(tDiffuse, clamp(u, 0.001, 0.999)).g;
      float cb = texture2D(tDiffuse, clamp(u - caOff, 0.001, 0.999)).b;
      col += vec3(cr, cg, cb);
    }
    col /= 10.0;
  } else if (caAmt > 0.00005) {
    float cr = texture2D(tDiffuse, clamp(uvBase + caOff, 0.001, 0.999)).r;
    float cg = texture2D(tDiffuse, clamp(uvBase, 0.001, 0.999)).g;
    float cb = texture2D(tDiffuse, clamp(uvBase - caOff, 0.001, 0.999)).b;
    col = vec3(cr, cg, cb);
  } else {
    col = texture2D(tDiffuse, clamp(uvBase, 0.001, 0.999)).rgb;
  }

  // Sub-warp Boost (Shift / MWD): subtle cold-sapphire peripheral optical pressure veil only
  if (speed > 0.01 && warpTunnel < 0.99) {
    float subMask = smoothstep(0.44, 0.92, pr) * clamp(speed, 0.0, 1.0) * (1.0 - warpTunnel * 0.65);
    float shimmer = 0.72 + 0.28 * gwNoise3(vec3(cos(ang) * 2.0, sin(ang) * 2.0, pr * 3.0 - uTime * 2.4));
    col += vec3(0.04, 0.14, 0.30) * (subMask * shimmer * 0.24);
  }

  // EVE Online Continuous Polar-Cylindrical Warp Bubble & Plasma Shear Envelope (no pie sectors!)
  if (warpTunnel > 0.005) {
    vec2 angUnit = vec2(cos(ang), sin(ang));
    float invR = 0.82 / max(pr, 0.085);
    float flowSpeed = 2.6 + 3.6 * warpTunnel;

    // Seamless 3D cylindrical noise over (cos(ang), sin(ang), hyperbolic Z) -> zero angular seams
    vec3 flowA = vec3(angUnit * 2.15, invR * 0.72 - uTime * flowSpeed);
    vec3 flowB = vec3(angUnit * 4.40, invR * 1.35 - uTime * (flowSpeed * 1.65));
    float veilA = gwFbm3(flowA);
    float veilB = gwFbm3(flowB + vec3(3.7, -5.1, 1.9));
    float filaments = pow(clamp(veilA * 0.58 + veilB * 0.42, 0.0, 1.0), 2.35);

    // Outer warp tunnel envelope leaves center open so destination planet stays sharp
    float envMask = smoothstep(0.24, 0.74, pr);
    float tunnelFade = smoothstep(0.0, 0.28, warpTunnel);

    vec3 deepSapphire = vec3(0.04, 0.19, 0.52);
    vec3 elecCyan = vec3(0.24, 0.72, 1.18);
    vec3 plasmaTint = mix(deepSapphire, elecCyan, smoothstep(0.22, 0.78, veilB));

    // Softly tinted translucent shear clouds + refractive warp-bubble bow glow
    col += plasmaTint * (filaments * envMask * 1.15 * tunnelFade);
    col += vec3(0.20, 0.62, 1.08) * (bubbleRing * (0.14 + 0.28 * veilA) * tunnelFade);

    // Fine sparse relativistic micro-starlight needles in outer periphery (1-2px razor thin, never blocks)
    float fineWave = gwNoise3(vec3(angUnit * 18.0, invR * 0.35 - uTime * (flowSpeed * 2.2)));
    float needle = smoothstep(0.84, 0.96, fineWave) * smoothstep(0.32, 0.78, pr);
    col += vec3(0.75, 0.92, 1.25) * (needle * 0.78 * tunnelFade);

    // Sector-jump spatial compression horizon flare at exact [T] warp crossover
    if (warp > 0.01) {
      float coreFlare = exp(-pr * 8.5) * (0.45 + 1.85 * warp) * smoothstep(0.18, 0.85, warp);
      col += vec3(0.55, 0.88, 1.35) * coreFlare;
      float crossoverFlash = smoothstep(0.86, 1.0, warp);
      col = mix(col, vec3(2.8, 3.6, 4.8), crossoverFlash);
    }
  }

  // Photo Studio color grade (0..4)
  col = applyColorGrade(col, uGradeMode);

  // Auto-exposure & ACES Filmic RRT/ODT tone mapping
  col *= max(uExposure, 0.1);
  col = ACESFilmicRRT_ODT(col);

  // Vignette
  float dist = r * 1.41421356;
  float vig = 1.0 - smoothstep(0.45, 1.15, dist) * clamp(uVignette, 0.0, 0.95);
  col *= vig;

  // Linear -> sRGB + 1/255 triangular dither
  col = linearToSRGB(col);
  float n1 = gwHash12(gl_FragCoord.xy);
  float n2 = gwHash12(gl_FragCoord.xy + vec2(17.3, 41.9));
  float dither = (n1 + n2 - 1.0) / 255.0;
  col = clamp(col + dither, 0.0, 1.0);

  gl_FragColor = vec4(col, 1.0);
}
`;class lu{constructor(){this.uniforms={tDiffuse:{value:null},uSpeed:{value:0},uPulse:{value:0},uWarp:{value:0},uGradeMode:{value:0},uVignette:{value:.08},uExposure:{value:1.05},uTime:{value:0},uAspect:{value:16/9}},this.material=new It({name:"GradeWarpPassMaterial",uniforms:this.uniforms,vertexShader:iu,fragmentShader:ru,depthTest:!1,depthWrite:!1,toneMapped:!1}),this._fsQuad=new vs(this.material)}setUniforms(t={}){t.speedEffect!==void 0&&(this.uniforms.uSpeed.value=Number(t.speedEffect)||0),t.pulseEffect!==void 0&&(this.uniforms.uPulse.value=Number(t.pulseEffect)||0),t.warpEffect!==void 0&&(this.uniforms.uWarp.value=Number(t.warpEffect)||0),t.gradeMode!==void 0&&(this.uniforms.uGradeMode.value=Number(t.gradeMode)||0),t.vignette!==void 0&&(this.uniforms.uVignette.value=Number(t.vignette)||0),t.exposure!==void 0&&(this.uniforms.uExposure.value=Number(t.exposure)||1.05),t.time!==void 0&&(this.uniforms.uTime.value=(Number(t.time)%3600+3600)%3600),t.aspect!==void 0&&(this.uniforms.uAspect.value=Math.max(.25,Number(t.aspect)||1.777))}render(t,e,o){this.uniforms.tDiffuse.value=e.texture,t.setRenderTarget(o??null),t.clear(!0,!1,!1),this._fsQuad.render(t)}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const cu=new zt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function Gn(n,t,e){const o=Math.max(0,Math.min(1,(e-n)/Math.max(1e-5,t-n)));return o*o*(3-2*o)}function de(n,t,e){return n+(t-n)*e}const oa=`
uniform sampler2D uCsmMap0;
uniform sampler2D uCsmMap1;
uniform sampler2D uCsmMap2;
uniform mat4 uCsmMat0;
uniform mat4 uCsmMat1;
uniform mat4 uCsmMat2;
uniform vec3 uCsmBias;
uniform vec3 uCsmNormalBias;
uniform vec3 uCsmMapSizes;

float sampleCsmCascade(
  sampler2D smap,
  mat4 smat,
  float mapSize,
  float bias,
  float normBias,
  vec3 wp,
  vec3 wn,
  vec3 L,
  float softness,
  out float inBox
) {
  float slopeScale = 1.25 - 0.75 * clamp(dot(wn, L), 0.0, 1.0);
  vec3 pOff = wp + wn * (normBias * slopeScale);
  vec4 sc = smat * vec4(pOff, 1.0);
  vec3 uvz = sc.xyz / max(sc.w, 1e-6);

  float edge = min(min(uvz.x, 1.0 - uvz.x), min(uvz.y, 1.0 - uvz.y));
  inBox = smoothstep(0.015, 0.065, edge) * step(0.0005, uvz.z) * step(uvz.z, 0.9995);
  if (inBox <= 0.001) return 1.0;

  float cmp = uvz.z + bias;
  float tx = softness / max(mapSize, 256.0);
  vec2 oA = vec2(0.866, 0.5) * tx;
  vec2 oB = vec2(-0.5, 0.866) * tx;

  float s = 0.0;
  s += step(cmp, unpackRGBAToDepth(texture2D(smap, uvz.xy)));
  s += step(cmp, unpackRGBAToDepth(texture2D(smap, uvz.xy + oA)));
  s += step(cmp, unpackRGBAToDepth(texture2D(smap, uvz.xy - oA)));
  s += step(cmp, unpackRGBAToDepth(texture2D(smap, uvz.xy + oB)));
  s += step(cmp, unpackRGBAToDepth(texture2D(smap, uvz.xy - oB)));
  return s * 0.2;
}

float evalCsmShadow(vec3 wp, vec3 wn, vec3 L, float softness) {
  float b0;
  float sh0 = sampleCsmCascade(uCsmMap0, uCsmMat0, uCsmMapSizes.x, uCsmBias.x, uCsmNormalBias.x, wp, wn, L, softness, b0);
  if (b0 >= 0.999) return sh0;

  float b1;
  float sh1 = sampleCsmCascade(uCsmMap1, uCsmMat1, uCsmMapSizes.y, uCsmBias.y, uCsmNormalBias.y, wp, wn, L, softness, b1);
  if (b1 >= 0.999) return mix(sh1, sh0, b0);

  float b2;
  float sh2 = sampleCsmCascade(uCsmMap2, uCsmMat2, uCsmMapSizes.z, uCsmBias.z, uCsmNormalBias.z, wp, wn, L, softness * 0.85, b2);
  float farSh = mix(1.0, sh2, b2);
  float midSh = mix(farSh, sh1, b1);
  return mix(midSh, sh0, b0);
}
`,Xi=`
uniform mat4 uRingShadowInvMat;
uniform vec4 uRingShadowParams; // (R, halfWidth, halfHeight, sectorCount)

float evalRingSliceOcc(vec3 O, vec3 D, float t, float R, float hw, float hh, float nSec) {
  if (t <= 1.0) return 0.0;
  vec3 P = O + D * t;
  float r = length(P.xz);
  float dr = abs(r - R);
  float dy = abs(P.y);
  float effHh = hh;
  float solid = 1.0;
  if (nSec > 1.5) {
    float ang = atan(P.z, P.x);
    float sPhase = fract(ang / 6.2831853 * nSec);
    float trussFade = smoothstep(0.01, 0.05, sPhase) * smoothstep(0.99, 0.95, sPhase);
    solid = mix(0.65, 1.0, trussFade);
  }
  float pen = max(36.0, min(hw, hh) * 0.22 + t * 0.016);
  float mR = 1.0 - smoothstep(hw - pen, hw + pen, dr);
  float mY = 1.0 - smoothstep(effHh - pen * 0.65, effHh + pen * 0.65, dy);
  return mR * mY * solid;
}

float evalOrbitalRingShadow(vec3 wp, vec3 L, mat4 invMat, vec4 rp) {
  float R = rp.x;
  if (R <= 1.0) return 1.0;
  vec3 O = (invMat * vec4(wp, 1.0)).xyz;
  vec3 D = (invMat * vec4(L, 0.0)).xyz;
  float hw = rp.y;
  float hh = rp.z;
  float nSec = rp.w;
  float occ = 0.0;

  if (abs(D.y) > 1e-4) {
    occ = max(occ, evalRingSliceOcc(O, D, -O.y / D.y, R, hw, hh, nSec));
  }
  float a = dot(D.xz, D.xz);
  if (a > 1e-5) {
    float b = dot(O.xz, D.xz);
    occ = max(occ, evalRingSliceOcc(O, D, -b / a, R, hw, hh, nSec));
    float disc = b * b - a * (dot(O.xz, O.xz) - R * R);
    if (disc > 0.0) {
      float sd = sqrt(disc);
      occ = max(occ, evalRingSliceOcc(O, D, (-b - sd) / a, R, hw, hh, nSec));
      occ = max(occ, evalRingSliceOcc(O, D, (-b + sd) / a, R, hw, hh, nSec));
    }
  }
  return 1.0 - clamp(occ, 0.0, 1.0) * 0.78;
}
`;class uu{constructor(t,e){this.scene=t,this.sunLight=e,this._fallbackTex=new ss(new Uint8Array([255,255,255,255]),1,1,co),this._fallbackTex.needsUpdate=!0,this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.bias=-25e-5,this.sunLight.shadow.normalBias=.05,this.sunLight.shadow.radius=1.6,this.sunLight.shadow.autoUpdate=!0,this.csmLight1=new bi(16777215,0),this.csmLight1.name="CosmosCsmCascade1",this.csmLight1.castShadow=!0,this.csmLight1.shadow.mapSize.set(2048,2048),this.csmLight1.shadow.bias=-35e-5,this.csmLight1.shadow.normalBias=.22,this.csmLight1.shadow.radius=1.5,this.csmLight1.shadow.autoUpdate=!1,this.csmLight2=new bi(16777215,0),this.csmLight2.name="CosmosCsmCascade2",this.csmLight2.castShadow=!0,this.csmLight2.shadow.mapSize.set(1024,1024),this.csmLight2.shadow.bias=-45e-5,this.csmLight2.shadow.normalBias=.85,this.csmLight2.shadow.radius=1.2,this.csmLight2.shadow.autoUpdate=!1,t.add(this.csmLight1),t.add(this.csmLight1.target),t.add(this.csmLight2),t.add(this.csmLight2.target),this.lights=[this.sunLight,this.csmLight1,this.csmLight2],this.mapSizes=[2048,2048,1024],this._activeCascadeCount=3,this._quality="high",this._frame=0,this._lastSpec=null,this._cascadeSun=this.lights.map(()=>new z),this.uniforms={uCsmMap0:{value:this._fallbackTex},uCsmMap1:{value:this._fallbackTex},uCsmMap2:{value:this._fallbackTex},uCsmMat0:{value:new zt},uCsmMat1:{value:new zt},uCsmMat2:{value:new zt},uCsmBias:{value:new z(-3e-4,-42e-5,-6e-4)},uCsmNormalBias:{value:new z(.18,.65,2.2)},uCsmMapSizes:{value:new z(2048,2048,1024)}},this._csmMats=[this.uniforms.uCsmMat0.value,this.uniforms.uCsmMat1.value,this.uniforms.uCsmMat2.value],this._csmMaps=[this.uniforms.uCsmMap0,this.uniforms.uCsmMap1,this.uniforms.uCsmMap2],this._L=new z,this._fwd=new z,this._refUp=new z,this._lightRight=new z,this._lightUp=new z,this._center=new z,this._vp=new zt}setQuality(t,e=null){var i;const o=t==="off"||t==="standard"||t==="mobile"?t:"high";if(o!==this._quality&&(this._lastSpec=null),this._quality=o,o==="off"){this._activeCascadeCount=0,e&&(e.shadowMap.enabled=!1);for(let s=0;s<3;s++){this.lights[s].castShadow=!1;const r=this.lights[s].shadow;(i=r.map)==null||i.dispose(),r.map=null,this._csmMaps[s].value=this._fallbackTex}return}e&&(e.shadowMap.enabled=!0),this._activeCascadeCount=o==="mobile"?1:3;const a=o==="mobile"?[1024,512,512]:o==="standard"?[1024,1024,512]:[2048,2048,1024];for(let s=0;s<3;s++){const r=this.lights[s],c=s<this._activeCascadeCount;if(r.castShadow=c,!c){r.shadow.map&&(r.shadow.map.dispose(),r.shadow.map=null),this._csmMaps[s].value=this._fallbackTex;continue}this.mapSizes[s]!==a[s]&&(this.mapSizes[s]=a[s],r.shadow.mapSize.set(a[s],a[s]),r.shadow.map&&(r.shadow.map.dispose(),r.shadow.map=null,this._csmMaps[s].value=this._fallbackTex))}this.uniforms.uCsmMapSizes.value.set(this.mapSizes[0],this.mapSizes[1],this.mapSizes[2])}update(t,e,o,a,i=!1){var g;if(!t||!o)return;if(this._L.copy(o).normalize(),this._quality==="off"){this.sunLight.target.position.copy(t.position),this.sunLight.position.copy(t.position).addScaledVector(this._L,1800);return}const s=i||this._lastSpec!==a;this._lastSpec=a,this._frame++,t.getWorldDirection(this._fwd).normalize();const r=Math.max(1600,Number(a==null?void 0:a.planetRadius)||4600),c=!!(a!=null&&a.isRingworld);let l=0;if(c){const _=Math.hypot(t.position.y-r,t.position.z);l=Math.max(0,r-_)}else l=Math.max(0,t.position.length()-r);const u=Gn(220,1400,l),d=Gn(1400,5500,l);Math.abs(this._L.y)>.95?this._refUp.set(0,0,1):this._refUp.set(0,1,0),this._lightRight.crossVectors(this._refUp,this._L).normalize(),this._lightUp.crossVectors(this._L,this._lightRight).normalize();const m=[de(de(145,250,u),540,d),de(de(720,1150,u),2400,d),de(de(2600,3800,u),8200,d)],p=[de(de(45,90,u),220,d),de(de(280,460,u),950,d),de(de(960,1350,u),2800,d)],h=[de(de(1800,2600,u),3500,d),de(de(3800,4800,u),6800,d),de(de(6200,7600,u),13500,d)],f=[de(de(3800,5400,u),7500,d),de(de(7800,9800,u),14500,d),de(de(13e3,15500,u),28e3,d)],v=de(de(1,1.45,u),2.5,d);this.uniforms.uCsmNormalBias.value.set(.18*v,.72*v,2.4*v),this.sunLight.shadow.normalBias=.05*v,this.csmLight1.shadow.normalBias=.24*v,this.csmLight2.shadow.normalBias=.9*v;for(let _=0;_<this._activeCascadeCount;_++){const x=this.lights[_],S=m[_],b=p[_],M=h[_],y=f[_],w=this.mapSizes[_];if(this._center.copy(t.position).addScaledVector(this._fwd,b),_===0&&e&&l<140){const D=1-Gn(30,140,l);this._center.lerp(e,D*.55)}const C=x.shadow;if(this._csmMaps[_].value=((g=C.map)==null?void 0:g.texture)??this._fallbackTex,this._quality==="mobile"&&_===0){const D=x.target.position.distanceToSquared(this._center)>(S*.015)**2,B=this._cascadeSun[0].distanceToSquared(this._L)>(2/w)**2,T=s||!C.map||this._frame%2===0||D||B;if(C.autoUpdate=T,!T)continue;this._cascadeSun[0].copy(this._L)}else _===0&&(C.autoUpdate=!0);if(_>0){const D=_===1?this._frame%2===0:this._frame%4===1,B=x.target.position.distanceToSquared(this._center)>(S*.012)**2,T=this._cascadeSun[_].distanceToSquared(this._L)>(2/w)**2,W=Math.abs(C.camera.right-S)>S*.005;if(C.needsUpdate=s||!C.map||D||B||T||W,!C.needsUpdate)continue;this._cascadeSun[_].copy(this._L)}const P=2*S/w,k=this._center.dot(this._lightRight),A=this._center.dot(this._lightUp),R=this._center.dot(this._L),F=Math.round(k/P)*P,I=Math.round(A/P)*P;this._center.set(0,0,0).addScaledVector(this._lightRight,F).addScaledVector(this._lightUp,I).addScaledVector(this._L,R),x.target.position.copy(this._center),x.target.updateMatrixWorld(),x.position.copy(this._center).addScaledVector(this._L,M),x.updateMatrixWorld();const E=x.shadow.camera;E.left=-S,E.right=S,E.top=S,E.bottom=-S,E.near=10,E.far=y,E.updateProjectionMatrix(),E.position.copy(x.position),E.lookAt(this._center),E.updateMatrixWorld(!0),this._vp.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),this._csmMats[_].multiplyMatrices(cu,this._vp)}}dispose(){var t,e,o,a;this.scene.remove(this.csmLight1.target),this.scene.remove(this.csmLight1),this.scene.remove(this.csmLight2.target),this.scene.remove(this.csmLight2),(e=(t=this.csmLight1.shadow)==null?void 0:t.map)==null||e.dispose(),(a=(o=this.csmLight2.shadow)==null?void 0:o.map)==null||a.dispose(),this._fallbackTex.dispose()}}const yn=128,bn=64,Lr=96;async function du(){let n,t;try{return n=new Worker(new URL(""+new URL("cloudNoiseWorker-Dz9TMR8L.js",import.meta.url).href,import.meta.url),{type:"module"}),await new Promise((e,o)=>{n.onmessage=({data:a})=>e(a),n.onerror=n.onmessageerror=a=>{a.preventDefault(),o(a)},t=setTimeout(o,1e4)})}catch{return nu()}finally{clearTimeout(t),n==null||n.terminate()}}function Gr(n){const t=new Jl(null,n,n,n);return t.format=co,t.type=dn,t.minFilter=Me,t.magFilter=Me,t.wrapS=Ja,t.wrapT=Ja,t.wrapR=Ja,t.generateMipmaps=!1,t}function hu(n,t,e,o,a){const i=t+e,s=h0.toHalfFloat;let r=0;const c=4096,l=new Float64Array((c+2)*3),u=c/e;for(let d=0;d<=c+1;d++){const m=Math.min(d/c,1),p=m*e,h=(m-.45)/.24;l[d*3]=Math.exp(-p/o),l[d*3+1]=Math.exp(-p/a),l[d*3+2]=Math.exp(-h*h)}for(let d=0;d<bn;d++){const m=d/(bn-1),p=m*m*e,h=t+p;for(let f=0;f<yn;f++){const g=f/(yn-1)*2-1,_=h*g,x=h*h-i*i,S=Math.max(0,_*_-x),M=Math.max(1,-_+Math.sqrt(S))/Lr,y=Math.sqrt(Math.max(0,1-g*g));let w=0,C=0,P=0;for(let k=0;k<Lr;k++){const A=(k+.5)*M,R=y*A,F=h+g*A,I=Math.sqrt(R*R+F*F)-t,E=Math.min(c,Math.max(0,I*u)),D=Math.floor(E),B=E-D,T=D*3;w+=l[T]+(l[T+3]-l[T])*B,C+=l[T+1]+(l[T+4]-l[T+1])*B,P+=l[T+2]+(l[T+5]-l[T+2])*B}n[r++]=s(w*M/1e3),n[r++]=s(C*M/1e3),n[r++]=s(P*M/1e3),n[r++]=s(1)}}}const Vs=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,mu=`
uniform sampler2D tScene;
uniform sampler2D tDepth;
uniform sampler2D tLUT;
uniform sampler3D tCloudNoise;
uniform sampler3D tCloudDetail;

uniform vec4 uProj;
uniform mat3 uCamRot;
uniform vec3 uCamPos;
uniform mat4 uViewProj;
uniform float uLogFar;
uniform float uSkyDepth;
uniform float uAspect;
uniform float uTime;
uniform vec2 uInvRes;

uniform float uAtmoEnabled;
uniform float uIsRingworld;
uniform float uPlanetRadius;
uniform float uAtmoHeight;
uniform float uHR;
uniform float uHM;
uniform float uMieG;
uniform vec3 uBetaR;
uniform float uMieBeta;
uniform vec3 uAbsorb;
uniform float uHazeMult;

uniform float uCloudAlt;
uniform float uCloudBase;
uniform float uCloudThickness;
uniform float uCloudDensity;
uniform float uCloudScale;
uniform float uCloudCoverage;
uniform vec3 uCloudColor;
uniform vec3 uGroundBounceColor;

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uSunAngularSize;
uniform float uSunDiscScale;
uniform float uEclipseFactor;

uniform sampler2D tSsgi;
uniform float uSsgiEnabled;
uniform float uSsgiIntensity;
uniform float uSssAoEnabled;
uniform float uLensFlareEnabled;
uniform float uCloudQuality;
uniform float uMobileAmbientBoost;

varying vec2 vUv;

const float PI = 3.14159265359;

${Xi}

vec2 raySphere(vec3 ro, vec3 rd, float rad) {
  float b = dot(ro, rd);
  float c = dot(ro, ro) - rad * rad;
  float disc = b * b - c;
  if (disc < 0.0) return vec2(-1.0, -1.0);
  float s = sqrt(disc);
  return vec2(-b - s, -b + s);
}

vec2 rayCylinderX(vec3 ro, vec3 rd, float R) {
  // Ringworld terrain and all cloud shells share a common axis.
  vec2 roYZ = vec2(ro.y - uPlanetRadius, ro.z);
  vec2 rdYZ = vec2(rd.y, rd.z);
  float a = dot(rdYZ, rdYZ);
  if (a < 1e-8) return vec2(-1.0, 1e6);
  float b = dot(roYZ, rdYZ);
  float c = dot(roYZ, roYZ) - R * R;
  float disc = b * b - a * c;
  if (disc < 0.0) return vec2(-1.0, -1.0);
  float s = sqrt(disc);
  return vec2((-b - s) / a, (-b + s) / a);
}

vec3 sampleLUTOpticalDepth(float h, float mu) {
  float u = (0.5 + 127.0 * (clamp(mu, -1.0, 1.0) * 0.5 + 0.5)) / 128.0;
  float v = (0.5 + 63.0 * sqrt(clamp(h / max(uAtmoHeight, 1.0), 0.0, 1.0))) / 64.0;
  return texture2D(tLUT, vec2(u, v)).rgb * 1000.0;
}

vec3 sunTransMu(float h, float mu, float planetR, bool ringworld) {
  vec3 od = sampleLUTOpticalDepth(h, mu);
  float r = planetR + max(h, 0.0);
  float shadow = 1.0;
  if (!ringworld) {
    float muHoriz = -sqrt(max(0.0, r * r - planetR * planetR)) / max(r, 1.0);
    shadow = smoothstep(muHoriz - 0.032, muHoriz + 0.025, mu);
  } else {
    shadow = smoothstep(-0.38, 0.04, mu);
  }
  vec3 tau = od.x * uBetaR + od.y * (uMieBeta * uHazeMult * 1.11) + od.z * uAbsorb;
  return exp(-tau) * shadow;
}

vec3 sunTransMuSpace(float hGeo, float hLut, float mu, float planetR, bool ringworld, float tauScale, float spaceCompress) {
  vec3 od = sampleLUTOpticalDepth(hLut, mu) * tauScale;
  float r = planetR + max(hGeo, 0.0);
  float shadow = 1.0;
  if (!ringworld) {
    float muHoriz = -sqrt(max(0.0, r * r - planetR * planetR)) / max(r, 1.0);
    float penLo = mix(0.032, 0.012, spaceCompress);
    float penHi = mix(0.025, 0.014, spaceCompress);
    shadow = smoothstep(muHoriz - penLo, muHoriz + penHi, mu);
  } else {
    shadow = smoothstep(-0.38, 0.04, mu);
  }
  vec3 tau = od.x * uBetaR + od.y * (uMieBeta * uHazeMult * 1.11) + od.z * uAbsorb;
  vec3 tr = exp(-tau);
  float stratMask = smoothstep(0.06 * uAtmoHeight, 0.36 * uAtmoHeight, hLut) * shadow;
  vec3 stratFloor = vec3(0.11, 0.25, 0.48) * stratMask * spaceCompress;
  return max(tr * shadow, stratFloor);
}

float rayleighPhase(float mu) {
  return (3.0 / (16.0 * PI)) * (1.0 + mu * mu);
}

float hgPhase(float mu, float g) {
  float g2 = g * g;
  float denom = max(1e-4, 1.0 + g2 - 2.0 * g * mu);
  return (1.0 - g2) / (4.0 * PI * denom * sqrt(denom));
}

float remapClamped(float v, float lo, float hi) {
  return clamp((v - lo) / max(hi - lo, 1e-4), 0.0, 1.0);
}

/**
 * Globe-scale synoptic weather map with latitude trade-wind Coriolis swirl.
 * Guarantees crisp clear-sky regions (~45-65%) alongside sweeping cloud fronts,
 * cumulus streets, and towering cumulonimbus clusters across any planet radius.
 */
void evalPlanetaryWeather(vec3 pWorld, float planetR, bool ringworld, out float localCov, out float cloudType) {
  vec3 su;
  if (!ringworld) {
    vec3 u = pWorld / max(length(pWorld), 1.0);
    float sw = sin(u.y * PI) * 0.72 + uTime * 0.00035;
    float cs = cos(sw);
    float sn = sin(sw);
    su = vec3(u.x * cs - u.z * sn, u.y, u.x * sn + u.z * cs);
  } else {
    su = pWorld / max(planetR * 0.85, 1000.0);
  }

  float wMacro = texture(tCloudNoise, su * 0.56 + vec3(0.13, 0.29, 0.41)).r;
  float wBand = texture(tCloudNoise, su * 1.28 + vec3(0.57, 0.11, 0.73)).g;
  float weather = wMacro * 0.68 + wBand * 0.32;

  float clearCut = mix(0.72, 0.38, clamp(uCloudCoverage, 0.0, 1.0));
  localCov = smoothstep(clearCut, clearCut + 0.24, weather);
  if (localCov <= 0.004) {
    cloudType = 0.0;
    return;
  }

  float tSample = texture(tCloudNoise, su * 0.92 + vec3(0.37, 0.61, 0.19)).r;
  cloudType = smoothstep(0.28, 0.84, tSample * 0.65 + localCov * 0.35);
}

/**
 * Two-tier macro Perlin-Worley cumulus cluster shape (breaks smooth blankets into organic cumulus flocks).
 */
float evalCloudMacro(vec3 pWorld, float hFrac, float localCov, float cloudType) {
  if (localCov <= 0.004 || hFrac <= 0.004) return 0.0;
  float maxH = mix(0.34, 0.98, cloudType);
  if (hFrac >= maxH) return 0.0;

  // Soft LCL condensation base + gently feathered cloud tops fused into surrounding sky
  float baseGrad = smoothstep(0.02, 0.26, hFrac);
  float topGrad = 1.0 - smoothstep(maxH * 0.36, maxH, hFrac);
  float hGrad = baseGrad * topGrad;
  if (hGrad <= 0.002) return 0.0;

  vec3 windP = pWorld + vec3(1.0, 0.0, 0.45) * (hFrac * uCloudThickness * 0.26 + uTime * 3.2);
  vec4 sn0 = texture(tCloudNoise, windP / max(uCloudScale, 350.0));
  vec4 sn1 = texture(tCloudNoise, windP / max(uCloudScale * 0.37, 140.0) + vec3(0.31, 0.17, 0.53));
  float pw = mix(sn0.r, sn1.r, 0.38);
  float lowWorley = sn0.g * 0.45 + sn1.g * 0.35 + sn1.b * 0.20;
  float baseShape = remapClamped(pw, (1.0 - lowWorley) * 0.44, 1.0) * hGrad;

  float cThresh = 1.0 - localCov * 0.82;
  return remapClamped(baseShape, cThresh, 1.0);
}

/**
 * Multi-scale distance-LOD Worley detail erosion with 3D curl warp:
 * Carves deep cauliflower turrets & wispy tendrils across orbit, cloud-sea, flyby & surface scales.
 */
float evalCloudFullDensity(vec3 pWorld, float hFrac, float macroDens, float distToCam) {
  if (macroDens <= 0.002) return 0.0;
  float lodMeso = 1.0 - smoothstep(4500.0, 16000.0, distToCam);
  float lodMicro = 1.0 - smoothstep(380.0, 1900.0, distToCam);

  vec3 windP = pWorld + vec3(1.0, 0.0, 0.45) * (hFrac * uCloudThickness * 0.26 + uTime * 3.2);
  float detailFbm = 0.55;
  if (lodMeso > 0.01) {
    vec3 dMeso = texture(tCloudDetail, windP / max(uCloudScale * 0.24, 95.0)).rgb;
    // 3D curl displacement breaks straight/smooth arcs into organic wind-sheared tufts
    vec3 curlWarp = vec3(dMeso.b - 0.5, (dMeso.g - 0.5) * 0.6, 0.5 - dMeso.b) * 38.0;
    vec3 dWarped = texture(tCloudDetail, (windP + curlWarp) / max(uCloudScale * 0.22, 88.0)).rgb;
    detailFbm = mix(0.55, dWarped.r * 0.65 + dWarped.g * 0.35, lodMeso);
  }
  if (lodMicro > 0.01) {
    vec3 dMic = texture(tCloudDetail, windP / max(uCloudScale * 0.058, 28.0)).rgb;
    float mic = mix(dMic.r, dMic.g, 0.52);
    detailFbm = mix(detailFbm, detailFbm * 0.56 + mic * 0.44, lodMicro);
  }

  // Wispy feathered erosion + silky soft low-density transition so clouds meld into sky
  float erodeAmt = (1.0 - detailFbm) * mix(0.48, 0.88, pow(clamp(hFrac, 0.0, 1.0), 0.55));
  float rawD = remapClamped(macroDens, erodeAmt * 0.90, 1.0);
  return rawD * smoothstep(0.0, 0.35, rawD);
}

float evalCloudAtPointSimpleBase(vec3 pWorld, float planetR, bool ringworld, float cBase, float cThick) {
  float h = !ringworld ? (length(pWorld) - planetR) : (planetR - length(vec2(pWorld.y - planetR, pWorld.z)));
  float hFrac = (h - cBase) / max(cThick, 1.0);
  if (hFrac <= 0.004 || hFrac >= 0.996) return 0.0;
  float localCov, cloudType;
  evalPlanetaryWeather(pWorld, planetR, ringworld, localCov, cloudType);
  return evalCloudMacro(pWorld, hFrac, localCov, cloudType);
}

float evalCloudAtPointSimple(vec3 pWorld, float planetR, bool ringworld) {
  return evalCloudAtPointSimpleBase(pWorld, planetR, ringworld, uCloudBase, uCloudThickness);
}

float evalCloudAtPointDetailedBase(vec3 pWorld, float planetR, bool ringworld, float distToCam, float cBase, float cThick) {
  float h = !ringworld ? (length(pWorld) - planetR) : (planetR - length(vec2(pWorld.y - planetR, pWorld.z)));
  float hFrac = (h - cBase) / max(cThick, 1.0);
  if (hFrac <= 0.004 || hFrac >= 0.996) return 0.0;
  float localCov, cloudType;
  evalPlanetaryWeather(pWorld, planetR, ringworld, localCov, cloudType);
  float macroDens = evalCloudMacro(pWorld, hFrac, localCov, cloudType);
  return evalCloudFullDensity(pWorld, hFrac, macroDens, distToCam);
}

/**
 * Analytical orbital cloud shell for far-orbit & deep-space views.
 * Shares the exact Coriolis-swirled unit-sphere mapping with evalPlanetaryWeather so cloud
 * formations stay geographically locked during zoom-in/zoom-out with zero raymarching cost.
 */
void evalFarOrbitalCloud(
  vec3 pCloud, vec3 rd, float mu, float planetR, float effCloudBase, float effCloudThick, float effAtmoH, float spaceCompress,
  out vec3 outScat, out float outTrans
) {
  outScat = vec3(0.0);
  outTrans = 1.0;
  if (uCloudCoverage <= 0.005) return;

  float r = max(length(pCloud), 1.0);
  vec3 localUp = pCloud / r;
  float sw = sin(localUp.y * PI) * 0.72 + uTime * 0.00035;
  float cs = cos(sw);
  float sn = sin(sw);
  vec3 su = vec3(localUp.x * cs - localUp.z * sn, localUp.y, localUp.x * sn + localUp.z * cs);

  float wMacro = texture(tCloudNoise, su * 0.56 + vec3(0.13, 0.29, 0.41)).r;
  vec2 wBand = texture(tCloudNoise, su * 1.28 + vec3(0.57, 0.11, 0.73)).gb;
  float weather = wMacro * 0.68 + wBand.x * 0.32;
  float relief = 0.78 + 0.28 * wBand.y;

  // Attenuate progressively finer cloud filaments when their projected size is subpixel,
  // including grazing rays near the limb. Noise volumes have no mip chain.
  float pixelArc = length(pCloud - uCamPos) * (2.0 * uInvRes.y * uProj.y) /
                   (r * max(abs(dot(localUp, rd)), 0.16));
  float bandFade = 1.0 - smoothstep(0.006, 0.025, pixelArc);
  if (bandFade > 0.001) {
    vec3 perturb = texture(tCloudNoise, su * 1.9 + 0.37).gba - 0.5;
    vec3 arc = (su + 0.048 * perturb) * vec3(0.84, 1.36, 0.82);
    float high0 = texture(tCloudNoise, arc * 4.5).r;
    float high1 = 0.5;
    float high2 = 0.52;
    if (uCloudQuality >= 0.5) {
      high1 = mix(0.5, texture(tCloudNoise, arc * 14.5).g, 1.0 - smoothstep(0.004, 0.010, pixelArc));
      high2 = mix(0.52, texture(tCloudNoise, arc * 30.5).b, 1.0 - smoothstep(0.0016, 0.004, pixelArc));
    }
    weather += bandFade * (0.32 * (high0 - 0.45) + 0.16 * (high1 - 0.5) + 0.09 * (high2 - 0.52) + 0.028);
    relief = mix(relief, 0.50 + 0.34 * high0 + 0.28 * high1 + 0.22 * high2, bandFade);
  }

  float clearCut = mix(0.72, 0.38, clamp(uCloudCoverage, 0.0, 1.0));
  float localCov = smoothstep(clearCut, clearCut + 0.24, weather);
  if (localCov <= 0.004) return;

  float wispy = smoothstep(0.02, 0.76, localCov * (0.58 + 0.62 * wBand.y));
  // Soften silhouette limb slightly so thin orbital cloud sheet hugs the globe naturally
  float limbFade = smoothstep(0.02, 0.22, abs(dot(localUp, rd)));
  float alpha = clamp(wispy * (0.86 + 0.10 * uCloudCoverage) * mix(0.72, 1.0, limbFade), 0.0, 0.92);
  if (alpha <= 0.004) return;

  float eclipseAtten = 1.0 - uEclipseFactor * 0.74;
  float muSun = dot(localUp, uSunDir);
  float dayMask = smoothstep(-0.05, 0.14, muSun);
  float diff = max(muSun, 0.0);
  float cloudH = effCloudBase + effCloudThick * 0.42;
  float hScale = uAtmoHeight / max(effAtmoH, 1.0);
  float limbComp = mix(1.0, sqrt(hScale) * 1.15, spaceCompress);
  vec3 sunTr = sunTransMuSpace(cloudH, cloudH * hScale, muSun, planetR, false, limbComp / max(hScale, 1.0), spaceCompress) * eclipseAtten;

  // Warm sunset Rayleigh grazing right along the day-night terminator; pitch-black night hemisphere
  float twilight = smoothstep(-0.05, 0.06, muSun) * (1.0 - smoothstep(0.06, 0.24, muSun));
  vec3 termTint = mix(vec3(1.0), vec3(1.18, 0.68, 0.40), twilight * 0.55);
  float forwardGlint = 0.14 * hgPhase(mu, 0.52) * dayMask;
  float ringSh = evalOrbitalRingShadow(pCloud, uSunDir, uRingShadowInvMat, uRingShadowParams);

  vec3 directCol = uSunColor * mix(sunTr, vec3(1.0), 0.14) * termTint * (diff * 1.26 * relief + forwardGlint) * ringSh;
  vec3 skyAmb = vec3(0.24, 0.42, 0.72) * (0.14 * mix(1.0, 0.22, spaceCompress)) * dayMask * eclipseAtten * mix(0.18, 1.0, ringSh);
  vec3 rawLum = uCloudColor * (directCol + skyAmb);
  vec3 cloudLum = (rawLum * 1.08) / (vec3(1.0) + rawLum * 0.18);

  outScat = cloudLum * alpha;
  outTrans = 1.0 - alpha;
}

void marchCloudSegment(
  vec3 ro, vec3 rd, float seg0, float seg1, float mu, float planetR, bool ringworld, float camAltRatio,
  float effCloudBase, float effCloudThick, float effAtmoH, float spaceCompress,
  inout vec3 outScat, inout float outTrans, inout float tDepthSum, inout float tWeightSum
) {
  if (seg1 <= seg0 + 0.5 || outTrans < 0.01 || uCloudCoverage <= 0.005 || effCloudThick <= 1.0) return;

  float marchEnd = min(seg1, seg0 + max(planetR * 3.0, 6000.0));
  float span = marchEnd - seg0;
  if (span <= 0.5) return;

  bool mobileCloud = uCloudQuality < -0.5;
  bool low = uCloudQuality < 0.5;
  bool ultra = uCloudQuality > 1.5;
  float maxSteps = mobileCloud
    ? mix(16.0, 8.0, smoothstep(0.28, 1.15, camAltRatio))
    : mix(low ? 28.0 : (ultra ? 84.0 : 48.0),
          low ? 12.0 : (ultra ? 30.0 : 20.0), smoothstep(0.28, 1.15, camAltRatio));
  bool cheapSunShadow = low || camAltRatio > 0.55;
  // Scaling only the iteration cap cuts off long rays. Also scale the vertical
  // sample spacing and reserve enough travel to reach the far side of the segment.
  float layers = mobileCloud ? 10.0 : (low ? 16.0 : (ultra ? 28.0 : 22.0));
  float baseStep = max(2.5, max(effCloudThick / layers, span / maxSteps));

  // Interleaved Gradient Noise jitter eliminates concentric shell banding completely
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float t = seg0 + ign * baseStep;

  // 3-octave Nubis multiple-scattering phase terms
  float p0 = mix(hgPhase(mu, -0.25), hgPhase(mu, 0.72), 0.70);
  float p1 = mix(hgPhase(mu, -0.14), hgPhase(mu, 0.40), 0.62);
  float p2 = mix(hgPhase(mu, -0.06), hgPhase(mu, 0.18), 0.55);

  float eclipseAtten = 1.0 - uEclipseFactor * 0.74;
  float thickComp = clamp(uCloudThickness / max(effCloudThick, 1.0), 1.0, 12.0);
  float densScale = uCloudDensity * (0.95 + 0.45 * uCloudCoverage) * thickComp;
  float invThick = 1.0 / max(effCloudThick, 1.0);
  float halfBandX = 0.5235987756 * planetR;

  float sunStep1 = effCloudThick * 0.055;
  float sunStep2 = effCloudThick * 0.20;
  float sunStep3 = effCloudThick * 0.68;

  bool inCloud = false;
  int emptyRun = 0;

  for (int i = 0; i < 88; i++) {
    if (float(i) >= maxSteps || t >= marchEnd || outTrans < 0.008) break;

    float distGrow = 1.0 + t * 0.00010;
    float fineStep = baseStep * distGrow;
    vec3 p = ro + rd * t;

    float h;
    vec3 localUp;
    float edgeMask = 1.0;
    if (!ringworld) {
      float r = length(p);
      h = r - planetR;
      localUp = p / max(r, 1.0);
    } else {
      vec2 pYZ = vec2(p.y - planetR, p.z);
      float rPerp = length(pYZ);
      h = planetR - rPerp;
      localUp = -normalize(vec3(0.0, pYZ.x, pYZ.y));
      edgeMask = 1.0 - smoothstep(halfBandX * 0.82, halfBandX * 0.985, abs(p.x));
    }

    float hFrac = (h - effCloudBase) * invThick;
    if (hFrac <= 0.003 || hFrac >= 0.997 || edgeMask <= 0.003) {
      t += inCloud ? fineStep : (fineStep * 1.35);
      inCloud = false;
      continue;
    }

    float localCov, cloudType;
    evalPlanetaryWeather(p, planetR, ringworld, localCov, cloudType);
    float macroDens = evalCloudMacro(p, hFrac, localCov, cloudType) * edgeMask;

    if (!inCloud) {
      if (macroDens > 0.004) {
        // Exact 1.35x step-back matches coarse step so zero crest slab is ever skipped (zero tangent dither!)
        t = max(seg0, t - fineStep * 1.35);
        inCloud = true;
        emptyRun = 0;
        continue;
      }
      t += fineStep * 1.35;
      continue;
    }

    float dens = evalCloudFullDensity(p, hFrac, macroDens, t);
    if (dens > 0.001) {
      emptyRun = 0;
      float sigmaE = dens * densScale;
      float ds = min(fineStep, marchEnd - t);
      float distAtmo = (1.0 - exp(-t * (0.00018 * mix(0.75, 1.35, clamp(uHazeMult, 0.4, 2.5))))) * (1.0 - spaceCompress);
      // Energy-conserving density attenuation before transmittance so clouds never darken background behind them
      float sigmaEff = sigmaE * mix(1.0, 0.62, distAtmo);
      float stepT = exp(-sigmaEff * ds);
      float alphaStep = 1.0 - stepT;

      // Keep the closest high-frequency occluders. Only ultra samples the outer cone.
      vec3 sunConeDir = normalize(uSunDir + localUp * 0.12);
      float tauSun;
      if (cheapSunShadow) {
        float dS = evalCloudAtPointSimpleBase(p + sunConeDir * sunStep2, planetR, ringworld, effCloudBase, effCloudThick);
        tauSun = (dS * sunStep2 * 1.65 + (1.0 - hFrac) * dens * effCloudThick * 0.16) * densScale;
      } else {
        float dS1 = evalCloudAtPointDetailedBase(p + sunConeDir * sunStep1, planetR, ringworld, t, effCloudBase, effCloudThick);
        if (ultra) {
          float dS2 = evalCloudAtPointDetailedBase(p + sunConeDir * sunStep2, planetR, ringworld, t, effCloudBase, effCloudThick);
          float dS3 = evalCloudAtPointSimpleBase(p + sunConeDir * sunStep3, planetR, ringworld, effCloudBase, effCloudThick);
          tauSun = (dS1 * sunStep1 * 1.45 + dS2 * (sunStep2 - sunStep1) * 0.95 + dS3 * (sunStep3 - sunStep2) * 0.42) * densScale * 1.05;
        } else {
          float dS2 = evalCloudAtPointSimpleBase(p + sunConeDir * sunStep2, planetR, ringworld, effCloudBase, effCloudThick);
          tauSun = (dS1 * sunStep1 * 1.45 + dS2 * (sunStep2 - sunStep1)) * densScale;
        }
      }
      tauSun *= 0.80;

      // 3-octave Nubis analytical multiple scattering + luminous Beer-Powder silver lining
      float powder = mix(0.74, 1.0, 1.0 - exp(-sigmaEff * ds * 2.6));
      float powderDir = mix(1.0, powder, smoothstep(-0.2, 0.8, mu));
      float ms0 = exp(-tauSun) * (0.48 + 1.55 * p0) * powderDir;
      float ms1 = 0.56 * exp(-tauSun * 0.34) * (0.54 + 1.02 * p1);
      float ms2 = 0.28 * exp(-tauSun * 0.10) * (0.68 + 0.55 * p2);
      float directMs = ms0 + ms1 + ms2;

      float muSun = dot(localUp, uSunDir);
      float hScale = uAtmoHeight / max(effAtmoH, 1.0);
      float limbComp = mix(1.0, sqrt(hScale) * 1.15, spaceCompress);
      vec3 sunTr = sunTransMuSpace(max(0.0, h), max(0.0, h) * hScale, muSun, planetR, ringworld, limbComp / max(hScale, 1.0), spaceCompress) * eclipseAtten;
      float dayMask = smoothstep(-0.10, 0.20, muSun);
      float ringSh = ringworld ? 1.0 : evalOrbitalRingShadow(p, uSunDir, uRingShadowInvMat, uRingShadowParams);

      // Physical local sky+haze radiance derived from uBetaR & uMieBeta so cloud undersides fuse seamlessly with scene fog
      vec3 rayOd = uBetaR * (uHR * exp(-max(0.0, h) * hScale / max(uHR, 1.0)));
      float mieOd = (uMieBeta * uHazeMult) * (uHM * exp(-max(0.0, h) * hScale / max(uHM, 1.0)));
      vec3 skyScatter = (1.0 - exp(-(rayOd * 1.8 + vec3(mieOd) * 1.4))) * uSunColor * (0.65 + 0.35 * dayMask);
      vec3 localSkyLum = max(skyScatter * 1.55, vec3(0.14, 0.24, 0.40) * uSunColor * dayMask);
      vec3 topAmb = localSkyLum * mix(0.68, 1.15, smoothstep(0.02, 0.88, hFrac));
      vec3 horizonHazeFill = localSkyLum * mix(0.62, 0.88, clamp(uHazeMult * 0.55, 0.0, 1.0)) * (1.0 - hFrac * 0.42);
      vec3 groundBounce = mix(uGroundBounceColor, localSkyLum * 0.82, 0.62) * (1.0 - smoothstep(0.0, 0.62, hFrac)) * 0.34;
      vec3 ambCol = (topAmb + horizonHazeFill + groundBounce) * (mix(0.22, 0.02, spaceCompress) + 0.78 * dayMask) * eclipseAtten;
      vec3 directCol = uSunColor * mix(sunTr, vec3(1.0), 0.18) * directMs * 1.32 * mix(0.45, 1.0, ringSh);

      vec3 rawLum = uCloudColor * (directCol + ambCol);
      vec3 stepLum = (rawLum * 1.08) / (vec3(1.0) + rawLum * 0.16);

      outScat += outTrans * stepLum * alphaStep;
      tDepthSum += outTrans * alphaStep * t;
      tWeightSum += outTrans * alphaStep;
      outTrans *= stepT;
    } else {
      emptyRun++;
      if (emptyRun >= 2) {
        inCloud = false;
      }
    }

    t += fineStep;
  }
}

void integrateSegment(
  vec3 ro, vec3 rd, float t0, float t1, int steps, bool camInside,
  float planetR, bool ringworld, float aer, float mieMask, float effAtmoH, float spaceCompress,
  out vec3 outScatter, out vec3 outTrans
) {
  outScatter = vec3(0.0);
  outTrans = vec3(1.0);
  if (t1 <= t0) return;

  float mu = dot(rd, uSunDir);
  float pR = rayleighPhase(mu);
  float pM = hgPhase(mu, uMieG);

  vec3 accR = vec3(0.0);
  vec3 accM = vec3(0.0);
  float odR = 0.0;
  float odM = 0.0;
  float odO3 = 0.0;

  float hScale = uAtmoHeight / max(effAtmoH, 1.0);
  float limbDensComp = mix(1.0, sqrt(hScale) * 1.65, spaceCompress);
  float tauScale = limbDensComp / max(hScale, 1.0);

  float eclipseAtten = 1.0 - uEclipseFactor * 0.78;
  float fSteps = float(steps);

  for (int i = 0; i < 16; i++) {
    if (i >= steps) break;
    float f0 = float(i) / fSteps;
    float f1 = float(i + 1) / fSteps;
    if (camInside) {
      f0 *= f0;
      f1 *= f1;
    }
    float st0 = mix(t0, t1, f0);
    float st1 = mix(t0, t1, f1);
    float ds = st1 - st0;
    float dsEff = ds * limbDensComp;
    float tMid = 0.5 * (st0 + st1);
    vec3 p = ro + rd * tMid;

    float h;
    vec3 up;
    if (!ringworld) {
      float r = length(p);
      h = max(0.0, r - planetR);
      up = p / max(r, 1.0);
    } else {
      vec2 pYZ = vec2(p.y - planetR, p.z);
      float rPerp = length(pYZ);
      h = max(0.0, planetR - rPerp);
      up = -normalize(vec3(0.0, pYZ.x, pYZ.y));
    }

    float hLut = h * hScale;
    float dR = exp(-hLut / uHR) * dsEff;
    float valleyMist = exp(-hLut / max(uHM * 0.60, 18.0)) * 0.38;
    float dM = (exp(-hLut / uHM) + valleyMist) * dsEff;
    float o3Arg = (hLut - uAtmoHeight * 0.45) / max(uAtmoHeight * 0.24, 1.0);
    float dO3 = exp(-o3Arg * o3Arg) * dsEff;
    if (ringworld) {
      float halfBandX = 0.5235987756 * planetR;
      float xMask = 1.0 - smoothstep(halfBandX * 0.84, halfBandX, abs(p.x));
      dR *= xMask;
      dM *= xMask;
      dO3 *= xMask;
    }

    odR += dR;
    odM += dM;
    odO3 += dO3;

    vec3 viewTau = odR * uBetaR + odM * (uMieBeta * uHazeMult * 1.11) + odO3 * uAbsorb;
    vec3 Tview = exp(-viewTau * aer);

    float muSun = dot(up, uSunDir);
    vec3 Tsun = sunTransMuSpace(h, hLut, muSun, planetR, ringworld, tauScale, spaceCompress);

    vec3 trans = Tview * Tsun;
    accR += trans * dR + dR * 0.068 * mix(1.0, 0.46, spaceCompress) * smoothstep(-0.04, 0.30, muSun);
    accM += trans * dM;
  }

  vec3 totalTau = odR * uBetaR + odM * (uMieBeta * uHazeMult * 1.11) + odO3 * uAbsorb;
  outTrans = exp(-totalTau * aer);

  float sunPower = 30.5 * eclipseAtten;
  outScatter = sunPower * uSunColor * (accR * uBetaR * pR + accM * (uMieBeta * uHazeMult * pM * mieMask)) * aer;
}

vec3 applyTerrainCloudShadow(vec3 behind, vec3 ro, vec3 rd, float tScene, bool isSky, float Rc0, float Rc1, bool ringworld, float planetR) {
  if (isSky || uCloudQuality < 0.5 || uCloudCoverage <= 0.005 || uAtmoEnabled < 0.5 || uCloudThickness <= 1.0) return behind;
  vec3 pSurf = ro + rd * tScene;
  if (!ringworld) {
    float rSurf = length(pSurf);
    if (rSurf > Rc1 + 60.0) return behind;
    vec2 sc0 = raySphere(pSurf, uSunDir, Rc0);
    vec2 sc1 = raySphere(pSurf, uSunDir, Rc1);
    float tA = max(0.0, sc0.y);
    float tB = max(tA, sc1.y);
    if (tB > tA + 1.0) {
      // Follow the compressed cloud shell at altitude. The standard tier uses
      // one probe so every ground pixel needn't sample the weather map twice.
      float base = Rc0 - planetR;
      float thick = Rc1 - Rc0;
      vec3 p1 = pSurf + uSunDir * mix(tA, tB, uCloudQuality > 1.5 ? 0.25 : 0.34);
      float cDens = evalCloudAtPointSimpleBase(p1, planetR, false, base, thick);
      if (uCloudQuality > 1.5) {
        vec3 p2 = pSurf + uSunDir * mix(tA, tB, 0.58);
        cDens = (cDens + evalCloudAtPointSimpleBase(p2, planetR, false, base, thick)) * 0.85;
      }
      float sunFade = smoothstep(-0.02, 0.16, dot(normalize(pSurf), uSunDir));
      behind *= mix(1.0, 0.64, clamp(cDens, 0.0, 1.0) * 0.88 * sunFade);
    }
  } else {
    float halfBandX = 0.5235987756 * planetR;
    vec2 pYZ = vec2(pSurf.y - planetR, pSurf.z);
    if (length(pYZ) < Rc1 - 60.0 || abs(pSurf.x) > halfBandX) return behind;
    vec2 sc = rayCylinderX(pSurf, uSunDir, 0.5 * (Rc0 + Rc1));
    float sHit = sc.x > 0.0 ? sc.x : sc.y;
    if (sHit > 0.0 && sHit < 22000.0) {
      vec3 pShadow = pSurf + uSunDir * sHit;
      float xFade = 1.0 - smoothstep(halfBandX * 0.84, halfBandX, abs(pShadow.x));
      float cDens = evalCloudAtPointSimple(pShadow, planetR, true) * xFade;
      behind *= mix(1.0, 0.64, cDens * 0.80);
    }
  }
  return behind;
}

vec3 evalWorldPointAtUv(vec2 uv, out float tWorld, out bool outIsSky) {
  float ds = texture2D(tDepth, uv).r;
  outIsSky = ds > uSkyDepth;
  vec2 ndcS = uv * 2.0 - 1.0;
  vec3 rv = vec3((ndcS.x + uProj.z) * uProj.x, (ndcS.y + uProj.w) * uProj.y, -1.0);
  vec3 dirS = normalize(uCamRot * rv);
  tWorld = outIsSky ? 1e7 : (exp2(ds * uLogFar) - 1.0) * length(rv);
  return uCamPos + dirS * tWorld;
}

float evalLinearDistAtUv(vec2 uv, float ds) {
  vec2 ndcS = uv * 2.0 - 1.0;
  vec3 rv = vec3((ndcS.x + uProj.z) * uProj.x, (ndcS.y + uProj.w) * uProj.y, -1.0);
  return (exp2(ds * uLogFar) - 1.0) * length(rv);
}

void evalScreenSpaceShadowAndAO(
  vec2 uv,
  vec3 pWorld,
  vec3 rd,
  float tCenter,
  vec3 sunDir,
  out float outSSS,
  out float outAO,
  out float outNdotLGeo
) {
  outSSS = 1.0;
  outAO = 1.0;

  // 1) Reconstruct clean geometric normal from depth buffer using minimum-delta side selection
  vec2 stepUv = uInvRes * 1.5;
  float tR, tL, tU, tD;
  bool sR, sL, sU, sD;
  vec3 pR = evalWorldPointAtUv(clamp(uv + vec2(stepUv.x, 0.0), 0.0, 1.0), tR, sR);
  vec3 pL = evalWorldPointAtUv(clamp(uv - vec2(stepUv.x, 0.0), 0.0, 1.0), tL, sL);
  vec3 pU = evalWorldPointAtUv(clamp(uv + vec2(0.0, stepUv.y), 0.0, 1.0), tU, sU);
  vec3 pD = evalWorldPointAtUv(clamp(uv - vec2(0.0, stepUv.y), 0.0, 1.0), tD, sD);

  vec3 dX = (!sR && (sL || abs(tR - tCenter) < abs(tCenter - tL))) ? (pR - pWorld) : (pWorld - pL);
  vec3 dY = (!sU && (sD || abs(tU - tCenter) < abs(tCenter - tD))) ? (pU - pWorld) : (pWorld - pD);
  vec3 rawN = cross(dX, dY);
  float rawLen2 = dot(rawN, rawN);
  if (rawLen2 < 1e-10) {
    outNdotLGeo = 0.0;
    return;
  }
  vec3 nGeo = rawN * inversesqrt(rawLen2);
  if (dot(nGeo, rd) > 0.0) nGeo = -nGeo;
  outNdotLGeo = dot(nGeo, sunDir);

  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));

  // 2) 8-tap Dual-Ring Depth Contact AO (grounds feet, column bases, overhangs & corners at all distances)
  float pxRad = clamp(15.0 / max(1.0, sqrt(tCenter * 0.035)), 3.0, 18.0);
  float rMaxWorld = clamp(tCenter * pxRad * max(uInvRes.x, uInvRes.y) * 2.6, 1.8, 360.0);
  float aoSum = 0.0;
  float rotAng = ign * 6.2831853;

  for (int k = 0; k < 8; k++) {
    float ang = rotAng + float(k) * 0.78539816;
    float ringFrac = (k < 4) ? 0.44 : 1.0;
    vec2 suv = uv + vec2(cos(ang), sin(ang)) * (pxRad * ringFrac) * uInvRes;
    if (suv.x < 0.002 || suv.x > 0.998 || suv.y < 0.002 || suv.y > 0.998) continue;

    float ts;
    bool sSky;
    vec3 ps = evalWorldPointAtUv(suv, ts, sSky);
    if (sSky) continue;

    vec3 diff = ps - pWorld;
    float dist2 = dot(diff, diff);
    float maxRange = rMaxWorld * 2.2;
    if (dist2 < 1e-5 || dist2 > maxRange * maxRange) continue;

    float dist = sqrt(dist2);
    float horizon = smoothstep(0.08, 0.72, dot(diff / dist, nGeo));
    float falloff = 1.0 - smoothstep(rMaxWorld * 0.45, maxRange, dist);
    aoSum += horizon * falloff;
  }
  outAO = clamp(1.0 - (aoSum * 0.125) * 0.62, 0.54, 1.0);

  // 3) 14-Step Adaptive Log-Depth Screen-Space Raymarch Shadow (fills Peter-Panning + infinite orbit self-shadow!)
  if (outNdotLGeo < -0.08) return;

  float maxMarch = clamp(tCenter * 0.115, 1.6, 2600.0);
  float occ = 0.0;
  for (int i = 0; i < 14; i++) {
    float fi = (float(i) + 0.18 + 0.82 * ign) / 14.0;
    float s = maxMarch * (fi * fi * 0.82 + fi * 0.18);
    vec3 pS = pWorld + sunDir * s;
    vec4 clip = uViewProj * vec4(pS, 1.0);
    if (clip.w <= 0.0001) continue;

    vec2 uvS = (clip.xy / clip.w) * 0.5 + 0.5;
    float edgeW = smoothstep(0.004, 0.06, min(min(uvS.x, 1.0 - uvS.x), min(uvS.y, 1.0 - uvS.y)));
    if (edgeW <= 0.001) break;

    float dS = texture2D(tDepth, uvS).r;
    if (dS > uSkyDepth) continue;

    float tBuf = evalLinearDistAtUv(uvS, dS);
    float tRay = length(pS - uCamPos);
    float delta = tRay - tBuf;

    float bias = max(0.045, tCenter * 0.0012) * (1.70 - 0.90 * clamp(outNdotLGeo, 0.0, 1.0));
    float thick = max(1.1, s * 0.40 + tCenter * 0.014);
    if (delta > bias && delta < thick) {
      float hit = smoothstep(bias, bias * 2.2, delta) * (1.0 - smoothstep(thick * 0.65, thick, delta));
      occ = max(occ, hit * edgeW);
      if (occ > 0.96) break;
    }
  }
  outSSS = 1.0 - clamp(occ, 0.0, 1.0);
}

void main() {
  vec4 sceneTex = texture2D(tScene, vUv);
  float d = texture2D(tDepth, vUv).r;
  gl_FragDepth = d;

  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 rayView = vec3((ndc.x + uProj.z) * uProj.x, (ndc.y + uProj.w) * uProj.y, -1.0);
  float rayLen = length(rayView);
  vec3 rd = normalize(uCamRot * rayView);

  bool isSky = d > uSkyDepth;
  float tScene = isSky ? 1e7 : (exp2(d * uLogFar) - 1.0) * rayLen;

  vec3 col = sceneTex.rgb;
  if (!isSky && tScene < 450000.0) {
    float sss = 1.0;
    float contactAO = 1.0;
    float ndlGeo = 0.0;
    if (uSssAoEnabled > 0.5) {
      vec3 pWorldHit = uCamPos + rd * tScene;
      evalScreenSpaceShadowAndAO(vUv, pWorldHit, rd, tScene, uSunDir, sss, contactAO, ndlGeo);
      col *= contactAO;
      float sunFace = smoothstep(-0.04, 0.24, ndlGeo) * (1.0 - uEclipseFactor * 0.8);
      float shadowFloor = uAtmoEnabled > 0.5 ? 0.46 : 0.14;
      col *= mix(1.0, shadowFloor, (1.0 - sss) * sunFace);
    }
    if (uSsgiEnabled > 0.5 && uSsgiIntensity > 0.001) {
      vec3 giIrr = texture2D(tSsgi, vUv).rgb;
      float surfGiRefl = sceneTex.a > 0.95 ? 0.34 : clamp(sceneTex.a, 0.06, 0.92);
      float shadowReceptivity = 1.0 / (1.0 + dot(col, vec3(0.3333)) * 0.65);
      col += giIrr * (surfGiRefl * contactAO * uSsgiIntensity * shadowReceptivity);
    }
  }
  float mu = dot(rd, uSunDir);

  // Camera altitude & sun transmittance at camera/ray for corona + flare
  bool ringworld = uIsRingworld > 0.5;
  float planetR = uPlanetRadius;
  float camH = ringworld
    ? max(0.0, planetR - length(vec2(uCamPos.y - planetR, uCamPos.z)))
    : max(0.0, length(uCamPos) - planetR);
  vec3 camUp = ringworld
    ? -normalize(vec3(0.0, uCamPos.y - planetR, uCamPos.z))
    : normalize(uCamPos);

  // Smoothly compress outer-space shell to physical 4.2% planetary limb ratio (Reference Images 2 & 3)
  float rawAltRatio = camH / max(planetR, 1500.0);
  float spaceCompress = ringworld ? 0.0 : smoothstep(0.18, 0.72, rawAltRatio);
  float effAtmoH = mix(uAtmoHeight, planetR * 0.135, spaceCompress);
  float effCloudBase = mix(uCloudBase, planetR * 0.018, spaceCompress);
  float effCloudThick = mix(uCloudThickness, planetR * 0.026, spaceCompress);

  float Ra = planetR + effAtmoH;
  float Rc0 = ringworld ? max(500.0, planetR - uCloudBase) : (planetR + effCloudBase);
  float Rc1 = ringworld ? max(300.0, Rc0 - uCloudThickness) : (Rc0 + effCloudThick);

  vec3 rayTransForSun = vec3(1.0);

  if (uAtmoEnabled > 0.5) {
    // Preserve contrast on mid-distance structures while keeping distant haze.
    float aer = isSky ? 1.0 : mix(0.06, 1.0, smoothstep(90.0, 1020.0, tScene));
    float mieMask = isSky ? 1.0 : mix(0.35, 1.0, smoothstep(140.0, 1400.0, tScene));

    if (!ringworld) {
      vec2 hitA = raySphere(uCamPos, rd, Ra);
      if (hitA.y > 0.0) {
        float tStart = max(hitA.x, 0.0);
        float tEnd = isSky ? hitA.y : min(hitA.y, tScene);

        if (tEnd > tStart) {
          float camR = length(uCamPos);
          bool camInside = camR < Ra;
          float altRatio = rawAltRatio;
          float farCloudBlend = smoothstep(0.65, 1.35, altRatio);
          bool mobileCloud = uCloudQuality < -0.5;
          int atmoFullSteps = mobileCloud ? 8 : (altRatio >= 1.35 ? 14 : 16);
          int atmoHalfSteps = mobileCloud ? 5 : 8;

          // Crossfade the cloud shadow with the visible volumetric and orbital shells.
          vec3 behind = col;
          if (!isSky && uCloudQuality >= 0.5 && uCloudCoverage > 0.005 && effCloudThick > 1.0) {
            if (farCloudBlend < 0.995) {
              behind = applyTerrainCloudShadow(col, uCamPos, rd, tScene, isSky, Rc0, Rc1, false, planetR);
            }
            if (farCloudBlend > 0.005 && altRatio < 3.2) {
              vec3 pSurf = uCamPos + rd * tScene;
              float rSurf = length(pSurf);
              if (rSurf <= Rc1 + 60.0) {
                vec3 pShadow = pSurf + uSunDir * (effCloudBase + effCloudThick * 0.35);
                vec3 uSh = pShadow / max(length(pShadow), 1.0);
                float swSh = sin(uSh.y * PI) * 0.72 + uTime * 0.00035;
                vec3 suSh = vec3(uSh.x * cos(swSh) - uSh.z * sin(swSh), uSh.y, uSh.x * sin(swSh) + uSh.z * cos(swSh));
                float wSh = texture(tCloudNoise, suSh * 0.56 + vec3(0.13, 0.29, 0.41)).r;
                float clearCut = mix(0.72, 0.38, clamp(uCloudCoverage, 0.0, 1.0));
                float shCov = smoothstep(clearCut, clearCut + 0.24, wSh);
                float sunFade = smoothstep(-0.02, 0.16, dot(pSurf / max(rSurf, 1.0), uSunDir));
                float distFade = 1.0 - smoothstep(2.0, 3.2, altRatio);
                vec3 orbitalShadow = col * mix(1.0, 0.64, shCov * 0.78 * sunFade * distFade);
                behind = mix(behind, orbitalShadow, farCloudBlend);
              }
            }
          }

          vec3 cloudScat = vec3(0.0);
          float cloudTrans = 1.0;
          float tDepthSum = 0.0;
          float tWeightSum = 0.0;

          // 1) 3D volumetric cloud raymarching ONLY when near/mid orbit (completely skipped for altRatio >= 1.35!)
          if (farCloudBlend < 0.995 && uCloudCoverage > 0.005 && effCloudThick > 1.0) {
            float cSeg0A = 0.0;
            float cSeg1A = -1.0;
            float cSeg0B = 0.0;
            float cSeg1B = -1.0;
            vec2 hitC1 = raySphere(uCamPos, rd, Rc1);
            if (hitC1.y > tStart) {
              float o0 = max(tStart, hitC1.x);
              float o1 = min(tEnd, hitC1.y);
              if (o1 > o0) {
                vec2 hitC0 = raySphere(uCamPos, rd, Rc0);
                if (camR < Rc0) {
                  cSeg0A = max(o0, hitC0.y);
                  cSeg1A = o1;
                } else if (hitC0.y > o0 && hitC0.x > o0 && hitC0.x < o1) {
                  cSeg0A = o0;
                  cSeg1A = hitC0.x;
                  if (isSky && hitC0.y < o1 - 1.0) {
                    cSeg0B = max(o0, hitC0.y);
                    cSeg1B = o1;
                  }
                } else {
                  cSeg0A = o0;
                  cSeg1A = o1;
                }
              }
            }

            if (cSeg1A > cSeg0A + 0.5) {
              marchCloudSegment(uCamPos, rd, cSeg0A, cSeg1A, mu, planetR, false, altRatio, effCloudBase, effCloudThick, effAtmoH, spaceCompress, cloudScat, cloudTrans, tDepthSum, tWeightSum);
            }
            if (cSeg1B > cSeg0B + 0.5 && cloudTrans > 0.02) {
              marchCloudSegment(uCamPos, rd, cSeg0B, cSeg1B, mu, planetR, false, altRatio, effCloudBase, effCloudThick, effAtmoH, spaceCompress, cloudScat, cloudTrans, tDepthSum, tWeightSum);
            }
          }

          // 2) Analytical orbital cloud shell for far orbit / deep space.
          float farCloudT = -1.0;
          if (farCloudBlend > 0.005 && uCloudCoverage > 0.005 && effCloudThick > 1.0) {
            float rShell = planetR + effCloudBase + effCloudThick * 0.42;
            vec2 hitShell = raySphere(uCamPos, rd, rShell);
            if (hitShell.x > tStart && hitShell.x < tEnd + 40.0) {
              vec3 farScat;
              float farTrans;
              evalFarOrbitalCloud(uCamPos + rd * hitShell.x, rd, mu, planetR, effCloudBase, effCloudThick, effAtmoH, spaceCompress, farScat, farTrans);
              if (farCloudBlend >= 0.995) {
                cloudScat = farScat;
                cloudTrans = farTrans;
                farCloudT = hitShell.x;
              } else {
                cloudScat = mix(cloudScat, farScat, farCloudBlend);
                cloudTrans = mix(cloudTrans, farTrans, farCloudBlend);
                farCloudT = hitShell.x;
              }
            } else if (farCloudBlend >= 0.995) {
              cloudScat = vec3(0.0);
              cloudTrans = 1.0;
            } else {
              cloudScat *= (1.0 - farCloudBlend);
              cloudTrans = mix(cloudTrans, 1.0, farCloudBlend);
            }
          }

          if (cloudTrans < 0.996) {
            float volMeanT = tWeightSum > 1e-4 ? (tDepthSum / tWeightSum) : 0.5 * (tStart + tEnd);
            float cloudMeanT = farCloudT > 0.0 ? mix(volMeanT, farCloudT, farCloudBlend) : volMeanT;
            float tSplit = clamp(cloudMeanT, tStart, tEnd);
            float cloudAer = mix(0.22, 1.0, smoothstep(80.0, 720.0, tSplit));
            vec3 Sf, Tf, Sb, Tb;
            integrateSegment(uCamPos, rd, tStart, tSplit, atmoHalfSteps, camInside, planetR, false, cloudAer, mieMask, effAtmoH, spaceCompress, Sf, Tf);
            integrateSegment(uCamPos, rd, tSplit, tEnd, atmoHalfSteps, camInside, planetR, false, aer, mieMask, effAtmoH, spaceCompress, Sb, Tb);

            col = Sf + Tf * (cloudScat + cloudTrans * (Sb + Tb * behind));
            rayTransForSun = Tf * cloudTrans * Tb;
          } else {
            vec3 S, T;
            integrateSegment(uCamPos, rd, tStart, tEnd, atmoFullSteps, camInside, planetR, false, aer, mieMask, effAtmoH, spaceCompress, S, T);
            col = S + T * behind;
            rayTransForSun = T;
          }
        }
      }
    } else {
      // Ringworld interior cylindrical atmosphere & volumetric cloud band (bounded to |x| <= halfBandX)
      float halfBandX = 0.5235987756 * planetR;
      vec2 hitCyl = rayCylinderX(uCamPos, rd, planetR);
      vec2 camYZ = vec2(uCamPos.y - planetR, uCamPos.z);
      bool camInsideCyl = length(camYZ) <= planetR + 100.0;
      float tStart = camInsideCyl ? 0.0 : max(hitCyl.x, 0.0);
      float tEndMax = min(hitCyl.y, 85000.0);
      float tEnd = isSky ? tEndMax : min(tEndMax, tScene);

      if (abs(rd.x) > 1e-5) {
        float tx0 = (-halfBandX - uCamPos.x) / rd.x;
        float tx1 = ( halfBandX - uCamPos.x) / rd.x;
        tStart = max(tStart, min(tx0, tx1));
        tEnd = min(tEnd, max(tx0, tx1));
      } else if (abs(uCamPos.x) > halfBandX) {
        tEnd = -1.0;
      }

      if (tEnd > tStart) {
        float camRPerp = length(camYZ);
        float cSeg0 = 0.0;
        float cSeg1 = -1.0;
        if (uCloudCoverage > 0.005 && uCloudThickness > 1.0) {
          vec2 hitBot = rayCylinderX(uCamPos, rd, Rc0);
          vec2 hitTop = rayCylinderX(uCamPos, rd, Rc1);
          if (camRPerp > Rc0) {
            if (hitBot.x > tStart) {
              cSeg0 = hitBot.x;
              cSeg1 = hitTop.x > cSeg0 ? min(tEnd, hitTop.x) : min(tEnd, hitBot.y);
            }
          } else if (camRPerp > Rc1) {
            cSeg0 = tStart;
            float exitT = hitTop.x > tStart ? hitTop.x : hitBot.y;
            cSeg1 = min(tEnd, exitT);
          } else if (hitTop.y > tStart) {
            cSeg0 = max(tStart, hitTop.y);
            cSeg1 = min(tEnd, hitBot.y);
          }
        }

        vec3 behind = applyTerrainCloudShadow(col, uCamPos, rd, tScene, isSky, Rc0, Rc1, true, planetR);

        vec3 cloudScat = vec3(0.0);
        float cloudTrans = 1.0;
        float tDepthSum = 0.0;
        float tWeightSum = 0.0;
        if (cSeg1 > cSeg0 + 0.5) {
          float ringAltRatio = camH / max(planetR, 1500.0);
          marchCloudSegment(uCamPos, rd, cSeg0, cSeg1, mu, planetR, true, ringAltRatio, uCloudBase, uCloudThickness, uAtmoHeight, 0.0, cloudScat, cloudTrans, tDepthSum, tWeightSum);
        }

        if (cloudTrans < 0.996) {
          float cloudMeanT = tWeightSum > 1e-4 ? (tDepthSum / tWeightSum) : 0.5 * (tStart + tEnd);
          float tSplit = clamp(cloudMeanT, tStart, tEnd);
          vec3 Sf, Tf, Sb, Tb;
          bool mobileCloud = uCloudQuality < -0.5;
          int ringHalf = mobileCloud ? 5 : 8;
          integrateSegment(uCamPos, rd, tStart, tSplit, ringHalf, true, planetR, true, aer, mieMask, uAtmoHeight, 0.0, Sf, Tf);
          integrateSegment(uCamPos, rd, tSplit, tEnd, ringHalf, false, planetR, true, aer, mieMask, uAtmoHeight, 0.0, Sb, Tb);
          col = Sf + Tf * (cloudScat + cloudTrans * (Sb + Tb * behind));
          rayTransForSun = Tf * cloudTrans * Tb;
        } else {
          vec3 S, T;
          bool mobileCloud = uCloudQuality < -0.5;
          int ringFull = mobileCloud ? 8 : 16;
          integrateSegment(uCamPos, rd, tStart, tEnd, ringFull, true, planetR, true, aer, mieMask, uAtmoHeight, 0.0, S, T);
          col = S + T * behind;
          rayTransForSun = T;
        }
      }
    }
  }

  // Triple-Exponential Sun Corona + Solar Disk (when unoccluded sky ray)
  vec3 sunCamTrans = (uAtmoEnabled > 0.5 && camH < uAtmoHeight)
    ? sunTransMu(camH, dot(camUp, uSunDir), planetR, ringworld)
    : vec3(1.0);
  float eclipseDim = 1.0 - uEclipseFactor * 0.85;

  if (isSky) {
    float ang = acos(clamp(mu, -1.0, 1.0));
    float corona = 2.4 * exp(-ang * 120.0) + 0.9 * exp(-ang * 22.0) + 0.09 * exp(-ang * 9.0);
    float disk = smoothstep(uSunAngularSize * 1.15, uSunAngularSize * 0.82, ang) * 14.0;
    vec3 sunGlow = uSunColor * (corona * mix(0.18, 1.0, uSunDiscScale) + disk * uSunDiscScale) * rayTransForSun * eclipseDim;
    col += sunGlow;
  }

  // 5-Tap Depth Occlusion Test + 5-Ghost + Anamorphic Lens Flare
  if (uLensFlareEnabled > 0.5) {
  vec4 sunClip = uViewProj * vec4(uCamPos + uSunDir * 500000.0, 1.0);
  if (sunClip.w > 0.0) {
    vec2 sunUv = (sunClip.xy / sunClip.w) * 0.5 + 0.5;
    if (sunUv.x > -0.35 && sunUv.x < 1.35 && sunUv.y > -0.35 && sunUv.y < 1.35) {
      float vis = 0.0;
      vis += step(uSkyDepth, texture2D(tDepth, clamp(sunUv, 0.001, 0.999)).r);
      vis += step(uSkyDepth, texture2D(tDepth, clamp(sunUv + vec2(0.006, 0.006), 0.001, 0.999)).r);
      vis += step(uSkyDepth, texture2D(tDepth, clamp(sunUv + vec2(-0.006, 0.006), 0.001, 0.999)).r);
      vis += step(uSkyDepth, texture2D(tDepth, clamp(sunUv + vec2(0.006, -0.006), 0.001, 0.999)).r);
      vis += step(uSkyDepth, texture2D(tDepth, clamp(sunUv + vec2(-0.006, -0.006), 0.001, 0.999)).r);
      vis *= 0.2;

      float edgeFade = smoothstep(1.35, 0.65, length(sunUv - 0.5));
      vec3 flareScale = uSunColor * sunCamTrans * (vis * eclipseDim * edgeFade);

      if (dot(flareScale, vec3(1.0)) > 0.001) {
        vec2 aspectV = vec2(uAspect, 1.0);
        vec2 sunAxis = sunUv - 0.5;

        // 5 colored bokeh ghosts
        float offsets[5];
        offsets[0] = -0.42;
        offsets[1] = -0.78;
        offsets[2] = -1.22;
        offsets[3] =  0.33;
        offsets[4] = -1.65;

        float sizes[5];
        sizes[0] = 0.045;
        sizes[1] = 0.072;
        sizes[2] = 0.115;
        sizes[3] = 0.036;
        sizes[4] = 0.145;

        vec3 tints[5];
        tints[0] = vec3(0.45, 0.85, 1.25);
        tints[1] = vec3(1.15, 0.72, 0.42);
        tints[2] = vec3(0.42, 1.05, 0.82);
        tints[3] = vec3(0.95, 0.55, 1.15);
        tints[4] = vec3(0.35, 0.68, 1.35);

        vec3 flareAcc = vec3(0.0);
        for (int i = 0; i < 5; i++) {
          vec2 gUv = 0.5 + sunAxis * offsets[i];
          float dG = length((vUv - gUv) * aspectV);
          float disc = smoothstep(sizes[i], sizes[i] * 0.58, dG);
          float ring = smoothstep(sizes[i] * 0.45, sizes[i] * 0.95, dG) * disc;
          flareAcc += tints[i] * (disc * 0.032 + ring * 0.055);
        }

        // Subtle chromatic halo ring
        vec2 haloUv = 0.5 - sunAxis * 0.65;
        float dHalo = length((vUv - haloUv) * aspectV);
        float haloRing = exp(-pow((dHalo - 0.22) * 28.0, 2.0));
        flareAcc += vec3(0.55, 0.82, 1.15) * (haloRing * 0.045);

        // Horizontal anamorphic streak
        vec2 ds = vUv - sunUv;
        float anamorphic = exp(-abs(ds.y) * 350.0) * exp(-abs(ds.x) * 4.0) * 0.28;
        flareAcc += vec3(0.52, 0.85, 1.45) * anamorphic;

        col += flareAcc * flareScale;
      }
    }
  }
  }

  if (!isSky && uMobileAmbientBoost > 0.001) {
    col += vec3(0.014, 0.022, 0.036) * uMobileAmbientBoost * (1.0 / (1.0 + dot(col, vec3(0.3333))));
  }
  if (!(col.r >= 0.0) || !(col.g >= 0.0) || !(col.b >= 0.0)) col = vec3(0.0);
  col = min(col, vec3(60000.0));

  gl_FragColor = vec4(col, 1.0);
}
`,fu=`
uniform sampler2D tScene;
uniform sampler2D tDepth;
uniform vec2 uSrcInvRes;
uniform float uSkyDepth;
varying vec2 vUv;

void main() {
  vec2 d = uSrcInvRes * 0.5;
  vec2 uvs[4];
  uvs[0] = clamp(vUv + vec2(-d.x, -d.y), 0.001, 0.999);
  uvs[1] = clamp(vUv + vec2( d.x, -d.y), 0.001, 0.999);
  uvs[2] = clamp(vUv + vec2(-d.x,  d.y), 0.001, 0.999);
  uvs[3] = clamp(vUv + vec2( d.x,  d.y), 0.001, 0.999);

  vec3 sumC = vec3(0.0);
  float valid = 0.0;
  for (int i = 0; i < 4; i++) {
    float ds = texture2D(tDepth, uvs[i]).r;
    if (ds <= uSkyDepth) {
      vec3 c = max(texture2D(tScene, uvs[i]).rgb, vec3(0.0));
      float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
      vec3 safeC = c / (1.0 + max(0.0, lum - 1.4) * 0.22);
      sumC += safeC;
      valid += 1.0;
    }
  }
  gl_FragColor = vec4(sumC / max(valid, 1.0), valid * 0.25);
}
`,pu=`
uniform sampler2D tPrefilter;
uniform sampler2D tDepth;
uniform vec4 uProj;
uniform mat3 uCamRot;
uniform vec3 uCamPos;
uniform float uLogFar;
uniform float uSkyDepth;
uniform float uAspect;
uniform vec2 uHalfInvRes;
uniform int uRayCount;
varying vec2 vUv;

vec3 ssgiWorldAtUv(vec2 uv, out float tW, out bool outSky) {
  float ds = texture2D(tDepth, uv).r;
  outSky = ds > uSkyDepth;
  vec2 ndc = uv * 2.0 - 1.0;
  vec3 rv = vec3((ndc.x + uProj.z) * uProj.x, (ndc.y + uProj.w) * uProj.y, -1.0);
  vec3 dir = normalize(uCamRot * rv);
  tW = outSky ? 1e7 : (exp2(ds * uLogFar) - 1.0) * length(rv);
  return uCamPos + dir * tW;
}

float ssgiDistAtUv(vec2 uv, float ds) {
  vec2 ndc = uv * 2.0 - 1.0;
  vec3 rv = vec3((ndc.x + uProj.z) * uProj.x, (ndc.y + uProj.w) * uProj.y, -1.0);
  return (exp2(ds * uLogFar) - 1.0) * length(rv);
}

void main() {
  float tCenter;
  bool isSky;
  vec3 pWorld = ssgiWorldAtUv(vUv, tCenter, isSky);
  if (isSky || tCenter >= 450000.0) {
    gl_FragColor = vec4(0.0);
    return;
  }

  vec3 rd = normalize(pWorld - uCamPos);
  vec2 stepUv = uHalfInvRes * 1.25;
  float tR, tL, tU, tD;
  bool sR, sL, sU, sD;
  vec3 pR = ssgiWorldAtUv(clamp(vUv + vec2(stepUv.x, 0.0), 0.001, 0.999), tR, sR);
  vec3 pL = ssgiWorldAtUv(clamp(vUv - vec2(stepUv.x, 0.0), 0.001, 0.999), tL, sL);
  vec3 pU = ssgiWorldAtUv(clamp(vUv + vec2(0.0, stepUv.y), 0.001, 0.999), tU, sU);
  vec3 pD = ssgiWorldAtUv(clamp(vUv - vec2(0.0, stepUv.y), 0.001, 0.999), tD, sD);

  vec3 dX = (!sR && (sL || abs(tR - tCenter) < abs(tCenter - tL))) ? (pR - pWorld) : (pWorld - pL);
  vec3 dY = (!sU && (sD || abs(tU - tCenter) < abs(tCenter - tD))) ? (pU - pWorld) : (pWorld - pD);
  vec3 rawN = cross(dX, dY);
  float rawLen2 = dot(rawN, rawN);
  if (rawLen2 < 1e-10) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, tCenter);
    return;
  }
  vec3 nGeo = rawN * inversesqrt(rawLen2);
  if (dot(nGeo, rd) > 0.0) nGeo = -nGeo;

  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float ign2 = fract(52.9829189 * fract(dot(gl_FragCoord.yx + vec2(17.0, 31.0), vec2(0.06711056, 0.00583715))));
  float maxWorldR = clamp(tCenter * 0.58, 10.0, 6800.0);
  float invAspect = 1.0 / max(uAspect, 0.25);

  vec3 giAcc = vec3(0.0);
  for (int k = 0; k < 14; k++) {
    if (k >= uRayCount) break;
    float ang = float(k) * 2.3999632 + ign * 6.2831853;
    float frac = sqrt((float(k) + 0.35 + 0.65 * ign2) / float(uRayCount));
    float uvRad = mix(0.014, 0.38, frac);
    vec2 suv = vUv + vec2(cos(ang) * invAspect, sin(ang)) * uvRad;

    float edgeW = smoothstep(0.004, 0.065, min(min(suv.x, 1.0 - suv.x), min(suv.y, 1.0 - suv.y)));
    if (edgeW <= 0.001) continue;

    float dEmit = texture2D(tDepth, suv).r;
    if (dEmit > uSkyDepth) continue;
    vec4 emitPref = texture2D(tPrefilter, suv);
    if (emitPref.a < 0.05) continue;

    float tEmit;
    bool eSky;
    vec3 pEmit = ssgiWorldAtUv(suv, tEmit, eSky);
    vec3 diff = pEmit - pWorld;
    float dist = length(diff);
    if (dist < 1e-3 || dist > maxWorldR) continue;

    float cosRecv = clamp(dot(nGeo, diff / dist) + 0.10, 0.0, 1.0);
    if (cosRecv <= 0.001) continue;

    float vis = 1.0;
    vec2 midUv = mix(vUv, suv, 0.5);
    float dMid = texture2D(tDepth, midUv).r;
    if (dMid <= uSkyDepth) {
      float tMidBuf = ssgiDistAtUv(midUv, dMid);
      float tMidLine = 0.5 * (tCenter + tEmit);
      vis = 1.0 - 0.85 * smoothstep(tCenter * 0.015, tCenter * 0.085, tMidLine - tMidBuf);
    }

    float normD = dist / max(maxWorldR * 0.36, 1.0);
    float atten = (1.0 / (1.0 + normD * normD * 0.80)) * (1.0 - smoothstep(0.72, 1.0, dist / maxWorldR));
    giAcc += emitPref.rgb * (cosRecv * atten * vis * edgeW);
  }

  gl_FragColor = vec4(giAcc * (3.6 / float(uRayCount)), tCenter);
}
`,vu=`
uniform sampler2D tSsgiRaw;
uniform sampler2D tDepth;
uniform vec4 uProj;
uniform mat3 uCamRot;
uniform vec3 uCamPos;
uniform float uLogFar;
uniform float uSkyDepth;
uniform vec2 uHalfInvRes;
varying vec2 vUv;

vec3 blurNormalAt(vec2 uv, float tC) {
  vec2 sUv = uHalfInvRes * 1.5;
  float dsR = texture2D(tDepth, clamp(uv + vec2(sUv.x, 0.0), 0.001, 0.999)).r;
  float dsU = texture2D(tDepth, clamp(uv + vec2(0.0, sUv.y), 0.001, 0.999)).r;
  if (dsR > uSkyDepth || dsU > uSkyDepth) return vec3(0.0, 1.0, 0.0);

  vec2 ndcC = uv * 2.0 - 1.0;
  vec3 rvC = vec3((ndcC.x + uProj.z) * uProj.x, (ndcC.y + uProj.w) * uProj.y, -1.0);
  vec3 pC = uCamPos + normalize(uCamRot * rvC) * tC;

  vec2 ndcR = clamp(uv + vec2(sUv.x, 0.0), 0.001, 0.999) * 2.0 - 1.0;
  vec3 rvR = vec3((ndcR.x + uProj.z) * uProj.x, (ndcR.y + uProj.w) * uProj.y, -1.0);
  vec3 pR = uCamPos + normalize(uCamRot * rvR) * ((exp2(dsR * uLogFar) - 1.0) * length(rvR));

  vec2 ndcU = clamp(uv + vec2(0.0, sUv.y), 0.001, 0.999) * 2.0 - 1.0;
  vec3 rvU = vec3((ndcU.x + uProj.z) * uProj.x, (ndcU.y + uProj.w) * uProj.y, -1.0);
  vec3 pU = uCamPos + normalize(uCamRot * rvU) * ((exp2(dsU * uLogFar) - 1.0) * length(rvU));

  vec3 n = cross(pR - pC, pU - pC);
  float l2 = dot(n, n);
  return l2 > 1e-10 ? n * inversesqrt(l2) : vec3(0.0, 1.0, 0.0);
}

void main() {
  vec4 center = texture2D(tSsgiRaw, vUv);
  if (center.a <= 0.001) {
    gl_FragColor = vec4(0.0);
    return;
  }

  vec3 nCenter = blurNormalAt(vUv, center.a);
  float depthScale = max(0.35, center.a * 0.055);
  vec2 stride = uHalfInvRes * 2.0;

  vec3 acc = vec3(0.0);
  float wSum = 0.0;
  for (int dy = -1; dy <= 1; dy++) {
    for (int dx = -1; dx <= 1; dx++) {
      vec2 suv = clamp(vUv + vec2(float(dx), float(dy)) * stride, 0.001, 0.999);
      vec4 s = texture2D(tSsgiRaw, suv);
      if (s.a <= 0.001) continue;
      float dErr = abs(s.a - center.a) / depthScale;
      vec3 nS = (dx == 0 && dy == 0) ? nCenter : blurNormalAt(suv, s.a);
      float nW = pow(clamp(dot(nCenter, nS), 0.0, 1.0), 4.0);
      float w = exp(-float(dx * dx + dy * dy) * 0.35 - dErr * dErr * 2.2) * max(0.05, nW);
      acc += s.rgb * w;
      wSum += w;
    }
  }

  gl_FragColor = vec4(acc / max(wSum, 1e-4), 1.0);
}
`,gu=`
varying vec3 vWorldDir;
void main() {
  vWorldDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,yu=`
uniform vec3 uUp;
uniform vec3 uSunDir;
uniform vec3 uZenithColor;
uniform vec3 uHorizonColor;
uniform vec3 uGroundColor;
uniform vec3 uSunColor;
uniform float uSunVis;
varying vec3 vWorldDir;

void main() {
  vec3 dir = normalize(vWorldDir);
  float upDot = dot(dir, uUp);
  vec3 sky = upDot >= 0.0
    ? mix(uHorizonColor, uZenithColor, pow(clamp(upDot, 0.0, 1.0), 0.55))
    : mix(uHorizonColor * 0.65, uGroundColor, pow(clamp(-upDot, 0.0, 1.0), 0.6));
  float sunDot = max(dot(dir, uSunDir), 0.0);
  sky += uSunColor * (pow(sunDot, 24.0) * 1.8 + pow(sunDot, 4.0) * 0.25) * uSunVis;
  gl_FragColor = vec4(sky, 1.0);
}
`;class bu{constructor(t,e,o){this.renderer=t,this.renderer.toneMapping=Ql,this.renderer.outputColorSpace=ji,this.renderer.autoClear=!1;const a=t.getPixelRatio?t.getPixelRatio():1;this._width=Math.max(1,e||window.innerWidth||1280),this._height=Math.max(1,o||window.innerHeight||720),this._pixelRatio=a;const i=Math.max(1,Math.floor(this._width*a)),s=Math.max(1,Math.floor(this._height*a)),r=new Rr(i,s,Br);r.minFilter=$a,r.magFilter=$a,r.generateMipmaps=!1;const c=t.getContext(),l=!!t.capabilities.isWebGL2,u=l?!!(c.getExtension("EXT_color_buffer_float")||c.getExtension("EXT_color_buffer_half_float")):!!c.getExtension("EXT_color_buffer_half_float"),d=l?!0:!!c.getExtension("OES_texture_half_float_linear");this.hdrAvailable=u&&d;const m=this.hdrAvailable?xi:dn;this.msaaAvailable=this.hdrAvailable&&t.capabilities.maxSamples>=4&&[c.RGBA16F,c.DEPTH_COMPONENT24].every(_=>{var x;return(x=c.getInternalformatParameter(c.RENDERBUFFER,_,c.SAMPLES))==null?void 0:x.includes(4)}),this.sceneRT=new ka(i,s,{type:m,format:co,minFilter:Me,magFilter:Me,depthTexture:r,samples:0,stencilBuffer:!1});const p=new Rr(i,s,Br);p.minFilter=$a,p.magFilter=$a,p.generateMipmaps=!1,this.hdrRT=new ka(i,s,{type:m,format:co,minFilter:Me,magFilter:Me,depthTexture:p}),this.ldrRT=new ka(i,s,{type:dn,format:co,depthBuffer:!1,minFilter:Me,magFilter:Me});const h=Math.max(1,Math.floor(i*.25)),f=Math.max(1,Math.floor(s*.25)),v=Math.max(1,Math.floor(i*.5)),g=Math.max(1,Math.floor(s*.5));this.ssgiPrefilterRT=new ka(h,f,{type:m,format:co,minFilter:Me,magFilter:Me,depthBuffer:!1,stencilBuffer:!1}),this.ssgiRawRT=new ka(v,g,{type:m,format:co,minFilter:Me,magFilter:Me,depthBuffer:!1,stencilBuffer:!1}),this.ssgiBlurRT=new ka(v,g,{type:m,format:co,minFilter:Me,magFilter:Me,depthBuffer:!1,stencilBuffer:!1}),this._rtSizeMain={w:i,h:s},this._rtSizeLdr={w:i,h:s},this._rtSizeSsgi={w:v,h:g},this._rtSizeBloom={w:i,h:s},this._blackTex=new ss(new Uint8Array([0,0,0,0]),1,1,co),this._blackTex.needsUpdate=!0,this._lutData=new Uint16Array(yn*bn*4),this.tLUT=new ss(this._lutData,yn,bn,co,xi),this.tLUT.minFilter=Me,this.tLUT.magFilter=Me,this.tLUT.wrapS=hn,this.tLUT.wrapT=hn,this.tLUT.generateMipmaps=!1,this.tCloudNoise=Gr(cc),this.tCloudDetail=Gr(uc),this.cloudReady=du().then(({noise:_,detail:x})=>{this.tCloudNoise.image.data=_,this.tCloudDetail.image.data=x,this.tCloudNoise.needsUpdate=!0,this.tCloudDetail.needsUpdate=!0}),this._atmoUniforms={tScene:{value:this.sceneRT.texture},tDepth:{value:this.sceneRT.depthTexture},tLUT:{value:this.tLUT},tCloudNoise:{value:this.tCloudNoise},tCloudDetail:{value:this.tCloudDetail},uProj:{value:new ga(1,1,0,0)},uCamRot:{value:new Cn},uCamPos:{value:new z},uViewProj:{value:new zt},uLogFar:{value:Math.log2(4000001)},uSkyDepth:{value:.9999},uAspect:{value:this._width/this._height},uTime:{value:0},uInvRes:{value:new eo(1/i,1/s)},uAtmoEnabled:{value:1},uIsRingworld:{value:0},uPlanetRadius:{value:2e4},uAtmoHeight:{value:5e3},uHR:{value:900},uHM:{value:340},uMieG:{value:.77},uBetaR:{value:new z(36e-6,88e-6,22e-5)},uMieBeta:{value:48e-6},uAbsorb:{value:new z(32e-7,76e-7,4e-7)},uHazeMult:{value:1},uCloudAlt:{value:440},uCloudBase:{value:300},uCloudThickness:{value:320},uCloudDensity:{value:.108},uCloudScale:{value:960},uCloudCoverage:{value:.44},uCloudColor:{value:new ot(16777215)},uGroundBounceColor:{value:new ot(4877128)},uSunDir:{value:new z(.5,.4,-.76).normalize()},uSunColor:{value:new ot(16768926)},uSunAngularSize:{value:.042},uSunDiscScale:{value:1},uEclipseFactor:{value:0},tSsgi:{value:this._blackTex},uSsgiEnabled:{value:1},uSsgiIntensity:{value:1.05},uSssAoEnabled:{value:1},uLensFlareEnabled:{value:1},uCloudQuality:{value:1},uMobileAmbientBoost:{value:0},uRingShadowInvMat:{value:new zt},uRingShadowParams:{value:new ga(0,0,0,0)}},this._ssgiMode=1,this._bloomEnabled=!0,this._fxaaEnabled=!0,this._ssgiPrefilterUniforms={tScene:{value:this.sceneRT.texture},tDepth:{value:this.sceneRT.depthTexture},uSrcInvRes:{value:new eo(1/i,1/s)},uSkyDepth:this._atmoUniforms.uSkyDepth},this._ssgiPrefilterMat=new It({name:"SsgiPrefilterMaterial",uniforms:this._ssgiPrefilterUniforms,vertexShader:Vs,fragmentShader:fu,depthTest:!1,depthWrite:!1,toneMapped:!1}),this._ssgiPrefilterQuad=new vs(this._ssgiPrefilterMat),this._ssgiTraceUniforms={tPrefilter:{value:this.ssgiPrefilterRT.texture},tDepth:{value:this.sceneRT.depthTexture},uProj:this._atmoUniforms.uProj,uCamRot:this._atmoUniforms.uCamRot,uCamPos:this._atmoUniforms.uCamPos,uLogFar:this._atmoUniforms.uLogFar,uSkyDepth:this._atmoUniforms.uSkyDepth,uAspect:this._atmoUniforms.uAspect,uHalfInvRes:{value:new eo(1/v,1/g)},uRayCount:{value:8}},this._ssgiTraceMat=new It({name:"SsgiTraceMaterial",uniforms:this._ssgiTraceUniforms,vertexShader:Vs,fragmentShader:pu,depthTest:!1,depthWrite:!1,toneMapped:!1}),this._ssgiTraceQuad=new vs(this._ssgiTraceMat),this._ssgiBlurUniforms={tSsgiRaw:{value:this.ssgiRawRT.texture},tDepth:{value:this.sceneRT.depthTexture},uProj:this._atmoUniforms.uProj,uCamRot:this._atmoUniforms.uCamRot,uCamPos:this._atmoUniforms.uCamPos,uLogFar:this._atmoUniforms.uLogFar,uSkyDepth:this._atmoUniforms.uSkyDepth,uHalfInvRes:{value:new eo(1/v,1/g)}},this._ssgiBlurMat=new It({name:"SsgiBlurMaterial",uniforms:this._ssgiBlurUniforms,vertexShader:Vs,fragmentShader:vu,depthTest:!1,depthWrite:!1,toneMapped:!1}),this._ssgiBlurQuad=new vs(this._ssgiBlurMat),this._atmoMaterial=new It({name:"AtmospherePassMaterial",uniforms:this._atmoUniforms,vertexShader:Vs,fragmentShader:mu,depthTest:!0,depthFunc:n0,depthWrite:!0,toneMapped:!1}),this._atmoQuad=new vs(this._atmoMaterial),this.bloomPass=new i0(new eo(i,s),.3,.52,1.24),this.bloomPass.renderToScreen=!1,this.gradeWarpPass=new lu,this.fxaaPass=new r0(l0),this.fxaaPass.uniforms.resolution.value.set(1/i,1/s),this._pmremGen=new c0(t),this._pmremGen.compileCubemapShader(),this._cubeRT=new u0(64,{type:m,format:co,generateMipmaps:!1,minFilter:Me,magFilter:Me}),this._cubeCamera=new d0(.1,100,this._cubeRT),this._skyEnvScene=new Kl,this._skyEnvUniforms={uUp:{value:new z(0,1,0)},uSunDir:{value:new z(0,1,0)},uZenithColor:{value:new ot(728120)},uHorizonColor:{value:new ot(5013176)},uGroundColor:{value:new ot(2041392)},uSunColor:{value:new ot(16768926)},uSunVis:{value:1}},this._skyEnvMat=new It({uniforms:this._skyEnvUniforms,vertexShader:gu,fragmentShader:yu,side:qi,depthWrite:!1,toneMapped:!1}),this._skyEnvMesh=new Pt(new ne(50,24,16),this._skyEnvMat),this._skyEnvScene.add(this._skyEnvMesh),this._envRT=null,this.starFade=1,this._planetSpec=null,this._lastEnvUp=new z(0,1,0),this._lastEnvSun=new z(0,1,0),this._lastEnvEclipse=-1,this._lastEnvAltBlend=-1,this._envTimer=10,this._envDirty=!0,this._scratchUp=new z,this._scratchCamYZ=new eo,this._scratchViewProj=new zt,this._scratchZenith=new ot,this._scratchHorizon=new ot,this._scratchGround=new ot,this._scratchSunTint=new ot,this._scratchSkyBlue=new ot(7120104),this._dayFillColor=new ot(15460043)}configurePlanet(t){var M,y,w,C,P,k,A;this._planetSpec=t;const e=(t==null?void 0:t.worldType)==="ringworld_interior",o=Number(((M=t==null?void 0:t.terrain)==null?void 0:M.planetRadius)??(t==null?void 0:t.planetRadius)??(e?26e3:2e4)),a=(t==null?void 0:t.atmosphere)||{},s=!((t==null?void 0:t.exoticWorldType)==="grey_star_void")&&a.enabled!==!1&&!((y=t==null?void 0:t.terrain)!=null&&y.isVacuum),r=Number(a.height??5e3),c=Number(a.HR??900),l=Number(a.HM??340),u=Number(a.mieG??.77),d=Array.isArray(a.betaR)?a.betaR:[36e-6,88e-6,22e-5],m=Number(a.mieBeta??48e-6),p=Array.isArray(a.absorb)?a.absorb:[32e-7,76e-7,4e-7],h=Number(a.cloudBase??Math.round(o*.07)),f=Number(a.cloudThickness??Math.round(o*.072)),v=Number(a.cloudAlt??h+f*.38),g=s?Number(a.cloudDensity??.108):0,_=Number(a.cloudScale??Math.round(o*.23)),x=s?Number(a.cloudCoverage??.44):0;this._atmoUniforms.uAtmoEnabled.value=s?1:0,this._atmoUniforms.uIsRingworld.value=e?1:0,this._atmoUniforms.uPlanetRadius.value=o,this._atmoUniforms.uAtmoHeight.value=r,this._atmoUniforms.uHR.value=c,this._atmoUniforms.uHM.value=l,this._atmoUniforms.uMieG.value=u,this._atmoUniforms.uBetaR.value.set(d[0],d[1],d[2]),this._atmoUniforms.uMieBeta.value=m,this._atmoUniforms.uAbsorb.value.set(p[0],p[1],p[2]),this._atmoUniforms.uCloudAlt.value=v,this._atmoUniforms.uCloudBase.value=h,this._atmoUniforms.uCloudThickness.value=f,this._atmoUniforms.uCloudDensity.value=g,this._atmoUniforms.uCloudScale.value=_,this._atmoUniforms.uCloudCoverage.value=x,this._atmoUniforms.uCloudColor.value.setHex(a.cloudColor??16777215),this._atmoUniforms.uGroundBounceColor.value.setHex(((w=t==null?void 0:t.palette)==null?void 0:w.groundMid)??4877128);const S=((C=t==null?void 0:t.starConfig)==null?void 0:C.sunColor)??((P=t==null?void 0:t.palette)==null?void 0:P.sunColor)??16768926;this._atmoUniforms.uSunColor.value.setHex(S),this._atmoUniforms.uSunAngularSize.value=Number(((k=t==null?void 0:t.starConfig)==null?void 0:k.sunAngularSize)??.042);const b=((A=t==null?void 0:t.starConfig)==null?void 0:A.exoticStarType)||"standard";this._atmoUniforms.uSunDiscScale.value=b!=="standard"?.08:1,s&&(hu(this._lutData,o,r,c,l),this.tLUT.needsUpdate=!0),this._envDirty=!0}_evalSunTransmittanceJS(t,e,o,a,i,s,r,c,l){const u=o+a,d=o+Math.max(0,t),m=-Math.sqrt(Math.max(0,d*d-o*o))/Math.max(d,1),p=this._atmoUniforms.uIsRingworld.value>.5;let h=1;if(p){const y=Math.max(0,Math.min(1,(e+.38)/.42));h=y*y*(3-2*y)}else{const y=Math.max(0,Math.min(1,(e-(m-.032))/.057));h=y*y*(3-2*y)}if(h<=.001)return[0,0,0];const f=d*e,v=Math.max(0,f*f-(d*d-u*u)),g=Math.max(1,-f+Math.sqrt(v)),_=12,x=g/_,S=Math.sqrt(Math.max(0,1-e*e));let b=0,M=0;for(let y=0;y<_;y++){const w=(y+.5)*x,C=Math.hypot(S*w,d+e*w),P=Math.max(0,C-o);b+=Math.exp(-P/i)*x,M+=Math.exp(-P/s)*x}return[Math.exp(-(b*r.x+M*c*l))*h,Math.exp(-(b*r.y+M*c*l))*h,Math.exp(-(b*r.z+M*c*l))*h]}updateEnvironment(t,e,o,a=1,i=0,s=null,r=null,c=null){var B,T;const l=this._atmoUniforms;l.uSunDir.value.copy(o).normalize(),l.uHazeMult.value=Math.max(.1,Number(a)||1),l.uEclipseFactor.value=Math.max(0,Math.min(1,Number(i)||0));const u=l.uIsRingworld.value>.5,d=l.uPlanetRadius.value,m=l.uAtmoHeight.value,p=l.uAtmoEnabled.value>.5;let h=0;if(u){this._scratchCamYZ.set(e.position.y-d,e.position.z);const W=this._scratchCamYZ.length();h=Math.max(0,d-W),W>1e-4?this._scratchUp.set(0,-this._scratchCamYZ.x/W,-this._scratchCamYZ.y/W):this._scratchUp.set(0,1,0)}else{const W=e.position.length();h=Math.max(0,W-d),W>1e-4?this._scratchUp.copy(e.position).divideScalar(W):this._scratchUp.set(0,1,0)}const f=this._scratchUp.dot(l.uSunDir.value),v=p?Math.max(0,Math.min(1,(h-m*.65)/(m*.55))):1;let g=[1,1,1];p&&h<m*1.4&&(g=this._evalSunTransmittanceJS(h,f,d,m,l.uHR.value,l.uHM.value,l.uBetaR.value,l.uMieBeta.value,l.uHazeMult.value));const _=l.uSunColor.value,x=g[0]*(1-v)+v,S=g[1]*(1-v)+v,b=g[2]*(1-v)+v,M=Math.max(0,1-Math.max(0,f)/.28)*(1-v);this._scratchSunTint.setRGB(_.r*Math.max(.25,x)*(1+.14*M),_.g*Math.max(.18,S)*(1-.12*M),_.b*Math.max(.12,b)*(1-.34*M));const y=1-l.uEclipseFactor.value*.75,w=Math.max(0,Math.min(1,(f+.08)/.32)),C=(.18+.82*w)*(1-v)+v;s&&(s.color.copy(this._scratchSunTint),s.intensity=3.6*y*C);let P=0;if(p&&h<m*1.25){const W=Math.exp(-h/Math.max(1,l.uHR.value)),N=Math.exp(-h/Math.max(1,l.uHM.value)),L=Math.max(0,Math.min(1,(f+.14)/.42))*y,Z=W*l.uHR.value*1.45*L,V=N*l.uHM.value*.28*l.uHazeMult.value*L,H=(l.uBetaR.value.x*Z+l.uMieBeta.value*V)*_.r,O=(l.uBetaR.value.y*Z+l.uMieBeta.value*V)*_.g,U=(l.uBetaR.value.z*Z+l.uMieBeta.value*V)*_.b;P=.2126*H+.7152*O+.0722*U,this._scratchZenith.setRGB(Math.min(1.8,H*1.1+.015),Math.min(1.8,O*1.1+.025),Math.min(1.8,U*1.1+.05)),this._scratchHorizon.setRGB(Math.min(2,H*1.55+.12*M*L+.03),Math.min(2,O*1.45+.06*M*L+.04),Math.min(2,U*1.35+.06))}else this._scratchZenith.setRGB(.02,.03,.06),this._scratchHorizon.setRGB(.04,.06,.11);const k=((T=(B=this._planetSpec)==null?void 0:B.palette)==null?void 0:T.groundMid)??3884114;if(this._scratchGround.setHex(k).multiplyScalar(.18+.35*Math.max(0,f)*y),r){r.color.copy(this._scratchZenith).lerp(this._scratchHorizon,.45);const W=l.uBetaR.value.z>l.uBetaR.value.x*1.15;if(p&&W&&w>.2){const L=Math.min(1,(w-.2)/.8)*(1-v)*.55;r.color.lerp(this._scratchSkyBlue,L)}r.groundColor.copy(this._scratchGround),r.intensity=p?.72+.48*(1-v)*Math.max(.15,w):.35;const N=(1-v)*w*(1-l.uEclipseFactor.value);r.color.lerp(this._dayFillColor,.24*N),r.groundColor.multiplyScalar(1+.36*N),r.intensity*=1+.46*N}const A=Math.exp(-P*40),R=1-Math.exp(-Math.max(.001,t||.016)*3);this.starFade+=(A-this.starFade)*R,this.starFade=Math.max(0,Math.min(1,this.starFade)),this._envTimer+=Math.max(0,t||.016);const F=this._lastEnvUp.dot(this._scratchUp)<.994,I=this._lastEnvSun.dot(l.uSunDir.value)<.996,E=Math.abs(this._lastEnvEclipse-l.uEclipseFactor.value)>.04,D=Math.abs(this._lastEnvAltBlend-v)>.06;return c&&(this._envDirty||this._envTimer>.25&&(F||I||E||D))&&(this._rebuildSkyPMREM(c,l.uSunDir.value,C*y),this._lastEnvUp.copy(this._scratchUp),this._lastEnvSun.copy(l.uSunDir.value),this._lastEnvEclipse=l.uEclipseFactor.value,this._lastEnvAltBlend=v,this._envTimer=0,this._envDirty=!1),{starFade:this.starFade,skyLuminance:P}}_rebuildSkyPMREM(t,e,o){const a=this.renderer.getRenderTarget(),i=this._skyEnvUniforms;i.uUp.value.copy(this._scratchUp),i.uSunDir.value.copy(e),i.uZenithColor.value.copy(this._scratchZenith),i.uHorizonColor.value.copy(this._scratchHorizon),i.uGroundColor.value.copy(this._scratchGround),i.uSunColor.value.copy(this._scratchSunTint),i.uSunVis.value=o,this._cubeCamera.update(this.renderer,this._skyEnvScene),this._envRT=this._pmremGen.fromCubemap(this._cubeRT.texture,this._envRT),t.environment=this._envRT.texture,this.renderer.setRenderTarget(a)}setGraphicsQuality(t={}){if(t.msaa!==void 0){const e=t.msaa&&this.msaaAvailable?4:0;this.sceneRT.samples!==e&&(this.sceneRT.dispose(),this.sceneRT.samples=e)}if(t.ssgi!==void 0){const e=t.ssgi==="off"?0:t.ssgi==="ultra"?2:1;!e&&this._ssgiMode&&(this._atmoUniforms.tSsgi.value=this._blackTex,this.ssgiPrefilterRT.dispose(),this.ssgiRawRT.dispose(),this.ssgiBlurRT.dispose(),this._rtSizeSsgi={w:0,h:0}),this._ssgiMode=e,this._ssgiTraceUniforms.uRayCount.value=e===2?14:8}if(t.ssgiIntensity!==void 0&&(this._atmoUniforms.uSsgiIntensity.value=Math.max(0,Math.min(2.5,Number(t.ssgiIntensity)||0))),t.sssAo!==void 0&&(this._atmoUniforms.uSssAoEnabled.value=t.sssAo?1:0),t.clouds!==void 0&&(this._atmoUniforms.uCloudQuality.value=t.clouds==="mobile"?-1:t.clouds==="low"?0:t.clouds==="ultra"?2:1),t.mobileAmbientBoost!==void 0&&(this._atmoUniforms.uMobileAmbientBoost.value=Math.max(0,Math.min(.5,Number(t.mobileAmbientBoost)||0))),t.bloom!==void 0){const e=!!t.bloom;if(!e&&this._bloomEnabled){for(const o of this.bloomPass.renderTargetsHorizontal||[])o.dispose();for(const o of this.bloomPass.renderTargetsVertical||[])o.dispose();this._rtSizeBloom={w:0,h:0}}this._bloomEnabled=e}t.lensFlare!==void 0&&(this._atmoUniforms.uLensFlareEnabled.value=t.lensFlare?1:0),t.fxaa!==void 0&&(!t.fxaa&&this._fxaaEnabled&&(this.ldrRT.dispose(),this._rtSizeLdr={w:0,h:0}),this._fxaaEnabled=!!t.fxaa)}setRingOccluder(t,e){t&&this._atmoUniforms.uRingShadowInvMat.value.copy(t),e&&this._atmoUniforms.uRingShadowParams.value.copy(e)}setPostParams(t={}){t.bloomStrength!==void 0&&(this.bloomPass.strength=Math.max(0,Number(t.bloomStrength)||0)),this.gradeWarpPass.setUniforms({speedEffect:t.speedEffect,pulseEffect:t.pulseEffect,warpEffect:t.warpEffect,gradeMode:t.gradeMode,vignette:t.vignette,exposure:t.exposure})}setSize(t,e,o=this._pixelRatio){this._width=Math.max(1,t),this._height=Math.max(1,e),this._pixelRatio=Math.max(.5,o||1);const a=Math.max(1,Math.floor(this._width*this._pixelRatio)),i=Math.max(1,Math.floor(this._height*this._pixelRatio)),s=Math.max(1,Math.floor(a*.25)),r=Math.max(1,Math.floor(i*.25)),c=Math.max(1,Math.floor(a*.5)),l=Math.max(1,Math.floor(i*.5));this.sceneRT.setSize(a,i),this.hdrRT.setSize(a,i),this._rtSizeMain={w:a,h:i},this._fxaaEnabled&&(this.ldrRT.setSize(a,i),this._rtSizeLdr={w:a,h:i}),this._ssgiMode>0&&(this.ssgiPrefilterRT.setSize(s,r),this.ssgiRawRT.setSize(c,l),this.ssgiBlurRT.setSize(c,l),this._rtSizeSsgi={w:c,h:l}),this._bloomEnabled&&(this.bloomPass.setSize(a,i),this._rtSizeBloom={w:a,h:i}),this.fxaaPass.uniforms.resolution.value.set(1/a,1/i),this._atmoUniforms.uAspect.value=this._width/this._height,this._atmoUniforms.uInvRes.value.set(1/a,1/i),this._ssgiPrefilterUniforms.uSrcInvRes.value.set(1/a,1/i),this._ssgiTraceUniforms.uHalfInvRes.value.set(1/c,1/l),this._ssgiBlurUniforms.uHalfInvRes.value.set(1/c,1/l),this.gradeWarpPass.setUniforms({aspect:this._width/this._height})}render(t,e,o=0,a=null){const i=(Number(o||0)%3600+3600)%3600;e.updateMatrixWorld();const s=e.projectionMatrix.elements,r=this._atmoUniforms;r.uProj.value.set(1/s[0],1/s[5],s[8],s[9]),r.uCamRot.value.setFromMatrix4(e.matrixWorld),r.uCamPos.value.copy(e.position),this._scratchViewProj.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.uViewProj.value.copy(this._scratchViewProj),r.uLogFar.value=Math.log2(Math.max(10,e.far)+1),r.uAspect.value=e.aspect||this._width/this._height,r.uTime.value=i,this.gradeWarpPass.setUniforms({time:i,aspect:r.uAspect.value});const c=this.renderer.getRenderTarget(),l=e.layers.mask,u=this.renderer.autoClear,d=t.background,m=this.renderer.shadowMap.autoUpdate;if(e.layers.set(0),this.renderer.setRenderTarget(this.sceneRT),this.renderer.clear(!0,!0,!0),this.renderer.render(t,e),!a&&this._ssgiMode>0&&r.uSsgiIntensity.value>.001){const h=this._rtSizeMain.w,f=this._rtSizeMain.h,v=Math.max(1,Math.floor(h*.5)),g=Math.max(1,Math.floor(f*.5));if(this._rtSizeSsgi.w!==v||this._rtSizeSsgi.h!==g){const _=Math.max(1,Math.floor(h*.25)),x=Math.max(1,Math.floor(f*.25));this.ssgiPrefilterRT.setSize(_,x),this.ssgiRawRT.setSize(v,g),this.ssgiBlurRT.setSize(v,g),this._rtSizeSsgi={w:v,h:g}}this.renderer.setRenderTarget(this.ssgiPrefilterRT),this.renderer.clear(!0,!1,!1),this._ssgiPrefilterQuad.render(this.renderer),this.renderer.setRenderTarget(this.ssgiRawRT),this.renderer.clear(!0,!1,!1),this._ssgiTraceQuad.render(this.renderer),this.renderer.setRenderTarget(this.ssgiBlurRT),this.renderer.clear(!0,!1,!1),this._ssgiBlurQuad.render(this.renderer),r.tSsgi.value=this.ssgiBlurRT.texture,r.uSsgiEnabled.value=1}else r.tSsgi.value=this._blackTex,r.uSsgiEnabled.value=0;this.renderer.setRenderTarget(a??this.hdrRT),this.renderer.clear(!0,!0,!1);const p=r.uAtmoEnabled.value;if(this.planetSeparated&&(r.uAtmoEnabled.value=0),this._atmoQuad.render(this.renderer),r.uAtmoEnabled.value=p,a){e.layers.mask=l,this.renderer.setRenderTarget(c);return}e.layers.set(1),t.background=null,this.renderer.shadowMap.autoUpdate=!1,this.renderer.autoClear=!1,this.renderer.render(t,e),this.renderer.autoClear=u,this.renderer.shadowMap.autoUpdate=m,t.background=d,e.layers.mask=l,this._bloomEnabled&&this.bloomPass.strength>.001&&((this._rtSizeBloom.w!==this._rtSizeMain.w||this._rtSizeBloom.h!==this._rtSizeMain.h)&&(this.bloomPass.setSize(this._rtSizeMain.w,this._rtSizeMain.h),this._rtSizeBloom={w:this._rtSizeMain.w,h:this._rtSizeMain.h}),this.bloomPass.render(this.renderer,this.hdrRT,this.hdrRT,.016,!1)),this._fxaaEnabled?((this._rtSizeLdr.w!==this._rtSizeMain.w||this._rtSizeLdr.h!==this._rtSizeMain.h)&&(this.ldrRT.setSize(this._rtSizeMain.w,this._rtSizeMain.h),this._rtSizeLdr={w:this._rtSizeMain.w,h:this._rtSizeMain.h}),this.gradeWarpPass.render(this.renderer,this.hdrRT,this.ldrRT),this.fxaaPass.renderToScreen=c===null,this.fxaaPass.render(this.renderer,c,this.ldrRT,.016,!1)):this.gradeWarpPass.render(this.renderer,this.hdrRT,c),this.renderer.setRenderTarget(c)}dispose(){this.sceneRT.dispose(),this.hdrRT.dispose(),this.ldrRT.dispose(),this.ssgiPrefilterRT.dispose(),this.ssgiRawRT.dispose(),this.ssgiBlurRT.dispose(),this._blackTex.dispose(),this.tLUT.dispose(),this.tCloudNoise.dispose(),this.tCloudDetail.dispose(),this._ssgiPrefilterMat.dispose(),this._ssgiPrefilterQuad.dispose(),this._ssgiTraceMat.dispose(),this._ssgiTraceQuad.dispose(),this._ssgiBlurMat.dispose(),this._ssgiBlurQuad.dispose(),this._atmoMaterial.dispose(),this._atmoQuad.dispose(),this.bloomPass.dispose(),this.gradeWarpPass.dispose(),this.fxaaPass.dispose(),this._envRT&&this._envRT.dispose(),this._cubeRT.dispose(),this._pmremGen.dispose(),this._skyEnvMesh.geometry.dispose(),this._skyEnvMat.dispose()}}const xu=185e3,Zs=new z(0,1,0),_u=new z(0,0,1),We=`
float exHash31(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}

vec3 exHash33(vec3 p) {
  p = vec3(
    dot(p, vec3(127.1, 311.7, 74.7)),
    dot(p, vec3(269.5, 183.3, 246.1)),
    dot(p, vec3(113.5, 271.9, 124.6))
  );
  return fract(sin(p) * 43758.5453123);
}

float exNoise3D(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = exHash31(i + vec3(0.0, 0.0, 0.0));
  float n100 = exHash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = exHash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = exHash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = exHash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = exHash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = exHash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = exHash31(i + vec3(1.0, 1.0, 1.0));
  float nx00 = mix(n000, n100, f.x);
  float nx10 = mix(n010, n110, f.x);
  float nx01 = mix(n001, n101, f.x);
  float nx11 = mix(n011, n111, f.x);
  return mix(mix(nx00, nx10, f.y), mix(nx01, nx11, f.y), f.z);
}

float exFbm3D(vec3 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    sum += amp * exNoise3D(p);
    p = p * 2.05 + vec3(11.3, 27.1, 5.7);
    amp *= 0.5;
  }
  return sum;
}

// 3D Voronoi cell distance (returns vec2(nearestDist, edgeDist)) for stellar convection cells
vec2 exCell3D(vec3 p) {
  vec3 n = floor(p);
  vec3 f = fract(p);
  float d1 = 8.0;
  float d2 = 8.0;
  for (int k = -1; k <= 1; k++) {
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec3 g = vec3(float(i), float(j), float(k));
        vec3 o = exHash33(n + g);
        vec3 r = g + (0.15 + 0.7 * o) - f;
        float d = dot(r, r);
        if (d < d1) {
          d2 = d1;
          d1 = d;
        } else if (d < d2) {
          d2 = d;
        }
      }
    }
  }
  float s1 = sqrt(d1);
  float s2 = sqrt(d2);
  return vec2(s1, s2 - s1);
}
`,ge=`
#include <common>
#include <logdepthbuf_pars_vertex>

varying vec3 vPosObj;
varying vec3 vNormalObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vInstanceSeed;

void main() {
  vUv = uv;
  vPosObj = position;
  vNormalObj = normalize(normal);

  #ifdef USE_INSTANCING
    mat4 instM = instanceMatrix;
    vec4 wp = modelMatrix * instM * vec4(position, 1.0);
    mat3 inst3 = mat3(instM);
    vec3 sqScale = max(vec3(
      dot(inst3[0], inst3[0]),
      dot(inst3[1], inst3[1]),
      dot(inst3[2], inst3[2])
    ), vec3(1e-6));
    vec3 instNorm = normalize(inst3 * (normal / sqScale));
    vWorldNormal = normalize(mat3(modelMatrix) * instNorm);
    vInstanceSeed = fract(sin(dot(instM[3].xyz, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  #else
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vInstanceSeed = 0.0;
  #endif

  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,wu=`
#include <common>
#include <logdepthbuf_pars_vertex>

uniform float uTime;

varying vec3 vPosObj;
varying vec3 vNormalObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

void main() {
  vUv = uv;
  vec3 n = normalize(normal);
  // Roche-lobe tidal teardrop pull toward +X (L1 Lagrange point)
  float pull = pow(max(n.x, 0.0), 2.3);
  float pinch = 1.0 - 0.14 * pull * (1.0 - max(n.x, 0.0));
  vec3 p = position * vec3(1.0, pinch, pinch);
  p.x += pull * 10500.0 + sin(uTime * 1.4 + n.y * 4.0) * 320.0 * pull;

  vPosObj = p;
  vNormalObj = normalize(vec3(n.x * 0.78, n.y, n.z));
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * vNormalObj);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,Mu=`
#include <common>
#include <logdepthbuf_pars_vertex>

uniform float uTime;

varying vec3 vPosObj;
varying vec3 vNormalObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

void main() {
  vUv = uv;
  float wave = sin(uv.x * 16.0 - uTime * 0.75 + uv.y * 4.0) * (900.0 + uv.x * 4800.0);
  vec3 p = position + normal * wave;
  vPosObj = p;
  vNormalObj = normalize(normal);
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,Su=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform float uTime;

varying vec3 vPosObj;
varying vec3 vNormalObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 dir = normalize(vNormalObj);

  // Slowly boiling 3D super-granulation cells
  vec3 boilCoord = dir * 4.2 + vec3(0.0, uTime * 0.045, uTime * 0.032);
  vec2 cell = exCell3D(boilCoord);
  float warp = exFbm3D(dir * 7.5 - vec3(uTime * 0.06, 0.0, uTime * 0.04));
  float fineCell = exFbm3D(dir * 16.0 + vec3(uTime * 0.09));

  float gran = smoothstep(0.02, 0.42, cell.y + (warp - 0.5) * 0.25);
  float hotSpot = pow(smoothstep(0.25, 0.88, 1.0 - cell.x + (fineCell - 0.5) * 0.35), 1.6);

  vec3 darkLane = vec3(0.42, 0.035, 0.008);
  vec3 crimson = vec3(1.95, 0.24, 0.035);
  vec3 ember = vec3(3.1, 0.88, 0.14);
  vec3 coreGold = vec3(4.2, 2.05, 0.62);

  vec3 col = mix(darkLane, crimson, gran);
  col = mix(col, ember, hotSpot * 0.85);
  col = mix(col, coreGold, pow(hotSpot, 2.4) * 0.65);

  float ndv = max(dot(N, V), 0.0);
  float limbDark = 0.42 + 0.58 * pow(ndv, 0.52);
  float chromoRim = pow(1.0 - ndv, 3.0);
  col = col * limbDark + vec3(2.8, 0.42, 0.06) * chromoRim * 1.15;

  gl_FragColor = vec4(col, 1.0);
}
`,Wr=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform float uTime;
uniform float uCoreRatio;

varying vec3 vNormalObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float ndv = abs(dot(N, V));
  float rPerp = sqrt(max(0.0, 1.0 - ndv * ndv));

  // Smoothly peaks around the core limb and fades softly to 0 at the outer shell edge (rPerp -> 1.0)
  float outsideLimb = smoothstep(uCoreRatio * 0.85, uCoreRatio * 1.02, rPerp);
  float outerFade = pow(clamp(1.0 - (rPerp - uCoreRatio) / max(1.0 - uCoreRatio, 0.05), 0.0, 1.0), 2.2);
  float innerVeil = (1.0 - outsideLimb) * 0.22 * (1.0 - ndv * 0.65);

  vec3 dir = normalize(vNormalObj);
  float plume = exFbm3D(dir * 5.2 - vec3(uTime * 0.08, uTime * 0.05, 0.0));
  float wisps = smoothstep(0.32, 0.78, plume);

  float intensity = (outsideLimb * outerFade * (0.65 + 0.95 * wisps) + innerVeil) * smoothstep(0.0, 0.14, ndv);
  vec3 col = mix(vec3(1.8, 0.22, 0.03), vec3(3.2, 0.92, 0.22), wisps * outerFade);

  gl_FragColor = vec4(col * intensity * 0.95, clamp(intensity, 0.0, 1.0));
}
`,Wn=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform float uTime;

varying vec3 vNormalObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float ndv = max(dot(N, V), 0.0);
  float shimmer = 0.88 + 0.12 * exFbm3D(normalize(vNormalObj) * 8.0 + vec3(uTime * 0.45));
  vec3 core = mix(vec3(0.95, 2.5, 4.8), vec3(4.8, 5.4, 6.5), pow(ndv, 0.45)) * shimmer;
  gl_FragColor = vec4(core, 1.0);
}
`,Or=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uOpacity;
uniform float uSeed;

varying vec3 vNormalObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float ndv = abs(dot(N, V));

  // Hollow glowing planetary-nebula rim: bright shell edge, fades cleanly to 0 at ndv=0
  float limbRing = pow(1.0 - ndv, 1.45) * smoothstep(0.0, 0.24, ndv);
  float interiorWash = 0.16 * ndv;

  vec3 dir = normalize(vNormalObj);
  float lat = asin(clamp(dir.y, -1.0, 1.0));
  float lon = atan(dir.z, dir.x);

  float filA = exFbm3D(dir * 4.4 + vec3(uSeed, uTime * 0.03, -uTime * 0.02));
  float filB = exFbm3D(dir * 9.8 - vec3(uTime * 0.04, uSeed * 1.7, 0.0));
  float ridges = 1.0 - abs(filA * 2.0 - 1.0);
  float shockArc = 0.55 + 0.45 * sin(lat * 6.0 + lon * 2.0 + filB * 5.2 + uTime * 0.18);

  float density = (limbRing * (0.7 + 1.3 * ridges) + interiorWash * ridges) * shockArc;
  vec3 col = mix(uColorA, uColorB, clamp(filB * 1.25 - 0.1, 0.0, 1.0));
  float alpha = clamp(density * uOpacity, 0.0, 1.0);

  gl_FragColor = vec4(col * density * uOpacity * 1.45, alpha);
}
`,Cu=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform float uTime;

varying vec3 vNormalObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 dir = normalize(vNormalObj);

  float polarCap = pow(abs(dir.y), 2.8);
  float magLine = 1.0 - abs(exFbm3D(dir * 9.0 + vec3(0.0, uTime * 0.6, 0.0)) * 2.0 - 1.0);
  float ndv = max(dot(N, V), 0.0);

  vec3 crust = vec3(0.45, 0.22, 1.35) + vec3(0.8, 1.8, 3.2) * pow(magLine, 2.2);
  vec3 pole = vec3(4.5, 5.2, 7.2);
  vec3 col = mix(crust, pole, polarCap);
  col += vec3(0.55, 1.4, 3.2) * pow(1.0 - ndv, 2.5);

  gl_FragColor = vec4(col, 1.0);
}
`,Ur=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform float uTime;
uniform vec3 uColorCore;
uniform vec3 uColorEdge;
uniform float uSpeed;
uniform float uStrength;

varying vec3 vPosObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float edgeFade = pow(abs(dot(N, V)), 1.65);

  // vUv.y runs 0 (narrow tip near star) -> 1 (far space)
  float axial = smoothstep(0.0, 0.05, vUv.y) * pow(clamp(1.0 - vUv.y, 0.0, 1.0), 1.35);
  float pulse = 0.65 + 0.35 * sin(vUv.y * 26.0 - uTime * uSpeed);
  float streaks = exFbm3D(vec3(vUv.x * 12.0, vUv.y * 7.0 - uTime * (uSpeed * 0.22), 1.7));

  float intensity = edgeFade * axial * pulse * (0.55 + 0.9 * streaks) * uStrength;
  vec3 col = mix(uColorEdge, uColorCore, pow(edgeFade, 0.7) * (1.0 - vUv.y * 0.45));

  gl_FragColor = vec4(col * intensity, clamp(intensity, 0.0, 1.0));
}
`,Pu=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float rim = 0.45 + 0.55 * pow(abs(dot(N, V)), 0.75);
  float wave = 0.5 + 0.5 * sin(vUv.x * 22.0 - uTime * 7.5);
  float midFade = sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265);

  vec3 col = mix(vec3(0.45, 0.22, 2.2), vec3(0.45, 2.4, 3.6), pow(wave, 1.8));
  float alpha = rim * (0.28 + 0.72 * midFade) * (0.45 + 0.65 * wave);
  gl_FragColor = vec4(col * alpha * 1.35, clamp(alpha, 0.0, 1.0));
}
`,ku=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform float uTime;

varying vec3 vNormalObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 dir = normalize(vNormalObj);

  vec2 cell = exCell3D(dir * 3.6 + vec3(uTime * 0.05, 0.0, 0.0));
  float turb = exFbm3D(dir * 7.5 - vec3(uTime * 0.08));
  float gran = smoothstep(0.03, 0.44, cell.y + (turb - 0.5) * 0.2);

  // Tidal heating right at the +X L1 Lagrange tip
  float l1Heat = pow(smoothstep(0.35, 0.98, dir.x), 1.8);

  vec3 cool = vec3(0.75, 0.09, 0.015);
  vec3 warm = vec3(2.8, 0.72, 0.11);
  vec3 l1Hot = vec3(4.2, 3.1, 1.45);

  vec3 col = mix(cool, warm, gran);
  col = mix(col, l1Hot, l1Heat * 0.85);

  float ndv = max(dot(N, V), 0.0);
  col *= (0.48 + 0.52 * pow(ndv, 0.5));
  col += vec3(2.6, 0.55, 0.08) * pow(1.0 - ndv, 2.8);

  gl_FragColor = vec4(col, 1.0);
}
`,Au=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float edge = pow(abs(dot(N, V)), 1.15);

  float flow = exFbm3D(vec3(vUv.x * 10.0 - uTime * 3.4, vUv.y * 6.0, uTime * 0.4));
  float streaks = 0.55 + 0.45 * sin(vUv.x * 32.0 - uTime * 8.5 + vUv.y * 6.28318);
  float endFade = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.9, vUv.x);

  // Transition from orange-gold donor plasma to hot cyan-white accretion impact
  vec3 donorCol = vec3(3.4, 1.05, 0.18);
  vec3 impactCol = vec3(1.5, 3.4, 5.2);
  vec3 col = mix(donorCol, impactCol, smoothstep(0.2, 0.92, vUv.x));

  float intensity = edge * endFade * (0.55 + 0.95 * flow * streaks);
  gl_FragColor = vec4(col * intensity * 1.45, clamp(intensity, 0.0, 1.0));
}
`,Hr=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform float uTime;
uniform float uInnerR;
uniform float uOuterR;
uniform vec3 uColorInner;
uniform vec3 uColorMid;
uniform vec3 uColorOuter;
uniform float uSpinSpeed;
uniform float uHotSpotAngle;

varying vec3 vPosObj;
varying vec3 vWorldPos;

void main() {
  #include <logdepthbuf_fragment>

  float r = length(vPosObj.xz);
  if (r < uInnerR || r > uOuterR) discard;

  float u = (r - uInnerR) / max(uOuterR - uInnerR, 1.0);
  float edge = smoothstep(0.0, 0.06, u) * pow(smoothstep(1.0, 0.12, u), 1.25);

  float ang = atan(vPosObj.z, vPosObj.x);
  // Differential Keplerian spiral winding
  float spiralPhase = ang + 14.0 * pow(max(1.0 - u, 0.02), 1.35) - uTime * uSpinSpeed;
  float arms = 0.5 + 0.5 * sin(spiralPhase * 3.0);
  float fineArms = 0.5 + 0.5 * sin(spiralPhase * 8.0 + u * 24.0);

  vec3 nPos = vec3(cos(spiralPhase) * (1.5 + u * 5.0), sin(spiralPhase) * (1.5 + u * 5.0), u * 6.0);
  float turb = exFbm3D(nPos);

  vec3 col = mix(uColorInner, uColorMid, smoothstep(0.05, 0.52, u));
  col = mix(col, uColorOuter, smoothstep(0.45, 0.95, u));

  // Optional L1 stream impact bright spot
  float spot = 0.0;
  if (uHotSpotAngle > -9.0) {
    float dAng = mod(ang - uHotSpotAngle + 3.14159265, 6.2831853) - 3.14159265;
    float dR = (u - 0.72) / 0.18;
    spot = exp(-(dAng * dAng * 8.0 + dR * dR)) * 2.2;
  }

  float density = edge * (0.45 + 0.65 * arms * turb + 0.35 * fineArms) + spot * edge;
  gl_FragColor = vec4(col * density * 1.65 + vec3(2.8, 4.2, 5.5) * spot * edge, clamp(density, 0.0, 1.0));
}
`,Tu=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform float uTime;

varying vec3 vPosObj;
varying vec3 vNormalObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 dir = normalize(vNormalObj);

  // Peeling foil vorticity across the dying core
  float swirl = exFbm3D(dir * 5.5 + vec3(sin(uTime * 0.2), cos(uTime * 0.18), uTime * 0.12));
  float bands = 0.5 + 0.5 * sin(dir.y * 14.0 + swirl * 7.5 - uTime * 0.75);
  float sink = smoothstep(0.32, 0.68, swirl);

  vec3 ultramarine = vec3(0.28, 0.62, 2.8);
  vec3 cyan = vec3(0.35, 2.5, 2.6);
  vec3 gold = vec3(3.6, 2.35, 0.42);
  vec3 col = mix(ultramarine, cyan, bands);
  col = mix(col, gold, pow(sink, 1.5));

  float ndv = max(dot(N, V), 0.0);
  col *= (0.45 + 0.55 * pow(ndv, 0.4));
  col += vec3(0.8, 2.2, 3.2) * pow(1.0 - ndv, 2.5);
  gl_FragColor = vec4(col, 1.0);
}
`,zu=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

void main() {
  #include <logdepthbuf_fragment>

  // Directional impasto brushstroke turbulence flowing outward along vUv.x
  vec3 flow = vec3(vUv.x * 16.0 - uTime * 0.42, vUv.y * 5.5, uTime * 0.08);
  float brushA = exFbm3D(flow);
  float brushB = exFbm3D(flow * 2.4 + vec3(4.2, 1.7, 0.0));
  float eddy = sin(vUv.x * 38.0 - uTime * 1.1 + brushA * 6.5) * 0.5 + 0.5;
  float stroke = smoothstep(0.22, 0.85, brushA * 0.65 + brushB * 0.35);

  // Starry Night palette: cobalt ultramarine -> turquoise -> canary gold -> ivory highlights
  vec3 cobalt = vec3(0.22, 0.48, 2.25);
  vec3 turquoise = vec3(0.24, 2.05, 2.15);
  vec3 canary = vec3(3.25, 2.25, 0.36);
  vec3 ivory = vec3(4.2, 3.85, 2.4);

  vec3 col = mix(cobalt, turquoise, smoothstep(0.2, 0.75, eddy));
  col = mix(col, canary, pow(stroke, 1.35) * (0.45 + 0.55 * (1.0 - vUv.x * 0.55)));
  col = mix(col, ivory, pow(stroke * eddy, 2.6) * 0.85);

  // Soft feathering across ribbon width & ends
  float across = pow(sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265), 1.15);
  float along = smoothstep(0.0, 0.06, vUv.x) * pow(smoothstep(1.0, 0.25, vUv.x), 0.9);
  float alpha = clamp(across * along * (0.38 + 0.72 * stroke), 0.0, 0.95);
  if (alpha < 0.008) discard;

  gl_FragColor = vec4(col * alpha * 1.25, alpha);
}
`,Ru=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;

varying vec3 vPosObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vInstanceSeed;

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNormal);
  vec3 L = normalize(uSunDir);
  vec3 radialOut = normalize(vWorldPos);

  float rockTex = exFbm3D(vPosObj * 4.5 + vec3(vInstanceSeed * 19.0));
  vec3 crustAlbedo = mix(vec3(0.14, 0.13, 0.15), vec3(0.32, 0.26, 0.23), rockTex);
  float ndl = max(dot(N, L), 0.0);
  vec3 litCrust = crustAlbedo * uSunColor * (ndl * 1.35 + 0.08);

  // Planet-facing underside & jagged cracks glow with molten mantle magma
  float underMask = smoothstep(0.28, -0.45, dot(N, radialOut));
  float crackNoise = exFbm3D(vPosObj * 5.2 + vec3(vInstanceSeed * 13.7, uTime * 0.08, 0.0));
  float cracks = smoothstep(0.45, 0.78, 1.0 - abs(crackNoise * 2.0 - 1.0));
  float lavaGlow = clamp(underMask * (0.52 + 0.85 * cracks) + cracks * 0.35, 0.0, 1.35);

  vec3 magmaCol = mix(vec3(2.4, 0.38, 0.04), vec3(4.2, 2.05, 0.45), pow(lavaGlow, 1.6));
  vec3 col = litCrust * (1.0 - underMask * 0.55) + magmaCol * lavaGlow;

  gl_FragColor = vec4(col, 1.0);
}
`,Bu=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

void main() {
  #include <logdepthbuf_fragment>

  float f = exFbm3D(vec3(vUv.x * 14.0 - uTime * 0.35, vUv.y * 5.0, uTime * 0.06));
  float vein = pow(1.0 - abs(f * 2.0 - 1.0), 2.2);
  float edge = pow(sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265), 1.4);
  float ends = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.86, vUv.x);

  vec3 col = mix(vec3(2.2, 0.28, 0.03), vec3(3.9, 1.55, 0.25), vein);
  float alpha = edge * ends * (0.18 + 0.82 * vein);
  gl_FragColor = vec4(col * alpha * 1.2, clamp(alpha, 0.0, 1.0));
}
`,Vr=`
#include <common>
#include <logdepthbuf_pars_vertex>

attribute float aSize;
attribute float aPhase;

uniform float uTime;
uniform float uPixelRatio;

varying float vPulse;

void main() {
  vPulse = 0.65 + 0.35 * sin(uTime * 2.2 + aPhase);
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  float dist = max(-mvPosition.z, 50.0);
  gl_PointSize = clamp((aSize / dist) * 650.0 * uPixelRatio, 1.6, 18.0);
  #include <logdepthbuf_vertex>
}
`,Zr=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform vec3 uColorA;
uniform vec3 uColorB;

varying float vPulse;

void main() {
  #include <logdepthbuf_fragment>
  vec2 c = gl_PointCoord - 0.5;
  float r2 = dot(c, c);
  if (r2 > 0.25) discard;
  float g = exp(-r2 * 16.0);
  vec3 col = mix(uColorA, uColorB, g) * vPulse;
  gl_FragColor = vec4(col * g * 1.4, g * vPulse);
}
`,Fu=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uTwinAxis;
uniform float uTime;

varying vec3 vNormalObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);
  vec3 nObj = normalize(vNormalObj);

  float dunes = exFbm3D(nObj * 4.5 + vec3(uTime * 0.015, 0.0, 0.0));
  float strata = 0.5 + 0.5 * sin(nObj.y * 14.0 + dunes * 4.8);
  vec3 sandA = vec3(0.76, 0.50, 0.26);
  vec3 sandB = vec3(0.95, 0.78, 0.48);
  vec3 rock = vec3(0.34, 0.24, 0.20);
  vec3 albedo = mix(rock, mix(sandA, sandB, strata), smoothstep(0.28, 0.72, dunes));

  // Tidal-heated glowing sand-funnel mouth facing the partner world
  float facing = dot(N, normalize(uTwinAxis));
  float tidal = pow(smoothstep(0.65, 0.99, facing), 1.7);

  float ndl = max(dot(N, L), 0.0);
  float ndv = max(dot(N, V), 0.001);
  float limb = pow(1.0 - ndv, 3.2) * max(dot(N, L) * 0.65 + 0.4, 0.08);

  vec3 col = albedo * uSunColor * (smoothstep(-0.08, 0.85, dot(N, L)) * 1.28 + 0.045);
  col += vec3(0.95, 0.62, 0.28) * limb * 0.95;
  col += vec3(2.8, 1.55, 0.48) * tidal * (0.65 + 0.35 * dunes);

  gl_FragColor = vec4(col, 1.0);
}
`,Du=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float edge = pow(abs(dot(N, V)), 0.9);

  // Helical sand & ionized plasma threads spiraling between twin planets
  float helix = sin(vUv.x * 22.0 + vUv.y * 28.0 - uTime * 3.8);
  float n1 = exFbm3D(vec3(vUv.x * 8.0, vUv.y * 12.0 - uTime * 1.6, uTime * 0.15));
  float n2 = exFbm3D(vec3(vUv.x * 16.0 + 3.1, vUv.y * 20.0 - uTime * 2.5, 1.4));

  float strand = smoothstep(-0.2, 0.85, helix * 0.45 + n1 * 0.75);
  float endFade = smoothstep(0.0, 0.09, vUv.y) * smoothstep(1.0, 0.89, vUv.y);
  // Pinch neck near L1 midpoint (vUv.y ~ 0.5) glows hotter with plasma
  float neckHeat = exp(-pow((vUv.y - 0.5) * 3.4, 2.0));

  vec3 sandCol = vec3(2.45, 1.55, 0.58);
  vec3 plasmaCol = vec3(0.42, 2.25, 3.15);
  vec3 col = mix(sandCol, plasmaCol, neckHeat * (0.45 + 0.55 * n2));

  float alpha = edge * endFade * (0.28 + 0.75 * strand);
  gl_FragColor = vec4(col * alpha * 1.18, clamp(alpha, 0.0, 0.92));
}
`,Iu=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;

varying vec3 vNormalObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNormal);
  vec3 L = normalize(uSunDir);
  vec3 dir = normalize(vNormalObj);

  float crustN = exFbm3D(dir * 5.2);
  float fissureA = 1.0 - abs(exFbm3D(dir * 6.8 + vec3(uTime * 0.02)) * 2.0 - 1.0);
  float fissureB = 1.0 - abs(exFbm3D(dir * 13.5 - vec3(0.0, uTime * 0.03, 0.0)) * 2.0 - 1.0);
  float lava = pow(smoothstep(0.76, 0.97, max(fissureA, fissureB * 0.92)), 1.35);

  vec3 basalt = mix(vec3(0.07, 0.07, 0.09), vec3(0.22, 0.18, 0.20), crustN);
  float ndl = max(dot(N, L), 0.0);
  vec3 lit = basalt * uSunColor * (ndl * 1.2 + 0.035);
  vec3 magma = mix(vec3(2.8, 0.45, 0.04), vec3(4.5, 2.4, 0.65), lava);

  gl_FragColor = vec4(lit + magma * lava * 1.2, 1.0);
}
`,Yr=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform float uTime;
uniform float uMode; // 0 = horizon rift aura shell, 1 = orbital gravitational lensing ring

varying vec3 vNormalObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float ndv = abs(dot(N, V));

  if (uMode < 0.5) {
    // Subsurface gravitational core light bleeding along shattered planetary horizon rifts
    float horizonMask = pow(1.0 - ndv, 2.15) * smoothstep(0.0, 0.14, ndv);
    vec3 dir = normalize(vNormalObj);
    float rifts = 1.0 - abs(exFbm3D(dir * 7.5 + vec3(0.0, uTime * 0.05, 0.0)) * 2.0 - 1.0);
    float fissure = smoothstep(0.45, 0.92, rifts);
    vec3 col = mix(vec3(0.55, 0.18, 2.8), vec3(0.25, 2.1, 3.2), fissure);
    float alpha = horizonMask * (0.28 + 0.95 * fissure);
    gl_FragColor = vec4(col * alpha * 1.35, clamp(alpha, 0.0, 0.95));
  } else {
    float edge = pow(sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265), 1.4);
    float swirl = exFbm3D(vec3(vUv.x * 18.0 - uTime * 0.35, vUv.y * 6.0, uTime * 0.08));
    float arc = smoothstep(0.3, 0.85, swirl);
    vec3 col = mix(vec3(0.75, 0.18, 2.65), vec3(0.28, 2.35, 3.4), arc);
    float alpha = edge * (0.22 + 0.78 * arc);
    gl_FragColor = vec4(col * alpha * 1.15, clamp(alpha, 0.0, 0.9));
  }
}
`,Eu=`
#include <common>
#include <logdepthbuf_pars_fragment>
${We}

uniform float uTime;
uniform float uLayer;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

void main() {
  #include <logdepthbuf_fragment>

  // vUv.x = azimuthal loop around terminator [0..1], vUv.y = radial altitude [0..1]
  float rays = 0.5 + 0.5 * sin(vUv.x * 96.0 + uTime * (1.2 + uLayer * 0.5) + exFbm3D(vec3(vUv.x * 16.0, uTime * 0.18, uLayer)) * 7.5);
  float curtain = exFbm3D(vec3(vUv.x * 22.0 - uTime * 0.22, vUv.y * 3.5, uLayer * 3.7));

  float radialFade = pow(sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265), 1.15);
  float intensity = radialFade * (0.35 + 0.65 * rays) * smoothstep(0.22, 0.82, curtain);

  // Golden twilight base -> electric cyan aurora crest
  vec3 gold = vec3(3.15, 1.85, 0.32);
  vec3 cyan = vec3(0.22, 2.55, 2.95);
  vec3 violet = vec3(0.75, 0.95, 2.85);

  vec3 col = mix(gold, cyan, smoothstep(0.15, 0.72, vUv.y + uLayer * 0.12));
  col = mix(col, violet, smoothstep(0.72, 1.0, vUv.y) * 0.65);

  gl_FragColor = vec4(col * intensity * 1.25, clamp(intensity, 0.0, 0.95));
}
`,Nu=`
#include <common>
#include <logdepthbuf_pars_vertex>

attribute float aSize;
uniform float uPixelRatio;

void main() {
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  gl_PointSize = clamp(aSize * uPixelRatio, 1.0, 3.2);
  #include <logdepthbuf_vertex>
}
`,Lu=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uFade;

void main() {
  #include <logdepthbuf_fragment>
  vec2 c = gl_PointCoord - 0.5;
  float r2 = dot(c, c);
  if (r2 > 0.25) discard;
  float core = exp(-r2 * 36.0);
  float alpha = core * uFade;
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(vec3(0.92, 0.95, 1.0) * core * uFade * 1.5, alpha);
}
`;function Ti(n){let t=0,e=0;for(const u of n)t+=u.attributes.position.count,e+=u.index?u.index.count:u.attributes.position.count;const o=new Float32Array(t*3),a=new Float32Array(t*3),i=new Float32Array(t*2),s=new Uint32Array(e);let r=0,c=0;for(const u of n){const d=u.attributes.position,m=u.attributes.normal,p=u.attributes.uv,h=d.count;if(o.set(d.array,r*3),m&&a.set(m.array,r*3),p&&i.set(p.array,r*2),u.index){const f=u.index.array;for(let v=0;v<f.length;v++)s[c+v]=f[v]+r;c+=f.length}else{for(let f=0;f<h;f++)s[c+f]=r+f;c+=h}r+=h}const l=new oe;return l.setAttribute("position",new Ct(o,3)),l.setAttribute("normal",new Ct(a,3)),l.setAttribute("uv",new Ct(i,2)),l.setIndex(new Ct(s,1)),l}function Gu(){const o=[];for(let i=0;i<2;i++){const s=i*Math.PI,r=2329,c=new Float32Array(r*3),l=new Float32Array(r*2),u=[];let d=0,m=0;for(let f=0;f<=136;f++){const v=f/136,g=s+v*Math.PI*3.45,_=11500+Math.pow(v,1.32)*98e3,x=(4800+v*27e3)*Math.sin(Math.pow(v,.72)*Math.PI*.92+.14),S=Math.sin(v*8.5+s)*(4200+v*10500);for(let b=0;b<=16;b++){const M=b/16,y=(M-.5)*2,w=_+y*x,C=S+y*4200*Math.cos(v*5.2+s);c[d++]=w*Math.cos(g),c[d++]=w*Math.sin(g),c[d++]=C,l[m++]=v,l[m++]=M}}const p=17;for(let f=0;f<136;f++)for(let v=0;v<16;v++){const g=f*p+v,_=g+1,x=(f+1)*p+v,S=x+1;u.push(g,x,_,_,x,S)}const h=new oe;h.setAttribute("position",new Ct(c,3)),h.setAttribute("uv",new Ct(l,2)),h.setIndex(u),h.computeVertexNormals(),o.push(h)}const a=Ti(o);for(const i of o)i.dispose();return a}function Wu(){const n=new Ia(1,1),t=n.attributes.position;for(let e=0;e<t.count;e++){const o=t.getX(e),a=t.getY(e),i=t.getZ(e),s=Math.atan2(i,o),r=.85+.28*Math.sin(s*3+a*2.4)+.16*Math.cos(s*5-o*3.1);let c=a*.42;a>.15?c=.26+(a-.15)*.18:a<-.1&&(c=a*(.68+.36*Math.abs(Math.sin(o*4.7+i*5.3)))),t.setXYZ(e,o*r,c,i*r)}return n.computeVertexNormals(),n}function Ou(n,t,e,o=220){const i=(o+1)*7,s=new Float32Array(i*3),r=new Float32Array(i*2),c=[];let l=0,u=0;for(let p=0;p<=o;p++){const h=p/o,f=h*Math.PI*2,v=Math.sin(f*5)*.55+Math.cos(f*9+.8)*.35+Math.sin(f*14)*.18,g=Math.sin(f*7+.4)*e,_=n+v*e*.45;for(let x=0;x<=6;x++){const S=x/6,b=_+S*t,M=g+(S-.35)*e*(1.2+.5*Math.cos(f*4));s[l++]=b*Math.cos(f),s[l++]=M,s[l++]=b*Math.sin(f),r[u++]=h,r[u++]=S}}const d=7;for(let p=0;p<o;p++)for(let h=0;h<6;h++){const f=p*d+h,v=f+1,g=(p+1)*d+h,_=g+1;c.push(f,g,v,v,g,_)}const m=new oe;return m.setAttribute("position",new Ct(s,3)),m.setAttribute("uv",new Ct(r,2)),m.setIndex(c),m.computeVertexNormals(),m}function jr(n,t,e,o=64,a=40){const i=(a+1)*(o+1),s=new Float32Array(i*3),r=new Float32Array(i*2),c=[];let l=0,u=0;for(let p=0;p<=a;p++){const h=p/a,f=(h-.5)*2,v=e+(t-e)*Math.pow(Math.abs(f),1.85),g=h*n;for(let _=0;_<=o;_++){const x=_/o,S=x*Math.PI*2;s[l++]=v*Math.cos(S),s[l++]=g,s[l++]=v*Math.sin(S),r[u++]=x,r[u++]=h}}const d=o+1;for(let p=0;p<a;p++)for(let h=0;h<o;h++){const f=p*d+h,v=f+1,g=(p+1)*d+h,_=g+1;c.push(f,g,v,v,g,_)}const m=new oe;return m.setAttribute("position",new Ct(s,3)),m.setAttribute("uv",new Ct(r,2)),m.setIndex(c),m.computeVertexNormals(),m}function On(n,t,e,o,a=96){const i=(a+1)*2,s=new Float32Array(i*3),r=new Float32Array(i*2),c=[];let l=0,u=0;for(let m=0;m<=a;m++){const p=m/a,h=e+(o-e)*p,f=Math.cos(h),v=Math.sin(h),g=Math.sin(p*Math.PI*5)*t*.35;s[l++]=(n-t+g)*f,s[l++]=Math.sin(p*Math.PI*3)*t*.2,s[l++]=(n-t+g)*v,r[u++]=p,r[u++]=0,s[l++]=(n+t+g)*f,s[l++]=Math.sin(p*Math.PI*3)*t*.2,s[l++]=(n+t+g)*v,r[u++]=p,r[u++]=1}for(let m=0;m<a;m++){const p=m*2,h=p+1,f=p+2,v=p+3;c.push(p,f,h,h,f,v)}const d=new oe;return d.setAttribute("position",new Ct(s,3)),d.setAttribute("uv",new Ct(r,2)),d.setIndex(c),d.computeVertexNormals(),d}class Uu{constructor(t){this.scene=t,this.group=new Mt,this.group.name="ExoticSkyBodiesGroup",this.scene&&this.scene.add(this.group),this.starType="standard",this.worldType="standard",this.starGroup=null,this.worldGroup=null,this._disposables=[],this._timeUniforms=[],this._sunUniforms=[],this._animables=[],this._sunDir=new z(.5,.4,-.76).normalize(),this._forwardScratch=new z,this._rightScratch=new z,this._upScratch=new z,this._basisMat=new zt}_track(t){return t&&this._disposables.push(t),t}_makeMat(t){var o,a;const e=new It({toneMapped:!1,...t});return(o=e.uniforms)!=null&&o.uTime&&this._timeUniforms.push(e.uniforms.uTime),(a=e.uniforms)!=null&&a.uSunDir&&this._sunUniforms.push(e.uniforms.uSunDir),this._track(e)}_clear(){for(const t of this._disposables)t&&typeof t.dispose=="function"&&t.dispose();for(this._disposables.length=0,this._timeUniforms.length=0,this._sunUniforms.length=0,this._animables.length=0;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.starGroup=null,this.worldGroup=null}loadSystem(t){var r,c,l,u;this._clear(),this.scene&&!this.group.parent&&this.scene.add(this.group),this.starType=((r=t==null?void 0:t.starConfig)==null?void 0:r.exoticStarType)||"standard",this.worldType=(t==null?void 0:t.exoticWorldType)||"standard";const e=(t==null?void 0:t.seed)||"YG-4092",o=Vo(`${e}:exoticSky`),a=Number((t==null?void 0:t.planetRadius)??((c=t==null?void 0:t.terrain)==null?void 0:c.planetRadius)??4600),i=((l=t==null?void 0:t.starConfig)==null?void 0:l.sunColor)??((u=t==null?void 0:t.palette)==null?void 0:u.sunColor)??16768926,s=new ot(i);this.starType!=="standard"&&(this.starGroup=new Mt,this.starGroup.name=`ExoticStar_${this.starType}`,this.group.add(this.starGroup),this._buildExoticStar(this.starType,o)),this.worldType!=="standard"&&(this.worldGroup=new Mt,this.worldGroup.name=`ExoticWorld_${this.worldType}`,this.group.add(this.worldGroup),this._buildExoticWorld(this.worldType,a,s,o))}_buildExoticStar(t,e){switch(t){case"red_giant":this._buildRedGiant();break;case"white_dwarf_nebula":this._buildWhiteDwarfNebula();break;case"pulsar_magnetar":this._buildPulsarMagnetar();break;case"roche_vampire_binary":this._buildRocheVampireBinary();break;case"foil_collapsing_star":this._buildFoilCollapsingStar();break;case"quasar_whitehole":this._buildQuasarWhitehole();break}}_buildRedGiant(){const t=this._track(new ne(38e3,96,64)),e=this._makeMat({name:"ExoticRedGiantCore",uniforms:{uTime:{value:0}},vertexShader:ge,fragmentShader:Su}),o=new Pt(t,e);o.frustumCulled=!1,o.renderOrder=3,this.starGroup.add(o);const a=this._track(new ne(56e3,64,48)),i=this._makeMat({name:"ExoticRedGiantCorona",uniforms:{uTime:{value:0},uCoreRatio:{value:38e3/56e3}},vertexShader:ge,fragmentShader:Wr,transparent:!0,blending:Dt,depthWrite:!1,side:ea}),s=new Pt(a,i);s.frustumCulled=!1,s.renderOrder=4,this.starGroup.add(s);const r=this._track(new ne(76e3,48,32)),c=this._makeMat({name:"ExoticRedGiantOuterHalo",uniforms:{uTime:{value:0},uCoreRatio:{value:38e3/76e3}},vertexShader:ge,fragmentShader:Wr,transparent:!0,blending:Dt,depthWrite:!1,side:ea}),l=new Pt(r,c);l.frustumCulled=!1,l.renderOrder=5,this.starGroup.add(l),this._animables.push(u=>{o.rotation.y=u*.015,s.rotation.y=-u*.01})}_buildWhiteDwarfNebula(){const t=this._track(new ne(4200,48,32)),e=this._makeMat({name:"ExoticWhiteDwarfCore",uniforms:{uTime:{value:0}},vertexShader:ge,fragmentShader:Wn}),o=new Pt(t,e);o.frustumCulled=!1,o.renderOrder=3,this.starGroup.add(o);const a=new Mt;a.rotation.set(.52,.25,-.35),this.starGroup.add(a);const i=[{r:24e3,scale:[1,1.18,.92],colA:[.12,2.25,2.85],colB:[.32,2.75,1.65],op:.95,seed:1.3,tilt:[0,0,0]},{r:34500,scale:[1.14,.9,1.06],colA:[2.55,.28,1.45],colB:[2.85,.92,.35],op:.78,seed:4.7,tilt:[.38,-.25,.2]},{r:46e3,scale:[1.04,1.08,1],colA:[.55,.35,2.45],colB:[.22,1.65,2.65],op:.56,seed:8.9,tilt:[-.28,.42,-.15]}],s=[];for(const r of i){const c=this._track(new ne(r.r,64,48)),l=this._makeMat({name:"ExoticPlanetaryNebulaShell",uniforms:{uTime:{value:0},uColorA:{value:new z(...r.colA)},uColorB:{value:new z(...r.colB)},uOpacity:{value:r.op},uSeed:{value:r.seed}},vertexShader:ge,fragmentShader:Or,transparent:!0,blending:Dt,depthWrite:!1,side:Tt}),u=new Pt(c,l);u.scale.set(...r.scale),u.rotation.set(...r.tilt),u.frustumCulled=!1,u.renderOrder=4,a.add(u),s.push(u)}this._animables.push(r=>{a.rotation.y=.25+r*.012,s[0]&&(s[0].rotation.z=r*.018),s[1]&&(s[1].rotation.z=.2-r*.014)})}_buildPulsarMagnetar(){const t=new Mt;t.rotation.set(.42,0,-.24),this.starGroup.add(t);const e=new Mt;t.add(e);const o=new Mt;o.rotation.set(.55,0,.18),e.add(o);const a=this._track(new ne(3500,48,32)),i=this._makeMat({name:"ExoticPulsarCore",uniforms:{uTime:{value:0}},vertexShader:ge,fragmentShader:Cu}),s=new Pt(a,i);s.frustumCulled=!1,s.renderOrder=3,o.add(s);const r=14e4,c=this._track(new bo(12500,950,r,36,16,!0));c.translate(0,r*.5+2800,0);const l=this._makeMat({name:"ExoticPulsarBeam",uniforms:{uTime:{value:0},uColorCore:{value:new z(2.8,4.4,6.2)},uColorEdge:{value:new z(.55,.28,2.8)},uSpeed:{value:14},uStrength:{value:1.4}},vertexShader:ge,fragmentShader:Ur,transparent:!0,blending:Dt,depthWrite:!1,side:Tt}),u=new Pt(c,l);u.frustumCulled=!1,u.renderOrder=4,o.add(u);const d=new Pt(c,l);d.rotation.x=Math.PI,d.frustumCulled=!1,d.renderOrder=4,o.add(d);const m=[],p=[{rMax:44e3,count:8,tube:290},{rMax:7e4,count:6,tube:360}];for(const g of p)for(let _=0;_<g.count;_++){const x=_/g.count*Math.PI*2+(g.rMax>5e4?.25:0),S=Math.cos(x),b=Math.sin(x),M=[],y=28,w=.24,C=Math.PI-.24;for(let k=0;k<=y;k++){const A=w+(C-w)*(k/y),R=Math.sin(A),F=g.rMax*R*R;M.push(new z(F*R*S,F*Math.cos(A),F*R*b))}const P=new xo(M);m.push(new Ss(P,36,g.tube,8,!1))}const h=this._track(Ti(m));for(const g of m)g.dispose();const f=this._makeMat({name:"ExoticPulsarDipoleArcs",uniforms:{uTime:{value:0}},vertexShader:ge,fragmentShader:Pu,transparent:!0,blending:Dt,depthWrite:!1,side:Tt}),v=new Pt(h,f);v.frustumCulled=!1,v.renderOrder=4,o.add(v),this._animables.push(g=>{e.rotation.y=g*2.8})}_buildRocheVampireBinary(){const t=new Mt;t.rotation.set(.44,0,-.14),this.starGroup.add(t);const e=this._track(new ne(24e3,72,48)),o=this._makeMat({name:"ExoticRocheDonorStar",uniforms:{uTime:{value:0}},vertexShader:wu,fragmentShader:ku}),a=new Pt(e,o);a.position.set(-32e3,0,0),a.frustumCulled=!1,a.renderOrder=3,t.add(a);const i=this._track(new ne(4600,48,32)),s=this._makeMat({name:"ExoticRocheCompanionStar",uniforms:{uTime:{value:0}},vertexShader:ge,fragmentShader:Wn}),r=new Pt(i,s);r.position.set(44e3,0,0),r.frustumCulled=!1,r.renderOrder=3,t.add(r);const c=this._track(new Io(5600,29e3,128,6));c.rotateX(-Math.PI/2);const l=this._makeMat({name:"ExoticRocheAccretionDisk",uniforms:{uTime:{value:0},uInnerR:{value:5600},uOuterR:{value:29e3},uColorInner:{value:new z(2.8,4.2,5.8)},uColorMid:{value:new z(.45,1.95,3.6)},uColorOuter:{value:new z(2.5,.78,.22)},uSpinSpeed:{value:2.1},uHotSpotAngle:{value:2.35}},vertexShader:ge,fragmentShader:Hr,transparent:!0,blending:Dt,depthWrite:!1,side:Tt}),u=new Pt(c,l);u.position.copy(r.position),u.frustumCulled=!1,u.renderOrder=4,t.add(u);const d=new xo([new z(-9e3,0,0),new z(2500,600,2400),new z(14500,900,8200),new z(23500,400,13e3),new z(32500,0,11500)]),m=this._track(new Ss(d,64,1550,14,!1)),p=this._track(new Ss(d,64,3400,14,!1)),h=this._makeMat({name:"ExoticRocheL1Stream",uniforms:{uTime:{value:0}},vertexShader:ge,fragmentShader:Au,transparent:!0,blending:Dt,depthWrite:!1,side:Tt}),f=new Pt(m,h);f.frustumCulled=!1,f.renderOrder=4,t.add(f);const v=new Pt(p,h);v.frustumCulled=!1,v.renderOrder=5,t.add(v),this._animables.push(g=>{t.rotation.y=Math.sin(g*.08)*.22})}_buildFoilCollapsingStar(){const t=new Mt;t.rotation.set(.36,-.18,.12),this.starGroup.add(t);const e=this._track(new ne(12500,64,48)),o=this._makeMat({name:"ExoticFoilCollapsingCore",uniforms:{uTime:{value:0}},vertexShader:ge,fragmentShader:Tu}),a=new Pt(e,o);a.frustumCulled=!1,a.renderOrder=3,t.add(a);const i=this._track(Gu()),s=this._makeMat({name:"ExoticVanGoghSpiralSheet",uniforms:{uTime:{value:0}},vertexShader:Mu,fragmentShader:zu,transparent:!0,blending:Dt,depthWrite:!1,side:Tt}),r=new Pt(i,s);r.frustumCulled=!1,r.renderOrder=4,t.add(r),this._animables.push(c=>{r.rotation.z=c*.035,a.rotation.y=c*.08})}_buildQuasarWhitehole(){const t=new Mt;t.rotation.set(.42,0,-.26),this.starGroup.add(t);const e=this._track(new ne(7600,64,48)),o=this._makeMat({name:"ExoticQuasarCore",uniforms:{uTime:{value:0}},vertexShader:ge,fragmentShader:Wn}),a=new Pt(e,o);a.frustumCulled=!1,a.renderOrder=3,t.add(a);const i=this._track(new ne(16500,48,32)),s=this._makeMat({name:"ExoticQuasarHalo",uniforms:{uTime:{value:0},uColorA:{value:new z(1.6,3.4,4.8)},uColorB:{value:new z(2.8,1.8,4.2)},uOpacity:{value:.9},uSeed:{value:2.1}},vertexShader:ge,fragmentShader:Or,transparent:!0,blending:Dt,depthWrite:!1,side:Tt}),r=new Pt(i,s);r.frustumCulled=!1,r.renderOrder=4,t.add(r);const c=this._track(new Io(8400,62e3,144,10));c.rotateX(-Math.PI/2);const l=this._makeMat({name:"ExoticQuasarAccretionDisk",uniforms:{uTime:{value:0},uInnerR:{value:8400},uOuterR:{value:62e3},uColorInner:{value:new z(4.5,3.4,1.35)},uColorMid:{value:new z(3.1,.65,2.25)},uColorOuter:{value:new z(.95,.25,2.65)},uSpinSpeed:{value:2.6},uHotSpotAngle:{value:-10}},vertexShader:ge,fragmentShader:Hr,transparent:!0,blending:Dt,depthWrite:!1,side:Tt}),u=new Pt(c,l);u.frustumCulled=!1,u.renderOrder=4,t.add(u);const d=16e4,m=this._track(new bo(16500,1400,d,36,18,!0));m.translate(0,d*.5+5200,0);const p=this._makeMat({name:"ExoticQuasarPolarJet",uniforms:{uTime:{value:0},uColorCore:{value:new z(3.4,5,6.5)},uColorEdge:{value:new z(1.4,.38,3.2)},uSpeed:{value:16},uStrength:{value:1.55}},vertexShader:ge,fragmentShader:Ur,transparent:!0,blending:Dt,depthWrite:!1,side:Tt}),h=new Pt(m,p);h.frustumCulled=!1,h.renderOrder=5,t.add(h);const f=new Pt(m,p);f.rotation.x=Math.PI,f.frustumCulled=!1,f.renderOrder=5,t.add(f),this._animables.push(v=>{u.rotation.y=v*.14,h.rotation.y=v*.4,f.rotation.y=-v*.4})}_buildExoticWorld(t,e,o,a){switch(t){case"shattered_roche_planet":this._buildShatteredRochePlanet(e,o,a);break;case"hourglass_twins":this._buildHourglassTwins(e,o);break;case"brittle_blackhole_core":this._buildBrittleBlackholeCore(e,o);break;case"eyeball_planet":this._buildEyeballPlanet(e);break;case"grey_star_void":this._buildGreyStarVoid(a);break}}_buildShatteredRochePlanet(t,e,o){const a=new Mt;a.rotation.set(.38,.25,-.22),this.worldGroup.add(a);const i=220,s=this._track(Wu()),r=this._makeMat({name:"ExoticRocheCrustIslands",uniforms:{uSunDir:{value:this._sunDir.clone()},uSunColor:{value:e.clone()},uTime:{value:0}},vertexShader:ge,fragmentShader:Ru}),c=new za(s,r,i);c.frustumCulled=!1,c.renderOrder=2;const l=new m0,u=new z;for(let M=0;M<i;M++){const y=M/i,w=M<145?-.35+y/.66*Math.PI*1.45+(o()-.5)*.18:o()*Math.PI*2,C=t*(1.18+Math.pow(o(),.9)*.77),P=(o()-.5)*t*(.14+.16*(C/t-1.18));l.position.set(Math.cos(w)*C,P,Math.sin(w)*C),u.copy(l.position).normalize(),l.quaternion.setFromUnitVectors(Zs,u),l.rotateY(o()*Math.PI*2);const k=t*(.028+Math.pow(o(),1.8)*.068),A=k*(.45+o()*.55);l.scale.set(k,A,k*(.72+o()*.55)),l.updateMatrix(),c.setMatrixAt(M,l.matrix)}c.instanceMatrix.needsUpdate=!0,a.add(c);const d=1400,m=new Float32Array(d*3),p=new Float32Array(d),h=new Float32Array(d);for(let M=0;M<d;M++){const y=o()*Math.PI*2,w=t*(1.16+o()*.82),C=(o()-.5)*t*.24;m[M*3]=Math.cos(y)*w,m[M*3+1]=C,m[M*3+2]=Math.sin(y)*w,p[M]=14+o()*44,h[M]=o()*Math.PI*2}const f=this._track(new oe);f.setAttribute("position",new Ct(m,3)),f.setAttribute("aSize",new Ct(p,1)),f.setAttribute("aPhase",new Ct(h,1));const v=this._makeMat({name:"ExoticRocheEmberClouds",uniforms:{uTime:{value:0},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1},uColorA:{value:new z(2.4,.35,.04)},uColorB:{value:new z(4,1.85,.38)}},vertexShader:Vr,fragmentShader:Zr,transparent:!0,blending:Dt,depthWrite:!1}),g=new Cs(f,v);g.frustumCulled=!1,g.renderOrder=3,a.add(g);const _=[On(t*1.21,t*.042,-.4,Math.PI*1.15),On(t*1.36,t*.055,.3,Math.PI*1.65),On(t*1.56,t*.048,-.9,Math.PI*.85)],x=this._track(Ti(_));for(const M of _)M.dispose();const S=this._makeMat({name:"ExoticRocheMagmaHaloArcs",uniforms:{uTime:{value:0}},vertexShader:ge,fragmentShader:Bu,transparent:!0,blending:Dt,depthWrite:!1,side:Tt}),b=new Pt(x,S);b.frustumCulled=!1,b.renderOrder=3,a.add(b),this._animables.push(M=>{a.rotation.y=.25+M*.012})}_buildHourglassTwins(t,e){const o=new z(.42,.78,-.46).normalize(),a=t*3.6,i=t*.78,s=o.clone().multiplyScalar(a),r=this._track(new ne(i,72,48)),c=this._makeMat({name:"ExoticHourglassSisterPlanet",uniforms:{uSunDir:{value:this._sunDir.clone()},uSunColor:{value:e.clone()},uTwinAxis:{value:o.clone().negate()},uTime:{value:0}},vertexShader:ge,fragmentShader:Fu}),l=new Pt(r,c);l.position.copy(s),l.frustumCulled=!1,l.renderOrder=2,this.worldGroup.add(l);const u=t*.94,m=a-i*.94-u,p=new Mt;p.position.copy(o).multiplyScalar(u),p.quaternion.setFromUnitVectors(Zs,o),this.worldGroup.add(p);const h=this._track(jr(m,t*.44,t*.13)),f=this._track(jr(m,t*.22,t*.065)),v=this._makeMat({name:"ExoticHourglassVortexBridge",uniforms:{uTime:{value:0}},vertexShader:ge,fragmentShader:Du,transparent:!0,blending:Dt,depthWrite:!1,side:Tt}),g=new Pt(h,v);g.frustumCulled=!1,g.renderOrder=3,p.add(g);const _=new Pt(f,v);_.frustumCulled=!1,_.renderOrder=4,p.add(_);const x=900,S=new Float32Array(x*3),b=new Float32Array(x),M=new Float32Array(x),y=Vo("hourglass:bridge");for(let k=0;k<x;k++){const A=y(),R=(A-.5)*2,F=(t*.06+t*.28*Math.pow(Math.abs(R),1.8))*(.3+y()*.7),I=y()*Math.PI*2;S[k*3]=Math.cos(I)*F,S[k*3+1]=A*m,S[k*3+2]=Math.sin(I)*F,b[k]=12+y()*32,M[k]=y()*Math.PI*2}const w=this._track(new oe);w.setAttribute("position",new Ct(S,3)),w.setAttribute("aSize",new Ct(b,1)),w.setAttribute("aPhase",new Ct(M,1));const C=this._makeMat({name:"ExoticHourglassSandParticles",uniforms:{uTime:{value:0},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1},uColorA:{value:new z(2.5,1.55,.52)},uColorB:{value:new z(.45,2.4,3.2)}},vertexShader:Vr,fragmentShader:Zr,transparent:!0,blending:Dt,depthWrite:!1}),P=new Cs(w,C);P.frustumCulled=!1,P.renderOrder=4,p.add(P),this._animables.push(k=>{P.rotation.y=k*.28})}_buildBrittleBlackholeCore(t,e){const o=t*2.6,a=t*.24,i=this._track(new ne(a,64,48)),s=this._makeMat({name:"ExoticVolcanicLanternMoon",uniforms:{uSunDir:{value:this._sunDir.clone()},uSunColor:{value:e.clone()},uTime:{value:0}},vertexShader:ge,fragmentShader:Iu}),r=new Pt(i,s);r.frustumCulled=!1,r.renderOrder=2,this.worldGroup.add(r);const c=this._track(new ne(t*1.028,64,48)),l=this._makeMat({name:"ExoticBrittleHorizonRifts",uniforms:{uTime:{value:0},uMode:{value:0}},vertexShader:ge,fragmentShader:Yr,transparent:!0,blending:Dt,depthWrite:!1,side:Tt}),u=new Pt(c,l);u.frustumCulled=!1,u.renderOrder=3,this.worldGroup.add(u);const d=this._track(new Io(t*1.03,t*1.24,128,2));d.rotateX(-Math.PI/2);const m=this._makeMat({name:"ExoticBrittleLensingRing",uniforms:{uTime:{value:0},uMode:{value:1}},vertexShader:ge,fragmentShader:Yr,transparent:!0,blending:Dt,depthWrite:!1,side:Tt}),p=new Pt(d,m);p.rotation.set(.32,0,-.22),p.frustumCulled=!1,p.renderOrder=3,this.worldGroup.add(p);const h=new Pt(d,m);h.rotation.set(-.48,.85,.34),h.frustumCulled=!1,h.renderOrder=3,this.worldGroup.add(h),this._animables.push(f=>{const v=.55+f*.032,g=.42+Math.sin(v*1)*.28,_=Math.cos(g);r.position.set(_*Math.sin(v)*o,Math.sin(g)*o,-_*Math.cos(v)*o),r.rotation.y=f*.05,p.rotation.y=f*.04,h.rotation.y=.85-f*.03})}_buildEyeballPlanet(t){const e=new Mt;this.worldGroup.add(e);const o=[{r:t*1.024,h:t*.075,amp:t*.026,idx:0},{r:t*1.034,h:t*.105,amp:t*.034,idx:1}];for(const a of o){const i=this._track(Ou(a.r,a.h,a.amp)),s=this._makeMat({name:"ExoticEyeballTerminatorAurora",uniforms:{uTime:{value:0},uLayer:{value:a.idx}},vertexShader:ge,fragmentShader:Eu,transparent:!0,blending:Dt,depthWrite:!1,side:Tt}),r=new Pt(i,s);r.frustumCulled=!1,r.renderOrder=3,e.add(r)}this._animables.push(()=>{e.quaternion.setFromUnitVectors(Zs,this._sunDir)})}_buildGreyStarVoid(t){const o=new Float32Array(2700),a=new Float32Array(900),i=12e5;for(let u=0;u<900;u++){const d=t()*2-1,m=t()*Math.PI*2,p=Math.sqrt(Math.max(0,1-d*d));o[u*3]=p*Math.cos(m)*i,o[u*3+1]=d*i,o[u*3+2]=p*Math.sin(m)*i,a[u]=1.1+Math.pow(t(),2.6)*1.9}const s=this._track(new oe);s.setAttribute("position",new Ct(o,3)),s.setAttribute("aSize",new Ct(a,1));const r={value:1},c=this._makeMat({name:"ExoticGreyStarVoidEnhancer",uniforms:{uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1},uFade:r},vertexShader:Nu,fragmentShader:Lu,transparent:!0,blending:Dt,depthWrite:!1}),l=new Cs(s,c);l.frustumCulled=!1,l.renderOrder=-1,this.worldGroup.add(l),this._animables.push((u,d,m)=>{r.value=.35+.65*d,m&&l.position.copy(m)})}update(t,e,o=1,a=null){const i=(Number(t||0)%3600+3600)%3600,s=Math.max(0,Math.min(1,Number(o??1)));e&&e.lengthSq()>1e-6&&this._sunDir.copy(e).normalize();for(const r of this._timeUniforms)r.value=i;for(const r of this._sunUniforms)r.value.copy(this._sunDir);if(this.starGroup){a?this.starGroup.position.copy(a):this.starGroup.position.set(0,0,0),this.starGroup.position.addScaledVector(this._sunDir,xu),this._forwardScratch.copy(this._sunDir).negate();const r=Math.abs(this._forwardScratch.y)<.94?Zs:_u;this._rightScratch.crossVectors(r,this._forwardScratch).normalize(),this._upScratch.crossVectors(this._forwardScratch,this._rightScratch).normalize(),this._basisMat.makeBasis(this._rightScratch,this._upScratch,this._forwardScratch),this.starGroup.quaternion.setFromRotationMatrix(this._basisMat)}for(const r of this._animables)r(i,s,a)}dispose(){this._clear(),this.scene&&this.group&&this.scene.remove(this.group)}}const zi=512,Ri=256,Qi=.56,dc=Math.sin(Qi)*.45,hc=Math.cos(Qi),mc=Math.sin(Qi)*.89,Ki=Math.hypot(dc,hc,mc),fc=dc/Ki,pc=hc/Ki,vc=mc/Ki,Hu=[fc,pc,vc];function qr(n,t,e){let o=0,a=.5,i=1;for(let s=0;s<4;s++){const r=n*i+e*1.37,c=t*i-e*.91,l=Math.sin(r*1.7+Math.cos(c*2.1))*Math.cos(c*1.9-Math.sin(r*1.3));o+=a*(.5+.5*l),i*=2.07,a*=.5}return o}function gc(n,t){const e=zi,o=Ri,a=new Uint8ClampedArray(e*o*4);let i=0;for(let s=0;s<o;s++){const c=(.5-(s+.5)/o)*Math.PI,l=Math.cos(c),u=Math.sin(c);for(let d=0;d<e;d++){const p=(d+.5)/e*Math.PI*2,h=l*Math.cos(p),f=u,v=l*Math.sin(p),g=h*fc+f*pc+v*vc,_=Math.exp(-g*g*26),x=Math.exp(-g*g*5.2),S=Math.pow(Math.max(0,.5+.5*(h*.72+v*.69)),3.2),b=qr(h*2.4+v*1.9,f*2.7+v*1.3,n),M=qr(h*5.6-f*4.1,v*5.2+h*2.1,t),w=1-Math.exp(-Math.pow((g+(M-.5)*.08)*18,2))*(.48+.35*b),C=_*(.38+.95*b)*w,P=x*Math.max(0,M-.32)*.55,k=Math.min(255,Math.round((2+32*C+58*C*S+26*P)*1)),A=Math.min(255,Math.round((3+38*C+44*C*S+34*P)*1)),R=Math.min(255,Math.round((7+62*C+34*C*S+58*P)*1));a[i++]=k,a[i++]=A,a[i++]=R,a[i++]=255}}return a}typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&(self.onmessage=({data:{seed:n,s1:t,s2:e}})=>{const o=gc(t,e);self.postMessage({seed:n,pixels:o},[o.buffer])});const La=6e3,Un=15e5,Bi=75e3,Ba=102e3,Ds=158e3,Ji=`
float sbHash31(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}

float sbNoise3D(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = sbHash31(i + vec3(0.0, 0.0, 0.0));
  float n100 = sbHash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = sbHash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = sbHash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = sbHash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = sbHash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = sbHash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = sbHash31(i + vec3(1.0, 1.0, 1.0));
  float nx00 = mix(n000, n100, f.x);
  float nx10 = mix(n010, n110, f.x);
  float nx01 = mix(n001, n101, f.x);
  float nx11 = mix(n011, n111, f.x);
  return mix(mix(nx00, nx10, f.y), mix(nx01, nx11, f.y), f.z);
}

float sbFbm3D(vec3 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    sum += amp * sbNoise3D(p);
    p = p * 2.04 + vec3(13.7, 29.1, 7.3);
    amp *= 0.5;
  }
  return sum;
}
`,Vu=`
#include <common>
#include <logdepthbuf_pars_vertex>

attribute float aSize;
attribute float aPhase;
attribute vec3 aColor;

uniform float uTime;
uniform float uPixelRatio;

varying vec3 vColor;
varying float vTwinkle;

void main() {
  vColor = aColor;
  vTwinkle = 0.82 + 0.18 * sin(uTime * 1.6 + aPhase);
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  gl_PointSize = clamp(aSize * vTwinkle * uPixelRatio, 1.2, 6.2);
  #include <logdepthbuf_vertex>
}
`,Zu=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uFade;

varying vec3 vColor;
varying float vTwinkle;

void main() {
  #include <logdepthbuf_fragment>
  vec2 c = gl_PointCoord - 0.5;
  float r2 = dot(c, c);
  if (r2 > 0.25) discard;

  float halo = exp(-r2 * 12.0);
  float core = exp(-r2 * 42.0) * 1.35;
  float alpha = (halo + core) * uFade;
  if (alpha < 0.002) discard;

  gl_FragColor = vec4(vColor * (halo + core) * vTwinkle * uFade * 1.45, alpha);
}
`,Hn=`
#include <common>
#include <logdepthbuf_pars_vertex>

varying vec3 vPosObj;
varying vec3 vNormalObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  vPosObj = position;
  vNormalObj = normalize(normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,Yu=`
#include <common>
#include <logdepthbuf_pars_fragment>

${Ji}

uniform vec3 uSunDir;
uniform vec3 uSunDirLocal;
uniform vec3 uSunColor;
uniform float uTime;
uniform vec3 uBandTintA;
uniform vec3 uBandTintB;
uniform vec3 uBandTintC;
uniform vec2 uStormCenter;

varying vec3 vPosObj;
varying vec3 vNormalObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

float ringOpticalDensity(float r) {
  if (r < ${Ba.toFixed(1)} || r > ${Ds.toFixed(1)}) return 0.0;
  float u = (r - ${Ba.toFixed(1)}) / ${(Ds-Ba).toFixed(1)};
  float edge = smoothstep(0.0, 0.04, u) * smoothstep(1.0, 0.94, u);
  float cassini = 1.0 - exp(-pow((u - 0.48) * 26.0, 2.0)) * 0.94;
  float encke = 1.0 - exp(-pow((u - 0.85) * 52.0, 2.0)) * 0.82;
  float ringlets = 0.55 + 0.25 * sin(u * 190.0) + 0.14 * sin(u * 460.0 + 1.3) + 0.08 * sin(u * 920.0);
  return clamp(edge * cassini * encke * ringlets, 0.0, 1.0);
}

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);

  vec3 nObj = normalize(vNormalObj);
  float lat = asin(clamp(nObj.y, -1.0, 1.0));
  float lon = atan(nObj.z, nObj.x);

  // Differential zonal wind shear
  float shear = sin(lat * 11.0) * 0.32 + cos(lat * 5.0) * 0.18;
  float animLon = lon + shear * uTime * 0.0028;
  vec3 flowPos = vec3(cos(lat) * cos(animLon), sin(lat), cos(lat) * sin(animLon)) * 3.8;
  float warp = sbFbm3D(flowPos + vec3(0.0, lat * 2.5, 0.0));
  float bandLat = lat + (warp - 0.5) * 0.16;

  float b1 = sin(bandLat * 18.0 + warp * 2.4) * 0.5 + 0.5;
  float b2 = sin(bandLat * 39.0 - warp * 3.1) * 0.5 + 0.5;
  float polarHaze = smoothstep(0.55, 1.32, abs(lat));

  vec3 albedo = mix(uBandTintA, uBandTintB, smoothstep(0.22, 0.78, b1));
  albedo = mix(albedo, uBandTintC, smoothstep(0.45, 0.92, b2) * 0.48);
  albedo = mix(albedo, vec3(0.48, 0.54, 0.62), polarHaze * 0.65);

  // Great Oval Storm
  float dLon = mod(lon - uStormCenter.x + 3.14159265, 6.2831853) - 3.14159265;
  float dLat = lat - uStormCenter.y;
  float stormR = length(vec2(dLon / 0.24, dLat / 0.11));
  if (stormR < 1.35) {
    float angle = atan(dLat, dLon) + (1.35 - stormR) * 4.5 - uTime * 0.06;
    float swirl = 0.5 + 0.5 * sin(angle * 3.0 + stormR * 8.0);
    float mask = smoothstep(1.35, 0.25, stormR);
    vec3 stormCol = mix(vec3(0.86, 0.34, 0.18), vec3(0.98, 0.78, 0.54), swirl * 0.65 + (1.0 - stormR) * 0.35);
    albedo = mix(albedo, stormCol, mask * 0.88);
  }

  // Ring shadow cast onto gas giant
  float ringShadow = 1.0;
  vec3 lSun = normalize(uSunDirLocal);
  if (abs(lSun.y) > 1e-4) {
    float tHit = -vPosObj.y / lSun.y;
    if (tHit > 0.0) {
      vec3 hitP = vPosObj + lSun * tHit;
      float rHit = length(hitP);
      float od = ringOpticalDensity(rHit);
      ringShadow = 1.0 - od * 0.84;
    }
  }

  float ndl = dot(N, L);
  float diff = smoothstep(-0.08, 0.85, ndl) * ringShadow;
  float ndv = max(dot(N, V), 0.0);
  float limb = pow(ndv, 0.34);

  // Subtle Fresnel atmospheric rim
  float fresnel = pow(1.0 - ndv, 4.2) * max(ndl * 0.7 + 0.35, 0.06);
  vec3 rimCol = mix(uBandTintB, vec3(0.55, 0.78, 1.15), 0.55) * fresnel * 0.95;

  vec3 col = albedo * uSunColor * (diff * 1.65 + 0.015) * limb + rimCol * 0.6;
  gl_FragColor = vec4(col, 1.0);
}
`,ju=`
#include <common>
#include <logdepthbuf_pars_vertex>

varying vec3 vPosObj;
varying vec3 vWorldPos;

void main() {
  vPosObj = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,qu=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform vec3 uSunDir;
uniform vec3 uSunDirLocal;
uniform vec3 uSunColor;
uniform vec3 uRingTintA;
uniform vec3 uRingTintB;

varying vec3 vPosObj;
varying vec3 vWorldPos;

void main() {
  #include <logdepthbuf_fragment>

  float r = length(vPosObj);
  if (r < ${Ba.toFixed(1)} || r > ${Ds.toFixed(1)}) discard;

  float u = (r - ${Ba.toFixed(1)}) / ${(Ds-Ba).toFixed(1)};
  float edge = smoothstep(0.0, 0.035, u) * smoothstep(1.0, 0.94, u);
  float cassini = 1.0 - exp(-pow((u - 0.48) * 26.0, 2.0)) * 0.95;
  float encke = 1.0 - exp(-pow((u - 0.85) * 52.0, 2.0)) * 0.84;

  float fine = 0.58
    + 0.22 * sin(u * 190.0)
    + 0.14 * sin(u * 460.0 + 1.3)
    + 0.09 * sin(u * 920.0 + 2.7)
    + 0.05 * sin(u * 1750.0);
  float alpha = clamp(edge * cassini * encke * fine * 0.86, 0.0, 0.94);
  if (alpha < 0.01) discard;

  // Crisp planet shadow across the rings
  vec3 lSun = normalize(uSunDirLocal);
  float proj = dot(vPosObj, lSun);
  float shadow = 1.0;
  if (proj < 0.0) {
    float dPerp = length(vPosObj - lSun * proj);
    shadow = smoothstep(${(Bi*.985).toFixed(1)}, ${(Bi*1.015).toFixed(1)}, dPerp);
  }

  // Forward scattering when backlit
  vec3 rd = normalize(vWorldPos - cameraPosition);
  float mu = dot(rd, normalize(uSunDir));
  float forwardScatter = pow(max(mu, 0.0), 8.0) * 1.85;

  vec3 baseCol = mix(uRingTintA, uRingTintB, 0.5 + 0.5 * sin(u * 38.0 + 0.7));
  vec3 col = baseCol * uSunColor * ((1.05 + forwardScatter) * shadow + 0.012);

  gl_FragColor = vec4(col, alpha);
}
`,$u=`
#include <common>
#include <logdepthbuf_pars_fragment>

${Ji}

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;
uniform vec3 uOceanColor;
uniform vec3 uLandColor;

varying vec3 vNormalObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

float ggxDist(float ndh, float alpha) {
  float a2 = alpha * alpha;
  float d = ndh * ndh * (a2 - 1.0) + 1.0;
  return a2 / max(3.14159265 * d * d, 1e-4);
}

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);
  vec3 H = normalize(V + L);

  vec3 p = normalize(vNormalObj) * 2.8;
  float cont = sbFbm3D(p);
  float isLand = smoothstep(0.51, 0.56, cont);
  float clouds = smoothstep(0.56, 0.76, sbFbm3D(p * 1.7 + vec3(uTime * 0.008, 0.0, uTime * 0.005)));

  vec3 surfaceCol = mix(uOceanColor, uLandColor, isLand);
  surfaceCol = mix(surfaceCol, vec3(0.95, 0.98, 1.0), clouds * 0.72);

  float ndl = max(dot(N, L), 0.0);
  float ndv = max(dot(N, V), 0.001);
  float ndh = max(dot(N, H), 0.0);

  // 2-lobe GGX sun glint on ocean
  float spec2Lobe = (0.75 * ggxDist(ndh, 0.17) + 0.25 * ggxDist(ndh, 0.055)) * (1.0 - isLand) * (1.0 - clouds * 0.85);
  float fresnel = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);
  vec3 glint = uSunColor * spec2Lobe * fresnel * ndl * 0.42;

  // Thin atmospheric limb glow
  float limb = pow(1.0 - ndv, 3.6) * max(dot(N, L) * 0.7 + 0.35, 0.05);
  vec3 limbGlow = vec3(0.36, 0.72, 1.25) * limb * 0.85;

  vec3 col = surfaceCol * uSunColor * (ndl * 1.15 + 0.025) + glint + limbGlow;
  gl_FragColor = vec4(col, 1.0);
}
`,Xu=`
#include <common>
#include <logdepthbuf_pars_fragment>

${Ji}

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uRegolithColor;

varying vec3 vNormalObj;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  #include <logdepthbuf_fragment>

  vec3 nObj = normalize(vNormalObj);
  float base = sbFbm3D(nObj * 3.4);

  // Procedural multi-scale craters via 3D lattice distance
  float craterRim = 0.0;
  float craterBowl = 0.0;
  for (int i = 0; i < 2; i++) {
    float scale = i == 0 ? 5.5 : 14.0;
    vec3 gp = nObj * scale;
    vec3 cell = floor(gp);
    vec3 f = fract(gp);
    vec3 center = vec3(
      sbHash31(cell + 1.1),
      sbHash31(cell + 7.3),
      sbHash31(cell + 19.7)
    ) * 0.6 + 0.2;
    float d = length(f - center);
    float rad = 0.24 + 0.16 * sbHash31(cell + 31.4);
    float inside = smoothstep(rad, rad * 0.45, d);
    float rim = exp(-pow((d - rad) * 14.0, 2.0));
    craterBowl += inside * (i == 0 ? 0.26 : 0.14);
    craterRim += rim * (i == 0 ? 0.22 : 0.12);
  }

  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);

  // Perturb normal slightly for crater relief
  vec3 dN = normalize(vec3(
    sbNoise3D(nObj * 18.0 + vec3(0.05, 0.0, 0.0)) - sbNoise3D(nObj * 18.0 - vec3(0.05, 0.0, 0.0)),
    sbNoise3D(nObj * 18.0 + vec3(0.0, 0.05, 0.0)) - sbNoise3D(nObj * 18.0 - vec3(0.0, 0.05, 0.0)),
    sbNoise3D(nObj * 18.0 + vec3(0.0, 0.0, 0.05)) - sbNoise3D(nObj * 18.0 - vec3(0.0, 0.0, 0.05))
  ) + 1e-4);
  N = normalize(N + dN * 0.18);

  float ndl = max(dot(N, L), 0.0);
  float ndv = max(dot(N, V), 0.001);

  // Lommel-Seeliger BRDF for dusty regolith
  float lommelSeeliger = ndl / (ndl + ndv + 0.08);
  vec3 albedo = uRegolithColor * (0.68 + 0.48 * base - craterBowl + craterRim * 0.85);
  vec3 col = albedo * uSunColor * (lommelSeeliger * 1.75 + 0.012);

  gl_FragColor = vec4(col, 1.0);
}
`;function yc(n){const t=Vo(`${n}:milkyway`);return{s1:t()*10,s2:t()*10,rng:t}}function Qu(n,t){const{rng:e}=yc(n),[o,a,i]=Hu,s=2048,r=1024,c=document.createElement("canvas");c.width=zi,c.height=Ri;const l=c.getContext("2d"),u=new ImageData(t,zi,Ri);l.putImageData(u,0,0);const d=document.createElement("canvas");d.width=s,d.height=r;const m=d.getContext("2d");m.imageSmoothingEnabled=!0,m.drawImage(c,0,0,s,r),m.globalCompositeOperation="lighter";for(let h=0;h<42;h++){const f=e(),v=f*Math.PI*2,g=(e()-.5)*.24,_=Math.cos(v),x=Math.sin(v),S=-(_*o+x*i)/Math.max(.2,a)+g,b=Math.hypot(_,S,x),M=Math.asin(Math.max(-.98,Math.min(.98,S/b))),y=f*s,w=(.5-M/Math.PI)*r,C=50+e()*140,P=m.createRadialGradient(y,w,0,y,w,C),k=e()<.4;P.addColorStop(0,k?"rgba(95, 62, 42, 0.14)":"rgba(42, 78, 128, 0.14)"),P.addColorStop(1,"rgba(0, 0, 0, 0)"),m.fillStyle=P,m.beginPath(),m.arc(y,w,C,0,Math.PI*2),m.fill()}for(let h=0;h<3600;h++){const f=e()*s,v=e()*r,g=e()<.08?1.4:.75,_=.2+e()*.75,x=e();m.fillStyle=x<.25?`rgba(170, 205, 255, ${_})`:x<.8?`rgba(240, 244, 255, ${_})`:`rgba(255, 224, 178, ${_})`,m.fillRect(f,v,g,g)}const p=new f0(d);return p.mapping=p0,p.colorSpace=ji,p.needsUpdate=!0,p}class Ku{constructor(t){if(this.scene=t,this.group=new Mt,this.group.name="SkyBodiesGroup",this.scene.add(this.group),this.milkyWayTexture=null,this._backgroundSeed=null,this._skyCache=new Map,this._skyPending=new Set,this._skyWorker=null,typeof Worker<"u")try{const e=new Worker(new URL(""+new URL("milkyWayWorker-DOrKP6EX.js",import.meta.url).href,import.meta.url),{type:"module"});e.onmessage=({data:{seed:o,pixels:a}})=>{this._skyPending.delete(o),this._storeSky(o,a)},e.onerror=()=>{e.terminate(),this._skyWorker=null,this._skyPending.clear(),this._backgroundSeed&&this.prepareSky(this._backgroundSeed)},this._skyWorker=e}catch{}this.starsMesh=null,this.starUniforms=null,this.gasGiantGroup=null,this.gasGiantMesh=null,this.ringMesh=null,this.gasGiantUniforms=null,this.ringUniforms=null,this.thalassaMesh=null,this.thalassaUniforms=null,this.pellMesh=null,this.pellUniforms=null,this._systemDisposables=[],this._moonMeta={thalassaDist:56e3,thalassaBaseAz:-.62,thalassaEl:.36,pellDist:44e3,pellBaseAz:.42,pellEl:.48},this._invGasMatrix=new zt,this._invGasRot=new Cn,this._sunLocalScratch=new z,this._camScratch=new z,this.exoticRig=new Uu(t)}prepareSky(t){if(this._skyCache.has(t)||this._skyPending.has(t))return;const{s1:e,s2:o}=yc(t);this._skyWorker?(this._skyPending.add(t),this._skyWorker.postMessage({seed:t,s1:e,s2:o})):this._storeSky(t,gc(e,o))}_storeSky(t,e){this._skyCache.set(t,e),this._skyCache.size>3&&this._skyCache.delete(this._skyCache.keys().next().value),this._backgroundSeed===t&&this._showSky(t,e)}_showSky(t,e){var a;const o=Qu(t,e);(a=this.milkyWayTexture)==null||a.dispose(),this.scene.background=this.milkyWayTexture=o}_clearSystem(){for(const t of this._systemDisposables)t&&typeof t.dispose=="function"&&t.dispose();for(this._systemDisposables.length=0;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.starsMesh=null,this.starUniforms=null,this.gasGiantGroup=null,this.gasGiantMesh=null,this.ringMesh=null,this.gasGiantUniforms=null,this.ringUniforms=null,this.thalassaMesh=null,this.thalassaUniforms=null,this.pellMesh=null,this.pellUniforms=null,this.exoticRig&&this.exoticRig.dispose()}loadSystem(t){this._clearSystem();const e=(t==null?void 0:t.seed)||"YG-4092",o=Vo(`${e}:skyBodies`);this._backgroundSeed=e;const a=this._skyCache.get(e);a?this._showSky(e,a):this.prepareSky(e),this.scene.backgroundIntensity=.56,this._buildSpectralStars(o),this.exoticRig&&this.exoticRig.loadSystem(t)}_buildSpectralStars(t){const e=new Float32Array(La*3),o=new Float32Array(La*3),a=new Float32Array(La),i=new Float32Array(La),s=.56,r=new z(Math.sin(s)*.45,Math.cos(s),Math.sin(s)*.89).normalize(),c=new z(1,0,0).cross(r).normalize(),l=new z().crossVectors(r,c).normalize(),u=[[.62,.78,1],[.84,.91,1],[.98,.98,.96],[1,.94,.8],[1,.8,.58],[1,.66,.48]],d=new z,m=Math.floor(La*.35);for(let f=0;f<La;f++){if(f<m){const _=t()*Math.PI*2,x=(t()+t()-1)*.16;d.copy(c).multiplyScalar(Math.cos(_)).addScaledVector(l,Math.sin(_)).addScaledVector(r,x).normalize()}else{const _=t()*2-1,x=t()*Math.PI*2,S=Math.sqrt(Math.max(0,1-_*_));d.set(S*Math.cos(x),_,S*Math.sin(x))}e[f*3]=d.x*Un,e[f*3+1]=d.y*Un,e[f*3+2]=d.z*Un;const v=u[Math.floor(t()*u.length)],g=.55+Math.pow(t(),2.2)*.85;o[f*3]=v[0]*g,o[f*3+1]=v[1]*g,o[f*3+2]=v[2]*g,a[f]=1.4+Math.pow(t(),3)*3.4,i[f]=t()*Math.PI*2}const p=new oe;p.setAttribute("position",new Ct(e,3)),p.setAttribute("aColor",new Ct(o,3)),p.setAttribute("aSize",new Ct(a,1)),p.setAttribute("aPhase",new Ct(i,1)),this.starUniforms={uTime:{value:0},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1},uFade:{value:1}};const h=new It({name:"SpectralStarsMaterial",uniforms:this.starUniforms,vertexShader:Vu,fragmentShader:Zu,blending:Dt,depthTest:!0,depthWrite:!1,transparent:!0,toneMapped:!1});this.starsMesh=new Cs(p,h),this.starsMesh.name="SpectralStars6000",this.starsMesh.frustumCulled=!1,this.starsMesh.renderOrder=-1,this.group.add(this.starsMesh),this._systemDisposables.push(p,h)}_buildGasGiant(t,e){var S,b,M;const o=(t==null?void 0:t.worldType)==="ringworld_interior",a=o?36:26+e()*8,i=o?24:22+e()*6,s=235e3+e()*14e3,r=a*Math.PI/180,c=i*Math.PI/180,l=Math.cos(c);this.gasGiantGroup=new Mt,this.gasGiantGroup.name="TethysGasGiantGroup",this.gasGiantGroup.position.set(l*Math.sin(r)*s,Math.sin(c)*s,-l*Math.cos(r)*s),this.gasGiantGroup.rotation.set(.34+(e()-.5)*.22,(e()-.5)*.8,-.38+(e()-.5)*.24),this.group.add(this.gasGiantGroup);const u=((S=t==null?void 0:t.starConfig)==null?void 0:S.sunColor)??((b=t==null?void 0:t.palette)==null?void 0:b.sunColor)??16768926,d=new ot(u),m=new ot(((M=t==null?void 0:t.palette)==null?void 0:M.emissiveAccent)??3732223),p=new ot(14067060).lerp(m,.1),h=new ot(16445660),f=new ot(9403502).lerp(m,.12);this.gasGiantUniforms={uSunDir:{value:new z(.5,.4,-.76).normalize()},uSunDirLocal:{value:new z(.5,.4,-.76).normalize()},uSunColor:{value:d},uTime:{value:0},uBandTintA:{value:p},uBandTintB:{value:h},uBandTintC:{value:f},uStormCenter:{value:new eo((e()-.5)*1.4,-.36+(e()-.5)*.2)}};const v=new ne(Bi,96,64),g=new It({name:"TethysGasGiantMaterial",uniforms:this.gasGiantUniforms,vertexShader:Hn,fragmentShader:Yu,toneMapped:!1});this.gasGiantMesh=new Pt(v,g),this.gasGiantMesh.renderOrder=1,this.gasGiantGroup.add(this.gasGiantMesh);const _=new Io(Ba,Ds,180,2);_.rotateX(-Math.PI/2),this.ringUniforms={uSunDir:{value:new z(.5,.4,-.76).normalize()},uSunDirLocal:{value:new z(.5,.4,-.76).normalize()},uSunColor:{value:d},uRingTintA:{value:new ot(13218970).lerp(m,.08)},uRingTintB:{value:new ot(15918286)}};const x=new It({name:"TethysPlanetaryRingsMaterial",uniforms:this.ringUniforms,vertexShader:ju,fragmentShader:qu,side:Tt,transparent:!0,depthWrite:!1,toneMapped:!1});this.ringMesh=new Pt(_,x),this.ringMesh.renderOrder=2,this.gasGiantGroup.add(this.ringMesh),this._systemDisposables.push(v,g,_,x)}_buildCompanionMoons(t,e){var p,h,f;const o=(t==null?void 0:t.worldType)==="ringworld_interior",a=((p=t==null?void 0:t.starConfig)==null?void 0:p.sunColor)??((h=t==null?void 0:t.palette)==null?void 0:h.sunColor)??16768926,i=new ot(a),s=new ot(((f=t==null?void 0:t.palette)==null?void 0:f.emissiveAccent)??3732223);this._moonMeta.thalassaDist=o?78e3:54e3+e()*12e3,this._moonMeta.thalassaBaseAz=o?1.15:-.58+(e()-.5)*.25,this._moonMeta.thalassaEl=o?.34:.36+e()*.14,this._moonMeta.pellDist=o?64e3:42e3+e()*1e4,this._moonMeta.pellBaseAz=o?-1.08:.42+(e()-.5)*.25,this._moonMeta.pellEl=o?.42:.48+e()*.14;const r=3200+e()*750,c=new ne(r,64,48);this.thalassaUniforms={uSunDir:{value:new z(.5,.4,-.76).normalize()},uSunColor:{value:i},uTime:{value:0},uOceanColor:{value:new ot(735846).lerp(s,.12)},uLandColor:{value:new ot(5010266).lerp(s,.1)}};const l=new It({name:"ThalassaOceanMoonMaterial",uniforms:this.thalassaUniforms,vertexShader:Hn,fragmentShader:$u,toneMapped:!1});this.thalassaMesh=new Pt(c,l),this.thalassaMesh.name="MoonThalassa",this.group.add(this.thalassaMesh);const u=2200+e()*600,d=new ne(u,64,48);this.pellUniforms={uSunDir:{value:new z(.5,.4,-.76).normalize()},uSunColor:{value:i},uRegolithColor:{value:new ot(9212572).lerp(s,.08)}};const m=new It({name:"PellCrateredMoonMaterial",uniforms:this.pellUniforms,vertexShader:Hn,fragmentShader:Xu,toneMapped:!1});this.pellMesh=new Pt(d,m),this.pellMesh.name="MoonPell",this.group.add(this.pellMesh),this._systemDisposables.push(c,l,d,m)}update(t,e,o=1,a=null){const i=(Number(t||0)%3600+3600)%3600,s=Math.max(0,Math.min(1,Number(o??1)));this.scene.backgroundIntensity=.56*s,this.starsMesh&&this.starUniforms&&(this.starUniforms.uTime.value=i,this.starUniforms.uFade.value=s,a&&this.starsMesh.position.copy(a)),this.exoticRig&&this.exoticRig.update(i,e,s,a)}dispose(){var t,e;this._clearSystem(),(t=this._skyWorker)==null||t.terminate(),this._skyWorker=null,this._skyCache.clear(),this._skyPending.clear(),this._backgroundSeed=null,this.scene.background===this.milkyWayTexture&&(this.scene.background=null),(e=this.milkyWayTexture)==null||e.dispose(),this.milkyWayTexture=null,this.scene&&this.group&&this.scene.remove(this.group)}}const tr=28,er=36,ys=64,bc=4;function xc(n){const t=String(n??"SILO-5050");let e=2166136261;for(let o=0;o<t.length;o++)e^=t.charCodeAt(o),e=Math.imul(e,16777619)>>>0;return e>>>0}function Ju(n){let t=n>>>0||135792468;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Ps(n,t,e){return n<t?t:n>e?e:n}function po(n,t,e){const o=Ps((e-n)/Math.max(t-n,1e-6),0,1);return o*o*(3-2*o)}function la(n,t,e){const o=Math.hypot(n,t,e)||1;return[n/o,t/o,e/o]}function _c(n=0){const t=Ju(n>>>0^1369950691),e=[],o=[{dir:la(-.04,.996,.08),angR:.135,tier:0},{dir:la(.22,.955,-.19),angR:.125,tier:0},{dir:la(-.24,.94,.22),angR:.115,tier:0},{dir:la(.56,.54,-.63),angR:.152,tier:0},{dir:la(-.48,.62,-.62),angR:.132,tier:0},{dir:la(.74,-.26,.62),angR:.144,tier:0}];for(let l=0;l<o.length;l++){const u=o[l];e.push({index:l,ux:u.dir[0],uy:u.dir[1],uz:u.dir[2],angR:u.angR,tier:u.tier,rotPhase:(l*1.913+t()*.4)%(Math.PI*2)})}const a=tr-e.length,i=Math.PI*(3-Math.sqrt(5));for(let l=0;l<a;l++){const d=1-2*((l+.5)/a),m=Math.sqrt(Math.max(0,1-d*d)),p=l*i+(t()-.5)*.45;let[h,f,v]=la(Math.cos(p)*m+(t()-.5)*.16,d+(t()-.5)*.14,Math.sin(p)*m+(t()-.5)*.16);for(let S=0;S<e.length;S++){const b=e[S];h*b.ux+f*b.uy+v*b.uz>.945&&([h,f,v]=la(h+(h-b.ux)*.55,f+(f-b.uy)*.55,v+(v-b.uz)*.55))}const g=t(),_=g<.22?0:g<.58?1:2,x=_===0?.118+t()*.036:_===1?.068+t()*.032:.036+t()*.022;e.push({index:e.length,ux:h,uy:f,uz:v,angR:x,tier:_,rotPhase:t()*Math.PI*2})}const s=[],r=new Set;for(let l=0;l<e.length;l++){const u=e[l],d=[];for(let p=0;p<e.length;p++){if(l===p)continue;const h=e[p],f=Ps(u.ux*h.ux+u.uy*h.uy+u.uz*h.uz,-1,1),v=Math.acos(f);v>.16&&v<1.18&&d.push({j:p,ang:v})}d.sort((p,h)=>p.ang-h.ang);const m=Math.min(3,d.length);for(let p=0;p<m;p++){const h=d[p].j,f=Math.min(l,h),v=Math.max(l,h),g=`${f}_${v}`;r.has(g)||(r.add(g),s.push({i:f,j:v,ang:d[p].ang}))}}s.sort((l,u)=>{const d=l.i<5?-.35:0,m=u.i<5?-.35:0;return l.ang+d-(u.ang+m)});const c=[];for(let l=0;l<s.length&&c.length<er;l++){const u=s[l],d=e[u.i],m=e[u.j],p=d.uy*m.uz-d.uz*m.uy,h=d.uz*m.ux-d.ux*m.uz,f=d.ux*m.uy-d.uy*m.ux,v=Math.hypot(p,h,f);if(v<1e-4)continue;const g=p/v,_=h/v,x=f/v,S=l<14?.0024:.0017;c.push({ax:d.ux,ay:d.uy,az:d.uz,bx:m.ux,by:m.uy,bz:m.uz,nx:g,ny:_,nz:x,ra:d.angR*.24,rb:m.angR*.24,widthRad:S})}return{seedInt:n>>>0,hubs:e,segments:c}}function td(n){const t=new Float32Array(ys*bc*4),{hubs:e,segments:o}=n;for(let r=0;r<Math.min(tr,e.length);r++){const c=e[r],l=r*4;t[l]=c.ux,t[l+1]=c.uy,t[l+2]=c.uz,t[l+3]=c.angR}const a=ys*4,i=ys*2*4,s=ys*3*4;for(let r=0;r<Math.min(er,o.length);r++){const c=o[r],l=r*4;t[a+l]=c.ax,t[a+l+1]=c.ay,t[a+l+2]=c.az,t[a+l+3]=c.ra,t[i+l]=c.bx,t[i+l+1]=c.by,t[i+l+2]=c.bz,t[i+l+3]=c.rb,t[s+l]=c.nx,t[s+l+1]=c.ny,t[s+l+2]=c.nz,t[s+l+3]=c.widthRad}return t}function ed(n,t,e,o){if(!o)return{chasmWall:0,blueCore:0,depthMeters:0};let a=0,i=0;const{hubs:s,segments:r}=o;for(let l=0;l<s.length;l++){const u=s[l],d=n*u.ux+t*u.uy+e*u.uz,m=u.angR*1.12;if(1-d>.55*m*m)continue;const h=Math.acos(Ps(d,-1,1))/u.angR;if(h>1.08)continue;const f=Math.abs(u.uy)<.9?0:1,v=Math.abs(u.uy)<.9?1:0,g=0;let _=v*u.uz-g*u.uy,x=g*u.ux-f*u.uz,S=f*u.uy-v*u.ux;const b=Math.hypot(_,x,S)||1;_/=b,x/=b,S/=b;const M=u.uy*S-u.uz*x,y=u.uz*_-u.ux*S,w=u.ux*x-u.uy*_,C=n-u.ux*d,P=t-u.uy*d,k=e-u.uz*d,A=Math.atan2(C*M+P*y+k*w,C*_+P*x+k*S)+u.rotPhase,R=1-po(.095,.145,h),F=1-po(.045,.095,h),I=u.tier===0?.032:u.tier===1?.038:.048,E=1-po(I*.55,I*1.35,Math.abs(h-.3)),D=1-po(I*.45,I*1.15,Math.abs(h-.52)),B=po(-.35,.05,Math.sin(A*3+l%5*1.1)),T=(1-po(I*.55,I*1.35,Math.abs(h-.74)))*B,W=po(-.15,.25,Math.cos(A*2-l%3*1.4)),N=(1-po(I*.5,I*1.25,Math.abs(h-.96)))*W,L=po(.16,.22,h)*(1-po(.72,.78,h))*(1-po(.015,.038,Math.abs(Math.sin(A*4))*Math.max(h,.2))),Z=Math.max(R,E,D,T,N,L*.85),V=Math.max(F,E*.88,D*.72,T*.82,N*.65,L*.65);Z>a&&(a=Z),V>i&&(i=V)}for(let l=0;l<r.length;l++){const u=r[l],d=Math.abs(n*u.nx+t*u.ny+e*u.nz),m=u.widthRad*2.1;if(d>m)continue;const p=u.ay*e-u.az*t,h=u.az*n-u.ax*e,f=u.ax*t-u.ay*n,v=p*u.nx+h*u.ny+f*u.nz,g=t*u.bz-e*u.by,_=e*u.bx-n*u.bz,x=n*u.by-t*u.bx,S=g*u.nx+_*u.ny+x*u.nz;if(v<0||S<0)continue;const b=Math.acos(Ps(n*u.ax+t*u.ay+e*u.az,-1,1)),M=Math.acos(Ps(n*u.bx+t*u.by+e*u.bz,-1,1));if(b<u.ra||M<u.rb)continue;const y=1-po(u.widthRad*.75,m,d),w=1-po(u.widthRad*.25,u.widthRad*.85,d);y>a&&(a=y),w>i&&(i=w)}const c=-(a*44+i*26);return{chasmWall:a,blueCore:i,depthMeters:c}}const wc=`
uniform sampler2D uGlyphTex;

vec4 fetchGlyphTex(int col, int row) {
  return texture2D(uGlyphTex, vec2((float(col) + 0.5) / 64.0, (float(row) + 0.5) / 4.0));
}

void evalBlameGlyphGLSL(
  vec3 unitDir,
  float planetR,
  float camDist,
  float timeSec,
  out float outChasmWall,
  out float outBlueCore,
  out float outPlateCircuit
) {
  outChasmWall = 0.0;
  outBlueCore = 0.0;
  outPlateCircuit = 0.0;

  vec3 u = normalize(unitDir);
  // Angular pixel footprint on unit sphere for razor-sharp distance anti-aliasing!
  float pxAng = clamp(length(fwidth(u)) * 0.85, 0.00018, 0.012);

  for (int i = 0; i < ${tr}; i++) {
    vec4 hub = fetchGlyphTex(i, 0);
    float angR = hub.w;
    if (angR < 0.001) break;

    vec3 h = hub.xyz;
    float d = dot(u, h);
    float boundR = angR * 1.12;
    if (1.0 - d > 0.56 * boundR * boundR) continue;

    float theta = acos(clamp(d, -1.0, 1.0));
    float uNorm = theta / angR;
    if (uNorm > 1.08) continue;

    vec3 refAxis = abs(h.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 tVec = normalize(cross(refAxis, h));
    vec3 bVec = cross(h, tVec);
    vec3 tang = u - h * d;
    float rotPhase = float(i) * 1.913;
    float phi = atan(dot(tang, bVec), dot(tang, tVec)) + rotPhase;

    float pxNorm = pxAng / angR;
    float tier = angR > 0.115 ? 0.0 : (angR > 0.068 ? 1.0 : 2.0);
    float wMain = tier < 0.5 ? 0.028 : (tier < 1.5 ? 0.034 : 0.042);
    float aaW = max(wMain * 0.55, pxNorm * 0.85);
    float aaCore = max(wMain * 0.26, pxNorm * 0.65);

    float pitWall = 1.0 - smoothstep(0.095, 0.145 + pxNorm, uNorm);
    float pitCore = 1.0 - smoothstep(0.040, 0.095 + pxNorm * 0.5, uNorm);

    // 4 nested concentric circular astrolabe trenches + C-arc calibration rings
    float d1 = abs(uNorm - 0.30);
    float d2 = abs(uNorm - 0.52);
    float d3 = abs(uNorm - 0.74);
    float d4 = abs(uNorm - 0.96);

    float r1Wall = 1.0 - smoothstep(wMain * 0.55, wMain * 1.35 + pxNorm, d1);
    float r1Core = 1.0 - smoothstep(aaCore * 0.5, aaCore * 1.55, d1);

    float r2Wall = 1.0 - smoothstep(wMain * 0.45, wMain * 1.15 + pxNorm, d2);
    float r2Core = 1.0 - smoothstep(aaCore * 0.4, aaCore * 1.30, d2);

    float arcGate1 = smoothstep(-0.35, 0.05, sin(phi * 3.0 + float(i) * 1.1));
    float r3Wall = (1.0 - smoothstep(wMain * 0.55, wMain * 1.35 + pxNorm, d3)) * arcGate1;
    float r3Core = (1.0 - smoothstep(aaCore * 0.5, aaCore * 1.50, d3)) * arcGate1;

    float arcGate2 = smoothstep(-0.15, 0.25, cos(phi * 2.0 - float(i) * 1.4));
    float r4Wall = (1.0 - smoothstep(wMain * 0.50, wMain * 1.25 + pxNorm, d4)) * arcGate2;
    float r4Core = (1.0 - smoothstep(aaCore * 0.45, aaCore * 1.35, d4)) * arcGate2;

    // Fine intermediate astrolabe ring ticks (visible at mid/close range)
    float tickFade = 1.0 - smoothstep(0.0025, 0.0085, pxNorm);
    float tickRing = (1.0 - smoothstep(wMain * 0.28, wMain * 0.75 + pxNorm, abs(uNorm - 0.63)))
                   * smoothstep(0.25, 0.55, sin(phi * 16.0)) * tickFade;

    float spokeD = abs(sin(phi * 4.0)) * max(uNorm, 0.2);
    float spokeBand = smoothstep(0.16, 0.22, uNorm) * (1.0 - smoothstep(0.72, 0.78, uNorm));
    float spokeWall = spokeBand * (1.0 - smoothstep(0.015, 0.038 + pxNorm, spokeD));
    float spokeCore = spokeBand * (1.0 - smoothstep(0.006, 0.018 + pxNorm * 0.7, spokeD));

    float pulse = 0.86 + 0.14 * sin(timeSec * 2.1 - uNorm * 9.0 + float(i) * 1.7);

    float hubWall = max(max(pitWall, r1Wall), max(max(r2Wall, r3Wall), max(r4Wall, spokeWall * 0.85)));
    float hubCore = max(max(pitCore, r1Core * 0.95), max(max(r2Core * 0.80, r3Core * 0.90), max(r4Core * 0.75, max(spokeCore * 0.72, tickRing * 0.65)))) * pulse;

    outChasmWall = max(outChasmWall, hubWall);
    outBlueCore = max(outBlueCore, hubCore);
  }

  for (int s = 0; s < ${er}; s++) {
    vec4 segN = fetchGlyphTex(s, 3);
    float wRad = segN.w;
    if (wRad < 0.0001) break;

    float distPerp = abs(dot(u, segN.xyz));
    float wOuter = max(wRad * 2.1, pxAng * 1.8);
    if (distPerp > wOuter) continue;

    vec4 segA = fetchGlyphTex(s, 1);
    vec4 segB = fetchGlyphTex(s, 2);

    float sideA = dot(cross(segA.xyz, u), segN.xyz);
    float sideB = dot(cross(u, segB.xyz), segN.xyz);
    if (sideA < 0.0 || sideB < 0.0) continue;

    float dA = acos(clamp(dot(u, segA.xyz), -1.0, 1.0));
    float dB = acos(clamp(dot(u, segB.xyz), -1.0, 1.0));
    if (dA < segA.w || dB < segB.w) continue;

    float segWall = 1.0 - smoothstep(wRad * 0.75, wOuter, distPerp);
    float segCore = 1.0 - smoothstep(max(wRad * 0.22, pxAng * 0.45), max(wRad * 0.85, pxAng * 1.15), distPerp);
    float travel = 0.84 + 0.16 * sin(dA * 26.0 - timeSec * 2.4 + float(s));

    outChasmWall = max(outChasmWall, segWall);
    outBlueCore = max(outBlueCore, segCore * travel);
  }

  // Subtle close-range geometric plate trench micro-traces on dark armor slabs (strictly fade before Nyquist!)
  float closeFade = 1.0 - smoothstep(140.0, 420.0, camDist);
  if (closeFade > 0.01) {
    vec2 gUv = u.xz * (planetR * 0.032) + u.xy * (planetR * 0.017);
    vec2 gId = floor(gUv);
    vec2 gF = abs(fract(gUv) - 0.5);
    vec2 fwG = max(fwidth(gUv), vec2(0.003));
    float nyqFade = 1.0 - smoothstep(0.12, 0.34, max(fwG.x, fwG.y));
    float s1 = 1.0 - smoothstep(0.478 - fwG.x, 0.496, gF.x);
    float s2 = 1.0 - smoothstep(0.478 - fwG.y, 0.496, gF.y);
    float pick = fract(sin(dot(gId, vec2(127.1, 311.7))) * 43758.5453);
    outPlateCircuit = max(s1, s2) * step(0.86, pick) * nyqFade * closeFade;
  }
}
`,ks=512,od={grass_moss:11,sand_regolith:23,cliff_rock:37,snow_ice:53,cyber_crust:71};function Ys(n,t,e){let o=Math.imul(n,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041)|0;return o=Math.imul(o^o>>>13,1274126177),o^=o>>>16,(o>>>0)/4294967296}function $r(n){return n*n*n*(n*(n*6-15)+10)}function Ya(n,t,e,o){const a=n*e,i=t*e,s=Math.floor(a),r=Math.floor(i),c=$r(a-s),l=$r(i-r),u=e-1,d=s&u,m=s+1&u,p=r&u,h=r+1&u,f=Ys(d,p,o),v=Ys(m,p,o),g=Ys(d,h,o),_=Ys(m,h,o),x=f+(v-f)*c,S=g+(_-g)*c;return x+(S-x)*l}function Lo(n,t,e,o,a,i=2,s=.5){let r=0,c=.5,l=0,u=e;for(let d=0;d<o;d++)r+=c*Ya(n,t,u,a+d*97),l+=c,u*=i,c*=s;return r/l}function Jo(n){return n<0?0:n>1?1:n}function js(n,t,e){const o=Jo((e-n)/(t-n));return o*o*(3-2*o)}function Mc(n,t=ks){const e=od[n],o=new Float32Array(t*t),a=new Uint8Array(t*t*4),i=new Uint8Array(t*t*4),s=new Float32Array(t*t);let r=2.6;for(let l=0;l<t;l++){const u=l/t;for(let d=0;d<t;d++){const m=d/t,p=l*t+d,h=p*4;let f=.5,v=.5,g=.5,_=.5,x=.8;if(n==="grass_moss"){const S=Lo(m,u,8,4,101+e),b=Lo(m,u,16,3,307+e),M=Ya(m,u,128,509+e);f=S*.64+b*.24+M*.12;const y=js(.22,.8,f);v=.72+y*.23+(M-.5)*.07,g=.78+y*.18+(b-.5)*.06,_=.76+y*.12,x=.84+(1-y)*.1,r=.92}else if(n==="sand_regolith"){const S=Lo(m,u,8,3,211+e)*.24,b=(m*8+u*3+S*4)*Math.PI*2,M=Math.pow(.5+.5*Math.sin(b),1.35),y=Lo(m,u,8,4,419+e),w=Ya(m,u,128,613+e);f=M*.24+y*.62+w*.14;const C=js(.35,.85,f);v=.76+C*.24+(w-.5)*.07,g=.72+C*.22+(w-.5)*.06,_=.66+C*.18+(w-.5)*.05,x=.66+(1-C)*.22,r=.85}else if(n==="cliff_rock"){const S=u+(Lo(m,u,8,3,701+e)-.5)*.14,b=.5+.5*Math.sin(S*Math.PI*16),M=Math.abs(Lo(m,u,16,4,823+e)-.5)*2,y=js(.06,.28,M),w=Ya(m,u,128,941+e);f=(b*.35+y*.45+w*.2)*(.45+.55*y);const C=.54+b*.24+y*.26+(w-.5)*.1;v=C*1.03,g=C*.99,_=C*.95,x=.64+(1-b)*.18+(1-y)*.12,r=3.8}else if(n==="snow_ice"){const S=Lo(m,u*2,8,4,1103+e),b=Math.pow(Lo(m,u,16,3,1217+e),1.4),M=Ya(m,u,128,1301+e);f=S*.55+b*.35+M*.1;const y=js(.45,.92,f);v=.8+y*.18,g=.84+y*.16,_=.88+y*.12,x=.28+(1-y)*.3,r=1.6}else{const S=Lo(m,u,8,4,1511+e),b=Lo(m,u*2,16,3,1609+e),M=Ya(m,u,128,1701+e),y=.5+.5*Math.sin((m*12+(S-.5)*.4)*Math.PI*2);f=S*.45+b*.35+y*.12+M*.08;const w=.52+S*.28+b*.14+(M-.5)*.06;v=w*.92,g=w*.98,_=w*1.06,x=.32+(1-b)*.24+(1-y)*.1,r=1.45}o[p]=f,s[p]=Jo(x),a[h]=Math.round(Jo(v)*255),a[h+1]=Math.round(Jo(g)*255),a[h+2]=Math.round(Jo(_)*255),a[h+3]=Math.round(Jo(f)*255)}}const c=t-1;for(let l=0;l<t;l++){const u=l-1&c,d=l+1&c;for(let m=0;m<t;m++){const p=m-1&c,h=m+1&c,f=l*t+m,v=f*4,g=o[l*t+p],_=o[l*t+h],x=o[u*t+m],S=o[d*t+m],b=o[f];let M=(g-_)*r,y=(x-S)*r;const C=1/Math.hypot(M,y,1);M*=C,y*=C;const P=.25*(g+_+x+S),k=Jo(.84+(b-P)*2.2);i[v]=Math.round(Jo(M*.5+.5)*255),i[v+1]=Math.round(Jo(y*.5+.5)*255),i[v+2]=Math.round(s[f]*255),i[v+3]=Math.round(k*255)}}return{albedo:a,normalRough:i}}function Sc(n){const t=_c(xc(n)),e=td(t),o=new ss(e,ys,bc,co,y0);return o.minFilter=$a,o.magFilter=$a,o.wrapS=hn,o.wrapT=hn,o.generateMipmaps=!1,o.needsUpdate=!0,o}function ad(n,t){const e=typeof document<"u"&&document.documentElement.classList.contains("is-mobile"),o=new ss(n,t,t,co,dn);return o.wrapS=Ja,o.wrapT=Ja,o.colorSpace=b0,o.generateMipmaps=!0,o.minFilter=x0,o.magFilter=Me,o.anisotropy=e?1:4,o.needsUpdate=!0,o}const as={};let cn=!1;function Fi(n,t,e){const o=as[n]??(as[n]={});for(const a of["albedo","normalRough"]){const i=o[a];i?(i.dispose(),i.image={data:t[a],width:e,height:e},i.needsUpdate=!0):o[a]=ad(t[a],e)}}function sd(){if(!(cn||typeof Worker>"u"))try{const n=new Worker(new URL(""+new URL("terrainTextureWorker-B3a9rrQ1.js",import.meta.url).href,import.meta.url),{type:"module"});cn=!0,n.onmessage=({data:t})=>Fi(t.kind,t,ks),n.onerror=()=>{n.terminate(),cn=!1;for(const[t,e]of Object.entries(as))e.albedo.image.width<ks&&Fi(t,Mc(t),ks)}}catch{}}function ye(n){if(!as[n]){const t=cn?64:ks;Fi(n,Mc(n,t),t)}return as[n]}function nd(n){switch((n==null?void 0:n.biome)||"mirror_salt_flat"){case"verdant_hills":return[ye("grass_moss"),ye("grass_moss"),ye("cliff_rock"),ye("cliff_rock")];case"ringworld_interior":case"methane_archipelago":case"floating_karst":return[ye("grass_moss"),ye("sand_regolith"),ye("cliff_rock"),ye("snow_ice")];case"crystal_tundra":return[ye("snow_ice"),ye("sand_regolith"),ye("cliff_rock"),ye("snow_ice")];case"blame_megacity_crust":return[ye("cyber_crust"),ye("cliff_rock"),ye("cyber_crust"),ye("cliff_rock")];case"basalt_pillars":case"crimson_caldera":return[ye("sand_regolith"),ye("cliff_rock"),ye("cliff_rock"),ye("snow_ice")];case"mirror_salt_flat":case"obsidian_dunes":default:return[ye("sand_regolith"),ye("grass_moss"),ye("cliff_rock"),ye("snow_ice")]}}function Xo(n,t){return n instanceof ot?n.clone():typeof n=="number"||typeof n=="string"?new ot(n):new ot(t)}const Xr=`
  attribute vec3 aPlanet;
  attribute vec4 aMorph;
  uniform vec3 uCamLocal;
  uniform vec2 uOrbit;
  uniform float uPlanetRadius;
  uniform float uWaterLevel;
  uniform vec4 uPad;

  vec3 terrainOffset(out float morph, out float relief) {
    float d = length(aPlanet - uCamLocal) / max(aMorph.w, 1.0);
    float limit = clamp(2.0 * (1.0 - aMorph.w * uOrbit.x), 0.0, 1.0);
    morph = min(clamp((d - 3.4) / 0.48, 0.0, 1.0), limit);
    vec3 delta = aMorph.xyz * morph;
    relief = uOrbit.y;
    if (relief > 0.0) {
      vec3 p = aPlanet + delta;
      float r = max(length(p), 1.0);
      vec3 radial = p / r;
      // The surface megastructure and its entire foundation stay at true height.
      if (uPad.w > 0.0) {
        float dist = length(radial * uPlanetRadius - uPad.xyz);
        relief *= smoothstep(uPad.w, uPad.w + uPlanetRadius * 0.135, dist);
      }
      float h = r - uPlanetRadius - uWaterLevel;
      float orbitalHeight = uPlanetRadius * 0.022 * tanh(h / (0.042 * uPlanetRadius));
      delta += radial * (orbitalHeight - h) * relief;
    }
    return delta;
  }
`;function id(n){const t=new Map;return n.forEach((e,o)=>{t.has(e)||t.set(e,[]),t.get(e).push(o)}),Array.from(t.values(),e=>{const o=e[0],a=e.map(s=>"W."+"xyzw"[s]),i=e.map((s,r)=>"uTint"+s+" * "+a[r]).join(" + ");return`
      float w${o} = ${a.join(" + ")};
      if (w${o} > 0.01) {
        vec3 a, n; float r, ao;
        evalDualScaleLayer(uAlb${o}, uNR${o}, vTexCoord, dPdx, dPdy, triW, Nw, detailMix, microFade, a, n, r, ao);
        blendAlb += a * (${i});
        blendNorm += n * w${o};
        blendRough += r * w${o};
        blendAo += ao * w${o};
      }
    `}).join(`
`)}function rd(n){const t=(n==null?void 0:n.palette)||{},e=(n==null?void 0:n.farPalette)||{},o=(n==null?void 0:n.terrain)||{},a=(n==null?void 0:n.worldType)||"natural",i=(n==null?void 0:n.biome)||"mirror_salt_flat",s=nd(n),r=Number((n==null?void 0:n.planetRadius)??(a==="ringworld_interior"?26e3:2e4)),c=a==="ringworld_interior",l=a==="blame_megacity_crust"||i==="blame_megacity_crust",u=i==="mirror_salt_flat",d=Xo(t.groundLow,3820095),m=Xo(t.groundMid,7760981),p=Xo(t.groundHigh,6052707),h=Xo(e.peak??t.groundAccent,14214898),f=i==="verdant_hills";f&&(d.lerp(new ot(8689235),.27),m.lerp(new ot(9151331),.18));const v=Xo(e.low,d).lerp(new ot(t.groundLow??3820095),.35),g=Xo(e.mid,m),_=Xo(e.high,p),x=Xo(e.peak,h),S=l?Sc(n==null?void 0:n.seed):null,b={uCamLocal:{value:new z(0,r+6800,0)},uOrbit:{value:new eo},uPad:{value:new ga(0,0,0,0)},uVerdant:{value:f?1:0},uTime:{value:0},uPlanetRadius:{value:r},uWaterLevel:{value:Number(o.waterLevel??0)},uHasWater:{value:o.hasWater?1:0},uIsRingworld:{value:c?1:0},uIsBlameCrust:{value:l?1:0},uIsSaltFlat:{value:u?1:0},uGlyphTex:{value:S||s[0].albedo},uAlb0:{value:s[0].albedo},uAlb1:{value:s[1].albedo},uAlb2:{value:s[2].albedo},uAlb3:{value:s[3].albedo},uNR0:{value:s[0].normalRough},uNR1:{value:s[1].normalRough},uNR2:{value:s[2].normalRough},uNR3:{value:s[3].normalRough},uTint0:{value:d},uTint1:{value:m},uTint2:{value:p},uTint3:{value:h},uFarLow:{value:v},uFarMid:{value:g},uFarHigh:{value:_},uFarPeak:{value:x},uEmissiveAccent:{value:Xo(t.emissiveAccent,2402559)},uSunDir:{value:new z(.4,.5,-.7).normalize()},uRingShadowInvMat:{value:new zt},uRingShadowParams:{value:new ga(0,0,0,0)}},M=new _i({color:16777215,roughness:l?.56:.85,metalness:l?.68:.04,envMapIntensity:l?1.15:.85}),y=s.map(C=>s.indexOf(C)).join("");M.customProgramCacheKey=()=>"spherical-terrain-pbr-v4-"+y,M.onBeforeCompile=C=>{Object.assign(C.uniforms,b),C.vertexShader=C.vertexShader.replace("#include <common>",`
        #include <common>
        ${Xr}
        attribute vec3 aTex;
        attribute vec4 aW;
        attribute vec3 aMorphN;
        attribute vec4 aWM;

        varying vec3 vPlanetPos;
        varying vec3 vTexCoord;
        varying vec4 vW;
        varying vec3 vWorldNorm;
        `).replace("#include <beginnormal_vertex>",`
        float tMorphT, relief;
        vec3 offsetT = terrainOffset(tMorphT, relief);
        vec3 objectNormal = normalize(mix(vec3(normal), aMorphN, tMorphT));
        if (relief > 0.0) objectNormal = normalize(mix(objectNormal, normalize(aPlanet), 0.42 * relief));
        #ifdef USE_TANGENT
          vec3 objectTangent = vec3(tangent.xyz);
        #endif
        `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        transformed += offsetT;
        vPlanetPos = aPlanet + offsetT;
        vTexCoord = aTex + offsetT;
        vW = mix(aW, aWM, tMorphT);
        vWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
        `),C.fragmentShader=C.fragmentShader.replace("#include <common>",`
        #include <common>
        uniform vec3 uCamLocal;
        uniform float uTime;
        uniform float uPlanetRadius;
        uniform float uWaterLevel;
        uniform float uHasWater;
        uniform float uIsRingworld;
        uniform float uIsBlameCrust;
        uniform float uIsSaltFlat;
        uniform float uVerdant;

        uniform sampler2D uAlb0;
        uniform sampler2D uAlb1;
        uniform sampler2D uAlb2;
        uniform sampler2D uAlb3;
        uniform sampler2D uNR0;
        uniform sampler2D uNR1;
        uniform sampler2D uNR2;
        uniform sampler2D uNR3;

        uniform vec3 uTint0;
        uniform vec3 uTint1;
        uniform vec3 uTint2;
        uniform vec3 uTint3;

        uniform vec3 uFarLow;
        uniform vec3 uFarMid;
        uniform vec3 uFarHigh;
        uniform vec3 uFarPeak;
        uniform vec3 uEmissiveAccent;
        uniform vec3 uSunDir;

        varying vec3 vPlanetPos;
        varying vec3 vTexCoord;
        varying vec4 vW;
        varying vec3 vWorldNorm;

        ${wc}
        ${Xi}

        float trHash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        vec4 sampleTriGrad(sampler2D tex, vec3 p, vec3 dPdx, vec3 dPdy, vec3 wTri, float scale) {
          vec2 uvX = p.zy * scale;
          vec2 uvY = p.xz * scale;
          vec2 uvZ = p.xy * scale;
          vec4 sx = textureGrad(tex, uvX, dPdx.zy * scale, dPdy.zy * scale);
          vec4 sy = textureGrad(tex, uvY, dPdx.xz * scale, dPdy.xz * scale);
          vec4 sz = textureGrad(tex, uvZ, dPdx.xy * scale, dPdy.xy * scale);
          return sx * wTri.x + sy * wTri.y + sz * wTri.z;
        }

        vec3 sampleTriNormalWhiteout(
          sampler2D nrTex,
          vec3 p,
          vec3 dPdx,
          vec3 dPdy,
          vec3 wTri,
          vec3 Nw,
          float scale,
          out float outRough,
          out float outAo
        ) {
          vec4 nrX = textureGrad(nrTex, p.zy * scale, dPdx.zy * scale, dPdy.zy * scale);
          vec4 nrY = textureGrad(nrTex, p.xz * scale, dPdx.xz * scale, dPdy.xz * scale);
          vec4 nrZ = textureGrad(nrTex, p.xy * scale, dPdx.xy * scale, dPdy.xy * scale);

          vec2 xyX = nrX.xy * 2.0 - 1.0;
          vec2 xyY = nrY.xy * 2.0 - 1.0;
          vec2 xyZ = nrZ.xy * 2.0 - 1.0;

          float zX = sqrt(max(0.0, 1.0 - dot(xyX, xyX)));
          float zY = sqrt(max(0.0, 1.0 - dot(xyY, xyY)));
          float zZ = sqrt(max(0.0, 1.0 - dot(xyZ, xyZ)));

          // Golus Whiteout Triplanar Normal Mapping
          vec3 tX = vec3(xyX.xy + Nw.zy, zX * Nw.x);
          vec3 tY = vec3(xyY.xy + Nw.xz, zY * Nw.y);
          vec3 tZ = vec3(xyZ.xy + Nw.xy, zZ * Nw.z);

          vec3 blended = tX.zyx * wTri.x + tY.xzy * wTri.y + tZ.xyz * wTri.z;
          outRough = nrX.z * wTri.x + nrY.z * wTri.y + nrZ.z * wTri.z;
          outAo = nrX.w * wTri.x + nrY.w * wTri.y + nrZ.w * wTri.z;
          return normalize(blended);
        }

        void evalDualScaleLayer(
          sampler2D albTex,
          sampler2D nrTex,
          vec3 p,
          vec3 dPdx,
          vec3 dPdy,
          vec3 wTri,
          vec3 Nw,
          float detailMix,
          float microFade,
          out vec3 outAlb,
          out vec3 outNorm,
          out float outRough,
          out float outAo
        ) {
          const float FINE_SCALE = 0.0625;    // 1 / 16m (divides 256m cleanly)
          const float COARSE_SCALE = 0.0078125; // 1 / 128m (divides 256m cleanly)

          vec4 albC = sampleTriGrad(albTex, p, dPdx, dPdy, wTri, COARSE_SCALE);
          vec3 nC;
          float rC, aoC;
          nC = sampleTriNormalWhiteout(nrTex, p, dPdx, dPdy, wTri, Nw, COARSE_SCALE, rC, aoC);

          if (detailMix < 0.995) {
            vec4 albF = sampleTriGrad(albTex, p, dPdx, dPdy, wTri, FINE_SCALE);
            vec3 nF;
            float rF, aoF;
            nF = sampleTriNormalWhiteout(nrTex, p, dPdx, dPdy, wTri, Nw, FINE_SCALE, rF, aoF);
            outAlb = mix(albF.rgb, albC.rgb, detailMix);
            outNorm = normalize(mix(nF, nC, detailMix));
            outRough = mix(rF, rC, detailMix);
            outAo = mix(aoF, aoC, detailMix);
          } else {
            outAlb = albC.rgb;
            outNorm = nC;
            outRough = rC;
            outAo = aoC;
          }

          // Convert procedural DataTexture sRGB values to linear space
          outAlb = pow(max(outAlb, vec3(0.001)), vec3(2.2));
          outNorm = normalize(mix(Nw, outNorm, microFade));
          outAo = mix(1.0, outAo, microFade);
        }
        `).replace("#include <map_fragment>",`
        vec3 Nw = normalize(vWorldNorm);
        vec3 upDir = uIsRingworld > 0.5
          ? normalize(vec3(0.0, uPlanetRadius - vPlanetPos.y, -vPlanetPos.z))
          : normalize(vPlanetPos);
        float alt = uIsRingworld > 0.5
          ? (uPlanetRadius - length(vec2(uPlanetRadius - vPlanetPos.y, -vPlanetPos.z)))
          : (length(vPlanetPos) - uPlanetRadius);

        vec4 W = max(vW, vec4(0.0));
        float wSum = max(W.x + W.y + W.z + W.w, 1e-4);
        W /= wSum;

        float camDist = length(vPlanetPos - uCamLocal);
        float detailMix = smoothstep(45.0, 220.0, camDist);
        float microFade = 1.0 - smoothstep(900.0, 2600.0, camDist);
        float farMix = smoothstep(6000.0, 42000.0, camDist);

        vec3 triW = pow(abs(Nw), vec3(4.0));
        triW /= max(triW.x + triW.y + triW.z, 1e-4);

        vec3 dPdx = dFdx(vTexCoord);
        vec3 dPdy = dFdy(vTexCoord);

        vec3 blendAlb = vec3(0.0);
        vec3 blendNorm = vec3(0.0);
        float blendRough = 0.0;
        float blendAo = 0.0;

        if (microFade > 0.01) {
          ${id(s)}
        }

        // Smooth macro tint fallback when microFade -> 0
        vec3 macroTint = uTint0 * W.x + uTint1 * W.y + uTint2 * W.z + uTint3 * W.w;
        vec3 nearAlbedo = mix(macroTint * 0.72, blendAlb * 1.35, microFade);
        vec3 triWorldNormal = microFade > 0.01 ? normalize(blendNorm) : Nw;
        float triRoughness = microFade > 0.01 ? mix(0.84, blendRough, microFade) : 0.84;
        float triAo = microFade > 0.01 ? blendAo : 1.0;


        // Macro patches use continuous world coordinates, so the snapped tile
        // origin cannot introduce seams across biomes or cube faces.
        if (uVerdant > 0.5 && microFade > 0.01) {
          vec2 patchUv = (vPlanetPos.xz + vPlanetPos.y * vec2(0.61, -0.37)) * 0.002;
          float field = texture2D(uAlb0, patchUv).a;
          vec3 tint = mix(vec3(0.68, 0.84, 0.91), vec3(1.49, 1.12, 0.74), smoothstep(0.26, 0.74, field));
          nearAlbedo *= mix(vec3(1.0), tint, (W.x + W.y) * microFade);
        }

        // Procedural altitude-wobbled sedimentary rock strata on steep slopes
        float slope = clamp(1.0 - max(dot(Nw, upDir), 0.0), 0.0, 1.0);
        float strataWobble = sin(vPlanetPos.x * 0.032 + vPlanetPos.z * 0.027) * 3.0
                           + sin(vPlanetPos.y * 0.021 - vPlanetPos.x * 0.019) * 1.4;
        float strataWave = sin(alt * 0.065 + strataWobble) * 0.5 + 0.5;
        float fineStrata = sin(alt * 0.28 + strataWobble * 1.7) * 0.5 + 0.5;
        float cliffMask = clamp(smoothstep(0.18, 0.58, slope) + W.z * 0.45, 0.0, 1.0);
        vec3 strataTint = mix(vec3(0.72, 0.66, 0.60), vec3(1.22, 1.12, 0.98), strataWave * 0.7 + fineStrata * 0.3);
        nearAlbedo *= mix(vec3(1.0), strataTint, cliffMask * (1.0 - farMix * 0.75) * 0.85);

        // Wet shoreline darkening & smooth specular sheen
        if (uHasWater > 0.5) {
          float shoreDist = alt - uWaterLevel;
          float wetMask = (1.0 - smoothstep(-0.4, 2.8, shoreDist)) * (1.0 - farMix);
          nearAlbedo = mix(nearAlbedo, nearAlbedo * 0.48, wetMask * 0.78);
          triRoughness = mix(triRoughness, 0.16, wetMask * 0.85);
        }

        // Mirror salt flat crystalline reflection
        if (uIsSaltFlat > 0.5 && uHasWater > 0.5) {
          float saltFlatMask = (1.0 - smoothstep(0.2, 4.5, abs(alt - uWaterLevel))) * (1.0 - farMix);
          triRoughness = mix(triRoughness, 0.14, saltFlatMask * 0.85);
        }

        // Colossal Silicon Glyph Chasms & Blue Leyline Energy Trenches (all distances, walk -> orbit!)
        vec3 triEmissive = vec3(0.0);
        float glyphChasmDarken = 1.0;
        if (uIsBlameCrust > 0.5) {
          float chasmWall = 0.0;
          float blueCore = 0.0;
          float plateCircuit = 0.0;
          evalBlameGlyphGLSL(upDir, uPlanetRadius, camDist, uTime, chasmWall, blueCore, plateCircuit);

          glyphChasmDarken = mix(1.0, 0.22, chasmWall);
          nearAlbedo *= mix(0.78, 1.0, 1.0 - cliffMask * 0.45);
          triRoughness = mix(triRoughness, 0.42, 1.0 - chasmWall * 0.6);

          vec3 sapphireGlow = vec3(0.06, 0.38, 1.38) * (chasmWall * 0.82);
          vec3 electricCyan = vec3(0.16, 0.72, 2.35) * blueCore;
          vec3 hotFilament = vec3(0.82, 0.96, 3.05) * pow(blueCore, 2.2) * 0.85;
          vec3 microGrid = uEmissiveAccent * plateCircuit * 0.28;
          triEmissive = sapphireGlow + electricCyan + hotFilament + microGrid;
        }

        // Smooth 6,000m .. 42,000m blend into orbital farPalette
        vec3 farAlbedo = uFarLow * W.x + uFarMid * W.y + uFarHigh * W.z + uFarPeak * W.w;
        vec3 finalAlbedo = mix(nearAlbedo * triAo, farAlbedo, farMix) * glyphChasmDarken;
        triRoughness = mix(triRoughness, 0.86, farMix * 0.75);

        diffuseColor.rgb *= finalAlbedo;
        `).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor = clamp(triRoughness, 0.08, 0.98);
        `).replace("#include <normal_fragment_maps>",`
        normal = normalize(mix(normal, normalize(mat3(viewMatrix) * triWorldNormal), microFade * (1.0 - farMix * 0.85)));
        `).replace("#include <emissivemap_fragment>",`
        totalEmissiveRadiance += triEmissive;
        `).replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS >= 3 && NUM_DIR_LIGHTS > 0
          if ( receiveShadow ) {
            vec4 csmSc0 = vDirectionalShadowCoord[ 0 ];
            vec3 csmUv0 = csmSc0.xyz / max( csmSc0.w, 1e-6 );
            float csmEdge0 = min( min( csmUv0.x, 1.0 - csmUv0.x ), min( csmUv0.y, 1.0 - csmUv0.y ) );
            float csmIn0 = smoothstep( 0.0, 0.045, csmEdge0 ) * step( 0.0005, csmUv0.z ) * step( csmUv0.z, 0.9995 );
            if ( csmIn0 < 0.999 ) {
              DirectionalLightShadow ds1 = directionalLightShadows[ 1 ];
              float sh1 = getShadow( directionalShadowMap[ 1 ], ds1.shadowMapSize, ds1.shadowIntensity, ds1.shadowBias, ds1.shadowRadius, vDirectionalShadowCoord[ 1 ] );
              vec4 csmSc1 = vDirectionalShadowCoord[ 1 ];
              vec3 csmUv1 = csmSc1.xyz / max( csmSc1.w, 1e-6 );
              float csmEdge1 = min( min( csmUv1.x, 1.0 - csmUv1.x ), min( csmUv1.y, 1.0 - csmUv1.y ) );
              float csmIn1 = smoothstep( 0.0, 0.045, csmEdge1 ) * step( 0.0005, csmUv1.z ) * step( csmUv1.z, 0.9995 );
              float farSh = sh1;
              if ( csmIn1 < 0.999 ) {
                DirectionalLightShadow ds2 = directionalLightShadows[ 2 ];
                float sh2 = getShadow( directionalShadowMap[ 2 ], ds2.shadowMapSize, ds2.shadowIntensity, ds2.shadowBias, ds2.shadowRadius, vDirectionalShadowCoord[ 2 ] );
                vec4 csmSc2 = vDirectionalShadowCoord[ 2 ];
                vec3 csmUv2 = csmSc2.xyz / max( csmSc2.w, 1e-6 );
                float csmEdge2 = min( min( csmUv2.x, 1.0 - csmUv2.x ), min( csmUv2.y, 1.0 - csmUv2.y ) );
                float csmIn2 = smoothstep( 0.0, 0.045, csmEdge2 ) * step( 0.0005, csmUv2.z ) * step( csmUv2.z, 0.9995 );
                farSh = mix( mix( 1.0, sh2, csmIn2 ), sh1, csmIn1 );
              }
              float farMask = mix( farSh, 1.0, csmIn0 );
              reflectedLight.directDiffuse *= farMask;
              reflectedLight.directSpecular *= farMask;
            }
          }
        #endif
        vec3 sunDirNorm = normalize(uSunDir);
        float ringSh = uIsRingworld > 0.5 ? 1.0 : evalOrbitalRingShadow(vPlanetPos, sunDirNorm, uRingShadowInvMat, uRingShadowParams);
        reflectedLight.directDiffuse *= ringSh;
        reflectedLight.directSpecular *= ringSh;
        float localMuSun = dot(upDir, sunDirNorm);
        float localDay = uIsRingworld > 0.5 ? 1.0 : smoothstep(-0.07, 0.14, localMuSun);
        float orbNightMask = mix(1.0, 0.012 + 0.988 * localDay, smoothstep(1800.0, 7200.0, camDist));
        reflectedLight.indirectDiffuse *= orbNightMask;
        reflectedLight.indirectSpecular *= orbNightMask;
        `).replace("#include <dithering_fragment>",`
        #include <dithering_fragment>
        gl_FragColor.a = clamp(dot(diffuseColor.rgb, vec3(0.3333)) + 0.08, 0.08, 0.90);
        `)};const w=new v0({depthPacking:g0});return w.onBeforeCompile=C=>{for(const P of["uCamLocal","uOrbit","uPad","uPlanetRadius","uWaterLevel"])C.uniforms[P]=b[P];C.vertexShader=C.vertexShader.replace("#include <common>",`
        #include <common>
        ${Xr}
        `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float tMorphT, relief;
        transformed += terrainOffset(tMorphT, relief);
        `)},M.userData.customDepthMaterial=w,M.addEventListener("dispose",()=>{w.dispose(),S==null||S.dispose()}),M.userData.uniforms=b,M.userData.updateUniforms=(C,P=0,k=null,A=null,R=null)=>{C&&b.uCamLocal.value.copy(C),b.uTime.value=P,k&&b.uSunDir.value.copy(k).normalize(),A&&b.uRingShadowInvMat.value.copy(A),R&&b.uRingShadowParams.value.copy(R)},M}const Vn=9e5,Zn=["YG","TX","KX","ZY","LX","QM","CX","BH","SY","JW"];function ld(){const t=new Uint8Array(16384);for(let o=0;o<64;o++)for(let a=0;a<64;a++){const i=(a+.5)/64*2-1,s=(o+.5)/64*2-1,r=i*i+s*s,c=Math.exp(-r*42)*1.15,l=Math.exp(-r*7.5)*.34,u=Math.exp(-Math.abs(s)*28)*Math.exp(-Math.abs(i)*3.8)*.28,d=Math.exp(-Math.abs(i)*28)*Math.exp(-Math.abs(s)*3.8)*.28,m=Math.max(0,1-Math.sqrt(r)),p=Math.min(1,(c+l+u+d)*m),h=(o*64+a)*4;t[h]=255,t[h+1]=255,t[h+2]=255,t[h+3]=Math.round(p*255)}const e=new ss(t,64,64,co);return e.minFilter=Me,e.magFilter=Me,e.needsUpdate=!0,e}const cd=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vLocalPos;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;

void main() {
  vLocalPos = normalize(position);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,ud=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uLowColor;
uniform vec3 uMidColor;
uniform vec3 uHighColor;
uniform vec3 uPeakColor;
uniform vec3 uWaterColor;
uniform vec3 uAtmoColor;
uniform vec3 uCloudColor;
uniform float uHasWater;
uniform float uOceanCov;
uniform float uLakeDens;
uniform float uContFreq;
uniform float uMtnFreq;
uniform float uAtmoEnabled;
uniform float uCloudCov;
uniform float uDistMeters;
uniform float uTime;
uniform float uSeedPhase;
uniform float uIsBlameCrust;

varying vec3 vLocalPos;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;

${wc}

float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float vnoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(
      mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
      mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x),
      f.y
    ),
    mix(
      mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
      mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x),
      f.y
    ),
    f.z
  );
}

float fbm2(vec3 p) {
  float s = 0.62 * vnoise(p);
  p = p * 2.04 + vec3(11.3, 7.1, 19.7);
  s += 0.38 * vnoise(p);
  return s;
}

float fbm4(vec3 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p = p * 2.04 + vec3(11.3, 7.1, 19.7);
    a *= 0.5;
  }
  return s;
}

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 p = normalize(vLocalPos);
  vec3 seedOff = vec3(uSeedPhase * 13.7, -uSeedPhase * 9.3, uSeedPhase * 5.1);

  float NoL = dot(N, L);
  float NoV = max(dot(N, V), 0.0);

  // Early exit on deep vacuum night hemisphere when not backlit (zero ambient light in space!)
  float backLitAngle = dot(V, -L);
  if (NoL < -0.14 && uIsBlameCrust < 0.5 && (uAtmoEnabled < 0.5 || backLitAngle < 0.25)) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
    #include <logdepthbuf_fragment>
    return;
  }

  bool farLod = uDistMeters > 110000.0;
  float cont = farLod ? fbm2(p * uContFreq + seedOff) : fbm4(p * uContFreq + seedOff);
  float mtn = farLod
    ? fbm2(p * uMtnFreq * 1.35 + seedOff * 1.7 + vec3(3.1, -4.7, 2.9))
    : fbm4(p * uMtnFreq * 1.35 + seedOff * 1.7 + vec3(3.1, -4.7, 2.9));
  float lakes = farLod ? 0.0 : fbm2(p * 6.5 - seedOff * 0.8 + vec3(9.4, 2.2, -6.1));

  bool isOcean = uHasWater > 0.5 && uOceanCov > 0.01 && cont < uOceanCov;
  bool isLake = !farLod && uHasWater > 0.5 && !isOcean && uLakeDens > 0.05 && mtn < 0.58 && lakes > mix(0.76, 0.54, uLakeDens);

  vec3 albedo;
  float specMask = 0.0;
  if (isOcean || isLake) {
    float depthT = isOcean ? clamp((uOceanCov - cont) / max(uOceanCov, 0.15), 0.0, 1.0) : 0.35;
    albedo = mix(uWaterColor * 1.32, uWaterColor * 0.52, depthT);
    specMask = 1.0;
  } else {
    float h = clamp((cont - uOceanCov) * 1.6 + mtn * 0.85 - 0.25, 0.0, 1.0);
    albedo = mix(uLowColor, uMidColor, smoothstep(0.05, 0.42, h));
    albedo = mix(albedo, uHighColor, smoothstep(0.45, 0.78, h));
    albedo = mix(albedo, uPeakColor, smoothstep(0.78, 0.96, h));
  }

  float diff = max(NoL, 0.0);
  float day = smoothstep(-0.02, 0.16, NoL);

  // Specular sun glint over oceans & lakes
  vec3 H = normalize(L + V);
  float spec = specMask * pow(max(dot(N, H), 0.0), 46.0) * 1.4 * day;

  // Lightweight distance-LOD Coriolis planetary clouds (zero night-side glow!)
  float cloudMask = 0.0;
  float cloudShadow = 1.0;
  if (uAtmoEnabled > 0.5 && uCloudCov > 0.02 && NoL > -0.08) {
    float sw = sin(p.y * 3.14159265) * 0.72 + uTime * 0.00035;
    float cs = cos(sw);
    float sn = sin(sw);
    vec3 su = vec3(p.x * cs - p.z * sn, p.y, p.x * sn + p.z * cs);
    vec3 cp = su * 2.45 + seedOff * 0.6;
    float cn;
    if (farLod) {
      cn = fbm2(cp) * 0.78 + vnoise(su * 5.6 + seedOff) * 0.22;
    } else {
      float macroW = fbm4(cp + vec3(fbm2(cp * 0.65) * 0.72));
      float detailW = fbm2(su * 6.8 + seedOff * 1.1);
      cn = macroW * 0.72 + detailW * 0.28;
    }
    float cThresh = mix(0.68, 0.44, clamp(uCloudCov, 0.0, 1.0));
    cloudMask = smoothstep(cThresh, cThresh + 0.14, cn) * 0.92;
    if (!farLod) {
      float cnSun = fbm2(cp + L * 0.065);
      cloudShadow = mix(1.0, 0.50, smoothstep(cThresh, cThresh + 0.14, cnSun) * 0.72);
    }
  }

  vec3 col;
  if (uAtmoEnabled < 0.5) {
    // Airless rocky moon: Lommel-Seeliger lunar reflectance + cratered terminator relief, strictly black night side
    float ls = diff / max(diff + max(NoV, 0.08), 0.10);
    float relief = 0.80 + 0.38 * mtn;
    col = albedo * uSunColor * (ls * 1.38 * relief * smoothstep(-0.01, 0.05, NoL));
  } else {
    // Atmospheric planet: warm sunset Rayleigh transmittance band right along the terminator, strictly black night side
    float twi = smoothstep(-0.04, 0.06, NoL) * (1.0 - smoothstep(0.06, 0.24, NoL));
    vec3 termWarm = mix(vec3(1.0), vec3(1.24, 0.64, 0.34), twi * 0.62);
    vec3 surfLit = albedo * uSunColor * termWarm * (diff * 1.32 * cloudShadow) + uSunColor * spec;
    if (uIsBlameCrust > 0.5) {
      float cw = 0.0;
      float bc = 0.0;
      float pg = 0.0;
      evalBlameGlyphGLSL(p, 4500.0, uDistMeters, uTime, cw, bc, pg);
      vec3 glyphGlow = vec3(0.06, 0.36, 1.30) * (cw * 0.72) + vec3(0.18, 0.78, 2.40) * bc + vec3(0.82, 0.96, 3.0) * pow(bc, 2.2) * 0.65;
      surfLit += glyphGlow * (0.65 + 0.35 * smoothstep(-0.2, 0.4, NoL));
    }
    vec3 cloudLit = uCloudColor * uSunColor * termWarm * (diff * 1.28);
    col = mix(surfLit, cloudLit, cloudMask);

    // Crisp outer-space atmospheric limb scattering + backlit forward-Mie crescent (halfway 13.5% R intensity)
    float fresCore = pow(1.0 - NoV, 5.5);
    float fresHalo = pow(1.0 - NoV, 2.7) * 0.52;
    float fres = fresCore + fresHalo;
    float limbDay = smoothstep(-0.02, 0.24, NoL);
    float backScatter = pow(max(backLitAngle, 0.0), 5.0) * smoothstep(-0.28, 0.14, NoL);
    vec3 limbTint = mix(uAtmoColor, vec3(0.45, 0.85, 1.35), fresCore * 0.65);
    limbTint = mix(limbTint, uAtmoColor * vec3(1.24, 0.70, 0.42), twi * 0.55);
    col += limbTint * fres * (limbDay * 1.65 + backScatter * 1.45);
  }

  gl_FragColor = vec4(col, 1.0);
  #include <logdepthbuf_fragment>
}
`,dd=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vLocalPos;
varying vec3 vWorldPos;
void main() {
  vLocalPos = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,hd=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uSunColor;
uniform vec3 uSunDir;
uniform float uInnerR;
uniform float uOuterR;
uniform float uPlanetR;
uniform vec3 uPlanetCenter;
varying vec3 vLocalPos;
varying vec3 vWorldPos;

void main() {
  float r = length(vLocalPos.xz);
  float u = clamp((r - uInnerR) / max(uOuterR - uInnerR, 1.0), 0.0, 1.0);
  float edge = smoothstep(0.0, 0.08, u) * smoothstep(1.0, 0.90, u);
  float bands = 0.55 + 0.45 * sin(u * 62.0) * cos(u * 23.0 + 1.2);
  float cassini = 1.0 - smoothstep(0.56, 0.60, u) * (1.0 - smoothstep(0.64, 0.68, u)) * 0.88;

  // Planet shadow on ring
  vec3 rel = vWorldPos - uPlanetCenter;
  float proj = dot(rel, uSunDir);
  float shadow = 1.0;
  if (proj < 0.0) {
    float perp = length(rel - uSunDir * proj);
    shadow = smoothstep(uPlanetR * 0.96, uPlanetR * 1.04, perp);
  }

  vec3 col = mix(uColorA, uColorB, bands) * uSunColor * (0.015 + 1.12 * shadow);
  float alpha = edge * cassini * (0.42 + 0.42 * bands);
  if (alpha < 0.02) discard;
  gl_FragColor = vec4(col, alpha);
  #include <logdepthbuf_fragment>
}
`;function Qr(n,t,e){return`${n},${t},${e}`}function qs(n,t,e,o,a){const i=Zn[Math.floor(n()*Zn.length)%Zn.length],s=1e3+Math.floor(n()*9e3),r=Math.abs((t*73+e*31+o*17+a)%97);return`${i}-${s}${r<10,""}`}function Kr(n,t=.16){const e=n()*Math.PI*2,o=(n()*2-1)*t,a=Math.sqrt(Math.max(.01,1-o*o));return[a*Math.cos(e),o,a*Math.sin(e)]}function md(n,t,e){const o=n()*Math.PI*2,a=new z(Math.cos(o),(n()-.5)*.04,Math.sin(o));return a.applyEuler(new uo(t||0,0,e||0)),a.normalize(),[a.x,a.y,a.z]}class fd{constructor(t,e="YG-4092"){this.scene=t,this.group=new Mt,this.group.name="InfiniteUniverseProxies",this.scene.add(this.group),this.galaxySalt="TAISHU-GALAXY-V1",this.sectorCache=new Map,this.proxyMap=new Map,this.activeBody=null,this.universeOrigin=[0,0,0],this.anchoredHomeSectorKey=null,this.anchoredHomeSeed=null,this._pendingHome=null,this._sharedSphereGeo=new ne(1,48,32),this._sharedMegaTorusGeo=new rn(1,.045,8,48),this._sharedBeaconTex=ld(),this._scratchVecA=new z,this._scratchVecB=new z,this._scratchSun=new z(.5,.4,-.76).normalize(),this._scratchSunColor=new ot(16774370),this.warpToSeed(e)}prepareWarp(t){var o;const e=String(t||"YG-4092").trim()||"YG-4092";if(((o=this._pendingHome)==null?void 0:o.seed)!==e){const[a,i,s]=Ra(`home:${e}`),r=a%2001-1e3,c=i%2001-1e3,l=s%2001-1e3;this._pendingHome={seed:e,sector:this._generateSector(r,c,l,e)}}return this._pendingHome.sector.bodies[0].spec}warpToSeed(t){this.prepareWarp(t);const{seed:e,sector:o}=this._pendingHome;this._pendingHome=null,this._clearAllProxies(),this.sectorCache.clear(),this.anchoredHomeSectorKey=o.key,this.anchoredHomeSeed=e,this.sectorCache.set(o.key,o);const a=o.bodies[0];return this.activeBody=a,this.universeOrigin=[a.universePos[0],a.universePos[1],a.universePos[2]],this._syncNeighborhoodProxies(),a}_getOrCreateSector(t,e,o){const a=Qr(t,e,o),i=this.sectorCache.get(a);if(i)return i;const s=a===this.anchoredHomeSectorKey?this.anchoredHomeSeed:null,r=this._generateSector(t,e,o,s);return this.sectorCache.set(a,r),this._trimSectorCache(),r}_generateSector(t,e,o,a){var g,_;const i=Qr(t,e,o),s=a?`sector:anchored:${a}`:`sector:${this.galaxySalt}:${t}:${e}:${o}`,r=Vo(s),c=r();let l="solitary";c<.36?l="solitary":c<.72?l="planet_moon":c<.88?l="multi_planet":l="ringed_system";const u=t*Vn,d=e*Vn,m=o*Vn,p=[],h=(x,S,b,M={})=>{const y=Ai(x,{lat:0,lon:0},{role:b,sectorArchetype:l,...M}),w=u+S[0],C=d+S[1],P=m+S[2],A={id:`${i}#${p.length}:${y.seed}`,sector:{sx:t,sy:e,sz:o},sectorArchetype:l,role:b,seed:y.seed,spec:y,universePos:[w,C,P],scenePos:new z};return p.push(A),A},f=[(r()-.5)*9e4,(r()-.5)*24e3,(r()-.5)*9e4],v=a||qs(r,t,e,o,0);if(l==="solitary")h(v,f,"primary",{forceNoRing:!0});else if(l==="planet_moon"){const x=h(v,f,"primary",{forceNoRing:!0}),S=Kr(r,.18),b=115e3+r()*7e4,M=[f[0]+S[0]*b,f[1]+S[1]*b,f[2]+S[2]*b],y=Math.max(1650,Math.round(x.spec.planetRadius*.44)),w=Math.round(Math.min(y,1650+r()*650));h(qs(r,t,e,o,1),M,"moon",{forceNoRing:!0,radiusOverride:w})}else if(l==="multi_planet"){h(v,f,"primary",{forceNoRing:!0});const x=1+(r()<.48?1:0);for(let S=0;S<x;S++){let b=null;for(let M=0;M<28;M++){const y=Kr(r,.14),w=34e4+r()*32e4,C=[f[0]+y[0]*w,f[1]+y[1]*w,f[2]+y[2]*w];let P=!0;for(let k=0;k<p.length;k++){const A=u+C[0]-p[k].universePos[0],R=d+C[1]-p[k].universePos[1],F=m+C[2]-p[k].universePos[2];if(Math.hypot(A,R,F)<3e5){P=!1;break}}if(P){b=C;break}}b&&h(qs(r,t,e,o,S+1),b,"planet",{forceNoRing:!0})}}else{const x=h(v,f,"primary",{forceRing:!0,radiusOverride:Math.round(5400+r()*1300)}),S=((g=x.spec.ringConfig)==null?void 0:g.tiltX)??.35,b=((_=x.spec.ringConfig)==null?void 0:_.tiltZ)??0,M=1+(r()<.42?1:0);for(let y=0;y<M;y++){const w=md(r,S,b),C=135e3+y*58e3+r()*52e3,P=[f[0]+w[0]*C,f[1]+w[1]*C,f[2]+w[2]*C],k=Math.round(1650+r()*620);h(qs(r,t,e,o,y+1),P,"moon",{forceNoRing:!0,radiusOverride:k})}}return{sx:t,sy:e,sz:o,key:i,archetype:l,bodies:p}}_trimSectorCache(){if(this.sectorCache.size>125)for(const t of this.sectorCache.keys()){if(this.sectorCache.size<=90)break;const e=this.sectorCache.get(t);if(!this.activeBody)break;const o=Math.abs(e.sx-this.activeBody.sector.sx),a=Math.abs(e.sy-this.activeBody.sector.sy),i=Math.abs(e.sz-this.activeBody.sector.sz);(o>2||a>2||i>2)&&this.sectorCache.delete(t)}}_buildProxyForBody(t){var g,_,x,S,b,M,y,w,C,P,k,A,R,F,I,E,D,B,T,W,N,L;const e=t.spec,o=e.planetRadius||4e3,a=new Mt;a.name=`DistantPlanet_${e.seed}`;const i=[],[s]=Ra(e.seed),r=s%1e3/1e3,c=e.worldType==="blame_megacity_crust"||e.biome==="blame_megacity_crust",l=c?Sc(e.seed):null;l&&i.push(l);const u={uSunDir:{value:this._scratchSun.clone()},uSunColor:{value:new ot(((g=e.palette)==null?void 0:g.sunColor)??16774370)},uLowColor:{value:new ot(((_=e.farPalette)==null?void 0:_.low)??((x=e.palette)==null?void 0:x.groundLow)??3892777)},uMidColor:{value:new ot(((S=e.farPalette)==null?void 0:S.mid)??((b=e.palette)==null?void 0:b.groundMid)??6393403)},uHighColor:{value:new ot(((M=e.farPalette)==null?void 0:M.high)??((y=e.palette)==null?void 0:y.groundHigh)??9137750)},uPeakColor:{value:new ot(((w=e.farPalette)==null?void 0:w.peak)??15262424)},uWaterColor:{value:new ot(((C=e.palette)==null?void 0:C.waterColor)??1530490)},uAtmoColor:{value:new ot(((P=e.palette)==null?void 0:P.skyHorizon)??7055065)},uCloudColor:{value:new ot(((k=e.atmosphere)==null?void 0:k.cloudColor)??16777215)},uHasWater:{value:(A=e.terrain)!=null&&A.hasWater?1:0},uOceanCov:{value:Number(((R=e.terrain)==null?void 0:R.oceanCoverage)??0)},uLakeDens:{value:Number(((F=e.terrain)==null?void 0:F.lakeDensity)??0)},uContFreq:{value:Number(((I=e.terrain)==null?void 0:I.continentFreq)??2.2)},uMtnFreq:{value:Number(((E=e.terrain)==null?void 0:E.mountainFreq)??3.2)},uAtmoEnabled:{value:((D=e.atmosphere)==null?void 0:D.enabled)!==!1?1:0},uCloudCov:{value:Number(((B=e.atmosphere)==null?void 0:B.cloudCoverage)??0)},uDistMeters:{value:25e4},uTime:{value:0},uSeedPhase:{value:r},uIsBlameCrust:{value:c?1:0},uGlyphTex:{value:l||this._sharedBeaconTex}},d=new It({uniforms:u,vertexShader:cd,fragmentShader:ud,toneMapped:!1}),m=new Pt(this._sharedSphereGeo,d);m.scale.setScalar(o),m.frustumCulled=!0,a.add(m),i.push(d);let p=null;if(e.hasPlanetaryRing&&e.ringConfig){const Z=o*e.ringConfig.innerMul,V=o*e.ringConfig.outerMul,H=new Io(Z,V,96,1);H.rotateX(-Math.PI/2),p={uColorA:{value:new ot(e.ringConfig.colorA)},uColorB:{value:new ot(e.ringConfig.colorB)},uSunColor:{value:new ot(((T=e.palette)==null?void 0:T.sunColor)??16774370)},uSunDir:{value:this._scratchSun.clone()},uInnerR:{value:Z},uOuterR:{value:V},uPlanetR:{value:o},uPlanetCenter:{value:new z}};const O=new It({uniforms:p,vertexShader:dd,fragmentShader:hd,side:Tt,transparent:!0,depthWrite:!1,toneMapped:!1}),U=new Pt(H,O);U.rotation.set(e.ringConfig.tiltX,0,e.ringConfig.tiltZ),a.add(U),i.push(H,O)}if(e.skyMegastructure){const Z=new tc({color:e.skyMegastructure.glowColor??3732223,transparent:!0,opacity:.72,toneMapped:!1}),V=new Pt(this._sharedMegaTorusGeo,Z),H=e.skyMegastructure.position||[0,0,0],O=Math.max(o*.45,Math.min(o*1.85,(e.skyMegastructure.scale||o)*.42));e.skyMegastructure.type==="orbital_ring"?(V.scale.setScalar(o*1.42),V.rotation.set(.32,.2,.18)):(V.position.set(H[0]*.55,H[1]*.55,H[2]*.55),V.scale.setScalar(O),V.rotation.set(e.skyMegastructure.tiltRad||.4,.5,.2)),a.add(V),i.push(Z)}const h=new ot(((W=e.atmosphere)==null?void 0:W.enabled)!==!1?((N=e.palette)==null?void 0:N.skyHorizon)??12114175:((L=e.farPalette)==null?void 0:L.high)??13159636).lerp(new ot(16777215),.42),f=new _0({map:this._sharedBeaconTex,color:h,transparent:!0,opacity:0,blending:Dt,depthWrite:!1,toneMapped:!1}),v=new w0(f);return v.visible=!1,a.add(v),i.push(f),this.group.add(a),{group:a,uniforms:u,ringUniforms:p,beaconSprite:v,beaconMat:f,beaconBaseColor:h,body:t,disposables:i}}_disposeProxy(t){var e;if(t){this.group.remove(t.group);for(const o of t.disposables)(e=o==null?void 0:o.dispose)==null||e.call(o);t.disposables.length=0}}_clearAllProxies(){for(const t of this.proxyMap.values())this._disposeProxy(t);this.proxyMap.clear()}_syncNeighborhoodProxies(){if(!this.activeBody)return;const{sx:t,sy:e,sz:o}=this.activeBody.sector,a=new Set;for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++){const r=this._getOrCreateSector(t+s,e,o+i);for(let c=0;c<r.bodies.length;c++){const l=r.bodies[c];if(l.scenePos.set(l.universePos[0]-this.universeOrigin[0],l.universePos[1]-this.universeOrigin[1],l.universePos[2]-this.universeOrigin[2]),l.id===this.activeBody.id)continue;a.add(l.id);let u=this.proxyMap.get(l.id);u||(u=this._buildProxyForBody(l),this.proxyMap.set(l.id,u)),u.body=l,u.group.position.copy(l.scenePos),u.group.visible=l.scenePos.length()<145e4,u.ringUniforms&&u.ringUniforms.uPlanetCenter.value.copy(l.scenePos)}}for(const[i,s]of this.proxyMap.entries())a.has(i)||(this._disposeProxy(s),this.proxyMap.delete(i))}update(t,e,o,a=null,i=null){o&&this._scratchSun.copy(o).normalize(),a instanceof ot?this._scratchSunColor.copy(a):typeof a=="number"&&this._scratchSunColor.setHex(a);const s=(Number(e||0)%3600+3600)%3600;for(const r of this.proxyMap.values()){const c=r.body.scenePos;i?this._scratchVecA.copy(i).sub(c):this._scratchVecA.copy(c).negate();const l=this._scratchVecA.length();if(r.group.visible=l<145e4,!!r.group.visible&&(r.uniforms.uSunDir.value.copy(this._scratchSun),r.uniforms.uSunColor.value.copy(this._scratchSunColor),r.uniforms.uDistMeters.value=l,r.uniforms.uTime.value=s,r.ringUniforms&&(r.ringUniforms.uSunDir.value.copy(this._scratchSun),r.ringUniforms.uSunColor.value.copy(this._scratchSunColor),r.ringUniforms.uPlanetCenter.value.copy(c)),r.beaconSprite&&r.beaconMat)){const u=$.smoothstep(l,14e4,28e4)*(1-$.smoothstep(l,115e4,145e4));if(u>.01){this._scratchVecA.divideScalar(Math.max(l,1));const d=$.clamp(.5+.5*this._scratchVecA.dot(this._scratchSun),.06,1);r.beaconSprite.visible=!0;const m=l*.0135*(.62+.48*d);r.beaconSprite.scale.set(m,m,1),r.beaconMat.opacity=u*(.34+.56*d),r.beaconMat.color.copy(r.beaconBaseColor).multiply(this._scratchSunColor)}else r.beaconSprite.visible=!1}}}checkHandoff(t){if(!this.activeBody||!t)return null;const e=this.activeBody.spec.planetRadius||4e3,o=t.length()-e;if(o<Math.max(7e3,e*2.2))return null;let a=null,i=1/0;for(const c of this.proxyMap.values()){const l=c.body,u=l.spec.planetRadius||4e3,d=t.distanceTo(l.scenePos)-u;d<i&&(i=d,a=l)}if(!a)return null;const s=a.spec.planetRadius||4e3,r=Math.max(28e3,s*6);return i<r&&i<o*.88?this.handoffToBody(a):null}handoffToBody(t){var o;if(!t||t.id===((o=this.activeBody)==null?void 0:o.id))return null;const e=new z(t.universePos[0]-this.universeOrigin[0],t.universePos[1]-this.universeOrigin[1],t.universePos[2]-this.universeOrigin[2]);return this.activeBody=t,this.universeOrigin=[t.universePos[0],t.universePos[1],t.universePos[2]],this._syncNeighborhoodProxies(),{body:t,shift:e}}getNearestApproachScale(t){if(!t)return 1;let e=10;if(this.activeBody){const a=this.activeBody.spec.planetRadius||4e3,i=Math.max(0,t.length()-a);e=Math.min(e,i/Math.max(a,2e3))}for(const a of this.proxyMap.values()){const i=a.body,s=i.spec.planetRadius||4e3,r=Math.max(0,t.distanceTo(i.scenePos)-s);e=Math.min(e,r/Math.max(s,2e3))}const o=$.smoothstep(e,1.8,28);return $.lerp(.025,1,o*o)}raycastDistantBodies(t,e=.036){if(!t)return null;const o=t.ray.origin,a=t.ray.direction;let i=null,s=1/0;for(const r of this.proxyMap.values()){const c=r.body,l=c.spec.planetRadius||4e3;this._scratchVecA.copy(c.scenePos).sub(o);const u=this._scratchVecA.length();if(u<1e3)continue;const d=this._scratchVecA.dot(a);if(d<=0)continue;const m=Math.max(0,u*u-d*d),p=Math.sqrt(m),h=Math.atan2(p,d),f=Math.atan2(l*1.45,u),v=Math.max(f,e);if(h<=v){const g=h/v;g<s&&(s=g,i={body:c,distanceM:u,point:c.scenePos.clone()})}}return i}getNeighborBodiesSorted(){const t=[];for(const e of this.proxyMap.values()){const o=e.body;t.push({body:o,distanceM:o.scenePos.length()})}return t.sort((e,o)=>e.distanceM-o.distanceM),t}getDebugBodiesSummary(){var o,a,i,s;const t=this.activeBody,e=this.getNeighborBodiesSorted().map(({body:r,distanceM:c})=>{var l,u,d,m;return{id:r.id,seed:r.seed,nameZh:r.spec.nameZh,role:r.role,biome:r.spec.biome,biomeNameZh:r.spec.biomeNameZh,planetRadius:r.spec.planetRadius,sizeClassZh:r.spec.sizeClassZh,hydrologyMode:(l=r.spec.terrain)==null?void 0:l.hydrologyMode,oceanCoverage:(u=r.spec.terrain)==null?void 0:u.oceanCoverage,lakeDensity:(d=r.spec.terrain)==null?void 0:d.lakeDensity,mountainStyle:(m=r.spec.terrain)==null?void 0:m.mountainStyle,hasPlanetaryRing:!!r.spec.hasPlanetaryRing,hasSkyMega:!!r.spec.skyMegastructure,hasSurfaceMega:!!r.spec.surfaceMegastructure,sectorArchetype:r.sectorArchetype,distanceM:Math.round(c),scenePos:[Math.round(r.scenePos.x),Math.round(r.scenePos.y),Math.round(r.scenePos.z)]}});return{active:t?{id:t.id,seed:t.seed,nameZh:t.spec.nameZh,biome:t.spec.biome,biomeNameZh:t.spec.biomeNameZh,planetRadius:t.spec.planetRadius,sizeClassZh:t.spec.sizeClassZh,hydrologyMode:(o=t.spec.terrain)==null?void 0:o.hydrologyMode,oceanCoverage:(a=t.spec.terrain)==null?void 0:a.oceanCoverage,lakeDensity:(i=t.spec.terrain)==null?void 0:i.lakeDensity,mountainStyle:(s=t.spec.terrain)==null?void 0:s.mountainStyle,hasPlanetaryRing:!!t.spec.hasPlanetaryRing,hasSkyMega:!!t.spec.skyMegastructure,hasSurfaceMega:!!t.spec.surfaceMegastructure,sectorArchetype:t.sectorArchetype}:null,totalBodiesInNeighborhood:e.length+(t?1:0),neighborCount:e.length,neighbors:e.slice(0,16)}}dispose(){this._pendingHome=null,this._clearAllProxies(),this._sharedSphereGeo.dispose(),this._sharedMegaTorusGeo.dispose(),this._sharedBeaconTex.dispose(),this.sectorCache.clear(),this.scene&&this.group&&this.scene.remove(this.group)}}const Yt=33,vo=Yt-1,Qe=Yt+2,pd=4*Yt,ca=Yt*Yt+pd,Ga=256,vd=1/3,Go=1/6,$s=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]];function Cc(n){const t=String(n??"YG-4092");let e=1779033703,o=3144134277,a=1013904242,i=2773480762;for(let s=0;s<t.length;s++){const r=t.charCodeAt(s);e=o^Math.imul(e^r,597399067),o=a^Math.imul(o^r,2869860233),a=i^Math.imul(a^r,951274213),i=e^Math.imul(i^r,2716044179)}return e=Math.imul(a^e>>>18,597399067),o=Math.imul(i^o>>>22,2869860233),a=Math.imul(e^a>>>17,951274213),i=Math.imul(o^i>>>19,2716044179),e^=o^a^i,o^=e,a^=e,i^=e,[e>>>0,o>>>0,a>>>0,i>>>0]}function gd(n){let[t,e,o,a]=Cc(n);const i=()=>{t|=0,e|=0,o|=0,a|=0;const s=(t+e|0)+a|0;return a=a+1|0,t=e^e>>>9,e=o+(o<<3)|0,o=o<<21|o>>>11,o=o+s|0,(s>>>0)/4294967296};for(let s=0;s<12;s++)i();return i}class yd{constructor(t){const e=gd(t),o=new Uint8Array(256);for(let a=0;a<256;a++)o[a]=a;for(let a=255;a>0;a--){const i=Math.floor(e()*(a+1)),s=o[a];o[a]=o[i],o[i]=s}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let a=0;a<512;a++)this.perm[a]=o[a&255],this.permMod12[a]=this.perm[a]%12}noise3D(t,e,o){const a=this.perm,i=this.permMod12,s=(t+e+o)*vd,r=Math.floor(t+s),c=Math.floor(e+s),l=Math.floor(o+s),u=(r+c+l)*Go,d=t-(r-u),m=e-(c-u),p=o-(l-u);let h,f,v,g,_,x;d>=m?m>=p?(h=1,f=0,v=0,g=1,_=1,x=0):d>=p?(h=1,f=0,v=0,g=1,_=0,x=1):(h=0,f=0,v=1,g=1,_=0,x=1):m<p?(h=0,f=0,v=1,g=0,_=1,x=1):d<p?(h=0,f=1,v=0,g=0,_=1,x=1):(h=0,f=1,v=0,g=1,_=1,x=0);const S=d-h+Go,b=m-f+Go,M=p-v+Go,y=d-g+2*Go,w=m-_+2*Go,C=p-x+2*Go,P=d-1+3*Go,k=m-1+3*Go,A=p-1+3*Go,R=r&255,F=c&255,I=l&255,E=i[R+a[F+a[I]]],D=i[R+h+a[F+f+a[I+v]]],B=i[R+g+a[F+_+a[I+x]]],T=i[R+1+a[F+1+a[I+1]]];let W=0,N=.6-d*d-m*m-p*p;if(N>=0){N*=N;const q=$s[E];W=N*N*(q[0]*d+q[1]*m+q[2]*p)}let L=0,Z=.6-S*S-b*b-M*M;if(Z>=0){Z*=Z;const q=$s[D];L=Z*Z*(q[0]*S+q[1]*b+q[2]*M)}let V=0,H=.6-y*y-w*w-C*C;if(H>=0){H*=H;const q=$s[B];V=H*H*(q[0]*y+q[1]*w+q[2]*C)}let O=0,U=.6-P*P-k*k-A*A;if(U>=0){U*=U;const q=$s[T];O=U*U*(q[0]*P+q[1]*k+q[2]*A)}return 32*(W+L+V+O)}fbm3D(t,e,o,a=4,i=2.03,s=.5){let r=0,c=.5,l=1,u=0;for(let d=0;d<a;d++)r+=c*this.noise3D(t*l,e*l,o*l),u+=c,l*=i,c*=s;return u>0?r/u:0}ridged3D(t,e,o,a=4,i=2.12,s=.5){let r=0,c=.5,l=1,u=1,d=0;for(let m=0;m<a;m++){let p=1-Math.abs(this.noise3D(t*l,e*l,o*l));p*=p*u,u=p*1.8,u>1?u=1:u<0&&(u=0),r+=p*c,d+=c,l*=i,c*=s}return d>0?r/d:0}billow3D(t,e,o,a=3,i=2,s=.5){let r=0,c=.5,l=1,u=0;for(let d=0;d<a;d++)r+=c*Math.abs(this.noise3D(t*l,e*l,o*l)),u+=c,l*=i,c*=s;return u>0?r/u:0}}function Ae(n){return n<0?0:n>1?1:n}function Ie(n,t,e){const o=Ae((e-n)/(t-n));return o*o*(3-2*o)}function Wo(n,t,e){return n+(t-n)*e}function Qo(n,t){if(!t||t<=1)return n;const e=n*t,o=Math.floor(e),a=e-o;return(o+Ie(.18,.82,a))/t}function Jr(n,t,e,o){let a=Math.imul(n,374761393)+Math.imul(t,668265263)+Math.imul(e,2147483647)+Math.imul(o,1442695041)|0;return a=Math.imul(a^a>>>13,1274126177),a^=a>>>16,a>>>0}function bd(n,t,e,o,a,i,s,r){const c=n/o,l=t/o,u=e/o,d=Math.floor(c),m=Math.floor(l),p=Math.floor(u);let h=0;for(let f=-1;f<=1;f++)for(let v=-1;v<=1;v++)for(let g=-1;g<=1;g++){const _=d+g,x=m+v,S=p+f,b=Jr(_,x,S,a);if((b&255)/255>i)continue;const M=Jr(_+17,x-31,S+53,a),y=_+.2+.6*((b>>>8&255)/255),w=x+.2+.6*((b>>>16&255)/255),C=S+.2+.6*((b>>>24&255)/255),P=c-y,k=l-w,A=u-C,R=Math.sqrt(P*P+k*k+A*A),F=.24+.2*((M&255)/255);if(R>=F*1.35)continue;const I=R/F;if(I<1){const D=1-I*I;h-=s*D*D}const E=(I-.94)/.16;h+=r*Math.exp(-E*E)}return h}function Di(n,t,e,o=[0,0,0]){let a,i,s;switch(n){case 0:a=1,i=e,s=-t;break;case 1:a=-1,i=e,s=t;break;case 2:a=t,i=1,s=-e;break;case 3:a=t,i=-1,s=e;break;case 4:a=t,i=e,s=1;break;default:a=-t,i=e,s=-1;break}const r=a*a,c=i*i,l=s*s;return o[0]=a*Math.sqrt(Math.max(0,1-.5*(c+l)+c*l/3)),o[1]=i*Math.sqrt(Math.max(0,1-.5*(l+r)+l*r/3)),o[2]=s*Math.sqrt(Math.max(0,1-.5*(r+c)+r*c/3)),o}function xd(n,t,e){const o=Math.abs(n),a=Math.abs(t),i=Math.abs(e);let s,r,c;o>=a&&o>=i?(s=n>=0?0:1,r=n>=0?-e:e,c=t):a>=o&&a>=i?(s=t>=0?2:3,r=n,c=t>=0?-e:e):(s=e>=0?4:5,r=e>=0?n:-n,c=t);const l=2*(r*r-c*c),u=Math.sqrt(Math.max(0,(3+l)**2-24*r*r)),d=r*Math.sqrt(12/(3+l+u)),m=c*Math.sqrt(12/(3-l+u));return{face:s,u:d,v:m}}function Ii(n,t,e,o){const a=Math.PI/6*o,i=n*(Math.PI/3),s=t*a,r=i+e*(Math.PI/6);return{x:s,theta:r}}function Ei(n){const t=n||{},e=String(t.seed||"YG-4092"),o=Cc(e)[0],a=new yd(e),i=t.worldType||"natural",s=t.biome||"mirror_salt_flat",r=i==="ringworld_interior",c=i==="blame_megacity_crust"||s==="blame_megacity_crust",l=c&&!r?_c(xc(e)):null,u=Number(t.planetRadius??(r?6800:4200)),d=t.terrain||{},m=!!d.hasWater,p=Number(d.waterLevel??0),h=Number(d.heightScale??34),f=Number(d.freq??.0025)*.28,v=Number(d.ridgeWeight??.45),g=Number(d.terraceSteps??0),_=t.atmosphere&&t.atmosphere.enabled===!1;d.hydrologyMode;const x=Number(d.oceanCoverage??(m?.42:0)),S=Number(d.lakeDensity??(m?.5:0)),b=Number(d.continentFreq??2.1),M=Number(d.lakeFreq??7.2),y=d.mountainStyle||"cordillera_belts",w=Number(d.mountainFreq??3.4),C=Number(d.mountainSharpness??1.45),P=Number(d.peakScale??1),k=h*4.4,A=t.surfaceMegastructure||null,R=A?Number(A.anchorX??0):0,F=A?Number(A.anchorZ??-400):-400,I=A?Number(A.padRadius??110):110,E=(A==null?void 0:A.padMode)||"flat_terrace",D=Number((A==null?void 0:A.yaw)??0),B=Math.sin(D),T=Math.cos(D);let W=[0,u,0],N=[0,u,0];if(r){const J=-F/u;W=[R,u*(1-Math.cos(J)),-u*Math.sin(J)],N=[0,0,0]}else{const J=Math.hypot(R,u,F);W=[R/J*u,u/J*u,F/J*u],N=[0,u,0]}function L(J,Q,et,gt,_t){const St=1/Math.max(u,1),kt=r?gt*St:J*St,Rt=r?Math.cos(_t):Q*St,Et=r?Math.sin(_t):et*St,te=a.fbm3D(kt*b*.6+3.7,Rt*b*.6-5.1,Et*b*.6+2.3,2,2,.5),Ht=a.fbm3D(kt*b*.6-8.3,Rt*b*.6+6.7,Et*b*.6-4.1,2,2,.5),Wt=a.fbm3D(kt*b*.6+12.1,Rt*b*.6+1.9,Et*b*.6-9.4,2,2,.5),Kt=a.fbm3D((kt+te*.28)*b,(Rt+Ht*.28)*b,(Et+Wt*.28)*b,4,2.04,.52),Xt=Ae(Kt*.5+.5),se=(kt+te*.22)*w,ue=(Rt+Ht*.22)*w,K=(Et+Wt*.22)*w;let Lt=.5;if(y==="cordillera_belts"){const Ft=1-Math.abs(a.fbm3D(se+14.2,ue-8.7,K+5.9,3,2.05,.5))*1.95;Lt=Math.pow(Ae(Ft),1.55)}else y==="clustered_massifs"?Lt=Ie(.1,.66,a.fbm3D(se-6.4,ue+11.3,K-3.8,3,2.02,.5)*.5+.5):y==="alpine_spires"?Lt=Math.pow(Ae(a.ridged3D(se+21.1,ue-13.4,K+9.2,4,2.1,.5)),1.45):Lt=.22+.58*Ae(a.fbm3D(se+4.5,ue+7.2,K-12.6,3,2,.5)*.5+.5);const fe=f*.58,Oe=a.fbm3D(J*fe+11.3,Q*fe-7.1,et*fe+4.9,3,2.02,.5),Gt=a.fbm3D(J*fe-19.7,Q*fe+23.4,et*fe-13.2,3,2.02,.5),Ze=a.fbm3D(J*fe+31.1,Q*fe+5.7,et*fe-29.8,3,2.02,.5),De=.55/Math.max(f,1e-5),wo=(J+Oe*De)*f,pe=(Q+Gt*De)*f,_e=(et+Ze*De)*f,Te=a.fbm3D(wo*.52,pe*.52,_e*.52,4,2.03,.5),Ye=a.fbm3D(wo*1.45,pe*1.45,_e*1.45,4,2.05,.5),je=a.ridged3D(wo*1.25+17.3,pe*1.25-9.7,_e*1.25+5.1,4,2.12,.5),Nt=a.billow3D(wo*2.1-8.2,pe*2.1+14.5,_e*2.1-3.6,3,2,.5),ce=Math.pow(Ae(je),C)*Lt*P*k;let Vt=0;switch(s){case"verdant_hills":{const Ft=a.fbm3D(J*.0044+3.1,Q*.0044-2.7,et*.0044+5.4,3,2.02,.5)*26+(a.billow3D(J*.0032-7.3,Q*.0032+4.1,et*.0032-1.9,3,2,.5)-.35)*20,Bt=a.fbm3D(J*.013-11.2,Q*.013+8.6,et*.013+2.3,2,2,.5)*5.2;Vt=Ft+Bt+ce*1.18+14;break}case"mirror_salt_flat":{const Ft=Ie(.28,.68,Lt*.72+je*.36),Bt=p+2.4+Ye*1.8,ie=Qo(Ae(je),5)*k*.92*P;Vt=Bt+Ft*ie;break}case"basalt_pillars":{const Ft=Te*.45+(je-.25)*v+Ye*.22,Bt=Ae(Ft*.55+.46),ie=Qo(Bt,g>1?g:9),dt=Qo(Ae(Nt),4)*7.5;Vt=(ie*1.35-.42)*k+ce*.62+dt;break}case"floating_karst":{const Ft=Math.pow(Ae(je),1.35),Bt=Qo(Ft,g>1?g:7);Vt=Te*k*.38+Bt*k*.95*(.45+.85*Lt)*P-14;break}case"methane_archipelago":{const Ft=(Xt-.35)*k*.75;Vt=p+Ft+ce*.88+Ye*12;break}case"crystal_tundra":{const Ft=Te*.34+Nt*.16,Bt=Math.pow(Ae(je),1.65)*(.55+v*.45)*(.35+.85*Lt);Vt=(Ft+Bt*P)*k+Ye*11-8;break}case"crimson_caldera":{const Ft=Te*.42+je*.68;Vt=(Qo(Ae(Ft*.5+.45),6)-.32)*k*.95+ce*.85+Nt*18;break}case"obsidian_dunes":{const Ft=wo*3.4+_e*2.1+Ye*2.2,Bt=Math.pow(1-Math.abs(Math.sin(Ft)),1.35);Vt=Te*k*.42+Bt*k*.36+ce*.65;break}case"sandstone_canyon":{const Ft=Qo(Ae(Te*.45+.48+Lt*.38),9),Bt=Math.abs(a.fbm3D(wo*.68+5.2,pe*.68-3.1,_e*.68+8.4,3,2,.5)),ie=Math.exp(-Bt*Bt*34)*k*.46;Vt=(Ft-.24)*k*1.05*P+ce*.45-ie+Ye*6.5;break}case"biolum_mycelium":{Vt=(Qo(Ae(Nt*.65+Te*.35+.3),5)-.28)*k*.62+ce*.72+Ye*9+10;break}case"coral_pelagic":{const Ft=Math.exp(-Math.pow((Xt-.52)*7.5,2))*22;Vt=p-14+Ft+ce*.92+Nt*14;break}case"jade_cloud_peaks":{const Ft=Math.pow(Ae(je*.85+Nt*.25),1.55),Bt=Qo(Ft,6);Vt=Te*k*.26+Bt*k*1.25*(.3+.95*Lt)*P-10;break}case"ringworld_interior":{const Ft=Te*.48+Nt*.16,Bt=Math.abs(a.fbm3D(wo*.42+2.1,pe*.42,_e*.42-1.7,3)),ie=Math.exp(-Bt*Bt*28)*28;Vt=Ft*k*.65+ce*.82-ie+p+8;break}case"blame_megacity_crust":{const Ft=a.fbm3D(kt*2.8+3.1,Rt*2.8-1.7,Et*2.8+4.3,3,2,.5),Bt=Qo(Ae(Ft*.5+.5),g>1?g:5),ie=Math.pow(Ae(je),1.35)*.35*Lt,dt=l?ed(kt,Rt,Et,l):{depthMeters:0};Vt=(Bt-.35+ie)*k*.36+dt.depthMeters+Ye*2.4;break}default:{Vt=Wo(Te,je*2-1,v)*k+ce*.5;break}}if(m&&!c&&!r){if(x>.01){const Ft=Ie(x-.1,x+.12,Xt),Bt=p-k*(.14+.42*Ae((x-Xt)/Math.max(x,.15))),ie=Math.max(p+3.5,Vt);Vt=Wo(Bt,ie,Ft)}else Vt=Math.max(p+5+Ye*4,Vt);if(S>.02&&(x<=.01||Xt>x+.06)&&Lt<.52){const Bt=a.fbm3D(kt*M+41.2+te*.35,Rt*M-19.8+Ht*.35,Et*M+7.4+Wt*.35,3,2.05,.5)*.5+.5,ie=Wo(.74,.5,Ae(S));if(Bt>ie){const dt=Ie(ie,Math.min(.96,ie+.16),Bt),re=1-Ie(.28,.52,Lt),fo=dt*re,Jt=p-(6+16*dt);Vt=Wo(Vt,Jt,fo)}}}const Ue=s==="verdant_hills"||s==="coral_pelagic"||s==="biolum_mycelium"?0:_?.72:s==="crimson_caldera"||s==="obsidian_dunes"?.42:.18;if(Ue>0){const Ft=Math.max(320,u*.14),Bt=_?k*.42:k*.22,ie=Bt*.36;Vt+=bd(J,Q,et,Ft,o^2654435769,Ue,Bt,ie)}const oo=s==="verdant_hills"||s==="biolum_mycelium"?.9:3.2;if(Vt+=a.noise3D(J*.018,Q*.018,et*.018)*oo,r){const Ft=Math.PI/6*u,Bt=Math.abs(gt),ie=Ft*.84,dt=Ft*.91;if(Bt>ie){const re=Ie(ie,ie+Ft*.04,Bt),fo=1-Ie(dt,dt+Ft*.07,Bt);Vt+=re*fo*Math.max(240,u*.055)}}return Vt}const Z=L(N[0],N[1],N[2],0,0),V=m?p+5.5:3.5,H=Math.max(V+(s==="verdant_hills"?14:8),Z),O=L(W[0],W[1],W[2],R,r?-F/u:0),U=Math.max(V+1,O);function q(J,Q,et,gt=0,_t=0){let St=L(J,Q,et,gt,_t);const kt=Math.hypot(J-N[0],Q-N[1],et-N[2]);if(kt<24){const Rt=1-Ie(10,24,kt);St=Wo(St,H,Rt)}if(A){const Rt=W[0]-N[0],Et=W[1]-N[1],te=W[2]-N[2],Ht=Rt*Rt+Et*Et+te*te;if(Ht>1){const Kt=J-N[0],Xt=Q-N[1],se=et-N[2],ue=Ae((Kt*Rt+Xt*Et+se*te)/Ht),K=N[0]+ue*Rt,Lt=N[1]+ue*Et,fe=N[2]+ue*te,Oe=Math.hypot(J-K,Q-Lt,et-fe);if(Oe<110){const Ze=Wo(H,U,ue)+65;if(St>Ze){const De=1-Ie(32,110,Oe);St=Wo(St,Ze,De)}}}const Wt=Math.hypot(J-W[0],Q-W[1],et-W[2]);if(E==="cliff_escarpment"){const Kt=I*1.95;if(Wt<Kt){const Xt=1-Ie(I*1.12,Kt,Wt),se=(J-W[0])*B+(et-W[2])*T,ue=Ie(10,74,se),K=Wo(U+55,U-185,ue);St=Wo(St,K,Xt)}}else{const Kt=I*1.75;if(Wt<Kt){const Xt=1-Ie(I,Kt,Wt);St=Wo(St,U,Xt)}}}return St}function Y(J,Q,et){return q(J*u,Q*u,et*u,0,0)}function tt(J,Q){const et=J,gt=u*(1-Math.cos(Q)),_t=-u*Math.sin(Q);return q(et,gt,_t,J,Q)}function at(J,Q){if(s==="verdant_hills"){const Xt=Ie(.2,.44,Q),se=k*.72,ue=J>se?Ie(se,k*1.08,J)*(1-Xt*.45):0,K=Ie(-8,32,J),Lt=Xt,fe=ue*(1-Lt*.45),Oe=Math.max(0,1-Lt-fe),Gt=Oe*(1-K),Ze=Oe*K,De=Gt+Ze+Lt+fe||1;return[Gt/De,Ze/De,Lt/De,fe/De]}const et=Ie(.16,.48,Q),gt=k*.56,_t=Ie(gt*.65,gt*1.25,J)*(1-et*.55),St=m?p+k*.16:k*.12,kt=Ie(St-k*.18,St+k*.28,J),Rt=et,Et=_t*(1-Rt*.45),te=Math.max(0,1-Rt-Et),Ht=te*(1-kt),Wt=te*kt,Kt=Ht+Wt+Rt+Et||1;return[Ht/Kt,Wt/Kt,Rt/Kt,Et/Kt]}function st(J,Q,et){if(r){const Ht=Q-u,Wt=Math.hypot(Ht,et)||u,Kt=Math.atan2(-et,-Ht),Xt=tt(J,Kt),se=u-Xt,ue=se-Wt,K=0,Lt=-Ht/Wt,fe=-et/Wt;return{h:Xt,groundRadius:se,altitude:ue,upNormal:[K,Lt,fe],groundPoint:[J,u-Lt*se,-fe*se],ringCenter:[J,u,0],isWater:m&&Xt<p,isRingworld:!0}}const gt=Math.hypot(J,Q,et)||u,_t=J/gt,St=Q/gt,kt=et/gt,Rt=Y(_t,St,kt),Et=u+Rt,te=gt-Et;return{h:Rt,groundRadius:Et,altitude:te,upNormal:[_t,St,kt],groundPoint:[_t*Et,St*Et,kt*Et],ringCenter:null,isWater:m&&Rt<p,isRingworld:!1}}function it(){if(r){const kt=-F/u,Rt=tt(R,kt),Et=u-Rt,te=Math.cos(kt),Ht=Math.sin(kt);return{position:[R,u-te*Et,-Ht*Et],upNormal:[0,te,Ht],groundRadius:Et,h:Rt}}const J=Math.hypot(R,u,F),Q=R/J,et=u/J,gt=F/J,_t=Y(Q,et,gt),St=u+_t;return{position:[Q*St,et*St,gt*St],upNormal:[Q,et,gt],groundRadius:St,h:_t}}return{R:u,isRingworld:r,isBlameCrust:c,blameGlyphNet:l,hasWater:m,waterLevel:p,reliefScale:k,spawnPadH:H,anchorPadH:U,evaluateAtSphereDir:Y,evaluateAtRingworld:tt,evaluateAtWorldPos:st,computeWeights:at,getAnchorInfo:it}}let Yn=null;function _d(){if(Yn)return Yn;const n=new Uint16Array(1024*6+768);let t=0;for(let r=0;r<vo;r++)for(let c=0;c<vo;c++){const l=r*Yt+c,u=l+1,d=l+Yt,m=d+1;n[t++]=l,n[t++]=u,n[t++]=m,n[t++]=l,n[t++]=m,n[t++]=d}const e=Yt*Yt;for(let r=0;r<vo;r++){const c=r,l=r+1,u=e+r,d=e+r+1;n[t++]=c,n[t++]=u,n[t++]=d,n[t++]=c,n[t++]=d,n[t++]=l}const o=e+Yt,a=vo*Yt;for(let r=0;r<vo;r++){const c=a+r,l=a+r+1,u=o+r,d=o+r+1;n[t++]=c,n[t++]=l,n[t++]=d,n[t++]=c,n[t++]=d,n[t++]=u}const i=e+Yt*2;for(let r=0;r<vo;r++){const c=r*Yt,l=(r+1)*Yt,u=i+r,d=i+r+1;n[t++]=c,n[t++]=l,n[t++]=d,n[t++]=c,n[t++]=d,n[t++]=u}const s=e+Yt*3;for(let r=0;r<vo;r++){const c=r*Yt+vo,l=(r+1)*Yt+vo,u=s+r,d=s+r+1;n[t++]=c,n[t++]=u,n[t++]=d,n[t++]=c,n[t++]=d,n[t++]=l}return Yn=n,n}function or(n,t,e,o,a,i,s){const{R:r,isRingworld:c}=n,l=(a-e)/vo,u=(i-o)/vo,d=new Float32Array(Qe*Qe*3),m=new Float32Array(Qe*Qe*3),p=new Float32Array(Qe*Qe),h=[0,0,0];for(let N=0;N<Qe;N++){const L=o+(N-1)*u;for(let Z=0;Z<Qe;Z++){const V=e+(Z-1)*l,H=N*Qe+Z,O=H*3;if(c){const{x:U,theta:q}=Ii(t,V,L,r),Y=n.evaluateAtRingworld(U,q),tt=Math.cos(q),at=Math.sin(q),st=r-Y;p[H]=Y,m[O]=0,m[O+1]=tt,m[O+2]=at,d[O]=U,d[O+1]=r-st*tt,d[O+2]=-st*at}else{Di(t,V,L,h);const U=n.evaluateAtSphereDir(h[0],h[1],h[2]),q=r+U;p[H]=U,m[O]=h[0],m[O+1]=h[1],m[O+2]=h[2],d[O]=h[0]*q,d[O+1]=h[1]*q,d[O+2]=h[2]*q}}}const f=(17*Qe+17)*3,v=d[f],g=d[f+1],_=d[f+2],x=Math.floor(v/Ga)*Ga,S=Math.floor(g/Ga)*Ga,b=Math.floor(_/Ga)*Ga,M=new Float32Array(ca*3),y=new Float32Array(ca*3),w=new Float32Array(ca*3),C=new Float32Array(ca*3),P=new Float32Array(ca*4),k=new Float32Array(ca*4),A=new Float32Array(ca*3),R=new Float32Array(ca*4);let F=1/0,I=-1/0,E=0;for(let N=0;N<Yt;N++){const L=N+1;for(let Z=0;Z<Yt;Z++){const V=Z+1,H=N*Yt+Z,O=H*3,U=H*4,q=L*Qe+V,Y=q*3,tt=d[Y],at=d[Y+1],st=d[Y+2],it=p[q];it<F&&(F=it),it>I&&(I=it);const J=tt-v,Q=at-g,et=st-_,gt=J*J+Q*Q+et*et;gt>E&&(E=gt),M[O]=J,M[O+1]=Q,M[O+2]=et,w[O]=tt,w[O+1]=at,w[O+2]=st,C[O]=tt-x,C[O+1]=at-S,C[O+2]=st-b;const _t=(L*Qe+(V-1))*3,St=(L*Qe+(V+1))*3,kt=((L-1)*Qe+V)*3,Rt=((L+1)*Qe+V)*3,Et=d[St]-d[_t],te=d[St+1]-d[_t+1],Ht=d[St+2]-d[_t+2],Wt=d[Rt]-d[kt],Kt=d[Rt+1]-d[kt+1],Xt=d[Rt+2]-d[kt+2];let se=te*Xt-Ht*Kt,ue=Ht*Wt-Et*Xt,K=Et*Kt-te*Wt;const Lt=Math.hypot(se,ue,K)||1;se/=Lt,ue/=Lt,K/=Lt,y[O]=se,y[O+1]=ue,y[O+2]=K;const fe=se*m[Y]+ue*m[Y+1]+K*m[Y+2],Oe=Ae(1-Math.max(0,fe)),Gt=n.computeWeights(it,Oe);P[U]=Gt[0],P[U+1]=Gt[1],P[U+2]=Gt[2],P[U+3]=Gt[3]}}for(let N=0;N<Yt;N++){const L=N&1;for(let Z=0;Z<Yt;Z++){const V=Z&1,H=N*Yt+Z,O=H*3,U=H*4;let q=H,Y=H;if(V&&L?(q=(N-1)*Yt+(Z-1),Y=(N+1)*Yt+(Z+1)):V?(q=N*Yt+(Z-1),Y=N*Yt+(Z+1)):L&&(q=(N-1)*Yt+Z,Y=(N+1)*Yt+Z),q===Y)k[U]=0,k[U+1]=0,k[U+2]=0,k[U+3]=s,A[O]=y[O],A[O+1]=y[O+1],A[O+2]=y[O+2],R[U]=P[U],R[U+1]=P[U+1],R[U+2]=P[U+2],R[U+3]=P[U+3];else{const tt=q*3,at=Y*3,st=q*4,it=Y*4;k[U]=.5*(w[tt]+w[at])-w[O],k[U+1]=.5*(w[tt+1]+w[at+1])-w[O+1],k[U+2]=.5*(w[tt+2]+w[at+2])-w[O+2],k[U+3]=s;let J=.5*(y[tt]+y[at]),Q=.5*(y[tt+1]+y[at+1]),et=.5*(y[tt+2]+y[at+2]);const gt=Math.hypot(J,Q,et)||1;A[O]=J/gt,A[O+1]=Q/gt,A[O+2]=et/gt,R[U]=.5*(P[st]+P[it]),R[U+1]=.5*(P[st+1]+P[it+1]),R[U+2]=.5*(P[st+2]+P[it+2]),R[U+3]=.5*(P[st+3]+P[it+3])}}}const D=s/32*2.2+2,B=Yt*Yt,T=(N,L,Z)=>{const V=L*Yt+N,H=V*3,O=V*4,U=Z*3,q=Z*4,Y=((L+1)*Qe+(N+1))*3,tt=-m[Y]*D,at=-m[Y+1]*D,st=-m[Y+2]*D;M[U]=M[H]+tt,M[U+1]=M[H+1]+at,M[U+2]=M[H+2]+st,w[U]=w[H]+tt,w[U+1]=w[H+1]+at,w[U+2]=w[H+2]+st,C[U]=C[H]+tt,C[U+1]=C[H+1]+at,C[U+2]=C[H+2]+st,y[U]=y[H],y[U+1]=y[H+1],y[U+2]=y[H+2],P[q]=P[O],P[q+1]=P[O+1],P[q+2]=P[O+2],P[q+3]=P[O+3],k[q]=k[O],k[q+1]=k[O+1],k[q+2]=k[O+2],k[q+3]=k[O+3],A[U]=A[H],A[U+1]=A[H+1],A[U+2]=A[H+2],R[q]=R[O],R[q+1]=R[O+1],R[q+2]=R[O+2],R[q+3]=R[O+3]};for(let N=0;N<Yt;N++)T(N,0,B+N),T(N,vo,B+Yt+N),T(0,N,B+Yt*2+N),T(vo,N,B+Yt*3+N);const W=new Uint16Array(_d());return{center:[v,g,_],boundingRadius:Math.sqrt(E)+D+12,minH:F,maxH:I,position:M,normal:y,aPlanet:w,aTex:C,aW:P,aMorph:k,aMorphN:A,aWM:R,index:W}}function Pc(n){const t=(n.isRingworld?Math.PI/3:Math.PI*.5)*n.R,e=Array.from({length:6},(o,a)=>or(n,a,-1,-1,1,1,t));return{edgeMeters:t,tiles:e}}function Ni(n,t=!1){const{R:e,isRingworld:o,waterLevel:a}=n,i=o?t?24:144:t?48:192,s=o?t?128:640:t?32:128,r=i+1,c=(s+1)*r,l=new Float32Array(c*3),u=new Float32Array(c*3),d=new Float32Array(c),m=c>65535?Uint32Array:Uint16Array,p=new m(s*i*6),h=Math.PI/6*e*.88,f=e+(o?-a:a);for(let x=0;x<=s;x++){const S=x/s*Math.PI*(o?2:1),b=Math.sin(S),M=Math.cos(S);for(let y=0;y<=i;y++){const w=x*r+y,C=3*w;if(o){const P=(y/i*2-1)*h;u[C+1]=M,u[C+2]=b,l[C]=P,l[C+1]=e-f*M,l[C+2]=-f*b;const k=a-n.evaluateAtRingworld(P,S);d[w]=y===0||y===i?Math.min(k,-10):k}else{const P=y/i*Math.PI*2,k=-Math.cos(P)*b,A=Math.sin(P)*b;u[C]=k,u[C+1]=M,u[C+2]=A,l[C]=f*k,l[C+1]=f*M,l[C+2]=f*A,d[w]=a-n.evaluateAtSphereDir(k,M,A)}}}const v=o?-.5:-4;let g=0;function _(x,S,b){d[x]<v&&d[S]<v&&d[b]<v||(p[g++]=x,p[g++]=S,p[g++]=b)}for(let x=0;x<s;x++)for(let S=0;S<i;S++){const b=x*r+S,M=b+1,y=b+r,w=y+1;o?(_(b,M,w),_(b,w,y)):(x>0&&_(M,b,w),x<s-1&&_(b,y,w))}return{position:l,normal:u,shore:d,index:p.subarray(0,g)}}const wd=typeof window>"u"&&typeof self<"u"&&typeof self.postMessage=="function";if(wd){let e=function(o){return[o.position.buffer,o.normal.buffer,o.aPlanet.buffer,o.aTex.buffer,o.aW.buffer,o.aMorph.buffer,o.aMorphN.buffer,o.aWM.buffer,o.index.buffer]},n=-1,t=null;self.onmessage=o=>{const a=o.data;if(a){if(a.type==="preparePlanet"||a.type==="buildOcean"){const i=Ei(a.planetSpec);if(a.type==="preparePlanet"){const r=Pc(i);if(self.postMessage({type:"rootsReady",roots:r,hasWater:i.hasWater},r.tiles.flatMap(e)),!i.hasWater)return}const s=Ni(i);self.postMessage({type:"oceanReady",genId:a.genId,...s},[s.position.buffer,s.normal.buffer,s.shore.buffer,s.index.buffer]);return}if(a.type==="init"){n=a.genId,t=Ei(a.planetSpec);return}if(a.type==="buildChunk"){if(a.genId!==n||!t)return;const i=or(t,a.face,a.u0,a.v0,a.u1,a.v1,a.edgeMeters);self.postMessage({type:"chunkReady",genId:a.genId,key:a.key,face:a.face,depth:a.depth,center:i.center,boundingRadius:i.boundingRadius,minH:i.minH,maxH:i.maxH,position:i.position,normal:i.normal,aPlanet:i.aPlanet,aTex:i.aTex,aW:i.aW,aMorph:i.aMorph,aMorphN:i.aMorphN,aWM:i.aWM,index:i.index},e(i))}}}}const tl=10,Md=2,jn=720,qn=32,Sd=750,Cd=1450,Ho=new z,ta=new z,el=new z,Pd=new z,Wa=new zt,Ro=new Ut,ol=new Ut,Oa=new z,$n=new ot,us=new z(0,1,0),al=new M0,sl=new zt,nl=new is;function kd(n){const t=String(n??"YG-4092");let e=2166136261;for(let o=0;o<t.length;o++)e^=t.charCodeAt(o),e=Math.imul(e,16777619)>>>0;return e>>>0}function bs(n,t,e){const o=Math.max(0,Math.min(1,(e-n)/(t-n)));return o*o*(3-2*o)}let ds=new Uint8Array(0),Xn;class Ad extends Pt{raycast(t,e){const o=this.geometry.attributes.position.count;ds.length<o?(ds=new Uint8Array(o),Xn=new Float64Array(3*o)):ds.fill(0),this.picking=!0,super.raycast(t,e),this.picking=!1}getVertexPosition(t,e){if(this.picking&&ds[t])return e.fromArray(Xn,t*3);const{position:o,aPlanet:a,aMorph:i}=this.geometry.attributes,{uOrbit:s,uCamLocal:r,uPad:c,uPlanetRadius:l,uWaterLevel:u}=this.material.userData.uniforms;e.fromBufferAttribute(o,t);const d=Ho.fromBufferAttribute(a,t),m=i.getW(t),p=$.clamp(2*(1-m*s.value.x),0,1);if(p>0){const f=d.distanceTo(r.value)/Math.max(m,1),v=$.clamp((f-3.4)/.48,0,p),g=ta.fromBufferAttribute(i,t).multiplyScalar(v);e.add(g),d.add(g)}let h=s.value.y;if(h>0){const f=l.value,v=Math.max(d.length(),1),g=d.divideScalar(v),_=c.value;if(_.w>0){const b=ta.copy(g).multiplyScalar(f).distanceTo(_);h*=bs(_.w,_.w+f*.135,b)}const x=v-f-u.value,S=f*.022*Math.tanh(x/(f*.042));e.addScaledVector(g,(S-x)*h)}return this.picking&&(e.toArray(Xn,t*3),ds[t]=1),e}}function il(n){let t=n|0;return t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),(t^t>>>16)>>>0}function qo(n){let t=n>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Gs(n,t,e){return Math.sin(n*1.7+t*2.3+e*1.1)*.45+Math.cos(n*3.1-t*1.9+e*2.7)*.32+Math.sin(n*5.3+t*4.7-e*4.1)*.23}function rs(n){let t=0,e=0;for(const l of n)t+=l.pos.length/3,e+=l.idx.length;const o=new Float32Array(t*3),a=new Float32Array(t*3),i=new Uint32Array(e);let s=0,r=0;for(const l of n){o.set(l.pos,s*3),a.set(l.col,s*3);for(let u=0;u<l.idx.length;u++)i[r+u]=l.idx[u]+s;s+=l.pos.length/3,r+=l.idx.length}const c=new oe;return c.setAttribute("position",new Ct(o,3)),c.setAttribute("color",new Ct(a,3)),c.setIndex(new Ct(i,1)),c.computeVertexNormals(),c}function Td(n,t,e){const o=qo(e),a=new ot(n).multiplyScalar(.84),i=new ot(n),s=new ot(t).lerp(i,.55),r=28,c=12,l=[],u=[],d=[],m=o()*10,p=o()*10;for(let v=0;v<=r;v++){const _=(v/r-.5)*2,x=_*9,S=(1-_*_)*10.5-.8,b=Math.sin(_*2.1+m)*.9,M=18,y=-2*_*10.5*2,w=Math.cos(_*2.1+m)*2.1*.9*2,C=new z(M,y,w).normalize(),P=new z(0,0,1).cross(C);P.lengthSq()<1e-4&&P.set(1,0,0),P.normalize();const k=new z().crossVectors(C,P).normalize(),R=1.42*(1+Math.pow(Math.abs(_),2)*1.75);for(let F=0;F<=c;F++){const I=F/c*Math.PI*2,E=Math.cos(I),D=Math.sin(I),B=S+k.y*E*R,T=Math.floor(B*1.15+.5)/1.15,W=1+.16*Math.sin(T*3.1+p)+.08*Math.sin(B*5),N=Math.sign(E)*Math.pow(Math.abs(E),.78),L=Math.sign(D)*Math.pow(Math.abs(D),.78),Z=1+.2*Gs(x*.4+E,B*.5,D+m),V=R*W*Z*1.22,H=R*W*Z*.9,O=x+k.x*N*V+P.x*L*H;let U=S+k.y*N*V+P.y*L*H;const q=b+k.z*N*V+P.z*L*H;U>9.4&&(U=9.4+(U-9.4)*.22),l.push(O,U,q);const Y=.5+.5*Math.sin(T*2.2+p),tt=a.clone().lerp(i,$.clamp((U+1)/10.5,0,1));tt.lerp(s,Y*.38),u.push(tt.r,tt.g,tt.b)}}const h=c+1;for(let v=0;v<r;v++)for(let g=0;g<c;g++){const _=v*h+g,x=(v+1)*h+g,S=(v+1)*h+g+1,b=v*h+g+1;d.push(_,x,S,_,S,b)}const f=new oe;return f.setAttribute("position",new qt(l,3)),f.setAttribute("color",new qt(u,3)),f.setIndex(d),f.computeVertexNormals(),f}function zd(n,t,e){const o=qo(e),a=new ot(n).multiplyScalar(.84),i=new ot(n),s=new ot(t).lerp(i,.45),r=20,c=11,l=[],u=[],d=[],m=o()*12;for(let f=0;f<=r;f++){const v=f/r,g=v*9.5-.6,_=Math.exp(-v*4.5)*1.9,x=1-.48*Math.exp(-Math.pow((v-.62)/.16,2)),S=.65*Math.exp(-Math.pow((v-.84)/.11,2)),b=v>.88?Math.max(.08,1-(v-.88)/.13):1,M=1+.16*Math.sin(v*Math.PI*11+m),y=(.85*x+_+S)*b*M;for(let w=0;w<=c;w++){const C=w/c*Math.PI*2,P=Math.cos(C),k=Math.sin(C),A=1+.24*Gs(P*1.8+m,v*4.2,k*1.8-m),R=y*A;l.push(P*R,g,k*R);const F=.5+.5*Math.sin(g*2.4+m),I=a.clone().lerp(i,$.clamp(v*1.1,0,1)).lerp(s,F*.35);u.push(I.r,I.g,I.b)}}const p=c+1;for(let f=0;f<r;f++)for(let v=0;v<c;v++){const g=f*p+v,_=(f+1)*p+v,x=(f+1)*p+v+1,S=f*p+v+1;d.push(g,_,x,g,x,S)}const h=new oe;return h.setAttribute("position",new qt(l,3)),h.setAttribute("color",new qt(u,3)),h.setIndex(d),h.computeVertexNormals(),h}function rl(n,t=.35){const e=.2126*n.r+.7152*n.g+.0722*n.b,o=Math.pow(Math.max(e,0),1/2.2);if(o<t){const a=new ot(10918797),i=$.clamp((t-o)/Math.max(.05,.62-o),0,.92);n.lerp(a,i)}return n}function Li(n,t,e=2){const o=qo(t),a=new Ia(1,e),i=a.index?a.toNonIndexed():a.clone();a.dispose();const s=i.attributes.position,r=new Float32Array(s.count*3),c=rl(new ot(n),.46),l=rl(c.clone().multiplyScalar(.76),.35),u=o()*20,d=[new z(.8,.5,.2).normalize(),new z(-.6,.7,-.3).normalize(),new z(.2,-.9,.4).normalize()],m=new z;for(let p=0;p<s.count;p++){m.fromBufferAttribute(s,p);for(const g of d){const _=m.dot(g);_>.62&&m.addScaledVector(g,(.62-_)*.75)}const h=.85+.28*Gs(m.x*2.1+u,m.y*2.1,m.z*2.1-u);m.multiplyScalar(h),m.y*=.72,m.y+=.35,s.setXYZ(p,m.x,m.y,m.z);const f=$.clamp(.35+m.y*.45,0,1),v=l.clone().lerp(c,f);r[p*3]=v.r,r[p*3+1]=v.g,r[p*3+2]=v.b}return i.setAttribute("color",new Ct(r,3)),i.computeVertexNormals(),i}function ll(n,t,e,o=1,a=0){const i=qo(e),s=[],r=new bo(.14,.32,3.4,o?7:5,o?4:1);r.translate(0,1.7,0);const c=r.attributes.position;for(let h=0;h<c.count;h++){const f=c.getY(h);c.setX(h,c.getX(h)+Math.sin(f*.7)*.16)}const l=new ot(n),u=new Float32Array(c.count*3);for(let h=0;h<c.count;h++)u[h*3]=l.r,u[h*3+1]=l.g,u[h*3+2]=l.b;s.push({pos:c.array.slice(),col:u,idx:Array.from(r.index.array)}),r.dispose();const d=new ot(t),m=d.clone().multiplyScalar(.72),p=a===1?[[0,3.42,0,1.32,.99,1.12],[.2,4.15,.16,1.08,1.31,1.02],[.05,5.05,.1,.78,1.26,.76]]:a===2?[[0,3.85,0,1.52,1.09,1.29],[1.04,3.65,.32,1.12,.9,1.12],[-1.12,3.42,-.22,1.21,.92,1.14],[-.26,3.68,.85,1.17,.87,1.09]]:[[0,3.9,0,1.45,1.15,1.45],[.75,3.3,.45,1.05,.85,1.05],[-.7,3.45,-.35,1.1,.9,1],[.15,4.6,-.2,.95,.85,.95]];for(let h=0;h<p.length;h++){const[f,v,g,_,x,S]=p[h],b=new Ia(1,o),M=b.attributes.position,y=new Float32Array(M.count*3),w=i()*10+h*3;for(let P=0;P<M.count;P++){const k=M.getX(P),A=M.getY(P),R=M.getZ(P),F=.86+.26*Gs(k*2+w,A*2,R*2);M.setXYZ(P,f+k*_*F,v+A*x*F,g+R*S*F);const I=m.clone().lerp(d,$.clamp(A*.5+.55,0,1));y[P*3]=I.r,y[P*3+1]=I.g,y[P*3+2]=I.b}const C=b.index?Array.from(b.index.array):Array.from({length:M.count},(P,k)=>k);s.push({pos:M.array.slice(),col:y,idx:C}),b.dispose()}return rs(s)}function cl(n,t,e,o=1){const a=qo(e),i=[],s=new ot(n),r=new ot(t).multiplyScalar(.76),c=[[0,.52,0,1.05,.72,1.05],[.62,.38,.35,.72,.54,.72],[-.58,.4,-.32,.76,.56,.74],[.12,.78,-.18,.66,.52,.66]];for(let l=0;l<c.length;l++){const[u,d,m,p,h,f]=c[l],v=new Ia(1,o),g=v.attributes.position,_=new Float32Array(g.count*3),x=a()*10+l*3;for(let b=0;b<g.count;b++){const M=g.getX(b),y=g.getY(b),w=g.getZ(b),C=.86+.24*Gs(M*2.1+x,y*2.1,w*2.1);g.setXYZ(b,u+M*p*C,Math.max(-.08,d+y*h*C),m+w*f*C);const P=r.clone().lerp(s,$.clamp(y*.5+.58,0,1));_[b*3]=P.r,_[b*3+1]=P.g,_[b*3+2]=P.b}const S=v.index?Array.from(v.index.array):Array.from({length:g.count},(b,M)=>M);i.push({pos:g.array.slice(),col:_,idx:S}),v.dispose()}return rs(i)}function ul(n,t,e){const o=qo(e),a=[],i=Li(n,e+5),s=i.attributes.position.array.slice();for(let d=0;d<s.length;d+=3)s[d]*=1.3,s[d+1]*=.65,s[d+2]*=1.3;const r=[];for(let d=0;d<s.length/3;d++)r.push(d);a.push({pos:s,col:i.attributes.color.array.slice(),idx:r}),i.dispose();const c=new ot(t).lerp(new ot(13493493),.45),l=c.clone().multiplyScalar(.62),u=[[0,0,.12,.1,3.2,.34],[.55,.25,-.38,.28,2.3,.26],[-.5,-.2,.44,-.24,2,.24],[.15,-.5,-.25,-.35,1.7,.22]];for(const[d,m,p,h,f,v]of u){const g=new bo(v*.22,v,f,6,1);g.translate(0,f*.5,0),g.rotateX(p),g.rotateZ(h),g.translate(d,.2,m);const _=g.toNonIndexed();g.dispose();const x=_.attributes.position,S=new Float32Array(x.count*3);for(let M=0;M<x.count;M++){const y=$.clamp(x.getY(M)/(f+.3),0,1),w=l.clone().lerp(c,y+o()*.05);S[M*3]=w.r,S[M*3+1]=w.g,S[M*3+2]=w.b}const b=[];for(let M=0;M<x.count;M++)b.push(M);a.push({pos:x.array.slice(),col:S,idx:b}),_.dispose()}return rs(a)}function kc(n){const t=new oe;return t.setAttribute("position",new Ct(n.position,3)),t.setAttribute("normal",new Ct(n.normal,3)),t.setAttribute("aShoreDepth",new Ct(n.shore,1)),t.setIndex(new Ct(n.index,1)),t}function Rd(n,t,e,o){var u;const{isRingworld:a}=t,i=(n==null?void 0:n.palette)||{},s=(n==null?void 0:n.biome)==="mirror_salt_flat",r=kc(o),c=new It({transparent:!0,depthWrite:!1,uniforms:{...e||{},uSunDir:{value:new z(.4,.5,-.7).normalize()},uSunColor:{value:new ot(((u=n==null?void 0:n.starConfig)==null?void 0:u.sunColor)??i.sunColor??16770749)},uWaterColor:{value:new ot(i.waterColor??1066082)},uSkyZenith:{value:new ot(i.skyZenith??728124)},uSkyHorizon:{value:new ot(i.skyHorizon??4950456)},uTime:{value:0},uIsSaltFlat:{value:s?1:0},uIsRingworld:{value:a?1:0},uRingShadowInvMat:{value:new zt},uRingShadowParams:{value:new ga(0,0,0,0)}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute float aShoreDepth;
      varying vec3 vWorldPos;
      varying vec3 vUpNormal;
      varying float vShoreDepth;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vUpNormal = normalize(mat3(modelMatrix) * normal);
        vShoreDepth = aShoreDepth;
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <packing>
      #include <logdepthbuf_pars_fragment>
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uWaterColor;
      uniform vec3 uSkyZenith;
      uniform vec3 uSkyHorizon;
      uniform float uTime;
      uniform float uIsSaltFlat;
      uniform float uIsRingworld;

      ${oa}
      ${Xi}

      varying vec3 vWorldPos;
      varying vec3 vUpNormal;
      varying float vShoreDepth;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float ggx(float NoH, float r) {
        float a = r * r;
        float a2 = a * a;
        float d = NoH * NoH * (a2 - 1.0) + 1.0;
        return a2 / (3.14159265 * d * d + 1e-5);
      }

      void main() {
        vec3 Nbase = normalize(vUpNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);
        float camDist = length(cameraPosition - vWorldPos);

        // Project three world-space slopes onto the tangent plane. Dotting a
        // radial position with its own tangents would give constant zero UVs.
        float rippleFade = 1.0 - smoothstep(250.0, 2100.0, camDist);
        float n1 = 0.5;
        vec3 N = Nbase;
        if (rippleFade > 0.001) {
          vec3 p = vWorldPos * mix(0.22, 0.07, uIsSaltFlat);
          vec2 wind = vec2(0.42, -0.31) * uTime;
          n1 = noise2(p.yz + p.x * vec2(0.73, -0.53) + wind);
          float n2 = noise2(p.zx * 1.7 + p.y * vec2(0.57, 1.27) - wind * 1.4);
          float n3 = noise2(p.xy + p.z * vec2(-0.91, 0.69) + wind.yx * 0.76);
          vec3 gradient = vec3(n1, n2, n3) - 0.5;
          gradient -= Nbase * dot(gradient, Nbase);
          N = normalize(Nbase + gradient * (mix(0.12, 0.018, uIsSaltFlat) * rippleFade));
        }

        float NoV = max(dot(N, V), 0.001);
        float NoL = max(dot(Nbase, L), 0.0);
        float ringSh = uIsRingworld > 0.5 ? 1.0 : evalOrbitalRingShadow(vWorldPos, L, uRingShadowInvMat, uRingShadowParams);
        float csmShadow = (NoL > 0.001 ? evalCsmShadow(vWorldPos, Nbase, L, 1.55) : 0.0) * ringSh;
        vec3 H = normalize(L + V);
        float NoH = max(dot(N, H), 0.0);

        float orbNightMask = mix(1.0, 0.012 + 0.988 * smoothstep(-0.07, 0.14, dot(Nbase, L)), smoothstep(1800.0, 7200.0, camDist));

        // 2-Lobe GGX sun glint
        float rBroad = mix(0.17, 0.075, uIsSaltFlat);
        float rSharp = mix(0.055, 0.025, uIsSaltFlat);
        float spec = (0.75 * ggx(NoH, rBroad) + 0.25 * ggx(NoH, rSharp)) * 0.26 * smoothstep(-0.06, 0.18, dot(Nbase, L)) * csmShadow;

        // Schlick Fresnel sky reflection
        float fresnel = 0.02 + 0.98 * pow(1.0 - NoV, 5.0);
        float reflUp = clamp(dot(reflect(-V, N), Nbase), 0.0, 1.0);
        vec3 skyRefl = mix(uSkyHorizon, uSkyZenith, pow(reflUp, 0.65)) * (0.28 * orbNightMask + 0.85 * NoL * mix(0.45, 1.0, csmShadow));

        // Shallow coastal tint + shore depth fade
        float depthClamped = max(vShoreDepth, 0.0);
        vec3 deepCol = uWaterColor * (0.14 * orbNightMask + 0.86 * NoL * csmShadow);
        vec3 shallowCol = mix(deepCol, uWaterColor * 2.1 + vec3(0.04, 0.24, 0.26), 0.65) * mix(0.48 * orbNightMask, 1.0, csmShadow);
        vec3 bodyCol = mix(shallowCol, deepCol, smoothstep(0.0, 16.0, depthClamped));

        // Subtle animated shore foam
        float foamWave = 0.5 + 0.5 * sin(depthClamped * 2.6 - uTime * 2.2 + n1 * 4.0);
        float foam = exp(-depthClamped * 1.15) * foamWave * (1.0 - uIsSaltFlat) * rippleFade * 0.35;

        vec3 col = mix(bodyCol, skyRefl, clamp(fresnel * 0.88 + 0.08, 0.0, 0.96))
                 + uSunColor * spec
                 + vec3(0.88, 0.95, 0.98) * foam * (0.3 + 0.7 * NoL * csmShadow);

        float shoreFade = smoothstep(0.0, 1.8, vShoreDepth);
        float alpha = clamp(mix(0.76, 0.98, fresnel + smoothstep(0.0, 14.0, depthClamped) * 0.35), 0.0, 0.98) * shoreFade;
        if (alpha < 0.01) discard;

        gl_FragColor = vec4(col, alpha);
        #include <logdepthbuf_fragment>
      }
    `}),l=new Pt(r,c);return l.frustumCulled=!1,l.renderOrder=2,l.name="SphericalOceanShell",{mesh:l,geo:r,mat:c}}function Bd(n,t,e,o){const a=qo(o),i=new ot(n),s=new ot(t),r=new ot(e),c=[],l=new bo(.45,.95,5.2,8,3);l.translate(0,2.5,0);const u=l.attributes.position,d=new Float32Array(u.count*3);for(let f=0;f<u.count;f++){const v=u.getY(f);u.setX(f,u.getX(f)+Math.sin(v*.45+a()*.2)*.28);const g=i.clone().lerp(r,Math.min(1,v/6)*.25);d[f*3]=g.r,d[f*3+1]=g.g,d[f*3+2]=g.b}c.push({pos:new Float32Array(u.array),col:d,idx:new Uint32Array(l.index.array)}),l.dispose();const m=new ne(2.8,12,8,0,Math.PI*2,0,Math.PI*.58);m.scale(1.15,.58,1.15),m.translate(.18,4.9,0);const p=m.attributes.position,h=new Float32Array(p.count*3);for(let f=0;f<p.count;f++){const v=p.getX(f),g=p.getZ(f),_=Math.hypot(v,g),x=$.clamp(_/3.1,0,1),S=s.clone().lerp(r,x*.65);h[f*3]=S.r,h[f*3+1]=S.g,h[f*3+2]=S.b}return c.push({pos:new Float32Array(p.array),col:h,idx:new Uint32Array(m.index.array)}),m.dispose(),rs(c)}function dl(n,t,e){const o=qo(e),a=new ot(n),i=new ot(t),s=[];for(let r=0;r<5;r++){const c=r/5*Math.PI*2+o()*.4,l=2.4+o()*2.8,u=.42+o()*.25,d=new bo(u,u*.55,l,7,1);d.translate(0,l*.5,0),d.rotateZ((o()-.5)*.55),d.rotateY(c),d.translate(Math.cos(c)*.65,-.2,Math.sin(c)*.65);const m=d.attributes.position,p=new Float32Array(m.count*3);for(let h=0;h<m.count;h++){const f=$.clamp(m.getY(h)/l,0,1),v=a.clone().lerp(i,f*.85);p[h*3]=v.r,p[h*3+1]=v.g,p[h*3+2]=v.b}s.push({pos:new Float32Array(m.array),col:p,idx:new Uint32Array(d.index.array)}),d.dispose()}return rs(s)}function hl(n,t,e){const o=qo(e),a=new ot(n).multiplyScalar(.85),i=new ot(t),s=[];for(let r=0;r<5;r++){const c=r/5*Math.PI*2+o()*.25,l=r===0?0:1.05+o()*.45,u=r===0?5.6:2.6+o()*2.8,d=new bo(.68,.74,u,6,1);d.translate(Math.cos(c)*l,u*.5-.3,Math.sin(c)*l);const m=d.attributes.position,p=new Float32Array(m.count*3);for(let h=0;h<m.count;h++){const f=$.clamp(m.getY(h)/u,0,1),v=a.clone().lerp(i,f*.55);p[h*3]=v.r,p[h*3+1]=v.g,p[h*3+2]=v.b}s.push({pos:new Float32Array(m.array),col:p,idx:new Uint32Array(d.index.array)}),d.dispose()}return rs(s)}class Fd{constructor(t){sd(),this.scene=t,this.group=new Mt,this.group.name="SphericalPlanetGroup",this.scene.add(this.group),this.planetSpec=null,this.evaluator=null,this.terrainMat=null,this.ocean=null,this.oceanWorker=null,this._prepared=null,this._blameRayMat=null,this._csmUniforms=null,this._ringShadowInvMat=new zt,this._ringShadowParams=new ga(0,0,0,0),this.landmarkGroup=new Mt,this.landmarkGroup.name="NaturalLandmarksAndProps",this.group.add(this.landmarkGroup),this.propDisposables=[],this.dynamicProps=null,this.propCellCache=new Map,this.propCellDiv=32,this.propSeedInt=1,this.maxLodDepth=tl,this._lastPropUpdateCamPos=new z(1/0,1/0,1/0),this._activeCellKeys=new Set,this.generationId=0,this.frameCounter=0,this.roots=[],this.activeMeshes=[],this.lruCache=new Map,this.protectedKeys=new Set,this.inFlight=new Map,this.pendingQueue=[],this._lruLimit=jn,this._maxInflight=qn,this._mobileLod=!1,this._baseMaxLodDepth=tl,this.worker=null,this._initWorker()}setCsmUniforms(t){this._csmUniforms=t||null}_initWorker(){if(!(typeof Worker>"u"))try{this.worker=new Worker(new URL(""+new URL("chunkWorker-B_bH8VY4.js",import.meta.url).href,import.meta.url),{type:"module"}),this.worker.onmessage=t=>this._onWorkerMessage(t.data),this.worker.onerror=t=>{var e;console.warn("[SphericalPlanet] chunkWorker error, falling back to sync:",(t==null?void 0:t.message)||t),(e=this.worker)==null||e.terminate(),this.worker=null;for(const o of this.inFlight.values())o.state="empty";this.inFlight.clear()}}catch{this.worker=null}}_onWorkerMessage(t){if(!t||t.type!=="chunkReady"||t.genId!==this.generationId)return;const e=this.inFlight.get(t.key);this.inFlight.delete(t.key),!(!e||e.genId!==this.generationId)&&this._applyChunkDataToNode(e,t)}_cancelPreparation(){var t,e;(e=(t=this._prepared)==null?void 0:t.worker)==null||e.terminate(),this._prepared=null}preparePlanet(t){var e;if(((e=this._prepared)==null?void 0:e.spec)!==t&&(this._cancelPreparation(),!(!t||typeof Worker>"u")))try{const o=new Worker(new URL(""+new URL("chunkWorker-B_bH8VY4.js",import.meta.url).href,import.meta.url),{type:"module"}),a={spec:t,worker:o,roots:null,ocean:null};this._prepared=a;const i=()=>{o.terminate(),a.worker=null,this._prepared===a&&!a.roots&&(this._prepared=null)};o.onmessage=({data:s})=>{if(!(this._prepared!==a||!a.worker)){if(s.type==="rootsReady"){if(a.roots=s.roots,s.hasWater)return}else s.type==="oceanReady"&&(a.ocean=s);i()}},o.onerror=o.onmessageerror=i,o.postMessage({type:"preparePlanet",planetSpec:t})}catch{this._cancelPreparation()}}_buildOcean(t,e){const o=this.generationId;let a=null;const i=r=>{if(a==null||a.terminate(),o!==this.generationId||!this.ocean||a!==this.oceanWorker)return;this.oceanWorker=null;const c=this.ocean,l=kc(r||Ni(this.evaluator));c.geo.dispose(),c.geo=c.mesh.geometry=l};if(!e&&this.worker)try{a=new Worker(new URL(""+new URL("chunkWorker-B_bH8VY4.js",import.meta.url).href,import.meta.url),{type:"module"}),a.onmessage=({data:r})=>{r.type==="oceanReady"&&r.genId===o&&i(r)},a.onerror=()=>i(null),a.postMessage({type:"buildOcean",genId:o,planetSpec:t})}catch{a==null||a.terminate(),a=null}this.oceanWorker=a;const s=e??Ni(this.evaluator,!!a);this.ocean=Rd(t,this.evaluator,this._csmUniforms,s),this.group.add(this.ocean.mesh)}_applyChunkDataToNode(t,e){var s,r;const o=new oe;o.setAttribute("position",new Ct(e.position,3)),o.setAttribute("normal",new Ct(e.normal,3)),o.setAttribute("aPlanet",new Ct(e.aPlanet,3)),o.setAttribute("aTex",new Ct(e.aTex,3)),o.setAttribute("aW",new Ct(e.aW,4)),o.setAttribute("aMorph",new Ct(e.aMorph,4)),o.setAttribute("aMorphN",new Ct(e.aMorphN,3)),o.setAttribute("aWM",new Ct(e.aWM,4)),o.setIndex(new Ct(e.index,1));const a=t.depth<=3&&!this.evaluator.isRingworld?Math.max(Math.abs(e.minH),Math.abs(e.maxH))+Math.abs(this.evaluator.waterLevel):0;o.boundingSphere=new is(new z(0,0,0),e.boundingRadius+a);const i=new Ad(o,this.terrainMat);i.position.set(e.center[0],e.center[1],e.center[2]),i.castShadow=!0,i.receiveShadow=!0,(r=(s=this.terrainMat)==null?void 0:s.userData)!=null&&r.customDepthMaterial&&(i.customDepthMaterial=this.terrainMat.userData.customDepthMaterial),i.visible=!1,i.matrixAutoUpdate=!1,i.updateMatrix(),i.updateMatrixWorld(!0),this.group.add(i),t.geo=o,t.mesh=i,t.center.set(e.center[0],e.center[1],e.center[2]),t.boundingRadius=o.boundingSphere.radius,t.state="ready",this._touchLru(t.key,t)}_touchLru(t,e){this.lruCache.has(t)&&this.lruCache.delete(t),this.lruCache.set(t,e);const o=this._lruLimit||jn;if(this.lruCache.size>o)for(const[a,i]of this.lruCache){if(this.lruCache.size<=o)break;i.depth===0||this.protectedKeys.has(a)||i.mesh&&i.mesh.visible||(this._disposeNodeGeometry(i),this.lruCache.delete(a))}}_disposeNodeGeometry(t){t.mesh&&(this.group.remove(t.mesh),t.mesh=null),t.geo&&(t.geo.dispose(),t.geo=null),t.state==="ready"&&(t.state="empty")}_clearAllChunks(){this.inFlight.clear(),this.pendingQueue.length=0;const t=e=>{if(e&&(e.mesh&&(this.group.remove(e.mesh),e.mesh=null),e.geo&&(e.geo.dispose(),e.geo=null),e.children)){for(const o of e.children)t(o);e.children=null}};for(const e of this.roots)t(e);this.roots=[],this.activeMeshes=[],this.lruCache.clear(),this.protectedKeys.clear()}_clearPropsAndOcean(){var t;for((t=this.oceanWorker)==null||t.terminate(),this.oceanWorker=null,this.ocean&&(this.group.remove(this.ocean.mesh),this.ocean.geo.dispose(),this.ocean.mat.dispose(),this.ocean=null),this._blameRayMat=null;this.landmarkGroup.children.length>0;){const e=this.landmarkGroup.children[0];e.isInstancedMesh&&e.dispose(),this.landmarkGroup.remove(e)}for(const e of this.propDisposables)e&&typeof e.dispose=="function"&&e.dispose();this.propDisposables.length=0,this.dynamicProps=null,this.propCellCache.clear(),this._activeCellKeys.clear(),this._lastPropUpdateCamPos.set(1/0,1/0,1/0)}loadPlanet(t){var i;const e=((i=this._prepared)==null?void 0:i.spec)===t?this._prepared:null;if(this._cancelPreparation(),this.generationId+=1,this.planetSpec=t,this._clearAllChunks(),this._clearPropsAndOcean(),this.terrainMat&&(this.terrainMat.dispose(),this.terrainMat=null),this.evaluator=Ei(t),this.terrainMat=rd(t),this._orbitDetail=0,t.surfaceMegastructure&&!this.evaluator.isRingworld){const s=this.evaluator.getAnchorInfo().upNormal,r=this.evaluator.R,c=Math.max(260,(t.surfaceMegastructure.padRadius||110)*1.95);this.terrainMat.userData.uniforms.uPad.value.set(s[0]*r,s[1]*r,s[2]*r,c)}this.worker&&this.worker.postMessage({type:"init",genId:this.generationId,planetSpec:t});const{edgeMeters:o,tiles:a}=(e==null?void 0:e.roots)??Pc(this.evaluator);this._baseMaxLodDepth=Math.max(8,Math.min(11,Math.round(Math.log2(o/14)))),this.maxLodDepth=this._mobileLod?Math.min(8,this._baseMaxLodDepth):this._baseMaxLodDepth;for(let s=0;s<6;s++){const r=this._createNode(s,0,-1,-1,1,1,o);this._applyChunkDataToNode(r,a[s]),this.roots.push(r)}this.evaluator.hasWater&&this._buildOcean(t,e==null?void 0:e.ocean),this._buildLandmarksAndPropPools(t),this.evaluator.isBlameCrust&&!this.evaluator.isRingworld&&this.evaluator.blameGlyphNet&&this._buildBlameBlueLightRays(t)}_buildBlameBlueLightRays(t){var v,g;const e=(v=this.evaluator)==null?void 0:v.blameGlyphNet;if(!e||!((g=e.hubs)!=null&&g.length))return;const{R:o,hubs:a}={R:this.evaluator.R,hubs:e.hubs},i=`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vPhase;

      void main() {
        vUv = uv;
        vPhase = 0.0;
        vec4 localP = vec4(position, 1.0);
        vec3 localN = normal;
        #ifdef USE_INSTANCING
          localP = instanceMatrix * localP;
          localN = mat3(instanceMatrix) * localN;
          vPhase = instanceMatrix[3][0] * 0.017 + instanceMatrix[3][2] * 0.013;
        #endif
        vec4 wp = modelMatrix * localP;
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * localN);
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }
    `,s=`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vPhase;

      void main() {
        vec3 N = normalize(vWorldNorm);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float camDist = length(cameraPosition - vWorldPos);
        float radialFade = pow(abs(dot(N, V)), 2.35);
        float baseReveal = smoothstep(0.0, 0.045, vUv.y);
        float topFade = pow(max(0.0, 1.0 - vUv.y), 1.95);
        float streaks = 0.62 + 0.38 * sin(vUv.x * 37.699 + vPhase) * cos(vUv.x * 18.849 - uTime * 0.45);
        float riseWave = 0.80 + 0.20 * sin(vUv.y * 14.0 - uTime * 2.6 + vPhase);
        float nearSafe = smoothstep(10.0, 48.0, camDist);

        float intensity = radialFade * baseReveal * topFade * streaks * riseWave * nearSafe;
        vec3 outerBlue = vec3(0.16, 0.72, 2.25);
        vec3 innerWhiteCyan = vec3(0.95, 1.35, 3.20);
        vec3 col = mix(outerBlue, innerWhiteCyan, pow(radialFade, 2.0) * (1.0 - vUv.y * 0.45));
        float alpha = clamp(intensity * 0.92, 0.0, 0.96);
        gl_FragColor = vec4(col, alpha);
        #include <logdepthbuf_fragment>
      }
    `,r=new bo(.65,1,1,16,1,!0);r.translate(0,.5,0);const c=new bo(.18,.34,1,12,1,!0);c.translate(0,.5,0);const l=new It({vertexShader:i,fragmentShader:s,transparent:!0,depthWrite:!1,blending:Dt,side:Tt,toneMapped:!1,uniforms:{uTime:{value:0}}});this._blameRayMat=l;const u=this.evaluator.getAnchorInfo(),d=new z(...u.position),m=210,p=[];for(let _=0;_<a.length;_++){const x=a[_];if(new z(x.ux*o,x.uy*o,x.uz*o).distanceTo(d)<m)continue;const b=this.evaluator.evaluateAtSphereDir(x.ux,x.uy,x.uz),M=o+b-18,y=x.tier===0?2900:x.tier===1?1850:1150,w=x.tier===0?54:x.tier===1?34:20;if(p.push({ux:x.ux,uy:x.uy,uz:x.uz,baseR:M,w,h:y}),x.tier<=1){const C=new z(x.ux,x.uy,x.uz).normalize(),P=Math.abs(C.y)<.9?new z(0,1,0):new z(1,0,0),k=new z().crossVectors(P,C).normalize(),A=new z().crossVectors(C,k).normalize(),R=x.tier===0?6:3;for(let F=0;F<R;F++){const I=x.rotPhase+F/R*Math.PI*2+.31,E=F%2===0?.3:.74,D=x.angR*E,B=C.clone().multiplyScalar(Math.cos(D)).addScaledVector(k,Math.sin(D)*Math.cos(I)).addScaledVector(A,Math.sin(D)*Math.sin(I)).normalize();if(B.clone().multiplyScalar(o).distanceTo(d)<m)continue;const W=this.evaluator.evaluateAtSphereDir(B.x,B.y,B.z);p.push({ux:B.x,uy:B.y,uz:B.z,baseR:o+W-14,w:x.tier===0?18:11,h:x.tier===0?1550:880})}}}if(p.length===0){r.dispose(),c.dispose(),l.dispose(),this._blameRayMat=null;return}const h=new za(r,l,p.length),f=new za(c,l,p.length);h.frustumCulled=!1,f.frustumCulled=!1;for(let _=0;_<p.length;_++){const x=p[_];Ho.set(x.ux,x.uy,x.uz).normalize(),Ro.setFromUnitVectors(us,Ho),ta.copy(Ho).multiplyScalar(x.baseR),Oa.set(x.w,x.h,x.w),Wa.compose(ta,Ro,Oa),h.setMatrixAt(_,Wa),Oa.set(x.w*.65,x.h*1.12,x.w*.65),Wa.compose(ta,Ro,Oa),f.setMatrixAt(_,Wa)}h.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,this.landmarkGroup.add(h,f),this.propDisposables.push(r,c,l)}_createNode(t,e,o,a,i,s,r){const c=.5*(o+i),l=.5*(a+s),{R:u,isRingworld:d}=this.evaluator,m=new z,p=new z;if(d){const{x:h,theta:f}=Ii(t,c,l,u),v=this.evaluator.evaluateAtRingworld(h,f),g=u-v;p.set(h,u-g*Math.cos(f),-g*Math.sin(f)),m.set(0,Math.cos(f),Math.sin(f))}else{const h=Di(t,c,l);m.set(h[0],h[1],h[2]);const f=this.evaluator.evaluateAtSphereDir(h[0],h[1],h[2]);p.copy(m).multiplyScalar(u+f)}return{genId:this.generationId,key:`${this.generationId}:${t}:${e}:${o.toFixed(6)}:${a.toFixed(6)}`,face:t,depth:e,u0:o,v0:a,u1:i,v1:s,edgeMeters:r,unitDir:m,center:p,boundingRadius:r*.85+480,state:"empty",mesh:null,geo:null,children:null}}_ensureChildren(t){if(t.children)return t.children;const e=.5*(t.u0+t.u1),o=.5*(t.v0+t.v1),a=t.depth+1,i=t.edgeMeters*.5;return t.children=[this._createNode(t.face,a,t.u0,t.v0,e,o,i),this._createNode(t.face,a,e,t.v0,t.u1,o,i),this._createNode(t.face,a,t.u0,o,e,t.v1,i),this._createNode(t.face,a,e,o,t.u1,t.v1,i)],t.children}_requestNode(t,e){if(t.state==="empty"){if(this.lruCache.has(t.key)){const o=this.lruCache.get(t.key);if(o&&o.geo&&o.mesh){this._touchLru(t.key,o);return}}t.state="pending",this.pendingQueue.push({node:t,priority:e})}}_flushWorkerQueue(){if(this.pendingQueue.length===0)return;this.pendingQueue.sort((e,o)=>e.priority-o.priority);const t=this._maxInflight||qn;for(;this.pendingQueue.length>0&&this.inFlight.size<t;){const{node:e}=this.pendingQueue.shift();if(!(e.genId!==this.generationId||e.state!=="pending"))if(this.worker)this.inFlight.set(e.key,e),this.worker.postMessage({type:"buildChunk",genId:this.generationId,key:e.key,face:e.face,depth:e.depth,u0:e.u0,v0:e.v0,u1:e.u1,v1:e.v1,edgeMeters:e.edgeMeters});else{const o=or(this.evaluator,e.face,e.u0,e.v0,e.u1,e.v1,e.edgeMeters);this._applyChunkDataToNode(e,o)}}for(let e=0;e<this.pendingQueue.length;e++){const o=this.pendingQueue[e].node;o.state==="pending"&&(o.state="empty")}this.pendingQueue.length=0}_buildLandmarksAndPropPools(t){var E,D;const e=(t==null?void 0:t.palette)||{},o=(t==null?void 0:t.biome)||"mirror_salt_flat",a=!!((E=t==null?void 0:t.terrain)!=null&&E.isVacuum||((D=t==null?void 0:t.atmosphere)==null?void 0:D.enabled)===!1),i=kd(`${(t==null?void 0:t.seed)||"YG-4092"}:${o}`);this.propSeedInt=i;const{R:s,isRingworld:r}=this.evaluator;this.propCellDiv=Math.max(16,Math.min(96,Math.round(Math.PI*.5*s/115)));const c=!a&&o==="biolum_mycelium",l=!a&&(o==="coral_pelagic"||o==="methane_archipelago"),u=!a&&(o==="basalt_pillars"||o==="crimson_caldera"),d=!a&&(o==="crystal_tundra"||o==="mirror_salt_flat"),m=!a&&(o==="sandstone_canyon"||o==="obsidian_dunes"),p=o==="blame_megacity_crust",h=!a&&(o==="verdant_hills"||o==="ringworld_interior"||o==="floating_karst"||o==="jade_cloud_peaks"||c||l),f=e.groundHigh??8024936,v=e.groundMid??10062712,g=a?6053994:f,_=c?e.groundHigh??7294361:l?3903330:o==="jade_cloud_peaks"?3829347:o==="verdant_hills"?5606456:e.groundLow??3886400,x=c?e.emissiveAccent??5177307:l?e.groundAccent??16743275:o==="verdant_hills"?7515460:_,S=c?3878233:6046514,b=new _i({vertexColors:!0,roughness:p?.45:d?.35:.85,metalness:p?.35:d?.12:.04,envMapIntensity:.88});this.propDisposables.push(b);const M=Td(f,v,i+11),y=u?hl(f,e.groundAccent??v,i+29):d?ul(f,e.groundAccent??8120575,i+29):zd(f,v,i+29),w=Li(g,i+47);let C;c?C=dl(e.groundMid??4534894,e.emissiveAccent??5177307,i+67):l?C=dl(e.groundMid??4099937,e.groundAccent??16743275,i+67):h?C=cl(x,_,i+67):u?C=hl(g,e.groundAccent??v,i+67):C=ul(g,d?e.groundAccent??8959180:v,i+83);const P=h?new _i({vertexColors:!0,roughness:.67,metalness:0,envMapIntensity:1.1}):b;h&&this.propDisposables.push(P);const k=[],A=(B,T,W,N=!0)=>{const L=new za(B,T,W);return L.count=0,L.visible=!1,L.castShadow=N,L.receiveShadow=!0,L.instanceMatrix.setUsage(wi),this.landmarkGroup.add(L),this.propDisposables.push(B),k.push(L),L},R={boulder:A(w,b,480),arch:A(M,b,48),hoodoo:A(y,b,110),flora:A(C,P,a?140:560)},F={boulder:A(Li(g,i+47,1),b,480,!1)};if(h&&!l&&!c&&(F.flora=A(cl(x,_,i+67,0),P,560,!1)),c){const B=Bd(S,_,e.emissiveAccent??5177307,i+97);R.tree=A(B,P,380)}else if(h)for(let B=0;B<3;B++){const T="tree"+B;R[T]=A(ll(S,_,i+97+B,1,B),P,220),F[T]=A(ll(S,_,i+97+B,0,B),P,220)}const I=this.evaluator.getAnchorInfo();this.dynamicProps={pools:k,near:R,far:F,hasTrees:h,isVacuum:a,isMycelium:c,isCoral:l,isCanyon:m,isIcyOrSalt:d,isBasalt:u,isBlame:p,anchorVec:new z(...I.position),anchorClearDist:t.surfaceMegastructure?(t.surfaceMegastructure.padRadius||95)+22:0,seedInt:i,isRingworld:r}}_worldPosToPropCell(t,e,o){const a=this.propCellDiv,{R:i,isRingworld:s}=this.evaluator;if(s){const d=Math.PI/6*i,m=e-i;let p=Math.atan2(-o,-m);p<0&&(p+=Math.PI*2);const h=Math.round(p/(Math.PI/3)),f=h%6,v=h*(Math.PI/3),g=$.clamp(t/d,-.9999,.9999),_=$.clamp((p-v)/(Math.PI/6),-.9999,.9999),x=Math.min(a-1,Math.max(0,Math.floor((g+1)*.5*a))),S=Math.min(a-1,Math.max(0,Math.floor((_+1)*.5*a)));return{face:f,ci:x,cj:S}}const r=Math.hypot(t,e,o)||1,c=xd(t/r,e/r,o/r),l=Math.min(a-1,Math.max(0,Math.floor((c.u+1)*.5*a))),u=Math.min(a-1,Math.max(0,Math.floor((c.v+1)*.5*a)));return{face:c.face,ci:l,cj:u}}_getOrBuildPropCell(t,e,o){const a=t<<20|e<<10|o,i=this.propCellCache.get(a);if(i)return i;const s=[],r=this.dynamicProps;if(!r||!this.evaluator)return s;const c=this.propCellDiv,l=-1+e/c*2,u=-1+(e+1)/c*2,d=-1+o/c*2,m=-1+(o+1)/c*2,p=il(r.seedInt^Math.imul(t+1,73856093)^Math.imul(e+17,19349663)^Math.imul(o+31,83492791)),h=qo(p),{R:f,isRingworld:v,hasWater:g,waterLevel:_}=this.evaluator,x=(C,P,k,A,R=!1)=>{for(let F=0;F<P;F++){const I=l+h()*(u-l),E=d+h()*(m-d),D=h()*Math.PI*2,B=k[0]+h()*(k[1]-k[0]),T=.84+h()*.34;let W,N,L;if(v){const{x:it,theta:J}=Ii(t,I,E,f);W=it,N=f*(1-Math.cos(J)),L=-f*Math.sin(J)}else{const it=Di(t,I,E);W=it[0]*f,N=it[1]*f,L=it[2]*f}const Z=this.evaluator.evaluateAtWorldPos(W,N,L),V=Z.h;if(g){const it=R?_-4.5:_+.6;if(V<it)continue}const H=Z.groundPoint;if(r.anchorClearDist>0&&Math.hypot(H[0]-r.anchorVec.x,H[1]-r.anchorVec.y,H[2]-r.anchorVec.z)<r.anchorClearDist||!v&&Math.hypot(H[0],H[1]-f,H[2])<22)continue;const O=Z.upNormal,U=H[0]-O[0]*A,q=H[1]-O[1]*A,Y=H[2]-O[2]*A;Ho.set(O[0],O[1],O[2]).normalize(),Ro.setFromUnitVectors(us,Ho),ol.setFromAxisAngle(us,D),Ro.multiply(ol);const tt=il(p^Math.floor(I*1e5)^Math.floor(E*75e3)),at=.8+.45*((tt>>>16)/65535),st=C==="tree"&&!r.isMycelium;s.push({pool:st?"tree"+tt%3:C,variation:(tt&65535)/65535,id:`${a}:${C}:${F}`,kind:C,px:U,py:q,pz:Y,qx:Ro.x,qy:Ro.y,qz:Ro.z,qw:Ro.w,sx:B*at,sy:B*T,sz:B*(1.2-.2*at)})}},S=r.isBlame?2:r.isVacuum?6:5,b=r.isVacuum?2:r.isBlame?1:r.hasTrees?7:4,M=r.hasTrees?r.isMycelium?5:4:0,y=r.isCanyon||r.isBasalt||r.isIcyOrSalt?2:h()<.45?1:0,w=r.isCanyon?.34:r.isVacuum||r.isBlame?.08:.16;if(x("boulder",S,[1,2.9],.35,!1),x("flora",b,r.hasTrees?[1.2,2.7]:[.85,1.9],.22,r.isCoral),M>0&&x("tree",M,r.isMycelium?[1.3,2.6]:[1.35,2.85],.35,!1),y>0&&x("hoodoo",y,[1.05,2.25],.85,!1),h()<w&&x("arch",1,[1.5,2.75],1.25,!1),this.propCellCache.size>=512){const C=this.propCellCache.keys().next().value;C!==void 0&&this.propCellCache.delete(C)}return this.propCellCache.set(a,s),s}_updateStreamedProps(t,e=!1){if(!this.dynamicProps||!this.evaluator||!e&&t.distanceToSquared(this._lastPropUpdateCamPos)<144)return;this._lastPropUpdateCamPos.copy(t);const o=this.dynamicProps,a=this.getSurfaceInfoAtWorldPos(t),i=1-bs(Sd,Cd,a.altitude);if(i<=.02){for(const v of o.pools)v.visible=!1,v.count=0;this._activeCellKeys.clear();return}const s=a.groundPoint,r=a.upNormal,c=Math.abs(r.y)<.9?el.set(0,1,0):el.set(1,0,0),l=Pd.crossVectors(c,r).normalize(),u=new z().crossVectors(r,l).normalize(),d=[];this._activeCellKeys.clear();const m=6,p=96;for(let v=-m;v<=m;v++)for(let g=-m;g<=m;g++){const _=g*p,x=v*p;if(_*_+x*x>650*650)continue;ta.copy(s).addScaledVector(l,_).addScaledVector(u,x);const S=this._worldPosToPropCell(ta.x,ta.y,ta.z),b=S.face<<20|S.ci<<10|S.cj;this._activeCellKeys.has(b)||(this._activeCellKeys.add(b),d.push(S))}const h=580,f=490;for(const v of o.pools)v.count=0;for(let v=0;v<d.length;v++){const g=d[v],_=this._getOrBuildPropCell(g.face,g.ci,g.cj);for(let x=0;x<_.length;x++){const S=_[x],b=Math.hypot(S.px-s.x,S.py-s.y,S.pz-s.z);if(b>h)continue;const M=i*(b<=f?1:bs(h,f,b));if(M<=.02)continue;Ho.set(S.px,S.py,S.pz),Ro.set(S.qx,S.qy,S.qz,S.qw),Oa.set(S.sx*M,S.sy*M,S.sz*M),Wa.compose(Ho,Ro,Oa);const y=o.far[S.pool],w=(S.kind==="tree"?285:165)+S.variation*65,C=y&&t.distanceToSquared(Ho)>w*w?y:o.near[S.pool];if(C.count>=C.instanceMatrix.count)continue;const P=S.variation;o.hasTrees&&(S.kind==="tree"||S.kind==="flora")?$n.setRGB(1.15+P*1.08,1.02+P*.38,1.13-P*.2):$n.setScalar(.84+P*.32),C.setMatrixAt(C.count,Wa),C.setColorAt(C.count,$n),C.count++}}for(const v of o.pools)v.visible=v.count>0,v.visible&&(v.instanceMatrix.needsUpdate=!0,v.instanceColor.needsUpdate=!0,v.computeBoundingSphere())}_rescatterDynamicProps(t){this._updateStreamedProps(t,!0)}getDebugNearbyPropsSummary(t,e=260){if(!this.dynamicProps||!this.evaluator||!t)return{cellCount:0,props:[]};const a=this.getSurfaceInfoAtWorldPos(t).groundPoint,i=[];for(const s of this._activeCellKeys){const r=this.propCellCache.get(s);if(r)for(let c=0;c<r.length;c++){const l=r[c];Math.hypot(l.px-a.x,l.py-a.y,l.pz-a.z)<=e&&i.push({id:l.id,kind:l.kind,x:Number(l.px.toFixed(4)),y:Number(l.py.toFixed(4)),z:Number(l.pz.toFixed(4))})}}return{cellCount:this._activeCellKeys.size,props:i}}update(t,e,o,a=0,i=null,s=null){if(!this.evaluator||!this.terrainMat)return;this.frameCounter+=1;const r=!!(s!=null&&s.mobileLod);if(r!==this._mobileLod&&(this._mobileLod=r,this._lruLimit=r?260:jn,this._maxInflight=r?12:qn,this.maxLodDepth=r?Math.min(8,this._baseMaxLodDepth):this._baseMaxLodDepth),this.terrainMat.userData.updateUniforms(e,a,o,this._ringShadowInvMat,this._ringShadowParams),this.ocean){const M=this.ocean.mat.uniforms;o&&M.uSunDir.value.copy(o).normalize(),M.uTime.value=a,M.uRingShadowInvMat.value.copy(this._ringShadowInvMat),M.uRingShadowParams.value.copy(this._ringShadowParams)}this._blameRayMat&&(this._blameRayMat.uniforms.uTime.value=a),i&&(i.updateMatrixWorld(),sl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),al.setFromProjectionMatrix(sl));const{R:c,isRingworld:l}=this.evaluator,u=e.length(),d=Ho.copy(e).divideScalar(u||1);let m=0;if(!l&&(i!=null&&i.isPerspectiveCamera)&&u>c*1.2){const M=Math.min(globalThis.devicePixelRatio||1,(s==null?void 0:s.maxDpr)||1),w=(globalThis.innerHeight||1080)*M*((s==null?void 0:s.renderScale)||1)*i.projectionMatrix.elements[5]*c/Math.sqrt(u*u-c*c),C=(s==null?void 0:s.preset)==="mobile"||(s==null?void 0:s.preset)==="performance"||(s==null?void 0:s.preset)==="balanced"?1:2;m=$.clamp(Math.log2(w/215),0,C)*bs(1.2,1.65,u/c)}const p=Math.ceil(Math.max(this._orbitDetail,m));let h=p;const f=Math.min(250,c*.08),v=!l&&u>c+f?(c-f*.85)/u:-1,g=v>-1?Math.acos($.clamp(v,-1,1)):Math.PI;for(const M of this.activeMeshes)M.visible=!1;this.activeMeshes.length=0,this.protectedKeys.clear();const _=M=>{if(this.protectedKeys.add(M.key),!l&&M.depth>=1&&u>c+f){const C=Math.acos($.clamp(d.dot(M.unitDir),-1,1)),P=M.edgeMeters*.78/c;if(C-P>g+.14)return}if(i&&M.depth>=1&&(nl.set(M.center,M.boundingRadius),!al.intersectsSphere(nl)))return;const y=Math.max(1,e.distanceTo(M.center)-M.edgeMeters*.28);if(M.depth<this.maxLodDepth&&(y<M.edgeMeters*Md||M.depth<p)){const C=this._ensureChildren(M);for(let k=0;k<4;k++)this.protectedKeys.add(C[k].key);let P=!0;for(let k=0;k<4;k++){const A=C[k];if(A.state==="ready")this._touchLru(A.key,A);else{P=!1;const R=e.distanceTo(A.center);this._requestNode(A,R/Math.max(A.edgeMeters,1))}}if(P){for(let k=0;k<4;k++)_(C[k]);return}h=Math.min(h,M.depth)}M.state==="ready"&&M.mesh?(M.mesh.visible=!0,this.activeMeshes.push(M.mesh),this._touchLru(M.key,M)):this._requestNode(M,y/Math.max(M.edgeMeters,1))};for(const M of this.roots)_(M);this._flushWorkerQueue();const x=Math.min(m,Math.max(h,this._orbitDetail)),S=Math.min(Math.max(t,0),.05)*5;this._orbitDetail+=$.clamp(x-this._orbitDetail,-S,S);const b=l||this.evaluator.isBlameCrust?0:bs(Math.max(1650,c*.45),Math.max(2550,c*1.1),u-c);this.terrainMat.userData.uniforms.uOrbit.value.set(l?0:2**this._orbitDetail/this.roots[0].edgeMeters,b),this._updateStreamedProps(e)}getSurfaceInfoAtWorldPos(t){if(!this.evaluator)return{groundRadius:2e4,altitude:t.length()-2e4,groundPoint:t.clone().normalize().multiplyScalar(2e4),upNormal:t.clone().normalize(),isWater:!1,isRingworld:!1,ringCenter:null};const e=this.evaluator.evaluateAtWorldPos(t.x,t.y,t.z);return{groundRadius:e.groundRadius,altitude:e.altitude,groundPoint:new z(e.groundPoint[0],e.groundPoint[1],e.groundPoint[2]),upNormal:new z(e.upNormal[0],e.upNormal[1],e.upNormal[2]),isWater:e.isWater,isRingworld:e.isRingworld,ringCenter:e.ringCenter?new z(e.ringCenter[0],e.ringCenter[1],e.ringCenter[2]):null}}getInitialOrbitSpawn(){const t=this.evaluator?this.evaluator.R:4200;if(this.evaluator?this.evaluator.isRingworld:!1){const u=Math.round(Math.max(1400,t*.34)),d=new z(0,u,Math.round(u*.48)),m=new z(0,t-u,-Math.round(u*.48)).normalize(),p=new z(0,-.02,-.999).normalize();return{position:d,up:m,forward:p}}const o=Math.round(Math.max(1050,t*.52)),a=new z(.04,1,.27).normalize(),i=this.getSurfaceInfoAtWorldPos(a.clone().multiplyScalar(t)),s=a.clone().multiplyScalar(i.groundRadius+o),r=a.clone(),c=new z(0,0,-1);c.addScaledVector(r,-c.dot(r)).normalize();const l=c.multiplyScalar(Math.cos(.64)).addScaledVector(r,-Math.sin(.64)).normalize();return{position:s,up:r,forward:l}}getSurfaceMegastructureAnchor(){var r,c;if(!this.evaluator)return{position:new z(0,2e4,-400),upNormal:new z(0,1,0),tangentQuat:new Ut,groundRadius:2e4};const t=this.evaluator.getAnchorInfo(),e=new z(...t.position),o=new z(...t.upNormal).normalize(),a=Number(((c=(r=this.planetSpec)==null?void 0:r.surfaceMegastructure)==null?void 0:c.yaw)??0),i=new Ut().setFromUnitVectors(us,o),s=new Ut().setFromAxisAngle(us,a);return i.multiply(s),{position:e,upNormal:o,tangentQuat:i,groundRadius:t.groundRadius}}setRingOccluder(t,e){t&&this._ringShadowInvMat.copy(t),e&&this._ringShadowParams.copy(e)}raycastPlanet(t){if(!t||!this.group.visible||this.activeMeshes.length===0)return null;const e=t.intersectObjects(this.activeMeshes,!1);if(!e||e.length===0)return null;const o=e[0],a=this.getSurfaceInfoAtWorldPos(o.point),i=o.face?o.face.normal.clone().transformDirection(o.object.matrixWorld).normalize():a.upNormal;return{hit:!0,point:a.groundPoint,distance:o.distance,normal:i}}dispose(){this._cancelPreparation(),this.generationId+=1,this._clearAllChunks(),this._clearPropsAndOcean(),this.terrainMat&&(this.terrainMat.dispose(),this.terrainMat=null),this.worker&&(this.worker.terminate(),this.worker=null),this.scene.remove(this.group)}}function aa(n,t,e,o,a){const i=new oe;return i.setAttribute("position",new qt(n,3)),i.setAttribute("normal",new qt(t,3)),i.setAttribute("uv",new qt(e,2)),i.setAttribute("aZone",new qt(o,1)),a&&a.length>0&&i.setIndex(a),i}function Ao(n,t=0){if(!n.getAttribute("aZone")){const e=n.getAttribute("position").count,o=new Float32Array(e);o.fill(t),n.setAttribute("aZone",new Ct(o,1))}return n}function rt(n){let t=0,e=0;for(const m of n){if(!m)continue;Ao(m,0);const p=m.getAttribute("position");t+=p.count,e+=m.index?m.index.count:p.count}const o=new Float32Array(t*3),a=new Float32Array(t*3),i=new Float32Array(t*2),s=new Float32Array(t),r=t<=65535?new Uint16Array(e):new Uint32Array(e),c=[];let l=0,u=0;for(const m of n){if(!m)continue;const p=m.getAttribute("position"),h=m.getAttribute("normal"),f=m.getAttribute("uv"),v=m.getAttribute("aZone"),g=p.count;if(o.set(p.array,l*3),h&&a.set(h.array,l*3),f&&i.set(f.array,l*2),v&&s.set(v.array,l),m.index){const _=m.index.array;for(let x=0;x<_.length;x++)r[u++]=_[x]+l}else for(let _=0;_<g;_++)r[u++]=l+_;l+=g,c.push(u),m.dispose()}const d=new oe;return d.setAttribute("position",new Ct(o,3)),d.setAttribute("normal",new Ct(a,3)),d.setAttribute("uv",new Ct(i,2)),d.setAttribute("aZone",new Ct(s,1)),d.setIndex(new Ct(r,1)),c.length>1&&(d.userData.partEnds=Uint32Array.from(c)),d}function me(n,t,e=96,o=Math.PI*2,a=!0,i=0){const s=n,r=s.length,c=o>=Math.PI*1.998,l=Math.max(4,Math.round(e)),u=[],d=[],m=[],p=[],h=[],f=new Float32Array(r+1);for(let v=0;v<r;v++){const g=s[v],_=s[(v+1)%r];f[v+1]=f[v]+Math.hypot(_.dr-g.dr,_.dy-g.dy)}for(let v=0;v<r;v++){const g=s[v],_=s[(v+1)%r],x=_.dr-g.dr,S=_.dy-g.dy,b=Math.hypot(x,S);if(b<1e-6)continue;const M=S/b,y=-x/b,w=g.zone??0,C=u.length/3,P=Math.max(.05,t+g.dr),k=Math.max(.05,t+_.dr);for(let A=0;A<=l;A++){const R=A/l,F=i+R*o,I=Math.cos(F),E=Math.sin(F),D=F*t,B=I*M,T=E*M;u.push(I*P,g.dy,E*P),d.push(B,y,T),m.push(D,f[v]),p.push(w),u.push(I*k,_.dy,E*k),d.push(B,y,T),m.push(D,f[v+1]),p.push(w)}for(let A=0;A<l;A++){const R=C+A*2,F=R+1,I=R+2,E=R+3;h.push(R,F,I,F,E,I)}}if(!c&&a&&r>=3){let v=0;for(let b=0;b<r;b++){const M=s[b],y=s[(b+1)%r];v+=M.dr*y.dy-y.dr*M.dy}const g=v>=0?s:[...s].reverse(),_=g.map(b=>new eo(b.dr,b.dy)),x=ec.triangulateShape(_,[]),S=(b,M)=>{const y=Math.cos(b),w=Math.sin(b),C=M?-1:1,P=-w*C,k=y*C,A=u.length/3;for(let R=0;R<g.length;R++){const F=g[R],I=Math.max(.05,t+F.dr);u.push(y*I,F.dy,w*I),d.push(P,0,k),m.push(F.dr,F.dy),p.push(1)}for(let R=0;R<x.length;R++){const[F,I,E]=x[R];M?h.push(A+F,A+E,A+I):h.push(A+F,A+I,A+E)}};S(i,!0),S(i+o,!1)}return aa(u,d,m,p,h)}function le({height:n=40,rTop:t=4.5,rShaft:e=5,rBaseFlare:o=6.5,flareHeight:a=14,topFlare:i=0,topFlareHeight:s=8,radialSegs:r=36,heightSegs:c=24,flutingCount:l=0,flutingDepth:u=0,capTop:d=!0,capBottom:m=!1,zoneVal:p=0}={}){const h=[],f=[],v=[],g=[],_=[],x=Math.max(8,Math.round(r)),S=Math.max(4,Math.round(c)),b=(y,w)=>{const C=Math.max(0,Math.min(1,y/Math.max(n,1e-4)));let P=e+(t-e)*C;if(o>0&&a>0&&y<a){const k=1-y/a;P+=o*k*k*k}if(i>0&&s>0&&y>n-s){const k=(y-(n-s))/s;P+=i*k*k}if(l>0&&u>0){const k=a>0?Math.min(1,Math.max(0,(y-a*.25)/(a*.65))):1,A=.5-.5*Math.cos(w*l);P-=u*A*k}return Math.max(.05,P)};for(let y=0;y<=S;y++){const w=y/S,P=(w<.5?Math.pow(w*2,1.35)*.5:.5+(w-.5))*n,k=Math.max(.02,n*.002);for(let A=0;A<=x;A++){const F=A/x*Math.PI*2,I=Math.cos(F),E=Math.sin(F),D=b(P,F),B=b(Math.min(n,P+k),F),T=b(Math.max(0,P-k),F),W=(B-T)/Math.max(1e-4,Math.min(n,P+k)-Math.max(0,P-k)),N=.01,L=(b(P,F+N)-b(P,F-N))/(2*N),Z=L*I-D*E,V=L*E+D*I,H=W*I,O=1,U=W*E;let q=O*V-U*0,Y=U*Z-H*V,tt=H*0-O*Z;const at=Math.hypot(q,Y,tt)||1;q/=at,Y/=at,tt/=at,h.push(I*D,P,E*D),f.push(q,Y,tt),v.push(F*e,P),g.push(p)}}const M=x+1;for(let y=0;y<S;y++)for(let w=0;w<x;w++){const C=y*M+w,P=C+1,k=C+M,A=k+1;_.push(C,k,P,P,k,A)}if(d){const y=h.length/3;h.push(0,n,0),f.push(0,1,0),v.push(0,0),g.push(1);const w=h.length/3;for(let C=0;C<=x;C++){const P=C/x*Math.PI*2,k=b(n,P),A=Math.cos(P)*k,R=Math.sin(P)*k;h.push(A,n,R),f.push(0,1,0),v.push(A,R),g.push(1)}for(let C=0;C<x;C++)_.push(y,w+C+1,w+C)}if(m){const y=h.length/3;h.push(0,0,0),f.push(0,-1,0),v.push(0,0),g.push(1);const w=h.length/3;for(let C=0;C<=x;C++){const P=C/x*Math.PI*2,k=b(0,P),A=Math.cos(P)*k,R=Math.sin(P)*k;h.push(A,0,R),f.push(0,-1,0),v.push(A,R),g.push(1)}for(let C=0;C<x;C++)_.push(y,w+C,w+C+1)}return aa(h,f,v,g,_)}function Is({points3D:n,deckWidth:t=18,deckDepth:e=3.8,parapetHeight:o=1.35,parapetThick:a=.55,lengthSegs:i=68,closed:s=!1}={}){const r=new xo(n.map(y=>y instanceof z?y:new z(y[0],y[1],y[2])),s,"catmullrom",.45),c=t*.5,l=c-a,u=Math.min(e*.42,c*.25),d=[{x:-l,y:0,zone:0},{x:l,y:0,zone:0},{x:l,y:o,zone:6},{x:c,y:o,zone:0},{x:c,y:-e+u,zone:6},{x:c-u*1.35,y:-e,zone:0},{x:-c+u*1.35,y:-e,zone:6},{x:-c,y:-e+u,zone:0},{x:-c,y:o,zone:6},{x:-l,y:o,zone:0}],m=d.length,p=new Float32Array(m+1);for(let y=0;y<m;y++){const w=d[y],C=d[(y+1)%m];p[y+1]=p[y]+Math.hypot(C.x-w.x,C.y-w.y)}const h=Math.max(8,Math.round(i)),f=r.getLength(),v=new z(0,1,0),g=[];for(let y=0;y<=h;y++){const w=y/h,C=r.getPointAt(w),P=r.getTangentAt(w).normalize(),k=new z().crossVectors(P,v);k.lengthSq()<1e-5?k.set(1,0,0):k.normalize();const A=new z().crossVectors(k,P).normalize();g.push({origin:C,right:k,up:A,uMetric:w*f})}const _=[],x=[],S=[],b=[],M=[];for(let y=0;y<m;y++){const w=d[y],C=d[(y+1)%m],P=C.x-w.x,k=C.y-w.y,A=Math.hypot(P,k);if(A<1e-5)continue;const R=-k/A,F=P/A,I=w.zone??0,E=_.length/3;for(let D=0;D<=h;D++){const B=g[D],T=B.right.x*R+B.up.x*F,W=B.right.y*R+B.up.y*F,N=B.right.z*R+B.up.z*F;_.push(B.origin.x+B.right.x*w.x+B.up.x*w.y,B.origin.y+B.right.y*w.x+B.up.y*w.y,B.origin.z+B.right.z*w.x+B.up.z*w.y),x.push(T,W,N),S.push(B.uMetric,p[y]),b.push(I),_.push(B.origin.x+B.right.x*C.x+B.up.x*C.y,B.origin.y+B.right.y*C.x+B.up.y*C.y,B.origin.z+B.right.z*C.x+B.up.z*C.y),x.push(T,W,N),S.push(B.uMetric,p[y+1]),b.push(I)}for(let D=0;D<h;D++){const B=E+D*2,T=B+1,W=B+2,N=B+3;M.push(B,T,W,T,N,W)}}return aa(_,x,S,b,M)}function Gi(n){const t=[],e=[],o=[],a=[],i=[],s=new z,r=new z,c=new z,l=new z,u=new z,d=new z,m=new z(0,1,0),p=new z;for(let h=0;h<n.length;h++){const f=n[h];Array.isArray(f.start)?s.set(f.start[0],f.start[1],f.start[2]):s.set(f.start.x,f.start.y,f.start.z),Array.isArray(f.end)?r.set(f.end[0],f.end[1],f.end[2]):r.set(f.end.x,f.end.y,f.end.z);const v=f.sagPower??(f.sag?Math.min(4.2,Math.max(1.8,1.9+f.sag/180)):2.6),g=f.halfWidth??(f.width?f.width*.5:1.45),_=Math.max(10,f.segs??28),x=(b,M)=>{const y=Math.pow(b,.88),w=Math.pow(Math.max(0,1-b),v);return M.set(s.x+(r.x-s.x)*y,r.y+(s.y-r.y)*w,s.z+(r.z-s.z)*y),M},S=t.length/3;for(let b=0;b<=_;b++){const M=b/_;x(M,c),x(Math.min(1,M+.01),l),b===_?(x(Math.max(0,M-.01),l),u.subVectors(c,l).normalize()):u.subVectors(l,c).normalize(),p.set(r.x-s.x,0,r.z-s.z),p.lengthSq()<1e-4?p.set(1,0,0):p.normalize(),d.crossVectors(u,p),d.lengthSq()<1e-4&&d.crossVectors(u,m),d.normalize();const y=new z().crossVectors(d,u).normalize(),w=.65+.55*(1-M*.45),C=g*w;t.push(c.x-d.x*C,c.y-d.y*C,c.z-d.z*C),e.push(y.x,y.y,y.z),o.push(M,0),a.push(0),t.push(c.x+d.x*C,c.y+d.y*C,c.z+d.z*C),e.push(y.x,y.y,y.z),o.push(M,1),a.push(0)}for(let b=0;b<_;b++){const M=S+b*2,y=M+1,w=M+2,C=M+3;i.push(M,y,w,y,C,w)}}return aa(t,e,o,a,i)}function nt({wBot:n=10,dBot:t=10,wTop:e=9,dTop:o=9,height:a=40,bevel:i=1,tiers:s=1,setbackRatio:r=.8,zoneFace:c=0,zoneBevel:l=1}={}){const u=[],d=Math.max(1,Math.min(5,Math.round(s)));let m=0;for(let p=0;p<d;p++){const h=p/d,f=(p+1)/d,v=Math.pow(r,p),g=a/d,_=$.lerp(n,e,h)*v,x=$.lerp(t,o,h)*v,S=$.lerp(n,e,f)*v,b=$.lerp(t,o,f)*v;u.push(Dd(_,x,S,b,m,m+g,i*v,c,l)),m+=g}return u.length===1?u[0]:rt(u)}function Dd(n,t,e,o,a,i,s,r,c){const l=[],u=[],d=[],m=[],p=[],h=(y,w,C)=>{const P=y*.5,k=w*.5,A=Math.min(C,P*.42,k*.42);return[[-P+A,k,r],[P-A,k,c],[P,k-A,r],[P,-k+A,c],[P-A,-k,r],[-P+A,-k,c],[-P,-k+A,r],[-P,k-A,c]]},f=h(n,t,s),v=h(e,o,s),g=Math.max(.01,i-a);let _=0;for(let y=0;y<8;y++){const w=(y+1)%8,[C,P,k]=f[y],[A,R]=f[w],[F,I]=v[y],[E,D]=v[w],B=Math.hypot(A-C,R-P);if(B<1e-5)continue;const T=A-C,W=0,N=R-P,L=F-C,Z=g,V=I-P;let H=W*V-N*Z,O=N*L-T*V,U=T*Z-W*L;const q=Math.hypot(H,O,U)||1;H/=q,O/=q,U/=q;const Y=l.length/3;l.push(C,a,P,A,a,R,E,i,D,F,i,I),u.push(H,O,U,H,O,U,H,O,U,H,O,U),d.push(_,a,_+B,a,_+B,i,_,i),m.push(k,k,k,k),p.push(Y,Y+1,Y+2,Y,Y+2,Y+3),_+=B}const x=l.length/3;l.push(0,i,0),u.push(0,1,0),d.push(0,0),m.push(c);const S=l.length/3;for(let y=0;y<8;y++)l.push(v[y][0],i,v[y][1]),u.push(0,1,0),d.push(v[y][0],v[y][1]),m.push(c);for(let y=0;y<8;y++)p.push(x,S+y,S+(y+1)%8);const b=l.length/3;l.push(0,a,0),u.push(0,-1,0),d.push(0,0),m.push(c);const M=l.length/3;for(let y=0;y<8;y++)l.push(f[y][0],a,f[y][1]),u.push(0,-1,0),d.push(f[y][0],f[y][1]),m.push(c);for(let y=0;y<8;y++)p.push(b,M+(y+1)%8,M+y);return aa(l,u,d,m,p)}function Be(n,t,e,o,a,i,s,r,c=2){const l=s.x-i.x,u=s.y-i.y,d=s.z-i.z,m=Math.hypot(l,u,d);if(m<1e-4)return;const p=new z(l/m,u/m,d/m),h=Math.abs(p.y)<.9?new z(0,1,0):new z(1,0,0),f=new z().crossVectors(p,h).normalize(),v=new z().crossVectors(p,f).normalize(),g=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let _=0;_<4;_++){const x=g[_],S=g[(_+1)%4],b=(x[0]+S[0])*.5,M=(x[1]+S[1])*.5,y=new z().addScaledVector(f,b).addScaledVector(v,M).normalize(),w=new z().copy(i).addScaledVector(f,x[0]*r).addScaledVector(v,x[1]*r),C=new z().copy(i).addScaledVector(f,S[0]*r).addScaledVector(v,S[1]*r),P=new z().copy(s).addScaledVector(f,S[0]*r).addScaledVector(v,S[1]*r),k=new z().copy(s).addScaledVector(f,x[0]*r).addScaledVector(v,x[1]*r),A=n.length/3;n.push(w.x,w.y,w.z,C.x,C.y,C.z,P.x,P.y,P.z,k.x,k.y,k.z),t.push(y.x,y.y,y.z,y.x,y.y,y.z,y.x,y.y,y.z,y.x,y.y,y.z),e.push(0,0,r*2,0,r*2,m,0,m),o.push(c,c,c,c),a.push(A,A+1,A+2,A,A+2,A+3)}}function Id({radius:n=1e3,width:t=80,height:e=50,bays:o=24,arcAngle:a=Math.PI*.5,chordThick:i=5,startAngle:s=0}={}){const r=[],c=[],l=[],u=[],d=[],m=Math.max(3,Math.round(o)),p=t*.5,h=e*.5,f=i*.5,v=(x,S,b)=>{const M=s+x/m*a,y=Math.max(1,n+S);return new z(Math.cos(M)*y,b,Math.sin(M)*y)},g=[[-p,-h],[p,-h],[p,h],[-p,h]];for(let x=0;x<m;x++){const S=g.map(([M,y])=>v(x,M,y)),b=g.map(([M,y])=>v(x+1,M,y));for(let M=0;M<4;M++)Be(r,c,l,u,d,S[M],b[M],f*1.15,2),Be(r,c,l,u,d,S[M],S[(M+1)%4],f*.85,2),(x+M)%2===0?Be(r,c,l,u,d,S[M],b[(M+1)%4],f*.65,2):Be(r,c,l,u,d,S[(M+1)%4],b[M],f*.65,2)}const _=g.map(([x,S])=>v(m,x,S));for(let x=0;x<4;x++)Be(r,c,l,u,d,_[x],_[(x+1)%4],f*.85,2);return aa(r,c,l,u,d)}function Ce({length:n=120,width:t=12,depth:e=12,bays:o=10,chordThick:a=.85}={}){const i=[],s=[],r=[],c=[],l=[],u=Math.max(2,Math.round(o)),d=t*.5,m=e*.5,p=a*.5,h=[[-d,-m],[d,-m],[d,m],[-d,m]];for(let f=0;f<u;f++){const v=f/u*n,g=(f+1)/u*n,_=h.map(([S,b])=>new z(S,v,b)),x=h.map(([S,b])=>new z(S,g,b));for(let S=0;S<4;S++)Be(i,s,r,c,l,_[S],x[S],p*1.15,2),Be(i,s,r,c,l,_[S],_[(S+1)%4],p*.8,2),(f+S)%2===0?Be(i,s,r,c,l,_[S],x[(S+1)%4],p*.6,2):Be(i,s,r,c,l,_[(S+1)%4],x[S],p*.6,2)}return aa(i,s,r,c,l)}function Ta(n=40,t=75,e=1.6){const o=n*.5,a=Math.max(e*2,n*.048),i=Math.max(e*2.4,n*.036),s=[],r=[],c=[],l=[],u=[],d=(y,w,C,P,k,A,R,F,I,E)=>{const D=y-P*.5,B=y+P*.5,T=w-k*.5,W=w+k*.5,N=C-A*.5,L=C+A*.5,Z=[{c:[[D,W,L],[B,W,L],[B,W,N],[D,W,N]],n:[0,1,0],z:R,u:[I,E]},{c:[[D,T,N],[B,T,N],[B,T,L],[D,T,L]],n:[0,-1,0],z:R,u:[I,E]},{c:[[B,T,L],[B,T,N],[B,W,N],[B,W,L]],n:[1,0,0],z:F,u:[E,I*.2]},{c:[[D,T,N],[D,T,L],[D,W,L],[D,W,N]],n:[-1,0,0],z:F,u:[E,I*.2]},{c:[[D,T,L],[B,T,L],[B,W,L],[D,W,L]],n:[0,0,1],z:F,u:[I,I*.2]},{c:[[B,T,N],[D,T,N],[D,W,N],[B,W,N]],n:[0,0,-1],z:F,u:[I,I*.2]}];for(const V of Z){const H=s.length/3,O=[[0,0],[V.u[0],0],[V.u[0],V.u[1]],[0,V.u[1]]];for(let U=0;U<4;U++)s.push(V.c[U][0],V.c[U][1],V.c[U][2]),r.push(V.n[0],V.n[1],V.n[2]),c.push(O[U][0],O[U][1]),l.push(V.z);u.push(H,H+1,H+2,H,H+2,H+3)}};d(0,0,0,a,i,t*.96,1,2,40,240);const m=6,p=t*.92,h=p/m,f=t*.016,v=h-f,g=a*.66,_=[.78,.96,1,1,.94,.72],x=Math.max(e*.38,n*.005),S=(y,w,C,P,k)=>{const A=Math.cos(P),R=Math.sin(P),F=w*A-C*R,I=w*R+C*A,E=Math.cos(k),D=Math.sin(k),B=y*E-F*D,T=y*D+F*E;return[B,T,I]},b=Math.max(f*.72,t*.009),M=i*.74;for(let y=0;y<=m;y++){const w=-p*.5+y*h,C=_[Math.min(m-1,y)],P=_[Math.max(0,y-1)],k=Math.max(a*1.4,o*Math.max(C,P)*.96);d(0,0,w,k*2,M,b,1,1,80,16)}for(let y=0;y<m;y++){const w=-p*.5+(y+.5)*h,C=Math.max(g+a*.8,o*_[y]),P=C-g,k=(y%2===0?1:-1)*.042+(y-2.5)*.014,A=y*80,R=(y+1)*80;for(const F of[-1,1]){const I=F*.075,E=F>0?g:-C,D=F>0?C:-g,B=-v*.5,T=v*.5,W=F>0?0:120,N=F>0?120:0,L=(O,U,q)=>{const[Y,tt,at]=S(O,U,q,k,I);return[Y,tt,at+w]},Z=(O,U,q)=>S(O,U,q,k,I);for(const O of[1,-1]){const[U,q,Y]=Z(0,O,0),tt=O*x,at=O>0?[[E,tt,T,W,R],[D,tt,T,N,R],[D,tt,B,N,A],[E,tt,B,W,A]]:[[E,tt,B,W,A],[D,tt,B,N,A],[D,tt,T,N,R],[E,tt,T,W,R]],st=s.length/3;for(const it of at){const[J,Q,et]=L(it[0],it[1],it[2]);s.push(J,Q,et),r.push(U,q,Y),c.push(it[3],it[4]),l.push(5)}u.push(st,st+1,st+2,st,st+2,st+3)}const V=(O,U,q,Y,tt,at)=>{const[st,it,J]=Z(tt[0],tt[1],tt[2]),Q=[O,U,q,Y],et=[[0,0],[at,0],[at,6],[0,6]],gt=s.length/3;for(let _t=0;_t<4;_t++){const[St,kt,Rt]=L(Q[_t][0],Q[_t][1],Q[_t][2]);s.push(St,kt,Rt),r.push(st,it,J),c.push(et[_t][0],et[_t][1]),l.push(1)}u.push(gt,gt+1,gt+2,gt,gt+2,gt+3)},H=Math.max(20,P*.25);V([E,-x,T],[D,-x,T],[D,x,T],[E,x,T],[0,0,1],H),V([D,-x,B],[E,-x,B],[E,x,B],[D,x,B],[0,0,-1],H),V([D,-x,T],[D,-x,B],[D,x,B],[D,x,T],[1,0,0],80),V([E,-x,B],[E,-x,T],[E,x,T],[E,x,B],[-1,0,0],80)}}return aa(s,r,c,l,u)}function Ed(n){let t=n>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function so({radius:n=6700,startAngle:t=0,arcAngle:e=Math.PI/16,baseWidth:o=540,baseHeight:a=290,trenchWidth:i=165,trenchDepth:s=220,tierSeed:r=101,complexity:c=.72}={}){const l=Ed(r),u=[],d=o*.5,m=a*.5,p=Math.min(a*.16,o*.1),h=Math.min(i*.5,m-p*1.45),f=Math.min(s,o*.52),v=Math.min(m*.34,m-p*1.35),g=Math.min(o*.16,o*.24),_=Math.sqrt((n+o*.6)/(8*.03)),x=Math.max(8,Math.ceil(e*Math.min(72,_))),S=[{dr:-d+p,dy:-m,zone:0},{dr:d-p,dy:-m,zone:0},{dr:d,dy:-m+p,zone:1},{dr:d,dy:-h-p*.4,zone:0},{dr:d-p*.5,dy:-h,zone:1},{dr:d-f,dy:-h*.88,zone:3},{dr:d-f,dy:h*.88,zone:3},{dr:d-p*.5,dy:h,zone:1},{dr:d,dy:h+p*.4,zone:0},{dr:d,dy:m-p,zone:1},{dr:d-p,dy:m,zone:0},{dr:-d+p,dy:m,zone:0},{dr:-d,dy:m-p,zone:1},{dr:-d,dy:v,zone:0},{dr:-d+g,dy:v*.82,zone:3},{dr:-d+g,dy:-v*.82,zone:3},{dr:-d,dy:-v,zone:0},{dr:-d,dy:-m+p,zone:1}];u.push(me(S,n,x,e,!0,t));const b=c>.5?3+(l()>.45?1:0):2;for(let M=0;M<b;M++){const w=M%2===0?1:-1,C=.28+l()*.44,P=e*C,k=t+e*(.06+l()*Math.max(.05,.88-C)),A=o*(.36+l()*.34),R=(l()-.5)*(o-A)*.55,F=1+(l()>.35?1:0)+(l()>.72?1:0);let I=w*(m-2),E=A;for(let D=0;D<F;D++){const B=a*(.18+l()*.16)*Math.pow(.76,D),T=Math.min(B*.25,E*.14),W=E*.5,N=I,L=I+w*B,Z=Math.min(N,L),V=Math.max(N,L),H=D===F-1&&F>=2?3:0,O=[{dr:R-W,dy:Z,zone:0},{dr:R+W,dy:Z,zone:0},{dr:R+W,dy:V-T,zone:H},{dr:R+W-T,dy:V,zone:1},{dr:R-W+T,dy:V,zone:0},{dr:R-W,dy:V-T,zone:1}],U=P*Math.pow(.8,D);u.push(me(O,n,Math.max(4,Math.ceil(U*Math.min(64,_))),U,!0,k+P*D*.08)),I=L-w*1.5,E*=.68}}for(let M=0;M<2;M++){const y=e*(.18+l()*.14),w=t+e*(M===0?.14:.62),C=M%2===0?1:-1,P=C>0?h+p*.5:-m+p*.8,k=C>0?m-p*.8:-h-p*.5;if(k-P>8){const A=o*.085,R=Math.min(A*.45,(k-P)*.22),F=[{dr:d-2,dy:P,zone:1},{dr:d+A-R,dy:P,zone:1},{dr:d+A,dy:P+R,zone:0},{dr:d+A,dy:k-R,zone:0},{dr:d+A-R,dy:k,zone:1},{dr:d-2,dy:k,zone:1}],I=Math.max(6,Math.ceil(y*Math.min(24,_)));u.push(me(F,n,I,y,!0,w))}}return rt(u)}function Se({radius:n=6700,startAngle:t=0,arcAngle:e=Math.PI/8,width:o=480,height:a=260,bays:i=16}={}){const s=[],r=Math.max(4,Math.round(i)),c=o*.48,l=a*.46,u=Math.min(a*.19,o*.14),d=-c*.22,m=u*.42,p=[{dr:d-m,dy:-u,zone:5},{dr:d+m,dy:-u,zone:1},{dr:d+u,dy:-m,zone:5},{dr:d+u,dy:m,zone:1},{dr:d+m,dy:u,zone:5},{dr:d-m,dy:u,zone:1},{dr:d-u,dy:m,zone:5},{dr:d-u,dy:-m,zone:1}];s.push(me(p,n,Math.max(8,r),e,!0,t));const h=[],f=[],v=[],g=[],_=[],x=(P,k,A)=>{const R=t+P/r*e,F=Math.max(1,n+k);return new z(Math.cos(R)*F,A,Math.sin(R)*F)},S=Math.max(4.5,a*.036),b=S*.62,M=S*1.15,y=[[-c,-l],[c,-l],[c,-l*.46],[c*.12,-l*.42],[c*.12,l*.42],[c,l*.46],[c,l],[-c,l]],w=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0]];for(let P=0;P<r;P++){const k=y.map(([I,E])=>x(P,I,E)),A=y.map(([I,E])=>x(P+1,I,E));for(let I=0;I<y.length;I++)Be(h,f,v,g,_,k[I],A[I],S,2);for(let I=0;I<w.length;I++){const[E,D]=w[I];(P+I)%2===0?Be(h,f,v,g,_,k[E],A[D],b,2):Be(h,f,v,g,_,k[D],A[E],b,2)}const R=P%2===0?1:2,F=P%2===0?M:S*.78;for(let I=0;I<w.length;I++){const[E,D]=w[I];Be(h,f,v,g,_,k[E],k[D],F,R)}if(P%2===0){const I=x(P,d,u),E=x(P,d,-u),D=x(P,d+u,0);Be(h,f,v,g,_,E,k[0],b*.95,1),Be(h,f,v,g,_,E,k[1],b*.95,1),Be(h,f,v,g,_,I,k[7],b*.95,1),Be(h,f,v,g,_,I,k[6],b*.95,1),Be(h,f,v,g,_,D,k[3],b*.85,1),Be(h,f,v,g,_,D,k[4],b*.85,1)}}const C=y.map(([P,k])=>x(r,P,k));for(let P=0;P<w.length;P++){const[k,A]=w[P];Be(h,f,v,g,_,C[k],C[A],M,1)}return s.push(aa(h,f,v,g,_)),rt(s)}function da({trenchSpan:n=175,depth:t=110,beamThick:e=14}={}){const o=[],a=n*.5,i=Ce({length:n+e*2.4,width:e*1.4,depth:e*1.8,bays:8,chordThick:e*.18});i.translate(t*.35,-a-e*1.2,0),o.push(i);for(const r of[-1,1]){const c=nt({wBot:t*.85,dBot:e*2.2,wTop:t*.72,dTop:e*1.7,height:e*1.9,bevel:e*.32,tiers:1,zoneFace:1,zoneBevel:0});c.translate(0,r>0?a-e*.2:-a-e*1.7,0),o.push(c)}const s=nt({wBot:e*2.4,dBot:e*2.6,wTop:e*1.8,dTop:e*2,height:e*2.2,bevel:e*.3,tiers:1,zoneFace:0,zoneBevel:3});return s.translate(t*.42,-e*1.1,0),o.push(s),rt(o)}function Fo({width:n=420,depth:t=520,height:e=1180}={}){const o=[],a=e*.5,i=nt({wBot:n,dBot:t*.86,wTop:n*.32,dTop:t*.36,height:a,bevel:n*.08,tiers:4,setbackRatio:.82,zoneFace:0,zoneBevel:1});o.push(i);const s=nt({wBot:n*.94,dBot:t*.82,wTop:n*.24,dTop:t*.28,height:a*.92,bevel:n*.08,tiers:3,setbackRatio:.78,zoneFace:0,zoneBevel:1});s.rotateZ(Math.PI),o.push(s);for(const u of[-1,1]){const d=nt({wBot:n*.76,dBot:t*.52,wTop:n*.62,dTop:t*.44,height:e*.14,bevel:n*.06,tiers:2,setbackRatio:.85,zoneFace:0,zoneBevel:3});d.translate(0,e*.12,u*t*.44),o.push(d)}const r=nt({wBot:n*1.12,dBot:t*.32,wTop:n*1.08,dTop:t*.28,height:e*.28,bevel:n*.04,tiers:1,zoneFace:3,zoneBevel:1});r.translate(0,-e*.14,0),o.push(r);const c=[[0,0,e*.42],[n*.14,t*.12,e*.28],[-n*.12,-t*.14,e*.24]];for(const[u,d,m]of c){const p=nt({wBot:n*.045,dBot:n*.045,wTop:n*.008,dTop:n*.008,height:m,bevel:n*.008,tiers:2,setbackRatio:.75,zoneFace:1,zoneBevel:2});p.translate(u,a*.88,d),o.push(p)}const l=Ce({length:e*.38,width:n*.08,depth:n*.08,bays:10,chordThick:n*.012});return l.rotateZ(Math.PI),l.translate(0,-a*.84,0),o.push(l),rt(o)}function Ne({finCount:n=10,finSpan:t=240,finHeight:e=140,finThick:o=3.5,spacing:a=24}={}){const i=[],s=(n-1)*a+24,r=Ce({length:s,width:o*4.5,depth:o*4.5,bays:Math.max(4,n),chordThick:o*.65});r.rotateX(Math.PI*.5),r.translate(0,0,-s*.5),i.push(r);for(let c=0;c<n;c++){const l=(c-(n-1)*.5)*a,u=nt({wBot:t,dBot:o,wTop:t*.82,dTop:o*.7,height:e,bevel:o*.35,tiers:1,zoneFace:4,zoneBevel:1});u.translate(t*.5,-e*.5,l);const d=u.getAttribute("position"),m=u.getAttribute("uv");for(let p=0;p<d.count;p++)m.setXY(p,Math.max(0,d.getX(p)),d.getY(p)+e*.5);m.needsUpdate=!0,i.push(u)}return rt(i)}function Ac({width:n=110,length:t=175,thickness:e=14,bendAngle:o=.34}={}){const a=[],i=nt({wBot:n,dBot:t*.58,wTop:n*.72,dTop:t*.44,height:e,bevel:e*.35,tiers:1,zoneFace:0,zoneBevel:1});i.translate(0,-e*.5,-t*.24),a.push(i);const s=nt({wBot:n*.86,dBot:t*.52,wTop:n*.48,dTop:t*.34,height:e*.85,bevel:e*.3,tiers:1,zoneFace:0,zoneBevel:2});return s.rotateX(o),s.translate(n*.08,-e*.2,t*.22),a.push(s),rt(a)}function xs({radius:n=420,height:t=360,topWidth:e=85,skirtWidth:o=220,skirtDrop:a=-48,radialSegs:i=64,buttressCount:s=16,arcAngle:r=Math.PI*2,startAngle:c=0}={}){const l=[],u=e*.5,d=Math.max(u+42,o*.62),m=Math.max(u+26,o*.42),p=u+(d-u)*.38,h=u+14,f=Math.min(18,e*.22),v=Math.min(14,e*.16),g=[{dr:-m,dy:a,zone:0},{dr:d,dy:a,zone:0},{dr:p,dy:t*.54,zone:1},{dr:h+6,dy:t*.62,zone:3},{dr:h-f,dy:t*.66,zone:3},{dr:h-f,dy:t*.8,zone:1},{dr:h,dy:t*.84,zone:0},{dr:u,dy:t-v,zone:6},{dr:u-v,dy:t,zone:6},{dr:-u+v,dy:t,zone:6},{dr:-u,dy:t-v,zone:3},{dr:-u,dy:t*.72,zone:1},{dr:-u-16,dy:t*.6,zone:0}];l.push(me(g,n,Math.max(16,Math.round(i)),r,!0,c));const _=Math.max(0,Math.round(s)),x=r>=Math.PI*1.998,S=t*.86-a,b=d-u+34,M=Math.max(14,Math.min(34,n*r/Math.max(12,_*3.8)));for(let y=0;y<_;y++){const w=x?y/_:(y+.5)/_,C=c+w*r,P=nt({wBot:b,dBot:M,wTop:b*.28,dTop:M*.56,height:S,bevel:M*.18,tiers:2,setbackRatio:.86,zoneFace:0,zoneBevel:1}),k=n+u+b*.34;if(P.translate(k,a,0),P.rotateY(-C),l.push(P),y%2===0){const A=nt({wBot:e*.62,dBot:M*1.15,wTop:e*.36,dTop:M*.72,height:t*.2,bevel:M*.16,tiers:2,setbackRatio:.82,zoneFace:1,zoneBevel:6});A.translate(n,t-6,0),A.rotateY(-C),l.push(A)}}return rt(l)}function Qn({width:n=180,depth:t=220,height:e=640,prowSpan:o=240,skirtDrop:a=-48}={}){const i=[],r=e*.24-a,c=nt({wBot:n*1.62,dBot:t*1.56,wTop:n*1.06,dTop:t*1.04,height:r,bevel:n*.1,tiers:2,setbackRatio:.88,zoneFace:0,zoneBevel:1});c.translate(0,a,0),i.push(c);const l=e*.2,u=nt({wBot:n,dBot:t,wTop:n*.74,dTop:t*.78,height:e-l,bevel:n*.08,tiers:3,setbackRatio:.9,zoneFace:0,zoneBevel:1});u.translate(0,l,0),i.push(u);for(const _ of[-1,1]){const x=nt({wBot:n*.14,dBot:t*.62,wTop:n*.12,dTop:t*.54,height:e*.64,bevel:n*.025,tiers:1,zoneFace:3,zoneBevel:2});x.translate(_*n*.46,e*.24,0),i.push(x);for(const S of[-t*.34,t*.34]){const b=Ce({length:e*.68,width:n*.09,depth:n*.09,bays:12,chordThick:n*.015});b.translate(_*n*.48,e*.22,S),i.push(b)}}const d=e*.56,m=e*.17,p=nt({wBot:n*.64,dBot:o,wTop:n*.72,dTop:o*.92,height:m,bevel:n*.07,tiers:2,setbackRatio:.92,zoneFace:0,zoneBevel:1});p.translate(0,d,t*.34+o*.42),i.push(p);const h=nt({wBot:n*.7,dBot:o*.78,wTop:n*.68,dTop:o*.76,height:m*.26,bevel:n*.02,tiers:1,zoneFace:3,zoneBevel:6});h.translate(0,d+m*.44,t*.34+o*.46),i.push(h);const f=e*.24;for(const _ of[-1,1]){const x=nt({wBot:n*.12,dBot:o*.22,wTop:n*.1,dTop:o*.56,height:f,bevel:n*.02,tiers:1,zoneFace:2,zoneBevel:1});x.translate(_*n*.22,d-f+6,t*.42+o*.24),i.push(x)}const v=nt({wBot:n*.78,dBot:t*.8,wTop:n*.66,dTop:t*.68,height:e*.05,bevel:n*.05,tiers:1,zoneFace:6,zoneBevel:1});v.translate(0,e-4,0),i.push(v);const g=[[0,-t*.12,e*.26,n*.045],[n*.18,t*.1,e*.18,n*.032],[-n*.16,t*.14,e*.15,n*.028]];for(const[_,x,S,b]of g){const M=nt({wBot:b,dBot:b,wTop:b*.18,dTop:b*.18,height:S,bevel:b*.16,tiers:2,setbackRatio:.76,zoneFace:1,zoneBevel:2});M.translate(_,e+e*.03,x),i.push(M)}return rt(i)}const Nd=["yggdrasil_world_tree","fusang_ten_suns_tree","jianmu_sky_pillar","cosmic_leviathan_fall","dark_bramble_canopy"],Tc=["jormungandr_world_serpent"],be=new zt,Le=new Ut,Zo=new uo,Ge=new z;new z;const Fe=new z,Ld=new z(0,1,0);function Pn(n,t,e,o,a){const i=new oe;return i.setAttribute("position",new qt(n,3)),i.setAttribute("normal",new qt(t,3)),i.setAttribute("uv",new qt(e,2)),i.setAttribute("aZone",new qt(o,1)),a&&a.length>0&&i.setIndex(a),i.computeBoundingSphere(),i}function Gd(n,t,e,o=0){const a=new C0(n,t,e),i=a.getAttribute("uv"),s=a.getAttribute("normal");for(let r=0;r<i.count;r++){const c=Math.abs(s.getX(r)),l=Math.abs(s.getY(r)),u=c>.5?e:n,d=l>.5?e:t;i.setXY(r,i.getX(r)*u,i.getY(r)*d)}return Ao(a,o)}function ja(n,t,e,o=12,a=0,i=!1){const s=new bo(n,t,e,o,1,i),r=s.getAttribute("uv"),c=Math.max(.2,(n+t)*.5);for(let l=0;l<r.count;l++)r.setXY(l,r.getX(l)*Math.PI*2*c,r.getY(l)*e);return Ao(s,a)}function Fa(n,t=16,e=12,o=0){const a=new ne(n,t,e),i=a.getAttribute("uv");for(let s=0;s<i.count;s++)i.setXY(s,i.getX(s)*Math.PI*2*n,i.getY(s)*Math.PI*n);return Ao(a,o)}function Wi(n,t,e=10,o=0){const a=new S0(n,t,e,1),i=a.getAttribute("uv");for(let s=0;s<i.count;s++)i.setXY(s,i.getX(s)*Math.PI*n,i.getY(s)*t);return Ao(a,o)}function xe(n,{rStart:t=12,rEnd:e=4,radiusFn:o=null,radialSegs:a=16,lengthSegs:i=32,fluteCount:s=0,fluteAmp:r=0,fluteTwist:c=0,ridgeFreq:l=0,ridgeAmp:u=0,scaleX:d=1,scaleY:m=1,zoneVal:p=0,zoneFn:h=null,capStart:f=!1,capEnd:v=!0,closed:g=!1}={}){const _=n.map(Y=>Y instanceof z?Y:new z(Y[0],Y[1],Y[2])),x=new xo(_,g,"catmullrom",.45),S=Math.max(1,x.getLength()),b=Math.max(4,Math.round(i)),M=Math.max(5,Math.round(a)),y=[],w=[],C=[],P=[];for(let Y=0;Y<=b;Y++){const tt=Y/b;y.push(x.getPointAt(tt)),w.push(x.getTangentAt(tt).normalize())}const k=w[0],A=Math.abs(k.y)<.9?new z(0,1,0):new z(1,0,0),R=new z().crossVectors(A,k).normalize(),F=new z().crossVectors(k,R).normalize();C.push(R),P.push(F);const I=new Ut;for(let Y=1;Y<=b;Y++){I.setFromUnitVectors(w[Y-1],w[Y]);const tt=C[Y-1].clone().applyQuaternion(I);tt.addScaledVector(w[Y],-tt.dot(w[Y])).normalize();const at=new z().crossVectors(w[Y],tt).normalize();C.push(tt),P.push(at)}const E=[],D=[],B=[],T=[],W=[];for(let Y=0;Y<=b;Y++){const tt=Y/b,at=y[Y],st=C[Y],it=P[Y],J=o?o(tt):$.lerp(t,e,tt),Q=tt*S,et=l>0?1+u*Math.sin(tt*Math.PI*2*l):1;for(let gt=0;gt<=M;gt++){const St=gt/M*Math.PI*2;let kt=J*et;if(s>0&&r!==0){const Kt=1-.55*tt;kt*=1+r*Kt*Math.cos(St*s+tt*c*Math.PI*2)}kt=Math.max(.05,kt);const Rt=Math.cos(St)*d,Et=Math.sin(St)*m,te=at.x+(st.x*Rt+it.x*Et)*kt,Ht=at.y+(st.y*Rt+it.y*Et)*kt,Wt=at.z+(st.z*Rt+it.z*Et)*kt;E.push(te,Ht,Wt),D.push(0,1,0),B.push(St*Math.max(.5,J),Q),T.push(h?h(tt,St):p)}}const N=M+1;for(let Y=0;Y<b;Y++)for(let tt=0;tt<M;tt++){const at=Y*N+tt,st=at+1,it=at+N,J=it+1;W.push(at,st,it,st,J,it)}const L=new Float32Array(E.length),Z=new z,V=new z,H=new z,O=new z,U=new z,q=new z;for(let Y=0;Y<W.length;Y+=3){const tt=W[Y],at=W[Y+1],st=W[Y+2];Z.set(E[tt*3],E[tt*3+1],E[tt*3+2]),V.set(E[at*3],E[at*3+1],E[at*3+2]),H.set(E[st*3],E[st*3+1],E[st*3+2]),O.subVectors(V,Z),U.subVectors(H,Z),q.crossVectors(O,U),L[tt*3]+=q.x,L[tt*3+1]+=q.y,L[tt*3+2]+=q.z,L[at*3]+=q.x,L[at*3+1]+=q.y,L[at*3+2]+=q.z,L[st*3]+=q.x,L[st*3+1]+=q.y,L[st*3+2]+=q.z}for(let Y=0;Y<=b;Y++){const tt=Y*N*3,at=(Y*N+M)*3,st=L[tt]+L[at],it=L[tt+1]+L[at+1],J=L[tt+2]+L[at+2];L[tt]=L[at]=st,L[tt+1]=L[at+1]=it,L[tt+2]=L[at+2]=J}for(let Y=0;Y<E.length;Y+=3){const tt=Math.hypot(L[Y],L[Y+1],L[Y+2])||1;D[Y]=L[Y]/tt,D[Y+1]=L[Y+1]/tt,D[Y+2]=L[Y+2]/tt}if(v&&!g){const Y=b,tt=y[Y],at=w[Y],st=E.length/3;E.push(tt.x,tt.y,tt.z),D.push(at.x,at.y,at.z),B.push(0,S),T.push(p);const it=Y*N;for(let J=0;J<M;J++)W.push(st,it+J,it+J+1)}if(f&&!g){const Y=y[0],tt=w[0].clone().negate(),at=E.length/3;E.push(Y.x,Y.y,Y.z),D.push(tt.x,tt.y,tt.z),B.push(0,0),T.push(p);for(let st=0;st<M;st++)W.push(at,st+1,st)}return Pn(E,D,B,T,W)}function ar(n,{widthStart:t=6,widthEnd:e=1.5,lengthSegs:o=22,twistTurns:a=.6,zoneVal:i=1}={}){const s=new xo(n.map(_=>_ instanceof z?_:new z(_[0],_[1],_[2])),!1,"catmullrom",.45),r=Math.max(1,s.getLength()),c=Math.max(6,o),l=[],u=[],d=[],m=[],p=[],h=new z(0,1,0),f=new z,v=new z,g=new z;for(let _=0;_<=c;_++){const x=_/c,S=s.getPointAt(x),b=s.getTangentAt(x).normalize();f.crossVectors(b,h),f.lengthSq()<1e-4?f.set(1,0,0):f.normalize(),v.crossVectors(f,b).normalize();const M=x*Math.PI*2*a,y=Math.cos(M),w=Math.sin(M),C=f.x*y+v.x*w,P=f.y*y+v.y*w,k=f.z*y+v.z*w;g.set(v.x*y-f.x*w,v.y*y-f.y*w,v.z*y-f.z*w).normalize();const A=$.lerp(t,e,x)*.5*(.75+.25*Math.sin(x*Math.PI));l.push(S.x-C*A,S.y-P*A,S.z-k*A),u.push(g.x,g.y,g.z),d.push(0,x*r),m.push(i),l.push(S.x+C*A,S.y+P*A,S.z+k*A),u.push(g.x,g.y,g.z),d.push(A*2,x*r),m.push(i)}for(let _=0;_<c;_++){const x=_*2;p.push(x,x+1,x+2,x+1,x+3,x+2)}return Pn(l,u,d,m,p)}function xn({blades:n=7,spread:t=1,height:e=.65,droop:o=.22}={}){const a=[],i=[],s=[],r=[],c=[],l=(u,d,m,p)=>{const h=Math.cos(u),f=Math.sin(u),v=Math.cos(d),g=Math.sin(d),_=(C,P,k)=>{const A=P*v-k*g,R=P*g+k*v;return[(C*h+R*f)*m,A*m,(-C*f+R*h)*m]},x=[[0,0,0,.5,0,0],[-.48*t,.16*e,.42*t,0,.45,p],[.48*t,.16*e,.42*t,1,.45,p],[0,-o*e,1.08*t,.5,1,Math.min(6,p+1)]],S=x.map(C=>_(C[0],C[1],C[2])),b=new z(S[1][0]-S[0][0],S[1][1]-S[0][1],S[1][2]-S[0][2]),M=new z(S[3][0]-S[0][0],S[3][1]-S[0][1],S[3][2]-S[0][2]),y=new z().crossVectors(M,b).normalize(),w=a.length/3;for(let C=0;C<4;C++)a.push(S[C][0],S[C][1],S[C][2]),i.push(y.x,y.y,y.z),s.push(x[C][3],x[C][4]),r.push(x[C][5]);c.push(w,w+2,w+3,w,w+3,w+1)};for(let u=0;u<n;u++){const d=u/n*Math.PI*2+u%2*.28,m=.22+u%3*.24,p=.78+u%3*.16;l(d,m,p,u%2===0?0:1)}return l(.4,.85,.75,1),l(2.5,.92,.72,1),Pn(a,i,s,r,c)}function Wd(n=10,t=2.2){return xe([[0,0,0],[t*.3,n*.45,t*.1],[t*1.15,n,0]],{rStart:t,rEnd:.12,radialSegs:7,lengthSegs:6,zoneVal:1,capEnd:!0})}function Od(){const n=[0,0,.65,-.16,.04,-.5,.16,.04,-.5,-.12,.03,.25,-.85,.22,-.15,-.15,.02,-.35,.12,.03,.25,.15,.02,-.35,.85,.22,-.15],t=new Array(n.length).fill(0);for(let i=0;i<9;i++)t[i*3+1]=1;return Pn(n,t,[.5,1,0,0,1,0,.5,.7,0,.2,.5,.1,.5,.7,.5,.1,1,.2],[0,0,0,1,1,1,1,1,1],[0,1,2,3,4,5,6,7,8])}const Ud=`
#include <common>
#include <logdepthbuf_pars_vertex>

attribute float aZone;

varying vec3 vWorldPos;
varying vec3 vStructPos;
varying vec3 vWorldNormal;
varying vec3 vStructNormal;
varying vec2 vUv;
varying float vZone;
varying float vInstanceSeed;

void main() {
  vUv = uv;
  vZone = aZone;

  #ifdef USE_INSTANCING
    mat4 instM = instanceMatrix;
    vec4 structPos = instM * vec4(position, 1.0);
    vec4 worldPos = modelMatrix * structPos;
    mat3 inst3 = mat3(instM);
    vec3 sqScale = max(vec3(
      dot(inst3[0], inst3[0]),
      dot(inst3[1], inst3[1]),
      dot(inst3[2], inst3[2])
    ), vec3(1e-6));
    vec3 instNorm = normalize(inst3 * (normal / sqScale));
    vStructNormal = instNorm;
    vWorldNormal = normalize(mat3(modelMatrix) * instNorm);
    vInstanceSeed = fract(sin(dot(instM[3].xyz, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  #else
    vec4 structPos = vec4(position, 1.0);
    vec4 worldPos = modelMatrix * structPos;
    vStructNormal = normalize(normal);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vInstanceSeed = 0.0;
  #endif

  vStructPos = structPos.xyz;
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
  #include <logdepthbuf_vertex>
}
`,Hd=`
#include <common>
#include <packing>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyColor;
uniform vec3 uGroundColor;
uniform float uStyle;       // 0=Yggdrasil bark, 1=Fusang bronze, 2=Jianmu purple, 3=Leviathan bone, 4=Bramble, 5=Human foils
uniform float uShadowRecv;  // 1.0 normal, 0.0 shadowless (Jianmu)
uniform vec3 uGlowTint;

${oa}

varying vec3 vWorldPos;
varying vec3 vStructPos;
varying vec3 vWorldNormal;
varying vec3 vStructNormal;
varying vec2 vUv;
varying float vZone;
varying float vInstanceSeed;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float vNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm2(vec2 p) {
  float a = 0.55;
  float v = 0.0;
  for (int i = 0; i < 3; i++) {
    v += a * vNoise(p);
    p = p * 2.07 + vec2(13.1, 7.7);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 N = normalize(vWorldNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 geomN = N;
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);
  float distCam = length(cameraPosition - vWorldPos);

  vec2 mUv = vUv;
  float fiber = fbm2(vec2(mUv.x * 0.22, mUv.y * 0.045));
  float fineGrain = vNoise(vec2(mUv.x * 1.15, mUv.y * 0.22));
  float ridge = smoothstep(0.32, 0.72, fiber);

  // Subtle normal perturbation (anti-aliased at distance)
  float bumpFade = 1.0 - smoothstep(320.0, 1800.0, distCam);
  vec3 dpdx = dFdx(vWorldPos);
  vec3 dpdy = dFdy(vWorldPos);
  float hVal = fiber * 0.7 + fineGrain * 0.3;
  vec3 surfGrad = cross(dpdy, N) * dFdx(hVal) + cross(N, dpdx) * dFdy(hVal);
  float det = dot(dpdx, cross(dpdy, N));
  if (abs(det) > 1e-8 && bumpFade > 0.01) {
    vec3 pN = normalize(N - sign(det) * (surfGrad / max(abs(det), 1e-6)) * (0.24 * bumpFade));
    if (dot(pN, N) > 0.4) N = pN;
  }

  vec3 albedo = vec3(0.45);
  float rough = 0.78;
  float metal = 0.06;
  vec3 emissive = vec3(0.0);

  if (uStyle < 0.5) {
    // 0: Yggdrasil Nordic fluted ash-bark + lower moss + glowing sap veins
    vec3 barkDark = vec3(0.16, 0.13, 0.11);
    vec3 barkSilver = vec3(0.38, 0.35, 0.31);
    vec3 mossCol = vec3(0.11, 0.28, 0.14);
    albedo = mix(barkDark, barkSilver, ridge * 0.78 + fineGrain * 0.22);
    float mossMask = (1.0 - smoothstep(25.0, 260.0, vStructPos.y)) * smoothstep(0.42, 0.78, vNoise(vStructPos.xz * 0.035));
    albedo = mix(albedo, mossCol, mossMask * 0.62);
    if (vZone > 5.5) {
      // Gold-silver basin coping stone
      albedo = vec3(0.64, 0.62, 0.56);
      rough = 0.52;
    } else if (vZone > 0.5) {
      // Runic luminous sap veins in fluted trunk crevices
      float vein = (1.0 - smoothstep(0.24, 0.42, fiber)) * smoothstep(0.55, 0.9, vNoise(mUv * 0.04 + uTime * 0.02));
      emissive += uGlowTint * vein * 1.15;
    }
  } else if (uStyle < 1.5) {
    // 1: Fusang crimson-bronze sacred mulberry + Sanxingdui gold filigree
    if (vZone > 5.5) {
      albedo = vec3(0.86, 0.68, 0.28);
      rough = 0.26;
      metal = 0.88;
    } else if (vZone > 1.5) {
      // Sacred island basalt/jade plinth
      albedo = mix(vec3(0.14, 0.22, 0.20), vec3(0.28, 0.36, 0.33), ridge);
      rough = 0.58;
      metal = 0.18;
    } else {
      vec3 crimBronze = vec3(0.34, 0.12, 0.09);
      vec3 patinaGold = vec3(0.56, 0.34, 0.16);
      albedo = mix(crimBronze, patinaGold, ridge * 0.75 + fineGrain * 0.2);
      rough = 0.38;
      metal = 0.62;
      float veinGlow = smoothstep(0.76, 0.92, fiber) * step(0.5, vZone);
      emissive += vec3(1.15, 0.52, 0.12) * veinGlow * 0.45;
    }
  } else if (uStyle < 2.5) {
    // 2: Jianmu royal-purple silk bark + golden fruit + pitch-black blossom
    if (vZone > 5.5) {
      // Golden fruits
      albedo = vec3(0.95, 0.78, 0.26);
      rough = 0.22;
      metal = 0.86;
      emissive += vec3(0.72, 0.48, 0.08) * (0.65 + 0.35 * sin(uTime * 1.6 + vStructPos.x * 0.05));
    } else if (vZone > 3.5) {
      // Pitch-black sacred blossoms
      albedo = vec3(0.025, 0.02, 0.035);
      rough = 0.86;
      metal = 0.05;
      float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
      emissive += vec3(0.22, 0.08, 0.36) * rim * 0.45;
    } else if (vZone > 1.5) {
      // Courtyard granite & jade plinth
      albedo = mix(vec3(0.28, 0.26, 0.32), vec3(0.46, 0.44, 0.50), ridge);
      rough = 0.55;
      metal = 0.12;
    } else {
      vec3 deepPlum = vec3(0.18, 0.07, 0.26);
      vec3 royalViolet = vec3(0.42, 0.18, 0.52);
      albedo = mix(deepPlum, royalViolet, ridge * 0.75 + fineGrain * 0.25);
      rough = 0.46;
      metal = 0.18;
      if (vZone > 0.5) {
        // Peeling ribbon bark inner shimmer
        emissive += vec3(0.32, 0.72, 0.88) * smoothstep(0.68, 0.92, fiber) * 0.45;
      }
    }
  } else if (uStyle < 3.5) {
    // 3: Fossilized Leviathan bone + mineral burial patina
    vec3 ivoryBone = vec3(0.76, 0.72, 0.63);
    vec3 agedOchre = vec3(0.38, 0.33, 0.26);
    float pores = fbm2(mUv * vec2(0.18, 0.08));
    albedo = mix(agedOchre, ivoryBone, smoothstep(0.25, 0.78, pores));
    float groundDirty = 1.0 - smoothstep(-10.0, 48.0, vStructPos.y);
    albedo = mix(albedo, vec3(0.14, 0.16, 0.17), groundDirty * 0.72);
    rough = 0.76;
    metal = 0.04;
    if (vZone > 2.5) {
      // Cold cyan bioluminescent fungal trace clinging to bone fissures
      float glowMask = smoothstep(0.55, 0.88, vNoise(vStructPos.xz * 0.045));
      emissive += vec3(0.12, 0.88, 0.98) * glowMask * 0.85;
    }
  } else if (uStyle < 4.5) {
    // 4: Dark Bramble gnarled bark + glowing fractured ground fissures
    if (vZone > 2.5) {
      // Fractured glowing basalt ground
      vec2 gp = vStructPos.xz * 0.032;
      float crack = 1.0 - smoothstep(0.0, 0.14, abs(vNoise(gp * 2.2) - 0.5) * 2.0);
      albedo = mix(vec3(0.06, 0.065, 0.08), vec3(0.14, 0.15, 0.18), ridge);
      rough = 0.65;
      emissive += mix(vec3(0.95, 0.45, 0.12), vec3(0.15, 0.85, 0.82), vNoise(gp)) * crack * 1.35;
    } else {
      vec3 darkBramble = vec3(0.075, 0.068, 0.085);
      vec3 thornSlate = vec3(0.19, 0.17, 0.21);
      albedo = mix(darkBramble, thornSlate, ridge * 0.7 + fineGrain * 0.25);
      rough = 0.68;
      metal = 0.12;
      if (vZone > 0.5) {
        // Sharp thorn ridge specular & subtle ember pulse
        rough = 0.38;
        emissive += vec3(0.45, 0.18, 0.06) * smoothstep(0.75, 0.95, fiber) * 0.35;
      }
    }
  } else {
    // 5: Human-Scale Reference Foils (timber, stone, painted steel, glowing lanterns/windows)
    if (vZone > 5.5) {
      // Antique gold / beacon brass
      albedo = vec3(0.84, 0.68, 0.32);
      rough = 0.26;
      metal = 0.88;
    } else if (vZone > 3.5) {
      // Expedition painted steel / crane yellow-orange / white pod hull
      albedo = vZone > 4.5 ? vec3(0.88, 0.56, 0.14) : vec3(0.84, 0.86, 0.89);
      rough = 0.38;
      metal = 0.45;
    } else if (vZone > 2.5) {
      // Warm glowing lantern core / camp pod window / beacon lamp
      albedo = vec3(1.0, 0.86, 0.58);
      emissive = vec3(1.85, 1.18, 0.48) * (0.9 + 0.1 * sin(uTime * 3.1 + vStructPos.x));
      rough = 0.2;
    } else if (vZone > 1.5) {
      // Carved stone / basalt plinth
      albedo = mix(vec3(0.36, 0.35, 0.34), vec3(0.54, 0.52, 0.48), ridge);
      rough = 0.74;
    } else if (vZone > 0.5) {
      // Dark wrought iron / structural metal
      albedo = vec3(0.16, 0.17, 0.19);
      rough = 0.42;
      metal = 0.76;
    } else {
      // Weathered natural timber planks
      albedo = mix(vec3(0.32, 0.21, 0.13), vec3(0.48, 0.33, 0.21), vNoise(vec2(mUv.x * 1.4, mUv.y * 0.25)));
      rough = 0.76;
    }
  }

  // Lighting + CSM Shadow
  float NdotL = max(dot(N, L), 0.0);
  float hemiUp = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 H = normalize(L + V);
  float NdotH = max(dot(N, H), 0.0);
  float NdotV = max(dot(N, V), 0.0);

  float csmShadow = (uShadowRecv > 0.5 && NdotL > 0.001) ? evalCsmShadow(vWorldPos, geomN, L, 1.35) : 1.0;

  vec3 F0 = mix(vec3(0.04), albedo, metal);
  vec3 F = F0 + (1.0 - F0) * pow(1.0 - clamp(dot(V, H), 0.0, 1.0), 5.0);
  float alphaG = rough * rough;
  float alpha2 = alphaG * alphaG;
  float denom = NdotH * NdotH * (alpha2 - 1.0) + 1.0;
  float D = alpha2 / max(3.14159265 * denom * denom, 1e-5);
  float spec = D * 0.25;

  vec3 ambient = mix(uGroundColor, uSkyColor, hemiUp);
  float baseAO = mix(0.66, 1.0, smoothstep(-12.0, 32.0, vStructPos.y));
  vec3 col = albedo * (1.0 - metal * 0.6) * (uSunColor * (NdotL * csmShadow * 1.25) + ambient * 1.05) * baseAO;
  col += F * spec * uSunColor * (NdotL * csmShadow * 1.8) + F * uSkyColor * (1.0 - rough) * 0.22 * hemiUp;
  col += emissive;

  float giRefl = clamp(dot(albedo, vec3(0.3333)) * (1.0 - metal * 0.3) + 0.08, 0.08, 0.88);
  gl_FragColor = vec4(col, giRefl);
  #include <logdepthbuf_fragment>
}
`,Vd=`
#include <common>
#include <logdepthbuf_pars_vertex>

attribute float aZone;
uniform float uTime;
uniform float uSwayAmp;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vZone;
varying float vInstanceSeed;

void main() {
  vUv = uv;
  vZone = aZone;

  #ifdef USE_INSTANCING
    mat4 instM = instanceMatrix;
    float seed = fract(sin(dot(instM[3].xyz, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
    vec3 localPos = position;
    float sway = sin(uTime * 1.45 + seed * 18.0 + position.z * 0.9) * uSwayAmp * uv.y;
    localPos.y += sway;
    localPos.x += cos(uTime * 1.1 + seed * 11.0) * uSwayAmp * 0.6 * uv.y;
    vec4 structPos = instM * vec4(localPos, 1.0);
    vec4 worldPos = modelMatrix * structPos;
    mat3 inst3 = mat3(instM);
    vec3 sqScale = max(vec3(
      dot(inst3[0], inst3[0]),
      dot(inst3[1], inst3[1]),
      dot(inst3[2], inst3[2])
    ), vec3(1e-6));
    vec3 instNorm = normalize(inst3 * (normal / sqScale));
    vWorldNormal = normalize(mat3(modelMatrix) * instNorm);
    vInstanceSeed = seed;
  #else
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vInstanceSeed = 0.0;
  #endif

  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
  #include <logdepthbuf_vertex>
}
`,Zd=`
#include <common>
#include <packing>
#include <logdepthbuf_pars_fragment>

uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyColor;
uniform vec3 uGroundColor;
uniform vec3 uLeafColorA;
uniform vec3 uLeafColorB;
uniform vec3 uEmissiveColor;
uniform float uEmissiveGain;
uniform float uShadowRecv;

${oa}

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vZone;
varying float vInstanceSeed;

void main() {
  vec3 N = normalize(vWorldNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);

  vec3 leafBase = mix(uLeafColorA, uLeafColorB, fract(vInstanceSeed * 3.7 + vUv.y * 0.45));
  if (vZone > 1.5) leafBase = mix(leafBase, uLeafColorB * 1.25, 0.65);

  float wrapDiff = clamp((dot(N, L) + 0.45) / 1.45, 0.0, 1.0);
  float backLight = pow(clamp(dot(V, -L), 0.0, 1.0), 2.5) * 0.85;
  float hemiUp = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
  float csmShadow = uShadowRecv > 0.5 ? evalCsmShadow(vWorldPos, N, L, 1.6) : 1.0;

  vec3 ambient = mix(uGroundColor, uSkyColor, hemiUp);
  vec3 col = leafBase * (uSunColor * (wrapDiff * csmShadow * 1.15 + backLight * mix(0.35, 1.0, csmShadow)) + ambient * 1.10);
  col += uEmissiveColor * uEmissiveGain * (0.45 + 0.55 * vUv.y);

  gl_FragColor = vec4(col, 0.24);
  #include <logdepthbuf_fragment>
}
`,Yd=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vWorldPos;
varying vec3 vStructPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
void main() {
  vUv = uv;
  vStructPos = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,jd=`
#include <common>
#include <packing>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyColor;
uniform vec3 uCoreGlow;
uniform vec3 uDeepColor;

${oa}

varying vec3 vWorldPos;
varying vec3 vStructPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

float hash2(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}

float caustic(vec2 uv, float t) {
  vec2 i = floor(uv);
  vec2 f = fract(uv);
  float md = 1.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 nb = vec2(float(x), float(y));
      vec2 rnd = vec2(hash2(i + nb), hash2(i + nb + vec2(17.3, 41.9)));
      vec2 pt = nb + 0.5 + 0.4 * sin(t + 6.2831 * rnd);
      md = min(md, length(pt - f));
    }
  }
  return pow(clamp(md, 0.0, 1.0), 2.3);
}

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);

  float rad = clamp(length(vUv * 2.0 - 1.0), 0.0, 1.0);
  vec2 wp = vStructPos.xz * 0.08;
  float cA = caustic(wp + vec2(uTime * 0.09, -uTime * 0.06), uTime * 1.1);
  float cB = caustic(wp * 1.7 - vec2(uTime * 0.07, uTime * 0.11), uTime * 1.4);
  float caustics = clamp((cA + cB) * 0.78, 0.0, 1.25);

  float ringWave = 0.5 + 0.5 * sin(rad * 28.0 - uTime * 2.2);
  float centerAura = exp(-rad * rad * 4.5);
  float csm = evalCsmShadow(vWorldPos, N, L, 1.5);

  float waterLit = clamp(dot(uSunColor, vec3(0.3, 0.5, 0.2)) + dot(uSkyColor, vec3(0.3, 0.5, 0.2)), 0.15, 1.4);
  vec3 bed = mix(uDeepColor, uCoreGlow * 0.55, 0.35 + 0.65 * centerAura) * waterLit * mix(0.5, 1.0, csm);
  bed += uCoreGlow * (caustics * 0.72 + centerAura * 1.35 + ringWave * 0.18 * (1.0 - rad));

  float fresnel = 0.05 + 0.68 * pow(1.0 - max(dot(N, V), 0.0), 4.0);
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 120.0) * 1.5 * csm;
  vec3 col = mix(bed, max(uSkyColor * 1.5, uCoreGlow * 0.35), fresnel) + uSunColor * spec;

  gl_FragColor = vec4(col, 1.0);
  #include <logdepthbuf_fragment>
}
`,qd=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;
void main() {
  vLocalPos = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,$d=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uCoreColor;
uniform vec3 uFlareColor;
uniform float uPhase;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;

float hash3(vec3 p) {
  p = fract(p * vec3(127.1, 311.7, 74.7));
  p += dot(p, p + 19.19);
  return fract(p.x * p.y * p.z);
}

float n3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float a = hash3(i);
  float b = hash3(i + vec3(1, 0, 0));
  float c = hash3(i + vec3(0, 1, 0));
  float d = hash3(i + vec3(1, 1, 0));
  float e = hash3(i + vec3(0, 0, 1));
  float f1 = hash3(i + vec3(1, 0, 1));
  float g = hash3(i + vec3(0, 1, 1));
  float h = hash3(i + vec3(1, 1, 1));
  return mix(
    mix(mix(a, b, u.x), mix(c, d, u.x), u.y),
    mix(mix(e, f1, u.x), mix(g, h, u.x), u.y),
    u.z
  );
}

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float mu = clamp(abs(dot(N, V)), 0.0, 1.0);

  vec3 sp = normalize(vLocalPos) * 4.5 + vec3(uTime * 0.35 + uPhase, -uTime * 0.25, uTime * 0.18);
  float gran = n3(sp) * 0.6 + n3(sp * 2.3 - uTime * 0.5) * 0.4;
  float flare = pow(1.0 - mu, 2.2) * (0.75 + 0.55 * gran);

  vec3 col = mix(uFlareColor, uCoreColor, pow(mu, 0.55) * (0.65 + 0.35 * gran));
  col += uFlareColor * flare * 1.45;
  col *= 1.35 + 0.25 * sin(uTime * 2.2 + uPhase);

  gl_FragColor = vec4(col, 1.0);
  #include <logdepthbuf_fragment>
}
`,Xd=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute float aZone;
uniform float uTime;
uniform float uPulseAmp;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vZone;
varying float vInstanceSeed;

void main() {
  vUv = uv;
  vZone = aZone;
  #ifdef USE_INSTANCING
    mat4 instM = instanceMatrix;
    float seed = fract(sin(dot(instM[3].xyz, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
    float p = 1.0 + uPulseAmp * sin(uTime * 1.8 + seed * 20.0);
    vec4 structPos = instM * vec4(position * p, 1.0);
    vec4 worldPos = modelMatrix * structPos;
    mat3 inst3 = mat3(instM);
    vec3 sqScale = max(vec3(
      dot(inst3[0], inst3[0]),
      dot(inst3[1], inst3[1]),
      dot(inst3[2], inst3[2])
    ), vec3(1e-6));
    vWorldNormal = normalize(mat3(modelMatrix) * (inst3 * (normal / sqScale)));
    vInstanceSeed = seed;
  #else
    float p = 1.0 + uPulseAmp * sin(uTime * 1.8);
    vec4 worldPos = modelMatrix * vec4(position * p, 1.0);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vInstanceSeed = 0.0;
  #endif
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
  #include <logdepthbuf_vertex>
}
`,Qd=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uColorInner;
uniform vec3 uColorRim;
uniform float uOpacity;
uniform float uGain;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vZone;
varying float vInstanceSeed;

void main() {
  vec3 N = normalize(vWorldNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorldPos);
  float rim = pow(1.0 - clamp(abs(dot(N, V)), 0.0, 1.0), 1.85);
  float pulse = 0.78 + 0.22 * sin(uTime * 2.1 + vInstanceSeed * 15.0 + vUv.y * 0.25);
  float veins = 0.65 + 0.35 * sin(vUv.x * 1.4 + sin(vUv.y * 0.35) * 2.5);
  vec3 col = mix(uColorInner, uColorRim, rim * 0.8 + 0.15 * veins) * uGain * pulse;
  float alpha = clamp(uOpacity * (0.42 + 0.58 * rim), 0.12, 0.96);
  gl_FragColor = vec4(col, alpha);
  #include <logdepthbuf_fragment>
}
`,Kd=`
#include <common>
#include <logdepthbuf_pars_vertex>

attribute float aZone;

uniform float uTime;
uniform float uWaveAmp;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vStructPos;
varying vec2 vUv;
varying float vZone;
varying float vInstanceSeed;

void main() {
  vUv = uv;
  vZone = aZone;

  #ifdef USE_INSTANCING
    mat4 instM = instanceMatrix;
    vec4 structPos = instM * vec4(position, 1.0);
    mat3 inst3 = mat3(instM);
    vec3 sqScale = max(vec3(
      dot(inst3[0], inst3[0]),
      dot(inst3[1], inst3[1]),
      dot(inst3[2], inst3[2])
    ), vec3(1e-6));
    vec3 localN = normalize(inst3 * (normal / sqScale));
    vInstanceSeed = fract(sin(dot(instM[3].xyz, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  #else
    vec4 structPos = vec4(position, 1.0);
    vec3 localN = normalize(normal);
    vInstanceSeed = 0.0;
  #endif

  // Seamless periodic traveling wave around the 360-deg Ouroboros ring!
  // Attenuated near theta = 0 so head jaws remain locked onto the tail.
  float theta = atan(structPos.z, structPos.x);
  float jawLock = smoothstep(0.08, 0.46, abs(theta));
  float wavePhase = theta * 10.0 - uTime * 1.35;
  float radWave = sin(wavePhase) * uWaveAmp * jawLock;
  float vertWave = cos(wavePhase * 0.5 + 0.8) * (uWaveAmp * 0.45) * jawLock;

  float rXZ = max(1.0, length(structPos.xz));
  vec2 radDir = structPos.xz / rXZ;
  structPos.x += radDir.x * radWave;
  structPos.z += radDir.y * radWave;
  structPos.y += vertWave;

  vStructPos = structPos.xyz;
  vec4 worldPos = modelMatrix * structPos;
  vWorldPos = worldPos.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * localN);
  gl_Position = projectionMatrix * viewMatrix * worldPos;
  #include <logdepthbuf_vertex>
}
`,Jd=`
#include <common>
#include <packing>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uPlanetCenter;
uniform float uPlanetRadius;
uniform vec3 uPlanetBounceColor;

${oa}

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vStructPos;
varying vec2 vUv;
varying float vZone;
varying float vInstanceSeed;

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float evalPlanetUmbra(vec3 wp, vec3 L, vec3 pCenter, float pRad) {
  vec3 oc = wp - pCenter;
  float b = dot(oc, L);
  if (b >= 0.0) return 1.0;
  float distSq = max(0.0, dot(oc, oc) - b * b);
  float perpDist = sqrt(distSq);
  float penumbra = max(45.0, pRad * 0.05);
  return smoothstep(pRad * 0.992 - penumbra * 0.35, pRad * 0.992 + penumbra, perpDist);
}

// Procedural overlapping diamond/hexagonal serpent scales in metric meters
vec3 evalScales(vec2 p, float scaleSize) {
  vec2 sp = p / scaleSize;
  float row = floor(sp.y);
  sp.x += mod(row, 2.0) * 0.5;
  vec2 id = floor(sp);
  vec2 f = fract(sp) - 0.5;
  float d = max(abs(f.x) * 0.95 + abs(f.y) * 0.55, abs(f.y));
  float ridge = smoothstep(0.52, 0.25, d);
  float rnd = hash21(id);
  return vec3(ridge, rnd, f.y);
}

void main() {
  vec3 N = normalize(vWorldNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 geomN = N;
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);
  float distCam = length(cameraPosition - vWorldPos);

  vec3 sc = evalScales(vUv, 26.0);
  float fineSc = evalScales(vUv, 6.5).x;
  float aaFade = 1.0 - smoothstep(1200.0, 9500.0, distCam);

  // Scale normal bevel
  vec3 dpdx = dFdx(vWorldPos);
  vec3 dpdy = dFdy(vWorldPos);
  float h = sc.x * 0.75 + fineSc * 0.25 * aaFade;
  vec3 grad = cross(dpdy, N) * dFdx(h) + cross(N, dpdx) * dFdy(h);
  float det = dot(dpdx, cross(dpdy, N));
  if (abs(det) > 1e-8) {
    vec3 pN = normalize(N - sign(det) * (grad / max(abs(det), 1e-6)) * 0.44);
    if (dot(pN, N) > 0.35) N = pN;
  }

  vec3 albedo;
  float rough = 0.34;
  float metal = 0.32;
  vec3 emissive = vec3(0.0);

  if (vZone > 5.5) {
    // Zone 6: Dorsal spine fins & ancient gold-bronze crest ridges + lighthouse brass
    albedo = mix(vec3(0.42, 0.34, 0.18), vec3(0.76, 0.62, 0.28), sc.x * 0.65 + 0.35);
    rough = 0.24;
    metal = 0.84;
  } else if (vZone > 4.5) {
    // Zone 5: Glowing golden serpent eyes / lighthouse beacon cores
    albedo = vec3(1.0, 0.82, 0.24);
    emissive = vec3(2.2, 1.45, 0.32);
    rough = 0.15;
  } else if (vZone > 3.5) {
    // Zone 4: Ivory fangs & weathered horn keratin
    albedo = mix(vec3(0.55, 0.48, 0.36), vec3(0.88, 0.84, 0.72), sc.y * 0.3 + 0.6);
    rough = 0.42;
    metal = 0.08;
  } else if (vZone > 1.5) {
    // Zone 2: Ventral ribbed bronze-slate belly scutes & timber shipwrecks
    albedo = mix(vec3(0.24, 0.22, 0.17), vec3(0.42, 0.37, 0.26), 0.5 + 0.5 * sin(vUv.y * 0.16));
    rough = 0.44;
    metal = 0.42;
  } else {
    // Zone 0/1: Abyssal Nordic sea-serpent iridescent scales + glowing Norse rune lateral line
    vec3 scaleDeep = vec3(0.05, 0.13, 0.15);
    vec3 scaleTeal = vec3(0.11, 0.30, 0.28);
    vec3 scaleGoldEdge = vec3(0.38, 0.42, 0.26);
    albedo = mix(scaleDeep, scaleTeal, sc.x * (0.55 + 0.45 * sc.y));
    albedo = mix(albedo, scaleGoldEdge, smoothstep(0.62, 0.92, sc.y) * sc.x * 0.42);
    rough = mix(0.24, 0.46, 1.0 - sc.x);
    metal = 0.48;
    // Lateral bioluminescent sea-rune shimmer
    float latLine = exp(-pow(abs(vStructPos.y) / 38.0, 2.0));
    float runePulse = 0.6 + 0.4 * sin(vUv.y * 0.025 - uTime * 1.4);
    emissive += vec3(0.14, 0.78, 0.68) * latLine * (1.0 - sc.x) * runePulse * 0.72;
  }

  float NdotL = max(dot(N, L), 0.0);
  float umbra = evalPlanetUmbra(vWorldPos, L, uPlanetCenter, uPlanetRadius);
  float csm = NdotL > 0.001 ? evalCsmShadow(vWorldPos, geomN, L, 1.4) : 0.0;
  float sunVis = umbra * csm;

  vec3 H = normalize(L + V);
  float NdotH = max(dot(N, H), 0.0);
  vec3 F0 = mix(vec3(0.04), albedo, metal);
  vec3 F = F0 + (1.0 - F0) * pow(1.0 - clamp(dot(V, H), 0.0, 1.0), 5.0);
  float alphaG = rough * rough;
  float alpha2 = alphaG * alphaG;
  float denom = NdotH * NdotH * (alpha2 - 1.0) + 1.0;
  float D = alpha2 / max(3.14159265 * denom * denom, 1e-5);

  // Planetshine bounce facing planet center
  vec3 toPlanet = normalize(uPlanetCenter - vWorldPos);
  float planetBounce = clamp(dot(N, toPlanet) * 0.5 + 0.5, 0.0, 1.0);
  vec3 bounceCol = uPlanetBounceColor * (0.34 * planetBounce) + vec3(0.018, 0.025, 0.036);

  vec3 sunCol = vec3(1.12, 1.04, 0.92);
  vec3 col = albedo * (1.0 - metal * 0.55) * (sunCol * (NdotL * sunVis * 1.35) + bounceCol);
  float denomSharp = NdotH * NdotH * (0.048 * 0.048 - 1.0) + 1.0;
  float D_sharp = (0.048 * 0.048) / max(3.14159265 * denomSharp * denomSharp, 1e-5);
  col += F * (D * 0.34 + D_sharp * 0.22 * sc.x) * sunCol * (NdotL * sunVis * 2.25);
  col += emissive;

  float giRefl = clamp(dot(albedo, vec3(0.3333)) + 0.12, 0.10, 0.88);
  gl_FragColor = vec4(col, giRefl);
  #include <logdepthbuf_fragment>
}
`;function sr(n){return{uCsmMap0:{value:null},uCsmMap1:{value:null},uCsmMap2:{value:null},uCsmMat0:{value:new zt},uCsmMat1:{value:new zt},uCsmMat2:{value:new zt},uCsmBias:{value:new z(-3e-4,-42e-5,-6e-4)},uCsmNormalBias:{value:new z(.18,.65,2.2)},uCsmMapSizes:{value:new z(2048,2048,1024)},...n._csmUniforms||{}}}function Eo(n,t,e={}){const{shadowRecv:o=1,glowTint:a=5824767,side:i=ea}=e;return n._trackMat(new It({vertexShader:Ud,fragmentShader:Hd,side:i,uniforms:{...sr(n),uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uSunColor:{value:new ot(1.05,1,.94)},uSkyColor:{value:new ot(.28,.42,.62)},uGroundColor:{value:new ot(.14,.16,.18)},uStyle:{value:t},uShadowRecv:{value:o},uGlowTint:{value:new ot(a)}}}))}function nr(n,{colorA:t=1728050,colorB:e=6469706,emissiveColor:o=0,emissiveGain:a=0,swayAmp:i=.35,shadowRecv:s=1}={}){return n._trackMat(new It({vertexShader:Vd,fragmentShader:Zd,side:Tt,uniforms:{...sr(n),uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uSunColor:{value:new ot(1.05,1,.94)},uSkyColor:{value:new ot(.28,.42,.62)},uGroundColor:{value:new ot(.14,.16,.18)},uLeafColorA:{value:new ot(t)},uLeafColorB:{value:new ot(e)},uEmissiveColor:{value:new ot(o)},uEmissiveGain:{value:a},uSwayAmp:{value:i},uShadowRecv:{value:s}}}))}function zc(n,t=6878463,e=669782){const o=new It({vertexShader:Yd,fragmentShader:jd,uniforms:{...sr(n),uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uSunColor:{value:new ot(1.05,1,.94)},uSkyColor:{value:new ot(.28,.42,.62)},uCoreGlow:{value:new ot(t)},uDeepColor:{value:new ot(e)}}});return o.userData.isWater=!0,n._trackMat(o)}function ml(n,t=16774328,e=16736792,o=0){const a=new It({vertexShader:qd,fragmentShader:$d,uniforms:{uTime:{value:0},uCoreColor:{value:new ot(t)},uFlareColor:{value:new ot(e)},uPhase:{value:o}}});return a.userData.isWater=!0,n._trackMat(a)}function Es(n,{colorInner:t=2283775,colorRim:e=11862015,opacity:o=.78,gain:a=1.45,pulseAmp:i=.03,additive:s=!1}={}){return n._trackMat(new It({vertexShader:Xd,fragmentShader:Qd,transparent:!0,depthWrite:!1,blending:s?Dt:mn,side:Tt,uniforms:{uTime:{value:0},uColorInner:{value:new ot(t)},uColorRim:{value:new ot(e)},uOpacity:{value:o},uGain:{value:a},uPulseAmp:{value:i}}}))}function he(n,t,e,o,a,i,s,r,c=0,l=0,u=0){const d=Gd(t,e,o,r);c&&d.rotateX(c),l&&d.rotateY(l),u&&d.rotateZ(u),d.translate(a,i,s),n.push(d)}function Ee(n,t,e,o,a,i,s,r,c,l=0,u=0,d=0){const m=ja(t,e,o,a,c);l&&m.rotateX(l),u&&m.rotateY(u),d&&m.rotateZ(d),m.translate(i,s,r),n.push(m)}function Rc(){const n=[];return Ee(n,.14,.18,2.2,6,0,1.1,0,1),he(n,.65,.85,.65,0,2.45,0,3),Ee(n,.1,.72,.55,6,0,3.1,0,6),rt(n)}function Ns(n=3.2,t=8){const e=[];he(e,n,.32,t,0,0,0,0);const o=n*.46;for(const a of[-o,o])he(e,.18,1.15,.18,a,.65,-t*.42,0),he(e,.18,1.15,.18,a,.65,0,0),he(e,.18,1.15,.18,a,.65,t*.42,0),he(e,.14,.14,t,a,1.15,0,0),he(e,.1,.1,t,a,.62,0,1);return rt(e)}function th(){const n=[],t=[-6.2,-2.6,2.6,6.2];for(let e=0;e<t.length;e++){const o=e===1||e===2?10.2:7.8;he(n,1.3,1.2,1.3,t[e],.6,0,2),Ee(n,.42,.48,o,8,t[e],1.2+o*.5,0,6)}return he(n,14.4,.85,.9,0,8.2,0,6),he(n,6.8,.95,1,0,10.6,0,6),he(n,7.6,.45,2.4,0,11.4,0,1),he(n,4.4,.45,2,-4.4,8.9,0,1,0,0,.08),he(n,4.4,.45,2,4.4,8.9,0,1,0,0,-.08),rt(n)}function eh(){const n=[],t=xe([[0,.45,-4.5],[0,-.1,-2],[0,-.15,0],[0,-.1,2.2],[0,.65,4.6]],{radiusFn:e=>.18+Math.sin(e*Math.PI)*1.15,radialSegs:8,lengthSegs:8,scaleX:1.2,scaleY:.48,zoneVal:0,capStart:!0,capEnd:!0});return n.push(t),he(n,1.4,1.1,2.4,0,.72,-.3,0),Ee(n,.08,.1,2.2,6,0,1.1,3.3,1),he(n,.42,.55,.42,0,2.25,3.3,3),rt(n)}function Bc(){const n=[];Ee(n,2.8,3,3.6,8,0,2.6,0,4),Ee(n,1.8,2.8,1.1,8,0,4.9,0,5);for(let t=0;t<4;t++){const e=t/4*Math.PI*2+.4;Ee(n,.2,.25,1.8,6,Math.cos(e)*2.5,.8,Math.sin(e)*2.5,1),he(n,.9,.65,.25,Math.cos(e+.4)*2.85,2.7,Math.sin(e+.4)*2.85,3,0,-(e+.4)+Math.PI*.5,0)}return Ee(n,.08,.12,2.2,6,.8,6.2,.4,1),rt(n)}function Fc(){const n=[];return Ee(n,1.7,2.6,9.6,10,0,4.8,0,2),Ee(n,2.1,2.1,.5,10,0,9.8,0,1),Ee(n,1.35,1.35,1.8,8,0,10.9,0,3),Ee(n,.15,1.85,1.4,8,0,12.4,0,6),rt(n)}function oh(){const n=[],t=xe([[0,1.6,-7],[0,.2,-3],[0,0,0],[0,.4,3.5],[0,2.4,7.2]],{radiusFn:e=>.25+Math.sin(e*Math.PI)*1.95,radialSegs:8,lengthSegs:8,scaleX:1.25,scaleY:.62,zoneVal:2,capStart:!0,capEnd:!0});return n.push(t),Ee(n,.16,.24,6.5,6,0,3.6,.4,2,.18,0,-.22),he(n,4.2,.22,.22,0,5.4,.6,2,0,.2,-.15),rt(n)}function fl(n,t,e,o){const a=Eo(n,0,{glowTint:7794943}),i=Eo(n,5),s=nr(n,{colorA:1463341,colorB:7259211,emissiveColor:2511902,emissiveGain:.22,swayAmp:.42}),r=zc(n,7928063,537676),c=Es(n,{colorInner:15268863,colorRim:16777215,opacity:.85,gain:1.6,pulseAmp:0,additive:!0}),l=[],u=[],d=[{cx:0,cz:315,r:125,waterY:4.5,rimY:7.5},{cx:-285,cz:-180,r:100,waterY:6.5,rimY:9.5},{cx:290,cz:-165,r:110,waterY:5.5,rimY:8.5}];for(const D of d){const B=[{dr:-12,dy:-54,zone:6},{dr:30,dy:-54,zone:6},{dr:24,dy:D.rimY-2,zone:6},{dr:18,dy:D.rimY,zone:6},{dr:-5,dy:D.rimY,zone:6},{dr:-8,dy:D.waterY-12,zone:0}],T=me(B,D.r,48,Math.PI*2,!1,0);T.translate(D.cx,0,D.cz),l.push(T);const W=n._trackGeo(new ya(D.r-3,48));W.rotateX(-Math.PI*.5),n._addMesh(W,r,t,!0).position.set(D.cx,D.waterY,D.cz),n._registerAnnulusDeck(D.cx,D.cz,D.r-5,D.r+24,D.rimY)}const m=le({height:76,rTop:95,rShaft:145,rBaseFlare:175,flareHeight:55,radialSegs:28,heightSegs:10,zoneVal:0});m.translate(0,-58,0),l.push(m);const p=[[0,-52,0],[12,320,-10],[-18,860,22],[15,1480,-16],[-8,2050,12],[0,2580,0]],h=new xo(p.map(D=>new z(D[0],D[1],D[2])));l.push(xe(p,{radiusFn:D=>{const B=Math.pow(Math.max(0,1-D*4.2),2.5)*65;return 62*(1-D*.72)+B},radialSegs:28,lengthSegs:52,fluteCount:16,fluteAmp:.13,fluteTwist:.75,zoneVal:1,capEnd:!0}));for(let D=0;D<9;D++){const B=D/9*Math.PI*2+(o()-.5)*.16,T=320+o()*145,W=42+o()*52,N=Math.cos(B),L=Math.sin(B),Z=[[N*42,165+o()*55,L*42],[N*(T*.34),W,L*(T*.34)],[N*(T*.68),18+o()*16,L*(T*.68)],[N*T,-58,L*T]];l.push(xe(Z,{rStart:24,rEnd:7,radialSegs:12,lengthSegs:20,fluteCount:7,fluteAmp:.14,fluteTwist:.4,zoneVal:1}))}const f=[],v=(D,B,T)=>{for(let W=0;W<T;W++){const N=o()*Math.PI*2,L=Math.acos(2*o()-1),Z=B*Math.pow(o(),.45),V=D.x+Math.sin(L)*Math.cos(N)*Z,H=D.y+Math.cos(L)*Z*.52,O=D.z+Math.sin(L)*Math.sin(N)*Z,U=26+o()*32;f.push({x:V,y:H,z:O,sc:U,yaw:o()*Math.PI*2,tilt:(o()-.5)*.35})}};v(new z(0,2560,0),260,180);const g=9;for(let D=0;D<g;D++){const B=.42+D/g*.42,T=h.getPointAt(B),W=D/g*Math.PI*2+(o()-.5)*.25,N=520+o()*380,L=460+o()*320,Z=Math.cos(W),V=Math.sin(W),H=[T,new z(T.x+Z*N*.35,T.y+L*.38,T.z+V*N*.35),new z(T.x+Z*N*.72,T.y+L*.78,T.z+V*N*.72),new z(T.x+Z*N,T.y+L,T.z+V*N)];l.push(xe(H,{rStart:19*(1-B*.35),rEnd:4.5,radialSegs:10,lengthSegs:20,fluteCount:6,fluteAmp:.1,zoneVal:0}));const O=new xo(H);v(H[3],220,130);for(let U=0;U<3;U++){const q=.42+U*.24,Y=O.getPointAt(q),tt=W+(U%2===0?1:-1)*(.48+o()*.35),at=210+o()*140,st=130+o()*110,it=new z(Y.x+Math.cos(tt)*at,Y.y+st,Y.z+Math.sin(tt)*at),J=Y.clone().lerp(it,.5).add(new z(0,38,0));l.push(xe([Y,J,it],{rStart:7.5,rEnd:1.8,radialSegs:7,lengthSegs:10,zoneVal:0})),v(it,165,95)}}n._addMesh(n._trackGeo(rt(l)),a,t,!0);const _=n._trackGeo(xn({blades:7,spread:1,height:.65})),x=n._addInstanced(_,s,f.length,t,!0);for(let D=0;D<f.length;D++){const B=f[D];Ge.set(B.x,B.y,B.z),Zo.set(B.tilt,B.yaw,0),Le.setFromEuler(Zo),Fe.setScalar(B.sc),be.compose(Ge,Le,Fe),x.setMatrixAt(D,be)}x.instanceMatrix.needsUpdate=!0;const S=520,b=n._trackGeo(Fa(1.6,6,5,0)),M=n._addInstanced(b,c,S,t,!0),y=[];for(let D=0;D<S;D++){const B=o()*Math.PI*2,T=110+o()*780;y.push({x:Math.cos(B)*T,z:Math.sin(B)*T,y0:40+o()*2100,speed:22+o()*28,sc:.6+o()*1.15})}const w=[],C=44;for(let D=0;D<C;D++){const B=D/C,T=(D+1)/C,W=B*Math.PI*4.5,N=T*Math.PI*4.5,L=12+B*115,Z=12+T*115,V=76-B*12,H=76-T*12,O=new z(Math.cos(W)*V,L,Math.sin(W)*V),U=new z(Math.cos(N)*H,Z,Math.sin(N)*H),q=O.clone().lerp(U,.5),Y=O.distanceTo(U),tt=Math.atan2(U.x-O.x,U.z-O.z),at=Math.asin($.clamp((Z-L)/Math.max(.1,Y),-.8,.8)),st=Ns(3.2,Y*1.04);st.rotateX(-at),st.rotateY(tt),st.translate(q.x,q.y,q.z),u.push(st),he(u,1.2,.6,12,q.x*.92,q.y-1.5,q.z*.92,0,0,Math.atan2(q.x,q.z),0),D%2===0&&w.push(q.clone().add(new z(Math.cos(W)*1.5,1.2,Math.sin(W)*1.5)))}for(let D=0;D<d.length;D++){const B=d[D],T=Math.atan2(B.cz,B.cx),W=12;for(let N=0;N<W;N++){const L=(N+.5)/W,Z=B.r*(.85-L*1.65),V=B.cx+Math.cos(T)*Z,H=B.cz+Math.sin(T)*Z,O=B.rimY+1.5+Math.sin(L*Math.PI)*5.5,U=Ns(3.6,B.r*1.65/W);U.rotateY(T+Math.PI*.5),U.translate(V,O,H),u.push(U),N%3===1&&w.push(new z(V,O+1.2,H))}}n._addMesh(n._trackGeo(rt(u)),i,t,!0);const P=n._trackGeo(Rc()),k=n._addInstanced(P,i,w.length,t,!0);for(let D=0;D<w.length;D++)be.makeTranslation(w[D].x,w[D].y,w[D].z),k.setMatrixAt(D,be);k.instanceMatrix.needsUpdate=!0;const A=64,R=n._trackGeo(Od()),F=Eo(n,5,{side:Tt}),I=n._addInstanced(R,F,A,t,!0),E=[];for(let D=0;D<A;D++)E.push({radius:86+o()*145,yBase:42+o()*195,phase:o()*Math.PI*2,speed:(.14+o()*.14)*(o()>.5?1:-1),bob:4+o()*8,sc:1.2+o()*.65});n._animables.push(D=>{for(let B=0;B<S;B++){const T=y[B],W=((T.y0-D*T.speed)%2100+2100)%2100+20;Ge.set(T.x+Math.sin(D*.5+B)*6,W,T.z+Math.cos(D*.4+B)*6),Le.identity(),Fe.set(T.sc,T.sc*1.8,T.sc),be.compose(Ge,Le,Fe),M.setMatrixAt(B,be)}M.instanceMatrix.needsUpdate=!0;for(let B=0;B<A;B++){const T=E[B],W=T.phase+D*T.speed,N=Math.cos(W)*T.radius,L=Math.sin(W)*T.radius,Z=T.yBase+Math.sin(D*1.8+T.phase)*T.bob,V=T.speed>0?-W:-W+Math.PI;Ge.set(N,Z,L),Zo.set(0,V,Math.sin(D*7.5+T.phase)*.28),Le.setFromEuler(Zo),Fe.setScalar(T.sc),be.compose(Ge,Le,Fe),I.setMatrixAt(B,be)}I.instanceMatrix.needsUpdate=!0})}function ah(n,t,e,o){const a=Eo(n,1,{glowTint:16746530}),i=Eo(n,5),s=nr(n,{colorA:9382678,colorB:15114030,emissiveColor:9057288,emissiveGain:.35,swayAmp:.25}),r=n._createPoolWaterMat(e,440),c=[],l=[],u=440,d=[{dr:-15,dy:-56,zone:2},{dr:42,dy:-56,zone:2},{dr:34,dy:6,zone:2},{dr:26,dy:8,zone:6},{dr:-6,dy:8,zone:6},{dr:-10,dy:-10,zone:2}];c.push(me(d,u,64,Math.PI*2,!1,0));const m=n._trackGeo(new ya(u-3,64));m.rotateX(-Math.PI*.5),n._addMesh(m,r,t,!0).position.set(0,4,0);const h=nt({wBot:260,dBot:260,wTop:215,dTop:215,height:66,bevel:62,tiers:2,setbackRatio:.86,zoneFace:2,zoneBevel:6});h.translate(0,-56,0),c.push(h),n._registerCircleDeck(0,0,105,10);const f=2.4,v=2150,g=[];for(const N of[0,1]){const L=N*Math.PI,Z=[],V=28;for(let H=0;H<=V;H++){const O=H/V,U=-48+O*(v+48),q=(1-O*.72)*(O<.08?48:42)*Math.sin(Math.min(1,O*5)*Math.PI*.5),Y=L+O*Math.PI*2*f;Z.push([Math.cos(Y)*q,U,Math.sin(Y)*q])}c.push(xe(Z,{radiusFn:H=>36*(1-H*.74)+Math.pow(Math.max(0,1-H*4.5),2)*28,radialSegs:20,lengthSegs:48,fluteCount:10,fluteAmp:.11,fluteTwist:.8,ridgeFreq:18,ridgeAmp:.04,zoneVal:1}))}for(let N=0;N<8;N++){const L=N/8*Math.PI*2+.2;c.push(xe([[Math.cos(L)*32,95,Math.sin(L)*32],[Math.cos(L)*76,26,Math.sin(L)*76],[Math.cos(L)*116,-48,Math.sin(L)*116]],{rStart:16,rEnd:5,radialSegs:10,lengthSegs:14,zoneVal:1}))}const _=[];for(let N=0;N<9;N++){const L=Math.floor(N/3),Z=680+L*460+N%3*55,V=N*2.39996+.35,H=380-L*55+o()*45,O=Math.cos(V),U=Math.sin(V),q=[[O*24,Z,U*24],[O*(H*.45),Z-30,U*(H*.45)],[O*(H*.85),Z+65,U*(H*.85)],[O*H,Z+185,U*H]];c.push(xe(q,{rStart:15-L*2,rEnd:6,radialSegs:12,lengthSegs:20,ridgeFreq:8,ridgeAmp:.06,zoneVal:1}));const Y=new z(O*H,Z+185,U*H),tt=me([{dr:-4,dy:0,zone:6},{dr:18,dy:0,zone:6},{dr:36,dy:22,zone:6},{dr:28,dy:26,zone:6},{dr:12,dy:8,zone:6}],18,24,Math.PI*2,!1,0);tt.translate(Y.x,Y.y,Y.z),c.push(tt),_.push({pos:Y.clone().add(new z(0,56,0)),radius:34,phase:N*1.1});for(let at=0;at<160;at++){const st=.35+o()*.65,it=115*o(),J=o()*Math.PI*2;g.push({x:Y.x*st+Math.cos(J)*it,y:Z+75+(o()-.3)*120,z:Y.z*st+Math.sin(J)*it,sc:18+o()*22,yaw:o()*Math.PI*2})}}const x=me([{dr:-8,dy:-8,zone:6},{dr:8,dy:-8,zone:6},{dr:8,dy:8,zone:6},{dr:-8,dy:8,zone:6}],115,40,Math.PI*2,!1,0);x.rotateX(Math.PI*.5),x.translate(0,2330,0);const S=n._addMesh(n._trackGeo(x),a,t,!0);S.position.set(0,0,0),n._addMesh(n._trackGeo(rt(c)),a,t,!0);const b=n._trackGeo(xn({blades:6,spread:1.05,height:.7})),M=n._addInstanced(b,s,g.length,t,!0);for(let N=0;N<g.length;N++){const L=g[N];Ge.set(L.x,L.y,L.z),Zo.set(0,L.yaw,0),Le.setFromEuler(Zo),Fe.setScalar(L.sc),be.compose(Ge,Le,Fe),M.setMatrixAt(N,be)}M.instanceMatrix.needsUpdate=!0;const y=n._trackGeo(Fa(1,24,18,0)),w=[];for(let N=0;N<_.length;N++){const L=_[N],Z=ml(n,16774084,16734740,L.phase),V=n._addMesh(y,Z,t,!0);V.position.copy(L.pos),V.scale.setScalar(L.radius),V.castShadow=!1,w.push({mesh:V,basePos:L.pos.clone(),phase:L.phase})}const C=ml(n,16777215,16742168,7.7),P=n._addMesh(y,C,t,!0);P.position.set(0,2330,0),P.scale.setScalar(68),P.castShadow=!1;const k=330,A=40,R=[];for(let N=0;N<A;N++){const L=102+(N+.5)*(k/A),Z=Ns(4.4,k/A+.2);Z.translate(0,8.2,L),l.push(Z),N%4===0&&(Ee(l,.7,1.1,22,8,-1.8,-2.5,L,2),Ee(l,.7,1.1,22,8,1.8,-2.5,L,2),R.push(new z(-2.1,9.4,L),new z(2.1,9.4,L)))}n._registerBoxDeck(0,102+k*.5,2.6,k*.5,8.2);const F=th();F.translate(0,8.2,424),l.push(F),n._addMesh(n._trackGeo(rt(l)),i,t,!0);const I=n._trackGeo(Rc()),E=n._addInstanced(I,i,R.length,t,!0);for(let N=0;N<R.length;N++)be.makeTranslation(R[N].x,R[N].y,R[N].z),E.setMatrixAt(N,be);E.instanceMatrix.needsUpdate=!0;const D=12,B=n._trackGeo(eh()),T=n._addInstanced(B,i,D,t,!0),W=[];for(let N=0;N<D;N++){const L=.35+N/D*Math.PI*1.75,Z=175+o()*210;W.push({r:Z,a:L,speed:.018+o()*.02,phase:o()*6.28})}n._animables.push(N=>{for(let L=0;L<w.length;L++){const Z=w[L];Z.mesh.position.y=Z.basePos.y+Math.sin(N*1.1+Z.phase)*5}P.position.y=2330+Math.sin(N*.8)*12,S.rotation.z=N*.18;for(let L=0;L<D;L++){const Z=W[L],V=Z.a+N*Z.speed;Ge.set(Math.cos(V)*Z.r,4.1+Math.sin(N*1.7+Z.phase)*.22,Math.sin(V)*Z.r),Zo.set(Math.sin(N*1.4+Z.phase)*.04,-V,Math.cos(N*1.2+Z.phase)*.05),Le.setFromEuler(Zo),Fe.setScalar(1),be.compose(Ge,Le,Fe),T.setMatrixAt(L,be)}T.instanceMatrix.needsUpdate=!0})}function sh(n,t,e,o){const a=Eo(n,2,{shadowRecv:0,side:Tt}),i=Eo(n,5,{shadowRecv:1}),s=nr(n,{colorA:683130,colorB:3994879,emissiveColor:1484996,emissiveGain:.55,swayAmp:.3,shadowRecv:0}),r=zc(n,5433599,928330),c=[],l=[],u=[],d=[],m=[[0,-52,0],[0,600,0],[4,1400,-3],[-3,2200,4],[0,2850,0]];c.push(xe(m,{radiusFn:C=>52*(1-C*.54)+Math.pow(Math.max(0,1-C*6.5),2.2)*58,radialSegs:28,lengthSegs:48,fluteCount:12,fluteAmp:.08,fluteTwist:.35,zoneVal:0,capEnd:!0}));for(let C=0;C<9;C++){const P=C/9*Math.PI*2,k=Math.cos(P),A=Math.sin(P);c.push(xe([[k*45,110,A*45],[k*95+A*25,32,A*95-k*25],[k*145,-48,A*145]],{rStart:16,rEnd:4.5,radialSegs:10,lengthSegs:14,zoneVal:0}))}for(let C=0;C<18;C++){const P=280+C/18*2100,k=C*2.1,A=52*(1-P/2900*.54),R=180+o()*210,F=26+o()*38,I=[];for(let E=0;E<=5;E++){const D=E/5,B=k+D*.55,T=A+Math.pow(D,1.5)*F;I.push([Math.cos(B)*T,P-D*R,Math.sin(B)*T])}c.push(ar(I,{widthStart:9,widthEnd:2.2,lengthSegs:16,twistTurns:.45,zoneVal:1}))}for(let C=0;C<9;C++){const P=C/9*Math.PI*2,k=2580+C%3*110,A=[],R=10;for(let I=0;I<=R;I++){const E=I/R,D=P+E*1.45,B=26+E*410,T=k+Math.sin(E*Math.PI*.85)*220+E*160;A.push([Math.cos(D)*B,T,Math.sin(D)*B])}c.push(xe(A,{rStart:14,rEnd:3.5,radialSegs:10,lengthSegs:22,zoneVal:0}));const F=new xo(A.map(I=>new z(I[0],I[1],I[2])));for(let I=0;I<140;I++){const E=F.getPointAt(.25+o()*.75);d.push({x:E.x+(o()-.5)*120,y:E.y+(o()-.5)*75,z:E.z+(o()-.5)*120,sc:22+o()*24,yaw:o()*Math.PI*2})}for(let I=0;I<12;I++){const E=F.getPointAt(.3+I/12*.68);l.push({x:E.x+(o()-.5)*45,y:E.y+18+o()*24,z:E.z+(o()-.5)*45,sc:10+o()*8}),u.push({x:E.x+(o()-.5)*40,y:E.y-16-o()*20,z:E.z+(o()-.5)*40,sc:6.5+o()*5})}}const p=n._addMesh(n._trackGeo(rt(c)),a,t,!0);p.castShadow=!1,p.receiveShadow=!1;const h=n._trackGeo(xn({blades:8,spread:1.1,height:.45,droop:.35})),f=n._addInstanced(h,s,d.length,t,!0);f.castShadow=!1,f.receiveShadow=!1;for(let C=0;C<d.length;C++){const P=d[C];Ge.set(P.x,P.y,P.z),Zo.set(0,P.yaw,0),Le.setFromEuler(Zo),Fe.setScalar(P.sc),be.compose(Ge,Le,Fe),f.setMatrixAt(C,be)}f.instanceMatrix.needsUpdate=!0;const v=n._trackGeo(xn({blades:5,spread:.9,height:.55,droop:-.2})),g=v.getAttribute("aZone");for(let C=0;C<g.count;C++)g.setX(C,4);const _=n._addInstanced(v,a,l.length,t,!0);_.castShadow=!1,_.receiveShadow=!1;for(let C=0;C<l.length;C++){const P=l[C];Ge.set(P.x,P.y,P.z),Le.identity(),Fe.setScalar(P.sc),be.compose(Ge,Le,Fe),_.setMatrixAt(C,be)}_.instanceMatrix.needsUpdate=!0;const x=n._trackGeo(Fa(1,12,10,6)),S=n._addInstanced(x,a,u.length,t,!0);S.castShadow=!1,S.receiveShadow=!1;for(let C=0;C<u.length;C++){const P=u[C];Ge.set(P.x,P.y,P.z),Le.identity(),Fe.set(P.sc,P.sc*1.25,P.sc),be.compose(Ge,Le,Fe),S.setMatrixAt(C,be)}S.instanceMatrix.needsUpdate=!0;const b=[],M=nt({wBot:420,dBot:420,wTop:360,dTop:360,height:60,bevel:95,tiers:2,setbackRatio:.9,zoneFace:2,zoneBevel:6});M.translate(0,-54,0),b.push(M),n._registerAnnulusDeck(0,0,105,185,6);const y=n._trackGeo(new Io(155,185,56));y.rotateX(-Math.PI*.5),n._addMesh(y,r,t,!0).position.set(0,6.2,0);for(let C=0;C<12;C++){const P=C/12*Math.PI*2,k=Math.cos(P)*145,A=Math.sin(P)*145;he(b,3.6,1,2.2,k,6.5,A,2,0,-P,0),he(b,2.6,7.2,1.1,k,10.6,A,2,0,-P,0),he(b,3,.8,1.5,k,14.5,A,6,0,-P,0)}for(let C=0;C<4;C++){const P=C/4*Math.PI*2+Math.PI*.25,k=Math.cos(P)*195,A=Math.sin(P)*195;he(b,9,1.2,9,k,6.6,A,2);for(const R of[-3.2,3.2])for(const F of[-3.2,3.2])Ee(b,.35,.4,5.2,8,k+R,9.8,A+F,6);Ee(b,.3,6.6,3,8,k,13.8,A,1)}n._addMesh(n._trackGeo(rt(b)),i,t,!0)}function nh(n,t,e,o){const a=Eo(n,3),i=Eo(n,5),s=Es(n,{colorInner:821416,colorRim:7798783,opacity:.9,gain:1.55,pulseAmp:.025}),r=Es(n,{colorInner:2025727,colorRim:12124159,opacity:.52,gain:1.75,pulseAmp:.01,additive:!0}),c=[],l=[],u=[],d=[],m=nt({wBot:390,dBot:1620,wTop:260,dTop:1460,height:66,bevel:85,tiers:2,setbackRatio:.84,zoneFace:2,zoneBevel:0});m.translate(0,-58,20),c.push(m);const p=[];for(let x=0;x<=24;x++){const S=x/24,b=-720+S*1160,M=Math.sin(S*Math.PI*1.4)*58,y=24+Math.sin(S*Math.PI*.9)*32;p.push(new z(M,y,b))}const h=new xo(p);for(let x=0;x<24;x++){const S=x/23,b=h.getPointAt(S),M=h.getTangentAt(S).normalize(),y=.65+Math.sin(S*Math.PI)*.65,w=Math.atan2(M.x,M.z),C=ja(16*y,18*y,28*y,12,0);C.rotateX(Math.PI*.5),C.rotateY(w),C.translate(b.x,b.y,b.z),c.push(C);const P=xe([[b.x,b.y+8*y,b.z],[b.x-M.x*16*y,b.y+52*y,b.z-M.z*16*y],[b.x-M.x*32*y,b.y+88*y,b.z-M.z*32*y]],{rStart:9*y,rEnd:2.2*y,radialSegs:8,lengthSegs:8,zoneVal:3});c.push(P)}for(let x=0;x<14;x++){const S=.24+x/13*.64,b=h.getPointAt(S),M=135+Math.sin((x+1)/15*Math.PI)*85,y=140+Math.sin((x+1)/15*Math.PI)*85;for(const w of[-1,1]){const C=[[b.x+w*14,b.y+16,b.z],[b.x+w*M*.58,b.y+y*.92,b.z+18],[b.x+w*M,b.y+y*.35,b.z+26],[b.x+w*(M*.88),-48,b.z+18]];if(c.push(xe(C,{rStart:12,rEnd:7,radialSegs:12,lengthSegs:24,scaleX:1.35,scaleY:.72,zoneVal:x%2===0?3:0})),x%2===0)for(let P=0;P<3;P++){const k=b.x+w*(M*(.35+P*.22)),A=b.y+y*(.85-P*.16),R=b.z+14,F=45+o()*65;u.push(ar([[k,A,R],[k+(o()-.5)*8,A-F*.5,R+(o()-.5)*8],[k+(o()-.5)*12,A-F,R+(o()-.5)*12]],{widthStart:4.5,widthEnd:.6,lengthSegs:10,twistTurns:.3,zoneVal:0}))}if(o()>.3){const P=b.x+w*(M*(.45+o()*.4)),k=b.y+y*(.4+o()*.45),A=ja(16+o()*18,4,7,12,0);A.rotateZ(w*.45),A.translate(P,k,b.z+18),l.push(A)}}}const f=[xe([[0,65,430],[0,92,560],[0,62,710],[0,32,815]],{radiusFn:x=>115*Math.sin((1-x*.72)*Math.PI*.5),radialSegs:16,lengthSegs:20,scaleX:1.05,scaleY:.68,zoneVal:3,capStart:!0,capEnd:!0})];for(const x of[-1,1]){f.push(xe([[x*55,110,510],[x*125,165,410],[x*175,215,280]],{rStart:24,rEnd:4,radialSegs:10,lengthSegs:16,zoneVal:3})),f.push(xe([[x*72,18,460],[x*64,8,620],[0,6,785]],{rStart:22,rEnd:10,radialSegs:10,lengthSegs:14,zoneVal:0}));for(let S=0;S<6;S++){const b=540+S*42,M=Wi(4.5,24,7,0);M.rotateX(Math.PI),M.translate(x*(66-S*8),42,b),f.push(M)}}c.push(...f);for(const x of[-1,1])c.push(xe([[0,24,-710],[x*65,85,-770],[x*125,155,-830]],{rStart:14,rEnd:3,radialSegs:8,lengthSegs:12,zoneVal:0}));for(let x=0;x<28;x++){const S=-480+o()*980,b=(o()-.5)*190,M=10+o()*22,y=ja(M,M*.25,5+o()*6,12,0);y.translate(b,12+o()*26,S),l.push(y);const w=ja(M*.16,M*.24,18+o()*22,8,0);w.translate(b,4+o()*10,S),l.push(w)}n._addMesh(n._trackGeo(rt(c)),a,t,!0),n._addMesh(n._trackGeo(rt(l)),s,t,!0),n._addMesh(n._trackGeo(rt(u)),r,t,!0);const v=8;he(d,54,16,110,0,v-8,40,2),n._registerBoxDeck(0,40,27,55,v);const g=[[-14,16],[14,16],[-14,52],[14,52],[0,82]];for(const[x,S]of g){const b=Bc();b.translate(x,v,S),d.push(b)}for(let x=0;x<16;x++){const S=Ns(3.2,8.8);S.translate(0,v+.5,-25+x*8.8),d.push(S)}for(const x of[-9,9])he(d,1.2,22,1.2,x,v+11,28,5);he(d,22,1.6,1.8,0,v+22,28,5);const _=[];for(const[x,S,b]of[[-22,6,-55],[22,6,55],[-22,74,-55],[22,74,55]]){Ee(d,.25,.45,11,6,x,v+5.5,S,1),he(d,1.4,1,1.4,x,v+11.2,S,3);const M=ja(16,.8,120,12,0,!0);M.translate(0,60,0),M.rotateZ(b>0?-.45:.45),M.translate(x,v+11.2,S),_.push(M)}n._addMesh(n._trackGeo(rt(d)),i,t,!0),n._addMesh(n._trackGeo(rt(_)),r,t,!0)}function ih(n,t,e,o){const a=Eo(n,4),i=Eo(n,5),s=Es(n,{colorInner:2003080,colorRim:16762478,opacity:.72,gain:1.45,pulseAmp:.035}),r=Es(n,{colorInner:16771230,colorRim:6484735,opacity:.92,gain:2.1,pulseAmp:.06,additive:!0}),c=[],l=[],u=[],d=[],m=[],p=nt({wBot:1120,dBot:1120,wTop:980,dTop:980,height:60,bevel:240,tiers:1,zoneFace:3,zoneBevel:3});p.translate(0,-56,0),c.push(p);for(let C=0;C<18;C++){const P=C/18*Math.PI*2+(o()-.5)*.2,k=P+Math.PI*(.68+o()*.55),A=260+o()*290,R=280+o()*340,F=380+o()*410,I=(o()-.5)*260,E=[[Math.cos(P)*A,-54,Math.sin(P)*A],[Math.cos(P)*(A*.65)+I*.4,F*.65,Math.sin(P)*(A*.65)],[I*.5,F,-I*.4],[Math.cos(k)*(R*.65),F*.58,Math.sin(k)*(R*.65)+I*.4],[Math.cos(k)*R,-54,Math.sin(k)*R]],D=new xo(E.map(B=>new z(B[0],B[1],B[2])));c.push(xe(E,{radiusFn:B=>16+Math.sin(B*Math.PI)*14,radialSegs:12,lengthSegs:34,fluteCount:5,fluteAmp:.18,fluteTwist:2.2,zoneVal:0}));for(let B=0;B<16;B++){const T=.12+B/16*.76,W=D.getPointAt(T),N=D.getTangentAt(T).normalize(),L=new z(o()-.5,o()-.5,o()-.5).cross(N).normalize(),Z=new Ut().setFromUnitVectors(Ld,L);if(l.push({pos:W.clone().addScaledVector(L,14),quat:Z,sc:.9+o()*.9}),B%3===0&&W.y>110){const V=55+o()*95;d.push(ar([[W.x,W.y-10,W.z],[W.x+(o()-.5)*14,W.y-V*.5,W.z+(o()-.5)*14],[W.x+(o()-.5)*20,W.y-V,W.z+(o()-.5)*20]],{widthStart:4.5,widthEnd:.5,lengthSegs:10,twistTurns:.5,zoneVal:0}))}}}for(let C=0;C<9;C++){const P=C/9*Math.PI*2+.3,k=C===0?0:125+o()*210,A=Math.cos(P)*k,R=Math.sin(P)*k,F=90+o()*290,I=C===0?88:38+o()*44,E=Fa(I,18,14,0);E.translate(A,F,R),u.push(E);const D=Fa(I*.45,12,10,1);D.translate(A,F,R),d.push(D)}n._addMesh(n._trackGeo(rt(c)),a,t,!0),n._addMesh(n._trackGeo(rt(u)),s,t,!0),n._addMesh(n._trackGeo(rt(d)),r,t,!0);const h=n._trackGeo(Wd(14,3.2)),f=n._addInstanced(h,a,l.length,t,!0);for(let C=0;C<l.length;C++){const P=l[C];Fe.setScalar(P.sc),be.compose(P.pos,P.quat,Fe),f.setMatrixAt(C,be)}f.instanceMatrix.needsUpdate=!0;const v=45,g=n._trackGeo(Fa(3.2,10,8,0)),_=n._addInstanced(g,r,v,t,!0),x=[];for(let C=0;C<v;C++){const P=o()*Math.PI*2,k=40+o()*360;x.push({cx:Math.cos(P)*k,cy:35+o()*420,cz:Math.sin(P)*k,phase:o()*Math.PI*2,sc:.75+o()*1.35})}const S=220,b=320,M=4;Ee(m,26,32,60,12,S,M-30,b,2),n._registerCircleDeck(S,b,24,M);const y=Bc();y.translate(S-7,M,b+5),m.push(y);const w=Fc();w.scale(1.15,1.25,1.15),w.translate(S+7,M,b-4),m.push(w);for(let C=0;C<7;C++){const P=Ns(2.8,7.5);P.rotateY(-.62),P.translate(S-16-C*4.4,M+.6,b-22-C*6),m.push(P)}n._addMesh(n._trackGeo(rt(m)),i,t,!0),n._animables.push(C=>{for(let P=0;P<v;P++){const k=x[P];Ge.set(k.cx+Math.sin(C*.42+k.phase)*18,k.cy+Math.cos(C*.55+k.phase)*14,k.cz+Math.sin(C*.38+k.phase*1.3)*18),Le.identity(),Fe.setScalar(k.sc),be.compose(Ge,Le,Fe),_.setMatrixAt(P,be)}_.instanceMatrix.needsUpdate=!0})}function pl(n,t,e,o,a,i){const s=Math.round(t*1.12),r=Math.round(t*.036),c=new Mt;c.position.set(0,0,0),c.rotation.set(.36,.22,-.24),n.group.add(c);const l=new Mt;c.add(l);const u=n._csmUniforms||{},d=n._trackMat(new It({vertexShader:Kd,fragmentShader:Jd,side:ea,uniforms:{uCsmMap0:{value:null},uCsmMap1:{value:null},uCsmMap2:{value:null},uCsmMat0:{value:new zt},uCsmMat1:{value:new zt},uCsmMat2:{value:new zt},uCsmBias:{value:new z(-3e-4,-42e-5,-6e-4)},uCsmNormalBias:{value:new z(.18,.65,2.2)},uCsmMapSizes:{value:new z(2048,2048,1024)},...u,uTime:{value:0},uWaveAmp:{value:r*.55},uSunDir:{value:new z(.3,.7,-.6).normalize()},uPlanetCenter:{value:new z(0,0,0)},uPlanetRadius:{value:t},uPlanetBounceColor:{value:new ot(i||7252688)}}})),m=260,p=[];for(let w=0;w<m;w++){const C=w/m*Math.PI*2;p.push(new z(Math.cos(C)*s,0,Math.sin(C)*s))}const f=[xe(p,{radiusFn:w=>{const C=w>.84?1-(w-.84)/.16*.72:1,P=w<.05?1+(1-w/.05)*.25:1;return r*C*P},radialSegs:20,lengthSegs:m,ridgeFreq:72,ridgeAmp:.045,scaleX:1.05,scaleY:.88,zoneFn:(w,C)=>{const P=Math.sin(C);return P<-.45?2:P>.72?6:0},closed:!0})],v=96,g=nt({wBot:r*.22,dBot:r*1.45,wTop:r*.06,dTop:r*.45,height:r*1.15,bevel:r*.05,tiers:1,zoneFace:6,zoneBevel:6});for(let w=2;w<v-2;w++){const C=w/v,P=C*Math.PI*2,k=C>.84?1-(C-.84)/.16*.65:1,A=g.clone();A.scale(k,k,k),A.rotateX(.35),A.rotateY(-P),A.translate(Math.cos(P)*s,r*.75*k,Math.sin(P)*s),f.push(A)}g.dispose();const _=[],x=xe([[s,r*.35,110],[s,r*.78,-60],[s,r*.58,-260],[s,r*.35,-430]],{radiusFn:w=>r*(1.32-w*.68),radialSegs:16,lengthSegs:18,scaleX:1.25,scaleY:.72,zoneVal:0,capStart:!0,capEnd:!0});_.push(x);const S=xe([[s,-r*.45,70],[s,-r*.62,-140],[s,-r*.28,-360]],{radiusFn:w=>r*(1.02-w*.58),radialSegs:14,lengthSegs:14,scaleX:1.15,scaleY:.55,zoneVal:2,capStart:!0,capEnd:!0});_.push(S);for(const w of[-1,1]){_.push(xe([[s+w*r*.75,r*.95,-40],[s+w*r*1.45,r*1.65,160],[s+w*r*1.95,r*2.15,360]],{rStart:r*.28,rEnd:r*.04,radialSegs:10,lengthSegs:14,zoneVal:4}));const C=Fa(r*.24,12,10,5);C.translate(s+w*r*1.08,r*.78,-120),_.push(C);for(let P=0;P<5;P++){const k=-180-P*52,A=Wi(r*.09,r*.46,8,4);A.rotateX(Math.PI),A.translate(s+w*r*(.68-P*.08),r*.12,k),_.push(A);const R=Wi(r*.075,r*.36,8,4);R.translate(s+w*r*(.58-P*.07),-r*.14,k+18),_.push(R)}}f.push(..._);const b=Fc(),M=oh(),y=[.65,1.55,2.45,3.35,4.25,5.15];for(let w=0;w<y.length;w++){const C=y[w],P=Math.cos(C)*s,k=Math.sin(C)*s,A=r*.88,R=w%2===0?b.clone():M.clone();R.scale(1.6,1.6,1.6),R.rotateY(-C+.4),R.translate(P,A,k),f.push(R)}if(b.dispose(),M.dispose(),n._addMesh(n._trackGeo(rt(f)),d,l,!0),typeof n._createCitadelMat=="function"){const w=n._createCitadelMat(t,o||{eraState:"fractured",ethosIndex:1,complexity:.85,seedInt:333},i||7252688,!1),C=[],P=[.95,2.85,4.75];for(let k=0;k<P.length;k++){const A=P[k],R=r*1.55,F=so({radius:R,startAngle:.15,arcAngle:Math.PI*1.72,baseWidth:r*.42,baseHeight:r*.48,trenchWidth:r*.22,trenchDepth:r*.18,tierSeed:((o==null?void 0:o.seedInt)||33)+k*97,complexity:.85});F.rotateZ(Math.PI*.5),F.rotateY(-A),F.translate(Math.cos(A)*s,0,Math.sin(A)*s),C.push(F);const I=Se({radius:R*1.18,startAngle:0,arcAngle:Math.PI*2,width:r*.28,height:r*.3,bays:16});I.rotateZ(Math.PI*.5),I.rotateY(-A),I.translate(Math.cos(A)*s,0,Math.sin(A)*s),C.push(I)}n._addMesh(n._trackGeo(rt(C)),w,l,!0)}n._skyMeta={kind:"ring",anchor:c,ringGrp:l,radius:s,standoff:s*.45,elevation:s*.25},n._animables.push(w=>{l.rotation.y=w*e*.22})}function rh(n,t,e,o,a){switch(t){case"yggdrasil_world_tree":fl(n,e,o,a);break;case"fusang_ten_suns_tree":ah(n,e,o,a);break;case"jianmu_sky_pillar":sh(n,e,o,a);break;case"cosmic_leviathan_fall":nh(n,e,o,a);break;case"dark_bramble_canopy":ih(n,e,o,a);break;default:fl(n,e,o,a);break}}function lh(n,t,e,o,a,i,s){switch(t){case"jormungandr_world_serpent":pl(n,e,o,a,i,s);break;default:pl(n,e,o,a,i,s);break}}const Dc=["death_lines_void_filaments","dual_vector_foil_plane","four_d_fragment_bubble","precursor_star_roads","cosmic_string_rift"],ch=["magnetosphere_aurora_harp"],no=new z;new z;new z;const Po=new zt,go=new Ut,ns=new uo,yo=new z,Kn=new z(0,1,0),Ve=`
#include <common>
#include <logdepthbuf_pars_vertex>

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;
varying vec2 vUv;

void main() {
  vUv = uv;
  vLocalPos = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,ir=`
#include <common>
#include <logdepthbuf_pars_vertex>

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;
varying vec2 vUv;
varying float vSeed;

void main() {
  vUv = uv;
  vLocalPos = position;
  #ifdef USE_INSTANCING
    mat4 instM = instanceMatrix;
    vec4 wp = modelMatrix * (instM * vec4(position, 1.0));
    mat3 inst3 = mat3(instM);
    vec3 sq = max(vec3(
      dot(inst3[0], inst3[0]),
      dot(inst3[1], inst3[1]),
      dot(inst3[2], inst3[2])
    ), vec3(1e-6));
    vec3 iNorm = normalize(inst3 * (normal / sq));
    vWorldNormal = normalize(mat3(modelMatrix) * iNorm);
    vSeed = fract(sin(dot(instM[3].xyz, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  #else
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vSeed = 0.0;
  #endif
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,Ic=`
#include <common>
#include <logdepthbuf_pars_vertex>

attribute float aZone;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vZone;

void main() {
  vUv = uv;
  vZone = aZone;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,uh=`
#include <common>
#include <logdepthbuf_pars_fragment>

void main() {
  gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
  #include <logdepthbuf_fragment>
}
`,dh=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}

float vNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float ndv = abs(dot(N, V));
  // Grazing background-starlight shear rim strictly outside the zero-light silhouette
  float outerMask = 1.0 - smoothstep(0.42, 0.72, ndv);
  float rim = pow(clamp(1.0 - ndv, 0.0, 1.0), 2.1) * outerMask;
  float hFade = smoothstep(0.0, 0.04, vUv.x) * (1.0 - smoothstep(0.75, 1.0, vUv.x));
  float shear = 0.62 + 0.38 * vNoise(vec2(vUv.x * 64.0 - uTime * 0.75, vUv.y * 14.0));
  vec3 col = vec3(0.72, 0.88, 1.18) * rim * hFade * shear * 1.45;
  float alpha = clamp(rim * hFade * 0.92, 0.0, 0.92);
  if (alpha < 0.005) discard;
  gl_FragColor = vec4(col, alpha);
  #include <logdepthbuf_fragment>
}
`,hh=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0 || r < 0.24) discard;
  float angle = atan(p.y, p.x);
  float ring = exp(-pow((r - 0.52) * 4.5, 2.0));
  float innerRing = exp(-pow((r - 0.32) * 8.0, 2.0)) * 0.75;
  float streaks = 0.65 + 0.35 * sin(angle * 16.0 + uTime * 0.5) * cos(angle * 9.0 - uTime * 0.3);
  vec3 col = vec3(0.62, 0.80, 1.12) * (ring + innerRing) * streaks * 0.92;
  gl_FragColor = vec4(col, clamp((ring + innerRing) * 0.72, 0.0, 0.72));
  #include <logdepthbuf_fragment>
}
`,mh=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform vec3 uSunDir;
uniform vec3 uPlanetBounceColor;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vSeed;

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 L = normalize(uSunDir);
  float diff = max(dot(N, L), 0.0);
  vec3 albedo = mix(vec3(0.32, 0.34, 0.38), vec3(0.62, 0.60, 0.56), vSeed);
  vec3 col = albedo * (0.08 + diff * 1.15) + uPlanetBounceColor * 0.14;
  gl_FragColor = vec4(col, 1.0);
  #include <logdepthbuf_fragment>
}
`,fh=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
varying vec2 vUv;
varying vec3 vWorldPos;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float vNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * vNoise(p);
    p = rot * p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float angle = atan(p.y, p.x);

  // Organic rippling collapse perimeter
  float edgeWave = 0.90 + 0.032 * sin(angle * 5.0 + uTime * 0.25) + 0.022 * cos(angle * 11.0 - uTime * 0.42) + 0.015 * sin(angle * 19.0 + uTime * 0.7);
  if (r > edgeWave) discard;

  // Polar fluid-vortex Starry Night domain warp
  float tFlow = uTime * 0.14;
  float swirlTheta = angle + 3.4 * exp(-r * 1.45) + 0.35 * sin(r * 13.0 - uTime * 0.35);
  vec2 polarFlow = vec2(cos(swirlTheta), sin(swirlTheta)) * r;
  float warpA = fbm(polarFlow * 4.5 + vec2(tFlow, -tFlow * 0.7));
  float warpB = fbm(polarFlow * 9.0 + vec2(warpA * 2.2 - tFlow * 0.8, warpA * 1.6));

  // Van Gogh impasto brushstroke striations following vortex streamlines
  float brush = 0.5 + 0.5 * sin((swirlTheta * 8.0 + r * 36.0 + warpA * 7.5 + warpB * 4.2));
  float fineBrush = 0.5 + 0.5 * cos((r * 78.0 - swirlTheta * 14.0 + warpB * 6.0));

  // Deep Prussian-ultramarine oil canvas base
  vec3 deepIndigo = vec3(0.024, 0.055, 0.19);
  vec3 cobaltBlue = vec3(0.09, 0.30, 0.84);
  vec3 cerulean = vec3(0.18, 0.72, 0.96);
  vec3 goldImpasto = vec3(1.95, 1.38, 0.38);
  vec3 amberSun = vec3(2.85, 1.95, 0.58);

  vec3 col = mix(deepIndigo, cobaltBlue, clamp(brush * 0.72 + warpA * 0.45, 0.0, 1.0));
  col = mix(col, cerulean, smoothstep(0.55, 0.95, fineBrush * warpB + 0.18 * brush) * 0.65);

  // Swirling spiral galaxy arms (2 grand + 3 minor arms)
  float spiralPhase2 = sin(angle * 2.0 - log(max(r, 0.04)) * 4.8 - uTime * 0.18 + warpA * 2.4);
  float spiralPhase3 = sin(angle * 3.0 - log(max(r, 0.04)) * 6.4 + uTime * 0.12 + warpB * 2.0);
  float arms = smoothstep(0.15, 0.92, spiralPhase2) * 0.75 + smoothstep(0.35, 0.95, spiralPhase3) * 0.45;
  float armMask = smoothstep(0.14, 0.32, r) * (1.0 - smoothstep(0.75, 0.92, r));
  col += mix(cerulean * 1.15, goldImpasto, smoothstep(0.45, 0.95, brush)) * arms * armMask * 0.85;

  // Flattened golden sun & concentric solar corona rings at core
  float sunCore = exp(-pow(r / 0.088, 2.0));
  float sunCorona = exp(-pow((r - 0.14) * 14.0, 2.0)) * (0.68 + 0.32 * fineBrush);
  float sunRing2 = exp(-pow((r - 0.21) * 22.0, 2.0)) * (0.55 + 0.45 * brush);
  col = mix(col, amberSun * 1.35, clamp(sunCore * 1.2, 0.0, 1.0));
  col += goldImpasto * (sunCorona * 0.95 + sunRing2 * 0.65);

  // Concentric unspooled planetary cross-section rings (flattened strata, ocean & magma)
  float planetRingA = exp(-pow((r - 0.41 - warpA * 0.018) * 38.0, 2.0));
  float planetRingB = exp(-pow((r - 0.60 + warpB * 0.015) * 42.0, 2.0));
  float planetRingC = exp(-pow((r - 0.76 - warpA * 0.020) * 34.0, 2.0));
  col += vec3(0.24, 1.05, 1.15) * planetRingA * (0.7 + 0.5 * fineBrush);
  col += vec3(1.55, 0.78, 0.26) * planetRingB * (0.65 + 0.5 * brush);
  col += vec3(0.45, 0.88, 1.55) * planetRingC * (0.6 + 0.4 * fineBrush);

  // Van Gogh swirling vortex star-eddies embedded across the painted sheet
  vec2 starGrid = polarFlow * 16.0;
  float eddyNoise = vNoise(floor(starGrid));
  if (eddyNoise > 0.76 && r > 0.16 && r < edgeWave - 0.04) {
    vec2 cell = fract(starGrid) - 0.5;
    float dCell = length(cell);
    float starDot = exp(-dCell * dCell * 42.0);
    float starHalo = exp(-pow((dCell - 0.28) * 9.0, 2.0)) * 0.65;
    col += mix(goldImpasto, vec3(1.6, 2.1, 2.6), fract(eddyNoise * 17.3)) * (starDot * 1.8 + starHalo);
  }

  // Razor-bright 2D collapse front rim right along edgeWave
  float distToEdge = edgeWave - r;
  float collapseFront = exp(-pow(distToEdge * 55.0, 2.0));
  float innerGlow = exp(-pow(distToEdge * 14.0, 2.0)) * 0.55;
  col += vec3(2.35, 3.05, 4.40) * (collapseFront * 1.45 + innerGlow);

  gl_FragColor = vec4(col, 1.0);
  #include <logdepthbuf_fragment>
}
`,ph=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float angle = atan(p.y, p.x);
  float edgeWave = (0.90 + 0.032 * sin(angle * 5.0 + uTime * 0.25) + 0.022 * cos(angle * 11.0 - uTime * 0.42) + 0.015 * sin(angle * 19.0 + uTime * 0.7)) / 1.08;
  float band = exp(-pow((r - edgeWave) * 26.0, 2.0));
  float outerWisp = exp(-pow(max(0.0, r - edgeWave) * 10.0, 2.0)) * step(edgeWave, r) * 0.45;
  float shimmer = 0.78 + 0.22 * sin(angle * 24.0 - uTime * 2.6);
  vec3 col = vec3(1.15, 1.85, 2.95) * (band + outerWisp) * shimmer * 1.15;
  float alpha = clamp((band + outerWisp) * 0.85, 0.0, 0.85);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, alpha);
  #include <logdepthbuf_fragment>
}
`,vh=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uSunDir;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;

float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float diff = max(dot(N, L), 0.0);

  // Height along local Y indicates how close this band is to flattening into the 2D plane
  float absY = abs(vLocalPos.y);
  float peelZone = 1.0 - smoothstep(0.04, 0.55, absY);
  float strata = 0.5 + 0.5 * sin(vLocalPos.y * 28.0 - uTime * 2.4 + length(vLocalPos.xz) * 8.0);
  float wireRing = smoothstep(0.84, 0.98, strata) * peelZone;

  vec3 rockCol = mix(vec3(0.24, 0.16, 0.12), vec3(0.58, 0.42, 0.28), hash31(floor(vLocalPos * 10.0)));
  vec3 litRock = rockCol * (0.12 + diff * 1.15);

  vec3 peelGlow = mix(vec3(0.25, 0.95, 1.55), vec3(2.1, 1.55, 0.45), strata) * (0.65 + 1.45 * wireRing);
  float rim = pow(clamp(1.0 - abs(dot(N, V)), 0.0, 1.0), 2.5);
  vec3 col = mix(litRock, peelGlow, clamp(peelZone * 0.85, 0.0, 1.0)) + vec3(0.55, 1.15, 2.0) * rim * 0.55;

  gl_FragColor = vec4(col, 1.0);
  #include <logdepthbuf_fragment>
}
`,gh=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
varying float vSeed;

void main() {
  float pulse = 0.65 + 0.35 * sin(uTime * 4.5 + vSeed * 18.0);
  vec3 col = mix(vec3(0.35, 1.15, 2.15), vec3(2.25, 1.65, 0.48), fract(vSeed * 7.13)) * pulse * 1.45;
  gl_FragColor = vec4(col, 1.0);
  #include <logdepthbuf_fragment>
}
`,vl=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;

void main() {
  vec3 N = normalize(vWorldNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorldPos);
  float ndv = clamp(abs(dot(N, V)), 0.0, 1.0);
  float fresnel = pow(1.0 - ndv, 2.2);

  // Thin-film soap-bubble spectral interference across faceted 4D boundary
  float phase = ndv * 14.0 + dot(normalize(vLocalPos + vec3(1e-5)), vec3(3.1, 4.7, 2.3)) * 2.8 + uTime * 0.55;
  vec3 irid = 0.55 + 0.45 * cos(phase + vec3(0.0, 2.094, 4.188));
  // Subtle facet specular glint
  float facetGlow = pow(max(dot(N, normalize(vec3(0.4, 0.8, -0.4))), 0.0), 12.0) * 0.35;

  vec3 col = irid * (0.28 + 1.55 * fresnel) + vec3(0.85, 0.96, 1.25) * facetGlow;
  float alpha = clamp(0.06 + 0.64 * fresnel, 0.04, 0.72);

  gl_FragColor = vec4(col, alpha);
  #include <logdepthbuf_fragment>
}
`,gl=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform vec3 uColor;
uniform float uOpacity;

void main() {
  gl_FragColor = vec4(uColor, uOpacity);
  #include <logdepthbuf_fragment>
}
`,yh=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uSunDir;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;

void main() {
  vec3 N = normalize(vWorldNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);

  float ndv = abs(dot(N, V));
  float rim = pow(clamp(1.0 - ndv, 0.0, 1.0), 2.1);
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 48.0);

  // Dark gunmetal obsidian alloy + translucent 4D X-ray visibility
  vec3 baseMetal = vec3(0.05, 0.065, 0.09);
  vec3 rimTint = vec3(0.42, 0.72, 1.05);
  vec3 col = baseMetal + rimTint * rim * 0.95 + vec3(0.85, 0.92, 1.08) * spec * 0.85;
  float alpha = clamp(0.24 + 0.50 * rim, 0.20, 0.74);

  gl_FragColor = vec4(col, alpha);
  #include <logdepthbuf_fragment>
}
`,yl=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uTint;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

void main() {
  vec3 N = normalize(vWorldNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorldPos);
  float rim = pow(clamp(1.0 - abs(dot(N, V)), 0.0, 1.0), 1.6);
  float grid = smoothstep(0.86, 0.98, abs(sin(vUv.x * 48.0 + uTime * 0.4))) +
               smoothstep(0.88, 0.98, abs(sin(vUv.y * 18.0 - uTime * 0.3))) * 0.65;
  vec3 col = uTint * (0.35 + 0.95 * rim + 0.85 * grid);
  float alpha = clamp(0.18 + 0.45 * rim + 0.25 * grid, 0.14, 0.78);
  gl_FragColor = vec4(col, alpha);
  #include <logdepthbuf_fragment>
}
`,bh=`
#include <common>
#include <logdepthbuf_pars_fragment>

void main() {
  gl_FragColor = vec4(0.004, 0.006, 0.015, 1.0);
  #include <logdepthbuf_fragment>
}
`,xh=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0 || r < 0.24) discard;
  float angle = atan(p.y, p.x);

  // Brilliant halo hugging the dark void sphere at r ~ 0.30
  float ring = exp(-pow((r - 0.31) * 11.5, 2.0));
  float outer = exp(-pow(max(0.0, r - 0.31) * 3.8, 2.0)) * step(0.31, r) * 0.55;
  float tendrils = 0.72 + 0.28 * sin(angle * 9.0 - uTime * 1.4) * cos(angle * 5.0 + uTime * 0.9);
  vec3 col = mix(vec3(0.32, 0.92, 1.55), vec3(1.65, 1.35, 0.55), 0.5 + 0.5 * sin(angle * 3.0 + uTime * 0.7));
  col *= (ring * 2.35 + outer * 1.2) * tendrils;

  float alpha = clamp(ring * 0.95 + outer * 0.65, 0.0, 0.95);
  gl_FragColor = vec4(col, alpha);
  #include <logdepthbuf_fragment>
}
`,Ec=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;

varying vec2 vUv;
varying float vZone;

void main() {
  float across = abs(vUv.y - 0.5) * 2.0;
  float core = exp(-across * across * 6.5);
  float endFade = smoothstep(0.0, 0.045, vUv.x) * smoothstep(1.0, 0.955, vUv.x);

  // Traveling neural-physics light pulses racing along the braided filaments
  float speed = 0.14 + vZone * 0.12;
  float waveA = pow(0.5 + 0.5 * sin((vUv.x - uTime * speed + vZone * 1.73) * 18.8495), 10.0);
  float waveB = pow(0.5 + 0.5 * sin((vUv.x + uTime * speed * 0.65 + vZone * 3.17) * 12.566), 14.0);

  vec3 cyanTone = vec3(0.26, 0.88, 1.55);
  vec3 goldTone = vec3(1.75, 1.28, 0.44);
  vec3 baseCol = mix(cyanTone, goldTone, fract(vZone * 3.37));
  vec3 col = baseCol * (0.45 + 1.95 * waveA + 1.45 * waveB) + vec3(1.2, 1.4, 1.6) * waveA * 0.55;

  float alpha = clamp(core * endFade * (0.28 + 0.64 * max(waveA, waveB)), 0.0, 0.92);
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(col, alpha);
  #include <logdepthbuf_fragment>
}
`,_h=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
varying vec2 vUv;

void main() {
  float d = abs(vUv.y - 0.5) * 2.0;
  float endFade = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x);

  // Blinding hair-thin white-violet topological singularity line
  float needle = exp(-pow(d * 18.0, 2.0));
  float halo = exp(-pow(d * 4.5, 2.0)) * 0.55;
  float pulse = 0.88 + 0.12 * sin(vUv.x * 64.0 - uTime * 5.0);

  vec3 col = (vec3(3.10, 2.65, 4.20) * needle + vec3(1.15, 0.55, 2.25) * halo) * pulse * endFade;
  float alpha = clamp((needle + halo * 0.8) * endFade, 0.0, 0.98);
  if (alpha < 0.006) discard;
  gl_FragColor = vec4(col, alpha);
  #include <logdepthbuf_fragment>
}
`,wh=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
varying vec2 vUv;

void main() {
  float signedD = vUv.y * 2.0 - 1.0;
  float d = abs(signedD);
  float endFade = smoothstep(0.0, 0.10, vUv.x) * smoothstep(1.0, 0.90, vUv.x);

  // Chromatic RGB prism double-image refraction ribbon bands on both sides
  float bandR = exp(-pow((d - 0.24) * 7.5, 2.0)) * smoothstep(-0.05, 0.35, signedD * 0.5 + 0.5);
  float bandG = exp(-pow((d - 0.38) * 6.5, 2.0));
  float bandB = exp(-pow((d - 0.54) * 5.8, 2.0)) * smoothstep(-0.05, 0.35, -signedD * 0.5 + 0.5);

  float fringe = 0.65 + 0.35 * sin(d * 52.0 - uTime * 2.2 + vUv.x * 28.0);
  float doubleGhost = exp(-pow((d - 0.72) * 9.0, 2.0)) * (0.5 + 0.5 * sin(vUv.x * 42.0 + uTime * 1.4));

  vec3 prismCol = vec3(1.65 * bandR + 0.25 * bandG, 0.45 * bandR + 1.15 * bandG + 0.45 * bandB, 0.25 * bandG + 1.85 * bandB);
  prismCol += vec3(0.85, 0.65, 1.55) * doubleGhost * 0.65;
  prismCol *= fringe * endFade;

  float alpha = clamp((bandR + bandG + bandB + doubleGhost * 0.5) * 0.44 * endFade, 0.0, 0.62);
  if (alpha < 0.006) discard;
  gl_FragColor = vec4(prismCol, alpha);
  #include <logdepthbuf_fragment>
}
`,Mh=`
#include <common>
#include <logdepthbuf_pars_vertex>

uniform float uTime;
varying vec2 vUv;
varying vec3 vWorldPos;

void main() {
  vUv = uv;
  vec3 p = position;
  // Undulating magnetospheric ribbon wave increasing gracefully with altitude
  float h = clamp(uv.y, 0.0, 1.0);
  float wave = sin(uv.x * 12.566 + uTime * 0.55 + h * 2.8) * (24.0 + 135.0 * h * h)
             + cos(uv.x * 18.849 - uTime * 0.38 + h * 4.2) * (12.0 + 75.0 * h);
  p.x += normal.x * wave;
  p.z += normal.z * wave;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,Sh=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform float uHaze;

varying vec2 vUv;
varying vec3 vWorldPos;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}

float vNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  float h = clamp(vUv.y, 0.0, 1.0);
  float xFade = smoothstep(0.0, 0.10, vUv.x) * smoothstep(1.0, 0.90, vUv.x);
  float yFade = smoothstep(0.0, 0.09, h) * (1.0 - smoothstep(0.45, 1.0, h));

  // Vertical magnetic field-line rays & shimmering waves
  float rayA = vNoise(vec2(vUv.x * 36.0 + uTime * 0.18, h * 2.2 - uTime * 0.25));
  float rayB = vNoise(vec2(vUv.x * 74.0 - uTime * 0.31, h * 4.5 + uTime * 0.15));
  float rays = pow(clamp(rayA * 0.65 + rayB * 0.45, 0.0, 1.0), 1.45);
  float lowerEdge = exp(-pow((h - 0.10) * 9.5, 2.0)) * 0.95;

  // Classic oxygen-green/cyan base transitioning up into nitrogen-violet/magenta crown
  vec3 emerald = vec3(0.18, 1.95, 1.15);
  vec3 cyan = vec3(0.22, 1.45, 2.05);
  vec3 violet = vec3(1.25, 0.32, 1.95);
  vec3 col = mix(emerald, cyan, smoothstep(0.10, 0.42, h));
  col = mix(col, violet, smoothstep(0.40, 0.85, h));

  float distCam = length(cameraPosition - vWorldPos);
  float distFade = exp(-distCam * 0.000045 * max(0.6, uHaze));

  float lum = (0.38 + 0.95 * rays + lowerEdge) * xFade * yFade * distFade;
  float alpha = clamp(lum * 0.78, 0.0, 0.86);
  if (alpha < 0.006) discard;
  gl_FragColor = vec4(col * (0.85 + 0.75 * rays + lowerEdge * 0.9), alpha);
  #include <logdepthbuf_fragment>
}
`,Ch=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyColor;
uniform vec3 uGroundColor;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);

  // Subtle mirror-water mercury surface micro-ripple
  float ripple = sin(vLocalPos.x * 0.45 + uTime * 2.2) * cos(vLocalPos.z * 0.45 - uTime * 1.7) * 0.035;
  N = normalize(N + vec3(ripple, 0.0, -ripple));

  vec3 R = reflect(-V, N);
  float upRefl = clamp(R.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 envCol = mix(uGroundColor * 1.15, max(uSkyColor * 2.1, vec3(0.18, 0.35, 0.55)), upRefl);

  // Reflected overhead aurora shimmer in the chrome mirror sphere
  float auroraBand = pow(clamp(sin(R.x * 5.0 + uTime * 0.6) * 0.5 + 0.5, 0.0, 1.0), 3.0) * smoothstep(0.15, 0.75, R.y);
  envCol += mix(vec3(0.20, 1.25, 0.95), vec3(0.85, 0.35, 1.35), clamp(R.y, 0.0, 1.0)) * auroraBand * 0.85;

  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 180.0) * 3.2 + pow(max(dot(N, H), 0.0), 28.0) * 0.45;
  float fresnel = 0.45 + 0.55 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0);

  vec3 col = envCol * fresnel + uSunColor * spec;
  gl_FragColor = vec4(col, 1.0);
  #include <logdepthbuf_fragment>
}
`;function we(n,t){return n._trackMat(new It(t))}function Nc(n,t,e=0){const o=n.length,a=[],i=[],s=[],r=[],c=[],l=new z,u=new z,d=new z,m=new z(0,1,0);for(let h=0;h<o;h++){const f=h/Math.max(1,o-1),v=n[h];h<o-1?l.subVectors(n[h+1],v):l.subVectors(v,n[h-1]),l.lengthSq()<1e-6&&l.set(1,0,0),l.normalize(),u.crossVectors(l,m),u.lengthSq()<1e-4&&u.crossVectors(l,new z(1,0,0)),u.normalize(),d.crossVectors(u,l).normalize();const g=t(f)*.5;a.push(v.x-u.x*g,v.y-u.y*g,v.z-u.z*g),i.push(d.x,d.y,d.z),s.push(f,0),r.push(e),a.push(v.x+u.x*g,v.y+u.y*g,v.z+u.z*g),i.push(d.x,d.y,d.z),s.push(f,1),r.push(e)}for(let h=0;h<o-1;h++){const f=h*2,v=f+1,g=f+2,_=f+3;c.push(f,g,v,v,g,_)}const p=new oe;return p.setAttribute("position",new qt(a,3)),p.setAttribute("normal",new qt(i,3)),p.setAttribute("uv",new qt(s,2)),p.setAttribute("aZone",new qt(r,1)),p.setIndex(c),p.computeBoundingSphere(),p}function bl(n,t,e=24){const o=[];for(let a=0;a<3;a++){const i=a/3*Math.PI,s=Math.cos(i),r=Math.sin(i),c=[],l=[],u=[],d=[],m=[];for(let h=0;h<=e;h++){const f=h/e,v=(f-.5)*n;c.push(v,-t*s,-t*r),l.push(0,-r,s),u.push(f,0),d.push(0),c.push(v,t*s,t*r),l.push(0,-r,s),u.push(f,1),d.push(0)}for(let h=0;h<e;h++){const f=h*2;m.push(f,f+2,f+1,f+1,f+2,f+3)}const p=new oe;p.setAttribute("position",new qt(c,3)),p.setAttribute("normal",new qt(l,3)),p.setAttribute("uv",new qt(u,2)),p.setAttribute("aZone",new qt(d,1)),p.setIndex(m),o.push(p)}return rt(o)}function Ph(n,t){const e=new Ia(n,2),o=e.getAttribute("position"),a=new Map,i=new z;for(let r=0;r<o.count;r++){i.fromBufferAttribute(o,r);const c=`${Math.round(i.x*10)},${Math.round(i.y*10)},${Math.round(i.z*10)}`;let l=a.get(c);if(l===void 0){const u=i.clone().normalize();l=.9+(Math.sin(u.x*4.3+u.y*3.1)*.14+Math.cos(u.z*5.2-u.x*2.7)*.12+(t()-.5)*.16),a.set(c,l)}i.multiplyScalar(l),o.setXYZ(r,i.x,i.y,i.z)}const s=e.toNonIndexed();return e.dispose(),s.computeVertexNormals(),Ao(s,0),s.computeBoundingSphere(),s}function kh(n,t,e,o,a=72,i=18,s=0){const r=[],c=[],l=[],u=[],d=[];for(let h=0;h<=i;h++){const f=h/i,v=$.lerp(e,o,f);for(let g=0;g<=a;g++){const _=g/a,x=(_-.5)*t+s,S=n+Math.sin(_*Math.PI*4+s)*65+Math.cos(_*Math.PI*7)*32,b=Math.cos(x),M=Math.sin(x);r.push(b*S,v,M*S),c.push(b,0,M),l.push(_,f),u.push(0)}}const m=a+1;for(let h=0;h<i;h++)for(let f=0;f<a;f++){const v=h*m+f,g=v+1,_=v+m,x=_+1;d.push(v,_,g,g,_,x)}const p=new oe;return p.setAttribute("position",new qt(r,3)),p.setAttribute("normal",new qt(c,3)),p.setAttribute("uv",new qt(l,2)),p.setAttribute("aZone",new qt(u,1)),p.setIndex(d),p.computeBoundingSphere(),p}function Ah(n,t,e,o,a,i,s=7252688){switch(t){case"death_lines_void_filaments":return xl(n,e,o,a,i,s);case"dual_vector_foil_plane":return Th(n,e,o,a,i,s);case"four_d_fragment_bubble":return zh(n,e,o,a,i,s);case"precursor_star_roads":return Rh(n,e,o,a,i,s);case"cosmic_string_rift":return Bh(n,e,o,a,i,s);default:return xl(n,e,o,a,i,s)}}function Da(n,t,e,o,a,i,s,{sectorCount:r=6,fullRing:c=!1,euler:l=[.22,-.35,.14],disableUmbra:u=!0}={}){if(!(n!=null&&n._createCitadelMat))return null;const d=n._createCitadelMat(n._planetRadius||4600,a||{eraState:"pristine",ethosIndex:0,complexity:.85,seedInt:777},i||7252688,u),m=new Mt;m.position.copy(e),m.rotation.set(l[0],l[1],l[2]),t.add(m);const p=Math.round(o*.16),h=Math.round(o*.105),f=[],v=[],g=Math.max(4,r),_=c?Math.PI*2:Math.PI*1.45,x=_/g;for(let M=0;M<g;M++){const y=M*x+.008,w=x-.016;if(M%4===1)v.push(Se({radius:o,startAngle:y-.008,arcAngle:w+.016,width:p*.88,height:h*.88,bays:8}));else{f.push(so({radius:o,startAngle:y,arcAngle:w,baseWidth:p,baseHeight:h,trenchWidth:h*.45,trenchDepth:p*.38,tierSeed:(((a==null?void 0:a.seedInt)||91)^Math.imul(M+5,2654435761))>>>0,complexity:.82}));const C=y+w*.5,P=da({trenchSpan:h*.48,depth:p*.42,beamThick:Math.max(7,h*.05)});P.translate(o+p*.36,0,0),P.rotateY(-C),f.push(P)}}const S=_*.48,b=Fo({width:p*1.05,depth:p*1.25,height:h*4.4});b.translate(o,0,0),b.rotateY(-S),f.push(b);for(const M of[-.18,.18]){const y=Ne({finCount:8,finSpan:p*1.55,finHeight:h*.92,finThick:Math.max(3.5,h*.025),spacing:Math.max(18,p*.12)});y.translate(o+p*.52,0,0),y.rotateY(S+M),f.push(y)}if(f.length&&n._addMesh(n._trackGeo(rt(f)),d,m,!0),v.length&&n._addMesh(n._trackGeo(rt(v)),d,m,!0),typeof n._createSunTrackingSolarFlower=="function")n._createSunTrackingSolarFlower(m,new z(Math.cos(S)*o,h*2.15,Math.sin(S)*o),p*.95,p*1.85,4,.34,d,p*1.05,0);else{const M=Ta(p*.95,p*1.85,Math.max(8,p*.04));M.translate(Math.cos(S)*o,h*2.15,Math.sin(S)*o),n._addMesh(n._trackGeo(M),d,m,!0)}return s&&s()>.3&&(d.uniforms.uCoreLightRange.value=o*1.4),m}function xl(n,t,e,o,a,i){const s=new Mt;s.position.set(0,t*1.18,0),n.group.add(s);const r=we(n,{vertexShader:Ve,fragmentShader:uh,transparent:!1,depthWrite:!0,depthTest:!0,toneMapped:!1,side:Tt}),c=we(n,{vertexShader:Ve,fragmentShader:dh,transparent:!0,depthWrite:!1,blending:Dt,side:Tt,uniforms:{uTime:{value:0}}}),l=we(n,{vertexShader:Ve,fragmentShader:hh,transparent:!0,depthWrite:!1,blending:Dt,side:Tt,uniforms:{uTime:{value:0}}}),u=[{bx:-680,bz:-320,tx:-7200,tz:-3600,len:68e3,r:46,bendX:-1650,bendZ:920},{bx:-240,bz:360,tx:-2600,tz:4800,len:82e3,r:56,bendX:980,bendZ:1750},{bx:80,bz:-60,tx:1100,tz:-1200,len:95e3,r:64,bendX:-820,bendZ:-950},{bx:480,bz:410,tx:5600,tz:4400,len:76e3,r:50,bendX:1620,bendZ:-740},{bx:740,bz:-380,tx:8800,tz:-5200,len:65e3,r:44,bendX:1280,bendZ:1420}],m=t*.86-s.position.y,p=[];for(let y=0;y<u.length;y++){const w=u[y],C=[],P=6;for(let E=0;E<=P;E++){const D=E/P,B=Math.sin(D*Math.PI),T=w.bx+w.tx*D+w.bendX*B*.55,W=m+w.len*D,N=w.bz+w.tz*D+w.bendZ*B*.55;C.push(new z(T,W,N))}const k=new xo(C);p.push({curve:k,r:w.r});const A=n._trackGeo(new Ss(k,140,w.r,10,!1)),R=n._addMesh(A,r,s,!0);R.castShadow=!1,R.receiveShadow=!1,R.renderOrder=30;const F=n._trackGeo(new Ss(k,110,w.r*1.56,10,!1)),I=n._addMesh(F,c,s,!0);I.renderOrder=31}const h=n._trackGeo(new mo(2900,2900));h.rotateX(-Math.PI*.5),n._addMesh(h,l,s,!0).position.set(120,t*1.005-s.position.y,20),Da(n,s,new z(60,t*1.18-s.position.y,0),t*.42,o,i,a,{sectorCount:10,fullRing:!0,euler:[.12,.45,-.08],disableUmbra:!1});const v=new Ia(1,0),g=v.getAttribute("position");for(let y=0;y<g.count;y++){const w=g.getX(y),C=g.getY(y),P=g.getZ(y),k=.72+.45*Math.abs(Math.sin(w*13.7+C*7.3+P*5.1));g.setXYZ(y,w*k,C*k*.78,P*k)}v.computeVertexNormals();const _=n._trackGeo(v),x=we(n,{vertexShader:ir,fragmentShader:mh,uniforms:{uSunDir:{value:new z(.3,.7,-.6).normalize()},uPlanetBounceColor:{value:new ot(i)}}}),S=180,b=n._addInstanced(_,x,S,s,!0);b.castShadow=!1,b.receiveShadow=!1;const M=[];for(let y=0;y<S;y++)M.push({fIdx:y%p.length,tCurve:.015+a()*.14,angle0:a()*Math.PI*2,orbitSpd:(a()>.5?1:-1)*(.25+a()*.65),driftSpd:.045+a()*.085,phase0:a(),maxDist:360+a()*980,scale:11+a()*18,spinSpd:.4+a()*1.4});n._animables.push(y=>{for(let w=0;w<S;w++){const C=M[w],P=p[C.fIdx],k=(y*C.driftSpd+C.phase0)%1,A=(1-k)*C.maxDist;if(A<=P.r+6||k>.965)yo.set(0,0,0),no.set(0,0,0),go.identity();else{P.curve.getPointAt(C.tCurve,no);const R=C.angle0+y*C.orbitSpd+k*2.2;no.x+=Math.cos(R)*A,no.z+=Math.sin(R)*A,ns.set(y*C.spinSpd,R,y*C.spinSpd*.7),go.setFromEuler(ns);const F=Math.min(1,k*6),I=C.scale*F;yo.set(I,I,I)}Po.compose(no,go,yo),b.setMatrixAt(w,Po)}b.instanceMatrix.needsUpdate=!0}),n._skyMeta={kind:"anchor",anchor:s,radius:t*1.9,standoff:t*2.85,elevation:t*1.18}}function Th(n,t,e,o,a,i){const s=t*3.8,r=new Mt;r.position.set(t*2.65,t*3.2,-t*2.35),r.rotation.set($.degToRad(38),-.34,.22),n.group.add(r);const c=n._trackGeo(new mo(s*2.15,s*2.15,1,1));c.rotateX(-Math.PI*.5);const l=we(n,{vertexShader:Ve,fragmentShader:fh,transparent:!1,depthWrite:!0,toneMapped:!1,side:Tt,uniforms:{uTime:{value:0}}}),u=n._addMesh(c,l,r,!0);u.castShadow=!1,u.receiveShadow=!1;const d=n._trackGeo(new mo(s*2.32,s*2.32,1,1));d.rotateX(-Math.PI*.5);const m=we(n,{vertexShader:Ve,fragmentShader:ph,transparent:!0,depthWrite:!1,blending:Dt,side:Tt,uniforms:{uTime:{value:0}}});n._addMesh(d,m,r,!0);const p=t*.34,h=n._trackGeo(new ne(p,44,32)),f=we(n,{vertexShader:Ve,fragmentShader:vh,side:Tt,uniforms:{uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()}}}),v=n._addMesh(h,f,r,!0),g=s*.9;v.position.set(g,0,0),v.scale.set(1.12,.44,1.08),v.castShadow=!1,Da(n,r,new z(-s*.52,s*.14,s*.72),t*.48,o,i,a,{sectorCount:6,fullRing:!1,euler:[.28,.55,-.18],disableUmbra:!0});const _=240,x=n._trackGeo(new ac(1,0)),S=we(n,{vertexShader:ir,fragmentShader:gh,transparent:!1,toneMapped:!1,uniforms:{uTime:{value:0}}}),b=n._addInstanced(x,S,_,r,!0);b.castShadow=!1,b.receiveShadow=!1;const M=[];for(let y=0;y<_;y++)M.push({phase0:a(),speed:.08+a()*.14,startTheta:a()*Math.PI*2,startY:(a()>.5?1:-1)*(.08+a()*.42)*p,spiralArc:.35+a()*.85,size:18+a()*38});n._animables.push(y=>{v.rotation.y=y*e*.4;for(let w=0;w<_;w++){const C=M[w],P=(y*C.speed+C.phase0)%1,k=g+Math.cos(C.startTheta)*p*.65,A=Math.sin(C.startTheta)*p*.65,R=s*(.88-P*.52),F=P*C.spiralArc+Math.sin(C.startTheta)*.25,I=$.lerp(k,Math.cos(F)*R,P),E=$.lerp(A,Math.sin(F)*R,P),D=C.startY*Math.pow(1-P,1.8);no.set(I,D,E),ns.set(0,-F,0),go.setFromEuler(ns);const B=Math.max(.05,1-P*.94),T=1-$.smoothstep(P,.82,1),W=C.size*(1+P*2.2)*T;yo.set(W,C.size*.28*B*T,C.size*.35*T),Po.compose(no,go,yo),b.setMatrixAt(w,Po)}b.instanceMatrix.needsUpdate=!0}),n._skyMeta={kind:"anchor",anchor:r,radius:t*3.8,standoff:t*5.8,elevation:t*3.2}}function zh(n,t,e,o,a,i){const s=t*.72,r=new Mt;r.position.set(-t*.88,t*1.48,-t*1.55),n.group.add(r),Da(n,r,new z(0,0,0),s*1.18,o,i,a,{sectorCount:12,fullRing:!0,euler:[-.26,.42,.2],disableUmbra:!1});const c=new Mt;r.add(c);const l=n._trackGeo(Ph(s,a)),u=we(n,{vertexShader:Ve,fragmentShader:vl,transparent:!0,depthWrite:!1,side:Tt,uniforms:{uTime:{value:0}}}),d=n._addMesh(l,u,c,!0);d.renderOrder=18;const m=n._trackGeo(new k0(l,6)),p=we(n,{vertexShader:Ve,fragmentShader:gl,transparent:!0,depthWrite:!1,blending:Dt,uniforms:{uColor:{value:new ot(.55,.92,1.35)},uOpacity:{value:.42}}}),h=new oc(m,p);h.frustumCulled=!1,c.add(h);const f=new Mt;f.rotation.set(.48,.25,-.32),r.add(f);const v=s*.4,g=s*.085,_=n._trackGeo(new rn(v,g,18,48)),x=we(n,{vertexShader:Ve,fragmentShader:yh,transparent:!0,depthWrite:!1,side:Tt,uniforms:{uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()}}}),S=n._addMesh(_,x,f,!0);S.renderOrder=14;const b=we(n,{vertexShader:Ve,fragmentShader:gl,transparent:!0,depthWrite:!1,wireframe:!0,uniforms:{uColor:{value:new ot(.68,.9,1.25)},uOpacity:{value:.44}}}),M=n._addMesh(_,b,f,!0);M.renderOrder=15;const y=n._trackGeo(new rn(v,g*.48,12,48)),w=we(n,{vertexShader:Ve,fragmentShader:yl,transparent:!0,depthWrite:!1,blending:Dt,side:Tt,uniforms:{uTime:{value:0},uTint:{value:new ot(.35,.85,1.45)}}}),C=n._addMesh(y,w,f,!0);C.renderOrder=13;const P=we(n,{vertexShader:Ve,fragmentShader:yl,transparent:!0,depthWrite:!1,blending:Dt,side:Tt,uniforms:{uTime:{value:0},uTint:{value:new ot(1.05,.55,1.45)}}}),k=[];for(let W=0;W<12;W++){const N=W/12*Math.PI*2,L=new Io(g*.25,g*.96,16);L.translate(v,0,0),L.rotateY(N),k.push(L)}const A=new rn(v*.72,g*.22,8,40);A.rotateX(Math.PI*.35),k.push(A);const R=n._trackGeo(rt(k)),F=n._addMesh(R,P,f,!0);F.renderOrder=13;const I=36,E=n._trackGeo(new ac(s*.045,0)),D=we(n,{vertexShader:ir,fragmentShader:vl,transparent:!0,depthWrite:!1,blending:Dt,side:Tt,uniforms:{uTime:{value:0}}}),B=n._addInstanced(E,D,I,r,!0),T=[];for(let W=0;W<I;W++)T.push({orbitR:s*(.55+a()*.72),theta0:a()*Math.PI*2,phi0:(a()-.5)*Math.PI*.85,spd:(a()>.5?1:-1)*(.08+a()*.16),pulseSpd:.45+a()*.9,sc:.65+a()*1.45});n._animables.push(W=>{c.rotation.y=W*e*.22,c.rotation.x=Math.sin(W*.15)*.08,f.rotation.y=-W*e*.35,f.rotation.z=-.32+Math.sin(W*.24)*.12;for(let N=0;N<I;N++){const L=T[N],Z=L.theta0+W*L.spd,V=L.phi0+Math.sin(W*L.pulseSpd+L.theta0)*.18,H=L.orbitR*(.92+.08*Math.cos(W*L.pulseSpd));no.set(Math.cos(V)*Math.cos(Z)*H,Math.sin(V)*H,Math.cos(V)*Math.sin(Z)*H),ns.set(W*L.spd*2.1,Z,V),go.setFromEuler(ns);const O=.35+.65*Math.abs(Math.sin(W*L.pulseSpd+N));yo.set(L.sc*O,L.sc*1.45*O,L.sc*.65*O),Po.compose(no,go,yo),B.setMatrixAt(N,Po)}B.instanceMatrix.needsUpdate=!0}),n._skyMeta={kind:"anchor",anchor:r,radius:s*1.35,standoff:s*3.8,elevation:s*.9}}function Rh(n,t,e,o,a,i){const s=new Mt;s.position.set(0,t*2.25,-t*1.55),n.group.add(s);const r=14800,c=new z(-r,-1800,1400),l=new z(r,2100,-1400),u=980;Da(n,s,c,u*2.25,o,i,a,{sectorCount:12,fullRing:!0,euler:[.35,.48,-.22],disableUmbra:!0}),Da(n,s,l,u*2.25,o,i,a,{sectorCount:12,fullRing:!0,euler:[-.28,-.42,.3],disableUmbra:!0});const d=n._trackGeo(new ne(u,42,30)),m=we(n,{vertexShader:Ve,fragmentShader:bh,transparent:!1,depthWrite:!0,toneMapped:!1}),p=n._trackGeo(new mo(u*6.8,u*6.8)),h=we(n,{vertexShader:Ve,fragmentShader:xh,transparent:!0,depthWrite:!1,blending:Dt,side:Tt,uniforms:{uTime:{value:0}}}),f=[];for(const w of[c,l]){const C=n._addMesh(d,m,s,!0);C.position.copy(w),C.castShadow=!1,C.receiveShadow=!1;const P=n._addMesh(p,h,s,!0);P.position.copy(w),f.push(P)}const v=[],g=[{count:96,archY:7400,archZ:2800,braidR:1380,turns:3.4},{count:84,archY:-1600,archZ:-5200,braidR:1180,turns:-2.8}],_=new z,x=new z(0,1,0),S=new z,b=new z;for(const w of g){const C=new z().addVectors(c,l).multiplyScalar(.5);C.y+=w.archY,C.z+=w.archZ;const P=new P0(c,C,l);for(let k=0;k<w.count;k++){const A=a(),R=a()*Math.PI*2,F=.18+Math.pow(a(),.72)*.82,I=w.braidR*F,E=26+a()*44,D=38,B=[];for(let T=0;T<=D;T++){const W=T/D,N=P.getPoint(W);P.getTangent(W,_).normalize(),S.crossVectors(_,x),S.lengthSq()<1e-4?S.set(1,0,0):S.normalize(),b.crossVectors(S,_).normalize();const L=Math.sin(W*Math.PI),Z=R+W*Math.PI*2*w.turns,V=I*Math.pow(L,.75);N.addScaledVector(S,Math.cos(Z)*V),N.addScaledVector(b,Math.sin(Z)*V),B.push(N)}v.push(Nc(B,T=>E*(.45+.55*Math.sin(T*Math.PI)),A))}}const M=n._trackGeo(rt(v)),y=we(n,{vertexShader:Ic,fragmentShader:Ec,transparent:!0,depthWrite:!1,blending:Dt,side:Tt,uniforms:{uTime:{value:0}}});n._addMesh(M,y,s,!0),n._animables.push(w=>{s.rotation.y=Math.sin(w*e*.15)*.04;for(let C=0;C<f.length;C++)f[C].lookAt(n._lastCamPos)}),n._skyMeta={kind:"anchor",anchor:s,radius:15e3,standoff:22500,elevation:t*2.25}}function Bh(n,t,e,o,a,i){const r=new Mt;r.position.set(t*1.15,t*2.15,-t*1.85),r.rotation.set(.22,-.35,.58),n.group.add(r),Da(n,r,new z(-t*1.15,0,0),t*.52,o,i,a,{sectorCount:10,fullRing:!0,euler:[0,0,Math.PI*.5],disableUmbra:!0}),Da(n,r,new z(t*1.15,0,0),t*.52,o,i,a,{sectorCount:10,fullRing:!0,euler:[.18,0,Math.PI*.5],disableUmbra:!0});const c=n._trackGeo(bl(11e4,210,20)),l=we(n,{vertexShader:Ve,fragmentShader:_h,transparent:!0,depthWrite:!1,blending:Dt,side:Tt,uniforms:{uTime:{value:0}}});n._addMesh(c,l,r,!0);const u=n._trackGeo(bl(11e4*.94,1850,24)),d=we(n,{vertexShader:Ve,fragmentShader:wh,transparent:!0,depthWrite:!1,blending:Dt,side:Tt,uniforms:{uTime:{value:0}}});n._addMesh(u,d,r,!0);const m=[];for(let f=0;f<110;f++){const v=(a()-.5)*11e4*.72,g=(a()>.5?1:-1)*(240+a()*2400),_=(a()-.5)*2600,x=1400+a()*3400,S=(a()>.5?1:-1)*(.04+a()*.14),b=[new z(v-x*.5,g-x*S,_),new z(v,g,_+40),new z(v+x*.5,g+x*S,_)];m.push(Nc(b,M=>38*Math.sin(M*Math.PI),a()))}const p=n._trackGeo(rt(m)),h=we(n,{vertexShader:Ic,fragmentShader:Ec,transparent:!0,depthWrite:!1,blending:Dt,side:Tt,uniforms:{uTime:{value:0}}});n._addMesh(p,h,r,!0),n._skyMeta={kind:"anchor",anchor:r,radius:14e3,standoff:18500,elevation:t*2.15}}function Fh(n,t,e,o,a){if(t==="magnetosphere_aurora_harp")return Dh(n,e,o)}function Dh(n,t,e,o){const a=n._createArchMat(e,{poolBounce:.45,microTileOn:.25}),i=n._createPoolWaterMat(e,370),s=n._createRibbonMat(e,.72),r=[];r.push(xs({radius:430,height:22,topWidth:64,skirtWidth:148,skirtDrop:-48,radialSegs:64,buttressCount:16}));const c=n._trackGeo(new ya(395,72));c.rotateX(-Math.PI*.5),n._addMesh(c,i,t,!0).position.set(0,6.5,0);const u=[{dr:-178,dy:-48,zone:0},{dr:178,dy:-48,zone:0},{dr:165,dy:18,zone:6},{dr:-165,dy:18,zone:6}];r.push(me(u,.1,48,Math.PI*2,!1,0));for(let B=0;B<4;B++){const T=B/4*Math.PI*2,W=Math.cos(T),N=Math.sin(T),L=[new z(W*155,18,N*155),new z(W*245,22,N*245),new z(W*335,22,N*335),new z(W*412,22,N*412)];r.push(Is({points3D:L,deckWidth:24,deckDepth:8,parapetHeight:1.15,parapetThick:.45,lengthSegs:28,closed:!1}))}for(const B of[-1,1]){const T=nt({wBot:112,dBot:124,wTop:78,dTop:88,height:110,bevel:14,tiers:2,setbackRatio:.88,zoneFace:0,zoneBevel:1});T.translate(B*245,-48,0),r.push(T);const W=le({height:620,rTop:12,rShaft:22,rBaseFlare:26,flareHeight:110,topFlare:8,topFlareHeight:45,radialSegs:24,heightSegs:24,flutingCount:8,flutingDepth:1.4,zoneVal:1});W.rotateZ(B*.08),W.translate(B*245,58,0),r.push(W);const N=Ce({length:520,width:28,depth:28,bays:16,chordThick:2.2});N.rotateZ(B*.08),N.translate(B*265,85,0),r.push(N);const L=Ne({finCount:8,finSpan:92,finHeight:125,finThick:3.2,spacing:18});L.translate(B*290,260,0),B<0&&L.rotateY(Math.PI),r.push(L)}const d=[{r:185,y:260,tiltX:.24,tiltZ:-.18,w:22,h:16},{r:255,y:390,tiltX:-.22,tiltZ:.28,w:26,h:18},{r:325,y:520,tiltX:.16,tiltZ:.14,w:24,h:18}],m=(B,T)=>[{dr:-B,dy:-T*.6,zone:1},{dr:0,dy:-T,zone:6},{dr:B,dy:-T*.6,zone:1},{dr:B,dy:T*.6,zone:0},{dr:0,dy:T,zone:6},{dr:-B,dy:T*.6,zone:0}];for(const B of d){const T=me(m(B.w*.5,B.h*.5),B.r,64,Math.PI*2,!1,0);T.rotateX(B.tiltX),T.rotateZ(B.tiltZ),T.translate(0,B.y,0),r.push(T);const W=Se({radius:B.r+B.w*.72,startAngle:0,arcAngle:Math.PI*2,width:B.w*.65,height:B.h*.75,bays:28});W.rotateX(B.tiltX),W.rotateZ(B.tiltZ),W.translate(0,B.y,0),r.push(W)}const p=[];for(let B=0;B<6;B++){const T=(B+.5)/6*Math.PI*2,W=Math.cos(T)*435,N=Math.sin(T)*435,L=le({height:288,rTop:4.5,rShaft:10,rBaseFlare:14,flareHeight:54,radialSegs:16,heightSegs:12,zoneVal:6});L.translate(W,-48,N),r.push(L),p.push({start:[W*.96,232,N*.96],end:[Math.cos(T)*185,520,Math.sin(T)*185],sagPower:1.9,halfWidth:2.2,segs:20})}n._addMesh(n._trackGeo(Gi(p)),s,t,!0),n._addMesh(n._trackGeo(rt(r)),a,t,!0);const h=n._trackGeo(new ne(1,32,24)),f=we(n,{vertexShader:Ve,fragmentShader:Ch,uniforms:{uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uSunColor:{value:new ot(1.05,1,.94)},uSkyColor:{value:new ot(.28,.42,.62)},uGroundColor:{value:new ot(.14,.16,.18)}}}),v=[];for(let B=0;B<12;B++){const T=B/11,W=62+T*585,N=32-Math.abs(T-.35)*18,L=n._addMesh(h,f,t,!0);L.position.set(0,W,0),L.scale.setScalar(N),L.castShadow=!0,L.receiveShadow=!0,v.push({mesh:L,yBase:W,phase:B*.75,rad:N})}const g=we(n,{vertexShader:Mh,fragmentShader:Sh,transparent:!0,depthWrite:!1,blending:Dt,side:Tt,uniforms:{uTime:{value:0},uHaze:{value:1}}}),_=[{r:220,arc:Math.PI*1.45,y0:260,y1:3180,phase:.2},{r:340,arc:Math.PI*1.65,y0:290,y1:3240,phase:1.4},{r:460,arc:Math.PI*1.25,y0:340,y1:2980,phase:2.7},{r:580,arc:Math.PI*1.55,y0:390,y1:3120,phase:4.1},{r:150,arc:Math.PI*1.15,y0:420,y1:3320,phase:5.2}];for(const B of _){const T=n._trackGeo(kh(B.r,B.arc,B.y0,B.y1,72,18,B.phase)),W=n._addMesh(T,g,t,!0);W.renderOrder=16}const x=[],S=le({height:4.2,rTop:7.2,rShaft:7.4,rBaseFlare:1.8,flareHeight:2,radialSegs:16,heightSegs:6,zoneVal:0});x.push(S);const b=new ne(7.2,20,12,0,Math.PI*2,0,Math.PI*.5);b.translate(0,4.2,0),Ao(b,6),x.push(b);const M=me([{dr:0,dy:2.8,zone:3},{dr:.35,dy:2.8,zone:3},{dr:.35,dy:3.9,zone:3},{dr:0,dy:3.9,zone:3}],7.25,18,Math.PI*2,!1,0);x.push(M);const y=n._trackGeo(rt(x)),w=[[110,18,55],[-110,18,55],[110,18,-55],[-110,18,-55],[0,22,430],[0,22,-430]],C=n._addInstanced(y,a,w.length,t,!0);for(let B=0;B<w.length;B++){const[T,W,N]=w[B];no.set(T,W,N),go.setFromAxisAngle(Kn,Math.atan2(T,N)),yo.set(1,1,1),Po.compose(no,go,yo),C.setMatrixAt(B,Po)}C.instanceMatrix.needsUpdate=!0;const P=[];P.push(nt({wBot:.55,dBot:.55,wTop:.25,dTop:.25,height:4,bevel:.08,tiers:1,zoneFace:1,zoneBevel:6}));const k=nt({wBot:.72,dBot:.72,wTop:.55,dTop:.55,height:.65,bevel:.1,tiers:1,zoneFace:3,zoneBevel:6});k.translate(0,3.9,0),P.push(k);const A=n._trackGeo(rt(P)),R=[];for(let B=0;B<16;B++){const T=B/16*Math.PI*2;R.push([Math.cos(T)*152,18,Math.sin(T)*152,T])}for(let B=0;B<4;B++){const T=B/4*Math.PI*2,W=Math.cos(T),N=Math.sin(T);for(const L of[205,285,365])R.push([W*L-N*10.5,22,N*L+W*10.5,T]),R.push([W*L+N*10.5,22,N*L-W*10.5,T])}const F=n._addInstanced(A,a,R.length,t,!0);for(let B=0;B<R.length;B++){const[T,W,N,L]=R[B];no.set(T,W,N),go.setFromAxisAngle(Kn,L),yo.set(1,1,1),Po.compose(no,go,yo),F.setMatrixAt(B,Po)}F.instanceMatrix.needsUpdate=!0;const I=n._trackGeo(nt({wBot:14,dBot:.38,wTop:14,dTop:.34,height:1.15,bevel:.08,tiers:1,zoneFace:1,zoneBevel:6})),E=32,D=n._addInstanced(I,a,E,t,!0);for(let B=0;B<E;B++){const T=(B+.5)/E*Math.PI*2;no.set(Math.cos(T)*161,18,Math.sin(T)*161),go.setFromAxisAngle(Kn,-T+Math.PI*.5),yo.set(1,1,1),Po.compose(no,go,yo),D.setMatrixAt(B,Po)}D.instanceMatrix.needsUpdate=!0,n._animables.push(B=>{for(let T=0;T<v.length;T++){const W=v[T],N=Math.sin(B*.95+W.phase)*7.5,L=Math.cos(B*.55+W.phase)*3.2,Z=Math.sin(B*.48+W.phase*1.3)*3.2;W.mesh.position.set(L,W.yBase+N,Z),W.mesh.rotation.y=B*.35+W.phase}}),n._registerCircleDeck(0,0,165,18),n._registerAnnulusDeck(0,0,398,462,22)}function Yo(n,t,e,o,a){for(let s=0;s<t.length;s+=3){const r=t[s],c=t[s+1],l=t[s+2],u=Math.hypot(r,c,l);!Number.isFinite(u)||u<1e-6?(t[s]=0,t[s+1]=1,t[s+2]=0):(t[s]=r/u,t[s+1]=c/u,t[s+2]=l/u)}const i=new oe;return i.setAttribute("position",new qt(n,3)),i.setAttribute("normal",new qt(t,3)),i.setAttribute("uv",new qt(e,2)),i.setAttribute("aZone",new qt(o,1)),a&&a.length>0&&i.setIndex(a),i.computeBoundingSphere(),i}function jt(n,t,e,o,a,i,s,r,c,l=0,u=null){const d=s[0]-i[0],m=s[1]-i[1],p=s[2]-i[2],h=r[0]-i[0],f=r[1]-i[1],v=r[2]-i[2];let g=m*v-p*f,_=p*h-d*v,x=d*f-m*h;const S=Math.hypot(g,_,x);S<1e-6?(g=0,_=1,x=0):(g/=S,_/=S,x/=S);const b=Math.hypot(d,m,p),M=Math.hypot(c[0]-i[0],c[1]-i[1],c[2]-i[2]),y=u?u[0]:0,w=u?u[1]:0,C=u?u[2]:b,P=u?u[3]:M,k=n.length/3;n.push(i[0],i[1],i[2],s[0],s[1],s[2],r[0],r[1],r[2],c[0],c[1],c[2]);for(let A=0;A<4;A++)t.push(g,_,x),o.push(l);e.push(y,w,C,w,C,P,y,P),a.push(k,k+1,k+2,k,k+2,k+3)}function Xa(n,t,e,o,a,i,s,r,c=0,l=null){const u=s[0]-i[0],d=s[1]-i[1],m=s[2]-i[2],p=r[0]-i[0],h=r[1]-i[1],f=r[2]-i[2];let v=d*f-m*h,g=m*p-u*f,_=u*h-d*p;const x=Math.hypot(v,g,_)||1;v/=x,g/=x,_/=x;const S=n.length/3;n.push(i[0],i[1],i[2],s[0],s[1],s[2],r[0],r[1],r[2]);for(let b=0;b<3;b++)t.push(v,g,_),o.push(c);if(l)e.push(l[0][0],l[0][1],l[1][0],l[1][1],l[2][0],l[2][1]);else{const b=Math.hypot(u,d,m),M=Math.hypot(p,h,f);e.push(0,0,b,0,b*.5,M)}a.push(S,S+1,S+2)}function Ih(n,t,e,o=0){const a=[],i=[],s=[],r=[],c=[],l=Math.max(0,Math.min(o,t*.42,e*.42)),u=[];if(l>.05){const f=[[-t+l,e],[t-l,e],[t,e-l],[t,-e+l],[t-l,-e],[-t+l,-e],[-t,-e+l],[-t,e-l]];for(const v of f)u.push(v)}else u.push([-t,e],[t,e],[t,-e],[-t,-e]);const d=u.length,m=[];for(let f=0;f<d;f++){const v=u[(f-1+d)%d],g=u[f],_=u[(f+1)%d],x=g[0]-v[0],S=g[1]-v[1],b=Math.hypot(x,S)||1,M=-S/b,y=x/b,w=_[0]-g[0],C=_[1]-g[1],P=Math.hypot(w,C)||1,k=-C/P,A=w/P;let R=M+k,F=y+A;const I=Math.hypot(R,F)||1;R/=I,F/=I;const E=Math.max(.45,R*k+F*A);m.push([R/E,F/E])}const p=n.length,h=new Float32Array(p+1);for(let f=0;f<p;f++){const v=n[f],g=n[(f+1)%p];h[f+1]=h[f]+Math.hypot(g.dr-v.dr,g.dy-v.dy)}for(let f=0;f<p;f++){const v=n[f],g=n[(f+1)%p],_=g.dr-v.dr,x=g.dy-v.dy,S=Math.hypot(_,x);if(S<1e-5)continue;const b=x/S,M=-_/S,y=v.zone??0;let w=0;for(let C=0;C<d;C++){const P=(C+1)%d,k=u[C],A=u[P],R=m[C],F=m[P],I=k[0]+R[0]*v.dr,E=k[1]+R[1]*v.dr,D=A[0]+F[0]*v.dr,B=A[1]+F[1]*v.dr,T=k[0]+R[0]*g.dr,W=k[1]+R[1]*g.dr,N=A[0]+F[0]*g.dr,L=A[1]+F[1]*g.dr,Z=A[0]-k[0],V=A[1]-k[1],H=Math.hypot(Z,V)||1,O=-V/H,U=Z/H,q=O*b,Y=M,tt=U*b,at=Math.hypot(D-I,B-E),st=a.length/3;a.push(I,v.dy,E,D,v.dy,B,N,g.dy,L,T,g.dy,W);for(let it=0;it<4;it++)i.push(q,Y,tt),r.push(y);s.push(w,h[f],w+at,h[f],w+at,h[f+1],w,h[f+1]),c.push(st,st+1,st+2,st,st+2,st+3),w+=at}}return Yo(a,i,s,r,c)}function As({width:n=180,depth:t=120,height:e=46,overhang:o=16,eaveCurve:a=1,roofThick:i=3.2,doubleEave:s=!1,dougongCount:r=14,ridgeOrnament:c=!0,zoneRoof:l=6,zoneRidge:u=6,zoneBracket:d=1,zoneUnder:m=2}={}){const p=[],h=(f,v,g,_,x,S,b,M)=>{const y=[],w=[],C=[],P=[],k=[],A=[],R=f*.5+_,F=v*.5+_,I=Math.max(4,R-F*.85),E=28,D=16,B=(L,Z,V)=>{const H=Math.pow(Math.abs(L)*Math.abs(Z),1.6),O=1+.08*a*H,U=L*R*O,q=Z*F*O,Y=Math.max(0,Math.abs(U)-I),tt=Math.max(1e-4,R*O-I),at=Y/tt,st=Math.abs(q)/Math.max(1e-4,F*O),it=Math.min(1,Math.max(at,st)),J=Math.pow(1-it,1.55),Q=Math.pow(Math.max(0,it-.65)/.35,2)*g*.14*a,et=g*.24*a*Math.pow(Math.abs(L)*Math.abs(Z),2.2)*it,gt=J*g+Q+et;return[U,M+(V?gt:gt-x),q]},T=L=>{const Z=w.length/3,V=E+1;for(let H=0;H<=D;H++){const O=H/D*2-1;for(let U=0;U<=E;U++){const q=U/E*2-1,Y=B(q,O,L),tt=Math.max(-1,q-.015),at=Math.min(1,q+.015),st=Math.max(-1,O-.015),it=Math.min(1,O+.015),J=B(tt,O,L),Q=B(at,O,L),et=B(q,st,L),gt=B(q,it,L),_t=Q[0]-J[0],St=Q[1]-J[1],kt=Q[2]-J[2],Rt=gt[0]-et[0],Et=gt[1]-et[1],te=gt[2]-et[2];let Ht=Et*kt-te*St,Wt=te*_t-Rt*kt,Kt=Rt*St-Et*_t;L||(Ht=-Ht,Wt=-Wt,Kt=-Kt);const Xt=Math.hypot(Ht,Wt,Kt);Xt<1e-6?(Ht=0,Wt=L?1:-1,Kt=0):(Ht/=Xt,Wt/=Xt,Kt/=Xt),w.push(Y[0],Y[1],Y[2]),C.push(Ht,Wt,Kt),P.push(Y[0],Y[2]),k.push(L?l:m)}}for(let H=0;H<D;H++)for(let O=0;O<E;O++){const U=Z+H*V+O,q=U+1,Y=U+V,tt=Y+1;L?A.push(U,Y,q,q,Y,tt):A.push(U,q,Y,q,tt,Y)}};T(!0),T(!1);const W=[...Array.from({length:E},(L,Z)=>[Z/E*2-1,1,(Z+1)/E*2-1,1]),...Array.from({length:D},(L,Z)=>[1,1-Z/D*2,1,1-(Z+1)/D*2]),...Array.from({length:E},(L,Z)=>[1-Z/E*2,-1,1-(Z+1)/E*2,-1]),...Array.from({length:D},(L,Z)=>[-1,-1+Z/D*2,-1,-1+(Z+1)/D*2])];for(const[L,Z,V,H]of W){const O=B(L,Z,!0),U=B(V,H,!0),q=B(L,Z,!1),Y=B(V,H,!1);jt(w,C,P,k,A,q,Y,U,O,u)}y.push(Yo(w,C,P,k,A));const N=Math.max(6,Math.round(f/14));for(let L=0;L<=N;L++){const Z=-.92+L/N*1.84;for(const V of[-1,1]){const H=B(Z*(I/R),V*.04,!0),O=B(Z*.96,V*.52,!0),U=B(Z,V*.98,!0),q=nt({wBot:1.4,dBot:Math.hypot(O[0]-H[0],O[2]-H[2])+2,wTop:1,dTop:Math.hypot(O[0]-H[0],O[2]-H[2])+2,height:1.6,bevel:.3,zoneFace:u,zoneBevel:d}),Y=Math.atan2(H[1]-O[1],Math.abs(O[2]-H[2]));q.rotateX(V*Y),q.translate((H[0]+O[0])*.5,(H[1]+O[1])*.5-.3,(H[2]+O[2])*.5),y.push(q);const tt=nt({wBot:1.4,dBot:Math.hypot(U[0]-O[0],U[2]-O[2])+2,wTop:1,dTop:Math.hypot(U[0]-O[0],U[2]-O[2])+2,height:1.6,bevel:.3,zoneFace:u,zoneBevel:d}),at=Math.atan2(O[1]-U[1],Math.abs(U[2]-O[2]));tt.rotateX(V*at),tt.translate((O[0]+U[0])*.5,(O[1]+U[1])*.5-.3,(O[2]+U[2])*.5),y.push(tt)}}if(S){const L=nt({wBot:I*2.08,dBot:4.8,wTop:I*2.02,dTop:3.2,height:4.2,bevel:1,tiers:2,setbackRatio:.85,zoneFace:u,zoneBevel:d});if(L.translate(0,M+g-.5,0),y.push(L),c)for(const Z of[-1,1]){const V=nt({wBot:5.5,dBot:5.2,wTop:2.2,dTop:2.8,height:g*.28,bevel:1,tiers:3,setbackRatio:.82,zoneFace:u,zoneBevel:d});V.rotateZ(Z*-.28),V.translate(Z*(I+1.5),M+g+1.5,0),y.push(V)}}for(const L of[-1,1])for(const Z of[-1,1]){const V=B(L*(I/R),0,!0),H=B(L,Z,!0),O=H[0]-V[0],U=H[1]-V[1],q=H[2]-V[2],Y=Math.hypot(O,U,q),tt=nt({wBot:3.6,dBot:Y,wTop:2.2,dTop:Y*.96,height:3.2,bevel:.8,zoneFace:u,zoneBevel:d}),at=Math.atan2(O,q),st=Math.atan2(-U,Math.hypot(O,q));if(tt.rotateX(st),tt.rotateY(at),tt.translate((V[0]+H[0])*.5,(V[1]+H[1])*.5-.5,(V[2]+H[2])*.5),y.push(tt),c){const it=nt({wBot:3.2,dBot:3.2,wTop:1.2,dTop:1.2,height:4.5,bevel:.6,tiers:2,zoneFace:u,zoneBevel:d});it.translate(H[0]*.96,H[1]+.5,H[2]*.96),y.push(it)}}if(r>0){const L=f*.5,Z=v*.5,V=Math.max(4,Math.round(r)),H=Math.max(3,Math.round(r*(v/Math.max(1,f)))),O=(U,q,Y)=>{const tt=nt({wBot:3.2,dBot:3.2,wTop:6.4,dTop:6.8,height:5.2,bevel:.7,tiers:3,setbackRatio:1.18,zoneFace:d,zoneBevel:m});tt.rotateY(Y),tt.translate(U,M-5.2,q),y.push(tt)};for(let U=0;U<V;U++){const q=((U+.5)/V-.5)*(f*.88);O(q,Z-1.5,0),O(q,-Z+1.5,Math.PI)}for(let U=0;U<H;U++){const q=((U+.5)/H-.5)*(v*.84);O(L-1.5,q,Math.PI*.5),O(-L+1.5,q,-Math.PI*.5)}}return y};return s?(p.push(...h(n*1.16,t*1.18,e*.58,o*.95,i,!1,!0,0)),p.push(...h(n*.84,t*.82,e,o*.9,i,!0,!0,e*.42))):p.push(...h(n,t,e,o,i,!0,!0,0)),rt(p)}function Jn({width:n=300,depth:t=300,height:e=36,taludFrac:o=.44,taludSlope:a=14,tableroRecess:i=4.5,corniceOut:s=3.6,bevel:r=4,pilasterCount:c=12,capTop:l=!0,zoneTalud:u=0,zoneTablero:d=3,zoneFrame:m=6,zoneCornice:p=1}={}){const h=[],f=n*.5,v=t*.5,g=e*o,_=Math.max(1.5,e*.075),x=Math.max(2.2,e*.1),S=g+_,b=e-x,M=[{dr:-f*.4,dy:0,zone:u},{dr:a,dy:0,zone:u},{dr:0,dy:g,zone:p},{dr:s*.75,dy:g,zone:m},{dr:s*.75,dy:S,zone:m},{dr:-i,dy:S,zone:d},{dr:-i,dy:b,zone:m},{dr:s,dy:b,zone:m},{dr:s,dy:e-1,zone:m},{dr:s-1.2,dy:e,zone:u},{dr:-f*.4,dy:e,zone:u}];if(h.push(Ih(M,f,v,r)),l){const k=nt({wBot:n+s*1.4,dBot:t+s*1.4,wTop:n+s*1.3,dTop:t+s*1.3,height:2,bevel:r,tiers:1,zoneFace:u,zoneBevel:m});k.translate(0,e-2,0),h.push(k)}const y=Math.max(2,b-S),w=Math.max(2,Math.round(c)),C=Math.max(2,Math.round(c*(t/Math.max(1,n)))),P=Math.min(8,(n-r*2)/(w*2.4));for(let k=0;k<w;k++){const A=((k+.5)/w-.5)*(n-r*2.5);for(const R of[-1,1]){const F=nt({wBot:P,dBot:i+1.2,wTop:P*.9,dTop:i+1,height:y,bevel:P*.22,tiers:1,zoneFace:m,zoneBevel:p});F.translate(A,S,R*(v-i*.45)),h.push(F)}}for(let k=0;k<C;k++){const A=((k+.5)/C-.5)*(t-r*2.5);for(const R of[-1,1]){const F=nt({wBot:i+1.2,dBot:P,wTop:i+1,dTop:P*.9,height:y,bevel:P*.22,tiers:1,zoneFace:m,zoneBevel:p});F.translate(R*(f-i*.45),S,A),h.push(F)}}return rt(h)}function _l({baseWidth:n=520,height:t=340,steppedBaseH:e=44,steppedTiers:o=3,cleftWidth:a=34,capGap:i=18,capHeight:s=52,skirtDrop:r=-48,includeCap:c=!0,zoneFace:l=0,zoneRib:u=1,zoneCleft:d=3,zoneCap:m=6}={}){const p=[],h=nt({wBot:n*1.1,dBot:n*1.1,wTop:n*.96,dTop:n*.96,height:e-r,bevel:n*.04,tiers:Math.max(1,Math.min(4,o)),setbackRatio:.94,zoneFace:l,zoneBevel:m});h.translate(0,r,0),p.push(h);const f=t-s-i,v=Math.max(20,f-e*.7),g=n*(s/Math.max(1,t))*1.15,_=nt({wBot:n*.44,dBot:n*.44,wTop:g*.72,dTop:g*.72,height:v,bevel:12,tiers:3,setbackRatio:.88,zoneFace:d,zoneBevel:u});_.translate(0,e*.7,0),p.push(_);const x=a*.5,S=[],b=[],M=[],y=[],w=[],C=e*.72,P=f;for(const E of[-1,1])for(const D of[-1,1]){const B=E*x,T=E*(n*.47),W=D*x,N=D*(n*.47),L=E*(x*.35),Z=E*(g*.52),V=D*(x*.35),H=D*(g*.52),O=Math.min(B,T),U=Math.max(B,T),q=Math.min(W,N),Y=Math.max(W,N),tt=Math.min(L,Z),at=Math.max(L,Z),st=Math.min(V,H),it=Math.max(V,H),J=[O,C,q],Q=[U,C,q],et=[U,C,Y],gt=[O,C,Y],_t=[tt,P,st],St=[at,P,st],kt=[at,P,it],Rt=[tt,P,it],Et=E>0?l:d,te=E<0?l:d,Ht=D>0?l:d,Wt=D<0?l:d;jt(S,b,M,y,w,gt,et,kt,Rt,Ht),jt(S,b,M,y,w,Q,J,_t,St,Wt),jt(S,b,M,y,w,et,Q,St,kt,Et),jt(S,b,M,y,w,J,gt,Rt,_t,te),jt(S,b,M,y,w,Rt,kt,St,_t,m)}p.push(Yo(S,b,M,y,w));const k=n*.46,A=g*.5,R=Math.hypot((k-A)*1.414,P-C),F=Math.atan2((k-A)*1.414,P-C);for(let E=0;E<4;E++){const D=E/4*Math.PI*2+Math.PI*.25,B=nt({wBot:n*.045,dBot:n*.055,wTop:n*.022,dTop:n*.028,height:R,bevel:n*.009,tiers:2,setbackRatio:.9,zoneFace:u,zoneBevel:m});B.translate(0,-R*.5,0),B.rotateZ(F);const T=(k+A)*.5*1.38,W=(C+P)*.5;B.translate(T,W,0),B.rotateY(D),p.push(B)}const I=nt({wBot:g*1.18,dBot:g*1.18,wTop:g*1.04,dTop:g*1.04,height:12,bevel:g*.1,tiers:1,zoneFace:u,zoneBevel:m});if(I.translate(0,P-4,0),p.push(I),c){const E=[],D=[],B=[],T=[],W=[],N=g*.54,L=P+i,Z=t,V=[-N,L,-N],H=[N,L,-N],O=[N,L,N],U=[-N,L,N],q=[0,Z,0];Xa(E,D,B,T,W,U,O,q,m),Xa(E,D,B,T,W,O,H,q,m),Xa(E,D,B,T,W,H,V,q,m),Xa(E,D,B,T,W,V,U,q,m),jt(E,D,B,T,W,H,V,U,O,u),p.push(Yo(E,D,B,T,W))}return rt(p)}function _n({width:n=120,depth:t=48,colHeight:e=52,colCount:o=8,colRows:a=2,colRadius:i=3.2,pedimentHeight:s=22,entablatureHeight:r=14,stepsHeight:c=8,flutingCount:l=16,zoneMain:u=0,zoneTrim:d=6,zoneRecess:m=3}={}){const p=[],h=nt({wBot:n+10,dBot:t+10,wTop:n+2,dTop:t+2,height:c,bevel:1.5,tiers:3,setbackRatio:.96,zoneFace:u,zoneBevel:d});p.push(h);const f=Math.max(2,Math.round(o)),v=Math.max(1,Math.min(3,Math.round(a))),g=n-i*3.2,_=v>1?t-i*3.5:0,x=le({height:e,rTop:i*.84,rShaft:i,rBaseFlare:i*.42,flareHeight:e*.1,topFlare:i*.45,topFlareHeight:e*.1,radialSegs:24,heightSegs:14,flutingCount:l,flutingDepth:i*.11,capTop:!0,capBottom:!0,zoneVal:u}),S=nt({wBot:i*2.1,dBot:i*2.1,wTop:i*2.7,dTop:i*2.7,height:i*1.1,bevel:i*.35,tiers:2,setbackRatio:1.12,zoneFace:d,zoneBevel:u});for(let at=0;at<v;at++){const st=v===1?0:(at/(v-1)-.5)*_;for(let it=0;it<f;it++){if(at>0&&at<v-1&&it>0&&it<f-1)continue;const J=(it/(f-1)-.5)*g,Q=x.clone();Q.translate(J,c,st),p.push(Q);const et=S.clone();et.translate(J,c+e-i*.3,st),p.push(et)}}x.dispose(),S.dispose();const b=c+e+i*.7,M=nt({wBot:n+2,dBot:t+2,wTop:n+7,dTop:t+7,height:r,bevel:1.6,tiers:3,setbackRatio:1.03,zoneFace:u,zoneBevel:d});M.translate(0,b,0),p.push(M);const y=Math.max(4,f*2-1);for(let at=0;at<y;at++){const st=((at+.5)/y-.5)*(n-6),it=nt({wBot:2.4,dBot:2,wTop:2.4,dTop:2,height:r*.42,bevel:.4,zoneFace:d,zoneBevel:m});it.translate(st,b+r*.32,t*.5+1.8),p.push(it)}const w=b+r,C=n*.5+3.5,P=t*.5+3.5,k=[],A=[],R=[],F=[],I=[],E=[-C,w,P],D=[C,w,P],B=[0,w+s,P],T=[-C,w,-P],W=[C,w,-P],N=[0,w+s,-P];Xa(k,A,R,F,I,E,D,B,m),Xa(k,A,R,F,I,W,T,N,m),jt(k,A,R,F,I,E,B,N,T,u),jt(k,A,R,F,I,B,D,W,N,u),jt(k,A,R,F,I,T,W,D,E,u);const L=2.6,Z=2.4,V=[-C-Z,w-.4,P+Z],H=[C+Z,w-.4,P+Z],O=[0,w+s+L,P+Z],U=[-C-Z,w-.4,-P-Z],q=[C+Z,w-.4,-P-Z],Y=[0,w+s+L,-P-Z];jt(k,A,R,F,I,V,O,Y,U,d),jt(k,A,R,F,I,O,H,q,Y,d),jt(k,A,R,F,I,E,B,O,V,d),jt(k,A,R,F,I,B,D,H,O,d),p.push(Yo(k,A,R,F,I));const tt=[[0,w+s+L,P*.9,6.5,9],[-C*.95,w+.5,P*.92,4.5,6.5],[C*.95,w+.5,P*.92,4.5,6.5]];for(const[at,st,it,J,Q]of tt){const et=nt({wBot:J,dBot:J,wTop:J*.35,dTop:J*.35,height:Q,bevel:J*.18,tiers:2,zoneFace:d,zoneBevel:u});et.translate(at,st,it),p.push(et)}return rt(p)}function Lc({radius:n=210,height:t=190,thickness:e=18,oculusRadius:o=34,ribCount:a=24,cofferRings:i=5,cofferCols:s=24,steppedRings:r=4,radialSegs:c=64,latSegs:l=20,zoneOuter:u=0,zoneRib:d=6,zoneCoffer:m=3,zoneOculus:p=6}={}){const h=[],f=Math.max(16,Math.round(c)),v=Math.max(8,Math.round(l)),g=Math.max(o+8,n-e),_=Math.max(20,t-e*.65),x=Math.min(.85,o/Math.max(1,n)),S=Math.asin(x),b=Math.PI*.5;{const C=[],P=[],k=[],A=[],R=[];for(let I=0;I<=v;I++){const E=I/v,D=b-E*(b-S),B=Math.sin(D)*n,T=Math.cos(D)*t,W=E<.38?Math.floor((.38-E)*r/.38)*(e*.22):0,N=B+W,L=Math.sin(D)/Math.max(1,n),Z=Math.cos(D)/Math.max(1,t),V=Math.hypot(L,Z)||1;for(let H=0;H<=f;H++){const O=H/f*Math.PI*2,U=Math.cos(O),q=Math.sin(O);C.push(U*N,T,q*N),P.push(U*L/V,Z/V,q*L/V),k.push(O*n,E*t),A.push(E<.38?d:u)}}const F=f+1;for(let I=0;I<v;I++)for(let E=0;E<f;E++){const D=I*F+E,B=D+1,T=D+F,W=T+1;R.push(D,T,B,B,T,W)}h.push(Yo(C,P,k,A,R))}{const C=[],P=[],k=[],A=[],R=[],F=Math.max(8,Math.round(s)),I=Math.max(2,Math.round(i)),E=S+.08,D=b-.05,B=(T,W,N=0)=>{const L=Math.sin(T)*(g+N),Z=Math.cos(T)*(_+N*.5);return[Math.cos(W)*L,Z,Math.sin(W)*L]};for(let T=0;T<I;T++){const W=T/I,N=(T+1)/I,L=D-W*(D-E),Z=D-N*(D-E),V=(L-Z)*.16;for(let H=0;H<F;H++){const O=H/F*Math.PI*2,U=(H+1)/F*Math.PI*2,q=(U-O)*.14,Y=B(L,O,0),tt=B(L,U,0),at=B(Z,U,0),st=B(Z,O,0),it=Math.min(e*.42,6.5),J=B(L-V,O+q,it),Q=B(L-V,U-q,it),et=B(Z+V,U-q,it),gt=B(Z+V,O+q,it);jt(C,P,k,A,R,Y,J,Q,tt,d),jt(C,P,k,A,R,tt,Q,et,at,d),jt(C,P,k,A,R,at,et,gt,st,d),jt(C,P,k,A,R,st,gt,J,Y,d),jt(C,P,k,A,R,J,gt,et,Q,m)}}for(let T=0;T<F;T++){const W=T/F*Math.PI*2,N=(T+1)/F*Math.PI*2,L=B(E,W,0),Z=B(E,N,0),V=B(S,N,0),H=B(S,W,0);jt(C,P,k,A,R,L,H,V,Z,d)}h.push(Yo(C,P,k,A,R))}const M=Math.max(4,Math.round(a));for(let C=0;C<M;C++){const P=C/M*Math.PI*2,k=8,A=[],R=[],F=[],I=[],E=[],D=Math.max(2.2,n*2*Math.PI/(M*5.2)),B=Math.max(3.5,e*.34);for(let T=0;T<k;T++){const W=b-T/k*(b-S),N=b-(T+1)/k*(b-S),L=Math.sin(W)*(n-1.5),Z=Math.cos(W)*t,V=L+B,H=Math.sin(N)*(n-1.5),O=Math.cos(N)*t,U=H+B,q=Math.cos(P),Y=Math.sin(P),tt=-Y*D,at=q*D,st=[q*L-tt,Z,Y*L-at],it=[q*L+tt,Z,Y*L+at],J=[q*H-tt,O,Y*H-at],Q=[q*H+tt,O,Y*H+at],et=[q*V-tt*.72,Z+1.2,Y*V-at*.72],gt=[q*V+tt*.72,Z+1.2,Y*V+at*.72],_t=[q*U-tt*.72,O+1.2,Y*U-at*.72],St=[q*U+tt*.72,O+1.2,Y*U+at*.72];jt(A,R,F,I,E,et,gt,St,_t,d),jt(A,R,F,I,E,st,et,_t,J,d),jt(A,R,F,I,E,gt,it,Q,St,d)}h.push(Yo(A,R,F,I,E))}const y=Math.cos(S)*t,w=le({height:e*.85,rTop:o+7,rShaft:o+9,rBaseFlare:2,flareHeight:4,radialSegs:48,heightSegs:4,capTop:!1,capBottom:!1,zoneVal:p});w.translate(0,y-e*.45,0),h.push(w);{const C=[],P=[],k=[],A=[],R=[],F=Math.sin(S)*g,I=Math.sin(S)*n,E=Math.cos(S)*t,D=Math.cos(S)*_;for(let B=0;B<f;B++){const T=B/f*Math.PI*2,W=(B+1)/f*Math.PI*2,N=[Math.cos(T)*F,D,Math.sin(T)*F],L=[Math.cos(W)*F,D,Math.sin(W)*F],Z=[Math.cos(W)*I,E,Math.sin(W)*I],V=[Math.cos(T)*I,E,Math.sin(T)*I];jt(C,P,k,A,R,N,V,Z,L,p)}h.push(Yo(C,P,k,A,R))}return rt(h)}function jo({width:n=64,runLength:t=180,height:e=90,flightCount:o=3,stepsPerFlight:a=14,landingDepth:i=14,balustradeWidth:s=2.6,balustradeHeight:r=1.15,skirtDrop:c=0,zoneTread:l=0,zoneRiser:u=1,zoneBalustrade:d=6}={}){const m=[],p=Math.max(1,Math.round(o)),h=Math.max(2,Math.round(a)),f=Math.max(0,p-1),v=f*i,_=Math.max(10,t-v)/p,x=e/p,S=_/h,b=x/h,y=Math.max(4,n-s*2)*.5,w=[],C=[],P=[],k=[],A=[];let R=0,F=0;for(let I=0;I<p;I++){const E=R,D=F;for(let W=0;W<h;W++){const N=R,L=R+b,Z=F,V=F-S;jt(w,C,P,k,A,[-y,N,Z],[y,N,Z],[y,L,Z],[-y,L,Z],u),jt(w,C,P,k,A,[-y,L,Z],[y,L,Z],[y,L,V],[-y,L,V],l),R=L,F=V}const B=R,T=F;jt(w,C,P,k,A,[y,c,D],[y,c,T],[y,B,T],[y,E,D],u),jt(w,C,P,k,A,[-y,c,T],[-y,c,D],[-y,E,D],[-y,B,T],u);for(const W of[-1,1]){const N=W*(y+s*.5),L=N-W*(s*.5),Z=N+W*(s*.5),V=Math.min(L,Z),H=Math.max(L,Z),O=[V,E+r,D],U=[H,E+r,D],q=[V,B+r,T],Y=[H,B+r,T];jt(w,C,P,k,A,O,U,Y,q,d),jt(w,C,P,k,A,[H,c,D],[H,c,T],Y,U,d),jt(w,C,P,k,A,[V,c,T],[V,c,D],O,q,d),jt(w,C,P,k,A,[V,c,D],[H,c,D],U,O,d)}if(I<f){const W=F,N=F-i;jt(w,C,P,k,A,[-y,R,W],[y,R,W],[y,R,N],[-y,R,N],l),jt(w,C,P,k,A,[y,c,W],[y,c,N],[y,R,N],[y,R,W],u),jt(w,C,P,k,A,[-y,c,N],[-y,c,W],[-y,R,W],[-y,R,N],u);for(const L of[-1,1]){const Z=L*(y+s*.5),V=nt({wBot:s,dBot:i,wTop:s*.9,dTop:i,height:R+r-c,bevel:.25,zoneFace:d,zoneBevel:u});V.translate(Z,c,(W+N)*.5),m.push(V);const H=nt({wBot:s*1.45,dBot:s*1.45,wTop:s*1.15,dTop:s*1.15,height:r*1.85,bevel:.35,tiers:2,zoneFace:d,zoneBevel:u});H.translate(Z,R,W-i*.5),m.push(H)}F=N}}for(const I of[-1,1]){const E=I*(y+s*.5),D=nt({wBot:s*1.5,dBot:s*1.5,wTop:s*1.15,dTop:s*1.15,height:r*1.9,bevel:.35,tiers:2,zoneFace:d,zoneBevel:u});D.translate(E,0,0),m.push(D);const B=nt({wBot:s*1.5,dBot:s*1.5,wTop:s*1.15,dTop:s*1.15,height:r*1.9,bevel:.35,tiers:2,zoneFace:d,zoneBevel:u});B.translate(E,R,F),m.push(B)}return jt(w,C,P,k,A,[y,c,F],[-y,c,F],[-y,R,F],[y,R,F],u),m.unshift(Yo(w,C,P,k,A)),rt(m)}const ha=new zt,ma=new Ut,wn=new uo,fa=new z,pa=new z,wl=new z(0,1,0);function rr(n){if(typeof n=="function")return n;let t=2463534242;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Gc(n,t,e,o,a){for(let s=0;s<t.length;s+=3){const r=t[s],c=t[s+1],l=t[s+2],u=Math.hypot(r,c,l);!Number.isFinite(u)||u<1e-6?(t[s]=0,t[s+1]=1,t[s+2]=0):(t[s]=r/u,t[s+1]=c/u,t[s+2]=l/u)}const i=new oe;return i.setAttribute("position",new qt(n,3)),i.setAttribute("normal",new qt(t,3)),i.setAttribute("uv",new qt(e,2)),i.setAttribute("aZone",new qt(o,1)),a&&a.length>0&&i.setIndex(a),i.computeBoundingSphere(),i}function ti(n,t,e,o,a,i,s,r,c,l=0){const u=s[0]-i[0],d=s[1]-i[1],m=s[2]-i[2],p=r[0]-i[0],h=r[1]-i[1],f=r[2]-i[2];let v=d*f-m*h,g=m*p-u*f,_=u*h-d*p;const x=Math.hypot(v,g,_)||1;v/=x,g/=x,_/=x;const S=Math.hypot(u,d,m),b=Math.hypot(c[0]-i[0],c[1]-i[1],c[2]-i[2]),M=n.length/3;n.push(i[0],i[1],i[2],s[0],s[1],s[2],r[0],r[1],r[2],c[0],c[1],c[2]);for(let y=0;y<4;y++)t.push(v,g,_),o.push(l);e.push(0,0,S,0,S,b,0,b),a.push(M,M+1,M+2,M,M+2,M+3)}const Eh=`
#include <common>
#include <logdepthbuf_pars_vertex>

attribute float aZone;

uniform float uTime;
uniform float uMode; // 0=tree wind sway, 1=bird wing flap, 2=lantern/banner, 3=shuttle craft

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vZone;
varying float vSeed;
varying vec2 vUv;

void main() {
  vUv = uv;
  vZone = aZone;
  vec3 p = position;
  vec3 n = normal;

  #ifdef USE_INSTANCING
    mat4 instM = instanceMatrix;
    float seed = fract(sin(dot(instM[3].xyz, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  #else
    mat4 instM = mat4(1.0);
    float seed = 0.37;
  #endif
  vSeed = seed;

  if (uMode < 0.5) {
    // Tree gentle canopy wind sway above trunk base
    float hMask = smoothstep(2.0, 11.0, p.y);
    float phase = uTime * 1.4 + seed * 6.2831;
    p.x += sin(phase) * 0.28 * hMask;
    p.z += cos(phase * 0.87) * 0.22 * hMask;
  } else if (uMode < 1.5) {
    // Bird wing-flap animation along X wingspan
    float wingDist = abs(p.x);
    float flap = sin(uTime * 8.5 + seed * 18.0) * 0.55 * smoothstep(0.1, 0.85, wingDist);
    p.y += flap;
  } else if (uMode < 2.5 && aZone > 1.5) {
    // Ceremonial silk banner flutter
    float flutter = sin(uTime * 3.8 + p.y * 0.7 + seed * 12.0) * 0.35 * smoothstep(0.0, 1.0, uv.x);
    p.z += flutter;
    p.x += flutter * 0.35;
  }

  vec4 structPos = instM * vec4(p, 1.0);
  vec4 worldPos = modelMatrix * structPos;
  mat3 inst3 = mat3(instM);
  vec3 sqScale = max(vec3(
    dot(inst3[0], inst3[0]),
    dot(inst3[1], inst3[1]),
    dot(inst3[2], inst3[2])
  ), vec3(1e-6));
  vec3 rawN = inst3 * (n / sqScale);
  vec3 instNorm = dot(rawN, rawN) > 1e-10 ? normalize(rawN) : vec3(0.0, 1.0, 0.0);
  vec3 worldN = mat3(modelMatrix) * instNorm;

  vWorldPos = worldPos.xyz;
  vWorldNormal = dot(worldN, worldN) > 1e-10 ? normalize(worldN) : vec3(0.0, 1.0, 0.0);
  gl_Position = projectionMatrix * viewMatrix * worldPos;
  #include <logdepthbuf_vertex>
}
`,Nh=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform float uMode;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyColor;
uniform vec3 uGroundColor;
uniform vec3 uPrimaryTint;
uniform vec3 uSecondaryTint;
uniform vec3 uGlowTint;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vZone;
varying float vSeed;
varying vec2 vUv;

void main() {
  vec3 N = dot(vWorldNormal, vWorldNormal) > 1e-10 ? normalize(vWorldNormal) : vec3(0.0, 1.0, 0.0);
  if (!gl_FrontFacing) N = -N;
  vec3 L = dot(uSunDir, uSunDir) > 1e-10 ? normalize(uSunDir) : vec3(0.0, 1.0, 0.0);
  vec3 toCam = cameraPosition - vWorldPos;
  vec3 V = dot(toCam, toCam) > 1e-10 ? normalize(toCam) : vec3(0.0, 0.0, 1.0);
  float NdotL = max(dot(N, L), 0.0);
  float hemiUp = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 ambient = mix(uGroundColor, uSkyColor, hemiUp);

  vec3 col = vec3(0.5);
  if (uMode < 0.5) {
    // Trees: Zone 0 = trunk bark, Zone 1 = foliage canopy
    vec3 bark = uSecondaryTint * (0.85 + 0.3 * vSeed);
    vec3 leaf = uPrimaryTint * (0.82 + 0.36 * fract(vSeed * 7.3));
    vec3 alb = vZone < 0.5 ? bark : leaf;
    float sss = vZone >= 0.5 ? pow(max(dot(V, -L), 0.0), 3.0) * 0.25 : 0.0;
    col = alb * (uSunColor * (NdotL + sss) + ambient * 0.95);
  } else if (uMode < 1.5) {
    // Birds: sunlit crisp white/gold plumage
    vec3 alb = mix(uPrimaryTint, uSecondaryTint, vSeed);
    col = alb * (uSunColor * (NdotL * 0.85 + 0.25) + ambient * 1.15);
  } else if (uMode < 2.5) {
    // Lantern flames / helipad H-marks / banners
    if (vZone < 1.5) {
      float flicker = 0.88 + 0.12 * sin(uTime * 6.5 + vSeed * 25.0);
      col = uGlowTint * (1.55 * flicker);
    } else {
      vec3 bannerAlb = mix(uPrimaryTint, uSecondaryTint, step(0.5, vSeed));
      col = bannerAlb * (uSunColor * (NdotL * 0.8 + 0.25) + ambient * 1.0);
    }
  } else {
    // Orbital / surface shuttle craft: Zone 0=hull, Zone 1=trim, Zone 3/5=cockpit/engine glow
    if (vZone > 2.5) {
      float pulse = 0.85 + 0.15 * sin(uTime * 5.0 + vSeed * 19.0);
      col = uGlowTint * (2.1 * pulse);
    } else {
      vec3 alb = vZone > 0.5 ? uSecondaryTint : uPrimaryTint;
      vec3 H = normalize(L + V);
      float spec = pow(max(dot(N, H), 0.0), 48.0) * 0.85;
      col = alb * (uSunColor * NdotL + ambient * 0.9) + uSunColor * spec;
    }
  }

  gl_FragColor = vec4(col, 1.0);
  #include <logdepthbuf_fragment>
}
`;function Qa(n,t,e,o,a,i=!1){const s=new It({vertexShader:Eh,fragmentShader:Nh,side:i?Tt:ea,uniforms:{uTime:{value:0},uMode:{value:t},uSunDir:{value:new z(.3,.7,-.6).normalize()},uSunColor:{value:new ot(1.05,1,.94)},uSkyColor:{value:new ot(.28,.42,.62)},uGroundColor:{value:new ot(.14,.16,.18)},uPrimaryTint:{value:new ot(e)},uSecondaryTint:{value:new ot(o)},uGlowTint:{value:new ot(a)}}});return n._trackMat(s)}function Lh(n=12,t=1.15){const e=[],o=Math.max(2,Math.round(n/3)+1),a=nt({wBot:n,dBot:.36,wTop:n,dTop:.3,height:.18,bevel:.05,zoneFace:6,zoneBevel:1});a.translate(0,t-.18,0),e.push(a);const i=nt({wBot:n,dBot:.42,wTop:n,dTop:.36,height:.22,bevel:.05,zoneFace:0,zoneBevel:1});e.push(i);for(let s=0;s<o;s++){const r=(s/(o-1)-.5)*(n-.5),c=s===0||s===o-1,l=nt({wBot:c?.52:.26,dBot:c?.52:.26,wTop:c?.44:.22,dTop:c?.44:.22,height:c?t*1.16:t-.16,bevel:.06,zoneFace:c?6:1,zoneBevel:0});l.translate(r,.15,0),e.push(l)}return rt(e)}function Gh(n="eastern"){const t=[],e=nt({wBot:5.6,dBot:3.4,wTop:4.8,dTop:2.8,height:.65,bevel:.2,tiers:2,zoneFace:0,zoneBevel:6});t.push(e);for(const a of[-1,1]){const i=nt({wBot:.9,dBot:1.4,wTop:.82,dTop:1.3,height:3.9,bevel:.14,zoneFace:1,zoneBevel:6});i.translate(a*1.65,.6,0),t.push(i)}const o=nt({wBot:2.5,dBot:.8,wTop:2.5,dTop:.8,height:3.7,bevel:.1,zoneFace:3,zoneBevel:2});if(o.translate(0,.6,0),t.push(o),n==="eastern"||n==="khmer"||n==="indian"){const a=As({width:5.4,depth:2.8,height:1.6,overhang:.8,roofThick:.35,dougongCount:3,ridgeOrnament:!0,zoneRoof:6,zoneRidge:6,zoneBracket:1});a.translate(0,4.4,0),t.push(a)}else{const a=nt({wBot:5.4,dBot:2.2,wTop:n==="gothic"?2.4:5.8,dTop:2.4,height:n==="gothic"?2.2:1.1,bevel:.25,tiers:2,zoneFace:6,zoneBevel:1});a.translate(0,4.4,0),t.push(a)}return rt(t)}function Wh(n="eastern"){const t=[],e=nt({wBot:1.3,dBot:1.3,wTop:.72,dTop:.72,height:.8,bevel:.16,tiers:2,zoneFace:0,zoneBevel:6});t.push(e);const o=le({height:2.2,rTop:.22,rShaft:.24,rBaseFlare:.12,flareHeight:.4,radialSegs:10,heightSegs:4,zoneVal:1});o.translate(0,.8,0),t.push(o);const a=nt({wBot:.9,dBot:.9,wTop:1.05,dTop:1.05,height:.85,bevel:.18,zoneFace:3,zoneBevel:6});a.translate(0,2.9,0),t.push(a);const i=nt({wBot:n==="eastern"?1.7:1.3,dBot:n==="eastern"?1.7:1.3,wTop:.25,dTop:.25,height:.75,bevel:.18,tiers:2,zoneFace:6,zoneBevel:1});return i.translate(0,3.7,0),t.push(i),rt(t)}function Oh(n="eastern"){const t=[];if(n==="eastern"||n==="khmer"||n==="indian"){const e=nt({wBot:12.5,dBot:12.5,wTop:11,dTop:11,height:1.6,bevel:1.8,tiers:2,zoneFace:0,zoneBevel:6});t.push(e);for(const a of[-1,1])for(const i of[-1,1]){const s=le({height:6.2,rTop:.42,rShaft:.46,rBaseFlare:.18,flareHeight:.6,radialSegs:12,heightSegs:4,zoneVal:4});s.translate(a*3.6,1.5,i*3.6),t.push(s)}const o=As({width:11.5,depth:11.5,height:4.8,overhang:2.2,roofThick:.45,doubleEave:n==="eastern",dougongCount:4,ridgeOrnament:!0,zoneRoof:6,zoneRidge:6,zoneBracket:1});o.translate(0,7.6,0),t.push(o)}else if(n==="western"||n==="petra"){const e=_n({width:12,depth:10,colHeight:6.2,colCount:4,colRows:2,colRadius:.42,pedimentHeight:2.6,entablatureHeight:1.6,stepsHeight:1.2,flutingCount:10,zoneMain:0,zoneTrim:6,zoneRecess:3});t.push(e)}else if(n==="gothic"){const e=nt({wBot:8.5,dBot:11.5,wTop:8.2,dTop:11.2,height:6.8,bevel:.5,zoneFace:0,zoneBevel:3});t.push(e);const o=nt({wBot:9.2,dBot:12.2,wTop:.8,dTop:9.5,height:6.2,bevel:.4,zoneFace:1,zoneBevel:6});o.translate(0,6.7,0),t.push(o)}else{const e=nt({wBot:12,dBot:12,wTop:9.8,dTop:9.8,height:2.2,bevel:1.2,tiers:2,zoneFace:0,zoneBevel:6});t.push(e);for(const a of[-1,1])for(const i of[-1,1]){const s=nt({wBot:1.8,dBot:1.8,wTop:1.5,dTop:1.5,height:5.5,bevel:.25,zoneFace:0,zoneBevel:1});s.translate(a*3.4,2.1,i*3.4),t.push(s)}const o=nt({wBot:10.6,dBot:10.6,wTop:4.5,dTop:4.5,height:3.8,bevel:1.8,tiers:2,zoneFace:6,zoneBevel:5});o.translate(0,7.5,0),t.push(o)}return rt(t)}function Uh(n="eastern"){const t=[],e=nt({wBot:2.8,dBot:2.8,wTop:2.2,dTop:2.2,height:1.8,bevel:.35,tiers:2,zoneFace:0,zoneBevel:6});if(t.push(e),n==="egyptian"||n==="aztec"||n==="babylon"){const o=nt({wBot:1.6,dBot:1.1,wTop:.5,dTop:.4,height:4.8,bevel:.2,tiers:2,zoneFace:1,zoneBevel:6});o.translate(0,1.8,0),t.push(o)}else{const o=le({height:3.4,rTop:.55,rShaft:.72,rBaseFlare:.35,flareHeight:.8,radialSegs:12,heightSegs:6,zoneVal:6});o.translate(0,1.8,0),t.push(o);const a=nt({wBot:.85,dBot:.85,wTop:.45,dTop:.45,height:1.1,bevel:.22,zoneFace:6,zoneBevel:1});a.translate(0,5.1,0),t.push(a)}return rt(t)}function Hh(){const n=[],t=nt({wBot:1.8,dBot:1.8,wTop:1.1,dTop:1.1,height:1.6,bevel:.25,zoneFace:0,zoneBevel:6});n.push(t);const e=le({height:16.4,rTop:.14,rShaft:.22,rBaseFlare:.18,flareHeight:1.5,radialSegs:10,heightSegs:6,zoneVal:6});return e.translate(0,1.6,0),n.push(e),rt(n)}function Vh(){const n=[],t=nt({wBot:1.5,dBot:4.8,wTop:2.1,dTop:6.2,height:.95,bevel:.65,zoneFace:4,zoneBevel:6});n.push(t);const e=nt({wBot:1.2,dBot:2.2,wTop:.9,dTop:1.8,height:.85,bevel:.22,zoneFace:6,zoneBevel:1});return e.translate(0,.9,-.3),n.push(e),rt(n)}function Zh(n="eastern"){const t=[],e=n==="western"||n==="persian"||n==="gothic"||n==="petra",o=n==="egyptian"||n==="babylon",a=le({height:o?8.2:e?3.2:4.6,rTop:o?.28:.32,rShaft:.42,rBaseFlare:.3,flareHeight:1.2,radialSegs:8,heightSegs:4,zoneVal:0});if(t.push(a),e)for(let i=0;i<3;i++){const s=le({height:4.2-i*.6,rTop:.25+(2-i)*.35,rShaft:1.5-i*.32,rBaseFlare:.2,flareHeight:.5,radialSegs:10,heightSegs:4,zoneVal:1});s.translate(0,2.4+i*2.5,0),t.push(s)}else if(o)for(let i=0;i<6;i++){const s=i/6*Math.PI*2,r=nt({wBot:.85,dBot:3.4,wTop:.2,dTop:2.8,height:.32,bevel:.1,zoneFace:1,zoneBevel:1});r.rotateX(.32),r.translate(0,8,1.5),r.rotateY(s),t.push(r)}else{const i=[[0,4.2,3.2,2.6],[-1,6.2,2.4,2.1],[.9,6.8,2.2,1.9],[0,8.2,2.1,1.8]];for(const[s,r,c,l]of i){const u=nt({wBot:c*1.4,dBot:c*1.4,wTop:c*.75,dTop:c*.75,height:l,bevel:c*.42,zoneFace:1,zoneBevel:1});u.translate(s,r,0),t.push(u)}}return rt(t)}function Yh(){const n=[],t=[],e=[],o=[],a=[];return ti(n,t,e,o,a,[0,.05,.45],[.12,.04,0],[0,.05,-.45],[-.12,.04,0],0),ti(n,t,e,o,a,[-.1,.04,.15],[-.78,.14,-.05],[-.72,.12,-.28],[-.1,.04,-.18],1),ti(n,t,e,o,a,[.1,.04,-.18],[.72,.12,-.28],[.78,.14,-.05],[.1,.04,.15],1),Gc(n,t,e,o,a)}function jh(){const n=nt({wBot:.55,dBot:.55,wTop:.28,dTop:.28,height:.75,bevel:.14,zoneFace:1,zoneBevel:1});return n.translate(0,3.2,0),n}function qh(){const n=[],t=[],e=[],o=[],a=[];for(let s=0;s<4;s++){const r=s/4,c=(s+1)/4,l=.2+r*2.8,u=.2+c*2.8,d=13+r*1.2,m=13+c*1.2,p=n.length/3;n.push(l,d,0,u,m,0,u,17.2,0,l,17.4,0);for(let h=0;h<4;h++)t.push(0,0,1),o.push(2);e.push(r,0,c,0,c,1,r,1),a.push(p,p+1,p+2,p,p+2,p+3)}return Gc(n,t,e,o,a)}const Ml={eastern:{leaf:3828552,bark:5059876,bird:16052971,glow:16754744,bannerA:13117472,bannerB:15120448},western:{leaf:3890750,bark:5521972,bird:16184816,glow:16760149,bannerA:2774159,bannerB:14464072},aztec:{leaf:3106874,bark:4929575,bird:15918256,glow:16747562,bannerA:12860452,bannerB:2659966},egyptian:{leaf:5207098,bark:6442294,bird:16117986,glow:16758848,bannerA:13935672,bannerB:1988232},babylon:{leaf:3764802,bark:5652266,bird:16052970,glow:16753720,bannerA:2384560,bannerB:14725692},khmer:{leaf:2974777,bark:4732968,bird:16118502,glow:16755268,bannerA:12088872,bannerB:8004644},indian:{leaf:3501632,bark:5126696,bird:16184298,glow:16755256,bannerA:14243872,bannerB:14856760},petra:{leaf:5006914,bark:5981750,bird:15920354,glow:16752196,bannerA:11028534,bannerB:14198866},persian:{leaf:3564868,bark:5389869,bird:16119538,glow:5825752,bannerA:2001046,bannerB:14726730},gothic:{leaf:3429432,bark:4667436,bird:15395044,glow:16758360,bannerA:8528432,bannerB:3165310}};function ei(n,t,e,o=8){const a=[];if(!n||n.length===0||t<=0)return a;for(let i=0;i<t;i++){const s=n[i%n.length],r=s.y??s.localY??0;if(s.shape==="circle"){const c=Math.max(4,(s.r||40)-o),l=Math.sqrt(e())*c,u=e()*Math.PI*2;a.push({x:(s.cx||0)+Math.cos(u)*l,y:r,z:(s.cz||0)+Math.sin(u)*l,yaw:e()*Math.PI*2})}else if(s.shape==="annulus"){const c=(s.rIn||20)+o*.5,l=Math.max(c+2,(s.rOut||60)-o*.5),u=c+e()*(l-c),d=e()*Math.PI*2;a.push({x:(s.cx||0)+Math.cos(d)*u,y:r,z:(s.cz||0)+Math.sin(d)*u,yaw:-d})}else{const c=Math.max(4,(s.hx||40)-o),l=Math.max(4,(s.hz||40)-o);a.push({x:(s.cx||0)+(e()*2-1)*c,y:r,z:(s.cz||0)+(e()*2-1)*l,yaw:e()*Math.PI*2})}}return a}function Co(n,t,e,o,a=0,i=1,s=1,r=1){const c=n.clone();return(i!==1||s!==1||r!==1)&&c.scale(i,s,r),a!==0&&c.rotateY(a),c.translate(t,e,o),c}function ho(n,t,e={},o=null){const a=rr(o),i=Ml[e.style]?e.style:"eastern",s=Ml[i],r=Number.isFinite(e.radius)?e.radius:320,c=Number.isFinite(e.baseY)?e.baseY:12,l=Array.isArray(e.deckAreas)?e.deckAreas:[],u=e.archMat||Qa(n,3,14209734,10259304,s.glow),d=Array.isArray(e.railingSegments)?e.railingSegments:[],m=Array.isArray(e.humanDoorPositions)?e.humanDoorPositions:[],p=Array.isArray(e.lanternPositions)?e.lanternPositions:l.length>0?ei(l,18,a,6):[],h=Array.isArray(e.pavilionPositions)?e.pavilionPositions:l.length>0?ei(l,4,a,14):[],f=Array.isArray(e.statuePositions)?e.statuePositions:[],v=Array.isArray(e.flagpolePositions)?e.flagpolePositions:[],g=Array.isArray(e.boatPositions)?e.boatPositions:[],_=Number.isFinite(e.treeCount)?e.treeCount:l.length>0?28:0,x=Number.isFinite(e.birdCount)?e.birdCount:24,S=[];if(d.length>0)for(const y of d){let w,C,P,k,A;if(y.ax!==void 0&&y.bx!==void 0){w=(y.ax+y.bx)*.5,P=(y.az+y.bz)*.5,C=y.y??c;const F=y.bx-y.ax,I=y.bz-y.az;k=Math.hypot(F,I),A=-Math.atan2(I,F)}else w=y.x??0,C=y.y??c,P=y.z??0,k=y.length??14,A=y.yaw??0;if(k<1.5)continue;const R=Lh(k,1.15);A!==0&&R.rotateY(A),R.translate(w,C,P),S.push(R)}if(m.length>0){const y=Gh(i);for(const w of m)S.push(Co(y,w.x,w.y??c,w.z,w.yaw??0,w.scale??1,w.scale??1,w.scale??1));y.dispose()}if(p.length>0){const y=Wh(i);for(const w of p)S.push(Co(y,w.x,w.y??c,w.z,w.yaw??0));y.dispose()}if(f.length>0){const y=Uh(i);for(const w of f){const C=w.scale??.9+a()*.35;S.push(Co(y,w.x,w.y??c,w.z,w.yaw??0,C,C,C))}y.dispose()}if(v.length>0){const y=Hh();for(const w of v)S.push(Co(y,w.x,w.y??c,w.z,w.yaw??0));y.dispose()}if(g.length>0){const y=Vh();for(const w of g)S.push(Co(y,w.x,w.y??c,w.z,w.yaw??a()*Math.PI*2));y.dispose()}if(S.length>0&&n._addMesh(n._trackGeo(rt(S)),u,t),h.length>0){const y=n._trackGeo(Oh(i)),w=n._addInstanced(y,u,h.length,t);for(let C=0;C<h.length;C++){const P=h[C],k=P.scale??.92+a()*.32;fa.set(P.x,P.y??c,P.z),ma.setFromAxisAngle(wl,P.yaw??0),pa.set(k,k,k),ha.compose(fa,ma,pa),w.setMatrixAt(C,ha)}w.instanceMatrix.needsUpdate=!0}const b=Array.isArray(e.treePositions)?e.treePositions:ei(l,_,a,8);if(b.length>0){const y=n._trackGeo(Zh(i)),w=Qa(n,0,s.leaf,s.bark,s.glow,!1),C=n._addInstanced(y,w,b.length,t,!0);for(let P=0;P<b.length;P++){const k=b[P],A=k.scale??.85+a()*.55;fa.set(k.x,k.y??c,k.z),ma.setFromAxisAngle(wl,k.yaw??a()*Math.PI*2),pa.set(A,A,A),ha.compose(fa,ma,pa),C.setMatrixAt(P,ha)}C.instanceMatrix.needsUpdate=!0}if(x>0){const y=n._trackGeo(Yh()),w=Qa(n,1,s.bird,15262420,s.glow,!0),C=n._addInstanced(y,w,x,t,!0),P=[];for(let k=0;k<x;k++){const A=r*(.28+a()*.72),R=c+26+a()*145,F=a()>.5?1:-1;P.push({orbitR:A,yBase:R,angle0:a()*Math.PI*2,speed:F*(.045+a()*.055),bobAmp:4+a()*9,bobFreq:.4+a()*.6,scale:.85+a()*.55,dir:F})}n._animables.push(k=>{for(let A=0;A<P.length;A++){const R=P[A],F=R.angle0+k*R.speed,I=Math.cos(F)*R.orbitR,E=Math.sin(F)*R.orbitR,D=R.yBase+Math.sin(k*R.bobFreq+R.angle0)*R.bobAmp,B=R.dir>0?-F:-F+Math.PI;fa.set(I,D,E),wn.set(0,B,R.dir*.22,"YXZ"),ma.setFromEuler(wn),pa.setScalar(R.scale),ha.compose(fa,ma,pa),C.setMatrixAt(A,ha)}C.instanceMatrix.needsUpdate=!0})}const M=[];if(p.length>0){const y=jh();for(const w of p)M.push(Co(y,w.x,w.y??c,w.z,0));y.dispose()}if(v.length>0){const y=qh();for(const w of v)M.push(Co(y,w.x,w.y??c,w.z,w.yaw??a()*Math.PI*2));y.dispose()}if(M.length>0){const y=Qa(n,2,s.bannerA,s.bannerB,s.glow,!0);n._addMesh(n._trackGeo(rt(M)),y,t,!0)}}function $h(){const n=[],t=nt({wBot:16,dBot:16,wTop:15,dTop:15,height:1.4,bevel:4,zoneFace:0,zoneBevel:6});n.push(t);for(const e of[-1,1])for(const o of[-1,1]){const a=nt({wBot:.9,dBot:.9,wTop:.7,dTop:.7,height:1.9,bevel:.2,zoneFace:1,zoneBevel:3});a.translate(e*6,.2,o*6),n.push(a)}return rt(n)}function Xh(){const n=[],t=nt({wBot:1.4,dBot:8.4,wTop:1.4,dTop:8.4,height:.16,bevel:.1,zoneFace:1,zoneBevel:1});t.translate(-2.4,1.42,0),n.push(t);const e=nt({wBot:1.4,dBot:8.4,wTop:1.4,dTop:8.4,height:.16,bevel:.1,zoneFace:1,zoneBevel:1});e.translate(2.4,1.42,0),n.push(e);const o=nt({wBot:4.8,dBot:1.5,wTop:4.8,dTop:1.5,height:.16,bevel:.1,zoneFace:1,zoneBevel:1});return o.translate(0,1.42,0),n.push(o),rt(n)}function Qh(){const n=[],t=nt({wBot:5.5,dBot:5.5,wTop:4.2,dTop:4.2,height:2.4,bevel:.6,zoneFace:1,zoneBevel:2});n.push(t);const e=Ce({length:14.5,width:2.2,depth:2.2,bays:6,chordThick:.28});e.translate(0,2.2,0),n.push(e);const o=Ce({length:14,width:1.6,depth:1.8,bays:6,chordThick:.24});o.rotateZ(-Math.PI*.42),o.translate(-2,16.5,0),n.push(o);const a=nt({wBot:2.8,dBot:2.6,wTop:2.5,dTop:2.4,height:2.2,bevel:.35,zoneFace:3,zoneBevel:6});return a.translate(1.2,15.2,0),n.push(a),rt(n)}function Kh(){const n=[],t=nt({wBot:6.4,dBot:9.2,wTop:5.8,dTop:8.6,height:3.6,bevel:.85,tiers:2,zoneFace:0,zoneBevel:1});t.translate(0,.8,0),n.push(t);const e=nt({wBot:6.5,dBot:6.2,wTop:6.5,dTop:6.2,height:.9,bevel:.15,zoneFace:3,zoneBevel:6});e.translate(0,2.2,0),n.push(e);const o=le({height:3.4,rTop:.08,rShaft:.15,rBaseFlare:.25,flareHeight:.5,radialSegs:8,heightSegs:3,zoneVal:6});return o.translate(1.4,4.3,-2),n.push(o),rt(n)}function Jh(){const n=[],t=Ce({length:11.5,width:1.2,depth:1.2,bays:5,chordThick:.18});n.push(t);const e=nt({wBot:2.2,dBot:1.6,wTop:2.4,dTop:1.8,height:1.4,bevel:.25,zoneFace:1,zoneBevel:6});return e.rotateX(.35),e.translate(0,11.5,.4),n.push(e),rt(n)}function tm(n=1){const t=[],e=nt({wBot:2.6*n,dBot:11.5*n,wTop:1.8*n,dTop:9.2*n,height:2.2*n,bevel:.65*n,zoneFace:0,zoneBevel:1});t.push(e);const o=nt({wBot:9.4*n,dBot:4.2*n,wTop:7.8*n,dTop:2.6*n,height:.45*n,bevel:.22*n,zoneFace:1,zoneBevel:0});o.translate(0,.75*n,-1.2*n),t.push(o);const a=nt({wBot:1.4*n,dBot:2.6*n,wTop:1*n,dTop:1.8*n,height:.85*n,bevel:.25*n,zoneFace:3,zoneBevel:5});a.translate(0,1.9*n,2.8*n),t.push(a);const i=nt({wBot:1.8*n,dBot:1.2*n,wTop:1.6*n,dTop:1*n,height:1.2*n,bevel:.25*n,zoneFace:5,zoneBevel:3});return i.translate(0,.6*n,-6.1*n),t.push(i),rt(t)}function Xs(n,t,e,o,a,i,s){const r=[],c=[],l=$h(),u=Xh(),d=Qh(),m=Kh(),p=Jh();for(const h of a)if(h.kind==="helipad")r.push(Co(l,h.x,h.y,h.z,h.yaw??0)),c.push(Co(u,h.x,h.y,h.z,h.yaw??0));else if(h.kind==="crane")r.push(Co(d,h.x,h.y,h.z,h.yaw??0));else if(h.kind==="module")r.push(Co(m,h.x,h.y,h.z,h.yaw??0));else if(h.kind==="spotlight"){r.push(Co(p,h.x,h.y,h.z,h.yaw??0));const f=nt({wBot:1.5,dBot:.4,wTop:1.5,dTop:.4,height:.8,bevel:.1,zoneFace:1,zoneBevel:1});f.rotateY(h.yaw??0),f.translate(h.x,h.y+11.8,h.z),c.push(f)}if(l.dispose(),u.dispose(),d.dispose(),m.dispose(),p.dispose(),r.length>0&&n._addMesh(n._trackGeo(rt(r)),e,t),c.length>0){const h=Qa(n,2,5825791,16755264,7400703,!0);n._addMesh(n._trackGeo(rt(c)),h,t,!0)}qa(n,t,i,14,o,{baseY:s,ySpread:95,craftScale:1,speedScale:1,glowHex:7137535})}function em(n,t,e,o,a=null){const i=rr(a);if(e==="liminal_pool_viaduct"){const s=[],r=[],c=[],l=[],u=[];for(let d=0;d<20;d++){const m=d/20*Math.PI*2;if(s.push({x:Math.cos(m)*218,y:12,z:Math.sin(m)*218,yaw:-m}),d%5===0&&r.push({x:Math.cos(m)*228,y:12,z:Math.sin(m)*228,yaw:-m,scale:1.05}),d%2===0){const p=(d+.5)/20*Math.PI*2;u.push({ax:Math.cos(m)*211,az:Math.sin(m)*211,bx:Math.cos(p)*211,bz:Math.sin(p)*211,y:12})}}for(let d=0;d<6;d++){const m=d/6*Math.PI*2+.3,p=90+i()*85;l.push({x:Math.cos(m)*p,y:9.4,z:Math.sin(m)*p,yaw:m+1.2})}c.push({x:0,y:12,z:228,yaw:0},{x:-275,y:20,z:18,yaw:0}),ho(n,t,{style:"western",archMat:o,radius:260,baseY:12,lanternPositions:s,pavilionPositions:r,humanDoorPositions:c,boatPositions:l,railingSegments:u,deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:215,rOut:242,y:12}],treeCount:16,birdCount:24},i);return}if(e==="ivory_catenary_spire"){const s=[],r=[],c=[],l=[],u=[];for(let d=0;d<24;d++){const m=d/24*Math.PI*2;s.push({x:Math.cos(m)*465,y:14,z:Math.sin(m)*465,yaw:-m}),d%4===0&&(r.push({x:Math.cos(m)*320,y:14,z:Math.sin(m)*320,yaw:-m,scale:1.15}),l.push({x:Math.cos(m+.12)*440,y:14,z:Math.sin(m+.12)*440,yaw:-m})),d%3===0&&c.push({x:Math.cos(m)*195,y:240,z:Math.sin(m)*195,yaw:-m})}for(let d=0;d<16;d++){const m=d/16*Math.PI*2,p=(d+.45)/16*Math.PI*2;u.push({ax:Math.cos(m)*212,az:Math.sin(m)*212,bx:Math.cos(p)*212,bz:Math.sin(p)*212,y:240})}ho(n,t,{style:"western",archMat:o,radius:420,baseY:14,lanternPositions:s,pavilionPositions:r,statuePositions:c,flagpolePositions:l,railingSegments:u,humanDoorPositions:[{x:0,y:14,z:124,yaw:0},{x:124,y:14,z:0,yaw:Math.PI*.5}],deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:250,rOut:470,y:14}],treeCount:32,birdCount:36},i);return}if(e==="cliff_monolith_sanctuary"){const s=[],r=[],c=[],l=[];for(let u=-8;u<=8;u++){const d=u*48;s.push({x:d,y:8,z:36,yaw:0}),u%4===0&&r.push({x:d,y:8,z:-48,yaw:0,scale:1})}for(let u=-420;u<420;u+=28)c.push({ax:u,az:44,bx:u+22,bz:44,y:8});l.push({x:-55,y:12.1,z:6,yaw:.4},{x:45,y:12.1,z:10,yaw:-.6}),ho(n,t,{style:"western",archMat:o,radius:360,baseY:8,lanternPositions:s,pavilionPositions:r,railingSegments:c,boatPositions:l,statuePositions:[{x:-140,y:8,z:22,yaw:0},{x:140,y:8,z:22,yaw:0}],humanDoorPositions:[{x:0,y:8,z:-65,yaw:0}],deckAreas:[{shape:"box",cx:0,cz:-35,hx:380,hz:40,y:8}],treeCount:22,birdCount:26},i);return}if(e==="ancient_stargate_ruin"){const s=[],r=[],c=[],l=[],u=[];for(let d=0;d<16;d++){const m=d/16*Math.PI*2;s.push({x:Math.cos(m)*136,y:28,z:Math.sin(m)*136,yaw:-m}),d%4===0&&(r.push({x:Math.cos(m)*112,y:28,z:Math.sin(m)*112,yaw:-m}),u.push({x:Math.cos(m+.1)*395,y:118,z:Math.sin(m+.1)*395,yaw:-m})),d%2===0&&c.push({x:Math.cos(m)*388,y:118,z:Math.sin(m)*388,yaw:-m})}for(let d=0;d<8;d++){const m=d/8*Math.PI*2+.25,p=220+d%3*42;l.push({x:Math.cos(m)*p,y:8.4,z:Math.sin(m)*p,yaw:m+Math.PI*.5})}ho(n,t,{style:"khmer",archMat:o,radius:360,baseY:28,lanternPositions:s,pavilionPositions:r,statuePositions:c,flagpolePositions:u,boatPositions:l,humanDoorPositions:[{x:0,y:28,z:132,yaw:0},{x:0,y:28,z:-132,yaw:Math.PI}],deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:65,rOut:132,y:28}],treeCount:28,birdCount:30},i);return}if(e==="planetary_engine_thruster"){const s=[];for(let r=0;r<8;r++){const c=r/8*Math.PI*2,l=Math.cos(c)*445,u=Math.sin(c)*445;s.push({kind:r%2===0?"helipad":"crane",x:l,y:385,z:u,yaw:-c}),s.push({kind:"spotlight",x:Math.cos(c+.08)*420,y:385,z:Math.sin(c+.08)*420,yaw:-c}),r%2===1&&s.push({kind:"module",x:Math.cos(c-.08)*440,y:385,z:Math.sin(c-.08)*440,yaw:-c})}Xs(n,t,o,i,s,560,440);return}if(e==="blame_abyssal_wall"){const s=[{kind:"helipad",x:0,y:10,z:-260,yaw:0},{kind:"helipad",x:0,y:10,z:260,yaw:0},{kind:"helipad",x:0,y:284,z:0,yaw:.4},{kind:"crane",x:-85,y:10,z:-140,yaw:.3},{kind:"crane",x:85,y:10,z:140,yaw:-.5},{kind:"crane",x:-120,y:134,z:-175,yaw:0},{kind:"module",x:-110,y:10,z:40,yaw:.1},{kind:"module",x:110,y:10,z:-40,yaw:-.2},{kind:"module",x:115,y:134,z:175,yaw:0}];for(let r=-440;r<=440;r+=110)s.push({kind:"spotlight",x:-155,y:10,z:r,yaw:Math.PI*.5}),s.push({kind:"spotlight",x:155,y:10,z:r,yaw:-Math.PI*.5});Xs(n,t,o,i,s,420,290);return}if(e==="space_elevator_anchor"){const s=[];for(let r=0;r<6;r++){const c=r/6*Math.PI*2;s.push({kind:"helipad",x:Math.cos(c)*375,y:235,z:Math.sin(c)*375,yaw:-c}),s.push({kind:"crane",x:Math.cos(c+.15)*365,y:235,z:Math.sin(c+.15)*365,yaw:-c}),s.push({kind:"module",x:Math.cos(c-.15)*375,y:235,z:Math.sin(c-.15)*375,yaw:-c}),s.push({kind:"spotlight",x:Math.cos(c)*115,y:34,z:Math.sin(c)*115,yaw:-c})}Xs(n,t,o,i,s,490,360);return}if(e==="crashed_oneill_wreck"){const s=[{kind:"helipad",x:235,y:16,z:360,yaw:.2},{kind:"helipad",x:0,y:220,z:-140,yaw:0},{kind:"crane",x:205,y:16,z:330,yaw:-.7},{kind:"crane",x:265,y:16,z:385,yaw:1.4},{kind:"module",x:205,y:16,z:392,yaw:.4},{kind:"module",x:265,y:16,z:325,yaw:-.4},{kind:"spotlight",x:198,y:16,z:360,yaw:-Math.PI*.5},{kind:"spotlight",x:272,y:16,z:360,yaw:Math.PI*.5},{kind:"spotlight",x:-85,y:220,z:-80,yaw:.3},{kind:"spotlight",x:85,y:220,z:-200,yaw:-.3}];Xs(n,t,o,i,s,440,210)}}function qa(n,t,e=6700,o=48,a=null,i={}){const s=rr(a),r=Math.max(1,Math.round(o)),c=i.craftScale??(e>2e3?1.35:1),l=i.baseY??0,u=i.ySpread??(e>2e3?220:85),d=i.radialBand??(e>2e3?Math.max(180,e*.06):Math.max(40,e*.22)),m=i.glowHex??7137535,p=n._trackGeo(tm(c)),h=Qa(n,3,14476526,5661816,m,!1),f=n._addInstanced(p,h,r,t);p.boundingSphere||p.computeBoundingSphere();const v=p.boundingSphere.radius+p.boundingSphere.center.length();let g=0;const _=[];for(let x=0;x<r;x++){const S=s()>.35?1:-1,b=e+(s()*2-1)*d,M=(120+s()*140)*(i.speedScale??1),y=S*(M/Math.max(80,b));_.push({r:b,y0:l+(s()*2-1)*u,angle0:s()*Math.PI*2,angSpeed:y,bobAmp:4+s()*14,bobFreq:.25+s()*.45,scale:.8+s()*.55,dir:S});const w=_[x],C=Math.hypot(w.r,Math.abs(w.y0-l)+w.bobAmp)+v*w.scale;g=Math.max(g,C)}return f.boundingSphere=new is(new z(0,l,0),g),n._animables.push(x=>{for(let S=0;S<_.length;S++){const b=_[S],M=b.angle0+x*b.angSpeed,y=Math.cos(M)*b.r,w=Math.sin(M)*b.r,C=b.y0+Math.sin(x*b.bobFreq+b.angle0)*b.bobAmp,P=b.dir>0?-M:-M+Math.PI;fa.set(y,C,w),wn.set(0,P,b.dir*.14,"YXZ"),ma.setFromEuler(wn),pa.setScalar(b.scale),ha.compose(fa,ma,pa),f.setMatrixAt(S,ha)}f.instanceMatrix.needsUpdate=!0}),f}const om=["orbital_ring","halo_ring","oneill_cluster","stanford_torus","wormhole_stargate","dyson_shell","dyson_swarm","penrose_blackhole",...Tc,...Dc],ve=new z,So=new z,io=new z,ro=new zt,Ke=new Ut,Sl=new uo,lo=new z,He=new z(0,1,0);function am(n){let t=n>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Wc(n){let t=2166136261;for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}const sm={aerospace_titanium:0,monolith_obsidian:1,ivory_travertine:2,sacred_celadon_gold:3};function nm(n){const t=(n==null?void 0:n.variant)||{},e=t.materialEthos||"aerospace_titanium";return{seedInt:Number.isFinite(t.seedInt)?t.seedInt:Wc(String((n==null?void 0:n.type)||"orbital_ring")),eraState:t.eraState||"constructing",completeness:$.clamp(Number(t.completeness??.72),.35,1),complexity:$.clamp(Number(t.complexity??.76),.15,1),symmetry:$.clamp(Math.round(t.symmetry??6),4,8),materialEthos:e,ethosIndex:sm[e]??0,formStyle:t.formStyle||"angular"}}const hs=`
#include <common>
#include <logdepthbuf_pars_vertex>

attribute float aZone;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vZone;
varying float vInstanceSeed;

void main() {
  vUv = uv;
  vZone = aZone;
  vec3 safeNorm = dot(normal, normal) > 1e-10 ? normal : vec3(0.0, 1.0, 0.0);

  #ifdef USE_INSTANCING
    mat4 instM = instanceMatrix;
    vec4 localWorld = instM * vec4(position, 1.0);
    vec4 worldPos = modelMatrix * localWorld;
    mat3 inst3 = mat3(instM);
    vec3 sqScale = max(vec3(
      dot(inst3[0], inst3[0]),
      dot(inst3[1], inst3[1]),
      dot(inst3[2], inst3[2])
    ), vec3(1e-6));
    vec3 instVec = inst3 * (safeNorm / sqScale);
    vec3 instNorm = dot(instVec, instVec) > 1e-10 ? normalize(instVec) : vec3(0.0, 1.0, 0.0);
    vec3 wNorm = mat3(modelMatrix) * instNorm;
    vWorldNormal = dot(wNorm, wNorm) > 1e-10 ? normalize(wNorm) : vec3(0.0, 1.0, 0.0);
    vInstanceSeed = fract(sin(dot(instM[3].xyz, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  #else
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vec3 wNorm = mat3(modelMatrix) * safeNorm;
    vWorldNormal = dot(wNorm, wNorm) > 1e-10 ? normalize(wNorm) : vec3(0.0, 1.0, 0.0);
    vInstanceSeed = 0.0;
  #endif

  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
  #include <logdepthbuf_vertex>
}
`,im=`
#include <common>
#include <packing>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uPlanetCenter;
uniform float uPlanetRadius;
uniform vec3 uPlanetBounceColor;
uniform float uEraMode;          // 0=pristine, 1=constructing, 2=fractured
uniform float uEthosIndex;       // 0=titanium, 1=obsidian, 2=ivory, 3=celadon-gold
uniform float uDisableUmbra;     // 1.0 for sun-locked Dyson megastructures
uniform vec3 uCoreLightPos;      // Optional luminous core center (e.g. Blackhole / Wormhole)
uniform vec3 uCoreLightColor;    // Linear HDR light color
uniform float uCoreLightRange;   // Effective falloff radius (0 = disabled)

${oa}

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
varying float vZone;
varying float vInstanceSeed;

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

// Continuous C1 bilinear smooth noise — ZERO aliasing / shimmering at any orbital distance
float valueNoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

void evalBevel1D(float f, float edgeFrac, float aaFade, out float groove, out float slope) {
  float dLo = f;
  float dHi = 1.0 - f;
  float w = max(edgeFrac, 0.004);
  float gLo = 1.0 - smoothstep(0.0, w, dLo);
  float gHi = 1.0 - smoothstep(0.0, w, dHi);
  groove = max(gLo, gHi) * aaFade;
  float sLo = smoothstep(0.0, w * 0.4, dLo) * (1.0 - smoothstep(w * 0.4, w * 1.45, dLo));
  float sHi = smoothstep(0.0, w * 0.4, dHi) * (1.0 - smoothstep(w * 0.4, w * 1.45, dHi));
  slope = (sLo - sHi) * aaFade;
}

float evalPlanetUmbra(vec3 wp, vec3 L, vec3 pCenter, float pRad) {
  vec3 oc = wp - pCenter;
  float b = dot(oc, L);
  if (b >= 0.0) return 1.0;
  float distSq = max(0.0, dot(oc, oc) - b * b);
  float perpDist = sqrt(distSq);
  float penumbra = max(45.0, pRad * 0.048);
  return smoothstep(pRad * 0.992 - penumbra * 0.35, pRad * 0.992 + penumbra, perpDist);
}

void main() {
  vec3 N = dot(vWorldNormal, vWorldNormal) > 1e-10 ? normalize(vWorldNormal) : vec3(0.0, 1.0, 0.0);
  if (!gl_FrontFacing) N = -N;
  vec3 geomN = N;
  vec3 camVec = cameraPosition - vWorldPos;
  vec3 V = dot(camVec, camVec) > 1e-10 ? normalize(camVec) : vec3(0.0, 0.0, 1.0);
  vec3 L = normalize(uSunDir);
  float camDist = length(camVec);

  // Smooth cotangent basis (T, B) aligned with metric UV (meters)
  vec3 dp1 = dFdx(vWorldPos);
  vec3 dp2 = dFdy(vWorldPos);
  vec2 duv1 = dFdx(vUv);
  vec2 duv2 = dFdy(vUv);
  vec3 dp2perp = cross(dp2, N);
  vec3 dp1perp = cross(N, dp1);
  vec3 T = dp2perp * duv1.x + dp1perp * duv2.x;
  vec3 B = dp2perp * duv1.y + dp1perp * duv2.y;
  float tbLen = max(dot(T, T), dot(B, B));
  float invMax = inversesqrt(tbLen + 1e-8);
  T *= invMax;
  B *= invMax;

  vec2 fw = max(fwidth(vUv), vec2(0.04));

  // ==========================================================================
  // 3-OCTAVE METRIC FRACTAL HULL ARMOR + ANALYTICAL BEVEL GRADIENT
  // ==========================================================================
  vec2 macroSize = vec2(260.0, 96.0);
  float macroRow = floor(vUv.y / macroSize.y);
  float rowShift = mod(macroRow, 2.0) * 0.5 + hash21(vec2(macroRow, 1.7 + vInstanceSeed)) * 0.25;
  vec2 macroCoord = vec2(vUv.x / macroSize.x + rowShift, vUv.y / macroSize.y);
  vec2 macroId = floor(macroCoord);
  float mergeDouble = step(0.58, hash21(vec2(floor(macroId.x * 0.5), macroId.y + 9.3)));
  vec2 mCoordEff = mix(macroCoord, vec2(macroCoord.x * 0.5, macroCoord.y), mergeDouble);
  vec2 mId = floor(mCoordEff);
  vec2 mF = fract(mCoordEff);

  float macroHash = hash21(mId + vec2(3.1, 7.7) + vInstanceSeed * 13.0);
  float macroClass = hash21(mId * 1.91 + vec2(17.3, 4.1));
  float macroAAu = 1.0 - smoothstep(0.18, 0.72, fw.x / (macroSize.x * (1.0 + mergeDouble)));
  float macroAAv = 1.0 - smoothstep(0.18, 0.72, fw.y / macroSize.y);

  float mGu, mSu, mGv, mSv;
  evalBevel1D(mF.x, 0.008, macroAAu, mGu, mSu);
  evalBevel1D(mF.y, 0.013, macroAAv, mGv, mSv);

  float grooveTotal = max(mGu, mGv) * 0.72;
  vec2 gradUV = vec2(mSu, mSv) * 0.38;

  // Octave 2: Meso Superstructure Ribs, Recessed Bays & Thermal Louvers (32m x 12m)
  vec2 mesoSize = vec2(32.0, 12.0);
  vec2 mesoCoord = vUv / mesoSize;
  vec2 mesoId = floor(mesoCoord);
  vec2 mesoF = fract(mesoCoord);
  float mesoHash = hash21(mesoId + vec2(11.4, 2.8));
  float mesoAAu = 1.0 - smoothstep(0.16, 0.65, fw.x / mesoSize.x);
  float mesoAAv = 1.0 - smoothstep(0.16, 0.65, fw.y / mesoSize.y);
  float mesoAA = min(mesoAAu, mesoAAv);

  float mesoDarken = 0.0;
  if (vZone < 3.5) {
    if (macroClass >= 0.38 && macroClass < 0.74) {
      float sGu, sSu, sGv, sSv;
      evalBevel1D(mesoF.x, 0.024, mesoAAu, sGu, sSu);
      evalBevel1D(mesoF.y, 0.036, mesoAAv, sGv, sSv);
      float recessedBay = step(0.58, mesoHash);
      grooveTotal = max(grooveTotal, max(sGu, sGv) * 0.55);
      gradUV += vec2(sSu, sSv) * mix(0.22, 0.42, recessedBay);
      mesoDarken = recessedBay * 0.28 * mesoAA;
    } else if (macroClass >= 0.74) {
      float louverPeriod = 4.2;
      float louverAA = 1.0 - smoothstep(0.14, 0.52, fw.y / louverPeriod);
      float lf = fract(vUv.y / louverPeriod);
      float lG, lS;
      evalBevel1D(lf, 0.12, louverAA, lG, lS);
      float bayMask = step(0.10, mF.x) * step(mF.x, 0.90) * step(0.12, mF.y) * step(mF.y, 0.88);
      grooveTotal = max(grooveTotal, lG * 0.48 * bayMask);
      gradUV.y += lS * 0.42 * bayMask;
      mesoDarken = lG * 0.22 * bayMask;
    }
  } else if (vZone < 4.5) {
    // Zone 4: Copper-Graphite Radiator 2.2m micro-channel striations along fin height (vUv.y)
    float chanPeriod = 2.6;
    float chanAA = 1.0 - smoothstep(0.14, 0.52, fw.y / chanPeriod);
    float cG, cS;
    evalBevel1D(fract(vUv.y / chanPeriod), 0.16, chanAA, cG, cS);
    float ribAA = 1.0 - smoothstep(0.15, 0.55, fw.x / 28.0);
    float rG, rS;
    evalBevel1D(fract(vUv.x / 28.0), 0.05, ribAA, rG, rS);
    grooveTotal = max(cG * 0.55, rG * 0.75);
    gradUV = vec2(rS * 0.45, cS * 0.58);
  } else if (vZone < 5.5) {
    // Zone 5: Canonical Aerospace Solar Wing Module Frames (30x20 UV modules, 7.5x5 sub-cells)
    float pvAAu = 1.0 - smoothstep(0.32, 1.45, fw.x / 30.0);
    float pvAAv = 1.0 - smoothstep(0.32, 1.45, fw.y / 20.0);
    float pGu, pSu, pGv, pSv;
    evalBevel1D(fract(vUv.x / 30.0), 0.045, pvAAu, pGu, pSu);
    evalBevel1D(fract(vUv.y / 20.0), 0.060, pvAAv, pGv, pSv);
    vec2 modId = floor(vUv / vec2(30.0, 20.0));
    vec2 modTilt = (vec2(hash21(modId + vec2(2.1, 7.3)), hash21(modId + vec2(9.4, 3.8))) - 0.5) * 0.55;
    grooveTotal = max(pGu, pGv) * 0.62;
    gradUV = vec2(pSu, pSv) * 0.34 + modTilt;
  }

  // Octave 3: Micro Fighter-Scale Hull Plates (4.5m x 2.2m, close-up only)
  float microDistFade = 1.0 - smoothstep(180.0, 740.0, camDist);
  if (microDistFade > 0.01 && vZone < 3.5) {
    vec2 microSize = vec2(4.5, 2.2);
    vec2 microF = fract(vUv / microSize);
    float uAA = (1.0 - smoothstep(0.18, 0.58, fw.x / microSize.x)) * microDistFade;
    float vAA = (1.0 - smoothstep(0.18, 0.58, fw.y / microSize.y)) * microDistFade;
    float kGu, kSu, kGv, kSv;
    evalBevel1D(microF.x, 0.035, uAA, kGu, kSu);
    evalBevel1D(microF.y, 0.045, vAA, kGv, kSv);
    grooveTotal = max(grooveTotal, max(kGu, kGv) * 0.36);
    gradUV += vec2(kSu, kSv) * 0.24;
  }

  float bumpAmp = (vZone > 1.5 && vZone < 2.5) ? 0.10 : (vZone > 4.5 && vZone < 5.5 ? 0.18 : 0.22);
  if (tbLen > 1e-8) {
    vec3 perturbedN = normalize(N - (T * gradUV.x + B * gradUV.y) * bumpAmp);
    if (dot(perturbedN, N) > 0.35) N = perturbedN;
  }

  // ==========================================================================
  // 7 DISTINCT PHYSICAL MATERIAL ZONES (0..6) × 4 CIVILIZATION MATERIAL ETHOS
  // ==========================================================================
  vec3 albedo;
  float rough;
  float metal;
  vec3 customF0 = vec3(-1.0);
  vec3 emissiveExtra = vec3(0.0);
  float pvFrameMask = 0.0;
  float pvSubMask = 0.0;
  vec2 pvCellTilt = vec2(0.0);

  if (vZone > 5.5) {
    // Zone 6: Monumental Architectural Accent Inlay (champagne-bronze / antique gold / brushed silver)
    if (uEthosIndex > 2.5) {
      albedo = vec3(0.66, 0.53, 0.26); // Antique sacred gold
    } else if (uEthosIndex > 1.5) {
      albedo = vec3(0.62, 0.58, 0.50); // Warm champagne-silver
    } else {
      albedo = vec3(0.58, 0.49, 0.35); // Satin champagne-bronze coping
    }
    rough = 0.22;
    metal = 0.90;
  } else if (vZone > 4.5) {
    // Zone 5: Aerospace Monocrystalline / GaAs Solar Wings + Gold Kapton Circuit Traces & Coverglass
    vec2 bayCoord = vUv / vec2(30.0, 20.0);
    vec2 bayId = floor(bayCoord);
    vec2 bayF = fract(bayCoord);
    vec2 subCoord = vUv / vec2(7.5, 5.0);
    vec2 subId = floor(subCoord);
    vec2 subF = fract(subCoord);

    float bayAA = 1.0 - smoothstep(0.32, 1.45, max(fw.x / 30.0, fw.y / 20.0));
    float subAA = 1.0 - smoothstep(0.28, 1.15, max(fw.x / 7.5, fw.y / 5.0));
    float busAA = 1.0 - smoothstep(0.22, 0.85, fw.y / 2.5);

    // Bold aerospace aluminum module frames visible even at 8-10 km telephoto
    float mainFrame = max(
      1.0 - smoothstep(0.032, 0.078, min(bayF.x, 1.0 - bayF.x)),
      1.0 - smoothstep(0.042, 0.095, min(bayF.y, 1.0 - bayF.y))
    ) * bayAA;
    float subGrid = max(
      1.0 - smoothstep(0.018, 0.045, min(subF.x, 1.0 - subF.x)),
      1.0 - smoothstep(0.024, 0.055, min(subF.y, 1.0 - subF.y))
    ) * subAA * 0.62;
    float busBar = (1.0 - smoothstep(0.025, 0.075, abs(fract(vUv.y / 2.5) - 0.5))) * busAA * 0.48;

    // Rich sapphire-indigo & cyan crystal silicon batches
    float bayRand = hash21(bayId + vec2(3.7, 11.9));
    float subRand = hash21(subId + vec2(19.3, 5.1));
    vec3 waferDark = vec3(0.010, 0.032, 0.095);
    vec3 waferMid = vec3(0.024, 0.095, 0.265);
    vec3 waferCyan = vec3(0.020, 0.145, 0.320);
    vec3 siliconColor = mix(waferDark, mix(waferMid, waferCyan, smoothstep(0.35, 0.88, subRand)), smoothstep(0.18, 0.85, bayRand));
    siliconColor *= (0.78 + 0.44 * subRand);

    vec3 silverFrame = vec3(0.82, 0.86, 0.92);
    vec3 goldTrace = vec3(0.95, 0.71, 0.28);
    pvFrameMask = clamp(mainFrame, 0.0, 1.0);
    float subMask = clamp(subGrid * (1.0 - pvFrameMask), 0.0, 1.0);
    pvSubMask = clamp(max(subMask, busBar * (1.0 - pvFrameMask)), 0.0, 1.0);

    pvCellTilt =
      (vec2(hash21(bayId + vec2(5.3, 13.1)), hash21(bayId + vec2(21.7, 4.9))) - 0.5) * 0.38 +
      (vec2(hash21(subId + vec2(11.2, 8.7)), hash21(subId + vec2(3.9, 27.4))) - 0.5) * 0.28;

    albedo = mix(siliconColor, goldTrace, pvSubMask * 0.68);
    albedo = mix(albedo, silverFrame, pvFrameMask);

    // Multi-layer SiO2 / Si3N4 anti-reflective Fresnel F0 -> gold circuit traces -> silver aluminum frame
    float viewGrazing = pow(clamp(1.0 - abs(dot(N, V)), 0.0, 1.0), 1.35);
    vec3 arDeep = vec3(0.09, 0.26, 0.68);
    vec3 arCyan = vec3(0.18, 0.62, 0.96);
    vec3 arViolet = vec3(0.34, 0.24, 0.78);
    vec3 iridF0 = mix(arDeep, mix(arCyan, arViolet, smoothstep(0.45, 0.92, viewGrazing)), smoothstep(0.08, 0.56, viewGrazing));
    float anisoRough = 0.11 + 0.03 * bayRand;
    rough = mix(anisoRough, 0.18, max(pvFrameMask, pvSubMask));
    metal = mix(0.86, 0.92, max(pvFrameMask, pvSubMask * 0.5));
    customF0 = mix(iridF0, vec3(0.98, 0.76, 0.35), pvSubMask);
    customF0 = mix(customF0, vec3(0.88, 0.91, 0.96), pvFrameMask);
  } else if (vZone > 3.5) {
    // Zone 4: Copper-Graphite Thermal Radiator Vane Arrays + subtle physical root waste-heat glow
    float finTone = 0.82 + 0.32 * valueNoise2(vUv * vec2(0.02, 0.08));
    albedo = vec3(0.18, 0.10, 0.07) * finTone;
    rough = 0.24;
    metal = 0.92;
    customF0 = vec3(0.80, 0.48, 0.27);
    float heatGrad = exp(-abs(vUv.x) * 0.017) * (0.72 + 0.28 * valueNoise2(vec2(vUv.y * 0.06, uTime * 0.15)));
    emissiveExtra += vec3(0.62, 0.12, 0.02) * heatGrad * 1.15;
  } else if (vZone > 2.5) {
    // Zone 3: Soot-Charcoal Occluded Dock Trenches & Citadel Hangar Throats
    albedo = vec3(0.032, 0.040, 0.055) * (0.82 + 0.34 * macroHash);
    rough = 0.54;
    metal = 0.55;
  } else if (vZone > 1.5) {
    // Zone 2: Deep Anthracite Carbon-Molybdenum Open 3D Space-Truss Girders
    vec3 darkCarbide = vec3(0.065, 0.075, 0.095);
    vec3 warmJoint = vec3(0.18, 0.14, 0.10);
    albedo = mix(darkCarbide, warmJoint, step(0.92, macroHash) * 0.65);
    rough = 0.38;
    metal = 0.84;
  } else if (vZone > 0.5) {
    // Zone 1: Machined Brushed Titanium / Bronze-Steel Structural Ribs & 45° Chines
    if (uEthosIndex > 2.5) {
      albedo = vec3(0.58, 0.49, 0.30) * (0.88 + 0.18 * macroHash);
    } else if (uEthosIndex > 1.5) {
      albedo = vec3(0.55, 0.57, 0.60) * (0.90 + 0.16 * macroHash);
    } else if (uEthosIndex > 0.5) {
      albedo = vec3(0.32, 0.30, 0.27) * (0.88 + 0.20 * macroHash);
    } else {
      albedo = vec3(0.56, 0.60, 0.66) * (0.88 + 0.18 * macroHash);
    }
    rough = 0.17;
    metal = 0.90;
  } else {
    // Zone 0: Cinema-Grade Two-Tone Hull Armor + Staggered Aztec Plating & Roughness Weathering
    vec3 darkPlate;
    vec3 midPlate;
    vec3 lightCeramic;
    vec3 stripeTint;

    if (uEthosIndex > 2.5) {
      darkPlate = vec3(0.11, 0.17, 0.16);
      midPlate = vec3(0.25, 0.34, 0.31);
      lightCeramic = vec3(0.44, 0.50, 0.46);
      stripeTint = vec3(0.62, 0.46, 0.18);
    } else if (uEthosIndex > 1.5) {
      darkPlate = vec3(0.34, 0.34, 0.33);
      midPlate = vec3(0.50, 0.49, 0.47);
      lightCeramic = vec3(0.64, 0.63, 0.60);
      stripeTint = vec3(0.54, 0.45, 0.30);
    } else if (uEthosIndex > 0.5) {
      darkPlate = vec3(0.055, 0.062, 0.074);
      midPlate = vec3(0.11, 0.125, 0.145);
      lightCeramic = vec3(0.19, 0.21, 0.24);
      stripeTint = vec3(0.46, 0.24, 0.09);
    } else {
      // Real ISS / orbital Aerospace Titanium & white thermal-protection ceramic tiles
      darkPlate = vec3(0.14, 0.16, 0.20);
      midPlate = vec3(0.31, 0.35, 0.40);
      lightCeramic = vec3(0.58, 0.62, 0.67);
      float stPick = hash21(vec2(macroRow * 2.3, 41.7));
      stripeTint = stPick > 0.55 ? vec3(0.58, 0.38, 0.14) : vec3(0.16, 0.32, 0.50);
    }

    // Multi-scale staggered Aztec thermal-tile plating variation (breaks flat grey bricks!)
    vec2 azId = floor(vUv / vec2(26.0, 9.5));
    float azTone = hash21(azId + vec2(13.7, 29.1));
    vec2 microId = floor(vUv / vec2(7.5, 3.0));
    float microTone = hash21(microId + vec2(5.1, 47.3));
    float streakWeather = valueNoise2(vUv * vec2(0.008, 0.16) + vec2(3.1, 9.4));

    albedo = mix(darkPlate, midPlate, smoothstep(0.16, 0.66, macroHash));
    albedo = mix(albedo, lightCeramic, step(0.76, macroHash) * 0.78);
    albedo *= 0.78 + 0.32 * azTone + 0.10 * microTone;
    albedo *= 0.86 + 0.22 * streakWeather;

    float darkBelt = step(0.84, hash21(vec2(macroRow * 3.1, 19.4)));
    float paintStripe = step(0.92, hash21(vec2(macroRow * 5.7, 83.2))) * step(0.14, mF.y) * step(mF.y, 0.32);
    albedo = mix(albedo, darkPlate * 0.55, darkBelt * 0.68);
    albedo = mix(albedo, stripeTint, paintStripe * 0.75);

    rough = mix(0.22, 0.54, azTone * 0.65 + hash21(mId + vec2(41.2, 8.9)) * 0.35);
    rough = clamp(rough + (streakWeather - 0.5) * 0.16, 0.14, 0.72);
    metal = uEthosIndex > 1.5 && uEthosIndex < 2.5 ? mix(0.26, 0.52, macroHash) : mix(0.58, 0.88, azTone);
  }

  // Cavity darkening in recessed bays & crisp armor seams
  albedo *= (1.0 - grooveTotal * 0.62) * (1.0 - mesoDarken);

  // ==========================================================================
  // TOKSVIG / DERIVATIVE NORMAL-VARIANCE SPECULAR ROUGHNESS ANTI-ALIASING
  // ==========================================================================
  float normVar = dot(dFdx(N), dFdx(N)) + dot(dFdy(N), dFdy(N));
  float geomVar = dot(dFdx(geomN), dFdx(geomN)) + dot(dFdy(geomN), dFdy(geomN));
  float aaRough = clamp(
    sqrt(rough * rough + min(0.28, (normVar + geomVar * 0.7) * 1.25) + clamp(max(fw.x, fw.y) * 0.004, 0.0, 0.14)),
    0.10,
    0.94
  );

  // ==========================================================================
  // CINEMA VACUUM LIGHTING (1000:1 SUN-TO-VOID RATIO + SMITH-GGX + CORE LIGHT)
  // Zero artificial wrap-around rim light! Dark shadow faces sink into vacuum black.
  // ==========================================================================
  float planetShadow = mix(evalPlanetUmbra(vWorldPos, L, uPlanetCenter, uPlanetRadius), 1.0, uDisableUmbra);
  float NdotL = max(dot(N, L), 0.0);
  float csmSelfShadow = NdotL > 0.001 ? evalCsmShadow(vWorldPos, geomN, L, 0.55) : 0.0;
  float litMask = NdotL * planetShadow * csmSelfShadow;
  float NdotV = max(dot(N, V), 0.001);

  vec3 H = normalize(L + V);
  float NdotH = max(dot(N, H), 0.0);
  float VdotH = clamp(dot(V, H), 0.0, 1.0);
  vec3 F0 = customF0.x >= 0.0 ? customF0 : mix(vec3(0.04), albedo, metal);
  vec3 F = F0 + (1.0 - F0) * pow(1.0 - VdotH, 5.0);

  // Physically energy-conserving Trowbridge-Reitz GGX + Smith Visibility
  float alphaG = aaRough * aaRough;
  float alpha2 = alphaG * alphaG;
  float dDenom = NdotH * NdotH * (alpha2 - 1.0) + 1.0;
  float D_ggx = alpha2 / max(3.14159265 * dDenom * dDenom, 1e-5);
  float kVis = alphaG * 0.5;
  float visV = NdotV * (1.0 - kVis) + kVis;
  float visL = max(NdotL, 0.001) * (1.0 - kVis) + kVis;
  float G_ggx = 0.25 / max(visV * visL, 1e-5);

  vec3 sunCol = vec3(1.36, 1.31, 1.24);
  float penBand = smoothstep(0.02, 0.35, planetShadow) * (1.0 - smoothstep(0.45, 0.92, planetShadow));
  sunCol *= mix(vec3(1.0), vec3(1.35, 0.58, 0.26), penBand * (1.0 - uDisableUmbra) * 0.65);
  vec3 directDiff = albedo * (1.0 - metal * 0.44) * sunCol * (litMask * 1.68);
  vec3 directSpec = F * min(D_ggx * G_ggx, 4.5) * sunCol * (litMask * 2.65);

  if (vZone < 2.5 || vZone > 5.5) {
    // 1. Broad brushed-metal body sheen so sunlit orbital hull contours read brightly without IBL
    float roughHullBroad = 0.44;
    float aHB = roughHullBroad * roughHullBroad;
    float aHB2 = aHB * aHB;
    float hbDenom = NdotH * NdotH * (aHB2 - 1.0) + 1.0;
    float D_hullBroad = aHB2 / max(3.14159265 * hbDenom * hbDenom, 1e-5);
    directSpec += F * min(D_hullBroad * 0.25, 1.8) * sunCol * (litMask * 1.45);

    // 2. Per-plate canted armor tolerances, bevel glint slopes & ISS-style silver/gold MLI foil patches
    vec2 hPlateId = floor(vUv / vec2(26.0, 9.5));
    vec2 hGrId = floor(vUv / vec2(8.5, 3.2));
    vec2 facetTilt =
      (vec2(hash21(hPlateId + vec2(11.3, 47.9)), hash21(hPlateId + vec2(53.1, 19.7))) - 0.5) * 0.34 +
      (vec2(hash21(hGrId + vec2(3.7, 23.1)), hash21(hGrId + vec2(31.4, 7.9))) - 0.5) * 0.22 +
      gradUV * 0.42;
    vec3 N_facet = tbLen > 1e-8 ? normalize(geomN + (T * facetTilt.x + B * facetTilt.y)) : N;
    float NdotH_f = max(dot(N_facet, H), 0.0);
    float rFacet = clamp(0.11 + clamp(max(fw.x, fw.y) * 0.0025, 0.0, 0.10), 0.11, 0.22);
    float aF = rFacet * rFacet;
    float aF2 = aF * aF;
    float fDenom = NdotH_f * NdotH_f * (aF2 - 1.0) + 1.0;
    float D_facet = aF2 / max(3.14159265 * fDenom * fDenom, 1e-5);
    float foilPick = hash21(hPlateId + vec2(61.7, 14.3));
    vec3 foilF = foilPick > 0.86
      ? (foilPick > 0.935 ? vec3(1.0, 0.76, 0.34) : vec3(0.96, 0.98, 1.0))
      : mix(F, vec3(0.90, 0.94, 1.0), 0.55);
    directSpec += foilF * min(D_facet * G_ggx, 5.2) * sunCol * (litMask * 1.45);
  }

  // Dual-lobe solar coverglass + gold/silver circuit trace HDR flare + anisotropic grating glare
  if (vZone > 4.5 && vZone < 5.5) {
    vec3 N_cell = tbLen > 1e-8 ? normalize(N + (T * pvCellTilt.x + B * pvCellTilt.y)) : N;
    float NdotH_c = max(dot(N_cell, H), 0.0);

    float rGlass = 0.14;
    float aGl = rGlass * rGlass;
    float aGl2 = aGl * aGl;
    float glDenom = NdotH_c * NdotH_c * (aGl2 - 1.0) + 1.0;
    float D_glass = aGl2 / max(3.14159265 * glDenom * glDenom, 1e-5);
    float glassSpec = min(D_glass * G_ggx, 3.6);
    vec3 glassTint = mix(
      mix(vec3(0.32, 0.72, 1.12), vec3(1.05, 0.98, 0.88), smoothstep(0.92, 0.996, NdotH_c)),
      vec3(1.05, 0.78, 0.34),
      pvSubMask * 0.78
    );
    glassTint = mix(glassTint, vec3(0.96, 0.98, 1.02), pvFrameMask);
    directSpec += glassTint * glassSpec * sunCol * (litMask * 1.35);

    float roughBroad = 0.30;
    float aB = roughBroad * roughBroad;
    float aB2 = aB * aB;
    float bDenom = NdotH_c * NdotH_c * (aB2 - 1.0) + 1.0;
    float D_broad = aB2 / max(3.14159265 * bDenom * bDenom, 1e-5);
    float anisoGrating = 1.0 - 0.52 * abs(dot(T, H));
    float pvGraz = pow(clamp(1.0 - NdotV, 0.0, 1.0), 1.35);
    vec3 iridTint = mix(vec3(0.12, 0.42, 0.96), vec3(0.30, 0.82, 1.06), pvGraz);
    iridTint = mix(iridTint, vec3(0.96, 0.74, 0.32), pvSubMask * 0.72);
    iridTint = mix(iridTint, vec3(0.84, 0.88, 0.94), pvFrameMask);
    directSpec += iridTint * (min(D_broad * 0.35, 1.35) * anisoGrating) * sunCol * (litMask * 1.45);
  }

  // Optional internal megastructure core light (Blackhole accretion / Wormhole portal bouncing off inner hull)
  vec3 coreBounce = vec3(0.0);
  if (uCoreLightRange > 1.0) {
    vec3 toCore = uCoreLightPos - vWorldPos;
    float dCore = length(toCore);
    vec3 Lc = toCore / max(dCore, 1.0);
    float coreAtten = pow(max(0.0, 1.0 - dCore / uCoreLightRange), 1.65) * (1.0 / (1.0 + 0.65 * (dCore / (uCoreLightRange * 0.45))));
    float NcL = max(dot(N, Lc), 0.0);
    vec3 Hc = normalize(Lc + V);
    float NcH = max(dot(N, Hc), 0.0);
    float cDenom = NcH * NcH * (alpha2 - 1.0) + 1.0;
    float D_core = alpha2 / max(3.14159265 * cDenom * cDenom, 1e-5);
    float visLc = max(NcL, 0.001) * (1.0 - kVis) + kVis;
    float G_core = 0.25 / max(visV * visLc, 1e-5);
    vec3 Fc = F0 + (1.0 - F0) * pow(1.0 - clamp(dot(V, Hc), 0.0, 1.0), 5.0);
    coreBounce = (albedo * (1.0 - metal * 0.65) * 0.85 + Fc * (D_core * G_core) * 1.65) * uCoreLightColor * (NcL * coreAtten);
  }

  // Strictly physical hemispherical planetshine on undersides facing the sunlit planet
  vec3 toPlanet = normalize(uPlanetCenter - vWorldPos);
  float planetFacing = clamp(dot(N, toPlanet) * 0.78 + 0.14, 0.0, 1.0);
  float planetDayBelow = smoothstep(-0.14, 0.38, dot(-toPlanet, L));
  vec3 planetBounce = albedo * uPlanetBounceColor * (0.14 * planetFacing * planetDayBelow * (1.0 - uDisableUmbra));
  if (vZone > 4.5 && vZone < 5.5) {
    float pvPlanetSpec = pow(clamp(dot(N, toPlanet) * 0.5 + 0.5, 0.0, 1.0), 1.6);
    planetBounce += F * uPlanetBounceColor * (0.42 * pvPlanetSpec * (0.25 + 0.75 * planetDayBelow) * (1.0 - uDisableUmbra));
  }

  // Pure vacuum shadow floor (almost pitch black unless lit by sun, core, or planetshine!)
  vec3 vacuumAmbient = albedo * vec3(0.0007, 0.0010, 0.0015);

  vec3 col = directDiff + directSpec + coreBounce + planetBounce + vacuumAmbient + emissiveExtra;

  // ==========================================================================
  // PINPOINT MULTI-DECK HUMAN-SCALE LIGHTS & NAVIGATION BEACONS (NYQUIST SAFE)
  // ==========================================================================
  float shadowVis = mix(0.28, 1.0, 1.0 - smoothstep(0.02, 0.34, litMask));

  if (vZone > 2.5 && vZone < 3.5) {
    // Crisp multi-deck window rows + tight dock beacons (eliminates 160m muddy blobs!)
    float deckVis = 1.0 - smoothstep(0.28, 0.85, fw.y / 6.5);
    float deckCluster = smoothstep(0.56, 0.86, valueNoise2(vUv / vec2(96.0, 26.0)));
    float deckStripe = (1.0 - smoothstep(0.10, 0.24, abs(fract(vUv.y / 6.5) - 0.5))) * deckCluster * deckVis;

    float winVis = 1.0 - smoothstep(0.26, 0.80, max(fw.x / 2.6, fw.y / 1.6));
    float nearWindows = 0.0;
    float wH = 0.5;
    if (winVis > 0.002) {
      vec2 winId = floor(vUv / vec2(2.6, 1.6));
      vec2 winF = fract(vUv / vec2(2.6, 1.6));
      wH = hash21(winId + vec2(31.7, 9.2));
      float winShape = smoothstep(0.24, 0.40, winF.x) * (1.0 - smoothstep(0.60, 0.76, winF.x))
                     * smoothstep(0.26, 0.42, winF.y) * (1.0 - smoothstep(0.58, 0.74, winF.y));
      nearWindows = step(0.84, wH) * winShape * deckCluster * winVis;
    }

    float laneVis = 1.0 - smoothstep(1.8, 8.5, max(fw.x * 0.25, fw.y));
    float laneMask = (1.0 - smoothstep(0.0, 0.020, abs(fract(vUv.y / 42.0) - 0.5)))
                   * smoothstep(0.34, 0.40, fract(vUv.x / 18.0)) * (1.0 - smoothstep(0.48, 0.54, fract(vUv.x / 18.0)))
                   * laneVis;
    float lanePulse = 0.74 + 0.26 * sin(vUv.x * 0.055 - uTime * 2.2);

    vec3 warmAmber = vec3(1.10, 0.78, 0.38);
    vec3 coolDock = vec3(0.68, 0.92, 1.18);
    vec3 rubyBeacon = vec3(1.35, 0.26, 0.16);
    float tempMix = smoothstep(0.48, 0.80, valueNoise2(vUv / vec2(65.0, 28.0) + vec2(19.0, 3.0)));
    vec3 macroTint = mix(warmAmber, coolDock, tempMix * 0.35);
    vec3 winTint = wH > 0.985 ? rubyBeacon : (wH > 0.92 ? coolDock : warmAmber);

    col += macroTint * (deckCluster * 0.08 + deckStripe * 0.56) * shadowVis;
    col += winTint * nearWindows * shadowVis * 2.35;
    col += coolDock * laneMask * lanePulse * shadowVis * 1.45;
  } else {
    // Crisp structural hull navigation strobes & pinpoint multi-deck citadel window clusters (even in shadow!)
    float deckCluster = smoothstep(0.76, 0.92, valueNoise2(vUv / vec2(140.0, 42.0) + vec2(7.1, 13.3)));
    float deckRow = (1.0 - smoothstep(0.24, 0.78, fw.y / 7.5))
                  * (1.0 - smoothstep(0.10, 0.22, abs(fract(vUv.y / 7.5) - 0.5)))
                  * (1.0 - step(3.5, vZone)); // exclude radiators/solar
    if (vZone < 1.5) {
      col += vec3(0.95, 0.76, 0.44) * deckCluster * deckRow * shadowVis * 0.52;
    }

    float navVis = 1.0 - smoothstep(1.2, 4.2, max(fw.x, fw.y));
    if (vZone > 0.5 && vZone < 1.5 && navVis > 0.002) {
      vec2 navId = floor(vUv / 62.0);
      vec2 navF = fract(vUv / 62.0);
      float nH = hash21(navId + vec2(71.2, 13.7));
      float navDot = step(0.978, nH)
        * smoothstep(0.44, 0.50, navF.x) * (1.0 - smoothstep(0.50, 0.56, navF.x))
        * smoothstep(0.44, 0.50, navF.y) * (1.0 - smoothstep(0.50, 0.56, navF.y));
      float blink = smoothstep(0.55, 0.95, sin(uTime * 1.9 + nH * 40.0));
      vec3 beaconCol = nH > 0.99 ? vec3(1.8, 0.34, 0.20) : vec3(0.85, 1.15, 1.55);
      col += beaconCol * navDot * navVis * (0.45 + 1.45 * blink);
    }
  }

  float giRefl = clamp(dot(albedo, vec3(0.3333)) * (1.0 - metal * 0.32) + 0.08, 0.08, 0.92);
  gl_FragColor = vec4(col, giRefl);
  #include <logdepthbuf_fragment>
}
`,Cl=`
#include <common>
#include <packing>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uPlanetCenter;
uniform float uPlanetRadius;

${oa}

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}

float vNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * vNoise(p);
    p *= 2.04;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 N = normalize(vWorldNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(cameraPosition - vWorldPos);

  vec2 bioUV = vUv * vec2(0.00055, 0.0022);
  float cont = fbm(bioUV + vec2(3.1, 1.4));
  float cloud = fbm(bioUV * 2.3 + vec2(uTime * 0.008, 7.2));

  vec3 deepOcean = vec3(0.05, 0.17, 0.34);
  vec3 coastSea = vec3(0.10, 0.36, 0.48);
  vec3 forest = vec3(0.16, 0.32, 0.18);
  vec3 highland = vec3(0.44, 0.42, 0.35);
  vec3 snow = vec3(0.84, 0.88, 0.92);

  vec3 surf = mix(deepOcean, coastSea, smoothstep(0.36, 0.50, cont));
  surf = mix(surf, forest, smoothstep(0.49, 0.55, cont));
  surf = mix(surf, highland, smoothstep(0.64, 0.76, cont));
  surf = mix(surf, snow, smoothstep(0.79, 0.88, cont));

  float cloudMask = smoothstep(0.52, 0.76, cloud);
  surf = mix(surf, vec3(0.92, 0.95, 0.99), cloudMask * 0.78);

  float NdotL = max(dot(N, L), 0.0);
  float csmSelfShadow = NdotL > 0.001 ? evalCsmShadow(vWorldPos, N, L, 0.65) : 0.0;
  vec3 ocBio = vWorldPos - uPlanetCenter;
  float bBio = dot(ocBio, L);
  float bioUmbra = 1.0;
  if (bBio < 0.0) {
    float pDist = sqrt(max(0.0, dot(ocBio, ocBio) - bBio * bBio));
    float penB = max(45.0, uPlanetRadius * 0.048);
    bioUmbra = smoothstep(uPlanetRadius * 0.992 - penB * 0.35, uPlanetRadius * 0.992 + penB, pDist);
  }
  float bioShadow = bioUmbra * csmSelfShadow;
  float wrapLit = smoothstep(-0.22, 0.65, dot(N, L)) * mix(0.28, 0.85, bioShadow) * mix(0.08, 1.0, bioUmbra) + 0.06;
  vec3 H = normalize(L + V);
  float oceanSpec = (1.0 - smoothstep(0.48, 0.52, cont)) * (1.0 - cloudMask) * pow(max(dot(N, H), 0.0), 48.0) * 0.55 * NdotL * bioShadow;

  // Faint atmospheric Rayleigh blue rim along the containment wall edges
  float atmosEdge = pow(1.0 - max(dot(N, V), 0.0), 2.5);
  vec3 col = surf * (wrapLit * 1.25) + vec3(0.75, 0.88, 1.0) * oceanSpec + vec3(0.24, 0.52, 0.88) * atmosEdge * 0.32;

  gl_FragColor = vec4(col, 1.0);
  #include <logdepthbuf_fragment>
}
`,rm=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}

float vNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  float angle = atan(p.y, p.x);
  // Crisp outer gravitational Einstein-ring horizon + deep relativistic throat + warped starlight streaks
  float outerRing = exp(-pow((r - 0.89) * 20.0, 2.0));
  float innerRing = exp(-pow((r - 0.81) * 28.0, 2.0));
  float rimShear = vNoise(vec2(angle * 6.0 + uTime * 0.45, r * 12.0 - uTime * 0.6));
  float fineFilaments = vNoise(vec2(angle * 14.0 - uTime * 0.8, r * 22.0));
  float starStreaks = pow(vNoise(vec2(angle * 22.0, 1.4 / max(r + 0.14, 0.14) - uTime * 0.35)), 5.5) * smoothstep(0.06, 0.78, r);
  float voidDepth = smoothstep(0.32, 0.90, r);

  vec3 abyssalCore = vec3(0.004, 0.008, 0.022);
  vec3 cherenkovBlue = vec3(0.30, 0.76, 1.55);
  vec3 coronaWhite = vec3(1.45, 1.85, 2.55);

  // Subtle warped distant stars swirling inside the dark relativistic throat
  float microStars = pow(vNoise(vec2(angle * 36.0 + uTime * 0.12, r * 38.0 - uTime * 0.18)), 16.0) * 3.8 * (1.0 - smoothstep(0.62, 0.90, r));
  vec3 col = abyssalCore
    + microStars * vec3(0.75, 0.92, 1.35)
    + starStreaks * vec3(0.58, 0.88, 1.45)
    + cherenkovBlue * (voidDepth * (0.14 + 0.34 * rimShear) + innerRing * (0.65 + 0.45 * fineFilaments));
  col += coronaWhite * outerRing * (0.95 + 0.75 * fineFilaments);

  gl_FragColor = vec4(col, 1.0);
  #include <logdepthbuf_fragment>
}
`,lm=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0 || r < 0.72) discard;
  float angle = atan(p.y, p.x);
  float ring = exp(-pow((r - 0.87) * 20.0, 2.0));
  float ripple = 0.75 + 0.25 * sin(angle * 10.0 - uTime * 1.4) * cos(angle * 6.0 + uTime * 0.9);
  vec3 col = vec3(0.95, 1.45, 2.35) * ring * ripple * 1.45;
  gl_FragColor = vec4(col, clamp(ring * 0.95, 0.0, 0.95));
  #include <logdepthbuf_fragment>
}
`,cm=`
#include <common>
#include <logdepthbuf_pars_vertex>

varying vec3 vWorldPos;
varying vec3 vLocalPos;
varying vec3 vWorldRight;
varying vec3 vWorldForward;

void main() {
  vLocalPos = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldRight = normalize((modelMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz);
  vWorldForward = normalize((modelMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,um=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform float uInnerR;
uniform float uOuterR;

varying vec3 vWorldPos;
varying vec3 vLocalPos;
varying vec3 vWorldRight;
varying vec3 vWorldForward;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}

float vNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  float r = length(vLocalPos.xz);
  float t = clamp((r - uInnerR) / max(1.0, uOuterR - uInnerR), 0.0, 1.0);
  if (r < uInnerR || r > uOuterR) discard;

  float theta = atan(vLocalPos.z, vLocalPos.x);
  // Keplerian differential orbital shear
  float omega = 1.65 / pow(max(0.12, t + 0.15), 1.25);
  float spiral = theta + uTime * omega * 0.42 + log(max(0.05, t + 0.08)) * 7.5;

  float bands = 0.52 + 0.48 * vNoise(vec2(t * 24.0, spiral * 2.2));
  float filaments = vNoise(vec2(t * 48.0, spiral * 4.5));
  float density = (bands * 0.65 + filaments * 0.35) * smoothstep(0.0, 0.09, t) * (1.0 - smoothstep(0.62, 1.0, t));

  // Relativistic Doppler beaming: approaching tangent side shifts hotter blue-white, receding shifts amber-red
  vec3 tangWorld = normalize(-sin(theta) * vWorldRight + cos(theta) * vWorldForward);
  vec3 toCam = normalize(cameraPosition - vWorldPos);
  float doppler = dot(tangWorld, toCam);
  float beam = pow(clamp(1.0 + doppler * 0.52, 0.45, 1.65), 2.1);

  vec3 innerHot = vec3(1.85, 1.58, 1.24);
  vec3 midAmber = vec3(1.42, 0.68, 0.22);
  vec3 outerDeep = vec3(0.42, 0.11, 0.03);
  vec3 col = mix(innerHot, midAmber, smoothstep(0.03, 0.42, t));
  col = mix(col, outerDeep, smoothstep(0.42, 0.95, t));
  // Subtle blue-white shift on strongly approaching side
  col = mix(col, col * vec3(0.84, 0.96, 1.28), clamp(doppler, 0.0, 1.0) * 0.50);
  col *= beam * (0.65 + 1.25 * density);

  // Razor-sharp Gargantua inner Einstein photon ring
  float photonEdge = exp(-pow(t * 28.0, 2.0)) * 2.55;
  col += vec3(1.65, 1.44, 1.15) * photonEdge;

  float alpha = clamp(density * 1.18 + photonEdge * 0.92, 0.0, 0.96);
  gl_FragColor = vec4(col, alpha);
  #include <logdepthbuf_fragment>
}
`,dm=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vLocalXY;
void main() {
  vLocalXY = position.xy;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,hm=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform float uInnerR;
uniform float uOuterR;

varying vec2 vLocalXY;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}

float vNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  float r = length(vLocalXY);
  if (r < uInnerR || r > uOuterR) discard;
  float t = clamp((r - uInnerR) / max(1.0, uOuterR - uInnerR), 0.0, 1.0);

  float theta = atan(vLocalXY.y, vLocalXY.x);
  float photon = exp(-pow(t * 26.0, 2.0)) * 2.65;
  float polar = pow(abs(vLocalXY.y) / max(r, 1.0), 1.35);
  float swirl = 0.72 + 0.38 * vNoise(vec2(theta * 5.0 - uTime * 0.5, t * 14.0));
  float arc = polar * exp(-t * 3.4) * (1.0 - smoothstep(0.65, 1.0, t)) * swirl;
  float doppler = clamp(1.0 - 0.32 * (vLocalXY.x / max(r, 1.0)), 0.55, 1.45);

  vec3 col = (vec3(1.55, 0.88, 0.36) * arc * 1.45 + vec3(1.75, 1.48, 1.15) * photon) * doppler;
  float alpha = clamp(arc * 0.92 + photon * 0.88, 0.0, 0.96);

  gl_FragColor = vec4(col, alpha);
  #include <logdepthbuf_fragment>
}
`;class mm{constructor(){this.group=new Mt,this.group.name="SkyMegastructureRig",this._materials=[],this._geometries=[],this._animables=[],this._occluders=[],this._sunLockedEntries=[],this._planetRadius=4600,this._orbitalRingMeta=null,this._skyMeta=null,this._activeType=null,this._csmUniforms=null,this._lastCamPos=new z(0,12e3,18e3),this._lastSunDir=new z(.4,.5,-.7).normalize(),this._giScale=1}setGiScale(t){this._giScale=Math.max(0,Number(t)??1)}setCsmUniforms(t){this._csmUniforms=t||null}_trackGeo(t){return Ao(t,0),this._geometries.push(t),t}_trackMat(t){return this._materials.push(t),t}_addMesh(t,e,o,a=!1){var s;const i=new Pt(t,e);return a&&(i.frustumCulled=!1),e.transparent||(i.castShadow=!((s=e.userData)!=null&&s.noShadowCast),i.receiveShadow=!0),o.add(i),i}_addInstanced(t,e,o,a,i=!1){var r;const s=new za(t,e,o);return i&&(s.frustumCulled=!1),e.transparent||(s.castShadow=!((r=e.userData)!=null&&r.noShadowCast),s.receiveShadow=!0),a.add(s),s}_addRingSections(t,e,o){for(const a of t)a.length&&this._addMesh(this._trackGeo(rt(a)),e,o)}_addRingGantries(t,e,o,a,i){const s=Array.from({length:8},()=>[]);for(const r of i)s[Math.floor(r*s.length/(2*Math.PI))].push(r);for(const r of s){if(!r.length)continue;const c=this._addInstanced(t,e,r.length,o);for(let l=0;l<r.length;l++){const u=r[l];ro.makeRotationY(-u).setPosition(Math.cos(u)*a,0,Math.sin(u)*a),c.setMatrixAt(l,ro)}c.instanceMatrix.needsUpdate=!0}}_createCitadelMat(t,e,o=7252688,a=!1,i=!1){const s=e.eraState==="fractured"?2:e.eraState==="constructing"?1:0,r=this._csmUniforms||{},c=new It({vertexShader:hs,fragmentShader:im,side:ea,uniforms:{...r,uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uPlanetCenter:{value:new z(0,0,0)},uPlanetRadius:{value:t},uPlanetBounceColor:{value:new ot(o)},uEraMode:{value:s},uEthosIndex:{value:e.ethosIndex??0},uDisableUmbra:{value:a?1:0},uCoreLightPos:{value:new z},uCoreLightColor:{value:new ot(0)},uCoreLightRange:{value:0}}});return c.userData.noShadowCast=!!i,this._trackMat(c)}_createSunTrackingSolarFlower(t,e,o,a,i,s,r,c=0,l=0){const u=[],d=Math.max(2,Math.round(i)),m=c>0?c:a*.58;for(let S=0;S<d;S++){const b=S/d*Math.PI*2,M=s+(S%2===0?.04:-.05),y=Ta(o,a,Math.max(8,o*.028));y.rotateX(-M),y.translate(0,0,m),y.rotateY(b),u.push(y)}const p=this._trackGeo(rt(u)),h=this._addMesh(p,r,t);e&&h.position.copy(e);const f=new z,v=new z,g=new z,_=new Ut,x=new Ut;return this._animables.push(S=>{t.updateMatrixWorld(!0),h.getWorldPosition(f),v.copy(this._lastCamPos).sub(f),v.lengthSq()>.001&&(v.normalize(),g.copy(this._lastSunDir).multiplyScalar(.8).addScaledVector(v,.18).addScaledVector(He,.2).normalize(),t.getWorldQuaternion(_).invert(),g.applyQuaternion(_).normalize(),h.quaternion.setFromUnitVectors(He,g),Math.abs(l)>1e-5&&(x.setFromAxisAngle(He,S*l),h.quaternion.multiply(x)))}),h}build(t){var c,l;if(this.dispose(),!t||!t.skyMegastructure||!t.skyMegastructure.type)return;this._planetRadius=Math.max(1600,Number(t.planetRadius??4600));const e=t.skyMegastructure,o=om.includes(e.type)?e.type:"orbital_ring";this._activeType=o;const a=nm(e),i=typeof e.spinSpeed=="number"?e.spinSpeed:.015,s=am(Wc(`${t.seed||"ORBIT-01"}_${o}_${a.seedInt}`)),r=((c=t.palette)==null?void 0:c.skyHorizon)??((l=t.palette)==null?void 0:l.fogColor)??7252688;if(Tc.includes(o))lh(this,o,this._planetRadius,i,a,s,r);else if(Dc.includes(o))Ah(this,o,this._planetRadius,i,a,s,r);else switch(o){case"orbital_ring":this._buildOrbitalRing(this._planetRadius,i,a,s,r);break;case"halo_ring":this._buildHaloRing(this._planetRadius,i,a,s,r);break;case"oneill_cluster":this._buildONeillCluster(this._planetRadius,i,a,s,r);break;case"stanford_torus":this._buildStanfordTorus(this._planetRadius,i,a,s,r);break;case"wormhole_stargate":this._buildWormholeStargate(this._planetRadius,i,a,s,r);break;case"dyson_shell":this._buildDysonShell(this._planetRadius,i,a,s,r);break;case"dyson_swarm":this._buildDysonSwarm(this._planetRadius,i,a,s,r);break;case"penrose_blackhole":this._buildPenroseBlackhole(this._planetRadius,i,a,s,r);break;default:this._buildOrbitalRing(this._planetRadius,i,a,s,r);break}}_buildOrbitalRing(t,e,o,a,i){const s=Math.round(t*1.46),r=Math.round(s*.082),c=Math.round(s*.044),l=Math.round(c*.56),u=Math.round(r*.4),d=new Mt;d.position.set(0,0,0),d.rotation.set(.14,.42,.1),this.group.add(d);const m=new Mt;d.add(m);const p=this._createCitadelMat(t,o,i,!1),h=32,f=Math.PI*2/h,v=.0042,g=new Array(h).fill("armor");if(o.eraState==="pristine")g[3]="truss",g[14]="truss",g[25]="truss";else if(o.eraState==="constructing")for(const k of[[2,3,4,5],[13,14,15],[24,25,26]])for(const A of k)g[A%h]="truss";else{for(const k of[2,3,5,11,12,14,21,22,28])g[k]="truss";for(const k of[4,13,23,29])g[k]="breach"}const _=Array.from({length:8},()=>[]),x=[],S=[],b=[],M=[],y=o.eraState==="pristine"?6:5,w=Math.floor(h/y),C=new Set;for(let k=0;k<y;k++){let A=(k*w+1)%h;for(let R=0;R<5;R++){const F=(A+R)%h;if(g[F]==="armor"&&!C.has(F)){A=F;break}}g[A]==="armor"&&(C.add(A),x.push((A+.5)*f))}for(let k=0;k<h;k++){const A=k*f+v*.5,R=f-v,F=g[k],I=_[Math.floor(k*_.length/h)];if(F==="armor"){const E=C.has(k),D=E?1.16:.88+a()*.24,B=E?1.15:.86+a()*.26;I.push(so({radius:s,startAngle:A,arcAngle:R,baseWidth:r*D,baseHeight:c*B,trenchWidth:l*(E?1.06:.96+a()*.12),trenchDepth:u*(E?1.04:.92+a()*.14),tierSeed:(o.seedInt^Math.imul(k+1,2654435761))>>>0,complexity:o.complexity})),S.push(A+R*.28,A+R*.72),!E&&k%2===0&&b.push(A+R*.5)}else F==="truss"?(I.push(Se({radius:s,startAngle:A-v*.6,arcAngle:R+v*1.2,width:r*.86,height:c*.84,bays:9})),S.push(A+R*.5)):(I.push(Se({radius:s,startAngle:A-v*.5,arcAngle:R*.26,width:r*.72,height:c*.7,bays:4})),M.push(A+R*.55))}if(this._addRingSections(_,p,m),x.length>0){const k=this._trackGeo(Fo({width:r*.92,depth:r*1.15,height:c*4.35})),A=this._addInstanced(k,p,x.length,m);for(let R=0;R<x.length;R++){const F=x[R];ve.set(Math.cos(F)*s,0,Math.sin(F)*s),Ke.setFromAxisAngle(He,-F);const I=.92+R%3*.12;lo.set(I,I,I),ro.compose(ve,Ke,lo),A.setMatrixAt(R,ro)}A.instanceMatrix.needsUpdate=!0}if(S.length>0){const k=this._trackGeo(da({trenchSpan:l*1.12,depth:u*.65,beamThick:Math.max(10,c*.048)})),A=s+r*.5-u*.12;this._addRingGantries(k,p,m,A,S)}if(b.length>0){const k=this._trackGeo(Ne({finCount:10,finSpan:r*.52,finHeight:c*.56,finThick:Math.max(3.2,c*.013),spacing:Math.max(22,r*.055)})),A=this._addInstanced(k,p,b.length,m),R=s-r*.46;for(let F=0;F<b.length;F++){const I=b[F];ve.set(Math.cos(I)*R,(F%2===0?1:-1)*c*.24,Math.sin(I)*R),Ke.setFromAxisAngle(He,-I+Math.PI),lo.set(1,1,1),ro.compose(ve,Ke,lo),A.setMatrixAt(F,ro)}A.instanceMatrix.needsUpdate=!0}o.eraState==="fractured"&&M.length>0&&this._scatterFracturedShards(M,s,r,c,p,m,a);for(let k=0;k<x.length;k+=2){const A=x[k],R=new z(Math.cos(A)*s,c*2.15,Math.sin(A)*s);this._createSunTrackingSolarFlower(m,R,r*.56,r*1.15,4,.34,p,r*.65,0)}qa(this,m,s+r*.72,64,a),this._orbitalRingMeta={anchor:d,ringGrp:m,radius:s,baseWidth:r,baseHeight:c,trenchWidth:l,trenchDepth:u,sectorKinds:g,citadelAngles:x,fullSectorArc:f},this._skyMeta={kind:"ring",anchor:d,ringGrp:m,radius:s,standoff:r*1.9,elevation:c*1.45};const P=new z(0,1,0).applyQuaternion(d.quaternion).normalize();this._occluders.push({isRingOccluder:!0,isPlanetRing:!0,ringObj:m,anchorPos:new z(0,0,0),anchorR:s,halfWidth:r*.68,halfHeight:c*.88,sectorCount:32,ringNormal:P,maxEclipse:.45}),this._animables.push(k=>{m.rotation.y=k*e*.05})}_buildHaloRing(t,e,o,a,i){const s=Math.round(t*1.54),r=Math.round(s*.072),c=Math.round(s*.048),l=new Mt;l.position.set(t*.85,t*1.62,-t*1.75),l.rotation.set(.68,-.34,.28),this.group.add(l);const u=new Mt;l.add(u);const d=this._createCitadelMat(t,o,i,!1),m=this._csmUniforms||{},p=this._trackMat(new It({vertexShader:hs,fragmentShader:Cl,side:ea,uniforms:{...m,uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uPlanetCenter:{value:new z(0,0,0)},uPlanetRadius:{value:t}}})),h=24,f=Math.PI*2/h,v=.004,g=Array.from({length:8},()=>[]),_=[],x=[],S=[],b=[],M=r*.5,y=c*.5,w=c*.28,C=[{dr:-M,dy:-y,zone:6},{dr:M*.42,dy:-y,zone:0},{dr:M*.42,dy:-y+w,zone:1},{dr:-M,dy:-y+w,zone:1}],P=[{dr:-M,dy:y-w,zone:1},{dr:M*.42,dy:y-w,zone:1},{dr:M*.42,dy:y,zone:0},{dr:-M,dy:y,zone:6}],k=[{dr:M*.12,dy:-y+w*1.04,zone:0},{dr:M*.34,dy:-y+w*1.04,zone:0},{dr:M*.34,dy:y-w*1.04,zone:0},{dr:M*.12,dy:y-w*1.04,zone:0}],A=[];for(let F=0;F<h;F++){const I=F*f+v*.5,E=f-v,D=F%8===3||o.eraState==="constructing"&&(F%6===2||F%6===3)||o.eraState==="fractured"&&(F===4||F===5||F===14||F===15),B=o.eraState==="fractured"&&(F===6||F===16),T=g[Math.floor(F*g.length/h)];B?(T.push(Se({radius:s,startAngle:I,arcAngle:E*.32,width:r*.85,height:c*.82,bays:5})),b.push(I+E*.55)):D?(T.push(Se({radius:s,startAngle:I-v,arcAngle:E+v*2,width:r*.92,height:c*.88,bays:9})),A.push(I+E*.5)):(T.push(me(C,s,10,E,!0,I)),T.push(me(P,s,10,E,!0,I)),T.push(so({radius:s+r*.44,startAngle:I,arcAngle:E,baseWidth:r*.62,baseHeight:c*.98,trenchWidth:c*.46,trenchDepth:r*.28,tierSeed:(o.seedInt^Math.imul(F+9,2246822519))>>>0,complexity:Math.max(.75,o.complexity)})),_.push(me(k,s,10,E,!0,I)),A.push(I+E*.3,I+E*.7),F%4===0&&S.push(I+E*.5),F%2===1&&x.push(I+E*.5))}if(this._addRingSections(g,d,u),_.length&&this._addMesh(this._trackGeo(rt(_)),p,u),A.length){const F=this._trackGeo(da({trenchSpan:c*.52,depth:r*.24,beamThick:Math.max(10,c*.05)}));this._addRingGantries(F,d,u,s+r*.72,A)}if(S.length){const F=this._trackGeo(Fo({width:r*.78,depth:r*.96,height:c*3.1})),I=this._addInstanced(F,d,S.length,u);for(let E=0;E<S.length;E++){const D=S[E],B=s+r*.65;ve.set(Math.cos(D)*B,0,Math.sin(D)*B),Ke.setFromAxisAngle(He,-D),lo.set(1,1,1),ro.compose(ve,Ke,lo),I.setMatrixAt(E,ro)}I.instanceMatrix.needsUpdate=!0;for(let E=0;E<S.length;E+=2){const D=S[E],B=s+r*.65;this._createSunTrackingSolarFlower(u,new z(Math.cos(D)*B,c*1.45,Math.sin(D)*B),r*.65,r*1.25,4,.34,d,r*.72,0)}}if(x.length){const F=this._trackGeo(Ne({finCount:8,finSpan:r*.65,finHeight:c*.52,finThick:3.4,spacing:24})),I=this._addInstanced(F,d,x.length,u),E=s+r*.58;for(let D=0;D<x.length;D++){const B=x[D];ve.set(Math.cos(B)*E,0,Math.sin(B)*E),Ke.setFromAxisAngle(He,-B),lo.set(1,1,1),ro.compose(ve,Ke,lo),I.setMatrixAt(D,ro)}I.instanceMatrix.needsUpdate=!0}o.eraState==="fractured"&&b.length&&this._scatterFracturedShards(b,s,r,c,d,u,a),qa(this,u,s*.92,48,a),this._skyMeta={kind:"anchor",anchor:l,radius:s,standoff:s*2.25,elevation:s*.48};const R=new z(0,1,0).applyQuaternion(l.quaternion).normalize();this._occluders.push({isRingOccluder:!0,ringObj:u,anchorPos:l.position.clone(),anchorR:s,halfWidth:r*.55,halfHeight:c*.58,sectorCount:24,ringNormal:R,maxEclipse:.42}),this._animables.push(F=>{u.rotation.y=F*e*.08})}_buildONeillCluster(t,e,o,a,i){const s=Math.round(t*.78),r=Math.round(s*.145),c=r*3.05,l=new Mt;l.position.set(-t*.78,t*1.48,-t*1.15),l.rotation.set(.32,.5,-.38),this.group.add(l);const u=this._createCitadelMat(t,o,i,!1),d=this._csmUniforms||{},m=this._trackMat(new It({vertexShader:hs,fragmentShader:Cl,side:qi,uniforms:{...d,uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uPlanetCenter:{value:new z(0,0,0)},uPlanetRadius:{value:t}}})),p=x=>{const S=new Mt,b=[],M=5,y=s*.86/M,w=y*.86,C=Math.PI*2/3,P=C*.62;for(let E=0;E<M;E++){const D=-s*.43+(E+.5)*y,B=E%2===1,T=r*(B?.99:.93),W=r*(B?.25:.2);for(let N=0;N<3;N++){const L=N*C-P*.5+x*.35,Z=so({radius:T,startAngle:L,arcAngle:P,baseWidth:W,baseHeight:w,trenchWidth:w*.44,trenchDepth:W*.42,tierSeed:(o.seedInt^Math.imul(E*13+N+5+x*7,2654435761))>>>0,complexity:Math.max(.78,o.complexity)});Z.translate(0,D,0),b.push(Z);const V=L+P*.5,H=da({trenchSpan:w*.48,depth:W*.48,beamThick:Math.max(8,r*.032)});H.rotateY(-V),H.translate(Math.cos(V)*(T+W*.34),D,Math.sin(V)*(T+W*.34)),b.push(H)}}for(let E=0;E<4;E++){const D=-s*.46+E/3*(s*.92),B=Se({radius:r*(E===0||E===3?.98:1.06),startAngle:0,arcAngle:Math.PI*2,width:r*.16,height:r*.12,bays:24});B.translate(0,D,0),b.push(B)}for(let E=0;E<3;E++){const D=(E+.5)*C+x*.35,B=Ce({length:s*.92,width:r*.14,depth:r*.14,bays:14,chordThick:r*.022});B.translate(r*.94,-s*.46,0),B.rotateY(-D),b.push(B);for(const T of[-1,1]){const W=da({trenchSpan:r*.72,depth:r*.18,beamThick:Math.max(8,r*.036)});W.rotateZ(Math.PI*.5),W.translate(r*.95,T*s*.24,0),W.rotateY(-D),b.push(W)}}for(const E of[-1,1]){const D=Fo({width:r*1.15,depth:r*1.15,height:r*1.65});E<0&&D.rotateZ(Math.PI),D.translate(0,E*s*.49,0),b.push(D)}const k=r*.8,A=s*.88,R=new bo(k,k,A,36,1,!0),F=R.getAttribute("uv");for(let E=0;E<F.count;E++)F.setXY(E,F.getX(E)*Math.PI*2*k,F.getY(E)*A);F.needsUpdate=!0,this._addMesh(this._trackGeo(R),m,S);const I=this._trackGeo(rt(b));return this._addMesh(I,u,S),S},h=p(0);h.position.set(-c*.5,0,0),l.add(h);const f=p(1);f.position.set(c*.5,0,0),l.add(f);const v=[];for(const x of[-s*.52,s*.52]){const S=Ce({length:c*1.15,width:r*.3,depth:r*.3,bays:12,chordThick:r*.034});S.rotateZ(Math.PI*.5),S.translate(c*.575,x,0),v.push(S)}const g=Ce({length:s*1.18,width:r*.38,depth:r*.38,bays:16,chordThick:r*.038});g.translate(0,-s*.59,0),v.push(g);const _=Fo({width:r*1.18,depth:r*1.28,height:r*2.85});v.push(_);for(const x of[-1,1])for(const S of[-1,1]){const b=Ne({finCount:10,finSpan:r*1.55,finHeight:r*.92,finThick:4.5,spacing:28});S<0&&b.rotateY(Math.PI),b.translate(S*r*.45,x*s*.54,0),v.push(b)}this._addMesh(this._trackGeo(rt(v)),u,l);for(const x of[-1,1])this._createSunTrackingSolarFlower(l,new z(x*c*.96,s*.08,r*.35),r*1.25,s*.44,4,.34,u,s*.28,0);this._createSunTrackingSolarFlower(l,new z(0,s*.62,0),r*1.15,s*.38,5,.32,u,s*.24,0),qa(this,l,s*.58,48,a),u.uniforms.uCoreLightRange.value=s*1.25,this._skyMeta={kind:"anchor",anchor:l,radius:s*.55,standoff:s*2.55,elevation:r*2.2},this._animables.push(x=>{h.rotation.y=x*e*.22,f.rotation.y=-x*e*.22,l.updateMatrixWorld(!0),l.getWorldPosition(u.uniforms.uCoreLightPos.value),u.uniforms.uCoreLightColor.value.setRGB(.22*this._giScale,.38*this._giScale,.62*this._giScale)})}_buildStanfordTorus(t,e,o,a,i){const s=Math.round(t*.52),r=Math.round(s*.145),c=Math.round(s*.105),l=new Mt;l.position.set(t*.62,t*1.42,-t*1.25),l.rotation.set(.54,.28,-.22),this.group.add(l);const u=new Mt;l.add(u);const d=this._createCitadelMat(t,o,i,!1),m=16,p=Math.PI*2/m,h=.006,f=[],v=[];for(let S=0;S<m;S++){const b=S*p+h*.5,M=p-h;o.eraState!=="pristine"&&(S===2||S===9||o.eraState==="fractured"&&S===13)?v.push(Se({radius:s,startAngle:b-h,arcAngle:M+h*2,width:r*.88,height:c*.88,bays:8})):f.push(so({radius:s,startAngle:b,arcAngle:M,baseWidth:r,baseHeight:c,trenchWidth:c*.44,trenchDepth:r*.36,tierSeed:(o.seedInt^Math.imul(S+3,2246822519))>>>0,complexity:o.complexity}))}for(let S=0;S<6;S++){const b=S/6*Math.PI*2,M=Ce({length:s-r*.4,width:c*.32,depth:c*.32,bays:12,chordThick:c*.042});M.rotateZ(-Math.PI*.5),M.rotateY(b),v.push(M)}f.push(Fo({width:s*.24,depth:s*.24,height:s*.86}));for(let S=0;S<6;S++){const b=(S+.5)/6*Math.PI*2,M=Ne({finCount:8,finSpan:s*.36,finHeight:c*.65,finThick:3.6,spacing:22});M.translate(s*.14,-s*.22,0),M.rotateY(b),f.push(M)}f.length&&this._addMesh(this._trackGeo(rt(f)),d,u),v.length&&this._addMesh(this._trackGeo(rt(v)),d,u);const g=[];for(let S=0;S<6;S++){const b=S/6*Math.PI*2,M=Ta(s*.48,s*.72,10);M.rotateX(-.34),M.translate(0,0,s*.46),M.rotateY(b),g.push(M)}const _=this._trackGeo(rt(g)),x=this._addMesh(_,d,l);x.position.set(0,s*.52,0),x.rotation.set(-.46,.22,.18),qa(this,u,s*1.18,44,a),d.uniforms.uCoreLightRange.value=s*1.45,this._skyMeta={kind:"anchor",anchor:l,radius:s,standoff:s*3.45,elevation:s*1.15},this._occluders.push({isRingOccluder:!0,ringObj:u,anchorPos:l.position.clone(),anchorR:s,halfWidth:r*.62,halfHeight:c*.68,sectorCount:16,ringNormal:new z(0,1,0).applyQuaternion(l.quaternion).normalize(),maxEclipse:.25}),this._animables.push(S=>{u.rotation.y=S*e*.18,l.updateMatrixWorld(!0),x.getWorldPosition(So),d.uniforms.uCoreLightPos.value.copy(So),d.uniforms.uCoreLightColor.value.setRGB(.24*this._giScale,.42*this._giScale,.68*this._giScale),io.copy(this._lastCamPos).sub(So),io.lengthSq()>.001&&(io.normalize(),ve.copy(this._lastSunDir).multiplyScalar(.82).addScaledVector(io,.16).addScaledVector(He,.22).normalize(),l.getWorldQuaternion(Ke).invert(),ve.applyQuaternion(Ke).normalize(),x.quaternion.setFromUnitVectors(He,ve))})}_buildWormholeStargate(t,e,o,a,i){const s=Math.round(t*.48),r=Math.round(s*.155),c=Math.round(s*.11),l=new Mt;l.position.set(t*.35,t*1.38,-t*1.48),l.rotation.set(Math.PI*.42,-.28,.14),this.group.add(l);const u=new Mt;l.add(u);const d=this._createCitadelMat(t,o,i,!1),m=16,p=Math.PI*2/m,h=.008,f=[],v=[];for(let y=0;y<m;y++){const w=y*p+h*.5,C=p-h;f.push(so({radius:s,startAngle:w,arcAngle:C,baseWidth:r,baseHeight:c,trenchWidth:c*.48,trenchDepth:r*.4,tierSeed:(o.seedInt^Math.imul(y+7,1597334677))>>>0,complexity:o.complexity}))}v.push(Se({radius:s*1.18,startAngle:0,arcAngle:Math.PI*2,width:r*.62,height:c*.68,bays:48}));for(let y=0;y<8;y++){const w=y/8*Math.PI*2,C=nt({wBot:r*.85,dBot:c*.72,wTop:r*.22,dTop:c*.24,height:s*.36,bevel:c*.12,tiers:3,setbackRatio:.78,zoneFace:0,zoneBevel:6});C.rotateZ(Math.PI*.5),C.translate(s-r*.25,0,0),C.rotateY(w),f.push(C);const P=Ne({finCount:10,finSpan:s*.34,finHeight:c*.88,finThick:3.8,spacing:24});if(P.translate(s*1.18+r*.25,0,0),P.rotateY(w+Math.PI/8),f.push(P),y%2===0){const k=Ce({length:s*.22,width:c*.42,depth:c*.42,bays:4,chordThick:c*.055});k.rotateZ(-Math.PI*.5),k.translate(s*.99,0,0),k.rotateY(w),v.push(k);const A=da({trenchSpan:c*.54,depth:r*.42,beamThick:Math.max(8,c*.048)});A.translate(s+r*.38,0,0),A.rotateY(-w),f.push(A)}}for(let y=0;y<4;y++){const w=y/4*Math.PI*2+Math.PI*.25,C=s*1.24+r*.48;this._createSunTrackingSolarFlower(u,new z(Math.cos(w)*C,0,Math.sin(w)*C),r*.95,r*1.95,4,.34,d,r*1.15,0)}this._addMesh(this._trackGeo(rt(f)),d,u),this._addMesh(this._trackGeo(rt(v)),d,u);const g=this._trackGeo(new ya(s*.86,64));g.rotateX(-Math.PI*.5);const _=this._trackMat(new It({vertexShader:hs,fragmentShader:rm,transparent:!1,depthWrite:!0,side:Tt,uniforms:{uTime:{value:0}}})),x=this._addMesh(g,_,u);x.castShadow=!1;const S=this._trackGeo(new ya(s*.94,64));S.rotateX(-Math.PI*.5);const b=this._trackMat(new It({vertexShader:hs,fragmentShader:lm,transparent:!0,depthWrite:!1,blending:Dt,side:Tt,uniforms:{uTime:{value:0}}})),M=this._addMesh(S,b,u);M.position.y=4,qa(this,u,s*1.32,40,a),d.uniforms.uCoreLightColor.value.setRGB(.48,1.12,2.25),d.uniforms.uCoreLightRange.value=s*1.65,this._occluders.push({isRingOccluder:!0,ringObj:u,anchorPos:l.position.clone(),anchorR:s,halfWidth:r*.62,halfHeight:c*.65,sectorCount:16,ringNormal:new z(0,1,0).applyQuaternion(l.quaternion).normalize(),maxEclipse:.22}),this._skyMeta={kind:"anchor",anchor:l,radius:s,standoff:s*3.35,elevation:s*.48},this._animables.push(y=>{u.rotation.y=y*e*.14,l.getWorldPosition(d.uniforms.uCoreLightPos.value)})}_buildDysonShell(t,e,o,a,i){const u=new Mt;this.group.add(u);const d=new Mt;u.add(d);const m=this._createCitadelMat(t,o,i,!0,!0),p=[[.12,0,.08],[Math.PI*.5,.34,.12],[Math.PI*.32,1.12,-.45],[-Math.PI*.36,-.78,.52]],h=[],f=[],v=[];for(let g=0;g<p.length;g++){const[_,x,S]=p[g],b=new zt().makeRotationFromEuler(new uo(_,x,S)),M=31e3*(1+(g-1.5)*.025),y=16,w=Math.PI*2/y;for(let C=0;C<y;C++){const P=C*w+.012,k=w-.024,A=a(),R=o.eraState==="pristine"?A<.78:o.eraState==="constructing"?A<.56:A<.42;if(!(o.eraState==="fractured"&&A>.84)){if(R){const I=so({radius:M,startAngle:P,arcAngle:k,baseWidth:2400,baseHeight:1450,trenchWidth:609,trenchDepth:768,tierSeed:(o.seedInt^Math.imul(g*31+C+1,2654435761))>>>0,complexity:.55});I.applyMatrix4(b),h.push(I)}else{const I=Se({radius:M,startAngle:P,arcAngle:k,width:2016,height:1218,bays:6});I.applyMatrix4(b),f.push(I)}if(C%2===0){const I=P+k*.5;for(const E of[-1,1]){ve.set(Math.cos(I)*M,E*1450*1.45,Math.sin(I)*M).applyMatrix4(b);const D=new Ut().setFromAxisAngle(He,-I),B=new Ut().setFromEuler(new uo(0,0,Math.PI*.5)),T=new Ut().setFromRotationMatrix(b);Ke.copy(T).multiply(D).multiply(B),lo.set(1,1,1);const W=new zt().compose(ve,Ke,lo);v.push(W)}}}}}for(let g=0;g<p.length;g++){const[_,x,S]=p[g],b=new zt().makeRotationFromEuler(new uo(_,x,S)),M=31e3*(1+(g-1.5)*.025);for(const y of[.35,Math.PI+.35]){const w=Fo({width:2760,depth:3240,height:7540});w.rotateY(-y),w.translate(Math.cos(y)*M,0,Math.sin(y)*M),w.applyMatrix4(b),h.push(w);for(const C of[-.22,.22]){const P=Ne({finCount:8,finSpan:3480,finHeight:1667.4999999999998,finThick:28,spacing:220});P.translate(M+2400*.55,0,0),P.rotateY(y+C),P.applyMatrix4(b),h.push(P)}}}if(h.length&&this._addMesh(this._trackGeo(rt(h)),m,d),f.length&&this._addMesh(this._trackGeo(rt(f)),m,d),v.length){const g=[];for(const S of[-.36,0,.36]){const b=Ta(2760,5400,72);b.rotateX(S),b.translate(S*2400*1.4,0,0),g.push(b)}const _=this._trackGeo(rt(g)),x=this._addInstanced(_,m,v.length,d);for(let S=0;S<v.length;S++)x.setMatrixAt(S,v[S]);x.instanceMatrix.needsUpdate=!0}this._sunLockedEntries.push({anchor:u,distance:92e3}),this._skyMeta={kind:"sun_locked",anchor:u,radius:31e3,distance:92e3},this._animables.push(g=>{d.rotation.y=g*e*.03,d.rotation.x=g*e*.012})}_buildDysonSwarm(t,e,o,a,i){const c=new Mt;this.group.add(c);const l=new Mt;c.add(l);const u=this._createCitadelMat(t,o,i,!0,!0),d=[],m=[[.24,0,.14],[-.58,.62,.35],[.82,-.44,-.28],[-.22,1.32,.64]];for(let S=0;S<m.length;S++){const[b,M,y]=m[S],w=new zt().makeRotationFromEuler(new uo(b,M,y)),C=35e3*(.86+S*.09),P=Id({radius:C,width:920,height:620,bays:44,arcAngle:Math.PI*2,chordThick:72});P.applyMatrix4(w),d.push(P)}this._addMesh(this._trackGeo(rt(d)),u,l);const p=[];for(const[S,b,M]of[[-.28,.14,-760],[.28,-.14,760]]){const y=Ta(1320,2380,48);y.rotateX(S),y.rotateZ(b),y.translate(M,0,0),p.push(y)}const h=Ce({length:1450,width:165,depth:165,bays:7,chordThick:26});h.translate(0,-1450,0),p.push(h);const f=Fo({width:460,depth:520,height:1120});f.translate(0,-1420,0),p.push(f);const v=Ne({finCount:6,finSpan:860,finHeight:420,finThick:22,spacing:110});v.translate(220,-1240,0),p.push(v);const g=this._trackGeo(rt(p)),_=160,x=this._addInstanced(g,u,_,l);for(let S=0;S<_;S++){const b=S%4,[M,y,w]=m[b],C=new zt().makeRotationFromEuler(new uo(M,y,w)),P=S/_*Math.PI*2*3+a()*.25,k=35e3*(.78+b*.095+(a()-.5)*.08),A=(a()-.5)*4200;ve.set(Math.cos(P)*k,A,Math.sin(P)*k).applyMatrix4(C);const R=So.copy(ve).negate().normalize();Ke.setFromUnitVectors(He,R);const F=.72+a()*.58;lo.set(F,F,F),ro.compose(ve,Ke,lo),x.setMatrixAt(S,ro)}x.instanceMatrix.needsUpdate=!0,this._sunLockedEntries.push({anchor:c,distance:92e3}),this._skyMeta={kind:"sun_locked",anchor:c,radius:35e3,distance:92e3},this._animables.push(S=>{l.rotation.y=S*e*.045})}_buildPenroseBlackhole(t,e,o,a,i){const s=Math.round(t*.16),r=Math.round(s*3.6),c=Math.round(s*.44),l=Math.round(s*.28),u=new Mt;u.position.set(t*.72,t*1.56,-t*1.65),u.rotation.set(.42,-.36,.22),this.group.add(u);const d=this._createCitadelMat(t,o,i,!0),m=this._trackGeo(new ne(s,48,32)),p=this._trackMat(new tc({color:0}));p.userData.noShadowCast=!0,this._addMesh(m,p,u);const h=s*1.18,f=s*3.15,v=this._trackGeo(new Io(h,f,96,8));v.rotateX(-Math.PI*.5);const g=this._trackMat(new It({vertexShader:cm,fragmentShader:um,transparent:!0,depthWrite:!1,side:Tt,blending:Dt,uniforms:{uTime:{value:0},uInnerR:{value:h},uOuterR:{value:f}}}));this._addMesh(v,g,u);const _=s*.995,x=s*2.25,S=this._trackGeo(new Io(_,x,96,4)),b=this._trackMat(new It({vertexShader:dm,fragmentShader:hm,transparent:!0,depthTest:!0,depthWrite:!1,side:Tt,blending:Dt,uniforms:{uTime:{value:0},uInnerR:{value:_},uOuterR:{value:x}}})),M=this._addMesh(S,b,u);M.userData.noShadowCast=!0;const y=new Mt;u.add(y);const w=[],C=[],P=16,k=Math.PI*2/P;for(let R=0;R<P;R++){const F=R*k+.008,I=k-.016;o.eraState!=="pristine"&&R%4===1?C.push(Se({radius:r,startAngle:F-.008,arcAngle:I+.016,width:c*.85,height:l*.85,bays:7})):w.push(so({radius:r,startAngle:F,arcAngle:I,baseWidth:c,baseHeight:l,trenchWidth:l*.45,trenchDepth:c*.36,tierSeed:(o.seedInt^Math.imul(R+11,2654435761))>>>0,complexity:o.complexity}))}const A=Se({radius:r*1.16,startAngle:0,arcAngle:Math.PI*2,width:c*.56,height:l*.58,bays:40});A.rotateX(.64),C.push(A);for(let R=0;R<8;R++){const F=R/8*Math.PI*2,I=Ne({finCount:8,finSpan:c*1.45,finHeight:l*.92,finThick:4,spacing:26});I.translate(r+c*.52,0,0),I.rotateY(F),w.push(I);const E=da({trenchSpan:l*.5,depth:c*.36,beamThick:Math.max(8,l*.048)});if(E.translate(r+c*.36,0,0),E.rotateY(-F),w.push(E),R%2===0){const D=Fo({width:c*.85,depth:c*1.05,height:l*3.8});D.translate(r,0,0),D.rotateY(-F),w.push(D),this._createSunTrackingSolarFlower(y,new z(Math.cos(F)*r,l*1.85,Math.sin(F)*r),c*.92,c*1.75,4,.34,d,c*.98,0)}}w.length&&this._addMesh(this._trackGeo(rt(w)),d,y),C.length&&this._addMesh(this._trackGeo(rt(C)),d,y),d.uniforms.uCoreLightColor.value.setRGB(2.45,1.08,.36),d.uniforms.uCoreLightRange.value=r*1.75,this._skyMeta={kind:"anchor",anchor:u,radius:r,standoff:r*2.85,elevation:r*.58},this._animables.push(R=>{y.rotation.y=R*e*.12,u.updateMatrixWorld(!0),u.getWorldPosition(d.uniforms.uCoreLightPos.value),ve.copy(d.uniforms.uCoreLightPos.value),So.copy(this._lastCamPos).sub(ve),So.lengthSq()>.001&&(So.normalize(),M.lookAt(this._lastCamPos),io.copy(ve).addScaledVector(So,-s*.15),u.worldToLocal(io),M.position.copy(io))})}_scatterFracturedShards(t,e,o,a,i,s,r){const c=this._trackGeo(Ac({width:o*.24,length:o*.36,thickness:a*.06,bendAngle:.36})),l=t.length*6,u=this._addInstanced(c,i,l,s);let d=0;for(const m of t)for(let p=0;p<6;p++){const h=(r()-.5)*.14,f=e+(r()-.5)*o*1.45;ve.set(Math.cos(m+h)*f,(r()-.5)*a*1.8,Math.sin(m+h)*f),Sl.set(r()*Math.PI,r()*Math.PI,r()*Math.PI),Ke.setFromEuler(Sl);const v=.55+r()*.85;lo.set(v,v,v),ro.compose(ve,Ke,lo),u.setMatrixAt(d++,ro)}u.instanceMatrix.needsUpdate=!0}getOrbitalRingInspectionPose(t,e){const o=this._orbitalRingMeta;if(!o)return this.getSkyInspectionPose(t,e);o.anchor.updateMatrixWorld(!0);const a=o.ringGrp.matrixWorld,i=new zt().copy(a).invert(),s=(e?e.clone():new z(.3,.7,-.6)).normalize().transformDirection(i).normalize();let r=o.citadelAngles[0]??.4,c=-1e9;const l=o.sectorKinds.length;for(const x of o.citadelAngles){const S=Math.floor(x/o.fullSectorArc)%l,b=Math.cos(x)*s.x+Math.sin(x)*s.z,M=o.sectorKinds[(S+1)%l]==="truss"||o.sectorKinds[(S+2)%l]==="truss"||o.sectorKinds[(S+l-1)%l]==="truss",w=(1-Math.abs(b-.18))*2.2+(M?1.15:0);w>c&&(c=w,r=x)}const u=(x,S,b)=>new z(x,S,b).applyMatrix4(a);if(t==="trench"){const x=r-o.fullSectorArc*1.15,S=o.radius+o.baseWidth*.5-o.trenchDepth*.42,b=u(Math.cos(x)*S,-o.trenchWidth*.06,Math.sin(x)*S),M=x+.085,y=u(Math.cos(M)*(S-o.trenchDepth*.08),o.trenchWidth*.04,Math.sin(M)*(S-o.trenchDepth*.08)),w=new z(0,1,0).transformDirection(a).normalize(),C=y.sub(b).normalize();return{position:b,up:w,forward:C}}const d=r-.16,m=o.radius+o.baseWidth*3.25,p=o.baseHeight*1.85,h=u(Math.cos(d)*m,p,Math.sin(d)*m),f=r+.04,v=u(Math.cos(f)*(o.radius-o.baseWidth*.15),o.baseHeight*.18,Math.sin(f)*(o.radius-o.baseWidth*.15)),g=new z(0,1,0).transformDirection(a).normalize(),_=v.sub(h).normalize();return{position:h,up:g,forward:_}}getSkyInspectionPose(t,e){const o=this._skyMeta;if(!o)return null;const a=(e?e.clone():new z(.3,.7,-.6)).normalize();if(o.kind==="sun_locked"){const p=new z().crossVectors(He,a);p.lengthSq()<1e-4?p.set(1,0,0):p.normalize();const h=new z().crossVectors(a,p).normalize(),f=this._planetRadius,v=a.clone().multiplyScalar(-f*3.85).addScaledVector(p,f*2.35).addScaledVector(h,f*.78),g=h.clone(),x=a.clone().multiplyScalar(f*5.6).addScaledVector(p,-f*.58).addScaledVector(h,-f*.14).sub(v).normalize();return{position:v,up:g,forward:x}}if(o.kind==="ring"&&o.ringGrp){o.anchor.updateMatrixWorld(!0);const p=o.ringGrp.matrixWorld,h=new z(o.radius,0,0).applyMatrix4(p),f=h.clone().normalize(),v=new z(0,1,0).transformDirection(p).normalize(),g=new z().crossVectors(v,f).normalize(),_=h.clone().addScaledVector(f,o.radius*.56).addScaledVector(v,o.radius*.28).addScaledVector(g,o.radius*.36),S=h.clone().multiplyScalar(.82).sub(_).normalize();return{position:_,up:v,forward:S}}o.anchor.updateMatrixWorld(!0);const i=new z().setFromMatrixPosition(o.anchor.matrixWorld),s=new z().crossVectors(a,He);s.lengthSq()<1e-4?s.set(1,0,0):s.normalize(),s.dot(i)<0&&s.negate();let r,c=i,l=o.standoff;if(this._activeType==="death_lines_void_filaments")r=a.clone().multiplyScalar(.5).addScaledVector(s,.76).addScaledVector(He,.41).normalize(),c=new z(0,this._planetRadius*1.18,0),l=o.standoff||this._planetRadius*2.85;else if(this._activeType==="dual_vector_foil_plane")r=new z(0,1,0).transformDirection(o.anchor.matrixWorld).normalize().clone().multiplyScalar(.76).addScaledVector(s,.48).addScaledVector(He,.36).normalize(),l=Math.max(o.standoff,this._planetRadius*6);else if(this._activeType==="precursor_star_roads"||this._activeType==="cosmic_string_rift"){const p=new z(0,0,1).transformDirection(o.anchor.matrixWorld).normalize(),h=new z(0,1,0).transformDirection(o.anchor.matrixWorld).normalize();r=p.clone().multiplyScalar(.84).addScaledVector(h,.36).addScaledVector(s,.28).normalize(),l=Math.max(o.standoff,this._activeType==="precursor_star_roads"?26e3:21e3)}else r=a.clone().multiplyScalar(.06).addScaledVector(s,.91).addScaledVector(He,.41).normalize();const u=c.clone().addScaledVector(r,l),d=c.clone().sub(u).normalize(),m=He.clone();return{position:u,up:m,forward:d}}getRingOccluderData(t,e){for(let o=0;o<this._occluders.length;o++){const a=this._occluders[o];if(a.ringObj&&a.anchorR>1)return a.ringObj.updateMatrixWorld(!0),t.copy(a.ringObj.matrixWorld).invert(),e.set(a.anchorR,a.halfWidth||180,a.halfHeight||120,a.sectorCount||0),!0}return t.identity(),e.set(0,0,0,0),!1}getOverheadRingWorldPoint(t){var s,r,c;const e=this._orbitalRingMeta;if(!e){if(((s=this._skyMeta)==null?void 0:s.kind)==="ring"&&this._skyMeta.ringGrp){this._skyMeta.anchor.updateMatrixWorld(!0);const l=this._skyMeta.ringGrp.matrixWorld;let u=null,d=-1e9;for(let m=0;m<16;m++){const p=m/16*Math.PI*2,h=new z(Math.cos(p)*this._skyMeta.radius,0,Math.sin(p)*this._skyMeta.radius).applyMatrix4(l),f=h.clone().normalize(),g=(t?f.dot(t):f.y)*2.2+f.y*.8;g>d&&(d=g,u=h)}return u}return((r=this._skyMeta)==null?void 0:r.kind)==="anchor"?(this._skyMeta.anchor.updateMatrixWorld(!0),new z().setFromMatrixPosition(this._skyMeta.anchor.matrixWorld)):((c=this._skyMeta)==null?void 0:c.kind)==="sun_locked"?(t?t.clone():new z(.3,.7,-.6)).normalize().multiplyScalar(this._skyMeta.distance):null}e.anchor.updateMatrixWorld(!0);const o=e.ringGrp.matrixWorld;let a=null,i=-1e9;for(let l=0;l<16;l++){const u=l/16*Math.PI*2,d=new z(Math.cos(u)*e.radius,0,Math.sin(u)*e.radius).applyMatrix4(o),m=d.clone().normalize(),h=(t?m.dot(t):m.y)*2.2+m.y*.8;h>i&&(i=h,a=d)}return a}update(t,e,o=null,a=1,i=null){const s=(t%3600+3600)%3600;if(i&&this._lastCamPos.copy(i),e&&this._lastSunDir.copy(e).normalize(),e&&this._sunLockedEntries.length>0){io.copy(e).normalize();const r=i?i.x:0,c=i?i.y:0,l=i?i.z:0;for(let u=0;u<this._sunLockedEntries.length;u++){const d=this._sunLockedEntries[u];d.anchor.position.set(r+io.x*d.distance,c+io.y*d.distance,l+io.z*d.distance)}}for(let r=0;r<this._materials.length;r++){const c=this._materials[r].uniforms;c&&(c.uTime&&(c.uTime.value=s),c.uSunDir&&e&&c.uSunDir.value.copy(e),c.uPlanetBounceColor&&o&&c.uPlanetBounceColor.value.copy(o))}for(let r=0;r<this._animables.length;r++)this._animables[r](s)}getEclipseFactor(t,e=null){if(!t||this._occluders.length===0)return 0;io.copy(t).normalize(),e?So.copy(e):So.set(0,2e4,0);let o=0;for(let a=0;a<this._occluders.length;a++){const i=this._occluders[a],s=io.dot(i.ringNormal);if(Math.abs(s)>.025){ve.copy(i.anchorPos).sub(So);const r=ve.dot(i.ringNormal)/s;if(r>0){ve.copy(So).addScaledVector(io,r).sub(i.anchorPos);const c=Math.abs(ve.length()-i.anchorR),l=i.anchorR*.055;if(c<l){const u=1-c/l,d=u*u*(3-2*u)*i.maxEclipse;d>o&&(o=d)}}}}return Math.min(.65,o)}dispose(){for(this.group.traverse(t=>{t.isInstancedMesh&&t.dispose()});this.group.children.length>0;)this.group.remove(this.group.children[0]);for(let t=0;t<this._geometries.length;t++)this._geometries[t].dispose();for(let t=0;t<this._materials.length;t++)this._materials[t].dispose();this._geometries.length=0,this._materials.length=0,this._animables.length=0,this._occluders.length=0,this._sunLockedEntries.length=0,this._orbitalRingMeta=null,this._skyMeta=null,this._activeType=null}}const fm=["imperial_celestial_palace","olympian_pantheon_acropolis","aztec_solar_teocalli","giza_solar_pyramid_complex","babylon_hanging_ziggurat","khmer_angkor_mandala","indian_inverted_stepwell","petra_canyon_sanctuary","persian_muqarnas_dome","gothic_cathedral_citadel"];function pm(n){if(typeof n=="function")return n;let t=135792468;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}const vm={imperial_celestial_palace:3,olympian_pantheon_acropolis:0,aztec_solar_teocalli:3,giza_solar_pyramid_complex:0,babylon_hanging_ziggurat:3,khmer_angkor_mandala:3,indian_inverted_stepwell:0,petra_canyon_sanctuary:3,persian_muqarnas_dome:3,gothic_cathedral_citadel:1};function gm(n,t){const e=t?{...t}:{},o=vm[n]??3;return(!Number.isFinite(e.materialEthosIndex)||!e.materialEthos&&e.materialEthosIndex===0)&&(e.materialEthosIndex=o),Number.isFinite(e.complexity)||(e.complexity=.72),Number.isFinite(e.seedInt)||(e.seedInt=42),e.accentGlowColor||(e.accentGlowColor=new ot(16758872)),e}function wt(n,t,e,o,a,i,s,r,c,l=0,u=0,d=0,m=0){const p=nt({wBot:n,dBot:t,wTop:e,dTop:o,height:a,bevel:i,tiers:s,setbackRatio:.9,zoneFace:r,zoneBevel:c});return m!==0&&p.rotateY(m),p.translate(l,u,d),p}function xa(n,t,e,o=-48,a=24,i=0,s=6){return wt(n+48,t+48,n,t,e-o,a,1,i,s,0,o,0)}function Ls(n,t,e,o,a){const i=Ao(new mo(o,a),0);return i.rotateX(-Math.PI*.5),i.translate(n,t,e),i}function kn(n,t,e,o,a,i,s,r){const c=n._trackGeo(Ls(o,a,i,s,r));return n._addMesh(c,e,t)}function Oc(n,t,e,o){if(!o||o.length===0)return null;const a=n._trackGeo(rt(o));return n._addMesh(a,e,t)}function Oi(n,t,e,o,a,i=6.5){const s=[];s.push(wt(i*3,i*3.2,i*2.2,i*2.4,o-e,i*.5,2,0,1,t,e,a)),s.push(wt(i*1.8,i*1.8,1.2,1.2,28,.5,2,6,1,t,o-2,a));const r=Math.abs(t-n),c=(o-e)*.24,l=Math.hypot(r,c),u=Math.atan2(c,r),d=t>n?-1:1,m=nt({wBot:l,dBot:i*1.15,wTop:l*.98,dTop:i*.95,height:i*1.8,bevel:i*.3,zoneFace:1,zoneBevel:6});return m.rotateZ(d*u),m.translate((n+t)*.5,o-c*.8,a),s.push(m),rt(s)}function Pl(n,t,e,o){const a=n._createArchMat(e,{poolBounce:.42,microTileOn:.35}),i=n._createPoolWaterMat(e,360),s=[];s.push(xa(1100,1240,10,-48,36,0,6));const r=wt(860,140,850,130,8,8,1,6,1,0,4,340);s.push(r),kn(n,t,i,0,11.2,340,830,108);for(let M=-2;M<=2;M++){const y=M*78,w=Is({points3D:[[y,11,265],[y,19,340],[y,11,415]],deckWidth:M===0?28:16,deckDepth:5.5,parapetHeight:1.15,parapetThick:.65,lengthSegs:16,closed:!1});s.push(w)}const c=[{w:460,d:380,y0:10,h:11},{w:390,d:310,y0:21,h:11},{w:320,d:240,y0:32,h:10}];for(const M of c)s.push(wt(M.w,M.d,M.w-8,M.d-8,M.h,8,1,0,6,0,M.y0,-20));for(const M of[-95,0,95]){const y=jo({width:M===0?48:28,runLength:92,height:32,flightCount:3,stepsPerFlight:10,landingDepth:10,balustradeWidth:2,balustradeHeight:1.15,skirtDrop:0,zoneTread:0,zoneRiser:1,zoneBalustrade:6});y.translate(M,10,215),s.push(y)}s.push(wt(256,152,250,146,58,6,1,4,3,0,42,-20)),s.push(wt(224,120,224,120,44,4,1,3,6,0,48,-20));for(let M=-5;M<=5;M++)for(const y of[-1,1]){const w=le({height:54,rTop:3,rShaft:3.4,rBaseFlare:1.8,flareHeight:6,radialSegs:12,heightSegs:6,zoneVal:4});w.translate(M*22,42,-20+y*70),s.push(w)}const l=As({width:270,depth:165,height:44,overhang:22,doubleEave:!1,dougongCount:16,zoneRoof:6,zoneRidge:6,zoneBracket:1});l.translate(0,98,-20),s.push(l),s.push(wt(178,104,174,100,56,5,1,4,6,0,130,-20));const u=As({width:190,depth:112,height:76,overhang:24,doubleEave:!0,dougongCount:14,zoneRoof:6,zoneRidge:6,zoneBracket:1});u.translate(0,184,-20),s.push(u);for(const M of[-1,1])for(const y of[-1,1]){const w=M*450,C=y*500;s.push(wt(86,86,68,68,84,8,2,0,6,w,10,C)),s.push(wt(54,54,48,48,46,5,1,4,3,w,94,C));const P=As({width:58,depth:58,height:36,overhang:12,doubleEave:!0,dougongCount:6,zoneRoof:6,zoneRidge:6,zoneBracket:1});P.translate(w,138,C),s.push(P)}s.push(wt(240,220,155,145,310,22,4,0,6,0,10,-380));const d=jo({width:44,runLength:140,height:112,flightCount:3,stepsPerFlight:12,landingDepth:12,balustradeHeight:1.15});d.translate(0,10,-145),s.push(d),n._addMesh(n._trackGeo(rt(s)),a,t);const m=me([{dr:-5,dy:-6,zone:6},{dr:5,dy:-6,zone:1},{dr:5,dy:6,zone:6},{dr:-5,dy:6,zone:1}],115,48,Math.PI*2,!1,0),p=me([{dr:-4,dy:-5,zone:6},{dr:4,dy:-5,zone:5},{dr:4,dy:5,zone:6},{dr:-4,dy:5,zone:5}],92,48,Math.PI*2,!1,0);p.rotateX(Math.PI*.5);const h=Se({radius:132,startAngle:0,arcAngle:Math.PI*2,width:14,height:14,bays:24});h.rotateZ(.48);const f=nt({wBot:26,dBot:26,wTop:26,dTop:26,height:26,bevel:8,zoneFace:5,zoneBevel:6});f.translate(0,-13,0);const v=n._trackGeo(rt([m,p,h,f])),g=n._addMesh(v,a,t);g.position.set(0,440,-380),n._animables.push(M=>{g.rotation.y=M*.18,g.rotation.z=Math.sin(M*.11)*.25}),n._registerBoxDeck(0,0,540,610,10),n._registerBoxDeck(0,-20,160,120,42),n._registerBoxDeck(0,-380,72,68,320);const _=[];for(let M=0;M<12;M++){const y=M<6?-1:1,w=M%6;_.push({x:y*(290+w%2*85),y:10,z:-260+w*110,yaw:y>0?-Math.PI*.5:Math.PI*.5,scale:1.15})}const x=[],S=[],b=[];for(let M=-4;M<=4;M++)x.push({x:M*48,y:10,z:445,yaw:0}),x.push({x:M*36,y:42,z:92,yaw:0}),(Math.abs(M)===1||Math.abs(M)===3)&&(S.push({x:M*34,y:10,z:430,yaw:0}),b.push({x:M*62,y:10,z:465,yaw:0}));ho(n,t,{style:"eastern",archMat:a,radius:480,baseY:10,pavilionPositions:_,lanternPositions:x,statuePositions:S,flagpolePositions:b,humanDoorPositions:[{x:0,y:42,z:58,yaw:0},{x:-72,y:42,z:58,yaw:0},{x:72,y:42,z:58,yaw:0}],railingSegments:[{ax:-225,az:168,bx:-120,bz:168,y:21},{ax:120,az:168,bx:225,bz:168,y:21},{ax:-190,az:98,bx:-115,bz:98,y:42},{ax:115,az:98,bx:190,bz:98,y:42}],boatPositions:[{x:-195,y:11.1,z:340,yaw:.2},{x:195,y:11.1,z:340,yaw:-.3}],deckAreas:[{shape:"box",cx:-350,cz:50,hx:140,hz:320,y:10},{shape:"box",cx:350,cz:50,hx:140,hz:320,y:10}],treeCount:38,birdCount:32},o)}function ym(n,t,e,o){const a=n._createArchMat(e,{poolBounce:.2,microTileOn:.65}),i=[];i.push(xa(1060,1060,14,-48,120,0,6));const s=[{dr:-365,dy:14,zone:0},{dr:385,dy:14,zone:0},{dr:365,dy:46,zone:6},{dr:-365,dy:46,zone:6}];i.push(me(s,.1,64,Math.PI*2,!1,0));for(let h=0;h<4;h++){const f=jo({width:82,runLength:96,height:32,flightCount:2,stepsPerFlight:14,landingDepth:12,balustradeHeight:1.15});f.translate(0,14,462),f.rotateY(h/4*Math.PI*2),i.push(f)}for(let h=0;h<36;h++){const f=h/36*Math.PI*2,v=le({height:86,rTop:5.2,rShaft:6.2,rBaseFlare:2.6,flareHeight:10,topFlare:2.8,topFlareHeight:9,radialSegs:20,heightSegs:12,flutingCount:16,flutingDepth:.65,zoneVal:0});v.translate(Math.cos(f)*336,46,Math.sin(f)*336),i.push(v)}const r=[{dr:-14,dy:132,zone:1},{dr:16,dy:132,zone:0},{dr:18,dy:148,zone:6},{dr:-14,dy:148,zone:6}];i.push(me(r,336,64,Math.PI*2,!1,0));const c=[{dr:-18,dy:46,zone:0},{dr:18,dy:46,zone:0},{dr:16,dy:135,zone:1},{dr:12,dy:155,zone:3},{dr:16,dy:175,zone:1},{dr:20,dy:224,zone:6},{dr:-18,dy:224,zone:6}];i.push(me(c,212,64,Math.PI*2,!1,0));for(let h=0;h<24;h++){const f=(h+.5)/24*Math.PI*2,v=le({height:118,rTop:4.8,rShaft:5.8,rBaseFlare:2.2,flareHeight:12,topFlare:2.5,topFlareHeight:10,radialSegs:18,heightSegs:12,flutingCount:16,flutingDepth:.6,zoneVal:0});v.translate(Math.cos(f)*260,46,Math.sin(f)*260),i.push(v)}for(let h=0;h<24;h++){const f=h/24*Math.PI*2,v=Oi(214,266,155,224,0,5.5);v.rotateY(f),i.push(v)}for(let h=0;h<4;h++){const f=_n({width:176,depth:76,colHeight:118,colCount:8,colRows:2,colRadius:5.4,pedimentHeight:42,entablatureHeight:22,stepsHeight:10,flutingCount:16});f.translate(0,46,280),f.rotateY(h/4*Math.PI*2),i.push(f)}const l=Lc({radius:210,height:220,thickness:22,oculusRadius:36,ribCount:24,cofferRings:5,cofferCols:24,steppedRings:4,radialSegs:64,latSegs:20});l.translate(0,224,0),i.push(l);for(let h=0;h<8;h++){const f=h/8*Math.PI*2,v=wt(4.5,16,2,6,76,1,2,6,1,Math.cos(f)*44,442,Math.sin(f)*44,-f);i.push(v)}const u=Se({radius:56,startAngle:0,arcAngle:Math.PI*2,width:12,height:12,bays:20});u.translate(0,478,0),i.push(u),n._addMesh(n._trackGeo(rt(i)),a,t),n._registerCircleDeck(0,0,520,14),n._registerCircleDeck(0,0,362,46);const d=[],m=[],p=[];for(let h=0;h<16;h++){const f=(h+.5)/16*Math.PI*2;m.push({x:Math.cos(f)*405,y:14,z:Math.sin(f)*405,yaw:-f}),h%2===0&&p.push({x:Math.cos(f)*352,y:46,z:Math.sin(f)*352,yaw:-f}),h%4===1&&d.push({x:Math.cos(f)*445,y:14,z:Math.sin(f)*445,yaw:-f,scale:1.2})}ho(n,t,{style:"western",archMat:a,radius:470,baseY:14,pavilionPositions:d,lanternPositions:m,statuePositions:p,humanDoorPositions:[{x:0,y:56,z:214,yaw:0},{x:0,y:56,z:-214,yaw:Math.PI}],deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:385,rOut:495,y:14}],treeCount:36,birdCount:34},o)}function bm(n,t,e,o){const a=n._createArchMat(e,{poolBounce:.45,microTileOn:.2}),i=n._createPoolWaterMat(e,420),s=[];s.push(xa(1150,1150,12,-48,42,0,6)),kn(n,t,i,0,13,0,980,980);for(let h=0;h<4;h++){const f=wt(68,560,62,560,16,4,1,0,6,0,4,280);f.rotateY(h/4*Math.PI*2),s.push(f)}s.push(wt(700,700,680,680,18,22,1,0,6,0,4,0));let r=22;for(let h=0;h<9;h++){const f=620-h*56,v=36,g=Jn({width:f,depth:f,height:v,taludFrac:.46,taludSlope:15,tableroRecess:4.5,corniceOut:3.6,bevel:6,pilasterCount:Math.max(4,14-h)});g.translate(0,r,0),s.push(g),r+=v}for(let h=0;h<4;h++){const f=jo({width:68,runLength:235,height:324,flightCount:9,stepsPerFlight:6,landingDepth:6,balustradeWidth:4.2,balustradeHeight:1.15,skirtDrop:-6});f.translate(0,22,326),f.rotateY(h/4*Math.PI*2),s.push(f);for(const v of[-1,1]){const g=wt(11,16,8,12,14,2.2,2,6,1,v*36,22,328);g.rotateY(h/4*Math.PI*2),s.push(g)}}for(const h of[-1,1]){const f=Jn({width:58,depth:76,height:32,pilasterCount:4});f.translate(h*42,346,-12),s.push(f),s.push(wt(46,62,36,52,48,5,2,h<0?5:4,6,h*42,378,-12))}for(const h of[-1,1])for(const f of[-1,1]){const v=h*395,g=f*395;s.push(wt(190,190,178,178,16,10,1,0,6,v,4,g));for(let _=0;_<4;_++){const x=152-_*28,S=Jn({width:x,depth:x,height:24,taludSlope:7,pilasterCount:6-_});S.translate(v,20+_*24,g),s.push(S)}}n._addMesh(n._trackGeo(rt(s)),a,t);const c=me([{dr:-8,dy:-6,zone:6},{dr:8,dy:-6,zone:5},{dr:8,dy:6,zone:6},{dr:-8,dy:6,zone:1}],46,40,Math.PI*2,!1,0);c.rotateX(Math.PI*.5);const l=wt(28,28,18,18,16,6,1,5,6,0,-8,0),u=n._addMesh(n._trackGeo(rt([c,l])),a,t);u.position.set(0,442,-12),n._animables.push(h=>{u.rotation.z=h*.22}),n._registerBoxDeck(0,0,340,340,22),n._registerBoxDeck(0,0,82,82,346);const d=[],m=[],p=[];for(let h=0;h<16;h++){const f=h/16*Math.PI*2;d.push({x:Math.cos(f)*320,y:22,z:Math.sin(f)*320,yaw:-f}),h%4===0&&p.push({x:Math.cos(f+.35)*315,y:22,z:Math.sin(f+.35)*315,yaw:-f}),h<8&&m.push({x:Math.cos(f+.2)*435,y:12.9,z:Math.sin(f+.2)*435,yaw:f+Math.PI*.5})}ho(n,t,{style:"aztec",archMat:a,radius:440,baseY:22,pavilionPositions:p,lanternPositions:d,boatPositions:m,statuePositions:[{x:-38,y:346,z:48,yaw:0},{x:38,y:346,z:48,yaw:0}],humanDoorPositions:[{x:-42,y:346,z:26,yaw:0},{x:42,y:346,z:26,yaw:0}],deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:315,rOut:342,y:22}],treeCount:24,birdCount:30},o)}function xm(n,t,e,o){const a=n._createArchMat(e,{poolBounce:0,microTileOn:.25}),i=[];i.push(xa(1340,1340,10,-48,64,0,6));const s=_l({baseWidth:600,height:530,steppedBaseH:54,steppedTiers:3,cleftWidth:42,capGap:24,capHeight:68,skirtDrop:-48,includeCap:!0});s.translate(0,0,-210),i.push(s);for(const l of[-1,1]){const u=_l({baseWidth:215,height:190,steppedBaseH:24,steppedTiers:2,cleftWidth:16,capGap:10,capHeight:28,skirtDrop:-48,includeCap:!0});u.translate(l*440,0,-320),i.push(u)}i.push(wt(96,560,84,550,14,8,1,0,6,0,10,380));for(let l=0;l<6;l++){const u=140+l*30;for(let d=0;d<8;d++){const m=(d-3.5)*26,p=le({height:54,rTop:3.8,rShaft:4.5,rBaseFlare:2.2,flareHeight:8,topFlare:2.8,topFlareHeight:7,radialSegs:14,heightSegs:8,flutingCount:12,flutingDepth:.45,zoneVal:0});p.translate(m,24,u),i.push(p)}i.push(wt(210,8,206,8,9,1.5,1,6,1,0,78,u))}for(const l of[340,560]){for(const u of[-1,1])i.push(wt(92,42,68,28,108,6,1,0,6,u*74,10,l));i.push(wt(76,30,72,26,22,4,1,6,3,0,64,l))}for(let l=0;l<6;l++){const u=155+l*86,d=135+l%2*32;for(const m of[-1,1]){const p=m*(115+l%2*22);i.push(wt(24,24,19,19,18,3,1,0,1,p,10,u)),i.push(wt(15,15,7,7,d,1.5,1,1,0,p,28,u)),i.push(wt(7.5,7.5,.5,.5,18,.5,1,6,5,p,28+d,u))}}n._addMesh(n._trackGeo(rt(i)),a,t),n._registerBoxDeck(0,0,650,650,10),n._registerBoxDeck(0,380,42,275,24);const r=[],c=[];for(let l=0;l<10;l++){const u=130+l*52;r.push({x:-34,y:24,z:u,yaw:Math.PI*.5}),r.push({x:34,y:24,z:u,yaw:-Math.PI*.5}),l%2===0&&(c.push({x:-24,y:24,z:u,yaw:Math.PI*.5}),c.push({x:24,y:24,z:u,yaw:-Math.PI*.5}))}ho(n,t,{style:"egyptian",archMat:a,radius:520,baseY:10,lanternPositions:r,statuePositions:c,pavilionPositions:[{x:-195,y:10,z:450,yaw:0},{x:195,y:10,z:450,yaw:0},{x:-210,y:10,z:220,yaw:0},{x:210,y:10,z:220,yaw:0}],humanDoorPositions:[{x:0,y:24,z:340,yaw:0},{x:0,y:24,z:560,yaw:0}],deckAreas:[{shape:"box",cx:-280,cz:350,hx:140,hz:220,y:10},{shape:"box",cx:280,cz:350,hx:140,hz:220,y:10}],treeCount:30,birdCount:28},o)}function _m(n,t,e,o){const a=n._createArchMat(e,{poolBounce:.55,microTileOn:.25}),i=n._createPoolWaterMat(e,340),s=[],r=[];s.push(xa(1060,1060,12,-48,38,0,6)),r.push(Ls(0,13,0,920,920)),s.push(wt(760,760,740,740,18,24,1,0,6,0,4,0));const c=[0,5,4,3,1,5,6],l=[];let u=22;for(let m=0;m<7;m++){const p=660-m*76,h=48+(m===0?12:0);if(s.push(wt(p,p,p-26,p-26,h,14,1,c[m],6,0,u,0)),m>=1&&m<=5){const v=p*.56;for(let _=0;_<4;_++){const x=wt(v,38,v+10,44,14,4,1,0,6,0,u+h-14,p*.48);x.rotateY(_/4*Math.PI*2),s.push(x)}r.push(Ls(0,u+h+.4,p*.48,v*.72,24));const g=Ao(new mo(v*.34,h),0);g.translate(0,u+h*.5,p*.5+22),r.push(g)}const f=u+h;l.push({shape:"box",cx:0,cz:0,hx:p*.44,hz:p*.44,y:f}),n._registerBoxDeck(0,0,p*.46,p*.46,f),u=f}Oc(n,t,i,r),s.push(wt(128,128,114,114,58,8,2,5,6,0,u,0)),s.push(wt(96,96,34,34,32,12,1,6,5,0,u+58,0));const d=jo({width:64,runLength:210,height:170,flightCount:4,stepsPerFlight:10,landingDepth:12,balustradeHeight:1.15});d.translate(0,22,410),s.push(d);for(const m of[-1,1]){const p=jo({width:38,runLength:145,height:60,flightCount:2,stepsPerFlight:10,landingDepth:10,balustradeHeight:1.15});p.rotateY(m*Math.PI*.5),p.translate(m*195,22,345),s.push(p)}for(let m=0;m<4;m++){const p=wt(58,160,54,160,18,4,1,5,6,0,4,420);p.rotateY(m/4*Math.PI*2),s.push(p)}n._addMesh(n._trackGeo(rt(s)),a,t),ho(n,t,{style:"babylon",archMat:a,radius:420,baseY:22,deckAreas:l.slice(0,5),pavilionPositions:[{x:-165,y:22,z:325,yaw:0},{x:165,y:22,z:325,yaw:0},{x:-135,y:178,z:185,yaw:0},{x:135,y:178,z:185,yaw:0}],boatPositions:[{x:-240,y:12.9,z:420,yaw:.4},{x:240,y:12.9,z:420,yaw:-.4}],treeCount:48,birdCount:30},o)}function wm(n,t,e,o){const a=n._createArchMat(e,{poolBounce:.58,microTileOn:.3}),i=n._createPoolWaterMat(e,480),s=[];s.push(xa(1180,1180,14,-48,32,0,6)),kn(n,t,i,0,15,0,980,980);for(let l=0;l<4;l++){const u=wt(54,480,48,480,18,4,1,0,6,0,6,330);u.rotateY(l/4*Math.PI*2),s.push(u)}const r=[{w:640,h:28,y0:14},{w:440,h:36,y0:42},{w:260,h:42,y0:78}];for(const l of r){s.push(wt(l.w,l.w,l.w-16,l.w-16,l.h,12,2,0,6,0,l.y0,0));for(let u=0;u<4;u++){const d=wt(42,42,16,16,62,6,4,1,6,0,l.y0+l.h-4,l.w*.45);d.rotateY(u/4*Math.PI*2),s.push(d)}n._registerBoxDeck(0,0,l.w*.46,l.w*.46,l.y0+l.h)}for(let l=0;l<4;l++){const u=jo({width:44,runLength:215,height:106,flightCount:3,stepsPerFlight:12,landingDepth:14,balustradeHeight:1.15});u.translate(0,14,335),u.rotateY(l/4*Math.PI*2),s.push(u)}const c=[{x:0,z:0,w:96,h:355},{x:-86,z:-86,w:62,h:235},{x:86,z:-86,w:62,h:235},{x:-86,z:86,w:62,h:235},{x:86,z:86,w:62,h:235}];for(const l of c){let d=120;for(let p=0;p<6;p++){const h=p/6,f=l.w*(1-h*.68),v=l.h/6;s.push(wt(f,f,f*.78,f*.78,v,f*.14,2,p%2===0?0:1,6,l.x,d,l.z)),d+=v}const m=le({height:l.h*.16,rTop:1.2,rShaft:l.w*.1,rBaseFlare:l.w*.08,flareHeight:12,radialSegs:12,heightSegs:6,zoneVal:6});m.translate(l.x,d-4,l.z),s.push(m)}n._addMesh(n._trackGeo(rt(s)),a,t),ho(n,t,{style:"khmer",archMat:a,radius:420,baseY:14,pavilionPositions:[{x:-190,y:42,z:190,yaw:0},{x:190,y:42,z:190,yaw:0},{x:-190,y:42,z:-190,yaw:Math.PI},{x:190,y:42,z:-190,yaw:Math.PI}],boatPositions:[{x:-340,y:14.9,z:360,yaw:.6},{x:340,y:14.9,z:-360,yaw:-.5},{x:-350,y:14.9,z:-340,yaw:1.1}],humanDoorPositions:[{x:0,y:120,z:112,yaw:0},{x:0,y:120,z:-112,yaw:Math.PI}],deckAreas:[{shape:"box",cx:-245,cz:0,hx:55,hz:220,y:42},{shape:"box",cx:245,cz:0,hx:55,hz:220,y:42}],treeCount:34,birdCount:32},o)}function Mm(n,t,e,o){const a=n._createArchMat(e,{poolBounce:.65,microTileOn:.3}),i=n._createPoolWaterMat(e,140),s=[],r=304,c=280,l=[[0,385,980,210],[0,-385,980,210],[-385,0,210,560],[385,0,210,560]];for(const[h,f,v,g]of l)s.push(wt(v+96,g+96,v,g,r+48,20,4,0,6,h,-48,f));for(let h=0;h<4;h++)for(let f=-3;f<=3;f++){const v=wt(42,86,24,34,r+48,6,3,1,6,f*112,-48,502);v.rotateY(h/4*Math.PI*2),s.push(v)}const u=10,d=[];for(let h=0;h<u;h++){const v=r-h*30-30,g=270-h*21,_=24,x=g*2+_*2;s.push(wt(x,_,x,_,32,2,1,h%2===0?0:1,6,0,v,g+_*.5)),s.push(wt(x,_,x,_,32,2,1,h%2===0?0:1,6,0,v,-g-_*.5)),s.push(wt(_,g*2,_,g*2,32,2,1,h%2===0?0:1,6,-g-_*.5,v,0)),s.push(wt(_,g*2,_,g*2,32,2,1,h%2===0?0:1,6,g+_*.5,v,0));const S=Math.max(2,6-Math.floor(h/2));for(let b=0;b<4;b++)for(let M=0;M<S;M++){const y=((M+.5)/S-.5)*(g*1.55);for(const w of[-1,1]){const C=jo({width:11,runLength:26,height:30,flightCount:1,stepsPerFlight:10,landingDepth:0,balustradeWidth:.9,balustradeHeight:1.15,skirtDrop:-4});C.rotateY(w*Math.PI*.5),C.translate(y+w*13,v,g-6),C.rotateY(b/4*Math.PI*2),s.push(C)}}h===0&&(d.push({shape:"box",cx:0,cz:385,hx:460,hz:95,y:r}),d.push({shape:"box",cx:0,cz:-385,hx:460,hz:95,y:r}))}s.push(wt(210,210,195,195,52,12,1,0,6,0,-48,0)),kn(n,t,i,0,9,0,155,155),s.push(wt(36,36,30,30,22,4,2,1,6,0,4,0));for(let h=0;h<4;h++){for(let v=-5;v<=5;v++){const g=le({height:26,rTop:2.2,rShaft:2.6,rBaseFlare:1.2,flareHeight:4,radialSegs:12,heightSegs:6,zoneVal:1});g.translate(v*46,r,295),g.rotateY(h/4*Math.PI*2),s.push(g)}const f=wt(540,28,548,32,9,3,1,6,1,0,r+26,295);f.rotateY(h/4*Math.PI*2),s.push(f)}n._addMesh(n._trackGeo(rt(s)),a,t),n._registerBoxDeck(0,385,480,100,r),n._registerBoxDeck(0,-385,480,100,r),n._registerBoxDeck(-385,0,100,280,r),n._registerBoxDeck(385,0,100,280,r),n._registerBoxDeck(0,0,16,16,26);const m=[],p=[];for(let h=0;h<4;h++){const f=h/4*Math.PI*2,v=Math.cos(f),g=Math.sin(f);m.push({x:v*335-g*140,y:r,z:g*335+v*140,yaw:-f}),m.push({x:v*335+g*140,y:r,z:g*335-v*140,yaw:-f});for(let _=-3;_<=3;_++)p.push({x:v*282-g*_*65,y:r,z:g*282+v*_*65,yaw:-f})}ho(n,t,{style:"indian",archMat:a,radius:360,baseY:c+24,pavilionPositions:m,lanternPositions:p,humanDoorPositions:[{x:0,y:r,z:300,yaw:0},{x:0,y:r,z:-300,yaw:Math.PI}],deckAreas:d,treeCount:32,birdCount:30},o)}function Sm(n,t,e,o){const a=n._createArchMat(e,{poolBounce:0,microTileOn:.15}),i=[];i.push(wt(960,340,940,330,275,18,2,0,6,0,-265,-110));for(let d=0;d<9;d++){const m=(d-4)*106;i.push(wt(48,128,34,72,275,7,3,4,1,m,-265,36))}i.push(wt(940,210,860,165,710,32,3,4,0,0,-265,-260));for(const d of[-1,1])i.push(wt(260,240,220,210,460,24,3,4,1,d*330,-48,-145));const s=_n({width:280,depth:74,colHeight:122,colCount:6,colRows:2,colRadius:6.4,pedimentHeight:42,entablatureHeight:24,stepsHeight:14,flutingCount:14,zoneMain:4,zoneTrim:6,zoneRecess:3});s.translate(0,10,-145),i.push(s),i.push(wt(54,24,50,22,92,3,1,3,6,0,24,-172));for(const d of[-1,1]){const m=_n({width:82,depth:48,colHeight:84,colCount:4,colRows:1,colRadius:3.8,pedimentHeight:26,entablatureHeight:14,stepsHeight:6,flutingCount:12,zoneMain:4,zoneTrim:6,zoneRecess:3});m.translate(d*92,208,-155),i.push(m)}i.push(wt(86,86,80,80,14,18,1,0,6,0,206,-145));for(let d=0;d<8;d++){const m=d/8*Math.PI*2,p=le({height:82,rTop:3.2,rShaft:3.8,rBaseFlare:1.8,flareHeight:8,radialSegs:12,heightSegs:6,flutingCount:12,flutingDepth:.4,zoneVal:4});p.translate(Math.cos(m)*32,220,-145+Math.sin(m)*32),i.push(p)}const r=le({height:62,rTop:4.5,rShaft:28,rBaseFlare:12,flareHeight:16,radialSegs:20,heightSegs:10,zoneVal:6});r.translate(0,302,-145),i.push(r);const c=jo({width:68,runLength:62,height:14,flightCount:1,stepsPerFlight:14,landingDepth:0,balustradeHeight:1.15});c.translate(0,10,-45),i.push(c),n._addMesh(n._trackGeo(rt(i)),a,t),n._registerBoxDeck(0,-110,460,155,10);const l=[],u=[];for(let d=-430;d<=430;d+=48)l.push({ax:d,az:48,bx:d+36,bz:48,y:10}),u.push({x:d,y:10,z:38,yaw:0});ho(n,t,{style:"petra",archMat:a,radius:360,baseY:10,railingSegments:l,lanternPositions:u,statuePositions:[{x:-58,y:10,z:-28,yaw:0},{x:58,y:10,z:-28,yaw:0}],pavilionPositions:[{x:-165,y:10,z:-20,yaw:0},{x:165,y:10,z:-20,yaw:0}],humanDoorPositions:[{x:0,y:24,z:-158,yaw:0}],deckAreas:[{shape:"box",cx:0,cz:-20,hx:170,hz:55,y:10}],treeCount:18,birdCount:26},o)}function Cm(n,t,e,o){const a=n._createArchMat(e,{poolBounce:.55,microTileOn:.25}),i=n._createPoolWaterMat(e,360),s=[];s.push(xa(1080,1180,14,-48,42,0,6)),Oc(n,t,i,[Ls(0,14.8,355,110,320),Ls(0,14.8,355,420,76)]),s.push(wt(420,420,405,405,174,88,1,0,6,0,14,-60));const r=me([{dr:-18,dy:188,zone:5},{dr:14,dy:188,zone:5},{dr:16,dy:224,zone:6},{dr:-18,dy:224,zone:3}],182,56,Math.PI*2,!1,0);r.translate(0,0,-60),s.push(r);const c=Lc({radius:192,height:235,thickness:16,oculusRadius:10,ribCount:24,cofferRings:4,cofferCols:20,steppedRings:3,radialSegs:56,latSegs:18,zoneOuter:5,zoneRib:6,zoneCoffer:3,zoneOculus:6});c.translate(0,218,-60),s.push(c);const l=le({height:64,rTop:1.5,rShaft:5.5,rBaseFlare:8,flareHeight:16,radialSegs:14,heightSegs:8,zoneVal:6});l.translate(0,448,-60),s.push(l);for(let d=0;d<4;d++){const m=d/4*Math.PI*2,p=[];for(const v of[-1,1])p.push(wt(36,56,34,52,184,4,1,5,6,v*74,14,215));p.push(wt(184,56,184,56,36,4,1,5,6,0,178,215)),p.push(wt(112,16,112,16,164,2,1,3,6,0,14,182));const h=5;for(let v=0;v<h;v++){const g=112+v*13.5,_=7-v,x=102-v*14,S=x/_,b=192+v*4.5;for(let M=0;M<_;M++){const y=((M+.5)/_-.5)*x;p.push(wt(S*.92,12,S*1.18,16,13,1.5,2,v%2===0?6:1,3,y,g,b))}}const f=rt(p);f.translate(0,0,-60),f.rotateY(m),s.push(f)}for(const d of[-1,1])for(const m of[-1,1]){const p=d*275,h=m*275-60;s.push(wt(42,42,34,34,44,6,1,5,6,p,14,h));const f=le({height:315,rTop:11,rShaft:14,rBaseFlare:6,flareHeight:24,topFlare:6,topFlareHeight:16,radialSegs:16,heightSegs:12,flutingCount:16,flutingDepth:.65,zoneVal:0});f.translate(p,58,h),s.push(f),s.push(wt(38,38,42,42,14,8,2,6,3,p,355,h)),s.push(wt(22,22,6,6,48,5,2,5,6,p,372,h))}n._addMesh(n._trackGeo(rt(s)),a,t),n._registerBoxDeck(0,0,520,570,14);const u=[];for(let d=0;d<10;d++){const m=200+d*34;u.push({x:-64,y:14,z:m,yaw:0}),u.push({x:64,y:14,z:m,yaw:0})}ho(n,t,{style:"persian",archMat:a,radius:440,baseY:14,lanternPositions:u,pavilionPositions:[{x:-165,y:14,z:360,yaw:0},{x:165,y:14,z:360,yaw:0},{x:-245,y:14,z:240,yaw:0},{x:245,y:14,z:240,yaw:0}],humanDoorPositions:[{x:0,y:14,z:132,yaw:0}],deckAreas:[{shape:"box",cx:-195,cz:360,hx:110,hz:140,y:14},{shape:"box",cx:195,cz:360,hx:110,hz:140,y:14}],treeCount:36,birdCount:30},o)}function Pm(n,t,e,o){const a=n._createArchMat(e,{poolBounce:0,microTileOn:0}),i=[];i.push(xa(1120,1240,16,-48,64,0,6)),i.push(wt(116,480,110,476,195,8,2,0,1,0,16,0)),i.push(wt(114,478,8,460,84,3,1,1,6,0,211,0)),i.push(wt(340,102,332,96,190,8,2,0,1,0,16,-20)),i.push(wt(334,98,310,8,80,3,1,1,6,0,206,-20));for(const u of[-1,1])i.push(wt(48,440,44,434,104,6,1,0,1,u*78,16,0));for(let u=0;u<14;u++){const d=-205+u*32;if(!(Math.abs(d+20)<58))for(const m of[-1,1])i.push(Oi(m*54,m*145,16,190,d,5.2)),i.push(Oi(m*56,m*145,16,145,d,4.4))}for(const u of[-1,1]){const d=u*74;i.push(wt(72,72,58,58,290,10,4,0,1,d,16,240)),i.push(wt(48,48,42,42,74,8,2,3,6,d,306,240)),i.push(wt(42,42,3,3,118,6,3,6,1,d,380,240));for(const m of[-1,1])for(const p of[-1,1])i.push(wt(10,10,1.5,1.5,42,2,1,6,1,d+m*24,306,240+p*24))}i.push(wt(64,64,46,46,110,12,2,1,6,0,240,-20)),i.push(wt(42,42,2.5,2.5,195,8,3,6,1,0,350,-20));const s=(u,d,m,p)=>{const h=me([{dr:-5,dy:-4,zone:6},{dr:5,dy:-4,zone:1},{dr:5,dy:4,zone:6},{dr:-5,dy:4,zone:1}],36,32,Math.PI*2,!1,0);h.rotateX(Math.PI*.5);const f=wt(66,6,66,6,66,18,1,3,5,0,-33,0),v=rt([h,f]);v.rotateY(p),v.translate(u,d,m),i.push(v)};s(0,148,242,0),s(-172,142,-20,Math.PI*.5),s(172,142,-20,Math.PI*.5);const r=jo({width:72,runLength:56,height:16,flightCount:2,stepsPerFlight:8,landingDepth:8,balustradeHeight:1.15});r.translate(0,16,315),i.push(r),n._addMesh(n._trackGeo(rt(i)),a,t),n._registerBoxDeck(0,0,540,600,16);const c=[];for(let u=0;u<64;u++){const d=u/64*Math.PI*2*2+o()*.25,m=235+o()*270,p=Math.cos(d)*m,h=Math.sin(d)*m;Math.abs(p)<165&&Math.abs(h)<265||Math.abs(p)<205&&Math.abs(h+20)<95||Math.abs(p)<60&&h>240||c.push({x:p,y:16,z:h,yaw:Math.floor(o()*4)*Math.PI/2,scale:.85+o()*.55})}const l=[];for(let u=0;u<12;u++){const d=290+u*26;l.push({x:-44,y:16,z:d,yaw:0}),l.push({x:44,y:16,z:d,yaw:0})}ho(n,t,{style:"gothic",archMat:a,radius:480,baseY:16,pavilionPositions:c,lanternPositions:l,humanDoorPositions:[{x:0,y:32,z:244,yaw:0},{x:-32,y:32,z:244,yaw:0},{x:32,y:32,z:244,yaw:0}],flagpolePositions:[{x:-64,y:16,z:340,yaw:0},{x:64,y:16,z:340,yaw:0},{x:-64,y:16,z:420,yaw:0},{x:64,y:16,z:420,yaw:0}],deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:270,rOut:510,y:16}],treeCount:28,birdCount:42},o)}function km(n,t,e,o,a=null){const i=pm(a),s=gm(t,o);switch(t){case"imperial_celestial_palace":Pl(n,e,s,i);break;case"olympian_pantheon_acropolis":ym(n,e,s,i);break;case"aztec_solar_teocalli":bm(n,e,s,i);break;case"giza_solar_pyramid_complex":xm(n,e,s,i);break;case"babylon_hanging_ziggurat":_m(n,e,s,i);break;case"khmer_angkor_mandala":wm(n,e,s,i);break;case"indian_inverted_stepwell":Mm(n,e,s,i);break;case"petra_canyon_sanctuary":Sm(n,e,s,i);break;case"persian_muqarnas_dome":Cm(n,e,s,i);break;case"gothic_cathedral_citadel":Pm(n,e,s,i);break;default:Pl(n,e,s,i);break}}const Qs=new zt,Ua=new Ut,Oo=new z,Ks=new z,Ha=new z(0,1,0),kl=new ot(1.05,1,.94),Al=new ot(.28,.42,.62),Tl=new ot(.14,.16,.18);function Ts(n,t){return n instanceof ot?n.clone():typeof n=="number"||typeof n=="string"?new ot(n):new ot(t)}function Am(n){let t=n>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Uc(n){let t=2166136261;for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}const Tm={ivory_travertine:0,monolith_obsidian:1,aerospace_titanium:2,sacred_celadon_gold:3,imperial_vermilion_jade:4,pentelic_marble_bronze:5,obsidian_jade_limestone:6,giza_sandstone_electrum:7};function zm(n,t,e,o){const a=(n==null?void 0:n.variant)||{},i=a.materialEthos||"ivory_travertine",s=Number.isFinite(a.materialEthosIndex)?a.materialEthosIndex:Tm[i]??0,r=a.complexityPole||"minimal_pure",c=Number.isFinite(a.complexity)?$.clamp(Number(a.complexity),.05,1):r==="minimal_pure"?.14:r==="tectonic_layered"?.84:.48;return{seedInt:Number.isFinite(a.seedInt)?a.seedInt:Uc(String((n==null?void 0:n.type)||"surf")),eraState:a.eraState||"pristine",materialEthos:i,materialEthosIndex:s,complexityPole:r,complexity:c,curvaturePole:a.curvaturePole||"catenary_curved",repetitionPole:a.repetitionPole||"staggered_ensemble",tierCount:$.clamp(Math.round(a.tierCount??3),1,5),symmetry:$.clamp(Math.round(a.symmetry??8),3,16),completeness:$.clamp(Number(a.completeness??.92),.32,1),aspectScale:$.clamp(Number(a.aspectScale??1),.68,1.48),damageRatio:$.clamp(Number(a.damageRatio??0),0,.8),beamIntensity:$.clamp(Number(a.beamIntensity??.35),0,1.5),secondaryColor:Ts(a.secondaryColor,e),accentGlowColor:Ts(a.accentGlowColor,o),primaryColor:t}}const Rm=`
#include <common>
#include <logdepthbuf_pars_vertex>

attribute float aZone;

varying vec3 vWorldPos;
varying vec3 vStructPos;
varying vec3 vWorldNormal;
varying vec3 vStructNormal;
varying vec2 vUv;
varying float vZone;
varying float vInstanceSeed;

void main() {
  vUv = uv;
  vZone = aZone;
  vec3 safeNorm = dot(normal, normal) > 1e-10 ? normal : vec3(0.0, 1.0, 0.0);

  #ifdef USE_INSTANCING
    mat4 instM = instanceMatrix;
    vec4 structPos = instM * vec4(position, 1.0);
    vec4 worldPos = modelMatrix * structPos;
    mat3 inst3 = mat3(instM);
    vec3 sqScale = max(vec3(
      dot(inst3[0], inst3[0]),
      dot(inst3[1], inst3[1]),
      dot(inst3[2], inst3[2])
    ), vec3(1e-6));
    vec3 instVec = inst3 * (safeNorm / sqScale);
    vec3 instNorm = dot(instVec, instVec) > 1e-10 ? normalize(instVec) : vec3(0.0, 1.0, 0.0);
    vStructNormal = instNorm;
    vec3 wNorm = mat3(modelMatrix) * instNorm;
    vWorldNormal = dot(wNorm, wNorm) > 1e-10 ? normalize(wNorm) : vec3(0.0, 1.0, 0.0);
    vInstanceSeed = fract(sin(dot(instM[3].xyz, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  #else
    vec4 structPos = vec4(position, 1.0);
    vec4 worldPos = modelMatrix * structPos;
    vStructNormal = normalize(safeNorm);
    vec3 wNorm = mat3(modelMatrix) * safeNorm;
    vWorldNormal = dot(wNorm, wNorm) > 1e-10 ? normalize(wNorm) : vec3(0.0, 1.0, 0.0);
    vInstanceSeed = 0.0;
  #endif

  vStructPos = structPos.xyz;
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
  #include <logdepthbuf_vertex>
}
`,Bm=`
#include <common>
#include <packing>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyColor;
uniform vec3 uGroundColor;
uniform vec3 uFogColor;
uniform float uHaze;
uniform float uEthosIndex;   // 0..3 sci-fi, 4=imperial_vermilion_jade, 5=pentelic_marble_bronze, 6=obsidian_jade_limestone, 7=giza_sandstone_electrum
uniform float uComplexity;   // 0.08..0.98
uniform float uPoolBounce;   // > 0 activates turquoise pool-water caustic bounce on soffits
uniform float uMicroTileOn;  // 1.0 enables crisp 0.75m white ceramic mosaic tiles on ivory_travertine

${oa}

varying vec3 vWorldPos;
varying vec3 vStructPos;
varying vec3 vWorldNormal;
varying vec3 vStructNormal;
varying vec2 vUv;
varying float vZone;
varying float vInstanceSeed;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float valueNoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

void sampleArchJoints(vec2 p, float distCam, float complexity, float microTile, out float h, out float grout, out float tone) {
  // Monumental architectural poured-concrete / titanium slab module (14m x 8.5m)
  vec2 slabCoord = p / vec2(14.0, 8.5);
  vec2 slabId = floor(slabCoord);
  vec2 slabF = fract(slabCoord);
  vec2 dSlab = min(slabF, 1.0 - slabF);
  float slabDist = min(dSlab.x, dSlab.y);
  float slabFade = 1.0 - smoothstep(950.0, 3200.0, distCam);
  float slabGrout = (1.0 - smoothstep(0.0, 0.020, slabDist)) * slabFade;

  // Fine 0.85m dreamcore white ceramic micro-mosaic tile grid (fades cleanly before Nyquist)
  float microFade = (1.0 - smoothstep(42.0, 180.0, distCam)) * microTile;
  vec2 tileCoord = p / 0.85;
  vec2 tileId = floor(tileCoord);
  vec2 tileF = fract(tileCoord);
  vec2 dTile = min(tileF, 1.0 - tileF);
  float tileDist = min(dTile.x, dTile.y);
  float tileGrout = (1.0 - smoothstep(0.0, 0.055, tileDist)) * microFade;

  // Macro tectonic monolith expansion joints (42m x 22m)
  vec2 tecCoord = p / vec2(42.0, 22.0);
  vec2 tecId = floor(tecCoord);
  vec2 tecF = fract(tecCoord);
  vec2 dTec = min(tecF, 1.0 - tecF);
  float tecSeam = (1.0 - smoothstep(0.0, 0.022, min(dTec.x, dTec.y))) * smoothstep(0.28, 0.78, complexity);

  float microTone = hash21(tileId) * 0.03 * microFade;
  tone = hash21(slabId + vInstanceSeed * 19.0) * 0.10 + hash21(tecId) * 0.16 * complexity + microTone;
  grout = clamp(slabGrout * 0.55 + tileGrout * 0.42 + tecSeam * 0.78, 0.0, 1.0);
  h = -slabGrout * 0.18 - tileGrout * 0.09 - tecSeam * 0.36 + (hash21(tecId) - 0.5) * 0.22 * complexity;
}

void main() {
  vec3 N = dot(vWorldNormal, vWorldNormal) > 1e-10 ? normalize(vWorldNormal) : vec3(0.0, 1.0, 0.0);
  if (!gl_FrontFacing) N = -N;
  vec3 geomN = N;
  vec3 camVec = cameraPosition - vWorldPos;
  vec3 V = dot(camVec, camVec) > 1e-10 ? normalize(camVec) : vec3(0.0, 0.0, 1.0);
  vec3 L = normalize(uSunDir);
  float distCam = length(camVec);

  vec3 sNorm = dot(vStructNormal, vStructNormal) > 1e-10 ? normalize(vStructNormal) : vec3(0.0, 1.0, 0.0);
  vec3 an = abs(sNorm);
  vec3 tw = pow(an, vec3(6.0));
  tw /= max(tw.x + tw.y + tw.z, 1e-5);

  float useMicro = (uEthosIndex < 0.5 && uMicroTileOn > 0.5 && vZone < 0.5) ? 1.0 : 0.0;
  float hx, gx, tx, hy, gy, ty, hz, gz, tz;
  sampleArchJoints(vStructPos.zy, distCam, uComplexity, useMicro, hx, gx, tx);
  sampleArchJoints(vStructPos.xz, distCam, uComplexity, useMicro, hy, gy, ty);
  sampleArchJoints(vStructPos.xy, distCam, uComplexity, useMicro, hz, gz, tz);

  float hVal = hx * tw.x + hy * tw.y + hz * tw.z;
  float grout = gx * tw.x + gy * tw.y + gz * tw.z;
  float tone = tx * tw.x + ty * tw.y + tz * tw.z;

  // Guarded screen-space derivative normal bump
  vec3 dpdx = dFdx(vWorldPos);
  vec3 dpdy = dFdy(vWorldPos);
  vec3 surfGrad = cross(dpdy, N) * dFdx(hVal) + cross(N, dpdx) * dFdy(hVal);
  float det = dot(dpdx, cross(dpdy, N));
  float bumpStr = mix(0.08, 0.28, uComplexity) * (1.0 - smoothstep(420.0, 2200.0, distCam));
  if (abs(det) > 1e-8 && bumpStr > 0.002) {
    vec3 perturbed = normalize(N - sign(det) * (surfGrad / max(abs(det), 1e-6)) * bumpStr);
    if (dot(perturbed, N) > 0.38) N = perturbed;
  }

  // 8 Material Ethos palettes (0..3 sci-fi, 4..7 world civilizations)
  vec3 baseAlb;
  vec3 trimAlb;
  vec3 trussAlb;
  vec3 trenchAlb;
  vec3 copingAlb;
  float rough = 0.62;
  float metal = 0.12;
  float allowLights = 0.0;

  if (uEthosIndex < 0.5) {
    // 0: ivory_travertine — sunlit alabaster limestone micro-mosaic concrete + brushed titanium ribs + anthracite truss contrast
    baseAlb = vec3(0.76, 0.74, 0.71);
    trimAlb = vec3(0.64, 0.67, 0.72);
    trussAlb = vec3(0.16, 0.19, 0.24);
    trenchAlb = vec3(0.11, 0.14, 0.19);
    copingAlb = vec3(0.84, 0.78, 0.64);
    rough = 0.60;
    metal = 0.10;
    allowLights = 0.52;
  } else if (uEthosIndex < 1.5) {
    // 1: monolith_obsidian — brutalist matte dark basalt + brushed titanium-bronze ribs + amber gallery slits
    baseAlb = vec3(0.14, 0.16, 0.19);
    trimAlb = vec3(0.56, 0.58, 0.62);
    trussAlb = vec3(0.09, 0.11, 0.14);
    trenchAlb = vec3(0.055, 0.07, 0.095);
    copingAlb = vec3(0.72, 0.63, 0.46);
    rough = 0.50;
    metal = 0.42;
    allowLights = 0.78;
  } else if (uEthosIndex < 2.5) {
    // 2: aerospace_titanium — two-tone ceramic-titanium panels + dark gunmetal trusses + warm copper radiators
    baseAlb = vec3(0.64, 0.68, 0.73);
    trimAlb = vec3(0.36, 0.40, 0.46);
    trussAlb = vec3(0.14, 0.16, 0.20);
    trenchAlb = vec3(0.07, 0.09, 0.13);
    copingAlb = vec3(0.76, 0.68, 0.52);
    rough = 0.42;
    metal = 0.58;
    allowLights = 0.92;
  } else if (uEthosIndex < 3.5) {
    // 3: sacred_celadon_gold — ancient celadon limestone + antique sacred bronze-gold trim
    baseAlb = vec3(0.64, 0.73, 0.69);
    trimAlb = vec3(0.82, 0.68, 0.36);
    trussAlb = vec3(0.24, 0.23, 0.20);
    trenchAlb = vec3(0.14, 0.19, 0.21);
    copingAlb = vec3(0.88, 0.73, 0.38);
    rough = 0.50;
    metal = 0.38;
    allowLights = 0.45;
  } else if (uEthosIndex < 4.5) {
    // 4: imperial_vermilion_jade — Eastern vermilion lacquer, celadon jade & imperial gilded bronze
    baseAlb = vec3(0.58, 0.15, 0.11);
    trimAlb = vec3(0.86, 0.68, 0.25);
    trussAlb = vec3(0.18, 0.32, 0.26);
    trenchAlb = vec3(0.10, 0.16, 0.15);
    copingAlb = vec3(0.90, 0.74, 0.32);
    rough = 0.44;
    metal = 0.28;
    allowLights = 0.55;
  } else if (uEthosIndex < 5.5) {
    // 5: pentelic_marble_bronze — Classical Pentelic white marble & Corinthian bronze
    baseAlb = vec3(0.84, 0.82, 0.77);
    trimAlb = vec3(0.60, 0.48, 0.28);
    trussAlb = vec3(0.34, 0.32, 0.29);
    trenchAlb = vec3(0.18, 0.19, 0.22);
    copingAlb = vec3(0.76, 0.62, 0.34);
    rough = 0.48;
    metal = 0.18;
    allowLights = 0.28;
  } else if (uEthosIndex < 6.5) {
    // 6: obsidian_jade_limestone — Mesoamerican ochre-red limestone, sacred jade & volcanic obsidian
    baseAlb = vec3(0.54, 0.39, 0.30);
    trimAlb = vec3(0.22, 0.56, 0.44);
    trussAlb = vec3(0.10, 0.11, 0.13);
    trenchAlb = vec3(0.08, 0.12, 0.11);
    copingAlb = vec3(0.78, 0.64, 0.32);
    rough = 0.58;
    metal = 0.22;
    allowLights = 0.32;
  } else {
    // 7: giza_sandstone_electrum — Golden desert ashlar sandstone & gleaming electrum gold
    baseAlb = vec3(0.76, 0.62, 0.42);
    trimAlb = vec3(0.88, 0.72, 0.32);
    trussAlb = vec3(0.36, 0.26, 0.18);
    trenchAlb = vec3(0.16, 0.13, 0.10);
    copingAlb = vec3(0.92, 0.78, 0.36);
    rough = 0.60;
    metal = 0.20;
    allowLights = 0.28;
  }

  vec3 albedo = baseAlb;
  vec3 customF0 = vec3(-1.0);
  vec3 emissiveExtra = vec3(0.0);

  if (vZone > 5.5) {
    // Zone 6: Monumental Architectural Coping & Parapet Trim (brushed champagne-titanium specular)
    albedo = copingAlb;
    rough = 0.26;
    metal = uEthosIndex < 0.5 ? 0.68 : 0.84;
  } else if (vZone > 4.5 && uEthosIndex >= 3.5) {
    // Zone 5 (Civilization Ethos 4..7): Hammered Gold / Electrum Foil & Glazed Imperial Ornament
    vec2 fwG = max(fwidth(vUv), vec2(0.04));
    float tileAA = 1.0 - smoothstep(0.25, 0.95, max(fwG.x, fwG.y) / 1.8);
    float tileRidge = (0.5 + 0.5 * sin(vUv.x * 3.49)) * tileAA;
    vec3 goldBase = uEthosIndex < 4.5
      ? mix(vec3(0.88, 0.66, 0.16), vec3(0.96, 0.78, 0.28), tileRidge)
      : mix(vec3(0.86, 0.72, 0.30), vec3(0.96, 0.84, 0.46), tileRidge);
    albedo = goldBase;
    rough = mix(0.18, 0.28, 1.0 - tileRidge);
    metal = 0.94;
    customF0 = vec3(0.98, 0.82, 0.42);
  } else if (vZone > 4.5) {
    // Zone 5: Aerospace Monocrystalline / GaAs Solar Collectors (canonical module grid & wafer batches)
    vec2 bayId = floor(vUv / vec2(30.0, 20.0));
    vec2 bayF = fract(vUv / vec2(30.0, 20.0));
    vec2 subId = floor(vUv / vec2(7.5, 5.0));
    vec2 subF = fract(vUv / vec2(7.5, 5.0));
    vec2 fwS = max(fwidth(vUv), vec2(0.04));
    float bayAA = 1.0 - smoothstep(0.32, 1.45, max(fwS.x / 30.0, fwS.y / 20.0));
    float subAA = 1.0 - smoothstep(0.28, 1.15, max(fwS.x / 7.5, fwS.y / 5.0));
    float busAA = 1.0 - smoothstep(0.22, 0.85, fwS.y / 2.5);

    float mainFrame = max(
      1.0 - smoothstep(0.032, 0.078, min(bayF.x, 1.0 - bayF.x)),
      1.0 - smoothstep(0.042, 0.095, min(bayF.y, 1.0 - bayF.y))
    ) * bayAA;
    float subGrid = max(
      1.0 - smoothstep(0.018, 0.045, min(subF.x, 1.0 - subF.x)),
      1.0 - smoothstep(0.024, 0.055, min(subF.y, 1.0 - subF.y))
    ) * subAA * 0.58;
    float busBar = (1.0 - smoothstep(0.025, 0.075, abs(fract(vUv.y / 2.5) - 0.5))) * busAA * 0.42;

    float bayRand = hash21(bayId + vec2(3.7, 11.9));
    float subRand = hash21(subId + vec2(19.3, 5.1));
    vec3 siliconColor = mix(vec3(0.008, 0.022, 0.068), mix(vec3(0.018, 0.068, 0.195), vec3(0.014, 0.092, 0.215), smoothstep(0.35, 0.88, subRand)), smoothstep(0.18, 0.85, bayRand));
    siliconColor *= (0.78 + 0.44 * subRand);
    vec3 silverFrame = vec3(0.62, 0.67, 0.75);
    vec3 subSeam = vec3(0.28, 0.33, 0.40);
    float frameMask = clamp(mainFrame, 0.0, 1.0);
    float subMask = clamp(subGrid * (1.0 - frameMask), 0.0, 1.0);

    albedo = mix(siliconColor, subSeam, subMask * 0.72);
    albedo = mix(albedo, silverFrame, frameMask);
    albedo = mix(albedo, vec3(0.68, 0.74, 0.82), busBar * (1.0 - frameMask));

    float viewGrazing = pow(clamp(1.0 - abs(dot(N, V)), 0.0, 1.0), 1.35);
    vec3 iridF0 = mix(vec3(0.09, 0.26, 0.68), mix(vec3(0.18, 0.62, 0.96), vec3(0.34, 0.24, 0.78), smoothstep(0.45, 0.92, viewGrazing)), smoothstep(0.08, 0.56, viewGrazing));
    rough = mix(0.14 + 0.04 * bayRand, 0.30, max(frameMask, subMask * 0.5));
    metal = mix(0.86, 0.90, frameMask);
    customF0 = mix(iridF0, vec3(0.68, 0.72, 0.78), frameMask);
  } else if (vZone > 3.5) {
    // Zone 4: Machined Copper-Graphite Thermal Radiator Vanes with crisp micro-channel ribs & metallic specular
    float chanStripe = 0.5 + 0.5 * sin(vUv.y * 2.4);
    float ribDark = 1.0 - 0.38 * (1.0 - smoothstep(0.0, 0.12, min(fract(vUv.x / 24.0), 1.0 - fract(vUv.x / 24.0))));
    albedo = mix(vec3(0.20, 0.11, 0.07), vec3(0.42, 0.24, 0.15), chanStripe * 0.65) * ribDark;
    rough = 0.22;
    metal = 0.92;
    customF0 = vec3(0.84, 0.52, 0.30);
    float heatGrad = exp(-abs(vUv.x) * 0.024);
    emissiveExtra += vec3(0.42, 0.16, 0.04) * heatGrad * 0.36;
  } else if (vZone > 2.5) {
    // Zone 3: Recessed City Galleries / Intake Bays / Hangar Throats
    albedo = trenchAlb;
    rough = 0.42;
    metal = 0.38;
  } else if (vZone > 1.5) {
    // Zone 2: Deep Anthracite Carbon-Molybdenum 3D Space-Truss Girders
    albedo = trussAlb;
    rough = uEthosIndex < 0.5 ? 0.36 : 0.46;
    metal = uEthosIndex < 0.5 ? 0.78 : max(metal, 0.64);
  } else if (vZone > 0.5) {
    // Zone 1: Machined Structural Ribs & 45° Bevels
    albedo = trimAlb;
    rough = uEthosIndex < 0.5 ? 0.28 : max(0.24, rough - 0.14);
    metal = uEthosIndex < 0.5 ? 0.64 : min(0.84, metal + 0.20);
  } else if (uEthosIndex >= 1.5 && uEthosIndex < 2.5) {
    // Aerospace Zone 0 two-tone industrial hull banding
    float band = step(0.76, hash21(vec2(floor(vStructPos.y / 28.0), 11.7)));
    albedo = mix(baseAlb, vec3(0.28, 0.32, 0.38), band * 0.55);
  } else if (uEthosIndex >= 3.5) {
    // Civilization Zone 0 Nyquist-safe procedural micro-detail (tile ridges, fluting, tablero fretwork, ashlar masonry)
    vec2 fwCiv = max(fwidth(vStructPos.xz + vStructPos.yy), vec2(0.04));
    float civAA = 1.0 - smoothstep(0.28, 1.10, max(fwCiv.x, fwCiv.y) / 2.2);
    if (uEthosIndex < 4.5) {
      // Imperial vermilion-jade: glazed cylindrical roof-tile ridges & marble plinth banding
      float plinthBand = smoothstep(14.0, 22.0, vStructPos.y);
      vec3 whiteJadePlinth = vec3(0.86, 0.85, 0.82);
      float tileRib = 0.5 + 0.5 * sin(vUv.x * 2.8);
      albedo = mix(whiteJadePlinth, baseAlb * (0.90 + 0.18 * tileRib * civAA), plinthBand);
    } else if (uEthosIndex < 5.5) {
      // Pentelic marble-bronze: classical vertical fluting & ashlar marble blocks
      float flute = 0.5 + 0.5 * sin((vStructPos.x + vStructPos.z) * 2.1);
      vec2 ashlarF = fract(vec2((vStructPos.x + vStructPos.z) / 3.6, vStructPos.y / 1.8));
      float ashlarSeam = 1.0 - smoothstep(0.0, 0.04, min(min(ashlarF.x, 1.0 - ashlarF.x), min(ashlarF.y, 1.0 - ashlarF.y)));
      albedo *= (1.0 - ashlarSeam * 0.14 * civAA) * (0.94 + 0.08 * flute * civAA);
    } else if (uEthosIndex < 6.5) {
      // Obsidian-jade-limestone: stepped Mesoamerican tablero fretwork
      vec2 fretF = fract(vec2((vStructPos.x + vStructPos.z) / 4.2, vStructPos.y / 2.6));
      float fret = step(0.22, fretF.x) * step(fretF.x, 0.78) * step(0.28, fretF.y) * step(fretF.y, 0.72);
      albedo = mix(albedo, albedo * 0.76, fret * 0.35 * civAA);
    } else {
      // Giza sandstone-electrum: coursed desert ashlar masonry
      float rowIdx = floor(vStructPos.y / 1.6);
      vec2 blockF = fract(vec2((vStructPos.x + vStructPos.z) / 3.2 + mod(rowIdx, 2.0) * 0.5, vStructPos.y / 1.6));
      float blockId = hash21(vec2(floor((vStructPos.x + vStructPos.z) / 3.2), rowIdx));
      float seam = 1.0 - smoothstep(0.0, 0.045, min(min(blockF.x, 1.0 - blockF.x), min(blockF.y, 1.0 - blockF.y)));
      albedo *= (0.90 + 0.16 * blockId) * (1.0 - seam * 0.24 * civAA);
    }
  }

  float groutAO = 1.0 - grout * (uEthosIndex < 0.5 ? 0.22 : 0.42);
  float baseAO = mix(0.62, 1.0, smoothstep(-8.0, 34.0, vStructPos.y));
  float soffitAO = mix(0.60, 1.0, smoothstep(-0.75, 0.18, vStructNormal.y));
  albedo *= (0.94 + tone) * groutAO * baseAO;

  // Toksvig / Derivative Normal-Variance Specular Roughness Filtering (eliminates specular shimmer)
  float normVar = dot(dFdx(N), dFdx(N)) + dot(dFdy(N), dFdy(N));
  float geomVar = dot(dFdx(geomN), dFdx(geomN)) + dot(dFdy(geomN), dFdy(geomN));
  float aaRough = clamp(sqrt(rough * rough + min(0.32, (normVar + geomVar * 0.7) * 1.4)), 0.16, 0.96);

  float NdotL = max(dot(N, L), 0.0);
  float hemiUp = clamp(vStructNormal.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 H = normalize(L + V);
  float NdotH = max(dot(N, H), 0.0);
  float NdotV = max(dot(N, V), 0.0);

  vec3 F0 = customF0.x >= 0.0 ? customF0 : mix(vec3(0.04), albedo, metal);
  float VdotH = clamp(dot(V, H), 0.0, 1.0);
  vec3 F = F0 + (1.0 - F0) * pow(1.0 - VdotH, 5.0);

  float alphaG = aaRough * aaRough;
  float alpha2 = alphaG * alphaG;
  float dDenom = NdotH * NdotH * (alpha2 - 1.0) + 1.0;
  float D_ggx = alpha2 / max(3.14159265 * dDenom * dDenom, 1e-5);
  float kVis = alphaG * 0.5;
  float visV = max(NdotV, 0.001) * (1.0 - kVis) + kVis;
  float visL = max(NdotL, 0.001) * (1.0 - kVis) + kVis;
  float G_ggx = 0.25 / max(visV * visL, 1e-5);

  vec3 sunCol = uSunColor;
  vec3 skyFill = uSkyColor;
  vec3 groundBounce = uGroundColor;

  if (uPoolBounce > 0.01) {
    float underside = clamp(-vStructNormal.y * 0.7 + 0.35, 0.0, 1.0);
    float heightFade = 1.0 - smoothstep(25.0, 240.0, vStructPos.y);
    float shimmer = 0.88 + 0.12 * sin(vStructPos.x * 0.09 + uTime * 1.1) * cos(vStructPos.z * 0.09 - uTime * 0.9);
    float poolLit = clamp(dot(uSunColor, vec3(0.28, 0.48, 0.24)) + dot(uSkyColor, vec3(0.30, 0.50, 0.20)), 0.08, 1.35);
    groundBounce = mix(groundBounce, vec3(0.28, 0.78, 0.84) * shimmer * poolLit, underside * heightFade * uPoolBounce);
  }

  vec3 ambientCol = mix(groundBounce, skyFill, hemiUp);
  float ambScale = (uEthosIndex < 0.5 ? 1.14 : 0.88) * soffitAO;
  float sunGain = uEthosIndex < 0.5 ? 1.26 : 1.24;
  float csmShadow = NdotL > 0.001 ? evalCsmShadow(vWorldPos, geomN, L, 1.35) : 0.0;

  vec3 diffuse = albedo * (1.0 - metal * 0.65) * (sunCol * (NdotL * csmShadow) * sunGain + ambientCol * ambScale);
  vec3 specular = F * (D_ggx * G_ggx) * sunCol * (NdotL * csmShadow * 2.1) + F * skyFill * (1.0 - aaRough) * 0.24 * hemiUp * soffitAO;
  vec3 col = diffuse + specular + emissiveExtra;

  // Strict Nyquist Band-Limited 3-Tier Surface City Gallery Lights (Zone 3 ONLY, zero flicker!)
  if (vZone > 2.5 && vZone < 3.5 && allowLights > 0.05) {
    // Use continuous horizontal perimeter + vertical coordinate so lights never stretch across X/Z walls
    vec2 wallP = vec2(vStructPos.x + vStructPos.z, vStructPos.y);
    vec2 fwWall = max(fwidth(wallP), vec2(0.05));

    float macroCluster = smoothstep(0.56, 0.84, valueNoise2(wallP / vec2(96.0, 32.0)));
    float floorPeriod = 6.5;
    float stripVis = 1.0 - smoothstep(0.28, 0.85, fwWall.y / floorPeriod);
    float deckLine = 1.0 - smoothstep(0.10, 0.24, abs(fract(wallP.y / floorPeriod) - 0.5));
    float spanGate = smoothstep(0.48, 0.78, valueNoise2(vec2(wallP.x / 42.0, floor(wallP.y / floorPeriod) * 0.61)));
    float stripBand = deckLine * spanGate * macroCluster * stripVis;

    float slitVis = 1.0 - smoothstep(0.28, 0.82, max(fwWall.x / 4.2, fwWall.y / 5.5));
    float slit = 0.0;
    float hWin = 0.5;
    if (slitVis > 0.002) {
      vec2 winCell = floor(wallP / vec2(4.2, 5.5));
      vec2 winF = fract(wallP / vec2(4.2, 5.5));
      hWin = hash21(winCell + vec2(3.7, 9.1));
      slit = step(0.84, hWin)
        * smoothstep(0.22, 0.38, winF.x) * (1.0 - smoothstep(0.62, 0.78, winF.x))
        * smoothstep(0.30, 0.44, winF.y) * (1.0 - smoothstep(0.56, 0.70, winF.y))
        * macroCluster * slitVis;
    }

    float shadowMask = mix(0.35, 1.0, 1.0 - smoothstep(0.05, 0.45, NdotL));
    vec3 warmAmber = vec3(1.0, 0.78, 0.44);
    vec3 coolIce = vec3(0.76, 0.92, 1.0);
    vec3 winTint = mix(warmAmber, coolIce, step(0.94, hWin));
    col += warmAmber * (macroCluster * 0.04 + stripBand * 0.58) * shadowMask * allowLights;
    col += winTint * slit * shadowMask * allowLights * 1.65;
  }

  float giRefl = clamp(dot(albedo, vec3(0.3333)) * (1.0 - metal * 0.32) + 0.08, 0.08, 0.92);
  gl_FragColor = vec4(col, giRefl);
  #include <logdepthbuf_fragment>
}
`,Fm=`
#include <common>
#include <logdepthbuf_pars_vertex>

varying vec3 vWorldPos;
varying vec3 vStructPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
#ifdef POOL_PIER_COUNT
varying vec3 vPoolX;
varying vec3 vPoolZ;
#endif

void main() {
#ifdef POOL_PIER_COUNT
  vPoolX = normalize(modelMatrix[0].xyz);
  vPoolZ = normalize(modelMatrix[2].xyz);
#endif
  vUv = uv;
  vStructPos = position;
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos.xyz;
  vec3 safeNorm = dot(normal, normal) > 1e-10 ? normal : vec3(0.0, 1.0, 0.0);
  vec3 wNorm = mat3(modelMatrix) * safeNorm;
  vWorldNormal = dot(wNorm, wNorm) > 1e-10 ? normalize(wNorm) : vec3(0.0, 1.0, 0.0);
  gl_Position = projectionMatrix * viewMatrix * worldPos;
  #include <logdepthbuf_vertex>
}
`,Dm=`
#include <common>
#include <packing>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyColor;
uniform vec3 uFogColor;
uniform vec3 uShallowColor;
uniform vec3 uDeepColor;
uniform float uPoolRadius;

#ifdef POOL_PIER_COUNT
varying vec3 vPoolX;
varying vec3 vPoolZ;
uniform vec4 uPiers[POOL_PIER_COUNT]; // x, z, deck underside, shaft radius in structure space
#endif

${oa}

varying vec3 vWorldPos;
varying vec3 vStructPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

float hash2(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}

float causticLayer(vec2 uv, float t) {
  vec2 i = floor(uv);
  vec2 f = fract(uv);
  float minD = 1.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 nb = vec2(float(x), float(y));
      vec2 rnd = vec2(hash2(i + nb), hash2(i + nb + vec2(17.3, 41.9)));
      vec2 pt = nb + 0.5 + 0.42 * sin(t + 6.2831 * rnd);
      float d = length(pt - f);
      minD = min(minD, d);
    }
  }
  return pow(clamp(minD, 0.0, 1.0), 2.4);
}

void main() {
  vec3 N0 = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);
  float distCam = length(cameraPosition - vWorldPos);

  vec2 wp = vStructPos.xz;
  float w1 = sin(wp.x * 0.24 + uTime * 1.25) * cos(wp.y * 0.22 - uTime * 1.05);
  float w2 = sin((wp.x * 0.44 - wp.y * 0.38) + uTime * 1.65);
  float w3 = cos((wp.x * 0.85 + wp.y * 0.78) - uTime * 2.0);
  float ripple = (w1 * 0.48 + w2 * 0.34 + w3 * 0.18);

  vec3 dpdx = dFdx(vWorldPos);
  vec3 dpdy = dFdy(vWorldPos);
  vec3 grad = cross(dpdy, N0) * dFdx(ripple) + cross(N0, dpdx) * dFdy(ripple);
  float det = dot(dpdx, cross(dpdy, N0));
  vec3 N = N0;
  if (abs(det) > 1e-8) {
    vec3 pN = normalize(N0 - sign(det) * (grad / max(abs(det), 1e-6)) * 0.055);
    if (dot(pN, N0) > 0.6) N = pN;
  }

  vec2 refracted = wp + vec2(w1 + w2 * 0.5, w2 - w3 * 0.5) * 0.45;
  float tileFade = 1.0 - smoothstep(65.0, 260.0, distCam);
  vec2 tileF = fract(refracted / 1.4);
  vec2 dTile = min(tileF, 1.0 - tileF);
  float tileGrout = (1.0 - smoothstep(0.0, 0.065, min(dTile.x, dTile.y))) * tileFade;

  float caustics = 0.0;
  if (distCam < 1600.0) {
    float cA = causticLayer(refracted * 0.11 + vec2(uTime * 0.10, -uTime * 0.07), uTime * 1.05);
    float cB = causticLayer(refracted * 0.19 - vec2(uTime * 0.08, uTime * 0.12), uTime * 1.32 + 2.1);
    caustics = clamp((cA * 0.65 + cB * 0.55) * 1.40, 0.0, 1.20) * (1.0 - smoothstep(420.0, 1600.0, distCam));
  }

  float csmShadow = evalCsmShadow(vWorldPos, N0, L, 1.6);

  float radialNorm = clamp(length(vUv * 2.0 - 1.0), 0.0, 1.0);
  float edgeRim = smoothstep(0.84, 1.0, radialNorm);
  vec3 bedCol = mix(uDeepColor, uShallowColor, 0.42 + 0.52 * edgeRim);
  float waterLit = clamp(dot(uSunColor, vec3(0.28, 0.48, 0.24)) + dot(uSkyColor, vec3(0.30, 0.50, 0.20)), 0.10, 1.45);
  bedCol *= (1.0 - tileGrout * 0.14) * waterLit * mix(0.46, 1.0, csmShadow);
  bedCol += mix(vec3(0.42, 0.94, 0.98), max(uSunColor, vec3(0.1)), 0.35) * caustics * (0.42 + 0.35 * max(dot(N0, L), 0.15)) * waterLit * (0.14 + 0.86 * csmShadow);

  float NdotV = max(dot(N, V), 0.0);
  float fresnel = 0.04 + 0.72 * pow(1.0 - NdotV, 4.2);
  vec3 skyRefl = max(uSkyColor * 1.65, vec3(0.02));
#ifdef POOL_PIER_COUNT
  // Intersect the rippled reflection ray with the viaduct shafts, without a reflection pass.
  if (distCam < 1100.0) {
    vec3 R = reflect(-V, N);
    vec2 ray = vec2(dot(R, vPoolX), dot(R, vPoolZ));
    float invLength = inversesqrt(max(dot(ray, ray), 1e-8));
    ray *= invLength;
    float slope = max(dot(R, N0), 0.0) * invLength;
    float coverage = 0.0;
    for (int i = 0; i < POOL_PIER_COUNT; i++) {
      vec4 pier = uPiers[i];
      vec2 offset = pier.xy - wp;
      float along = dot(offset, ray);
      float side = abs(dot(offset, vec2(-ray.y, ray.x)));
      float nearT = along - sqrt(max(pier.w * pier.w - side * side, 0.0));
      float yHit = vStructPos.y + nearT * slope;
      float mask = step(0.0, nearT) * step(vStructPos.y, pier.z) * (1.0 - smoothstep(pier.w - 1.5, pier.w + 1.5, side));
      coverage = max(coverage, mask * (1.0 - smoothstep(pier.z - 3.0, pier.z + 3.0, yHit)));
    }
    float faceLight = max(dot(L, -R + N0 * dot(R, N0)), 0.0);
    vec3 pierColor = uSkyColor * 0.45 + uSunColor * (0.58 * faceLight);
    skyRefl = mix(skyRefl, pierColor, coverage * (1.0 - smoothstep(520.0, 1100.0, distCam)));
  }
#endif

  vec3 H = normalize(L + V);
  float sunSpec = (pow(max(dot(N, H), 0.0), 160.0) * 1.9 + pow(max(dot(N, H), 0.0), 28.0) * 0.24) * csmShadow;

  float wallEdge = smoothstep(0.95, 1.0, radialNorm);
  vec3 col = mix(bedCol, skyRefl, fresnel) + uSunColor * sunSpec * max(dot(N0, L), 0.15);
  vec3 foamLit = clamp(uSunColor * 0.55 * mix(0.35, 1.0, csmShadow) + uSkyColor * 1.10, vec3(0.08), vec3(1.25));
  col = mix(col, vec3(0.88, 0.97, 0.99) * foamLit, wallEdge * 0.45);

  gl_FragColor = vec4(col, 1.0);
  #include <logdepthbuf_fragment>
}
`,Im=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vWorldPos;
varying vec3 vStructPos;
varying vec3 vWorldNormal;
varying vec3 vStructNormal;
varying vec2 vUv;
void main() {
  vUv = uv;
  vStructPos = position;
  vec3 safeNorm = dot(normal, normal) > 1e-10 ? normal : vec3(0.0, 1.0, 0.0);
  vStructNormal = normalize(safeNorm);
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos.xyz;
  vec3 wNorm = mat3(modelMatrix) * safeNorm;
  vWorldNormal = dot(wNorm, wNorm) > 1e-10 ? normalize(wNorm) : vec3(0.0, 1.0, 0.0);
  gl_Position = projectionMatrix * viewMatrix * worldPos;
  #include <logdepthbuf_vertex>
}
`,Em=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform vec3 uRibbonColor;
uniform vec3 uSkyTint;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyColor;
uniform vec3 uGroundColor;
uniform float uHaze;
uniform float uOpacity;

varying vec3 vWorldPos;
varying vec3 vStructPos;
varying vec3 vWorldNormal;
varying vec3 vStructNormal;
varying vec2 vUv;

void main() {
  float across = 1.0 - abs(vUv.y * 2.0 - 1.0);
  float core = pow(smoothstep(0.0, 0.78, across), 1.25);
  float endFade = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.82, 1.0, vUv.x));
  float altBlend = clamp(vStructPos.y / 3200.0, 0.0, 1.0);

  vec3 N = normalize(vWorldNormal);
  float upY = vStructNormal.y;
  if (!gl_FrontFacing) {
    N = -N;
    upY = -upY;
  }
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(cameraPosition - vWorldPos);

  // Soft two-sided wrap diffuse + gentle translucent rim backlight matching scene sun & hemisphere
  float wrapDiff = clamp((dot(N, L) + 0.35) / 1.35, 0.0, 1.0);
  float backLight = pow(max(dot(V, -L), 0.0), 3.0) * 0.20;
  float hemiUp = clamp(upY * 0.5 + 0.5, 0.0, 1.0);

  vec3 baseCol = mix(uRibbonColor, uRibbonColor * 0.86, altBlend);
  vec3 ambientCol = mix(uGroundColor, uSkyColor, hemiUp);
  vec3 litCol = baseCol * (uSunColor * (wrapDiff * 0.82 + backLight) + ambientCol * 1.12);

  // Distance-based atmospheric haze blend (transparent depthWrite:false ribbons bypass post-pass aerial fog)
  float distCam = length(cameraPosition - vWorldPos);
  float hazeAmt = 1.0 - exp(-distCam * 0.00058 * max(0.55, uHaze));
  vec3 hazeTarget = mix(uGroundColor, uSkyColor, 0.78) * 1.35;
  vec3 col = mix(litCol, hazeTarget, clamp(hazeAmt * 0.76, 0.0, 0.82));

  float alpha = clamp(core * (0.26 + 0.74 * endFade) * uOpacity * 0.72 * mix(1.0, 0.48, hazeAmt), 0.0, 0.58);
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(col, alpha);
  #include <logdepthbuf_fragment>
}
`,Nm=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vUv;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vec3 safeNorm = dot(normal, normal) > 1e-10 ? normal : vec3(0.0, 1.0, 0.0);
  vec3 wNorm = mat3(modelMatrix) * safeNorm;
  vWorldNormal = dot(wNorm, wNorm) > 1e-10 ? normalize(wNorm) : vec3(0.0, 1.0, 0.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,Lm=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform float uTime;
uniform vec3 uBeamColor;
uniform float uIntensity;
varying vec2 vUv;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;
void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float core = pow(abs(dot(N, V)), 1.35);
  float h = clamp(vUv.y, 0.0, 1.0);
  float pulse = 0.82 + 0.18 * sin(h * 28.0 - uTime * 9.0);
  float fade = smoothstep(0.0, 0.05, h) * (1.0 - smoothstep(0.55, 1.0, h));
  vec3 col = mix(uBeamColor, vec3(0.95, 0.98, 1.0), core * 0.65) * (1.5 + 0.9 * uIntensity) * pulse;
  gl_FragColor = vec4(col, clamp(core * fade * 0.72 * min(1.2, uIntensity), 0.0, 0.86));
  #include <logdepthbuf_fragment>
}
`;function Gm(n,t){const e=Is({...n,closed:!0}),o=n.lengthSegs,a=e.index.count/(6*o),i=(u,d=0)=>new z().fromBufferAttribute(e.attributes.position,2*((o+1)*d+u)),s=Array.from({length:o},(u,d)=>i(d).lerp(i(d,1),.5)),r=t.map(({center:u})=>s.reduce((d,m,p)=>m.distanceToSquared(u)<s[d].distanceToSquared(u)?p:d,0));function c(u,d){const m=i(u),p=i(u,1).sub(m).normalize();d&&p.negate();const h=i(u,2).sub(i(u,1)).normalize(),f=p.clone().cross(h),v=Array.from({length:a},(_,x)=>{const S=i(u,x).sub(m);return new eo(S.dot(p),S.dot(h))}),g=new A0(new T0(v));return g.applyMatrix4(new zt().makeBasis(p,h,f).setPosition(m)),Ao(g,1)}const l=r.map((u,d)=>{const m=r[(d+1)%r.length],p=(m-u+o)%o,h=Array.from({length:p+1},(b,M)=>s[(u+M)%o]),f=[];for(let b=0;b<a;b++)for(let M=0;M<p;M++){const y=6*(b*o+(u+M)%o);for(let w=0;w<6;w++)f.push(e.index.getX(y+w))}const v=new oe().setIndex(f);for(const[b,M]of Object.entries(e.attributes))v.setAttribute(b,M);const g=v.toNonIndexed(),_=n.deckWidth*.5,x=new _o().setFromPoints(h).expandByScalar(_);return{deck:{shape:"viaduct",path:h,halfWidth:_,bounds:x},pieces:[g,c(u,!1),c(m,!0)]}});return e.dispose(),l}class Wm{constructor(){this.group=new Mt,this.group.name="SurfaceMegastructureRig",this._materials=[],this._geometries=[],this._animables=[],this._decks=[],this._deckFailures=[],this._supports=[],this._supportBatch=null,this._elevator=null,this._anchorX=0,this._anchorZ=-1040,this._yaw=0,this._scale=1,this._baseGroundY=0,this._baseRadius=4600,this._isSphericalAnchor=!1,this._isRingworld=!1,this._anchorPos=new z,this._upNormal=new z(0,1,0),this._rootQuat=new Ut,this._invRootQuat=new Ut,this._landmarkGroup=null,this._csmUniforms=null}setCsmUniforms(t){this._csmUniforms=t||null}_trackGeo(t){return Ao(t,0),this._geometries.push(t),t}_trackMat(t){return this._materials.push(t),t}_addMesh(t,e,o,a=!1){var s;const i=new Pt(t,e);return a&&(i.frustumCulled=!1),e.transparent||(i.castShadow=!((s=e.userData)!=null&&s.isWater),i.receiveShadow=!0),o.add(i),i}_addInstanced(t,e,o,a,i=!1){var r;const s=new za(t,e,o);return i&&(s.frustumCulled=!1),e.transparent||(s.castShadow=!((r=e.userData)!=null&&r.isWater),s.receiveShadow=!0),a.add(s),s}_createArchMat(t,e={}){const{poolBounce:o=0,microTileOn:a=1,side:i=ea}=e,s=this._csmUniforms||{};return this._trackMat(new It({vertexShader:Rm,fragmentShader:Bm,side:i,uniforms:{...s,uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uSunColor:{value:new ot(1.05,1,.94)},uSkyColor:{value:new ot(.28,.42,.62)},uGroundColor:{value:new ot(.14,.16,.18)},uFogColor:{value:new ot(7252688)},uHaze:{value:1},uEthosIndex:{value:t.materialEthosIndex},uComplexity:{value:t.complexity},uPoolBounce:{value:o},uMicroTileOn:{value:a}}}))}_createPoolWaterMat(t,e=180){const o=t.materialEthos==="monolith_obsidian",a=t.materialEthos==="sacred_celadon_gold",i=o?new ot(2386812):a?new ot(5428932):new ot(5170924),s=o?new ot(731708):a?new ot(1472628):new ot(1418428),r=this._csmUniforms||{},c=new It({vertexShader:Fm,fragmentShader:Dm,uniforms:{...r,uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uSunColor:{value:new ot(1.05,1,.94)},uSkyColor:{value:new ot(.28,.42,.62)},uFogColor:{value:new ot(7913702)},uShallowColor:{value:i},uDeepColor:{value:s},uPoolRadius:{value:e}}});return c.userData.isWater=!0,this._trackMat(c)}_createRibbonMat(t,e=.74){const o=t.materialEthos==="monolith_obsidian"?new ot(5923438):t.materialEthos==="aerospace_titanium"?new ot(10265774):t.materialEthos==="sacred_celadon_gold"?new ot(12101250):new ot(12433840);return this._trackMat(new It({vertexShader:Im,fragmentShader:Em,transparent:!0,depthWrite:!1,side:Tt,uniforms:{uRibbonColor:{value:o},uSkyTint:{value:new ot(10012910)},uSunDir:{value:new z(.3,.7,-.6).normalize()},uSunColor:{value:new ot(1.05,1,.94)},uSkyColor:{value:new ot(.28,.42,.62)},uGroundColor:{value:new ot(.14,.16,.18)},uHaze:{value:1},uOpacity:{value:e}}}))}_createPlumeMat(t,e=.9){return this._trackMat(new It({vertexShader:Nm,fragmentShader:Lm,transparent:!0,depthWrite:!1,blending:Dt,side:Tt,uniforms:{uTime:{value:0},uBeamColor:{value:Ts(t,7391487)},uIntensity:{value:e}}}))}_registerCircleDeck(t,e,o,a){this._decks.push({shape:"circle",cx:t,cz:e,r:o,localY:a})}_registerBoxDeck(t,e,o,a,i){this._decks.push({shape:"box",cx:t,cz:e,hx:o,hz:a,localY:i})}_registerAnnulusDeck(t,e,o,a,i){this._decks.push({shape:"annulus",cx:t,cz:e,rIn:o,rOut:a,localY:i})}build(t,e=0){this.dispose();const o=t==null?void 0:t.surfaceMegastructure;if(!o||!o.type)return;const a=Mi(o.type)||"liminal_pool_viaduct";this._anchorX=typeof o.anchorX=="number"?o.anchorX:-380,this._anchorZ=typeof o.anchorZ=="number"?o.anchorZ:-1040,this._yaw=typeof o.yaw=="number"?o.yaw:0,this._scale=typeof o.scale=="number"&&o.scale>0?o.scale:1,this._isRingworld=(t==null?void 0:t.worldType)==="ringworld_interior";const i=new Mt;e&&typeof e=="object"&&e.position?(this._isSphericalAnchor=!0,this._anchorPos.copy(e.position),e.upNormal?this._upNormal.copy(e.upNormal).normalize():this._upNormal.copy(this._anchorPos).normalize(),this._baseRadius=Number.isFinite(e.groundRadius)?e.groundRadius:this._anchorPos.length(),this._baseGroundY=this._baseRadius,e.tangentQuat?this._rootQuat.copy(e.tangentQuat):this._rootQuat.setFromUnitVectors(Ha,this._upNormal),Ua.setFromAxisAngle(Ha,this._yaw),this._rootQuat.multiply(Ua),this._invRootQuat.copy(this._rootQuat).invert(),i.position.copy(this._anchorPos),i.quaternion.copy(this._rootQuat)):(this._isSphericalAnchor=!1,this._baseGroundY=typeof e=="number"?e:0,this._anchorPos.set(this._anchorX,this._baseGroundY,this._anchorZ),this._upNormal.set(0,1,0),this._rootQuat.setFromAxisAngle(Ha,this._yaw),this._invRootQuat.copy(this._rootQuat).invert(),this._baseRadius=this._baseGroundY,i.position.copy(this._anchorPos),i.quaternion.copy(this._rootQuat)),i.scale.setScalar(this._scale),this.group.add(i),this._landmarkGroup=i;const s=Ts(o.primaryColor,15263456),r=s.clone().multiplyScalar(.5),c=Ts(o.glowColor,8444159),l=zm(o,s,r,c),u=Am(Uc(`${(t==null?void 0:t.seed)||"cosmos"}_${a}_${l.seedInt}`));if(fm.includes(a))km(this,a,i,l,u);else if(Nd.includes(a))rh(this,a,i,l,u);else if(ch.includes(a))Fh(this,a,i,l);else{let d=null;switch(a){case"liminal_pool_viaduct":d=this._buildLiminalPoolViaduct(i,l,u);break;case"ivory_catenary_spire":d=this._buildIvoryCatenarySpire(i,l,u);break;case"cliff_monolith_sanctuary":d=this._buildCliffMonolithSanctuary(i,l,u);break;case"planetary_engine_thruster":d=this._buildPlanetaryEngineThruster(i,l,u);break;case"blame_abyssal_wall":d=this._buildBlameAbyssalWall(i,l,u);break;case"space_elevator_anchor":d=this._buildSpaceElevatorAnchor(i,l,u);break;case"ancient_stargate_ruin":d=this._buildAncientStargateRuin(i,l,u);break;case"crashed_oneill_wreck":d=this._buildCrashedONeillWreck(i,l,u);break;default:d=this._buildLiminalPoolViaduct(i,l,u);break}d&&em(this,i,a,d,u)}}_buildLiminalPoolViaduct(t,e,o){const a=this._createArchMat(e,{poolBounce:.92,microTileOn:1}),i=this._createPoolWaterMat(e,215),s=[],r=[],c=[{cx:0,cz:0,r:215,deckY:12,waterY:9.5},{cx:-275,cz:-145,r:155,deckY:20,waterY:17.5},{cx:285,cz:-120,r:135,deckY:16,waterY:13.5}];for(const v of c){const g=[{dr:-14,dy:-48,zone:0},{dr:36,dy:-48,zone:0},{dr:32,dy:v.deckY-3,zone:0},{dr:26,dy:v.deckY,zone:6},{dr:-6,dy:v.deckY,zone:6},{dr:-10,dy:v.deckY-2,zone:0},{dr:-10,dy:v.waterY-12,zone:0}],_=me(g,v.r,64,Math.PI*2,!1,0);_.translate(v.cx,0,v.cz),r.push(_);const x=nt({wBot:v.r*1.98,dBot:v.r*1.98,wTop:v.r*1.96,dTop:v.r*1.96,height:44,bevel:42,tiers:1,zoneFace:0,zoneBevel:0});x.translate(v.cx,-46,v.cz),r.push(x);const S=this._trackGeo(new ya(v.r-4,64));S.rotateX(-Math.PI*.5),S.translate(v.cx,v.waterY,v.cz),this._addMesh(S,i,t),this._registerAnnulusDeck(v.cx,v.cz,v.r-6,v.r+32,v.deckY)}const l=(v,g,_,x,S,b)=>{const M=[];for(let y=0;y<S;y++){const w=y/S*Math.PI*2+b;M.push(new z(Math.cos(w)*v,_+Math.sin(w*2+b)*x,Math.sin(w)*g-45))}return M},u=[];let d=0,m=0;const p=(v,g,_)=>{const x=g.index.count,S=g.attributes.position.count,b={name:v,firstIndex:d,indexCount:x,firstVertex:m,vertexCount:S,..._};return this._supports.push(b),u.push(g),d+=x,m+=S,b},h=(v,g,_,x,S,b,M)=>{const y=[];for(let C=_;C<g.length;C+=2){const P=g[C],k=P.y-S*.5,A=new ga(P.x,P.z,k,M.rShaft);s.push(A);const R=le({...M,height:k+48,radialSegs:28,heightSegs:22});R.translate(P.x,-48,P.z),y.push(p(`Pool${v}Pier${y.length}`,R,{center:P,shaft:M,reflection:A,spans:[]}))}Gm({points3D:g,deckWidth:x,deckDepth:S,lengthSegs:b,parapetHeight:1.15,parapetThick:.45},y).forEach(({deck:C,pieces:P},k)=>{const A=g[(2*k+2*_)%g.length],F=g[(2*k+2*_+1)%g.length].clone().sub(A),I=Ce({length:F.length(),width:14,depth:12,bays:8,chordThick:1.5});I.applyQuaternion(new Ut().setFromUnitVectors(Ha,F.normalize())),I.translate(A.x,A.y-11,A.z),P.push(I);const E=C.path[Math.floor(C.path.length/2)],D=p(`Pool${v}Span${k}`,rt(P),{center:E,deck:C});y[k].spans.push(D),y[(k+1)%y.length].spans.push(D),this._decks.push(C)})};h("Lower",l(375,290,135,10,12,.15),0,34,12,96,{rTop:14,rShaft:12.5,rBaseFlare:26,flareHeight:54,topFlare:9,topFlareHeight:22}),h("Upper",l(265,225,215,14,12,.85),1,26,10,88,{rTop:12.5,rShaft:11.5,rBaseFlare:24,flareHeight:58,topFlare:8,topFlareHeight:20}),this._supportBatch=this._addMesh(this._trackGeo(rt(u)),a,t),this._supportBatch.name="PoolViaduct",this._supportBatch.userData.support=!0,i.defines.POOL_PIER_COUNT=s.length,i.uniforms.uPiers={value:s};for(let v=0;v<12;v++){const g=v/12*Math.PI*2+.14,_=445+v%2*18,x=315+v%3*32+o()*18,S=Math.cos(g)*_,b=Math.sin(g)*_,M=nt({wBot:46,dBot:46,wTop:34,dTop:34,height:82,bevel:6,tiers:2,setbackRatio:.86,zoneFace:0,zoneBevel:6});M.translate(S,-48,b),r.push(M);const y=le({height:x+48,rTop:7.5,rShaft:13.5,rBaseFlare:18,flareHeight:62,radialSegs:24,heightSegs:16,flutingCount:12,flutingDepth:1.2,zoneVal:v%3===0?6:0});y.translate(S,-48,b),r.push(y)}const f=nt({wBot:86,dBot:86,wTop:54,dTop:54,height:76,bevel:10,tiers:3,setbackRatio:.82,zoneFace:0,zoneBevel:6});f.translate(0,-48,0),r.push(f);for(const v of[{r:58,y:82,rx:.35,rz:.22},{r:44,y:82,rx:-.42,rz:-.28}]){const g=Se({radius:v.r,startAngle:0,arcAngle:Math.PI*2,width:10,height:10,bays:18});g.rotateX(v.rx),g.rotateZ(v.rz),g.translate(0,v.y,0),r.push(g)}return this._addMesh(this._trackGeo(rt(r)),a,t),a}_unbatchViaduct(){const t=this._supportBatch,e=t.geometry;for(const o of this._supports){const a=new oe;for(const[r,c]of Object.entries(e.attributes)){const l=o.firstVertex*c.itemSize,u=c.array.slice(l,l+o.vertexCount*c.itemSize);a.setAttribute(r,new Ct(u,c.itemSize))}const i=e.index.array.slice(o.firstIndex,o.firstIndex+o.indexCount);for(let r=0;r<i.length;r++)i[r]-=o.firstVertex;a.setIndex(new Ct(i,1));const s=this._addMesh(this._trackGeo(a),t.material,t.parent);s.name=o.name,s.userData.support=!0,s.updateWorldMatrix(!1,!1),o.node=s}t.removeFromParent(),this._geometries.splice(this._geometries.indexOf(e),1),e.dispose(),this._supportBatch=null}_cutViaductPier(t,e){const{center:o,reflection:a,shaft:i,node:s}=t,r=a.z,c=$.clamp(e,4,r-i.topFlareHeight),l=$.lerp(i.rShaft,i.rTop,(c+48)/(r+48)),u=le({...i,height:c+48,topFlare:0,rTop:l,radialSegs:28,heightSegs:12});u.translate(o.x,-48,o.z);const d=this._addMesh(this._trackGeo(u),s.material,s.parent);d.name=t.name+"Footing",d.userData.support=!0,d.updateWorldMatrix(!1,!1);const m=le({...i,height:r-c,rShaft:l,rBaseFlare:0,radialSegs:28,heightSegs:16,capBottom:!0});return m.translate(o.x,c,o.z),this._geometries.splice(this._geometries.indexOf(s.geometry),1),s.geometry.dispose(),s.geometry=this._trackGeo(m),a.z=c,{foot:d,center:new z(o.x,c,o.z),radius:l}}releaseSupports(t){var r,c;if(!((c=(r=t==null?void 0:t.object)==null?void 0:r.userData)!=null&&c.support)||!this._landmarkGroup)return null;const e=this._landmarkGroup,o=e.worldToLocal(t.point.clone());if(this._elevator){const{sections:l,climbers:u}=this._elevator,d=u.indexOf(t.object);if(d>=0)return[{node:u.splice(d,1)[0],delay:0}];const m=l.findIndex(p=>p.node===t.object);return m<0?[]:this._releaseElevator(m,o,0)}let a;if(t.object===this._supportBatch)if(this._unbatchViaduct(),Number.isInteger(t.faceIndex)){const l=t.faceIndex*3;a=this._supports.find(u=>l>=u.firstIndex&&l<u.firstIndex+u.indexCount)}else{let l=1/0;for(const u of this._supports){u.node.geometry.computeBoundingBox();const d=u.node.geometry.boundingBox.distanceToPoint(o);d<l&&(a=u,l=d)}}else a=this._supports.find(l=>l.node===t.object);if(!a||a.released)return[];const i=[],s=(l,u,d)=>{l.released||(l.released=!0,l.deck&&this._decks.splice(this._decks.indexOf(l.deck),1),d.y=0,d.lengthSq()<1e-6&&d.set(l.center.x,0,l.center.z),l.node.updateWorldMatrix(!0,!1),i.push({node:l.node,delay:u,tilt:d.transformDirection(e.matrixWorld)}))};if(a.shaft){const l=this._cutViaductPier(a,o.y);s(a,0,a.center.clone().sub(o)),i[0].section={point:e.localToWorld(l.center),radius:l.radius*this._scale*1.48,stationary:l.foot},a.spans.forEach((u,d)=>s(u,.24+d*.18,a.center.clone().sub(u.center)))}else{s(a,0,o.sub(a.center));const{path:l,halfWidth:u}=a.deck;i[0].joints=[0,l.length-1].map(d=>({point:e.localToWorld(l[d].clone()),up:l[d].clone().sub(l[d===0?1:d-1]).transformDirection(e.matrixWorld),radius:u*this._scale*1.55,owners:[a.node]}))}return i}_releaseElevator(t,e,o){var d;const{sections:a,climbers:i,cables:s}=this._elevator,r=new z(-e.x,0,-e.z);r.lengthSq()<1e-6&&(r.x=1),r.transformDirection(this._landmarkGroup.matrixWorld);const c=a.splice(t);t===0&&(s.visible=!1);const l=c.map(({node:m},p)=>({node:m,delay:o+p*.2,tilt:r})),u=((d=a.at(-1))==null?void 0:d.node)??this._landmarkGroup.getObjectByName("ElevatorBase");l[0].joints=[{point:this._landmarkGroup.localToWorld(new z(0,c[0].baseY,0)),up:this._upNormal,radius:140*this._scale,owners:[u,c[0].node]}];for(let m=i.length-1;m>=0;m--){const p=i[m],h=c.findLastIndex(f=>p.position.y>=f.baseY);h<0||(i.splice(m,1),l.push({node:p,delay:o+h*.2+.08,tilt:r}))}return l.sort((m,p)=>m.delay-p.delay)}_buildIvoryCatenarySpire(t,e,o){const a=this._createArchMat(e,{poolBounce:.18,microTileOn:1}),i=this._createRibbonMat(e,.78),s=[],r=[{dr:-540,dy:-48,zone:0},{dr:540,dy:-48,zone:0},{dr:500,dy:14,zone:6},{dr:-500,dy:14,zone:6}];s.push(me(r,.1,48,Math.PI*2,!1,0));const l=le({height:4200+48,rTop:62,rShaft:108,rBaseFlare:115,flareHeight:420,radialSegs:48,heightSegs:36,flutingCount:24,flutingDepth:7.5,zoneVal:0});l.translate(0,-48,0),s.push(l);for(let f=0;f<4;f++){const v=f/4*Math.PI*2+Math.PI*.25,g=nt({wBot:170,dBot:58,wTop:72,dTop:26,height:1798,bevel:12,tiers:4,setbackRatio:.84,zoneFace:0,zoneBevel:6});g.translate(155,-48,0),g.rotateY(v),s.push(g)}const u=[{y:240,r:235,w:72,h:48,sectors:12,trussMod:4},{y:540,r:185,w:58,h:40,sectors:10,trussMod:3},{y:960,r:148,w:46,h:34,sectors:8,trussMod:4}];for(let f=0;f<u.length;f++){const v=u[f],g=Math.PI*2/v.sectors;for(let _=0;_<v.sectors;_++){const x=_*g+.01,S=g-.02;if(_%v.trussMod===1){const b=Se({radius:v.r,startAngle:x-.01,arcAngle:S+.02,width:v.w*.88,height:v.h*.88,bays:6});b.translate(0,v.y,0),s.push(b)}else{const b=so({radius:v.r,startAngle:x,arcAngle:S,baseWidth:v.w,baseHeight:v.h,trenchWidth:v.h*.46,trenchDepth:v.w*.36,tierSeed:(e.seedInt^Math.imul(f*31+_+3,2654435761))>>>0,complexity:Math.max(.75,e.complexity)});if(b.translate(0,v.y,0),s.push(b),_%2===0){const M=Ne({finCount:7,finSpan:v.w*1.18,finHeight:v.h*.92,finThick:2.8,spacing:14});M.translate(v.r+v.w*.42,v.y,0),M.rotateY(x+S*.5),s.push(M)}}}}for(let f=0;f<6;f++){const v=f/6*Math.PI*2+.22,g=365,_=480+f%3*85,x=Math.cos(v)*g,S=Math.sin(v)*g,b=Qn({width:96,depth:108,height:_,prowSpan:135,skirtDrop:-48});b.rotateY(-v-Math.PI*.5),b.translate(x,0,S),s.push(b);for(const M of[190,380]){const y=M>300?155:205,w=[new z(Math.cos(v)*y,M,Math.sin(v)*y),new z(Math.cos(v)*((y+g)*.5),M-14,Math.sin(v)*((y+g)*.5)),new z(x,M,S)];s.push(Is({points3D:w,deckWidth:18,deckDepth:7,parapetHeight:1.15,parapetThick:.45,lengthSegs:20,closed:!1}));const C=Ce({length:g-y,width:14,depth:14,bays:8,chordThick:1.6});C.rotateZ(-Math.PI*.5),C.translate(y,M-13,0),C.rotateY(-v),s.push(C)}}this._addMesh(this._trackGeo(rt(s)),a,t);const d=this._trackGeo(nt({wBot:42,dBot:38,wTop:22,dTop:20,height:1,bevel:4.8,tiers:4,setbackRatio:.8,zoneFace:0,zoneBevel:3})),m=96,p=this._addInstanced(d,a,m,t);for(let f=0;f<m;f++){const v=f/m*Math.PI*2*3+o()*.35,g=Math.sqrt(o()),_=165+g*375,x=(1-g*.72)*(180+o()*380)+80,S=.65+o()*1.15;Oo.set(Math.cos(v)*_,-48,Math.sin(v)*_),Ua.setFromAxisAngle(Ha,v+o()*.4),Ks.set(S,x+48,S*(.75+o()*.5)),Qs.compose(Oo,Ua,Ks),p.setMatrixAt(f,Qs)}p.instanceMatrix.needsUpdate=!0;const h=[];for(let f=0;f<52;f++){const v=f/52*Math.PI*2+(o()-.5)*.08,g=720+o()*2100,_=920+o()*360,x=18+o()*95;h.push({start:[Math.cos(v)*98,g,Math.sin(v)*98],end:[Math.cos(v)*_,x,Math.sin(v)*_],sagPower:2.35+o()*.9,halfWidth:4.5+o()*4.5,segs:28})}return this._addMesh(this._trackGeo(Gi(h)),i,t),this._registerCircleDeck(0,0,495,14),this._registerAnnulusDeck(0,0,155,217,240),a}_buildCliffMonolithSanctuary(t,e,o){const a=this._createArchMat(e,{poolBounce:.45,microTileOn:.5}),i=this._createPoolWaterMat(e,140),s=[],r=nt({wBot:920,dBot:292,wTop:900,dTop:280,height:56,bevel:12,tiers:1,zoneFace:0,zoneBevel:6});r.translate(0,-48,-94),s.push(r);for(let g=0;g<9;g++){const _=(g-4)*102,x=nt({wBot:46,dBot:118,wTop:32,dTop:64,height:273,bevel:6.5,tiers:3,setbackRatio:.9,zoneFace:0,zoneBevel:1});x.translate(_,-265,36),s.push(x)}const c=nt({wBot:256,dBot:80,wTop:252,dTop:76,height:16,bevel:4,tiers:1,zoneFace:6,zoneBevel:1});c.translate(0,-4,6),s.push(c);const l=this._trackGeo(new mo(238,62));l.rotateX(-Math.PI*.5),this._addMesh(l,i,t).position.set(0,12.2,6);const d=[[-210,235,-140,180],[195,290,-165,195],[0,355,-230,210],[-95,185,-95,165]];for(const[g,_,x,S]of d){const b=Ce({length:S,width:24,depth:22,bays:9,chordThick:2.6});b.rotateZ(Math.PI*.5),b.translate(g+S*.5,_,x),s.push(b);const M=nt({wBot:S+18,dBot:30,wTop:S+14,dTop:28,height:10,bevel:2.5,tiers:1,zoneFace:0,zoneBevel:6});M.translate(g,_+8,x),s.push(M)}for(let g=0;g<6;g++){const _=-340+g*136,x=-150-g%2*85,S=Qn({width:78,depth:92,height:360+g%3*65,prowSpan:115,skirtDrop:-48});S.translate(_,0,x),s.push(S)}const m=so({radius:360,startAngle:Math.PI*1.15,arcAngle:Math.PI*.7,baseWidth:54,baseHeight:38,trenchWidth:16,trenchDepth:20,tierSeed:(e.seedInt^20903)>>>0,complexity:.85});m.translate(0,290,120),s.push(m);const p=Ne({finCount:8,finSpan:95,finHeight:68,finThick:2.8,spacing:16});p.translate(310,220,-140),s.push(p),this._addMesh(this._trackGeo(rt(s)),a,t);const h=this._trackGeo(nt({wBot:46,dBot:42,wTop:34,dTop:30,height:1,bevel:4.8,tiers:3,setbackRatio:.88,zoneFace:0,zoneBevel:1})),f=96,v=this._addInstanced(h,a,f,t);for(let g=0;g<f;g++){const _=g%4,S=(Math.floor(g/4)/23-.5)*860+(o()-.5)*28,b=-65-_*78+(o()-.5)*32,M=Math.exp(-Math.pow(S/340,2)),y=130+_*55+M*240+o()*140,w=.68+o()*.92,C=.72+o()*.88;Oo.set(S,-48,b),Ua.setFromAxisAngle(Ha,(o()-.5)*.12),Ks.set(w,y+48,C),Qs.compose(Oo,Ua,Ks),v.setMatrixAt(g,Qs)}return v.instanceMatrix.needsUpdate=!0,this._registerBoxDeck(0,-94,450,140,8),this._registerBoxDeck(0,-230,105,16,365),a}_buildPlanetaryEngineThruster(t,e,o){const a=this._createArchMat(e,{poolBounce:0,microTileOn:0}),i=[];i.push(xs({radius:445,height:385,topWidth:92,skirtWidth:240,skirtDrop:-48,radialSegs:64,buttressCount:16})),i.push(xs({radius:215,height:325,topWidth:64,skirtWidth:150,skirtDrop:-48,radialSegs:48,buttressCount:8}));const s=Se({radius:245,startAngle:0,arcAngle:Math.PI*2,width:68,height:58,bays:32});s.translate(0,365,0),i.push(s);for(let u=0;u<8;u++){const d=u/8*Math.PI*2,m=Ce({length:235,width:28,depth:26,bays:8,chordThick:3.4});m.rotateZ(-Math.PI*.5),m.translate(220,325,0),m.rotateY(d),i.push(m)}for(let u=0;u<8;u++){const d=(u+.5)/8*Math.PI*2,m=Ne({finCount:9,finSpan:118,finHeight:88,finThick:2.8,spacing:18});m.translate(486,252,0),m.rotateY(d),i.push(m)}const r=nt({wBot:340,dBot:340,wTop:290,dTop:290,height:95,bevel:42,tiers:2,zoneFace:3,zoneBevel:5});r.translate(0,-48,0),i.push(r),this._addMesh(this._trackGeo(rt(i)),a,t);const c=this._trackGeo(new bo(165,88,5200,32,1,!0));c.translate(0,2650,0);const l=this._createPlumeMat(e.accentGlowColor,Math.max(.65,e.beamIntensity));return this._addMesh(c,l,t),this._registerAnnulusDeck(0,0,400,492,385),this._registerAnnulusDeck(0,0,185,245,325),a}_buildBlameAbyssalWall(t,e,o){const a=this._createArchMat(e,{poolBounce:0,microTileOn:0}),i=[],s=[-350,0,350];for(let l=0;l<2;l++){const u=l===0?-1:1;for(let m=0;m<s.length;m++){const p=620+(m===1?65:0)+o()*35,h=Qn({width:195,depth:235,height:p,prowSpan:235,skirtDrop:-48});h.rotateY(u<0?Math.PI*.5:-Math.PI*.5),h.translate(u*295,0,s[m]),i.push(h);const f=Ne({finCount:8,finSpan:86,finHeight:96,finThick:2.8,spacing:17});u<0&&f.rotateY(Math.PI),f.translate(u*392,345,s[m]),i.push(f)}const d=nt({wBot:135,dBot:1020,wTop:105,dTop:980,height:280,bevel:14,tiers:2,setbackRatio:.9,zoneFace:0,zoneBevel:1});d.translate(u*335,-48,0),i.push(d)}const r=[{y:110,z:-175},{y:110,z:175},{y:260,z:0},{y:430,z:-175},{y:430,z:175}];for(const l of r){const u=Ce({length:560,width:34,depth:32,bays:14,chordThick:3.4});u.rotateZ(Math.PI*.5),u.translate(280,l.y,l.z),i.push(u);const d=nt({wBot:540,dBot:42,wTop:530,dTop:40,height:12,bevel:3.5,tiers:1,zoneFace:0,zoneBevel:6});d.translate(0,l.y+12,l.z),i.push(d),this._registerBoxDeck(0,l.z,265,21,l.y+24)}const c=nt({wBot:440,dBot:1080,wTop:410,dTop:1050,height:58,bevel:10,tiers:1,zoneFace:0,zoneBevel:1});return c.translate(0,-48,0),i.push(c),this._registerBoxDeck(0,0,205,525,10),this._addMesh(this._trackGeo(rt(i)),a,t),a}_buildSpaceElevatorAnchor(t,e,o){const a=this._createArchMat(e,{poolBounce:0,microTileOn:0}),i=this._createRibbonMat(e,.72),s=[],r=this._elevator={sections:[],climbers:[]},c=(b,M)=>{const y=this._trackGeo(rt(s)),w=this._addMesh(y,a,t);w.name=b,M!==void 0&&(w.userData.support=!0,r.sections.push({node:w,baseY:M})),s.length=0};s.push(xs({radius:375,height:235,topWidth:76,skirtWidth:205,skirtDrop:-48,radialSegs:48,buttressCount:12}));const l=nt({wBot:310,dBot:310,wTop:210,dTop:210,height:185,bevel:28,tiers:2,zoneFace:0,zoneBevel:1});l.translate(0,-48,0),s.push(l);const u=Fo({width:220,depth:220,height:620});u.translate(0,310,0),s.push(u);for(let b=0;b<6;b++){const M=b/6*Math.PI*2,y=nt({wBot:365,dBot:54,wTop:345,dTop:46,height:82,bevel:8,tiers:1,zoneFace:0,zoneBevel:6});y.translate(195,-48,0),y.rotateY(M),s.push(y);const w=Ne({finCount:8,finSpan:145,finHeight:135,finThick:3.8,spacing:22});w.translate(415,165,0),w.rotateY(M+Math.PI/6),s.push(w)}c("ElevatorBase");const d=[14,30,44];for(let b=0;b<9;b++){const M=540+b*420,y=112+b%2*28,w=so({radius:y,startAngle:b*.45,arcAngle:Math.PI*1.98,baseWidth:38,baseHeight:38,trenchWidth:16,trenchDepth:15,tierSeed:(e.seedInt^Math.imul(b+3,2654435761))>>>0,complexity:.82});if(w.translate(0,M,0),s.push(w),b%2===1)for(const C of[-1,1]){const P=Ne({finCount:6,finSpan:95,finHeight:54,finThick:3.4,spacing:15});C<0&&P.rotateY(Math.PI),P.translate(C*(y+18),M,0),s.push(P)}if(b%3===2){const C=Math.floor(b/3),P=d[C-1]??0,k=d[C]-P,A=Ce({length:4060*k/44,width:74,depth:74,bays:k,chordThick:6.2}),R=240+4060*P/44;A.translate(0,R,0),s.push(A),c(`ElevatorTether${C}`,R)}}const m=4240,p=540,h=8,f=Math.PI*2/h;for(let b=0;b<h;b++){const M=b*f+.01,y=f-.02;if(b===2||b===6){const w=Se({radius:p,startAngle:M-.01,arcAngle:y+.02,width:115,height:82,bays:8});w.translate(0,m,0),s.push(w)}else{const w=so({radius:p,startAngle:M,arcAngle:y,baseWidth:128,baseHeight:92,trenchWidth:42,trenchDepth:46,tierSeed:(e.seedInt^Math.imul(b+19,2246822519))>>>0,complexity:.88});w.translate(0,m,0),s.push(w);const C=da({trenchSpan:48,depth:44,beamThick:8.5}),P=M+y*.5;C.translate(p+48,m,0),C.rotateY(-P),s.push(C)}}for(let b=0;b<4;b++){const M=b/4*Math.PI*2,y=Ce({length:p-60,width:34,depth:34,bays:10,chordThick:3.6});y.rotateZ(-Math.PI*.5),y.translate(0,m,0),y.rotateY(M),s.push(y);const w=Ne({finCount:8,finSpan:210,finHeight:115,finThick:4.5,spacing:26});w.translate(p+68,m,0),w.rotateY(M+Math.PI*.25),s.push(w);const C=Ta(145,310,12);C.rotateX(-.34),C.translate(0,0,p+175),C.rotateY(M+Math.PI*.25),C.translate(0,m+28,0),s.push(C)}const v=Fo({width:195,depth:225,height:620});v.translate(0,m,0),s.push(v),c("ElevatorCounterweight",m);const g=[],_=Se({radius:42,startAngle:0,arcAngle:Math.PI*2,width:24,height:36,bays:12});g.push(_);for(const b of[0,Math.PI*.5,Math.PI,Math.PI*1.5]){const M=nt({wBot:26,dBot:34,wTop:18,dTop:26,height:46,bevel:4,tiers:2,zoneFace:0,zoneBevel:3});M.translate(44,-23,0),M.rotateY(b),g.push(M)}const x=this._trackGeo(rt(g));for(let b=0;b<2;b++){const M=this._addMesh(x,a,t);M.name=`ElevatorClimber${b}`,M.position.y=2295,M.userData.support=!0,M.userData.phase=b*Math.PI,r.climbers.push(M)}this._animables.push(b=>{if(!(r.sections.length<d.length))for(const M of r.climbers)M.position.y=2295+Math.sin(b*.045+M.userData.phase)*1675});const S=[];for(let b=0;b<12;b++){const M=b/12*Math.PI*2;S.push({start:[Math.cos(M)*58,560+b%2*320,Math.sin(M)*58],end:[Math.cos(M)*690,12,Math.sin(M)*690],sagPower:2.1,halfWidth:3.4,segs:24})}return r.cables=this._addMesh(this._trackGeo(Gi(S)),i,t),this._registerAnnulusDeck(0,0,338,412,235),this._registerCircleDeck(0,0,145,34),a}_buildAncientStargateRuin(t,e,o){const a=this._createArchMat(e,{poolBounce:.72,microTileOn:.4}),i=this._createPoolWaterMat(e,380),s=[];s.push(xs({radius:415,height:118,topWidth:68,skirtWidth:168,skirtDrop:-48,radialSegs:64,buttressCount:16}));const r=this._trackGeo(new ya(382,72));r.rotateX(-Math.PI*.5),this._addMesh(r,i,t).position.set(0,8.5,0);const l=[{dr:-165,dy:-48,zone:0},{dr:165,dy:-48,zone:0},{dr:145,dy:28,zone:6},{dr:-145,dy:28,zone:6}];s.push(me(l,.1,48,Math.PI*2,!1,0));for(let p=0;p<4;p++){const h=p/4*Math.PI*2,f=Math.cos(h),v=Math.sin(h),g=[new z(f*132,26,v*132),new z(f*215,34,v*215),new z(f*310,34,v*310),new z(f*395,26,v*395)];s.push(Is({points3D:g,deckWidth:32,deckDepth:11,parapetHeight:1.15,parapetThick:.45,lengthSegs:36,closed:!1}))}for(let p=0;p<16;p++){const h=(p+.5)/16*Math.PI*2,f=le({height:293,rTop:4.5,rShaft:10.5,rBaseFlare:14,flareHeight:52,radialSegs:20,heightSegs:16,flutingCount:10,flutingDepth:1,zoneVal:p%2===0?6:0});f.translate(Math.cos(h)*415,-48,Math.sin(h)*415),s.push(f)}const u=195,d=[{start:-.35,arc:Math.PI*.72},{start:Math.PI*.44,arc:Math.PI*.68},{start:Math.PI*1.18,arc:Math.PI*.66}];for(let p=0;p<d.length;p++){const h=d[p],f=so({radius:u,startAngle:h.start,arcAngle:h.arc,baseWidth:46,baseHeight:34,trenchWidth:15,trenchDepth:16,tierSeed:(e.seedInt^(p+17)*97)>>>0,complexity:Math.max(.5,e.complexity)});f.rotateX(Math.PI*.5),f.translate(0,228,0),s.push(f)}const m=Se({radius:u*.78,startAngle:0,arcAngle:Math.PI*2,width:18,height:18,bays:32});return m.rotateX(Math.PI*.5),m.translate(0,228,0),s.push(m),this._registerCircleDeck(0,0,145,28),this._registerAnnulusDeck(0,0,380,450,118),this._addMesh(this._trackGeo(rt(s)),a,t),a}_buildCrashedONeillWreck(t,e,o){const a=this._createArchMat(e,{poolBounce:0,microTileOn:0}),i=[],s=180,r=new zt().makeTranslation(0,62,0).multiply(new zt().makeRotationFromEuler(new uo(.24,.12,.14))),c=[-540,-340,-140,280,470];for(let p=0;p<c.length;p++){const h=c[p],f=175,v=p===2?Math.PI*1.15:Math.PI*1.65,g=p===2?-Math.PI*.15:-Math.PI*.35,_=so({radius:s,startAngle:g,arcAngle:v,baseWidth:38,baseHeight:f,trenchWidth:f*.32,trenchDepth:16,tierSeed:(e.seedInt^Math.imul(p+1,2654435761))>>>0,complexity:.72});_.rotateX(Math.PI*.5),_.translate(0,0,h),_.applyMatrix4(r),i.push(_)}const l=[-35,45,125,205];for(const p of l){const h=Se({radius:s*.94,startAngle:-Math.PI*.25,arcAngle:Math.PI*1.5,width:32,height:44,bays:20});h.rotateX(Math.PI*.5),h.translate(0,0,p),h.applyMatrix4(r),i.push(h)}for(const[p,h]of[[-s*.72,45],[s*.72,45],[0,s*.88]]){const f=Ce({length:1220,width:24,depth:24,bays:24,chordThick:2.8});f.rotateX(Math.PI*.5),f.translate(p,h,-610),f.applyMatrix4(r),i.push(f)}const u=nt({wBot:420,dBot:1180,wTop:310,dTop:1080,height:112,bevel:44,tiers:2,zoneFace:0,zoneBevel:2});u.translate(0,-95,-40),i.push(u);const d=[[-285,14,-180,.32,.55,-.42],[295,22,160,-.26,-.48,.36],[-240,18,340,.44,1.12,-.28]];for(const[p,h,f,v,g,_]of d){const x=Ta(145,290,8);x.rotateX(v),x.rotateY(g),x.rotateZ(_),x.translate(p,h,f),i.push(x)}for(const[p,h,f,v]of[[-240,12,-420,.5],[260,18,-110,-.8]]){const g=Ne({finCount:8,finSpan:135,finHeight:95,finThick:3.6,spacing:22});g.rotateZ(.28),g.rotateY(v),g.translate(p,h,f),i.push(g)}for(let p=0;p<10;p++){const h=Ac({width:75+o()*65,length:110+o()*90,thickness:12,bendAngle:.25+o()*.35}),f=p%2===0?-1:1;h.rotateX((o()-.5)*.8),h.rotateY(o()*Math.PI*2),h.rotateZ(f*(.35+o()*.4)),h.translate(f*(230+o()*190),-12+o()*35,(o()-.5)*960),i.push(h)}const m=nt({wBot:110,dBot:110,wTop:96,dTop:96,height:64,bevel:12,tiers:1,zoneFace:1,zoneBevel:6});return m.translate(235,-48,360),i.push(m),this._registerBoxDeck(235,360,48,48,16),this._registerBoxDeck(0,-140,130,320,220),this._addMesh(this._trackGeo(rt(i)),a,t),a}update(t,e,o=null,a=1,i=null){const s=(t%3600+3600)%3600,r=1/Math.PI,c=!!i;c&&(i.sunColor&&kl.copy(i.sunColor).multiplyScalar((i.sunIntensity??3.2)*r),i.skyColor&&Al.copy(i.skyColor).multiplyScalar((i.hemiIntensity??.9)*r),i.groundColor&&Tl.copy(i.groundColor).multiplyScalar((i.hemiIntensity??.9)*r));const l=o||(c?i.skyColor:null);for(let u=0;u<this._materials.length;u++){const d=this._materials[u].uniforms;d&&(d.uTime&&(d.uTime.value=s),d.uSunDir&&e&&d.uSunDir.value.copy(e),d.uFogColor&&o&&d.uFogColor.value.copy(o),d.uSkyTint&&l&&d.uSkyTint.value.copy(l),d.uHaze&&(d.uHaze.value=a),c&&(d.uSunColor&&i.sunColor&&d.uSunColor.value.copy(kl),d.uSkyColor&&i.skyColor&&d.uSkyColor.value.copy(Al),d.uGroundColor&&i.groundColor&&d.uGroundColor.value.copy(Tl)))}for(let u=0;u<this._animables.length;u++)this._animables[u](s)}markDeckFailure(t,e){var i;if(!this._landmarkGroup||!this._decks.length||!(e>0))return[];const o=this._landmarkGroup.worldToLocal(t.clone()),a=(e/this._scale)**2;return this._deckFailures.push({center:o,radiusSq:a}),(i=this._elevator)!=null&&i.sections.length&&o.y<=620&&o.x**2+o.z**2<a?this._releaseElevator(0,o,.16):[]}_deckHeightAt(t,e,o){const a=this._sampleDeck(t,e,o);if(a===null||t.shape==="viaduct")return a;for(const{center:i,radiusSq:s}of this._deckFailures)if(a>=i.y-.5&&(e-i.x)**2+(o-i.z)**2<s)return null;return a}_sampleDeck(t,e,o){if(t.shape==="viaduct"){const{min:a,max:i}=t.bounds;if(e<a.x||e>i.x||o<a.z||o>i.z)return null;let s=t.halfWidth**2,r=null;for(let c=1;c<t.path.length;c++){const l=t.path[c-1],u=t.path[c],d=u.x-l.x,m=u.z-l.z,p=e-l.x,h=o-l.z,f=(p*d+h*m)/(d*d+m*m);if(c===1&&f<0||c===t.path.length-1&&f>1)continue;const v=$.clamp(f,0,1),g=(p-d*v)**2+(h-m*v)**2;g<=s&&(s=g,r=$.lerp(l.y,u.y,v))}return r}if(t.shape==="circle"){const a=e-t.cx,i=o-t.cz;return a*a+i*i<=t.r*t.r?t.localY:null}if(t.shape==="annulus"){const a=e-t.cx,i=o-t.cz,s=a*a+i*i;return s>=t.rIn*t.rIn&&s<=t.rOut*t.rOut?t.localY:null}return Math.abs(e-t.cx)<=t.hx&&Math.abs(o-t.cz)<=t.hz?t.localY:null}getWalkableDeckRadius(t,e=1/0){if(!t||this._decks.length===0)return null;Oo.copy(t).sub(this._anchorPos).applyQuaternion(this._invRootQuat);const o=1/this._scale,a=Oo.x*o,i=Oo.y*o,s=Oo.z*o;if(a*a+s*s>1500*1500)return null;const r=Number.isFinite(e)?this._isRingworld?i:(e-this._baseRadius)*o:1/0;let c=null;for(let l=0;l<this._decks.length;l++){const u=this._deckHeightAt(this._decks[l],a,s);u!==null&&u<=r+2.5&&(c===null||u>c)&&(c=u)}return c===null?null:this._isSphericalAnchor?this._isRingworld?this._baseRadius+c*this._scale:(Oo.set(a*this._scale,c*this._scale,s*this._scale).applyQuaternion(this._rootQuat).add(this._anchorPos),Oo.length()):this._baseGroundY+c*this._scale}getWalkableDeckHeight(t,e,o=1/0){if(this._decks.length===0)return null;const a=t-this._anchorX,i=e-this._anchorZ,s=Math.cos(-this._yaw),r=Math.sin(-this._yaw),c=1/this._scale,l=(a*s+i*r)*c,u=(-a*r+i*s)*c;let d=null;for(let m=0;m<this._decks.length;m++){const p=this._deckHeightAt(this._decks[m],l,u);if(p===null)continue;const h=this._baseGroundY+p*this._scale;h<=o+2&&(d===null||h>d)&&(d=h)}return d}dispose(){for(this.group.traverse(t=>{t.isInstancedMesh&&t.dispose()});this.group.children.length>0;)this.group.remove(this.group.children[0]);for(const t of this._geometries)t.dispose();for(const t of this._materials)t.dispose();this._geometries.length=0,this._materials.length=0,this._animables.length=0,this._decks.length=0,this._deckFailures.length=0,this._supports.length=0,this._supportBatch=null,this._elevator=null,this._landmarkGroup=null}}const Aa=[{id:"cyan",nameZh:"太虚冰青",coreHex:15532031,midHex:3994367,edgeHex:745215},{id:"crimson",nameZh:"赤霄流火",coreHex:16773846,midHex:16734762,edgeHex:12060749},{id:"violet",nameZh:"紫薇量子",coreHex:16182015,midHex:11885567,edgeHex:4724479},{id:"gold",nameZh:"太极流金",coreHex:16777195,midHex:16764995,edgeHex:16741120}],Js=[{key:"WingBinder_L_Upper",side:1,tier:"Upper",seed:0,rootOffset:[.22,.16,-.1],span:[3.38,1.95,-2.3],halfWidth:.66},{key:"WingBinder_L_Mid",side:1,tier:"Mid",seed:1.4,rootOffset:[.24,.02,-.12],span:[3.84,.3,-2.68],halfWidth:.74},{key:"WingBinder_L_Lower",side:1,tier:"Lower",seed:2.8,rootOffset:[.21,-.11,-.1],span:[3.02,-1.28,-2.2],halfWidth:.56},{key:"WingBinder_R_Upper",side:-1,tier:"Upper",seed:.7,rootOffset:[-.22,.16,-.1],span:[-3.38,1.95,-2.3],halfWidth:.66},{key:"WingBinder_R_Mid",side:-1,tier:"Mid",seed:2.1,rootOffset:[-.24,.02,-.12],span:[-3.84,.3,-2.68],halfWidth:.74},{key:"WingBinder_R_Lower",side:-1,tier:"Lower",seed:3.5,rootOffset:[-.21,-.11,-.1],span:[-3.02,-1.28,-2.2],halfWidth:.56}],oi=360,Om=`
  #include <common>
  #include <logdepthbuf_pars_vertex>

  uniform float uTime;
  uniform float uDeploy;
  uniform float uWarp;
  uniform float uSpeed;
  uniform float uBoost;
  uniform float uTierSeed;
  uniform vec3 uRootOffset;

  attribute float aRibbonType;

  varying vec2 vUv;
  varying float vRibbonType;

  void main() {
    vUv = uv;
    vRibbonType = aRibbonType;

    float expand = clamp(max(uWarp, max(uBoost, (uSpeed - 0.35) * 0.85)), 0.0, 1.0);
    // ~3.8m span in normal flight expanding smoothly up to ~6.8m during Boost/Pulse/Warp
    float lenScale = mix(0.14, 1.0, uDeploy) * (1.0 + 0.78 * expand + 0.06 * min(uSpeed, 1.0));
    float widthScale = mix(0.45, 1.0, uDeploy) * (1.0 + 0.36 * expand);

    vec3 rel = position - uRootOffset;
    rel.x *= lenScale;
    rel.z *= lenScale;
    rel.y *= mix(0.65, 1.0, uDeploy) * (1.0 + 0.32 * expand);

    // Sweeping aerodynamic plasma flutter along outer wing span
    float waveMask = pow(uv.x, 1.35);
    float flutterSpeed = 4.8 + min(uSpeed, 1.5) * 3.8 + expand * 9.5;
    float wave = sin(uTime * flutterSpeed - uv.x * 7.5 + uTierSeed) * (0.055 + 0.11 * expand + 0.03 * min(uSpeed, 1.0));
    float crossWave = cos(uTime * (flutterSpeed * 0.72) - uv.x * 5.0 + uTierSeed * 1.7) * (0.032 + 0.07 * expand);

    rel.y += wave * waveMask * widthScale;
    rel.z += crossWave * waveMask;

    vec3 finalPos = uRootOffset + rel;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(finalPos, 1.0);
    #include <logdepthbuf_vertex>
  }
`,Um=`
  #include <logdepthbuf_pars_fragment>

  uniform float uTime;
  uniform float uDeploy;
  uniform float uWarp;
  uniform float uSpeed;
  uniform float uBoost;
  uniform float uTierSeed;
  uniform vec3 uCoreColor;
  uniform vec3 uMidColor;
  uniform vec3 uEdgeColor;

  varying vec2 vUv;
  varying float vRibbonType;

  void main() {
    #include <logdepthbuf_fragment>

    float u = clamp(vUv.x, 0.0, 1.0);
    float v = clamp(vUv.y, 0.0, 1.0);
    float centerDist = abs(v - 0.5) * 2.0;

    float expand = clamp(max(uWarp, max(uBoost, (uSpeed - 0.35) * 0.85)), 0.0, 1.0);

    float rootFade = smoothstep(0.02, 0.11, u);
    float tipFade = pow(max(0.0, 1.0 - u), 1.05);
    float crossMask = pow(max(0.0, 1.0 - centerDist), 1.32);

    float flowRate = 4.6 + min(uSpeed, 1.5) * 3.6 + expand * 12.0;
    float bands = 0.72 + 0.28 * sin(u * 16.0 - uTime * flowRate + uTierSeed)
                       * cos(centerDist * 5.2 - u * 7.2 + uTime * 2.4);
    float featherBarbs = 0.78 + 0.22 * sin((centerDist * 14.0 - u * 11.5) + uTime * 3.2 + uTierSeed);
    float plasmaShimmer = 0.88 + 0.12 * sin(u * 32.0 - uTime * (flowRate * 1.5) + centerDist * 7.5);

    float coreBeam = exp(-centerDist * centerDist * 9.5) * (1.0 - u * 0.52);
    float rootGlow = exp(-u * 5.2) * (1.0 - centerDist * 0.45);
    float spineLaser = vRibbonType > 1.5 ? exp(-centerDist * centerDist * 18.0) * (1.0 - u * 0.38) : 0.0;

    vec3 col = mix(uEdgeColor, uMidColor, smoothstep(0.94, 0.14, centerDist) * (1.0 - u * 0.32));
    col = mix(col, uCoreColor, clamp(coreBeam * 1.15 + rootGlow * 0.45 + spineLaser * 1.2, 0.0, 1.0));

    float ribBoost = vRibbonType < 0.5 ? 1.0 : (vRibbonType < 1.5 ? 0.82 : 1.12);
    float alpha = rootFade * tipFade * crossMask * bands * featherBarbs * plasmaShimmer * uDeploy * ribBoost;
    alpha = clamp(alpha * (0.90 + 0.35 * expand), 0.0, 1.0);

    // HDR emissive intensities (2.6..4.4) tailored for hdrRT + UnrealBloomPass(threshold=1.8)
    float baseIntensity = 2.6 + 1.25 * expand + 0.55 * clamp(uSpeed, 0.0, 1.0);
    float intensity = baseIntensity * (0.82 + 0.18 * bands + 0.32 * coreBeam);
    gl_FragColor = vec4(col * intensity, alpha);
  }
`,Hm=`
  #include <common>
  #include <logdepthbuf_pars_vertex>

  uniform float uDeploy;
  uniform float uWarp;
  uniform float uBoost;

  varying vec2 vUv;

  void main() {
    vUv = uv;
    float expand = clamp(max(uWarp, uBoost), 0.0, 1.0);
    float s = mix(0.24, 1.0, uDeploy) * (1.0 + 0.38 * expand);
    vec3 pos = position * s;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    #include <logdepthbuf_vertex>
  }
`,Vm=`
  #include <logdepthbuf_pars_fragment>

  uniform float uTime;
  uniform float uDeploy;
  uniform float uWarp;
  uniform float uBoost;
  uniform vec3 uCoreColor;
  uniform vec3 uMidColor;
  uniform vec3 uEdgeColor;

  varying vec2 vUv;

  // Exact regular 8-sided octagonal SDF
  float octDist(vec2 p) {
    p = abs(p);
    float diag = (p.x + p.y) * 0.70710678;
    return max(max(p.x, p.y), diag);
  }

  vec2 rot2d(vec2 p, float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c) * p;
  }

  void main() {
    #include <logdepthbuf_fragment>

    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float expand = clamp(max(uWarp, uBoost), 0.0, 1.0);
    vec2 pRot1 = rot2d(p, uTime * (0.48 + 1.45 * expand));
    vec2 pRot2 = rot2d(p, -uTime * (0.78 + 2.1 * expand) + 0.39269908);

    float o1 = octDist(pRot1);
    float o2 = octDist(pRot2);

    float outerOct = exp(-abs(o1 - 0.64) * 34.0);
    float innerOct = exp(-abs(o2 - 0.44) * 40.0);
    float coreRing = exp(-abs(r - 0.25) * 30.0);
    float centerHole = smoothstep(0.18, 0.34, r);

    float angle = atan(pRot1.y, pRot1.x);
    float spokes = pow(abs(cos(angle * 4.0)), 18.0) * smoothstep(0.18, 0.28, r) * (1.0 - smoothstep(0.60, 0.70, r));
    float ticks = pow(abs(cos(angle * 8.0)), 26.0) * exp(-abs(r - 0.78) * 34.0);

    float haloFade = exp(-r * 3.1) * (1.0 - smoothstep(0.76, 1.0, r));
    float energy = (outerOct * 1.2 + innerOct * 1.0 + coreRing * 0.95 + spokes * 0.85 + ticks * 0.75 + haloFade * 0.3) * centerHole * 0.62;

    vec3 col = mix(uEdgeColor, uMidColor, clamp(outerOct + innerOct + spokes, 0.0, 1.0));
    col = mix(col, uCoreColor, clamp(coreRing * 0.85, 0.0, 1.0));

    float pulse = 0.88 + 0.12 * sin(uTime * (4.2 + expand * 8.5));
    float alpha = clamp(energy * uDeploy * pulse * (0.88 + 0.45 * expand), 0.0, 1.0);
    float intensity = 2.1 + 1.2 * expand;
    gl_FragColor = vec4(col * intensity, alpha);
  }
`,Zm=`
  #include <common>
  #include <logdepthbuf_pars_vertex>

  uniform float uTime;
  uniform float uStreamPhase;
  uniform float uDeploy;
  uniform float uWarp;
  uniform float uBoost;
  uniform vec3 uOrigins[6];
  uniform vec3 uDirs[6];

  attribute vec4 aSeed; // x: binderIdx (0..5), y: phase (0..1), z: jitter (-1..1), w: sizeScale

  varying float vLife;
  varying float vSeed;

  void main() {
    int idx = int(clamp(floor(aSeed.x + 0.5), 0.0, 5.0));
    vec3 origin = uOrigins[0];
    vec3 dir = uDirs[0];
    if (idx == 1) { origin = uOrigins[1]; dir = uDirs[1]; }
    else if (idx == 2) { origin = uOrigins[2]; dir = uDirs[2]; }
    else if (idx == 3) { origin = uOrigins[3]; dir = uDirs[3]; }
    else if (idx == 4) { origin = uOrigins[4]; dir = uDirs[4]; }
    else if (idx == 5) { origin = uOrigins[5]; dir = uDirs[5]; }

    float life = fract(aSeed.y + uStreamPhase * (0.72 + 0.38 * aSeed.w));
    vLife = life;
    vSeed = aSeed.z;

    float expand = clamp(max(uWarp, uBoost), 0.0, 1.0);
    float reach = mix(0.25, 1.0, uDeploy) * (1.0 + 0.78 * expand);
    float curve = pow(life, 1.32);

    vec3 pos = origin;
    pos.x += dir.x * (life * 0.85 + curve * 0.25) * reach;
    pos.y += dir.y * life * reach + sin(uTime * 3.0 + aSeed.y * 18.0) * 0.18 * life;
    pos.z += dir.z * (life * 0.6 + curve * 0.85) * reach;

    // Lateral spread & helical light-feather drift
    float sideSign = dir.x >= 0.0 ? 1.0 : -1.0;
    pos.x += sideSign * aSeed.z * (0.20 + 0.55 * life);
    pos.y += cos(uTime * 4.2 + aSeed.y * 24.0 + aSeed.z * 3.0) * 0.20 * life;
    pos.z -= abs(aSeed.z) * 0.42 * life;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float baseSize = (22.0 + 18.0 * aSeed.w) * (0.55 + 0.45 * uDeploy) * (1.0 + 0.48 * expand);
    float lifeSize = sin(life * 3.14159265);
    gl_PointSize = clamp(baseSize * (0.4 + 0.85 * lifeSize) / max(0.8, -mvPosition.z), 2.0, 56.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
  }
`,Ym=`
  #include <logdepthbuf_pars_fragment>

  uniform float uDeploy;
  uniform float uWarp;
  uniform float uBoost;
  uniform vec3 uCoreColor;
  uniform vec3 uMidColor;
  uniform vec3 uEdgeColor;

  varying float vLife;
  varying float vSeed;

  void main() {
    #include <logdepthbuf_fragment>

    vec2 p = gl_PointCoord * 2.0 - 1.0;
    // Elongated diamond light-feather sparkle
    float dDiamond = abs(p.x) * 1.45 + abs(p.y) * 0.92;
    float core = exp(-dDiamond * 3.5);
    float halo = exp(-dot(p, p) * 3.0) * 0.58;
    float shape = (core + halo) * (1.0 - smoothstep(0.7, 1.0, length(p)));
    if (shape <= 0.01) discard;

    float expand = clamp(max(uWarp, uBoost), 0.0, 1.0);
    float lifeFade = smoothstep(0.0, 0.14, vLife) * (1.0 - smoothstep(0.55, 1.0, vLife));
    vec3 col = mix(uEdgeColor, uMidColor, 0.5 + 0.5 * vSeed);
    col = mix(col, uCoreColor, clamp(core * 1.15, 0.0, 1.0));

    float alpha = clamp(shape * lifeFade * uDeploy * (0.88 + 0.45 * expand), 0.0, 1.0);
    float intensity = 2.7 + 1.5 * expand;
    gl_FragColor = vec4(col * intensity, alpha);
  }
`;function jm(n){const r=new Float32Array(2079),c=new Float32Array(693*2),l=new Float32Array(693),u=[],[d,m,p]=n.rootOffset,[h,f,v]=n.span,g=S=>{const b=d+h*Math.pow(S,.86),M=m+f*(S*.68+Math.sin(S*Math.PI*.72)*.38),y=p+v*(.24*S+.76*S*S);return[b,M,y]};let _=0;for(let S=0;S<3;S++){const b=_,M=S===0?1:S===1?.46:.24;for(let y=0;y<=32;y++){const w=y/32,[C,P,k]=g(w),A=Math.min(1,w+.02),R=Math.max(0,w-.02),[F,I,E]=g(A),[D,B,T]=g(R);let W=F-D,N=I-B,L=E-T;const Z=Math.hypot(W,N,L)||1;W/=Z,N/=Z,L/=Z;let V,H,O;S===0||S===2?(V=N*1-L*.22,H=L*0-W*1,O=W*.22-N*0):(V=N*.35-L*.92,H=L*.15-W*.35,O=W*.92-N*.15);const U=Math.hypot(V,H,O)||1;V/=U,H/=U,O/=U;const q=(.24+.76*Math.sin(Math.min(1,w*1.75)*Math.PI*.5))*Math.pow(Math.max(.015,1-w),.7),Y=n.halfWidth*M*q;for(let tt=0;tt<=6;tt++){const at=tt/6,st=at*2-1,it=-.1*(1-st*st)*(1-w*.45),J=_*3;r[J]=C+V*st*Y,r[J+1]=P+H*st*Y,r[J+2]=k+O*st*Y+it;const Q=_*2;c[Q]=w,c[Q+1]=at,l[_]=S,_++}}for(let y=0;y<32;y++)for(let w=0;w<6;w++){const C=b+y*7+w,P=b+(y+1)*7+w,k=b+(y+1)*7+(w+1),A=b+y*7+(w+1);u.push(C,P,A,P,k,A)}}const x=new oe;return x.setAttribute("position",new Ct(r,3)),x.setAttribute("uv",new Ct(c,2)),x.setAttribute("aRibbonType",new Ct(l,1)),x.setIndex(u),x.computeVertexNormals(),x}class qm{constructor(){this.paletteIdx=0,this.wingpackRoot=null,this.binderNodesMap=null,this.plumes=[],this.haloMesh=null,this.particlePoints=null,this._streamPhase=0,this._coreColor=new ot(Aa[0].coreHex),this._midColor=new ot(Aa[0].midHex),this._edgeColor=new ot(Aa[0].edgeHex),this._disposables=[]}attachToWingpack(t,e={}){if(this.dispose(),this.wingpackRoot=t||null,this.binderNodesMap=e||{},!this.wingpackRoot)return;for(const p of Js){const h=this.binderNodesMap[p.key]||this.wingpackRoot,f=jm(p),v={uTime:{value:0},uDeploy:{value:1},uWarp:{value:0},uSpeed:{value:0},uBoost:{value:0},uTierSeed:{value:p.seed},uRootOffset:{value:new z(...p.rootOffset)},uCoreColor:{value:this._coreColor.clone()},uMidColor:{value:this._midColor.clone()},uEdgeColor:{value:this._edgeColor.clone()}},g=new It({uniforms:v,vertexShader:Om,fragmentShader:Um,transparent:!0,blending:Dt,depthWrite:!1,side:Tt,toneMapped:!1}),_=new Pt(f,g);_.name=`WingPlume_${p.key}`,_.frustumCulled=!1,_.renderOrder=12,_.layers.set(1),h.add(_),this.plumes.push({cfg:p,mesh:_,mat:g,uniforms:v}),this._disposables.push(f,g)}const o=new mo(1.76,1.76),a={uTime:{value:0},uDeploy:{value:1},uWarp:{value:0},uBoost:{value:0},uCoreColor:{value:this._coreColor.clone()},uMidColor:{value:this._midColor.clone()},uEdgeColor:{value:this._edgeColor.clone()}},i=new It({uniforms:a,vertexShader:Hm,fragmentShader:Vm,transparent:!0,blending:Dt,depthWrite:!1,side:Tt,toneMapped:!1});this.haloMesh=new Pt(o,i),this.haloMesh.name="WingPack_ReactorHalo",this.haloMesh.position.set(0,.04,-.14),this.haloMesh.frustumCulled=!1,this.haloMesh.renderOrder=11,this.haloMesh.layers.set(1),this.wingpackRoot.add(this.haloMesh),this._disposables.push(o,i);const s=new Float32Array(oi*3),r=new Float32Array(oi*4);for(let p=0;p<oi;p++){const h=p%Js.length,f=p*.61803398875%1,v=Math.sin(p*12.9898)*.9,g=.68+.88*(Math.sin(p*78.233)*.5+.5);r[p*4]=h,r[p*4+1]=f,r[p*4+2]=v,r[p*4+3]=g}const c=new oe;c.setAttribute("position",new Ct(s,3)),c.setAttribute("aSeed",new Ct(r,4)),c.boundingSphere=new is(new z(0,0,-2),14);const l=Js.map(p=>{const h=this.binderNodesMap[p.key],f=h?h.position.x:0,v=h?h.position.y:0,g=h?h.position.z:0;return new z(f+p.rootOffset[0],v+p.rootOffset[1],g+p.rootOffset[2])}),u=Js.map(p=>new z(p.span[0],p.span[1],p.span[2])),d={uTime:{value:0},uStreamPhase:{value:0},uDeploy:{value:1},uWarp:{value:0},uBoost:{value:0},uOrigins:{value:l},uDirs:{value:u},uCoreColor:{value:this._coreColor.clone()},uMidColor:{value:this._midColor.clone()},uEdgeColor:{value:this._edgeColor.clone()}},m=new It({uniforms:d,vertexShader:Zm,fragmentShader:Ym,transparent:!0,blending:Dt,depthWrite:!1,toneMapped:!1});this.particlePoints=new Cs(c,m),this.particlePoints.name="WingPack_LightParticles",this.particlePoints.frustumCulled=!1,this.particlePoints.renderOrder=13,this.particlePoints.layers.set(1),this.wingpackRoot.add(this.particlePoints),this._disposables.push(c,m),this.setPalette(this.paletteIdx)}setPalette(t){const e=Aa.length,o=(Math.floor(t)%e+e)%e;this.paletteIdx=o;const a=Aa[o];this._coreColor.setHex(a.coreHex),this._midColor.setHex(a.midHex),this._edgeColor.setHex(a.edgeHex);const i=s=>{s&&(s.uCoreColor.value.copy(this._coreColor),s.uMidColor.value.copy(this._midColor),s.uEdgeColor.value.copy(this._edgeColor))};for(const s of this.plumes)i(s.uniforms);return this.haloMesh&&i(this.haloMesh.material.uniforms),this.particlePoints&&i(this.particlePoints.material.uniforms),a}getPalette(){return Aa[this.paletteIdx]}update(t,e,o=1,a=0,i=0,s=0){const r=Math.max(0,Math.min(.1,Number(t)||0)),c=Number.isFinite(e)?e:0,l=$.clamp(Number(o)||0,0,1),u=$.clamp(Number(a)||0,0,1),d=$.clamp(Number(i)||0,0,2),m=$.clamp(Number(s)||0,0,1),p=Math.max(u,m);this._streamPhase+=r*(.45+.85*Math.min(d,1.5)+2.55*p);const h=l>.005,f=.78+.22*l+.26*p;for(const v of this.plumes)v.mesh.visible=h,v.mesh.scale.set(1,f,1),v.uniforms.uTime.value=c,v.uniforms.uDeploy.value=l,v.uniforms.uWarp.value=u,v.uniforms.uSpeed.value=d,v.uniforms.uBoost.value=m;if(this.haloMesh){this.haloMesh.visible=h;const v=this.haloMesh.material.uniforms;v.uTime.value=c,v.uDeploy.value=l,v.uWarp.value=u,v.uBoost.value=m}if(this.particlePoints){this.particlePoints.visible=h;const v=this.particlePoints.material.uniforms;v.uTime.value=c,v.uStreamPhase.value=this._streamPhase,v.uDeploy.value=l,v.uWarp.value=u,v.uBoost.value=m}}dispose(){var t;for(const e of this.plumes)e.mesh&&e.mesh.parent&&e.mesh.parent.remove(e.mesh);this.plumes.length=0,this.haloMesh&&(this.haloMesh.parent&&this.haloMesh.parent.remove(this.haloMesh),this.haloMesh=null),this.particlePoints&&(this.particlePoints.parent&&this.particlePoints.parent.remove(this.particlePoints),this.particlePoints=null);for(const e of this._disposables)(t=e==null?void 0:e.dispose)==null||t.call(e);this._disposables.length=0,this.wingpackRoot=null,this.binderNodesMap=null}}const ai=[{id:"__auto__",labelZh:"自动 (随状态)"},{id:"Idle",labelZh:"持剑静立"},{id:"Skill_Shenzizai_Surf",labelZh:"身自在 · 御剑"},{id:"Skill_Jiuxuan_Chant",labelZh:"九玄剑诀 · 吟唱"},{id:"Skill_Jiuxuan_Release",labelZh:"九玄剑诀 · 破阵"},{id:"Skill_Qiyao_Dash",labelZh:"七曜突刺"},{id:"Skill_Yougui_Slash",labelZh:"有归横斩"},{id:"Skill_Bahuang_Guard",labelZh:"八荒护体"},{id:"Attack1",labelZh:"平剑式 一"},{id:"Attack2",labelZh:"平剑式 二"},{id:"Run",labelZh:"踏风疾行"},{id:"Walk",labelZh:"漫步星原"},{id:"Fishing_Idle",labelZh:"临渊垂钓"}],$m="./models/heroes/hero_yijian.glb",Xm="./models/cosmos/cyber_yijian_sword.glb",Qm="./models/cosmos/cyber_yijian_wingpack.glb",Km="./models/cosmos/cyber_yijian_surfboard.glb",zl=1.85,tn=.46,Jm=.025,tf=.32,Rl=new Ut(-.0373,.0773,.1651,.9825).normalize(),Bl=["WingBinder_L_Upper","WingBinder_L_Mid","WingBinder_L_Lower","WingBinder_R_Upper","WingBinder_R_Mid","WingBinder_R_Lower"],ef={WingBinder_L_Upper:{deployed:[0,.24,.16],folded:[0,.48,-1.16]},WingBinder_L_Mid:{deployed:[0,.28,.01],folded:[0,.52,-1.24]},WingBinder_L_Lower:{deployed:[0,.24,-.18],folded:[0,.48,-1.32]},WingBinder_R_Upper:{deployed:[0,-.24,-.16],folded:[0,-.48,1.16]},WingBinder_R_Mid:{deployed:[0,-.28,-.01],folded:[0,-.52,1.24]},WingBinder_R_Lower:{deployed:[0,-.24,.18],folded:[0,-.48,1.32]}},of=new Set(["Idle","Run","Walk","Skill_Shenzizai_Surf","Skill_Jiuxuan_Chant","Skill_Bahuang_Guard","Fishing_Idle"]),af=`
  #include <common>
  #include <logdepthbuf_pars_vertex>

  uniform float uTime;
  uniform float uSpeed;
  uniform float uStretch;

  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float tailT = uv.x; // 0 at emitter -> 1 at tail tip
    pos.z *= uStretch;
    float wave = sin(uTime * (8.5 + uSpeed * 10.5) - tailT * 12.0) * (0.045 + 0.10 * min(uSpeed, 1.5)) * tailT;
    pos.y += wave;
    pos.x += cos(uTime * 6.8 - tailT * 8.0) * 0.035 * tailT;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    #include <logdepthbuf_vertex>
  }
`,sf=`
  #include <logdepthbuf_pars_fragment>

  uniform float uTime;
  uniform float uSpeed;
  uniform float uOpacity;
  uniform vec3 uCoreColor;
  uniform vec3 uMidColor;

  varying vec2 vUv;

  void main() {
    #include <logdepthbuf_fragment>

    float u = clamp(vUv.x, 0.0, 1.0);
    float v = clamp(vUv.y, 0.0, 1.0);
    float crossDist = abs(v - 0.5) * 2.0;

    float stream = 0.74 + 0.26 * sin(u * 26.0 - uTime * (14.0 + min(uSpeed, 2.0) * 16.0));
    float headFade = smoothstep(0.0, 0.04, u);
    float tailFade = pow(max(0.0, 1.0 - u), 1.35);
    float edgeFade = pow(max(0.0, 1.0 - crossDist), 1.35);

    vec3 col = mix(uMidColor, uCoreColor, exp(-crossDist * crossDist * 7.5) * (1.0 - u * 0.42));
    float alpha = clamp(headFade * tailFade * edgeFade * stream * uOpacity, 0.0, 1.0);
    float intensity = 2.2 + 1.5 * clamp(uSpeed, 0.0, 1.2);
    gl_FragColor = vec4(col * intensity, alpha);
  }
`,nf=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,rf=`
  #include <logdepthbuf_pars_fragment>
  uniform float uProgress;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    #include <logdepthbuf_fragment>
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float ringRadius = mix(0.15, 0.88, uProgress);
    float ring = exp(-abs(r - ringRadius) * 20.0);
    float core = exp(-r * r * 12.0) * (1.0 - uProgress);
    float crossStar = exp(-(abs(p.x) * 8.0 + abs(p.y) * 2.2)) + exp(-(abs(p.y) * 8.0 + abs(p.x) * 2.2));
    float fade = sin(uProgress * 3.14159265);
    float alpha = clamp((ring + core * 0.9 + crossStar * 0.45) * fade, 0.0, 1.0);
    gl_FragColor = vec4(uColor * 2.8, alpha);
  }
`,lf=`
  #include <common>
  #include <logdepthbuf_pars_vertex>

  uniform float uTime;
  uniform float uIntensity;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vec3 pos = position;
    // High-frequency aerodynamic plasma buffet near skirt
    float skirt = smoothstep(0.15, 1.0, uv.y);
    float jitter = sin(uTime * 34.0 + uv.x * 18.849556 + uv.y * 9.0) * 0.025 * skirt * uIntensity;
    pos.xy += normalize(pos.xy + vec2(1e-5)) * jitter;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
    #include <logdepthbuf_vertex>
  }
`,cf=`
  #include <logdepthbuf_pars_fragment>

  uniform float uTime;
  uniform float uIntensity;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    #include <logdepthbuf_fragment>

    if (uIntensity <= 0.004) discard;

    vec3 n = normalize(vNormalView);
    vec3 v = normalize(vViewPos);
    float rim = 1.0 - abs(dot(n, v));

    float noseHot = exp(-vUv.y * 2.6);
    float skirtFade = 1.0 - smoothstep(0.55, 1.0, vUv.y);
    // Exact 41Hz * 17Hz dual-sine flicker
    float flicker = 0.78 + 0.22 * sin(uTime * 41.0 + vUv.y * 10.0) * sin(uTime * 17.0 - vUv.x * 18.849556);
    float streaks = 0.75 + 0.25 * sin(vUv.x * 37.699112 + uTime * 24.0 - vUv.y * 15.0);

    float mask = clamp((pow(rim, 1.25) * 0.95 + noseHot * 0.90) * skirtFade * flicker * streaks, 0.0, 1.35);
    vec3 col = mix(vec3(1.6, 0.42, 0.08), vec3(3.2, 1.9, 0.9), smoothstep(0.22, 0.95, mask * 0.8 + noseHot * 0.45));

    float alpha = clamp(mask * uIntensity, 0.0, 0.96);
    gl_FragColor = vec4(col * (0.85 + 0.45 * uIntensity), alpha);
  }
`,si=72,uf=`
  #include <common>
  #include <logdepthbuf_pars_vertex>

  uniform float uStreamPhase;
  uniform float uIntensity;
  uniform float uWarpStretch;

  attribute vec4 aLineAttr; // x: idNorm, y: angle, z: endFlag (0=head, 1=tail), w: radiusNorm

  varying float vEndFlag;
  varying float vFade;

  void main() {
    vEndFlag = aLineAttr.z;
    float cycle = fract(aLineAttr.x * 1.6180339 + uStreamPhase * (0.75 + 0.65 * aLineAttr.w));
    // Wide peripheral shell (3.6..24m) so center screen & hero stay completely uncluttered
    float radius = mix(3.6, 24.0, pow(aLineAttr.w, 0.72));
    float zHead = mix(24.0, -32.0, cycle);
    float subLen = mix(0.55, 1.85, uIntensity);
    float warpLen = mix(4.2, 18.5, uWarpStretch);
    float streakLen = mix(subLen, warpLen, uWarpStretch) * (0.65 + 0.55 * aLineAttr.w);
    float zPos = zHead - aLineAttr.z * streakLen;

    vec3 pos = vec3(
      cos(aLineAttr.y) * radius,
      sin(aLineAttr.y) * radius,
      zPos
    );

    vFade = sin(cycle * 3.14159265) * uIntensity;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    #include <logdepthbuf_vertex>
  }
`,df=`
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uCoreColor;
  uniform vec3 uMidColor;
  uniform float uWarpStretch;

  varying float vEndFlag;
  varying float vFade;

  void main() {
    #include <logdepthbuf_fragment>

    if (vFade <= 0.005) discard;
    float headMask = 1.0 - vEndFlag * 0.85;
    vec3 dustCol = mix(vec3(0.45, 0.70, 0.95), vec3(0.82, 0.93, 1.0), 1.0 - vEndFlag);
    vec3 warpCol = mix(uMidColor, uCoreColor, 1.0 - vEndFlag);
    vec3 col = mix(dustCol, warpCol, uWarpStretch);
    float gain = mix(1.05, 1.75, uWarpStretch);
    gl_FragColor = vec4(col * gain, clamp(vFade * headMask, 0.0, 0.65));
  }
`;function hf(n){if(!n||!Array.isArray(n.tracks))return n;for(const t of n.tracks){const e=t.values,o=t.times;if(!e||!o||o.length<1)continue;if(t.getValueSize()===4&&/\.quaternion$/i.test(t.name)){const i=o.length;for(let s=0;s<i;s++){const r=s*4,c=Math.hypot(e[r],e[r+1],e[r+2],e[r+3])||1;if(e[r]/=c,e[r+1]/=c,e[r+2]/=c,e[r+3]/=c,s>0){const l=(s-1)*4;e[l]*e[r]+e[l+1]*e[r+1]+e[l+2]*e[r+2]+e[l+3]*e[r+3]<0&&(e[r]=-e[r],e[r+1]=-e[r+1],e[r+2]=-e[r+2],e[r+3]=-e[r+3])}}}}return n}function mf(n){if(!n)return{forward:0,right:0,up:0,down:0,jump:!1,sprint:!1};const t=m=>typeof n.has=="function"?n.has(m):n.keys?typeof n.keys.has=="function"?n.keys.has(m):!!n.keys[m]:!!n[m],e=(n.forward||n.w||t("KeyW")||t("ArrowUp")?1:0)-(n.backward||n.s||t("KeyS")||t("ArrowDown")?1:0),o=(n.right||n.d||t("KeyD")||t("ArrowRight")?1:0)-(n.left||n.a||t("KeyA")||t("ArrowLeft")?1:0),a=Number.isFinite(n.moveY)?Math.max(-1,Math.min(1,n.moveY)):0,i=Number.isFinite(n.moveX)?Math.max(-1,Math.min(1,n.moveX)):0,s=Math.max(-1,Math.min(1,e+a)),r=Math.max(-1,Math.min(1,o+i)),c=!!(n.up||n.jump||n.space||t("Space")),l=!!(n.down||n.descend||n.crouch||n.ctrl||n.c||t("ControlLeft")||t("ControlRight")||t("KeyC")),u=!!(n.jump||n.space||t("Space")),d=!!(n.sprint||n.shift||t("ShiftLeft")||t("ShiftRight"));return{forward:s,right:r,up:c,down:l,jump:u,sprint:d}}function Fl(n=12,t=.135,e=28){const a=e+1,i=new Float32Array(a*2*3),s=new Float32Array(a*2*2),r=[];for(let l=0;l<=e;l++){const u=l/e,d=-u*n,m=t*(1-u*.88);for(let p=0;p<2;p++){const h=l*2+p,f=p===0?-1:1;i[h*3]=f*m,i[h*3+1]=0,i[h*3+2]=d,s[h*2]=u,s[h*2+1]=p}}for(let l=0;l<e;l++){const u=l*2,d=(l+1)*2,m=(l+1)*2+1,p=l*2+1;r.push(u,d,p,d,m,p)}const c=new oe;return c.setAttribute("position",new Ct(i,3)),c.setAttribute("uv",new Ct(s,2)),c.setIndex(r),c}function ff(n=28,t=22){const e=n+1,o=t+1,a=new Float32Array(o*e*3),i=new Float32Array(o*e*2),s=[];for(let c=0;c<=t;c++){const l=c/t,u=.03+1.68*Math.pow(l,.56),d=1.92-3.65*(.38*l+.62*l*l);for(let m=0;m<=n;m++){const p=m/n,h=p*Math.PI*2,f=c*e+m;a[f*3]=Math.cos(h)*u,a[f*3+1]=Math.sin(h)*u,a[f*3+2]=d,i[f*2]=p,i[f*2+1]=l}}for(let c=0;c<t;c++)for(let l=0;l<n;l++){const u=c*e+l,d=(c+1)*e+l,m=(c+1)*e+(l+1),p=c*e+(l+1);s.push(u,d,p,d,m,p)}const r=new oe;return r.setAttribute("position",new Ct(a,3)),r.setAttribute("uv",new Ct(i,2)),r.setIndex(s),r.computeVertexNormals(),r}function pf(){const n=si*2,t=new Float32Array(n*3),e=new Float32Array(n*4);for(let a=0;a<si;a++){const i=a/si,s=a*2.39996323%(Math.PI*2),r=Math.sin(a*43.17)*.5+.5;for(let c=0;c<2;c++){const l=a*2+c;e[l*4]=i,e[l*4+1]=s,e[l*4+2]=c,e[l*4+3]=r}}const o=new oe;return o.setAttribute("position",new Ct(t,3)),o.setAttribute("aLineAttr",new Ct(e,4)),o.boundingSphere=new is(new z(0,0,0),40),o}class vf{constructor(t=null){this.scene=t,this.group=new Mt,this.group.name="CyberYijian_Root",this.modelSlot=new Mt,this.modelSlot.name="CyberYijian_ModelSlot",this.group.add(this.modelSlot),this.scene&&this.scene.add(this.group),this.avatarState={position:[0,0,0],yaw:0,pitch:0,roll:0,mode:"space",swordSheathed:!1,wingsDeployed:!0,wingPaletteIdx:0,activeClip:"__auto__",clipPaused:!1,clipNormalizedTime:0},this.localUp=new z(0,1,0),this.headingDir=new z(0,0,1),this.loader=new z0,this.wingsSystem=new qm,this.isReady=!1,this.rootScale=zl,this.heroWrapper=null,this.heroRoot=null,this.mixer=null,this.actions={},this._currentClipName=null,this.rightHandBone=null,this.spine2Bone=null,this.leftFootBone=null,this.rightFootBone=null,this.leftToeBone=null,this.rightToeBone=null,this._soleMargin=.06,this.handSwordHolder=null,this.scabbardSwordHolder=null,this.wingpackHolder=null,this.wingpackRoot=null,this.binderNodes={},this.surfboardGroup=new Mt,this.surfboardGroup.name="CyberYijian_SurfboardSlot",this.surfboardGroup.visible=!1,this.group.add(this.surfboardGroup),this._thrusterRibbons=[],this._wingContrails=[],this._reentryPivot=new Mt,this._reentryPivot.name="CyberYijian_ReentryPivot",this.group.add(this._reentryPivot),this._reentryMesh=null,this._streakPivot=new Mt,this._streakPivot.name="CyberYijian_VelocityStreakPivot",this.group.add(this._streakPivot),this._velocityStreaks=null,this._streakPhase=0,this._energyCoreMats=[],this._flashMeshes=[],this._disposables=[],this.velocity=new z,this.isGrounded=!0,this.jumpCount=0,this._wasJumpPressed=!1,this._wingDeployAnim=1,this._surfBlend=0,this._surfboardOverride=null,this._photoOverride=null,this._swordTransition=null,this._pulseActive=!1,this._boostActive=!1,this._speedMs=0,this._lastAltitude=2600,this._inAtmosphere=!1,this._speedEffectNorm=0,this._pulseEffectNorm=0,this._reEntryIntensity=0,this._moveSpeedNorm=0,this._planetRadius=4200,this._atmoLimit=1450,this._spaceBlendEnd=1950,this._pulseMinAlt=1150,this._pulseCutoffAlt=980,this._reentryLimit=1520,this._orbitClimbTargetAlt=2600,this._pulseApproachScale=1,this._cruiseTargetPos=null,this._cruiseStandOff=2400,this._warpIntensity=0,this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this._cruiseTargetPos=null,this._wingsManualOverride=null,this._tmpVec=new z,this._tmpForward=new z,this._tmpRight=new z,this._tmpUp=new z,this._tmpSurfUp=new z,this._tmpTargetUp=new z,this._tmpMoveDir=new z,this._tmpVelTan=new z,this._desiredFlightVelocity=new z,this._tmpLeft=new z,this._tmpFootVec=new z,this._tmpLocalVel=new z,this._tmpQuat=new Ut,this._tmpTiltQuat=new Ut,this._tmpInvQuat=new Ut,this._tmpEuler=new uo(0,0,0,"YXZ"),this._tmpMat4=new zt,this._zForward=new z(0,0,1)}attachToScene(t){this.group.parent&&this.group.parent!==t&&this.group.parent.remove(this.group),this.scene=t||null,this.scene&&this.group.parent!==this.scene&&this.scene.add(this.group)}async init(){const[t,e,o,a]=await Promise.all([this.loader.loadAsync($m),this.loader.loadAsync(Xm),this.loader.loadAsync(Qm),this.loader.loadAsync(Km)]),i=t.scene,s=new Mt;s.name="Hero_Yijian_Wrapper",i.rotation.y=-Math.PI/2,s.add(i),s.updateMatrixWorld(!0);const r=new _o().setFromObject(s),c=Math.max(.01,r.max.y-r.min.y),l=zl/c;this.rootScale=l,i.scale.setScalar(l),s.updateMatrixWorld(!0);const u=new _o().setFromObject(s);i.position.y-=u.min.y,s.updateMatrixWorld(!0),i.traverse(P=>{P.isMesh&&(P.castShadow=!0,P.receiveShadow=!0,P.frustumCulled=!1,P.material&&(Array.isArray(P.material)?P.material:[P.material]).forEach(A=>{"roughness"in A&&(A.roughness=Math.max(A.roughness,.65)),"metalness"in A&&(A.metalness=Math.min(A.metalness,.12)),A.color&&A.color.multiplyScalar(1.16),"emissive"in A&&(A.map?(A.emissiveMap=A.map,A.emissive.setHex(16777215),A.emissiveIntensity=.22):(A.emissive.setHex(2631720),A.emissiveIntensity=.2)),A.needsUpdate=!0})),P.isBone&&(!this.rightHandBone&&/RightHand$/i.test(P.name)?this.rightHandBone=P:!this.spine2Bone&&/Spine2$/i.test(P.name)?this.spine2Bone=P:!this.leftFootBone&&/LeftFoot$/i.test(P.name)?this.leftFootBone=P:!this.rightFootBone&&/RightFoot$/i.test(P.name)?this.rightFootBone=P:!this.leftToeBone&&/LeftToe_End$/i.test(P.name)?this.leftToeBone=P:!this.rightToeBone&&/RightToe_End$/i.test(P.name)&&(this.rightToeBone=P))}),this.heroRoot=i,this.heroWrapper=s,this.modelSlot.add(s),this.mixer=new R0(i),this.actions={};for(const P of t.animations||[]){of.has(P.name)&&hf(P);const k=this.mixer.clipAction(P);k.setLoop(B0,1/0),this.actions[P.name]=k}this.actions.Idle&&(this.actions.Idle.play(),this.mixer.update(0),this._soleMargin=this._measureLowestFootInModelSlot(),(!Number.isFinite(this._soleMargin)||this._soleMargin<.01)&&(this._soleMargin=.06),this._currentClipName="Idle");const d=P=>{P.traverse(k=>{if(k.isMesh&&(k.castShadow=!0,k.receiveShadow=!0,k.frustumCulled=!1,k.material)){const R=(Array.isArray(k.material)?k.material:[k.material]).map(F=>{const I=F.clone();return/JadeCore/i.test(I.name||"")?(I.emissiveIntensity=2.4,this._energyCoreMats.push(I)):("metalness"in I&&(I.metalness=Math.min(I.metalness,.45)),"roughness"in I&&(I.roughness=Math.max(I.roughness,.26))),I.needsUpdate=!0,this._disposables.push(I),I});k.material=Array.isArray(k.material)?R:R[0]}})},m=e.scene;d(m),this.handSwordHolder=new Mt,this.handSwordHolder.name="Hand_CyberSword_Holder",this.handSwordHolder.position.set(.015,.048,.02),this.handSwordHolder.rotation.set(0,Math.PI*.5,0),this.handSwordHolder.scale.setScalar(1/this.rootScale*tn),this.handSwordHolder.add(m),this.rightHandBone?this.rightHandBone.add(this.handSwordHolder):this.modelSlot.add(this.handSwordHolder);const p=this._createFlashMesh(.45);p.position.set(0,0,.4),this.handSwordHolder.add(p),this._flashMeshes.push(p);const h=o.scene;d(h),this.wingpackRoot=h,this.wingpackHolder=new Mt,this.wingpackHolder.name="Wingpack_Holder",this.wingpackHolder.position.set(-.135,.035,0),this.wingpackHolder.rotation.set(0,Math.PI*.5,0),this.wingpackHolder.scale.setScalar(1/this.rootScale*1.12),this.wingpackHolder.add(h),this.spine2Bone?this.spine2Bone.add(this.wingpackHolder):this.modelSlot.add(this.wingpackHolder);let f=null;h.traverse(P=>{Bl.includes(P.name)&&(this.binderNodes[P.name]=P),P.name==="WingPod_Core"&&(f=P)});const v=m.clone(!0);d(v),this.scabbardSwordHolder=new Mt,this.scabbardSwordHolder.name="Scabbard_CyberSword_Holder",this.scabbardSwordHolder.position.set(0,.16,-.085),this.scabbardSwordHolder.rotation.set(Math.PI*.5,0,0),this.scabbardSwordHolder.scale.setScalar(tn/1.12),this.scabbardSwordHolder.add(v),this.scabbardSwordHolder.visible=this.avatarState.swordSheathed,this.handSwordHolder.visible=!this.avatarState.swordSheathed;const g=this._createFlashMesh(.55);g.position.set(0,0,.35),this.scabbardSwordHolder.add(g),this._flashMeshes.push(g),f?f.add(this.scabbardSwordHolder):h.add(this.scabbardSwordHolder),this.wingsSystem.attachToWingpack(h,this.binderNodes),this.wingsSystem.setPalette(this.avatarState.wingPaletteIdx);const _=a.scene;d(_),this.surfboardGroup.add(_);const x=this.wingsSystem.getPalette(),S=Fl(11,.135,28);this._disposables.push(S);for(const P of[-.155,.155]){const k=this._createRibbonMaterial(x),A=new Pt(S,k);A.position.set(P,-.065,-1.35),A.frustumCulled=!1,A.renderOrder=10,A.layers.set(1),this.surfboardGroup.add(A),this._thrusterRibbons.push(A)}const b=Fl(14,.1,28);this._disposables.push(b);for(const P of[-1.25,1.25]){const k=this._createRibbonMaterial({coreHex:15532031,midHex:2283775}),A=new Pt(b,k);A.position.set(P,1.24,-.45),A.frustumCulled=!1,A.renderOrder=10,A.layers.set(1),A.visible=!1,this.group.add(A),this._wingContrails.push(A)}const M=ff(),y=new It({uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:lf,fragmentShader:cf,transparent:!0,blending:Dt,depthWrite:!1,side:Tt,toneMapped:!1});this._reentryMesh=new Pt(M,y),this._reentryMesh.name="CyberYijian_ReentryHeatCone",this._reentryMesh.visible=!1,this._reentryMesh.frustumCulled=!1,this._reentryMesh.renderOrder=14,this._reentryMesh.layers.set(1),this._reentryPivot.add(this._reentryMesh),this._disposables.push(M,y);const w=pf(),C=new It({uniforms:{uStreamPhase:{value:0},uIntensity:{value:0},uWarpStretch:{value:0},uCoreColor:{value:new ot(x.coreHex)},uMidColor:{value:new ot(x.midHex)}},vertexShader:uf,fragmentShader:df,transparent:!0,blending:Dt,depthWrite:!1,toneMapped:!1});return this._velocityStreaks=new oc(w,C),this._velocityStreaks.name="CyberYijian_VelocityStreaks",this._velocityStreaks.visible=!1,this._velocityStreaks.frustumCulled=!1,this._velocityStreaks.renderOrder=14,this._velocityStreaks.layers.set(1),this._streakPivot.add(this._velocityStreaks),this._disposables.push(w,C),this._syncPaletteToEquipment(x),this._wingDeployAnim=this.avatarState.wingsDeployed?1:0,this._applyBinderHinges(this._wingDeployAnim),this._applySwordWristOverride(),this._applyGroupOrientation(),this.isReady=!0,this}_createRibbonMaterial(t){const e=new It({uniforms:{uTime:{value:0},uSpeed:{value:.2},uStretch:{value:1},uOpacity:{value:.9},uCoreColor:{value:new ot(t.coreHex)},uMidColor:{value:new ot(t.midHex)}},vertexShader:af,fragmentShader:sf,transparent:!0,blending:Dt,depthWrite:!1,side:Tt,toneMapped:!1});return this._disposables.push(e),e}_createFlashMesh(t=.45){const e=new mo(t,t),o=this.wingsSystem.getPalette(),a=new It({uniforms:{uProgress:{value:0},uColor:{value:new ot(o.midHex)}},vertexShader:nf,fragmentShader:rf,transparent:!0,blending:Dt,depthWrite:!1,side:Tt,toneMapped:!1}),i=new Pt(e,a);return i.visible=!1,i.frustumCulled=!1,i.renderOrder=15,i.layers.set(1),this._disposables.push(e,a),i}_measureLowestFootInModelSlot(){this.group.updateMatrixWorld(!0),this.modelSlot.updateMatrixWorld(!0);const t=new zt().copy(this.modelSlot.matrixWorld).invert(),e=[this.leftFootBone,this.rightFootBone,this.leftToeBone,this.rightToeBone];let o=1/0;for(const a of e)a&&(a.getWorldPosition(this._tmpFootVec),this._tmpFootVec.applyMatrix4(t),this._tmpFootVec.y<o&&(o=this._tmpFootVec.y));return o}_syncPaletteToEquipment(t){if(t){for(const e of this._energyCoreMats)e.color&&e.color.setHex(t.midHex),e.emissive&&e.emissive.setHex(t.midHex);for(const e of this._thrusterRibbons)e.material.uniforms.uCoreColor.value.setHex(t.coreHex),e.material.uniforms.uMidColor.value.setHex(t.midHex);for(const e of this._flashMeshes)e.material.uniforms.uColor.value.setHex(t.midHex);this._velocityStreaks&&(this._velocityStreaks.material.uniforms.uCoreColor.value.setHex(t.coreHex),this._velocityStreaks.material.uniforms.uMidColor.value.setHex(t.midHex))}}toggleSwordSheathe(t=void 0){const e=typeof t=="boolean"?t:!this.avatarState.swordSheathed;return e===this.avatarState.swordSheathed&&!this._swordTransition?this.avatarState.swordSheathed:(this.avatarState.swordSheathed=e,this._swordTransition={elapsed:0,duration:tf,targetSheathed:e,swapped:!1},this.avatarState.swordSheathed)}toggleWings(t=void 0,e=!1){return t===void 0?(this.avatarState.wingsDeployed=!this.avatarState.wingsDeployed,this._wingsManualOverride=this.avatarState.wingsDeployed):typeof t=="boolean"&&(e?this._wingsManualOverride===null&&(this.avatarState.wingsDeployed=t):(this._wingsManualOverride=t,this.avatarState.wingsDeployed=t)),this.avatarState.wingsDeployed}stowWings(t=!1){var e;t&&(this._wingsManualOverride=!1),this.avatarState.wingsDeployed=!1,this._wingDeployAnim=0,this._applyBinderHinges(0),(e=this.wingsSystem)==null||e.update(0,0,0,0,0,0)}setPlanetScale(t,e,o=!0){const a=Math.max(1500,Number(t)||4200),i=Number(e)||Math.round(a*.35);this._planetRadius=a,this._atmoLimit=o?Math.max(850,Math.round(i)):Math.max(650,Math.round(a*.25)),this._spaceBlendEnd=Math.round(this._atmoLimit*1.35),this._pulseMinAlt=Math.round(this._atmoLimit*.8),this._pulseCutoffAlt=Math.round(this._atmoLimit*.68),this._reentryLimit=o?Math.round(this._atmoLimit*1.04):0,this._orbitClimbTargetAlt=Math.round(Math.max(1150,a*.62))}setPulseApproachScale(t){this._pulseApproachScale=$.clamp(Number(t)||1,.06,1)}engageInterplanetaryCruise(t,e=2400){t&&(this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this._pulseActive=!0,this._cruiseTargetPos=t.clone(),this._cruiseStandOff=Math.max(1100,Number(e)||2400),this.isGrounded=!1,this.avatarState.mode!=="warp"&&(this.avatarState.mode="space"),this._wingsManualOverride=null,this.toggleWings(!0,!0))}shiftCoordinateOrigin(t){t&&(this.group.position.sub(t),this._cruiseTargetPos&&this._cruiseTargetPos.sub(t),this._autoDiveTarget&&this._autoDiveTarget!=="surface_below"&&typeof this._autoDiveTarget.sub=="function"&&this._autoDiveTarget.sub(t),this.avatarState.position[0]=this.group.position.x,this.avatarState.position[1]=this.group.position.y,this.avatarState.position[2]=this.group.position.z)}toggleSurfMode(t=void 0){const e=this.avatarState.mode==="surf"||this.avatarState.mode==="space";return(typeof t=="boolean"?t:!e)?this.setMode(this._lastAltitude<this._atmoLimit?"surf":"space"):this.setMode("walk"),this.avatarState.mode==="surf"||this.avatarState.mode==="space"}togglePulseDrive(t=void 0){return(typeof t=="boolean"?t:!this._pulseActive)?(this._lastAltitude>this._pulseMinAlt?(this._pulseActive=!0,this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this.avatarState.mode!=="warp"&&(this.avatarState.mode="space")):this._pulseActive=!1,this._pulseActive):(this._pulseActive=!1,this._cruiseTargetPos=null,!1)}engageAutoDive(t=null,e=null){this._orbitalClimbActive=!1,this._pulseActive=!1,this._cruiseTargetPos=null,this._autoDiveTarget=t?t.clone():"surface_below",this._autoDivePreferredHeading=e&&e.lengthSq()>1e-6?e.clone().normalize():null,this.avatarState.mode==="walk"&&this.setMode("surf")}engageOrbitalClimb(){this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._cruiseTargetPos=null,this._orbitalClimbActive=!0,this.isGrounded=!1,this.avatarState.mode==="walk"&&this.setMode("surf")}cycleWingPalette(){this.avatarState.wingPaletteIdx=(this.avatarState.wingPaletteIdx+1)%Aa.length;const t=this.wingsSystem.setPalette(this.avatarState.wingPaletteIdx);return this._syncPaletteToEquipment(t),t}setMode(t){t!=="orbit"&&t!=="warp"&&t!=="walk"&&t!=="surf"&&t!=="space"||(this.avatarState.mode=t,t==="walk"&&(this.avatarState.pitch=0,this.avatarState.roll=0,this._pulseActive=!1,this._boostActive=!1,this._wingsManualOverride=null,this.toggleWings(!1,!0)),(t==="orbit"||t==="warp")&&(this.isGrounded=!1,this.jumpCount=0,t==="warp"&&(this._pulseActive=!1)))}placeAtTransform(t,e=null,o=null,a=void 0){if(t&&this.group.position.copy(t),e&&e.lengthSq()>1e-6?this.localUp.copy(e).normalize():this.localUp.set(0,1,0),o&&o.lengthSq()>1e-6?this.headingDir.copy(o):this.headingDir.set(0,0,1),this.headingDir.addScaledVector(this.localUp,-this.headingDir.dot(this.localUp)),this.headingDir.lengthSq()<1e-6&&(this.headingDir.set(1,0,0).cross(this.localUp),this.headingDir.lengthSq()<1e-6&&this.headingDir.set(0,0,1).cross(this.localUp)),this.headingDir.normalize(),this.velocity.set(0,0,0),this._speedMs=0,this._moveSpeedNorm=0,this._speedEffectNorm=0,this._pulseEffectNorm=0,this._reEntryIntensity=0,this._pulseActive=!1,this._boostActive=!1,this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this._cruiseTargetPos=null,this._wingsManualOverride=null,a){this.setMode(a);const i=a==="space"||a==="warp";this.toggleWings(i,!0),this._wingDeployAnim=this.avatarState.wingsDeployed?1:0,this._surfBlend=this._isSurfboardActive()?1:0}this.avatarState.pitch=0,this.avatarState.roll=0,this.avatarState.yaw=this._computeYawFromHeading(),this._applyGroupOrientation(),this.avatarState.position[0]=this.group.position.x,this.avatarState.position[1]=this.group.position.y,this.avatarState.position[2]=this.group.position.z}getFlightTelemetry(){return{mode:this.avatarState.mode,speedMs:this._speedMs,altitudeM:this._lastAltitude,inAtmosphere:this._inAtmosphere,pulseActive:this._pulseActive,cruiseActive:!!this._cruiseTargetPos,boostActive:this._boostActive,speedEffectNorm:this._speedEffectNorm,pulseEffectNorm:this._pulseEffectNorm,reEntryIntensity:this._reEntryIntensity,atmoLimit:this._atmoLimit,pulseMinAlt:this._pulseMinAlt,localUp:this.localUp.clone()}}setPhotoPose(t,e=0,o=!1){var r;const a=t||"__auto__",i=$.clamp(Number(e)||0,0,1),s=!!o;if(this.avatarState.activeClip=a,this.avatarState.clipNormalizedTime=i,this.avatarState.clipPaused=s,this._photoOverride={clipId:a,normalizedTime:i,paused:s},this.isReady&&this.mixer){const c=this._resolveClipName();this._playClip(c,s?0:.14);const l=this.actions[c];if(l){const u=((r=l.getClip())==null?void 0:r.duration)||1;s?(l.paused=!1,l.time=i*u,this.mixer.update(0),l.paused=!0):l.paused=!1}this._applySwordWristOverride(),this._updateSurfboardAlignment(0,0,this._surfBlend)}}clearPhotoPose(){this._photoOverride=null,this.avatarState.activeClip="__auto__",this.avatarState.clipPaused=!1,this.avatarState.clipNormalizedTime=0;for(const t of Object.values(this.actions))t&&(t.paused=!1)}setSurfboardOverride(t){this._surfboardOverride=t==null?null:!!t}setYaw(t){const e=Number.isFinite(t)?t:0;this.avatarState.yaw=e,this._buildTangentRef(this.localUp,this._tmpVec),this._tmpQuat.setFromAxisAngle(this.localUp,e),this.headingDir.copy(this._tmpVec).applyQuaternion(this._tmpQuat).normalize(),this._applyGroupOrientation()}_computeYawFromHeading(){if(this._buildTangentRef(this.localUp,this._tmpVec),this._tmpForward.copy(this.headingDir).addScaledVector(this.localUp,-this.headingDir.dot(this.localUp)),this._tmpForward.lengthSq()<1e-6)return 0;this._tmpForward.normalize();const t=$.clamp(this._tmpVec.dot(this._tmpForward),-1,1),e=Math.acos(t);this._tmpLeft.crossVectors(this._tmpVec,this._tmpForward);const o=this._tmpLeft.dot(this.localUp)>=0?1:-1;return e*o}_buildTangentRef(t,e){return e.set(0,0,1),e.addScaledVector(t,-e.dot(t)),e.lengthSq()<1e-4&&(e.set(1,0,0),e.addScaledVector(t,-e.dot(t))),e.normalize(),e}_applyGroupOrientation(){const t=this._tmpUp.copy(this.localUp).normalize(),e=this._tmpForward.copy(this.headingDir);e.addScaledVector(t,-e.dot(t)),e.lengthSq()<1e-6?this._buildTangentRef(t,e):e.normalize(),this.headingDir.copy(e);const o=this._tmpLeft.crossVectors(t,e).normalize();this._tmpMat4.makeBasis(o,t,e),this._tmpQuat.setFromRotationMatrix(this._tmpMat4),this._tmpEuler.set(this.avatarState.pitch,0,this.avatarState.roll,"YXZ"),this._tmpTiltQuat.setFromEuler(this._tmpEuler),this.group.quaternion.copy(this._tmpQuat).multiply(this._tmpTiltQuat)}_alignLocalUp(t,e){if(!t||t.lengthSq()<1e-6)return;this._tmpQuat.setFromUnitVectors(this.localUp,t);const o=$.clamp(this.localUp.dot(t),-1,1);if(Math.acos(o)<1e-5)return;const i=Math.min(1,e);this._tmpTiltQuat.identity().slerp(this._tmpQuat,i),this.localUp.applyQuaternion(this._tmpTiltQuat).normalize(),this.headingDir.applyQuaternion(this._tmpTiltQuat),this.headingDir.addScaledVector(this.localUp,-this.headingDir.dot(this.localUp)),this.headingDir.lengthSq()<1e-6?this._buildTangentRef(this.localUp,this.headingDir):this.headingDir.normalize()}_rotateHeadingToward(t,e){if(!t||t.lengthSq()<1e-6||(this._tmpVec.copy(t).addScaledVector(this.localUp,-t.dot(this.localUp)),this._tmpVec.lengthSq()<1e-5))return 0;this._tmpVec.normalize();const o=$.clamp(this.headingDir.dot(this._tmpVec),-1,1);let a=Math.acos(o);if(a<1e-4)return 0;this._tmpLeft.crossVectors(this.headingDir,this._tmpVec);const i=this._tmpLeft.dot(this.localUp)>=0?1:-1,s=a*i;return this._tmpQuat.setFromAxisAngle(this.localUp,s*Math.min(1,e)),this.headingDir.applyQuaternion(this._tmpQuat).normalize(),s}_resolveClipName(){if(this.avatarState.activeClip&&this.avatarState.activeClip!=="__auto__"&&this.actions[this.avatarState.activeClip])return this.avatarState.activeClip;const t=this.avatarState.mode,e=this._isSurfboardActive();return t==="surf"||t==="space"||t==="warp"||e?this.actions.Skill_Shenzizai_Surf?"Skill_Shenzizai_Surf":"Idle":t==="orbit"?this._moveSpeedNorm>.25?this.actions.Skill_Shenzizai_Surf?"Skill_Shenzizai_Surf":"Run":"Idle":this._moveSpeedNorm<.08?"Idle":this._moveSpeedNorm<.58?this.actions.Walk?"Walk":"Run":this.actions.Run?"Run":"Idle"}_playClip(t,e=.18){if(!this.actions[t])return;if(this._currentClipName===t){const i=this.actions[t];i.isRunning()||i.play();return}const o=this._currentClipName?this.actions[this._currentClipName]:null,a=this.actions[t];if(a.reset(),a.enabled=!0,a.setEffectiveTimeScale(1),a.setEffectiveWeight(1),a.play(),o&&o!==a&&e>.001){const i="Skill_Yougui_Slash";a.crossFadeFrom(o,e,t!==i&&this._currentClipName!==i)}else o&&o!==a&&o.stop();this._currentClipName=t}_applySwordWristOverride(){if(!this.rightHandBone||this.avatarState.swordSheathed)return;let t=0;for(const e of["Idle","Run","Walk"]){const o=this.actions[e];o&&o.isRunning()&&(t+=o.getEffectiveWeight())}t=$.clamp(t,0,1),t>=.999?this.rightHandBone.quaternion.copy(Rl):t>.001&&this.rightHandBone.quaternion.slerp(Rl,t)}_applyBinderHinges(t){const e=$.clamp(t,0,1),o=e*e*(3-2*e);for(const a of Bl){const i=this.binderNodes[a],s=ef[a];if(!i||!s)continue;const r=$.lerp(s.folded[0],s.deployed[0],o),c=$.lerp(s.folded[1],s.deployed[1],o),l=$.lerp(s.folded[2],s.deployed[2],o);i.rotation.set(r,c,l)}}_updateSwordTransition(t){const e=this._swordTransition;if(!e||!this.handSwordHolder||!this.scabbardSwordHolder)return;e.elapsed+=t;const o=$.clamp(e.elapsed/e.duration,0,1),a=1/this.rootScale*tn,i=tn/1.12;if(o<.5){const s=o*2,r=$.lerp(1,.06,s*s);e.targetSheathed?this.handSwordHolder.scale.setScalar(a*r):this.scabbardSwordHolder.scale.setScalar(i*r)}else{e.swapped||(e.swapped=!0,this.handSwordHolder.visible=!e.targetSheathed,this.scabbardSwordHolder.visible=e.targetSheathed);const s=(o-.5)*2,r=1-Math.pow(1-s,3),c=$.lerp(.06,1,r);e.targetSheathed?this.scabbardSwordHolder.scale.setScalar(i*c):this.handSwordHolder.scale.setScalar(a*c)}for(const s of this._flashMeshes)s.visible=o>.01&&o<.99,s.material.uniforms.uProgress.value=o;if(o>=1){this.handSwordHolder.visible=!e.targetSheathed,this.scabbardSwordHolder.visible=e.targetSheathed,this.handSwordHolder.scale.setScalar(a),this.scabbardSwordHolder.scale.setScalar(i);for(const s of this._flashMeshes)s.visible=!1;this._swordTransition=null}}_isSurfboardActive(){return this._surfboardOverride!==null?this._surfboardOverride:this.avatarState.mode==="surf"||this.avatarState.mode==="space"||this.avatarState.mode==="warp"}_updateSurfboardAlignment(t,e,o){const a=o>.02;if(this.surfboardGroup.visible=a,!a){this.modelSlot.position.y=$.lerp(this.modelSlot.position.y,0,Math.min(1,t*14));for(const l of this._thrusterRibbons)l.visible=!1;return}const i=$.clamp(o,.05,1);this.surfboardGroup.scale.setScalar(i);const s=this._measureLowestFootInModelSlot();if(Number.isFinite(s)){const l=s-this._soleMargin,u=$.clamp(Jm-l,-.35,.45);this.modelSlot.position.y=u}const r=$.clamp(this._moveSpeedNorm+this._warpIntensity,0,1.5),c=.72+.65*this._speedEffectNorm+.55*this._warpIntensity;for(const l of this._thrusterRibbons)l.visible=!0,l.material.uniforms.uTime.value=e,l.material.uniforms.uSpeed.value=r,l.material.uniforms.uStretch.value=c,l.material.uniforms.uOpacity.value=(.65+.35*Math.min(1,r))*i}_updateHighSpeedVFX(t,e){const o=this.avatarState.mode==="walk"?0:$.clamp(Math.max((this._speedMs-80)/220,this._boostActive?.85:0,this._pulseActive?1:0,this._warpIntensity),0,1),a=.65+.95*this._speedEffectNorm+.55*this._warpIntensity;for(const i of this._wingContrails)i.visible=o>.02,i.visible&&(i.material.uniforms.uTime.value=e,i.material.uniforms.uSpeed.value=$.clamp(this._moveSpeedNorm+this._warpIntensity,0,1.5),i.material.uniforms.uStretch.value=a,i.material.uniforms.uOpacity.value=o*.88);if(this.velocity.lengthSq()>4&&this.avatarState.mode!=="warp"?(this._tmpInvQuat.copy(this.group.quaternion).invert(),this._tmpLocalVel.copy(this.velocity).applyQuaternion(this._tmpInvQuat).normalize()):this._tmpLocalVel.set(0,0,1),this._reentryMesh&&(this._reentryMesh.visible=this._reEntryIntensity>.01,this._reentryMesh.visible&&(this._reentryPivot.quaternion.setFromUnitVectors(this._zForward,this._tmpLocalVel),this._reentryMesh.material.uniforms.uTime.value=e,this._reentryMesh.material.uniforms.uIntensity.value=this._reEntryIntensity)),this._velocityStreaks){const i=$.clamp(Math.max(this._pulseEffectNorm,this._warpIntensity),0,1),s=$.clamp(this._speedEffectNorm*.22,0,.2),r=i*.48,c=Math.max(s,r);this._velocityStreaks.visible=c>.015,this._velocityStreaks.visible&&(this._streakPhase+=t*(.9+1.8*this._speedEffectNorm+4.8*i),this._streakPivot.quaternion.setFromUnitVectors(this._zForward,this._tmpLocalVel),this._velocityStreaks.material.uniforms.uStreamPhase.value=this._streakPhase,this._velocityStreaks.material.uniforms.uIntensity.value=c,this._velocityStreaks.material.uniforms.uWarpStretch.value=i)}}_updateSharedVisuals(t,e){var c,l;const o=Math.max(0,Math.min(.1,Number(t)||0)),a=Number.isFinite(e)?e:0,i=this.avatarState.wingsDeployed?1:0;this._wingDeployAnim=$.lerp(this._wingDeployAnim,i,Math.min(1,o*7.5)),Math.abs(this._wingDeployAnim-i)<.002&&(this._wingDeployAnim=i),this._applyBinderHinges(this._wingDeployAnim);const s=this._isSurfboardActive()?1:0;if(this._surfBlend=$.lerp(this._surfBlend,s,Math.min(1,o*10)),Math.abs(this._surfBlend-s)<.002&&(this._surfBlend=s),this._updateSwordTransition(o),this.isReady&&this.mixer){const u=this._resolveClipName(),d=!!this.avatarState.clipPaused;this._playClip(u,d?0:.18);const m=this.actions[u];if(m)if(d){const p=((c=m.getClip())==null?void 0:c.duration)||1;m.paused=!1,m.time=$.clamp(this.avatarState.clipNormalizedTime,0,1)*p,this.mixer.update(0),m.paused=!0}else{m.paused=!1,this.mixer.update(o);const p=((l=m.getClip())==null?void 0:l.duration)||1;this.avatarState.clipNormalizedTime=m.time%p/p}else this.mixer.update(o);this._applySwordWristOverride(),this._updateSurfboardAlignment(o,a,this._surfBlend)}const r=this._pulseActive?1:this._boostActive?$.clamp((this._speedMs-140)/340,.45,1):0;this.wingsSystem.update(o,a,this._wingDeployAnim,this._warpIntensity,this._moveSpeedNorm,r),this._updateHighSpeedVFX(o,a),this.avatarState.position[0]=this.group.position.x,this.avatarState.position[1]=this.group.position.y,this.avatarState.position[2]=this.group.position.z}updateSeamlessMovement(t,e,o,a,i=null,s=!1){const r=Math.max(0,Math.min(.05,Number(t)||0)),c=Number.isFinite(e)?e:0,l=mf(o),u=!!this._photoOverride,d=this.group.position.length(),m=typeof i=="function"?i(this.group.position,d):null,p=m!=null&&m.upNormal?this._tmpSurfUp.copy(m.upNormal).normalize():this._tmpSurfUp.set(0,1,0);let h=Number.isFinite(m==null?void 0:m.altitude)?m.altitude:Math.max(0,this.group.position.y);if(this._lastAltitude=h,this._inAtmosphere=this._reentryLimit>0&&h<this._reentryLimit,u){this._applyGroupOrientation(),this._updateSharedVisuals(t,c);return}if(s){this.avatarState.mode="warp",this._pulseActive=!1,this._cruiseTargetPos=null,this._boostActive=!1,this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this._wingsManualOverride=null,this.toggleWings(!0,!0),this._warpIntensity=$.lerp(this._warpIntensity,1,Math.min(1,r*5)),this._speedMs=$.lerp(this._speedMs,11e4,Math.min(1,r*4)),this._speedEffectNorm=$.lerp(this._speedEffectNorm,1,Math.min(1,r*6)),this._pulseEffectNorm=$.lerp(this._pulseEffectNorm,1,Math.min(1,r*6)),this._reEntryIntensity=$.lerp(this._reEntryIntensity,0,Math.min(1,r*10)),this._moveSpeedNorm=1.4,this.avatarState.pitch=$.lerp(this.avatarState.pitch,.28,Math.min(1,r*6)),this.avatarState.roll=$.lerp(this.avatarState.roll,Math.sin(c*2.4)*.08,Math.min(1,r*6)),this._applyGroupOrientation(),this._updateSharedVisuals(t,c);return}if(this._warpIntensity=$.lerp(this._warpIntensity,0,Math.min(1,r*6)),r>0){const f=(a==null?void 0:a.quaternion)||this._tmpQuat.identity();this._tmpForward.set(0,0,-1).applyQuaternion(f).normalize(),this._tmpRight.set(1,0,0).applyQuaternion(f).normalize(),this._tmpUp.set(0,1,0).applyQuaternion(f).normalize();const v=l.forward!==0||l.right!==0||l.up||l.down;v&&(this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this._cruiseTargetPos&&(this._cruiseTargetPos=null,this._pulseActive=!1)),h>=this._atmoLimit?(this.avatarState.mode==="surf"||this.avatarState.mode==="walk"||this.avatarState.mode==="orbit"||this.avatarState.mode==="warp")&&(this.avatarState.mode="space"):((this.avatarState.mode==="space"||this.avatarState.mode==="orbit"||this.avatarState.mode==="warp")&&(this.avatarState.mode="surf"),h<this._pulseCutoffAlt&&this._pulseActive&&!this._cruiseTargetPos&&(this._pulseActive=!1));const g=$.smoothstep(h,this._atmoLimit,this._spaceBlendEnd);this._tmpTargetUp.copy(p).lerp(this._tmpUp,g).normalize();const _=this.avatarState.mode==="walk"?r*14:r*((1-g)*8+g*3.5);this._alignLocalUp(this._tmpTargetUp,_);const x=this.avatarState.mode;if(x==="walk"){this._boostActive=l.sprint&&(l.forward!==0||l.right!==0),this._pulseActive=!1;const y=l.sprint?16:9,w=this._tmpMoveDir.copy(this._tmpForward).addScaledVector(this.localUp,-this._tmpForward.dot(this.localUp));w.lengthSq()<1e-4&&w.copy(this._tmpUp).addScaledVector(this.localUp,-this._tmpUp.dot(this.localUp)),w.normalize();const C=this._tmpLeft.crossVectors(w,this.localUp).normalize();this._tmpVec.set(0,0,0),this._tmpVec.addScaledVector(w,l.forward),this._tmpVec.addScaledVector(C,l.right),this._tmpVec.lengthSq()>1e-5&&this._tmpVec.normalize().multiplyScalar(y);let P=this.velocity.dot(p);this._tmpVelTan.copy(this.velocity).addScaledVector(p,-P);const k=this.isGrounded?Math.min(1,r*12):Math.min(1,r*5);this._tmpVelTan.lerp(this._tmpVec,k),l.jump&&!this._wasJumpPressed&&(this.isGrounded?(P=10.5,this.isGrounded=!1,this.jumpCount=1):(this.setMode("surf"),P=Math.max(P,16),this._surfBlend=Math.max(this._surfBlend,.15))),this._wasJumpPressed=l.jump,P-=24*r,this.velocity.copy(this._tmpVelTan).addScaledVector(p,P),this.group.position.addScaledVector(this.velocity,r);const A=typeof i=="function"?i(this.group.position,this.group.position.length()):null,R=A!=null&&A.upNormal?this._tmpSurfUp.copy(A.upNormal).normalize():p,F=Number.isFinite(A==null?void 0:A.altitude)?A.altitude:this.group.position.y;if(h=F,this._lastAltitude=F,F<=0){this.group.position.addScaledVector(R,-F);const E=this.velocity.dot(R);E<0&&this.velocity.addScaledVector(R,-E),this.isGrounded=!0,this.jumpCount=0,h=0,this._lastAltitude=0}else this.isGrounded=F<=.14&&this.velocity.dot(R)<=.2;const I=this._tmpVelTan.length();this._speedMs=this.velocity.length(),this._moveSpeedNorm=$.clamp(I/16,0,1),I>.25&&this._rotateHeadingToward(this._tmpVelTan,r*11),this.avatarState.pitch=$.lerp(this.avatarState.pitch,0,Math.min(1,r*10)),this.avatarState.roll=$.lerp(this.avatarState.roll,0,Math.min(1,r*10))}else{this._wasJumpPressed=l.jump;const y=x==="space",w=this._desiredFlightVelocity.set(0,0,0);let C=y?5.5:7.5,P=y?3.2:4.2;if(this._autoDiveTarget){this._boostActive=!0,this._pulseActive=!1,this._autoDiveTarget==="surface_below"?w.copy(p).multiplyScalar(-1):(w.copy(this._autoDiveTarget).sub(this.group.position),w.lengthSq()<1e-4&&w.copy(p).multiplyScalar(-1)),w.normalize();let k=420;if(h>4800?k=1100:h>900?k=430:h>180?k=$.lerp(70,320,(h-180)/720):k=42,w.multiplyScalar(k),P=4.5,h<220&&this._autoDivePreferredHeading&&this._rotateHeadingToward(this._autoDivePreferredHeading,r*4.5),h<=58){this._autoDiveTarget=null,this._boostActive=!1,this._autoDivePreferredHeading&&(this._rotateHeadingToward(this._autoDivePreferredHeading,1),this._autoDivePreferredHeading=null);const A=this._tmpMoveDir.copy(this.headingDir).addScaledVector(p,-this.headingDir.dot(p));A.lengthSq()<1e-4?this._buildTangentRef(p,A):A.normalize(),this.velocity.copy(A).multiplyScalar(24),w.copy(this.velocity)}}else if(this._orbitalClimbActive){this._boostActive=!0,this._pulseActive=!1,w.copy(p).multiplyScalar(.92).addScaledVector(this.headingDir,.39).normalize();const k=h<this._atmoLimit?440:780;w.multiplyScalar(k),P=4,h>=this._orbitClimbTargetAlt&&(this._orbitalClimbActive=!1)}else if(this._cruiseTargetPos){this._boostActive=!0,this._pulseActive=!0,w.copy(this._cruiseTargetPos).sub(this.group.position);const k=w.length(),A=k-this._cruiseStandOff;if(A<=180)this._cruiseTargetPos=null,this._pulseActive=!1,this._boostActive=!1,this.velocity.multiplyScalar(.18),w.set(0,0,0),P=4.5;else{w.divideScalar(k||1);const R=$.clamp(A*.72,480,11e4);w.multiplyScalar(R),P=2.4,C=6}}else if(this._pulseActive){this._boostActive=!0,w.copy(this._tmpForward).multiplyScalar(l.forward<0?.5:1),w.addScaledVector(this._tmpRight,l.right*.55),l.up&&w.addScaledVector(this._tmpUp,.45),l.down&&w.addScaledVector(this._tmpUp,-.45),w.lengthSq()<1e-4&&w.copy(this._tmpForward);const k=Math.max(1600,11e4*this._pulseApproachScale);w.normalize().multiplyScalar(k),P=1.65,C=5}else{const k=l.sprint;this._boostActive=k;const A=k&&!v?1:l.forward;if(w.addScaledVector(this._tmpForward,A),w.addScaledVector(this._tmpRight,l.right),l.up&&w.addScaledVector(y?this._tmpUp:p,1),l.down&&w.addScaledVector(y?this._tmpUp:p,-1),w.lengthSq()>1e-4){w.normalize();let R;if(y)R=k?680:180,P=k?2.6:4.2;else{R=k?460:145;const F=this.velocity.length();!k&&F<28&&this.velocity.addScaledVector(w,Math.min(28,(28-F)*Math.min(1,r*8))),P=k?2.2:3.8}w.multiplyScalar(R)}else w.set(0,0,0),P=y?3:3.5}if(!y&&!this._autoDiveTarget&&!this._orbitalClimbActive){const k=this.velocity.length(),A=this._boostActive?500:190;if(k>A){const R=$.lerp(k,A,Math.min(1,r*2.5));this.velocity.multiplyScalar(R/k)}}if(this.velocity.lerp(w,Math.min(1,r*P)),this.group.position.addScaledVector(this.velocity,r),!y||h<this._atmoLimit*1.15){const k=typeof i=="function"?i(this.group.position,this.group.position.length()):null,A=k!=null&&k.upNormal?this._tmpSurfUp.copy(k.upNormal).normalize():p,R=Number.isFinite(k==null?void 0:k.altitude)?k.altitude:this.group.position.y;h=R,this._lastAltitude=R;const F=.45;if(R<F){this.group.position.addScaledVector(A,F-R);const I=this.velocity.dot(A);I<0&&this.velocity.addScaledVector(A,-I),h=F,this._lastAltitude=F}this.isGrounded=h<=F+.1}else this.isGrounded=!1;if(this._speedMs=this.velocity.length(),this._moveSpeedNorm=$.clamp(this._speedMs/145,0,1.5),this._speedMs>1.2){const k=this._rotateHeadingToward(this.velocity,r*C),A=$.clamp(this.velocity.dot(this.localUp)/this._speedMs,-.95,.95),R=$.clamp(-Math.asin(A)*.65,-.62,.62),F=$.clamp(-k*.55,-.45,.45);this.avatarState.pitch=$.lerp(this.avatarState.pitch,R,Math.min(1,r*6)),this.avatarState.roll=$.lerp(this.avatarState.roll,F,Math.min(1,r*6))}else this.avatarState.pitch=$.lerp(this.avatarState.pitch,Math.sin(c*1.4)*.03,Math.min(1,r*4)),this.avatarState.roll=$.lerp(this.avatarState.roll,0,Math.min(1,r*4))}let S=0;this._speedMs>110&&(this._speedMs<=480?S=$.smoothstep(this._speedMs,110,480)*.52:this._speedMs<=720?S=.52+$.smoothstep(this._speedMs,480,720)*.2:S=.72+$.smoothstep(this._speedMs,720,18e3)*.28),this._speedEffectNorm=$.lerp(this._speedEffectNorm,S,Math.min(1,r*6));const b=this._pulseActive?$.clamp(.35+$.smoothstep(this._speedMs,900,18e3)*.65,0,1):0;this._pulseEffectNorm=$.lerp(this._pulseEffectNorm,b,Math.min(1,r*3.8)),this._inAtmosphere=this._reentryLimit>0&&h<this._reentryLimit;let M=0;if(this._inAtmosphere&&this._speedMs>=245){const y=$.smoothstep(this._speedMs,245,430),w=1-$.smoothstep(h,this._reentryLimit*.82,this._reentryLimit);M=y*w}if(this._reEntryIntensity=$.lerp(this._reEntryIntensity,M,Math.min(1,r*7.5)),this._wingsManualOverride===null){const y=this.avatarState.mode==="walk"?!1:this.avatarState.mode==="warp"||this._pulseActive||this._boostActive||this._orbitalClimbActive||!!this._autoDiveTarget||this.avatarState.mode==="space"&&this._speedMs>28;this.toggleWings(y,!0)}this.avatarState.yaw=this._computeYawFromHeading()}this._applyGroupOrientation(),this._updateSharedVisuals(t,c)}updateSurfaceMovement(t,e,o,a=0,i=0,s=null){const c={quaternion:this._tmpQuat.setFromEuler(this._tmpEuler.set(i,a,0,"YXZ"))},l=u=>{const d=typeof s=="function"?s(u.x,u.z,u.y):0;return{groundRadius:d,altitude:u.y-d,upNormal:new z(0,1,0),isRingworld:!1}};this.updateSeamlessMovement(t,e,o,c,l,!1)}updateOrbitOrWarp(t,e,o,a,i=!1){const s={quaternion:a||new Ut},r=c=>({groundRadius:0,altitude:Math.max(6800,c.length()),upNormal:new z(0,1,0),isRingworld:!1});this.updateSeamlessMovement(t,e,o,s,r,i)}dispose(){var e;this.wingsSystem.dispose(),this.mixer&&(this.mixer.stopAllAction(),this.heroRoot&&this.mixer.uncacheRoot(this.heroRoot),this.mixer=null),(o=>{o&&o.traverse(a=>{var i,s,r,c;a.geometry&&((s=(i=a.geometry).dispose)==null||s.call(i)),a.material&&(Array.isArray(a.material)?a.material.forEach(l=>{var u;return(u=l==null?void 0:l.dispose)==null?void 0:u.call(l)}):(c=(r=a.material)==null?void 0:r.dispose)==null||c.call(r))})})(this.group);for(const o of this._disposables)(e=o==null?void 0:o.dispose)==null||e.call(o);this._disposables.length=0,this.group.parent&&this.group.parent.remove(this.group),this.actions={},this.binderNodes={},this._energyCoreMats=[],this._thrusterRibbons=[],this._wingContrails=[],this._flashMeshes=[],this._reentryMesh=null,this._velocityStreaks=null,this.isReady=!1}}const gf="cosmos_zen_album_v1",yf=1,ba="photos",Dl={free:null,"16:9":16/9,"21:9":21/9,"2.39:1":2.39,"9:16":9/16,"1:1":1},bf={none:0,cyber:1,dune:2,ink:3,mono:4};function lr(){return new Promise((n,t)=>{if(typeof indexedDB>"u"){t(new Error("IndexedDB unavailable"));return}const e=indexedDB.open(gf,yf);e.onupgradeneeded=()=>{const o=e.result;o.objectStoreNames.contains(ba)||o.createObjectStore(ba,{keyPath:"id"})},e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})}async function xf(n){const t=await lr();return new Promise((e,o)=>{const a=t.transaction(ba,"readwrite");a.objectStore(ba).put(n),a.oncomplete=()=>{t.close(),e()},a.onerror=()=>{t.close(),o(a.error)}})}async function _f(){const n=await lr();return new Promise((t,e)=>{const a=n.transaction(ba,"readonly").objectStore(ba).getAll();a.onsuccess=()=>{const i=Array.isArray(a.result)?a.result:[];i.sort((s,r)=>(r.timestamp||0)-(s.timestamp||0)),n.close(),t(i)},a.onerror=()=>{n.close(),e(a.error)}})}async function wf(n){const t=await lr();return new Promise((e,o)=>{const a=t.transaction(ba,"readwrite");a.objectStore(ba).delete(n),a.oncomplete=()=>{t.close(),e()},a.onerror=()=>{t.close(),o(a.error)}})}function ni(n,t){const e=document.createElement("a");e.href=n,e.download=t,document.body.appendChild(e),e.click(),document.body.removeChild(e)}function Mf(n){const t=new Date(n),e=o=>String(o).padStart(2,"0");return`${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())} ${e(t.getHours())}:${e(t.getMinutes())}`}class Sf{constructor({renderer:t,atmospherePipeline:e,scene:o,camera:a,worldClock:i,yijian:s,getCurrentPlanetSpec:r,getCurrentMode:c,getShaderTimeSec:l,onRequestWarpSeed:u,onShutter:d,onUiClick:m,isMobile:p,showToast:h}){this.renderer=t,this.atmospherePipeline=e,this.scene=o,this.camera=a,this.worldClock=i,this.yijian=s,this.getCurrentPlanetSpec=r,this.getCurrentMode=c,this.getShaderTimeSec=l,this.onRequestWarpSeed=u,this.onShutter=d,this.onUiClick=m,this.isMobile=!!p,this.showToast=h||(()=>{}),this._mobilePreview=null,this.active=!1,this.albumOpen=!1,this.savedCamPos=new z,this.savedCamQuat=new Ut,this.savedCamFov=64,this.savedBloomStrength=.18,this.savedVignette=.12,this.savedGradeMode=0,this.refUp=new z(0,1,0),this.basisQuat=new Ut,this.camYaw=0,this.camPitch=0,this.camRollDeg=0,this.fov=42,this.vignette=.35,this.bloomStrength=.28,this.aspect="free",this.grade="none",this.clipId="__auto__",this.frameNorm=0,this.framePaused=!1,this.heroYawDeg=0,this.surfboardOverride=null,this.sunAzDeg=0,this.sunElDeg=28,this.hazeMult=1,this._tmpEuler=new uo(0,0,0,"YXZ"),this._tmpQuat=new Ut,this._tmpMat4=new zt,this._tmpForward=new z,this._tmpRight=new z,this._tmpUp=new z,this._tmpHorizFwd=new z,this._tmpHorizRight=new z,this._tmpHorizBack=new z,this._tmpSun=new z,this._cacheDom(),this._populateClips(),this._bindEvents()}_cacheDom(){const t=e=>document.getElementById(e);this.dom={hudRoot:t("cosmos-hud"),drawer:t("photo-studio-drawer"),btnClosePhoto:t("btn-close-photo"),btnTogglePhoto:t("btn-toggle-photo"),letterTop:t("cinema-letterbox-top"),letterBottom:t("cinema-letterbox-bottom"),letterLeft:t("cinema-letterbox-left"),letterRight:t("cinema-letterbox-right"),vignetteEl:t("cinema-vignette"),shutterFlash:t("shutter-flash"),ctrlFov:t("ctrl-fov"),valFov:t("val-fov"),ctrlRoll:t("ctrl-roll"),valRoll:t("val-roll"),ctrlVig:t("ctrl-vig"),valVig:t("val-vig"),ctrlBloom:t("ctrl-bloom"),valBloom:t("val-bloom"),ctrlAspect:t("ctrl-aspect"),ctrlGrade:t("ctrl-grade"),ctrlClip:t("ctrl-clip"),ctrlFrame:t("ctrl-frame"),valFrame:t("val-frame"),btnFramePlay:t("btn-frame-play"),btnFrameFreeze:t("btn-frame-freeze"),ctrlYaw:t("ctrl-yaw"),valYaw:t("val-yaw"),btnSword:t("btn-photo-sword"),btnWings:t("btn-photo-wings"),btnBoard:t("btn-photo-board"),btnPalette:t("btn-photo-palette"),ctrlSunAz:t("ctrl-sun-az"),valSunAz:t("val-sun-az"),ctrlSunEl:t("ctrl-sun-el"),valSunEl:t("val-sun-el"),ctrlHaze:t("ctrl-haze"),valHaze:t("val-haze"),btnResetSun:t("btn-reset-sun"),ctrlWatermark:t("ctrl-watermark"),btnShutter:t("btn-shutter"),albumModal:t("album-modal"),albumGrid:t("album-grid"),btnCloseAlbum:t("btn-close-album")}}_populateClips(){const t=this.dom.ctrlClip;if(!t)return;t.innerHTML="";const e=Array.isArray(ai)&&ai.length>0?ai:[{id:"__auto__",labelZh:"自动 (随状态)"}];for(const o of e){const a=document.createElement("option");a.value=o.id,a.textContent=o.labelZh||o.id,t.appendChild(a)}}_bindEvents(){var e,o,a,i,s,r,c,l,u,d,m,p,h,f,v,g,_,x,S,b,M,y;const t=this.dom;(e=t.btnClosePhoto)==null||e.addEventListener("click",()=>this.exit()),(o=t.ctrlFov)==null||o.addEventListener("input",()=>{this.fov=$.clamp(parseFloat(t.ctrlFov.value),10,100),t.valFov&&(t.valFov.textContent=`${Math.round(this.fov)}°`),this.camera.fov=this.fov,this.camera.updateProjectionMatrix()}),(a=t.ctrlRoll)==null||a.addEventListener("input",()=>{this.camRollDeg=$.clamp(parseFloat(t.ctrlRoll.value),-45,45),t.valRoll&&(t.valRoll.textContent=`${Math.round(this.camRollDeg)}°`),this._applyCameraEuler()}),(i=t.ctrlVig)==null||i.addEventListener("input",()=>{const w=$.clamp(parseFloat(t.ctrlVig.value),0,90);this.vignette=w/100,t.valVig&&(t.valVig.textContent=`${Math.round(w)}%`),this._applyPostEffects()}),(s=t.ctrlBloom)==null||s.addEventListener("input",()=>{this.bloomStrength=$.clamp(parseFloat(t.ctrlBloom.value),0,1.8),t.valBloom&&(t.valBloom.textContent=this.bloomStrength.toFixed(2)),this._applyPostEffects()}),(r=t.ctrlAspect)==null||r.addEventListener("change",()=>{this.aspect=t.ctrlAspect.value,this.applyAspectBars()}),(c=t.ctrlGrade)==null||c.addEventListener("change",()=>{this.grade=t.ctrlGrade.value,this._applyPostEffects()}),(l=t.ctrlClip)==null||l.addEventListener("change",()=>{this.clipId=t.ctrlClip.value,this._applyPose()}),(u=t.ctrlFrame)==null||u.addEventListener("input",()=>{this.frameNorm=$.clamp(parseFloat(t.ctrlFrame.value),0,1),this.framePaused=!0,this._syncFrameButtons(),this._applyPose()}),(d=t.btnFramePlay)==null||d.addEventListener("click",()=>{this.framePaused=!1,this._syncFrameButtons(),this._applyPose()}),(m=t.btnFrameFreeze)==null||m.addEventListener("click",()=>{this.framePaused=!0,this._syncFrameButtons(),this._applyPose()}),(p=t.ctrlYaw)==null||p.addEventListener("input",()=>{var w,C;this.heroYawDeg=parseFloat(t.ctrlYaw.value),t.valYaw&&(t.valYaw.textContent=`${Math.round(this.heroYawDeg)}°`),(C=(w=this.yijian)==null?void 0:w.setYaw)==null||C.call(w,$.degToRad(this.heroYawDeg))}),(h=t.btnSword)==null||h.addEventListener("click",()=>{var w,C;(C=(w=this.yijian)==null?void 0:w.toggleSwordSheathe)==null||C.call(w),this._syncHeroToggles()}),(f=t.btnWings)==null||f.addEventListener("click",()=>{var w,C;(C=(w=this.yijian)==null?void 0:w.toggleWings)==null||C.call(w),this._syncHeroToggles()}),(v=t.btnBoard)==null||v.addEventListener("click",()=>{var P,k,A;const w=((P=this.getCurrentMode)==null?void 0:P.call(this))||"orbit",C=this.surfboardOverride!==null?this.surfboardOverride:w==="surf"||w==="space"||w==="orbit";this.surfboardOverride=!C,(A=(k=this.yijian)==null?void 0:k.setSurfboardOverride)==null||A.call(k,this.surfboardOverride),this._syncHeroToggles()}),(g=t.btnPalette)==null||g.addEventListener("click",()=>{var w,C;(C=(w=this.yijian)==null?void 0:w.cycleWingPalette)==null||C.call(w),this.showToast("已切换光翼能量配色")}),(_=t.ctrlSunAz)==null||_.addEventListener("input",()=>{this.sunAzDeg=parseFloat(t.ctrlSunAz.value),t.valSunAz&&(t.valSunAz.textContent=`${Math.round(this.sunAzDeg)}°`),this._applyCelestialOverrides()}),(x=t.ctrlSunEl)==null||x.addEventListener("input",()=>{this.sunElDeg=parseFloat(t.ctrlSunEl.value),t.valSunEl&&(t.valSunEl.textContent=`${Math.round(this.sunElDeg)}°`),this._applyCelestialOverrides()}),(S=t.ctrlHaze)==null||S.addEventListener("input",()=>{this.hazeMult=parseFloat(t.ctrlHaze.value),t.valHaze&&(t.valHaze.textContent=`${this.hazeMult.toFixed(2)}x`),this._applyCelestialOverrides()}),(b=t.btnResetSun)==null||b.addEventListener("click",()=>{var w,C;(C=(w=this.worldClock)==null?void 0:w.resetPhotoCelestialToLive)==null||C.call(w),this._syncSunFromLiveClock(),this.showToast("已恢复当前星球实时天体光影")}),(M=t.btnShutter)==null||M.addEventListener("click",()=>this.capturePhoto()),(y=t.btnCloseAlbum)==null||y.addEventListener("click",()=>this.closeAlbum()),this._onResize=()=>{this.active&&this.applyAspectBars()},window.addEventListener("resize",this._onResize)}_buildSphericalCameraBasis(){var o;const t=(o=this.yijian)==null?void 0:o.localUp;t&&t.lengthSq()>.5?this.refUp.copy(t).normalize():this.refUp.set(0,1,0),this._tmpForward.set(0,0,-1).applyQuaternion(this.camera.quaternion).normalize();const e=$.clamp(this._tmpForward.dot(this.refUp),-.99,.99);this.camPitch=$.clamp(Math.asin(e),-1.48,1.48),this._tmpHorizFwd.copy(this._tmpForward).addScaledVector(this.refUp,-this._tmpForward.dot(this.refUp)),this._tmpHorizFwd.lengthSq()<1e-6&&(this._tmpRight.set(1,0,0).applyQuaternion(this.camera.quaternion),this._tmpHorizFwd.crossVectors(this.refUp,this._tmpRight),this._tmpHorizFwd.lengthSq()<1e-6&&this._tmpHorizFwd.set(0,0,-1)),this._tmpHorizFwd.normalize(),this._tmpHorizRight.crossVectors(this._tmpHorizFwd,this.refUp),this._tmpHorizRight.lengthSq()<1e-6&&this._tmpHorizRight.set(1,0,0),this._tmpHorizRight.normalize(),this._tmpHorizBack.copy(this._tmpHorizFwd).negate(),this._tmpMat4.makeBasis(this._tmpHorizRight,this.refUp,this._tmpHorizBack),this.basisQuat.setFromRotationMatrix(this._tmpMat4),this.camYaw=0,this.camRollDeg=0}enter(){var s,r,c,l,u,d,m,p,h,f,v,g,_;if(this.active)return;this.active=!0,this.savedCamPos.copy(this.camera.position),this.savedCamQuat.copy(this.camera.quaternion),this.savedCamFov=this.camera.fov;const t=(s=this.atmospherePipeline)==null?void 0:s.bloomPass,e=(c=(r=this.atmospherePipeline)==null?void 0:r.gradeWarpPass)==null?void 0:c.uniforms;this.savedBloomStrength=typeof(t==null?void 0:t.strength)=="number"?t.strength:.18,this.savedVignette=typeof((l=e==null?void 0:e.uVignette)==null?void 0:l.value)=="number"?e.uVignette.value:.08,this.savedGradeMode=typeof((u=e==null?void 0:e.uGradeMode)==null?void 0:u.value)=="number"?e.uGradeMode.value:0,this._buildSphericalCameraBasis(),this.fov=$.clamp(Math.round(this.camera.fov),10,100),this.bloomStrength=$.clamp(Math.max(.24,this.savedBloomStrength),0,1.8),(m=(d=this.worldClock)==null?void 0:d.enterPhotoMode)==null||m.call(d),this._populateClips();const o=((p=this.yijian)==null?void 0:p.avatarState)||{};this.clipId=o.activeClip||"__auto__",this.frameNorm=Number(o.clipNormalizedTime||0),this.framePaused=!!o.clipPaused,this.surfboardOverride=null;const a=(f=(h=this.yijian)==null?void 0:h._computeYawFromHeading)==null?void 0:f.call(h);let i=$.radToDeg(Number.isFinite(a)?a:o.yaw||0);i=((i+180)%360+360)%360-180,this.heroYawDeg=Math.round(i),this._syncSunFromLiveClock(),this._syncAllUiControls(),this._applyPostEffects(),this.applyAspectBars(),(v=this.dom.hudRoot)==null||v.classList.add("photo-mode"),(g=this.dom.drawer)==null||g.classList.remove("hidden"),(_=this.dom.btnTogglePhoto)==null||_.classList.add("active"),this.showToast("进入旅拍导演台 · WASD/QE(沿局部天顶) 运镜 · Space 快门")}exit(){var t,e,o,a,i,s,r,c,l,u,d;this.active&&(this.active=!1,(e=(t=this.worldClock)==null?void 0:t.exitPhotoMode)==null||e.call(t),(a=(o=this.yijian)==null?void 0:o.clearPhotoPose)==null||a.call(o),(s=(i=this.yijian)==null?void 0:i.setSurfboardOverride)==null||s.call(i,null),this.surfboardOverride=null,this.camera.position.copy(this.savedCamPos),this.camera.quaternion.copy(this.savedCamQuat),this.camera.fov=this.savedCamFov,this.camera.updateProjectionMatrix(),this.aspect="free",this.grade="none",this.vignette=this.savedVignette,this.bloomStrength=this.savedBloomStrength,(c=(r=this.atmospherePipeline)==null?void 0:r.setPostParams)==null||c.call(r,{bloomStrength:this.savedBloomStrength,vignette:this.savedVignette,gradeMode:this.savedGradeMode}),this.applyAspectBars(),(l=this.dom.hudRoot)==null||l.classList.remove("photo-mode"),(u=this.dom.drawer)==null||u.classList.add("hidden"),(d=this.dom.btnTogglePhoto)==null||d.classList.remove("active"),this.showToast("已退出导演台并恢复实时星钟"))}toggle(){this.active?this.exit():this.enter()}isActive(){return this.active}_syncSunFromLiveClock(){var o,a,i;const t=(o=this.getCurrentPlanetSpec)==null?void 0:o.call(this);if(this.sunAzDeg=0,this.hazeMult=1,t&&((a=this.worldClock)!=null&&a.getSunDirection)){this.worldClock.getSunDirection(t,this._tmpSun);const s=(i=this.yijian)!=null&&i.localUp&&this.yijian.localUp.lengthSq()>.5?this.yijian.localUp:this.refUp,r=$.clamp(this._tmpSun.dot(s),-1,1),c=Math.asin(r);this.sunElDeg=Math.round($.clamp($.radToDeg(c),-12,82))}else this.sunElDeg=28;const e=this.dom;e.ctrlSunAz&&(e.ctrlSunAz.value=String(this.sunAzDeg)),e.valSunAz&&(e.valSunAz.textContent=`${this.sunAzDeg}°`),e.ctrlSunEl&&(e.ctrlSunEl.value=String(this.sunElDeg)),e.valSunEl&&(e.valSunEl.textContent=`${this.sunElDeg}°`),e.ctrlHaze&&(e.ctrlHaze.value=String(this.hazeMult)),e.valHaze&&(e.valHaze.textContent=`${this.hazeMult.toFixed(2)}x`)}_syncAllUiControls(){const t=this.dom;t.ctrlFov&&(t.ctrlFov.value=String(this.fov)),t.valFov&&(t.valFov.textContent=`${Math.round(this.fov)}°`),t.ctrlRoll&&(t.ctrlRoll.value=String(this.camRollDeg)),t.valRoll&&(t.valRoll.textContent=`${Math.round(this.camRollDeg)}°`),t.ctrlVig&&(t.ctrlVig.value=String(Math.round(this.vignette*100))),t.valVig&&(t.valVig.textContent=`${Math.round(this.vignette*100)}%`),t.ctrlBloom&&(t.ctrlBloom.value=String(this.bloomStrength)),t.valBloom&&(t.valBloom.textContent=this.bloomStrength.toFixed(2)),t.ctrlAspect&&(t.ctrlAspect.value=this.aspect),t.ctrlGrade&&(t.ctrlGrade.value=this.grade),t.ctrlClip&&(t.ctrlClip.value=this.clipId),t.ctrlFrame&&(t.ctrlFrame.value=String(this.frameNorm)),t.ctrlYaw&&(t.ctrlYaw.value=String(this.heroYawDeg)),t.valYaw&&(t.valYaw.textContent=`${this.heroYawDeg}°`),this._syncFrameButtons(),this._syncHeroToggles()}_syncFrameButtons(){var e,o,a,i;const t=this.dom;this.framePaused?((e=t.btnFramePlay)==null||e.classList.remove("active"),(o=t.btnFrameFreeze)==null||o.classList.add("active"),t.valFrame&&(t.valFrame.textContent=`${(this.frameNorm*100).toFixed(1)}%`)):((a=t.btnFramePlay)==null||a.classList.add("active"),(i=t.btnFrameFreeze)==null||i.classList.remove("active"),t.valFrame&&(t.valFrame.textContent="实时"))}_syncHeroToggles(){var o,a;const t=((o=this.yijian)==null?void 0:o.avatarState)||{},e=this.dom;if(e.btnSword&&(e.btnSword.classList.toggle("active",!!t.swordSheathed),e.btnSword.textContent=t.swordSheathed?"已收剑 [I]":"持剑在手 [I]"),e.btnWings&&e.btnWings.classList.toggle("active",!!t.wingsDeployed),e.btnBoard){const i=((a=this.getCurrentMode)==null?void 0:a.call(this))||"orbit",s=this.surfboardOverride!==null?this.surfboardOverride:i==="surf"||i==="space"||i==="orbit";e.btnBoard.classList.toggle("active",!!s)}}_applyPose(){var t,e;(e=(t=this.yijian)==null?void 0:t.setPhotoPose)==null||e.call(t,this.clipId,this.frameNorm,this.framePaused)}_applyCelestialOverrides(){var t,e;(e=(t=this.worldClock)==null?void 0:t.setPhotoOverrides)==null||e.call(t,{sunAzimuthOffsetDeg:this.sunAzDeg,sunElevationOverrideDeg:this.sunElDeg,hazeMultiplier:this.hazeMult})}_applyPostEffects(){var t,e;(e=(t=this.atmospherePipeline)==null?void 0:t.setPostParams)==null||e.call(t,{bloomStrength:this.bloomStrength,vignette:this.active?this.vignette:this.savedVignette,gradeMode:bf[this.grade]??0}),this.dom.vignetteEl&&(this.dom.vignetteEl.style.opacity="0")}applyAspectBars(){const t=this.dom,e=Dl[this.aspect]??null;let o=0,a=0;if(e&&window.innerHeight>0&&window.innerWidth>0){const i=window.innerWidth/window.innerHeight;i>e?a=Math.max(0,(window.innerWidth-window.innerHeight*e)*.5):i<e&&(o=Math.max(0,(window.innerHeight-window.innerWidth/e)*.5))}t.letterTop&&(t.letterTop.style.height=`${o}px`),t.letterBottom&&(t.letterBottom.style.height=`${o}px`),t.letterLeft&&(t.letterLeft.style.width=`${a}px`),t.letterRight&&(t.letterRight.style.width=`${a}px`)}_applyCameraEuler(){this._tmpEuler.set(this.camPitch,this.camYaw,$.degToRad(this.camRollDeg),"YXZ"),this._tmpQuat.setFromEuler(this._tmpEuler),this.camera.quaternion.copy(this.basisQuat).multiply(this._tmpQuat)}update(t,e){var d,m,p,h;if(!this.active)return;const o=Math.min(t,.05),a=((m=(d=this.yijian)==null?void 0:d.getFlightTelemetry)==null?void 0:m.call(d))||{},i=Number.isFinite(a.altitudeM)?a.altitudeM:0,s=i>4200||(((p=this.getCurrentMode)==null?void 0:p.call(this))||"")==="orbit";if((h=this.yijian)!=null&&h.localUp&&this.yijian.localUp.lengthSq()>.5&&this.refUp.copy(this.yijian.localUp).normalize(),(e.lookDx||e.lookDy)&&(this.camYaw-=e.lookDx*.0032,this.camPitch=$.clamp(this.camPitch-e.lookDy*.0032,-1.48,1.48),e.lookDx=0,e.lookDy=0),this._applyCameraEuler(),this._tmpForward.set(0,0,-1).applyQuaternion(this.camera.quaternion).normalize(),this._tmpRight.set(1,0,0).applyQuaternion(this.camera.quaternion).normalize(),this._tmpUp.set(0,1,0).applyQuaternion(this.camera.quaternion).normalize(),e.panDx||e.panDy){const f=s?.12:.032;this.camera.position.addScaledVector(this._tmpRight,-e.panDx*f),this.camera.position.addScaledVector(this._tmpUp,e.panDy*f),e.panDx=0,e.panDy=0}if(e.wheelDelta){const f=s?.06:.024;this.camera.position.addScaledVector(this._tmpForward,-e.wheelDelta*f),e.wheelDelta=0}const r=e.keys||{},c=!!(r.ShiftLeft||r.ShiftRight),u=$.lerp(18,92,$.smoothstep(i,80,4500))*(c?3.2:1)*o;r.KeyW&&this.camera.position.addScaledVector(this._tmpForward,u),r.KeyS&&this.camera.position.addScaledVector(this._tmpForward,-u),r.KeyD&&this.camera.position.addScaledVector(this._tmpRight,u),r.KeyA&&this.camera.position.addScaledVector(this._tmpRight,-u),r.KeyE&&this.camera.position.addScaledVector(this.refUp,u),r.KeyQ&&this.camera.position.addScaledVector(this.refUp,-u),Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}async capturePhoto(){var b,M,y,w,C,P,k,A,R;if(!this.renderer||!this.atmospherePipeline||!this.scene)return;const t=((M=(b=this.worldClock)==null?void 0:b.getSimTime)==null?void 0:M.call(b))??Date.now()*.001,e=((y=this.getShaderTimeSec)==null?void 0:y.call(this))??(t%3600+3600)%3600;this.atmospherePipeline.render(this.scene,this.camera,e);const o=this.renderer.domElement,a=o.width,i=o.height;if(!a||!i)return;const s=Dl[this.aspect]??null;let r=0,c=0,l=a,u=i;if(s){const F=a/i;F>s?(l=Math.round(i*s),r=Math.round((a-l)*.5)):F<s&&(u=Math.round(a/s),c=Math.round((i-u)*.5))}const d=document.createElement("canvas");d.width=l,d.height=u;const m=d.getContext("2d");if(!m)return;m.drawImage(o,r,c,l,u,0,0,l,u);const p=((w=this.getCurrentPlanetSpec)==null?void 0:w.call(this))||{seed:"UNKNOWN",nameZh:"未知星域",skyMegastructure:{nameZh:""}};if((C=this.dom.ctrlWatermark)!=null&&C.checked){const F=((P=p.skyMegastructure)==null?void 0:P.nameZh)||"",I=F?`${p.nameZh} · ${p.seed} · ${F}`:`${p.nameZh} · ${p.seed}`,E=Math.max(18,Math.round(Math.min(l,u)*.026)),D=Math.max(13,Math.round(Math.min(l,u)*.019));m.save(),m.font=`500 ${D}px "PingFang SC", "Microsoft YaHei", Consolas, monospace`,m.textAlign="right",m.textBaseline="bottom",m.shadowColor="rgba(0, 0, 0, 0.85)",m.shadowBlur=10,m.fillStyle="rgba(238, 246, 255, 0.86)",m.fillText(I,l-E,u-E);const B=m.measureText(I).width;m.strokeStyle="rgba(88, 232, 255, 0.65)",m.lineWidth=Math.max(1.5,D*.09),m.beginPath(),m.moveTo(l-E-B,u-E-D-6),m.lineTo(l-E,u-E-D-6),m.stroke(),m.restore()}this.dom.shutterFlash&&((k=this.onShutter)==null||k.call(this),this.dom.shutterFlash.classList.add("flash"),requestAnimationFrame(()=>{requestAnimationFrame(()=>{var F;(F=this.dom.shutterFlash)==null||F.classList.remove("flash")})}));const h=Date.now(),v=`megacosmos_${String(p.seed||"COSMOS").replace(/[^a-zA-Z0-9_-]/g,"_")}_${h}.png`;d.toBlob(F=>{if(!F)return;const I=URL.createObjectURL(F);this.isMobile?this._openMobilePhotoPreview(F,I,v):(ni(I,v),setTimeout(()=>URL.revokeObjectURL(I),4e3))},"image/png");const _=Math.min(1,512/l),x=document.createElement("canvas");x.width=Math.max(1,Math.round(l*_)),x.height=Math.max(1,Math.round(u*_));const S=x.getContext("2d");if(S){S.drawImage(d,0,0,x.width,x.height);const F=x.toDataURL("image/webp",.82),I={id:`${h}_${Math.random().toString(36).slice(2,7)}`,seed:p.seed,planetName:p.nameZh,megaName:((A=p.skyMegastructure)==null?void 0:A.nameZh)||"星海奇观",mode:((R=this.getCurrentMode)==null?void 0:R.call(this))||"orbit",timestamp:h,thumbDataUrl:F};try{await xf(I),this.albumOpen&&await this.renderAlbumGrid(),this.showToast(`已定格「${p.nameZh}」并存入星海相册`)}catch(E){console.warn("Album IndexedDB save failed:",E),this.showToast("已下载高清成片（相册本地存储受限）")}}}_openMobilePhotoPreview(t,e,o){if(!this._mobilePreview){const i=document.createElement("div");i.id="mobile-photo-preview",i.className="cosmos-modal mobile-photo-modal hidden",i.innerHTML=`
        <div class="modal-card mobile-photo-card">
          <div class="modal-header">
            <div>
              <div class="modal-title">旅拍成片已定格</div>
              <div class="modal-sub">长按下方图片可保存至手机相册</div>
            </div>
            <button id="btn-close-mob-photo" class="close-btn" type="button">✕</button>
          </div>
          <div class="mob-photo-frame">
            <img id="mob-photo-img" alt="旅拍成片" />
          </div>
          <div class="mob-photo-actions">
            <button id="btn-mob-photo-share" type="button" class="shutter-btn">分享 / 存相册</button>
            <button id="btn-mob-photo-dl" type="button" class="mini-btn">直接下载</button>
          </div>
        </div>
      `,document.body.appendChild(i);const s=i.querySelector("#mob-photo-img"),r=i.querySelector("#btn-close-mob-photo"),c=i.querySelector("#btn-mob-photo-share"),l=i.querySelector("#btn-mob-photo-dl"),u={modal:i,img:s,btnShare:c,btnDl:l,currentUrl:"",currentBlob:null,currentFile:""},d=()=>{i.classList.add("hidden"),u.currentUrl&&(URL.revokeObjectURL(u.currentUrl),u.currentUrl=""),u.currentBlob=null};r==null||r.addEventListener("click",d),i.addEventListener("click",m=>{m.target===i&&d()}),l==null||l.addEventListener("click",()=>{u.currentUrl&&ni(u.currentUrl,u.currentFile||"cosmos.png")}),c==null||c.addEventListener("click",async()=>{if(!(!u.currentBlob||typeof(navigator==null?void 0:navigator.share)!="function"))try{const m=new File([u.currentBlob],u.currentFile||"cosmos.png",{type:"image/png"});!navigator.canShare||navigator.canShare({files:[m]})?await navigator.share({files:[m],title:"大荒星途旅拍"}):this.showToast("当前浏览器不支持系统分享，请长按图片保存")}catch{}}),this._mobilePreview=u}const a=this._mobilePreview;a.currentUrl&&a.currentUrl!==e&&URL.revokeObjectURL(a.currentUrl),a.currentUrl=e,a.currentBlob=t,a.currentFile=o,a.img&&(a.img.src=e),a.btnShare&&a.btnShare.classList.toggle("hidden",typeof(navigator==null?void 0:navigator.share)!="function"),a.modal.classList.remove("hidden")}async openAlbum(){var t;this.albumOpen=!0,(t=this.dom.albumModal)==null||t.classList.remove("hidden"),await this.renderAlbumGrid()}closeAlbum(){var t;this.albumOpen=!1,(t=this.dom.albumModal)==null||t.classList.add("hidden")}toggleAlbum(){this.albumOpen?this.closeAlbum():this.openAlbum()}isAlbumOpen(){return this.albumOpen}async renderAlbumGrid(){const t=this.dom.albumGrid;if(!t)return;let e=[];try{e=await _f()}catch(o){console.warn("Album load error:",o)}if(t.innerHTML="",!e.length){const o=document.createElement("div");o.className="album-empty",o.textContent="相册尚空 · 按 [P] 打开旅拍导演台并按下快门 [Space]，将宇宙奇观与坐标种子永久留存",t.appendChild(o);return}for(const o of e){const a=document.createElement("div");a.className="album-item";const i=document.createElement("img");i.src=o.thumbDataUrl,i.alt=`${o.planetName||""} ${o.seed||""}`,a.appendChild(i);const s=document.createElement("div");s.className="album-meta";const r=document.createElement("div");r.className="album-title",r.textContent=`${o.planetName||"未知星球"} · ${o.seed||""}`;const c=document.createElement("div");c.className="album-sub",c.textContent=`${o.megaName||""} · ${Mf(o.timestamp)}`;const l=document.createElement("div");l.className="album-btns";const u=document.createElement("button");u.textContent="一念重游",u.title=`跃迁至 ${o.seed}`,u.addEventListener("click",()=>{var p;this.closeAlbum(),this.active&&this.exit(),(p=this.onRequestWarpSeed)==null||p.call(this,o.seed)});const d=document.createElement("button");d.textContent="导出",d.addEventListener("click",()=>{const p=String(o.seed||"COSMOS").replace(/[^a-zA-Z0-9_-]/g,"_");ni(o.thumbDataUrl,`taixu_${p}_${o.timestamp}.webp`)});const m=document.createElement("button");m.className="del",m.textContent="删除",m.addEventListener("click",async()=>{try{await wf(o.id),await this.renderAlbumGrid()}catch(p){console.warn("Delete photo failed:",p)}}),l.appendChild(u),l.appendChild(d),l.appendChild(m),s.appendChild(r),s.appendChild(c),s.appendChild(l),a.appendChild(s),t.appendChild(a)}}dispose(){window.removeEventListener("resize",this._onResize)}}const Cf=[{keys:"WASD + 鼠标拖拽",desc:"360° 轨道 / 大气内自由飞行与镜头环视"},{keys:"Shift",desc:"御剑加力 / 音障再入推进"},{keys:"J",desc:"太空 24 km/s 脉冲跃行（自由飞往邻近星体）"},{keys:"点击星球 / E / O",desc:"锁定探测巨构、俯冲降落星球或一键升空入轨"},{keys:"F",desc:"切换赛博御剑飞行 / 地表步行踏勘"},{keys:"I / G",desc:"切换身后剑匣展开与光翼形态"},{keys:"M",desc:"打开无限宇宙星图，自由漫游并跃迁至任意星系"},{keys:"P / B",desc:"打开旅拍相机（自由构图与时间轴）与旅拍相册"}];class Pf{constructor(t){this.opts=t,this._open=!1,this._canDismiss=!1,this._hasStartedOnce=!1,this._activeIndex=0,this._activeDrawer=null,this._menuButtons=[],this._buildDom(),this._bindEvents()}_buildDom(){const t=document.createElement("div");t.id="cosmos-title-screen",t.className="cosmos-title-screen hidden",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","大荒星途主菜单"),t.innerHTML=`
      <div class="cosmos-title-backdrop"></div>
      <button id="btn-title-resume" class="cosmos-title-resume hidden" type="button">返回星域 [Esc]</button>

      <div class="cosmos-title-stage">
        <div class="cosmos-title-header">
          <div class="cosmos-title-kicker">DAHUANG STARWARD · INFINITE COSMOS</div>
          <h1 class="cosmos-title-h1" aria-label="大荒星途">
            <span class="cosmos-title-ch cosmos-title-ch-0">大</span>
            <span class="cosmos-title-ch cosmos-title-ch-1">荒</span>
            <span class="cosmos-title-ch cosmos-title-ch-2">星</span>
            <span class="cosmos-title-ch cosmos-title-ch-3">途</span>
          </h1>
          <svg class="cosmos-title-flourish" viewBox="0 0 320 26" fill="none" aria-hidden="true">
            <path d="M2 16 C 58 6, 126 6, 184 14 C 232 20, 278 16, 316 8" stroke="url(#cosmosFlourishGrad)" stroke-width="1.6" stroke-linecap="round"/>
            <ellipse cx="148" cy="13" rx="22" ry="6.5" transform="rotate(-11 148 13)" stroke="rgba(232, 192, 114, 0.72)" stroke-width="1.2"/>
            <circle cx="148" cy="13" r="2.8" fill="#58e8ff"/>
            <circle cx="316" cy="8" r="2" fill="#e8c072"/>
            <defs>
              <linearGradient id="cosmosFlourishGrad" x1="2" y1="13" x2="316" y2="13" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#58e8ff" stop-opacity="0.92"/>
                <stop offset="55%" stop-color="#e8c072" stop-opacity="0.82"/>
                <stop offset="100%" stop-color="#58e8ff" stop-opacity="0.1"/>
              </linearGradient>
            </defs>
          </svg>
          <div class="cosmos-title-sub">无限星系漫游 · 巨构奇观旅拍</div>
        </div>

        <nav class="cosmos-title-menu" role="menu" aria-label="主菜单选项">
          <button id="btn-title-start" class="cosmos-title-item is-primary" type="button" role="menuitem" data-action="start">
            <span class="cosmos-title-dot"></span>
            <span class="cosmos-title-label" id="title-start-label">开始星途</span>
            <span class="cosmos-title-tag" id="title-start-tag">随机降临巨构星球</span>
            <span class="cosmos-title-arrow">→</span>
          </button>

          <button id="btn-title-album" class="cosmos-title-item" type="button" role="menuitem" data-action="album">
            <span class="cosmos-title-dot"></span>
            <span class="cosmos-title-label">旅拍相册</span>
            <span class="cosmos-title-tag" id="title-album-tag">0 张留影</span>
            <span class="cosmos-title-arrow">→</span>
          </button>

          <button id="btn-title-settings" class="cosmos-title-item" type="button" role="menuitem" data-action="settings">
            <span class="cosmos-title-dot"></span>
            <span class="cosmos-title-label">画质与性能</span>
            <span class="cosmos-title-tag">SSGI / 阴影 / 分辨率</span>
            <span class="cosmos-title-arrow">→</span>
          </button>

          <button id="btn-title-controls" class="cosmos-title-item" type="button" role="menuitem" data-action="controls">
            <span class="cosmos-title-dot"></span>
            <span class="cosmos-title-label">操作说明</span>
            <span class="cosmos-title-tag">飞行与键位</span>
            <span class="cosmos-title-arrow">→</span>
          </button>
        </nav>

        <div class="cosmos-title-foot">
          <span>↑ / ↓ 选择 · Enter 确认</span>
        </div>
      </div>

      <aside id="cosmos-title-drawer" class="cosmos-title-drawer hidden" aria-label="侧边抽屉">
        <div class="cosmos-title-drawer-head">
          <div>
            <div class="cosmos-title-drawer-title" id="title-drawer-title">御剑飞行与旅拍指南</div>
            <div class="cosmos-title-drawer-sub" id="title-drawer-sub">所有星体皆可自由抵达、无缝降落与实景旅拍</div>
          </div>
          <button id="btn-title-drawer-close" class="close-btn" type="button" aria-label="关闭抽屉">✕</button>
        </div>
        <div class="cosmos-title-drawer-body" id="title-drawer-body"></div>
      </aside>
    `,document.body.appendChild(t),this.root=t,this.stageEl=t.querySelector(".cosmos-title-stage"),this.resumeBtn=t.querySelector("#btn-title-resume"),this.drawerEl=t.querySelector("#cosmos-title-drawer"),this.drawerTitleEl=t.querySelector("#title-drawer-title"),this.drawerSubEl=t.querySelector("#title-drawer-sub"),this.drawerBodyEl=t.querySelector("#title-drawer-body"),this.drawerCloseBtn=t.querySelector("#btn-title-drawer-close"),this.startLabelEl=t.querySelector("#title-start-label"),this.startTagEl=t.querySelector("#title-start-tag"),this.presetsTagEl=t.querySelector("#title-presets-tag"),this.albumTagEl=t.querySelector("#title-album-tag"),this._menuButtons=Array.from(t.querySelectorAll(".cosmos-title-item")),this._setFocusIndex(0)}_bindEvents(){var e,o;const t=a=>a.stopPropagation();for(const a of[this.stageEl,this.drawerEl,this.resumeBtn])a==null||a.addEventListener("pointerdown",t),a==null||a.addEventListener("wheel",t,{passive:!0});this.root.addEventListener("pointerdown",a=>{var i,s;if(this._open&&this._activeDrawer){const r=(i=this.stageEl)==null?void 0:i.contains(a.target),c=(s=this.drawerEl)==null?void 0:s.contains(a.target);!r&&!c&&this._closeDrawer()}}),(e=this.resumeBtn)==null||e.addEventListener("click",()=>{var a,i;this.resumeBtn.blur(),this._canDismiss&&(this.close(),this.opts.onResumeExplore?this.opts.onResumeExplore():(i=(a=this.opts).onStartExplore)==null||i.call(a))}),(o=this.drawerCloseBtn)==null||o.addEventListener("click",()=>{this.drawerCloseBtn.blur(),this._closeDrawer()}),this._menuButtons.forEach((a,i)=>{a.addEventListener("mouseenter",()=>{var s,r;this._activeIndex!==i&&((r=(s=this.opts).onUiHover)==null||r.call(s)),this._setFocusIndex(i)}),a.addEventListener("click",()=>{var s,r;a.blur(),(r=(s=this.opts).onUiClick)==null||r.call(s),this._setFocusIndex(i),this._activateAction(a.dataset.action)})}),this._onKeyDown=a=>{var r,c,l,u,d,m,p,h,f,v,g;if(!this._open||a.isComposing||a.keyCode===229)return;const i=(r=document.activeElement)==null?void 0:r.tagName;if(i==="INPUT"||i==="TEXTAREA"||i==="SELECT"){a.code==="Escape"&&(a.preventDefault(),a.stopPropagation(),(l=(c=document.activeElement)==null?void 0:c.blur)==null||l.call(c));return}if(a.code==="ArrowUp"||a.code==="KeyW")a.preventDefault(),a.stopPropagation(),(d=(u=this.opts).onUiHover)==null||d.call(u),this._setFocusIndex((this._activeIndex-1+this._menuButtons.length)%this._menuButtons.length);else if(a.code==="ArrowDown"||a.code==="KeyS")a.preventDefault(),a.stopPropagation(),(p=(m=this.opts).onUiHover)==null||p.call(m),this._setFocusIndex((this._activeIndex+1)%this._menuButtons.length);else if(a.code==="Enter"||a.code==="Space"){a.preventDefault(),a.stopPropagation(),(f=(h=this.opts).onUiClick)==null||f.call(h);const _=this._menuButtons[this._activeIndex];_&&this._activateAction(_.dataset.action)}else a.code==="Escape"&&(a.preventDefault(),a.stopPropagation(),this._activeDrawer?this._closeDrawer():this._canDismiss&&(this.close(),this.opts.onResumeExplore?this.opts.onResumeExplore():(g=(v=this.opts).onStartExplore)==null||g.call(v)))},window.addEventListener("keydown",this._onKeyDown,!0)}_setFocusIndex(t){this._activeIndex=Math.max(0,Math.min(this._menuButtons.length-1,t)),this._menuButtons.forEach((e,o)=>{e.classList.toggle("is-active",o===this._activeIndex)})}_activateAction(t){var e,o,a,i,s,r,c,l,u,d;switch(t){case"start":this._hasStartedOnce=!0,this.close(),(o=(e=this.opts).onStartExplore)==null||o.call(e);break;case"random":this._hasStartedOnce=!0,this.close(),(i=(a=this.opts).onRandomStart)==null||i.call(a);break;case"starmap":this._hasStartedOnce=!0,this.close(),(r=(s=this.opts).onOpenStarMap)==null||r.call(s);break;case"album":this._hasStartedOnce=!0,this.close(),(l=(c=this.opts).onOpenAlbum)==null||l.call(c);break;case"settings":this._hasStartedOnce=!0,this.close(),(d=(u=this.opts).onOpenSettings)==null||d.call(u);break;case"controls":this._toggleDrawer("controls");break}}_toggleDrawer(t){var e;if(this._activeDrawer===t){this._closeDrawer();return}this._activeDrawer=t,this._syncMenuDrawerHighlight(),t==="presets"?this._renderPresetsDrawer():t==="controls"&&this._renderControlsDrawer(),(e=this.drawerEl)==null||e.classList.remove("hidden")}_closeDrawer(){var t;this._activeDrawer=null,this._syncMenuDrawerHighlight(),(t=this.drawerEl)==null||t.classList.add("hidden")}_syncMenuDrawerHighlight(){this._menuButtons.forEach(t=>{const e=t.dataset.action;t.classList.toggle("is-drawer-open",!!this._activeDrawer&&e===this._activeDrawer)})}_renderPresetsDrawer(){var c,l,u;if(!this.drawerBodyEl)return;const t=(l=(c=this.opts).getCurrentSpec)==null?void 0:l.call(c),e=this.opts.presets||[];this.drawerTitleEl&&(this.drawerTitleEl.textContent="已知奇观星图"),this.drawerSubEl&&(this.drawerSubEl.textContent=`输入任意星域种子或选择 ${e.length} 处精选奇观坐标`),this.drawerBodyEl.innerHTML="";const o=document.createElement("div");o.className="title-seed-row";const a=document.createElement("input");a.id="title-seed-input",a.type="text",a.maxLength=24,a.placeholder="输入种子如 YG-4092 / PENROSE-0001",a.value=(t==null?void 0:t.seed)||"YG-4092";const i=document.createElement("button");i.id="btn-title-seed-go",i.type="button",i.className="glass-btn accent",i.textContent="跃迁进入";const s=()=>{var m,p;const d=a.value.trim();d&&(this._hasStartedOnce=!0,this.close(),(p=(m=this.opts).onSelectPresetSeed)==null||p.call(m,d))};i.addEventListener("click",()=>{i.blur(),s()}),a.addEventListener("keydown",d=>{d.isComposing||d.keyCode===229||d.key==="Enter"&&(d.preventDefault(),d.stopPropagation(),s())}),o.appendChild(a),o.appendChild(i),this.drawerBodyEl.appendChild(o);const r=document.createElement("div");r.className="title-preset-list";for(const d of e){const m=document.createElement("button");m.type="button",m.className="title-preset-item",m.dataset.presetSeed=d.seed,((u=t==null?void 0:t.seed)==null?void 0:u.toUpperCase())===d.seed.toUpperCase()&&m.classList.add("is-current");const p=document.createElement("div");p.className="title-preset-top";const h=document.createElement("span");h.className="title-preset-name",h.textContent=d.title;const f=document.createElement("span");f.className="title-preset-seed",f.textContent=d.seed,p.appendChild(h),p.appendChild(f);const v=document.createElement("div");v.className="title-preset-sub",v.textContent=d.subtitle,m.appendChild(p),m.appendChild(v),m.addEventListener("click",()=>{var g,_;m.blur(),this._hasStartedOnce=!0,this.close(),(_=(g=this.opts).onSelectPresetSeed)==null||_.call(g,d.seed)}),r.appendChild(m)}this.drawerBodyEl.appendChild(r)}_renderControlsDrawer(){if(!this.drawerBodyEl)return;this.drawerTitleEl&&(this.drawerTitleEl.textContent="御剑飞行与旅拍指南"),this.drawerSubEl&&(this.drawerSubEl.textContent="所有星体皆可自由抵达、无缝降落与实景旅拍"),this.drawerBodyEl.innerHTML="";const t=document.createElement("div");t.className="title-controls-list";for(const e of Cf){const o=document.createElement("div");o.className="title-control-row";const a=document.createElement("kbd");a.className="title-control-key",a.textContent=e.keys;const i=document.createElement("span");i.className="title-control-desc",i.textContent=e.desc,o.appendChild(a),o.appendChild(i),t.appendChild(o)}this.drawerBodyEl.appendChild(t)}refreshMeta(){var t,e,o,a;if((e=(t=this.opts).getCurrentSpec)==null||e.call(t),this.startLabelEl&&(this.startLabelEl.textContent="开始星途"),this.startTagEl&&(this.startTagEl.textContent="随机降临巨构星球"),this.presetsTagEl&&(this.presetsTagEl.textContent=`${(this.opts.presets||[]).length} 处坐标`),this.albumTagEl){const i=Number(((a=(o=this.opts).getAlbumCount)==null?void 0:a.call(o))||0);this.albumTagEl.textContent=`${i} 张留影`}this._open&&this._activeDrawer==="presets"&&this._renderPresetsDrawer()}open(t={}){var e,o,a;this._canDismiss=!!t.canDismiss,this._canDismiss&&(this._hasStartedOnce=!0),this._open=!0,this._closeDrawer(),this.refreshMeta(),(e=this.resumeBtn)==null||e.classList.toggle("hidden",!this._canDismiss),this.root.classList.remove("hidden"),(a=(o=this.opts).onOpenChange)==null||a.call(o,!0)}close(){var t,e;this._open&&(this._open=!1,this._closeDrawer(),this.root.classList.add("hidden"),(e=(t=this.opts).onOpenChange)==null||e.call(t,!1))}isOpen(){return this._open}dispose(){var t;window.removeEventListener("keydown",this._onKeyDown,!0),(t=this.root)==null||t.remove()}}const Je=220,Uo=660,Il="cosmos_visited_systems_v1",ii=["天枢","天璇","天玑","天权","玉衡","开阳","瑶光","紫微","织女","牛郎","参宿","心宿","轩辕","太白","南门","北落","勾陈","文昌","老人","角宿","氐宿","昴宿","毕宿","虚宿"],Ka=[{id:"O",labelZh:"O型蓝巨星",weight:.05,rgb:[148,206,255],radius:4.8},{id:"B",labelZh:"B型蓝白星",weight:.1,rgb:[182,224,255],radius:4.1},{id:"A",labelZh:"A型白星",weight:.14,rgb:[236,246,255],radius:3.6},{id:"F",labelZh:"F型黄白星",weight:.16,rgb:[255,246,214],radius:3.3},{id:"G",labelZh:"G型黄矮星",weight:.22,rgb:[255,224,146],radius:3.1},{id:"K",labelZh:"K型橙矮星",weight:.17,rgb:[255,178,108],radius:2.8},{id:"M",labelZh:"M型红矮星",weight:.1,rgb:[255,118,96],radius:2.4},{id:"BINARY",labelZh:"双星系统",weight:.06,rgb:[134,238,255],radius:4.2}],kf=[{cx:0,cy:0,seed:"YG-4092",dx:0,dy:0,spectralIdx:4},{cx:1,cy:-1,seed:"HALO-801",dx:.22,dy:-.18,spectralIdx:1},{cx:-1,cy:1,seed:"RINGWORLD-88",dx:-.26,dy:.14,spectralIdx:2},{cx:2,cy:1,seed:"DYSON-1024",dx:.12,dy:-.24,spectralIdx:4},{cx:-2,cy:-1,seed:"PENROSE-0001",dx:-.18,dy:-.12,spectralIdx:6},{cx:0,cy:2,seed:"SWARM-1088",dx:.28,dy:.16,spectralIdx:5},{cx:-2,cy:2,seed:"ONEILL-42",dx:-.14,dy:.24,spectralIdx:3},{cx:3,cy:-1,seed:"TORUS-777",dx:-.2,dy:.22,spectralIdx:7},{cx:-1,cy:-3,seed:"ELEVATOR-7318",dx:.16,dy:-.26,spectralIdx:1},{cx:2,cy:-3,seed:"CITADEL-8808",dx:-.22,dy:.1,spectralIdx:3},{cx:1,cy:3,seed:"BLAME-9000",dx:.08,dy:-.2,spectralIdx:0}],Hc=new Map,Vc=new Map;for(const n of kf)Hc.set(`${n.cx},${n.cy}`,n),Vc.set(n.seed.toUpperCase(),n);function ke(n,t,e=0){let o=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return o=o^o>>>13|0,o=Math.imul(o,1274126177),o=(o^o>>>16)>>>0,o/4294967296}function Af(n){let t=0;for(let e=0;e<Ka.length;e++)if(t+=Ka[e].weight,n<=t)return Ka[e];return Ka[4]}function El(n,t,e){const o=Math.abs(n);return`${n>=0?t:e}${String(o).padStart(3,"0")}`}function en(n,t,e,o,a,i=-1){const s=i>=0&&i<Ka.length?Ka[i]:Af(o),r=ii[Math.floor(a*ii.length)%ii.length],c=String(100+Math.floor(ke(Math.round(t),Math.round(e),91)*900)%900);return{seed:n,wx:t,wy:e,catalogName:`${r}-${c}`,spectralClass:s.id,spectralLabelZh:s.labelZh,rgb:s.rgb,radius:s.radius}}function Tf(n,t){const e=Math.hypot(n,t),o=Math.atan2(t,n),a=.5+.5*Math.sin(o*2-e*.0042+Math.cos(n*.0011)*.9),i=.5+.5*Math.sin(n*.0021+.7)*Math.cos(t*.0019-.4);return .35+.42*a+.23*i}class zf{constructor(t){var e,o;this.opts=t,this.canvas=t.canvas,this.ctx=((e=this.canvas)==null?void 0:e.getContext("2d"))||null,this._open=!1,this._rafId=0,this._width=800,this._height=520,this._dpr=Math.min(2,window.devicePixelRatio||1),this.camX=0,this.camY=0,this.zoom=1.05,this.velX=0,this.velY=0,this._dragging=!1,this._dragMovedSq=0,this._lastPtrX=0,this._lastPtrY=0,this._pointers=new Map,this._pinchDist=0,this._wasPinching=!1,this._hoverStar=null,this._selectedStar=null,this._currentSeed=t.initialSeed||"YG-4092",this._currentStar=null,this._visibleStars=[],this._cellCache=new Map,this._visited=this._loadVisited(),this._bindEvents(),this._syncSize(),this._resizeObserver=typeof ResizeObserver<"u"&&this.canvas?new ResizeObserver(()=>this._syncSize()):null,this._resizeObserver&&((o=this.canvas)!=null&&o.parentElement)&&this._resizeObserver.observe(this.canvas.parentElement),this.setCurrentSeed(this._currentSeed,!0)}_loadVisited(){try{const t=localStorage.getItem(Il);if(t){const e=JSON.parse(t);if(Array.isArray(e))return new Set(e.map(o=>String(o).toUpperCase()))}}catch{}return new Set(["YG-4092"])}_saveVisited(){try{localStorage.setItem(Il,JSON.stringify([...this._visited].slice(-250)))}catch{}}getStarForSeed(t){const e=String(t||"YG-4092").trim()||"YG-4092",o=e.toUpperCase(),a=Vc.get(o);if(a)return this._resolveAnchorStar(a);const i=/^GX-([EW])(\d+)-([NS])(\d+)(?:-B)?$/.exec(o);if(i){const f=(i[1]==="E"?1:-1)*parseInt(i[2],10),v=(i[3]==="N"?1:-1)*parseInt(i[4],10),_=this._getCellStars(f,v).find(x=>x.seed.toUpperCase()===o);if(_)return _}const[s,r,c]=Ra(o),l=(s&65535)/65536*Math.PI*2,u=340+(s>>>16&65535)/65536*2800,d=Math.round(Math.cos(l)*u),m=Math.round(Math.sin(l)*u),p=(r&65535)/65536,h=(c&65535)/65536;return en(e,d,m,p,h)}_resolveAnchorStar(t){const e=t.cx*Je+t.dx*Je,o=t.cy*Je+t.dy*Je,a=ke(t.cx,t.cy,7);return en(t.seed,e,o,.5,a,t.spectralIdx)}_getCellStars(t,e){const o=`${t},${e}`,a=this._cellCache.get(o);if(a)return a;const i=[],s=Hc.get(o);if(s)i.push(this._resolveAnchorStar(s));else{const r=(t+.5)*Je,c=(e+.5)*Je,l=Tf(r,c);if(ke(t,e,1)<.42+l*.46){const d=(ke(t,e,2)-.5)*Je*.78,m=(ke(t,e,3)-.5)*Je*.78,p=`GX-${El(t,"E","W")}-${El(e,"N","S")}`;if(i.push(en(p,r+d,c+m,ke(t,e,4),ke(t,e,5))),l>.68&&ke(t,e,6)<.34){const h=(ke(t,e,8)-.5)*Je*.72,f=(ke(t,e,9)-.5)*Je*.72;Math.hypot(h-d,f-m)>36&&i.push(en(`${p}-B`,r+h,c+f,ke(t,e,10),ke(t,e,11)))}}}return this._cellCache.size>4e3&&this._cellCache.clear(),this._cellCache.set(o,i),i}setCurrentSeed(t,e=!1){const o=String(t||"YG-4092").trim()||"YG-4092";this._currentSeed=o,this._visited.add(o.toUpperCase()),this._saveVisited(),this._currentStar=this.getStarForSeed(o),e&&this._currentStar&&(this.camX=this._currentStar.wx,this.camY=this._currentStar.wy,this.velX=0,this.velY=0),(!this._selectedStar||this._selectedStar.seed.toUpperCase()===o.toUpperCase())&&(this._selectedStar=this._currentStar),this._updateInspector()}centerOnCurrent(){this._currentStar&&(this.camX=this._currentStar.wx,this.camY=this._currentStar.wy,this.velX=0,this.velY=0,this._selectedStar=this._currentStar,this._updateInspector())}focusRandomNearbyStar(){const t=Math.random()*Math.PI*2,e=650+Math.random()*1800,o=this.camX+Math.cos(t)*e,a=this.camY+Math.sin(t)*e,i=Math.floor(o/Je),s=Math.floor(a/Je);let r=null;for(let c=-2;c<=2&&!r;c++)for(let l=-2;l<=2&&!r;l++){const u=this._getCellStars(i+l,s+c);u.length>0&&(r=u[0])}r&&(this.camX=r.wx,this.camY=r.wy,this.velX=0,this.velY=0,this._selectedStar=r,this._updateInspector())}zoomBy(t){this.zoom=Math.max(.24,Math.min(2.8,this.zoom*t))}open(){this._open||(this._open=!0,this._syncSize(),this._selectedStar||(this._selectedStar=this._currentStar),this._updateInspector(),this._startLoop())}close(){this._open=!1,this._dragging=!1,this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=0)}_syncSize(){var a,i;if(!this.canvas)return;const t=this.canvas.getBoundingClientRect(),e=Math.max(320,Math.round(t.width||((a=this.canvas.parentElement)==null?void 0:a.clientWidth)||800)),o=Math.max(240,Math.round(t.height||((i=this.canvas.parentElement)==null?void 0:i.clientHeight)||520));this._dpr=Math.min(2,window.devicePixelRatio||1),this._width=e,this._height=o,(this.canvas.width!==e*this._dpr||this.canvas.height!==o*this._dpr)&&(this.canvas.width=e*this._dpr,this.canvas.height=o*this._dpr)}_worldToScreen(t,e){return{sx:this._width*.5+(t-this.camX)*this.zoom,sy:this._height*.5-(e-this.camY)*this.zoom}}_screenToWorld(t,e){return{wx:this.camX+(t-this._width*.5)/this.zoom,wy:this.camY-(e-this._height*.5)/this.zoom}}_pickStarAtScreen(t,e){let o=null,a=18;for(let i=0;i<this._visibleStars.length;i++){const s=this._visibleStars[i],{sx:r,sy:c}=this._worldToScreen(s.wx,s.wy),l=Math.hypot(r-t,c-e),u=Math.max(12,s.radius*Math.min(1.5,Math.max(.8,this.zoom))+8);l<u&&l<a&&(a=l,o=s)}return o}_bindEvents(){var e;if(!this.canvas)return;this.canvas.addEventListener("pointerdown",o=>{var r,c;o.stopPropagation();const a=this.canvas.getBoundingClientRect(),i=o.clientX-a.left,s=o.clientY-a.top;if(this._pointers.set(o.pointerId,{sx:i,sy:s}),(c=(r=this.canvas).setPointerCapture)==null||c.call(r,o.pointerId),this.velX=0,this.velY=0,this._pointers.size>=2){this._dragging=!1,this._wasPinching=!0,this._dragMovedSq=9999;const l=Array.from(this._pointers.values());this._pinchDist=Math.hypot(l[1].sx-l[0].sx,l[1].sy-l[0].sy);return}this._wasPinching=!1,this._dragging=!0,this._dragMovedSq=0,this._lastPtrX=i,this._lastPtrY=s}),this.canvas.addEventListener("pointermove",o=>{o.stopPropagation();const a=this.canvas.getBoundingClientRect(),i=o.clientX-a.left,s=o.clientY-a.top;if(this._pointers.has(o.pointerId)&&this._pointers.set(o.pointerId,{sx:i,sy:s}),this._pointers.size===2){const r=Array.from(this._pointers.values()),c=Math.hypot(r[1].sx-r[0].sx,r[1].sy-r[0].sy);if(this._pinchDist>8&&c>8){const l=Math.max(.7,Math.min(1.4,c/this._pinchDist)),u=(r[0].sx+r[1].sx)*.5,d=(r[0].sy+r[1].sy)*.5,m=this._screenToWorld(u,d),p=Math.max(.24,Math.min(2.8,this.zoom*l));if(Math.abs(p-this.zoom)>=1e-5){this.zoom=p;const h=this._screenToWorld(u,d);this.camX+=m.wx-h.wx,this.camY+=m.wy-h.wy}}this._pinchDist=c;return}if(this._dragging&&!this._wasPinching){const r=i-this._lastPtrX,c=s-this._lastPtrY;this._dragMovedSq+=r*r+c*c,this._lastPtrX=i,this._lastPtrY=s;const l=-r/this.zoom,u=c/this.zoom;this.camX+=l,this.camY+=u,this.velX=l*.65,this.velY=u*.65;return}this._hoverStar=this._pickStarAtScreen(i,s),this.canvas.style.cursor=this._hoverStar?"pointer":"grab"});const t=o=>{var a,i,s,r;if(this._pointers.delete(o.pointerId),(i=(a=this.canvas).releasePointerCapture)==null||i.call(a,o.pointerId),this._pointers.size===1){const[c]=this._pointers.values();this._lastPtrX=c.sx,this._lastPtrY=c.sy,this._pinchDist=0;return}if(this._pointers.size===0){const c=this._dragging&&!this._wasPinching&&this._dragMovedSq<36;if(this._dragging=!1,this._wasPinching=!1,this._pinchDist=0,c){const l=this.canvas.getBoundingClientRect(),u=this._pickStarAtScreen(o.clientX-l.left,o.clientY-l.top);u&&(this._selectedStar=u,this._updateInspector(),(r=(s=this.opts).onSelectStar)==null||r.call(s,u))}}};this.canvas.addEventListener("pointerup",t),this.canvas.addEventListener("pointercancel",t),this.canvas.addEventListener("pointerleave",()=>{this._hoverStar=null}),this.canvas.addEventListener("dblclick",o=>{var r,c;o.stopPropagation();const a=this.canvas.getBoundingClientRect(),s=this._pickStarAtScreen(o.clientX-a.left,o.clientY-a.top)||this._selectedStar;s&&(this._selectedStar=s,this._updateInspector(),(c=(r=this.opts).onWarpToSeed)==null||c.call(r,s.seed))}),this.canvas.addEventListener("wheel",o=>{o.preventDefault(),o.stopPropagation();const a=this.canvas.getBoundingClientRect(),i=o.clientX-a.left,s=o.clientY-a.top,r=this._screenToWorld(i,s),c=o.deltaY<0?1.16:1/1.16,l=Math.max(.24,Math.min(2.8,this.zoom*c));if(Math.abs(l-this.zoom)<1e-5)return;this.zoom=l;const u=this._screenToWorld(i,s);this.camX+=r.wx-u.wx,this.camY+=r.wy-u.wy},{passive:!1}),(e=this.opts.inspJumpBtn)==null||e.addEventListener("click",()=>{var o,a;this._selectedStar&&((a=(o=this.opts).onWarpToSeed)==null||a.call(o,this._selectedStar.seed))})}_updateInspector(){const t=this._selectedStar||this._currentStar;if(!t)return;const e=t.seed.toUpperCase()===this._currentSeed.toUpperCase(),o=this._visited.has(t.seed.toUpperCase()),a=this._currentStar?Math.hypot(t.wx-this._currentStar.wx,t.wy-this._currentStar.wy):0;if(this.opts.inspectorEl&&this.opts.inspectorEl.classList.remove("hidden"),this.opts.inspBadgeEl){this.opts.inspBadgeEl.textContent=t.spectralLabelZh;const[i,s,r]=t.rgb;this.opts.inspBadgeEl.style.color=`rgb(${i},${s},${r})`,this.opts.inspBadgeEl.style.borderColor=`rgba(${i},${s},${r},0.45)`,this.opts.inspBadgeEl.style.background=`rgba(${i},${s},${r},0.12)`}this.opts.inspStatusEl&&(this.opts.inspStatusEl.textContent=e?"当前所在":o?"曾抵达":"未探索星系",this.opts.inspStatusEl.classList.toggle("is-current",e),this.opts.inspStatusEl.classList.toggle("is-visited",!e&&o)),this.opts.inspNameEl&&(this.opts.inspNameEl.textContent=`${t.catalogName}  [${t.seed}]`),this.opts.inspMetaEl&&(this.opts.inspMetaEl.textContent=`坐标 (${Math.round(t.wx)}, ${Math.round(t.wy)}) ly · 距当前 ${a.toFixed(1)} ly`),this.opts.inspJumpBtn&&(this.opts.inspJumpBtn.textContent=e?"重新跃迁至此星系":`展开光翼跃迁至此星系 (${a.toFixed(0)} ly)`)}_startLoop(){this._rafId&&cancelAnimationFrame(this._rafId);const t=e=>{this._open&&(this._rafId=requestAnimationFrame(t),!this._dragging&&(Math.abs(this.velX)>.02||Math.abs(this.velY)>.02)&&(this.camX+=this.velX,this.camY+=this.velY,this.velX*=.88,this.velY*=.88),this._draw(e*.001))};this._rafId=requestAnimationFrame(t)}_draw(t){var N,L,Z;const e=this.ctx;if(!e)return;const o=this._width,a=this._height;e.save(),e.setTransform(this._dpr,0,0,this._dpr,0,0);const i=e.createRadialGradient(o*.5,a*.48,20,o*.5,a*.5,Math.max(o,a)*.78);i.addColorStop(0,"#091426"),i.addColorStop(.6,"#050b16"),i.addColorStop(1,"#02040a"),e.fillStyle=i,e.fillRect(0,0,o,a);const s=o*.5/this.zoom,r=a*.5/this.zoom,c=Math.floor((this.camX-s-Uo)/Uo),l=Math.floor((this.camX+s+Uo)/Uo),u=Math.floor((this.camY-r-Uo)/Uo),d=Math.floor((this.camY+r+Uo)/Uo);for(let V=u;V<=d;V++)for(let H=c;H<=l;H++){if(ke(H,V,31)>.62)continue;const O=(H+.25+ke(H,V,32)*.5)*Uo,U=(V+.25+ke(H,V,33)*.5)*Uo,q=(240+ke(H,V,34)*260)*this.zoom,{sx:Y,sy:tt}=this._worldToScreen(O,U),at=ke(H,V,35),st=at<.34?"rgba(42, 132, 210, 0.085)":at<.68?"rgba(130, 76, 196, 0.075)":"rgba(208, 136, 72, 0.07)",it=e.createRadialGradient(Y,tt,0,Y,tt,q);it.addColorStop(0,st),it.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=it,e.beginPath(),e.arc(Y,tt,q,0,Math.PI*2),e.fill()}const m=140,p=this.camX*.35,h=this.camY*.35,f=Math.floor((p-s)/m)-1,v=Math.floor((p+s)/m)+1,g=Math.floor((h-r)/m)-1,_=Math.floor((h+r)/m)+1;e.fillStyle="rgba(205, 228, 255, 0.35)";for(let V=g;V<=_;V++)for(let H=f;H<=v;H++){if(ke(H,V,51)>.72)continue;const O=(H+ke(H,V,52))*m,U=(V+ke(H,V,53))*m,q=o*.5+(O-p)*this.zoom,Y=a*.5-(U-h)*this.zoom,tt=.8+ke(H,V,54)*1.1;e.fillRect(q,Y,tt,tt)}let x=200;this.zoom<.45?x=500:this.zoom>1.7&&(x=100);const S=Math.floor((this.camX-s)/x)*x,b=Math.ceil((this.camX+s)/x)*x,M=Math.floor((this.camY-r)/x)*x,y=Math.ceil((this.camY+r)/x)*x;e.lineWidth=1,e.font="10px ui-monospace, Consolas, monospace";for(let V=S;V<=b;V+=x){const{sx:H}=this._worldToScreen(V,0);e.strokeStyle=V===0?"rgba(88, 232, 255, 0.16)":"rgba(112, 224, 255, 0.055)",e.beginPath(),e.moveTo(H,0),e.lineTo(H,a),e.stroke(),e.fillStyle="rgba(140, 184, 220, 0.38)",e.fillText(`${V}`,H+4,14)}for(let V=M;V<=y;V+=x){const{sy:H}=this._worldToScreen(0,V);e.strokeStyle=V===0?"rgba(88, 232, 255, 0.16)":"rgba(112, 224, 255, 0.055)",e.beginPath(),e.moveTo(0,H),e.lineTo(o,H),e.stroke(),e.fillStyle="rgba(140, 184, 220, 0.38)",e.fillText(`${V}`,6,H-4)}const w=Math.floor((this.camX-s-60)/Je),C=Math.floor((this.camX+s+60)/Je),P=Math.floor((this.camY-r-60)/Je),k=Math.floor((this.camY+r+60)/Je),A=[];let R=!1;const F=this._currentSeed.toUpperCase();for(let V=P;V<=k;V++)for(let H=w;H<=C;H++){const O=this._getCellStars(H,V);for(let U=0;U<O.length;U++)A.push(O[U]),O[U].seed.toUpperCase()===F&&(R=!0)}if(!R&&this._currentStar){const V=this._currentStar;Math.abs(V.wx-this.camX)<=s+120&&Math.abs(V.wy-this.camY)<=r+120&&A.push(V)}this._visibleStars=A,e.strokeStyle="rgba(92, 188, 240, 0.11)",e.lineWidth=1;const I=240,E=I*I;e.beginPath();for(let V=0;V<A.length;V++){const H=A[V],O=this._worldToScreen(H.wx,H.wy);let U=0;for(let q=V+1;q<A.length&&U<2;q++){const Y=A[q],tt=H.wx-Y.wx,at=H.wy-Y.wy;if(tt*tt+at*at<E){const st=this._worldToScreen(Y.wx,Y.wy);e.moveTo(O.sx,O.sy),e.lineTo(st.sx,st.sy),U++}}}e.stroke();const D=this._selectedStar;if(this._currentStar&&D&&D.seed.toUpperCase()!==F){const V=this._worldToScreen(this._currentStar.wx,this._currentStar.wy),H=this._worldToScreen(D.wx,D.wy);e.save(),e.setLineDash([6,5]),e.lineDashOffset=-t*24,e.strokeStyle="rgba(232, 192, 114, 0.68)",e.lineWidth=1.5,e.beginPath(),e.moveTo(V.sx,V.sy),e.lineTo(H.sx,H.sy),e.stroke(),e.restore()}const B=this.zoom>=.62,T=((L=(N=this._hoverStar)==null?void 0:N.seed)==null?void 0:L.toUpperCase())||"",W=((Z=D==null?void 0:D.seed)==null?void 0:Z.toUpperCase())||"";for(let V=0;V<A.length;V++){const H=A[V],O=H.seed.toUpperCase(),{sx:U,sy:q}=this._worldToScreen(H.wx,H.wy);if(U<-40||U>o+40||q<-40||q>a+40)continue;const Y=O===F,tt=O===W,at=O===T,st=this._visited.has(O),[it,J,Q]=H.rgb,et=H.radius*Math.min(1.35,Math.max(.7,Math.sqrt(this.zoom))),gt=et*(Y||tt?4.8:3.2),_t=e.createRadialGradient(U,q,0,U,q,gt);if(_t.addColorStop(0,`rgba(${it}, ${J}, ${Q}, 0.65)`),_t.addColorStop(.45,`rgba(${it}, ${J}, ${Q}, 0.16)`),_t.addColorStop(1,`rgba(${it}, ${J}, ${Q}, 0)`),e.fillStyle=_t,e.beginPath(),e.arc(U,q,gt,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(U,q,Math.max(1.8,et*.56),0,Math.PI*2),e.fill(),e.fillStyle=`rgb(${it}, ${J}, ${Q})`,e.beginPath(),e.arc(U,q,Math.max(1.2,et*.36),0,Math.PI*2),e.fill(),st&&!Y&&(e.strokeStyle="rgba(232, 192, 114, 0.55)",e.lineWidth=1.1,e.beginPath(),e.arc(U,q,et+4.5,0,Math.PI*2),e.stroke()),Y){const St=.5+.5*Math.sin(t*3.2);e.strokeStyle=`rgba(88, 232, 255, ${.45+.45*St})`,e.lineWidth=1.6,e.beginPath(),e.arc(U,q,et+7+St*4,0,Math.PI*2),e.stroke()}if(tt||at){const St=et+(tt?10.5:8.5);e.save(),e.translate(U,q),tt&&e.rotate(t*.6),e.strokeStyle=tt?"#e8c072":"rgba(88, 232, 255, 0.85)",e.lineWidth=tt?1.6:1.2;for(let kt=0;kt<4;kt++){const Rt=kt*Math.PI/2-.32,Et=kt*Math.PI/2+.32;e.beginPath(),e.arc(0,0,St,Rt,Et),e.stroke()}e.restore()}(B||Y||tt||at)&&(e.font=Y||tt?'600 11.5px "PingFang SC", "Microsoft YaHei", sans-serif':'10.5px "PingFang SC", "Microsoft YaHei", sans-serif',e.fillStyle=Y?"#82f2ff":tt?"#ffe5a8":"rgba(218, 234, 248, 0.72)",e.fillText(H.catalogName,U+et+8,q+4))}this.opts.coordsEl&&(this.opts.coordsEl.textContent=`坐标 (${Math.round(this.camX)}, ${Math.round(this.camY)}) ly · ${this.zoom.toFixed(2)}x`),e.restore()}dispose(){var t;this.close(),(t=this._resizeObserver)==null||t.disconnect()}}const Rf="cosmos_graphics_settings_v1",Bf="cosmos_graphics_settings_mobile_v1",va={ultra:{label:"极致拉满",renderScale:1,maxDpr:2,ssgi:"ultra",ssgiIntensity:1.25,csm:"high",sssAo:!0,clouds:"ultra",bloom:!0,lensFlare:!0,msaa:!0,fxaa:!0,ambientBoost:0,mobileLod:!1},high:{label:"高画质",renderScale:1,maxDpr:1.75,ssgi:"standard",ssgiIntensity:1.05,csm:"high",sssAo:!0,clouds:"standard",bloom:!0,lensFlare:!0,msaa:!1,fxaa:!0,ambientBoost:0,mobileLod:!1},balanced:{label:"均衡流畅",renderScale:.9,maxDpr:1.5,ssgi:"off",ssgiIntensity:1,csm:"standard",sssAo:!0,clouds:"low",bloom:!0,lensFlare:!0,msaa:!1,fxaa:!0,ambientBoost:0,mobileLod:!1},performance:{label:"性能优先",renderScale:.75,maxDpr:1,ssgi:"off",ssgiIntensity:0,csm:"off",sssAo:!1,clouds:"low",bloom:!1,lensFlare:!1,msaa:!1,fxaa:!0,ambientBoost:0,mobileLod:!1},mobile:{label:"移动流畅",renderScale:.78,maxDpr:1.25,ssgi:"off",ssgiIntensity:0,csm:"mobile",sssAo:!1,clouds:"mobile",bloom:!0,lensFlare:!1,msaa:!1,fxaa:!0,ambientBoost:.14,mobileLod:!0}};function ri(n={},t="high"){const e=va[t]?t:"high",o=va[n.preset]?n.preset:e,a=va[o],i=n.csm==="off"||n.csm==="mobile"||n.csm==="standard"||n.csm==="high",s=n.clouds==="mobile"||n.clouds==="low"||n.clouds==="standard"||n.clouds==="ultra";return{preset:n.preset==="custom"?"custom":o,renderScale:$.clamp(Number(n.renderScale??a.renderScale)||a.renderScale,.5,1),maxDpr:$.clamp(Number(n.maxDpr??a.maxDpr)||a.maxDpr,1,2),ssgi:n.ssgi==="off"||n.ssgi==="standard"||n.ssgi==="ultra"?n.ssgi:a.ssgi,ssgiIntensity:$.clamp(Number.isFinite(Number(n.ssgiIntensity))?Number(n.ssgiIntensity):a.ssgiIntensity,0,2),csm:i?n.csm:a.csm,sssAo:n.sssAo!==void 0?!!n.sssAo:a.sssAo,clouds:s?n.clouds:a.clouds,bloom:n.bloom!==void 0?!!n.bloom:a.bloom,lensFlare:n.lensFlare!==void 0?!!n.lensFlare:a.lensFlare,msaa:n.msaa!==void 0?!!n.msaa:a.msaa,fxaa:n.fxaa!==void 0?!!n.fxaa:a.fxaa,ambientBoost:$.clamp(Number.isFinite(Number(n.ambientBoost))?Number(n.ambientBoost):a.ambientBoost,0,.5),mobileLod:n.mobileLod!==void 0?!!n.mobileLod:a.mobileLod,showFps:!!n.showFps}}class Ff{constructor(t){this.deps=t,this._drawerOpen=!1,this._hasUrlOverride=!1,this._isMobile=!!(t!=null&&t.isMobile),this._storageKey=this._isMobile?Bf:Rf,this._defaultPreset=this._isMobile?"mobile":"high",this._fpsFrames=0,this._fpsAccumSec=0,this._frameTimes=new Float32Array(240),this._sampleCount=0,this.state=this._loadInitialState(t.urlParams),this._cacheDom(),this._bindDom(),this.applyAll(!1),this.syncUi()}_loadInitialState(t){let e={};try{const a=localStorage.getItem(this._storageKey);a&&(e=JSON.parse(a)||{})}catch{e={}}let o=ri(va[e.preset]?{preset:e.preset,showFps:e.showFps}:e,this._defaultPreset);if(t){const a=(t.get("quality")||"").trim().toLowerCase();va[a]&&(o=ri({...va[a],preset:a,showFps:o.showFps},this._defaultPreset),this._hasUrlOverride=!0);const i=t.get("ssgi");if(i!==null){const r={0:"off",off:"off",1:"standard",standard:"standard",2:"ultra",ultra:"ultra"};r[i]&&(o.ssgi=r[i],o.ssgi!=="off"&&o.ssgiIntensity<.05&&(o.ssgiIntensity=1.05),o.preset="custom",this._hasUrlOverride=!0)}const s=t.get("ssgiIntensity");s!==null&&Number.isFinite(Number(s))&&(o.ssgiIntensity=$.clamp(Number(s),0,2),this._hasUrlOverride=!0)}return o}_saveState(){if(!this._hasUrlOverride)try{localStorage.setItem(this._storageKey,JSON.stringify(this.state))}catch{}}_cacheDom(){this.dom={btnToggle:document.getElementById("btn-toggle-settings"),drawer:document.getElementById("graphics-settings-drawer"),btnClose:document.getElementById("btn-close-settings"),fpsPill:document.getElementById("fps-monitor-pill"),summaryBadge:document.getElementById("settings-preset-badge"),presetBtns:Array.from(document.querySelectorAll("[data-gfx-preset]")),ssgiBtns:Array.from(document.querySelectorAll("[data-gfx-ssgi]")),csmBtns:Array.from(document.querySelectorAll("[data-gfx-csm]")),cloudBtns:Array.from(document.querySelectorAll("[data-gfx-clouds]")),sliderGi:document.getElementById("ctrl-ssgi-intensity"),valGi:document.getElementById("val-ssgi-intensity"),sliderScale:document.getElementById("ctrl-render-scale"),valScale:document.getElementById("val-render-scale"),togSssAo:document.getElementById("btn-gfx-sssao"),togBloom:document.getElementById("btn-gfx-bloom"),togFlare:document.getElementById("btn-gfx-flare"),togMsaa:document.getElementById("btn-gfx-msaa"),togFxaa:document.getElementById("btn-gfx-fxaa"),togFps:document.getElementById("btn-gfx-fps")}}_bindDom(){var a,i,s,r,c,l,u;const{dom:t}=this,e=d=>d.stopPropagation();(a=t.drawer)==null||a.addEventListener("pointerdown",e),(i=t.drawer)==null||i.addEventListener("wheel",e,{passive:!0}),(s=t.btnToggle)==null||s.addEventListener("click",()=>{t.btnToggle.blur(),this.toggleDrawer()}),(r=t.btnClose)==null||r.addEventListener("click",()=>{t.btnClose.blur(),this.closeDrawer()});for(const d of t.presetBtns)d.addEventListener("click",()=>{const m=d.dataset.gfxPreset;this.applyPreset(m,!0)});for(const d of t.ssgiBtns)d.addEventListener("click",()=>{const m=d.dataset.gfxSsgi;(m==="off"||m==="standard"||m==="ultra")&&(this.state.ssgi=m,m!=="off"&&this.state.ssgiIntensity<.05&&(this.state.ssgiIntensity=m==="ultra"?1.25:1.05),this._markCustomAndApply())});for(const d of t.csmBtns)d.addEventListener("click",()=>{const m=d.dataset.gfxCsm;(m==="off"||m==="mobile"||m==="standard"||m==="high")&&(this.state.csm=m,this._markCustomAndApply())});for(const d of t.cloudBtns)d.addEventListener("click",()=>{const m=d.dataset.gfxClouds;(m==="mobile"||m==="low"||m==="standard"||m==="ultra")&&(this.state.clouds=m,this._markCustomAndApply())});(c=t.sliderGi)==null||c.addEventListener("input",()=>{this.state.ssgiIntensity=$.clamp(Number(t.sliderGi.value)||0,0,2),this._markCustomAndApply()}),(l=t.sliderScale)==null||l.addEventListener("input",()=>{this.state.renderScale=$.clamp(Number(t.sliderScale.value)||1,.5,1),this._markCustomAndApply()});const o=(d,m)=>{d==null||d.addEventListener("click",()=>{this.state[m]=!this.state[m],this._markCustomAndApply()})};o(t.togSssAo,"sssAo"),o(t.togBloom,"bloom"),o(t.togFlare,"lensFlare"),o(t.togMsaa,"msaa"),o(t.togFxaa,"fxaa"),(u=t.togFps)==null||u.addEventListener("click",()=>{this.state.showFps=!this.state.showFps,this.applyFpsVisibility(),this._saveState(),this.syncUi()})}_markCustomAndApply(){this.state.preset="custom",this._hasUrlOverride=!1,this.applyAll(!0),this.syncUi()}applyPreset(t,e=!1){var a,i;const o=va[t];o&&(this._hasUrlOverride=!1,this.state=ri({...o,preset:t,showFps:this.state.showFps},this._defaultPreset),this.applyAll(!0),this.syncUi(),e&&((i=(a=this.deps).showToast)==null||i.call(a,`已切换画质预设：${o.label}`)))}applyResolution(){const{renderer:t,camera:e,atmospherePipeline:o}=this.deps;if(!t||!o)return;const a=Math.max(1,window.innerWidth||1280),i=Math.max(1,window.innerHeight||720),s=Math.min(window.devicePixelRatio||1,this.state.maxDpr||2),r=Math.max(.5,s*(this.state.renderScale||1));e&&(e.aspect=a/i,e.updateProjectionMatrix());const c=t.getSize(new eo);t.getPixelRatio()!==r&&t.setPixelRatio(r),(c.x!==a||c.y!==i)&&t.setSize(a,i),o.setSize(a,i,r)}applyFpsVisibility(){var t;(t=this.dom.fpsPill)==null||t.classList.toggle("hidden",!this.state.showFps),this.state.showFps||(this._fpsAccumSec=this._fpsFrames=this._sampleCount=0)}applyAll(t=!0){var s,r,c,l,u;const{renderer:e,atmospherePipeline:o,csmRig:a,skyMegaRig:i}=this.deps;this.applyResolution(),(s=a==null?void 0:a.setQuality)==null||s.call(a,this.state.csm,e),(o==null?void 0:o.msaaAvailable)===!1&&(this.state.msaa=!1),(r=o==null?void 0:o.setGraphicsQuality)==null||r.call(o,{ssgi:this.state.ssgi,ssgiIntensity:this.state.ssgiIntensity,sssAo:this.state.sssAo,clouds:this.state.clouds,bloom:this.state.bloom,lensFlare:this.state.lensFlare,msaa:this.state.msaa,fxaa:this.state.fxaa,mobileAmbientBoost:this.state.ambientBoost||0}),(c=i==null?void 0:i.setGiScale)==null||c.call(i,this.state.ssgi==="off"?0:this.state.ssgiIntensity),this.applyFpsVisibility(),(u=(l=this.deps).onRenderChange)==null||u.call(l),t&&this._saveState()}syncUi(){var a,i,s,r,c,l,u;const{dom:t,state:e}=this;if(!t)return;const o=((a=va[e.preset])==null?void 0:a.label)||"自定义";t.summaryBadge&&(t.summaryBadge.textContent=o);for(const d of t.presetBtns)d.classList.toggle("active",d.dataset.gfxPreset===e.preset);for(const d of t.ssgiBtns)d.classList.toggle("active",d.dataset.gfxSsgi===e.ssgi);for(const d of t.csmBtns)d.classList.toggle("active",d.dataset.gfxCsm===e.csm);for(const d of t.cloudBtns)d.classList.toggle("active",d.dataset.gfxClouds===e.clouds);t.sliderGi&&(t.sliderGi.value=String(e.ssgiIntensity.toFixed(2))),t.valGi&&(t.valGi.textContent=`${Math.round(e.ssgiIntensity*100)}%`),t.sliderScale&&(t.sliderScale.value=String(e.renderScale.toFixed(2))),t.valScale&&(t.valScale.textContent=`${Math.round(e.renderScale*100)}%`),(i=t.togSssAo)==null||i.classList.toggle("active",e.sssAo),(s=t.togBloom)==null||s.classList.toggle("active",e.bloom),(r=t.togFlare)==null||r.classList.toggle("active",e.lensFlare),t.togMsaa&&(t.togMsaa.disabled=((c=this.deps.atmospherePipeline)==null?void 0:c.msaaAvailable)===!1,t.togMsaa.title=t.togMsaa.disabled?"当前设备不支持 HDR 4× MSAA":"减少模型和结构边缘的锯齿，增加显存与渲染开销",t.togMsaa.classList.toggle("active",e.msaa)),(l=t.togFxaa)==null||l.classList.toggle("active",e.fxaa),(u=t.togFps)==null||u.classList.toggle("active",e.showFps)}updateFps(t){if(!this.state.showFps||!this.dom.fpsPill||!Number.isFinite(t)||t<=0)return;const e=this._frameTimes;if(e[this._sampleCount++%e.length]=t*1e3,this._fpsFrames+=1,this._fpsAccumSec+=t,this._fpsAccumSec>=.45){const o=Math.round(this._fpsFrames/this._fpsAccumSec),a=this._fpsAccumSec/this._fpsFrames*1e3;this.dom.fpsPill.textContent=`${o} FPS · ${a.toFixed(1)} ms`;const i=e.slice(0,Math.min(this._sampleCount,e.length)).sort(),s=r=>i[Math.ceil(r*i.length)-1].toFixed(1);this.dom.fpsPill.title=`最近 ${i.length} 帧（毫秒） · 中位数 ${s(.5)} · P95 ${s(.95)} · P99 ${s(.99)}`,this._fpsFrames=0,this._fpsAccumSec=0}}isDrawerOpen(){return this._drawerOpen}openDrawer(){var t,e,o,a;this._drawerOpen||((e=(t=this.deps).onBeforeOpenDrawer)==null||e.call(t),this._drawerOpen=!0,this.syncUi(),(o=this.dom.drawer)==null||o.classList.remove("hidden"),(a=this.dom.btnToggle)==null||a.classList.add("active"))}closeDrawer(){var t,e;this._drawerOpen&&(this._drawerOpen=!1,(t=this.dom.drawer)==null||t.classList.add("hidden"),(e=this.dom.btnToggle)==null||e.classList.remove("active"))}toggleDrawer(){this._drawerOpen?this.closeDrawer():this.openDrawer()}}const Nl="cosmos_audio_settings_v1",on={muted:!1,bgmVolume:.55,sfxVolume:.78},li={warp_engage:"./audio/sfx_warp_engage.mp3",warp_arrive:"./audio/sfx_warp_arrive.mp3",pulse_drive:"./audio/sfx_pulse_drive.mp3",planet_arrive:"./audio/sfx_planet_arrive.mp3",planet_split:"./audio/sfx_planet_split.mp3",thruster_boost:"./audio/sfx_thruster_boost.mp3",wings_deploy:"./audio/sfx_wings_deploy.mp3",sword_latch:"./audio/sfx_sword_latch.mp3",target_lock:"./audio/sfx_target_lock.mp3",starmap_open:"./audio/sfx_starmap_open.mp3",ui_hover:"./audio/sfx_ui_hover.mp3",ui_click:"./audio/sfx_ui_click.mp3",shutter:"./audio/sfx_shutter.mp3"},Df="./audio/bgm_titan.mp3";function Ko(n){const t=Number(n);return Number.isFinite(t)?Math.min(1,Math.max(0,t)):0}function Ll(n,t){const e=n.sampleRate,o=Math.ceil(e*(t?.21:.28)),a=n.createBuffer(t?1:2,o,e),i=a.getChannelData(0),s=t?null:a.getChannelData(1),r=2*Math.PI,c=t?8e-4:.042;let l=0,u=0,d=0;for(let m=0;m<o;m++){const p=m/e,h=Math.min(1,p/c),f=Math.min(1,(o-1-m)/(.008*e)),v=h*Math.exp(-Math.max(0,p-c)*(t?62:18)),g=t?4400+5600*v:620+5100*v*v,_=t?1250:170+520*v;u+=(Math.random()*2-1-u)*(1-Math.exp(-r*g/e)),l+=(u-l)*(1-Math.exp(-r*_/e));const x=u-l;if(t){const S=Math.sin(r*(156*p+5.2*(1-Math.exp(-54*p)))),b=Math.sin(r*1657*p)+.56*Math.sin(r*2744*p);i[m]=h*f*(.58*x*Math.exp(-67*p)+.32*S*Math.exp(-36*p)+.13*b*Math.exp(-24*p))}else{d+=r*(146+335*v)/e;const S=.115*Math.sin(d)+.046*Math.sin(d*3.08),b=(.86*x+S)*v*f,M=.88*Math.min(1,p/.106)-.44;i[m]=b*Math.sqrt(1-M),s[m]=b*Math.sqrt(1+M)}}return a}class If{constructor(){this.state=this._loadState(),this._ctx=null,this._sfxMasterGain=null,this._bgmSource=null,this._bgmGain=null,this._bgmMediaSourceFailed=!1,this._rawBuffers=new Map,this._decodedBuffers=new Map,this._failedKeys=new Set,this._preloadStarted=!1,this._decodingStarted=!1,this._unlocked=!1,this._paused=!1,this._bgPaused=!1,this._currentDuck=1,this._effectiveBgmVol=0,this._lastPlayMs=new Map,this._lastLockSeed="",this._playedEvents=[],this._wasBoosting=!1,this._wasPulsing=!1,this._bgm=typeof Audio<"u"?new Audio(Df):null,this._bgmReady=!1,this._bgm&&(this._bgm.loop=!0,this._bgm.preload="none",this._bgm.volume=0,this._bgm.addEventListener("canplaythrough",()=>{this._bgmReady=!0}),this._bgm.addEventListener("loadeddata",()=>{this._bgmReady=!0})),this._bindUnlockGesture()}_loadState(){try{const t=localStorage.getItem(Nl);if(!t)return{...on};const e=JSON.parse(t);return{muted:!!e.muted,bgmVolume:e.bgmVolume!==void 0?Ko(e.bgmVolume):on.bgmVolume,sfxVolume:e.sfxVolume!==void 0?Ko(e.sfxVolume):on.sfxVolume}}catch{return{...on}}}_saveState(){try{localStorage.setItem(Nl,JSON.stringify(this.state))}catch{}}_bindUnlockGesture(){if(typeof window>"u")return;const t=()=>{this.unlock()};this._onGesture=t,window.addEventListener("pointerdown",t,{capture:!0,passive:!0}),window.addEventListener("keydown",t,{capture:!0,passive:!0})}startBackgroundPreload(){this._preloadStarted||this._prefetchSfxRaw()}_setBgmEffectiveGain(t){const e=Ko(t);this._bgmGain&&this._ctx?this._bgmGain.gain.setTargetAtTime(e,this._ctx.currentTime,.025):this._bgm&&(this._bgm.volume=e)}_ensureBgmGainNode(){if(!(!this._ctx||!this._bgm||this._bgmGain||this._bgmMediaSourceFailed))try{this._bgmSource=this._ctx.createMediaElementSource(this._bgm),this._bgmGain=this._ctx.createGain(),this._bgmGain.gain.value=Ko(this._effectiveBgmVol),this._bgmSource.connect(this._bgmGain),this._bgmGain.connect(this._ctx.destination),this._bgm.volume=1}catch{this._bgmMediaSourceFailed=!0,this._bgmSource=null,this._bgmGain=null}}setPaused(t){var e,o,a;this._paused=!!t,this._paused||this._bgPaused?((e=this._bgm)==null||e.pause(),(o=this._ctx)==null||o.suspend().catch(()=>{})):(this.unlock(),(a=this._ctx)==null||a.resume().catch(()=>{}))}setBackgroundPaused(t){var e,o;this._bgPaused=!!t,this._paused||this._bgPaused?((e=this._bgm)==null||e.pause(),(o=this._ctx)==null||o.suspend().catch(()=>{})):(this._ctx&&(this._ctx.state==="suspended"||this._ctx.state==="interrupted")&&this._ctx.resume().catch(()=>{}),this._unlocked&&this._bgm&&!this.state.muted&&this._bgm.paused&&this._bgm.play().catch(()=>{}))}unlock(){if(!(this._paused||this._bgPaused)){if(this.startBackgroundPreload(),!this._ctx&&typeof window<"u"){const t=window.AudioContext||window.webkitAudioContext;if(t)try{this._ctx=new t,this._sfxMasterGain=this._ctx.createGain(),this._sfxMasterGain.gain.value=this.state.muted?0:this.state.sfxVolume,this._sfxMasterGain.connect(this._ctx.destination)}catch{this._ctx=null}}this._ctx&&(this._ctx.state==="suspended"||this._ctx.state==="interrupted")&&this._ctx.resume().catch(()=>{}),this._ensureBgmGainNode(),this._ctx&&!this._decodingStarted&&this._decodeAllBufferedSfx(),this._bgm&&!this.state.muted&&this._bgm.paused?(this._bgm.preload==="none"&&(this._bgm.preload="metadata"),this._bgm.play().then(()=>{this._unlocked=!0}).catch(()=>{})):this._ctx&&this._ctx.state==="running"&&(this._unlocked=!0),this._unlocked&&this._onGesture&&(window.removeEventListener("pointerdown",this._onGesture,{capture:!0}),window.removeEventListener("keydown",this._onGesture,{capture:!0}),this._onGesture=null)}}async _prefetchSfxRaw(){this._preloadStarted||typeof fetch>"u"||(this._preloadStarted=!0,await Promise.all(Object.entries(li).map(async([t,e])=>{try{const o=await fetch(e);if(!o.ok)throw new Error(`HTTP ${o.status}`);const a=await o.arrayBuffer();this._rawBuffers.set(t,a),this._ctx&&await this._decodeKey(t)}catch{this._failedKeys.add(t)}})))}async _decodeAllBufferedSfx(){this._ctx&&(this._decodingStarted=!0,await Promise.all(Object.keys(li).map(t=>this._decodeKey(t))))}async _decodeKey(t){if(!this._ctx||this._decodedBuffers.has(t)||this._failedKeys.has(t))return;const e=this._rawBuffers.get(t);if(e)try{const o=await this._ctx.decodeAudioData(e.slice(0));this._decodedBuffers.set(t,o)}catch{this._failedKeys.add(t)}}_recordEvent(t){this._playedEvents.push(t),this._playedEvents.length>40&&this._playedEvents.shift()}_playSfx(t,e={}){var s;if(this._recordEvent(t),this._paused||this._bgPaused||this.state.muted||this.state.sfxVolume<=.005||(this.unlock(),!this._ctx||!this._sfxMasterGain))return!1;const o=performance.now(),a=e.cooldownMs??60,i=this._lastPlayMs.get(t)??-1e9;if(o-i<a)return!1;this._lastPlayMs.set(t,o);try{const r=this._decodedBuffers.get(t)??((s=e.getBuffer)==null?void 0:s.call(e,this._ctx));if(!r)return!1;const c=this._ctx.createBufferSource();c.buffer=r;const l=e.playbackRate??1,u=e.pitchJitter??0;c.playbackRate.value=Math.max(.5,Math.min(1.8,l+(Math.random()*2-1)*u));const d=this._ctx.createGain();return d.gain.value=e.gain??1,c.connect(d),d.connect(this._sfxMasterGain),c.start(),!0}catch{return!1}}setMuted(t){return this.state.muted=!!t,this._saveState(),this._sfxMasterGain&&this._ctx&&this._sfxMasterGain.gain.setTargetAtTime(this.state.muted?0:this.state.sfxVolume,this._ctx.currentTime,.04),this._bgm&&(this.state.muted?(this._effectiveBgmVol=0,this._setBgmEffectiveGain(0),this._bgm.paused||this._bgm.pause()):!this._paused&&!this._bgPaused&&(this.unlock(),this._bgm.play().catch(()=>{}))),this.state.muted}toggleMute(){return this.setMuted(!this.state.muted)}setBgmVolume(t){this.state.bgmVolume=Ko(t),this.state.bgmVolume>.01&&this.state.muted&&(this.state.muted=!1),this._saveState(),this.state.muted||this.unlock()}setSfxVolume(t){this.state.sfxVolume=Ko(t),this.state.sfxVolume>.01&&this.state.muted&&(this.state.muted=!1),this._saveState(),this._sfxMasterGain&&this._ctx&&this._sfxMasterGain.gain.setTargetAtTime(this.state.muted?0:this.state.sfxVolume,this._ctx.currentTime,.03)}getState(){return{...this.state}}playWarpEngage(){return this._playSfx("warp_engage",{gain:.96,cooldownMs:400})}playWarpArrive(){return this._playSfx("warp_arrive",{gain:1,cooldownMs:400})}playPulseToggle(t){return this._playSfx("pulse_drive",{gain:t?.88:.42,playbackRate:t?1:.78,cooldownMs:240})}playInterplanetaryLaunch(){return this._playSfx("pulse_drive",{gain:.92,playbackRate:1.06,cooldownMs:450})}playPlanetArrival(){return this._playSfx("planet_arrive",{gain:.88,cooldownMs:900})}playOrbitalTransition(t="climb"){return this._playSfx("thruster_boost",{gain:.85,playbackRate:t==="dive"?.9:1.08,cooldownMs:450})}playWingsToggle(t=!0){return this._playSfx("wings_deploy",{gain:t?.85:.48,playbackRate:t?1.04:.76,cooldownMs:220})}playSwordToggle(){return this._playSfx("sword_latch",{gain:.78,pitchJitter:.04,cooldownMs:160})}playSwordWave(t=1){const e=Ko((t-1)/4);return this._playSfx("sword_wave",{getBuffer:o=>this._waveBuffer??(this._waveBuffer=Ll(o,!1)),gain:.72+.23*e,playbackRate:1.16-.28*e,pitchJitter:.025,cooldownMs:70})}playSwordWaveHit(t=1,e=0){const o=Ko((t-1)/4),a=1/Math.sqrt(1+Math.max(0,Number(e)||0)/540);return this._playSfx("sword_wave_hit",{getBuffer:i=>this._waveHitBuffer??(this._waveHitBuffer=Ll(i,!0)),gain:(.74+.19*o)*a,playbackRate:1.02-.18*o+.09*a,pitchJitter:.018,cooldownMs:55})}playPlanetSplit(){this._playSfx("planet_split",{gain:.93,cooldownMs:300})||this.playStructureImpact(156,1100,!1)}playStructureBurst(t,e){const o=Math.min(.52,t/72)/(1+e/2700);o<.018||this._playSfx("planet_arrive",{gain:o,playbackRate:1.28,pitchJitter:.22,cooldownMs:88})}playStructureImpact(t,e,o){const a=Math.min(.92,t/95)/(1+e/1700);a<.025||this._playSfx(o?"thruster_boost":"planet_arrive",{gain:a,playbackRate:o?.72:.54,pitchJitter:.08,cooldownMs:260})}playSurfToggle(t="surf"){return this._playSfx("sword_latch",{gain:.75,playbackRate:t==="walk"?.84:1.12,cooldownMs:200})}playTargetLock(t=""){const e=String(t||"");return!e||e===this._lastLockSeed?!1:(this._lastLockSeed=e,this._playSfx("target_lock",{gain:.72,pitchJitter:.02,cooldownMs:240}))}resetTargetLock(){this._lastLockSeed=""}playStarMapToggle(t=!0){return this._playSfx("starmap_open",{gain:t?.82:.56,playbackRate:t?1:.86,cooldownMs:180})}playShutter(){return this._playSfx("shutter",{gain:.92,cooldownMs:140})}playUiHover(){return this._playSfx("ui_hover",{gain:.42,pitchJitter:.03,cooldownMs:75})}playUiClick(){return this._playSfx("ui_click",{gain:.68,pitchJitter:.02,cooldownMs:65})}update(t,e=null,o=null){if(e){const a=!!(e.boostActive&&!(o!=null&&o.active));a&&!this._wasBoosting&&this._playSfx("thruster_boost",{gain:.62,pitchJitter:.04,cooldownMs:1100}),this._wasBoosting=a;const i=!!(e.pulseActive&&!(o!=null&&o.active));this._wasPulsing=i}if(this._bgm){const a=o!=null&&o.active?.45:1,i=1-Math.exp(-5*t);this._currentDuck+=(a-this._currentDuck)*i;const s=this.state.muted?0:Ko(this.state.bgmVolume*this._currentDuck),r=1-Math.exp(-6.5*t);this._effectiveBgmVol+=(s-this._effectiveBgmVol)*r,this._setBgmEffectiveGain(this._effectiveBgmVol)}}getDebugState(){return{muted:this.state.muted,bgmVolume:this.state.bgmVolume,sfxVolume:this.state.sfxVolume,unlocked:this._unlocked,bgmReady:!!(this._bgmReady||this._bgm&&this._bgm.readyState>=2),bgmPlaying:!!(this._bgm&&!this._bgm.paused),bgmCurrentTime:this._bgm?Number(this._bgm.currentTime.toFixed(2)):0,expectedCount:Object.keys(li).length,rawCount:this._rawBuffers.size,decodedCount:this._decodedBuffers.size,failedKeys:Array.from(this._failedKeys),playedEvents:[...this._playedEvents]}}}function Ef(n,t,e,o){const a=new Map,i=new oe;for(let r=0;r<t.length;r++){const c=t[r];a.has(c)||a.set(c,a.size),t[r]=a.get(c)}const s=n.attributes.position.count;for(const[r,c]of Object.entries(n.attributes)){const l=c.itemSize,u=new c.array.constructor(a.size*l);for(const[d,m]of a)if(d<s)for(let p=0;p<l;p++)u[m*l+p]=c.array[d*l+p];else{const{a:p,b:h,t:f}=e[d-s];for(let v=0;v<l;v++)u[m*l+v]=$.lerp(c.array[p*l+v],c.array[h*l+v],f)}i.setAttribute(r,new Ct(u,l,c.normalized))}return i.setIndex(t),(o==null?void 0:o.length)>1&&(i.userData.partEnds=Uint32Array.from(o)),i}function Nf(n,t,e,o,a,i){const s=[],r=[];for(let c=0;c<3;c++){const l=(c+1)%3,u=t[c],d=t[l];if(u>=0&&s.push(n[c]),u<=0&&r.push(n[c]),u*d<0){const m=i+a.length;a.push({a:n[c],b:n[l],t:u/(u-d)}),s.push(m),r.push(m)}}for(let c=2;c<s.length;c++)e.push(s[0],s[c-1],s[c]);for(let c=2;c<r.length;c++)o.push(r[0],r[c-1],r[c])}function Lf(n,t,e,o){var b;const a=n.attributes.position,i=(b=n.index)==null?void 0:b.array,s=n.userData.partEnds||[(i==null?void 0:i.length)??a.count],r=[],c=[],l=new Map([[0,[]]]),u=l.get(0);function d(M){return l.has(M)||l.set(M,[]),l.get(M)}const m=new z,p=new z,h=new z,f=new _o,v=new z,g=new z,_=new z;let x=0;for(const M of s){f.makeEmpty();for(let A=x;A<M;A++)f.expandByPoint(m.fromBufferAttribute(a,i?i[A]:A).applyMatrix4(t));const y=o>=x&&o<M;f.getCenter(p),f.getSize(h);const w=Math.max(h.x,h.z),C=!e.sky&&f.min.y<0&&f.max.y>0,P=w>e.radius*1.65||h.y>e.step*1.8,k=u.length;if(!y&&!e.intersects(f)||!P&&!C){const A=y?e.id(p,!0):e.id(p),R=d(A);for(let F=x;F<M;F++)R.push(i?i[F]:F)}else for(let A=x;A<M;A+=3){const R=i?i[A]:A,F=i?i[A+1]:A+1,I=i?i[A+2]:A+2;if(v.fromBufferAttribute(a,R).applyMatrix4(t),g.fromBufferAttribute(a,F).applyMatrix4(t),_.fromBufferAttribute(a,I).applyMatrix4(t),m.copy(v).add(g).add(_).multiplyScalar(1/3),C&&Math.min(v.y,g.y,_.y)<0&&Math.max(v.y,g.y,_.y)>0){m.y=0;const E=e.id(m,A===o);if(E){Nf([R,F,I],[v.y,g.y,_.y],d(E),u,c,a.count);continue}}d(e.id(m,A===o)).push(R,F,I)}u.length>k&&r.push(u.length),x=M}if(l.size===1)return null;const S=new Map;for(const[M,y]of l)y.length&&S.set(M,Ef(n,y,c,M===0?r:null));return S}function Gf(n,t,e,o){const a=new Ut().setFromUnitVectors(new z(0,1,0),e),i=new zt().makeRotationFromQuaternion(a).setPosition(n.point).invert(),s=t?o*.55:Math.max(95,o*1.1),r=new z;return{sky:t,radius:o,inverse:i,step:s,intersects(c){return c.clampPoint(r.set(0,0,0),r),t?r.lengthSq()<o*o:c.max.y>=0&&r.x**2+r.z**2<=(o*1.5)**2},id(c,l=!1){if(t)return!l&&c.lengthSq()>o*o?0:1+Math.floor((Math.atan2(c.z,c.x)+Math.PI)*(3/Math.PI))%6+(c.y>0?6:0);const u=o+Math.min(o*.5,Math.max(0,c.y)*.18);return!l&&(c.y<0||c.x*c.x+c.z*c.z>u*u)?0:1+$.clamp(Math.floor(c.y/s),0,9)*2+(c.x+.36*c.z>0?1:0)}}}function Mn(n){var t;return n.isMesh&&!n.isSkinnedMesh&&((t=n.geometry)==null?void 0:t.attributes.position)&&n.material&&!Array.isArray(n.material)&&n.material.visible&&!n.material.transparent&&!n.material.userData.isWater}function Wf(n,t,e){const o=new Pt(t,n.material);return o.castShadow=n.castShadow,o.receiveShadow=n.receiveShadow,o.matrixAutoUpdate=!1,o.matrix.copy(e),o}function Of(n,t,{sky:e,up:o,radius:a,owned:i}){const s=Gf(t,e,o,a),r=new Map;function c(f,v){r.has(f)||r.set(f,new Mt),r.get(f).add(v)}const l=new zt,u=new zt,d=new z,m=new zt,p=new zt().makeScale(0,0,0);n.traverseVisible(f=>{if(!Mn(f)||f.userData.support)return;const v=f.geometry;if(f.isInstancedMesh){v.boundingBox||v.computeBoundingBox();const _=new Map;for(let x=0;x<f.count;x++){if(f.getMatrixAt(x,l),l.elements[0]===0&&l.elements[1]===0&&l.elements[2]===0)continue;u.multiplyMatrices(f.matrixWorld,l),v.boundingBox.getCenter(d).applyMatrix4(u).applyMatrix4(s.inverse);const S=s.id(d,f===t.object&&t.instanceId===x);S&&(_.has(S)||_.set(S,[]),_.get(S).push(l.clone()),f.setMatrixAt(x,p))}for(const[x,S]of _){const b=new za(v,f.material,S.length);b.matrixAutoUpdate=!1,b.matrix.copy(f.matrixWorld),b.castShadow=f.castShadow,b.receiveShadow=f.receiveShadow,S.forEach((M,y)=>b.setMatrixAt(y,M)),c(x,b)}_.size&&(f.instanceMatrix.needsUpdate=!0);return}if(m.multiplyMatrices(s.inverse,f.matrixWorld),f!==t.object&&(v.boundingBox||v.computeBoundingBox(),!s.intersects(v.boundingBox.clone().applyMatrix4(m))))return;const g=Lf(v,m,s,f===t.object?t.faceIndex*3:-1);if(g){for(const[_,x]of g)i.add(x),_===0?f.geometry=x:c(_,Wf(f,x,f.matrixWorld));g.has(0)||(f.visible=!1),i.delete(v)&&v.dispose()}});const h=[];for(const[f,v]of r){const g=Math.floor((f-1)/2);h.push({node:v,delay:e?f%3*.045:g*.14+f%2*.075})}return h}const Gl=new WeakMap,_s=new z,ci=new z,ui=new z,Va=new zt,di=new zt,Uf=new Cn,hi=new z,ua=new F0,mi=new _o,fi=new z,pi=new z;function Hf(n){let t=Gl.get(n);if(t)return t;t=[];const{index:e,drawRange:o,attributes:{position:a}}=n,i=Math.min((e==null?void 0:e.count)??a.count,o.start+o.count);for(let s=o.start;s<i;s+=96){const r=new _o,c=Math.min(s+96,i);for(let l=s;l<c;l++)r.expandByPoint(_s.fromBufferAttribute(a,e?e.getX(l):l));t.push({start:s,stop:c,box:r})}return Gl.set(n,t),t}const ws=new z,un=new z,Ui=new z,Wl=new Ut,Ol=new _o;function Vf(n,t){const e=n.geometry;e.boundingBox||e.computeBoundingBox();const{index:o,attributes:{position:a}}=e,i=(s,r)=>s.fromBufferAttribute(a,o?o.getX(r):r);for(let s=0;s<(n.isInstancedMesh?n.count:1);s++){if(n.isInstancedMesh?(n.getMatrixAt(s,Va),Va.premultiply(n.matrixWorld)):Va.copy(n.matrixWorld),di.copy(Va).invert(),ua.origin.copy(ws).applyMatrix4(di),hi.copy(un).applyMatrix4(di),mi.makeEmpty().expandByPoint(ua.origin).expandByPoint(hi),!mi.intersectsBox(e.boundingBox))continue;ua.direction.subVectors(hi,ua.origin);const r=ua.direction.lengthSq();ua.direction.normalize();for(const c of Hf(e))if(mi.intersectsBox(c.box))for(let l=c.start;l+2<c.stop;l+=3){if(i(_s,l),i(ci,l+1),i(ui,l+2),!ua.intersectTriangle(_s,ci,ui,!0,fi))continue;const u=fi.distanceToSquared(ua.origin);if(u<1e-10*r||u>r)continue;pi.crossVectors(ci.sub(_s),ui.sub(_s)).applyNormalMatrix(Uf.getNormalMatrix(Va));const d=-Ui.dot(pi)/t;if(d>7)return{point:fi.clone().applyMatrix4(Va),normal:pi.clone(),speed:d}}}}function Ul(n,t,e){Wl.copy(t.beforeRotation).invert();for(const o of n.witnesses)if(ws.copy(o.point).applyQuaternion(n.beforeRotation).add(n.beforePosition),ws.sub(t.beforePosition).applyQuaternion(Wl).applyQuaternion(t.node.quaternion).add(t.node.position),un.copy(o.point).applyQuaternion(n.node.quaternion).add(n.node.position),Ui.subVectors(un,ws),!(Ui.lengthSq()<(7*e)**2)&&(Ol.makeEmpty().expandByPoint(ws).expandByPoint(un),!!Ol.intersectsBox(t.box))){t.synced||(t.node.updateWorldMatrix(!0,!0),t.synced=!0);for(const a of t.meshes){const i=Vf(a,e);if(i)return i}}}function Zf(n,t,e){for(let o=0;o<n.length;o++){const a=n[o];if(!(!a.node.visible||a.burning))for(let i=o+1;i<n.length;i++){const s=n[i];if(!s.node.visible||s.burning||a.burning||a.struck.has(s)||!(a.moved||s.moved)||!a.sweptBox.intersectsBox(s.sweptBox))continue;const r=Ul(a,s,t)??Ul(s,a,t);if(!r)continue;a.struck.add(s);const c=a.size<s.size?a:s;e({...r,pair:!0,body:c,node:c.node,size:c.size,sky:c.sky,otherSize:Math.max(a.size,s.size)})}}}const Hi=27,{clamp:zs,smoothstep:Rs}=$,Do=new z,ko=new z,Za=new z,an=new z,vi=new z,Hl=new z,Bs=new Ut,Ms=[];for(let n=-1;n<=1;n++)for(let t=-1;t<=1;t++)for(let e=-1;e<=1;e++)(n||t||e)&&Ms.push(new z(n,t,e).normalize());function Yf(n){n.updateWorldMatrix(!0,!0);const t=new zt().compose(n.position,n.quaternion,new z(1,1,1)).invert(),e=new zt,o=new zt,a=new _o,i=[],s=[];let r=0;const c=Ms.map(()=>new z),l=Ms.map(()=>-1/0),u=new z,d=new z,m=new z;let p=0;function h(M){const y=M.lengthSq();p=Math.max(p,y),a.expandByPoint(M);for(let w=0;w<Ms.length;w++){const C=M.dot(Ms[w]);(C>l[w]||C===l[w]&&y<c[w].lengthSq())&&(l[w]=C,c[w].copy(M))}}n.traverseVisible(M=>{var F;const y=M.geometry,w=(F=y==null?void 0:y.attributes)==null?void 0:F.position;if(!M.isMesh||!w)return;i.push(M);const{index:C,drawRange:P}=y,k=Math.min((C==null?void 0:C.count)??w.count,P.start+P.count),A=3*Math.max(1,Math.ceil((k-P.start)/384)),R=(I,E)=>I.fromBufferAttribute(w,C?C.getX(E):E).applyMatrix4(e);for(let I=0;I<(M.isInstancedMesh?M.count:1);I++){e.multiplyMatrices(t,M.matrixWorld),M.isInstancedMesh&&(M.getMatrixAt(I,o),e.multiply(o));for(let E=P.start;E+2<k;E+=A){h(R(u,E)),h(R(d,E+1)),h(R(m,E+2)),r++;const D=r<=64?r-1:(Math.imul(r,2654435761)>>>0)%r;D<64&&(s[D]??(s[D]=new z)).addVectors(u,d).add(m).multiplyScalar(1/3),k-P.start<=72&&(h(ko.lerpVectors(u,d,.5)),h(ko.lerpVectors(d,m,.5)),h(ko.lerpVectors(m,u,.5)))}}});const v=c.filter((M,y)=>c.findIndex(w=>M.equals(w))===y).map(M=>({point:M,sample:new z,height:null,wet:!1})),{x:g,y:_,z:x}=a.getSize(new z),S=Math.max(.1,g,_,x),b=(M,y)=>12/Math.max(M*M+y*y,S*S*.0025);return{meshes:i,samples:s,bounds:a,witnesses:v,size:S,radius:Math.max(.05,Math.sqrt(p)),invInertia:new z(b(_,x),b(x,g),b(g,_))}}function Vi(n,t,e){t.isRingworld?e.set(0,t.R-n.y,-n.z):e.copy(n);const o=e.length();return o>0?e.divideScalar(o):e.set(0,1,0),t.isRingworld?t.R-o:o-t.R}function Vl(n,t,e){const o=Math.max(0,n/t.R);if(t.isRingworld){const a=Math.abs(e.x)/t.R;return(1-Rs(a,Math.PI/6,.63))*(1-o)*Rs(n/t.R,-.15,-.04)}return(1-Rs(o,.56,1.5))/((1+o)*(1+o))}function sn(n,t,e=!1){const{node:o,contact:a,size:i}=n,s=t.evaluator;a.gap=1/0;const r=zs(i*.035,.35,8);for(const c of n.witnesses){if(ko.copy(c.point).applyQuaternion(o.quaternion),Za.addVectors(o.position,ko),s.isRingworld&&Math.abs(Za.x)>Math.PI/6*s.R)continue;const l=Vi(Za,s,an);if(vi.copy(Za).addScaledVector(an,-l),e||c.height===null||vi.distanceToSquared(c.sample)>r*r){const d=t.getSurfaceInfoAtWorldPos(Za);c.sample.copy(vi),c.wet=d.isWater,c.height=d.isWater?s.waterLevel:l-d.altitude}const u=l-c.height;u<a.gap&&(a.gap=u,a.offset.copy(ko),a.normal.copy(an),a.point.copy(Za).addScaledVector(an,-u),a.wet=c.wet)}return a}function jf(n,t){const{node:e,contact:o,witnesses:a,size:i}=n;if(o.gap>Math.max(.5,i*.012))return null;const s=-o.offset.dot(Do);if(s<.1)return null;let r=0;for(const c of a)ko.copy(c.point).applyQuaternion(e.quaternion),ko.dot(Do)+s<i*.04&&(r=Math.max(r,ko.dot(t)));return r>s*.85?null:{arm:t.clone().multiplyScalar(r).addScaledVector(Do,-s),initial:e.quaternion.clone(),angle:Math.atan2(r,s)+.25,duration:zs(.62*Math.sqrt(2*s/Hi),.5,3)}}function qf(n){const{hinge:t,node:e,tipAxis:o,angularVelocity:a}=n,i=Math.min(1,n.age/t.duration);Bs.setFromAxisAngle(o,t.angle*i*i),ko.copy(t.arm).applyQuaternion(Bs),e.position.copy(n.start).add(t.arm).sub(ko),e.quaternion.multiplyQuaternions(Bs,t.initial),a.copy(o).multiplyScalar(2*t.angle*i/t.duration),n.velocity.crossVectors(ko,a),i===1&&(n.hinge=null)}const gi=new z,yi=new z,$f=new z;function Zl(n,t,e,o=1/0){const a=n.node.quaternion;gi.crossVectors(n.contact.offset,t),yi.copy(gi).applyQuaternion(Bs.copy(a).invert()).multiply(n.invInertia).applyQuaternion(a);const i=Math.min(o,e/(1+yi.dot(gi)));return n.velocity.addScaledVector(t,i),n.angularVelocity.addScaledVector(yi,i),i}function Zi(n){return $f.crossVectors(n.angularVelocity,n.contact.offset).add(n.velocity)}function Xf(n,t){const{node:e,velocity:o,angularVelocity:a,contact:i}=n,{normal:s,gap:r,wet:c}=i;e.position.addScaledVector(s,-r);const l=-Zi(n).dot(s);if(l>0){const d=c||l<5?0:.09,m=Zl(n,s,l*(1+d)),p=Zi(n).projectOnPlane(s),h=p.length();h>1e-6&&Zl(n,p.multiplyScalar(-1/h),h,m*.65)}const u=Math.exp(-(n.tipping?.05:c?5.5:2.5)*t);return o.multiplyScalar(u),a.multiplyScalar(u),l}class Qf{constructor({planet:t,onImpact:e}){this.planet=t,this.onImpact=e,this.bodies=[],this._settled=0}get activeCount(){return this.bodies.length-this._settled}get settledCount(){return this._settled}clear(){this.bodies.length=0,this._settled=0}remove(t){const e=this.bodies.indexOf(t);return e===-1?!1:(this.bodies.splice(e,1),t.phase==="settled"&&this._settled--,!0)}add(t,{sky:e=!1,delay:o=0,origin:a,drift:i,tilt:s}={}){const r=Yf(t),c=this.planet.evaluator,l=Vi(t.position,c,Do),u=(s==null?void 0:s.clone())??t.position.clone().sub(a??t.position);u.projectOnPlane(Do),u.lengthSq()<1e-6&&(u.set(1,0,0),Math.abs(Do.x)>.9&&u.set(0,0,1),u.projectOnPlane(Do)),u.normalize();const d=new z().crossVectors(Do,u),m=zs(Math.sqrt(Hi/r.size),.09,1.4),p=new z,h=new z;e&&(i?p.copy(i):p.copy(u).multiplyScalar(zs(Math.sqrt(r.size),4,30)),h.copy(d).multiplyScalar(m*.44).addScaledVector(Do,m*.19));const f={...r,node:t,sky:e,delay:o,velocity:p,angularVelocity:h,spin:m,tipAxis:d,beforePosition:t.position.clone(),beforeRotation:t.quaternion.clone(),box:new _o,sweptBox:new _o,struck:new WeakSet,start:t.position.clone(),age:0,impacted:!1,supported:0,phase:o>0?"waiting":Vl(l,c,t.position)>0?"falling":"drifting",contact:{offset:new z,normal:new z,point:new z}};return!e&&l-r.radius<c.R*.18&&(sn(f,this.planet),f.hinge=jf(f,u),f.tipping=!!f.hinge),this.bodies.push(f),f}update(t){if(!(t>0)||!this.activeCount)return;const e=Math.min(t,.125),o=Math.ceil(e*60),a=e/o,i=this.bodies.length>1&&this.onImpact;for(const s of this.bodies){const{node:r}=s;if(s.moved=!1,i&&(s.beforePosition.copy(r.position),s.beforeRotation.copy(r.quaternion),s.synced=!1,r.updateMatrix(),s.box.copy(s.bounds).applyMatrix4(r.matrix),s.sweptBox.copy(s.box)),s.phase!=="settled"){for(let c=0;c<o&&s.phase!=="settled";c++){const l=Math.min(a,Math.max(0,s.delay));s.delay-=l,a>l&&this._advance(s,a-l)}s.age>0&&(r.updateMatrix(),i&&(s.box.copy(s.bounds).applyMatrix4(r.matrix),s.sweptBox.union(s.box),s.moved=s.age>.12))}}i&&Zf(this.bodies,e,this.onImpact)}_advance(t,e){var b,M;const{node:o,sky:a,velocity:i,angularVelocity:s,size:r,radius:c}=t,l=this.planet.evaluator,u=Vi(o.position,l,Do),d=Vl(u,l,o.position);if(t.age+=e,t.phase=d>0?"falling":"drifting",t.hinge){qf(t);return}const m=a?1:Rs(t.age,0,.82);m<1&&s.addScaledVector(t.tipAxis,t.spin*1.6*e*(1-m)),i.addScaledVector(Do,-Hi*d*m*e);const p=(b=this.planet.planetSpec)==null?void 0:b.atmosphere;if((p==null?void 0:p.enabled)!==!1&&d>0){const y=1-Rs(u,0,(p==null?void 0:p.height)??l.R*.3),w=y*.00175/Math.cbrt(Math.max(1,r/12));i.multiplyScalar(1/(1+i.length()*w*e)),s.multiplyScalar(Math.exp(-.09*y*e))}o.position.addScaledVector(i,e);const h=s.length();if(h>1e-7&&(Hl.copy(s).divideScalar(h),o.quaternion.premultiply(Bs.setFromAxisAngle(Hl,h*e)).normalize()),!d||u-c>Math.max(l.R*.18,(l.reliefScale||0)*3))return;const f=sn(t,this.planet);if(f.gap>0){f.gap>.3&&(t.supported=0);return}const v=t.start.distanceTo(o.position),g=!t.impacted&&(a||t.age>.5&&v>zs(r*.015,.08,2)),_=t.tipping?3:.75;if(g&&-Zi(t).dot(f.normal)>_&&sn(t,this.planet,!0).gap>0)return;const x=Xf(t,e);if(g&&x>_&&(t.impacted=!0,(M=this.onImpact)==null||M.call(this,{body:t,node:o,point:f.point.clone(),normal:f.normal.clone(),speed:x,size:r,sky:a})),t.tipping&&!t.impacted&&t.age<8)return;t.tipping=!1,t.supported+=e;const S=i.length()+s.length()*c<1.2;m===1&&(t.supported>.45&&S||t.supported>3.5)&&(sn(t,this.planet,!0),o.position.addScaledVector(f.normal,-f.gap),i.setScalar(0),s.setScalar(0),t.phase="settled",this._settled++)}}const{clamp:Yl}=$;function Kf(n,t,e){const o={value:0},a={value:new z},i=new Map,s=[];for(const c of n.meshes){const l=c.material;if(!(!(l!=null&&l.isShaderMaterial)||!l.fragmentShader.includes("varying vec3 vWorldPos"))){if(!i.has(l)){const u=new It({vertexShader:l.vertexShader,defines:{...l.defines},side:l.side,uniforms:{...l.uniforms,burnCentre:a,burnFront:o,burnSpan:{value:e}},fragmentShader:`
          #define main intactHull
          ${l.fragmentShader}
          #undef main
          uniform vec3 burnCentre;
          uniform float burnSpan, burnFront;
          void main() {
            vec3 q = (vWorldPos - burnCentre) / burnSpan;
            float edge = length(q) - burnFront;
            float irregular = dot(sin(q.xyz*41.+sin(q.zxy*86.)), cos(q.yzx*68.));
            edge += irregular * .021;
            if (edge < 0.) discard;
            intactHull();
            float hot = exp(-edge*21.);
            gl_FragColor.rgb += vec3(5.9,.79,.035)*hot + vec3(5.,4.,1.3)*hot*hot*hot;
          }
        `});i.set(l,u)}s.push([c,l]),c.material=i.get(l)}}const r=c=>{a.value.copy(t).applyQuaternion(n.node.quaternion).add(n.node.position),o.value=c*1.08};return r(0),{update:r,dispose(){for(const[c,l]of s)c.material=l;for(const c of i.values())c.dispose()}}}function Jf(n){var _;const{point:t,body:e,speed:o,size:a,pair:i,sky:s}=n,{node:r,samples:c,witnesses:l}=e,u=i?a<n.otherSize*.48&&o>32:o>(s?46:68),d=t.clone().sub(r.position).applyQuaternion(r.quaternion.clone().invert()),m=c.concat(l.map(x=>x.point)).map(x=>({p:x,distance:x.distanceTo(d)})).sort((x,S)=>x.distance-S.distance),p=(_=m.at(-1))==null?void 0:_.distance;if(!p)return null;const h=u?Yl(.47+Math.sqrt(a)*.011,.55,1.08):.38,f=u?Yl(Math.round(Math.sqrt(a)*.16),3,8):i||o<17?1:2,v=[];let g=0;for(let x=1;x<=f;x++){const S=(x-.24)/f*(u?1:.34),b=p*S,M=m.reduce((y,w)=>Math.abs(w.distance-b)<Math.abs(y.distance-b)?w:y);M.distance<g+p*.055||!u&&M.distance>p*.45||(v.push({p:M.p,time:h*M.distance/p/(u?1.08:.45)}),g=M.distance)}return u&&(e.burning=!0,e.velocity.multiplyScalar(.32),e.angularVelocity.multiplyScalar(.24)),{body:e,event:n,consume:u,duration:h,sites:v,age:0,hull:u?Kf(e,d,p):null}}const tp=new z(0,1,0),ep=6,op=18,{clamp:Pa}=$;function ap(){const t=new Uint8Array(32768);let e=713;for(let a=0;a<t.length;a++)e=Math.imul(e,1664525)+1013904223,t[a]=e>>>24;const o=new Jl(t,32,32,32);return o.format=D0,o.wrapS=o.wrapT=o.wrapR=Ja,o.minFilter=o.magFilter=Me,o.needsUpdate=!0,o}const sp=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float uAge, uRadius, uEnergy, uSeed, uFall, uGlint;
  uniform bool uBreak, uWater, uSky, uBlast;

  // Golden angle spacing puts even small showers all around the local up axis.
  vec4 scatter(float i) {
    vec4 r = fract((i + uSeed) * vec4(.1031, .1137, .0973, .1099));
    r += dot(r, r.wzxy + 31.32);
    return fract((r.xxyz + r.yzzw) * r.zywx);
  }
  vec3 radial(float i, float jitter) {
    float a = 2.399963 * i + uSeed + jitter * .42;
    return vec3(cos(a), 0., sin(a));
  }
  vec3 viewPoint(vec3 p) {
    return (modelViewMatrix * vec4(p, 1.)).xyz;
  }
`,np=`
  uniform vec3 uLocalUp;
  varying vec3 vColor;
  void main() {
    float i = float(gl_InstanceID);
    vec4 r = scatter(i + 200.);
    vec3 dir = radial(i, r.x);
    float time = max(0., uAge - .10 * r.z);
    float life = .52 + 1.15 * r.y;
    float t = min(1., time / life);
    vec3 p = dir * (.025 + time * (.14 + .45 * r.z)) * (uBlast ? 1.46 : 1.);
    p.y = .02 + (uBreak ? .19 : .5 * uFall) * time * life;
    p -= .5 * uFall * time * time * uLocalUp;

    // Tumble the splinters around individual tilted axes, with depth-writing facets.
    vec3 axis = normalize(dir + vec3(0., r.z, 0.));
    float angle = 6.283 * r.w + time * (3. + 8. * r.x);
    float c = cos(angle), s = sin(angle);
    vec3 aspect = vec3(.45 + .6 * r.z, .25 + .5 * r.x, 1. + 2. * r.y);
    vec3 q = position * aspect;
    q = q*c + cross(axis, q)*s + axis*dot(axis, q)*(1.-c);
    float scale = (.005 + .011 * r.w) * (1. - smoothstep(.76, 1., t));
    p += q * scale * (uBlast ? 1.9 : uBreak ? 1.45 : 1.);
    vec3 n = normalize(normal / aspect);
    n = n*c + cross(axis, n)*s + axis*dot(axis, n)*(1.-c);
    vec3 alloy = uSky ? vec3(.24,.33,.42) : vec3(.26,.215,.17);
    vColor = alloy * (.2 + 1.4 * max(0., dot(n, vec3(.36,.8,.48))));
    if (uBlast) {
      vColor += vec3(8.,1.6,.12) * r.x * exp(-3.7*time);
    } else if (!uBreak && !uWater) {
      vColor += vec3(3., .68, .09) * uEnergy * r.x * exp(-6. * time);
    }
    gl_Position = projectionMatrix * vec4(viewPoint(p), 1.);
    #include <logdepthbuf_vertex>
  }
`,ip=`
  #include <logdepthbuf_pars_fragment>
  varying vec3 vColor;
  void main() {
    #include <logdepthbuf_fragment>
    gl_FragColor = vec4(vColor, 1.);
  }
`,rp=`
  varying vec2 vUv;
  varying vec4 vPuff;
  varying float vHeight;
  void main() {
    float i = float(gl_InstanceID);
    vec4 r = scatter(i);
    vec3 dir = radial(i, r.z);
    bool skirt = !uBlast && mod(i, 2.) < .5;
    float delay = (uBlast ? .36 : skirt ? .06 : .24) * r.x;
    float life = (skirt ? 1.12 : 1.94) + r.w * .88;
    if (uWater || uBreak) life *= .62;
    float t = clamp((uAge - delay) / life, 0., 1.);
    float spread = 1. - pow(1. - t, 4.);
    float reach = skirt ? .36 + .4 * r.y : .07 + .26 * r.y;
    float lift = skirt ? .035 + .09 * r.x : .29 + .46 * r.x;
    vec3 center = dir * (.035 + reach * spread);
    center.y = .012 + lift * (.34 * spread + .66 * t);
    if (uWater) center.y = .01 + lift * 2.36 * t * (1. - t);
    float extent = (skirt ? .25 : .26) * (.64 + r.z * .62) * (.14 + .60 * spread + .48 * t);
    if (uBlast) {
      float grow = 1.-pow(1.-t,8.);
      extent = (.18+.31*r.z)*(.18+.82*grow);
      center = dir * (.09+.39*r.y)*grow;
      center.y = (.01+.39*r.x)*grow + .39*t;
    }
    if (uWater) extent *= skirt ? .92 : .63;
    center.y = max(center.y, .24 * extent);
    vec3 p = viewPoint(center);
    float radius = extent * uRadius;
    float fade = smoothstep(0., .045, t) * (1. - smoothstep(.32, 1., t));
    // Fade through a nearby cloud instead of drawing a screen-sized quad.
    fade *= smoothstep(.75, 1.75, -p.z / max(.001, radius));
    // Orient the footprint along the surface, including on the far side of
    // the planet. Viewed from above the same footprint projects to a circle.
    vec2 up = modelViewMatrix[1].xy / uRadius;
    float sideView = length(up);
    vec2 y = sideView > .001 ? up / sideView : vec2(0.,1.);
    vec2 x = vec2(y.y,-y.x);
    float aspect = skirt ? .48 : (uWater ? 2.32 : 1.);
    vec2 offset = x * position.x + y * position.y * mix(1., aspect, sideView);
    if (uWater && !skirt) {
      offset += (mat3(modelViewMatrix)*dir).xy / uRadius * position.y * .82;
    }
    vHeight = uBlast ? 1. : center.y / extent + dot(offset, up);
    p.xy += offset * radius * step(.001, fade);
    vUv = x * position.x + y * position.y;
    vPuff = vec4(fade, t, r.x * 11., skirt ? .74 : 1.);
    gl_Position = projectionMatrix * vec4(p, 1.);
    #include <logdepthbuf_vertex>
  }
`,lp=`
  #include <logdepthbuf_pars_fragment>
  uniform highp sampler3D uNoise;
  uniform float uAge, uEnergy;
  uniform bool uBreak, uWater, uSky, uBlast;
  varying vec2 vUv;
  varying vec4 vPuff;
  varying float vHeight;
  void main() {
    float z2 = 1. - dot(vUv, vUv);
    if (z2 <= 0. || vHeight <= 0.) discard;
    float z = sqrt(z2);
    vec3 shell = vec3(vUv, z) * mat3(viewMatrix);
    float t = vPuff.y;
    vec3 p = shell * (.075 + .036*t) + vPuff.z + vec3(.025,-.042,.016) * t;
    float body = texture(uNoise, p).r;
    float curl = texture(uNoise, p*2.37 + .048*body).r;
    float grain = texture(uNoise, p*6.4 + .039*curl).r;
    float density = .53*body + .31*curl + .16*grain;
    float opacity = smoothstep(.10, .80, z2 + 1.27 * (density - .53)) * z;
    opacity *= smoothstep(0., .31, vHeight);
    opacity *= vPuff.x * vPuff.w * (uBreak ? .43 : .85);
    float light = clamp(.48 + .26*vUv.y + .21*z + .67*(density-.5), 0., 1.);
    vec3 tint = uSky ? vec3(.35,.39,.44) : vec3(.56,.43,.32);
    vec3 smoke = mix(vec3(.052,.045,.041), tint, light);
    if (uBlast) {
      float flame = clamp(1.14-1.44*t-1.12*(1.-z)+2.7*(density-.54),0.,1.);
      float fuel = flame * (1.-smoothstep(.04,.57,t));
      vec3 fire = vec3(5.8*fuel*fuel, 1.27*pow(fuel,4.), .14*pow(fuel,8.));
      smoke = vec3(.058,.042,.036)*(.43+light) + fire;
      opacity *= 1.-smoothstep(.57,.95,t);
    } else if (uWater) {
      smoke = mix(vec3(.08,.32,.47), vec3(1.6,2.1,2.5), light);
    } else if (!uBreak) {
      float heat = uEnergy * exp(-4.8*uAge) * smoothstep(.16,.7,density);
      smoke += vec3(5.8,1.38,.14) * heat;
    }
    #include <logdepthbuf_fragment>
    gl_FragColor = vec4(smoke, opacity);
  }
`,cp=`
  uniform float uSag;
  varying vec3 vWave;
  varying vec2 vSurface;
  void main() {
    float t = clamp(uAge / (uWater ? 1.56 : .94), 0., 1.);
    vec2 d = normalize(position.xy);
    float a = atan(d.y,d.x) + uSeed;
    float crest = .54*sin(9.*a) + .32*sin(17.*a+4.*t) + .14*cos(31.*a);
    float r = (.048 + 1.06*t*(2.-t)) * length(position.xy) * (1.+.026*crest);
    float h = .012 + .014 * (1. + crest) * (1.-t) - uSag * r*r;
    vec3 p = vec3(d.x*r, h, d.y*r);
    vSurface = p.xz;
    vWave = vec3(2.*length(position.xy)-1., t, crest);
    gl_Position = projectionMatrix * vec4(viewPoint(p),1.);
    #include <logdepthbuf_vertex>
  }
`,up=`
  #include <logdepthbuf_pars_fragment>
  uniform highp sampler3D uNoise;
  uniform float uEnergy;
  uniform bool uWater;
  varying vec3 vWave;
  varying vec2 vSurface;
  void main() {
    float x = vWave.x;
    float rim = 1. - smoothstep(.012,.084,abs(x-.89));
    float wake = smoothstep(.02,.62,x) * (1.-smoothstep(.62,.97,x));
    wake *= .26 + .15*sin(41.*x+5.*vWave.z);
    float opacity = (rim+wake) * (.73+.25*vWave.z) * (1.-vWave.y);
    opacity *= smoothstep(.13,.73, texture(uNoise, vec3(vSurface*1.33,vWave.y*.14)).r);
    vec3 tint = uWater ? vec3(.66,1.62,2.3) : vec3(1.68,.96,.48);
    #include <logdepthbuf_fragment>
    gl_FragColor = vec4(tint * (.32+uEnergy), opacity);
  }
`,dp=`
  varying vec2 vUv;
  varying float vAlpha, vCore;
  void main() {
    float i = float(gl_InstanceID);
    vUv = position.xy;
    vCore = i < .5 ? 1. : 0.;
    vec3 p;
    if (i < .5) {
      p = viewPoint(vec3(0., uBreak ? 0. : .062, 0.));
      vec2 extent = vec2(.62,.33) * uRadius;
      if (uBreak) {
        // A thin glint stays legible at orbital distances, without a flash halo.
        extent = max(vec2(.14,.067) * uRadius, vec2(.009,.006) * -p.z);
        p.z += min(.008 * uRadius, max(0., -p.z * .002));
      }
      p.xy += position.xy * extent * step(.001, uGlint);
      vAlpha = uGlint * smoothstep(.28, .87, -p.z / uRadius);
    } else {
      vec4 r = scatter(i + 100.);
      vec3 dir = radial(i, r.y);
      float life = .42 + 1.11 * r.z;
      float time = clamp(uAge - r.w * .14, 0., life);
      float t = time/life;
      vec3 vel = dir * (.26 + .72 * r.x);
      if (uWater) vel *= .62;
      if (uBlast) vel *= 1.76;
      float g = uFall * (uWater ? 1.7 : 1.);
      vec3 center = vel * time;
      center.y = .025 + .5*g*time*(life-time);
      vel.y = g*(.5*life-time);
      p = viewPoint(center);
      vec2 motion = (mat3(modelViewMatrix) * vel).xy;
      vec2 axis = motion / max(.0001, length(motion));
      float width = uRadius * (uWater ? .009 : .004) * (.56 + r.y);
      float trail = min(uRadius*(uBlast ? .16 : .094), .065*length(motion));
      p.xy += axis * (position.x-1.) * trail + vec2(-axis.y,axis.x) * position.y * width;
      vAlpha = smoothstep(0.,.055,t) * (1. - smoothstep(.35,1.,t));
    }
    gl_Position = projectionMatrix * vec4(p,1.);
    #include <logdepthbuf_vertex>
  }
`,hp=`
  #include <logdepthbuf_pars_fragment>
  uniform float uEnergy;
  uniform bool uWater, uBreak;
  varying vec2 vUv;
  varying float vAlpha, vCore;
  void main() {
    vec2 p = abs(vUv);
    vec3 color;
    if (vCore > .5) {
      float line = exp((uBreak ? -7. : -12.)*p.y) * pow(max(0., 1.-p.x), 2.);
      if (uBreak) {
        color = vec3(2.1,3.7,4.8) * line;
      } else {
        float halo = exp(-6.*length(p*vec2(1.9,1.))) * (1.-smoothstep(.72,1.,p.y));
        color = (uWater ? vec3(.49,1.3,1.65) : vec3(3.7,1.14,.24)) * (line + 4.*halo);
        color += vec3(4.,3.,1.8) * halo * halo;
      }
    } else {
      float tip = .5 + .5*vUv.x;
      float streak = smoothstep(0.,.93,tip)*(1.-smoothstep(.8,1.,tip));
      streak *= (1.-smoothstep(0.,.26+.74*tip, p.y));
      color = (uWater ? vec3(.81,1.36,1.86) : vec3(7.,2.08,.27)) * streak;
    }
    #include <logdepthbuf_fragment>
    gl_FragColor = vec4(color, vAlpha * (.3 + uEnergy));
  }
`;function mp(n,t){const e=new Mt;e.name="Mega impact",n.add(e);const o={uNoise:{value:t},uLocalUp:{value:new z}};for(const d of["uAge","uRadius","uEnergy","uSeed","uFall","uGlint","uSag","uWater","uSky","uBreak","uBlast"])o[d]={value:0};function a(d,m,p,h,f,v=ea){d.boundingSphere=new is(new z,2.1);const g=new It({uniforms:o,vertexShader:sp+m,fragmentShader:p,transparent:!!h,depthWrite:!h,blending:f,side:v,forceSinglePass:!0,toneMapped:!1}),_=new Pt(d,g);return _.layers.set(1),_.renderOrder=h,e.add(_),_}const i=new mo(2,2),s=d=>new fn().copy(d),r=a(s(new Ia(1)),np,ip,0,mn),c=a(new Io(.5,1,96,2),cp,up,1,Dt,Tt),l=a(s(i),rp,lp,2,mn),u=a(s(i),dp,hp,3,Dt);return{group:e,uniforms:o,chips:r,ring:c,plume:l,sparks:u}}class fp{constructor(t,{onBurst:e,onConsumed:o}={}){this.scene=t,this.onBurst=e,this.onConsumed=o,this.sequences=new Map,this.blasts=[],this.slots=[],this.noise=null,this.serial=0}impact(t){var a;if((a=t.body)!=null&&a.burning||(t.pair||this._spawn(t,!1),!t.body||t.speed<7)||(this._blast(t,t.point,1),this.sequences.get(t.node)&&t.pair))return;this.retire(t.node);const o=Jf(t);o&&this.sequences.set(t.node,o)}_blast(t,e,o){const{size:a,speed:i,pair:s,sky:r}=t,c=Pa(Math.sqrt(i/110),.34,1),l=Pa(a*(r?.48:.29),4,r?1040:138)*(.55+.45*c)*o;this._spawn({...t,point:e,size:l*(s?.69:1),water:!1},!1,!0)}retire(t){var o;const e=this.sequences.get(t);e&&((o=e.hull)==null||o.dispose(),e.body.burning=!1,this.sequences.delete(t))}fracture(t){this._spawn(t,!0)}_spawn({point:t,normal:e,up:o=e,size:a,speed:i=0,sky:s=!1,water:r=!1,vacuum:c=!1},l,u=!1){if(!this.scene)return;const d=u?this.blasts:this.slots;a=Pa(a,3,1e3);const m=l?.52:Math.sqrt(Pa(i/180,0,1)),p=u?a:l?Pa(.09*a,.9,22):(1.8+2.1*Math.pow(a,.81))*(.49+.84*m)*(s?1.1:1);let h=!l&&d.find(w=>w.group.visible&&!w.uniforms.uBreak.value&&w.uniforms.uAge.value*w.seconds<.16&&w.group.position.distanceToSquared(t)<(.28*Math.max(p,w.priority))**2);if(h&&p<h.priority*1.15)return;h||(h=d.find(w=>!w.group.visible)),!h&&d.length<(u?op:ep)&&(this.noise??(this.noise=ap()),h=mp(this.scene,this.noise),d.push(h));const f=p*(l?.1:1);if(!h&&(h=d.reduce((w,C)=>w.weight<C.weight?w:C),h.weight>f))return;const{group:v,uniforms:g,chips:_,ring:x,plume:S,sparks:b}=h,M=e.clone().normalize();v.position.copy(t),v.quaternion.setFromUnitVectors(tp,M),v.scale.setScalar(p),v.visible=!0,h.priority=h.weight=f,h.seconds=u?.34+.17*m:l?.52:Pa(.38+.108*Math.sqrt(p),.65,2.7),h.flashSeconds=u?.15:l?.13:.17+.09*m,h.hasAir=!c||u,g.uBlast.value=u,h.plumeEnd=u?c?.83:2.36:l||r?2:3.06,g.uWater.value=!l&&r,g.uBreak.value=l,g.uSky.value=s,g.uEnergy.value=m,g.uRadius.value=p,g.uSeed.value=++this.serial%1024*1.317,g.uAge.value=0,g.uGlint.value=1,g.uLocalUp.value.copy(o).normalize().applyQuaternion(v.quaternion.clone().invert()),g.uFall.value=Pa(9.81*h.seconds**2/p,l?.12:.86,1.85);const y=t.length();g.uSag.value=t.dot(M)>.9*y&&y>p?p/(2*y):0,_.visible=b.visible=!0,S.visible=h.hasAir,x.visible=!u&&!l&&!c,_.geometry.instanceCount=l?11:Math.round(15+m*20),b.geometry.instanceCount=l?34:Math.round(32+m*53),S.geometry.instanceCount=u?13:l?6:Math.round(19+m*13)}update(t){var e,o,a;if(t>0){this._advanceSlots(this.slots,t),this._advanceSlots(this.blasts,t);for(const[i,s]of this.sequences){for(s.age+=t,(e=s.hull)==null||e.update(s.age/s.duration);s.sites.length&&s.sites[0].time<=s.age;){const r=s.sites.shift(),c=r.p.clone().applyQuaternion(i.quaternion).add(i.position);this._blast(s.event,c,.66+.32*Math.abs(Math.sin(r.time*28))),(o=this.onBurst)==null||o.call(this,s.event,c)}s.age<s.duration||(this.retire(i),s.consume&&((a=this.onConsumed)==null||a.call(this,s.body)))}}}_advanceSlots(t,e){for(const o of t){const{group:a,uniforms:i}=o;if(!a.visible)continue;const s=i.uAge.value+=e/o.seconds,r=Math.max(0,1-s*o.seconds/o.flashSeconds);i.uGlint.value=i.uBreak.value?r:r*r,o.weight=o.priority*Math.exp(-2*s),o.ring.visible=o.hasAir&&!i.uBlast.value&&!i.uBreak.value&&s<(i.uWater.value?1.56:.94),o.chips.visible=s<1.77,o.sparks.visible=s<1.67,o.plume.visible=o.hasAir&&s<o.plumeEnd,a.visible=o.chips.visible||o.plume.visible}}clear(){for(const t of this.sequences.keys())this.retire(t);for(const t of[...this.slots,...this.blasts])t.group.visible=!1}dispose(){var t;this.clear();for(const{group:e}of[...this.slots,...this.blasts]){e.removeFromParent();for(const o of e.children)o.geometry.dispose(),o.material.dispose()}this.slots.length=this.blasts.length=0,(t=this.noise)==null||t.dispose(),this.noise=this.scene=null}}const Sn=1.36,Zc=1.16,Yc=Math.sin(Sn),jc=96,qc=.32;function pp(){const n=[],t=[],e=[],o=jc,a=16;for(let s=0;s<=o;s++){const r=s/o*2-1,c=Math.sin(Sn*r)/Yc,l=Zc*(1-Math.cos(Sn*r)),u=Math.pow(1-r*r,.76);for(let d=0;d<a;d++){const m=2*Math.PI*d/a,p=(1-Math.cos(m))/2;if(n.push(c,.043*u*Math.sin(m),l+.17*u*p),t.push(r,p),!s)continue;const h=s*a+d,f=s*a+(d+1)%a;e.push(h-a,f-a,h,f-a,f,h)}}const i=new oe;return i.setAttribute("position",new qt(n,3)),i.setAttribute("uv",new qt(t,2)),i.setIndex(e),i}const An=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float uTime, uPower, uEnd, uTravel;
  // The wave travels along -Z. Sweep the entire leading lip back along
  // +Z, limiting its extent to the distance actually flown since release.
  vec2 lip(float x) {
    float a = x * ${Sn};
    return vec2(sin(a)/${Yc}, (1.-cos(a))*${Zc});
  }
  float wakeLength() {
    float radius = max(.001, length(modelMatrix[0].xyz));
    return min(uTravel / radius, 5.8 + 1.2*uPower);
  }
  varying vec2 v;
`,Tn=`
  #include <logdepthbuf_pars_fragment>
  uniform float uTime, uPower, uFade, uEnd;
  varying vec2 v;
  const vec3 ice = vec3(.045, 1.55, 2.85);
  const vec3 gold = vec3(4.4, 1.94, .39);
  float filament(float y, float w) {
    float aa = max(fwidth(y) * .65, .0001);
    return (1. - smoothstep(max(0., w-aa), w+aa, abs(y))) * min(1., w/aa);
  }
`,vp=An+`
  void main() {
    v = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    #include <logdepthbuf_vertex>
  }
`,gp=Tn+`
  void main() {
    float x = v.x, y = v.y;
    float w = max(0., 1. - x*x);
    float a = uTime * 13. - x * 10.;
    float eddy = .5*sin(a) + .29*sin(2.75*a + 6.*y) + .21*cos(41.*x+11.*y);
    float f = y - .028*w*eddy;
    float front = 1.-smoothstep(.065,.36,f);
    float flare = exp(-9.*abs(x-1.03+7.*uTime));
    float density = exp(-3.5*max(0.,f)) * (1.-smoothstep(.57,1.,f));
    vec3 c = vec3(.009,.063,.66) + ice*(.75+.17*eddy+.18*uPower);
    c += ice * front*1.6 + vec3(1.8,3.7,5.2) * flare;
    c += vec3(4.,4.8,6.) * filament(f-.08,.077);
    c += gold * filament(f-.39-.036*sin(a),.034) * (1.25+.7*uPower);
    // The rear surface transmits light from the front. It has no lit rim.
    float fade = smoothstep(0.,.072,w)*uFade*density;
    float opacity = gl_FrontFacing ? .87 : 0.;
    #include <logdepthbuf_fragment>
    gl_FragColor = vec4(c * fade, opacity*fade);
  }
`,yp=An+`
  varying float vLayer, vGain;
  void main() {
    float x = position.x, t = uv.y;
    v = vec2(x,t);
    float dist = wakeLength();
    float layer = float(gl_InstanceID);
    vLayer = layer;
    float side = layer == 0. ? 0. : (layer == 1. ? 1. : -1.);
    vec2 edge = lip(x);
    float phase = 9.*x + 5.*layer - 8.*t + 5.5*uTime;
    float flow = sin(phase) + .46*sin(phase*2.3+13.*x);
    float open = smoothstep(0.,.46,t)*smoothstep(0.,1.45,dist);
    float width = 1. - (.35+.023*dist)*t*t;
    float span = edge.x*(width + .032*flow*open);
    float h = open*(.061*flow + side*(.14+.065*sin(phase*.71)));
    vec3 p = vec3(span,h,edge.y*width + dist*t);
    vec4 viewP = modelViewMatrix * vec4(p,1.);
    vec3 normal = normalize(modelViewMatrix[1].xyz);
    float facing = abs(dot(normal,normalize(viewP.xyz)));
    vGain = mix(.90,1.,smoothstep(.02,.46,facing))*smoothstep(.03,.63,dist);
    gl_Position = projectionMatrix * viewP;
    #include <logdepthbuf_vertex>
  }
`,bp=Tn+`
  varying float vLayer, vGain;
  void main() {
    float x = v.x, t = v.y;
    float flow = t*7.2 - uTime*8.4;
    float strand = x + (.012+.024*t)*sin(x*11.+flow+vLayer*2.6)
                     + .009*sin(23.*x-1.8*flow+vLayer);
    float a = 33.*strand + 2.8*vLayer;
    float wisps = .51 + .24*sin(a) + .16*sin(a*2.37+.52*flow) + .09*cos(a*4.73-flow);
    float end = .62+.32*wisps+.064*sin(x*17.+1.4*flow);
    float soft = 1.-smoothstep(.04,end,t);
    float span = 1.-smoothstep(.83,1.,abs(x));
    float thread = filament(sin(a*.72+.11*flow),.069);
    float fine = filament(sin(a*1.77+.14*flow),.036);
    float beam = pow(max(wisps,0.),3.);
    float core = 1.-step(.5,vLayer);
    float intensity = (core*.38+.09)*(.48+wisps) + beam*.96;
    intensity += (thread*.83+fine*.53)*(.14+wisps);
    float fringe = filament(abs(strand)-.88+.017*sin(flow),.009);
    vec3 col = mix(ice,vec3(.025,.36,2.13),smoothstep(.015,.66,t));
    col *= intensity*(.49+.19*core+.10*uPower);
    col += ice*(.45+.44*wisps)*exp(-14.*t)*core;
    col += gold*(.68*fringe+.27*fine*beam)*(.5+.32*sin(15.*x-flow));
    float fade = uEnd < 0. ? uFade : 1.-smoothstep(.0,${qc},uEnd);
    fade *= span * soft * vGain * mix(.48,1.,core);
    #include <logdepthbuf_fragment>
    gl_FragColor = vec4(col*fade, (.09+.12*wisps)*fade);
  }
`,xp=An+`
  varying vec2 vLight;
  vec4 scatter(float i) {
    vec4 r = fract((i + 2.163) * vec4(.1031,.1137,.0973,.1099));
    r += dot(r, r.wzxy + 31.32);
    return fract((r.xxyz + r.yzzw) * r.zywx);
  }
  void main() {
    v = position.xy;
    float i = float(gl_InstanceID);
    vec4 r = scatter(i);
    vec3 center;
    vec3 axis;
    float len, thick, light;
    if (i < .5 && uEnd >= 0.) {
      // Reuse the first quad as a flash aligned with the cut, slightly
      // in front of the surface. Keep the rest of the scene depth-tested.
      vec3 p = modelViewMatrix[3].xyz;
      float size = length(modelViewMatrix[0].xyz);
      vec2 along = normalize(modelViewMatrix[0].xy);
      p.xy += size * (along * v.x * (.026 + 1.26 * smoothstep(0., .176, uEnd)) + vec2(-along.y, along.x) * v.y * .77);
      p.z += size * .022;
      vLight = vec2(-1., 1.);
      gl_Position = projectionMatrix * vec4(p, 1.);
      #include <logdepthbuf_vertex>
      return;
    } else if (uEnd < 0.) {
      float t = fract(uTime * (1.55+r.y) + r.z);
      float x = (2.*r.x-1.)*.99;
      vec2 edge = lip(x);
      float dist = wakeLength();
      float lag = t*(.15+.76*r.w);
      float width = 1.-(.35+.023*dist)*lag*lag;
      center = vec3(edge.x*width, (r.y-.5)*(.10+.42*lag),
                    edge.y*width + .05 + lag*dist);
      axis = vec3(x*.22*lag, (.5-r.y)*.11, -1.);
      len = .016+(.05+.023*dist)*r.z*r.z;
      thick = .002+.004*r.w;
      light = 3.3*t*(1.-t)*(1.-lag);
    } else {
      float a = i * 2.39996 + .4*r.x;
      float t = min(1., uEnd * (2.1+2.3*r.y));
      axis = vec3(cos(a), sin(a), .25+r.w);
      center = axis * (.017 + (1.-(1.-t)*(1.-t))*(.24+.72*r.x));
      len = (.04+.24*r.w) * (1.-t);
      thick = .007 + .012*r.z;
      light = (1.-t)*(1.-t);
    }
    vec3 dir = mat3(modelViewMatrix) * axis;
    vec2 along = dir.xy / max(length(dir.xy), .0001);
    vec2 side = vec2(-along.y, along.x);
    vec4 p = modelViewMatrix * vec4(center, 1.);
    p.xy += (along * (v.x-1.) * len + side * v.y * thick) * length(modelViewMatrix[0].xyz);
    vLight = vec2(r.w, light);
    gl_Position = projectionMatrix * p;
    #include <logdepthbuf_vertex>
  }
`,_p=Tn+`
  varying vec2 vLight;
  void main() {
    #include <logdepthbuf_fragment>
    if (vLight.x < 0.) {
      float t = min(1., uEnd * 4.8);
      float cut = smoothstep(0.,.06,uEnd) * exp(-abs(v.y)*72.) * pow(max(0.,1.-abs(v.x)), 1.5);
      float d = length(v * vec2(1.32, 1.));
      float r = .88*t*(2.-t);
      float front = exp(-abs(d-r)*56.) * (.3+.7*abs(v.x));
      vec3 flash = vec3(4.,6.,8.) * cut * (1.-t);
      flash += ice * (front + .42*exp(-abs(d-r)*11.));
      gl_FragColor = vec4(flash, (1.-t)*(1.-t));
      return;
    }
    float a = smoothstep(-1.,.8,v.x) * (1.-smoothstep(.67,1.,v.x));
    float b = 1.-smoothstep(0., .62+.36*v.x, abs(v.y));
    vec3 c = mix(ice, gold, step(.58, vLight.x));
    float gain = uEnd < 0. ? uFade : 2.7;
    gl_FragColor = vec4(c, gain * a*b * vLight.y);
  }
`,wp=An+`
  void main() {
    v = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    #include <logdepthbuf_vertex>
  }
`,Mp=Tn+`
  void main() {
    float rim = filament(v.x-.87,.037);
    float silk = filament(v.x-.66+.06*sin(v.y*7.), .009);
    float fade = pow(max(0.,1.-v.y), 1.7) * smoothstep(0.,.86,v.x);
    vec3 c = ice * (.55*v.x + 1.6*exp(-abs(v.x-.87)*19.)) + vec3(3.,4.,5.)*rim + gold*silk;
    fade *= 1.-smoothstep(.9, 1., v.x);
    #include <logdepthbuf_fragment>
    gl_FragColor = vec4(c, fade);
  }
`,jl=20,ms=.145,nn=3,fs=4,{smoothstep:ql}=$;class Sp{constructor(t){this.root=new Mt,this.root.name="SwordWave",t.add(this.root),this.wave=new Mt,this.root.add(this.wave),this.uniforms={uTime:{value:0},uPower:{value:0},uEnd:{value:-1},uFade:{value:0},uTravel:{value:0}};const e=(s,r,c,l,u=!1)=>{const d=new Pt(r,new It({vertexShader:c,fragmentShader:l,uniforms:this.uniforms,transparent:!0,depthWrite:!1,toneMapped:!1,blending:u?mn:Dt,premultipliedAlpha:u,side:Tt,forceSinglePass:!0}));return d.renderOrder=u?15:16,d.layers.set(1),d.frustumCulled=!1,s.add(d),d};this.edge=e(this.wave,pp(),vp,gp,!0);const o=new fn().copy(new mo(2,1,jc,28));o.instanceCount=3,this.wake=e(this.wave,o,yp,bp,!0),this.wake.renderOrder=14;const a=new fn().copy(new mo(2,2));this.sparks=e(this.wave,a,xp,_p);const i=new mo(1,1,fs,(jl-1)*nn);i.attributes.position.setUsage(wi),i.attributes.uv.setUsage(wi),this.trail=e(this.root,i,wp,Mp),this.samples=Array.from({length:jl},()=>({hilt:new z,tip:new z,age:1/0})),this.hiltPath=new xo([],!1,"catmullrom"),this.tipPath=new xo([],!1,"catmullrom"),this.axisX=new z,this.axisY=new z,this.axisZ=new z,this.basis=new zt,this.clear()}trace(t,e){if(!(t!=null&&t.visible))return;t.updateWorldMatrix(!0,!1);const o=this.samples.pop();this.samples.unshift(o),o.age=0,o.hilt.set(0,0,.36).applyMatrix4(t.matrixWorld).sub(e),o.tip.set(0,0,3.42).applyMatrix4(t.matrixWorld).sub(e)}_ribbon(t){const{geometry:e}=this.trail,{position:o,uv:a}=e.attributes;let i=0;for(const s of this.samples){if(s.age>=ms)break;this.hiltPath.points[i]=s.hilt,this.tipPath.points[i++]=s.tip}if(this.trail.visible=i>=2,this.trail.visible){this.hiltPath.points.length=this.tipPath.points.length=i;const s=nn*(i-1);for(let r=0;r<=s;r++){const c=this.hiltPath.getPoint(r/s,this.axisX),l=this.tipPath.getPoint(r/s,this.axisY),u=Math.min(i-2,Math.floor(r/nn)),d=$.lerp(this.samples[u].age,this.samples[u+1].age,r/nn-u);for(let m=0;m<=fs;m++){const p=r*(fs+1)+m,h=this.axisZ.lerpVectors(c,l,m/fs);o.setXYZ(p,h.x,h.y,h.z),a.setY(p,d/ms)}}e.setDrawRange(0,6*fs*s),o.needsUpdate=a.needsUpdate=!0}for(let s=0;s<i;s++)this.samples[s].age+=t}update(t,e){(this.trail.visible||this.samples[0].age<ms)&&(this.trail.position.copy(e),this._ribbon(t));const o=this.uniforms;if(!this.wave.visible||o.uEnd.value<0)return;const a=o.uEnd.value+=t;o.uTime.value+=t,this.edge.position.z=this.wake.position.z=-Math.min(1.16,a*8.2),o.uFade.value=1-ql(a,.063,.155),this.edge.visible=a<.155,this.wake.visible=a<qc,this.wave.visible=a<.48}launch(t,e,o,a){const i=this.uniforms;i.uPower.value=(o-1)/4,i.uEnd.value=-1,this.edge.position.z=this.wake.position.z=0,i.uTravel.value=0,this.wave.visible=this.edge.visible=!0,this.wake.visible=!1,this.sparks.geometry.instanceCount=68+o*12,this.up=new z(0,1,0).applyQuaternion(t.quaternion),this.right=new z(1,0,0).applyQuaternion(t.quaternion);const s=this.samples[0],r=this.samples.find(c=>c.age>=.045&&c.age<ms)??this.samples[1];this.sweep=!Number.isFinite(a)&&r.age<ms?s.tip.clone().sub(r.tip):null,this.roll=Number.isFinite(a)?a:-.46,this.aperture=Math.tan($.degToRad(t.fov*.5)),this.standoff=Math.min(24,e.distanceTo(t.position))}fly({origin:t,direction:e,meters:o,speed:a,flight:i},s,r){const c=this.uniforms;c.uTime.value=i,c.uFade.value=r?1:1-ql(s,.7,1);const l=this.axisZ.copy(e).negate(),u=this.axisX.set(0,0,0);this.sweep&&u.copy(this.sweep).projectOnPlane(l);const d=u.lengthSq()>.0025;d||(u.crossVectors(this.up,l),u.lengthSq()<.001&&u.copy(this.right).projectOnPlane(l)),u.normalize();const m=this.axisY.crossVectors(l,u).normalize();this.wave.quaternion.setFromRotationMatrix(this.basis.makeBasis(u,m,l)),d||this.wave.rotateZ(this.roll);const p=Math.max(0,o-a*i);c.uTravel.value=p,this.wake.visible=p>.05;const h=1-Math.exp(-i*13),f=this.aperture*(this.standoff+p),v=Math.min(1.15+.65*p,Math.max(1.15,f*.62),1.15+h*(1.7+f*(.23+.135*Math.exp(-i*3)+.09*c.uPower.value)));this.wave.scale.setScalar(v),this.wave.position.copy(t).addScaledVector(e,o)}end(t){if(!t){this.wave.visible=this.wake.visible=!1;return}this.uniforms.uEnd.value=0,this.sparks.geometry.instanceCount=144}clear(){for(const t of this.samples)t.age=1/0;this.wave.visible=this.wake.visible=this.trail.visible=!1}dispose(){this.root.removeFromParent(),this.root.traverse(t=>{t.isMesh&&(t.geometry.dispose(),t.material.dispose())})}}const Cp=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  attribute vec3 section;
  varying vec3 p;
  void main() {
    p = section;
    vec4 eye = modelViewMatrix * vec4(position, 1.);
    eye.xyz *= .99992;
    gl_Position = projectionMatrix * eye;
    #include <logdepthbuf_vertex>
  }
`,Pp=`
  #include <logdepthbuf_pars_fragment>
  varying vec3 p;
  uniform float age, reach;
  uniform vec3 entry, flight;
  float hash(vec2 v) {
    vec3 a = fract(v.xyx * vec3(.1031,.1030,.0973));
    a += dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float noise(vec2 v) {
    vec2 a=floor(v), t=fract(v);
    t=t*t*(3.-2.*t);
    return mix(mix(hash(a),hash(a+vec2(1,0)),t.x),
               mix(hash(a+vec2(0,1)),hash(a+1.),t.x),t.y);
  }
  void main(){
    float r=length(p.xz);
    float f=1.-smoothstep(.74,1.,r);
    float aa=min(.043,fwidth(p.y)*.6);
    vec2 q=p.xz+vec2(.67,1.27)*p.y;
    float n=noise(q*13.)*.56+noise(q*46.)*.3+noise(q*117.)*.14;
    float cut=abs(p.y+.044*(n-.5));
    float burn=1.-smoothstep(.027,.062+aa,cut-.087*(n-.5));
    // Start at the picked surface, even when the section origin is
    // in the middle of a beam. The wings arrive after the apex.
    vec3 delta=(p-entry)/reach;
    float depth=max(0.,dot(delta,flight));
    float span=length(delta-flight*dot(delta,flight));
    float lag=length(delta)*.125+depth*.085+span*span*.085;
    float behind=age-min(.245,lag);
    float sweep=smoothstep(-.004,.018,behind);
    if(f*burn*sweep<.002) discard;
    float crack=1.-smoothstep(.015,.066,abs(noise(q*8.+n*.39)-.55));
    float hot=1.-smoothstep(.005,.023+aa,cut);
    float glow=exp(-age*(.69+1.7*(1.-n))) * (.3+1.2*n);
    vec3 basalt=vec3(.031,.019,.017)*(.4+n*2.)+vec3(.14,.071,.035)*crack;
    vec3 melt=vec3(6.8,1.12,.065)*glow*(hot*(.36+1.25*n)+.68*crack);
    melt+=vec3(2.7,3.8,4.5)*hot*exp(-age*5.7);
    melt+=vec3(.5,4.,8.)*exp(-66.*abs(behind-.012))*hot;
    #include <logdepthbuf_fragment>
    gl_FragColor=vec4(basalt+melt, f*burn*sweep);
  }
`;function kp(n,t){var a;const e=i=>[i.x,i.z].map(s=>Math.round(s*5e3)).join(","),o=new Map;for(const[i,s]of n){const r=e(i),c=e(s);r!==c&&(o.has(r)||o.set(r,new Map),o.has(c)||o.set(c,new Map),o.get(r).set(c,s),o.get(c).set(r,i))}for(const i of o.keys()){const s=[];let r,c=i;for(;((a=o.get(c))==null?void 0:a.size)===2;){const[u,d]=[...o.get(c)].find(([m])=>m!==r);s.push(d),o.delete(c),r=c,c=u}if(c!==i||s.length<3){o.delete(i);continue}const l=s.map(u=>new eo(u.x,u.z));for(const[u,d,m]of ec.triangulateShape(l,[]))t(s[u],s[d],s[m])}}function Ap(n,t,e){const o=n.geometry,a=o.attributes.position,i=o.index,s=[],r=[],c=[],l=t.clone().invert(),u=new z,d=u.clone(),m=u.clone(),p=u.clone(),h=new zt,f=new zt,v=(b,M,y)=>{for(const w of[b,M,y])r.push(w.x,w.y,w.z),u.copy(w).applyMatrix4(l),s.push(u.x,u.y,u.z)},g=new _o;o.boundingBox||o.computeBoundingBox();const _=(b,M)=>b.fromBufferAttribute(a,i?i.getX(M):M).applyMatrix4(f),x=new _o(new z(-1,-.14,-1),new z(1,.14,1));for(let b=0;b<(n.isInstancedMesh?n.count:1);b++){if(f.copy(t),n.isInstancedMesh){if(n.getMatrixAt(b,h),!h.determinant())continue;f.multiply(h)}if(g.copy(o.boundingBox).applyMatrix4(f).intersectsBox(x)){for(let M=0;M<((i==null?void 0:i.count)??a.count);M+=3)if(_(d,M),_(m,M+1),_(p,M+2),!!g.makeEmpty().expandByPoint(d).expandByPoint(m).expandByPoint(p).intersectsBox(x)){if(v(d,m,p),e&&c.length<2048){const y=[d,m,p].filter(w=>Math.abs(w.y)<4e-5);y.length===2&&c.push(y.map(w=>w.clone()))}if(s.length>=9*8192)break}if(s.length>=9*8192)break}}if(!s.length)return null;c.length&&kp(c,v);const S=new oe;return S.setAttribute("position",new qt(s,3)),S.setAttribute("section",new qt(r,3)),S}class Tp{constructor(){this.patches=[]}strike({point:t,up:e,tangent:o,radius:a,owners:i,fill:s,contact:r=t,direction:c,delay:l=0}){const u=e.clone().normalize(),d=o.clone().projectOnPlane(u);d.lengthSq()<1e-6&&d.set(Math.abs(u.x)<.8?1:0,Math.abs(u.x)<.8?0:1,0).projectOnPlane(u),d.normalize();const m=new zt().makeBasis(d,u,d.clone().cross(u)).scale(new z().setScalar(a)).setPosition(t).invert(),p={value:-l},h={value:r.clone().applyMatrix4(m)},f={value:(c==null?void 0:c.clone().transformDirection(m))??new z(0,0,-1)},v={value:.01},g=new z;let _=0;for(const x of i){if(_>=12)break;if(!(x!=null&&x.visible)||!Mn(x))continue;x.updateWorldMatrix(!0,!1);const S=Ap(x,m.clone().multiply(x.matrixWorld),s);if(!S)continue;const b=S.attributes.section;for(let w=0;w<b.count;w++)g.fromBufferAttribute(b,w),!(Math.abs(g.y)>.14)&&(v.value=Math.max(v.value,Math.min(1,g.distanceTo(h.value))));const M=new It({vertexShader:Cp,fragmentShader:Pp,uniforms:{age:p,entry:h,flight:f,reach:v},side:Tt,transparent:!0,depthWrite:!1,forceSinglePass:!0,toneMapped:!1}),y=new Pt(S,M);y.layers.set(1),y.name="Fracture surface",y.renderOrder=1,x.add(y),this.patches.push({owner:x,source:x.geometry,mark:y,age:p}),_++}for(v.value===.01&&(v.value=1);this.patches.length>36;)this._remove(0)}update(t){let e;for(let o=this.patches.length-1;o>=0;o--){const{owner:a,source:i,age:s}=this.patches[o];if(a.geometry!==i||!a.visible){this._remove(o);continue}e!==s&&(s.value=Math.min(15,s.value+t)),e=s}}_remove(t){const{mark:e}=this.patches.splice(t,1)[0];e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}retire(t){for(let e=this.patches.length-1;e>=0;e--)for(let o=this.patches[e].owner;o;o=o.parent)if(o===t){this._remove(e);break}}clear(){for(;this.patches.length;)this._remove(this.patches.length-1)}}const zp=64,ps="Skill_Yougui_Slash",$c=[4e3,12e3,32e3,8e4,2e5],Yi=[0,2,5,9,14],Xc=Yi.at(-1);function $l(n=0){const t=Math.max(0,Yi.findLastIndex(e=>n>=e));return{level:t+1,range:$c[t],next:Yi[t+1]}}class Rp{constructor({scene:t,planet:e,surface:o,orbital:a,hero:i,audio:s,camera:r,strikes:c=0,onRank:l,onOutOfRange:u,onPlanetHit:d}){this.planet=e,this.surface=o,this.orbital=a,this.hero=i,this.audio=s,this.camera=r,this.root=new Mt,this.root.name="MegaDebris",t.add(this.root),this.owned=new Set,this.fx=new fp(t,{onBurst:(m,p)=>{var h,f;m.vacuum||(f=(h=this.audio)==null?void 0:h.playStructureBurst)==null||f.call(h,m.speed,p.distanceTo(r.position))},onConsumed:m=>{this.motion.remove(m)&&this._retire(m.node)}}),this.sword=new Sp(t),this.cuts=new Tp,this.strikes=Math.max(0,Math.min(Xc,Math.floor(Number(c)||0))),this.rank=$l(this.strikes),this.onRank=l,this.onOutOfRange=u,this.onPlanetHit=d,this.kick=0,this.motion=new Qf({planet:e,onImpact:m=>this._impact(m)}),this.cast=new sc,this.action=null,this.hits=0,this.impacts=0}pick(t,e=!1){this.camera.updateMatrixWorld(),this.cast.setFromCamera(t,this.camera);let o=null;for(const i of[this.surface,this.orbital])i.group.updateWorldMatrix(!0,!0),i.group.traverseVisible(s=>{if(!Mn(s))return;const r=this.cast.intersectObject(s,!1)[0];r&&(!o||r.distance<o.distance)&&(o=r,o.sky=i===this.orbital)});if(!o&&!e)return null;const a=this.planet.raycastPlanet(this.cast);return a&&(!o||a.distance+1<o.distance)?e?{point:a.point??this.cast.ray.at(a.distance,new z)}:null:o}trigger(t,e){var r;if(this.action)return"busy";const o=this.pick(t,!0),a=o!=null&&o.object?o:null,i=(r=this.hero.actions)==null?void 0:r[ps],s=(i==null?void 0:i.getClip().duration)||.9;return this.action={hit:a,roll:e,age:0,duration:s,releaseAt:s*.405,local:a==null?void 0:a.object.worldToLocal(a.point.clone()),aim:o==null?void 0:o.point,direction:this.cast.ray.direction.clone(),flight:0,finished:!1},this.hero.avatarState.swordSheathed&&this.hero.toggleSwordSheathe(!1),i&&(this.hero.avatarState.activeClip=ps,i.reset()),a?a.sky?"sky":"surface":"free"}cancelAction(){this.action&&this.hero.avatarState.activeClip===ps&&(this.hero.avatarState.activeClip="__auto__"),this.action=null,this.kick=0,this.sword.clear()}_swing(t){var i,s,r,c;const e=this.action;e.age+=t;const o=this.hero,a=((s=(i=o.actions)==null?void 0:i[ps])==null?void 0:s.time)??e.age;if(a>=.2*e.duration&&a<.56*e.duration&&e.age<e.duration&&this.sword.trace(o.handSwordHolder,o.group.position),!e.origin&&a>=e.releaseAt){const l=o.handSwordHolder;l!=null&&l.visible?e.origin=l.localToWorld(new z(0,0,3.06)):e.origin=o.group.position.clone().addScaledVector(o.localUp,1.25),this.sword.launch(this.camera,e.origin,this.rank.level,e.roll),(c=(r=this.audio)==null?void 0:r.playSwordWave)==null||c.call(r,this.rank.level),this.kick=.036}e.origin&&!e.finished&&this._fly(e,t),e.age>=e.duration-.035&&(o.avatarState.activeClip===ps&&(o.avatarState.activeClip="__auto__"),e.finished&&(this.action=null))}_fly(t,e){var f,v,g,_;const{level:o,range:a}=this.rank,{hit:i,aim:s,direction:r,origin:c}=t;i&&i.object.localToWorld(s.copy(t.local));const l=s?c.distanceTo(s):a;if(s&&l>.001&&r.subVectors(s,c).normalize(),!t.flight){i&&l>a&&((f=this.onOutOfRange)==null||f.call(this,l,a));const x=this.hero.velocity;t.speed=Math.max(0,(x==null?void 0:x.dot(r))??0),t.drift=x==null?void 0:x.clone().projectOnPlane(r)}const u=!!s&&l<=a,d=u?l:a;t.flight+=e;const m=.115+.13*Math.log1p(d/7),p=Math.min(1,t.flight/m),h=7*Math.expm1(p*Math.log1p(d/7))+t.speed*t.flight;if(t.meters=p<1?Math.min(d,h):d,this.sword.fly(t,Math.max(p,t.meters/Math.max(.001,d)),u),t.meters<d){if(t.drift){const x=Math.min(t.flight,d/Math.max(1,t.drift.length()));this.sword.wave.position.addScaledVector(t.drift,x*(1-t.meters/d))}return}if(t.finished=!0,this.sword.end(u),!!u){if(this.kick=i?.09:.045,(g=(v=this.audio)==null?void 0:v.playSwordWaveHit)==null||g.call(v,o,s.distanceTo(this.camera.position)),!i){o===$c.length&&!this.planet.evaluator.isRingworld&&((_=this.onPlanetHit)==null||_.call(this,s,new z(1,0,0).applyQuaternion(this.sword.wave.quaternion)));return}(i.sky?this.orbital:this.surface).group.updateWorldMatrix(!0,!0),i.tangent=new z(1,0,0).applyQuaternion(this.sword.wave.quaternion),i.direction=r,this._release(i)}}_release(t){var v,g,_,x,S;const e=t.sky,{planet:o,surface:a,orbital:i}=this,s=o.getSurfaceInfoAtWorldPos(t.point),r=e?s.upNormal:a._upNormal,c=e?$.clamp(o.evaluator.R*.31,580,2300):$.clamp(155*a._scale,85,340);let l=e?null:a.releaseSupports(t);const u=l===null;if(l===null&&(l=Of((e?i:a).group,t,{sky:e,up:r,radius:c,owned:this.owned}),!e&&l.length&&l.push(...a.markDeckFailure(t.point,c))),!l.length)return;if(this.hits++,this.rank.next){const b=this.rank.level;this.rank=$l(++this.strikes),(v=this.onRank)==null||v.call(this,this.rank,this.strikes,this.rank.level>b)}const d=((g=t.face)==null?void 0:g.normal.clone().transformDirection(t.object.matrixWorld))??r;this.fx.fracture({point:t.point,normal:d,up:r,sky:e,size:Math.min(220,c),vacuum:((_=o.planetSpec.atmosphere)==null?void 0:_.enabled)===!1||s.altitude>(((x=o.planetSpec.atmosphere)==null?void 0:x.height)??1500)});const m=l[0].section,p=new Set;m?p.add(m.stationary):(S=t.object)!=null&&S.parent&&p.add(t.object);for(const b of l){if(this.motion.bodies.length>=zp){const k=this.motion.bodies.find(A=>A.phase==="settled")||this.motion.bodies[0];this.motion.remove(k),this._retire(k.node)}const{node:M,delay:y,tilt:w}=b;M.updateWorldMatrix(!0,!0);const C=new _o().setFromObject(M).getCenter(new z),P=new Mt;P.position.copy(C),P.name=M.name||(e?"Orbit fragment":"Surface fragment"),this.root.add(P),P.attach(M),this.motion.add(P,{sky:e,delay:y+.205,tilt:w,origin:t.point}),M.traverseVisible(k=>{Mn(k)&&p.add(k)});for(const k of b.joints??[])this.cuts.strike({...k,delay:.205,tangent:t.tangent??new z(1,0,0)})}const h=t.tangent||new z(1,0,0).applyQuaternion(this.camera.quaternion),f=e||!m&&Math.abs(d.dot(r))>.82?new z().crossVectors(d,h).normalize():r;this.cuts.strike({point:(m==null?void 0:m.point)??t.point,radius:(m==null?void 0:m.radius)??c*(e?.86:u?.22:.55),contact:t.point,direction:t.direction,up:f.lengthSq()>.5?f:r,tangent:h,owners:p,fill:u&&!e})}_impact(t){var u,d,m,p;const{point:e,speed:o,size:a}=t;if(o<5||a<1)return;this.impacts++;const i=this.planet.getSurfaceInfoAtWorldPos(e),s=!t.pair&&i.isWater,r=this.planet.planetSpec.atmosphere,c=(r==null?void 0:r.enabled)===!1||i.altitude>((r==null?void 0:r.height)??1500);if(this.fx.impact({...t,water:s,vacuum:c}),c)return;const l=e.distanceTo(this.camera.position);t.pair?(d=(u=this.audio)==null?void 0:u.playStructureBurst)==null||d.call(u,o,l):(p=(m=this.audio)==null?void 0:m.playStructureImpact)==null||p.call(m,o,l,s)}update(t){this.kick=this.kick>.002?this.kick*Math.exp(-t*16):0,this.cuts.update(t),this.action&&this._swing(t),this.sword.update(t,this.hero.group.position),this.motion.update(t),this.fx.update(t)}_retire(t){this.fx.retire(t),this.cuts.retire(t),t.removeFromParent(),t.traverse(e=>{e.isInstancedMesh&&e.dispose(),this.owned.delete(e.geometry)&&e.geometry.dispose()})}clear(){for(this.cancelAction(),this.motion.clear(),this.fx.clear(),this.cuts.clear();this.root.children.length;)this._retire(this.root.children.at(-1));for(const t of this.owned)t.dispose();this.owned.clear(),this.hits=this.impacts=0}stats(){var t;return{hits:this.hits,impacts:this.impacts,active:this.motion.activeCount,settled:this.motion.settledCount,sword:{...this.rank,strikes:this.strikes,meters:((t=this.action)==null?void 0:t.meters)??null},pieces:this.motion.bodies.map(e=>({name:e.node.name,phase:e.phase,sky:e.sky,age:e.age,speed:e.velocity.length(),position:e.node.position.toArray()}))}}dispose(){this.clear(),this.root.removeFromParent(),this.fx.dispose(),this.sword.dispose()}}function Bp(n,t){const e=n.clone().normalize(),o=t.clone().projectOnPlane(e);return o.lengthSq()<1e-6&&o.set(Math.abs(e.x)<.8?1:0,Math.abs(e.x)<.8?0:1,0).projectOnPlane(e),o.normalize(),new zt().makeBasis(o,e.clone().cross(o),e)}const Qc=`
  uniform float reach, charge;
  float arrival(vec3 n) {
    return reach - acos(clamp(n.z / max(.001, length(n.xz)), -1., 1.));
  }
`,Fp=Qc+`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 p, world, outward;
  void main() {
    p = position;
    #ifdef CUT_SURFACE
      // Bevel both lips inward until the pressure breaks through.
      if (abs(p.y) < .04) {
        float cut = smoothstep(-.035,.045,arrival(p));
        p *= 1. - .014 * cut * (1.-smoothstep(0.,.037,abs(p.y))) * (1.-step(1.,charge));
      }
    #endif
    world = (modelMatrix * vec4(p, 1.)).xyz;
    outward = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
    #include <logdepthbuf_vertex>
  }
`,Dp=`
  #include <logdepthbuf_pars_fragment>
  uniform float age, opened;
  uniform mat3 frame;
  varying vec3 p, world, outward;

  float hash3(vec3 q) {
    q = fract(q * vec3(.1031,.103,.0973));
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  float noise3(vec3 q) {
    vec3 i = floor(q), f = fract(q);
    f = f*f*(3.-2.*f);
    return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),
                   mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),
                   mix(hash3(i+vec3(0,1,1)),hash3(i+1.),f.x),f.y),f.z);
  }
  float fbm(vec3 q) {
    return .51*noise3(q)+.26*noise3(q*2.17+5.)+.15*noise3(q*4.5)+.08*noise3(q*9.1-4.);
  }
  vec3 magma(float a) {
    a = max(0.,a);
    return vec3(2.65*a,.58*pow(a,1.78),.08*pow(a,2.73));
  }
`,Ip=Qc+`
  void main() {
    #include <logdepthbuf_fragment>
    vec3 n = normalize(p);
    vec3 view = normalize(cameraPosition-world);
    vec3 c = mapPlanet(frame*n);
    float rim = pow(1.-max(0.,dot(normalize(outward),view)),3.);
    c += vec3(.046,.245,.68)*rim*clamp(.29+length(c)*2.,.22,1.);
    float d = abs(n.y);
    float heat = .82+.18*exp(-age*.7);
    float flash = exp(-max(0.,age-.053)*7.6);
    if (d < .38) {
      float grain = fbm(n*79.);
      float fault = fbm(n*18. + .7*grain);
      float edge = abs(d + .017*(grain-.58) + .014*(fault-.48));
      float cracks = exp(-104.*abs(fault-.50))*smoothstep(.37,.61,grain);
      float vein = cracks*exp(-d*13.)*heat;
      if (charge < 1.) {
        float behind = arrival(n);
        float swept = smoothstep(-.032,.022,behind);
        float head = exp(-abs(behind)*9.);
        float trench = 1.-smoothstep(.009,.032,edge);
        float floorGlow = exp(-edge*156.)*(.62+grain);
        float pressure = .85 + .48*exp(-max(0.,behind)*2.) + 1.35*pow(charge,5.);
        vec3 rock = c * (1.-.93*trench);
        rock += magma((floorGlow*1.37 + .31*exp(-edge*38.) + (.22+.62*charge)*vein)*pressure);
        rock += vec3(3.8,6.7,9.) * head * exp(-edge*59.);
        c = mix(c,rock,swept);
      } else {
        float line = exp(-edge*(238.-138.*heat));
        float melt = (line*1.46 + .43*exp(-edge*33.) + 1.65*vein)*(.3+1.26*grain);
        c *= 1.-.84*exp(-d*13.);
        c += magma(melt*(.72+.56*heat)*(1.-.57*opened));
        float jet = exp(-d*(17.+32.*grain))*(.55+.83*fault);
        c += vec3(12.,7.,2.3)*flash*(jet+2.*exp(-d*106.));
        c += magma((1.26*flash+.28*opened)*exp(-d*10.));
      }
    }
    gl_FragColor = vec4(c,1.);
  }
`,Ep=`
  void main() {
    #include <logdepthbuf_fragment>
    float r = length(p.xz);
    float drift = .095*age;
    float grain = fbm(p*86.);
    float a = fbm(p*8.+vec3(.9*grain,drift,0.));
    float b = fbm(p*23.+a*2.5-drift);
    float layer = r + .05*(b-.5) + .016*(grain-.5);
    float strata = .5+.5*sin(layer*81.+7.*a);
    float crust = smoothstep(.84,.97,layer);
    float channels = exp(-42.*abs(b-.47))*(.35+grain);
    float heat = (.14+.68*smoothstep(.34,.73,a+.5*(b-.5))+.23*strata+channels*.71);
    heat *= (1.-crust*.87)*(.46+.81*grain);
    heat += exp(-abs(layer-.85)*86.)*.49+exp(-abs(r-.996)*150.)*1.34;
    heat += .86*exp(-3.3*r)+.66*exp(-abs(layer-.29)*36.);
    heat *= .78+.63*exp(-age*2.34);
    gl_FragColor = vec4(vec3(.027,.009,.005)+magma(heat),1.);
  }
`,Np=`
  void main() {
    #include <logdepthbuf_fragment>
    vec3 n = normalize(p);
    float facing = max(0.,dot(normalize(outward),normalize(cameraPosition-world)));
    float a = fbm(4.7*n+vec3(0.,.19*age,0.));
    float b = fbm(n*14.+vec3(a*2.,a*3.-.38*age,2.));
    float cells = 1.-smoothstep(.01,.09,abs(b-.48));
    float temp = .34+1.3*a+1.44*b+.62*cells+.31*noise3(n*71.);
    vec3 c = magma(temp*(.56+.53*facing)) + magma(1.24*pow(1.-facing,4.));
    gl_FragColor = vec4(c,1.);
  }
`,Lp=`
  void main() {
    #include <logdepthbuf_fragment>
    float limb = length(cross(normalize(outward),normalize(cameraPosition-world)));
    float r = limb*1.83;
    float f = max(0.,r-1.);
    float fire = fbm(vec3(p.xy*8.,age*.39));
    float strength = (.44+fire)*exp(-f*7.)*(1.-smoothstep(1.46,1.79,r));
    gl_FragColor = vec4(vec3(2.36,.49,.067),strength*opened);
  }
`,Gp=`
  void main() {
    #include <logdepthbuf_fragment>
    float radius = length(p.xz);
    vec3 axis = vec3(p.x,0.,p.z)/max(.001,radius);
    float band = abs(p.y);
    float tongues = fbm(axis*44.+age*2.);
    float rays = fbm(axis*143.+age*3.);
    float depth = abs(radius-1.);
    float fire = exp(-band*(15.+24.*rays)) * (.42+1.2*tongues);
    float taper = (1.-smoothstep(.07,.2,band))*(1.-smoothstep(.1,.81,depth));
    float pulse = exp(-max(0.,age-.09)*(5.1+2.1*rays));
    float spray = smoothstep(.34,.83,tongues*.54+rays*.72);
    float beams = exp(-depth*(2.+7.*(1.-spray))) * (.24+spray*2.2);
    vec3 c = mix(vec3(5.4,1.1,.09),vec3(13.,8.2,2.2),exp(-depth*7.-band*29.));
    gl_FragColor = vec4(c,fire*beams*taper*pulse);
  }
`,Wp=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float age;
  varying vec2 uvJet;
  varying vec3 tint;
  varying float intensity;
  vec4 salt(float i) {
    vec4 a = fract((i+3.13)*vec4(.1031,.1137,.0973,.1099));
    a += dot(a,a.wzxy+31.32);
    return fract((a.xxyz+a.yzzw)*a.zywx);
  }
  void main() {
    float i = float(gl_InstanceID);
    vec4 a = salt(i), b = salt(i+441.);
    float phi = i*2.399963;
    vec3 n = vec3(sin(phi),0.,cos(phi));
    vec3 side = vec3(n.z,0.,-n.x);
    float fan = .5+.5*sin(23.*phi+4.*sin(4.*phi));
    vec3 velocity = n*(.51+1.6*b.x) + side*(a.x-.5)*.75;
    velocity.y = (b.y-.5)*(.34+1.43*fan);
    float t = max(0.,age-.22*a.y*a.y);
    float life = t/(.34+1.93*a.z);
    float flight = (1.-exp(-t*2.7))*(.32+1.88*b.z);
    vec3 pos = n*(.99+.027*b.w) + velocity*flight;
    vec4 viewPos = modelViewMatrix*vec4(pos,1.);
    vec2 vel = (mat3(modelViewMatrix)*velocity).xy;
    vec2 dir = vel/max(.001,length(vel));
    float size = length(modelViewMatrix[0].xyz);
    float width = .001+.0036*b.w*b.w;
    float lengthJet = min(flight*.42,.005+.185*pow(a.w,2.)*exp(-4.4*t));
    intensity = smoothstep(.0,.023,t)*(1.-smoothstep(.08,1.,life))*(.45+fan);
    intensity *= smoothstep(.11,.52,-viewPos.z/size);
    viewPos.xy += size*(dir*lengthJet*(position.x-1.)+vec2(-dir.y,dir.x)*width*position.y)*step(.001,intensity);
    tint = mix(vec3(5.4,.48,.044),vec3(9.,5.2,1.54),b.w*(1.-.75*life));
    uvJet = position.xy;
    gl_Position = projectionMatrix*viewPos;
    #include <logdepthbuf_vertex>
  }
`,Op=`
  #include <logdepthbuf_pars_fragment>
  varying vec2 uvJet;
  varying vec3 tint;
  varying float intensity;
  void main() {
    #include <logdepthbuf_fragment>
    float a = (1.-abs(uvJet.y))*smoothstep(-1.,.74,uvJet.x)*(1.-smoothstep(.65,1.,uvJet.x));
    gl_FragColor = vec4(tint,a*intensity);
  }
`;class Xl{constructor({radius:t,point:e,tangent:o,mapGLSL:a,textures:i}){Os(this,"sweepSeconds",.6);Os(this,"flashAt",this.sweepSeconds+.43);Os(this,"burstAt",this.flashAt+.055);const s=Bp(e,o);this.root=new Mt,this.root.name="PlanetSplit",this.root.quaternion.setFromRotationMatrix(s),this.root.scale.setScalar(t);const r=this.uniforms={...i,age:{value:0},opened:{value:0},reach:{value:0},charge:{value:0},frame:{value:new Cn().setFromMatrix4(s)}},c=(v,g)=>new It({uniforms:r,vertexShader:Fp,fragmentShader:Dp+v,...g}),l=c(a+Ip,{defines:{CUT_SURFACE:1}}),u=c(Ep,{side:Tt}),d=this.halves=[],m=new ya(1,192).rotateX(Math.PI/2);for(const v of[-1,1]){const g=new Mt;g.name=v<0?"Lower hemisphere":"Upper hemisphere";const _=v<0?Math.PI/2:0,x=new ne(1,192,56,0,2*Math.PI,_,Math.PI/2);g.add(new Pt(x,l),new Pt(m,u)),this.root.add(g),d.push(g)}this.core=new Pt(new ne(.257,96,56),c(Np)),this.core.name="Exposed core",this.glow=new Pt(new ne(.47,72,36),c(Lp,{transparent:!0,blending:Dt,depthWrite:!1,side:qi})),this.root.add(this.core,this.glow);const p={transparent:!0,depthWrite:!1,blending:Dt,side:Tt,forceSinglePass:!0},h=c(Gp,p);this.fissure=new Pt(new bo(1.004,1.004,.4,192,1,!0),h),this.sheet=new Pt(new Io(.24,1.82,192).rotateX(Math.PI/2),h);const f=new fn().copy(new mo(2,2));f.instanceCount=2100,this.jets=new Pt(f,new It({uniforms:r,vertexShader:Wp,fragmentShader:Op,...p})),this.jets.frustumCulled=!1,this.root.add(this.fissure,this.sheet,this.jets),this.setTime(0)}setTime(t){const e=Math.max(0,t-this.flashAt),o=t>=this.flashAt;this.uniforms.age.value=e;const a=$.clamp(t/this.sweepSeconds,0,1);this.uniforms.reach.value=(Math.PI+.05)*a*(.46+.54*a),this.uniforms.charge.value=$.clamp((t-this.sweepSeconds)/(this.flashAt-this.sweepSeconds),0,1);const i=Math.max(0,t-this.burstAt),s=1-Math.pow(1-Math.min(1,i/.132),3),r=1-Math.exp(-Math.max(0,i-.117)*.265),c=.082*s+.505*r,l=.1*s+.9*r;this.uniforms.opened.value=l,this.jets.visible=o&&e<2.5,this.sheet.visible=this.fissure.visible=o&&e<1.05;for(let u=0;u<2;u++){const d=u===0?-1:1,m=this.halves[u];m.position.set(d*.08*l,d*c,0),m.rotation.x=-d*.215*l,m.children[1].visible=c>0}this.core.visible=this.glow.visible=c>0,this.core.rotation.y=e*.22}dispose(){this.root.removeFromParent();const t=new Set,e=new Set;this.root.traverse(o=>{o.isMesh&&(t.add(o.geometry),e.add(o.material))});for(const o of t)o.dispose();for(const o of e)o.dispose()}}const Up=[[0,0,1],[1,0,0],[0,0,-1],[-1,0,0],[0,1,0],[0,-1,0]],Kc=1.015/Math.sqrt(35),Hp=`
  uniform sampler2D side0, side1, side2, side3, side4, side5;
  vec3 mapPlanet(vec3 d) {
    vec3 w = pow(abs(d), vec3(11.));
    vec3 q = .5 / ((6.-abs(d))*${Kc});
    vec3 z = d.z>0. ? texture2D(side0,.5+d.xy*q.z).rgb : texture2D(side2,.5+vec2(-d.x,d.y)*q.z).rgb;
    vec3 x = d.x>0. ? texture2D(side1,.5+vec2(-d.z,d.y)*q.x).rgb : texture2D(side3,.5+d.zy*q.x).rgb;
    vec3 y = d.y>0. ? texture2D(side4,.5+vec2(d.x,-d.z)*q.y).rgb : texture2D(side5,.5+d.xz*q.y).rgb;
    return (x*w.x+y*w.y+z*w.z)/max(.00001,w.x+w.y+w.z);
  }
`;function Vp(n,t){return new Pt(new ne(n*1.095,112,64),new It({uniforms:{sun:{value:t},fade:{value:1}},transparent:!0,depthWrite:!1,blending:Dt,vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        varying vec3 p;
        void main() {
          p = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
          #include <logdepthbuf_vertex>
        }
      `,fragmentShader:`
        #include <logdepthbuf_pars_fragment>
        varying vec3 p;
        uniform vec3 sun;
        uniform float fade;
        void main() {
          #include <logdepthbuf_fragment>
          vec3 ray = normalize(p-cameraPosition);
          float altitude = length(cross(cameraPosition,ray))*1.095/length(p)-1.;
          float lit = clamp(.42+.84*dot(sun,normalize(p)),0.,1.);
          float density = exp(-abs(altitude)*64.)*lit*fade;
          gl_FragColor = vec4(vec3(.16,.53,1.28),density);
        }
      `}))}class Zp{constructor({scene:t,camera:e,planet:o,surface:a,pipeline:i,audio:s,effect:r=Xl}){Object.assign(this,{scene:t,camera:e,planet:o,surface:a,pipeline:i,audio:s,effect:r}),this.maps=[],this.fx=null,this.age=0}canStart(){const t=this.planet.evaluator;return t&&!t.isRingworld&&this.camera.position.length()>1.85*t.R}_capture(t){const{scene:e,planet:o,pipeline:a}=this,i=this.maps.length,s=o.evaluator.R,r=new nc($.radToDeg(2*Math.atan(Kc)),1,1,this.camera.far);r.position.set(...Up[i]).multiplyScalar(s*6),i>=4&&r.up.set(0,0,i===4?-1:1),r.lookAt(0,0,0);const c=new ka(512,512,{type:xi,depthBuffer:!1}),l=e.children.filter(h=>h.visible&&!h.isLight&&h!==o.group),u=[],d=h=>{var f;h.depth<2&&((f=h.children)!=null&&f.length)&&h.children.every(v=>v.mesh)?h.children.forEach(d):h.mesh&&u.push(h.mesh)};o.roots.forEach(d);const{shadowMap:m}=a.renderer,p=m.autoUpdate;try{m.autoUpdate=!1;for(const h of l)h.visible=!1;for(const h of o.activeMeshes)h.visible=!1;for(const h of u)h.visible=!0;a.render(e,r,t,c),this.maps.push(c)}finally{this.maps.length===i&&c.dispose(),m.autoUpdate=p;for(const h of u)h.visible=!1;for(const h of o.activeMeshes)h.visible=!0;for(const h of l)h.visible=!0}}strike(t,e){var a,i;if(this.fx||!this.canStart()||this.maps.length!==6)return!1;const o={};return this.maps.forEach((s,r)=>{o["side"+r]={value:s.texture}}),this.fx=new this.effect({radius:this.planet.evaluator.R,point:t,tangent:e,mapGLSL:Hp,textures:o,sun:this.planet.terrainMat.userData.uniforms.uSunDir.value}),this.age=0,this.scene.add(this.fx.root),((a=this.planet.planetSpec.atmosphere)==null?void 0:a.enabled)!==!1&&!((i=this.planet.planetSpec.terrain)!=null&&i.isVacuum)&&(this.rim=Vp(this.planet.evaluator.R,this.planet.terrainMat.userData.uniforms.uSunDir.value),this.scene.add(this.rim)),this.pipeline.planetSeparated=!0,this.previous=[this.planet.group.visible,this.surface.group.visible],this.planet.group.visible=this.surface.group.visible=!1,!0}update(t,e,o){var s,r,c;if(this.fx){if(this.camera.position.length()<this.planet.evaluator.R*1.65){this.clear();return}const l=this.fx.burstAt;if(this.age<l&&this.age+t>=l&&(this.fx instanceof Xl?(r=(s=this.audio)==null?void 0:s.playPlanetSplit)==null||r.call(s):(c=this.audio)==null||c.playStructureImpact(156,1100,!1),o.kick=.115),this.age+=t,this.rim){const u=l+.16;this.rim.visible=this.age<u,this.rim.material.uniforms.fade.value=1-$.smoothstep(this.age,this.fx.flashAt??0,u)}this.fx.setTime(this.age,this.camera);return}const{action:a,rank:i}=o;i.level===5&&(a!=null&&a.aim)&&!a.finished&&!a.hit&&this.canStart()&&a.aim.distanceTo(o.hero.group.position)<i.range+4?this.maps.length<6&&this._capture(e):this.maps.length&&this.clear()}clear(){this.rim&&(this.rim.removeFromParent(),this.rim.geometry.dispose(),this.rim.material.dispose(),this.rim=null),this.fx&&(this.fx.dispose(),this.fx=null,[this.planet.group.visible,this.surface.group.visible]=this.previous,this.pipeline.planetSeparated=!1);for(const t of this.maps)t.dispose();this.maps.length=this.age=0}}function Yp(n=null){var p,h,f;const t=(p=n==null?void 0:n.get)==null?void 0:p.call(n,"mobile"),e=typeof navigator<"u"&&navigator.userAgent||"",o=typeof navigator<"u"&&navigator.platform||"",a=typeof navigator<"u"&&navigator.maxTouchPoints||0,i=/iPhone|iPad|iPod/i.test(e)||o==="MacIntel"&&a>1,s=typeof window<"u"&&!!((f=(h=window.matchMedia)==null?void 0:h.call(window,"(pointer: coarse)"))!=null&&f.matches),r=typeof window<"u"&&Math.min(window.innerWidth||1280,window.innerHeight||720)<=920;let u=/Android|iPhone|iPad|iPod|Mobile|HarmonyOS|MicroMessenger/i.test(e)||s&&r,d=!1;t==="1"||t==="true"?(u=!0,d=!0):(t==="0"||t==="false")&&(u=!1,d=!0);const m=u||s||typeof window<"u"&&"ontouchstart"in window&&a>0;return{isMobile:u,isTouch:m,isIOS:i,forced:d}}function jp(n){if(typeof document>"u"||!n)return;const t=[document.documentElement,document.body].filter(Boolean);for(const e of t)e.classList.toggle("is-mobile",!!n.isMobile),e.classList.toggle("is-touch",!!n.isTouch),e.classList.toggle("is-ios",!!n.isIOS)}class qp{constructor(t){this.opts=t,this.hudRoot=t.hudRoot,this.canvasEl=t.canvasEl,this.inputState=t.inputState,this.btnMore=t.btnMore,this.btnRestoreUi=t.btnRestoreUi,this.callbacks=t.callbacks||{},this._joyPointerId=null,this._joyCenter={x:0,y:0,radius:52},this._upPointers=new Set,this._downPointers=new Set,this._canvasTouchPointers=new Map,this._pinchDist=0,this._popoverOpen=!1,this._buildDom(),this._bindEvents()}_buildDom(){if(!this.hudRoot)return;const t=document.createElement("div");t.id="mobile-controls-layer",t.className="mobile-controls-layer",t.innerHTML=`
      <div id="mobile-joystick" class="mob-joystick" aria-label="移动摇杆">
        <div class="mob-joy-ring"></div>
        <div id="mobile-joy-knob" class="mob-joy-knob"></div>
      </div>

      <div id="mobile-action-pad" class="mob-action-pad">
        <div class="mob-pad-row">
          <button id="btn-mob-restore" type="button" class="mob-act-btn is-gold hidden">复原</button>
          <button id="btn-mob-strike" type="button" class="mob-act-btn is-strike">斩</button>
          <button id="btn-mob-up" type="button" class="mob-act-btn is-alt">升</button>
        </div>
        <div class="mob-pad-row">
          <button id="btn-mob-wings" type="button" class="mob-act-btn">翼</button>
          <button id="btn-mob-surf" type="button" class="mob-act-btn">剑</button>
          <button id="btn-mob-pulse" type="button" class="mob-act-btn">脉</button>
          <button id="btn-mob-down" type="button" class="mob-act-btn is-alt">降</button>
        </div>
      </div>
    `,this.hudRoot.appendChild(t);const e=document.createElement("div");e.id="mobile-more-popover",e.className="mobile-more-popover hidden",e.innerHTML=`
      <button type="button" class="mob-pop-item" data-mob-menu="warp">光翼跃迁</button>
      <button type="button" class="mob-pop-item" data-mob-menu="timestop">时停摄影</button>
      <button type="button" class="mob-pop-item" data-mob-menu="album">星海相册</button>
      <button type="button" class="mob-pop-item" data-mob-menu="audio">音乐开关</button>
      <button type="button" class="mob-pop-item" data-mob-menu="settings">画质设置</button>
      <button type="button" class="mob-pop-item" data-mob-menu="hideui">纯净无 UI</button>
      <button type="button" class="mob-pop-item" data-mob-menu="title">返回主菜单</button>
    `,this.hudRoot.appendChild(e),this.dom={layer:t,joystick:t.querySelector("#mobile-joystick"),knob:t.querySelector("#mobile-joy-knob"),actionPad:t.querySelector("#mobile-action-pad"),btnUp:t.querySelector("#btn-mob-up"),btnDown:t.querySelector("#btn-mob-down"),btnStrike:t.querySelector("#btn-mob-strike"),btnWings:t.querySelector("#btn-mob-wings"),btnSurf:t.querySelector("#btn-mob-surf"),btnPulse:t.querySelector("#btn-mob-pulse"),btnRestore:t.querySelector("#btn-mob-restore"),popover:e,popItems:Array.from(e.querySelectorAll("[data-mob-menu]"))}}_resetJoystick(){var t,e,o;this._joyPointerId=null,this.inputState.moveX=0,this.inputState.moveY=0,this.inputState.sprint=!1,(e=(t=this.dom)==null?void 0:t.joystick)==null||e.classList.remove("is-active","is-sprinting"),(o=this.dom)!=null&&o.knob&&(this.dom.knob.style.transform="translate(-50%, -50%)")}_updateJoystickFromClient(t,e){var x,S,b,M,y;const{x:o,y:a,radius:i}=this._joyCenter,s=t-o,r=e-a,c=Math.hypot(s,r),l=Math.min(c,i),u=Math.atan2(r,s),d=c>.001?Math.cos(u)*l:0,m=c>.001?Math.sin(u)*l:0;(x=this.dom)!=null&&x.knob&&(this.dom.knob.style.transform=`translate(calc(-50% + ${d.toFixed(1)}px), calc(-50% + ${m.toFixed(1)}px))`);const p=l/Math.max(i,1),h=.14;if(p<h){this.inputState.moveX=0,this.inputState.moveY=0,this.inputState.sprint=!1,(b=(S=this.dom)==null?void 0:S.joystick)==null||b.classList.remove("is-sprinting");return}const f=(p-h)/(1-h),v=c>.001?s/c:0,g=c>.001?r/c:0;this.inputState.moveX=v*f,this.inputState.moveY=-g*f;const _=p>.85;this.inputState.sprint=_,(y=(M=this.dom)==null?void 0:M.joystick)==null||y.classList.toggle("is-sprinting",_)}_bindEvents(){var r,c,l,u,d,m,p;const t=this.dom;if(!t)return;const e=h=>h.stopPropagation();(r=t.layer)==null||r.addEventListener("pointerdown",e),(c=t.joystick)==null||c.addEventListener("pointerdown",h=>{var v,g;if(h.preventDefault(),h.stopPropagation(),this._joyPointerId!==null)return;const f=t.joystick.getBoundingClientRect();this._joyCenter={x:f.left+f.width*.5,y:f.top+f.height*.5,radius:Math.max(36,f.width*.44)},this._joyPointerId=h.pointerId,(g=(v=t.joystick).setPointerCapture)==null||g.call(v,h.pointerId),t.joystick.classList.add("is-active"),this._updateJoystickFromClient(h.clientX,h.clientY)});const o=h=>{h.pointerId===this._joyPointerId&&(h.preventDefault(),this._updateJoystickFromClient(h.clientX,h.clientY))},a=h=>{var f,v;h.pointerId===this._joyPointerId&&((v=(f=t.joystick).releasePointerCapture)==null||v.call(f,h.pointerId),this._resetJoystick())};(l=t.joystick)==null||l.addEventListener("pointermove",o),(u=t.joystick)==null||u.addEventListener("pointerup",a),(d=t.joystick)==null||d.addEventListener("pointercancel",a);const i=(h,f,v)=>{if(!h)return;h.addEventListener("pointerdown",_=>{var x;_.preventDefault(),_.stopPropagation(),v.add(_.pointerId),(x=h.setPointerCapture)==null||x.call(h,_.pointerId),this.inputState[f]=!0,h.classList.add("is-active")});const g=_=>{var S;if(!v.has(_.pointerId))return;v.delete(_.pointerId),(S=h.releasePointerCapture)==null||S.call(h,_.pointerId);const x=v.size>0;this.inputState[f]=x,h.classList.toggle("is-active",x)};h.addEventListener("pointerup",g),h.addEventListener("pointercancel",g)};i(t.btnUp,"up",this._upPointers),i(t.btnDown,"down",this._downPointers);const s=(h,f)=>{h==null||h.addEventListener("click",v=>{v.preventDefault(),v.stopPropagation(),h.blur(),f==null||f()})};s(t.btnStrike,()=>{var h,f;return(f=(h=this.callbacks).onSwordStrike)==null?void 0:f.call(h)}),s(t.btnWings,()=>{var h,f;return(f=(h=this.callbacks).onToggleWings)==null?void 0:f.call(h)}),s(t.btnSurf,()=>{var h,f;return(f=(h=this.callbacks).onToggleSurf)==null?void 0:f.call(h)}),s(t.btnPulse,()=>{var h,f;return(f=(h=this.callbacks).onTogglePulse)==null?void 0:f.call(h)}),s(t.btnRestore,()=>{var h,f;return(f=(h=this.callbacks).onRestoreStructures)==null?void 0:f.call(h)}),(m=this.btnMore)==null||m.addEventListener("click",h=>{var f;h.stopPropagation(),(f=this.btnMore)==null||f.blur(),this.togglePopover()});for(const h of t.popItems)h.addEventListener("click",f=>{var g,_,x,S,b,M,y,w,C,P,k,A,R,F;f.stopPropagation();const v=h.dataset.mobMenu;switch(this.closePopover(),v){case"warp":(_=(g=this.callbacks).onRandomWarp)==null||_.call(g);break;case"timestop":(S=(x=this.callbacks).onToggleTimeStop)==null||S.call(x);break;case"album":(M=(b=this.callbacks).onOpenAlbum)==null||M.call(b);break;case"audio":(w=(y=this.callbacks).onToggleAudio)==null||w.call(y);break;case"settings":(P=(C=this.callbacks).onOpenSettings)==null||P.call(C);break;case"hideui":(A=(k=this.callbacks).onHideUi)==null||A.call(k);break;case"title":(F=(R=this.callbacks).onOpenTitle)==null||F.call(R);break}});(p=this.btnRestoreUi)==null||p.addEventListener("click",h=>{var f,v;h.stopPropagation(),(v=(f=this.callbacks).onHideUi)==null||v.call(f,!1)}),window.addEventListener("pointerdown",h=>{this._popoverOpen&&!t.popover.contains(h.target)&&h.target!==this.btnMore&&this.closePopover()}),window.addEventListener("blur",()=>{this._resetJoystick(),this._upPointers.clear(),this._downPointers.clear(),this.inputState.up=!1,this.inputState.down=!1,this._canvasTouchPointers.clear(),this._pinchDist=0})}handleCanvasPointerDown(t){if(t.pointerType==="mouse")return!1;if(this._canvasTouchPointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this._canvasTouchPointers.size>=2){const e=Array.from(this._canvasTouchPointers.values());return this._pinchDist=Math.hypot(e[1].x-e[0].x,e[1].y-e[0].y),this.inputState.draggingLeft=!1,this.inputState.draggingRight=!1,this.inputState.pointerMovedSq=9999,!0}return!1}handleCanvasPointerMove(t){if(!this._canvasTouchPointers.has(t.pointerId))return!1;if(this._canvasTouchPointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this._canvasTouchPointers.size>=2){const e=Array.from(this._canvasTouchPointers.values()),o=Math.hypot(e[1].x-e[0].x,e[1].y-e[0].y);if(this._pinchDist>8&&o>8){const a=this._pinchDist-o;this.inputState.wheelDelta+=a*2.4}return this._pinchDist=o,!0}return!1}handleCanvasPointerUp(t){if(!this._canvasTouchPointers.has(t.pointerId))return!1;const e=this._canvasTouchPointers.size>=2;return this._canvasTouchPointers.delete(t.pointerId),this._canvasTouchPointers.size<2&&(this._pinchDist=0),e}togglePopover(){var t,e,o;this._popoverOpen=!this._popoverOpen,this._popoverOpen&&this._syncPopoverLabels(),(e=(t=this.dom)==null?void 0:t.popover)==null||e.classList.toggle("hidden",!this._popoverOpen),(o=this.btnMore)==null||o.classList.toggle("active",this._popoverOpen)}closePopover(){var t,e,o;this._popoverOpen&&(this._popoverOpen=!1,(e=(t=this.dom)==null?void 0:t.popover)==null||e.classList.add("hidden"),(o=this.btnMore)==null||o.classList.remove("active"))}_syncPopoverLabels(){var o,a,i,s,r;if(!((o=this.dom)!=null&&o.popItems))return;const t=!!((i=(a=this.callbacks).getAudioMuted)!=null&&i.call(a)),e=!!((r=(s=this.callbacks).getTimeStopped)!=null&&r.call(s));for(const c of this.dom.popItems)c.dataset.mobMenu==="audio"?c.textContent=t?"音乐：已静音":"音乐：开启中":c.dataset.mobMenu==="timestop"&&(c.textContent=e?"继续时间":"时停摄影")}sync({overlayBlocked:t,uiHidden:e,inSpace:o,pulseActive:a,pulseReady:i,surfMode:s,wingsDeployed:r,hasDestruction:c,timeStopped:l}){var d,m,p,h,f;if(!this.dom)return;const u=!!(t||e);this.dom.layer.classList.toggle("hidden",u),u&&(this._resetJoystick(),this.closePopover()),this.btnRestoreUi&&this.btnRestoreUi.classList.toggle("hidden",!e||!!t),(d=this.dom.btnWings)==null||d.classList.toggle("is-active",!!r),(m=this.dom.btnSurf)==null||m.classList.toggle("is-active",s==="surf"),(p=this.dom.btnPulse)==null||p.classList.toggle("is-active",!!a),(h=this.dom.btnPulse)==null||h.classList.toggle("is-ready",!!(i&&!a&&o)),(f=this.dom.btnRestore)==null||f.classList.toggle("hidden",!c||!!l)}}const $p={orbit:"轨道光翼巡航",space:"星海自由飞行",pulse:"脉冲跃行巡航",warp:"超空间光翼跃迁",walk:"行星地表踏勘",surf:"赛博御剑飞行"};function Xp(){const n=document.getElementById("toast-msg");let t=null;return e=>{if(!(!n||!e)){if(n.textContent=e,!e){clearTimeout(t),n.classList.remove("show");return}n.classList.add("show"),t&&clearTimeout(t),t=setTimeout(()=>n.classList.remove("show"),2400)}}}async function Qp(){var cr,ur,dr,hr,mr,fr,pr,vr,gr,yr,br,xr,_r,wr,Mr,Sr,Cr,Pr,kr;const n=Xp(),t=document.getElementById("cosmos-canvas-host"),e=document.getElementById("cosmos-loading"),o=document.getElementById("cosmos-loading-sub"),a=new URLSearchParams(window.location.search),i=Yp(a);jp(i);const s=new I0({antialias:!1,logarithmicDepthBuffer:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});s.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),s.setSize(window.innerWidth,window.innerHeight),s.toneMapping=Ql,s.outputColorSpace=ji,s.autoClear=!1,s.shadowMap.enabled=!0,s.shadowMap.type=E0,t.appendChild(s.domElement);const r=new Kl,c=new nc(64,window.innerWidth/window.innerHeight,.25,4e6),l=new bi(16774370,3.4);l.castShadow=!0,l.shadow.mapSize.set(2048,2048),l.shadow.camera.near=10,l.shadow.camera.far=1800,l.shadow.camera.left=-340,l.shadow.camera.right=340,l.shadow.camera.top=340,l.shadow.camera.bottom=-340,l.shadow.bias=-5e-4,l.shadow.normalBias=.04,r.add(l),r.add(l.target);const u=new N0(8961006,3359829,.65);r.add(u);const d=new uu(r,l),m=new bu(s,window.innerWidth,window.innerHeight),p=new O0;let h=p.getSimTime(),f=null;const v=new Ku(r),g=new If,_=new Fd(r);_.setCsmUniforms(d.uniforms);const x=new mm;x.setCsmUniforms(d.uniforms),r.add(x.group);const S=new Wm;S.setCsmUniforms(d.uniforms),r.add(S.group);const b=new vf(r),M=a.get("debugView"),y=M==="planet_break",w=a.get("planetBreak")==="shatter",C=new Zp({scene:r,planet:_,surface:S,camera:c,pipeline:m,audio:g,effect:w?(await Dr(async()=>{const{PlanetShatterFx:G}=await import("./planetShatterFx-BhyPqMvl.js");return{PlanetShatterFx:G}},__vite__mapDeps([0,1]),import.meta.url)).PlanetShatterFx:void 0}),P="cosmos_sword_strikes_v1",k=document.getElementById("sword-rank");let A=0;try{A=Number(localStorage.getItem(P))||0}catch{}function R({level:G,range:j,next:X},lt){k.textContent=`剑气 Lv.${G} · ${j/1e3} km`,k.title="朝指针方向挥剑，斩断巨构提升剑气等级"+(X?`，再命中 ${X-lt} 次升级`:"，从远轨道瞄准星球表面可破星，R 复原")}const F=new Rp({scene:r,planet:_,surface:S,orbital:x,hero:b,audio:g,camera:c,strikes:y?Xc:A,onPlanetHit(G,j){var X;C.strike(G,j)&&(L=null,(X=K.orbitReticle)==null||X.classList.add("hidden"),n(w?"星体崩解 · R 复原":"一剑开星 · R 复原"))},onRank(G,j,X){try{y||localStorage.setItem(P,String(j))}catch{}R(G,j),X&&n(`剑气升至 Lv.${G.level} · 射程 ${G.range/1e3} km`)},onOutOfRange(G,j){n(`巨构距离 ${(G/1e3).toFixed(1)} km · 剑气射程 ${j/1e3} km，请靠近后再斩`)}});R(F.rank,F.strikes);const I=a.get("debugPanel")==="1",D=(a.get("seed")||"").trim()||"STANFORD-618";v.prepareSky(D);const B=new fd(r,D);_.preparePlanet(B.activeBody.spec);let T=null,W=null,N=!1,L=null,Z=null,V=null,H=null,O=null,U=null,q=null,Y=null,tt=0,at=typeof document<"u"?!!document.hidden:!1,st=!1;const it=new Set,J={active:!1,elapsed:0,duration:3,crossoverAt:1.65,swapped:!1,nextSeed:"",effect:0},Q={up:new z(0,1,0),basisQuat:new Ut,yaw:0,pitch:.16,dist:10.5,fov:64,cinematicFov:null,userZoomAdjusted:!1,userLookAdjusted:!1,smoothTarget:new z,desiredPos:new z,lookTarget:new z},et={keys:{},moveX:0,moveY:0,up:!1,down:!1,sprint:!1,lookDx:0,lookDy:0,panDx:0,panDy:0,wheelDelta:0,draggingLeft:!1,draggingRight:!1,pointerDownX:0,pointerDownY:0,pointerMovedSq:0,lastPointerX:0,lastPointerY:0,pointerNdc:new eo(0,0),pointerOnCanvas:!1},gt=new sc,_t=new z(.4,.5,-.7).normalize(),St=new z,kt=new z,Rt=new z,Et=new ot(7252688),te=new zt,Ht=new ga(0,0,0,0),Wt={sunColor:null,sunIntensity:0,skyColor:null,groundColor:null,hemiIntensity:0},Kt=new zt,Xt=new Ut,se=new Ut,ue=new uo(0,0,0,"YXZ"),K={root:document.getElementById("cosmos-hud"),planetName:document.getElementById("hud-planet-name"),planetCode:document.getElementById("hud-planet-code"),seedText:document.getElementById("hud-seed-text"),btnCopySeed:document.getElementById("btn-copy-seed"),modeBadge:document.getElementById("hud-mode-badge"),megaDesc:document.getElementById("hud-megastructure-desc"),btnContextPrimary:document.getElementById("btn-context-primary"),contextSubhint:document.getElementById("context-subhint"),orbitReticle:document.getElementById("orbit-reticle"),reticleTitle:document.getElementById("reticle-title"),reticleMeta:document.getElementById("reticle-meta"),reticleMega:document.getElementById("reticle-mega"),teleBiome:document.getElementById("tele-biome"),teleSpeed:document.getElementById("tele-speed"),teleAltitude:document.getElementById("tele-altitude"),pillPulse:document.getElementById("pill-pulse"),pillBoost:document.getElementById("pill-boost"),pillSurf:document.getElementById("pill-surf"),btnOpenTitle:document.getElementById("btn-open-title"),btnTimeStop:document.getElementById("btn-time-stop"),btnStarMap:document.getElementById("btn-toggle-starmap"),btnRandomWarp:document.getElementById("btn-random-warp"),btnPhoto:document.getElementById("btn-toggle-photo"),btnAlbum:document.getElementById("btn-toggle-album"),btnAudio:document.getElementById("btn-toggle-audio"),btnAudioMute:document.getElementById("btn-audio-mute"),ctrlBgmVol:document.getElementById("ctrl-bgm-vol"),valBgmVol:document.getElementById("val-bgm-vol"),ctrlSfxVol:document.getElementById("ctrl-sfx-vol"),valSfxVol:document.getElementById("val-sfx-vol"),btnHideUi:document.getElementById("btn-hide-ui"),btnMobileMore:document.getElementById("btn-mobile-more"),btnMobileRestoreUi:document.getElementById("btn-mobile-restore-ui"),starMapModal:document.getElementById("starmap-modal"),btnCloseStarMap:document.getElementById("btn-close-starmap"),inputSeed:document.getElementById("input-seed"),btnWarpSeed:document.getElementById("btn-warp-seed"),starMapCanvas:document.getElementById("starmap-canvas"),starMapCoords:document.getElementById("starmap-coords"),starMapInspector:document.getElementById("starmap-inspector"),starMapInspBadge:document.getElementById("starmap-insp-badge"),starMapInspStatus:document.getElementById("starmap-insp-status"),starMapInspName:document.getElementById("starmap-insp-name"),starMapInspMeta:document.getElementById("starmap-insp-meta"),starMapInspJump:document.getElementById("btn-starmap-jump"),btnStarMapHome:document.getElementById("btn-starmap-home"),btnStarMapRandom:document.getElementById("btn-starmap-random"),btnStarMapZoomIn:document.getElementById("btn-starmap-zoom-in"),btnStarMapZoomOut:document.getElementById("btn-starmap-zoom-out")};function Lt(G,j){const X=_.getSurfaceInfoAtWorldPos(G),lt=Number.isFinite(j)?j:G.length();if(S)if(X.isRingworld){if(W){const ft=W.groundRadius+X.altitude,yt=S.getWalkableDeckRadius(G,ft);if(yt!==null){const ct=yt-W.groundRadius;if(ct>0)return{groundRadius:X.groundRadius,altitude:X.altitude-ct,upNormal:X.upNormal,isRingworld:!0}}}}else{const ft=S.getWalkableDeckRadius(G,lt);if(ft!==null&&ft>X.groundRadius)return{groundRadius:ft,altitude:lt-ft,upNormal:X.upNormal,isRingworld:!1}}return{groundRadius:X.groundRadius,altitude:X.altitude,upNormal:X.upNormal,isRingworld:X.isRingworld}}function fe(G,j){if(G==="walk"||j<=20)return .02;if(j>=350)return 0;const X=$.smoothstep(j,30,120);return $.lerp(-.05,-.15,X)}function Oe(G,j,X,lt,ft){if(ft>=2200)return;let yt=Lt(G,G.length());if(!(yt.altitude>=.85))if(ft<50){if(lt>2.6){let ut=2.6,vt=lt;for(let ht=0;ht<6;ht++){const bt=.5*(ut+vt);Rt.copy(j).addScaledVector(X,bt),Lt(Rt,Rt.length()).altitude>=.85?ut=bt:vt=bt}G.copy(j).addScaledVector(X,ut),yt=Lt(G,G.length())}if(yt.altitude<.85){const ut=.85-yt.altitude;G.addScaledVector(yt.upNormal,ut),j.addScaledVector(yt.upNormal,ut*.35)}}else G.addScaledVector(yt.upNormal,.85-yt.altitude)}function Gt(G,j=null,X=null,lt=null,ft=0){var At;const yt=G.up.clone().normalize(),ct=G.forward.clone().normalize();Q.up.copy(yt);const ut=St.copy(ct).addScaledVector(yt,-ct.dot(yt));ut.lengthSq()<1e-6?ut.set(0,0,-1).addScaledVector(yt,yt.z).normalize():ut.normalize();const vt=kt.crossVectors(ut,yt).normalize(),ht=Rt.copy(ut).negate();Kt.makeBasis(vt,yt,ht),Q.basisQuat.setFromRotationMatrix(Kt),Q.yaw=typeof ft=="number"?ft:0;const bt=$.clamp(ct.dot(yt),-.95,.95);Q.pitch=typeof j=="number"?j:$.clamp(Math.asin(bt)*.68,-1.15,.85),Q.dist=typeof X=="number"?X:10.5,typeof X=="number"&&X>14&&(Q.userZoomAdjusted=!0),typeof lt=="number"?(Q.fov=lt,Q.cinematicFov=lt<55?lt:null,c.fov=lt,c.updateProjectionMatrix()):Q.cinematicFov=null,Q.smoothTarget.copy(G.position),ue.set(Q.pitch,Q.yaw,0,"YXZ"),Xt.setFromEuler(ue),se.copy(Q.basisQuat).multiply(Xt);const mt=St.set(0,0,1).applyQuaternion(se).normalize(),xt=Q.dist>22?1.85+Math.min(4.2,(Q.dist-22)*.16):((At=b.avatarState)==null?void 0:At.mode)==="walk"?1.42:1.32;Q.lookTarget.copy(Q.smoothTarget).addScaledVector(Q.up,xt),c.position.copy(Q.lookTarget).addScaledVector(mt,Q.dist);const pt=Lt(G.position,G.position.length()).altitude;Oe(c.position,Q.lookTarget,mt,Q.dist,pt),c.up.copy(Q.up),c.lookAt(Q.lookTarget),c.updateMatrixWorld()}function Ze(G,j=!1){var vt,ht,bt,mt;f&&Mo(),C.clear(),F.clear();const X=((vt=T==null?void 0:T.starConfig)==null?void 0:vt.exoticStarType)||"standard",lt=(T==null?void 0:T.exoticWorldType)||"standard";T=G;const ft=((ht=T==null?void 0:T.starConfig)==null?void 0:ht.exoticStarType)||"standard",yt=(T==null?void 0:T.exoticWorldType)||"standard";(!j||X!==ft||lt!==yt)&&v.loadSystem(T),_.loadPlanet(T),m.configurePlanet(T),x.build(T),W=_.getSurfaceMegastructureAnchor(),S.build(T,W),b.setPlanetScale(T.planetRadius,(bt=T.atmosphere)==null?void 0:bt.height,((mt=T.atmosphere)==null?void 0:mt.enabled)!==!1);const ct=new URL(window.location.href);if(ct.searchParams.set("seed",T.seed),window.history.replaceState(null,"",ct.toString()),!j){const xt=_.getInitialOrbitSpawn();b.placeAtTransform(xt.position,xt.up,xt.forward,"space"),b.toggleWings(!0),Q.userZoomAdjusted=!1,Q.userLookAdjusted=!1,Gt(xt)}const ut=p.getShaderTimeSec();p.getSunDirection(T,_t),_.update(.016,c.position,_t,ut,c,re.state),je(),ce(!0),O==null||O.refreshMeta(),U==null||U.refresh()}function De(G){const j=String(G||"YG-4092").trim()||"YG-4092",X=B.warpToSeed(j);L=null,Z=null,Ze(X.spec,!1),Y==null||Y.setCurrentSeed(X.spec.seed||j,!0)}function wo(){let G=Ca();for(let j=0;j<8;j++){const X=j===0?G:Ca(),lt=Ai(X,{lat:0,lon:0},{role:"primary"});if(lt.surfaceMegastructure||lt.skyMegastructure||lt.isRingworld){G=X;break}}if(De(G),p.getSunDirection(T,_t),!(T!=null&&T.isRingworld)&&(T!=null&&T.surfaceMegastructure)&&W){const j=W.position.clone(),X=W.upNormal.clone().normalize(),lt=_t.clone().addScaledVector(X,-_t.dot(X));lt.lengthSq()<1e-4&&lt.set(0,0,1).addScaledVector(X,-X.z),lt.normalize().applyAxisAngle(X,.75).normalize();const ft=Math.max(560,(T.surfaceMegastructure.padRadius||460)*1.32),yt=j.clone().addScaledVector(lt,ft),ct=_.getSurfaceInfoAtWorldPos(yt),ut=ct.upNormal.clone().normalize(),vt=38,ht=ct.groundPoint.clone().addScaledVector(ut,vt),bt=j.clone().addScaledVector(X,110).sub(ht).normalize(),mt=$.clamp(Math.asin($.clamp(bt.dot(ut),-.45,.45)),-.15,.28);b.placeAtTransform(ht,ut,bt,"surf"),b._lastAltitude=vt,b.stowWings(!0),Q.userZoomAdjusted=!1,Q.userLookAdjusted=!0,Gt({position:ht,up:ut,forward:bt},mt,8.5,64,0),_._updateStreamedProps(ht,!0),ce(!0)}else pe("surface_ground");n(`已降临「${(T==null?void 0:T.nameZh)||G}」· ${Te(T).text}`),g.playPlanetArrival()}function pe(G){var yt;if(!T)return;const j=T.planetRadius||4200,X=T.atmosphere||{};Number(X.height);const lt=!!(T.isRingworld||(yt=_.evaluator)!=null&&yt.isRingworld),ft=p.getShaderTimeSec();if(p.getSunDirection(T,_t),G==="orbit_globe"){const ct=_t.clone().normalize(),ut=x._orbitalRingMeta;let vt=Math.abs(ct.y)<.85?new z(0,1,0):new z(0,0,1);ut!=null&&ut.anchor&&(ut.anchor.updateMatrixWorld(!0),vt=new z(0,1,0).applyQuaternion(ut.anchor.quaternion).normalize());const ht=new z().crossVectors(vt,ct).normalize(),mt=ct.clone().multiplyScalar(.12).addScaledVector(ht,.74).addScaledVector(vt,.66).normalize().clone().multiplyScalar(ut?j*4.45:j*4.85),xt=vt.clone(),pt=mt.clone().negate().normalize(),At=$.clamp(Math.asin($.clamp(pt.dot(xt),-.92,.92)),-.95,.95);b.placeAtTransform(mt,xt,pt,"space"),b.stowWings(!0),Q.userZoomAdjusted=!0,Q.userLookAdjusted=!0,Gt({position:mt,up:xt,forward:pt},At,42,27,-.05)}else if(G==="cloud_sea"){const ct=X.enabled===!1?Math.round(j*.12):Math.round((X.cloudBase||280)+(X.cloudThickness||280)*1.18),ut=lt?new z(0,0,16):new z(.08,.98,.18).normalize().multiplyScalar(j),vt=_.getSurfaceInfoAtWorldPos(ut),ht=vt.upNormal.clone().normalize(),bt=vt.groundPoint.clone().addScaledVector(ht,ct),mt=new z(0,0,-1);mt.addScaledVector(ht,-mt.dot(ht)).normalize(),b.placeAtTransform(bt,ht,mt,"surf"),b._lastAltitude=ct,b.stowWings(!0),Q.userZoomAdjusted=!1,Q.userLookAdjusted=!0,Gt({position:bt,up:ht,forward:mt},-.22,9.2,68)}else if(G==="sky_mega_closeup"){const ct=T.skyMegastructure;if(!ct){n("当前星球未探测到轨道巨构"),pe("orbit_globe");return}const ut=x.getOrbitalRingInspectionPose("citadel",_t);if(ut){const{position:vt,up:ht,forward:bt}=ut,mt=$.clamp(Math.asin($.clamp(bt.dot(ht),-.92,.92)),-.95,.95),xt=ct.type==="dyson_shell"||ct.type==="dyson_swarm",pt=ct.type==="jormungandr_world_serpent"||ct.type==="death_lines_void_filaments"||ct.type==="dual_vector_foil_plane"||ct.type==="four_d_fragment_bubble"||ct.type==="precursor_star_roads"||ct.type==="cosmic_string_rift";b.placeAtTransform(vt,ht,bt,"space"),b.stowWings(!0),Q.userZoomAdjusted=!0,Q.userLookAdjusted=!0,Gt({position:vt,up:ht,forward:bt},mt,42,pt?52:xt?29:26,pt?0:xt?-.02:-.04)}else{pe("orbit_globe");return}}else if(G==="trench_flythrough"){const ct=x.getOrbitalRingInspectionPose("trench",_t);if(!ct){n("当前无赤道轨道环船坞深沟"),pe("orbit_globe");return}const{position:ut,up:vt,forward:ht}=ct,bt=$.clamp(Math.asin($.clamp(ht.dot(vt),-.92,.92)),-.95,.95);b.placeAtTransform(ut,vt,ht,"space"),b.stowWings(!0),Q.userZoomAdjusted=!0,Q.userLookAdjusted=!0,Gt({position:ut,up:vt,forward:ht},bt,24,32,0)}else if(G==="surface_mega_vista"){const ct=T.surfaceMegastructure;if(!ct||!W){n("当前星球无地表巨构，可先在列表中点击生成"),pe("surface_ground");return}const ut=W.position.clone(),vt=W.upNormal.clone().normalize(),ht=W.tangentQuat?W.tangentQuat.clone():new Ut().setFromUnitVectors(new z(0,1,0),vt),bt=new Ut().setFromAxisAngle(new z(0,1,0),typeof ct.yaw=="number"?ct.yaw:0);ht.multiply(bt);let mt,xt,pt,At=85,Zt=36,ee=29;if(ct.type==="liminal_pool_viaduct"){const $t=new z(-230,88,610).applyQuaternion(ht),Qt=new z(10,115,-40).applyQuaternion(ht);mt=ut.clone().add($t),xt=mt.clone().normalize(),pt=ut.clone().add(Qt),At=88,Zt=36,ee=30}else if(ct.type==="ivory_catenary_spire"){const $t=new z(-210,340,1680).applyQuaternion(ht),Qt=new z(0,640,0).applyQuaternion(ht),Ot=ut.clone().add($t),ae=_.getSurfaceInfoAtWorldPos(Ot);xt=ae.upNormal.clone().normalize(),At=340,mt=ae.groundPoint.clone().addScaledVector(xt,At),pt=ut.clone().add(Qt),Zt=34,ee=34}else if(ct.type==="cliff_monolith_sanctuary"||ct.type==="petra_canyon_sanctuary"){const $t=ct.type==="petra_canyon_sanctuary",Qt=new z($t?220:310,35,$t?680:860).applyQuaternion(ht),Ot=new z(-10,$t?115:155,-20).applyQuaternion(ht);mt=ut.clone().add(Qt);const ae=_.getSurfaceInfoAtWorldPos(mt);xt=ae.upNormal.clone().normalize();const Pe=ae.groundPoint.clone().addScaledVector(xt,65);mt.length()<Pe.length()&&mt.copy(Pe),pt=ut.clone().add(Ot),At=Math.max(65,mt.length()-ae.groundRadius),Zt=36,ee=29}else if(ct.type==="imperial_celestial_palace"){const $t=new z(240,220,1080).applyQuaternion(ht),Qt=new z(0,165,-80).applyQuaternion(ht),Ot=ut.clone().add($t),ae=_.getSurfaceInfoAtWorldPos(Ot);xt=ae.upNormal.clone().normalize(),At=220,mt=ae.groundPoint.clone().addScaledVector(xt,At),pt=ut.clone().add(Qt),Zt=18,ee=35}else if(ct.type==="indian_inverted_stepwell"){const $t=new z(140,515,560).applyQuaternion(ht),Qt=new z(0,140,0).applyQuaternion(ht),Ot=ut.clone().add($t),ae=_.getSurfaceInfoAtWorldPos(Ot);xt=ae.upNormal.clone().normalize(),At=515,mt=ae.groundPoint.clone().addScaledVector(xt,At),pt=ut.clone().add(Qt),Zt=18,ee=46}else if(ct.type==="yggdrasil_world_tree"||ct.type==="fusang_ten_suns_tree"||ct.type==="jianmu_sky_pillar"){const $t=_t.clone().addScaledVector(vt,-_t.dot(vt));$t.lengthSq()<1e-4&&$t.set(0,0,1).addScaledVector(vt,-vt.z),$t.normalize().applyAxisAngle(vt,.72).normalize();const Qt=ct.type==="jianmu_sky_pillar",Ot=Qt?3550:3050,ae=ut.clone().addScaledVector($t,Ot),Pe=_.getSurfaceInfoAtWorldPos(ae);xt=Pe.upNormal.clone().normalize(),At=440,mt=Pe.groundPoint.clone().addScaledVector(xt,At),pt=ut.clone().addScaledVector(vt,Qt?1380:1120),Zt=24,ee=48}else if(ct.type==="blame_abyssal_wall"){const Qt=new z(-.04,.996,.08).normalize().clone().multiplyScalar(j),Ot=Qt.clone().sub(ut);Ot.addScaledVector(vt,-Ot.dot(vt)),Ot.lengthSq()<1e-4&&Ot.set(0,0,1),Ot.normalize();const ae=new z().crossVectors(vt,Ot).normalize(),Pe=Qt.clone().addScaledVector(Ot,1080).addScaledVector(ae,340),$e=_.getSurfaceInfoAtWorldPos(Pe);xt=$e.upNormal.clone().normalize(),At=560,mt=$e.groundPoint.clone().addScaledVector(xt,At),pt=Qt.clone().lerp(ut,.52).addScaledVector(vt,95),Zt=38,ee=32}else if(ct.type==="ancient_stargate_ruin"){const Qt=new z(0,0,1).applyQuaternion(ht).dot(_t)>=0?1:-1,Ot=new z(240*Qt,205,1320*Qt).applyQuaternion(ht),ae=new z(0,215,0).applyQuaternion(ht),Pe=ut.clone().add(Ot),$e=_.getSurfaceInfoAtWorldPos(Pe);xt=$e.upNormal.clone().normalize(),At=205,mt=$e.groundPoint.clone().addScaledVector(xt,At),pt=ut.clone().add(ae),Zt=30,ee=30}else{const $t=_t.clone().addScaledVector(vt,-_t.dot(vt));$t.lengthSq()<1e-4&&$t.set(0,0,1).addScaledVector(vt,-vt.z),$t.normalize(),$t.applyAxisAngle(vt,1.18).normalize();const Qt=Math.max(1520,(ct.padRadius||460)*3.1),Ot=ut.clone().addScaledVector(vt,240);let ae=null,Pe=null,$e=-1e9;const Re=[1.18,.52,-.45,2.05];for(const Ma of Re){const Xe=$t.clone().applyAxisAngle(vt,Ma-1.18).normalize(),$o=ut.clone().addScaledVector(Xe,Qt),cs=_.getSurfaceInfoAtWorldPos($o),Sa=cs.upNormal.clone().normalize(),Ar=cs.groundPoint.clone().addScaledVector(Sa,310);let Ws=1e9;for(let Rn=1;Rn<=4;Rn++){const e0=Rn/5,Tr=Ar.clone().lerp(Ot,e0),o0=_.getSurfaceInfoAtWorldPos(Tr),zr=Tr.length()-o0.groundRadius;zr<Ws&&(Ws=zr)}Ws>$e&&($e=Ws,ae=Ar,Pe=Sa)}xt=Pe,At=310,mt=ae,pt=Ot,Zt=28,ee=30}const ao=pt.sub(mt).normalize(),ze=$.clamp(Math.asin($.clamp(ao.dot(xt),-.85,.85)),-.65,.65);b.placeAtTransform(mt,xt,ao,"surf"),b._lastAltitude=At,b.stowWings(!0),Q.userZoomAdjusted=!0,Q.userLookAdjusted=!0,Gt({position:mt,up:xt,forward:ao},ze,Zt,ee),_._updateStreamedProps(mt,!0)}else if(G==="surface_mega_closeup"){const ct=T.surfaceMegastructure;if(!ct||!W){n("当前星球无地表巨构，可先在列表中点击生成"),pe("surface_ground");return}const ut=W.position.clone(),vt=W.upNormal.clone().normalize(),ht=W.tangentQuat?W.tangentQuat.clone():new Ut().setFromUnitVectors(new z(0,1,0),vt),bt=new Ut().setFromAxisAngle(new z(0,1,0),typeof ct.yaw=="number"?ct.yaw:0);ht.multiply(bt);let mt,xt;const pt=ct.type;pt==="liminal_pool_viaduct"?(mt=new z(-155,18,228),xt=new z(-25,42,-30)):pt==="imperial_celestial_palace"?(mt=new z(28,28,485),xt=new z(0,92,-20)):pt==="cliff_monolith_sanctuary"||pt==="petra_canyon_sanctuary"?(mt=new z(55,18,125),xt=new z(0,58,-45)):pt==="indian_inverted_stepwell"?(mt=new z(0,312,265),xt=new z(0,140,0)):pt==="cosmic_leviathan_fall"?(mt=new z(72,16,165),xt=new z(0,52,-20)):pt==="blame_abyssal_wall"?(mt=new z(24,18,220),xt=new z(0,120,-40)):pt==="yggdrasil_world_tree"||pt==="fusang_ten_suns_tree"||pt==="jianmu_sky_pillar"||pt==="dark_bramble_canopy"?(mt=new z(48,20,245),xt=new z(0,95,0)):(mt=new z(42,20,275),xt=new z(0,82,0));const At=ut.clone().add(mt.clone().applyQuaternion(ht)),Zt=_.getSurfaceInfoAtWorldPos(At),ee=Zt.upNormal.clone().normalize(),ao=Math.max(At.length(),Zt.groundRadius+10),ze=At.clone().normalize().multiplyScalar(ao);Zt.isRingworld&&ze.copy(Zt.groundPoint).addScaledVector(ee,Math.max(12,mt.y));const Qt=ut.clone().add(xt.applyQuaternion(ht)).sub(ze).normalize(),Ot=$.clamp(Math.asin($.clamp(Qt.dot(ee),-.85,.85)),-.75,.65),ae=Math.max(10,Lt(ze,ze.length()).altitude);b.placeAtTransform(ze,ee,Qt,"surf"),b._lastAltitude=ae,b.stowWings(!0),Q.userZoomAdjusted=!0,Q.userLookAdjusted=!0,Gt({position:ze,up:ee,forward:Qt},Ot,8.5,50),_._updateStreamedProps(ze,!0)}else if(G==="exotic_star_vista"){const ct=_t.clone().normalize(),ut=Math.abs(ct.y)<.85?new z(0,1,0):new z(0,0,1),vt=new z().crossVectors(ut,ct).normalize(),ht=ut.clone().multiplyScalar(.92).addScaledVector(ct,-.3).addScaledVector(vt,.24).normalize(),bt=lt?new z(0,j*.35,j*.45):ht.clone().multiplyScalar(j*1.42),mt=lt?new z(0,1,0):bt.clone().normalize(),xt=bt.clone().negate().normalize(),pt=ct.clone().multiplyScalar(.96).addScaledVector(xt,.14).normalize(),At=$.clamp(Math.asin($.clamp(pt.dot(mt),-.92,.92)),-.95,.95);b.placeAtTransform(bt,mt,pt,"space"),b.stowWings(!0),Q.userZoomAdjusted=!0,Q.userLookAdjusted=!0,Gt({position:bt,up:mt,forward:pt},At,28,52,0)}else if(G==="surface_ground"){const ct=x.getOverheadRingWorldPoint(_t);if(ct&&!lt){const ut=ct.clone().normalize(),vt=new z(0,1,0).addScaledVector(ut,-ut.y);vt.lengthSq()<1e-4&&vt.set(1,0,0),vt.normalize();let ht=null,bt=null,mt=54,xt=-1e9;for(const ze of[0,.45,-.45,.95,-.95,1.45]){const $t=vt.clone().applyAxisAngle(ut,ze).normalize(),Qt=ut.clone().multiplyScalar(.92).addScaledVector($t,.39).normalize(),Ot=_.getSurfaceInfoAtWorldPos(Qt.multiplyScalar(j)),ae=Ot.upNormal.clone().normalize(),Pe=ct.clone().sub(Ot.groundPoint);if(Pe.addScaledVector(ae,-Pe.dot(ae)),Pe.lengthSq()<1e-4)continue;Pe.normalize();let $e=0;for(const Xe of[80,180,320,480]){const $o=Ot.groundPoint.clone().addScaledVector(Pe,Xe),Sa=_.getSurfaceInfoAtWorldPos($o).groundRadius-Ot.groundRadius;Sa>$e&&($e=Sa)}const Re=Math.max(54,Math.min(220,$e+42)),Ma=Ot.groundRadius-$e*1.4;Ma>xt&&(xt=Ma,bt=ae,mt=Re,ht=Ot.groundPoint.clone().addScaledVector(ae,Re))}const pt=bt||new z(0,1,0),At=mt,Zt=ht||ut.clone().multiplyScalar(j+60),ee=ct.clone().sub(Zt).normalize(),ao=$.clamp(Math.asin($.clamp(ee.dot(pt),-.75,.72)),.18,.62);b.placeAtTransform(Zt,pt,ee,"surf"),b._lastAltitude=At,b.toggleWings(!1,!0),Q.userZoomAdjusted=!1,Q.userLookAdjusted=!0,Gt({position:Zt,up:pt,forward:ee},ao,7.8,66,0),_._updateStreamedProps(Zt,!0)}else{window.__COSMOS_DEBUG__.teleportToGroundVista(42,"surf");return}}v.update(ft,_t,1,c.position),x.update(ft,_t,null,p.getHazeMultiplier(),c.position),_.update(.016,c.position,_t,ft,c,re.state),b.updateSeamlessMovement(.016,No,{keys:{}},c,Lt,!1),ce(!0)}function _e(G,j={},X=null){var ee;const lt=String(G||(T==null?void 0:T.seed)||"YG-4092").trim()||"YG-4092",ft=!T||lt.toUpperCase()!==T.seed.toUpperCase(),yt=!!(T!=null&&T.isRingworld),ct=b.group.position.clone(),ut=Lt(ct,ct.length()),vt=Math.max(0,ut.altitude),ht=ct.lengthSq()>1?ct.clone().normalize():new z(0,1,0),bt=Number((ee=T==null?void 0:T.atmosphere)==null?void 0:ee.height)||1400,mt=vt>bt*1.15;let xt=B.activeBody;(ft||!xt)&&(xt=B.warpToSeed(lt));const pt={role:(xt==null?void 0:xt.role)||"primary",sectorArchetype:(xt==null?void 0:xt.sectorArchetype)||"solitary"};j.biomeOverride&&j.biomeOverride!=="auto"&&(pt.biomeOverride=j.biomeOverride),Number.isFinite(j.radiusOverride)&&j.radiusOverride>=1600&&(pt.radiusOverride=j.radiusOverride),j.hydrologyOverride&&j.hydrologyOverride!=="auto"&&(pt.hydrologyOverride=j.hydrologyOverride),j.mountainStyleOverride&&j.mountainStyleOverride!=="auto"&&(pt.mountainStyleOverride=j.mountainStyleOverride),j.ringMode==="ring"?(pt.forceRing=!0,pt.forceNoRing=!1):j.ringMode==="no_ring"&&(pt.forceNoRing=!0,pt.forceRing=!1),Number.isFinite(j.cloudCoverageOverride)&&(pt.cloudCoverageOverride=j.cloudCoverageOverride),j.skyMegaTypeOverride&&j.skyMegaTypeOverride!=="auto"&&(pt.skyMegaTypeOverride=j.skyMegaTypeOverride),j.skyEraOverride&&j.skyEraOverride!=="auto"&&(pt.skyEraOverride=j.skyEraOverride),j.skyEthosOverride&&j.skyEthosOverride!=="auto"&&(pt.skyEthosOverride=j.skyEthosOverride),j.skyComplexityOverride&&j.skyComplexityOverride!=="auto"&&(pt.skyComplexityOverride=j.skyComplexityOverride),j.skyCurvatureOverride&&j.skyCurvatureOverride!=="auto"&&(pt.skyCurvatureOverride=j.skyCurvatureOverride),j.skyRepetitionOverride&&j.skyRepetitionOverride!=="auto"&&(pt.skyRepetitionOverride=j.skyRepetitionOverride),j.skyVariantSalt&&(pt.skyVariantSalt=j.skyVariantSalt),j.surfaceMegaTypeOverride&&j.surfaceMegaTypeOverride!=="auto"&&(pt.surfaceMegaTypeOverride=j.surfaceMegaTypeOverride),j.surfEraOverride&&j.surfEraOverride!=="auto"&&(pt.surfEraOverride=j.surfEraOverride),j.surfEthosOverride&&j.surfEthosOverride!=="auto"&&(pt.surfEthosOverride=j.surfEthosOverride),j.surfComplexityOverride&&j.surfComplexityOverride!=="auto"&&(pt.surfComplexityOverride=j.surfComplexityOverride),j.surfCurvatureOverride&&j.surfCurvatureOverride!=="auto"&&(pt.surfCurvatureOverride=j.surfCurvatureOverride),j.surfRepetitionOverride&&j.surfRepetitionOverride!=="auto"&&(pt.surfRepetitionOverride=j.surfRepetitionOverride),j.surfVariantSalt&&(pt.surfVariantSalt=j.surfVariantSalt),j.exoticStarOverride&&j.exoticStarOverride!=="auto"&&(pt.exoticStarOverride=j.exoticStarOverride),j.exoticWorldOverride&&j.exoticWorldOverride!=="auto"&&(pt.exoticWorldOverride=j.exoticWorldOverride);const At=Ai(lt,{lat:0,lon:0},pt);xt&&(xt.spec=At),L=null,Z=null;const Zt=X===null&&(ft||yt!==!!At.isRingworld);if(Ze(At,!Zt),X)pe(X);else if(!Zt&&!At.isRingworld&&(!mt||At.planetRadius>ct.length()*.75)){const ao=ht.clone().multiplyScalar(At.planetRadius),ze=_.getSurfaceInfoAtWorldPos(ao),$t=Math.max(8,Math.min(vt,At.planetRadius*1.4)),Qt=ze.groundPoint.clone().addScaledVector(ze.upNormal,$t),Ot=Qt.clone().sub(b.group.position);b.group.position.copy(Qt),c.position.add(Ot),Q.smoothTarget.add(Ot),Q.lookTarget.add(Ot),_.update(.016,c.position,_t,p.getShaderTimeSec(),c,re.state),_._updateStreamedProps(Qt,!0)}O==null||O.refreshMeta(),U==null||U.refresh()}function Te(G){var X,lt,ft;if(!G)return{hasMega:!1,text:"未探测到巨构信号"};const j=[];if(G.isRingworld?j.push("环形世界"):G.worldType==="blame_megacity_crust"&&j.push("硅基巨构表壳"),(X=G.skyMegastructure)!=null&&X.type){const yt=Fs[G.skyMegastructure.type]||G.skyMegastructure.nameZh||G.skyMegastructure.type;j.push(`轨道：${yt}`)}if((lt=G.secondarySkyMegastructure)!=null&&lt.type){const yt=Fs[G.secondarySkyMegastructure.type]||G.secondarySkyMegastructure.nameZh||G.secondarySkyMegastructure.type;j.push(`伴随轨道：${yt}`)}if((ft=G.surfaceMegastructure)!=null&&ft.type){const yt=$i[G.surfaceMegastructure.type]||G.surfaceMegastructure.nameZh||G.surfaceMegastructure.type;j.push(`地表：${yt}`)}return{hasMega:j.length>0,text:j.length>0?j.join(" · "):"未探测到巨构信号（自然行星）"}}function Ye(G,j,X,lt=null,ft=!1){if(!G||!K.orbitReticle)return!1;const yt=it.has(G.seed);it.add(G.seed);const ct=Te(G),ut=$.clamp(j,36,Math.max(40,window.innerWidth-260)),vt=$.clamp(X,36,Math.max(40,window.innerHeight-110));if(K.orbitReticle.classList.remove("hidden"),K.orbitReticle.style.left=`${ut}px`,K.orbitReticle.style.top=`${vt}px`,K.reticleTitle&&(K.reticleTitle.textContent=`锁定行星 · ${G.nameZh}`),K.reticleMeta){const ht=((G.planetRadius||4200)/1e3).toFixed(2),bt=lt!==null?`${(lt/1e3).toFixed(1)} km`:"当前环绕";K.reticleMeta.textContent=`${bt} · R=${ht}km · ${G.biomeNameZh||G.biome}`}return K.reticleMega&&(K.reticleMega.textContent=`巨构类型：${ct.text}`,K.reticleMega.classList.toggle("has-mega",ct.hasMega)),K.contextSubhint&&(K.contextSubhint.textContent=ft?`已锁定「${G.nameZh}」· 巨构类型：${ct.text} · 点击或按 [E] 俯冲降落`:`已锁定「${G.nameZh}」· 巨构类型：${ct.text} · 点击或按 [E] 飞往降落`),ft&&!yt&&je(),g.playTargetLock(G.seed),!0}function je(){if(!T)return;K.planetName&&(K.planetName.textContent=T.nameZh),K.planetCode&&(K.planetCode.textContent=T.codeEn),K.seedText&&(K.seedText.textContent=T.seed);const G=((T.planetRadius||4200)/1e3).toFixed(2),j=T.biomeNameZh||T.biome,X=b.getFlightTelemetry(),lt=Number(X.atmoLimit)||1450;Number(X.altitudeM)<=lt*.75&&it.add(T.seed);const yt=it.has(T.seed)||I,ct=[`半径 ${G}km · ${j}`];if(yt){const ut=Te(T);ct.push(`巨构类型：${ut.text}`)}else ct.push("瞄准或悬停行星以锁定探测巨构类型");K.megaDesc&&(K.megaDesc.textContent=ct.join(" · ")),K.teleBiome&&(K.teleBiome.textContent=j)}let Nt=0;function ce(G=!1){var vt,ht;const j=performance.now();if(!G&&j-Nt<60)return;Nt=j;const X=b.getFlightTelemetry(),lt=Math.max(0,Number(X.speedMs)||0),ft=Number(X.altitudeM)||0,yt=Number(X.atmoLimit)||1450,ct=Number(X.pulseMinAlt)||1150,ut=Math.max(6e3,((T==null?void 0:T.planetRadius)||4200)*2.2);if(K.teleSpeed&&(lt>=1e3?K.teleSpeed.innerHTML=`${(lt/1e3).toFixed(2)} <small>km/s</small>`:K.teleSpeed.innerHTML=`${Math.round(lt)} <small>m/s</small>`),K.teleAltitude&&(ft>ut?(K.teleAltitude.textContent="OPEN SPACE",K.teleAltitude.classList.add("open-space")):(K.teleAltitude.classList.remove("open-space"),ft>=1e3?K.teleAltitude.innerHTML=`${(ft/1e3).toFixed(2)} <small>km</small>`:K.teleAltitude.innerHTML=`${Math.max(0,Math.round(ft))} <small>m</small>`)),K.pillPulse&&(K.pillPulse.classList.toggle("pulse-active",!!X.pulseActive),K.pillPulse.classList.toggle("ready",!X.pulseActive&&ft>ct)),K.pillBoost&&K.pillBoost.classList.toggle("boost-active",!!(X.boostActive||X.reEntryIntensity>.1)),K.pillSurf){const bt=X.mode==="surf"||X.mode==="space"||X.mode==="orbit";K.pillSurf.classList.toggle("active",bt)}if(K.modeBadge){let bt=X.mode;J.active?bt="warp":X.pulseActive?bt="pulse":X.mode==="space"&&ft>yt&&ft<ut&&(bt="orbit"),K.modeBadge.textContent=$p[bt]||bt}J.active?(K.btnContextPrimary&&(K.btnContextPrimary.textContent="超空间光翼跃迁中..."),K.contextSubhint&&(K.contextSubhint.textContent="正在穿越星际折叠通道"),(vt=K.orbitReticle)==null||vt.classList.add("hidden")):ft>yt*.75?(K.btnContextPrimary&&(K.btnContextPrimary.textContent=Z?`[E] 脉冲飞往「${Z.spec.nameZh}」`:"[E] 俯冲降落星球"),K.contextSubhint&&!L&&!Z&&(K.contextSubhint.textContent="俯冲降落当前星球，或瞄准远方星体点击 / 按 [J] 脉冲飞往其他星球")):(K.btnContextPrimary&&(K.btnContextPrimary.textContent="[O] 升空返回轨道"),K.contextSubhint&&(K.contextSubhint.textContent=X.mode==="walk"?"地表漫步中 · [F] 御剑飞行 · [Shift] 冲刺 · [I] 剑匣 · [G] 光翼":"大气内御剑飞行 · [Shift] 音障再入加力 · [F] 收板踏勘 · [O] 升空"),(ht=K.orbitReticle)==null||ht.classList.add("hidden"))}function Vt(G=null){var ft,yt;if(J.active||dt.isActive())return;let j=G,X=null;if(!j){const ct=!!(T!=null&&T.isRingworld||(ft=_.evaluator)!=null&&ft.isRingworld),ut=(T==null?void 0:T.planetRadius)||2e4,vt=ct?new z(0,0,18):new z(0,ut,18),ht=_.getSurfaceInfoAtWorldPos(vt);j=ht.groundPoint.clone().addScaledVector(ht.upNormal,35),X=new z(0,0,-1)}L=null,T!=null&&T.seed&&(it.add(T.seed),je()),(yt=K.orbitReticle)==null||yt.classList.add("hidden"),b.engageAutoDive(j,X),g.playOrbitalTransition("dive");const lt=Te(T);n(G?`锁定着陆区 · ${lt.text}`:`锁定北极景观谷地 · ${lt.text}`)}function Ue(){J.active||dt.isActive()||(b.engageOrbitalClimb(),g.playOrbitalTransition("climb"),n(`正加速突破大气层返回「${(T==null?void 0:T.nameZh)||"星海"}」低轨`))}function oo(G){var X;if(f&&Mo(),J.active)return;F.cancelAction();const j=String(G||"").trim()||Ca();L=null,(X=K.orbitReticle)==null||X.classList.add("hidden"),N&&Bt(),dt.isAlbumOpen()&&dt.closeAlbum(),dt.isActive()&&dt.exit(),J.active=!0,J.elapsed=0,J.swapped=!1,J.nextSeed=j,J.effect=0,v.prepareSky(j),_.preparePlanet(B.prepareWarp(j)),b.setMode("warp"),b.toggleWings(!0),g.playWarpEngage(),ce(!0),n(`展开光翼 · 超空间跃迁至 ${j}`)}function Ft(){var G;dt.isActive()&&dt.exit(),dt.isAlbumOpen()&&dt.closeAlbum(),N=!0,(G=K.starMapModal)==null||G.classList.remove("hidden"),K.inputSeed&&T&&(K.inputSeed.value=T.seed),Y==null||Y.setCurrentSeed((T==null?void 0:T.seed)||D,!1),Y==null||Y.open(),g.playStarMapToggle(!0)}function Bt(){var G;N&&g.playStarMapToggle(!1),N=!1,(G=K.starMapModal)==null||G.classList.add("hidden"),Y==null||Y.close()}function ie(){var G,j,X,lt;K.starMapCanvas&&(Y=new zf({initialSeed:D,canvas:K.starMapCanvas,coordsEl:K.starMapCoords,inspectorEl:K.starMapInspector,inspBadgeEl:K.starMapInspBadge,inspStatusEl:K.starMapInspStatus,inspNameEl:K.starMapInspName,inspMetaEl:K.starMapInspMeta,inspJumpBtn:K.starMapInspJump,onSelectStar:()=>g.playUiClick(),onWarpToSeed:ft=>oo(ft)}),(G=K.btnStarMapHome)==null||G.addEventListener("click",()=>Y==null?void 0:Y.centerOnCurrent()),(j=K.btnStarMapRandom)==null||j.addEventListener("click",()=>Y==null?void 0:Y.focusRandomNearbyStar()),(X=K.btnStarMapZoomIn)==null||X.addEventListener("click",()=>Y==null?void 0:Y.zoomBy(1.28)),(lt=K.btnStarMapZoomOut)==null||lt.addEventListener("click",()=>Y==null?void 0:Y.zoomBy(1/1.28)))}const dt=new Sf({renderer:s,atmospherePipeline:m,scene:r,camera:c,worldClock:p,yijian:b,isMobile:i.isMobile,getCurrentPlanetSpec:()=>T,getCurrentMode:()=>{var G;return J.active?"warp":((G=b.avatarState)==null?void 0:G.mode)||"space"},getShaderTimeSec:()=>p.getShaderTimeSec(),onRequestWarpSeed:G=>oo(G),onShutter:()=>g.playShutter(),onUiClick:()=>g.playUiClick(),showToast:n}),re=new Ff({renderer:s,camera:c,isMobile:i.isMobile,onRenderChange:()=>{f&&(f.redraw=!0)},atmospherePipeline:m,csmRig:d,skyMegaRig:x,urlParams:a,onBeforeOpenDrawer:()=>{N&&Bt(),dt.isActive()&&dt.exit(),dt.isAlbumOpen()&&dt.closeAlbum()},showToast:n});O=new Pf({getCurrentSpec:()=>T,presets:V0,getAlbumCount:()=>(dt==null?void 0:dt.albumCount)||0,onStartExplore:()=>{var G;(G=K.root)==null||G.classList.remove("title-open"),wo()},onResumeExplore:()=>{var G;(G=K.root)==null||G.classList.remove("title-open")},onRandomStart:()=>{var j;(j=K.root)==null||j.classList.remove("title-open");const G=Ca();De(G),n(`已跃迁至全新星域：${(T==null?void 0:T.nameZh)||G}`)},onSelectPresetSeed:G=>{var j;(j=K.root)==null||j.classList.remove("title-open"),De(G),n(`已抵达星系：${(T==null?void 0:T.nameZh)||G}`)},onOpenStarMap:()=>{var G;(G=K.root)==null||G.classList.remove("title-open"),Ft()},onOpenAlbum:()=>{var G;(G=K.root)==null||G.classList.remove("title-open"),dt.toggleAlbum()},onOpenSettings:()=>{var G;(G=K.root)==null||G.classList.remove("title-open"),re.openDrawer()},onUiHover:()=>g.playUiHover(),onUiClick:()=>g.playUiClick(),onOpenChange:G=>{var j,X;(j=K.root)==null||j.classList.toggle("title-open",G),G&&(L=null,Z=null,(X=K.orbitReticle)==null||X.classList.add("hidden"))}});async function fo(){return U||(q||(q=Dr(async()=>{const{CosmosPcgDebugPanel:G}=await import("./pcgDebugPanel-CnDUPUB7.js");return{CosmosPcgDebugPanel:G}},__vite__mapDeps([2,3,1]),import.meta.url).then(({CosmosPcgDebugPanel:G})=>(U=new G({getCurrentSpec:()=>T,getUniverseSummary:()=>B.getDebugBodiesSummary(),onRebuildPcg:(j,X,lt)=>{_e(j,X,lt)},onFrameViewpoint:j=>{pe(j)},onFlyNeighbor:()=>{var X;const j=(X=window.__COSMOS_DEBUG__)==null?void 0:X.flyToNeighborBody(0,!0);j!=null&&j.handedOff?(U==null||U.refresh(),n(`已抵达邻星「${j.activeName}」(${(j.planetRadius/1e3).toFixed(2)} km)`)):n("当前星区附近暂无邻星可跃迁")},onExitToTitle:()=>{O==null||O.open({canDismiss:!0})},onStateChange:({active:j,drawerOpen:X})=>{var lt,ft;(lt=K.root)==null||lt.classList.toggle("pcg-debug-active",j),(ft=K.root)==null||ft.classList.toggle("pcg-drawer-open",j&&X)}}),U))),q)}I&&await fo();try{o&&(o.textContent="正在校准星海航道与光翼系统..."),await Promise.all([b.init(),m.cloudReady]),ie(),o&&(o.textContent=`正在构建 3D 球面星域「${D}」...`),Ze(B.activeBody.spec)}catch(G){console.error("Cosmos initialization error:",G),n("星海初始化部分资源异常，已进入安全模式")}finally{e&&(e.classList.add("fade-out"),setTimeout(()=>e.classList.add("hidden"),600)),setTimeout(()=>g.startBackgroundPreload(),600)}let Jt=null;(i.isMobile||i.isTouch)&&(Jt=new qp({hudRoot:K.root,canvasEl:s.domElement,inputState:et,btnMore:K.btnMobileMore,btnRestoreUi:K.btnMobileRestoreUi,callbacks:{onSwordStrike:()=>{if(f){Mo();return}sa()&&F.trigger(new eo(0,0))},onToggleWings:()=>{var G,j;b.toggleWings(),g.playWingsToggle(!!((G=b.avatarState)!=null&&G.wingsDeployed)),(j=dt._syncHeroToggles)==null||j.call(dt)},onToggleSurf:()=>{var G;if(f){Mo();return}!dt.isActive()&&!J.active&&(b.toggleSurfMode(),g.playSurfToggle((G=b.avatarState)==null?void 0:G.mode),ce(!0))},onTogglePulse:()=>{if(f||dt.isActive()||J.active)return;const G=b.togglePulseDrive(),j=b.getFlightTelemetry(),X=Math.round(Number(j.pulseMinAlt)||1150);!G&&j.altitudeM<=X?n(`需升空至 ${X.toLocaleString()}m 以上太空才可开启脉冲巡航`):(g.playPulseToggle(G),n(G?"曲速气泡开启 · 极速 110 km/s · 可飞往任意远方星体":"已退出曲速跃行")),ce(!0)},onRestoreStructures:()=>{sa()&&Na()},onToggleTimeStop:()=>Mo(),onOpenTitle:()=>{var G;return(G=K.btnOpenTitle)==null?void 0:G.click()},onRandomWarp:()=>oo(Ca()),onOpenAlbum:()=>{var G;return(G=K.btnAlbum)==null?void 0:G.click()},onToggleAudio:()=>_a(),onOpenSettings:()=>{N&&Bt(),dt.isAlbumOpen()&&dt.closeAlbum(),re.toggleDrawer(),g.playUiClick()},onHideUi:G=>To(G),getAudioMuted:()=>{var G;return!!((G=g.getState())!=null&&G.muted)},getTimeStopped:()=>!!f}}));function Mo(){var j;const G=!f;if(p.setPaused(G,h),g.setPaused(G),et.lookDx=et.lookDy=et.panDx=et.panDy=et.wheelDelta=0,et.draggingLeft=et.draggingRight=!1,G){const X=c.position.clone(),lt=c.quaternion.clone(),ft=c.getWorldDirection(new z),yt=F.sword.wave,ct=C.fx?C.fx.root.position:yt.visible?yt.position:Q.lookTarget,ut=ft.dot(ct.clone().sub(X)),vt=new L0(c,s.domElement);vt.target.copy(X).addScaledVector(ft,ut>0?ut:Q.dist),vt.minDistance=.25,vt.maxDistance=Math.max(200,ut*4),vt.update(),c.quaternion.copy(lt),f={position:X,orientation:lt,controls:vt,redraw:!1},vt.addEventListener("change",()=>{f&&(f.redraw=!0)}),(j=K.orbitReticle)==null||j.classList.add("hidden")}else f.controls.dispose(),c.position.copy(f.position),c.quaternion.copy(f.orientation),c.updateMatrixWorld(),f=null,zo=performance.now();n(""),K.root.classList.toggle("time-stopped",G),K.btnTimeStop.setAttribute("aria-pressed",String(G)),K.btnTimeStop.textContent=G?"继续 [K]":"时停 [K]",K.btnTimeStop.title=G?"继续时间 [K]，返回原视角":"时停 [K] · 拖动运镜，滚轮缩放，空格拍照",K.btnPhoto.textContent=G?"拍照 [P]":"旅拍 [P]",K.btnPhoto.title=G?"拍下时停画面 [P / 空格]":"进入旅拍导演台 [P]";for(const X of[K.btnRandomWarp,K.btnContextPrimary,K.pillPulse,K.pillSurf])X&&(X.disabled=G)}K.btnTimeStop.addEventListener("click",()=>{K.btnTimeStop.blur(),Mo()}),(cr=K.btnOpenTitle)==null||cr.addEventListener("click",()=>{f&&Mo(),K.btnOpenTitle.blur(),N&&Bt(),dt.isActive()&&dt.exit(),dt.isAlbumOpen()&&dt.closeAlbum(),re.closeDrawer(),U!=null&&U.isSessionActive()&&U.exitSession(),O==null||O.open({canDismiss:!0})}),(ur=K.btnCopySeed)==null||ur.addEventListener("click",async()=>{if(T)try{await navigator.clipboard.writeText(T.seed),n(`已复制星球种子：${T.seed}`)}catch{n(`当前种子：${T.seed}`)}}),(dr=K.btnContextPrimary)==null||dr.addEventListener("click",()=>{const G=b.getFlightTelemetry(),j=Number(G.atmoLimit)||1450,X=Z||H;if(X&&G.altitudeM>j*.75){const lt=X,ft=Te(lt.spec),yt=Math.round(lt.spec.planetRadius*1.65);b.engageInterplanetaryCruise(lt.scenePos,yt),g.playInterplanetaryLaunch(),n(`展开光翼 · 脉冲飞往「${lt.spec.nameZh}」（巨构类型：${ft.text}）`)}else G.altitudeM>j*.75?Vt(L||V):Ue()}),(hr=K.pillPulse)==null||hr.addEventListener("click",()=>{if(dt.isActive()||J.active)return;const G=b.togglePulseDrive(),j=b.getFlightTelemetry(),X=Math.round(Number(j.pulseMinAlt)||1150);!G&&j.altitudeM<=X?n(`需升空至 ${X.toLocaleString()}m 以上太空才可开启脉冲巡航 [J]`):(g.playPulseToggle(G),n(G?"曲速气泡开启 · 极速 110 km/s · 可飞往任意远方星体":"已退出曲速跃行"))}),(mr=K.pillSurf)==null||mr.addEventListener("click",()=>{var G;dt.isActive()||J.active||(b.toggleSurfMode(),g.playSurfToggle((G=b.avatarState)==null?void 0:G.mode),ce(!0))});function Ea(){const G=g.getState();K.btnAudio&&(K.btnAudio.textContent=G.muted?"静音 [N]":"音乐 [N]",K.btnAudio.classList.toggle("is-muted",G.muted)),K.btnAudioMute&&(K.btnAudioMute.textContent=G.muted?"已静音 [N]":"开启音频 [N]",K.btnAudioMute.classList.toggle("active",!G.muted)),K.ctrlBgmVol&&(K.ctrlBgmVol.value=String(G.bgmVolume)),K.valBgmVol&&(K.valBgmVol.textContent=`${Math.round(G.bgmVolume*100)}%`),K.ctrlSfxVol&&(K.ctrlSfxVol.value=String(G.sfxVolume)),K.valSfxVol&&(K.valSfxVol.textContent=`${Math.round(G.sfxVolume*100)}%`)}Ea();const _a=()=>{const G=g.toggleMute();Ea(),G||g.playUiClick(),n(G?"已静音（按 [N] 恢复星海配乐与音效）":"已开启星海配乐与空间音效")};(fr=K.btnAudio)==null||fr.addEventListener("click",()=>{K.btnAudio.blur(),_a()}),(pr=K.btnAudioMute)==null||pr.addEventListener("click",()=>{K.btnAudioMute.blur(),_a()}),(vr=K.ctrlBgmVol)==null||vr.addEventListener("input",()=>{g.setBgmVolume(parseFloat(K.ctrlBgmVol.value)),Ea()}),(gr=K.ctrlSfxVol)==null||gr.addEventListener("input",()=>{g.setSfxVolume(parseFloat(K.ctrlSfxVol.value)),Ea()}),(yr=K.btnStarMap)==null||yr.addEventListener("click",()=>{N?Bt():Ft()}),(br=K.btnCloseStarMap)==null||br.addEventListener("click",()=>Bt()),(xr=K.starMapModal)==null||xr.addEventListener("click",G=>{G.target===K.starMapModal&&Bt()}),(_r=K.btnWarpSeed)==null||_r.addEventListener("click",()=>{var G;oo((G=K.inputSeed)==null?void 0:G.value)}),(wr=K.inputSeed)==null||wr.addEventListener("keydown",G=>{G.key==="Enter"&&(G.preventDefault(),oo(K.inputSeed.value))}),(Mr=K.btnRandomWarp)==null||Mr.addEventListener("click",()=>{oo(Ca())}),(Sr=K.btnPhoto)==null||Sr.addEventListener("click",()=>{if(f){dt.capturePhoto();return}N&&Bt(),dt.isAlbumOpen()&&dt.closeAlbum(),re.closeDrawer(),dt.toggle()}),(Cr=K.btnAlbum)==null||Cr.addEventListener("click",()=>{N&&Bt(),dt.toggleAlbum()});function To(G){var X,lt,ft,yt;const j=typeof G=="boolean"?G:!((X=K.root)!=null&&X.classList.contains("ui-hidden"));return(lt=K.root)==null||lt.classList.toggle("ui-hidden",j),j&&n(""),K.btnHideUi&&(K.btnHideUi.style.opacity=j?"0":"",K.btnHideUi.style.pointerEvents=j?"none":""),(ft=U==null?void 0:U.setUiHidden)==null||ft.call(U,j),(yt=Jt==null?void 0:Jt.sync)==null||yt.call(Jt,{overlayBlocked:!!(O!=null&&O.isOpen()||J.active||N||dt.isActive()||dt.isAlbumOpen()||re.isDrawerOpen()),uiHidden:j}),j}(Pr=K.btnHideUi)==null||Pr.addEventListener("click",()=>{To()});const qe=s.domElement;qe.addEventListener("contextmenu",G=>G.preventDefault()),qe.addEventListener("pointerdown",G=>{f||Jt!=null&&Jt.handleCanvasPointerDown(G)||(G.button===0?et.draggingLeft=!0:G.button===2&&(et.draggingRight=!0),et.pointerDownX=G.clientX,et.pointerDownY=G.clientY,et.pointerMovedSq=0,et.lastPointerX=G.clientX,et.lastPointerY=G.clientY)}),window.addEventListener("pointerup",G=>{var ft;const j=Jt==null?void 0:Jt.handleCanvasPointerUp(G),X=G.pointerType==="mouse"?25:64,lt=!j&&G.button===0&&et.draggingLeft&&et.pointerMovedSq<X;if(G.button===0?et.draggingLeft=!1:G.button===2&&(et.draggingRight=!1),lt&&G.target===qe&&!(O!=null&&O.isOpen())&&!J.active&&!dt.isActive()&&!N&&!dt.isAlbumOpen()){const yt=b.getFlightTelemetry(),ct=Number(yt.atmoLimit)||1450;if(yt.altitudeM>ct*.65){const ut=qe.getBoundingClientRect();if(ut.width>0&&ut.height>0){const vt=new eo((G.clientX-ut.left)/ut.width*2-1,-((G.clientY-ut.top)/ut.height)*2+1);gt.setFromCamera(vt,c);const ht=_.raycastPlanet(gt);if(ht)Vt(ht.point);else{const bt=B.raycastDistantBodies(gt);if(bt){const mt=bt.body,xt=Te(mt.spec);it.add(mt.spec.seed);const pt=Math.round(mt.spec.planetRadius*1.65);b.engageInterplanetaryCruise(mt.scenePos,pt),Z=null,(ft=K.orbitReticle)==null||ft.classList.add("hidden"),n(`锁定「${mt.spec.nameZh}」(${xt.text}) · 脉冲飞往 ${(bt.distanceM/1e3).toFixed(1)} km`)}}}}}}),window.addEventListener("pointermove",G=>{var ut,vt;if(Jt!=null&&Jt.handleCanvasPointerMove(G))return;const j=G.clientX-et.lastPointerX,X=G.clientY-et.lastPointerY;if(et.lastPointerX=G.clientX,et.lastPointerY=G.clientY,et.draggingLeft){et.lookDx+=j,et.lookDy+=X;const ht=G.clientX-et.pointerDownX,bt=G.clientY-et.pointerDownY;et.pointerMovedSq=Math.max(et.pointerMovedSq,ht*ht+bt*bt)}et.draggingRight&&(et.panDx+=j,et.panDy+=X);const lt=qe.getBoundingClientRect(),ft=G.clientX>=lt.left&&G.clientX<=lt.right&&G.clientY>=lt.top&&G.clientY<=lt.bottom;if(et.pointerOnCanvas=ft,ft&&lt.width>0&&lt.height>0&&et.pointerNdc.set((G.clientX-lt.left)/lt.width*2-1,-((G.clientY-lt.top)/lt.height)*2+1),f)return;const yt=b.getFlightTelemetry(),ct=Number(yt.atmoLimit)||1450;if(yt.altitudeM>ct*.65&&ft&&!(O!=null&&O.isOpen())&&!J.active&&!dt.isActive()&&!N&&!dt.isAlbumOpen()){gt.setFromCamera(et.pointerNdc,c);const ht=_.raycastPlanet(gt);if(ht&&K.orbitReticle)L=ht.point,Z=null,Ye(T,G.clientX,G.clientY,ht.distance??null,!0);else{const bt=B.raycastDistantBodies(gt);bt&&K.orbitReticle?(L=null,Z=bt.body,Ye(bt.body.spec,G.clientX,G.clientY,bt.distanceM,!1)):(L=null,Z=null,(ut=K.orbitReticle)==null||ut.classList.add("hidden"))}}else L=null,Z=null,(vt=K.orbitReticle)==null||vt.classList.add("hidden")}),qe.addEventListener("wheel",G=>{G.preventDefault(),f||(et.wheelDelta+=G.deltaY)},{passive:!1});function sa(){return!(O!=null&&O.isOpen())&&!J.active&&!N&&!dt.isActive()&&!dt.isAlbumOpen()&&!re.isDrawerOpen()&&!!T}function Na(){const G=!!C.fx;if(C.clear(),!F.hits){F.cancelAction(),G&&n("已复原当前星球");return}F.clear(),x.build(T),S.build(T,W),n("已复原当前星球的巨构")}window.addEventListener("keydown",G=>{var lt,ft,yt,ct,ut,vt;if(G.isComposing||G.keyCode===229)return;const j=(lt=document.activeElement)==null?void 0:lt.tagName,X=j==="INPUT"||j==="TEXTAREA"||j==="SELECT";if(G.code==="KeyK"&&!X&&!G.ctrlKey&&!G.metaKey&&!G.altKey&&!(O!=null&&O.isOpen())){G.preventDefault(),G.repeat||Mo();return}if(G.code==="F2"&&!X&&I){f&&Mo(),G.preventDefault(),O!=null&&O.isOpen()?(O.close(),U==null||U.enterSession({openDrawer:!0})):(dt.isActive()&&dt.exit(),N&&Bt(),U==null||U.toggleDrawer());return}if(!(O!=null&&O.isOpen())){if(G.code==="Escape"){if(re.isDrawerOpen()){re.closeDrawer();return}if(dt.isActive()){dt.exit();return}if(N){Bt();return}if(dt.isAlbumOpen()){dt.closeAlbum();return}if(!X&&!(U!=null&&U.isSessionActive())){if(f){Mo();return}O==null||O.open({canDismiss:!0});return}}if(!X){if(f){if(!G.ctrlKey&&!G.metaKey&&!G.altKey&&(G.code==="Space"||G.code==="KeyP")){G.preventDefault(),G.repeat||dt.capturePhoto();return}if(!["KeyH","KeyN","KeyM","KeyB","KeyV"].includes(G.code))return}if(et.keys[G.code]=!0,!G.repeat)switch(G.code){case"KeyX":if(!G.ctrlKey&&!G.metaKey&&sa()){const ht=et.pointerOnCanvas?et.pointerNdc:new eo;F.trigger(ht)}break;case"KeyR":!G.ctrlKey&&!G.metaKey&&sa()&&Na();break;case"KeyP":N&&Bt(),dt.isAlbumOpen()&&dt.closeAlbum(),re.closeDrawer(),dt.toggle();break;case"KeyV":N&&Bt(),dt.isAlbumOpen()&&dt.closeAlbum(),re.toggleDrawer(),g.playUiClick();break;case"KeyN":_a();break;case"KeyH":To();break;case"KeyM":dt.isActive()||(N?Bt():Ft());break;case"KeyB":N&&Bt(),dt.toggleAlbum(),g.playUiClick();break;case"KeyT":oo(Ca());break;case"KeyI":b.toggleSwordSheathe(),g.playSwordToggle(),(ft=dt._syncHeroToggles)==null||ft.call(dt);break;case"KeyG":b.toggleWings(),g.playWingsToggle(!!((yt=b.avatarState)!=null&&yt.wingsDeployed)),(ct=dt._syncHeroToggles)==null||ct.call(dt);break;case"KeyF":!dt.isActive()&&!J.active&&(b.toggleSurfMode(),g.playSurfToggle((ut=b.avatarState)==null?void 0:ut.mode),ce(!0));break;case"KeyJ":if(!dt.isActive()&&!J.active){const ht=b.togglePulseDrive(),bt=b.getFlightTelemetry(),mt=Math.round(Number(bt.pulseMinAlt)||1150);!ht&&bt.altitudeM<=mt?n(`需升空至 ${mt.toLocaleString()}m 以上太空才可开启脉冲巡航 [J]`):(g.playPulseToggle(ht),n(ht?"曲速气泡开启 · 极速 110 km/s · 可飞往任意远方星体":"已退出曲速跃行")),ce(!0)}break;case"KeyE":if(!dt.isActive()&&!N&&!J.active){const ht=b.getFlightTelemetry(),bt=Z||H;if(bt&&ht.altitudeM>(Number(ht.atmoLimit)||1450)*.65){const mt=bt,xt=Math.round(mt.spec.planetRadius*1.65);b.engageInterplanetaryCruise(mt.scenePos,xt),g.playInterplanetaryLaunch(),Z=null,H=null,(vt=K.orbitReticle)==null||vt.classList.add("hidden"),g.resetTargetLock(),n(`展开光翼 · 脉冲飞往「${mt.spec.nameZh}」(${mt.spec.biomeNameZh})`)}else ht.altitudeM>200&&Vt(L||V)}break;case"KeyO":!dt.isActive()&&!N&&!J.active&&Ue();break;case"Space":dt.isActive()&&(G.preventDefault(),dt.capturePhoto());break}}}}),window.addEventListener("keyup",G=>{et.keys[G.code]=!1}),window.addEventListener("resize",()=>{re.applyResolution(),f&&(f.redraw=!0)});const zn=()=>{at=typeof document<"u"&&!!document.hidden,g.setBackgroundPaused(at),at?(et.keys={},et.moveX=0,et.moveY=0,et.up=!1,et.down=!1,et.sprint=!1,et.draggingLeft=!1,et.draggingRight=!1):zo=performance.now()};document.addEventListener("visibilitychange",zn),window.addEventListener("pagehide",()=>g.setBackgroundPaused(!0)),window.addEventListener("pageshow",()=>{at=typeof document<"u"&&!!document.hidden,g.setBackgroundPaused(at),zo=performance.now()}),qe.addEventListener("webglcontextlost",G=>{G.preventDefault(),st=!0,n("渲染上下文暂停，正在恢复...")}),qe.addEventListener("webglcontextrestored",()=>{st=!1,zo=performance.now(),re.applyResolution(),f&&(f.redraw=!0),n("星海渲染已恢复")}),window.__COSMOS_DEBUG__={isTimeStopped:()=>!!f,getPlanetBreak:()=>({mode:w?"shatter":"split",active:!!C.fx,age:C.age}),getDebrisStats:()=>F.stats(),restoreStructures:Na,getMode:()=>{var G;return J.active?"warp":((G=b.avatarState)==null?void 0:G.mode)||"space"},getSeed:()=>(T==null?void 0:T.seed)||"",getSimTime:()=>p.getSimTime(),isPhotoMode:()=>dt.isActive(),isTitleOpen:()=>!!(O!=null&&O.isOpen()),isPcgDebugActive:()=>!!(U!=null&&U.isSessionActive()),openPcgDebug:async()=>{O==null||O.close();const G=await fo();return G==null||G.enterSession({openDrawer:!0}),!0},spawnSkyMega:async(G,j=!0)=>{const X=await fo();return X==null||X.spawnSkyMegastructure(G,j),window.__COSMOS_DEBUG__.getPlanetSpecSummary()},spawnSurfaceMega:async(G,j=!0)=>{const X=await fo();return X==null||X.spawnSurfaceMegastructure(G,j),window.__COSMOS_DEBUG__.getPlanetSpecSummary()},frameCameraViewpoint:G=>(pe(G),!0),frameSurfaceCloseup:()=>(pe("surface_mega_closeup"),!0),frameExoticStar:()=>(pe("exotic_star_vista"),!0),hideUi:G=>To(G),getAudioDebugState:()=>g.getDebugState(),getAvatarState:()=>({...b.avatarState||{}}),getFlightTelemetry:()=>({...b.getFlightTelemetry()}),getPlanetSpecSummary:()=>T?{seed:T.seed,nameZh:T.nameZh,biome:T.biome,biomeNameZh:T.biomeNameZh,planetRadius:T.planetRadius,sizeClassZh:T.sizeClassZh,hasPlanetaryRing:!!T.hasPlanetaryRing,hasSkyMega:!!T.skyMegastructure,hasSecondarySkyMega:!!T.secondarySkyMegastructure,hasSurfaceMega:!!T.surfaceMegastructure,atmosphere:{...T.atmosphere},terrain:{...T.terrain}}:null,getUniverseBodies:()=>B.getDebugBodiesSummary(),warpToSeedImmediate:G=>(De(G),window.__COSMOS_DEBUG__.getPlanetSpecSummary()),flyToNeighborBody:(G=0,j=!1)=>{const X=B.getNeighborBodiesSorted();if(!X||X.length===0)return null;const lt=X[Math.max(0,Math.min(X.length-1,G))],ft=lt.body,yt=Math.round(ft.spec.planetRadius*1.65);if(j){const ct=ft.scenePos.clone().normalize(),ut=ft.scenePos.clone().addScaledVector(ct,-(ft.spec.planetRadius*2.1));b.group.position.copy(ut);const vt=B.checkHandoff(b.group.position);vt&&(b.shiftCoordinateOrigin(vt.shift),c.position.sub(vt.shift),Q.smoothTarget.sub(vt.shift),Q.lookTarget.sub(vt.shift),Ze(vt.body.spec,!0));const ht=b.group.position.clone().normalize(),bt=new z(0,0,-1).addScaledVector(ht,ht.z).normalize();return Gt({position:b.group.position.clone(),up:ht,forward:bt},-.35,10.5,68),{handedOff:!!vt,activeSeed:T==null?void 0:T.seed,activeName:T==null?void 0:T.nameZh,planetRadius:T==null?void 0:T.planetRadius,biome:T==null?void 0:T.biome}}return b.engageInterplanetaryCruise(ft.scenePos,yt),{targetSeed:ft.seed,targetName:ft.spec.nameZh,distanceM:Math.round(lt.distanceM)}},sampleNearbyPropPositions:(G=260)=>_.getDebugNearbyPropsSummary(b.group.position,G),moveLaterallyOnSurface:(G=350,j=0,X=45)=>{const lt=b.group.position.clone(),ft=_.getSurfaceInfoAtWorldPos(lt),yt=ft.upNormal.clone().normalize(),ct=Math.abs(yt.y)<.9?new z(0,1,0):new z(1,0,0),ut=new z().crossVectors(ct,yt).normalize(),vt=new z().crossVectors(yt,ut).normalize(),ht=ft.groundPoint.clone().addScaledVector(ut,G).addScaledVector(vt,j),bt=_.getSurfaceInfoAtWorldPos(ht),mt=bt.upNormal.clone().normalize(),xt=bt.groundPoint.clone().addScaledVector(mt,X),pt=new z(0,0,-1).addScaledVector(mt,mt.z).normalize();b.placeAtTransform(xt,mt,pt,"surf"),Gt({position:xt,up:mt,forward:pt},-.08,8.5,65);const At=p.getShaderTimeSec();return p.getSunDirection(T,_t),_.update(.016,c.position,_t,At,c,re.state),_._updateStreamedProps(xt,!0),{position:[xt.x,xt.y,xt.z],altitudeM:X}},getSunDirection:()=>{const G=new z;return p.getSunDirection(T,G),[G.x,G.y,G.z]},teleportToGroundVista:(G=75,j="surf")=>{var ee,ao,ze,$t;const X=Math.max(0,Number(G)||0),lt=Number((ee=T==null?void 0:T.atmosphere)==null?void 0:ee.height)||1450,ft=j==="walk"?"walk":X>=lt?"space":"surf",yt=!!(T!=null&&T.isRingworld||(ao=_.evaluator)!=null&&ao.isRingworld),ct=(T==null?void 0:T.planetRadius)||4200,ut=yt?new z(0,0,16):new z(0,ct,16),vt=_.getSurfaceInfoAtWorldPos(ut),ht=vt.upNormal.clone().normalize(),bt=vt.groundPoint.clone().addScaledVector(ht,X),mt=new z(0,0,-1);mt.addScaledVector(ht,-mt.dot(ht)).normalize(),b.placeAtTransform(bt,ht,mt,ft),b.isGrounded=ft==="walk"&&X<=.1,b._lastAltitude=X,ft!=="walk"&&X>=lt*.65&&(b.toggleWings(!0,!0),b._wingDeployAnim=1);const xt=ft==="walk"?6.2:X<350?8.5:10.5,pt=ft==="walk"||X<350?65:68,At=fe(ft,X);Q.userZoomAdjusted=!1,Q.userLookAdjusted=!1,Gt({position:bt,up:ht,forward:mt},At,xt,pt);const Zt=p.getShaderTimeSec();return p.getSunDirection(T,_t),_.update(.016,c.position,_t,Zt,c,re.state),_._updateStreamedProps(bt,!0),b.updateSeamlessMovement(.016,No,{keys:{}},c,Lt,!1),ce(!0),{position:[bt.x,bt.y,bt.z],altitudeM:b.getFlightTelemetry().altitudeM,mode:(ze=b.avatarState)==null?void 0:ze.mode,wingsDeployed:!!(($t=b.avatarState)!=null&&$t.wingsDeployed)}}};function wa(G,j,X){const lt=X.altitudeM,ft=Number(X.atmoLimit)||1450,yt=lt>=ft&&!J.active;if(et.lookDx||et.lookDy||et.panDx||et.panDy){const pt=et.lookDx+et.panDx,At=et.lookDy+et.panDy,Zt=yt?-1.32:-1.24,ee=yt?1.32:.68;Q.yaw-=pt*.0045,Q.pitch=$.clamp(Q.pitch-At*.0038,Zt,ee),Q.userLookAdjusted=!0,et.lookDx=0,et.lookDy=0,et.panDx=0,et.panDy=0}if(et.wheelDelta){const pt=X.mode==="walk"?3.8:5.5,At=yt?90:65;Q.dist=$.clamp(Q.dist+et.wheelDelta*.014,pt,At),Q.userZoomAdjusted=!0,Q.dist<14&&(Q.cinematicFov=null),et.wheelDelta=0}if(!Q.userZoomAdjusted){const pt=X.mode==="walk"?6.2:lt<350?8.5:10.5;Q.dist=$.lerp(Q.dist,pt,1-Math.exp(-4*G))}if(!Q.userLookAdjusted&&lt<350){const pt=fe(X.mode,lt);Q.pitch=$.lerp(Q.pitch,pt,1-Math.exp(-2.8*G))}const ct=1-$.smoothstep(lt,ft,ft*1.38);if(ct>.005&&X.localUp){const pt=ct*(1-Math.exp(-9*G));St.copy(Q.up).lerp(X.localUp,pt).normalize(),Xt.setFromUnitVectors(Q.up,St),Q.basisQuat.premultiply(Xt).normalize(),Q.up.copy(St)}!yt&&Q.pitch>.68&&(Q.pitch=$.lerp(Q.pitch,.68,1-Math.exp(-6*G)));const ut=b.group.position,vt=1-Math.exp(-16*G);Q.smoothTarget.lerp(ut,vt),ue.set(Q.pitch,Q.yaw,0,"YXZ"),Xt.setFromEuler(ue),se.copy(Q.basisQuat).multiply(Xt);const ht=St.set(0,0,1).applyQuaternion(se).normalize(),bt=Q.dist>22?1.85+Math.min(4.2,(Q.dist-22)*.16):X.mode==="walk"?1.42:1.32;Q.lookTarget.copy(Q.smoothTarget).addScaledVector(Q.up,bt),Q.desiredPos.copy(Q.lookTarget).addScaledVector(ht,Q.dist),Oe(Q.desiredPos,Q.lookTarget,ht,Q.dist,lt),c.position.lerp(Q.desiredPos,1-Math.exp(-20*G)),(J.active||X.pulseActive||X.boostActive&&X.speedMs>30)&&(Q.cinematicFov=null);let mt=Q.cinematicFov??65;if(J.active?mt=88:X.pulseActive?mt=84:X.boostActive&&X.speedMs>25?mt=76:Q.cinematicFov===null&&(X.mode==="walk"||lt<350?mt=65:(X.mode==="surf"||X.mode==="space")&&(mt=68)),C.fx&&Q.cinematicFov!==null){const pt=Math.asin(Math.min(1,_.evaluator.R/c.position.length())),At=Math.min(72,$.radToDeg(pt)*3.72),Zt=w?$.smoothstep(C.age,0,5.4):.38*(1-Math.exp(-Math.max(0,C.age-C.fx.flashAt)*5))+.62*$.smoothstep(C.age,C.fx.flashAt,C.fx.flashAt+4);mt+=Math.max(0,At-mt)*Zt}if(c.aspect<.92){const pt=$.degToRad(mt*.5),At=2*Math.atan(Math.tan(pt)/Math.max(c.aspect,.46)),Zt=$.radToDeg(At);mt=$.clamp($.lerp(mt,Zt,.58),mt,94)}Q.fov=$.lerp(Q.fov,mt,1-Math.exp(-5.5*G)),Math.abs(c.fov-Q.fov)>.02&&(c.fov=Q.fov,c.updateProjectionMatrix());const xt=F.kick+(X.reEntryIntensity||0)*.095+(J.active?.085:Math.max(0,(X.speedEffectNorm||0)-.35)*.055);if(xt>.002){const pt=kt.set(1,0,0).applyQuaternion(se),At=Rt.set(0,1,0).applyQuaternion(se),Zt=Math.sin(j*43)*Math.cos(j*19)*xt,ee=Math.cos(j*37)*Math.sin(j*23)*xt;c.position.addScaledVector(pt,Zt),c.position.addScaledVector(At,ee)}if(c.up.copy(Q.up),c.lookAt(Q.lookTarget),C.fx&&!w){const pt=C.age-C.fx.burstAt;if(pt>=0&&pt<.56){const At=.011*Math.exp(-pt*8.5);c.rotateX(Math.cos(66*pt)*At),c.rotateZ(-Math.sin(38*pt)*At*.92)}}}let zo=performance.now(),No=0;function ls(G){var Zt,ee,ao,ze,$t,Qt,Ot,ae,Pe,$e;if(requestAnimationFrame(ls),at||st){zo=G;return}if(f){zo=G,Jt==null||Jt.sync({overlayBlocked:!!(O!=null&&O.isOpen()||J.active||N||dt.isActive()||dt.isAlbumOpen()||re.isDrawerOpen()),uiHidden:!!((Zt=K.root)!=null&&Zt.classList.contains("ui-hidden")),timeStopped:!0}),f.redraw&&(f.redraw=!1,m.render(r,c,p.getShaderTimeSec()));return}const j=Math.max(0,(G-zo)*.001),X=$.clamp(j,.001,.05);zo=G,No+=X,re.updateFps(j);const lt=p.getSimTime();h=lt;const ft=(lt%3600+3600)%3600;if(J.active)if(J.elapsed+=X,J.elapsed<J.crossoverAt){const Re=J.elapsed/J.crossoverAt;J.effect=Math.pow($.clamp(Re,0,1),1.25)}else if(J.swapped||(J.swapped=!0,De(J.nextSeed),b.setMode("warp"),g.playWarpArrive()),J.elapsed>=J.duration)J.active=!1,J.effect=0,b.setMode("space");else{const Re=(J.elapsed-J.crossoverAt)/(J.duration-J.crossoverAt);J.effect=Math.max(0,1-Math.pow($.clamp(Re,0,1),.85))}else J.effect=0;if(dt.isActive())Jt==null||Jt.sync({overlayBlocked:!0,uiHidden:!!((ee=K.root)!=null&&ee.classList.contains("ui-hidden"))}),dt.update(X,et),b.updateSeamlessMovement(X,No,{keys:{}},c,Lt,!1);else if(O!=null&&O.isOpen()){Jt==null||Jt.sync({overlayBlocked:!0,uiHidden:!!((ao=K.root)!=null&&ao.classList.contains("ui-hidden"))}),!et.draggingLeft&&!et.draggingRight&&(Q.yaw+=X*.032),b.updateSeamlessMovement(X,No,{keys:{}},c,Lt,!1);const Re=b.getFlightTelemetry();wa(X,No,Re)}else{if(b.setPulseApproachScale(B.getNearestApproachScale(b.group.position)),b.updateSeamlessMovement(X,No,et,c,Lt,J.active),!J.active){const Xe=B.checkHandoff(b.group.position);Xe&&(b.shiftCoordinateOrigin(Xe.shift),c.position.sub(Xe.shift),Q.smoothTarget.sub(Xe.shift),Q.lookTarget.sub(Xe.shift),L=null,Z=null,Ze(Xe.body.spec,!0),g.playPlanetArrival(),n(`已进入「${Xe.body.spec.nameZh}」引力圈 · ${Xe.body.spec.biomeNameZh}`))}const Re=b.getFlightTelemetry();wa(X,No,Re),ce(!1),Jt==null||Jt.sync({overlayBlocked:!!(O!=null&&O.isOpen()||J.active||N||dt.isActive()||dt.isAlbumOpen()||re.isDrawerOpen()),uiHidden:!!((ze=K.root)!=null&&ze.classList.contains("ui-hidden")),inSpace:Re.altitudeM>(Number(Re.pulseMinAlt)||1150),pulseActive:Re.pulseActive,pulseReady:Re.altitudeM>(Number(Re.pulseMinAlt)||1150),surfMode:($t=b.avatarState)==null?void 0:$t.mode,wingsDeployed:(Qt=b.avatarState)==null?void 0:Qt.wingsDeployed,hasDestruction:!!(F.hits||C.fx),timeStopped:!!f});const Ma=Number(Re.atmoLimit)||1450;if(Re.altitudeM>Ma*.75&&!J.active&&!N&&!dt.isAlbumOpen()&&!L&&!Z&&G-tt>120){tt=G,gt.setFromCamera(St.set(0,0,0),c);const Xe=_.raycastPlanet(gt);if(Xe)V=Xe.point,H=null,Ye(T,window.innerWidth*.5,window.innerHeight*.44,Xe.distance??null,!0);else{V=null;const $o=B.raycastDistantBodies(gt,.052);if($o){if(H=$o.body,kt.copy($o.body.scenePos).project(c),kt.z<1){const cs=(kt.x*.5+.5)*window.innerWidth,Sa=(-kt.y*.5+.5)*window.innerHeight;Ye($o.body.spec,cs,Sa,$o.distanceM,!1)}}else H=null,(Ot=K.orbitReticle)==null||Ot.classList.add("hidden"),g.resetTargetLock()}}else Re.altitudeM<=Ma*.75&&(V=null,H=null)}const yt=b.getFlightTelemetry();g.update(X,yt,J);const ct=J.active?1:yt.speedEffectNorm||0,ut=J.active?1:yt.pulseEffectNorm||0,vt=Number(yt.atmoLimit)||1450,ht=$.smoothstep(yt.altitudeM||0,vt*.65,vt*1.45),bt={speedEffect:dt.isActive()?0:ct,pulseEffect:dt.isActive()?0:ut,warpEffect:dt.isActive()?0:J.effect};dt.isActive()||(bt.bloomStrength=$.lerp(.22,.34,ht)),m.setPostParams(bt),p.getSunDirection(T,_t);const mt=x.getEclipseFactor(_t,c.position),xt=p.getHazeMultiplier(),pt=m.updateEnvironment(X,c,_t,xt,mt,l,u,r);d.update(c,b.group.position,_t,T,dt.isActive()),v.update(ft,_t,pt.starFade,c.position);const At=((ae=T==null?void 0:T.starConfig)==null?void 0:ae.sunColor)??((Pe=T==null?void 0:T.palette)==null?void 0:Pe.sunColor)??16774370;B.update(X,ft,_t,At,c.position),Et.set((($e=T==null?void 0:T.palette)==null?void 0:$e.skyHorizon)??7252688),x.update(ft,_t,Et,xt,c.position),x.getRingOccluderData(te,Ht),_.setRingOccluder(te,Ht),m.setRingOccluder(te,Ht),Wt.sunColor=l.color,Wt.sunIntensity=l.intensity,Wt.skyColor=u.color,Wt.groundColor=u.groundColor,Wt.hemiIntensity=u.intensity,S.update(ft,_t,u.color,xt,Wt),!dt.isActive()&&!(O!=null&&O.isOpen())?F.update(X):(F.action||F.sword.wave.visible)&&F.cancelAction(),_.update(X,c.position,_t,ft,c,re.state),C.update(X,ft,F),m.render(r,c,ft)}const na=a.get("debugAlt"),Jc=a.get("debugPanel"),t0=a.get("skipTitle");if(na!==null&&na!==""&&Number.isFinite(Number(na))){const G=Math.max(0,Number(na)),j=a.get("debugMode")||(G>(((kr=T==null?void 0:T.atmosphere)==null?void 0:kr.height)||1400)?"space":"surf"),X=a.get("debugPitch"),lt=X!==null&&X!==""&&Number.isFinite(Number(X))?Number(X):null;if(window.__COSMOS_DEBUG__.teleportToGroundVista(G,j),lt!==null){Q.pitch=$.clamp(lt,-1.2,.9),Q.userLookAdjusted=!0;const ft=b.getFlightTelemetry();wa(.016,0,ft)}}else y?(pe("orbit_globe"),n("破星预览 · 指向星球按 X · R 复原")):["orbit_globe","surface_mega_vista","surface_mega_closeup","sky_mega_closeup"].includes(M)?pe(M):Jc==="1"?U==null||U.enterSession({openDrawer:!0}):t0!=="1"&&(pe("sky_mega_closeup"),Q.yaw+=.16,wa(.016,0,b.getFlightTelemetry()),O==null||O.open({canDismiss:!1}));requestAnimationFrame(ls)}Qp();export{s1 as B,Fn as C,Q0 as E,n1 as H,i1 as M,In as R,o1 as S,a1 as a,K0 as b,r1 as c,Bn as d,Dn as e,Ca as r};
