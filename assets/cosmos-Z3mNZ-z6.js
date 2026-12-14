const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./planetShatterFx-CuEq1L8Z.js","./three-vendor-D15Ik6NT.js","./pcgDebugPanel-D85jiTyv.js","./modulepreload-polyfill-B5Qt9EMX.js"])))=>i.map(i=>d[i]);
var P0=Object.defineProperty;var A0=(i,t,e)=>t in i?P0(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var en=(i,t,e)=>A0(i,typeof t!="symbol"?t+"":t,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{V as z,S as It,F as Ss,M as Dt,D as ms,R as ko,a as Di,N as wc,b as ur,c as Jr,U as tl,d as os,H as Ii,e as Cn,W as Ea,L as He,C as kn,f as Sa,g as ot,h as ao,i as Gn,A as T0,j as z0,k as R0,l as B0,P as F0,m as E0,n as D0,o as Li,B as dr,p as xt,q as ie,r as so,O as I0,s as _c,t as rs,u as L0,G as Ct,v as ra,w as Et,x as Rt,y as Ye,z as xo,T as Es,E as To,I as La,J as N0,K as te,Q as Tt,X as Ds,Y as Ua,Z as G0,_ as W0,$ as Ia,a0 as O0,a1 as U0,a2 as H0,a3 as V0,a4 as Z0,a5 as Is,a6 as hr,a7 as Y0,a8 as j0,a9 as $,aa as po,ab as q0,ac as fs,ad as Ht,ae as Ni,af as Yt,ag as Mc,ah as Ca,ai as $0,aj as Pn,ak as Ma,al as X0,am as Q0,an as Sc,ao as ls,ap as wo,aq as K0,ar as J0,as as tu,at as eu,au as ou,av as au,aw as su,ax as nu,ay as iu,az as ru,aA as Vs,aB as Cc,aC as kc,aD as lu,aE as cu,aF as uu,aG as du}from"./three-vendor-D15Ik6NT.js";const hu="modulepreload",mu=function(i,t){return new URL(i,t).href},el={},ol=function(t,e,o){let a=Promise.resolve();if(e&&e.length>0){let s=function(c){return Promise.all(c.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const n=document.getElementsByTagName("link"),u=document.querySelector("meta[property=csp-nonce]"),l=(u==null?void 0:u.nonce)||(u==null?void 0:u.getAttribute("nonce"));a=s(e.map(c=>{if(c=mu(c,o),c in el)return;el[c]=!0;const d=c.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!o)for(let f=n.length-1;f>=0;f--){const v=n[f];if(v.href===c&&(!d||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${h}`))return;const p=document.createElement("link");if(p.rel=d?"stylesheet":hu,d||(p.as="script"),p.crossOrigin="",p.href=c,l&&p.setAttribute("nonce",l),document.head.appendChild(p),d)return new Promise((f,v)=>{p.addEventListener("load",f),p.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(s){const n=new Event("vite:preloadError",{cancelable:!0});if(n.payload=s,window.dispatchEvent(n),!n.defaultPrevented)throw s}return a.then(s=>{for(const n of s||[])n.status==="rejected"&&r(n.reason);return t().catch(r)})};function Na(i){const t=String(i??"YG-4092");let e=1779033703,o=3144134277,a=1013904242,r=2773480762;for(let s=0;s<t.length;s++){const n=t.charCodeAt(s);e=o^Math.imul(e^n,597399067),o=a^Math.imul(o^n,2869860233),a=r^Math.imul(a^n,951274213),r=e^Math.imul(r^n,2716044179)}return e=Math.imul(a^e>>>18,597399067),o=Math.imul(r^o>>>22,2869860233),a=Math.imul(e^a>>>17,951274213),r=Math.imul(o^r>>>19,2716044179),e^=o^a^r,o^=e,a^=e,r^=e,[e>>>0,o>>>0,a>>>0,r>>>0]}function qo(i){const[t,e,o,a]=Array.isArray(i)?i:Na(i);let r=t>>>0,s=e>>>0,n=o>>>0,u=a>>>0;const l=()=>{r|=0,s|=0,n|=0,u|=0;const c=(r+s|0)+u|0;return u=u+1|0,r=s^s>>>9,s=n+(n<<3)|0,n=n<<21|n>>>11,n=n+c|0,(c>>>0)/4294967296};for(let c=0;c<12;c++)l();return l}class pu{constructor(){this.pausedAt=null,this.pauseOffset=0,this.inPhotoMode=!1,this.isPhotoOverride=!1,this.photoFrozenSimTime=this.getRealTimeSec(),this.sunAzimuthOffsetDeg=0,this.sunElevationOverrideDeg=null,this.hazeMultiplier=1}getRealTimeSec(){return Date.now()*.001}getSessionTime(){return this.pausedAt??this.getRealTimeSec()-this.pauseOffset}setPaused(t,e=this.getSessionTime()){t!==(this.pausedAt!==null)&&(t?this.pausedAt=this.isPhotoOverride?this.getSessionTime():e:(this.pauseOffset=this.getRealTimeSec()-this.pausedAt,this.pausedAt=null))}enterPhotoMode(){this.inPhotoMode=!0,this.photoFrozenSimTime=this.getSessionTime(),this.isPhotoOverride=!0}exitPhotoMode(){this.inPhotoMode=!1,this.isPhotoOverride=!1,this.sunAzimuthOffsetDeg=0,this.sunElevationOverrideDeg=null,this.hazeMultiplier=1}setPhotoOverrides(t={}){if(this.isPhotoOverride||(this.photoFrozenSimTime=this.getSessionTime()),this.isPhotoOverride=!0,t.sunAzimuthOffsetDeg!==void 0&&(this.sunAzimuthOffsetDeg=Number(t.sunAzimuthOffsetDeg)||0),t.sunElevationOverrideDeg!==void 0&&(this.sunElevationOverrideDeg=t.sunElevationOverrideDeg===null?null:Number(t.sunElevationOverrideDeg)),t.hazeMultiplier!==void 0){const e=Number(t.hazeMultiplier);this.hazeMultiplier=Number.isFinite(e)?e:1}}resetPhotoCelestialToLive(){this.isPhotoOverride=!1,this.sunAzimuthOffsetDeg=0,this.sunElevationOverrideDeg=null,this.hazeMultiplier=1}getSimTime(){return this.isPhotoOverride?this.photoFrozenSimTime:this.getSessionTime()}getShaderTimeSec(){return(this.getSimTime()%3600+3600)%3600}getSunDirection(t,e=new z){const o=this.getSimTime(),a=(t==null?void 0:t.sunBaseAzimuth)??.25,r=(t==null?void 0:t.sunBaseElevation)??.44,s=(t==null?void 0:t.sunCycleSpeed)??.006,n=a+Math.sin(o*s*.35)*.22,u=this.isPhotoOverride?this.sunAzimuthOffsetDeg*Math.PI/180:0,l=n+u;let c;this.isPhotoOverride&&this.sunElevationOverrideDeg!==null&&this.sunElevationOverrideDeg!==void 0&&Number.isFinite(this.sunElevationOverrideDeg)?c=this.sunElevationOverrideDeg*Math.PI/180:(this.isPhotoOverride,c=Math.max(.46,r+Math.sin(o*s*.22+a)*.08));const d=Math.cos(c),h=Math.sin(l)*d,m=Math.sin(c),p=-Math.cos(l)*d;return e.set(h,m,p).normalize()}getHazeMultiplier(){return this.isPhotoOverride?this.hazeMultiplier:1}}const An=["orbital_ring","halo_ring","oneill_cluster","stanford_torus","wormhole_stargate","dyson_shell","dyson_swarm","penrose_blackhole","jormungandr_world_serpent","death_lines_void_filaments","dual_vector_foil_plane","four_d_fragment_bubble","precursor_star_roads","cosmic_string_rift"],Tn=["liminal_pool_viaduct","ivory_catenary_spire","cliff_monolith_sanctuary","planetary_engine_thruster","blame_abyssal_wall","space_elevator_anchor","ancient_stargate_ruin","crashed_oneill_wreck","imperial_celestial_palace","olympian_pantheon_acropolis","aztec_solar_teocalli","giza_solar_pyramid_complex","babylon_hanging_ziggurat","khmer_angkor_mandala","indian_inverted_stepwell","petra_canyon_sanctuary","persian_muqarnas_dome","gothic_cathedral_citadel","yggdrasil_world_tree","fusang_ten_suns_tree","jianmu_sky_pillar","cosmic_leviathan_fall","dark_bramble_canopy","magnetosphere_aurora_harp"],fu={dyson_cage:"dyson_shell",alderson_disk:"halo_ring",niven_ringworld:"halo_ring",bishop_ring:"orbital_ring",shkadov_thruster:"dyson_swarm",matrioshka_brain:"dyson_shell"},vu={dreamcore_pool:"liminal_pool_viaduct",white_spire:"ivory_catenary_spire",cliff_city:"cliff_monolith_sanctuary",planetary_engine:"planetary_engine_thruster",intake_silos:"blame_abyssal_wall"};function on(i){if(!i||i==="none")return null;const t=String(i);return An.includes(t)?t:fu[t]||null}function Gi(i){if(!i||i==="none")return null;const t=String(i);return Tn.includes(t)?t:vu[t]||null}const gu=[{seed:"ORBIT-01",title:"天垣·赤道星环城 × 行星发动机",subtitle:"翠微青山 · 32段退台装甲星环 + 1.1km 穿云行星发动机堡垒",archetypeHint:"orbital_ring"},{seed:"POOL-1001",title:"净水穹廊·梦核无边天池",subtitle:"镜面盐湖 · 920m 碧水焦散天池 + 双层曲面高架廊桥",archetypeHint:"liminal_pool_viaduct"},{seed:"SPIRE-2048",title:"天穹白塔·悬链穿云巨尖",subtitle:"翠微青山 · 4.2km 穿云凹槽白塔 + 2.2km 悬链天索群",archetypeHint:"ivory_catenary_spire"},{seed:"CLIFF-3090",title:"悬崖巨碑·240米绝壁圣域",subtitle:"玄武岩柱林 · 240m 悬崖绝壁 + 920m 悬挑露台与参差巨碑群",archetypeHint:"cliff_monolith_sanctuary"},{seed:"SILO-5050",title:"深渊进气塔·650米悬挑巨壁",subtitle:"硅基巨构表壳 · 6座 650m 粗野主义悬挑进气塔与三层桁架天桥",archetypeHint:"blame_abyssal_wall"},{seed:"YG-4092",title:"瑶光·恒星戴森球壳奇观",subtitle:"翠微青山 · 锁定真太阳的 31km 戴森巨构球壳 + 太空电梯锚塔",archetypeHint:"dyson_shell"},{seed:"HALO-9904",title:"先行者光环·内壁生态环带",subtitle:"沧澜珊瑚浅海 · 24段U型装甲光环 + 内壁海洋云层生态",archetypeHint:"halo_ring"},{seed:"ONEILL-5520",title:"奥尼尔双生生态圆筒",subtitle:"浮空喀斯特 · 反向自转重装生态筒 + 蓝宝石光伏反射镜翼",archetypeHint:"oneill_cluster"},{seed:"STANFORD-618",title:"斯坦福环城枢纽",subtitle:"晶簇冻原 · 16段阶梯环城 + 六向沃伦桁架轮辐与中央星港",archetypeHint:"stanford_torus"},{seed:"STARGATE-999",title:"虫洞星门阵列",subtitle:"黑曜石沙海 · 16段重型加速器环 + 引力透镜爱因斯坦环",archetypeHint:"wormhole_stargate"},{seed:"SWARM-1088",title:"戴森光帆蜂群·恒星阵列",subtitle:"丹霞赤壁峡谷 · 160座蓝宝石/金箔采能帆阵包裹主恒星",archetypeHint:"dyson_swarm"},{seed:"PENROSE-0001",title:"彭罗斯黑洞吸积能环",subtitle:"赤霄火山口 · 史瓦西视界 + 多普勒吸积盘 + 铜石墨散热环",archetypeHint:"penrose_blackhole"},{seed:"ELEVATOR-7318",title:"九霄天梯·6.2公里轨道锚塔",subtitle:"甲烷群岛海 · 940m 环堡港口 + 6.2km 3D桁架金芯太空缆",archetypeHint:"space_elevator_anchor"},{seed:"CITADEL-8808",title:"太古圣环·900米玉金圣城",subtitle:"翠玉云峰 · 900m 鎏金环湖圣殿 + 440m 巨型远古星门",archetypeHint:"ancient_stargate_ruin"},{seed:"WRECK-5510",title:"坠毁殖民筒·1.3公里残骸峡谷",subtitle:"丹霞赤壁峡谷 · 1.3km 倾覆奥尼尔筒体 + 裸露可穿行3D龙骨",archetypeHint:"crashed_oneill_wreck"},{seed:"BLAME-9000",title:"硅基巨构表壳·无尽都市层",subtitle:"硅基巨构表壳 · 战损赤道轨道环 + 650m 进气巨塔峡谷",archetypeHint:"blame_abyssal_wall"},{seed:"PALACE-9999",title:"东方·九霄天阙重檐星宫",subtitle:"白玉云海 · 三层汉白玉须弥座 + 太和重檐大殿 + 浑天星仪",archetypeHint:"imperial_celestial_palace"},{seed:"PANTHEON-404",title:"西方·星穹万神殿卫城穹廊",subtitle:"沧澜珊瑚浅海 · 双环柱廊 + 古典山花门廊 + 420m 肋拱穹顶",archetypeHint:"olympian_pantheon_acropolis"},{seed:"AZTEC-1325",title:"美洲·羽蛇太阳圣坛梯城",subtitle:"翠微青山 · 九重塔鲁德-塔布莱罗金字塔 + 运河水上园田",archetypeHint:"aztec_solar_teocalli"},{seed:"GIZA-2560",title:"埃及·拉神大金字塔方尖圣域",subtitle:"黑曜石沙海 · 裂隙金字塔悬浮琥珀金顶 + 700m 仪仗神道",archetypeHint:"giza_solar_pyramid_complex"},{seed:"BABYLON-777",title:"巴比伦·七彩通天塔空中花园",subtitle:"丹霞赤壁峡谷 · 七重琉璃星占阶梯塔 + 悬空瀑布绿洲平台",archetypeHint:"babylon_hanging_ziggurat"},{seed:"ANGKOR-1150",title:"高棉·吴哥曼陀罗莲花圣山",subtitle:"翠微青山 · 矩形护城圣池 + 三重回廊 + 五座莲苞尖塔群",archetypeHint:"khmer_angkor_mandala"},{seed:"STEPWELL-3500",title:"印度·倒金字塔深渊阶井",subtitle:"丹霞赤壁峡谷 · 300m 地下分形阶井 + 翡翠焦散圣水潭",archetypeHint:"indian_inverted_stepwell"},{seed:"PETRA-312",title:"佩特拉·玫瑰绝壁凿岩圣城",subtitle:"丹霞赤壁峡谷 · 240m 悬崖凿刻古典柱廊立面 + 峡谷广场",archetypeHint:"petra_canyon_sanctuary"},{seed:"ISFAHAN-1611",title:"波斯·蜂巢星穹绿松石巨殿",subtitle:"镜面盐湖 · 绿松石大穹顶 + 3D 穆卡纳斯蜂巢伊万拱门",archetypeHint:"persian_muqarnas_dome"},{seed:"GOTHIC-1163",title:"哥特·星穹飞扶壁尖塔圣城",subtitle:"玄武岩柱林 · 双层飞扶壁中殿 + 玫瑰花窗 + 中世纪城镇屋群",archetypeHint:"gothic_cathedral_citadel"},{seed:"YGGDRASIL-09",title:"北欧·尤克特拉希尔世界树",subtitle:"白玉云海 · 2.6km 穿云神树 + 三眼圣泉 + 树皮悬空栈道",archetypeHint:"yggdrasil_world_tree"},{seed:"FUSANG-10",title:"东方·扶桑十日黄金神木",subtitle:"沧澜珊瑚浅海 · 双生青铜巨桑 + 十日金乌日冕 + 海面牌坊木船",archetypeHint:"fusang_ten_suns_tree"},{seed:"JIANMU-88",title:"山海·建木通天无影神柱",subtitle:"白玉云海 · 3km 紫檀直干无影树 + 青蛇盘绕冠盖 + 黄华黑实",archetypeHint:"jianmu_sky_pillar"},{seed:"SERPENT-360",title:"尘世巨蟒·耶梦加得环星蛇",subtitle:"晶簇冻原 · 360° 首尾相衔环星巨蟒 + 背脊灯塔残骸对比",archetypeHint:"jormungandr_world_serpent"},{seed:"LEVIATHAN-01",title:"星海·巨鲲太古陨落巨骸",subtitle:"紫宸荧光菌林 · 1.6km 巨兽肋骨穹窿 + 荧光孢子帘 + 科考营地",archetypeHint:"cosmic_leviathan_fall"},{seed:"BRAMBLE-42",title:"深空·黑棘星域幽光藤穹",subtitle:"紫宸荧光菌林 · 多公里扭曲荆棘迷宫 + 透明孢子囊 + 诱光球",archetypeHint:"dark_bramble_canopy"},{seed:"BLACKLINE-05",title:"三体·黑域死线群（灰星真空）",subtitle:"真空死线灰星 · 五根绝对零反光纯黑死线刺破灰暗极地直入深空",archetypeHint:"death_lines_void_filaments"},{seed:"FOIL-2D",title:"三体·二向箔二维化星系画卷",subtitle:"黑曜石沙海 · 零厚度发光梵高星云画卷 + 半坍缩行星剥离粒子流",archetypeHint:"dual_vector_foil_plane"},{seed:"FOURD-4D",title:"三体·四维碎块与透视魔戒",subtitle:"浮空喀斯特 · 虹彩肥皂泡高维多面体 + X光透视内外同观魔戒",archetypeHint:"four_d_fragment_bubble"},{seed:"STARROAD-01",title:"光环·先驱者神经物理星路网",subtitle:"沧澜珊瑚浅海 · 35km 发光编织星路双弧 + 黑洞光环锚点",archetypeHint:"precursor_star_roads"},{seed:"STRING-01",title:"宇宙弦·时空拓扑裂隙",subtitle:"晶簇冻原 · 110km 笔直白紫奇点裂隙 + RGB 色散双像折射带",archetypeHint:"cosmic_string_rift"},{seed:"AURORA-77",title:"极光竖琴·磁暴天穹共鸣阵",subtitle:"晶簇冻原 · 950m 电磁共振环 + 3km 立体极光幕 + 悬浮水银球",archetypeHint:"magnetosphere_aurora_harp"},{seed:"REDGIANT-01",title:"天体·红巨星沸腾巨日末世",subtitle:"赤霄火山口 · 遮天蔽日深红沸腾对流巨日 + 柔光日冕",archetypeHint:"red_giant"},{seed:"NEBULA-WD",title:"天体·白矮星猫眼彩环星云",subtitle:"镜面盐湖 · 炽白矮星核心 + 多层电离彩壳行星状星云",archetypeHint:"white_dwarf_nebula"},{seed:"PULSAR-01",title:"天体·脉冲星磁星双极灯塔",subtitle:"晶簇冻原 · 高速自转中子星 + 140km 相对论蓝紫灯塔光束",archetypeHint:"pulsar_magnetar"},{seed:"VAMPIRE-L1",title:"天体·洛希吸积流吸血鬼双星",subtitle:"玄武岩柱林 · 泪滴供星喷涌 L1 等离子桥注入致密伴星吸积盘",archetypeHint:"roche_vampire_binary"},{seed:"QUASAR-01",title:"天体·类星体白洞相对论喷流",subtitle:"黑曜石沙海 · 炽白青核心 + 金紫暴烈吸积盘 + 160km 极地喷流",archetypeHint:"quasar_whitehole"},{seed:"EYEBALL-01",title:"异星·潮汐锁定晨昏极光眼球星",subtitle:"晶簇冻原 · 昼夜晨昏线环绕金青色极光带",archetypeHint:"eyeball_planet"},{seed:"SHATTER-01",title:"异星·洛希极限碎裂浮岛星",subtitle:"赤霄火山口 · 180+ 熔岩底面碎裂地壳浮岛环绕天际",archetypeHint:"shattered_roche_planet"},{seed:"HOURGLASS-02",title:"异星·沙漏双子等离子桥行星",subtitle:"丹霞赤壁峡谷 · 姐妹伴星近距悬空 + 流动沙暴等离子柱桥",archetypeHint:"hourglass_twins"},{seed:"HOLLOW-BH",title:"异星·碎壳空心黑洞核心星",subtitle:"玄武岩柱林 · 轨道裂谷火山灯笼卫星 + 深层引力核心辉光",archetypeHint:"brittle_blackhole_core"}],Zs={orbital_ring:"赤道轨道星环城",halo_ring:"先行者生态光环",oneill_cluster:"奥尼尔双生圆筒",stanford_torus:"斯坦福环城枢纽",wormhole_stargate:"虫洞星门阵列",dyson_shell:"恒星戴森球壳",dyson_swarm:"戴森光帆蜂群",penrose_blackhole:"彭罗斯黑洞能环",jormungandr_world_serpent:"尘世巨蟒耶梦加得",death_lines_void_filaments:"黑域死线群",dual_vector_foil_plane:"二向箔二维画卷",four_d_fragment_bubble:"四维碎块与魔戒",precursor_star_roads:"先驱者星路网",cosmic_string_rift:"宇宙弦时空裂隙"},mr={liminal_pool_viaduct:"净水穹廊天池",ivory_catenary_spire:"天穹悬链白塔",cliff_monolith_sanctuary:"绝壁悬崖巨碑群",planetary_engine_thruster:"穿云行星发动机",blame_abyssal_wall:"深渊悬挑进气巨壁",space_elevator_anchor:"太空电梯轨道锚塔",ancient_stargate_ruin:"远古环湖星门圣殿",crashed_oneill_wreck:"坠毁殖民筒巨骸",imperial_celestial_palace:"东方·九霄天阙重檐星宫",olympian_pantheon_acropolis:"西方·星穹万神殿卫城穹廊",aztec_solar_teocalli:"美洲·羽蛇太阳圣坛阿兹特克梯城",giza_solar_pyramid_complex:"埃及·拉神大金字塔方尖圣域",babylon_hanging_ziggurat:"巴比伦·七彩通天塔与空中花园",khmer_angkor_mandala:"高棉·吴哥曼陀罗圣山",indian_inverted_stepwell:"印度·倒金字塔深渊阶井",petra_canyon_sanctuary:"佩特拉·玫瑰绝壁凿岩圣城",persian_muqarnas_dome:"波斯·蜂巢星穹绿松石巨殿",gothic_cathedral_citadel:"哥特·星穹飞扶壁尖塔圣城",yggdrasil_world_tree:"北欧·尤克特拉希尔世界树",fusang_ten_suns_tree:"东方·扶桑十日神木",jianmu_sky_pillar:"山海·建木通天无影神柱",cosmic_leviathan_fall:"星海·巨鲲太古陨落巨骸",dark_bramble_canopy:"深空·黑棘星域幽光藤穹",magnetosphere_aurora_harp:"奇观·磁暴极光共振竖琴"},_n=[{id:"pristine",labelZh:"完好全盛"},{id:"constructing",labelZh:"未完在建"},{id:"fractured",labelZh:"战损崩解"}],qn=[{id:"ivory_travertine",labelZh:"梦核纯白微砖",index:0},{id:"monolith_obsidian",labelZh:"极简黑曜冷银",index:1},{id:"aerospace_titanium",labelZh:"硬核星航钛陶",index:2},{id:"sacred_celadon_gold",labelZh:"太古玉魄鎏金",index:3},{id:"imperial_vermilion_jade",labelZh:"东方朱红琉璃鎏金",index:4},{id:"pentelic_marble_bronze",labelZh:"古典白大理石青铜",index:5},{id:"obsidian_jade_limestone",labelZh:"阿兹特克赤砂青玉",index:6},{id:"giza_sandstone_electrum",labelZh:"埃及金砂岩琥珀金",index:7}],$n=[{id:"minimal_pure",labelZh:"极简留白"},{id:"balanced",labelZh:"均衡建构"},{id:"tectonic_layered",labelZh:"繁复精密"}],Xn=[{id:"catenary_curved",labelZh:"悬链流线曲面"},{id:"angular_folded",labelZh:"粗野折线切面"}],Qn=[{id:"singular_hero",labelZh:"孤高单一母体"},{id:"staggered_ensemble",labelZh:"参差韵律群落"}],yu=["none","mirror_escort_swarm","defense_gimbal_rings","radial_tether_spokes","shepherd_station_fleet","shattered_debris_halo"],bu=[3,4,5,6,8,10,12,16],xu=["","一","二","三","四","五","六","七","八","九","十","十二","十六"],cs={verdant_hills:{biomeNameZh:"翠微青山",hasWater:!0,waterLevel:-16,heightScale:52,freq:.0024,ridgeWeight:.42,terraceSteps:0,atmoProfile:"elysia",farPalette:{low:3826732,mid:6063930,high:11889987,peak:14655083},palette:{skyZenith:1925032,skyHorizon:10211560,fogColor:7252688,sunColor:16775920,groundLow:3892777,groundMid:6393403,groundHigh:12742977,groundAccent:14916451,waterColor:1530490,emissiveAccent:3732223}},mirror_salt_flat:{biomeNameZh:"镜面盐湖",hasWater:!0,waterLevel:0,heightScale:36,freq:.0022,ridgeWeight:.35,terraceSteps:0,atmoProfile:"elysia",farPalette:{low:10270921,mid:7573923,high:4545902,peak:14282229},palette:{skyZenith:463398,skyHorizon:3895180,fogColor:2509667,sunColor:16775920,groundLow:12769504,groundMid:9349045,groundHigh:4742766,groundAccent:6485480,waterColor:1722462,emissiveAccent:3732223}},basalt_pillars:{biomeNameZh:"玄武岩柱林",hasWater:!0,waterLevel:-6,heightScale:52,freq:.003,ridgeWeight:.55,terraceSteps:10,atmoProfile:"sahra",farPalette:{low:2961723,mid:5000793,high:7367790,peak:10917256},palette:{skyZenith:921631,skyHorizon:6836809,fogColor:4076083,sunColor:16758635,groundLow:2237483,groundMid:3816775,groundHigh:6052707,groundAccent:16751938,waterColor:1516592,emissiveAccent:16755268}},floating_karst:{biomeNameZh:"浮空喀斯特",hasWater:!0,waterLevel:-8,heightScale:72,freq:.0026,ridgeWeight:.72,terraceSteps:7,atmoProfile:"elysia",farPalette:{low:2900564,mid:4942461,high:8231336,peak:12966630},palette:{skyZenith:726576,skyHorizon:5400990,fogColor:2899046,sunColor:16775920,groundLow:2569541,groundMid:4809075,groundHigh:9020338,groundAccent:10190079,waterColor:1715786,emissiveAccent:11963647}},methane_archipelago:{biomeNameZh:"甲烷群岛海",hasWater:!0,waterLevel:0,heightScale:46,freq:.0024,ridgeWeight:.42,terraceSteps:0,atmoProfile:"vesper",farPalette:{low:2180934,mid:3434848,high:6195834,peak:10470578},palette:{skyZenith:334372,skyHorizon:3112312,fogColor:1855314,sunColor:16774374,groundLow:1980475,groundMid:3037524,groundHigh:6063480,groundAccent:5177289,waterColor:866368,emissiveAccent:3801034}},crystal_tundra:{biomeNameZh:"晶簇冻原",hasWater:!1,waterLevel:-20,heightScale:58,freq:.0027,ridgeWeight:.68,terraceSteps:0,atmoProfile:"nivalis",farPalette:{low:5995673,mid:9416908,high:12769771,peak:15792383},palette:{skyZenith:462116,skyHorizon:5011624,fogColor:2572902,sunColor:16775920,groundLow:7574704,groundMid:10798299,groundHigh:14479615,groundAccent:5891071,waterColor:1785692,emissiveAccent:6091519}},crimson_caldera:{biomeNameZh:"赤霄火山口",hasWater:!1,waterLevel:-24,heightScale:68,freq:.0025,ridgeWeight:.65,terraceSteps:6,atmoProfile:"crimson",farPalette:{low:2496538,mid:5057065,high:7881531,peak:11562584},palette:{skyZenith:1508875,skyHorizon:8006437,fogColor:4658968,sunColor:16749140,groundLow:1905430,groundMid:4006436,groundHigh:7027252,groundAccent:16732454,waterColor:4855308,emissiveAccent:16736809}},obsidian_dunes:{biomeNameZh:"黑曜石沙海",hasWater:!1,waterLevel:-25,heightScale:48,freq:.0021,ridgeWeight:.38,terraceSteps:0,atmoProfile:"sahra",farPalette:{low:2499113,mid:4866629,high:7890263,peak:11901052},palette:{skyZenith:854810,skyHorizon:7559491,fogColor:4009771,sunColor:16765578,groundLow:1512988,groundMid:2960179,groundHigh:5524296,groundAccent:16103778,waterColor:1315868,emissiveAccent:16759378}},sandstone_canyon:{biomeNameZh:"丹霞赤壁峡谷",hasWater:!0,waterLevel:-12,heightScale:62,freq:.0025,ridgeWeight:.62,terraceSteps:9,atmoProfile:"sahra",farPalette:{low:9391154,mid:12544577,high:14258011,peak:15912864},palette:{skyZenith:1451074,skyHorizon:13932138,fogColor:10052936,sunColor:16770232,groundLow:8537132,groundMid:12083769,groundHigh:14256724,groundAccent:16761976,waterColor:1989739,emissiveAccent:16754770}},biolum_mycelium:{biomeNameZh:"紫宸荧光菌林",hasWater:!0,waterLevel:-10,heightScale:46,freq:.0024,ridgeWeight:.44,terraceSteps:4,atmoProfile:"vesper",farPalette:{low:2629189,mid:4534894,high:7294361,peak:11701478},palette:{skyZenith:723492,skyHorizon:4931461,fogColor:2827348,sunColor:15130879,groundLow:2366013,groundMid:4008803,groundHigh:6834316,groundAccent:5439449,waterColor:1387594,emissiveAccent:5177307}},coral_pelagic:{biomeNameZh:"沧澜珊瑚浅海",hasWater:!0,waterLevel:4,heightScale:44,freq:.0026,ridgeWeight:.48,terraceSteps:0,atmoProfile:"elysia",farPalette:{low:14075804,mid:4887658,high:4158813,peak:15260094},palette:{skyZenith:1068428,skyHorizon:8378600,fogColor:5091012,sunColor:16775920,groundLow:14272926,groundMid:4099937,groundHigh:6519400,groundAccent:16743275,waterColor:883340,emissiveAccent:4390896}},jade_cloud_peaks:{biomeNameZh:"白玉云海奇峰",hasWater:!0,waterLevel:-14,heightScale:74,freq:.0027,ridgeWeight:.78,terraceSteps:5,atmoProfile:"nivalis",farPalette:{low:4156260,mid:7249041,high:11192254,peak:15135470},palette:{skyZenith:1259609,skyHorizon:10473942,fogColor:7055024,sunColor:16776693,groundLow:3892831,groundMid:6986126,groundHigh:11586755,groundAccent:7405536,waterColor:1596523,emissiveAccent:6750179}},ringworld_interior:{biomeNameZh:"环形世界内陆",hasWater:!0,waterLevel:-2,heightScale:42,freq:.0023,ridgeWeight:.4,terraceSteps:0,atmoProfile:"elysia",farPalette:{low:2974022,mid:4947283,high:8754290,peak:14279640},palette:{skyZenith:728895,skyHorizon:5940932,fogColor:3829644,sunColor:16775920,groundLow:3038790,groundMid:4947283,groundHigh:9281146,groundAccent:4911832,waterColor:1596536,emissiveAccent:4718566}},blame_megacity_crust:{biomeNameZh:"硅基巨构地壳",hasWater:!1,waterLevel:-30,heightScale:54,freq:.0024,ridgeWeight:.38,terraceSteps:5,atmoProfile:"cyber_obsidian",farPalette:{low:461328,mid:988447,high:1581358,peak:2371648},palette:{skyZenith:263950,skyHorizon:1781058,fogColor:857892,sunColor:16774374,groundLow:527378,groundMid:1054240,groundHigh:1712944,groundAccent:2503492,waterColor:726044,emissiveAccent:2402559}}},al={elysia:{betaR:[68e-6,185e-6,495e-6],mieBeta:36e-6,absorb:[6e-6,135e-7,7e-7],mieG:.76,cloudColor:16777215},sahra:{betaR:[36e-5,23e-5,115e-6],mieBeta:88e-6,absorb:[95e-7,18e-6,29e-6],mieG:.76,cloudColor:16770764},nivalis:{betaR:[1e-4,31e-5,65e-5],mieBeta:46e-6,absorb:[68e-7,12e-6,17e-6],mieG:.78,cloudColor:15923967},vesper:{betaR:[105e-6,33e-5,51e-5],mieBeta:64e-6,absorb:[85e-7,75e-7,2e-5],mieG:.76,cloudColor:14942199},crimson:{betaR:[46e-5,17e-5,125e-6],mieBeta:98e-6,absorb:[12e-6,27e-6,39e-6],mieG:.79,cloudColor:16766916},cyber_obsidian:{betaR:[16e-6,38e-6,96e-6],mieBeta:85e-7,absorb:[22e-6,18e-6,8e-6],mieG:.76,cloudColor:4083043}},Pc=new Set(["orbital_ring","halo_ring","stanford_torus","oneill_cluster","wormhole_stargate","jormungandr_world_serpent","four_d_fragment_bubble","precursor_star_roads"]),Wi=new Set(["dyson_shell","dyson_swarm"]),wu={jormungandr_world_serpent:"organic",death_lines_void_filaments:"anomaly",dual_vector_foil_plane:"anomaly",four_d_fragment_bubble:"anomaly",precursor_star_roads:"anomaly",cosmic_string_rift:"anomaly"},_u={imperial_celestial_palace:"civilization",olympian_pantheon_acropolis:"civilization",aztec_solar_teocalli:"civilization",giza_solar_pyramid_complex:"civilization",babylon_hanging_ziggurat:"civilization",khmer_angkor_mandala:"civilization",indian_inverted_stepwell:"civilization",petra_canyon_sanctuary:"civilization",persian_muqarnas_dome:"civilization",gothic_cathedral_citadel:"civilization",yggdrasil_world_tree:"organic",fusang_ten_suns_tree:"organic",jianmu_sky_pillar:"organic",cosmic_leviathan_fall:"organic",dark_bramble_canopy:"organic",magnetosphere_aurora_harp:"anomaly"},Oi={orbital_ring:32e3,halo_ring:27e3,stanford_torus:17500,oneill_cluster:16e3,wormhole_stargate:18500,jormungandr_world_serpent:3e4,four_d_fragment_bubble:22e3,precursor_star_roads:42e3,dyson_shell:64e3,dyson_swarm:68e3,penrose_blackhole:48e3,death_lines_void_filaments:65e3,dual_vector_foil_plane:48e3,cosmic_string_rift:72e3},Ui=["verdant_hills","mirror_salt_flat","basalt_pillars","floating_karst","methane_archipelago","crystal_tundra","crimson_caldera","obsidian_dunes","sandstone_canyon","biolum_mycelium","coral_pelagic","jade_cloud_peaks"],sl=["瑶光","天枢","玉衡","开阳","太微","紫薇","勾陈","玄冥","赤霄","扶摇","昆仑","蓬莱","青丘","归墟","重明","太虚","幽都","少司","云梦","沧溟","星河","九霄","羲和","烛龙"],Mu=["I","II","III","IV","V","VI","VII","IX","Alpha","Prime","Zero"],zn=["YG","TX","KX","ZY","LX","QM","CX","BH","SY","JW"],Ac={liminal_pool_viaduct:465,ivory_catenary_spire:475,cliff_monolith_sanctuary:460,space_elevator_anchor:445,planetary_engine_thruster:480,blame_abyssal_wall:470,ancient_stargate_ruin:450,crashed_oneill_wreck:475,imperial_celestial_palace:525,olympian_pantheon_acropolis:515,aztec_solar_teocalli:520,giza_solar_pyramid_complex:540,babylon_hanging_ziggurat:500,khmer_angkor_mandala:520,indian_inverted_stepwell:480,petra_canyon_sanctuary:485,persian_muqarnas_dome:495,gothic_cathedral_citadel:510,yggdrasil_world_tree:520,fusang_ten_suns_tree:505,jianmu_sky_pillar:490,cosmic_leviathan_fall:535,dark_bramble_canopy:515,magnetosphere_aurora_harp:490},Tc={cliff_monolith_sanctuary:"cliff_escarpment",petra_canyon_sanctuary:"cliff_escarpment"},H1=An.map(i=>({id:i,nameZh:Zs[i]||i,category:wu[i]||"scifi",orbitClass:Pc.has(i)?"orbital":"stellar",isSunLocked:Wi.has(i),baseScale:Oi[i]||36e3})),V1=Tn.map(i=>({id:i,nameZh:mr[i]||i,category:_u[i]||"scifi",padRadius:Ac[i]||480,padMode:Tc[i]||"flat_terrace"})),Su=[{id:"standard",labelZh:"标准主序恒星"},{id:"red_giant",labelZh:"红巨星膨胀巨日"},{id:"white_dwarf_nebula",labelZh:"白矮星彩环星云"},{id:"pulsar_magnetar",labelZh:"脉冲星磁星灯塔"},{id:"roche_vampire_binary",labelZh:"洛希吸积双星"},{id:"foil_collapsing_star",labelZh:"二向箔坍缩恒星"},{id:"quasar_whitehole",labelZh:"类星体白洞喷流"}],Cu=[{id:"standard",labelZh:"标准生态/岩质行星"},{id:"eyeball_planet",labelZh:"潮汐锁定眼球星"},{id:"shattered_roche_planet",labelZh:"洛希潮汐碎裂星"},{id:"hourglass_twins",labelZh:"沙漏双生伴星"},{id:"brittle_blackhole_core",labelZh:"空心黑洞碎壳星"},{id:"grey_star_void",labelZh:"死线灰星真空界"}],Z1=[...Ui.map(i=>{var t;return{id:i,nameZh:((t=cs[i])==null?void 0:t.biomeNameZh)||i,worldType:"natural",isVacuum:!1}}),{id:"ringworld_interior",nameZh:cs.ringworld_interior.biomeNameZh,worldType:"ringworld_interior",isVacuum:!1},{id:"blame_megacity_crust",nameZh:cs.blame_megacity_crust.biomeNameZh,worldType:"blame_megacity_crust",isVacuum:!1},{id:"vacuum_crater",nameZh:"真空陨坑星体",worldType:"natural",isVacuum:!0}],Y1=[{id:"pelagic_archipelago",labelZh:"群岛深海"},{id:"continental_oceans",labelZh:"大陆海洋"},{id:"inland_lakes",labelZh:"内陆湖泊群"},{id:"arid_oasis",labelZh:"干旱绿洲湖"},{id:"dry",labelZh:"无水荒漠"}],j1=[{id:"cordillera_belts",labelZh:"褶皱山脉带"},{id:"clustered_massifs",labelZh:"群峰地块"},{id:"alpine_spires",labelZh:"尖峰林立"},{id:"rolling_highlands",labelZh:"丘陵高原"}],q1=_n;function Ba(){const i=zn[Math.floor(Math.random()*zn.length)],t=1e3+Math.floor(Math.random()*9e3);return`${i}-${t}`}function oo(i,t){return t[Math.floor(i()*t.length)%t.length]}function ku(i,t){let e=Math.abs(i),o=Math.abs(t);for(;o!==0;){const a=o;o=e%o,e=a}return e}function Do(i,t,e){const o=i>>16&255,a=i>>8&255,r=i&255,s=t>>16&255,n=t>>8&255,u=t&255,l=Math.round(o+(s-o)*e)&255,c=Math.round(a+(n-a)*e)&255,d=Math.round(r+(u-r)*e)&255;return l<<16|c<<8|d}function an(i,t){let e=0;for(let a=0;a<t.length;a++)e+=t[a][1];let o=i()*e;for(let a=0;a<t.length;a++)if(o-=t[a][1],o<=0)return t[a][0];return t[t.length-1][0]}function Kn(i,t,e,o,a={}){var et,nt,dt,wt;const r=a.eraState?_n.find(bt=>bt.id===a.eraState)||_n[0]:oo(i,_n),s=r.id,n=r.labelZh;let u;e==="liminal_pool_viaduct"?u=[["ivory_travertine",.56],["sacred_celadon_gold",.22],["monolith_obsidian",.14],["aerospace_titanium",.08]]:e==="ivory_catenary_spire"?u=[["ivory_travertine",.52],["monolith_obsidian",.22],["sacred_celadon_gold",.16],["aerospace_titanium",.1]]:e==="cliff_monolith_sanctuary"?u=[["ivory_travertine",.42],["monolith_obsidian",.34],["sacred_celadon_gold",.16],["aerospace_titanium",.08]]:e==="ancient_stargate_ruin"?u=[["sacred_celadon_gold",.44],["ivory_travertine",.32],["monolith_obsidian",.18],["aerospace_titanium",.06]]:e==="imperial_celestial_palace"||e==="fusang_ten_suns_tree"?u=[["imperial_vermilion_jade",.72],["sacred_celadon_gold",.2],["ivory_travertine",.08]]:e==="olympian_pantheon_acropolis"||e==="gothic_cathedral_citadel"?u=[["pentelic_marble_bronze",.72],["ivory_travertine",.2],["monolith_obsidian",.08]]:e==="aztec_solar_teocalli"||e==="khmer_angkor_mandala"?u=[["obsidian_jade_limestone",.72],["sacred_celadon_gold",.18],["giza_sandstone_electrum",.1]]:e==="giza_solar_pyramid_complex"||e==="babylon_hanging_ziggurat"||e==="indian_inverted_stepwell"||e==="petra_canyon_sanctuary"||e==="persian_muqarnas_dome"?u=[["giza_sandstone_electrum",.72],["sacred_celadon_gold",.18],["obsidian_jade_limestone",.1]]:e==="blame_abyssal_wall"||e==="wormhole_stargate"||e==="penrose_blackhole"?u=[["monolith_obsidian",.5],["aerospace_titanium",.28],["ivory_travertine",.12],["sacred_celadon_gold",.1]]:u=[["aerospace_titanium",.42],["monolith_obsidian",.26],["ivory_travertine",.18],["sacred_celadon_gold",.14]];const l=a.materialEthos&&((et=qn.find(bt=>bt.id===a.materialEthos))==null?void 0:et.id)||an(i,u),c=qn.find(bt=>bt.id===l)||qn[0],d=c.id,h=c.index,m=c.labelZh;let p;e==="liminal_pool_viaduct"||e==="ivory_catenary_spire"||e==="cliff_monolith_sanctuary"?p=[["minimal_pure",.56],["balanced",.3],["tectonic_layered",.14]]:e==="dyson_shell"||e==="orbital_ring"||e==="planetary_engine_thruster"?p=[["minimal_pure",.2],["balanced",.42],["tectonic_layered",.38]]:p=[["minimal_pure",.32],["balanced",.4],["tectonic_layered",.28]];const f=a.complexityPole&&((nt=$n.find(bt=>bt.id===a.complexityPole))==null?void 0:nt.id)||an(i,p),v=$n.find(bt=>bt.id===f)||$n[1],y=v.id,S=v.labelZh,x=Number((y==="minimal_pure"?.08+i()*.2:y==="balanced"?.4+i()*.24:.72+i()*.26).toFixed(3)),k=e==="liminal_pool_viaduct"||e==="ivory_catenary_spire"||e==="halo_ring"||e==="stanford_torus"?.72:e==="cliff_monolith_sanctuary"||e==="blame_abyssal_wall"||e==="planetary_engine_thruster"?.26:.5,_=a.curvaturePole&&((dt=Xn.find(bt=>bt.id===a.curvaturePole))==null?void 0:dt.id)||(i()<k?"catenary_curved":"angular_folded"),M=Xn.find(bt=>bt.id===_)||Xn[0],g=M.id,w=M.labelZh,C=e==="cliff_monolith_sanctuary"||e==="dyson_swarm"||e==="oneill_cluster"?.78:e==="ivory_catenary_spire"||e==="liminal_pool_viaduct"?.62:.46,P=a.repetitionPole&&((wt=Qn.find(bt=>bt.id===a.repetitionPole))==null?void 0:wt.id)||(i()<C?"staggered_ensemble":"singular_hero"),b=Qn.find(bt=>bt.id===P)||Qn[0],A=b.id,T=b.labelZh,F=a.tierCount??1+Math.floor(i()*5),L=a.symmetry??oo(i,bu),D=a.knotP??2+Math.floor(i()*6),E=[];for(let bt=3;bt<=11;bt++)bt!==D&&ku(D,bt)===1&&E.push(bt);const R=a.knotQ??oo(i,E);let O;a.completeness!==void 0?O=a.completeness:s==="pristine"||s==="overdrive"?O=.85+i()*.15:s==="constructing"?O=.42+i()*.34:s==="fractured"?O=.38+i()*.4:O=.6+i()*.34,O=Number(Math.min(1,Math.max(.32,O)).toFixed(3));const W=Number((a.aspectScale??.72+i()*.72).toFixed(3));let G;a.damageRatio!==void 0?G=a.damageRatio:s==="fractured"?G=.4+i()*.36:s==="ancient_dormant"?G=.16+i()*.28:s==="constructing"?G=.08+i()*.22:G=i()*.08,G=Number(Math.min(.8,Math.max(0,G)).toFixed(3));const N=a.addonType??oo(i,yu),Z=a.debrisCount??0,U=a.greebleMode??h,B=a.energyWaveform??(s==="overdrive"?2:s==="fractured"?3:Math.floor(i()*4)),V=e==="wormhole_stargate"||e==="planetary_engine_thruster"||e==="penrose_blackhole";let H;a.beamIntensity!==void 0?H=a.beamIntensity:d==="ivory_travertine"&&y==="minimal_pure"?H=0:s==="overdrive"?H=.9+i()*.45:V?H=.65+i()*.55:s==="ancient_dormant"?H=i()*.2:H=.15+i()*.45,H=Number(Math.min(1.5,Math.max(0,H)).toFixed(3));const q=[14541544,2765630,6056054,10135966,3685960,13218951],j=[9492735,16765578,7792856,15267071,16751454,12113151],K=Do(oo(i,q),o.groundHigh,.18),at=Do(o.emissiveAccent,oo(i,j),.55);let Q;return s==="constructing"||O<.62?Q=`${Math.round(O*100)}%骨架`:y==="minimal_pure"?Q=A==="staggered_ensemble"?"极简群落":"极简纯构":g==="catenary_curved"?Q="流线悬构":g==="angular_folded"?Q="折线切构":Q=`${xu[F]||String(F)}重`,{seedInt:t,eraState:s,eraLabelZh:n,subMorphLabelZh:Q,materialEthos:d,materialEthosIndex:h,materialEthosLabelZh:m,complexityPole:y,complexityLabelZh:S,complexity:x,curvaturePole:g,curvatureLabelZh:w,repetitionPole:A,repetitionLabelZh:T,tierCount:F,symmetry:L,knotP:D,knotQ:R,completeness:O,aspectScale:W,damageRatio:G,debrisCount:Z,greebleMode:U,energyWaveform:B,beamIntensity:H,addonType:N,secondaryColor:K,accentGlowColor:at}}function Jn(i,t){return`${t.eraLabelZh}·${t.subMorphLabelZh}${i}`}const Hi={"ORBIT-01":{nameZh:"天垣·I",worldType:"natural",biome:"verdant_hills",skyMegaType:"orbital_ring",surfaceMegaType:"planetary_engine_thruster",sunBaseAzimuth:-.62,sunBaseElevation:.56,skyMegaAzDeg:0,skyMegaElDeg:26,isBinary:!1,skyVariant:{eraState:"constructing",materialEthos:"aerospace_titanium",complexityPole:"tectonic_layered",completeness:.72,symmetry:6},surfVariant:{eraState:"pristine",materialEthos:"aerospace_titanium",complexityPole:"tectonic_layered"}},"POOL-1001":{nameZh:"沧溟·净池",worldType:"natural",biome:"mirror_salt_flat",skyMegaType:"orbital_ring",surfaceMegaType:"liminal_pool_viaduct",sunBaseAzimuth:-.45,sunBaseElevation:.64,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"ivory_travertine",complexityPole:"minimal_pure",curvaturePole:"catenary_curved"}},"SPIRE-2048":{nameZh:"天枢·白塔",worldType:"natural",biome:"verdant_hills",skyMegaType:"halo_ring",surfaceMegaType:"ivory_catenary_spire",sunBaseAzimuth:-.52,sunBaseElevation:.58,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"ivory_travertine",complexityPole:"minimal_pure",curvaturePole:"catenary_curved"}},"CLIFF-3090":{nameZh:"玄冥·绝壁",worldType:"natural",biome:"basalt_pillars",skyMegaType:"orbital_ring",surfaceMegaType:"cliff_monolith_sanctuary",sunBaseAzimuth:-.58,sunBaseElevation:.54,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"monolith_obsidian",complexityPole:"balanced",curvaturePole:"angular_folded"}},"SILO-5050":{nameZh:"归墟·进气塔",worldType:"blame_megacity_crust",biome:"blame_megacity_crust",skyMegaType:"orbital_ring",surfaceMegaType:"blame_abyssal_wall",sunBaseAzimuth:-.6,sunBaseElevation:.52,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"monolith_obsidian",complexityPole:"tectonic_layered",curvaturePole:"angular_folded"}},"YG-4092":{nameZh:"瑶光·Prime",worldType:"natural",biome:"verdant_hills",skyMegaType:"dyson_shell",surfaceMegaType:"space_elevator_anchor",sunBaseAzimuth:-.48,sunBaseElevation:.56,isBinary:!1,skyVariant:{eraState:"constructing",materialEthos:"aerospace_titanium"},surfVariant:{eraState:"pristine",materialEthos:"aerospace_titanium"}},"HALO-9904":{nameZh:"沧澜·光环",worldType:"natural",biome:"coral_pelagic",skyMegaType:"halo_ring",surfaceMegaType:"ancient_stargate_ruin",sunBaseAzimuth:-.5,sunBaseElevation:.6,isBinary:!1,skyVariant:{eraState:"constructing",materialEthos:"aerospace_titanium"},surfVariant:{eraState:"pristine",materialEthos:"sacred_celadon_gold"}},"ONEILL-5520":{nameZh:"扶摇·双筒",worldType:"natural",biome:"floating_karst",skyMegaType:"oneill_cluster",surfaceMegaType:"ivory_catenary_spire",sunBaseAzimuth:-.56,sunBaseElevation:.58,isBinary:!1,skyVariant:{eraState:"pristine",materialEthos:"aerospace_titanium"}},"STANFORD-618":{nameZh:"玉衡·环城",worldType:"natural",biome:"crystal_tundra",skyMegaType:"stanford_torus",surfaceMegaType:"space_elevator_anchor",sunBaseAzimuth:-.55,sunBaseElevation:.55,isBinary:!1,skyVariant:{eraState:"pristine",materialEthos:"ivory_travertine"}},"STARGATE-999":{nameZh:"幽都·星门",worldType:"natural",biome:"obsidian_dunes",skyMegaType:"wormhole_stargate",surfaceMegaType:"ancient_stargate_ruin",sunBaseAzimuth:-.64,sunBaseElevation:.52,isBinary:!1,skyVariant:{eraState:"pristine",materialEthos:"monolith_obsidian"}},"SWARM-1088":{nameZh:"羲和·光帆",worldType:"natural",biome:"sandstone_canyon",skyMegaType:"dyson_swarm",surfaceMegaType:"planetary_engine_thruster",sunBaseAzimuth:-.5,sunBaseElevation:.54,isBinary:!1,skyVariant:{eraState:"pristine",materialEthos:"aerospace_titanium"}},"PENROSE-0001":{nameZh:"烛龙·视界",worldType:"natural",biome:"crimson_caldera",skyMegaType:"penrose_blackhole",surfaceMegaType:"blame_abyssal_wall",sunBaseAzimuth:-.6,sunBaseElevation:.5,isBinary:!1,skyVariant:{eraState:"pristine",materialEthos:"monolith_obsidian"}},"ELEVATOR-7318":{nameZh:"九霄·天梯",worldType:"natural",biome:"methane_archipelago",skyMegaType:"orbital_ring",surfaceMegaType:"space_elevator_anchor",sunBaseAzimuth:-.46,sunBaseElevation:.6,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"aerospace_titanium"}},"CITADEL-8808":{nameZh:"昆仑·圣城",worldType:"natural",biome:"jade_cloud_peaks",skyMegaType:"halo_ring",surfaceMegaType:"ancient_stargate_ruin",sunBaseAzimuth:-.52,sunBaseElevation:.62,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"sacred_celadon_gold"}},"WRECK-5510":{nameZh:"赤壁·巨骸",worldType:"natural",biome:"sandstone_canyon",skyMegaType:"orbital_ring",surfaceMegaType:"crashed_oneill_wreck",sunBaseAzimuth:-.66,sunBaseElevation:.52,isBinary:!1,skyVariant:{eraState:"fractured",materialEthos:"aerospace_titanium"},surfVariant:{eraState:"fractured",materialEthos:"aerospace_titanium"}},"BLAME-9000":{nameZh:"太虚·硅城",worldType:"blame_megacity_crust",biome:"blame_megacity_crust",skyMegaType:"orbital_ring",surfaceMegaType:"blame_abyssal_wall",sunBaseAzimuth:-.64,sunBaseElevation:.48,isBinary:!1,skyVariant:{eraState:"fractured",materialEthos:"monolith_obsidian"},surfVariant:{eraState:"pristine",materialEthos:"monolith_obsidian"}},"PALACE-9999":{nameZh:"紫微·九霄星宫",worldType:"natural",biome:"jade_cloud_peaks",skyMegaType:"halo_ring",surfaceMegaType:"imperial_celestial_palace",sunBaseAzimuth:-.5,sunBaseElevation:.56,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"imperial_vermilion_jade",complexityPole:"tectonic_layered"}},"PANTHEON-404":{nameZh:"泰阿·万神卫城",worldType:"natural",biome:"coral_pelagic",skyMegaType:"orbital_ring",surfaceMegaType:"olympian_pantheon_acropolis",sunBaseAzimuth:-.46,sunBaseElevation:.6,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"pentelic_marble_bronze",complexityPole:"balanced"}},"AZTEC-1325":{nameZh:"羽蛇·太阳圣城",worldType:"natural",biome:"verdant_hills",skyMegaType:"orbital_ring",surfaceMegaType:"aztec_solar_teocalli",sunBaseAzimuth:-.54,sunBaseElevation:.58,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"obsidian_jade_limestone",complexityPole:"tectonic_layered"}},"GIZA-2560":{nameZh:"拉神·金字塔域",worldType:"natural",biome:"obsidian_dunes",skyMegaType:"orbital_ring",surfaceMegaType:"giza_solar_pyramid_complex",sunBaseAzimuth:-.56,sunBaseElevation:.52,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"giza_sandstone_electrum",complexityPole:"balanced"}},"BABYLON-777":{nameZh:"巴比伦·空中悬园",worldType:"natural",biome:"sandstone_canyon",skyMegaType:"halo_ring",surfaceMegaType:"babylon_hanging_ziggurat",sunBaseAzimuth:-.48,sunBaseElevation:.54,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"giza_sandstone_electrum",complexityPole:"tectonic_layered"}},"ANGKOR-1150":{nameZh:"吴哥·曼陀罗山",worldType:"natural",biome:"verdant_hills",skyMegaType:null,surfaceMegaType:"khmer_angkor_mandala",sunBaseAzimuth:-.44,sunBaseElevation:.58,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"obsidian_jade_limestone",complexityPole:"tectonic_layered"}},"STEPWELL-3500":{nameZh:"月亮·倒锥阶井",worldType:"natural",biome:"sandstone_canyon",skyMegaType:null,surfaceMegaType:"indian_inverted_stepwell",sunBaseAzimuth:-.42,sunBaseElevation:.68,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"giza_sandstone_electrum",complexityPole:"tectonic_layered"}},"PETRA-312":{nameZh:"佩特拉·玫瑰绝壁",worldType:"natural",biome:"sandstone_canyon",skyMegaType:null,surfaceMegaType:"petra_canyon_sanctuary",sunBaseAzimuth:-.58,sunBaseElevation:.56,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"giza_sandstone_electrum",complexityPole:"balanced"}},"ISFAHAN-1611":{nameZh:"伊斯法罕·松石星穹",worldType:"natural",biome:"mirror_salt_flat",skyMegaType:null,surfaceMegaType:"persian_muqarnas_dome",sunBaseAzimuth:-.46,sunBaseElevation:.6,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"sacred_celadon_gold",complexityPole:"tectonic_layered"}},"GOTHIC-1163":{nameZh:"圣穹·飞扶壁城",worldType:"natural",biome:"basalt_pillars",skyMegaType:null,surfaceMegaType:"gothic_cathedral_citadel",sunBaseAzimuth:-.56,sunBaseElevation:.5,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"pentelic_marble_bronze",complexityPole:"tectonic_layered"}},"YGGDRASIL-09":{nameZh:"世界树·九界圣株",worldType:"natural",biome:"jade_cloud_peaks",skyMegaType:null,surfaceMegaType:"yggdrasil_world_tree",sunBaseAzimuth:-.52,sunBaseElevation:.54,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"sacred_celadon_gold"}},"FUSANG-10":{nameZh:"扶桑·十日汤谷",worldType:"natural",biome:"coral_pelagic",skyMegaType:null,surfaceMegaType:"fusang_ten_suns_tree",sunBaseAzimuth:-.48,sunBaseElevation:.52,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"imperial_vermilion_jade"}},"JIANMU-88":{nameZh:"建木·都广无影",worldType:"natural",biome:"jade_cloud_peaks",skyMegaType:null,surfaceMegaType:"jianmu_sky_pillar",sunBaseAzimuth:-.32,sunBaseElevation:.72,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"sacred_celadon_gold"}},"SERPENT-360":{nameZh:"尘世·环星巨蟒",worldType:"natural",biome:"crystal_tundra",skyMegaType:"jormungandr_world_serpent",surfaceMegaType:"yggdrasil_world_tree",sunBaseAzimuth:-.54,sunBaseElevation:.52,isBinary:!1,forceNoRing:!0},"LEVIATHAN-01":{nameZh:"归墟·巨鲲陨骨",worldType:"natural",biome:"biolum_mycelium",skyMegaType:null,surfaceMegaType:"cosmic_leviathan_fall",sunBaseAzimuth:-.6,sunBaseElevation:.46,isBinary:!1,surfVariant:{eraState:"fractured",materialEthos:"monolith_obsidian"}},"BRAMBLE-42":{nameZh:"黑棘·幽光藤穹",worldType:"natural",biome:"biolum_mycelium",skyMegaType:null,surfaceMegaType:"dark_bramble_canopy",sunBaseAzimuth:-.56,sunBaseElevation:.42,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"monolith_obsidian"}},"BLACKLINE-05":{nameZh:"黑域·五根死线",worldType:"natural",biome:"crystal_tundra",isVacuum:!0,exoticStarType:"standard",exoticWorldType:"grey_star_void",skyMegaType:"death_lines_void_filaments",surfaceMegaType:null,forceNoRing:!0,sunBaseAzimuth:-.45,sunBaseElevation:.62,isBinary:!1},"FOIL-2D":{nameZh:"歌者·二向箔画卷",worldType:"natural",biome:"obsidian_dunes",exoticStarType:"foil_collapsing_star",exoticWorldType:"standard",skyMegaType:"dual_vector_foil_plane",surfaceMegaType:null,sunBaseAzimuth:-.48,sunBaseElevation:.52,isBinary:!1},"FOURD-4D":{nameZh:"四维·碎块魔戒",worldType:"natural",biome:"floating_karst",skyMegaType:"four_d_fragment_bubble",surfaceMegaType:null,sunBaseAzimuth:-.52,sunBaseElevation:.54,isBinary:!1},"STARROAD-01":{nameZh:"先行者·星路长弧",worldType:"natural",biome:"coral_pelagic",skyMegaType:"precursor_star_roads",surfaceMegaType:"ancient_stargate_ruin",sunBaseAzimuth:-.46,sunBaseElevation:.54,isBinary:!1},"STRING-01":{nameZh:"奇点·宇宙弦裂隙",worldType:"natural",biome:"crystal_tundra",skyMegaType:"cosmic_string_rift",surfaceMegaType:null,sunBaseAzimuth:-.58,sunBaseElevation:.52,isBinary:!1},"AURORA-77":{nameZh:"极光·磁暴竖琴",worldType:"natural",biome:"crystal_tundra",skyMegaType:null,surfaceMegaType:"magnetosphere_aurora_harp",sunBaseAzimuth:-.66,sunBaseElevation:.16,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"aerospace_titanium"}},"REDGIANT-01":{nameZh:"赤霄·红巨星末日",worldType:"natural",biome:"crimson_caldera",exoticStarType:"red_giant",exoticWorldType:"standard",sunColor:16734762,skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.25,sunBaseElevation:.24,isBinary:!1},"NEBULA-WD":{nameZh:"猫眼·白矮星云",worldType:"natural",biome:"mirror_salt_flat",exoticStarType:"white_dwarf_nebula",exoticWorldType:"standard",sunColor:10082559,skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.22,sunBaseElevation:.28,isBinary:!1},"PULSAR-01":{nameZh:"脉冲·磁星灯塔",worldType:"natural",biome:"crystal_tundra",exoticStarType:"pulsar_magnetar",exoticWorldType:"standard",sunColor:8440063,skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.2,sunBaseElevation:.3,isBinary:!1},"VAMPIRE-L1":{nameZh:"洛希·吸积双星",worldType:"natural",biome:"basalt_pillars",exoticStarType:"roche_vampire_binary",exoticWorldType:"standard",sunColor:16751186,skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.24,sunBaseElevation:.26,isBinary:!1},"QUASAR-01":{nameZh:"白洞·类星喷流",worldType:"natural",biome:"obsidian_dunes",exoticStarType:"quasar_whitehole",exoticWorldType:"standard",sunColor:12775679,skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.24,sunBaseElevation:.28,isBinary:!1},"EYEBALL-01":{nameZh:"晨昏·潮汐眼球星",worldType:"natural",biome:"crystal_tundra",exoticStarType:"standard",exoticWorldType:"eyeball_planet",skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.4,sunBaseElevation:.08,isBinary:!1},"SHATTER-01":{nameZh:"洛希·碎裂浮岛星",worldType:"natural",biome:"crimson_caldera",exoticStarType:"standard",exoticWorldType:"shattered_roche_planet",skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.45,sunBaseElevation:.44,isBinary:!1,forceNoRing:!0},"HOURGLASS-02":{nameZh:"沙漏·双子等离子星",worldType:"natural",biome:"sandstone_canyon",exoticStarType:"standard",exoticWorldType:"hourglass_twins",skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.42,sunBaseElevation:.46,isBinary:!1,forceNoRing:!0},"HOLLOW-BH":{nameZh:"空心·黑洞碎壳星",worldType:"natural",biome:"basalt_pillars",exoticStarType:"standard",exoticWorldType:"brittle_blackhole_core",skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.48,sunBaseElevation:.42,isBinary:!1}};function Pu(i){return Hi[i]?Hi[i]:i.includes("POOL")?{surfaceMegaType:"liminal_pool_viaduct"}:i.includes("SPIRE")?{surfaceMegaType:"ivory_catenary_spire"}:i.includes("CLIFF")?{surfaceMegaType:"cliff_monolith_sanctuary"}:i.includes("SILO")||i.includes("BLAME")?{surfaceMegaType:"blame_abyssal_wall"}:i.includes("PALACE")?{surfaceMegaType:"imperial_celestial_palace"}:i.includes("PANTHEON")?{surfaceMegaType:"olympian_pantheon_acropolis"}:i.includes("AZTEC")?{surfaceMegaType:"aztec_solar_teocalli"}:i.includes("GIZA")?{surfaceMegaType:"giza_solar_pyramid_complex"}:i.includes("BABYLON")?{surfaceMegaType:"babylon_hanging_ziggurat"}:i.includes("ANGKOR")?{surfaceMegaType:"khmer_angkor_mandala"}:i.includes("STEPWELL")?{surfaceMegaType:"indian_inverted_stepwell"}:i.includes("PETRA")?{surfaceMegaType:"petra_canyon_sanctuary"}:i.includes("ISFAHAN")||i.includes("PERSIAN")?{surfaceMegaType:"persian_muqarnas_dome"}:i.includes("GOTHIC")?{surfaceMegaType:"gothic_cathedral_citadel"}:i.includes("YGGDRASIL")?{surfaceMegaType:"yggdrasil_world_tree"}:i.includes("FUSANG")?{surfaceMegaType:"fusang_ten_suns_tree"}:i.includes("JIANMU")?{surfaceMegaType:"jianmu_sky_pillar"}:i.includes("LEVIATHAN")?{surfaceMegaType:"cosmic_leviathan_fall"}:i.includes("BRAMBLE")?{surfaceMegaType:"dark_bramble_canopy"}:i.includes("AURORA")?{surfaceMegaType:"magnetosphere_aurora_harp"}:i.includes("DYSON")?{skyMegaType:"dyson_shell"}:i.includes("SWARM")?{skyMegaType:"dyson_swarm"}:i.includes("HALO")?{skyMegaType:"halo_ring"}:i.includes("ONEILL")?{skyMegaType:"oneill_cluster"}:i.includes("PENROSE")?{skyMegaType:"penrose_blackhole"}:i.includes("SERPENT")||i.includes("JORMUNGANDR")?{skyMegaType:"jormungandr_world_serpent"}:i.includes("BLACKLINE")||i.includes("DEATHLINE")?{skyMegaType:"death_lines_void_filaments",exoticWorldType:"grey_star_void",isVacuum:!0,surfaceMegaType:null}:i.includes("FOIL")?{skyMegaType:"dual_vector_foil_plane",exoticStarType:"foil_collapsing_star"}:i.includes("FOURD")?{skyMegaType:"four_d_fragment_bubble"}:i.includes("STARROAD")?{skyMegaType:"precursor_star_roads"}:i.includes("STRING")?{skyMegaType:"cosmic_string_rift"}:i.includes("REDGIANT")?{exoticStarType:"red_giant",sunColor:16734762}:i.includes("NEBULA")?{exoticStarType:"white_dwarf_nebula",sunColor:10082559}:i.includes("PULSAR")?{exoticStarType:"pulsar_magnetar",sunColor:8440063}:i.includes("VAMPIRE")?{exoticStarType:"roche_vampire_binary",sunColor:16751186}:i.includes("QUASAR")?{exoticStarType:"quasar_whitehole",sunColor:12775679}:i.includes("EYEBALL")?{exoticWorldType:"eyeball_planet"}:i.includes("SHATTER")?{exoticWorldType:"shattered_roche_planet"}:i.includes("HOURGLASS")?{exoticWorldType:"hourglass_twins"}:i.includes("HOLLOW")?{exoticWorldType:"brittle_blackhole_core"}:null}function nl(i,t,e,o,a,r=!1,s=4200){const n=Pc.has(i),u=n?"orbital":"stellar",l=Math.max(1600,Number(s)||4200);let c;if(n)if((i==="orbital_ring"||i==="jormungandr_world_serpent")&&!r)c=0;else{const f=Math.max(l*1.85,l*1.38+o*1.08),v=Math.max(f+l*.6,l*3.8+o*.75);c=f+a()*(v-f)}else{const f=Math.max(l*3.8,l*2.2+o*1.15),v=Math.max(f+l*1.8,Math.min(26e3,l*5.8+o*1.25));c=f+a()*(v-f)}const d=t*Math.PI/180,h=e*Math.PI/180,m=Math.cos(h),p=[Math.round(m*Math.sin(d)*c),Math.round(Math.sin(h)*c),Math.round(-m*Math.cos(d)*c)];return{orbitClass:u,distance:Math.round(c),position:p}}function Vi(i,t={lat:0,lon:0},e={}){const o=String(i||"YG-4092").trim()||"YG-4092",a=o.toUpperCase(),r=qo(o),[s,n,u]=Na(o),l=Pu(a),c=(e==null?void 0:e.role)||"primary",d=e!=null&&e.biomeOverride&&e.biomeOverride!=="auto"?String(e.biomeOverride):null;let m=(e!=null&&e.worldTypeOverride&&e.worldTypeOverride!=="auto"?String(e.worldTypeOverride):null)||(l==null?void 0:l.worldType),p=l==null?void 0:l.biome,f=null;if(d&&(d==="ringworld_interior"?(m="ringworld_interior",p="ringworld_interior",f=!1):d==="blame_megacity_crust"?(m="blame_megacity_crust",p="blame_megacity_crust",f=!1):d==="vacuum_crater"?(m="natural",(!p||p==="ringworld_interior"||p==="blame_megacity_crust")&&(p=oo(r,Ui)),f=!0):cs[d]&&(m="natural",p=d,f=!1)),!m)if(c==="moon")m=r()<.08?"blame_megacity_crust":"natural";else{const Nt=r();Nt<.06?m="ringworld_interior":Nt<.14?m="blame_megacity_crust":m="natural"}p||(m==="ringworld_interior"?p="ringworld_interior":m==="blame_megacity_crust"?p="blame_megacity_crust":p=oo(r,Ui));const v=cs[p]||cs.mirror_salt_flat,y=!!Hi[a];let S,x="标准生态行星";if(m==="ringworld_interior")S=6800,x="环形人造世界";else if(Number.isFinite(e==null?void 0:e.radiusOverride)&&e.radiusOverride>=1600)S=Math.round(e.radiusOverride),S<2900?x="微型矮行星":S<4150?x="紧凑岩质行星":S<5350?x="标准生态行星":x="巨型生态行星";else if(c==="moon")S=Math.round(1850+r()*850),x="伴星卫星";else if(y)S=Math.round(4550+r()*1450),x=S>5300?"巨型生态行星":"标准生态行星";else{const Nt=r();Nt<.16&&c!=="primary"?(S=Math.round(2200+r()*800),x="微型矮行星"):Nt<.44&&c!=="primary"?(S=Math.round(3050+r()*1050),x="紧凑岩质行星"):Nt<.8?(S=Math.round(4450+r()*950),x="标准生态行星"):(S=Math.round(5400+r()*1250),x="巨型生态行星")}const k=S/4200,_=e!=null&&e.exoticStarOverride&&e.exoticStarOverride!=="auto"?String(e.exoticStarOverride):null,M=e!=null&&e.exoticWorldOverride&&e.exoticWorldOverride!=="auto"?String(e.exoticWorldOverride):null,g=_&&Su.some(Nt=>Nt.id===_)?_:(l==null?void 0:l.exoticStarType)||"standard",w=M&&Cu.some(Nt=>Nt.id===M)?M:(l==null?void 0:l.exoticWorldType)||"standard",C=a.startsWith("VACUUM")||a.startsWith("AIRLESS")||a.startsWith("MOON"),P=c==="moon"?.38:.14;let b=C||!!(l!=null&&l.isVacuum)||w==="grey_star_void"||!y&&m==="natural"&&r()<P;typeof(e==null?void 0:e.isVacuumOverride)=="boolean"?b=e.isVacuumOverride:f!==null&&w!=="grey_star_void"&&!(l!=null&&l.isVacuum)&&(b=f);const T=l?v.palette.emissiveAccent:oo(r,[3732223,16755268,10190079,3801034,16734774,16769126]),F=r()*.22,L=w==="grey_star_void",D={skyZenith:b?131848:v.palette.skyZenith,skyHorizon:b?592916:Do(v.palette.skyHorizon,T,F*.45),fogColor:b?527122:Do(v.palette.fogColor,T,F*.25),sunColor:(l==null?void 0:l.sunColor)!==void 0?l.sunColor:b?16774888:v.palette.sunColor,groundLow:L?5791078:b?2500912:v.palette.groundLow,groundMid:L?8159884:b?4540754:v.palette.groundMid,groundHigh:L?10660018:b?7041146:v.palette.groundHigh,groundAccent:L?13160150:b?10133674:Do(v.palette.groundAccent,T,.35),waterColor:v.palette.waterColor,emissiveAccent:T},E=L?{low:5396320,mid:7765126,high:10265260,peak:12765392}:b?{low:2237739,mid:4211789,high:6712181,peak:10133674}:{low:v.farPalette.low,mid:v.farPalette.mid,high:v.farPalette.high,peak:Do(v.farPalette.peak,T,.14)},R=(l==null?void 0:l.atmoProfile)||v.atmoProfile||"elysia",O=al[R]||al.elysia,W=!b,G=.88+r()*.24,N=Math.round(S*(.28+r()*.06)),Z=Math.max(.8,Math.min(1.25,4400/S)),U=Math.round(S*(.125+r()*.032)),B=Math.round(S*(.052+r()*.022)),V=W?Number((.26+r()*.18).toFixed(3)):0,H=W&&Number.isFinite(e==null?void 0:e.cloudCoverageOverride)?Number(Math.min(.85,Math.max(0,e.cloudCoverageOverride)).toFixed(3)):V,q={enabled:W,height:N,HR:Math.round(N*.21),HM:Math.round(N*.075),mieG:Number((O.mieG+(r()-.5)*.03).toFixed(3)),betaR:W?[Number((O.betaR[0]*G*Z).toExponential(3)),Number((O.betaR[1]*(.94+r()*.12)*Z).toExponential(3)),Number((O.betaR[2]*(.92+r()*.16)*Z).toExponential(3))]:[0,0,0],mieBeta:W?Number((O.mieBeta*(.85+r()*.3)*Z).toExponential(3)):0,absorb:W?O.absorb.map(Nt=>Number((Nt*Z).toExponential(3))):[0,0,0],cloudBase:U,cloudThickness:B,cloudAlt:U+Math.round(B*.38),cloudCoverage:H,cloudDensity:W?Number((.038+r()*.018).toFixed(4)):0,cloudScale:Math.round(S*(.2+r()*.06)),cloudColor:O.cloudColor},j=Number((t==null?void 0:t.lat)??0),K=Number((t==null?void 0:t.lon)??0),at=`${o}@${Math.round(j*10)},${Math.round(K*10)}`;qo(at);let Q="dry",et=0,nt=0;if(!b&&m!=="blame_megacity_crust"){const Nt=r();p==="coral_pelagic"||p==="methane_archipelago"?Q=Nt<.72?"pelagic_archipelago":"continental_oceans":p==="mirror_salt_flat"?Q=Nt<.58?"inland_lakes":"continental_oceans":p==="crimson_caldera"||p==="obsidian_dunes"?Q=Nt<.42?"dry":Nt<.8?"arid_oasis":"inland_lakes":p==="sandstone_canyon"||p==="crystal_tundra"?Q=Nt<.22?"dry":Nt<.56?"inland_lakes":Nt<.82?"arid_oasis":"continental_oceans":Nt<.22?Q="pelagic_archipelago":Nt<.58?Q="continental_oceans":Nt<.86?Q="inland_lakes":Nt<.96?Q="arid_oasis":Q="dry",e!=null&&e.hydrologyOverride&&e.hydrologyOverride!=="auto"&&(Q=String(e.hydrologyOverride))}Q==="pelagic_archipelago"?(et=Number((.62+r()*.2).toFixed(3)),nt=Number((.2+r()*.25).toFixed(3))):Q==="continental_oceans"?(et=Number((.32+r()*.26).toFixed(3)),nt=Number((.4+r()*.38).toFixed(3))):Q==="inland_lakes"?(et=0,nt=Number((.55+r()*.38).toFixed(3))):Q==="arid_oasis"?(et=0,nt=Number((.18+r()*.22).toFixed(3))):(et=0,nt=0);const dt=["cordillera_belts","clustered_massifs","alpine_spires","rolling_highlands"];let wt=oo(r,dt);e!=null&&e.mountainStyleOverride&&e.mountainStyleOverride!=="auto"&&dt.includes(e.mountainStyleOverride)&&(wt=e.mountainStyleOverride);const bt=Number((1.15+r()*2.35).toFixed(3)),Lt=Number((4.6+r()*6.4).toFixed(3)),At=Number((2.1+r()*3.7).toFixed(3)),ht=Number((1.15+r()*1.15).toFixed(3)),zt=Number(((.7+r()*.85)*Math.pow(k,.6)).toFixed(3)),tt=v.heightScale*(.48+.38*Math.pow(k,.7))*(.85+r()*.34),rt={heightScale:Number(tt.toFixed(2)),freq:v.freq*(.92+r()*.18),ridgeWeight:b?.5:v.ridgeWeight,terraceSteps:b?0:v.terraceSteps,waterLevel:v.waterLevel,hasWater:Q!=="dry",hydrologyMode:Q,oceanCoverage:et,lakeDensity:nt,continentFreq:bt,lakeFreq:Lt,mountainStyle:wt,mountainFreq:At,mountainSharpness:ht,peakScale:zt,isVacuum:b,planetRadius:S,curvatureRadius:m==="ringworld_interior"?4600:S},Wt=e!=null&&e.forceNoRing?!1:e!=null&&e.forceRing?!0:l!=null&&l.forceNoRing?!1:!Au(m)&&S>=3600&&r()<.15,Pt=Wt?{innerMul:Number((1.42+r()*.18).toFixed(3)),outerMul:Number((2.15+r()*.45).toFixed(3)),tiltX:Number((.28+r()*.55).toFixed(3)),tiltZ:Number(((r()-.5)*.55).toFixed(3)),colorA:Do(14206632,D.groundHigh,.25),colorB:Do(7240591,T,.22)}:null,Vt=(l==null?void 0:l.isBinary)!==void 0?l.isBinary:r()<.22,re=oo(r,[6732031,16739146,13737727,16765301]),ve={sunColor:D.sunColor,sunAngularSize:.032+r()*.024,exoticStarType:g,isBinary:Vt,secondaryColor:re,secondaryOffset:{az:.14+r()*.12,el:-.06+r()*.1},moons:[]},be=.004+r()*.006,ee=(l==null?void 0:l.sunBaseAzimuth)!==void 0?l.sunBaseAzimuth:(r()-.5)*.72,le=(l==null?void 0:l.sunBaseElevation)!==void 0?l.sunBaseElevation:.48+r()*.26,qe=e!=null&&e.skyMegaTypeOverride&&e.skyMegaTypeOverride!=="auto"?String(e.skyMegaTypeOverride):null;let oe=null;qe==="none"?oe=null:qe?oe=on(qe)||"orbital_ring":(l==null?void 0:l.skyMegaType)!==void 0?oe=on(l.skyMegaType):(c==="primary"||r()<.3)&&(oe=oo(r,An));let Oe=null,Ue=null;const J=Math.max(.14,Math.min(.42,S/18500));if(oe){const Nt=(e==null?void 0:e.skyVariantSalt)!==void 0&&e.skyVariantSalt!==null&&e.skyVariantSalt!==""&&e.skyVariantSalt!==0,Ae=Nt?`:v${e.skyVariantSalt}`:"",Jt=qo(`${o}:skyMega:${oe}${Ae}`),ce=!Nt&&(l==null?void 0:l.skyMegaAzDeg)!==void 0?l.skyMegaAzDeg:(r()-.5)*44,Jo=!Nt&&(l==null?void 0:l.skyMegaElDeg)!==void 0?l.skyMegaElDeg:18+r()*22,Bt=Nt?{}:{...(l==null?void 0:l.skyVariant)||{}};e!=null&&e.skyEraOverride&&e.skyEraOverride!=="auto"&&(Bt.eraState=String(e.skyEraOverride)),e!=null&&e.skyEthosOverride&&e.skyEthosOverride!=="auto"&&(Bt.materialEthos=String(e.skyEthosOverride)),e!=null&&e.skyComplexityOverride&&e.skyComplexityOverride!=="auto"&&(Bt.complexityPole=String(e.skyComplexityOverride)),e!=null&&e.skyCurvatureOverride&&e.skyCurvatureOverride!=="auto"&&(Bt.curvaturePole=String(e.skyCurvatureOverride)),e!=null&&e.skyRepetitionOverride&&e.skyRepetitionOverride!=="auto"&&(Bt.repetitionPole=String(e.skyRepetitionOverride));const Ot=Nt?Na(`${o}:sky:${oe}${Ae}`)[0]:n,se=Kn(Jt,Ot,oe,D,Bt),$e=Jn(Zs[oe]||"太虚巨构",se),Ie=(Oi[oe]||36e3)*J,_o=Math.round(Math.max(S*.95,Math.min(S*3.2,Ie*(.86+r()*.26)))),ua=nl(oe,ce,Jo,_o,r,!1,S),ta=Wi.has(oe),gs=!qe&&!!on(l==null?void 0:l.secondarySkyMegaType);let Le=$e;if(gs){const da=on(l.secondarySkyMegaType),ct=qo(`${o}:skyMega2`),me=Kn(ct,u,da,D),Aa=Jn(Zs[da]||"伴生巨构",me),de=ce>=0?-1:1,No=ce+de*(42+ct()*38),Ta=Math.min(54,Math.max(14,Jo+(ct()-.35)*18)),Ha=(Oi[da]||28e3)*J,za=Math.round(Math.max(S*.85,Math.min(S*2.5,Ha*(.76+ct()*.2)))),Mo=nl(da,No,Ta,za,ct,!0,S);Ue={type:da,nameZh:Aa,orbitClass:Mo.orbitClass,isSunLocked:Wi.has(da),distance:Mo.distance,position:Mo.position,scale:za,elevationDeg:Ta,azimuthDeg:No,tiltRad:.2+ct()*.65,spinSpeed:.01+ct()*.032,primaryColor:Do(4873070,D.groundHigh,.3),glowColor:me.accentGlowColor,variant:me},Le=`${$e} + ${Aa}`}Oe={type:oe,nameZh:Le,orbitClass:ua.orbitClass,isSunLocked:ta,distance:ua.distance,position:ua.position,scale:_o,elevationDeg:Jo,azimuthDeg:ce,tiltRad:.18+r()*.58,spinSpeed:.012+r()*.035,primaryColor:Do(5399930,D.groundHigh,.3),glowColor:D.emissiveAccent,variant:se}}const Ce=e!=null&&e.surfaceMegaTypeOverride&&e.surfaceMegaTypeOverride!=="auto"?String(e.surfaceMegaTypeOverride):null;let xe=null;Ce==="none"?xe=null:Ce?xe=Gi(Ce)||"planetary_engine_thruster":(l==null?void 0:l.surfaceMegaType)!==void 0?xe=Gi(l.surfaceMegaType):(c==="primary"||r()<.42)&&(xe=oo(r,Tn));let Ke=null;if(xe){const Nt=(e==null?void 0:e.surfVariantSalt)!==void 0&&e.surfVariantSalt!==null&&e.surfVariantSalt!==""&&e.surfVariantSalt!==0,Ae=Nt?`:v${e.surfVariantSalt}`:"",Jt=qo(`${o}:surfMega:${xe}${Ae}`),ce=Nt?{}:{...(l==null?void 0:l.surfVariant)||{}};e!=null&&e.surfEraOverride&&e.surfEraOverride!=="auto"&&(ce.eraState=String(e.surfEraOverride)),e!=null&&e.surfEthosOverride&&e.surfEthosOverride!=="auto"&&(ce.materialEthos=String(e.surfEthosOverride)),e!=null&&e.surfComplexityOverride&&e.surfComplexityOverride!=="auto"&&(ce.complexityPole=String(e.surfComplexityOverride)),e!=null&&e.surfCurvatureOverride&&e.surfCurvatureOverride!=="auto"&&(ce.curvaturePole=String(e.surfCurvatureOverride)),e!=null&&e.surfRepetitionOverride&&e.surfRepetitionOverride!=="auto"&&(ce.repetitionPole=String(e.surfRepetitionOverride));const Jo=Nt?Na(`${o}:surf:${xe}${Ae}`)[0]:u,Bt=Kn(Jt,Jo,xe,D,ce),Ot=Ac[xe]||460,se=Tc[xe]||"flat_terrace",$e=Math.round(-380+(Jt()-.5)*120),Ie=Math.round(-1040+(Jt()-.5)*140),_o=se==="cliff_escarpment"?0:Number(((Jt()-.5)*.85).toFixed(3));Ke={type:xe,nameZh:Jn(mr[xe]||"地表巨构",Bt),anchorX:$e,anchorZ:Ie,yaw:_o,scale:1,padRadius:Ot,padMode:se,primaryColor:Do(14210768,D.groundHigh,.22),glowColor:Bt.accentGlowColor,variant:Bt}}const ro=(l==null?void 0:l.nameZh)||`${sl[s%sl.length]}·${oo(r,Mu)}`,he=/^[A-Z0-9-]{3,16}$/.test(a)?a:`${zn[s%zn.length]}-${String(s%9e3+1e3)}`;return{seed:o,nameZh:ro,codeEn:he,sizeClassZh:x,worldType:m,exoticWorldType:w,isRingworld:m==="ringworld_interior",isVacuumWorld:b,sectorArchetype:(e==null?void 0:e.sectorArchetype)||"solitary",biome:p,biomeNameZh:b?`${v.biomeNameZh} · 真空陨坑`:v.biomeNameZh,planetRadius:S,hasPlanetaryRing:Wt,ringConfig:Pt,atmosphere:q,farPalette:E,palette:D,terrain:rt,starConfig:ve,sunCycleSpeed:be,sunBaseAzimuth:ee,sunBaseElevation:le,skyMegastructure:Oe,secondarySkyMegastructure:Ue,surfaceMegastructure:Ke}}function Au(i){return i==="ringworld_interior"}const zc=64,Rc=32,ma=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]];function ti(i){return i*i*i*(i*(i*6-15)+10)}function pa(i,t,e,o){let a=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,2147483647)+Math.imul(o,1274126177)|0;return a=Math.imul(a^a>>>13,1274126177),a=a^a>>>16,(a>>>0)%12}function Cs(i,t,e,o,a){const r=i*o,s=t*o,n=e*o,u=Math.floor(r),l=Math.floor(s),c=Math.floor(n),d=r-u,h=s-l,m=n-c,p=ti(d),f=ti(h),v=ti(m),y=o-1,S=u&y,x=l&y,k=c&y,_=S+1&y,M=x+1&y,g=k+1&y,w=ma[pa(S,x,k,a)],C=ma[pa(_,x,k,a)],P=ma[pa(S,M,k,a)],b=ma[pa(_,M,k,a)],A=ma[pa(S,x,g,a)],T=ma[pa(_,x,g,a)],F=ma[pa(S,M,g,a)],L=ma[pa(_,M,g,a)],D=w[0]*d+w[1]*h+w[2]*m,E=C[0]*(d-1)+C[1]*h+C[2]*m,R=P[0]*d+P[1]*(h-1)+P[2]*m,O=b[0]*(d-1)+b[1]*(h-1)+b[2]*m,W=A[0]*d+A[1]*h+A[2]*(m-1),G=T[0]*(d-1)+T[1]*h+T[2]*(m-1),N=F[0]*d+F[1]*(h-1)+F[2]*(m-1),Z=L[0]*(d-1)+L[1]*(h-1)+L[2]*(m-1),U=D+p*(E-D),B=R+p*(O-R),V=W+p*(G-W),H=N+p*(Z-N),q=U+f*(B-U),j=V+f*(H-V);return q+v*(j-q)}function us(i,t){const e=i*i*i,o=new Float32Array(e*3);let a=0;for(let r=0;r<i;r++)for(let s=0;s<i;s++)for(let n=0;n<i;n++){let u=Math.imul(n,374761393)+Math.imul(s,668265263)+Math.imul(r,2147483647)+Math.imul(t,1274126177)|0;u=Math.imul(u^u>>>13,1274126177);const l=Math.imul((u^u>>>16)+1013904223,1664525),c=Math.imul((l^l>>>15)+1442695041,2246822519);o[a++]=(u>>>0)/4294967296,o[a++]=(l>>>0)/4294967296,o[a++]=(c>>>0)/4294967296}return o}function ds(i,t,e,o,a){const r=i*o,s=t*o,n=e*o,u=Math.floor(r),l=Math.floor(s),c=Math.floor(n);let d=1e9;const h=o*o,m=o-1;for(let f=-1;f<=1;f++){const v=c+f,S=(v&m)*h;for(let x=-1;x<=1;x++){const k=l+x,_=k&m,M=S+_*o;for(let g=-1;g<=1;g++){const w=u+g,C=w&m,P=(M+C)*3,b=w+a[P]-r,A=k+a[P+1]-s,T=v+a[P+2]-n,F=b*b+A*A+T*T;F<d&&(d=F)}}}const p=Math.sqrt(d);return Math.max(0,Math.min(1,1-p))}function Tu(i,t,e){const o=Math.max(1e-4,e-t),a=(i-t)/o;return a<0?0:a>1?1:a}function zu(){const i=zc,t=i*i*i,e=new Uint8Array(t*4),o=new Float32Array(t),a=1/i,r=us(4,131),s=us(8,257),n=us(16,521);let u=1e9,l=-1e9,c=0,d=0;for(let m=0;m<i;m++){const p=m*a;for(let f=0;f<i;f++){const v=f*a;for(let y=0;y<i;y++){const S=y*a,x=Cs(S,v,p,2,11),k=Cs(S,v,p,4,29),_=Cs(S,v,p,8,47),M=Cs(S,v,p,16,71),g=x*.56+k*.26+_*.12+M*.06,w=Math.max(0,Math.min(1,g*1.48+.5)),C=ds(S,v,p,4,r),P=ds(S,v,p,8,s),b=ds(S,v,p,16,n),A=C*.625+P*.25+b*.125,T=Tu(w,-(1-A)*.65,1);o[c++]=T,T<u&&(u=T),T>l&&(l=T),e[d++]=0,e[d++]=Math.round(C*255),e[d++]=Math.round(P*255),e[d++]=Math.round(b*255)}}}const h=1/Math.max(.05,l-u);for(let m=0;m<t;m++){const p=Math.max(0,Math.min(1,(o[m]-u)*h));e[m*4]=Math.round(p*255)}return e}function Ru(){const i=Rc,t=i*i*i,e=new Uint8Array(t*4),o=new Float32Array(t),a=new Float32Array(t),r=1/i,s=us(4,701),n=us(8,829),u=us(16,977);let l=1e9,c=-1e9,d=1e9,h=-1e9,m=0,p=0;for(let y=0;y<i;y++){const S=y*r;for(let x=0;x<i;x++){const k=x*r;for(let _=0;_<i;_++){const M=_*r,g=ds(M,k,S,4,s),w=ds(M,k,S,8,n),C=ds(M,k,S,16,u),P=g*.55+w*.3+C*.15,b=w*.62+C*.38;o[m]=P,a[m]=b,P<l&&(l=P),P>c&&(c=P),b<d&&(d=b),b>h&&(h=b),m++;const A=Math.max(0,Math.min(1,Cs(M,k,S,4,887)*1.45+.5));e[p++]=0,e[p++]=0,e[p++]=Math.round(A*255),e[p++]=255}}}const f=1/Math.max(.05,c-l),v=1/Math.max(.05,h-d);for(let y=0;y<t;y++){const S=Math.max(0,Math.min(1,(o[y]-l)*f)),x=Math.max(0,Math.min(1,(a[y]-d)*v));e[y*4]=Math.round(S*255),e[y*4+1]=Math.round(x*255)}return e}function Bu(){return{noise:zu(),detail:Ru()}}const Fu=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Eu=`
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
`;class Du{constructor(){this.uniforms={tDiffuse:{value:null},uSpeed:{value:0},uPulse:{value:0},uWarp:{value:0},uGradeMode:{value:0},uVignette:{value:.08},uExposure:{value:1.05},uTime:{value:0},uAspect:{value:16/9}},this.material=new It({name:"GradeWarpPassMaterial",uniforms:this.uniforms,vertexShader:Fu,fragmentShader:Eu,depthTest:!1,depthWrite:!1,toneMapped:!1}),this._fsQuad=new Ss(this.material)}setUniforms(t={}){t.speedEffect!==void 0&&(this.uniforms.uSpeed.value=Number(t.speedEffect)||0),t.pulseEffect!==void 0&&(this.uniforms.uPulse.value=Number(t.pulseEffect)||0),t.warpEffect!==void 0&&(this.uniforms.uWarp.value=Number(t.warpEffect)||0),t.gradeMode!==void 0&&(this.uniforms.uGradeMode.value=Number(t.gradeMode)||0),t.vignette!==void 0&&(this.uniforms.uVignette.value=Number(t.vignette)||0),t.exposure!==void 0&&(this.uniforms.uExposure.value=Number(t.exposure)||1.05),t.time!==void 0&&(this.uniforms.uTime.value=(Number(t.time)%3600+3600)%3600),t.aspect!==void 0&&(this.uniforms.uAspect.value=Math.max(.25,Number(t.aspect)||1.777))}render(t,e,o){this.uniforms.tDiffuse.value=e.texture,t.setRenderTarget(o??null),t.clear(!0,!1,!1),this._fsQuad.render(t)}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Iu=new Dt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function ei(i,t,e){const o=Math.max(0,Math.min(1,(e-i)/Math.max(1e-5,t-i)));return o*o*(3-2*o)}function pe(i,t,e){return i+(t-i)*e}const la=`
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
`,pr=`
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
`;class Lu{constructor(t,e){this.scene=t,this.sunLight=e,this._fallbackTex=new ms(new Uint8Array([255,255,255,255]),1,1,ko),this._fallbackTex.needsUpdate=!0,this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.bias=-25e-5,this.sunLight.shadow.normalBias=.05,this.sunLight.shadow.radius=1.6,this.sunLight.shadow.autoUpdate=!0,this.csmLight1=new Di(16777215,0),this.csmLight1.name="CosmosCsmCascade1",this.csmLight1.castShadow=!0,this.csmLight1.shadow.mapSize.set(2048,2048),this.csmLight1.shadow.bias=-35e-5,this.csmLight1.shadow.normalBias=.22,this.csmLight1.shadow.radius=1.5,this.csmLight1.shadow.autoUpdate=!1,this.csmLight2=new Di(16777215,0),this.csmLight2.name="CosmosCsmCascade2",this.csmLight2.castShadow=!0,this.csmLight2.shadow.mapSize.set(1024,1024),this.csmLight2.shadow.bias=-45e-5,this.csmLight2.shadow.normalBias=.85,this.csmLight2.shadow.radius=1.2,this.csmLight2.shadow.autoUpdate=!1,t.add(this.csmLight1),t.add(this.csmLight1.target),t.add(this.csmLight2),t.add(this.csmLight2.target),this.lights=[this.sunLight,this.csmLight1,this.csmLight2],this.mapSizes=[2048,2048,1024],this._activeCascadeCount=3,this._quality="high",this._frame=0,this._lastSpec=null,this._cascadeSun=this.lights.map(()=>new z),this.uniforms={uCsmMap0:{value:this._fallbackTex},uCsmMap1:{value:this._fallbackTex},uCsmMap2:{value:this._fallbackTex},uCsmMat0:{value:new Dt},uCsmMat1:{value:new Dt},uCsmMat2:{value:new Dt},uCsmBias:{value:new z(-3e-4,-42e-5,-6e-4)},uCsmNormalBias:{value:new z(.18,.65,2.2)},uCsmMapSizes:{value:new z(2048,2048,1024)}},this._csmMats=[this.uniforms.uCsmMat0.value,this.uniforms.uCsmMat1.value,this.uniforms.uCsmMat2.value],this._csmMaps=[this.uniforms.uCsmMap0,this.uniforms.uCsmMap1,this.uniforms.uCsmMap2],this._L=new z,this._fwd=new z,this._refUp=new z,this._lightRight=new z,this._lightUp=new z,this._center=new z,this._vp=new Dt}setQuality(t,e=null){var r;const o=t==="off"||t==="standard"||t==="mobile"?t:"high";if(o!==this._quality&&(this._lastSpec=null),this._quality=o,o==="off"){this._activeCascadeCount=0,e&&(e.shadowMap.enabled=!1);for(let s=0;s<3;s++){this.lights[s].castShadow=!1;const n=this.lights[s].shadow;(r=n.map)==null||r.dispose(),n.map=null,this._csmMaps[s].value=this._fallbackTex}return}e&&(e.shadowMap.enabled=!0),this._activeCascadeCount=o==="mobile"?1:3;const a=o==="mobile"?[1024,512,512]:o==="standard"?[1024,1024,512]:[2048,2048,1024];for(let s=0;s<3;s++){const n=this.lights[s],u=s<this._activeCascadeCount;if(n.castShadow=u,!u){n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null),this._csmMaps[s].value=this._fallbackTex;continue}this.mapSizes[s]!==a[s]&&(this.mapSizes[s]=a[s],n.shadow.mapSize.set(a[s],a[s]),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null,this._csmMaps[s].value=this._fallbackTex))}this.uniforms.uCsmMapSizes.value.set(this.mapSizes[0],this.mapSizes[1],this.mapSizes[2])}update(t,e,o,a,r=!1){var y;if(!t||!o)return;if(this._L.copy(o).normalize(),this._quality==="off"){this.sunLight.target.position.copy(t.position),this.sunLight.position.copy(t.position).addScaledVector(this._L,1800);return}const s=r||this._lastSpec!==a;this._lastSpec=a,this._frame++,t.getWorldDirection(this._fwd).normalize();const n=Math.max(1600,Number(a==null?void 0:a.planetRadius)||4600),u=!!(a!=null&&a.isRingworld);let l=0;if(u){const S=Math.hypot(t.position.y-n,t.position.z);l=Math.max(0,n-S)}else l=Math.max(0,t.position.length()-n);const c=ei(220,1400,l),d=ei(1400,5500,l);Math.abs(this._L.y)>.95?this._refUp.set(0,0,1):this._refUp.set(0,1,0),this._lightRight.crossVectors(this._refUp,this._L).normalize(),this._lightUp.crossVectors(this._L,this._lightRight).normalize();const h=[pe(pe(145,250,c),540,d),pe(pe(720,1150,c),2400,d),pe(pe(2600,3800,c),8200,d)],m=[pe(pe(45,90,c),220,d),pe(pe(280,460,c),950,d),pe(pe(960,1350,c),2800,d)],p=[pe(pe(1800,2600,c),3500,d),pe(pe(3800,4800,c),6800,d),pe(pe(6200,7600,c),13500,d)],f=[pe(pe(3800,5400,c),7500,d),pe(pe(7800,9800,c),14500,d),pe(pe(13e3,15500,c),28e3,d)],v=pe(pe(1,1.45,c),2.5,d);this.uniforms.uCsmNormalBias.value.set(.18*v,.72*v,2.4*v),this.sunLight.shadow.normalBias=.05*v,this.csmLight1.shadow.normalBias=.24*v,this.csmLight2.shadow.normalBias=.9*v;for(let S=0;S<this._activeCascadeCount;S++){const x=this.lights[S],k=h[S],_=m[S],M=p[S],g=f[S],w=this.mapSizes[S];if(this._center.copy(t.position).addScaledVector(this._fwd,_),S===0&&e&&l<140){const E=1-ei(30,140,l);this._center.lerp(e,E*.55)}const C=x.shadow;if(this._csmMaps[S].value=((y=C.map)==null?void 0:y.texture)??this._fallbackTex,this._quality==="mobile"&&S===0){const E=x.target.position.distanceToSquared(this._center),R=E>(k*.08)**2,O=E>(k*.18)**2,W=this._cascadeSun[0].distanceToSquared(this._L)>(2/w)**2,G=s||!C.map||O||this._frame%3===0&&(R||W);if(C.autoUpdate=G,!G)continue;this._cascadeSun[0].copy(this._L)}else S===0&&(C.autoUpdate=!0);if(S>0){const E=S===1?this._frame%2===0:this._frame%4===1,R=x.target.position.distanceToSquared(this._center)>(k*.012)**2,O=this._cascadeSun[S].distanceToSquared(this._L)>(2/w)**2,W=Math.abs(C.camera.right-k)>k*.005;if(C.needsUpdate=s||!C.map||E||R||O||W,!C.needsUpdate)continue;this._cascadeSun[S].copy(this._L)}const P=2*k/w,b=this._center.dot(this._lightRight),A=this._center.dot(this._lightUp),T=this._center.dot(this._L),F=Math.round(b/P)*P,L=Math.round(A/P)*P;this._center.set(0,0,0).addScaledVector(this._lightRight,F).addScaledVector(this._lightUp,L).addScaledVector(this._L,T),x.target.position.copy(this._center),x.target.updateMatrixWorld(),x.position.copy(this._center).addScaledVector(this._L,M),x.updateMatrixWorld();const D=x.shadow.camera;D.left=-k,D.right=k,D.top=k,D.bottom=-k,D.near=10,D.far=g,D.updateProjectionMatrix(),D.position.copy(x.position),D.lookAt(this._center),D.updateMatrixWorld(!0),this._vp.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),this._csmMats[S].multiplyMatrices(Iu,this._vp)}}dispose(){var t,e,o,a;this.scene.remove(this.csmLight1.target),this.scene.remove(this.csmLight1),this.scene.remove(this.csmLight2.target),this.scene.remove(this.csmLight2),(e=(t=this.csmLight1.shadow)==null?void 0:t.map)==null||e.dispose(),(a=(o=this.csmLight2.shadow)==null?void 0:o.map)==null||a.dispose(),this._fallbackTex.dispose()}}const Rn=128,Bn=64,il=96;async function Nu(){let i,t;try{return i=new Worker(new URL(""+new URL("cloudNoiseWorker-Dz9TMR8L.js",import.meta.url).href,import.meta.url),{type:"module"}),await new Promise((e,o)=>{i.onmessage=({data:a})=>e(a),i.onerror=i.onmessageerror=a=>{a.preventDefault(),o(a)},t=setTimeout(o,1e4)})}catch{return Bu()}finally{clearTimeout(t),i==null||i.terminate()}}function rl(i){const t=new _c(null,i,i,i);return t.format=ko,t.type=Cn,t.minFilter=He,t.magFilter=He,t.wrapS=rs,t.wrapT=rs,t.wrapR=rs,t.generateMipmaps=!1,t}function Gu(i,t,e,o,a){const r=t+e,s=L0.toHalfFloat;let n=0;const u=4096,l=new Float64Array((u+2)*3),c=u/e;for(let d=0;d<=u+1;d++){const h=Math.min(d/u,1),m=h*e,p=(h-.45)/.24;l[d*3]=Math.exp(-m/o),l[d*3+1]=Math.exp(-m/a),l[d*3+2]=Math.exp(-p*p)}for(let d=0;d<Bn;d++){const h=d/(Bn-1),m=h*h*e,p=t+m;for(let f=0;f<Rn;f++){const y=f/(Rn-1)*2-1,S=p*y,x=p*p-r*r,k=Math.max(0,S*S-x),M=Math.max(1,-S+Math.sqrt(k))/il,g=Math.sqrt(Math.max(0,1-y*y));let w=0,C=0,P=0;for(let b=0;b<il;b++){const A=(b+.5)*M,T=g*A,F=p+y*A,L=Math.sqrt(T*T+F*F)-t,D=Math.min(u,Math.max(0,L*c)),E=Math.floor(D),R=D-E,O=E*3;w+=l[O]+(l[O+3]-l[O])*R,C+=l[O+1]+(l[O+4]-l[O+1])*R,P+=l[O+2]+(l[O+5]-l[O+2])*R}i[n++]=s(w*M/1e3),i[n++]=s(C*M/1e3),i[n++]=s(P*M/1e3),i[n++]=s(1)}}}const sn=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Wu=`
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

${pr}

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
  if (lodMicro > 0.01 && uCloudQuality >= -0.5) {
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

    float tStart, tEnd;
    vec2 nearCloud = vec2(0.0, -1.0);
    vec2 farCloud = vec2(0.0, -1.0);
    vec3 behind = col;
    float altRatio = rawAltRatio;
    float farCloudBlend = ringworld ? 0.0 : smoothstep(0.65, 1.35, altRatio);
    bool camInside = ringworld || length(uCamPos) < Ra;
    if (!ringworld) {
      vec2 hitA = raySphere(uCamPos, rd, Ra);
      tStart = max(hitA.x, 0.0);
      tEnd = isSky ? hitA.y : min(hitA.y, tScene);
      if (tEnd > tStart) {
        float camR = length(uCamPos);
        // Crossfade the cloud shadow with the visible volumetric and orbital shells.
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
        if (farCloudBlend < 0.995 && uCloudCoverage > 0.005 && effCloudThick > 1.0) {
          vec2 hitC1 = raySphere(uCamPos, rd, Rc1);
          if (hitC1.y > tStart) {
            float o0 = max(tStart, hitC1.x);
            float o1 = min(tEnd, hitC1.y);
            if (o1 > o0) {
              vec2 hitC0 = raySphere(uCamPos, rd, Rc0);
              if (camR < Rc0) {
                nearCloud.x = max(o0, hitC0.y);
                nearCloud.y = o1;
              } else if (hitC0.y > o0 && hitC0.x > o0 && hitC0.x < o1) {
                nearCloud.x = o0;
                nearCloud.y = hitC0.x;
                if (isSky && hitC0.y < o1 - 1.0) {
                  farCloud.x = max(o0, hitC0.y);
                  farCloud.y = o1;
                }
              } else {
                nearCloud.x = o0;
                nearCloud.y = o1;
              }
            }
          }
        }
      }
    } else {
      float halfBandX = 0.5235987756 * planetR;
      vec2 hitCyl = rayCylinderX(uCamPos, rd, planetR);
      vec2 camYZ = vec2(uCamPos.y - planetR, uCamPos.z);
      bool camInsideCyl = length(camYZ) <= planetR + 100.0;
      tStart = camInsideCyl ? 0.0 : max(hitCyl.x, 0.0);
      float tEndMax = min(hitCyl.y, 85000.0);
      tEnd = isSky ? tEndMax : min(tEndMax, tScene);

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
        if (uCloudCoverage > 0.005 && uCloudThickness > 1.0) {
          vec2 hitBot = rayCylinderX(uCamPos, rd, Rc0);
          vec2 hitTop = rayCylinderX(uCamPos, rd, Rc1);
          if (camRPerp > Rc0) {
            if (hitBot.x > tStart) {
              nearCloud.x = hitBot.x;
              nearCloud.y = hitTop.x > nearCloud.x ? min(tEnd, hitTop.x) : min(tEnd, hitBot.y);
            }
          } else if (camRPerp > Rc1) {
            nearCloud.x = tStart;
            float exitT = hitTop.x > tStart ? hitTop.x : hitBot.y;
            nearCloud.y = min(tEnd, exitT);
          } else if (hitTop.y > tStart) {
            nearCloud.x = max(tStart, hitTop.y);
            nearCloud.y = min(tEnd, hitBot.y);
          }
        }
        behind = applyTerrainCloudShadow(col, uCamPos, rd, tScene, isSky, Rc0, Rc1, true, planetR);
      }
    }

    if (tEnd > tStart) {
      // Share the expensive volume integrator across both geometries and both
      // shell intersections. A separate call per case gets inlined by ANGLE.
      vec3 cloudScat = vec3(0.0);
      float cloudTrans = 1.0;
      float tDepthSum = 0.0;
      float tWeightSum = 0.0;
      int numSegments = farCloud.y > farCloud.x + 0.5 ? 2 : 1;
      for (int j = 0; j < numSegments; j++) {
        vec2 seg = j == 0 ? nearCloud : farCloud;
        if (seg.y > seg.x + 0.5 && cloudTrans > 0.02) {
          marchCloudSegment(uCamPos, rd, seg.x, seg.y, mu, planetR, ringworld, altRatio,
            effCloudBase, effCloudThick, effAtmoH, spaceCompress, cloudScat, cloudTrans, tDepthSum, tWeightSum);
        }
      }

      // 2) Analytical orbital cloud shell for far orbit / deep space.
      float farCloudT = -1.0;
      if (!ringworld && farCloudBlend > 0.005 && uCloudCoverage > 0.005 && effCloudThick > 1.0) {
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

      bool mobileCloud = uCloudQuality < -0.5;
      if (cloudTrans < 0.996) {
        float volMeanT = tWeightSum > 1e-4 ? (tDepthSum / tWeightSum) : 0.5 * (tStart + tEnd);
        float cloudMeanT = farCloudT > 0.0 ? mix(volMeanT, farCloudT, farCloudBlend) : volMeanT;
        float tSplit = clamp(cloudMeanT, tStart, tEnd);
        float cloudAer = ringworld ? aer : mix(0.22, 1.0, smoothstep(80.0, 720.0, tSplit));
        vec3 Sf, Tf, Sb, Tb;
        int halfSteps = mobileCloud ? 5 : 8;
        integrateSegment(uCamPos, rd, tStart, tSplit, halfSteps, camInside, planetR, ringworld, cloudAer, mieMask, effAtmoH, spaceCompress, Sf, Tf);
        integrateSegment(uCamPos, rd, tSplit, tEnd, halfSteps, !ringworld && camInside, planetR, ringworld, aer, mieMask, effAtmoH, spaceCompress, Sb, Tb);
        col = Sf + Tf * (cloudScat + cloudTrans * (Sb + Tb * behind));
        rayTransForSun = Tf * cloudTrans * Tb;
      } else {
        vec3 S, T;
        int fullSteps = mobileCloud ? 8 : (!ringworld && altRatio >= 1.35 ? 14 : 16);
        integrateSegment(uCamPos, rd, tStart, tEnd, fullSteps, camInside, planetR, ringworld, aer, mieMask, effAtmoH, spaceCompress, S, T);
        col = S + T * behind;
        rayTransForSun = T;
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
`,Ou=`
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
`,Uu=`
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
`,Hu=`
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
`,Vu=`
varying vec3 vWorldDir;
void main() {
  vWorldDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Zu=`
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
`;class Yu{constructor(t,e,o){this.renderer=t,this.renderer.toneMapping=wc,this.renderer.outputColorSpace=ur,this.renderer.autoClear=!1;const a=t.getPixelRatio?t.getPixelRatio():1;this._width=Math.max(1,e||window.innerWidth||1280),this._height=Math.max(1,o||window.innerHeight||720),this._pixelRatio=a;const r=Math.max(1,Math.floor(this._width*a)),s=Math.max(1,Math.floor(this._height*a)),n=new Jr(r,s,tl);n.minFilter=os,n.magFilter=os,n.generateMipmaps=!1;const u=t.getContext(),l=!!t.capabilities.isWebGL2,c=l?!!(u.getExtension("EXT_color_buffer_float")||u.getExtension("EXT_color_buffer_half_float")):!!u.getExtension("EXT_color_buffer_half_float"),d=l?!0:!!u.getExtension("OES_texture_half_float_linear");this.hdrAvailable=c&&d;const h=this.hdrAvailable?Ii:Cn;this.msaaAvailable=this.hdrAvailable&&t.capabilities.maxSamples>=4&&[u.RGBA16F,u.DEPTH_COMPONENT24].every(v=>{var y;return(y=u.getInternalformatParameter(u.RENDERBUFFER,v,u.SAMPLES))==null?void 0:y.includes(4)}),this.sceneRT=new Ea(r,s,{type:h,format:ko,minFilter:He,magFilter:He,depthTexture:n,samples:0,stencilBuffer:!1});const m=new Jr(r,s,tl);m.minFilter=os,m.magFilter=os,m.generateMipmaps=!1,this.hdrRT=new Ea(r,s,{type:h,format:ko,minFilter:He,magFilter:He,depthTexture:m});const p=Math.max(1,Math.floor(r*.5)),f=Math.max(1,Math.floor(s*.5));this._rtType=h,this.ldrRT=null,this.ssgiPrefilterRT=null,this.ssgiRawRT=null,this.ssgiBlurRT=null,this._rtSizeMain={w:r,h:s},this._rtSizeLdr={w:0,h:0},this._rtSizeSsgi={w:0,h:0},this._rtSizeBloom={w:r,h:s},this._bloomScale=1,this._blackTex=new ms(new Uint8Array([0,0,0,0]),1,1,ko),this._blackTex.needsUpdate=!0,this._lutData=new Uint16Array(Rn*Bn*4),this.tLUT=new ms(this._lutData,Rn,Bn,ko,Ii),this.tLUT.minFilter=He,this.tLUT.magFilter=He,this.tLUT.wrapS=kn,this.tLUT.wrapT=kn,this.tLUT.generateMipmaps=!1,this.tCloudNoise=rl(zc),this.tCloudDetail=rl(Rc),this.cloudReady=Nu().then(({noise:v,detail:y})=>{this.tCloudNoise.image.data=v,this.tCloudDetail.image.data=y,this.tCloudNoise.needsUpdate=!0,this.tCloudDetail.needsUpdate=!0}),this._atmoUniforms={tScene:{value:this.sceneRT.texture},tDepth:{value:this.sceneRT.depthTexture},tLUT:{value:this.tLUT},tCloudNoise:{value:this.tCloudNoise},tCloudDetail:{value:this.tCloudDetail},uProj:{value:new Sa(1,1,0,0)},uCamRot:{value:new Gn},uCamPos:{value:new z},uViewProj:{value:new Dt},uLogFar:{value:Math.log2(4000001)},uSkyDepth:{value:.9999},uAspect:{value:this._width/this._height},uTime:{value:0},uInvRes:{value:new ao(1/r,1/s)},uAtmoEnabled:{value:1},uIsRingworld:{value:0},uPlanetRadius:{value:2e4},uAtmoHeight:{value:5e3},uHR:{value:900},uHM:{value:340},uMieG:{value:.77},uBetaR:{value:new z(36e-6,88e-6,22e-5)},uMieBeta:{value:48e-6},uAbsorb:{value:new z(32e-7,76e-7,4e-7)},uHazeMult:{value:1},uCloudAlt:{value:440},uCloudBase:{value:300},uCloudThickness:{value:320},uCloudDensity:{value:.108},uCloudScale:{value:960},uCloudCoverage:{value:.44},uCloudColor:{value:new ot(16777215)},uGroundBounceColor:{value:new ot(4877128)},uSunDir:{value:new z(.5,.4,-.76).normalize()},uSunColor:{value:new ot(16768926)},uSunAngularSize:{value:.042},uSunDiscScale:{value:1},uEclipseFactor:{value:0},tSsgi:{value:this._blackTex},uSsgiEnabled:{value:1},uSsgiIntensity:{value:1.05},uSssAoEnabled:{value:1},uLensFlareEnabled:{value:1},uCloudQuality:{value:1},uMobileAmbientBoost:{value:0},uRingShadowInvMat:{value:new Dt},uRingShadowParams:{value:new Sa(0,0,0,0)}},this._ssgiMode=1,this._bloomEnabled=!0,this._fxaaEnabled=!0,this._ssgiPrefilterUniforms={tScene:{value:this.sceneRT.texture},tDepth:{value:this.sceneRT.depthTexture},uSrcInvRes:{value:new ao(1/r,1/s)},uSkyDepth:this._atmoUniforms.uSkyDepth},this._ssgiPrefilterMat=new It({name:"SsgiPrefilterMaterial",uniforms:this._ssgiPrefilterUniforms,vertexShader:sn,fragmentShader:Ou,depthTest:!1,depthWrite:!1,toneMapped:!1}),this._ssgiPrefilterQuad=new Ss(this._ssgiPrefilterMat),this._ssgiTraceUniforms={tPrefilter:{value:this._blackTex},tDepth:{value:this.sceneRT.depthTexture},uProj:this._atmoUniforms.uProj,uCamRot:this._atmoUniforms.uCamRot,uCamPos:this._atmoUniforms.uCamPos,uLogFar:this._atmoUniforms.uLogFar,uSkyDepth:this._atmoUniforms.uSkyDepth,uAspect:this._atmoUniforms.uAspect,uHalfInvRes:{value:new ao(1/p,1/f)},uRayCount:{value:8}},this._ssgiTraceMat=new It({name:"SsgiTraceMaterial",uniforms:this._ssgiTraceUniforms,vertexShader:sn,fragmentShader:Uu,depthTest:!1,depthWrite:!1,toneMapped:!1}),this._ssgiTraceQuad=new Ss(this._ssgiTraceMat),this._ssgiBlurUniforms={tSsgiRaw:{value:this._blackTex},tDepth:{value:this.sceneRT.depthTexture},uProj:this._atmoUniforms.uProj,uCamRot:this._atmoUniforms.uCamRot,uCamPos:this._atmoUniforms.uCamPos,uLogFar:this._atmoUniforms.uLogFar,uSkyDepth:this._atmoUniforms.uSkyDepth,uHalfInvRes:{value:new ao(1/p,1/f)}},this._ssgiBlurMat=new It({name:"SsgiBlurMaterial",uniforms:this._ssgiBlurUniforms,vertexShader:sn,fragmentShader:Hu,depthTest:!1,depthWrite:!1,toneMapped:!1}),this._ssgiBlurQuad=new Ss(this._ssgiBlurMat),this._atmoMaterial=new It({name:"AtmospherePassMaterial",uniforms:this._atmoUniforms,vertexShader:sn,fragmentShader:Wu,depthTest:!0,depthFunc:T0,depthWrite:!0,toneMapped:!1}),this._atmoQuad=new Ss(this._atmoMaterial),this.bloomPass=new z0(new ao(r,s),.3,.52,1.24),this.bloomPass.renderToScreen=!1,this.gradeWarpPass=new Du,this.fxaaPass=new R0(B0),this.fxaaPass.uniforms.resolution.value.set(1/r,1/s),this._pmremGen=new F0(t),this._pmremGen.compileCubemapShader(),this._cubeRT=new E0(64,{type:h,format:ko,generateMipmaps:!1,minFilter:He,magFilter:He}),this._cubeCamera=new D0(.1,100,this._cubeRT),this._skyEnvScene=new Li,this._skyEnvUniforms={uUp:{value:new z(0,1,0)},uSunDir:{value:new z(0,1,0)},uZenithColor:{value:new ot(728120)},uHorizonColor:{value:new ot(5013176)},uGroundColor:{value:new ot(2041392)},uSunColor:{value:new ot(16768926)},uSunVis:{value:1}},this._skyEnvMat=new It({uniforms:this._skyEnvUniforms,vertexShader:Vu,fragmentShader:Zu,side:dr,depthWrite:!1,toneMapped:!1}),this._skyEnvMesh=new xt(new ie(50,24,16),this._skyEnvMat),this._skyEnvScene.add(this._skyEnvMesh),this._envRT=null,this.starFade=1,this._planetSpec=null,this._lastEnvUp=new z(0,1,0),this._lastEnvSun=new z(0,1,0),this._lastEnvEclipse=-1,this._lastEnvAltBlend=-1,this._envTimer=10,this._envDirty=!0,this._scratchUp=new z,this._scratchCamYZ=new ao,this._scratchViewProj=new Dt,this._scratchZenith=new ot,this._scratchHorizon=new ot,this._scratchGround=new ot,this._scratchSunTint=new ot,this._scratchSkyBlue=new ot(7120104),this._dayFillColor=new ot(15460043)}_compileForTarget(t,e,o){const a=this.renderer.getRenderTarget();try{return this.renderer.setRenderTarget(o),this.renderer.compileAsync(t,e)}finally{this.renderer.setRenderTarget(a)}}warmupAtmosphere(){const t=new Li,e=new so(2,2);return t.add(new xt(e,this._atmoMaterial)),t.add(new xt(e,this.gradeWarpPass.material)),this._compileForTarget(t,new I0,this.hdrRT).finally(()=>e.dispose())}warmupScene(t,e){return this._compileForTarget(t,e,this.sceneRT)}configurePlanet(t){var M,g,w,C,P,b,A;this._planetSpec=t;const e=(t==null?void 0:t.worldType)==="ringworld_interior",o=Number(((M=t==null?void 0:t.terrain)==null?void 0:M.planetRadius)??(t==null?void 0:t.planetRadius)??(e?26e3:2e4)),a=(t==null?void 0:t.atmosphere)||{},s=!((t==null?void 0:t.exoticWorldType)==="grey_star_void")&&a.enabled!==!1&&!((g=t==null?void 0:t.terrain)!=null&&g.isVacuum),n=Number(a.height??5e3),u=Number(a.HR??900),l=Number(a.HM??340),c=Number(a.mieG??.77),d=Array.isArray(a.betaR)?a.betaR:[36e-6,88e-6,22e-5],h=Number(a.mieBeta??48e-6),m=Array.isArray(a.absorb)?a.absorb:[32e-7,76e-7,4e-7],p=Number(a.cloudBase??Math.round(o*.07)),f=Number(a.cloudThickness??Math.round(o*.072)),v=Number(a.cloudAlt??p+f*.38),y=s?Number(a.cloudDensity??.108):0,S=Number(a.cloudScale??Math.round(o*.23)),x=s?Number(a.cloudCoverage??.44):0;this._atmoUniforms.uAtmoEnabled.value=s?1:0,this._atmoUniforms.uIsRingworld.value=e?1:0,this._atmoUniforms.uPlanetRadius.value=o,this._atmoUniforms.uAtmoHeight.value=n,this._atmoUniforms.uHR.value=u,this._atmoUniforms.uHM.value=l,this._atmoUniforms.uMieG.value=c,this._atmoUniforms.uBetaR.value.set(d[0],d[1],d[2]),this._atmoUniforms.uMieBeta.value=h,this._atmoUniforms.uAbsorb.value.set(m[0],m[1],m[2]),this._atmoUniforms.uCloudAlt.value=v,this._atmoUniforms.uCloudBase.value=p,this._atmoUniforms.uCloudThickness.value=f,this._atmoUniforms.uCloudDensity.value=y,this._atmoUniforms.uCloudScale.value=S,this._atmoUniforms.uCloudCoverage.value=x,this._atmoUniforms.uCloudColor.value.setHex(a.cloudColor??16777215),this._atmoUniforms.uGroundBounceColor.value.setHex(((w=t==null?void 0:t.palette)==null?void 0:w.groundMid)??4877128);const k=((C=t==null?void 0:t.starConfig)==null?void 0:C.sunColor)??((P=t==null?void 0:t.palette)==null?void 0:P.sunColor)??16768926;this._atmoUniforms.uSunColor.value.setHex(k),this._atmoUniforms.uSunAngularSize.value=Number(((b=t==null?void 0:t.starConfig)==null?void 0:b.sunAngularSize)??.042);const _=((A=t==null?void 0:t.starConfig)==null?void 0:A.exoticStarType)||"standard";this._atmoUniforms.uSunDiscScale.value=_!=="standard"?.08:1,s&&(Gu(this._lutData,o,n,u,l),this.tLUT.needsUpdate=!0),this._envDirty=!0}_evalSunTransmittanceJS(t,e,o,a,r,s,n,u,l){const c=o+a,d=o+Math.max(0,t),h=-Math.sqrt(Math.max(0,d*d-o*o))/Math.max(d,1),m=this._atmoUniforms.uIsRingworld.value>.5;let p=1;if(m){const g=Math.max(0,Math.min(1,(e+.38)/.42));p=g*g*(3-2*g)}else{const g=Math.max(0,Math.min(1,(e-(h-.032))/.057));p=g*g*(3-2*g)}if(p<=.001)return[0,0,0];const f=d*e,v=Math.max(0,f*f-(d*d-c*c)),y=Math.max(1,-f+Math.sqrt(v)),S=12,x=y/S,k=Math.sqrt(Math.max(0,1-e*e));let _=0,M=0;for(let g=0;g<S;g++){const w=(g+.5)*x,C=Math.hypot(k*w,d+e*w),P=Math.max(0,C-o);_+=Math.exp(-P/r)*x,M+=Math.exp(-P/s)*x}return[Math.exp(-(_*n.x+M*u*l))*p,Math.exp(-(_*n.y+M*u*l))*p,Math.exp(-(_*n.z+M*u*l))*p]}updateEnvironment(t,e,o,a=1,r=0,s=null,n=null,u=null){var R,O;const l=this._atmoUniforms;l.uSunDir.value.copy(o).normalize(),l.uHazeMult.value=Math.max(.1,Number(a)||1),l.uEclipseFactor.value=Math.max(0,Math.min(1,Number(r)||0));const c=l.uIsRingworld.value>.5,d=l.uPlanetRadius.value,h=l.uAtmoHeight.value,m=l.uAtmoEnabled.value>.5;let p=0;if(c){this._scratchCamYZ.set(e.position.y-d,e.position.z);const W=this._scratchCamYZ.length();p=Math.max(0,d-W),W>1e-4?this._scratchUp.set(0,-this._scratchCamYZ.x/W,-this._scratchCamYZ.y/W):this._scratchUp.set(0,1,0)}else{const W=e.position.length();p=Math.max(0,W-d),W>1e-4?this._scratchUp.copy(e.position).divideScalar(W):this._scratchUp.set(0,1,0)}const f=this._scratchUp.dot(l.uSunDir.value),v=m?Math.max(0,Math.min(1,(p-h*.65)/(h*.55))):1;let y=[1,1,1];m&&p<h*1.4&&(y=this._evalSunTransmittanceJS(p,f,d,h,l.uHR.value,l.uHM.value,l.uBetaR.value,l.uMieBeta.value,l.uHazeMult.value));const S=l.uSunColor.value,x=y[0]*(1-v)+v,k=y[1]*(1-v)+v,_=y[2]*(1-v)+v,M=Math.max(0,1-Math.max(0,f)/.28)*(1-v);this._scratchSunTint.setRGB(S.r*Math.max(.25,x)*(1+.14*M),S.g*Math.max(.18,k)*(1-.12*M),S.b*Math.max(.12,_)*(1-.34*M));const g=1-l.uEclipseFactor.value*.75,w=Math.max(0,Math.min(1,(f+.08)/.32)),C=(.18+.82*w)*(1-v)+v;s&&(s.color.copy(this._scratchSunTint),s.intensity=3.6*g*C);let P=0;if(m&&p<h*1.25){const W=Math.exp(-p/Math.max(1,l.uHR.value)),G=Math.exp(-p/Math.max(1,l.uHM.value)),N=Math.max(0,Math.min(1,(f+.14)/.42))*g,Z=W*l.uHR.value*1.45*N,U=G*l.uHM.value*.28*l.uHazeMult.value*N,B=(l.uBetaR.value.x*Z+l.uMieBeta.value*U)*S.r,V=(l.uBetaR.value.y*Z+l.uMieBeta.value*U)*S.g,H=(l.uBetaR.value.z*Z+l.uMieBeta.value*U)*S.b;P=.2126*B+.7152*V+.0722*H,this._scratchZenith.setRGB(Math.min(1.8,B*1.1+.015),Math.min(1.8,V*1.1+.025),Math.min(1.8,H*1.1+.05)),this._scratchHorizon.setRGB(Math.min(2,B*1.55+.12*M*N+.03),Math.min(2,V*1.45+.06*M*N+.04),Math.min(2,H*1.35+.06))}else this._scratchZenith.setRGB(.02,.03,.06),this._scratchHorizon.setRGB(.04,.06,.11);const b=((O=(R=this._planetSpec)==null?void 0:R.palette)==null?void 0:O.groundMid)??3884114;if(this._scratchGround.setHex(b).multiplyScalar(.18+.35*Math.max(0,f)*g),n){n.color.copy(this._scratchZenith).lerp(this._scratchHorizon,.45);const W=l.uBetaR.value.z>l.uBetaR.value.x*1.15;if(m&&W&&w>.2){const N=Math.min(1,(w-.2)/.8)*(1-v)*.55;n.color.lerp(this._scratchSkyBlue,N)}n.groundColor.copy(this._scratchGround),n.intensity=m?.72+.48*(1-v)*Math.max(.15,w):.35;const G=(1-v)*w*(1-l.uEclipseFactor.value);n.color.lerp(this._dayFillColor,.24*G),n.groundColor.multiplyScalar(1+.36*G),n.intensity*=1+.46*G}const A=Math.exp(-P*40),T=1-Math.exp(-Math.max(.001,t||.016)*3);this.starFade+=(A-this.starFade)*T,this.starFade=Math.max(0,Math.min(1,this.starFade)),this._envTimer+=Math.max(0,t||.016);const F=this._lastEnvUp.dot(this._scratchUp)<.994,L=this._lastEnvSun.dot(l.uSunDir.value)<.996,D=Math.abs(this._lastEnvEclipse-l.uEclipseFactor.value)>.04,E=Math.abs(this._lastEnvAltBlend-v)>.06;return u&&(this._envDirty||this._envTimer>.25&&(F||L||D||E))&&(this._rebuildSkyPMREM(u,l.uSunDir.value,C*g),this._lastEnvUp.copy(this._scratchUp),this._lastEnvSun.copy(l.uSunDir.value),this._lastEnvEclipse=l.uEclipseFactor.value,this._lastEnvAltBlend=v,this._envTimer=0,this._envDirty=!1),{starFade:this.starFade,skyLuminance:P}}_rebuildSkyPMREM(t,e,o){const a=this.renderer.getRenderTarget(),r=this._skyEnvUniforms;r.uUp.value.copy(this._scratchUp),r.uSunDir.value.copy(e),r.uZenithColor.value.copy(this._scratchZenith),r.uHorizonColor.value.copy(this._scratchHorizon),r.uGroundColor.value.copy(this._scratchGround),r.uSunColor.value.copy(this._scratchSunTint),r.uSunVis.value=o,this._cubeCamera.update(this.renderer,this._skyEnvScene),this._envRT=this._pmremGen.fromCubemap(this._cubeRT.texture,this._envRT),t.environment=this._envRT.texture,this.renderer.setRenderTarget(a)}setGraphicsQuality(t={}){var e,o,a,r;if(t.msaa!==void 0){const s=t.msaa&&this.msaaAvailable?4:0;this.sceneRT.samples!==s&&(this.sceneRT.dispose(),this.sceneRT.samples=s)}if(t.ssgi!==void 0){const s=t.ssgi==="off"?0:t.ssgi==="ultra"?2:1;!s&&this._ssgiMode&&(this._atmoUniforms.tSsgi.value=this._blackTex,this._ssgiTraceUniforms.tPrefilter.value=this._blackTex,this._ssgiBlurUniforms.tSsgiRaw.value=this._blackTex,(e=this.ssgiPrefilterRT)==null||e.dispose(),(o=this.ssgiRawRT)==null||o.dispose(),(a=this.ssgiBlurRT)==null||a.dispose(),this.ssgiPrefilterRT=null,this.ssgiRawRT=null,this.ssgiBlurRT=null,this._rtSizeSsgi={w:0,h:0}),this._ssgiMode=s,this._ssgiTraceUniforms.uRayCount.value=s===2?14:8}if(t.ssgiIntensity!==void 0&&(this._atmoUniforms.uSsgiIntensity.value=Math.max(0,Math.min(2.5,Number(t.ssgiIntensity)||0))),t.sssAo!==void 0&&(this._atmoUniforms.uSssAoEnabled.value=t.sssAo?1:0),t.clouds!==void 0&&(this._atmoUniforms.uCloudQuality.value=t.clouds==="mobile"?-1:t.clouds==="low"?0:t.clouds==="ultra"?2:1),t.mobileAmbientBoost!==void 0&&(this._atmoUniforms.uMobileAmbientBoost.value=Math.max(0,Math.min(.5,Number(t.mobileAmbientBoost)||0))),t.bloomScale!==void 0){const s=Math.max(.35,Math.min(1,Number(t.bloomScale)||1));Math.abs(s-this._bloomScale)>.01&&(this._bloomScale=s,this._rtSizeBloom={w:0,h:0})}if(t.bloom!==void 0){const s=!!t.bloom;if(!s&&this._bloomEnabled){for(const n of this.bloomPass.renderTargetsHorizontal||[])n.dispose();for(const n of this.bloomPass.renderTargetsVertical||[])n.dispose();this._rtSizeBloom={w:0,h:0}}this._bloomEnabled=s}t.lensFlare!==void 0&&(this._atmoUniforms.uLensFlareEnabled.value=t.lensFlare?1:0),t.fxaa!==void 0&&(!t.fxaa&&this._fxaaEnabled&&((r=this.ldrRT)==null||r.dispose(),this.ldrRT=null,this._rtSizeLdr={w:0,h:0}),this._fxaaEnabled=!!t.fxaa)}_ensureLdrTarget(t,e){this.ldrRT?(this._rtSizeLdr.w!==t||this._rtSizeLdr.h!==e)&&(this.ldrRT.setSize(t,e),this._rtSizeLdr={w:t,h:e}):(this.ldrRT=new Ea(t,e,{type:Cn,format:ko,depthBuffer:!1,minFilter:He,magFilter:He}),this._rtSizeLdr={w:t,h:e})}_ensureSsgiTargets(t,e){const o=Math.max(1,Math.floor(t*.25)),a=Math.max(1,Math.floor(e*.25)),r=Math.max(1,Math.floor(t*.5)),s=Math.max(1,Math.floor(e*.5));if(this.ssgiPrefilterRT)(this._rtSizeSsgi.w!==r||this._rtSizeSsgi.h!==s)&&(this.ssgiPrefilterRT.setSize(o,a),this.ssgiRawRT.setSize(r,s),this.ssgiBlurRT.setSize(r,s),this._rtSizeSsgi={w:r,h:s});else{const n={type:this._rtType,format:ko,minFilter:He,magFilter:He,depthBuffer:!1,stencilBuffer:!1};this.ssgiPrefilterRT=new Ea(o,a,n),this.ssgiRawRT=new Ea(r,s,n),this.ssgiBlurRT=new Ea(r,s,n),this._ssgiTraceUniforms.tPrefilter.value=this.ssgiPrefilterRT.texture,this._ssgiBlurUniforms.tSsgiRaw.value=this.ssgiRawRT.texture,this._rtSizeSsgi={w:r,h:s}}}setRingOccluder(t,e){t&&this._atmoUniforms.uRingShadowInvMat.value.copy(t),e&&this._atmoUniforms.uRingShadowParams.value.copy(e)}setPostParams(t={}){t.bloomStrength!==void 0&&(this.bloomPass.strength=Math.max(0,Number(t.bloomStrength)||0)),this.gradeWarpPass.setUniforms({speedEffect:t.speedEffect,pulseEffect:t.pulseEffect,warpEffect:t.warpEffect,gradeMode:t.gradeMode,vignette:t.vignette,exposure:t.exposure})}setSize(t,e,o=this._pixelRatio){this._width=Math.max(1,t),this._height=Math.max(1,e),this._pixelRatio=Math.max(.5,o||1);const a=Math.max(1,Math.floor(this._width*this._pixelRatio)),r=Math.max(1,Math.floor(this._height*this._pixelRatio)),s=Math.max(1,Math.floor(a*.25)),n=Math.max(1,Math.floor(r*.25)),u=Math.max(1,Math.floor(a*.5)),l=Math.max(1,Math.floor(r*.5));if(this.sceneRT.setSize(a,r),this.hdrRT.setSize(a,r),this._rtSizeMain={w:a,h:r},this._fxaaEnabled&&this.ldrRT&&(this.ldrRT.setSize(a,r),this._rtSizeLdr={w:a,h:r}),this._ssgiMode>0&&this.ssgiPrefilterRT&&(this.ssgiPrefilterRT.setSize(s,n),this.ssgiRawRT.setSize(u,l),this.ssgiBlurRT.setSize(u,l),this._rtSizeSsgi={w:u,h:l}),this._bloomEnabled){const c=Math.max(1,Math.floor(a*this._bloomScale)),d=Math.max(1,Math.floor(r*this._bloomScale));this.bloomPass.setSize(c,d),this._rtSizeBloom={w:c,h:d}}this.fxaaPass.uniforms.resolution.value.set(1/a,1/r),this._atmoUniforms.uAspect.value=this._width/this._height,this._atmoUniforms.uInvRes.value.set(1/a,1/r),this._ssgiPrefilterUniforms.uSrcInvRes.value.set(1/a,1/r),this._ssgiTraceUniforms.uHalfInvRes.value.set(1/u,1/l),this._ssgiBlurUniforms.uHalfInvRes.value.set(1/u,1/l),this.gradeWarpPass.setUniforms({aspect:this._width/this._height})}render(t,e,o=0,a=null){const r=(Number(o||0)%3600+3600)%3600;e.updateMatrixWorld();const s=e.projectionMatrix.elements,n=this._atmoUniforms;n.uProj.value.set(1/s[0],1/s[5],s[8],s[9]),n.uCamRot.value.setFromMatrix4(e.matrixWorld),n.uCamPos.value.copy(e.position),this._scratchViewProj.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.uViewProj.value.copy(this._scratchViewProj),n.uLogFar.value=Math.log2(Math.max(10,e.far)+1),n.uAspect.value=e.aspect||this._width/this._height,n.uTime.value=r,this.gradeWarpPass.setUniforms({time:r,aspect:n.uAspect.value});const u=this.renderer.getRenderTarget(),l=e.layers.mask,c=this.renderer.autoClear,d=t.background,h=this.renderer.shadowMap.autoUpdate;if(e.layers.set(0),this.renderer.setRenderTarget(this.sceneRT),this.renderer.clear(!0,!0,!0),this.renderer.render(t,e),!a&&this._ssgiMode>0&&n.uSsgiIntensity.value>.001){const p=this._rtSizeMain.w,f=this._rtSizeMain.h,v=Math.max(1,Math.floor(p*.5)),y=Math.max(1,Math.floor(f*.5));this._ensureSsgiTargets(p,f),this._ssgiTraceUniforms.uHalfInvRes.value.set(1/v,1/y),this._ssgiBlurUniforms.uHalfInvRes.value.set(1/v,1/y),this.renderer.setRenderTarget(this.ssgiPrefilterRT),this.renderer.clear(!0,!1,!1),this._ssgiPrefilterQuad.render(this.renderer),this.renderer.setRenderTarget(this.ssgiRawRT),this.renderer.clear(!0,!1,!1),this._ssgiTraceQuad.render(this.renderer),this.renderer.setRenderTarget(this.ssgiBlurRT),this.renderer.clear(!0,!1,!1),this._ssgiBlurQuad.render(this.renderer),n.tSsgi.value=this.ssgiBlurRT.texture,n.uSsgiEnabled.value=1}else n.tSsgi.value=this._blackTex,n.uSsgiEnabled.value=0;this.renderer.setRenderTarget(a??this.hdrRT),this.renderer.clear(!0,!0,!1);const m=n.uAtmoEnabled.value;if(this.planetSeparated&&(n.uAtmoEnabled.value=0),this._atmoQuad.render(this.renderer),n.uAtmoEnabled.value=m,a){e.layers.mask=l,this.renderer.setRenderTarget(u);return}if(e.layers.set(1),t.background=null,this.renderer.shadowMap.autoUpdate=!1,this.renderer.autoClear=!1,this.renderer.render(t,e),this.renderer.autoClear=c,this.renderer.shadowMap.autoUpdate=h,t.background=d,e.layers.mask=l,this._bloomEnabled&&this.bloomPass.strength>.001){const p=Math.max(1,Math.floor(this._rtSizeMain.w*this._bloomScale)),f=Math.max(1,Math.floor(this._rtSizeMain.h*this._bloomScale));(this._rtSizeBloom.w!==p||this._rtSizeBloom.h!==f)&&(this.bloomPass.setSize(p,f),this._rtSizeBloom={w:p,h:f}),this.bloomPass.render(this.renderer,this.hdrRT,this.hdrRT,.016,!1)}this._fxaaEnabled?(this._ensureLdrTarget(this._rtSizeMain.w,this._rtSizeMain.h),this.gradeWarpPass.render(this.renderer,this.hdrRT,this.ldrRT),this.fxaaPass.renderToScreen=u===null,this.fxaaPass.render(this.renderer,u,this.ldrRT,.016,!1)):this.gradeWarpPass.render(this.renderer,this.hdrRT,u),this.renderer.setRenderTarget(u)}dispose(){var t,e,o,a;this.sceneRT.dispose(),this.hdrRT.dispose(),(t=this.ldrRT)==null||t.dispose(),(e=this.ssgiPrefilterRT)==null||e.dispose(),(o=this.ssgiRawRT)==null||o.dispose(),(a=this.ssgiBlurRT)==null||a.dispose(),this._blackTex.dispose(),this.tLUT.dispose(),this.tCloudNoise.dispose(),this.tCloudDetail.dispose(),this._ssgiPrefilterMat.dispose(),this._ssgiPrefilterQuad.dispose(),this._ssgiTraceMat.dispose(),this._ssgiTraceQuad.dispose(),this._ssgiBlurMat.dispose(),this._ssgiBlurQuad.dispose(),this._atmoMaterial.dispose(),this._atmoQuad.dispose(),this.bloomPass.dispose(),this.gradeWarpPass.dispose(),this.fxaaPass.dispose(),this._envRT&&this._envRT.dispose(),this._cubeRT.dispose(),this._pmremGen.dispose(),this._skyEnvMesh.geometry.dispose(),this._skyEnvMat.dispose()}}const ju=185e3,nn=new z(0,1,0),qu=new z(0,0,1),je=`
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
`,we=`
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
`,$u=`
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
`,Xu=`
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
`,Qu=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,ll=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,oi=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,cl=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,Ku=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,ul=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,Ju=`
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
`,td=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,ed=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,dl=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,od=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,ad=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,sd=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,nd=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,hl=`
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
`,ml=`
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
`,id=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,rd=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,ld=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,pl=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,cd=`
#include <common>
#include <logdepthbuf_pars_fragment>
${je}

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
`,ud=`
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
`,dd=`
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
`;function Zi(i){let t=0,e=0;for(const c of i)t+=c.attributes.position.count,e+=c.index?c.index.count:c.attributes.position.count;const o=new Float32Array(t*3),a=new Float32Array(t*3),r=new Float32Array(t*2),s=new Uint32Array(e);let n=0,u=0;for(const c of i){const d=c.attributes.position,h=c.attributes.normal,m=c.attributes.uv,p=d.count;if(o.set(d.array,n*3),h&&a.set(h.array,n*3),m&&r.set(m.array,n*2),c.index){const f=c.index.array;for(let v=0;v<f.length;v++)s[u+v]=f[v]+n;u+=f.length}else{for(let f=0;f<p;f++)s[u+f]=n+f;u+=p}n+=p}const l=new te;return l.setAttribute("position",new Tt(o,3)),l.setAttribute("normal",new Tt(a,3)),l.setAttribute("uv",new Tt(r,2)),l.setIndex(new Tt(s,1)),l}function hd(){const o=[];for(let r=0;r<2;r++){const s=r*Math.PI,n=2329,u=new Float32Array(n*3),l=new Float32Array(n*2),c=[];let d=0,h=0;for(let f=0;f<=136;f++){const v=f/136,y=s+v*Math.PI*3.45,S=11500+Math.pow(v,1.32)*98e3,x=(4800+v*27e3)*Math.sin(Math.pow(v,.72)*Math.PI*.92+.14),k=Math.sin(v*8.5+s)*(4200+v*10500);for(let _=0;_<=16;_++){const M=_/16,g=(M-.5)*2,w=S+g*x,C=k+g*4200*Math.cos(v*5.2+s);u[d++]=w*Math.cos(y),u[d++]=w*Math.sin(y),u[d++]=C,l[h++]=v,l[h++]=M}}const m=17;for(let f=0;f<136;f++)for(let v=0;v<16;v++){const y=f*m+v,S=y+1,x=(f+1)*m+v,k=x+1;c.push(y,x,S,S,x,k)}const p=new te;p.setAttribute("position",new Tt(u,3)),p.setAttribute("uv",new Tt(l,2)),p.setIndex(c),p.computeVertexNormals(),o.push(p)}const a=Zi(o);for(const r of o)r.dispose();return a}function md(){const i=new Ua(1,1),t=i.attributes.position;for(let e=0;e<t.count;e++){const o=t.getX(e),a=t.getY(e),r=t.getZ(e),s=Math.atan2(r,o),n=.85+.28*Math.sin(s*3+a*2.4)+.16*Math.cos(s*5-o*3.1);let u=a*.42;a>.15?u=.26+(a-.15)*.18:a<-.1&&(u=a*(.68+.36*Math.abs(Math.sin(o*4.7+r*5.3)))),t.setXYZ(e,o*n,u,r*n)}return i.computeVertexNormals(),i}function pd(i,t,e,o=220){const r=(o+1)*7,s=new Float32Array(r*3),n=new Float32Array(r*2),u=[];let l=0,c=0;for(let m=0;m<=o;m++){const p=m/o,f=p*Math.PI*2,v=Math.sin(f*5)*.55+Math.cos(f*9+.8)*.35+Math.sin(f*14)*.18,y=Math.sin(f*7+.4)*e,S=i+v*e*.45;for(let x=0;x<=6;x++){const k=x/6,_=S+k*t,M=y+(k-.35)*e*(1.2+.5*Math.cos(f*4));s[l++]=_*Math.cos(f),s[l++]=M,s[l++]=_*Math.sin(f),n[c++]=p,n[c++]=k}}const d=7;for(let m=0;m<o;m++)for(let p=0;p<6;p++){const f=m*d+p,v=f+1,y=(m+1)*d+p,S=y+1;u.push(f,y,v,v,y,S)}const h=new te;return h.setAttribute("position",new Tt(s,3)),h.setAttribute("uv",new Tt(n,2)),h.setIndex(u),h.computeVertexNormals(),h}function fl(i,t,e,o=64,a=40){const r=(a+1)*(o+1),s=new Float32Array(r*3),n=new Float32Array(r*2),u=[];let l=0,c=0;for(let m=0;m<=a;m++){const p=m/a,f=(p-.5)*2,v=e+(t-e)*Math.pow(Math.abs(f),1.85),y=p*i;for(let S=0;S<=o;S++){const x=S/o,k=x*Math.PI*2;s[l++]=v*Math.cos(k),s[l++]=y,s[l++]=v*Math.sin(k),n[c++]=x,n[c++]=p}}const d=o+1;for(let m=0;m<a;m++)for(let p=0;p<o;p++){const f=m*d+p,v=f+1,y=(m+1)*d+p,S=y+1;u.push(f,y,v,v,y,S)}const h=new te;return h.setAttribute("position",new Tt(s,3)),h.setAttribute("uv",new Tt(n,2)),h.setIndex(u),h.computeVertexNormals(),h}function ai(i,t,e,o,a=96){const r=(a+1)*2,s=new Float32Array(r*3),n=new Float32Array(r*2),u=[];let l=0,c=0;for(let h=0;h<=a;h++){const m=h/a,p=e+(o-e)*m,f=Math.cos(p),v=Math.sin(p),y=Math.sin(m*Math.PI*5)*t*.35;s[l++]=(i-t+y)*f,s[l++]=Math.sin(m*Math.PI*3)*t*.2,s[l++]=(i-t+y)*v,n[c++]=m,n[c++]=0,s[l++]=(i+t+y)*f,s[l++]=Math.sin(m*Math.PI*3)*t*.2,s[l++]=(i+t+y)*v,n[c++]=m,n[c++]=1}for(let h=0;h<a;h++){const m=h*2,p=m+1,f=m+2,v=m+3;u.push(m,f,p,p,f,v)}const d=new te;return d.setAttribute("position",new Tt(s,3)),d.setAttribute("uv",new Tt(n,2)),d.setIndex(u),d.computeVertexNormals(),d}class fd{constructor(t){this.scene=t,this.group=new Ct,this.group.name="ExoticSkyBodiesGroup",this.scene&&this.scene.add(this.group),this.starType="standard",this.worldType="standard",this.starGroup=null,this.worldGroup=null,this._disposables=[],this._timeUniforms=[],this._sunUniforms=[],this._animables=[],this._sunDir=new z(.5,.4,-.76).normalize(),this._forwardScratch=new z,this._rightScratch=new z,this._upScratch=new z,this._basisMat=new Dt}_track(t){return t&&this._disposables.push(t),t}_makeMat(t){var o,a;const e=new It({toneMapped:!1,...t});return(o=e.uniforms)!=null&&o.uTime&&this._timeUniforms.push(e.uniforms.uTime),(a=e.uniforms)!=null&&a.uSunDir&&this._sunUniforms.push(e.uniforms.uSunDir),this._track(e)}_clear(){for(const t of this._disposables)t&&typeof t.dispose=="function"&&t.dispose();for(this._disposables.length=0,this._timeUniforms.length=0,this._sunUniforms.length=0,this._animables.length=0;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.starGroup=null,this.worldGroup=null}loadSystem(t){var n,u,l,c;this._clear(),this.scene&&!this.group.parent&&this.scene.add(this.group),this.starType=((n=t==null?void 0:t.starConfig)==null?void 0:n.exoticStarType)||"standard",this.worldType=(t==null?void 0:t.exoticWorldType)||"standard";const e=(t==null?void 0:t.seed)||"YG-4092",o=qo(`${e}:exoticSky`),a=Number((t==null?void 0:t.planetRadius)??((u=t==null?void 0:t.terrain)==null?void 0:u.planetRadius)??4600),r=((l=t==null?void 0:t.starConfig)==null?void 0:l.sunColor)??((c=t==null?void 0:t.palette)==null?void 0:c.sunColor)??16768926,s=new ot(r);this.starType!=="standard"&&(this.starGroup=new Ct,this.starGroup.name=`ExoticStar_${this.starType}`,this.group.add(this.starGroup),this._buildExoticStar(this.starType,o)),this.worldType!=="standard"&&(this.worldGroup=new Ct,this.worldGroup.name=`ExoticWorld_${this.worldType}`,this.group.add(this.worldGroup),this._buildExoticWorld(this.worldType,a,s,o))}_buildExoticStar(t,e){switch(t){case"red_giant":this._buildRedGiant();break;case"white_dwarf_nebula":this._buildWhiteDwarfNebula();break;case"pulsar_magnetar":this._buildPulsarMagnetar();break;case"roche_vampire_binary":this._buildRocheVampireBinary();break;case"foil_collapsing_star":this._buildFoilCollapsingStar();break;case"quasar_whitehole":this._buildQuasarWhitehole();break}}_buildRedGiant(){const t=this._track(new ie(38e3,96,64)),e=this._makeMat({name:"ExoticRedGiantCore",uniforms:{uTime:{value:0}},vertexShader:we,fragmentShader:Qu}),o=new xt(t,e);o.frustumCulled=!1,o.renderOrder=3,this.starGroup.add(o);const a=this._track(new ie(56e3,64,48)),r=this._makeMat({name:"ExoticRedGiantCorona",uniforms:{uTime:{value:0},uCoreRatio:{value:38e3/56e3}},vertexShader:we,fragmentShader:ll,transparent:!0,blending:Et,depthWrite:!1,side:ra}),s=new xt(a,r);s.frustumCulled=!1,s.renderOrder=4,this.starGroup.add(s);const n=this._track(new ie(76e3,48,32)),u=this._makeMat({name:"ExoticRedGiantOuterHalo",uniforms:{uTime:{value:0},uCoreRatio:{value:38e3/76e3}},vertexShader:we,fragmentShader:ll,transparent:!0,blending:Et,depthWrite:!1,side:ra}),l=new xt(n,u);l.frustumCulled=!1,l.renderOrder=5,this.starGroup.add(l),this._animables.push(c=>{o.rotation.y=c*.015,s.rotation.y=-c*.01})}_buildWhiteDwarfNebula(){const t=this._track(new ie(4200,48,32)),e=this._makeMat({name:"ExoticWhiteDwarfCore",uniforms:{uTime:{value:0}},vertexShader:we,fragmentShader:oi}),o=new xt(t,e);o.frustumCulled=!1,o.renderOrder=3,this.starGroup.add(o);const a=new Ct;a.rotation.set(.52,.25,-.35),this.starGroup.add(a);const r=[{r:24e3,scale:[1,1.18,.92],colA:[.12,2.25,2.85],colB:[.32,2.75,1.65],op:.95,seed:1.3,tilt:[0,0,0]},{r:34500,scale:[1.14,.9,1.06],colA:[2.55,.28,1.45],colB:[2.85,.92,.35],op:.78,seed:4.7,tilt:[.38,-.25,.2]},{r:46e3,scale:[1.04,1.08,1],colA:[.55,.35,2.45],colB:[.22,1.65,2.65],op:.56,seed:8.9,tilt:[-.28,.42,-.15]}],s=[];for(const n of r){const u=this._track(new ie(n.r,64,48)),l=this._makeMat({name:"ExoticPlanetaryNebulaShell",uniforms:{uTime:{value:0},uColorA:{value:new z(...n.colA)},uColorB:{value:new z(...n.colB)},uOpacity:{value:n.op},uSeed:{value:n.seed}},vertexShader:we,fragmentShader:cl,transparent:!0,blending:Et,depthWrite:!1,side:Rt}),c=new xt(u,l);c.scale.set(...n.scale),c.rotation.set(...n.tilt),c.frustumCulled=!1,c.renderOrder=4,a.add(c),s.push(c)}this._animables.push(n=>{a.rotation.y=.25+n*.012,s[0]&&(s[0].rotation.z=n*.018),s[1]&&(s[1].rotation.z=.2-n*.014)})}_buildPulsarMagnetar(){const t=new Ct;t.rotation.set(.42,0,-.24),this.starGroup.add(t);const e=new Ct;t.add(e);const o=new Ct;o.rotation.set(.55,0,.18),e.add(o);const a=this._track(new ie(3500,48,32)),r=this._makeMat({name:"ExoticPulsarCore",uniforms:{uTime:{value:0}},vertexShader:we,fragmentShader:Ku}),s=new xt(a,r);s.frustumCulled=!1,s.renderOrder=3,o.add(s);const n=14e4,u=this._track(new Ye(12500,950,n,36,16,!0));u.translate(0,n*.5+2800,0);const l=this._makeMat({name:"ExoticPulsarBeam",uniforms:{uTime:{value:0},uColorCore:{value:new z(2.8,4.4,6.2)},uColorEdge:{value:new z(.55,.28,2.8)},uSpeed:{value:14},uStrength:{value:1.4}},vertexShader:we,fragmentShader:ul,transparent:!0,blending:Et,depthWrite:!1,side:Rt}),c=new xt(u,l);c.frustumCulled=!1,c.renderOrder=4,o.add(c);const d=new xt(u,l);d.rotation.x=Math.PI,d.frustumCulled=!1,d.renderOrder=4,o.add(d);const h=[],m=[{rMax:44e3,count:8,tube:290},{rMax:7e4,count:6,tube:360}];for(const y of m)for(let S=0;S<y.count;S++){const x=S/y.count*Math.PI*2+(y.rMax>5e4?.25:0),k=Math.cos(x),_=Math.sin(x),M=[],g=28,w=.24,C=Math.PI-.24;for(let b=0;b<=g;b++){const A=w+(C-w)*(b/g),T=Math.sin(A),F=y.rMax*T*T;M.push(new z(F*T*k,F*Math.cos(A),F*T*_))}const P=new xo(M);h.push(new Es(P,36,y.tube,8,!1))}const p=this._track(Zi(h));for(const y of h)y.dispose();const f=this._makeMat({name:"ExoticPulsarDipoleArcs",uniforms:{uTime:{value:0}},vertexShader:we,fragmentShader:Ju,transparent:!0,blending:Et,depthWrite:!1,side:Rt}),v=new xt(p,f);v.frustumCulled=!1,v.renderOrder=4,o.add(v),this._animables.push(y=>{e.rotation.y=y*2.8})}_buildRocheVampireBinary(){const t=new Ct;t.rotation.set(.44,0,-.14),this.starGroup.add(t);const e=this._track(new ie(24e3,72,48)),o=this._makeMat({name:"ExoticRocheDonorStar",uniforms:{uTime:{value:0}},vertexShader:$u,fragmentShader:td}),a=new xt(e,o);a.position.set(-32e3,0,0),a.frustumCulled=!1,a.renderOrder=3,t.add(a);const r=this._track(new ie(4600,48,32)),s=this._makeMat({name:"ExoticRocheCompanionStar",uniforms:{uTime:{value:0}},vertexShader:we,fragmentShader:oi}),n=new xt(r,s);n.position.set(44e3,0,0),n.frustumCulled=!1,n.renderOrder=3,t.add(n);const u=this._track(new To(5600,29e3,128,6));u.rotateX(-Math.PI/2);const l=this._makeMat({name:"ExoticRocheAccretionDisk",uniforms:{uTime:{value:0},uInnerR:{value:5600},uOuterR:{value:29e3},uColorInner:{value:new z(2.8,4.2,5.8)},uColorMid:{value:new z(.45,1.95,3.6)},uColorOuter:{value:new z(2.5,.78,.22)},uSpinSpeed:{value:2.1},uHotSpotAngle:{value:2.35}},vertexShader:we,fragmentShader:dl,transparent:!0,blending:Et,depthWrite:!1,side:Rt}),c=new xt(u,l);c.position.copy(n.position),c.frustumCulled=!1,c.renderOrder=4,t.add(c);const d=new xo([new z(-9e3,0,0),new z(2500,600,2400),new z(14500,900,8200),new z(23500,400,13e3),new z(32500,0,11500)]),h=this._track(new Es(d,64,1550,14,!1)),m=this._track(new Es(d,64,3400,14,!1)),p=this._makeMat({name:"ExoticRocheL1Stream",uniforms:{uTime:{value:0}},vertexShader:we,fragmentShader:ed,transparent:!0,blending:Et,depthWrite:!1,side:Rt}),f=new xt(h,p);f.frustumCulled=!1,f.renderOrder=4,t.add(f);const v=new xt(m,p);v.frustumCulled=!1,v.renderOrder=5,t.add(v),this._animables.push(y=>{t.rotation.y=Math.sin(y*.08)*.22})}_buildFoilCollapsingStar(){const t=new Ct;t.rotation.set(.36,-.18,.12),this.starGroup.add(t);const e=this._track(new ie(12500,64,48)),o=this._makeMat({name:"ExoticFoilCollapsingCore",uniforms:{uTime:{value:0}},vertexShader:we,fragmentShader:od}),a=new xt(e,o);a.frustumCulled=!1,a.renderOrder=3,t.add(a);const r=this._track(hd()),s=this._makeMat({name:"ExoticVanGoghSpiralSheet",uniforms:{uTime:{value:0}},vertexShader:Xu,fragmentShader:ad,transparent:!0,blending:Et,depthWrite:!1,side:Rt}),n=new xt(r,s);n.frustumCulled=!1,n.renderOrder=4,t.add(n),this._animables.push(u=>{n.rotation.z=u*.035,a.rotation.y=u*.08})}_buildQuasarWhitehole(){const t=new Ct;t.rotation.set(.42,0,-.26),this.starGroup.add(t);const e=this._track(new ie(7600,64,48)),o=this._makeMat({name:"ExoticQuasarCore",uniforms:{uTime:{value:0}},vertexShader:we,fragmentShader:oi}),a=new xt(e,o);a.frustumCulled=!1,a.renderOrder=3,t.add(a);const r=this._track(new ie(16500,48,32)),s=this._makeMat({name:"ExoticQuasarHalo",uniforms:{uTime:{value:0},uColorA:{value:new z(1.6,3.4,4.8)},uColorB:{value:new z(2.8,1.8,4.2)},uOpacity:{value:.9},uSeed:{value:2.1}},vertexShader:we,fragmentShader:cl,transparent:!0,blending:Et,depthWrite:!1,side:Rt}),n=new xt(r,s);n.frustumCulled=!1,n.renderOrder=4,t.add(n);const u=this._track(new To(8400,62e3,144,10));u.rotateX(-Math.PI/2);const l=this._makeMat({name:"ExoticQuasarAccretionDisk",uniforms:{uTime:{value:0},uInnerR:{value:8400},uOuterR:{value:62e3},uColorInner:{value:new z(4.5,3.4,1.35)},uColorMid:{value:new z(3.1,.65,2.25)},uColorOuter:{value:new z(.95,.25,2.65)},uSpinSpeed:{value:2.6},uHotSpotAngle:{value:-10}},vertexShader:we,fragmentShader:dl,transparent:!0,blending:Et,depthWrite:!1,side:Rt}),c=new xt(u,l);c.frustumCulled=!1,c.renderOrder=4,t.add(c);const d=16e4,h=this._track(new Ye(16500,1400,d,36,18,!0));h.translate(0,d*.5+5200,0);const m=this._makeMat({name:"ExoticQuasarPolarJet",uniforms:{uTime:{value:0},uColorCore:{value:new z(3.4,5,6.5)},uColorEdge:{value:new z(1.4,.38,3.2)},uSpeed:{value:16},uStrength:{value:1.55}},vertexShader:we,fragmentShader:ul,transparent:!0,blending:Et,depthWrite:!1,side:Rt}),p=new xt(h,m);p.frustumCulled=!1,p.renderOrder=5,t.add(p);const f=new xt(h,m);f.rotation.x=Math.PI,f.frustumCulled=!1,f.renderOrder=5,t.add(f),this._animables.push(v=>{c.rotation.y=v*.14,p.rotation.y=v*.4,f.rotation.y=-v*.4})}_buildExoticWorld(t,e,o,a){switch(t){case"shattered_roche_planet":this._buildShatteredRochePlanet(e,o,a);break;case"hourglass_twins":this._buildHourglassTwins(e,o);break;case"brittle_blackhole_core":this._buildBrittleBlackholeCore(e,o);break;case"eyeball_planet":this._buildEyeballPlanet(e);break;case"grey_star_void":this._buildGreyStarVoid(a);break}}_buildShatteredRochePlanet(t,e,o){const a=new Ct;a.rotation.set(.38,.25,-.22),this.worldGroup.add(a);const r=220,s=this._track(md()),n=this._makeMat({name:"ExoticRocheCrustIslands",uniforms:{uSunDir:{value:this._sunDir.clone()},uSunColor:{value:e.clone()},uTime:{value:0}},vertexShader:we,fragmentShader:sd}),u=new La(s,n,r);u.frustumCulled=!1,u.renderOrder=2;const l=new N0,c=new z;for(let M=0;M<r;M++){const g=M/r,w=M<145?-.35+g/.66*Math.PI*1.45+(o()-.5)*.18:o()*Math.PI*2,C=t*(1.18+Math.pow(o(),.9)*.77),P=(o()-.5)*t*(.14+.16*(C/t-1.18));l.position.set(Math.cos(w)*C,P,Math.sin(w)*C),c.copy(l.position).normalize(),l.quaternion.setFromUnitVectors(nn,c),l.rotateY(o()*Math.PI*2);const b=t*(.028+Math.pow(o(),1.8)*.068),A=b*(.45+o()*.55);l.scale.set(b,A,b*(.72+o()*.55)),l.updateMatrix(),u.setMatrixAt(M,l.matrix)}u.instanceMatrix.needsUpdate=!0,a.add(u);const d=1400,h=new Float32Array(d*3),m=new Float32Array(d),p=new Float32Array(d);for(let M=0;M<d;M++){const g=o()*Math.PI*2,w=t*(1.16+o()*.82),C=(o()-.5)*t*.24;h[M*3]=Math.cos(g)*w,h[M*3+1]=C,h[M*3+2]=Math.sin(g)*w,m[M]=14+o()*44,p[M]=o()*Math.PI*2}const f=this._track(new te);f.setAttribute("position",new Tt(h,3)),f.setAttribute("aSize",new Tt(m,1)),f.setAttribute("aPhase",new Tt(p,1));const v=this._makeMat({name:"ExoticRocheEmberClouds",uniforms:{uTime:{value:0},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1},uColorA:{value:new z(2.4,.35,.04)},uColorB:{value:new z(4,1.85,.38)}},vertexShader:hl,fragmentShader:ml,transparent:!0,blending:Et,depthWrite:!1}),y=new Ds(f,v);y.frustumCulled=!1,y.renderOrder=3,a.add(y);const S=[ai(t*1.21,t*.042,-.4,Math.PI*1.15),ai(t*1.36,t*.055,.3,Math.PI*1.65),ai(t*1.56,t*.048,-.9,Math.PI*.85)],x=this._track(Zi(S));for(const M of S)M.dispose();const k=this._makeMat({name:"ExoticRocheMagmaHaloArcs",uniforms:{uTime:{value:0}},vertexShader:we,fragmentShader:nd,transparent:!0,blending:Et,depthWrite:!1,side:Rt}),_=new xt(x,k);_.frustumCulled=!1,_.renderOrder=3,a.add(_),this._animables.push(M=>{a.rotation.y=.25+M*.012})}_buildHourglassTwins(t,e){const o=new z(.42,.78,-.46).normalize(),a=t*3.6,r=t*.78,s=o.clone().multiplyScalar(a),n=this._track(new ie(r,72,48)),u=this._makeMat({name:"ExoticHourglassSisterPlanet",uniforms:{uSunDir:{value:this._sunDir.clone()},uSunColor:{value:e.clone()},uTwinAxis:{value:o.clone().negate()},uTime:{value:0}},vertexShader:we,fragmentShader:id}),l=new xt(n,u);l.position.copy(s),l.frustumCulled=!1,l.renderOrder=2,this.worldGroup.add(l);const c=t*.94,h=a-r*.94-c,m=new Ct;m.position.copy(o).multiplyScalar(c),m.quaternion.setFromUnitVectors(nn,o),this.worldGroup.add(m);const p=this._track(fl(h,t*.44,t*.13)),f=this._track(fl(h,t*.22,t*.065)),v=this._makeMat({name:"ExoticHourglassVortexBridge",uniforms:{uTime:{value:0}},vertexShader:we,fragmentShader:rd,transparent:!0,blending:Et,depthWrite:!1,side:Rt}),y=new xt(p,v);y.frustumCulled=!1,y.renderOrder=3,m.add(y);const S=new xt(f,v);S.frustumCulled=!1,S.renderOrder=4,m.add(S);const x=900,k=new Float32Array(x*3),_=new Float32Array(x),M=new Float32Array(x),g=qo("hourglass:bridge");for(let b=0;b<x;b++){const A=g(),T=(A-.5)*2,F=(t*.06+t*.28*Math.pow(Math.abs(T),1.8))*(.3+g()*.7),L=g()*Math.PI*2;k[b*3]=Math.cos(L)*F,k[b*3+1]=A*h,k[b*3+2]=Math.sin(L)*F,_[b]=12+g()*32,M[b]=g()*Math.PI*2}const w=this._track(new te);w.setAttribute("position",new Tt(k,3)),w.setAttribute("aSize",new Tt(_,1)),w.setAttribute("aPhase",new Tt(M,1));const C=this._makeMat({name:"ExoticHourglassSandParticles",uniforms:{uTime:{value:0},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1},uColorA:{value:new z(2.5,1.55,.52)},uColorB:{value:new z(.45,2.4,3.2)}},vertexShader:hl,fragmentShader:ml,transparent:!0,blending:Et,depthWrite:!1}),P=new Ds(w,C);P.frustumCulled=!1,P.renderOrder=4,m.add(P),this._animables.push(b=>{P.rotation.y=b*.28})}_buildBrittleBlackholeCore(t,e){const o=t*2.6,a=t*.24,r=this._track(new ie(a,64,48)),s=this._makeMat({name:"ExoticVolcanicLanternMoon",uniforms:{uSunDir:{value:this._sunDir.clone()},uSunColor:{value:e.clone()},uTime:{value:0}},vertexShader:we,fragmentShader:ld}),n=new xt(r,s);n.frustumCulled=!1,n.renderOrder=2,this.worldGroup.add(n);const u=this._track(new ie(t*1.028,64,48)),l=this._makeMat({name:"ExoticBrittleHorizonRifts",uniforms:{uTime:{value:0},uMode:{value:0}},vertexShader:we,fragmentShader:pl,transparent:!0,blending:Et,depthWrite:!1,side:Rt}),c=new xt(u,l);c.frustumCulled=!1,c.renderOrder=3,this.worldGroup.add(c);const d=this._track(new To(t*1.03,t*1.24,128,2));d.rotateX(-Math.PI/2);const h=this._makeMat({name:"ExoticBrittleLensingRing",uniforms:{uTime:{value:0},uMode:{value:1}},vertexShader:we,fragmentShader:pl,transparent:!0,blending:Et,depthWrite:!1,side:Rt}),m=new xt(d,h);m.rotation.set(.32,0,-.22),m.frustumCulled=!1,m.renderOrder=3,this.worldGroup.add(m);const p=new xt(d,h);p.rotation.set(-.48,.85,.34),p.frustumCulled=!1,p.renderOrder=3,this.worldGroup.add(p),this._animables.push(f=>{const v=.55+f*.032,y=.42+Math.sin(v*1)*.28,S=Math.cos(y);n.position.set(S*Math.sin(v)*o,Math.sin(y)*o,-S*Math.cos(v)*o),n.rotation.y=f*.05,m.rotation.y=f*.04,p.rotation.y=.85-f*.03})}_buildEyeballPlanet(t){const e=new Ct;this.worldGroup.add(e);const o=[{r:t*1.024,h:t*.075,amp:t*.026,idx:0},{r:t*1.034,h:t*.105,amp:t*.034,idx:1}];for(const a of o){const r=this._track(pd(a.r,a.h,a.amp)),s=this._makeMat({name:"ExoticEyeballTerminatorAurora",uniforms:{uTime:{value:0},uLayer:{value:a.idx}},vertexShader:we,fragmentShader:cd,transparent:!0,blending:Et,depthWrite:!1,side:Rt}),n=new xt(r,s);n.frustumCulled=!1,n.renderOrder=3,e.add(n)}this._animables.push(()=>{e.quaternion.setFromUnitVectors(nn,this._sunDir)})}_buildGreyStarVoid(t){const o=new Float32Array(2700),a=new Float32Array(900),r=12e5;for(let c=0;c<900;c++){const d=t()*2-1,h=t()*Math.PI*2,m=Math.sqrt(Math.max(0,1-d*d));o[c*3]=m*Math.cos(h)*r,o[c*3+1]=d*r,o[c*3+2]=m*Math.sin(h)*r,a[c]=1.1+Math.pow(t(),2.6)*1.9}const s=this._track(new te);s.setAttribute("position",new Tt(o,3)),s.setAttribute("aSize",new Tt(a,1));const n={value:1},u=this._makeMat({name:"ExoticGreyStarVoidEnhancer",uniforms:{uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1},uFade:n},vertexShader:ud,fragmentShader:dd,transparent:!0,blending:Et,depthWrite:!1}),l=new Ds(s,u);l.frustumCulled=!1,l.renderOrder=-1,this.worldGroup.add(l),this._animables.push((c,d,h)=>{n.value=.35+.65*d,h&&l.position.copy(h)})}update(t,e,o=1,a=null){const r=(Number(t||0)%3600+3600)%3600,s=Math.max(0,Math.min(1,Number(o??1)));e&&e.lengthSq()>1e-6&&this._sunDir.copy(e).normalize();for(const n of this._timeUniforms)n.value=r;for(const n of this._sunUniforms)n.value.copy(this._sunDir);if(this.starGroup){a?this.starGroup.position.copy(a):this.starGroup.position.set(0,0,0),this.starGroup.position.addScaledVector(this._sunDir,ju),this._forwardScratch.copy(this._sunDir).negate();const n=Math.abs(this._forwardScratch.y)<.94?nn:qu;this._rightScratch.crossVectors(n,this._forwardScratch).normalize(),this._upScratch.crossVectors(this._forwardScratch,this._rightScratch).normalize(),this._basisMat.makeBasis(this._rightScratch,this._upScratch,this._forwardScratch),this.starGroup.quaternion.setFromRotationMatrix(this._basisMat)}for(const n of this._animables)n(r,s,a)}dispose(){this._clear(),this.scene&&this.group&&this.scene.remove(this.group)}}const Yi=512,ji=256,fr=.56,Bc=Math.sin(fr)*.45,Fc=Math.cos(fr),Ec=Math.sin(fr)*.89,vr=Math.hypot(Bc,Fc,Ec),Dc=Bc/vr,Ic=Fc/vr,Lc=Ec/vr,vd=[Dc,Ic,Lc];function vl(i,t,e){let o=0,a=.5,r=1;for(let s=0;s<4;s++){const n=i*r+e*1.37,u=t*r-e*.91,l=Math.sin(n*1.7+Math.cos(u*2.1))*Math.cos(u*1.9-Math.sin(n*1.3));o+=a*(.5+.5*l),r*=2.07,a*=.5}return o}function Nc(i,t){const e=Yi,o=ji,a=new Uint8ClampedArray(e*o*4);let r=0;for(let s=0;s<o;s++){const u=(.5-(s+.5)/o)*Math.PI,l=Math.cos(u),c=Math.sin(u);for(let d=0;d<e;d++){const m=(d+.5)/e*Math.PI*2,p=l*Math.cos(m),f=c,v=l*Math.sin(m),y=p*Dc+f*Ic+v*Lc,S=Math.exp(-y*y*26),x=Math.exp(-y*y*5.2),k=Math.pow(Math.max(0,.5+.5*(p*.72+v*.69)),3.2),_=vl(p*2.4+v*1.9,f*2.7+v*1.3,i),M=vl(p*5.6-f*4.1,v*5.2+p*2.1,t),w=1-Math.exp(-Math.pow((y+(M-.5)*.08)*18,2))*(.48+.35*_),C=S*(.38+.95*_)*w,P=x*Math.max(0,M-.32)*.55,b=Math.min(255,Math.round((2+32*C+58*C*k+26*P)*1)),A=Math.min(255,Math.round((3+38*C+44*C*k+34*P)*1)),T=Math.min(255,Math.round((7+62*C+34*C*k+58*P)*1));a[r++]=b,a[r++]=A,a[r++]=T,a[r++]=255}}return a}typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&(self.onmessage=({data:{seed:i,s1:t,s2:e}})=>{const o=Nc(t,e);self.postMessage({seed:i,pixels:o},[o.buffer])});const Za=6e3,si=15e5,qi=75e3,Ga=102e3,Ys=158e3,gr=`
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
`,gd=`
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
`,yd=`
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
`,ni=`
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
`,bd=`
#include <common>
#include <logdepthbuf_pars_fragment>

${gr}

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
  if (r < ${Ga.toFixed(1)} || r > ${Ys.toFixed(1)}) return 0.0;
  float u = (r - ${Ga.toFixed(1)}) / ${(Ys-Ga).toFixed(1)};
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
`,xd=`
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
`,wd=`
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
  if (r < ${Ga.toFixed(1)} || r > ${Ys.toFixed(1)}) discard;

  float u = (r - ${Ga.toFixed(1)}) / ${(Ys-Ga).toFixed(1)};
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
    shadow = smoothstep(${(qi*.985).toFixed(1)}, ${(qi*1.015).toFixed(1)}, dPerp);
  }

  // Forward scattering when backlit
  vec3 rd = normalize(vWorldPos - cameraPosition);
  float mu = dot(rd, normalize(uSunDir));
  float forwardScatter = pow(max(mu, 0.0), 8.0) * 1.85;

  vec3 baseCol = mix(uRingTintA, uRingTintB, 0.5 + 0.5 * sin(u * 38.0 + 0.7));
  vec3 col = baseCol * uSunColor * ((1.05 + forwardScatter) * shadow + 0.012);

  gl_FragColor = vec4(col, alpha);
}
`,_d=`
#include <common>
#include <logdepthbuf_pars_fragment>

${gr}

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
`,Md=`
#include <common>
#include <logdepthbuf_pars_fragment>

${gr}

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
`;function Gc(i){const t=qo(`${i}:milkyway`);return{s1:t()*10,s2:t()*10,rng:t}}function Sd(i,t){const{rng:e}=Gc(i),[o,a,r]=vd,s=2048,n=1024,u=document.createElement("canvas");u.width=Yi,u.height=ji;const l=u.getContext("2d"),c=new ImageData(t,Yi,ji);l.putImageData(c,0,0);const d=document.createElement("canvas");d.width=s,d.height=n;const h=d.getContext("2d");h.imageSmoothingEnabled=!0,h.drawImage(u,0,0,s,n),h.globalCompositeOperation="lighter";for(let p=0;p<42;p++){const f=e(),v=f*Math.PI*2,y=(e()-.5)*.24,S=Math.cos(v),x=Math.sin(v),k=-(S*o+x*r)/Math.max(.2,a)+y,_=Math.hypot(S,k,x),M=Math.asin(Math.max(-.98,Math.min(.98,k/_))),g=f*s,w=(.5-M/Math.PI)*n,C=50+e()*140,P=h.createRadialGradient(g,w,0,g,w,C),b=e()<.4;P.addColorStop(0,b?"rgba(95, 62, 42, 0.14)":"rgba(42, 78, 128, 0.14)"),P.addColorStop(1,"rgba(0, 0, 0, 0)"),h.fillStyle=P,h.beginPath(),h.arc(g,w,C,0,Math.PI*2),h.fill()}for(let p=0;p<3600;p++){const f=e()*s,v=e()*n,y=e()<.08?1.4:.75,S=.2+e()*.75,x=e();h.fillStyle=x<.25?`rgba(170, 205, 255, ${S})`:x<.8?`rgba(240, 244, 255, ${S})`:`rgba(255, 224, 178, ${S})`,h.fillRect(f,v,y,y)}const m=new G0(d);return m.mapping=W0,m.colorSpace=ur,m.needsUpdate=!0,m}class Cd{constructor(t){if(this.scene=t,this.group=new Ct,this.group.name="SkyBodiesGroup",this.scene.add(this.group),this.milkyWayTexture=null,this._backgroundSeed=null,this._skyCache=new Map,this._skyPending=new Set,this._skyWorker=null,typeof Worker<"u")try{const e=new Worker(new URL(""+new URL("milkyWayWorker-DOrKP6EX.js",import.meta.url).href,import.meta.url),{type:"module"});e.onmessage=({data:{seed:o,pixels:a}})=>{this._skyPending.delete(o),this._storeSky(o,a)},e.onerror=()=>{e.terminate(),this._skyWorker=null,this._skyPending.clear(),this._backgroundSeed&&this.prepareSky(this._backgroundSeed)},this._skyWorker=e}catch{}this.starsMesh=null,this.starUniforms=null,this.gasGiantGroup=null,this.gasGiantMesh=null,this.ringMesh=null,this.gasGiantUniforms=null,this.ringUniforms=null,this.thalassaMesh=null,this.thalassaUniforms=null,this.pellMesh=null,this.pellUniforms=null,this._systemDisposables=[],this._moonMeta={thalassaDist:56e3,thalassaBaseAz:-.62,thalassaEl:.36,pellDist:44e3,pellBaseAz:.42,pellEl:.48},this._invGasMatrix=new Dt,this._invGasRot=new Gn,this._sunLocalScratch=new z,this._camScratch=new z,this.exoticRig=new fd(t)}prepareSky(t){if(this._skyCache.has(t)||this._skyPending.has(t))return;const{s1:e,s2:o}=Gc(t);this._skyWorker?(this._skyPending.add(t),this._skyWorker.postMessage({seed:t,s1:e,s2:o})):this._storeSky(t,Nc(e,o))}_storeSky(t,e){this._skyCache.set(t,e),this._skyCache.size>3&&this._skyCache.delete(this._skyCache.keys().next().value),this._backgroundSeed===t&&this._showSky(t,e)}_showSky(t,e){var a;const o=Sd(t,e);(a=this.milkyWayTexture)==null||a.dispose(),this.scene.background=this.milkyWayTexture=o}_clearSystem(){for(const t of this._systemDisposables)t&&typeof t.dispose=="function"&&t.dispose();for(this._systemDisposables.length=0;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.starsMesh=null,this.starUniforms=null,this.gasGiantGroup=null,this.gasGiantMesh=null,this.ringMesh=null,this.gasGiantUniforms=null,this.ringUniforms=null,this.thalassaMesh=null,this.thalassaUniforms=null,this.pellMesh=null,this.pellUniforms=null,this.exoticRig&&this.exoticRig.dispose()}loadSystem(t){this._clearSystem();const e=(t==null?void 0:t.seed)||"YG-4092",o=qo(`${e}:skyBodies`);this._backgroundSeed=e;const a=this._skyCache.get(e);a?this._showSky(e,a):this.prepareSky(e),this.scene.backgroundIntensity=.56,this._buildSpectralStars(o),this.exoticRig&&this.exoticRig.loadSystem(t)}_buildSpectralStars(t){const e=new Float32Array(Za*3),o=new Float32Array(Za*3),a=new Float32Array(Za),r=new Float32Array(Za),s=.56,n=new z(Math.sin(s)*.45,Math.cos(s),Math.sin(s)*.89).normalize(),u=new z(1,0,0).cross(n).normalize(),l=new z().crossVectors(n,u).normalize(),c=[[.62,.78,1],[.84,.91,1],[.98,.98,.96],[1,.94,.8],[1,.8,.58],[1,.66,.48]],d=new z,h=Math.floor(Za*.35);for(let f=0;f<Za;f++){if(f<h){const S=t()*Math.PI*2,x=(t()+t()-1)*.16;d.copy(u).multiplyScalar(Math.cos(S)).addScaledVector(l,Math.sin(S)).addScaledVector(n,x).normalize()}else{const S=t()*2-1,x=t()*Math.PI*2,k=Math.sqrt(Math.max(0,1-S*S));d.set(k*Math.cos(x),S,k*Math.sin(x))}e[f*3]=d.x*si,e[f*3+1]=d.y*si,e[f*3+2]=d.z*si;const v=c[Math.floor(t()*c.length)],y=.55+Math.pow(t(),2.2)*.85;o[f*3]=v[0]*y,o[f*3+1]=v[1]*y,o[f*3+2]=v[2]*y,a[f]=1.4+Math.pow(t(),3)*3.4,r[f]=t()*Math.PI*2}const m=new te;m.setAttribute("position",new Tt(e,3)),m.setAttribute("aColor",new Tt(o,3)),m.setAttribute("aSize",new Tt(a,1)),m.setAttribute("aPhase",new Tt(r,1)),this.starUniforms={uTime:{value:0},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1},uFade:{value:1}};const p=new It({name:"SpectralStarsMaterial",uniforms:this.starUniforms,vertexShader:gd,fragmentShader:yd,blending:Et,depthTest:!0,depthWrite:!1,transparent:!0,toneMapped:!1});this.starsMesh=new Ds(m,p),this.starsMesh.name="SpectralStars6000",this.starsMesh.frustumCulled=!1,this.starsMesh.renderOrder=-1,this.group.add(this.starsMesh),this._systemDisposables.push(m,p)}_buildGasGiant(t,e){var k,_,M;const o=(t==null?void 0:t.worldType)==="ringworld_interior",a=o?36:26+e()*8,r=o?24:22+e()*6,s=235e3+e()*14e3,n=a*Math.PI/180,u=r*Math.PI/180,l=Math.cos(u);this.gasGiantGroup=new Ct,this.gasGiantGroup.name="TethysGasGiantGroup",this.gasGiantGroup.position.set(l*Math.sin(n)*s,Math.sin(u)*s,-l*Math.cos(n)*s),this.gasGiantGroup.rotation.set(.34+(e()-.5)*.22,(e()-.5)*.8,-.38+(e()-.5)*.24),this.group.add(this.gasGiantGroup);const c=((k=t==null?void 0:t.starConfig)==null?void 0:k.sunColor)??((_=t==null?void 0:t.palette)==null?void 0:_.sunColor)??16768926,d=new ot(c),h=new ot(((M=t==null?void 0:t.palette)==null?void 0:M.emissiveAccent)??3732223),m=new ot(14067060).lerp(h,.1),p=new ot(16445660),f=new ot(9403502).lerp(h,.12);this.gasGiantUniforms={uSunDir:{value:new z(.5,.4,-.76).normalize()},uSunDirLocal:{value:new z(.5,.4,-.76).normalize()},uSunColor:{value:d},uTime:{value:0},uBandTintA:{value:m},uBandTintB:{value:p},uBandTintC:{value:f},uStormCenter:{value:new ao((e()-.5)*1.4,-.36+(e()-.5)*.2)}};const v=new ie(qi,96,64),y=new It({name:"TethysGasGiantMaterial",uniforms:this.gasGiantUniforms,vertexShader:ni,fragmentShader:bd,toneMapped:!1});this.gasGiantMesh=new xt(v,y),this.gasGiantMesh.renderOrder=1,this.gasGiantGroup.add(this.gasGiantMesh);const S=new To(Ga,Ys,180,2);S.rotateX(-Math.PI/2),this.ringUniforms={uSunDir:{value:new z(.5,.4,-.76).normalize()},uSunDirLocal:{value:new z(.5,.4,-.76).normalize()},uSunColor:{value:d},uRingTintA:{value:new ot(13218970).lerp(h,.08)},uRingTintB:{value:new ot(15918286)}};const x=new It({name:"TethysPlanetaryRingsMaterial",uniforms:this.ringUniforms,vertexShader:xd,fragmentShader:wd,side:Rt,transparent:!0,depthWrite:!1,toneMapped:!1});this.ringMesh=new xt(S,x),this.ringMesh.renderOrder=2,this.gasGiantGroup.add(this.ringMesh),this._systemDisposables.push(v,y,S,x)}_buildCompanionMoons(t,e){var m,p,f;const o=(t==null?void 0:t.worldType)==="ringworld_interior",a=((m=t==null?void 0:t.starConfig)==null?void 0:m.sunColor)??((p=t==null?void 0:t.palette)==null?void 0:p.sunColor)??16768926,r=new ot(a),s=new ot(((f=t==null?void 0:t.palette)==null?void 0:f.emissiveAccent)??3732223);this._moonMeta.thalassaDist=o?78e3:54e3+e()*12e3,this._moonMeta.thalassaBaseAz=o?1.15:-.58+(e()-.5)*.25,this._moonMeta.thalassaEl=o?.34:.36+e()*.14,this._moonMeta.pellDist=o?64e3:42e3+e()*1e4,this._moonMeta.pellBaseAz=o?-1.08:.42+(e()-.5)*.25,this._moonMeta.pellEl=o?.42:.48+e()*.14;const n=3200+e()*750,u=new ie(n,64,48);this.thalassaUniforms={uSunDir:{value:new z(.5,.4,-.76).normalize()},uSunColor:{value:r},uTime:{value:0},uOceanColor:{value:new ot(735846).lerp(s,.12)},uLandColor:{value:new ot(5010266).lerp(s,.1)}};const l=new It({name:"ThalassaOceanMoonMaterial",uniforms:this.thalassaUniforms,vertexShader:ni,fragmentShader:_d,toneMapped:!1});this.thalassaMesh=new xt(u,l),this.thalassaMesh.name="MoonThalassa",this.group.add(this.thalassaMesh);const c=2200+e()*600,d=new ie(c,64,48);this.pellUniforms={uSunDir:{value:new z(.5,.4,-.76).normalize()},uSunColor:{value:r},uRegolithColor:{value:new ot(9212572).lerp(s,.08)}};const h=new It({name:"PellCrateredMoonMaterial",uniforms:this.pellUniforms,vertexShader:ni,fragmentShader:Md,toneMapped:!1});this.pellMesh=new xt(d,h),this.pellMesh.name="MoonPell",this.group.add(this.pellMesh),this._systemDisposables.push(u,l,d,h)}update(t,e,o=1,a=null){const r=(Number(t||0)%3600+3600)%3600,s=Math.max(0,Math.min(1,Number(o??1)));this.scene.backgroundIntensity=.56*s,this.starsMesh&&this.starUniforms&&(this.starUniforms.uTime.value=r,this.starUniforms.uFade.value=s,a&&this.starsMesh.position.copy(a)),this.exoticRig&&this.exoticRig.update(r,e,s,a)}dispose(){var t,e;this._clearSystem(),(t=this._skyWorker)==null||t.terminate(),this._skyWorker=null,this._skyCache.clear(),this._skyPending.clear(),this._backgroundSeed=null,this.scene.background===this.milkyWayTexture&&(this.scene.background=null),(e=this.milkyWayTexture)==null||e.dispose(),this.milkyWayTexture=null,this.scene&&this.group&&this.scene.remove(this.group)}}const yr=28,br=36,ks=64,Wc=4;function Oc(i){const t=String(i??"SILO-5050");let e=2166136261;for(let o=0;o<t.length;o++)e^=t.charCodeAt(o),e=Math.imul(e,16777619)>>>0;return e>>>0}function kd(i){let t=i>>>0||135792468;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Ls(i,t,e){return i<t?t:i>e?e:i}function vo(i,t,e){const o=Ls((e-i)/Math.max(t-i,1e-6),0,1);return o*o*(3-2*o)}function fa(i,t,e){const o=Math.hypot(i,t,e)||1;return[i/o,t/o,e/o]}function Uc(i=0){const t=kd(i>>>0^1369950691),e=[],o=[{dir:fa(-.04,.996,.08),angR:.135,tier:0},{dir:fa(.22,.955,-.19),angR:.125,tier:0},{dir:fa(-.24,.94,.22),angR:.115,tier:0},{dir:fa(.56,.54,-.63),angR:.152,tier:0},{dir:fa(-.48,.62,-.62),angR:.132,tier:0},{dir:fa(.74,-.26,.62),angR:.144,tier:0}];for(let l=0;l<o.length;l++){const c=o[l];e.push({index:l,ux:c.dir[0],uy:c.dir[1],uz:c.dir[2],angR:c.angR,tier:c.tier,rotPhase:(l*1.913+t()*.4)%(Math.PI*2)})}const a=yr-e.length,r=Math.PI*(3-Math.sqrt(5));for(let l=0;l<a;l++){const d=1-2*((l+.5)/a),h=Math.sqrt(Math.max(0,1-d*d)),m=l*r+(t()-.5)*.45;let[p,f,v]=fa(Math.cos(m)*h+(t()-.5)*.16,d+(t()-.5)*.14,Math.sin(m)*h+(t()-.5)*.16);for(let k=0;k<e.length;k++){const _=e[k];p*_.ux+f*_.uy+v*_.uz>.945&&([p,f,v]=fa(p+(p-_.ux)*.55,f+(f-_.uy)*.55,v+(v-_.uz)*.55))}const y=t(),S=y<.22?0:y<.58?1:2,x=S===0?.118+t()*.036:S===1?.068+t()*.032:.036+t()*.022;e.push({index:e.length,ux:p,uy:f,uz:v,angR:x,tier:S,rotPhase:t()*Math.PI*2})}const s=[],n=new Set;for(let l=0;l<e.length;l++){const c=e[l],d=[];for(let m=0;m<e.length;m++){if(l===m)continue;const p=e[m],f=Ls(c.ux*p.ux+c.uy*p.uy+c.uz*p.uz,-1,1),v=Math.acos(f);v>.16&&v<1.18&&d.push({j:m,ang:v})}d.sort((m,p)=>m.ang-p.ang);const h=Math.min(3,d.length);for(let m=0;m<h;m++){const p=d[m].j,f=Math.min(l,p),v=Math.max(l,p),y=`${f}_${v}`;n.has(y)||(n.add(y),s.push({i:f,j:v,ang:d[m].ang}))}}s.sort((l,c)=>{const d=l.i<5?-.35:0,h=c.i<5?-.35:0;return l.ang+d-(c.ang+h)});const u=[];for(let l=0;l<s.length&&u.length<br;l++){const c=s[l],d=e[c.i],h=e[c.j],m=d.uy*h.uz-d.uz*h.uy,p=d.uz*h.ux-d.ux*h.uz,f=d.ux*h.uy-d.uy*h.ux,v=Math.hypot(m,p,f);if(v<1e-4)continue;const y=m/v,S=p/v,x=f/v,k=l<14?.0024:.0017;u.push({ax:d.ux,ay:d.uy,az:d.uz,bx:h.ux,by:h.uy,bz:h.uz,nx:y,ny:S,nz:x,ra:d.angR*.24,rb:h.angR*.24,widthRad:k})}return{seedInt:i>>>0,hubs:e,segments:u}}function Pd(i){const t=new Float32Array(ks*Wc*4),{hubs:e,segments:o}=i;for(let n=0;n<Math.min(yr,e.length);n++){const u=e[n],l=n*4;t[l]=u.ux,t[l+1]=u.uy,t[l+2]=u.uz,t[l+3]=u.angR}const a=ks*4,r=ks*2*4,s=ks*3*4;for(let n=0;n<Math.min(br,o.length);n++){const u=o[n],l=n*4;t[a+l]=u.ax,t[a+l+1]=u.ay,t[a+l+2]=u.az,t[a+l+3]=u.ra,t[r+l]=u.bx,t[r+l+1]=u.by,t[r+l+2]=u.bz,t[r+l+3]=u.rb,t[s+l]=u.nx,t[s+l+1]=u.ny,t[s+l+2]=u.nz,t[s+l+3]=u.widthRad}return t}function Ad(i,t,e,o){if(!o)return{chasmWall:0,blueCore:0,depthMeters:0};let a=0,r=0;const{hubs:s,segments:n}=o;for(let l=0;l<s.length;l++){const c=s[l],d=i*c.ux+t*c.uy+e*c.uz,h=c.angR*1.12;if(1-d>.55*h*h)continue;const p=Math.acos(Ls(d,-1,1))/c.angR;if(p>1.08)continue;const f=Math.abs(c.uy)<.9?0:1,v=Math.abs(c.uy)<.9?1:0,y=0;let S=v*c.uz-y*c.uy,x=y*c.ux-f*c.uz,k=f*c.uy-v*c.ux;const _=Math.hypot(S,x,k)||1;S/=_,x/=_,k/=_;const M=c.uy*k-c.uz*x,g=c.uz*S-c.ux*k,w=c.ux*x-c.uy*S,C=i-c.ux*d,P=t-c.uy*d,b=e-c.uz*d,A=Math.atan2(C*M+P*g+b*w,C*S+P*x+b*k)+c.rotPhase,T=1-vo(.095,.145,p),F=1-vo(.045,.095,p),L=c.tier===0?.032:c.tier===1?.038:.048,D=1-vo(L*.55,L*1.35,Math.abs(p-.3)),E=1-vo(L*.45,L*1.15,Math.abs(p-.52)),R=vo(-.35,.05,Math.sin(A*3+l%5*1.1)),O=(1-vo(L*.55,L*1.35,Math.abs(p-.74)))*R,W=vo(-.15,.25,Math.cos(A*2-l%3*1.4)),G=(1-vo(L*.5,L*1.25,Math.abs(p-.96)))*W,N=vo(.16,.22,p)*(1-vo(.72,.78,p))*(1-vo(.015,.038,Math.abs(Math.sin(A*4))*Math.max(p,.2))),Z=Math.max(T,D,E,O,G,N*.85),U=Math.max(F,D*.88,E*.72,O*.82,G*.65,N*.65);Z>a&&(a=Z),U>r&&(r=U)}for(let l=0;l<n.length;l++){const c=n[l],d=Math.abs(i*c.nx+t*c.ny+e*c.nz),h=c.widthRad*2.1;if(d>h)continue;const m=c.ay*e-c.az*t,p=c.az*i-c.ax*e,f=c.ax*t-c.ay*i,v=m*c.nx+p*c.ny+f*c.nz,y=t*c.bz-e*c.by,S=e*c.bx-i*c.bz,x=i*c.by-t*c.bx,k=y*c.nx+S*c.ny+x*c.nz;if(v<0||k<0)continue;const _=Math.acos(Ls(i*c.ax+t*c.ay+e*c.az,-1,1)),M=Math.acos(Ls(i*c.bx+t*c.by+e*c.bz,-1,1));if(_<c.ra||M<c.rb)continue;const g=1-vo(c.widthRad*.75,h,d),w=1-vo(c.widthRad*.25,c.widthRad*.85,d);g>a&&(a=g),w>r&&(r=w)}const u=-(a*44+r*26);return{chasmWall:a,blueCore:r,depthMeters:u}}const Hc=`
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

  for (int i = 0; i < ${yr}; i++) {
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

  for (int s = 0; s < ${br}; s++) {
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
`,Ns=512,Td={grass_moss:11,sand_regolith:23,cliff_rock:37,snow_ice:53,cyber_crust:71};function rn(i,t,e){let o=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041)|0;return o=Math.imul(o^o>>>13,1274126177),o^=o>>>16,(o>>>0)/4294967296}function gl(i){return i*i*i*(i*(i*6-15)+10)}function ts(i,t,e,o){const a=i*e,r=t*e,s=Math.floor(a),n=Math.floor(r),u=gl(a-s),l=gl(r-n),c=e-1,d=s&c,h=s+1&c,m=n&c,p=n+1&c,f=rn(d,m,o),v=rn(h,m,o),y=rn(d,p,o),S=rn(h,p,o),x=f+(v-f)*u,k=y+(S-y)*u;return x+(k-x)*l}function Oo(i,t,e,o,a,r=2,s=.5){let n=0,u=.5,l=0,c=e;for(let d=0;d<o;d++)n+=u*ts(i,t,c,a+d*97),l+=u,c*=r,u*=s;return n/l}function sa(i){return i<0?0:i>1?1:i}function ln(i,t,e){const o=sa((e-i)/(t-i));return o*o*(3-2*o)}function Vc(i,t=Ns){const e=Td[i],o=new Float32Array(t*t),a=new Uint8Array(t*t*4),r=new Uint8Array(t*t*4),s=new Float32Array(t*t);let n=2.6;for(let l=0;l<t;l++){const c=l/t;for(let d=0;d<t;d++){const h=d/t,m=l*t+d,p=m*4;let f=.5,v=.5,y=.5,S=.5,x=.8;if(i==="grass_moss"){const k=Oo(h,c,8,4,101+e),_=Oo(h,c,16,3,307+e),M=ts(h,c,128,509+e);f=k*.64+_*.24+M*.12;const g=ln(.22,.8,f);v=.72+g*.23+(M-.5)*.07,y=.78+g*.18+(_-.5)*.06,S=.76+g*.12,x=.84+(1-g)*.1,n=.92}else if(i==="sand_regolith"){const k=Oo(h,c,8,3,211+e)*.24,_=(h*8+c*3+k*4)*Math.PI*2,M=Math.pow(.5+.5*Math.sin(_),1.35),g=Oo(h,c,8,4,419+e),w=ts(h,c,128,613+e);f=M*.24+g*.62+w*.14;const C=ln(.35,.85,f);v=.76+C*.24+(w-.5)*.07,y=.72+C*.22+(w-.5)*.06,S=.66+C*.18+(w-.5)*.05,x=.66+(1-C)*.22,n=.85}else if(i==="cliff_rock"){const k=c+(Oo(h,c,8,3,701+e)-.5)*.14,_=.5+.5*Math.sin(k*Math.PI*16),M=Math.abs(Oo(h,c,16,4,823+e)-.5)*2,g=ln(.06,.28,M),w=ts(h,c,128,941+e);f=(_*.35+g*.45+w*.2)*(.45+.55*g);const C=.54+_*.24+g*.26+(w-.5)*.1;v=C*1.03,y=C*.99,S=C*.95,x=.64+(1-_)*.18+(1-g)*.12,n=3.8}else if(i==="snow_ice"){const k=Oo(h,c*2,8,4,1103+e),_=Math.pow(Oo(h,c,16,3,1217+e),1.4),M=ts(h,c,128,1301+e);f=k*.55+_*.35+M*.1;const g=ln(.45,.92,f);v=.8+g*.18,y=.84+g*.16,S=.88+g*.12,x=.28+(1-g)*.3,n=1.6}else{const k=Oo(h,c,8,4,1511+e),_=Oo(h,c*2,16,3,1609+e),M=ts(h,c,128,1701+e),g=.5+.5*Math.sin((h*12+(k-.5)*.4)*Math.PI*2);f=k*.45+_*.35+g*.12+M*.08;const w=.52+k*.28+_*.14+(M-.5)*.06;v=w*.92,y=w*.98,S=w*1.06,x=.32+(1-_)*.24+(1-g)*.1,n=1.45}o[m]=f,s[m]=sa(x),a[p]=Math.round(sa(v)*255),a[p+1]=Math.round(sa(y)*255),a[p+2]=Math.round(sa(S)*255),a[p+3]=Math.round(sa(f)*255)}}const u=t-1;for(let l=0;l<t;l++){const c=l-1&u,d=l+1&u;for(let h=0;h<t;h++){const m=h-1&u,p=h+1&u,f=l*t+h,v=f*4,y=o[l*t+m],S=o[l*t+p],x=o[c*t+h],k=o[d*t+h],_=o[f];let M=(y-S)*n,g=(x-k)*n;const C=1/Math.hypot(M,g,1);M*=C,g*=C;const P=.25*(y+S+x+k),b=sa(.84+(_-P)*2.2);r[v]=Math.round(sa(M*.5+.5)*255),r[v+1]=Math.round(sa(g*.5+.5)*255),r[v+2]=Math.round(s[f]*255),r[v+3]=Math.round(b*255)}}return{albedo:a,normalRough:r}}function Zc(i){const t=Uc(Oc(i)),e=Pd(t),o=new ms(e,ks,Wc,ko,H0);return o.minFilter=os,o.magFilter=os,o.wrapS=kn,o.wrapT=kn,o.generateMipmaps=!1,o.needsUpdate=!0,o}function zd(i,t){const e=typeof document<"u"&&document.documentElement.classList.contains("is-mobile"),o=new ms(i,t,t,ko,Cn);return o.wrapS=rs,o.wrapT=rs,o.colorSpace=V0,o.generateMipmaps=!0,o.minFilter=Z0,o.magFilter=He,o.anisotropy=e?1:4,o.needsUpdate=!0,o}const hs={};let Mn=!1;function $i(i,t,e){const o=hs[i]??(hs[i]={});for(const a of["albedo","normalRough"]){const r=o[a];r?(r.dispose(),r.image={data:t[a],width:e,height:e},r.needsUpdate=!0):o[a]=zd(t[a],e)}}function Rd(){if(!(Mn||typeof Worker>"u"))try{const i=new Worker(new URL(""+new URL("terrainTextureWorker-B3a9rrQ1.js",import.meta.url).href,import.meta.url),{type:"module"});Mn=!0,i.onmessage=({data:t})=>$i(t.kind,t,Ns),i.onerror=()=>{i.terminate(),Mn=!1;for(const[t,e]of Object.entries(hs))e.albedo.image.width<Ns&&$i(t,Vc(t),Ns)}}catch{}}function _e(i){if(!hs[i]){const t=Mn?64:Ns;$i(i,Vc(i,t),t)}return hs[i]}function Bd(i){switch((i==null?void 0:i.biome)||"mirror_salt_flat"){case"verdant_hills":return[_e("grass_moss"),_e("grass_moss"),_e("cliff_rock"),_e("cliff_rock")];case"ringworld_interior":case"methane_archipelago":case"floating_karst":return[_e("grass_moss"),_e("sand_regolith"),_e("cliff_rock"),_e("snow_ice")];case"crystal_tundra":return[_e("snow_ice"),_e("sand_regolith"),_e("cliff_rock"),_e("snow_ice")];case"blame_megacity_crust":return[_e("cyber_crust"),_e("cliff_rock"),_e("cyber_crust"),_e("cliff_rock")];case"basalt_pillars":case"crimson_caldera":return[_e("sand_regolith"),_e("cliff_rock"),_e("cliff_rock"),_e("snow_ice")];case"mirror_salt_flat":case"obsidian_dunes":default:return[_e("sand_regolith"),_e("grass_moss"),_e("cliff_rock"),_e("snow_ice")]}}function oa(i,t){return i instanceof ot?i.clone():typeof i=="number"||typeof i=="string"?new ot(i):new ot(t)}const yl=`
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
`;function Fd(i){const t=new Map;return i.forEach((e,o)=>{t.has(e)||t.set(e,[]),t.get(e).push(o)}),Array.from(t.values(),e=>{const o=e[0],a=e.map(s=>"W."+"xyzw"[s]),r=e.map((s,n)=>"uTint"+s+" * "+a[n]).join(" + ");return`
      float w${o} = ${a.join(" + ")};
      if (w${o} > 0.01) {
        vec3 a, n; float r, ao;
        evalDualScaleLayer(uAlb${o}, uNR${o}, vTexCoord, dPdx, dPdy, triW, Nw, detailMix, microFade, a, n, r, ao);
        blendAlb += a * (${r});
        blendNorm += n * w${o};
        blendRough += r * w${o};
        blendAo += ao * w${o};
      }
    `}).join(`
`)}function Ed(i){const t=(i==null?void 0:i.palette)||{},e=(i==null?void 0:i.farPalette)||{},o=(i==null?void 0:i.terrain)||{},a=(i==null?void 0:i.worldType)||"natural",r=(i==null?void 0:i.biome)||"mirror_salt_flat",s=Bd(i),n=Number((i==null?void 0:i.planetRadius)??(a==="ringworld_interior"?26e3:2e4)),u=a==="ringworld_interior",l=a==="blame_megacity_crust"||r==="blame_megacity_crust",c=r==="mirror_salt_flat",d=oa(t.groundLow,3820095),h=oa(t.groundMid,7760981),m=oa(t.groundHigh,6052707),p=oa(e.peak??t.groundAccent,14214898),f=r==="verdant_hills";f&&(d.lerp(new ot(8689235),.27),h.lerp(new ot(9151331),.18));const v=oa(e.low,d).lerp(new ot(t.groundLow??3820095),.35),y=oa(e.mid,h),S=oa(e.high,m),x=oa(e.peak,p),k=l?Zc(i==null?void 0:i.seed):null,_={uCamLocal:{value:new z(0,n+6800,0)},uOrbit:{value:new ao},uPad:{value:new Sa(0,0,0,0)},uVerdant:{value:f?1:0},uTime:{value:0},uPlanetRadius:{value:n},uWaterLevel:{value:Number(o.waterLevel??0)},uHasWater:{value:o.hasWater?1:0},uIsRingworld:{value:u?1:0},uIsBlameCrust:{value:l?1:0},uIsSaltFlat:{value:c?1:0},uGlyphTex:{value:k||s[0].albedo},uAlb0:{value:s[0].albedo},uAlb1:{value:s[1].albedo},uAlb2:{value:s[2].albedo},uAlb3:{value:s[3].albedo},uNR0:{value:s[0].normalRough},uNR1:{value:s[1].normalRough},uNR2:{value:s[2].normalRough},uNR3:{value:s[3].normalRough},uTint0:{value:d},uTint1:{value:h},uTint2:{value:m},uTint3:{value:p},uFarLow:{value:v},uFarMid:{value:y},uFarHigh:{value:S},uFarPeak:{value:x},uEmissiveAccent:{value:oa(t.emissiveAccent,2402559)},uSunDir:{value:new z(.4,.5,-.7).normalize()},uRingShadowInvMat:{value:new Dt},uRingShadowParams:{value:new Sa(0,0,0,0)}},M=new Ia({color:16777215,roughness:l?.56:.85,metalness:l?.68:.04,envMapIntensity:l?1.15:.85}),g=s.map(C=>s.indexOf(C)).join("");M.customProgramCacheKey=()=>"spherical-terrain-pbr-v4-"+g,M.onBeforeCompile=C=>{Object.assign(C.uniforms,_),C.vertexShader=C.vertexShader.replace("#include <common>",`
        #include <common>
        ${yl}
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

        ${Hc}
        ${pr}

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
          ${Fd(s)}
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
        `)};const w=new O0({depthPacking:U0});return w.onBeforeCompile=C=>{for(const P of["uCamLocal","uOrbit","uPad","uPlanetRadius","uWaterLevel"])C.uniforms[P]=_[P];C.vertexShader=C.vertexShader.replace("#include <common>",`
        #include <common>
        ${yl}
        `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float tMorphT, relief;
        transformed += terrainOffset(tMorphT, relief);
        `)},M.userData.customDepthMaterial=w,M.addEventListener("dispose",()=>{w.dispose(),k==null||k.dispose()}),M.userData.uniforms=_,M.userData.updateUniforms=(C,P=0,b=null,A=null,T=null)=>{C&&_.uCamLocal.value.copy(C),_.uTime.value=P,b&&_.uSunDir.value.copy(b).normalize(),A&&_.uRingShadowInvMat.value.copy(A),T&&_.uRingShadowParams.value.copy(T)},M}const ii=9e5,ri=["YG","TX","KX","ZY","LX","QM","CX","BH","SY","JW"];function Dd(){const t=new Uint8Array(16384);for(let o=0;o<64;o++)for(let a=0;a<64;a++){const r=(a+.5)/64*2-1,s=(o+.5)/64*2-1,n=r*r+s*s,u=Math.exp(-n*42)*1.15,l=Math.exp(-n*7.5)*.34,c=Math.exp(-Math.abs(s)*28)*Math.exp(-Math.abs(r)*3.8)*.28,d=Math.exp(-Math.abs(r)*28)*Math.exp(-Math.abs(s)*3.8)*.28,h=Math.max(0,1-Math.sqrt(n)),m=Math.min(1,(u+l+c+d)*h),p=(o*64+a)*4;t[p]=255,t[p+1]=255,t[p+2]=255,t[p+3]=Math.round(m*255)}const e=new ms(t,64,64,ko);return e.minFilter=He,e.magFilter=He,e.needsUpdate=!0,e}const Id=`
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
`,Ld=`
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

${Hc}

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
`,Nd=`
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
`,Gd=`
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
`;function bl(i,t,e){return`${i},${t},${e}`}function cn(i,t,e,o,a){const r=ri[Math.floor(i()*ri.length)%ri.length],s=1e3+Math.floor(i()*9e3),n=Math.abs((t*73+e*31+o*17+a)%97);return`${r}-${s}${n<10,""}`}function xl(i,t=.16){const e=i()*Math.PI*2,o=(i()*2-1)*t,a=Math.sqrt(Math.max(.01,1-o*o));return[a*Math.cos(e),o,a*Math.sin(e)]}function Wd(i,t,e){const o=i()*Math.PI*2,a=new z(Math.cos(o),(i()-.5)*.04,Math.sin(o));return a.applyEuler(new po(t||0,0,e||0)),a.normalize(),[a.x,a.y,a.z]}class Od{constructor(t,e="YG-4092"){this.scene=t,this.group=new Ct,this.group.name="InfiniteUniverseProxies",this.scene.add(this.group),this.galaxySalt="TAISHU-GALAXY-V1",this.sectorCache=new Map,this.proxyMap=new Map,this.activeBody=null,this.universeOrigin=[0,0,0],this.anchoredHomeSectorKey=null,this.anchoredHomeSeed=null,this._pendingHome=null,this._sharedSphereGeo=new ie(1,48,32),this._sharedMegaTorusGeo=new Is(1,.045,8,48),this._sharedBeaconTex=Dd(),this._scratchVecA=new z,this._scratchVecB=new z,this._scratchSun=new z(.5,.4,-.76).normalize(),this._scratchSunColor=new ot(16774370),this.warpToSeed(e)}prepareWarp(t){var o;const e=String(t||"YG-4092").trim()||"YG-4092";if(((o=this._pendingHome)==null?void 0:o.seed)!==e){const[a,r,s]=Na(`home:${e}`),n=a%2001-1e3,u=r%2001-1e3,l=s%2001-1e3;this._pendingHome={seed:e,sector:this._generateSector(n,u,l,e)}}return this._pendingHome.sector.bodies[0].spec}warpToSeed(t){this.prepareWarp(t);const{seed:e,sector:o}=this._pendingHome;this._pendingHome=null,this._clearAllProxies(),this.sectorCache.clear(),this.anchoredHomeSectorKey=o.key,this.anchoredHomeSeed=e,this.sectorCache.set(o.key,o);const a=o.bodies[0];return this.activeBody=a,this.universeOrigin=[a.universePos[0],a.universePos[1],a.universePos[2]],this._syncNeighborhoodProxies(),a}_getOrCreateSector(t,e,o){const a=bl(t,e,o),r=this.sectorCache.get(a);if(r)return r;const s=a===this.anchoredHomeSectorKey?this.anchoredHomeSeed:null,n=this._generateSector(t,e,o,s);return this.sectorCache.set(a,n),this._trimSectorCache(),n}_generateSector(t,e,o,a){var y,S;const r=bl(t,e,o),s=a?`sector:anchored:${a}`:`sector:${this.galaxySalt}:${t}:${e}:${o}`,n=qo(s),u=n();let l="solitary";u<.36?l="solitary":u<.72?l="planet_moon":u<.88?l="multi_planet":l="ringed_system";const c=t*ii,d=e*ii,h=o*ii,m=[],p=(x,k,_,M={})=>{const g=Vi(x,{lat:0,lon:0},{role:_,sectorArchetype:l,...M}),w=c+k[0],C=d+k[1],P=h+k[2],A={id:`${r}#${m.length}:${g.seed}`,sector:{sx:t,sy:e,sz:o},sectorArchetype:l,role:_,seed:g.seed,spec:g,universePos:[w,C,P],scenePos:new z};return m.push(A),A},f=[(n()-.5)*9e4,(n()-.5)*24e3,(n()-.5)*9e4],v=a||cn(n,t,e,o,0);if(l==="solitary")p(v,f,"primary",{forceNoRing:!0});else if(l==="planet_moon"){const x=p(v,f,"primary",{forceNoRing:!0}),k=xl(n,.18),_=115e3+n()*7e4,M=[f[0]+k[0]*_,f[1]+k[1]*_,f[2]+k[2]*_],g=Math.max(1650,Math.round(x.spec.planetRadius*.44)),w=Math.round(Math.min(g,1650+n()*650));p(cn(n,t,e,o,1),M,"moon",{forceNoRing:!0,radiusOverride:w})}else if(l==="multi_planet"){p(v,f,"primary",{forceNoRing:!0});const x=1+(n()<.48?1:0);for(let k=0;k<x;k++){let _=null;for(let M=0;M<28;M++){const g=xl(n,.14),w=34e4+n()*32e4,C=[f[0]+g[0]*w,f[1]+g[1]*w,f[2]+g[2]*w];let P=!0;for(let b=0;b<m.length;b++){const A=c+C[0]-m[b].universePos[0],T=d+C[1]-m[b].universePos[1],F=h+C[2]-m[b].universePos[2];if(Math.hypot(A,T,F)<3e5){P=!1;break}}if(P){_=C;break}}_&&p(cn(n,t,e,o,k+1),_,"planet",{forceNoRing:!0})}}else{const x=p(v,f,"primary",{forceRing:!0,radiusOverride:Math.round(5400+n()*1300)}),k=((y=x.spec.ringConfig)==null?void 0:y.tiltX)??.35,_=((S=x.spec.ringConfig)==null?void 0:S.tiltZ)??0,M=1+(n()<.42?1:0);for(let g=0;g<M;g++){const w=Wd(n,k,_),C=135e3+g*58e3+n()*52e3,P=[f[0]+w[0]*C,f[1]+w[1]*C,f[2]+w[2]*C],b=Math.round(1650+n()*620);p(cn(n,t,e,o,g+1),P,"moon",{forceNoRing:!0,radiusOverride:b})}}return{sx:t,sy:e,sz:o,key:r,archetype:l,bodies:m}}_trimSectorCache(){if(this.sectorCache.size>125)for(const t of this.sectorCache.keys()){if(this.sectorCache.size<=90)break;const e=this.sectorCache.get(t);if(!this.activeBody)break;const o=Math.abs(e.sx-this.activeBody.sector.sx),a=Math.abs(e.sy-this.activeBody.sector.sy),r=Math.abs(e.sz-this.activeBody.sector.sz);(o>2||a>2||r>2)&&this.sectorCache.delete(t)}}_buildProxyForBody(t){var y,S,x,k,_,M,g,w,C,P,b,A,T,F,L,D,E,R,O,W,G,N;const e=t.spec,o=e.planetRadius||4e3,a=new Ct;a.name=`DistantPlanet_${e.seed}`;const r=[],[s]=Na(e.seed),n=s%1e3/1e3,u=e.worldType==="blame_megacity_crust"||e.biome==="blame_megacity_crust",l=u?Zc(e.seed):null;l&&r.push(l);const c={uSunDir:{value:this._scratchSun.clone()},uSunColor:{value:new ot(((y=e.palette)==null?void 0:y.sunColor)??16774370)},uLowColor:{value:new ot(((S=e.farPalette)==null?void 0:S.low)??((x=e.palette)==null?void 0:x.groundLow)??3892777)},uMidColor:{value:new ot(((k=e.farPalette)==null?void 0:k.mid)??((_=e.palette)==null?void 0:_.groundMid)??6393403)},uHighColor:{value:new ot(((M=e.farPalette)==null?void 0:M.high)??((g=e.palette)==null?void 0:g.groundHigh)??9137750)},uPeakColor:{value:new ot(((w=e.farPalette)==null?void 0:w.peak)??15262424)},uWaterColor:{value:new ot(((C=e.palette)==null?void 0:C.waterColor)??1530490)},uAtmoColor:{value:new ot(((P=e.palette)==null?void 0:P.skyHorizon)??7055065)},uCloudColor:{value:new ot(((b=e.atmosphere)==null?void 0:b.cloudColor)??16777215)},uHasWater:{value:(A=e.terrain)!=null&&A.hasWater?1:0},uOceanCov:{value:Number(((T=e.terrain)==null?void 0:T.oceanCoverage)??0)},uLakeDens:{value:Number(((F=e.terrain)==null?void 0:F.lakeDensity)??0)},uContFreq:{value:Number(((L=e.terrain)==null?void 0:L.continentFreq)??2.2)},uMtnFreq:{value:Number(((D=e.terrain)==null?void 0:D.mountainFreq)??3.2)},uAtmoEnabled:{value:((E=e.atmosphere)==null?void 0:E.enabled)!==!1?1:0},uCloudCov:{value:Number(((R=e.atmosphere)==null?void 0:R.cloudCoverage)??0)},uDistMeters:{value:25e4},uTime:{value:0},uSeedPhase:{value:n},uIsBlameCrust:{value:u?1:0},uGlyphTex:{value:l||this._sharedBeaconTex}},d=new It({uniforms:c,vertexShader:Id,fragmentShader:Ld,toneMapped:!1}),h=new xt(this._sharedSphereGeo,d);h.scale.setScalar(o),h.frustumCulled=!0,a.add(h),r.push(d);let m=null;if(e.hasPlanetaryRing&&e.ringConfig){const Z=o*e.ringConfig.innerMul,U=o*e.ringConfig.outerMul,B=new To(Z,U,96,1);B.rotateX(-Math.PI/2),m={uColorA:{value:new ot(e.ringConfig.colorA)},uColorB:{value:new ot(e.ringConfig.colorB)},uSunColor:{value:new ot(((O=e.palette)==null?void 0:O.sunColor)??16774370)},uSunDir:{value:this._scratchSun.clone()},uInnerR:{value:Z},uOuterR:{value:U},uPlanetR:{value:o},uPlanetCenter:{value:new z}};const V=new It({uniforms:m,vertexShader:Nd,fragmentShader:Gd,side:Rt,transparent:!0,depthWrite:!1,toneMapped:!1}),H=new xt(B,V);H.rotation.set(e.ringConfig.tiltX,0,e.ringConfig.tiltZ),a.add(H),r.push(B,V)}if(e.skyMegastructure){const Z=new hr({color:e.skyMegastructure.glowColor??3732223,transparent:!0,opacity:.72,toneMapped:!1}),U=new xt(this._sharedMegaTorusGeo,Z),B=e.skyMegastructure.position||[0,0,0],V=Math.max(o*.45,Math.min(o*1.85,(e.skyMegastructure.scale||o)*.42));e.skyMegastructure.type==="orbital_ring"?(U.scale.setScalar(o*1.42),U.rotation.set(.32,.2,.18)):(U.position.set(B[0]*.55,B[1]*.55,B[2]*.55),U.scale.setScalar(V),U.rotation.set(e.skyMegastructure.tiltRad||.4,.5,.2)),a.add(U),r.push(Z)}const p=new ot(((W=e.atmosphere)==null?void 0:W.enabled)!==!1?((G=e.palette)==null?void 0:G.skyHorizon)??12114175:((N=e.farPalette)==null?void 0:N.high)??13159636).lerp(new ot(16777215),.42),f=new Y0({map:this._sharedBeaconTex,color:p,transparent:!0,opacity:0,blending:Et,depthWrite:!1,toneMapped:!1}),v=new j0(f);return v.visible=!1,a.add(v),r.push(f),this.group.add(a),{group:a,uniforms:c,ringUniforms:m,beaconSprite:v,beaconMat:f,beaconBaseColor:p,body:t,disposables:r}}_disposeProxy(t){var e;if(t){this.group.remove(t.group);for(const o of t.disposables)(e=o==null?void 0:o.dispose)==null||e.call(o);t.disposables.length=0}}_clearAllProxies(){for(const t of this.proxyMap.values())this._disposeProxy(t);this.proxyMap.clear()}_syncNeighborhoodProxies(){if(!this.activeBody)return;const{sx:t,sy:e,sz:o}=this.activeBody.sector,a=new Set;for(let r=-1;r<=1;r++)for(let s=-1;s<=1;s++){const n=this._getOrCreateSector(t+s,e,o+r);for(let u=0;u<n.bodies.length;u++){const l=n.bodies[u];if(l.scenePos.set(l.universePos[0]-this.universeOrigin[0],l.universePos[1]-this.universeOrigin[1],l.universePos[2]-this.universeOrigin[2]),l.id===this.activeBody.id)continue;a.add(l.id);let c=this.proxyMap.get(l.id);c||(c=this._buildProxyForBody(l),this.proxyMap.set(l.id,c)),c.body=l,c.group.position.copy(l.scenePos),c.group.visible=l.scenePos.length()<145e4,c.ringUniforms&&c.ringUniforms.uPlanetCenter.value.copy(l.scenePos)}}for(const[r,s]of this.proxyMap.entries())a.has(r)||(this._disposeProxy(s),this.proxyMap.delete(r))}update(t,e,o,a=null,r=null){o&&this._scratchSun.copy(o).normalize(),a instanceof ot?this._scratchSunColor.copy(a):typeof a=="number"&&this._scratchSunColor.setHex(a);const s=(Number(e||0)%3600+3600)%3600;for(const n of this.proxyMap.values()){const u=n.body.scenePos;r?this._scratchVecA.copy(r).sub(u):this._scratchVecA.copy(u).negate();const l=this._scratchVecA.length();if(n.group.visible=l<145e4,!!n.group.visible&&(n.uniforms.uSunDir.value.copy(this._scratchSun),n.uniforms.uSunColor.value.copy(this._scratchSunColor),n.uniforms.uDistMeters.value=l,n.uniforms.uTime.value=s,n.ringUniforms&&(n.ringUniforms.uSunDir.value.copy(this._scratchSun),n.ringUniforms.uSunColor.value.copy(this._scratchSunColor),n.ringUniforms.uPlanetCenter.value.copy(u)),n.beaconSprite&&n.beaconMat)){const c=$.smoothstep(l,14e4,28e4)*(1-$.smoothstep(l,115e4,145e4));if(c>.01){this._scratchVecA.divideScalar(Math.max(l,1));const d=$.clamp(.5+.5*this._scratchVecA.dot(this._scratchSun),.06,1);n.beaconSprite.visible=!0;const h=l*.0135*(.62+.48*d);n.beaconSprite.scale.set(h,h,1),n.beaconMat.opacity=c*(.34+.56*d),n.beaconMat.color.copy(n.beaconBaseColor).multiply(this._scratchSunColor)}else n.beaconSprite.visible=!1}}}checkHandoff(t){if(!this.activeBody||!t)return null;const e=this.activeBody.spec.planetRadius||4e3,o=t.length()-e;if(o<Math.max(7e3,e*2.2))return null;let a=null,r=1/0;for(const u of this.proxyMap.values()){const l=u.body,c=l.spec.planetRadius||4e3,d=t.distanceTo(l.scenePos)-c;d<r&&(r=d,a=l)}if(!a)return null;const s=a.spec.planetRadius||4e3,n=Math.max(28e3,s*6);return r<n&&r<o*.88?this.handoffToBody(a):null}handoffToBody(t){var o;if(!t||t.id===((o=this.activeBody)==null?void 0:o.id))return null;const e=new z(t.universePos[0]-this.universeOrigin[0],t.universePos[1]-this.universeOrigin[1],t.universePos[2]-this.universeOrigin[2]);return this.activeBody=t,this.universeOrigin=[t.universePos[0],t.universePos[1],t.universePos[2]],this._syncNeighborhoodProxies(),{body:t,shift:e}}getNearestApproachScale(t){if(!t)return 1;let e=10;if(this.activeBody){const a=this.activeBody.spec.planetRadius||4e3,r=Math.max(0,t.length()-a);e=Math.min(e,r/Math.max(a,2e3))}for(const a of this.proxyMap.values()){const r=a.body,s=r.spec.planetRadius||4e3,n=Math.max(0,t.distanceTo(r.scenePos)-s);e=Math.min(e,n/Math.max(s,2e3))}const o=$.smoothstep(e,1.8,28);return $.lerp(.025,1,o*o)}raycastDistantBodies(t,e=.036){if(!t)return null;const o=t.ray.origin,a=t.ray.direction;let r=null,s=1/0;for(const n of this.proxyMap.values()){const u=n.body,l=u.spec.planetRadius||4e3;this._scratchVecA.copy(u.scenePos).sub(o);const c=this._scratchVecA.length();if(c<1e3)continue;const d=this._scratchVecA.dot(a);if(d<=0)continue;const h=Math.max(0,c*c-d*d),m=Math.sqrt(h),p=Math.atan2(m,d),f=Math.atan2(l*1.45,c),v=Math.max(f,e);if(p<=v){const y=p/v;y<s&&(s=y,r={body:u,distanceM:c,point:u.scenePos.clone()})}}return r}getNeighborBodiesSorted(){const t=[];for(const e of this.proxyMap.values()){const o=e.body;t.push({body:o,distanceM:o.scenePos.length()})}return t.sort((e,o)=>e.distanceM-o.distanceM),t}getDebugBodiesSummary(){var o,a,r,s;const t=this.activeBody,e=this.getNeighborBodiesSorted().map(({body:n,distanceM:u})=>{var l,c,d,h;return{id:n.id,seed:n.seed,nameZh:n.spec.nameZh,role:n.role,biome:n.spec.biome,biomeNameZh:n.spec.biomeNameZh,planetRadius:n.spec.planetRadius,sizeClassZh:n.spec.sizeClassZh,hydrologyMode:(l=n.spec.terrain)==null?void 0:l.hydrologyMode,oceanCoverage:(c=n.spec.terrain)==null?void 0:c.oceanCoverage,lakeDensity:(d=n.spec.terrain)==null?void 0:d.lakeDensity,mountainStyle:(h=n.spec.terrain)==null?void 0:h.mountainStyle,hasPlanetaryRing:!!n.spec.hasPlanetaryRing,hasSkyMega:!!n.spec.skyMegastructure,hasSurfaceMega:!!n.spec.surfaceMegastructure,sectorArchetype:n.sectorArchetype,distanceM:Math.round(u),scenePos:[Math.round(n.scenePos.x),Math.round(n.scenePos.y),Math.round(n.scenePos.z)]}});return{active:t?{id:t.id,seed:t.seed,nameZh:t.spec.nameZh,biome:t.spec.biome,biomeNameZh:t.spec.biomeNameZh,planetRadius:t.spec.planetRadius,sizeClassZh:t.spec.sizeClassZh,hydrologyMode:(o=t.spec.terrain)==null?void 0:o.hydrologyMode,oceanCoverage:(a=t.spec.terrain)==null?void 0:a.oceanCoverage,lakeDensity:(r=t.spec.terrain)==null?void 0:r.lakeDensity,mountainStyle:(s=t.spec.terrain)==null?void 0:s.mountainStyle,hasPlanetaryRing:!!t.spec.hasPlanetaryRing,hasSkyMega:!!t.spec.skyMegastructure,hasSurfaceMega:!!t.spec.surfaceMegastructure,sectorArchetype:t.sectorArchetype}:null,totalBodiesInNeighborhood:e.length+(t?1:0),neighborCount:e.length,neighbors:e.slice(0,16)}}dispose(){this._pendingHome=null,this._clearAllProxies(),this._sharedSphereGeo.dispose(),this._sharedMegaTorusGeo.dispose(),this._sharedBeaconTex.dispose(),this.sectorCache.clear(),this.scene&&this.group&&this.scene.remove(this.group)}}const Xt=33,go=Xt-1,Je=Xt+2,Ud=4*Xt,va=Xt*Xt+Ud,Ya=256,Hd=1/3,Uo=1/6,un=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]];function Yc(i){const t=String(i??"YG-4092");let e=1779033703,o=3144134277,a=1013904242,r=2773480762;for(let s=0;s<t.length;s++){const n=t.charCodeAt(s);e=o^Math.imul(e^n,597399067),o=a^Math.imul(o^n,2869860233),a=r^Math.imul(a^n,951274213),r=e^Math.imul(r^n,2716044179)}return e=Math.imul(a^e>>>18,597399067),o=Math.imul(r^o>>>22,2869860233),a=Math.imul(e^a>>>17,951274213),r=Math.imul(o^r>>>19,2716044179),e^=o^a^r,o^=e,a^=e,r^=e,[e>>>0,o>>>0,a>>>0,r>>>0]}function Vd(i){let[t,e,o,a]=Yc(i);const r=()=>{t|=0,e|=0,o|=0,a|=0;const s=(t+e|0)+a|0;return a=a+1|0,t=e^e>>>9,e=o+(o<<3)|0,o=o<<21|o>>>11,o=o+s|0,(s>>>0)/4294967296};for(let s=0;s<12;s++)r();return r}class Zd{constructor(t){const e=Vd(t),o=new Uint8Array(256);for(let a=0;a<256;a++)o[a]=a;for(let a=255;a>0;a--){const r=Math.floor(e()*(a+1)),s=o[a];o[a]=o[r],o[r]=s}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let a=0;a<512;a++)this.perm[a]=o[a&255],this.permMod12[a]=this.perm[a]%12}noise3D(t,e,o){const a=this.perm,r=this.permMod12,s=(t+e+o)*Hd,n=Math.floor(t+s),u=Math.floor(e+s),l=Math.floor(o+s),c=(n+u+l)*Uo,d=t-(n-c),h=e-(u-c),m=o-(l-c);let p,f,v,y,S,x;d>=h?h>=m?(p=1,f=0,v=0,y=1,S=1,x=0):d>=m?(p=1,f=0,v=0,y=1,S=0,x=1):(p=0,f=0,v=1,y=1,S=0,x=1):h<m?(p=0,f=0,v=1,y=0,S=1,x=1):d<m?(p=0,f=1,v=0,y=0,S=1,x=1):(p=0,f=1,v=0,y=1,S=1,x=0);const k=d-p+Uo,_=h-f+Uo,M=m-v+Uo,g=d-y+2*Uo,w=h-S+2*Uo,C=m-x+2*Uo,P=d-1+3*Uo,b=h-1+3*Uo,A=m-1+3*Uo,T=n&255,F=u&255,L=l&255,D=r[T+a[F+a[L]]],E=r[T+p+a[F+f+a[L+v]]],R=r[T+y+a[F+S+a[L+x]]],O=r[T+1+a[F+1+a[L+1]]];let W=0,G=.6-d*d-h*h-m*m;if(G>=0){G*=G;const q=un[D];W=G*G*(q[0]*d+q[1]*h+q[2]*m)}let N=0,Z=.6-k*k-_*_-M*M;if(Z>=0){Z*=Z;const q=un[E];N=Z*Z*(q[0]*k+q[1]*_+q[2]*M)}let U=0,B=.6-g*g-w*w-C*C;if(B>=0){B*=B;const q=un[R];U=B*B*(q[0]*g+q[1]*w+q[2]*C)}let V=0,H=.6-P*P-b*b-A*A;if(H>=0){H*=H;const q=un[O];V=H*H*(q[0]*P+q[1]*b+q[2]*A)}return 32*(W+N+U+V)}fbm3D(t,e,o,a=4,r=2.03,s=.5){let n=0,u=.5,l=1,c=0;for(let d=0;d<a;d++)n+=u*this.noise3D(t*l,e*l,o*l),c+=u,l*=r,u*=s;return c>0?n/c:0}ridged3D(t,e,o,a=4,r=2.12,s=.5){let n=0,u=.5,l=1,c=1,d=0;for(let h=0;h<a;h++){let m=1-Math.abs(this.noise3D(t*l,e*l,o*l));m*=m*c,c=m*1.8,c>1?c=1:c<0&&(c=0),n+=m*u,d+=u,l*=r,u*=s}return d>0?n/d:0}billow3D(t,e,o,a=3,r=2,s=.5){let n=0,u=.5,l=1,c=0;for(let d=0;d<a;d++)n+=u*Math.abs(this.noise3D(t*l,e*l,o*l)),c+=u,l*=r,u*=s;return c>0?n/c:0}}function Fe(i){return i<0?0:i>1?1:i}function Ge(i,t,e){const o=Fe((e-i)/(t-i));return o*o*(3-2*o)}function Ho(i,t,e){return i+(t-i)*e}function aa(i,t){if(!t||t<=1)return i;const e=i*t,o=Math.floor(e),a=e-o;return(o+Ge(.18,.82,a))/t}function wl(i,t,e,o){let a=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,2147483647)+Math.imul(o,1442695041)|0;return a=Math.imul(a^a>>>13,1274126177),a^=a>>>16,a>>>0}function Yd(i,t,e,o,a,r,s,n){const u=i/o,l=t/o,c=e/o,d=Math.floor(u),h=Math.floor(l),m=Math.floor(c);let p=0;for(let f=-1;f<=1;f++)for(let v=-1;v<=1;v++)for(let y=-1;y<=1;y++){const S=d+y,x=h+v,k=m+f,_=wl(S,x,k,a);if((_&255)/255>r)continue;const M=wl(S+17,x-31,k+53,a),g=S+.2+.6*((_>>>8&255)/255),w=x+.2+.6*((_>>>16&255)/255),C=k+.2+.6*((_>>>24&255)/255),P=u-g,b=l-w,A=c-C,T=Math.sqrt(P*P+b*b+A*A),F=.24+.2*((M&255)/255);if(T>=F*1.35)continue;const L=T/F;if(L<1){const E=1-L*L;p-=s*E*E}const D=(L-.94)/.16;p+=n*Math.exp(-D*D)}return p}function Xi(i,t,e,o=[0,0,0]){let a,r,s;switch(i){case 0:a=1,r=e,s=-t;break;case 1:a=-1,r=e,s=t;break;case 2:a=t,r=1,s=-e;break;case 3:a=t,r=-1,s=e;break;case 4:a=t,r=e,s=1;break;default:a=-t,r=e,s=-1;break}const n=a*a,u=r*r,l=s*s;return o[0]=a*Math.sqrt(Math.max(0,1-.5*(u+l)+u*l/3)),o[1]=r*Math.sqrt(Math.max(0,1-.5*(l+n)+l*n/3)),o[2]=s*Math.sqrt(Math.max(0,1-.5*(n+u)+n*u/3)),o}function jd(i,t,e){const o=Math.abs(i),a=Math.abs(t),r=Math.abs(e);let s,n,u;o>=a&&o>=r?(s=i>=0?0:1,n=i>=0?-e:e,u=t):a>=o&&a>=r?(s=t>=0?2:3,n=i,u=t>=0?-e:e):(s=e>=0?4:5,n=e>=0?i:-i,u=t);const l=2*(n*n-u*u),c=Math.sqrt(Math.max(0,(3+l)**2-24*n*n)),d=n*Math.sqrt(12/(3+l+c)),h=u*Math.sqrt(12/(3-l+c));return{face:s,u:d,v:h}}function Qi(i,t,e,o){const a=Math.PI/6*o,r=i*(Math.PI/3),s=t*a,n=r+e*(Math.PI/6);return{x:s,theta:n}}function Ki(i){const t=i||{},e=String(t.seed||"YG-4092"),o=Yc(e)[0],a=new Zd(e),r=t.worldType||"natural",s=t.biome||"mirror_salt_flat",n=r==="ringworld_interior",u=r==="blame_megacity_crust"||s==="blame_megacity_crust",l=u&&!n?Uc(Oc(e)):null,c=Number(t.planetRadius??(n?6800:4200)),d=t.terrain||{},h=!!d.hasWater,m=Number(d.waterLevel??0),p=Number(d.heightScale??34),f=Number(d.freq??.0025)*.28,v=Number(d.ridgeWeight??.45),y=Number(d.terraceSteps??0),S=t.atmosphere&&t.atmosphere.enabled===!1;d.hydrologyMode;const x=Number(d.oceanCoverage??(h?.42:0)),k=Number(d.lakeDensity??(h?.5:0)),_=Number(d.continentFreq??2.1),M=Number(d.lakeFreq??7.2),g=d.mountainStyle||"cordillera_belts",w=Number(d.mountainFreq??3.4),C=Number(d.mountainSharpness??1.45),P=Number(d.peakScale??1),b=p*4.4,A=t.surfaceMegastructure||null,T=A?Number(A.anchorX??0):0,F=A?Number(A.anchorZ??-400):-400,L=A?Number(A.padRadius??110):110,D=(A==null?void 0:A.padMode)||"flat_terrace",E=Number((A==null?void 0:A.yaw)??0),R=Math.sin(E),O=Math.cos(E);let W=[0,c,0],G=[0,c,0];if(n){const nt=-F/c;W=[T,c*(1-Math.cos(nt)),-c*Math.sin(nt)],G=[0,0,0]}else{const nt=Math.hypot(T,c,F);W=[T/nt*c,c/nt*c,F/nt*c],G=[0,c,0]}function N(nt,dt,wt,bt,Lt){const At=1/Math.max(c,1),ht=n?bt*At:nt*At,zt=n?Math.cos(Lt):dt*At,tt=n?Math.sin(Lt):wt*At,rt=a.fbm3D(ht*_*.6+3.7,zt*_*.6-5.1,tt*_*.6+2.3,2,2,.5),Wt=a.fbm3D(ht*_*.6-8.3,zt*_*.6+6.7,tt*_*.6-4.1,2,2,.5),Pt=a.fbm3D(ht*_*.6+12.1,zt*_*.6+1.9,tt*_*.6-9.4,2,2,.5),Vt=a.fbm3D((ht+rt*.28)*_,(zt+Wt*.28)*_,(tt+Pt*.28)*_,4,2.04,.52),Kt=Fe(Vt*.5+.5),re=(ht+rt*.22)*w,ve=(zt+Wt*.22)*w,be=(tt+Pt*.22)*w;let ee=.5;if(g==="cordillera_belts"){const Bt=1-Math.abs(a.fbm3D(re+14.2,ve-8.7,be+5.9,3,2.05,.5))*1.95;ee=Math.pow(Fe(Bt),1.55)}else g==="clustered_massifs"?ee=Ge(.1,.66,a.fbm3D(re-6.4,ve+11.3,be-3.8,3,2.02,.5)*.5+.5):g==="alpine_spires"?ee=Math.pow(Fe(a.ridged3D(re+21.1,ve-13.4,be+9.2,4,2.1,.5)),1.45):ee=.22+.58*Fe(a.fbm3D(re+4.5,ve+7.2,be-12.6,3,2,.5)*.5+.5);const le=f*.58,qe=a.fbm3D(nt*le+11.3,dt*le-7.1,wt*le+4.9,3,2.02,.5),oe=a.fbm3D(nt*le-19.7,dt*le+23.4,wt*le-13.2,3,2.02,.5),Oe=a.fbm3D(nt*le+31.1,dt*le+5.7,wt*le-29.8,3,2.02,.5),Ue=.55/Math.max(f,1e-5),J=(nt+qe*Ue)*f,Ce=(dt+oe*Ue)*f,xe=(wt+Oe*Ue)*f,Ke=a.fbm3D(J*.52,Ce*.52,xe*.52,4,2.03,.5),ro=a.fbm3D(J*1.45,Ce*1.45,xe*1.45,4,2.05,.5),he=a.ridged3D(J*1.25+17.3,Ce*1.25-9.7,xe*1.25+5.1,4,2.12,.5),Nt=a.billow3D(J*2.1-8.2,Ce*2.1+14.5,xe*2.1-3.6,3,2,.5),Ae=Math.pow(Fe(he),C)*ee*P*b;let Jt=0;switch(s){case"verdant_hills":{const Bt=a.fbm3D(nt*.0044+3.1,dt*.0044-2.7,wt*.0044+5.4,3,2.02,.5)*26+(a.billow3D(nt*.0032-7.3,dt*.0032+4.1,wt*.0032-1.9,3,2,.5)-.35)*20,Ot=a.fbm3D(nt*.013-11.2,dt*.013+8.6,wt*.013+2.3,2,2,.5)*5.2;Jt=Bt+Ot+Ae*1.18+14;break}case"mirror_salt_flat":{const Bt=Ge(.28,.68,ee*.72+he*.36),Ot=m+2.4+ro*1.8,se=aa(Fe(he),5)*b*.92*P;Jt=Ot+Bt*se;break}case"basalt_pillars":{const Bt=Ke*.45+(he-.25)*v+ro*.22,Ot=Fe(Bt*.55+.46),se=aa(Ot,y>1?y:9),$e=aa(Fe(Nt),4)*7.5;Jt=(se*1.35-.42)*b+Ae*.62+$e;break}case"floating_karst":{const Bt=Math.pow(Fe(he),1.35),Ot=aa(Bt,y>1?y:7);Jt=Ke*b*.38+Ot*b*.95*(.45+.85*ee)*P-14;break}case"methane_archipelago":{const Bt=(Kt-.35)*b*.75;Jt=m+Bt+Ae*.88+ro*12;break}case"crystal_tundra":{const Bt=Ke*.34+Nt*.16,Ot=Math.pow(Fe(he),1.65)*(.55+v*.45)*(.35+.85*ee);Jt=(Bt+Ot*P)*b+ro*11-8;break}case"crimson_caldera":{const Bt=Ke*.42+he*.68;Jt=(aa(Fe(Bt*.5+.45),6)-.32)*b*.95+Ae*.85+Nt*18;break}case"obsidian_dunes":{const Bt=J*3.4+xe*2.1+ro*2.2,Ot=Math.pow(1-Math.abs(Math.sin(Bt)),1.35);Jt=Ke*b*.42+Ot*b*.36+Ae*.65;break}case"sandstone_canyon":{const Bt=aa(Fe(Ke*.45+.48+ee*.38),9),Ot=Math.abs(a.fbm3D(J*.68+5.2,Ce*.68-3.1,xe*.68+8.4,3,2,.5)),se=Math.exp(-Ot*Ot*34)*b*.46;Jt=(Bt-.24)*b*1.05*P+Ae*.45-se+ro*6.5;break}case"biolum_mycelium":{Jt=(aa(Fe(Nt*.65+Ke*.35+.3),5)-.28)*b*.62+Ae*.72+ro*9+10;break}case"coral_pelagic":{const Bt=Math.exp(-Math.pow((Kt-.52)*7.5,2))*22;Jt=m-14+Bt+Ae*.92+Nt*14;break}case"jade_cloud_peaks":{const Bt=Math.pow(Fe(he*.85+Nt*.25),1.55),Ot=aa(Bt,6);Jt=Ke*b*.26+Ot*b*1.25*(.3+.95*ee)*P-10;break}case"ringworld_interior":{const Bt=Ke*.48+Nt*.16,Ot=Math.abs(a.fbm3D(J*.42+2.1,Ce*.42,xe*.42-1.7,3)),se=Math.exp(-Ot*Ot*28)*28;Jt=Bt*b*.65+Ae*.82-se+m+8;break}case"blame_megacity_crust":{const Bt=a.fbm3D(ht*2.8+3.1,zt*2.8-1.7,tt*2.8+4.3,3,2,.5),Ot=aa(Fe(Bt*.5+.5),y>1?y:5),se=Math.pow(Fe(he),1.35)*.35*ee,$e=l?Ad(ht,zt,tt,l):{depthMeters:0};Jt=(Ot-.35+se)*b*.36+$e.depthMeters+ro*2.4;break}default:{Jt=Ho(Ke,he*2-1,v)*b+Ae*.5;break}}if(h&&!u&&!n){if(x>.01){const Bt=Ge(x-.1,x+.12,Kt),Ot=m-b*(.14+.42*Fe((x-Kt)/Math.max(x,.15))),se=Math.max(m+3.5,Jt);Jt=Ho(Ot,se,Bt)}else Jt=Math.max(m+5+ro*4,Jt);if(k>.02&&(x<=.01||Kt>x+.06)&&ee<.52){const Ot=a.fbm3D(ht*M+41.2+rt*.35,zt*M-19.8+Wt*.35,tt*M+7.4+Pt*.35,3,2.05,.5)*.5+.5,se=Ho(.74,.5,Fe(k));if(Ot>se){const $e=Ge(se,Math.min(.96,se+.16),Ot),Ie=1-Ge(.28,.52,ee),_o=$e*Ie,ua=m-(6+16*$e);Jt=Ho(Jt,ua,_o)}}}const ce=s==="verdant_hills"||s==="coral_pelagic"||s==="biolum_mycelium"?0:S?.72:s==="crimson_caldera"||s==="obsidian_dunes"?.42:.18;if(ce>0){const Bt=Math.max(320,c*.14),Ot=S?b*.42:b*.22,se=Ot*.36;Jt+=Yd(nt,dt,wt,Bt,o^2654435769,ce,Ot,se)}const Jo=s==="verdant_hills"||s==="biolum_mycelium"?.9:3.2;if(Jt+=a.noise3D(nt*.018,dt*.018,wt*.018)*Jo,n){const Bt=Math.PI/6*c,Ot=Math.abs(bt),se=Bt*.84,$e=Bt*.91;if(Ot>se){const Ie=Ge(se,se+Bt*.04,Ot),_o=1-Ge($e,$e+Bt*.07,Ot);Jt+=Ie*_o*Math.max(240,c*.055)}}return Jt}const Z=N(G[0],G[1],G[2],0,0),U=h?m+5.5:3.5,B=Math.max(U+(s==="verdant_hills"?14:8),Z),V=N(W[0],W[1],W[2],T,n?-F/c:0),H=Math.max(U+1,V);function q(nt,dt,wt,bt=0,Lt=0){let At=N(nt,dt,wt,bt,Lt);const ht=Math.hypot(nt-G[0],dt-G[1],wt-G[2]);if(ht<24){const zt=1-Ge(10,24,ht);At=Ho(At,B,zt)}if(A){const zt=W[0]-G[0],tt=W[1]-G[1],rt=W[2]-G[2],Wt=zt*zt+tt*tt+rt*rt;if(Wt>1){const Vt=nt-G[0],Kt=dt-G[1],re=wt-G[2],ve=Fe((Vt*zt+Kt*tt+re*rt)/Wt),be=G[0]+ve*zt,ee=G[1]+ve*tt,le=G[2]+ve*rt,qe=Math.hypot(nt-be,dt-ee,wt-le);if(qe<110){const Oe=Ho(B,H,ve)+65;if(At>Oe){const Ue=1-Ge(32,110,qe);At=Ho(At,Oe,Ue)}}}const Pt=Math.hypot(nt-W[0],dt-W[1],wt-W[2]);if(D==="cliff_escarpment"){const Vt=L*1.95;if(Pt<Vt){const Kt=1-Ge(L*1.12,Vt,Pt),re=(nt-W[0])*R+(wt-W[2])*O,ve=Ge(10,74,re),be=Ho(H+55,H-185,ve);At=Ho(At,be,Kt)}}else{const Vt=L*1.75;if(Pt<Vt){const Kt=1-Ge(L,Vt,Pt);At=Ho(At,H,Kt)}}}return At}function j(nt,dt,wt){return q(nt*c,dt*c,wt*c,0,0)}function K(nt,dt){const wt=nt,bt=c*(1-Math.cos(dt)),Lt=-c*Math.sin(dt);return q(wt,bt,Lt,nt,dt)}function at(nt,dt){if(s==="verdant_hills"){const Kt=Ge(.2,.44,dt),re=b*.72,ve=nt>re?Ge(re,b*1.08,nt)*(1-Kt*.45):0,be=Ge(-8,32,nt),ee=Kt,le=ve*(1-ee*.45),qe=Math.max(0,1-ee-le),oe=qe*(1-be),Oe=qe*be,Ue=oe+Oe+ee+le||1;return[oe/Ue,Oe/Ue,ee/Ue,le/Ue]}const wt=Ge(.16,.48,dt),bt=b*.56,Lt=Ge(bt*.65,bt*1.25,nt)*(1-wt*.55),At=h?m+b*.16:b*.12,ht=Ge(At-b*.18,At+b*.28,nt),zt=wt,tt=Lt*(1-zt*.45),rt=Math.max(0,1-zt-tt),Wt=rt*(1-ht),Pt=rt*ht,Vt=Wt+Pt+zt+tt||1;return[Wt/Vt,Pt/Vt,zt/Vt,tt/Vt]}function Q(nt,dt,wt){if(n){const Wt=dt-c,Pt=Math.hypot(Wt,wt)||c,Vt=Math.atan2(-wt,-Wt),Kt=K(nt,Vt),re=c-Kt,ve=re-Pt,be=0,ee=-Wt/Pt,le=-wt/Pt;return{h:Kt,groundRadius:re,altitude:ve,upNormal:[be,ee,le],groundPoint:[nt,c-ee*re,-le*re],ringCenter:[nt,c,0],isWater:h&&Kt<m,isRingworld:!0}}const bt=Math.hypot(nt,dt,wt)||c,Lt=nt/bt,At=dt/bt,ht=wt/bt,zt=j(Lt,At,ht),tt=c+zt,rt=bt-tt;return{h:zt,groundRadius:tt,altitude:rt,upNormal:[Lt,At,ht],groundPoint:[Lt*tt,At*tt,ht*tt],ringCenter:null,isWater:h&&zt<m,isRingworld:!1}}function et(){if(n){const ht=-F/c,zt=K(T,ht),tt=c-zt,rt=Math.cos(ht),Wt=Math.sin(ht);return{position:[T,c-rt*tt,-Wt*tt],upNormal:[0,rt,Wt],groundRadius:tt,h:zt}}const nt=Math.hypot(T,c,F),dt=T/nt,wt=c/nt,bt=F/nt,Lt=j(dt,wt,bt),At=c+Lt;return{position:[dt*At,wt*At,bt*At],upNormal:[dt,wt,bt],groundRadius:At,h:Lt}}return{R:c,isRingworld:n,isBlameCrust:u,blameGlyphNet:l,hasWater:h,waterLevel:m,reliefScale:b,spawnPadH:B,anchorPadH:H,evaluateAtSphereDir:j,evaluateAtRingworld:K,evaluateAtWorldPos:Q,computeWeights:at,getAnchorInfo:et}}let li=null;function qd(){if(li)return li;const i=new Uint16Array(1024*6+768);let t=0;for(let n=0;n<go;n++)for(let u=0;u<go;u++){const l=n*Xt+u,c=l+1,d=l+Xt,h=d+1;i[t++]=l,i[t++]=c,i[t++]=h,i[t++]=l,i[t++]=h,i[t++]=d}const e=Xt*Xt;for(let n=0;n<go;n++){const u=n,l=n+1,c=e+n,d=e+n+1;i[t++]=u,i[t++]=c,i[t++]=d,i[t++]=u,i[t++]=d,i[t++]=l}const o=e+Xt,a=go*Xt;for(let n=0;n<go;n++){const u=a+n,l=a+n+1,c=o+n,d=o+n+1;i[t++]=u,i[t++]=l,i[t++]=d,i[t++]=u,i[t++]=d,i[t++]=c}const r=e+Xt*2;for(let n=0;n<go;n++){const u=n*Xt,l=(n+1)*Xt,c=r+n,d=r+n+1;i[t++]=u,i[t++]=l,i[t++]=d,i[t++]=u,i[t++]=d,i[t++]=c}const s=e+Xt*3;for(let n=0;n<go;n++){const u=n*Xt+go,l=(n+1)*Xt+go,c=s+n,d=s+n+1;i[t++]=u,i[t++]=c,i[t++]=d,i[t++]=u,i[t++]=d,i[t++]=l}return li=i,i}function xr(i,t,e,o,a,r,s){const{R:n,isRingworld:u}=i,l=(a-e)/go,c=(r-o)/go,d=new Float32Array(Je*Je*3),h=new Float32Array(Je*Je*3),m=new Float32Array(Je*Je),p=[0,0,0];for(let G=0;G<Je;G++){const N=o+(G-1)*c;for(let Z=0;Z<Je;Z++){const U=e+(Z-1)*l,B=G*Je+Z,V=B*3;if(u){const{x:H,theta:q}=Qi(t,U,N,n),j=i.evaluateAtRingworld(H,q),K=Math.cos(q),at=Math.sin(q),Q=n-j;m[B]=j,h[V]=0,h[V+1]=K,h[V+2]=at,d[V]=H,d[V+1]=n-Q*K,d[V+2]=-Q*at}else{Xi(t,U,N,p);const H=i.evaluateAtSphereDir(p[0],p[1],p[2]),q=n+H;m[B]=H,h[V]=p[0],h[V+1]=p[1],h[V+2]=p[2],d[V]=p[0]*q,d[V+1]=p[1]*q,d[V+2]=p[2]*q}}}const f=(17*Je+17)*3,v=d[f],y=d[f+1],S=d[f+2],x=Math.floor(v/Ya)*Ya,k=Math.floor(y/Ya)*Ya,_=Math.floor(S/Ya)*Ya,M=new Float32Array(va*3),g=new Float32Array(va*3),w=new Float32Array(va*3),C=new Float32Array(va*3),P=new Float32Array(va*4),b=new Float32Array(va*4),A=new Float32Array(va*3),T=new Float32Array(va*4);let F=1/0,L=-1/0,D=0;for(let G=0;G<Xt;G++){const N=G+1;for(let Z=0;Z<Xt;Z++){const U=Z+1,B=G*Xt+Z,V=B*3,H=B*4,q=N*Je+U,j=q*3,K=d[j],at=d[j+1],Q=d[j+2],et=m[q];et<F&&(F=et),et>L&&(L=et);const nt=K-v,dt=at-y,wt=Q-S,bt=nt*nt+dt*dt+wt*wt;bt>D&&(D=bt),M[V]=nt,M[V+1]=dt,M[V+2]=wt,w[V]=K,w[V+1]=at,w[V+2]=Q,C[V]=K-x,C[V+1]=at-k,C[V+2]=Q-_;const Lt=(N*Je+(U-1))*3,At=(N*Je+(U+1))*3,ht=((N-1)*Je+U)*3,zt=((N+1)*Je+U)*3,tt=d[At]-d[Lt],rt=d[At+1]-d[Lt+1],Wt=d[At+2]-d[Lt+2],Pt=d[zt]-d[ht],Vt=d[zt+1]-d[ht+1],Kt=d[zt+2]-d[ht+2];let re=rt*Kt-Wt*Vt,ve=Wt*Pt-tt*Kt,be=tt*Vt-rt*Pt;const ee=Math.hypot(re,ve,be)||1;re/=ee,ve/=ee,be/=ee,g[V]=re,g[V+1]=ve,g[V+2]=be;const le=re*h[j]+ve*h[j+1]+be*h[j+2],qe=Fe(1-Math.max(0,le)),oe=i.computeWeights(et,qe);P[H]=oe[0],P[H+1]=oe[1],P[H+2]=oe[2],P[H+3]=oe[3]}}for(let G=0;G<Xt;G++){const N=G&1;for(let Z=0;Z<Xt;Z++){const U=Z&1,B=G*Xt+Z,V=B*3,H=B*4;let q=B,j=B;if(U&&N?(q=(G-1)*Xt+(Z-1),j=(G+1)*Xt+(Z+1)):U?(q=G*Xt+(Z-1),j=G*Xt+(Z+1)):N&&(q=(G-1)*Xt+Z,j=(G+1)*Xt+Z),q===j)b[H]=0,b[H+1]=0,b[H+2]=0,b[H+3]=s,A[V]=g[V],A[V+1]=g[V+1],A[V+2]=g[V+2],T[H]=P[H],T[H+1]=P[H+1],T[H+2]=P[H+2],T[H+3]=P[H+3];else{const K=q*3,at=j*3,Q=q*4,et=j*4;b[H]=.5*(w[K]+w[at])-w[V],b[H+1]=.5*(w[K+1]+w[at+1])-w[V+1],b[H+2]=.5*(w[K+2]+w[at+2])-w[V+2],b[H+3]=s;let nt=.5*(g[K]+g[at]),dt=.5*(g[K+1]+g[at+1]),wt=.5*(g[K+2]+g[at+2]);const bt=Math.hypot(nt,dt,wt)||1;A[V]=nt/bt,A[V+1]=dt/bt,A[V+2]=wt/bt,T[H]=.5*(P[Q]+P[et]),T[H+1]=.5*(P[Q+1]+P[et+1]),T[H+2]=.5*(P[Q+2]+P[et+2]),T[H+3]=.5*(P[Q+3]+P[et+3])}}}const E=s/32*2.2+2,R=Xt*Xt,O=(G,N,Z)=>{const U=N*Xt+G,B=U*3,V=U*4,H=Z*3,q=Z*4,j=((N+1)*Je+(G+1))*3,K=-h[j]*E,at=-h[j+1]*E,Q=-h[j+2]*E;M[H]=M[B]+K,M[H+1]=M[B+1]+at,M[H+2]=M[B+2]+Q,w[H]=w[B]+K,w[H+1]=w[B+1]+at,w[H+2]=w[B+2]+Q,C[H]=C[B]+K,C[H+1]=C[B+1]+at,C[H+2]=C[B+2]+Q,g[H]=g[B],g[H+1]=g[B+1],g[H+2]=g[B+2],P[q]=P[V],P[q+1]=P[V+1],P[q+2]=P[V+2],P[q+3]=P[V+3],b[q]=b[V],b[q+1]=b[V+1],b[q+2]=b[V+2],b[q+3]=b[V+3],A[H]=A[B],A[H+1]=A[B+1],A[H+2]=A[B+2],T[q]=T[V],T[q+1]=T[V+1],T[q+2]=T[V+2],T[q+3]=T[V+3]};for(let G=0;G<Xt;G++)O(G,0,R+G),O(G,go,R+Xt+G),O(0,G,R+Xt*2+G),O(go,G,R+Xt*3+G);const W=new Uint16Array(qd());return{center:[v,y,S],boundingRadius:Math.sqrt(D)+E+12,minH:F,maxH:L,position:M,normal:g,aPlanet:w,aTex:C,aW:P,aMorph:b,aMorphN:A,aWM:T,index:W}}function jc(i){const t=(i.isRingworld?Math.PI/3:Math.PI*.5)*i.R,e=Array.from({length:6},(o,a)=>xr(i,a,-1,-1,1,1,t));return{edgeMeters:t,tiles:e}}function Ji(i,t=!1){const{R:e,isRingworld:o,waterLevel:a}=i,r=o?t?24:144:t?48:192,s=o?t?128:640:t?32:128,n=r+1,u=(s+1)*n,l=new Float32Array(u*3),c=new Float32Array(u*3),d=new Float32Array(u),h=u>65535?Uint32Array:Uint16Array,m=new h(s*r*6),p=Math.PI/6*e*.88,f=e+(o?-a:a);for(let x=0;x<=s;x++){const k=x/s*Math.PI*(o?2:1),_=Math.sin(k),M=Math.cos(k);for(let g=0;g<=r;g++){const w=x*n+g,C=3*w;if(o){const P=(g/r*2-1)*p;c[C+1]=M,c[C+2]=_,l[C]=P,l[C+1]=e-f*M,l[C+2]=-f*_;const b=a-i.evaluateAtRingworld(P,k);d[w]=g===0||g===r?Math.min(b,-10):b}else{const P=g/r*Math.PI*2,b=-Math.cos(P)*_,A=Math.sin(P)*_;c[C]=b,c[C+1]=M,c[C+2]=A,l[C]=f*b,l[C+1]=f*M,l[C+2]=f*A,d[w]=a-i.evaluateAtSphereDir(b,M,A)}}}const v=o?-.5:-4;let y=0;function S(x,k,_){d[x]<v&&d[k]<v&&d[_]<v||(m[y++]=x,m[y++]=k,m[y++]=_)}for(let x=0;x<s;x++)for(let k=0;k<r;k++){const _=x*n+k,M=_+1,g=_+n,w=g+1;o?(S(_,M,w),S(_,w,g)):(x>0&&S(M,_,w),x<s-1&&S(_,g,w))}return{position:l,normal:c,shore:d,index:m.subarray(0,y)}}const $d=typeof window>"u"&&typeof self<"u"&&typeof self.postMessage=="function";if($d){let e=function(o){return[o.position.buffer,o.normal.buffer,o.aPlanet.buffer,o.aTex.buffer,o.aW.buffer,o.aMorph.buffer,o.aMorphN.buffer,o.aWM.buffer,o.index.buffer]},i=-1,t=null;self.onmessage=o=>{const a=o.data;if(a){if(a.type==="preparePlanet"||a.type==="buildOcean"){const r=Ki(a.planetSpec);if(a.type==="preparePlanet"){const n=jc(r);if(self.postMessage({type:"rootsReady",roots:n,hasWater:r.hasWater},n.tiles.flatMap(e)),!r.hasWater)return}const s=Ji(r);self.postMessage({type:"oceanReady",genId:a.genId,...s},[s.position.buffer,s.normal.buffer,s.shore.buffer,s.index.buffer]);return}if(a.type==="init"){i=a.genId,t=Ki(a.planetSpec);return}if(a.type==="buildChunk"){if(a.genId!==i||!t)return;const r=xr(t,a.face,a.u0,a.v0,a.u1,a.v1,a.edgeMeters);self.postMessage({type:"chunkReady",genId:a.genId,key:a.key,face:a.face,depth:a.depth,center:r.center,boundingRadius:r.boundingRadius,minH:r.minH,maxH:r.maxH,position:r.position,normal:r.normal,aPlanet:r.aPlanet,aTex:r.aTex,aW:r.aW,aMorph:r.aMorph,aMorphN:r.aMorphN,aWM:r.aWM,index:r.index},e(r))}}}}const _l=10,Xd=2,ci=720,ui=32,Qd=750,Kd=1450,jo=new z,na=new z,Ml=new z,Jd=new z,ja=new Dt,Eo=new Ht,Sl=new Ht,qa=new z,di=new ot,bs=new z(0,1,0),Cl=new q0,kl=new Dt,Pl=new fs;function th(i){const t=String(i??"YG-4092");let e=2166136261;for(let o=0;o<t.length;o++)e^=t.charCodeAt(o),e=Math.imul(e,16777619)>>>0;return e>>>0}function Ps(i,t,e){const o=Math.max(0,Math.min(1,(e-i)/(t-i)));return o*o*(3-2*o)}let xs=new Uint8Array(0),hi;class eh extends xt{raycast(t,e){const o=this.geometry.attributes.position.count;xs.length<o?(xs=new Uint8Array(o),hi=new Float64Array(3*o)):xs.fill(0),this.picking=!0,super.raycast(t,e),this.picking=!1}getVertexPosition(t,e){if(this.picking&&xs[t])return e.fromArray(hi,t*3);const{position:o,aPlanet:a,aMorph:r}=this.geometry.attributes,{uOrbit:s,uCamLocal:n,uPad:u,uPlanetRadius:l,uWaterLevel:c}=this.material.userData.uniforms;e.fromBufferAttribute(o,t);const d=jo.fromBufferAttribute(a,t),h=r.getW(t),m=$.clamp(2*(1-h*s.value.x),0,1);if(m>0){const f=d.distanceTo(n.value)/Math.max(h,1),v=$.clamp((f-3.4)/.48,0,m),y=na.fromBufferAttribute(r,t).multiplyScalar(v);e.add(y),d.add(y)}let p=s.value.y;if(p>0){const f=l.value,v=Math.max(d.length(),1),y=d.divideScalar(v),S=u.value;if(S.w>0){const _=na.copy(y).multiplyScalar(f).distanceTo(S);p*=Ps(S.w,S.w+f*.135,_)}const x=v-f-c.value,k=f*.022*Math.tanh(x/(f*.042));e.addScaledVector(y,(k-x)*p)}return this.picking&&(e.toArray(hi,t*3),xs[t]=1),e}}function Al(i){let t=i|0;return t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),(t^t>>>16)>>>0}function Ko(i){let t=i>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Qs(i,t,e){return Math.sin(i*1.7+t*2.3+e*1.1)*.45+Math.cos(i*3.1-t*1.9+e*2.7)*.32+Math.sin(i*5.3+t*4.7-e*4.1)*.23}function vs(i){let t=0,e=0;for(const l of i)t+=l.pos.length/3,e+=l.idx.length;const o=new Float32Array(t*3),a=new Float32Array(t*3),r=new Uint32Array(e);let s=0,n=0;for(const l of i){o.set(l.pos,s*3),a.set(l.col,s*3);for(let c=0;c<l.idx.length;c++)r[n+c]=l.idx[c]+s;s+=l.pos.length/3,n+=l.idx.length}const u=new te;return u.setAttribute("position",new Tt(o,3)),u.setAttribute("color",new Tt(a,3)),u.setIndex(new Tt(r,1)),u.computeVertexNormals(),u}function oh(i,t,e){const o=Ko(e),a=new ot(i).multiplyScalar(.84),r=new ot(i),s=new ot(t).lerp(r,.55),n=28,u=12,l=[],c=[],d=[],h=o()*10,m=o()*10;for(let v=0;v<=n;v++){const S=(v/n-.5)*2,x=S*9,k=(1-S*S)*10.5-.8,_=Math.sin(S*2.1+h)*.9,M=18,g=-2*S*10.5*2,w=Math.cos(S*2.1+h)*2.1*.9*2,C=new z(M,g,w).normalize(),P=new z(0,0,1).cross(C);P.lengthSq()<1e-4&&P.set(1,0,0),P.normalize();const b=new z().crossVectors(C,P).normalize(),T=1.42*(1+Math.pow(Math.abs(S),2)*1.75);for(let F=0;F<=u;F++){const L=F/u*Math.PI*2,D=Math.cos(L),E=Math.sin(L),R=k+b.y*D*T,O=Math.floor(R*1.15+.5)/1.15,W=1+.16*Math.sin(O*3.1+m)+.08*Math.sin(R*5),G=Math.sign(D)*Math.pow(Math.abs(D),.78),N=Math.sign(E)*Math.pow(Math.abs(E),.78),Z=1+.2*Qs(x*.4+D,R*.5,E+h),U=T*W*Z*1.22,B=T*W*Z*.9,V=x+b.x*G*U+P.x*N*B;let H=k+b.y*G*U+P.y*N*B;const q=_+b.z*G*U+P.z*N*B;H>9.4&&(H=9.4+(H-9.4)*.22),l.push(V,H,q);const j=.5+.5*Math.sin(O*2.2+m),K=a.clone().lerp(r,$.clamp((H+1)/10.5,0,1));K.lerp(s,j*.38),c.push(K.r,K.g,K.b)}}const p=u+1;for(let v=0;v<n;v++)for(let y=0;y<u;y++){const S=v*p+y,x=(v+1)*p+y,k=(v+1)*p+y+1,_=v*p+y+1;d.push(S,x,k,S,k,_)}const f=new te;return f.setAttribute("position",new Yt(l,3)),f.setAttribute("color",new Yt(c,3)),f.setIndex(d),f.computeVertexNormals(),f}function ah(i,t,e){const o=Ko(e),a=new ot(i).multiplyScalar(.84),r=new ot(i),s=new ot(t).lerp(r,.45),n=20,u=11,l=[],c=[],d=[],h=o()*12;for(let f=0;f<=n;f++){const v=f/n,y=v*9.5-.6,S=Math.exp(-v*4.5)*1.9,x=1-.48*Math.exp(-Math.pow((v-.62)/.16,2)),k=.65*Math.exp(-Math.pow((v-.84)/.11,2)),_=v>.88?Math.max(.08,1-(v-.88)/.13):1,M=1+.16*Math.sin(v*Math.PI*11+h),g=(.85*x+S+k)*_*M;for(let w=0;w<=u;w++){const C=w/u*Math.PI*2,P=Math.cos(C),b=Math.sin(C),A=1+.24*Qs(P*1.8+h,v*4.2,b*1.8-h),T=g*A;l.push(P*T,y,b*T);const F=.5+.5*Math.sin(y*2.4+h),L=a.clone().lerp(r,$.clamp(v*1.1,0,1)).lerp(s,F*.35);c.push(L.r,L.g,L.b)}}const m=u+1;for(let f=0;f<n;f++)for(let v=0;v<u;v++){const y=f*m+v,S=(f+1)*m+v,x=(f+1)*m+v+1,k=f*m+v+1;d.push(y,S,x,y,x,k)}const p=new te;return p.setAttribute("position",new Yt(l,3)),p.setAttribute("color",new Yt(c,3)),p.setIndex(d),p.computeVertexNormals(),p}function Tl(i,t=.35){const e=.2126*i.r+.7152*i.g+.0722*i.b,o=Math.pow(Math.max(e,0),1/2.2);if(o<t){const a=new ot(10918797),r=$.clamp((t-o)/Math.max(.05,.62-o),0,.92);i.lerp(a,r)}return i}function tr(i,t,e=2){const o=Ko(t),a=new Ua(1,e),r=a.index?a.toNonIndexed():a.clone();a.dispose();const s=r.attributes.position,n=new Float32Array(s.count*3),u=Tl(new ot(i),.46),l=Tl(u.clone().multiplyScalar(.76),.35),c=o()*20,d=[new z(.8,.5,.2).normalize(),new z(-.6,.7,-.3).normalize(),new z(.2,-.9,.4).normalize()],h=new z;for(let m=0;m<s.count;m++){h.fromBufferAttribute(s,m);for(const y of d){const S=h.dot(y);S>.62&&h.addScaledVector(y,(.62-S)*.75)}const p=.85+.28*Qs(h.x*2.1+c,h.y*2.1,h.z*2.1-c);h.multiplyScalar(p),h.y*=.72,h.y+=.35,s.setXYZ(m,h.x,h.y,h.z);const f=$.clamp(.35+h.y*.45,0,1),v=l.clone().lerp(u,f);n[m*3]=v.r,n[m*3+1]=v.g,n[m*3+2]=v.b}return r.setAttribute("color",new Tt(n,3)),r.computeVertexNormals(),r}function zl(i,t,e,o=1,a=0){const r=Ko(e),s=[],n=new Ye(.14,.32,3.4,o?7:5,o?4:1);n.translate(0,1.7,0);const u=n.attributes.position;for(let p=0;p<u.count;p++){const f=u.getY(p);u.setX(p,u.getX(p)+Math.sin(f*.7)*.16)}const l=new ot(i),c=new Float32Array(u.count*3);for(let p=0;p<u.count;p++)c[p*3]=l.r,c[p*3+1]=l.g,c[p*3+2]=l.b;s.push({pos:u.array.slice(),col:c,idx:Array.from(n.index.array)}),n.dispose();const d=new ot(t),h=d.clone().multiplyScalar(.72),m=a===1?[[0,3.42,0,1.32,.99,1.12],[.2,4.15,.16,1.08,1.31,1.02],[.05,5.05,.1,.78,1.26,.76]]:a===2?[[0,3.85,0,1.52,1.09,1.29],[1.04,3.65,.32,1.12,.9,1.12],[-1.12,3.42,-.22,1.21,.92,1.14],[-.26,3.68,.85,1.17,.87,1.09]]:[[0,3.9,0,1.45,1.15,1.45],[.75,3.3,.45,1.05,.85,1.05],[-.7,3.45,-.35,1.1,.9,1],[.15,4.6,-.2,.95,.85,.95]];for(let p=0;p<m.length;p++){const[f,v,y,S,x,k]=m[p],_=new Ua(1,o),M=_.attributes.position,g=new Float32Array(M.count*3),w=r()*10+p*3;for(let P=0;P<M.count;P++){const b=M.getX(P),A=M.getY(P),T=M.getZ(P),F=.86+.26*Qs(b*2+w,A*2,T*2);M.setXYZ(P,f+b*S*F,v+A*x*F,y+T*k*F);const L=h.clone().lerp(d,$.clamp(A*.5+.55,0,1));g[P*3]=L.r,g[P*3+1]=L.g,g[P*3+2]=L.b}const C=_.index?Array.from(_.index.array):Array.from({length:M.count},(P,b)=>b);s.push({pos:M.array.slice(),col:g,idx:C}),_.dispose()}return vs(s)}function Rl(i,t,e,o=1){const a=Ko(e),r=[],s=new ot(i),n=new ot(t).multiplyScalar(.76),u=[[0,.52,0,1.05,.72,1.05],[.62,.38,.35,.72,.54,.72],[-.58,.4,-.32,.76,.56,.74],[.12,.78,-.18,.66,.52,.66]];for(let l=0;l<u.length;l++){const[c,d,h,m,p,f]=u[l],v=new Ua(1,o),y=v.attributes.position,S=new Float32Array(y.count*3),x=a()*10+l*3;for(let _=0;_<y.count;_++){const M=y.getX(_),g=y.getY(_),w=y.getZ(_),C=.86+.24*Qs(M*2.1+x,g*2.1,w*2.1);y.setXYZ(_,c+M*m*C,Math.max(-.08,d+g*p*C),h+w*f*C);const P=n.clone().lerp(s,$.clamp(g*.5+.58,0,1));S[_*3]=P.r,S[_*3+1]=P.g,S[_*3+2]=P.b}const k=v.index?Array.from(v.index.array):Array.from({length:y.count},(_,M)=>M);r.push({pos:y.array.slice(),col:S,idx:k}),v.dispose()}return vs(r)}function Bl(i,t,e){const o=Ko(e),a=[],r=tr(i,e+5),s=r.attributes.position.array.slice();for(let d=0;d<s.length;d+=3)s[d]*=1.3,s[d+1]*=.65,s[d+2]*=1.3;const n=[];for(let d=0;d<s.length/3;d++)n.push(d);a.push({pos:s,col:r.attributes.color.array.slice(),idx:n}),r.dispose();const u=new ot(t).lerp(new ot(13493493),.45),l=u.clone().multiplyScalar(.62),c=[[0,0,.12,.1,3.2,.34],[.55,.25,-.38,.28,2.3,.26],[-.5,-.2,.44,-.24,2,.24],[.15,-.5,-.25,-.35,1.7,.22]];for(const[d,h,m,p,f,v]of c){const y=new Ye(v*.22,v,f,6,1);y.translate(0,f*.5,0),y.rotateX(m),y.rotateZ(p),y.translate(d,.2,h);const S=y.toNonIndexed();y.dispose();const x=S.attributes.position,k=new Float32Array(x.count*3);for(let M=0;M<x.count;M++){const g=$.clamp(x.getY(M)/(f+.3),0,1),w=l.clone().lerp(u,g+o()*.05);k[M*3]=w.r,k[M*3+1]=w.g,k[M*3+2]=w.b}const _=[];for(let M=0;M<x.count;M++)_.push(M);a.push({pos:x.array.slice(),col:k,idx:_}),S.dispose()}return vs(a)}function qc(i){const t=new te;return t.setAttribute("position",new Tt(i.position,3)),t.setAttribute("normal",new Tt(i.normal,3)),t.setAttribute("aShoreDepth",new Tt(i.shore,1)),t.setIndex(new Tt(i.index,1)),t}function sh(i,t,e,o){var c;const{isRingworld:a}=t,r=(i==null?void 0:i.palette)||{},s=(i==null?void 0:i.biome)==="mirror_salt_flat",n=qc(o),u=new It({transparent:!0,depthWrite:!1,uniforms:{...e||{},uSunDir:{value:new z(.4,.5,-.7).normalize()},uSunColor:{value:new ot(((c=i==null?void 0:i.starConfig)==null?void 0:c.sunColor)??r.sunColor??16770749)},uWaterColor:{value:new ot(r.waterColor??1066082)},uSkyZenith:{value:new ot(r.skyZenith??728124)},uSkyHorizon:{value:new ot(r.skyHorizon??4950456)},uTime:{value:0},uIsSaltFlat:{value:s?1:0},uIsRingworld:{value:a?1:0},uRingShadowInvMat:{value:new Dt},uRingShadowParams:{value:new Sa(0,0,0,0)}},vertexShader:`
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

      ${la}
      ${pr}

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
    `}),l=new xt(n,u);return l.frustumCulled=!1,l.renderOrder=2,l.name="SphericalOceanShell",{mesh:l,geo:n,mat:u}}function nh(i,t,e,o){const a=Ko(o),r=new ot(i),s=new ot(t),n=new ot(e),u=[],l=new Ye(.45,.95,5.2,8,3);l.translate(0,2.5,0);const c=l.attributes.position,d=new Float32Array(c.count*3);for(let f=0;f<c.count;f++){const v=c.getY(f);c.setX(f,c.getX(f)+Math.sin(v*.45+a()*.2)*.28);const y=r.clone().lerp(n,Math.min(1,v/6)*.25);d[f*3]=y.r,d[f*3+1]=y.g,d[f*3+2]=y.b}u.push({pos:new Float32Array(c.array),col:d,idx:new Uint32Array(l.index.array)}),l.dispose();const h=new ie(2.8,12,8,0,Math.PI*2,0,Math.PI*.58);h.scale(1.15,.58,1.15),h.translate(.18,4.9,0);const m=h.attributes.position,p=new Float32Array(m.count*3);for(let f=0;f<m.count;f++){const v=m.getX(f),y=m.getZ(f),S=Math.hypot(v,y),x=$.clamp(S/3.1,0,1),k=s.clone().lerp(n,x*.65);p[f*3]=k.r,p[f*3+1]=k.g,p[f*3+2]=k.b}return u.push({pos:new Float32Array(m.array),col:p,idx:new Uint32Array(h.index.array)}),h.dispose(),vs(u)}function Fl(i,t,e){const o=Ko(e),a=new ot(i),r=new ot(t),s=[];for(let n=0;n<5;n++){const u=n/5*Math.PI*2+o()*.4,l=2.4+o()*2.8,c=.42+o()*.25,d=new Ye(c,c*.55,l,7,1);d.translate(0,l*.5,0),d.rotateZ((o()-.5)*.55),d.rotateY(u),d.translate(Math.cos(u)*.65,-.2,Math.sin(u)*.65);const h=d.attributes.position,m=new Float32Array(h.count*3);for(let p=0;p<h.count;p++){const f=$.clamp(h.getY(p)/l,0,1),v=a.clone().lerp(r,f*.85);m[p*3]=v.r,m[p*3+1]=v.g,m[p*3+2]=v.b}s.push({pos:new Float32Array(h.array),col:m,idx:new Uint32Array(d.index.array)}),d.dispose()}return vs(s)}function El(i,t,e){const o=Ko(e),a=new ot(i).multiplyScalar(.85),r=new ot(t),s=[];for(let n=0;n<5;n++){const u=n/5*Math.PI*2+o()*.25,l=n===0?0:1.05+o()*.45,c=n===0?5.6:2.6+o()*2.8,d=new Ye(.68,.74,c,6,1);d.translate(Math.cos(u)*l,c*.5-.3,Math.sin(u)*l);const h=d.attributes.position,m=new Float32Array(h.count*3);for(let p=0;p<h.count;p++){const f=$.clamp(h.getY(p)/c,0,1),v=a.clone().lerp(r,f*.55);m[p*3]=v.r,m[p*3+1]=v.g,m[p*3+2]=v.b}s.push({pos:new Float32Array(h.array),col:m,idx:new Uint32Array(d.index.array)}),d.dispose()}return vs(s)}class ih{constructor(t){Rd(),this.scene=t,this.group=new Ct,this.group.name="SphericalPlanetGroup",this.scene.add(this.group),this.planetSpec=null,this.evaluator=null,this.terrainMat=null,this.ocean=null,this.oceanWorker=null,this._prepared=null,this._blameRayMat=null,this._csmUniforms=null,this._ringShadowInvMat=new Dt,this._ringShadowParams=new Sa(0,0,0,0),this.landmarkGroup=new Ct,this.landmarkGroup.name="NaturalLandmarksAndProps",this.group.add(this.landmarkGroup),this.propDisposables=[],this.dynamicProps=null,this.propCellCache=new Map,this.propCellDiv=32,this.propSeedInt=1,this.maxLodDepth=_l,this._lastPropUpdateCamPos=new z(1/0,1/0,1/0),this._activeCellKeys=new Set,this.generationId=0,this.frameCounter=0,this.roots=[],this.activeMeshes=[],this.lruCache=new Map,this.protectedKeys=new Set,this.inFlight=new Map,this.pendingQueue=[],this._lruLimit=ci,this._maxInflight=ui,this._mobileLod=!1,this._baseMaxLodDepth=_l,this.worker=null,this._initWorker()}setCsmUniforms(t){this._csmUniforms=t||null}_initWorker(){if(!(typeof Worker>"u"))try{this.worker=new Worker(new URL(""+new URL("chunkWorker-B_bH8VY4.js",import.meta.url).href,import.meta.url),{type:"module"}),this.worker.onmessage=t=>this._onWorkerMessage(t.data),this.worker.onerror=t=>{var e;console.warn("[SphericalPlanet] chunkWorker error, falling back to sync:",(t==null?void 0:t.message)||t),(e=this.worker)==null||e.terminate(),this.worker=null;for(const o of this.inFlight.values())o.state="empty";this.inFlight.clear()}}catch{this.worker=null}}_onWorkerMessage(t){if(!t||t.type!=="chunkReady"||t.genId!==this.generationId)return;const e=this.inFlight.get(t.key);this.inFlight.delete(t.key),!(!e||e.genId!==this.generationId)&&this._applyChunkDataToNode(e,t)}_cancelPreparation(){var t,e;(e=(t=this._prepared)==null?void 0:t.worker)==null||e.terminate(),this._prepared=null}preparePlanet(t){var e;if(((e=this._prepared)==null?void 0:e.spec)!==t&&(this._cancelPreparation(),!(!t||typeof Worker>"u")))try{const o=new Worker(new URL(""+new URL("chunkWorker-B_bH8VY4.js",import.meta.url).href,import.meta.url),{type:"module"}),a={spec:t,worker:o,roots:null,ocean:null};this._prepared=a;const r=()=>{o.terminate(),a.worker=null,this._prepared===a&&!a.roots&&(this._prepared=null)};o.onmessage=({data:s})=>{if(!(this._prepared!==a||!a.worker)){if(s.type==="rootsReady"){if(a.roots=s.roots,s.hasWater)return}else s.type==="oceanReady"&&(a.ocean=s);r()}},o.onerror=o.onmessageerror=r,o.postMessage({type:"preparePlanet",planetSpec:t})}catch{this._cancelPreparation()}}_buildOcean(t,e){const o=this.generationId;let a=null;const r=n=>{if(a==null||a.terminate(),o!==this.generationId||!this.ocean||a!==this.oceanWorker)return;this.oceanWorker=null;const u=this.ocean,l=qc(n||Ji(this.evaluator));u.geo.dispose(),u.geo=u.mesh.geometry=l};if(!e&&this.worker)try{a=new Worker(new URL(""+new URL("chunkWorker-B_bH8VY4.js",import.meta.url).href,import.meta.url),{type:"module"}),a.onmessage=({data:n})=>{n.type==="oceanReady"&&n.genId===o&&r(n)},a.onerror=()=>r(null),a.postMessage({type:"buildOcean",genId:o,planetSpec:t})}catch{a==null||a.terminate(),a=null}this.oceanWorker=a;const s=e??Ji(this.evaluator,!!a);this.ocean=sh(t,this.evaluator,this._csmUniforms,s),this.group.add(this.ocean.mesh)}_applyChunkDataToNode(t,e){var s,n;const o=new te;o.setAttribute("position",new Tt(e.position,3)),o.setAttribute("normal",new Tt(e.normal,3)),o.setAttribute("aPlanet",new Tt(e.aPlanet,3)),o.setAttribute("aTex",new Tt(e.aTex,3)),o.setAttribute("aW",new Tt(e.aW,4)),o.setAttribute("aMorph",new Tt(e.aMorph,4)),o.setAttribute("aMorphN",new Tt(e.aMorphN,3)),o.setAttribute("aWM",new Tt(e.aWM,4)),o.setIndex(new Tt(e.index,1));const a=t.depth<=3&&!this.evaluator.isRingworld?Math.max(Math.abs(e.minH),Math.abs(e.maxH))+Math.abs(this.evaluator.waterLevel):0;o.boundingSphere=new fs(new z(0,0,0),e.boundingRadius+a);const r=new eh(o,this.terrainMat);r.position.set(e.center[0],e.center[1],e.center[2]),r.castShadow=!0,r.receiveShadow=!0,(n=(s=this.terrainMat)==null?void 0:s.userData)!=null&&n.customDepthMaterial&&(r.customDepthMaterial=this.terrainMat.userData.customDepthMaterial),r.visible=!1,r.matrixAutoUpdate=!1,r.updateMatrix(),r.updateMatrixWorld(!0),this.group.add(r),t.geo=o,t.mesh=r,t.center.set(e.center[0],e.center[1],e.center[2]),t.boundingRadius=o.boundingSphere.radius,t.state="ready",this._touchLru(t.key,t)}_touchLru(t,e){this.lruCache.has(t)&&this.lruCache.delete(t),this.lruCache.set(t,e);const o=this._lruLimit||ci;if(this.lruCache.size>o)for(const[a,r]of this.lruCache){if(this.lruCache.size<=o)break;r.depth===0||this.protectedKeys.has(a)||r.mesh&&r.mesh.visible||(this._disposeNodeGeometry(r),this.lruCache.delete(a))}}_disposeNodeGeometry(t){t.mesh&&(this.group.remove(t.mesh),t.mesh=null),t.geo&&(t.geo.dispose(),t.geo=null),t.state==="ready"&&(t.state="empty")}_clearAllChunks(){this.inFlight.clear(),this.pendingQueue.length=0;const t=e=>{if(e&&(e.mesh&&(this.group.remove(e.mesh),e.mesh=null),e.geo&&(e.geo.dispose(),e.geo=null),e.children)){for(const o of e.children)t(o);e.children=null}};for(const e of this.roots)t(e);this.roots=[],this.activeMeshes=[],this.lruCache.clear(),this.protectedKeys.clear()}_clearPropsAndOcean(){var t;for((t=this.oceanWorker)==null||t.terminate(),this.oceanWorker=null,this.ocean&&(this.group.remove(this.ocean.mesh),this.ocean.geo.dispose(),this.ocean.mat.dispose(),this.ocean=null),this._blameRayMat=null;this.landmarkGroup.children.length>0;){const e=this.landmarkGroup.children[0];e.isInstancedMesh&&e.dispose(),this.landmarkGroup.remove(e)}for(const e of this.propDisposables)e&&typeof e.dispose=="function"&&e.dispose();this.propDisposables.length=0,this.dynamicProps=null,this.propCellCache.clear(),this._activeCellKeys.clear(),this._lastPropUpdateCamPos.set(1/0,1/0,1/0)}loadPlanet(t){var r;const e=((r=this._prepared)==null?void 0:r.spec)===t?this._prepared:null;if(this._cancelPreparation(),this.generationId+=1,this.planetSpec=t,this._clearAllChunks(),this._clearPropsAndOcean(),this.terrainMat&&(this.terrainMat.dispose(),this.terrainMat=null),this.evaluator=Ki(t),this.terrainMat=Ed(t),this._orbitDetail=0,t.surfaceMegastructure&&!this.evaluator.isRingworld){const s=this.evaluator.getAnchorInfo().upNormal,n=this.evaluator.R,u=Math.max(260,(t.surfaceMegastructure.padRadius||110)*1.95);this.terrainMat.userData.uniforms.uPad.value.set(s[0]*n,s[1]*n,s[2]*n,u)}this.worker&&this.worker.postMessage({type:"init",genId:this.generationId,planetSpec:t});const{edgeMeters:o,tiles:a}=(e==null?void 0:e.roots)??jc(this.evaluator);this._baseMaxLodDepth=Math.max(8,Math.min(11,Math.round(Math.log2(o/14)))),this.maxLodDepth=this._mobileLod?Math.min(8,this._baseMaxLodDepth):this._baseMaxLodDepth;for(let s=0;s<6;s++){const n=this._createNode(s,0,-1,-1,1,1,o);this._applyChunkDataToNode(n,a[s]),this.roots.push(n)}this.evaluator.hasWater&&this._buildOcean(t,e==null?void 0:e.ocean),this._buildLandmarksAndPropPools(t),this.evaluator.isBlameCrust&&!this.evaluator.isRingworld&&this.evaluator.blameGlyphNet&&this._buildBlameBlueLightRays(t)}_buildBlameBlueLightRays(t){var v,y;const e=(v=this.evaluator)==null?void 0:v.blameGlyphNet;if(!e||!((y=e.hubs)!=null&&y.length))return;const{R:o,hubs:a}={R:this.evaluator.R,hubs:e.hubs},r=`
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
    `,n=new Ye(.65,1,1,16,1,!0);n.translate(0,.5,0);const u=new Ye(.18,.34,1,12,1,!0);u.translate(0,.5,0);const l=new It({vertexShader:r,fragmentShader:s,transparent:!0,depthWrite:!1,blending:Et,side:Rt,toneMapped:!1,uniforms:{uTime:{value:0}}});this._blameRayMat=l;const c=this.evaluator.getAnchorInfo(),d=new z(...c.position),h=210,m=[];for(let S=0;S<a.length;S++){const x=a[S];if(new z(x.ux*o,x.uy*o,x.uz*o).distanceTo(d)<h)continue;const _=this.evaluator.evaluateAtSphereDir(x.ux,x.uy,x.uz),M=o+_-18,g=x.tier===0?2900:x.tier===1?1850:1150,w=x.tier===0?54:x.tier===1?34:20;if(m.push({ux:x.ux,uy:x.uy,uz:x.uz,baseR:M,w,h:g}),x.tier<=1){const C=new z(x.ux,x.uy,x.uz).normalize(),P=Math.abs(C.y)<.9?new z(0,1,0):new z(1,0,0),b=new z().crossVectors(P,C).normalize(),A=new z().crossVectors(C,b).normalize(),T=x.tier===0?6:3;for(let F=0;F<T;F++){const L=x.rotPhase+F/T*Math.PI*2+.31,D=F%2===0?.3:.74,E=x.angR*D,R=C.clone().multiplyScalar(Math.cos(E)).addScaledVector(b,Math.sin(E)*Math.cos(L)).addScaledVector(A,Math.sin(E)*Math.sin(L)).normalize();if(R.clone().multiplyScalar(o).distanceTo(d)<h)continue;const W=this.evaluator.evaluateAtSphereDir(R.x,R.y,R.z);m.push({ux:R.x,uy:R.y,uz:R.z,baseR:o+W-14,w:x.tier===0?18:11,h:x.tier===0?1550:880})}}}if(m.length===0){n.dispose(),u.dispose(),l.dispose(),this._blameRayMat=null;return}const p=new La(n,l,m.length),f=new La(u,l,m.length);p.frustumCulled=!1,f.frustumCulled=!1;for(let S=0;S<m.length;S++){const x=m[S];jo.set(x.ux,x.uy,x.uz).normalize(),Eo.setFromUnitVectors(bs,jo),na.copy(jo).multiplyScalar(x.baseR),qa.set(x.w,x.h,x.w),ja.compose(na,Eo,qa),p.setMatrixAt(S,ja),qa.set(x.w*.65,x.h*1.12,x.w*.65),ja.compose(na,Eo,qa),f.setMatrixAt(S,ja)}p.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,this.landmarkGroup.add(p,f),this.propDisposables.push(n,u,l)}_createNode(t,e,o,a,r,s,n){const u=.5*(o+r),l=.5*(a+s),{R:c,isRingworld:d}=this.evaluator,h=new z,m=new z;if(d){const{x:p,theta:f}=Qi(t,u,l,c),v=this.evaluator.evaluateAtRingworld(p,f),y=c-v;m.set(p,c-y*Math.cos(f),-y*Math.sin(f)),h.set(0,Math.cos(f),Math.sin(f))}else{const p=Xi(t,u,l);h.set(p[0],p[1],p[2]);const f=this.evaluator.evaluateAtSphereDir(p[0],p[1],p[2]);m.copy(h).multiplyScalar(c+f)}return{genId:this.generationId,key:`${this.generationId}:${t}:${e}:${o.toFixed(6)}:${a.toFixed(6)}`,face:t,depth:e,u0:o,v0:a,u1:r,v1:s,edgeMeters:n,unitDir:h,center:m,boundingRadius:n*.85+480,state:"empty",mesh:null,geo:null,children:null}}_ensureChildren(t){if(t.children)return t.children;const e=.5*(t.u0+t.u1),o=.5*(t.v0+t.v1),a=t.depth+1,r=t.edgeMeters*.5;return t.children=[this._createNode(t.face,a,t.u0,t.v0,e,o,r),this._createNode(t.face,a,e,t.v0,t.u1,o,r),this._createNode(t.face,a,t.u0,o,e,t.v1,r),this._createNode(t.face,a,e,o,t.u1,t.v1,r)],t.children}_requestNode(t,e){if(t.state==="empty"){if(this.lruCache.has(t.key)){const o=this.lruCache.get(t.key);if(o&&o.geo&&o.mesh){this._touchLru(t.key,o);return}}t.state="pending",this.pendingQueue.push({node:t,priority:e})}}_flushWorkerQueue(){if(this.pendingQueue.length===0)return;this.pendingQueue.sort((e,o)=>e.priority-o.priority);const t=this._maxInflight||ui;for(;this.pendingQueue.length>0&&this.inFlight.size<t;){const{node:e}=this.pendingQueue.shift();if(!(e.genId!==this.generationId||e.state!=="pending"))if(this.worker)this.inFlight.set(e.key,e),this.worker.postMessage({type:"buildChunk",genId:this.generationId,key:e.key,face:e.face,depth:e.depth,u0:e.u0,v0:e.v0,u1:e.u1,v1:e.v1,edgeMeters:e.edgeMeters});else{const o=xr(this.evaluator,e.face,e.u0,e.v0,e.u1,e.v1,e.edgeMeters);this._applyChunkDataToNode(e,o)}}for(let e=0;e<this.pendingQueue.length;e++){const o=this.pendingQueue[e].node;o.state==="pending"&&(o.state="empty")}this.pendingQueue.length=0}_buildLandmarksAndPropPools(t){var D,E;const e=(t==null?void 0:t.palette)||{},o=(t==null?void 0:t.biome)||"mirror_salt_flat",a=!!((D=t==null?void 0:t.terrain)!=null&&D.isVacuum||((E=t==null?void 0:t.atmosphere)==null?void 0:E.enabled)===!1),r=th(`${(t==null?void 0:t.seed)||"YG-4092"}:${o}`);this.propSeedInt=r;const{R:s,isRingworld:n}=this.evaluator;this.propCellDiv=Math.max(16,Math.min(96,Math.round(Math.PI*.5*s/115)));const u=!a&&o==="biolum_mycelium",l=!a&&(o==="coral_pelagic"||o==="methane_archipelago"),c=!a&&(o==="basalt_pillars"||o==="crimson_caldera"),d=!a&&(o==="crystal_tundra"||o==="mirror_salt_flat"),h=!a&&(o==="sandstone_canyon"||o==="obsidian_dunes"),m=o==="blame_megacity_crust",p=!a&&(o==="verdant_hills"||o==="ringworld_interior"||o==="floating_karst"||o==="jade_cloud_peaks"||u||l),f=e.groundHigh??8024936,v=e.groundMid??10062712,y=a?6053994:f,S=u?e.groundHigh??7294361:l?3903330:o==="jade_cloud_peaks"?3829347:o==="verdant_hills"?5606456:e.groundLow??3886400,x=u?e.emissiveAccent??5177307:l?e.groundAccent??16743275:o==="verdant_hills"?7515460:S,k=u?3878233:6046514,_=new Ia({vertexColors:!0,roughness:m?.45:d?.35:.85,metalness:m?.35:d?.12:.04,envMapIntensity:.88});this.propDisposables.push(_);const M=oh(f,v,r+11),g=c?El(f,e.groundAccent??v,r+29):d?Bl(f,e.groundAccent??8120575,r+29):ah(f,v,r+29),w=tr(y,r+47);let C;u?C=Fl(e.groundMid??4534894,e.emissiveAccent??5177307,r+67):l?C=Fl(e.groundMid??4099937,e.groundAccent??16743275,r+67):p?C=Rl(x,S,r+67):c?C=El(y,e.groundAccent??v,r+67):C=Bl(y,d?e.groundAccent??8959180:v,r+83);const P=p?new Ia({vertexColors:!0,roughness:.67,metalness:0,envMapIntensity:1.1}):_;p&&this.propDisposables.push(P);const b=[],A=(R,O,W,G=!0)=>{const N=new La(R,O,W);return N.count=0,N.visible=!1,N.castShadow=G,N.receiveShadow=!0,N.instanceMatrix.setUsage(Ni),this.landmarkGroup.add(N),this.propDisposables.push(R),b.push(N),N},T={boulder:A(w,_,480),arch:A(M,_,48),hoodoo:A(g,_,110),flora:A(C,P,a?140:560)},F={boulder:A(tr(y,r+47,1),_,480,!1)};if(p&&!l&&!u&&(F.flora=A(Rl(x,S,r+67,0),P,560,!1)),u){const R=nh(k,S,e.emissiveAccent??5177307,r+97);T.tree=A(R,P,380)}else if(p)for(let R=0;R<3;R++){const O="tree"+R;T[O]=A(zl(k,S,r+97+R,1,R),P,220),F[O]=A(zl(k,S,r+97+R,0,R),P,220)}const L=this.evaluator.getAnchorInfo();this.dynamicProps={pools:b,near:T,far:F,hasTrees:p,isVacuum:a,isMycelium:u,isCoral:l,isCanyon:h,isIcyOrSalt:d,isBasalt:c,isBlame:m,anchorVec:new z(...L.position),anchorClearDist:t.surfaceMegastructure?(t.surfaceMegastructure.padRadius||95)+22:0,seedInt:r,isRingworld:n}}_worldPosToPropCell(t,e,o){const a=this.propCellDiv,{R:r,isRingworld:s}=this.evaluator;if(s){const d=Math.PI/6*r,h=e-r;let m=Math.atan2(-o,-h);m<0&&(m+=Math.PI*2);const p=Math.round(m/(Math.PI/3)),f=p%6,v=p*(Math.PI/3),y=$.clamp(t/d,-.9999,.9999),S=$.clamp((m-v)/(Math.PI/6),-.9999,.9999),x=Math.min(a-1,Math.max(0,Math.floor((y+1)*.5*a))),k=Math.min(a-1,Math.max(0,Math.floor((S+1)*.5*a)));return{face:f,ci:x,cj:k}}const n=Math.hypot(t,e,o)||1,u=jd(t/n,e/n,o/n),l=Math.min(a-1,Math.max(0,Math.floor((u.u+1)*.5*a))),c=Math.min(a-1,Math.max(0,Math.floor((u.v+1)*.5*a)));return{face:u.face,ci:l,cj:c}}_getOrBuildPropCell(t,e,o){const a=t<<20|e<<10|o,r=this.propCellCache.get(a);if(r)return r;const s=[],n=this.dynamicProps;if(!n||!this.evaluator)return s;const u=this.propCellDiv,l=-1+e/u*2,c=-1+(e+1)/u*2,d=-1+o/u*2,h=-1+(o+1)/u*2,m=Al(n.seedInt^Math.imul(t+1,73856093)^Math.imul(e+17,19349663)^Math.imul(o+31,83492791)),p=Ko(m),{R:f,isRingworld:v,hasWater:y,waterLevel:S}=this.evaluator,x=(C,P,b,A,T=!1)=>{for(let F=0;F<P;F++){const L=l+p()*(c-l),D=d+p()*(h-d),E=p()*Math.PI*2,R=b[0]+p()*(b[1]-b[0]),O=.84+p()*.34;let W,G,N;if(v){const{x:et,theta:nt}=Qi(t,L,D,f);W=et,G=f*(1-Math.cos(nt)),N=-f*Math.sin(nt)}else{const et=Xi(t,L,D);W=et[0]*f,G=et[1]*f,N=et[2]*f}const Z=this.evaluator.evaluateAtWorldPos(W,G,N),U=Z.h;if(y){const et=T?S-4.5:S+.6;if(U<et)continue}const B=Z.groundPoint;if(n.anchorClearDist>0&&Math.hypot(B[0]-n.anchorVec.x,B[1]-n.anchorVec.y,B[2]-n.anchorVec.z)<n.anchorClearDist||!v&&Math.hypot(B[0],B[1]-f,B[2])<22)continue;const V=Z.upNormal,H=B[0]-V[0]*A,q=B[1]-V[1]*A,j=B[2]-V[2]*A;jo.set(V[0],V[1],V[2]).normalize(),Eo.setFromUnitVectors(bs,jo),Sl.setFromAxisAngle(bs,E),Eo.multiply(Sl);const K=Al(m^Math.floor(L*1e5)^Math.floor(D*75e3)),at=.8+.45*((K>>>16)/65535),Q=C==="tree"&&!n.isMycelium;s.push({pool:Q?"tree"+K%3:C,variation:(K&65535)/65535,id:`${a}:${C}:${F}`,kind:C,px:H,py:q,pz:j,qx:Eo.x,qy:Eo.y,qz:Eo.z,qw:Eo.w,sx:R*at,sy:R*O,sz:R*(1.2-.2*at)})}},k=n.isBlame?2:n.isVacuum?6:5,_=n.isVacuum?2:n.isBlame?1:n.hasTrees?7:4,M=n.hasTrees?n.isMycelium?5:4:0,g=n.isCanyon||n.isBasalt||n.isIcyOrSalt?2:p()<.45?1:0,w=n.isCanyon?.34:n.isVacuum||n.isBlame?.08:.16;if(x("boulder",k,[1,2.9],.35,!1),x("flora",_,n.hasTrees?[1.2,2.7]:[.85,1.9],.22,n.isCoral),M>0&&x("tree",M,n.isMycelium?[1.3,2.6]:[1.35,2.85],.35,!1),g>0&&x("hoodoo",g,[1.05,2.25],.85,!1),p()<w&&x("arch",1,[1.5,2.75],1.25,!1),this.propCellCache.size>=512){const C=this.propCellCache.keys().next().value;C!==void 0&&this.propCellCache.delete(C)}return this.propCellCache.set(a,s),s}_updateStreamedProps(t,e=!1){if(!this.dynamicProps||!this.evaluator||!e&&t.distanceToSquared(this._lastPropUpdateCamPos)<144)return;this._lastPropUpdateCamPos.copy(t);const o=this.dynamicProps,a=this.getSurfaceInfoAtWorldPos(t),r=1-Ps(Qd,Kd,a.altitude);if(r<=.02){for(const v of o.pools)v.visible=!1,v.count=0;this._activeCellKeys.clear();return}const s=a.groundPoint,n=a.upNormal,u=Math.abs(n.y)<.9?Ml.set(0,1,0):Ml.set(1,0,0),l=Jd.crossVectors(u,n).normalize(),c=new z().crossVectors(n,l).normalize(),d=[];this._activeCellKeys.clear();const h=6,m=96;for(let v=-h;v<=h;v++)for(let y=-h;y<=h;y++){const S=y*m,x=v*m;if(S*S+x*x>650*650)continue;na.copy(s).addScaledVector(l,S).addScaledVector(c,x);const k=this._worldPosToPropCell(na.x,na.y,na.z),_=k.face<<20|k.ci<<10|k.cj;this._activeCellKeys.has(_)||(this._activeCellKeys.add(_),d.push(k))}const p=580,f=490;for(const v of o.pools)v.count=0;for(let v=0;v<d.length;v++){const y=d[v],S=this._getOrBuildPropCell(y.face,y.ci,y.cj);for(let x=0;x<S.length;x++){const k=S[x],_=Math.hypot(k.px-s.x,k.py-s.y,k.pz-s.z);if(_>p)continue;const M=r*(_<=f?1:Ps(p,f,_));if(M<=.02)continue;jo.set(k.px,k.py,k.pz),Eo.set(k.qx,k.qy,k.qz,k.qw),qa.set(k.sx*M,k.sy*M,k.sz*M),ja.compose(jo,Eo,qa);const g=o.far[k.pool],w=(k.kind==="tree"?285:165)+k.variation*65,C=g&&t.distanceToSquared(jo)>w*w?g:o.near[k.pool];if(C.count>=C.instanceMatrix.count)continue;const P=k.variation;o.hasTrees&&(k.kind==="tree"||k.kind==="flora")?di.setRGB(1.15+P*1.08,1.02+P*.38,1.13-P*.2):di.setScalar(.84+P*.32),C.setMatrixAt(C.count,ja),C.setColorAt(C.count,di),C.count++}}for(const v of o.pools)v.visible=v.count>0,v.visible&&(v.instanceMatrix.needsUpdate=!0,v.instanceColor.needsUpdate=!0,v.computeBoundingSphere())}_rescatterDynamicProps(t){this._updateStreamedProps(t,!0)}getDebugNearbyPropsSummary(t,e=260){if(!this.dynamicProps||!this.evaluator||!t)return{cellCount:0,props:[]};const a=this.getSurfaceInfoAtWorldPos(t).groundPoint,r=[];for(const s of this._activeCellKeys){const n=this.propCellCache.get(s);if(n)for(let u=0;u<n.length;u++){const l=n[u];Math.hypot(l.px-a.x,l.py-a.y,l.pz-a.z)<=e&&r.push({id:l.id,kind:l.kind,x:Number(l.px.toFixed(4)),y:Number(l.py.toFixed(4)),z:Number(l.pz.toFixed(4))})}}return{cellCount:this._activeCellKeys.size,props:r}}update(t,e,o,a=0,r=null,s=null){if(!this.evaluator||!this.terrainMat)return;this.frameCounter+=1;const n=!!(s!=null&&s.mobileLod);if(n!==this._mobileLod&&(this._mobileLod=n,this._lruLimit=n?260:ci,this._maxInflight=n?12:ui,this.maxLodDepth=n?Math.min(8,this._baseMaxLodDepth):this._baseMaxLodDepth),this.terrainMat.userData.updateUniforms(e,a,o,this._ringShadowInvMat,this._ringShadowParams),this.ocean){const M=this.ocean.mat.uniforms;o&&M.uSunDir.value.copy(o).normalize(),M.uTime.value=a,M.uRingShadowInvMat.value.copy(this._ringShadowInvMat),M.uRingShadowParams.value.copy(this._ringShadowParams)}this._blameRayMat&&(this._blameRayMat.uniforms.uTime.value=a),r&&(r.updateMatrixWorld(),kl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Cl.setFromProjectionMatrix(kl));const{R:u,isRingworld:l}=this.evaluator,c=e.length(),d=jo.copy(e).divideScalar(c||1);let h=0;if(!l&&(r!=null&&r.isPerspectiveCamera)&&c>u*1.2){const M=Math.min(globalThis.devicePixelRatio||1,(s==null?void 0:s.maxDpr)||1),w=(globalThis.innerHeight||1080)*M*((s==null?void 0:s.renderScale)||1)*r.projectionMatrix.elements[5]*u/Math.sqrt(c*c-u*u),C=(s==null?void 0:s.preset)==="mobile"||(s==null?void 0:s.preset)==="performance"||(s==null?void 0:s.preset)==="balanced"?1:2;h=$.clamp(Math.log2(w/215),0,C)*Ps(1.2,1.65,c/u)}const m=Math.ceil(Math.max(this._orbitDetail,h));let p=m;const f=Math.min(250,u*.08),v=!l&&c>u+f?(u-f*.85)/c:-1,y=v>-1?Math.acos($.clamp(v,-1,1)):Math.PI;for(const M of this.activeMeshes)M.visible=!1;this.activeMeshes.length=0,this.protectedKeys.clear();const S=M=>{if(this.protectedKeys.add(M.key),!l&&M.depth>=1&&c>u+f){const C=Math.acos($.clamp(d.dot(M.unitDir),-1,1)),P=M.edgeMeters*.78/u;if(C-P>y+.14)return}if(r&&M.depth>=1&&(Pl.set(M.center,M.boundingRadius),!Cl.intersectsSphere(Pl)))return;const g=Math.max(1,e.distanceTo(M.center)-M.edgeMeters*.28);if(M.depth<this.maxLodDepth&&(g<M.edgeMeters*Xd||M.depth<m)){const C=this._ensureChildren(M);for(let b=0;b<4;b++)this.protectedKeys.add(C[b].key);let P=!0;for(let b=0;b<4;b++){const A=C[b];if(A.state==="ready")this._touchLru(A.key,A);else{P=!1;const T=e.distanceTo(A.center);this._requestNode(A,T/Math.max(A.edgeMeters,1))}}if(P){for(let b=0;b<4;b++)S(C[b]);return}p=Math.min(p,M.depth)}M.state==="ready"&&M.mesh?(M.mesh.visible=!0,this.activeMeshes.push(M.mesh),this._touchLru(M.key,M)):this._requestNode(M,g/Math.max(M.edgeMeters,1))};for(const M of this.roots)S(M);this._flushWorkerQueue();const x=Math.min(h,Math.max(p,this._orbitDetail)),k=Math.min(Math.max(t,0),.05)*5;this._orbitDetail+=$.clamp(x-this._orbitDetail,-k,k);const _=l||this.evaluator.isBlameCrust?0:Ps(Math.max(1650,u*.45),Math.max(2550,u*1.1),c-u);this.terrainMat.userData.uniforms.uOrbit.value.set(l?0:2**this._orbitDetail/this.roots[0].edgeMeters,_),this._updateStreamedProps(e)}getSurfaceInfoAtWorldPos(t){if(!this.evaluator)return{groundRadius:2e4,altitude:t.length()-2e4,groundPoint:t.clone().normalize().multiplyScalar(2e4),upNormal:t.clone().normalize(),isWater:!1,isRingworld:!1,ringCenter:null};const e=this.evaluator.evaluateAtWorldPos(t.x,t.y,t.z);return{groundRadius:e.groundRadius,altitude:e.altitude,groundPoint:new z(e.groundPoint[0],e.groundPoint[1],e.groundPoint[2]),upNormal:new z(e.upNormal[0],e.upNormal[1],e.upNormal[2]),isWater:e.isWater,isRingworld:e.isRingworld,ringCenter:e.ringCenter?new z(e.ringCenter[0],e.ringCenter[1],e.ringCenter[2]):null}}getInitialOrbitSpawn(){const t=this.evaluator?this.evaluator.R:4200;if(this.evaluator?this.evaluator.isRingworld:!1){const c=Math.round(Math.max(1400,t*.34)),d=new z(0,c,Math.round(c*.48)),h=new z(0,t-c,-Math.round(c*.48)).normalize(),m=new z(0,-.02,-.999).normalize();return{position:d,up:h,forward:m}}const o=Math.round(Math.max(1050,t*.52)),a=new z(.04,1,.27).normalize(),r=this.getSurfaceInfoAtWorldPos(a.clone().multiplyScalar(t)),s=a.clone().multiplyScalar(r.groundRadius+o),n=a.clone(),u=new z(0,0,-1);u.addScaledVector(n,-u.dot(n)).normalize();const l=u.multiplyScalar(Math.cos(.64)).addScaledVector(n,-Math.sin(.64)).normalize();return{position:s,up:n,forward:l}}getSurfaceMegastructureAnchor(){var n,u;if(!this.evaluator)return{position:new z(0,2e4,-400),upNormal:new z(0,1,0),tangentQuat:new Ht,groundRadius:2e4};const t=this.evaluator.getAnchorInfo(),e=new z(...t.position),o=new z(...t.upNormal).normalize(),a=Number(((u=(n=this.planetSpec)==null?void 0:n.surfaceMegastructure)==null?void 0:u.yaw)??0),r=new Ht().setFromUnitVectors(bs,o),s=new Ht().setFromAxisAngle(bs,a);return r.multiply(s),{position:e,upNormal:o,tangentQuat:r,groundRadius:t.groundRadius}}setRingOccluder(t,e){t&&this._ringShadowInvMat.copy(t),e&&this._ringShadowParams.copy(e)}raycastPlanet(t){if(!t||!this.group.visible||this.activeMeshes.length===0)return null;const e=t.intersectObjects(this.activeMeshes,!1);if(!e||e.length===0)return null;const o=e[0],a=this.getSurfaceInfoAtWorldPos(o.point),r=o.face?o.face.normal.clone().transformDirection(o.object.matrixWorld).normalize():a.upNormal;return{hit:!0,point:a.groundPoint,distance:o.distance,normal:r}}dispose(){this._cancelPreparation(),this.generationId+=1,this._clearAllChunks(),this._clearPropsAndOcean(),this.terrainMat&&(this.terrainMat.dispose(),this.terrainMat=null),this.worker&&(this.worker.terminate(),this.worker=null),this.scene.remove(this.group)}}function ca(i,t,e,o,a){const r=new te;return r.setAttribute("position",new Yt(i,3)),r.setAttribute("normal",new Yt(t,3)),r.setAttribute("uv",new Yt(e,2)),r.setAttribute("aZone",new Yt(o,1)),a&&a.length>0&&r.setIndex(a),r}function Ro(i,t=0){if(!i.getAttribute("aZone")){const e=i.getAttribute("position").count,o=new Float32Array(e);o.fill(t),i.setAttribute("aZone",new Tt(o,1))}return i}function ut(i){let t=0,e=0;for(const h of i){if(!h)continue;Ro(h,0);const m=h.getAttribute("position");t+=m.count,e+=h.index?h.index.count:m.count}const o=new Float32Array(t*3),a=new Float32Array(t*3),r=new Float32Array(t*2),s=new Float32Array(t),n=t<=65535?new Uint16Array(e):new Uint32Array(e),u=[];let l=0,c=0;for(const h of i){if(!h)continue;const m=h.getAttribute("position"),p=h.getAttribute("normal"),f=h.getAttribute("uv"),v=h.getAttribute("aZone"),y=m.count;if(o.set(m.array,l*3),p&&a.set(p.array,l*3),f&&r.set(f.array,l*2),v&&s.set(v.array,l),h.index){const S=h.index.array;for(let x=0;x<S.length;x++)n[c++]=S[x]+l}else for(let S=0;S<y;S++)n[c++]=l+S;l+=y,u.push(c),h.dispose()}const d=new te;return d.setAttribute("position",new Tt(o,3)),d.setAttribute("normal",new Tt(a,3)),d.setAttribute("uv",new Tt(r,2)),d.setAttribute("aZone",new Tt(s,1)),d.setIndex(new Tt(n,1)),u.length>1&&(d.userData.partEnds=Uint32Array.from(u)),d}function ye(i,t,e=96,o=Math.PI*2,a=!0,r=0){const s=i,n=s.length,u=o>=Math.PI*1.998,l=Math.max(4,Math.round(e)),c=[],d=[],h=[],m=[],p=[],f=new Float32Array(n+1);for(let v=0;v<n;v++){const y=s[v],S=s[(v+1)%n];f[v+1]=f[v]+Math.hypot(S.dr-y.dr,S.dy-y.dy)}for(let v=0;v<n;v++){const y=s[v],S=s[(v+1)%n],x=S.dr-y.dr,k=S.dy-y.dy,_=Math.hypot(x,k);if(_<1e-6)continue;const M=k/_,g=-x/_,w=y.zone??0,C=c.length/3,P=Math.max(.05,t+y.dr),b=Math.max(.05,t+S.dr);for(let A=0;A<=l;A++){const T=A/l,F=r+T*o,L=Math.cos(F),D=Math.sin(F),E=F*t,R=L*M,O=D*M;c.push(L*P,y.dy,D*P),d.push(R,g,O),h.push(E,f[v]),m.push(w),c.push(L*b,S.dy,D*b),d.push(R,g,O),h.push(E,f[v+1]),m.push(w)}for(let A=0;A<l;A++){const T=C+A*2,F=T+1,L=T+2,D=T+3;p.push(T,F,L,F,D,L)}}if(!u&&a&&n>=3){let v=0;for(let _=0;_<n;_++){const M=s[_],g=s[(_+1)%n];v+=M.dr*g.dy-g.dr*M.dy}const y=v>=0?s:[...s].reverse(),S=y.map(_=>new ao(_.dr,_.dy)),x=Mc.triangulateShape(S,[]),k=(_,M)=>{const g=Math.cos(_),w=Math.sin(_),C=M?-1:1,P=-w*C,b=g*C,A=c.length/3;for(let T=0;T<y.length;T++){const F=y[T],L=Math.max(.05,t+F.dr);c.push(g*L,F.dy,w*L),d.push(P,0,b),h.push(F.dr,F.dy),m.push(1)}for(let T=0;T<x.length;T++){const[F,L,D]=x[T];M?p.push(A+F,A+D,A+L):p.push(A+F,A+L,A+D)}};k(r,!0),k(r+o,!1)}return ca(c,d,h,m,p)}function ue({height:i=40,rTop:t=4.5,rShaft:e=5,rBaseFlare:o=6.5,flareHeight:a=14,topFlare:r=0,topFlareHeight:s=8,radialSegs:n=36,heightSegs:u=24,flutingCount:l=0,flutingDepth:c=0,capTop:d=!0,capBottom:h=!1,zoneVal:m=0}={}){const p=[],f=[],v=[],y=[],S=[],x=Math.max(8,Math.round(n)),k=Math.max(4,Math.round(u)),_=(g,w)=>{const C=Math.max(0,Math.min(1,g/Math.max(i,1e-4)));let P=e+(t-e)*C;if(o>0&&a>0&&g<a){const b=1-g/a;P+=o*b*b*b}if(r>0&&s>0&&g>i-s){const b=(g-(i-s))/s;P+=r*b*b}if(l>0&&c>0){const b=a>0?Math.min(1,Math.max(0,(g-a*.25)/(a*.65))):1,A=.5-.5*Math.cos(w*l);P-=c*A*b}return Math.max(.05,P)};for(let g=0;g<=k;g++){const w=g/k,P=(w<.5?Math.pow(w*2,1.35)*.5:.5+(w-.5))*i,b=Math.max(.02,i*.002);for(let A=0;A<=x;A++){const F=A/x*Math.PI*2,L=Math.cos(F),D=Math.sin(F),E=_(P,F),R=_(Math.min(i,P+b),F),O=_(Math.max(0,P-b),F),W=(R-O)/Math.max(1e-4,Math.min(i,P+b)-Math.max(0,P-b)),G=.01,N=(_(P,F+G)-_(P,F-G))/(2*G),Z=N*L-E*D,U=N*D+E*L,B=W*L,V=1,H=W*D;let q=V*U-H*0,j=H*Z-B*U,K=B*0-V*Z;const at=Math.hypot(q,j,K)||1;q/=at,j/=at,K/=at,p.push(L*E,P,D*E),f.push(q,j,K),v.push(F*e,P),y.push(m)}}const M=x+1;for(let g=0;g<k;g++)for(let w=0;w<x;w++){const C=g*M+w,P=C+1,b=C+M,A=b+1;S.push(C,b,P,P,b,A)}if(d){const g=p.length/3;p.push(0,i,0),f.push(0,1,0),v.push(0,0),y.push(1);const w=p.length/3;for(let C=0;C<=x;C++){const P=C/x*Math.PI*2,b=_(i,P),A=Math.cos(P)*b,T=Math.sin(P)*b;p.push(A,i,T),f.push(0,1,0),v.push(A,T),y.push(1)}for(let C=0;C<x;C++)S.push(g,w+C+1,w+C)}if(h){const g=p.length/3;p.push(0,0,0),f.push(0,-1,0),v.push(0,0),y.push(1);const w=p.length/3;for(let C=0;C<=x;C++){const P=C/x*Math.PI*2,b=_(0,P),A=Math.cos(P)*b,T=Math.sin(P)*b;p.push(A,0,T),f.push(0,-1,0),v.push(A,T),y.push(1)}for(let C=0;C<x;C++)S.push(g,w+C,w+C+1)}return ca(p,f,v,y,S)}function js({points3D:i,deckWidth:t=18,deckDepth:e=3.8,parapetHeight:o=1.35,parapetThick:a=.55,lengthSegs:r=68,closed:s=!1}={}){const n=new xo(i.map(g=>g instanceof z?g:new z(g[0],g[1],g[2])),s,"catmullrom",.45),u=t*.5,l=u-a,c=Math.min(e*.42,u*.25),d=[{x:-l,y:0,zone:0},{x:l,y:0,zone:0},{x:l,y:o,zone:6},{x:u,y:o,zone:0},{x:u,y:-e+c,zone:6},{x:u-c*1.35,y:-e,zone:0},{x:-u+c*1.35,y:-e,zone:6},{x:-u,y:-e+c,zone:0},{x:-u,y:o,zone:6},{x:-l,y:o,zone:0}],h=d.length,m=new Float32Array(h+1);for(let g=0;g<h;g++){const w=d[g],C=d[(g+1)%h];m[g+1]=m[g]+Math.hypot(C.x-w.x,C.y-w.y)}const p=Math.max(8,Math.round(r)),f=n.getLength(),v=new z(0,1,0),y=[];for(let g=0;g<=p;g++){const w=g/p,C=n.getPointAt(w),P=n.getTangentAt(w).normalize(),b=new z().crossVectors(P,v);b.lengthSq()<1e-5?b.set(1,0,0):b.normalize();const A=new z().crossVectors(b,P).normalize();y.push({origin:C,right:b,up:A,uMetric:w*f})}const S=[],x=[],k=[],_=[],M=[];for(let g=0;g<h;g++){const w=d[g],C=d[(g+1)%h],P=C.x-w.x,b=C.y-w.y,A=Math.hypot(P,b);if(A<1e-5)continue;const T=-b/A,F=P/A,L=w.zone??0,D=S.length/3;for(let E=0;E<=p;E++){const R=y[E],O=R.right.x*T+R.up.x*F,W=R.right.y*T+R.up.y*F,G=R.right.z*T+R.up.z*F;S.push(R.origin.x+R.right.x*w.x+R.up.x*w.y,R.origin.y+R.right.y*w.x+R.up.y*w.y,R.origin.z+R.right.z*w.x+R.up.z*w.y),x.push(O,W,G),k.push(R.uMetric,m[g]),_.push(L),S.push(R.origin.x+R.right.x*C.x+R.up.x*C.y,R.origin.y+R.right.y*C.x+R.up.y*C.y,R.origin.z+R.right.z*C.x+R.up.z*C.y),x.push(O,W,G),k.push(R.uMetric,m[g+1]),_.push(L)}for(let E=0;E<p;E++){const R=D+E*2,O=R+1,W=R+2,G=R+3;M.push(R,O,W,O,G,W)}}return ca(S,x,k,_,M)}function er(i){const t=[],e=[],o=[],a=[],r=[],s=new z,n=new z,u=new z,l=new z,c=new z,d=new z,h=new z(0,1,0),m=new z;for(let p=0;p<i.length;p++){const f=i[p];Array.isArray(f.start)?s.set(f.start[0],f.start[1],f.start[2]):s.set(f.start.x,f.start.y,f.start.z),Array.isArray(f.end)?n.set(f.end[0],f.end[1],f.end[2]):n.set(f.end.x,f.end.y,f.end.z);const v=f.sagPower??(f.sag?Math.min(4.2,Math.max(1.8,1.9+f.sag/180)):2.6),y=f.halfWidth??(f.width?f.width*.5:1.45),S=Math.max(10,f.segs??28),x=(_,M)=>{const g=Math.pow(_,.88),w=Math.pow(Math.max(0,1-_),v);return M.set(s.x+(n.x-s.x)*g,n.y+(s.y-n.y)*w,s.z+(n.z-s.z)*g),M},k=t.length/3;for(let _=0;_<=S;_++){const M=_/S;x(M,u),x(Math.min(1,M+.01),l),_===S?(x(Math.max(0,M-.01),l),c.subVectors(u,l).normalize()):c.subVectors(l,u).normalize(),m.set(n.x-s.x,0,n.z-s.z),m.lengthSq()<1e-4?m.set(1,0,0):m.normalize(),d.crossVectors(c,m),d.lengthSq()<1e-4&&d.crossVectors(c,h),d.normalize();const g=new z().crossVectors(d,c).normalize(),w=.65+.55*(1-M*.45),C=y*w;t.push(u.x-d.x*C,u.y-d.y*C,u.z-d.z*C),e.push(g.x,g.y,g.z),o.push(M,0),a.push(0),t.push(u.x+d.x*C,u.y+d.y*C,u.z+d.z*C),e.push(g.x,g.y,g.z),o.push(M,1),a.push(0)}for(let _=0;_<S;_++){const M=k+_*2,g=M+1,w=M+2,C=M+3;r.push(M,g,w,g,C,w)}}return ca(t,e,o,a,r)}function lt({wBot:i=10,dBot:t=10,wTop:e=9,dTop:o=9,height:a=40,bevel:r=1,tiers:s=1,setbackRatio:n=.8,zoneFace:u=0,zoneBevel:l=1}={}){const c=[],d=Math.max(1,Math.min(5,Math.round(s)));let h=0;for(let m=0;m<d;m++){const p=m/d,f=(m+1)/d,v=Math.pow(n,m),y=a/d,S=$.lerp(i,e,p)*v,x=$.lerp(t,o,p)*v,k=$.lerp(i,e,f)*v,_=$.lerp(t,o,f)*v;c.push(rh(S,x,k,_,h,h+y,r*v,u,l)),h+=y}return c.length===1?c[0]:ut(c)}function rh(i,t,e,o,a,r,s,n,u){const l=[],c=[],d=[],h=[],m=[],p=(g,w,C)=>{const P=g*.5,b=w*.5,A=Math.min(C,P*.42,b*.42);return[[-P+A,b,n],[P-A,b,u],[P,b-A,n],[P,-b+A,u],[P-A,-b,n],[-P+A,-b,u],[-P,-b+A,n],[-P,b-A,u]]},f=p(i,t,s),v=p(e,o,s),y=Math.max(.01,r-a);let S=0;for(let g=0;g<8;g++){const w=(g+1)%8,[C,P,b]=f[g],[A,T]=f[w],[F,L]=v[g],[D,E]=v[w],R=Math.hypot(A-C,T-P);if(R<1e-5)continue;const O=A-C,W=0,G=T-P,N=F-C,Z=y,U=L-P;let B=W*U-G*Z,V=G*N-O*U,H=O*Z-W*N;const q=Math.hypot(B,V,H)||1;B/=q,V/=q,H/=q;const j=l.length/3;l.push(C,a,P,A,a,T,D,r,E,F,r,L),c.push(B,V,H,B,V,H,B,V,H,B,V,H),d.push(S,a,S+R,a,S+R,r,S,r),h.push(b,b,b,b),m.push(j,j+1,j+2,j,j+2,j+3),S+=R}const x=l.length/3;l.push(0,r,0),c.push(0,1,0),d.push(0,0),h.push(u);const k=l.length/3;for(let g=0;g<8;g++)l.push(v[g][0],r,v[g][1]),c.push(0,1,0),d.push(v[g][0],v[g][1]),h.push(u);for(let g=0;g<8;g++)m.push(x,k+g,k+(g+1)%8);const _=l.length/3;l.push(0,a,0),c.push(0,-1,0),d.push(0,0),h.push(u);const M=l.length/3;for(let g=0;g<8;g++)l.push(f[g][0],a,f[g][1]),c.push(0,-1,0),d.push(f[g][0],f[g][1]),h.push(u);for(let g=0;g<8;g++)m.push(_,M+(g+1)%8,M+g);return ca(l,c,d,h,m)}function Ee(i,t,e,o,a,r,s,n,u=2){const l=s.x-r.x,c=s.y-r.y,d=s.z-r.z,h=Math.hypot(l,c,d);if(h<1e-4)return;const m=new z(l/h,c/h,d/h),p=Math.abs(m.y)<.9?new z(0,1,0):new z(1,0,0),f=new z().crossVectors(m,p).normalize(),v=new z().crossVectors(m,f).normalize(),y=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let S=0;S<4;S++){const x=y[S],k=y[(S+1)%4],_=(x[0]+k[0])*.5,M=(x[1]+k[1])*.5,g=new z().addScaledVector(f,_).addScaledVector(v,M).normalize(),w=new z().copy(r).addScaledVector(f,x[0]*n).addScaledVector(v,x[1]*n),C=new z().copy(r).addScaledVector(f,k[0]*n).addScaledVector(v,k[1]*n),P=new z().copy(s).addScaledVector(f,k[0]*n).addScaledVector(v,k[1]*n),b=new z().copy(s).addScaledVector(f,x[0]*n).addScaledVector(v,x[1]*n),A=i.length/3;i.push(w.x,w.y,w.z,C.x,C.y,C.z,P.x,P.y,P.z,b.x,b.y,b.z),t.push(g.x,g.y,g.z,g.x,g.y,g.z,g.x,g.y,g.z,g.x,g.y,g.z),e.push(0,0,n*2,0,n*2,h,0,h),o.push(u,u,u,u),a.push(A,A+1,A+2,A,A+2,A+3)}}function lh({radius:i=1e3,width:t=80,height:e=50,bays:o=24,arcAngle:a=Math.PI*.5,chordThick:r=5,startAngle:s=0}={}){const n=[],u=[],l=[],c=[],d=[],h=Math.max(3,Math.round(o)),m=t*.5,p=e*.5,f=r*.5,v=(x,k,_)=>{const M=s+x/h*a,g=Math.max(1,i+k);return new z(Math.cos(M)*g,_,Math.sin(M)*g)},y=[[-m,-p],[m,-p],[m,p],[-m,p]];for(let x=0;x<h;x++){const k=y.map(([M,g])=>v(x,M,g)),_=y.map(([M,g])=>v(x+1,M,g));for(let M=0;M<4;M++)Ee(n,u,l,c,d,k[M],_[M],f*1.15,2),Ee(n,u,l,c,d,k[M],k[(M+1)%4],f*.85,2),(x+M)%2===0?Ee(n,u,l,c,d,k[M],_[(M+1)%4],f*.65,2):Ee(n,u,l,c,d,k[(M+1)%4],_[M],f*.65,2)}const S=y.map(([x,k])=>v(h,x,k));for(let x=0;x<4;x++)Ee(n,u,l,c,d,S[x],S[(x+1)%4],f*.85,2);return ca(n,u,l,c,d)}function ze({length:i=120,width:t=12,depth:e=12,bays:o=10,chordThick:a=.85}={}){const r=[],s=[],n=[],u=[],l=[],c=Math.max(2,Math.round(o)),d=t*.5,h=e*.5,m=a*.5,p=[[-d,-h],[d,-h],[d,h],[-d,h]];for(let f=0;f<c;f++){const v=f/c*i,y=(f+1)/c*i,S=p.map(([k,_])=>new z(k,v,_)),x=p.map(([k,_])=>new z(k,y,_));for(let k=0;k<4;k++)Ee(r,s,n,u,l,S[k],x[k],m*1.15,2),Ee(r,s,n,u,l,S[k],S[(k+1)%4],m*.8,2),(f+k)%2===0?Ee(r,s,n,u,l,S[k],x[(k+1)%4],m*.6,2):Ee(r,s,n,u,l,S[(k+1)%4],x[k],m*.6,2)}return ca(r,s,n,u,l)}function as(i=40,t=75,e=1.6){const o=i*.5,a=Math.max(e*2,i*.048),r=Math.max(e*2.4,i*.036),s=[],n=[],u=[],l=[],c=[],d=(g,w,C,P,b,A,T,F,L,D)=>{const E=g-P*.5,R=g+P*.5,O=w-b*.5,W=w+b*.5,G=C-A*.5,N=C+A*.5,Z=[{c:[[E,W,N],[R,W,N],[R,W,G],[E,W,G]],n:[0,1,0],z:T,u:[L,D]},{c:[[E,O,G],[R,O,G],[R,O,N],[E,O,N]],n:[0,-1,0],z:T,u:[L,D]},{c:[[R,O,N],[R,O,G],[R,W,G],[R,W,N]],n:[1,0,0],z:F,u:[D,L*.2]},{c:[[E,O,G],[E,O,N],[E,W,N],[E,W,G]],n:[-1,0,0],z:F,u:[D,L*.2]},{c:[[E,O,N],[R,O,N],[R,W,N],[E,W,N]],n:[0,0,1],z:F,u:[L,L*.2]},{c:[[R,O,G],[E,O,G],[E,W,G],[R,W,G]],n:[0,0,-1],z:F,u:[L,L*.2]}];for(const U of Z){const B=s.length/3,V=[[0,0],[U.u[0],0],[U.u[0],U.u[1]],[0,U.u[1]]];for(let H=0;H<4;H++)s.push(U.c[H][0],U.c[H][1],U.c[H][2]),n.push(U.n[0],U.n[1],U.n[2]),u.push(V[H][0],V[H][1]),l.push(U.z);c.push(B,B+1,B+2,B,B+2,B+3)}};d(0,0,0,a,r,t*.96,1,2,40,240);const h=6,m=t*.92,p=m/h,f=t*.016,v=p-f,y=a*.66,S=[.78,.96,1,1,.94,.72],x=Math.max(e*.38,i*.005),k=(g,w,C,P,b)=>{const A=Math.cos(P),T=Math.sin(P),F=w*A-C*T,L=w*T+C*A,D=Math.cos(b),E=Math.sin(b),R=g*D-F*E,O=g*E+F*D;return[R,O,L]},_=Math.max(f*.72,t*.009),M=r*.74;for(let g=0;g<=h;g++){const w=-m*.5+g*p,C=S[Math.min(h-1,g)],P=S[Math.max(0,g-1)],b=Math.max(a*1.4,o*Math.max(C,P)*.96);d(0,0,w,b*2,M,_,1,1,80,16)}for(let g=0;g<h;g++){const w=-m*.5+(g+.5)*p,C=Math.max(y+a*.8,o*S[g]),P=C-y,b=(g%2===0?1:-1)*.042+(g-2.5)*.014,A=g*80,T=(g+1)*80;for(const F of[-1,1]){const L=F*.075,D=F>0?y:-C,E=F>0?C:-y,R=-v*.5,O=v*.5,W=F>0?0:120,G=F>0?120:0,N=(V,H,q)=>{const[j,K,at]=k(V,H,q,b,L);return[j,K,at+w]},Z=(V,H,q)=>k(V,H,q,b,L);for(const V of[1,-1]){const[H,q,j]=Z(0,V,0),K=V*x,at=V>0?[[D,K,O,W,T],[E,K,O,G,T],[E,K,R,G,A],[D,K,R,W,A]]:[[D,K,R,W,A],[E,K,R,G,A],[E,K,O,G,T],[D,K,O,W,T]],Q=s.length/3;for(const et of at){const[nt,dt,wt]=N(et[0],et[1],et[2]);s.push(nt,dt,wt),n.push(H,q,j),u.push(et[3],et[4]),l.push(5)}c.push(Q,Q+1,Q+2,Q,Q+2,Q+3)}const U=(V,H,q,j,K,at)=>{const[Q,et,nt]=Z(K[0],K[1],K[2]),dt=[V,H,q,j],wt=[[0,0],[at,0],[at,6],[0,6]],bt=s.length/3;for(let Lt=0;Lt<4;Lt++){const[At,ht,zt]=N(dt[Lt][0],dt[Lt][1],dt[Lt][2]);s.push(At,ht,zt),n.push(Q,et,nt),u.push(wt[Lt][0],wt[Lt][1]),l.push(1)}c.push(bt,bt+1,bt+2,bt,bt+2,bt+3)},B=Math.max(20,P*.25);U([D,-x,O],[E,-x,O],[E,x,O],[D,x,O],[0,0,1],B),U([E,-x,R],[D,-x,R],[D,x,R],[E,x,R],[0,0,-1],B),U([E,-x,O],[E,-x,R],[E,x,R],[E,x,O],[1,0,0],80),U([D,-x,R],[D,-x,O],[D,x,O],[D,x,R],[-1,0,0],80)}}return ca(s,n,u,l,c)}function ch(i){let t=i>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function mo({radius:i=6700,startAngle:t=0,arcAngle:e=Math.PI/16,baseWidth:o=540,baseHeight:a=290,trenchWidth:r=165,trenchDepth:s=220,tierSeed:n=101,complexity:u=.72}={}){const l=ch(n),c=[],d=o*.5,h=a*.5,m=Math.min(a*.16,o*.1),p=Math.min(r*.5,h-m*1.45),f=Math.min(s,o*.52),v=Math.min(h*.34,h-m*1.35),y=Math.min(o*.16,o*.24),S=Math.sqrt((i+o*.6)/(8*.03)),x=Math.max(8,Math.ceil(e*Math.min(72,S))),k=[{dr:-d+m,dy:-h,zone:0},{dr:d-m,dy:-h,zone:0},{dr:d,dy:-h+m,zone:1},{dr:d,dy:-p-m*.4,zone:0},{dr:d-m*.5,dy:-p,zone:1},{dr:d-f,dy:-p*.88,zone:3},{dr:d-f,dy:p*.88,zone:3},{dr:d-m*.5,dy:p,zone:1},{dr:d,dy:p+m*.4,zone:0},{dr:d,dy:h-m,zone:1},{dr:d-m,dy:h,zone:0},{dr:-d+m,dy:h,zone:0},{dr:-d,dy:h-m,zone:1},{dr:-d,dy:v,zone:0},{dr:-d+y,dy:v*.82,zone:3},{dr:-d+y,dy:-v*.82,zone:3},{dr:-d,dy:-v,zone:0},{dr:-d,dy:-h+m,zone:1}];c.push(ye(k,i,x,e,!0,t));const _=u>.5?3+(l()>.45?1:0):2;for(let M=0;M<_;M++){const w=M%2===0?1:-1,C=.28+l()*.44,P=e*C,b=t+e*(.06+l()*Math.max(.05,.88-C)),A=o*(.36+l()*.34),T=(l()-.5)*(o-A)*.55,F=1+(l()>.35?1:0)+(l()>.72?1:0);let L=w*(h-2),D=A;for(let E=0;E<F;E++){const R=a*(.18+l()*.16)*Math.pow(.76,E),O=Math.min(R*.25,D*.14),W=D*.5,G=L,N=L+w*R,Z=Math.min(G,N),U=Math.max(G,N),B=E===F-1&&F>=2?3:0,V=[{dr:T-W,dy:Z,zone:0},{dr:T+W,dy:Z,zone:0},{dr:T+W,dy:U-O,zone:B},{dr:T+W-O,dy:U,zone:1},{dr:T-W+O,dy:U,zone:0},{dr:T-W,dy:U-O,zone:1}],H=P*Math.pow(.8,E);c.push(ye(V,i,Math.max(4,Math.ceil(H*Math.min(64,S))),H,!0,b+P*E*.08)),L=N-w*1.5,D*=.68}}for(let M=0;M<2;M++){const g=e*(.18+l()*.14),w=t+e*(M===0?.14:.62),C=M%2===0?1:-1,P=C>0?p+m*.5:-h+m*.8,b=C>0?h-m*.8:-p-m*.5;if(b-P>8){const A=o*.085,T=Math.min(A*.45,(b-P)*.22),F=[{dr:d-2,dy:P,zone:1},{dr:d+A-T,dy:P,zone:1},{dr:d+A,dy:P+T,zone:0},{dr:d+A,dy:b-T,zone:0},{dr:d+A-T,dy:b,zone:1},{dr:d-2,dy:b,zone:1}],L=Math.max(6,Math.ceil(g*Math.min(24,S)));c.push(ye(F,i,L,g,!0,w))}}return ut(c)}function Te({radius:i=6700,startAngle:t=0,arcAngle:e=Math.PI/8,width:o=480,height:a=260,bays:r=16,coreZone:s=5}={}){const n=[],u=Math.max(4,Math.round(r)),l=o*.48,c=a*.46,d=Math.min(a*.19,o*.14),h=-l*.22,m=d*.42,p=[{dr:h-m,dy:-d,zone:s},{dr:h+m,dy:-d,zone:1},{dr:h+d,dy:-m,zone:s},{dr:h+d,dy:m,zone:1},{dr:h+m,dy:d,zone:s},{dr:h-m,dy:d,zone:1},{dr:h-d,dy:m,zone:s},{dr:h-d,dy:-m,zone:1}];n.push(ye(p,i,Math.max(8,u),e,!0,t));const f=[],v=[],y=[],S=[],x=[],k=(b,A,T)=>{const F=t+b/u*e,L=Math.max(1,i+A);return new z(Math.cos(F)*L,T,Math.sin(F)*L)},_=Math.max(4.5,a*.036),M=_*.62,g=_*1.15,w=[[-l,-c],[l,-c],[l,-c*.46],[l*.12,-c*.42],[l*.12,c*.42],[l,c*.46],[l,c],[-l,c]],C=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0]];for(let b=0;b<u;b++){const A=w.map(([D,E])=>k(b,D,E)),T=w.map(([D,E])=>k(b+1,D,E));for(let D=0;D<w.length;D++)Ee(f,v,y,S,x,A[D],T[D],_,2);for(let D=0;D<C.length;D++){const[E,R]=C[D];(b+D)%2===0?Ee(f,v,y,S,x,A[E],T[R],M,2):Ee(f,v,y,S,x,A[R],T[E],M,2)}const F=b%2===0?1:2,L=b%2===0?g:_*.78;for(let D=0;D<C.length;D++){const[E,R]=C[D];Ee(f,v,y,S,x,A[E],A[R],L,F)}if(b%2===0){const D=k(b,h,d),E=k(b,h,-d),R=k(b,h+d,0);Ee(f,v,y,S,x,E,A[0],M*.95,1),Ee(f,v,y,S,x,E,A[1],M*.95,1),Ee(f,v,y,S,x,D,A[7],M*.95,1),Ee(f,v,y,S,x,D,A[6],M*.95,1),Ee(f,v,y,S,x,R,A[3],M*.85,1),Ee(f,v,y,S,x,R,A[4],M*.85,1)}}const P=w.map(([b,A])=>k(u,b,A));for(let b=0;b<C.length;b++){const[A,T]=C[b];Ee(f,v,y,S,x,P[A],P[T],g,1)}return n.push(ca(f,v,y,S,x)),ut(n)}function As({trenchSpan:i=175,depth:t=110,beamThick:e=14}={}){const o=[],a=i*.5,r=ze({length:i+e*2.4,width:e*1.4,depth:e*1.8,bays:8,chordThick:e*.18});r.translate(t*.35,-a-e*1.2,0),o.push(r);for(const n of[-1,1]){const u=lt({wBot:t*.85,dBot:e*2.2,wTop:t*.72,dTop:e*1.7,height:e*1.9,bevel:e*.32,tiers:1,zoneFace:1,zoneBevel:0});u.translate(0,n>0?a-e*.2:-a-e*1.7,0),o.push(u)}const s=lt({wBot:e*2.4,dBot:e*2.6,wTop:e*1.8,dTop:e*2,height:e*2.2,bevel:e*.3,tiers:1,zoneFace:0,zoneBevel:3});return s.translate(t*.42,-e*1.1,0),o.push(s),ut(o)}function ia({width:i=420,depth:t=520,height:e=1180}={}){const o=[],a=e*.5,r=lt({wBot:i,dBot:t*.86,wTop:i*.32,dTop:t*.36,height:a,bevel:i*.08,tiers:4,setbackRatio:.82,zoneFace:0,zoneBevel:1});o.push(r);const s=lt({wBot:i*.94,dBot:t*.82,wTop:i*.24,dTop:t*.28,height:a*.92,bevel:i*.08,tiers:3,setbackRatio:.78,zoneFace:0,zoneBevel:1});s.rotateZ(Math.PI),o.push(s);for(const c of[-1,1]){const d=lt({wBot:i*.76,dBot:t*.52,wTop:i*.62,dTop:t*.44,height:e*.14,bevel:i*.06,tiers:2,setbackRatio:.85,zoneFace:0,zoneBevel:3});d.translate(0,e*.12,c*t*.44),o.push(d)}const n=lt({wBot:i*1.12,dBot:t*.32,wTop:i*1.08,dTop:t*.28,height:e*.28,bevel:i*.04,tiers:1,zoneFace:3,zoneBevel:1});n.translate(0,-e*.14,0),o.push(n);const u=[[0,0,e*.42],[i*.14,t*.12,e*.28],[-i*.12,-t*.14,e*.24]];for(const[c,d,h]of u){const m=lt({wBot:i*.045,dBot:i*.045,wTop:i*.008,dTop:i*.008,height:h,bevel:i*.008,tiers:2,setbackRatio:.75,zoneFace:1,zoneBevel:2});m.translate(c,a*.88,d),o.push(m)}const l=ze({length:e*.38,width:i*.08,depth:i*.08,bays:10,chordThick:i*.012});return l.rotateZ(Math.PI),l.translate(0,-a*.84,0),o.push(l),ut(o)}function Xe({finCount:i=10,finSpan:t=240,finHeight:e=140,finThick:o=3.5,spacing:a=24}={}){const r=[],s=(i-1)*a+24,n=ze({length:s,width:o*4.5,depth:o*4.5,bays:Math.max(4,i),chordThick:o*.65});n.rotateX(Math.PI*.5),n.translate(0,0,-s*.5),r.push(n);for(let u=0;u<i;u++){const l=(u-(i-1)*.5)*a,c=lt({wBot:t,dBot:o,wTop:t*.82,dTop:o*.7,height:e,bevel:o*.35,tiers:1,zoneFace:4,zoneBevel:1});c.translate(t*.5,-e*.5,l);const d=c.getAttribute("position"),h=c.getAttribute("uv");for(let m=0;m<d.count;m++)h.setXY(m,Math.max(0,d.getX(m)),d.getY(m)+e*.5);h.needsUpdate=!0,r.push(c)}return ut(r)}function $c({width:i=110,length:t=175,thickness:e=14,bendAngle:o=.34}={}){const a=[],r=lt({wBot:i,dBot:t*.58,wTop:i*.72,dTop:t*.44,height:e,bevel:e*.35,tiers:1,zoneFace:0,zoneBevel:1});r.translate(0,-e*.5,-t*.24),a.push(r);const s=lt({wBot:i*.86,dBot:t*.52,wTop:i*.48,dTop:t*.34,height:e*.85,bevel:e*.3,tiers:1,zoneFace:0,zoneBevel:2});return s.rotateX(o),s.translate(i*.08,-e*.2,t*.22),a.push(s),ut(a)}function Ts({radius:i=420,height:t=360,topWidth:e=85,skirtWidth:o=220,skirtDrop:a=-48,radialSegs:r=64,buttressCount:s=16,arcAngle:n=Math.PI*2,startAngle:u=0}={}){const l=[],c=e*.5,d=Math.max(c+42,o*.62),h=Math.max(c+26,o*.42),m=c+(d-c)*.38,p=c+14,f=Math.min(18,e*.22),v=Math.min(14,e*.16),y=[{dr:-h,dy:a,zone:0},{dr:d,dy:a,zone:0},{dr:m,dy:t*.54,zone:1},{dr:p+6,dy:t*.62,zone:3},{dr:p-f,dy:t*.66,zone:3},{dr:p-f,dy:t*.8,zone:1},{dr:p,dy:t*.84,zone:0},{dr:c,dy:t-v,zone:6},{dr:c-v,dy:t,zone:6},{dr:-c+v,dy:t,zone:6},{dr:-c,dy:t-v,zone:3},{dr:-c,dy:t*.72,zone:1},{dr:-c-16,dy:t*.6,zone:0}];l.push(ye(y,i,Math.max(16,Math.round(r)),n,!0,u));const S=Math.max(0,Math.round(s)),x=n>=Math.PI*1.998,k=t*.86-a,_=d-c+34,M=Math.max(14,Math.min(34,i*n/Math.max(12,S*3.8)));for(let g=0;g<S;g++){const w=x?g/S:(g+.5)/S,C=u+w*n,P=lt({wBot:_,dBot:M,wTop:_*.28,dTop:M*.56,height:k,bevel:M*.18,tiers:2,setbackRatio:.86,zoneFace:0,zoneBevel:1}),b=i+c+_*.34;if(P.translate(b,a,0),P.rotateY(-C),l.push(P),g%2===0){const A=lt({wBot:e*.62,dBot:M*1.15,wTop:e*.36,dTop:M*.72,height:t*.2,bevel:M*.16,tiers:2,setbackRatio:.82,zoneFace:1,zoneBevel:6});A.translate(i,t-6,0),A.rotateY(-C),l.push(A)}}return ut(l)}function mi({width:i=180,depth:t=220,height:e=640,prowSpan:o=240,skirtDrop:a=-48}={}){const r=[],n=e*.24-a,u=lt({wBot:i*1.62,dBot:t*1.56,wTop:i*1.06,dTop:t*1.04,height:n,bevel:i*.1,tiers:2,setbackRatio:.88,zoneFace:0,zoneBevel:1});u.translate(0,a,0),r.push(u);const l=e*.2,c=lt({wBot:i,dBot:t,wTop:i*.74,dTop:t*.78,height:e-l,bevel:i*.08,tiers:3,setbackRatio:.9,zoneFace:0,zoneBevel:1});c.translate(0,l,0),r.push(c);for(const S of[-1,1]){const x=lt({wBot:i*.14,dBot:t*.62,wTop:i*.12,dTop:t*.54,height:e*.64,bevel:i*.025,tiers:1,zoneFace:3,zoneBevel:2});x.translate(S*i*.46,e*.24,0),r.push(x);for(const k of[-t*.34,t*.34]){const _=ze({length:e*.68,width:i*.09,depth:i*.09,bays:12,chordThick:i*.015});_.translate(S*i*.48,e*.22,k),r.push(_)}}const d=e*.56,h=e*.17,m=lt({wBot:i*.64,dBot:o,wTop:i*.72,dTop:o*.92,height:h,bevel:i*.07,tiers:2,setbackRatio:.92,zoneFace:0,zoneBevel:1});m.translate(0,d,t*.34+o*.42),r.push(m);const p=lt({wBot:i*.7,dBot:o*.78,wTop:i*.68,dTop:o*.76,height:h*.26,bevel:i*.02,tiers:1,zoneFace:3,zoneBevel:6});p.translate(0,d+h*.44,t*.34+o*.46),r.push(p);const f=e*.24;for(const S of[-1,1]){const x=lt({wBot:i*.12,dBot:o*.22,wTop:i*.1,dTop:o*.56,height:f,bevel:i*.02,tiers:1,zoneFace:2,zoneBevel:1});x.translate(S*i*.22,d-f+6,t*.42+o*.24),r.push(x)}const v=lt({wBot:i*.78,dBot:t*.8,wTop:i*.66,dTop:t*.68,height:e*.05,bevel:i*.05,tiers:1,zoneFace:6,zoneBevel:1});v.translate(0,e-4,0),r.push(v);const y=[[0,-t*.12,e*.26,i*.045],[i*.18,t*.1,e*.18,i*.032],[-i*.16,t*.14,e*.15,i*.028]];for(const[S,x,k,_]of y){const M=lt({wBot:_,dBot:_,wTop:_*.18,dTop:_*.18,height:k,bevel:_*.16,tiers:2,setbackRatio:.76,zoneFace:1,zoneBevel:2});M.translate(S,e+e*.03,x),r.push(M)}return ut(r)}const uh=["yggdrasil_world_tree","fusang_ten_suns_tree","jianmu_sky_pillar","cosmic_leviathan_fall","dark_bramble_canopy"],Xc=["jormungandr_world_serpent"],Me=new Dt,Ve=new Ht,$o=new po,Ze=new z;new z;const De=new z,dh=new z(0,1,0);function Wn(i,t,e,o,a){const r=new te;return r.setAttribute("position",new Yt(i,3)),r.setAttribute("normal",new Yt(t,3)),r.setAttribute("uv",new Yt(e,2)),r.setAttribute("aZone",new Yt(o,1)),a&&a.length>0&&r.setIndex(a),r.computeBoundingSphere(),r}function hh(i,t,e,o=0){const a=new Ma(i,t,e),r=a.getAttribute("uv"),s=a.getAttribute("normal");for(let n=0;n<r.count;n++){const u=Math.abs(s.getX(n)),l=Math.abs(s.getY(n)),c=u>.5?e:i,d=l>.5?e:t;r.setXY(n,r.getX(n)*c,r.getY(n)*d)}return Ro(a,o)}function es(i,t,e,o=12,a=0,r=!1){const s=new Ye(i,t,e,o,1,r),n=s.getAttribute("uv"),u=Math.max(.2,(i+t)*.5);for(let l=0;l<n.count;l++)n.setXY(l,n.getX(l)*Math.PI*2*u,n.getY(l)*e);return Ro(s,a)}function Wa(i,t=16,e=12,o=0){const a=new ie(i,t,e),r=a.getAttribute("uv");for(let s=0;s<r.count;s++)r.setXY(s,r.getX(s)*Math.PI*2*i,r.getY(s)*Math.PI*i);return Ro(a,o)}function or(i,t,e=10,o=0){const a=new $0(i,t,e,1),r=a.getAttribute("uv");for(let s=0;s<r.count;s++)r.setXY(s,r.getX(s)*Math.PI*i,r.getY(s)*t);return Ro(a,o)}function Se(i,{rStart:t=12,rEnd:e=4,radiusFn:o=null,radialSegs:a=16,lengthSegs:r=32,fluteCount:s=0,fluteAmp:n=0,fluteTwist:u=0,ridgeFreq:l=0,ridgeAmp:c=0,scaleX:d=1,scaleY:h=1,zoneVal:m=0,zoneFn:p=null,capStart:f=!1,capEnd:v=!0,closed:y=!1}={}){const S=i.map(j=>j instanceof z?j:new z(j[0],j[1],j[2])),x=new xo(S,y,"catmullrom",.45),k=Math.max(1,x.getLength()),_=Math.max(4,Math.round(r)),M=Math.max(5,Math.round(a)),g=[],w=[],C=[],P=[];for(let j=0;j<=_;j++){const K=j/_;g.push(x.getPointAt(K)),w.push(x.getTangentAt(K).normalize())}const b=w[0],A=Math.abs(b.y)<.9?new z(0,1,0):new z(1,0,0),T=new z().crossVectors(A,b).normalize(),F=new z().crossVectors(b,T).normalize();C.push(T),P.push(F);const L=new Ht;for(let j=1;j<=_;j++){L.setFromUnitVectors(w[j-1],w[j]);const K=C[j-1].clone().applyQuaternion(L);K.addScaledVector(w[j],-K.dot(w[j])).normalize();const at=new z().crossVectors(w[j],K).normalize();C.push(K),P.push(at)}const D=[],E=[],R=[],O=[],W=[];for(let j=0;j<=_;j++){const K=j/_,at=g[j],Q=C[j],et=P[j],nt=o?o(K):$.lerp(t,e,K),dt=K*k,wt=l>0?1+c*Math.sin(K*Math.PI*2*l):1;for(let bt=0;bt<=M;bt++){const At=bt/M*Math.PI*2;let ht=nt*wt;if(s>0&&n!==0){const Vt=1-.55*K;ht*=1+n*Vt*Math.cos(At*s+K*u*Math.PI*2)}ht=Math.max(.05,ht);const zt=Math.cos(At)*d,tt=Math.sin(At)*h,rt=at.x+(Q.x*zt+et.x*tt)*ht,Wt=at.y+(Q.y*zt+et.y*tt)*ht,Pt=at.z+(Q.z*zt+et.z*tt)*ht;D.push(rt,Wt,Pt),E.push(0,1,0),R.push(At*Math.max(.5,nt),dt),O.push(p?p(K,At):m)}}const G=M+1;for(let j=0;j<_;j++)for(let K=0;K<M;K++){const at=j*G+K,Q=at+1,et=at+G,nt=et+1;W.push(at,Q,et,Q,nt,et)}const N=new Float32Array(D.length),Z=new z,U=new z,B=new z,V=new z,H=new z,q=new z;for(let j=0;j<W.length;j+=3){const K=W[j],at=W[j+1],Q=W[j+2];Z.set(D[K*3],D[K*3+1],D[K*3+2]),U.set(D[at*3],D[at*3+1],D[at*3+2]),B.set(D[Q*3],D[Q*3+1],D[Q*3+2]),V.subVectors(U,Z),H.subVectors(B,Z),q.crossVectors(V,H),N[K*3]+=q.x,N[K*3+1]+=q.y,N[K*3+2]+=q.z,N[at*3]+=q.x,N[at*3+1]+=q.y,N[at*3+2]+=q.z,N[Q*3]+=q.x,N[Q*3+1]+=q.y,N[Q*3+2]+=q.z}for(let j=0;j<=_;j++){const K=j*G*3,at=(j*G+M)*3,Q=N[K]+N[at],et=N[K+1]+N[at+1],nt=N[K+2]+N[at+2];N[K]=N[at]=Q,N[K+1]=N[at+1]=et,N[K+2]=N[at+2]=nt}for(let j=0;j<D.length;j+=3){const K=Math.hypot(N[j],N[j+1],N[j+2])||1;E[j]=N[j]/K,E[j+1]=N[j+1]/K,E[j+2]=N[j+2]/K}if(v&&!y){const j=_,K=g[j],at=w[j],Q=D.length/3;D.push(K.x,K.y,K.z),E.push(at.x,at.y,at.z),R.push(0,k),O.push(m);const et=j*G;for(let nt=0;nt<M;nt++)W.push(Q,et+nt,et+nt+1)}if(f&&!y){const j=g[0],K=w[0].clone().negate(),at=D.length/3;D.push(j.x,j.y,j.z),E.push(K.x,K.y,K.z),R.push(0,0),O.push(m);for(let Q=0;Q<M;Q++)W.push(at,Q+1,Q)}return Wn(D,E,R,O,W)}function wr(i,{widthStart:t=6,widthEnd:e=1.5,lengthSegs:o=22,twistTurns:a=.6,zoneVal:r=1}={}){const s=new xo(i.map(S=>S instanceof z?S:new z(S[0],S[1],S[2])),!1,"catmullrom",.45),n=Math.max(1,s.getLength()),u=Math.max(6,o),l=[],c=[],d=[],h=[],m=[],p=new z(0,1,0),f=new z,v=new z,y=new z;for(let S=0;S<=u;S++){const x=S/u,k=s.getPointAt(x),_=s.getTangentAt(x).normalize();f.crossVectors(_,p),f.lengthSq()<1e-4?f.set(1,0,0):f.normalize(),v.crossVectors(f,_).normalize();const M=x*Math.PI*2*a,g=Math.cos(M),w=Math.sin(M),C=f.x*g+v.x*w,P=f.y*g+v.y*w,b=f.z*g+v.z*w;y.set(v.x*g-f.x*w,v.y*g-f.y*w,v.z*g-f.z*w).normalize();const A=$.lerp(t,e,x)*.5*(.75+.25*Math.sin(x*Math.PI));l.push(k.x-C*A,k.y-P*A,k.z-b*A),c.push(y.x,y.y,y.z),d.push(0,x*n),h.push(r),l.push(k.x+C*A,k.y+P*A,k.z+b*A),c.push(y.x,y.y,y.z),d.push(A*2,x*n),h.push(r)}for(let S=0;S<u;S++){const x=S*2;m.push(x,x+1,x+2,x+1,x+3,x+2)}return Wn(l,c,d,h,m)}function Fn({blades:i=7,spread:t=1,height:e=.65,droop:o=.22}={}){const a=[],r=[],s=[],n=[],u=[],l=(c,d,h,m)=>{const p=Math.cos(c),f=Math.sin(c),v=Math.cos(d),y=Math.sin(d),S=(C,P,b)=>{const A=P*v-b*y,T=P*y+b*v;return[(C*p+T*f)*h,A*h,(-C*f+T*p)*h]},x=[[0,0,0,.5,0,0],[-.48*t,.16*e,.42*t,0,.45,m],[.48*t,.16*e,.42*t,1,.45,m],[0,-o*e,1.08*t,.5,1,Math.min(6,m+1)]],k=x.map(C=>S(C[0],C[1],C[2])),_=new z(k[1][0]-k[0][0],k[1][1]-k[0][1],k[1][2]-k[0][2]),M=new z(k[3][0]-k[0][0],k[3][1]-k[0][1],k[3][2]-k[0][2]),g=new z().crossVectors(M,_).normalize(),w=a.length/3;for(let C=0;C<4;C++)a.push(k[C][0],k[C][1],k[C][2]),r.push(g.x,g.y,g.z),s.push(x[C][3],x[C][4]),n.push(x[C][5]);u.push(w,w+2,w+3,w,w+3,w+1)};for(let c=0;c<i;c++){const d=c/i*Math.PI*2+c%2*.28,h=.22+c%3*.24,m=.78+c%3*.16;l(d,h,m,c%2===0?0:1)}return l(.4,.85,.75,1),l(2.5,.92,.72,1),Wn(a,r,s,n,u)}function mh(i=10,t=2.2){return Se([[0,0,0],[t*.3,i*.45,t*.1],[t*1.15,i,0]],{rStart:t,rEnd:.12,radialSegs:7,lengthSegs:6,zoneVal:1,capEnd:!0})}function ph(){const i=[0,0,.65,-.16,.04,-.5,.16,.04,-.5,-.12,.03,.25,-.85,.22,-.15,-.15,.02,-.35,.12,.03,.25,.15,.02,-.35,.85,.22,-.15],t=new Array(i.length).fill(0);for(let r=0;r<9;r++)t[r*3+1]=1;return Wn(i,t,[.5,1,0,0,1,0,.5,.7,0,.2,.5,.1,.5,.7,.5,.1,1,.2],[0,0,0,1,1,1,1,1,1],[0,1,2,3,4,5,6,7,8])}const fh=`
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
`,vh=`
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

${la}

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
`,gh=`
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
`,yh=`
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

${la}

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
`,bh=`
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
`,xh=`
#include <common>
#include <packing>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyColor;
uniform vec3 uCoreGlow;
uniform vec3 uDeepColor;

${la}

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
`,wh=`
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
`,_h=`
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
`,Mh=`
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
`,Sh=`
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
`,Ch=`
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
`,kh=`
#include <common>
#include <packing>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uPlanetCenter;
uniform float uPlanetRadius;
uniform vec3 uPlanetBounceColor;

${la}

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
`;function _r(i){return{uCsmMap0:{value:null},uCsmMap1:{value:null},uCsmMap2:{value:null},uCsmMat0:{value:new Dt},uCsmMat1:{value:new Dt},uCsmMat2:{value:new Dt},uCsmBias:{value:new z(-3e-4,-42e-5,-6e-4)},uCsmNormalBias:{value:new z(.18,.65,2.2)},uCsmMapSizes:{value:new z(2048,2048,1024)},...i._csmUniforms||{}}}function Lo(i,t,e={}){const{shadowRecv:o=1,glowTint:a=5824767,side:r=ra}=e;return i._trackMat(new It({vertexShader:fh,fragmentShader:vh,side:r,uniforms:{..._r(i),uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uSunColor:{value:new ot(1.05,1,.94)},uSkyColor:{value:new ot(.28,.42,.62)},uGroundColor:{value:new ot(.14,.16,.18)},uStyle:{value:t},uShadowRecv:{value:o},uGlowTint:{value:new ot(a)}}}))}function Mr(i,{colorA:t=1728050,colorB:e=6469706,emissiveColor:o=0,emissiveGain:a=0,swayAmp:r=.35,shadowRecv:s=1}={}){return i._trackMat(new It({vertexShader:gh,fragmentShader:yh,side:Rt,uniforms:{..._r(i),uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uSunColor:{value:new ot(1.05,1,.94)},uSkyColor:{value:new ot(.28,.42,.62)},uGroundColor:{value:new ot(.14,.16,.18)},uLeafColorA:{value:new ot(t)},uLeafColorB:{value:new ot(e)},uEmissiveColor:{value:new ot(o)},uEmissiveGain:{value:a},uSwayAmp:{value:r},uShadowRecv:{value:s}}}))}function Qc(i,t=6878463,e=669782){const o=new It({vertexShader:bh,fragmentShader:xh,uniforms:{..._r(i),uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uSunColor:{value:new ot(1.05,1,.94)},uSkyColor:{value:new ot(.28,.42,.62)},uCoreGlow:{value:new ot(t)},uDeepColor:{value:new ot(e)}}});return o.userData.isWater=!0,i._trackMat(o)}function Dl(i,t=16774328,e=16736792,o=0){const a=new It({vertexShader:wh,fragmentShader:_h,uniforms:{uTime:{value:0},uCoreColor:{value:new ot(t)},uFlareColor:{value:new ot(e)},uPhase:{value:o}}});return a.userData.isWater=!0,i._trackMat(a)}function qs(i,{colorInner:t=2283775,colorRim:e=11862015,opacity:o=.78,gain:a=1.45,pulseAmp:r=.03,additive:s=!1}={}){return i._trackMat(new It({vertexShader:Mh,fragmentShader:Sh,transparent:!0,depthWrite:!1,blending:s?Et:Pn,side:Rt,uniforms:{uTime:{value:0},uColorInner:{value:new ot(t)},uColorRim:{value:new ot(e)},uOpacity:{value:o},uGain:{value:a},uPulseAmp:{value:r}}}))}function fe(i,t,e,o,a,r,s,n,u=0,l=0,c=0){const d=hh(t,e,o,n);u&&d.rotateX(u),l&&d.rotateY(l),c&&d.rotateZ(c),d.translate(a,r,s),i.push(d)}function We(i,t,e,o,a,r,s,n,u,l=0,c=0,d=0){const h=es(t,e,o,a,u);l&&h.rotateX(l),c&&h.rotateY(c),d&&h.rotateZ(d),h.translate(r,s,n),i.push(h)}function Kc(){const i=[];return We(i,.14,.18,2.2,6,0,1.1,0,1),fe(i,.65,.85,.65,0,2.45,0,3),We(i,.1,.72,.55,6,0,3.1,0,6),ut(i)}function $s(i=3.2,t=8){const e=[];fe(e,i,.32,t,0,0,0,0);const o=i*.46;for(const a of[-o,o])fe(e,.18,1.15,.18,a,.65,-t*.42,0),fe(e,.18,1.15,.18,a,.65,0,0),fe(e,.18,1.15,.18,a,.65,t*.42,0),fe(e,.14,.14,t,a,1.15,0,0),fe(e,.1,.1,t,a,.62,0,1);return ut(e)}function Ph(){const i=[],t=[-6.2,-2.6,2.6,6.2];for(let e=0;e<t.length;e++){const o=e===1||e===2?10.2:7.8;fe(i,1.3,1.2,1.3,t[e],.6,0,2),We(i,.42,.48,o,8,t[e],1.2+o*.5,0,6)}return fe(i,14.4,.85,.9,0,8.2,0,6),fe(i,6.8,.95,1,0,10.6,0,6),fe(i,7.6,.45,2.4,0,11.4,0,1),fe(i,4.4,.45,2,-4.4,8.9,0,1,0,0,.08),fe(i,4.4,.45,2,4.4,8.9,0,1,0,0,-.08),ut(i)}function Ah(){const i=[],t=Se([[0,.45,-4.5],[0,-.1,-2],[0,-.15,0],[0,-.1,2.2],[0,.65,4.6]],{radiusFn:e=>.18+Math.sin(e*Math.PI)*1.15,radialSegs:8,lengthSegs:8,scaleX:1.2,scaleY:.48,zoneVal:0,capStart:!0,capEnd:!0});return i.push(t),fe(i,1.4,1.1,2.4,0,.72,-.3,0),We(i,.08,.1,2.2,6,0,1.1,3.3,1),fe(i,.42,.55,.42,0,2.25,3.3,3),ut(i)}function Jc(){const i=[];We(i,2.8,3,3.6,8,0,2.6,0,4),We(i,1.8,2.8,1.1,8,0,4.9,0,5);for(let t=0;t<4;t++){const e=t/4*Math.PI*2+.4;We(i,.2,.25,1.8,6,Math.cos(e)*2.5,.8,Math.sin(e)*2.5,1),fe(i,.9,.65,.25,Math.cos(e+.4)*2.85,2.7,Math.sin(e+.4)*2.85,3,0,-(e+.4)+Math.PI*.5,0)}return We(i,.08,.12,2.2,6,.8,6.2,.4,1),ut(i)}function t0(){const i=[];return We(i,1.7,2.6,9.6,10,0,4.8,0,2),We(i,2.1,2.1,.5,10,0,9.8,0,1),We(i,1.35,1.35,1.8,8,0,10.9,0,3),We(i,.15,1.85,1.4,8,0,12.4,0,6),ut(i)}function Th(){const i=[],t=Se([[0,1.6,-7],[0,.2,-3],[0,0,0],[0,.4,3.5],[0,2.4,7.2]],{radiusFn:e=>.25+Math.sin(e*Math.PI)*1.95,radialSegs:8,lengthSegs:8,scaleX:1.25,scaleY:.62,zoneVal:2,capStart:!0,capEnd:!0});return i.push(t),We(i,.16,.24,6.5,6,0,3.6,.4,2,.18,0,-.22),fe(i,4.2,.22,.22,0,5.4,.6,2,0,.2,-.15),ut(i)}function Il(i,t,e,o){const a=Lo(i,0,{glowTint:7794943}),r=Lo(i,5),s=Mr(i,{colorA:1463341,colorB:7259211,emissiveColor:2511902,emissiveGain:.22,swayAmp:.42}),n=Qc(i,7928063,537676),u=qs(i,{colorInner:15268863,colorRim:16777215,opacity:.85,gain:1.6,pulseAmp:0,additive:!0}),l=[],c=[],d=[{cx:0,cz:315,r:125,waterY:4.5,rimY:7.5},{cx:-285,cz:-180,r:100,waterY:6.5,rimY:9.5},{cx:290,cz:-165,r:110,waterY:5.5,rimY:8.5}];for(const E of d){const R=[{dr:-12,dy:-54,zone:6},{dr:30,dy:-54,zone:6},{dr:24,dy:E.rimY-2,zone:6},{dr:18,dy:E.rimY,zone:6},{dr:-5,dy:E.rimY,zone:6},{dr:-8,dy:E.waterY-12,zone:0}],O=ye(R,E.r,48,Math.PI*2,!1,0);O.translate(E.cx,0,E.cz),l.push(O);const W=i._trackGeo(new Ca(E.r-3,48));W.rotateX(-Math.PI*.5),i._addMesh(W,n,t,!0).position.set(E.cx,E.waterY,E.cz),i._registerAnnulusDeck(E.cx,E.cz,E.r-5,E.r+24,E.rimY)}const h=ue({height:76,rTop:95,rShaft:145,rBaseFlare:175,flareHeight:55,radialSegs:28,heightSegs:10,zoneVal:0});h.translate(0,-58,0),l.push(h);const m=[[0,-52,0],[12,320,-10],[-18,860,22],[15,1480,-16],[-8,2050,12],[0,2580,0]],p=new xo(m.map(E=>new z(E[0],E[1],E[2])));l.push(Se(m,{radiusFn:E=>{const R=Math.pow(Math.max(0,1-E*4.2),2.5)*65;return 62*(1-E*.72)+R},radialSegs:28,lengthSegs:52,fluteCount:16,fluteAmp:.13,fluteTwist:.75,zoneVal:1,capEnd:!0}));for(let E=0;E<9;E++){const R=E/9*Math.PI*2+(o()-.5)*.16,O=320+o()*145,W=42+o()*52,G=Math.cos(R),N=Math.sin(R),Z=[[G*42,165+o()*55,N*42],[G*(O*.34),W,N*(O*.34)],[G*(O*.68),18+o()*16,N*(O*.68)],[G*O,-58,N*O]];l.push(Se(Z,{rStart:24,rEnd:7,radialSegs:12,lengthSegs:20,fluteCount:7,fluteAmp:.14,fluteTwist:.4,zoneVal:1}))}const f=[],v=(E,R,O)=>{for(let W=0;W<O;W++){const G=o()*Math.PI*2,N=Math.acos(2*o()-1),Z=R*Math.pow(o(),.45),U=E.x+Math.sin(N)*Math.cos(G)*Z,B=E.y+Math.cos(N)*Z*.52,V=E.z+Math.sin(N)*Math.sin(G)*Z,H=26+o()*32;f.push({x:U,y:B,z:V,sc:H,yaw:o()*Math.PI*2,tilt:(o()-.5)*.35})}};v(new z(0,2560,0),260,180);const y=9;for(let E=0;E<y;E++){const R=.42+E/y*.42,O=p.getPointAt(R),W=E/y*Math.PI*2+(o()-.5)*.25,G=520+o()*380,N=460+o()*320,Z=Math.cos(W),U=Math.sin(W),B=[O,new z(O.x+Z*G*.35,O.y+N*.38,O.z+U*G*.35),new z(O.x+Z*G*.72,O.y+N*.78,O.z+U*G*.72),new z(O.x+Z*G,O.y+N,O.z+U*G)];l.push(Se(B,{rStart:19*(1-R*.35),rEnd:4.5,radialSegs:10,lengthSegs:20,fluteCount:6,fluteAmp:.1,zoneVal:0}));const V=new xo(B);v(B[3],220,130);for(let H=0;H<3;H++){const q=.42+H*.24,j=V.getPointAt(q),K=W+(H%2===0?1:-1)*(.48+o()*.35),at=210+o()*140,Q=130+o()*110,et=new z(j.x+Math.cos(K)*at,j.y+Q,j.z+Math.sin(K)*at),nt=j.clone().lerp(et,.5).add(new z(0,38,0));l.push(Se([j,nt,et],{rStart:7.5,rEnd:1.8,radialSegs:7,lengthSegs:10,zoneVal:0})),v(et,165,95)}}i._addMesh(i._trackGeo(ut(l)),a,t,!0);const S=i._trackGeo(Fn({blades:7,spread:1,height:.65})),x=i._addInstanced(S,s,f.length,t,!0);for(let E=0;E<f.length;E++){const R=f[E];Ze.set(R.x,R.y,R.z),$o.set(R.tilt,R.yaw,0),Ve.setFromEuler($o),De.setScalar(R.sc),Me.compose(Ze,Ve,De),x.setMatrixAt(E,Me)}x.instanceMatrix.needsUpdate=!0;const k=520,_=i._trackGeo(Wa(1.6,6,5,0)),M=i._addInstanced(_,u,k,t,!0),g=[];for(let E=0;E<k;E++){const R=o()*Math.PI*2,O=110+o()*780;g.push({x:Math.cos(R)*O,z:Math.sin(R)*O,y0:40+o()*2100,speed:22+o()*28,sc:.6+o()*1.15})}const w=[],C=44;for(let E=0;E<C;E++){const R=E/C,O=(E+1)/C,W=R*Math.PI*4.5,G=O*Math.PI*4.5,N=12+R*115,Z=12+O*115,U=76-R*12,B=76-O*12,V=new z(Math.cos(W)*U,N,Math.sin(W)*U),H=new z(Math.cos(G)*B,Z,Math.sin(G)*B),q=V.clone().lerp(H,.5),j=V.distanceTo(H),K=Math.atan2(H.x-V.x,H.z-V.z),at=Math.asin($.clamp((Z-N)/Math.max(.1,j),-.8,.8)),Q=$s(3.2,j*1.04);Q.rotateX(-at),Q.rotateY(K),Q.translate(q.x,q.y,q.z),c.push(Q),fe(c,1.2,.6,12,q.x*.92,q.y-1.5,q.z*.92,0,0,Math.atan2(q.x,q.z),0),E%2===0&&w.push(q.clone().add(new z(Math.cos(W)*1.5,1.2,Math.sin(W)*1.5)))}for(let E=0;E<d.length;E++){const R=d[E],O=Math.atan2(R.cz,R.cx),W=12;for(let G=0;G<W;G++){const N=(G+.5)/W,Z=R.r*(.85-N*1.65),U=R.cx+Math.cos(O)*Z,B=R.cz+Math.sin(O)*Z,V=R.rimY+1.5+Math.sin(N*Math.PI)*5.5,H=$s(3.6,R.r*1.65/W);H.rotateY(O+Math.PI*.5),H.translate(U,V,B),c.push(H),G%3===1&&w.push(new z(U,V+1.2,B))}}i._addMesh(i._trackGeo(ut(c)),r,t,!0);const P=i._trackGeo(Kc()),b=i._addInstanced(P,r,w.length,t,!0);for(let E=0;E<w.length;E++)Me.makeTranslation(w[E].x,w[E].y,w[E].z),b.setMatrixAt(E,Me);b.instanceMatrix.needsUpdate=!0;const A=64,T=i._trackGeo(ph()),F=Lo(i,5,{side:Rt}),L=i._addInstanced(T,F,A,t,!0),D=[];for(let E=0;E<A;E++)D.push({radius:86+o()*145,yBase:42+o()*195,phase:o()*Math.PI*2,speed:(.14+o()*.14)*(o()>.5?1:-1),bob:4+o()*8,sc:1.2+o()*.65});i._animables.push(E=>{for(let R=0;R<k;R++){const O=g[R],W=((O.y0-E*O.speed)%2100+2100)%2100+20;Ze.set(O.x+Math.sin(E*.5+R)*6,W,O.z+Math.cos(E*.4+R)*6),Ve.identity(),De.set(O.sc,O.sc*1.8,O.sc),Me.compose(Ze,Ve,De),M.setMatrixAt(R,Me)}M.instanceMatrix.needsUpdate=!0;for(let R=0;R<A;R++){const O=D[R],W=O.phase+E*O.speed,G=Math.cos(W)*O.radius,N=Math.sin(W)*O.radius,Z=O.yBase+Math.sin(E*1.8+O.phase)*O.bob,U=O.speed>0?-W:-W+Math.PI;Ze.set(G,Z,N),$o.set(0,U,Math.sin(E*7.5+O.phase)*.28),Ve.setFromEuler($o),De.setScalar(O.sc),Me.compose(Ze,Ve,De),L.setMatrixAt(R,Me)}L.instanceMatrix.needsUpdate=!0})}function zh(i,t,e,o){const a=Lo(i,1,{glowTint:16746530}),r=Lo(i,5),s=Mr(i,{colorA:9382678,colorB:15114030,emissiveColor:9057288,emissiveGain:.35,swayAmp:.25}),n=i._createPoolWaterMat(e,440),u=[],l=[],c=440,d=[{dr:-15,dy:-56,zone:2},{dr:42,dy:-56,zone:2},{dr:34,dy:6,zone:2},{dr:26,dy:8,zone:6},{dr:-6,dy:8,zone:6},{dr:-10,dy:-10,zone:2}];u.push(ye(d,c,64,Math.PI*2,!1,0));const h=i._trackGeo(new Ca(c-3,64));h.rotateX(-Math.PI*.5),i._addMesh(h,n,t,!0).position.set(0,4,0);const p=lt({wBot:260,dBot:260,wTop:215,dTop:215,height:66,bevel:62,tiers:2,setbackRatio:.86,zoneFace:2,zoneBevel:6});p.translate(0,-56,0),u.push(p),i._registerCircleDeck(0,0,105,10);const f=2.4,v=2150,y=[];for(const G of[0,1]){const N=G*Math.PI,Z=[],U=28;for(let B=0;B<=U;B++){const V=B/U,H=-48+V*(v+48),q=(1-V*.72)*(V<.08?48:42)*Math.sin(Math.min(1,V*5)*Math.PI*.5),j=N+V*Math.PI*2*f;Z.push([Math.cos(j)*q,H,Math.sin(j)*q])}u.push(Se(Z,{radiusFn:B=>36*(1-B*.74)+Math.pow(Math.max(0,1-B*4.5),2)*28,radialSegs:20,lengthSegs:48,fluteCount:10,fluteAmp:.11,fluteTwist:.8,ridgeFreq:18,ridgeAmp:.04,zoneVal:1}))}for(let G=0;G<8;G++){const N=G/8*Math.PI*2+.2;u.push(Se([[Math.cos(N)*32,95,Math.sin(N)*32],[Math.cos(N)*76,26,Math.sin(N)*76],[Math.cos(N)*116,-48,Math.sin(N)*116]],{rStart:16,rEnd:5,radialSegs:10,lengthSegs:14,zoneVal:1}))}const S=[];for(let G=0;G<9;G++){const N=Math.floor(G/3),Z=680+N*460+G%3*55,U=G*2.39996+.35,B=380-N*55+o()*45,V=Math.cos(U),H=Math.sin(U),q=[[V*24,Z,H*24],[V*(B*.45),Z-30,H*(B*.45)],[V*(B*.85),Z+65,H*(B*.85)],[V*B,Z+185,H*B]];u.push(Se(q,{rStart:15-N*2,rEnd:6,radialSegs:12,lengthSegs:20,ridgeFreq:8,ridgeAmp:.06,zoneVal:1}));const j=new z(V*B,Z+185,H*B),K=ye([{dr:-4,dy:0,zone:6},{dr:18,dy:0,zone:6},{dr:36,dy:22,zone:6},{dr:28,dy:26,zone:6},{dr:12,dy:8,zone:6}],18,24,Math.PI*2,!1,0);K.translate(j.x,j.y,j.z),u.push(K),S.push({pos:j.clone().add(new z(0,56,0)),radius:34,phase:G*1.1});for(let at=0;at<160;at++){const Q=.35+o()*.65,et=115*o(),nt=o()*Math.PI*2;y.push({x:j.x*Q+Math.cos(nt)*et,y:Z+75+(o()-.3)*120,z:j.z*Q+Math.sin(nt)*et,sc:18+o()*22,yaw:o()*Math.PI*2})}}const x=ye([{dr:-8,dy:-8,zone:6},{dr:8,dy:-8,zone:6},{dr:8,dy:8,zone:6},{dr:-8,dy:8,zone:6}],115,40,Math.PI*2,!1,0);x.rotateX(Math.PI*.5),x.translate(0,2330,0);const k=i._addMesh(i._trackGeo(x),a,t,!0);k.position.set(0,0,0),i._addMesh(i._trackGeo(ut(u)),a,t,!0);const _=i._trackGeo(Fn({blades:6,spread:1.05,height:.7})),M=i._addInstanced(_,s,y.length,t,!0);for(let G=0;G<y.length;G++){const N=y[G];Ze.set(N.x,N.y,N.z),$o.set(0,N.yaw,0),Ve.setFromEuler($o),De.setScalar(N.sc),Me.compose(Ze,Ve,De),M.setMatrixAt(G,Me)}M.instanceMatrix.needsUpdate=!0;const g=i._trackGeo(Wa(1,24,18,0)),w=[];for(let G=0;G<S.length;G++){const N=S[G],Z=Dl(i,16774084,16734740,N.phase),U=i._addMesh(g,Z,t,!0);U.position.copy(N.pos),U.scale.setScalar(N.radius),U.castShadow=!1,w.push({mesh:U,basePos:N.pos.clone(),phase:N.phase})}const C=Dl(i,16777215,16742168,7.7),P=i._addMesh(g,C,t,!0);P.position.set(0,2330,0),P.scale.setScalar(68),P.castShadow=!1;const b=330,A=40,T=[];for(let G=0;G<A;G++){const N=102+(G+.5)*(b/A),Z=$s(4.4,b/A+.2);Z.translate(0,8.2,N),l.push(Z),G%4===0&&(We(l,.7,1.1,22,8,-1.8,-2.5,N,2),We(l,.7,1.1,22,8,1.8,-2.5,N,2),T.push(new z(-2.1,9.4,N),new z(2.1,9.4,N)))}i._registerBoxDeck(0,102+b*.5,2.6,b*.5,8.2);const F=Ph();F.translate(0,8.2,424),l.push(F),i._addMesh(i._trackGeo(ut(l)),r,t,!0);const L=i._trackGeo(Kc()),D=i._addInstanced(L,r,T.length,t,!0);for(let G=0;G<T.length;G++)Me.makeTranslation(T[G].x,T[G].y,T[G].z),D.setMatrixAt(G,Me);D.instanceMatrix.needsUpdate=!0;const E=12,R=i._trackGeo(Ah()),O=i._addInstanced(R,r,E,t,!0),W=[];for(let G=0;G<E;G++){const N=.35+G/E*Math.PI*1.75,Z=175+o()*210;W.push({r:Z,a:N,speed:.018+o()*.02,phase:o()*6.28})}i._animables.push(G=>{for(let N=0;N<w.length;N++){const Z=w[N];Z.mesh.position.y=Z.basePos.y+Math.sin(G*1.1+Z.phase)*5}P.position.y=2330+Math.sin(G*.8)*12,k.rotation.z=G*.18;for(let N=0;N<E;N++){const Z=W[N],U=Z.a+G*Z.speed;Ze.set(Math.cos(U)*Z.r,4.1+Math.sin(G*1.7+Z.phase)*.22,Math.sin(U)*Z.r),$o.set(Math.sin(G*1.4+Z.phase)*.04,-U,Math.cos(G*1.2+Z.phase)*.05),Ve.setFromEuler($o),De.setScalar(1),Me.compose(Ze,Ve,De),O.setMatrixAt(N,Me)}O.instanceMatrix.needsUpdate=!0})}function Rh(i,t,e,o){const a=Lo(i,2,{shadowRecv:0,side:Rt}),r=Lo(i,5,{shadowRecv:1}),s=Mr(i,{colorA:683130,colorB:3994879,emissiveColor:1484996,emissiveGain:.55,swayAmp:.3,shadowRecv:0}),n=Qc(i,5433599,928330),u=[],l=[],c=[],d=[],h=[[0,-52,0],[0,600,0],[4,1400,-3],[-3,2200,4],[0,2850,0]];u.push(Se(h,{radiusFn:C=>52*(1-C*.54)+Math.pow(Math.max(0,1-C*6.5),2.2)*58,radialSegs:28,lengthSegs:48,fluteCount:12,fluteAmp:.08,fluteTwist:.35,zoneVal:0,capEnd:!0}));for(let C=0;C<9;C++){const P=C/9*Math.PI*2,b=Math.cos(P),A=Math.sin(P);u.push(Se([[b*45,110,A*45],[b*95+A*25,32,A*95-b*25],[b*145,-48,A*145]],{rStart:16,rEnd:4.5,radialSegs:10,lengthSegs:14,zoneVal:0}))}for(let C=0;C<18;C++){const P=280+C/18*2100,b=C*2.1,A=52*(1-P/2900*.54),T=180+o()*210,F=26+o()*38,L=[];for(let D=0;D<=5;D++){const E=D/5,R=b+E*.55,O=A+Math.pow(E,1.5)*F;L.push([Math.cos(R)*O,P-E*T,Math.sin(R)*O])}u.push(wr(L,{widthStart:9,widthEnd:2.2,lengthSegs:16,twistTurns:.45,zoneVal:1}))}for(let C=0;C<9;C++){const P=C/9*Math.PI*2,b=2580+C%3*110,A=[],T=10;for(let L=0;L<=T;L++){const D=L/T,E=P+D*1.45,R=26+D*410,O=b+Math.sin(D*Math.PI*.85)*220+D*160;A.push([Math.cos(E)*R,O,Math.sin(E)*R])}u.push(Se(A,{rStart:14,rEnd:3.5,radialSegs:10,lengthSegs:22,zoneVal:0}));const F=new xo(A.map(L=>new z(L[0],L[1],L[2])));for(let L=0;L<140;L++){const D=F.getPointAt(.25+o()*.75);d.push({x:D.x+(o()-.5)*120,y:D.y+(o()-.5)*75,z:D.z+(o()-.5)*120,sc:22+o()*24,yaw:o()*Math.PI*2})}for(let L=0;L<12;L++){const D=F.getPointAt(.3+L/12*.68);l.push({x:D.x+(o()-.5)*45,y:D.y+18+o()*24,z:D.z+(o()-.5)*45,sc:10+o()*8}),c.push({x:D.x+(o()-.5)*40,y:D.y-16-o()*20,z:D.z+(o()-.5)*40,sc:6.5+o()*5})}}const m=i._addMesh(i._trackGeo(ut(u)),a,t,!0);m.castShadow=!1,m.receiveShadow=!1;const p=i._trackGeo(Fn({blades:8,spread:1.1,height:.45,droop:.35})),f=i._addInstanced(p,s,d.length,t,!0);f.castShadow=!1,f.receiveShadow=!1;for(let C=0;C<d.length;C++){const P=d[C];Ze.set(P.x,P.y,P.z),$o.set(0,P.yaw,0),Ve.setFromEuler($o),De.setScalar(P.sc),Me.compose(Ze,Ve,De),f.setMatrixAt(C,Me)}f.instanceMatrix.needsUpdate=!0;const v=i._trackGeo(Fn({blades:5,spread:.9,height:.55,droop:-.2})),y=v.getAttribute("aZone");for(let C=0;C<y.count;C++)y.setX(C,4);const S=i._addInstanced(v,a,l.length,t,!0);S.castShadow=!1,S.receiveShadow=!1;for(let C=0;C<l.length;C++){const P=l[C];Ze.set(P.x,P.y,P.z),Ve.identity(),De.setScalar(P.sc),Me.compose(Ze,Ve,De),S.setMatrixAt(C,Me)}S.instanceMatrix.needsUpdate=!0;const x=i._trackGeo(Wa(1,12,10,6)),k=i._addInstanced(x,a,c.length,t,!0);k.castShadow=!1,k.receiveShadow=!1;for(let C=0;C<c.length;C++){const P=c[C];Ze.set(P.x,P.y,P.z),Ve.identity(),De.set(P.sc,P.sc*1.25,P.sc),Me.compose(Ze,Ve,De),k.setMatrixAt(C,Me)}k.instanceMatrix.needsUpdate=!0;const _=[],M=lt({wBot:420,dBot:420,wTop:360,dTop:360,height:60,bevel:95,tiers:2,setbackRatio:.9,zoneFace:2,zoneBevel:6});M.translate(0,-54,0),_.push(M),i._registerAnnulusDeck(0,0,105,185,6);const g=i._trackGeo(new To(155,185,56));g.rotateX(-Math.PI*.5),i._addMesh(g,n,t,!0).position.set(0,6.2,0);for(let C=0;C<12;C++){const P=C/12*Math.PI*2,b=Math.cos(P)*145,A=Math.sin(P)*145;fe(_,3.6,1,2.2,b,6.5,A,2,0,-P,0),fe(_,2.6,7.2,1.1,b,10.6,A,2,0,-P,0),fe(_,3,.8,1.5,b,14.5,A,6,0,-P,0)}for(let C=0;C<4;C++){const P=C/4*Math.PI*2+Math.PI*.25,b=Math.cos(P)*195,A=Math.sin(P)*195;fe(_,9,1.2,9,b,6.6,A,2);for(const T of[-3.2,3.2])for(const F of[-3.2,3.2])We(_,.35,.4,5.2,8,b+T,9.8,A+F,6);We(_,.3,6.6,3,8,b,13.8,A,1)}i._addMesh(i._trackGeo(ut(_)),r,t,!0)}function Bh(i,t,e,o){const a=Lo(i,3),r=Lo(i,5),s=qs(i,{colorInner:821416,colorRim:7798783,opacity:.9,gain:1.55,pulseAmp:.025}),n=qs(i,{colorInner:2025727,colorRim:12124159,opacity:.52,gain:1.75,pulseAmp:.01,additive:!0}),u=[],l=[],c=[],d=[],h=lt({wBot:390,dBot:1620,wTop:260,dTop:1460,height:66,bevel:85,tiers:2,setbackRatio:.84,zoneFace:2,zoneBevel:0});h.translate(0,-58,20),u.push(h);const m=[];for(let x=0;x<=24;x++){const k=x/24,_=-720+k*1160,M=Math.sin(k*Math.PI*1.4)*58,g=24+Math.sin(k*Math.PI*.9)*32;m.push(new z(M,g,_))}const p=new xo(m);for(let x=0;x<24;x++){const k=x/23,_=p.getPointAt(k),M=p.getTangentAt(k).normalize(),g=.65+Math.sin(k*Math.PI)*.65,w=Math.atan2(M.x,M.z),C=es(16*g,18*g,28*g,12,0);C.rotateX(Math.PI*.5),C.rotateY(w),C.translate(_.x,_.y,_.z),u.push(C);const P=Se([[_.x,_.y+8*g,_.z],[_.x-M.x*16*g,_.y+52*g,_.z-M.z*16*g],[_.x-M.x*32*g,_.y+88*g,_.z-M.z*32*g]],{rStart:9*g,rEnd:2.2*g,radialSegs:8,lengthSegs:8,zoneVal:3});u.push(P)}for(let x=0;x<14;x++){const k=.24+x/13*.64,_=p.getPointAt(k),M=135+Math.sin((x+1)/15*Math.PI)*85,g=140+Math.sin((x+1)/15*Math.PI)*85;for(const w of[-1,1]){const C=[[_.x+w*14,_.y+16,_.z],[_.x+w*M*.58,_.y+g*.92,_.z+18],[_.x+w*M,_.y+g*.35,_.z+26],[_.x+w*(M*.88),-48,_.z+18]];if(u.push(Se(C,{rStart:12,rEnd:7,radialSegs:12,lengthSegs:24,scaleX:1.35,scaleY:.72,zoneVal:x%2===0?3:0})),x%2===0)for(let P=0;P<3;P++){const b=_.x+w*(M*(.35+P*.22)),A=_.y+g*(.85-P*.16),T=_.z+14,F=45+o()*65;c.push(wr([[b,A,T],[b+(o()-.5)*8,A-F*.5,T+(o()-.5)*8],[b+(o()-.5)*12,A-F,T+(o()-.5)*12]],{widthStart:4.5,widthEnd:.6,lengthSegs:10,twistTurns:.3,zoneVal:0}))}if(o()>.3){const P=_.x+w*(M*(.45+o()*.4)),b=_.y+g*(.4+o()*.45),A=es(16+o()*18,4,7,12,0);A.rotateZ(w*.45),A.translate(P,b,_.z+18),l.push(A)}}}const f=[Se([[0,65,430],[0,92,560],[0,62,710],[0,32,815]],{radiusFn:x=>115*Math.sin((1-x*.72)*Math.PI*.5),radialSegs:16,lengthSegs:20,scaleX:1.05,scaleY:.68,zoneVal:3,capStart:!0,capEnd:!0})];for(const x of[-1,1]){f.push(Se([[x*55,110,510],[x*125,165,410],[x*175,215,280]],{rStart:24,rEnd:4,radialSegs:10,lengthSegs:16,zoneVal:3})),f.push(Se([[x*72,18,460],[x*64,8,620],[0,6,785]],{rStart:22,rEnd:10,radialSegs:10,lengthSegs:14,zoneVal:0}));for(let k=0;k<6;k++){const _=540+k*42,M=or(4.5,24,7,0);M.rotateX(Math.PI),M.translate(x*(66-k*8),42,_),f.push(M)}}u.push(...f);for(const x of[-1,1])u.push(Se([[0,24,-710],[x*65,85,-770],[x*125,155,-830]],{rStart:14,rEnd:3,radialSegs:8,lengthSegs:12,zoneVal:0}));for(let x=0;x<28;x++){const k=-480+o()*980,_=(o()-.5)*190,M=10+o()*22,g=es(M,M*.25,5+o()*6,12,0);g.translate(_,12+o()*26,k),l.push(g);const w=es(M*.16,M*.24,18+o()*22,8,0);w.translate(_,4+o()*10,k),l.push(w)}i._addMesh(i._trackGeo(ut(u)),a,t,!0),i._addMesh(i._trackGeo(ut(l)),s,t,!0),i._addMesh(i._trackGeo(ut(c)),n,t,!0);const v=8;fe(d,54,16,110,0,v-8,40,2),i._registerBoxDeck(0,40,27,55,v);const y=[[-14,16],[14,16],[-14,52],[14,52],[0,82]];for(const[x,k]of y){const _=Jc();_.translate(x,v,k),d.push(_)}for(let x=0;x<16;x++){const k=$s(3.2,8.8);k.translate(0,v+.5,-25+x*8.8),d.push(k)}for(const x of[-9,9])fe(d,1.2,22,1.2,x,v+11,28,5);fe(d,22,1.6,1.8,0,v+22,28,5);const S=[];for(const[x,k,_]of[[-22,6,-55],[22,6,55],[-22,74,-55],[22,74,55]]){We(d,.25,.45,11,6,x,v+5.5,k,1),fe(d,1.4,1,1.4,x,v+11.2,k,3);const M=es(16,.8,120,12,0,!0);M.translate(0,60,0),M.rotateZ(_>0?-.45:.45),M.translate(x,v+11.2,k),S.push(M)}i._addMesh(i._trackGeo(ut(d)),r,t,!0),i._addMesh(i._trackGeo(ut(S)),n,t,!0)}function Fh(i,t,e,o){const a=Lo(i,4),r=Lo(i,5),s=qs(i,{colorInner:2003080,colorRim:16762478,opacity:.72,gain:1.45,pulseAmp:.035}),n=qs(i,{colorInner:16771230,colorRim:6484735,opacity:.92,gain:2.1,pulseAmp:.06,additive:!0}),u=[],l=[],c=[],d=[],h=[],m=lt({wBot:1120,dBot:1120,wTop:980,dTop:980,height:60,bevel:240,tiers:1,zoneFace:3,zoneBevel:3});m.translate(0,-56,0),u.push(m);for(let C=0;C<18;C++){const P=C/18*Math.PI*2+(o()-.5)*.2,b=P+Math.PI*(.68+o()*.55),A=260+o()*290,T=280+o()*340,F=380+o()*410,L=(o()-.5)*260,D=[[Math.cos(P)*A,-54,Math.sin(P)*A],[Math.cos(P)*(A*.65)+L*.4,F*.65,Math.sin(P)*(A*.65)],[L*.5,F,-L*.4],[Math.cos(b)*(T*.65),F*.58,Math.sin(b)*(T*.65)+L*.4],[Math.cos(b)*T,-54,Math.sin(b)*T]],E=new xo(D.map(R=>new z(R[0],R[1],R[2])));u.push(Se(D,{radiusFn:R=>16+Math.sin(R*Math.PI)*14,radialSegs:12,lengthSegs:34,fluteCount:5,fluteAmp:.18,fluteTwist:2.2,zoneVal:0}));for(let R=0;R<16;R++){const O=.12+R/16*.76,W=E.getPointAt(O),G=E.getTangentAt(O).normalize(),N=new z(o()-.5,o()-.5,o()-.5).cross(G).normalize(),Z=new Ht().setFromUnitVectors(dh,N);if(l.push({pos:W.clone().addScaledVector(N,14),quat:Z,sc:.9+o()*.9}),R%3===0&&W.y>110){const U=55+o()*95;d.push(wr([[W.x,W.y-10,W.z],[W.x+(o()-.5)*14,W.y-U*.5,W.z+(o()-.5)*14],[W.x+(o()-.5)*20,W.y-U,W.z+(o()-.5)*20]],{widthStart:4.5,widthEnd:.5,lengthSegs:10,twistTurns:.5,zoneVal:0}))}}}for(let C=0;C<9;C++){const P=C/9*Math.PI*2+.3,b=C===0?0:125+o()*210,A=Math.cos(P)*b,T=Math.sin(P)*b,F=90+o()*290,L=C===0?88:38+o()*44,D=Wa(L,18,14,0);D.translate(A,F,T),c.push(D);const E=Wa(L*.45,12,10,1);E.translate(A,F,T),d.push(E)}i._addMesh(i._trackGeo(ut(u)),a,t,!0),i._addMesh(i._trackGeo(ut(c)),s,t,!0),i._addMesh(i._trackGeo(ut(d)),n,t,!0);const p=i._trackGeo(mh(14,3.2)),f=i._addInstanced(p,a,l.length,t,!0);for(let C=0;C<l.length;C++){const P=l[C];De.setScalar(P.sc),Me.compose(P.pos,P.quat,De),f.setMatrixAt(C,Me)}f.instanceMatrix.needsUpdate=!0;const v=45,y=i._trackGeo(Wa(3.2,10,8,0)),S=i._addInstanced(y,n,v,t,!0),x=[];for(let C=0;C<v;C++){const P=o()*Math.PI*2,b=40+o()*360;x.push({cx:Math.cos(P)*b,cy:35+o()*420,cz:Math.sin(P)*b,phase:o()*Math.PI*2,sc:.75+o()*1.35})}const k=220,_=320,M=4;We(h,26,32,60,12,k,M-30,_,2),i._registerCircleDeck(k,_,24,M);const g=Jc();g.translate(k-7,M,_+5),h.push(g);const w=t0();w.scale(1.15,1.25,1.15),w.translate(k+7,M,_-4),h.push(w);for(let C=0;C<7;C++){const P=$s(2.8,7.5);P.rotateY(-.62),P.translate(k-16-C*4.4,M+.6,_-22-C*6),h.push(P)}i._addMesh(i._trackGeo(ut(h)),r,t,!0),i._animables.push(C=>{for(let P=0;P<v;P++){const b=x[P];Ze.set(b.cx+Math.sin(C*.42+b.phase)*18,b.cy+Math.cos(C*.55+b.phase)*14,b.cz+Math.sin(C*.38+b.phase*1.3)*18),Ve.identity(),De.setScalar(b.sc),Me.compose(Ze,Ve,De),S.setMatrixAt(P,Me)}S.instanceMatrix.needsUpdate=!0})}function Ll(i,t,e,o,a,r){const s=Math.round(t*1.12),n=Math.round(t*.036),u=new Ct;u.position.set(0,0,0),u.rotation.set(.36,.22,-.24),i.group.add(u);const l=new Ct;u.add(l);const c=i._csmUniforms||{},d=i._trackMat(new It({vertexShader:Ch,fragmentShader:kh,side:ra,uniforms:{uCsmMap0:{value:null},uCsmMap1:{value:null},uCsmMap2:{value:null},uCsmMat0:{value:new Dt},uCsmMat1:{value:new Dt},uCsmMat2:{value:new Dt},uCsmBias:{value:new z(-3e-4,-42e-5,-6e-4)},uCsmNormalBias:{value:new z(.18,.65,2.2)},uCsmMapSizes:{value:new z(2048,2048,1024)},...c,uTime:{value:0},uWaveAmp:{value:n*.55},uSunDir:{value:new z(.3,.7,-.6).normalize()},uPlanetCenter:{value:new z(0,0,0)},uPlanetRadius:{value:t},uPlanetBounceColor:{value:new ot(r||7252688)}}})),h=260,m=[];for(let w=0;w<h;w++){const C=w/h*Math.PI*2;m.push(new z(Math.cos(C)*s,0,Math.sin(C)*s))}const f=[Se(m,{radiusFn:w=>{const C=w>.84?1-(w-.84)/.16*.72:1,P=w<.05?1+(1-w/.05)*.25:1;return n*C*P},radialSegs:20,lengthSegs:h,ridgeFreq:72,ridgeAmp:.045,scaleX:1.05,scaleY:.88,zoneFn:(w,C)=>{const P=Math.sin(C);return P<-.45?2:P>.72?6:0},closed:!0})],v=96,y=lt({wBot:n*.22,dBot:n*1.45,wTop:n*.06,dTop:n*.45,height:n*1.15,bevel:n*.05,tiers:1,zoneFace:6,zoneBevel:6});for(let w=2;w<v-2;w++){const C=w/v,P=C*Math.PI*2,b=C>.84?1-(C-.84)/.16*.65:1,A=y.clone();A.scale(b,b,b),A.rotateX(.35),A.rotateY(-P),A.translate(Math.cos(P)*s,n*.75*b,Math.sin(P)*s),f.push(A)}y.dispose();const S=[],x=Se([[s,n*.35,110],[s,n*.78,-60],[s,n*.58,-260],[s,n*.35,-430]],{radiusFn:w=>n*(1.32-w*.68),radialSegs:16,lengthSegs:18,scaleX:1.25,scaleY:.72,zoneVal:0,capStart:!0,capEnd:!0});S.push(x);const k=Se([[s,-n*.45,70],[s,-n*.62,-140],[s,-n*.28,-360]],{radiusFn:w=>n*(1.02-w*.58),radialSegs:14,lengthSegs:14,scaleX:1.15,scaleY:.55,zoneVal:2,capStart:!0,capEnd:!0});S.push(k);for(const w of[-1,1]){S.push(Se([[s+w*n*.75,n*.95,-40],[s+w*n*1.45,n*1.65,160],[s+w*n*1.95,n*2.15,360]],{rStart:n*.28,rEnd:n*.04,radialSegs:10,lengthSegs:14,zoneVal:4}));const C=Wa(n*.24,12,10,5);C.translate(s+w*n*1.08,n*.78,-120),S.push(C);for(let P=0;P<5;P++){const b=-180-P*52,A=or(n*.09,n*.46,8,4);A.rotateX(Math.PI),A.translate(s+w*n*(.68-P*.08),n*.12,b),S.push(A);const T=or(n*.075,n*.36,8,4);T.translate(s+w*n*(.58-P*.07),-n*.14,b+18),S.push(T)}}f.push(...S);const _=t0(),M=Th(),g=[.65,1.55,2.45,3.35,4.25,5.15];for(let w=0;w<g.length;w++){const C=g[w],P=Math.cos(C)*s,b=Math.sin(C)*s,A=n*.88,T=w%2===0?_.clone():M.clone();T.scale(1.6,1.6,1.6),T.rotateY(-C+.4),T.translate(P,A,b),f.push(T)}if(_.dispose(),M.dispose(),i._addMesh(i._trackGeo(ut(f)),d,l,!0),typeof i._createCitadelMat=="function"){const w=i._createCitadelMat(t,o||{eraState:"fractured",ethosIndex:1,complexity:.85,seedInt:333},r||7252688,!1),C=[],P=[.95,2.85,4.75];for(let b=0;b<P.length;b++){const A=P[b],T=n*1.55,F=mo({radius:T,startAngle:.15,arcAngle:Math.PI*1.72,baseWidth:n*.42,baseHeight:n*.48,trenchWidth:n*.22,trenchDepth:n*.18,tierSeed:((o==null?void 0:o.seedInt)||33)+b*97,complexity:.85});F.rotateZ(Math.PI*.5),F.rotateY(-A),F.translate(Math.cos(A)*s,0,Math.sin(A)*s),C.push(F);const L=Te({radius:T*1.18,coreZone:6,startAngle:0,arcAngle:Math.PI*2,width:n*.28,height:n*.3,bays:16});L.rotateZ(Math.PI*.5),L.rotateY(-A),L.translate(Math.cos(A)*s,0,Math.sin(A)*s),C.push(L)}i._addMesh(i._trackGeo(ut(C)),w,l,!0)}i._skyMeta={kind:"ring",anchor:u,ringGrp:l,radius:s,standoff:s*.45,elevation:s*.25},i._animables.push(w=>{l.rotation.y=w*e*.22})}function Eh(i,t,e,o,a){switch(t){case"yggdrasil_world_tree":Il(i,e,o,a);break;case"fusang_ten_suns_tree":zh(i,e,o,a);break;case"jianmu_sky_pillar":Rh(i,e,o,a);break;case"cosmic_leviathan_fall":Bh(i,e,o,a);break;case"dark_bramble_canopy":Fh(i,e,o,a);break;default:Il(i,e,o,a);break}}function Dh(i,t,e,o,a,r,s){switch(t){case"jormungandr_world_serpent":Ll(i,e,o,a,r,s);break;default:Ll(i,e,o,a,r,s);break}}const e0=["death_lines_void_filaments","dual_vector_foil_plane","four_d_fragment_bubble","precursor_star_roads","cosmic_string_rift"],Ih=["magnetosphere_aurora_harp"],io=new z;new z;new z;const Ao=new Dt,yo=new Ht,ps=new po,bo=new z,pi=new z(0,1,0),Qe=`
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
`,Sr=`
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
`,o0=`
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
`,Lh=`
#include <common>
#include <logdepthbuf_pars_fragment>

void main() {
  gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
  #include <logdepthbuf_fragment>
}
`,Nh=`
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
`,Gh=`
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
`,Wh=`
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
`,Oh=`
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
`,Uh=`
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
`,Hh=`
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
`,Vh=`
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
`,Nl=`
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
`,Gl=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform vec3 uColor;
uniform float uOpacity;

void main() {
  gl_FragColor = vec4(uColor, uOpacity);
  #include <logdepthbuf_fragment>
}
`,Zh=`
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
`,Wl=`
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
`,Yh=`
#include <common>
#include <logdepthbuf_pars_fragment>

void main() {
  gl_FragColor = vec4(0.004, 0.006, 0.015, 1.0);
  #include <logdepthbuf_fragment>
}
`,jh=`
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
`,a0=`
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
`,qh=`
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
`,$h=`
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
`,Xh=`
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
`,Qh=`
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
`,Kh=`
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
`;function Pe(i,t){return i._trackMat(new It(t))}function s0(i,t,e=0){const o=i.length,a=[],r=[],s=[],n=[],u=[],l=new z,c=new z,d=new z,h=new z(0,1,0);for(let p=0;p<o;p++){const f=p/Math.max(1,o-1),v=i[p];p<o-1?l.subVectors(i[p+1],v):l.subVectors(v,i[p-1]),l.lengthSq()<1e-6&&l.set(1,0,0),l.normalize(),c.crossVectors(l,h),c.lengthSq()<1e-4&&c.crossVectors(l,new z(1,0,0)),c.normalize(),d.crossVectors(c,l).normalize();const y=t(f)*.5;a.push(v.x-c.x*y,v.y-c.y*y,v.z-c.z*y),r.push(d.x,d.y,d.z),s.push(f,0),n.push(e),a.push(v.x+c.x*y,v.y+c.y*y,v.z+c.z*y),r.push(d.x,d.y,d.z),s.push(f,1),n.push(e)}for(let p=0;p<o-1;p++){const f=p*2,v=f+1,y=f+2,S=f+3;u.push(f,y,v,v,y,S)}const m=new te;return m.setAttribute("position",new Yt(a,3)),m.setAttribute("normal",new Yt(r,3)),m.setAttribute("uv",new Yt(s,2)),m.setAttribute("aZone",new Yt(n,1)),m.setIndex(u),m.computeBoundingSphere(),m}function Ol(i,t,e=24){const o=[];for(let a=0;a<3;a++){const r=a/3*Math.PI,s=Math.cos(r),n=Math.sin(r),u=[],l=[],c=[],d=[],h=[];for(let p=0;p<=e;p++){const f=p/e,v=(f-.5)*i;u.push(v,-t*s,-t*n),l.push(0,-n,s),c.push(f,0),d.push(0),u.push(v,t*s,t*n),l.push(0,-n,s),c.push(f,1),d.push(0)}for(let p=0;p<e;p++){const f=p*2;h.push(f,f+2,f+1,f+1,f+2,f+3)}const m=new te;m.setAttribute("position",new Yt(u,3)),m.setAttribute("normal",new Yt(l,3)),m.setAttribute("uv",new Yt(c,2)),m.setAttribute("aZone",new Yt(d,1)),m.setIndex(h),o.push(m)}return ut(o)}function Jh(i,t){const e=new Ua(i,2),o=e.getAttribute("position"),a=new Map,r=new z;for(let s=0;s<o.count;s++){r.fromBufferAttribute(o,s);const n=`${Math.round(r.x*10)},${Math.round(r.y*10)},${Math.round(r.z*10)}`;let u=a.get(n);if(u===void 0){const l=r.clone().normalize();u=.9+(Math.sin(l.x*4.3+l.y*3.1)*.14+Math.cos(l.z*5.2-l.x*2.7)*.12+(t()-.5)*.16),a.set(n,u)}r.multiplyScalar(u),o.setXYZ(s,r.x,r.y,r.z)}return e.computeVertexNormals(),Ro(e,0),e.computeBoundingSphere(),e}function tm(i,t,e,o,a=72,r=18,s=0){const n=[],u=[],l=[],c=[],d=[];for(let p=0;p<=r;p++){const f=p/r,v=$.lerp(e,o,f);for(let y=0;y<=a;y++){const S=y/a,x=(S-.5)*t+s,k=i+Math.sin(S*Math.PI*4+s)*65+Math.cos(S*Math.PI*7)*32,_=Math.cos(x),M=Math.sin(x);n.push(_*k,v,M*k),u.push(_,0,M),l.push(S,f),c.push(0)}}const h=a+1;for(let p=0;p<r;p++)for(let f=0;f<a;f++){const v=p*h+f,y=v+1,S=v+h,x=S+1;d.push(v,S,y,y,S,x)}const m=new te;return m.setAttribute("position",new Yt(n,3)),m.setAttribute("normal",new Yt(u,3)),m.setAttribute("uv",new Yt(l,2)),m.setAttribute("aZone",new Yt(c,1)),m.setIndex(d),m.computeBoundingSphere(),m}function em(i,t,e,o,a,r,s=7252688){switch(t){case"death_lines_void_filaments":return Ul(i,e,o,a,r,s);case"dual_vector_foil_plane":return om(i,e,o,a,r,s);case"four_d_fragment_bubble":return am(i,e,o,a,r,s);case"precursor_star_roads":return sm(i,e,o,a,r,s);case"cosmic_string_rift":return nm(i,e,o,a,r,s);default:return Ul(i,e,o,a,r,s)}}function Oa(i,t,e,o,a,r,s,{sectorCount:n=6,fullRing:u=!1,euler:l=[.22,-.35,.14],disableUmbra:c=!0}={}){if(!(i!=null&&i._createCitadelMat))return null;const d=i._createCitadelMat(i._planetRadius||4600,a||{eraState:"pristine",ethosIndex:0,complexity:.85,seedInt:777},r||7252688,c),h=new Ct;h.position.copy(e),h.rotation.set(l[0],l[1],l[2]),t.add(h);const m=Math.round(o*.16),p=Math.round(o*.105),f=[],v=[],y=Math.max(4,n),x=(u?Math.PI*2:Math.PI*1.45)/y;for(let k=0;k<y;k++){const _=k*x+.008,M=x-.016;k%4===1?v.push(Te({radius:o,coreZone:6,startAngle:_-.008,arcAngle:M+.016,width:m*.88,height:p*.88,bays:8})):f.push(mo({radius:o,startAngle:_,arcAngle:M,baseWidth:m,baseHeight:p,trenchWidth:p*.45,trenchDepth:m*.38,tierSeed:(((a==null?void 0:a.seedInt)||91)^Math.imul(k+5,2654435761))>>>0,complexity:.82}))}return f.length&&i._addMesh(i._trackGeo(ut(f)),d,h,!0),v.length&&i._addMesh(i._trackGeo(ut(v)),d,h,!0),s&&s()>.3&&(d.uniforms.uCoreLightRange.value=o*1.4),h}function Ul(i,t,e,o,a,r){const s=new Ct;s.position.set(0,t*1.18,0),i.group.add(s);const n=Pe(i,{vertexShader:Qe,fragmentShader:Lh,transparent:!1,depthWrite:!0,depthTest:!0,toneMapped:!1,side:Rt}),u=Pe(i,{vertexShader:Qe,fragmentShader:Nh,transparent:!0,depthWrite:!1,blending:Et,side:Rt,uniforms:{uTime:{value:0}}}),l=Pe(i,{vertexShader:Qe,fragmentShader:Gh,transparent:!0,depthWrite:!1,blending:Et,side:Rt,uniforms:{uTime:{value:0}}}),c=[{bx:-680,bz:-320,tx:-7200,tz:-3600,len:68e3,r:46,bendX:-1650,bendZ:920},{bx:-240,bz:360,tx:-2600,tz:4800,len:82e3,r:56,bendX:980,bendZ:1750},{bx:80,bz:-60,tx:1100,tz:-1200,len:95e3,r:64,bendX:-820,bendZ:-950},{bx:480,bz:410,tx:5600,tz:4400,len:76e3,r:50,bendX:1620,bendZ:-740},{bx:740,bz:-380,tx:8800,tz:-5200,len:65e3,r:44,bendX:1280,bendZ:1420}],h=t*.86-s.position.y,m=[];for(let g=0;g<c.length;g++){const w=c[g],C=[],P=6;for(let D=0;D<=P;D++){const E=D/P,R=Math.sin(E*Math.PI),O=w.bx+w.tx*E+w.bendX*R*.55,W=h+w.len*E,G=w.bz+w.tz*E+w.bendZ*R*.55;C.push(new z(O,W,G))}const b=new xo(C);m.push({curve:b,r:w.r});const A=i._trackGeo(new Es(b,140,w.r,10,!1)),T=i._addMesh(A,n,s,!0);T.castShadow=!1,T.receiveShadow=!1,T.renderOrder=30;const F=i._trackGeo(new Es(b,110,w.r*1.56,10,!1)),L=i._addMesh(F,u,s,!0);L.renderOrder=31}const p=i._trackGeo(new so(2900,2900));p.rotateX(-Math.PI*.5),i._addMesh(p,l,s,!0).position.set(120,t*1.005-s.position.y,20),Oa(i,s,new z(60,t*1.18-s.position.y,0),t*.42,o,r,a,{sectorCount:10,fullRing:!0,euler:[.12,.45,-.08],disableUmbra:!1});const v=new Ua(1,0),y=v.getAttribute("position");for(let g=0;g<y.count;g++){const w=y.getX(g),C=y.getY(g),P=y.getZ(g),b=.72+.45*Math.abs(Math.sin(w*13.7+C*7.3+P*5.1));y.setXYZ(g,w*b,C*b*.78,P*b)}v.computeVertexNormals();const S=i._trackGeo(v),x=Pe(i,{vertexShader:Sr,fragmentShader:Wh,uniforms:{uSunDir:{value:new z(.3,.7,-.6).normalize()},uPlanetBounceColor:{value:new ot(r)}}}),k=180,_=i._addInstanced(S,x,k,s,!0);_.castShadow=!1,_.receiveShadow=!1;const M=[];for(let g=0;g<k;g++)M.push({fIdx:g%m.length,tCurve:.015+a()*.14,angle0:a()*Math.PI*2,orbitSpd:(a()>.5?1:-1)*(.25+a()*.65),driftSpd:.045+a()*.085,phase0:a(),maxDist:360+a()*980,scale:11+a()*18,spinSpd:.4+a()*1.4});i._animables.push(g=>{for(let w=0;w<k;w++){const C=M[w],P=m[C.fIdx],b=(g*C.driftSpd+C.phase0)%1,A=(1-b)*C.maxDist;if(A<=P.r+6||b>.965)bo.set(0,0,0),io.set(0,0,0),yo.identity();else{P.curve.getPointAt(C.tCurve,io);const T=C.angle0+g*C.orbitSpd+b*2.2;io.x+=Math.cos(T)*A,io.z+=Math.sin(T)*A,ps.set(g*C.spinSpd,T,g*C.spinSpd*.7),yo.setFromEuler(ps);const F=Math.min(1,b*6),L=C.scale*F;bo.set(L,L,L)}Ao.compose(io,yo,bo),_.setMatrixAt(w,Ao)}_.instanceMatrix.needsUpdate=!0}),i._skyMeta={kind:"anchor",anchor:s,radius:t*1.9,standoff:t*2.85,elevation:t*1.18}}function om(i,t,e,o,a,r){const s=t*3.8,n=new Ct;n.position.set(t*2.65,t*3.2,-t*2.35),n.rotation.set($.degToRad(38),-.34,.22),i.group.add(n);const u=i._trackGeo(new so(s*2.15,s*2.15,1,1));u.rotateX(-Math.PI*.5);const l=Pe(i,{vertexShader:Qe,fragmentShader:Oh,transparent:!1,depthWrite:!0,toneMapped:!1,side:Rt,uniforms:{uTime:{value:0}}}),c=i._addMesh(u,l,n,!0);c.castShadow=!1,c.receiveShadow=!1;const d=i._trackGeo(new so(s*2.32,s*2.32,1,1));d.rotateX(-Math.PI*.5);const h=Pe(i,{vertexShader:Qe,fragmentShader:Uh,transparent:!0,depthWrite:!1,blending:Et,side:Rt,uniforms:{uTime:{value:0}}});i._addMesh(d,h,n,!0);const m=t*.34,p=i._trackGeo(new ie(m,44,32)),f=Pe(i,{vertexShader:Qe,fragmentShader:Hh,side:Rt,uniforms:{uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()}}}),v=i._addMesh(p,f,n,!0),y=s*.9;v.position.set(y,0,0),v.scale.set(1.12,.44,1.08),v.castShadow=!1,Oa(i,n,new z(-s*.52,s*.14,s*.72),t*.48,o,r,a,{sectorCount:6,fullRing:!1,euler:[.28,.55,-.18],disableUmbra:!0});const S=240,x=i._trackGeo(new ls(1,0)),k=Pe(i,{vertexShader:Sr,fragmentShader:Vh,transparent:!1,toneMapped:!1,uniforms:{uTime:{value:0}}}),_=i._addInstanced(x,k,S,n,!0);_.castShadow=!1,_.receiveShadow=!1;const M=[];for(let g=0;g<S;g++)M.push({phase0:a(),speed:.08+a()*.14,startTheta:a()*Math.PI*2,startY:(a()>.5?1:-1)*(.08+a()*.42)*m,spiralArc:.35+a()*.85,size:18+a()*38});i._animables.push(g=>{v.rotation.y=g*e*.4;for(let w=0;w<S;w++){const C=M[w],P=(g*C.speed+C.phase0)%1,b=y+Math.cos(C.startTheta)*m*.65,A=Math.sin(C.startTheta)*m*.65,T=s*(.88-P*.52),F=P*C.spiralArc+Math.sin(C.startTheta)*.25,L=$.lerp(b,Math.cos(F)*T,P),D=$.lerp(A,Math.sin(F)*T,P),E=C.startY*Math.pow(1-P,1.8);io.set(L,E,D),ps.set(0,-F,0),yo.setFromEuler(ps);const R=Math.max(.05,1-P*.94),O=1-$.smoothstep(P,.82,1),W=C.size*(1+P*2.2)*O;bo.set(W,C.size*.28*R*O,C.size*.35*O),Ao.compose(io,yo,bo),_.setMatrixAt(w,Ao)}_.instanceMatrix.needsUpdate=!0}),i._skyMeta={kind:"anchor",anchor:n,radius:t*3.8,standoff:t*5.8,elevation:t*3.2}}function am(i,t,e,o,a,r){const s=t*.72,n=new Ct;n.position.set(-t*.88,t*1.48,-t*1.55),i.group.add(n),Oa(i,n,new z(0,0,0),s*1.18,o,r,a,{sectorCount:12,fullRing:!0,euler:[-.26,.42,.2],disableUmbra:!1});const u=new Ct;n.add(u);const l=i._trackGeo(Jh(s,a)),c=Pe(i,{vertexShader:Qe,fragmentShader:Nl,transparent:!0,depthWrite:!1,side:Rt,uniforms:{uTime:{value:0}}}),d=i._addMesh(l,c,u,!0);d.renderOrder=18;const h=i._trackGeo(new Q0(l,6)),m=Pe(i,{vertexShader:Qe,fragmentShader:Gl,transparent:!0,depthWrite:!1,blending:Et,uniforms:{uColor:{value:new ot(.55,.92,1.35)},uOpacity:{value:.42}}}),p=new Sc(h,m);p.frustumCulled=!1,u.add(p);const f=new Ct;f.rotation.set(.48,.25,-.32),n.add(f);const v=s*.4,y=s*.085,S=i._trackGeo(new Is(v,y,18,48)),x=Pe(i,{vertexShader:Qe,fragmentShader:Zh,transparent:!0,depthWrite:!1,side:Rt,uniforms:{uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()}}}),k=i._addMesh(S,x,f,!0);k.renderOrder=14;const _=Pe(i,{vertexShader:Qe,fragmentShader:Gl,transparent:!0,depthWrite:!1,wireframe:!0,uniforms:{uColor:{value:new ot(.68,.9,1.25)},uOpacity:{value:.44}}}),M=i._addMesh(S,_,f,!0);M.renderOrder=15;const g=i._trackGeo(new Is(v,y*.48,12,48)),w=Pe(i,{vertexShader:Qe,fragmentShader:Wl,transparent:!0,depthWrite:!1,blending:Et,side:Rt,uniforms:{uTime:{value:0},uTint:{value:new ot(.35,.85,1.45)}}}),C=i._addMesh(g,w,f,!0);C.renderOrder=13;const P=Pe(i,{vertexShader:Qe,fragmentShader:Wl,transparent:!0,depthWrite:!1,blending:Et,side:Rt,uniforms:{uTime:{value:0},uTint:{value:new ot(1.05,.55,1.45)}}}),b=[];for(let W=0;W<12;W++){const G=W/12*Math.PI*2,N=new To(y*.25,y*.96,16);N.translate(v,0,0),N.rotateY(G),b.push(N)}const A=new Is(v*.72,y*.22,8,40);A.rotateX(Math.PI*.35),b.push(A);const T=i._trackGeo(ut(b)),F=i._addMesh(T,P,f,!0);F.renderOrder=13;const L=36,D=i._trackGeo(new ls(s*.045,0)),E=Pe(i,{vertexShader:Sr,fragmentShader:Nl,transparent:!0,depthWrite:!1,blending:Et,side:Rt,uniforms:{uTime:{value:0}}}),R=i._addInstanced(D,E,L,n,!0),O=[];for(let W=0;W<L;W++)O.push({orbitR:s*(.55+a()*.72),theta0:a()*Math.PI*2,phi0:(a()-.5)*Math.PI*.85,spd:(a()>.5?1:-1)*(.08+a()*.16),pulseSpd:.45+a()*.9,sc:.65+a()*1.45});i._animables.push(W=>{u.rotation.y=W*e*.22,u.rotation.x=Math.sin(W*.15)*.08,f.rotation.y=-W*e*.35,f.rotation.z=-.32+Math.sin(W*.24)*.12;for(let G=0;G<L;G++){const N=O[G],Z=N.theta0+W*N.spd,U=N.phi0+Math.sin(W*N.pulseSpd+N.theta0)*.18,B=N.orbitR*(.92+.08*Math.cos(W*N.pulseSpd));io.set(Math.cos(U)*Math.cos(Z)*B,Math.sin(U)*B,Math.cos(U)*Math.sin(Z)*B),ps.set(W*N.spd*2.1,Z,U),yo.setFromEuler(ps);const V=.35+.65*Math.abs(Math.sin(W*N.pulseSpd+G));bo.set(N.sc*V,N.sc*1.45*V,N.sc*.65*V),Ao.compose(io,yo,bo),R.setMatrixAt(G,Ao)}R.instanceMatrix.needsUpdate=!0}),i._skyMeta={kind:"anchor",anchor:n,radius:s*1.35,standoff:s*3.8,elevation:s*.9}}function sm(i,t,e,o,a,r){const s=new Ct;s.position.set(0,t*2.25,-t*1.55),i.group.add(s);const n=14800,u=new z(-n,-1800,1400),l=new z(n,2100,-1400),c=980;Oa(i,s,u,c*2.25,o,r,a,{sectorCount:12,fullRing:!0,euler:[.35,.48,-.22],disableUmbra:!0}),Oa(i,s,l,c*2.25,o,r,a,{sectorCount:12,fullRing:!0,euler:[-.28,-.42,.3],disableUmbra:!0});const d=i._trackGeo(new ie(c,42,30)),h=Pe(i,{vertexShader:Qe,fragmentShader:Yh,transparent:!1,depthWrite:!0,toneMapped:!1}),m=i._trackGeo(new so(c*6.8,c*6.8)),p=Pe(i,{vertexShader:Qe,fragmentShader:jh,transparent:!0,depthWrite:!1,blending:Et,side:Rt,uniforms:{uTime:{value:0}}}),f=[];for(const w of[u,l]){const C=i._addMesh(d,h,s,!0);C.position.copy(w),C.castShadow=!1,C.receiveShadow=!1;const P=i._addMesh(m,p,s,!0);P.position.copy(w),f.push(P)}const v=[],y=[{count:96,archY:7400,archZ:2800,braidR:1380,turns:3.4},{count:84,archY:-1600,archZ:-5200,braidR:1180,turns:-2.8}],S=new z,x=new z(0,1,0),k=new z,_=new z;for(const w of y){const C=new z().addVectors(u,l).multiplyScalar(.5);C.y+=w.archY,C.z+=w.archZ;const P=new X0(u,C,l);for(let b=0;b<w.count;b++){const A=a(),T=a()*Math.PI*2,F=.18+Math.pow(a(),.72)*.82,L=w.braidR*F,D=26+a()*44,E=38,R=[];for(let O=0;O<=E;O++){const W=O/E,G=P.getPoint(W);P.getTangent(W,S).normalize(),k.crossVectors(S,x),k.lengthSq()<1e-4?k.set(1,0,0):k.normalize(),_.crossVectors(k,S).normalize();const N=Math.sin(W*Math.PI),Z=T+W*Math.PI*2*w.turns,U=L*Math.pow(N,.75);G.addScaledVector(k,Math.cos(Z)*U),G.addScaledVector(_,Math.sin(Z)*U),R.push(G)}v.push(s0(R,O=>D*(.45+.55*Math.sin(O*Math.PI)),A))}}const M=i._trackGeo(ut(v)),g=Pe(i,{vertexShader:o0,fragmentShader:a0,transparent:!0,depthWrite:!1,blending:Et,side:Rt,uniforms:{uTime:{value:0}}});i._addMesh(M,g,s,!0),i._animables.push(w=>{s.rotation.y=Math.sin(w*e*.15)*.04;for(let C=0;C<f.length;C++)f[C].lookAt(i._lastCamPos)}),i._skyMeta={kind:"anchor",anchor:s,radius:15e3,standoff:22500,elevation:t*2.25}}function nm(i,t,e,o,a,r){const n=new Ct;n.position.set(t*1.15,t*2.15,-t*1.85),n.rotation.set(.22,-.35,.58),i.group.add(n),Oa(i,n,new z(-t*1.15,0,0),t*.52,o,r,a,{sectorCount:10,fullRing:!0,euler:[0,0,Math.PI*.5],disableUmbra:!0}),Oa(i,n,new z(t*1.15,0,0),t*.52,o,r,a,{sectorCount:10,fullRing:!0,euler:[.18,0,Math.PI*.5],disableUmbra:!0});const u=i._trackGeo(Ol(11e4,210,20)),l=Pe(i,{vertexShader:Qe,fragmentShader:qh,transparent:!0,depthWrite:!1,blending:Et,side:Rt,uniforms:{uTime:{value:0}}});i._addMesh(u,l,n,!0);const c=i._trackGeo(Ol(11e4*.94,1850,24)),d=Pe(i,{vertexShader:Qe,fragmentShader:$h,transparent:!0,depthWrite:!1,blending:Et,side:Rt,uniforms:{uTime:{value:0}}});i._addMesh(c,d,n,!0);const h=[];for(let f=0;f<110;f++){const v=(a()-.5)*11e4*.72,y=(a()>.5?1:-1)*(240+a()*2400),S=(a()-.5)*2600,x=1400+a()*3400,k=(a()>.5?1:-1)*(.04+a()*.14),_=[new z(v-x*.5,y-x*k,S),new z(v,y,S+40),new z(v+x*.5,y+x*k,S)];h.push(s0(_,M=>38*Math.sin(M*Math.PI),a()))}const m=i._trackGeo(ut(h)),p=Pe(i,{vertexShader:o0,fragmentShader:a0,transparent:!0,depthWrite:!1,blending:Et,side:Rt,uniforms:{uTime:{value:0}}});i._addMesh(m,p,n,!0),i._skyMeta={kind:"anchor",anchor:n,radius:14e3,standoff:18500,elevation:t*2.15}}function im(i,t,e,o,a){if(t==="magnetosphere_aurora_harp")return rm(i,e,o)}function rm(i,t,e,o){const a=i._createArchMat(e,{poolBounce:.45,microTileOn:.25}),r=i._createPoolWaterMat(e,370),s=i._createRibbonMat(e,.72),n=[];n.push(Ts({radius:430,height:22,topWidth:64,skirtWidth:148,skirtDrop:-48,radialSegs:64,buttressCount:16}));const u=i._trackGeo(new Ca(395,72));u.rotateX(-Math.PI*.5),i._addMesh(u,r,t,!0).position.set(0,6.5,0);const c=[{dr:-178,dy:-48,zone:0},{dr:178,dy:-48,zone:0},{dr:165,dy:18,zone:6},{dr:-165,dy:18,zone:6}];n.push(ye(c,.1,48,Math.PI*2,!1,0));for(let R=0;R<4;R++){const O=R/4*Math.PI*2,W=Math.cos(O),G=Math.sin(O),N=[new z(W*155,18,G*155),new z(W*245,22,G*245),new z(W*335,22,G*335),new z(W*412,22,G*412)];n.push(js({points3D:N,deckWidth:24,deckDepth:8,parapetHeight:1.15,parapetThick:.45,lengthSegs:28,closed:!1}))}for(const R of[-1,1]){const O=lt({wBot:112,dBot:124,wTop:78,dTop:88,height:110,bevel:14,tiers:2,setbackRatio:.88,zoneFace:0,zoneBevel:1});O.translate(R*245,-48,0),n.push(O);const W=ue({height:620,rTop:12,rShaft:22,rBaseFlare:26,flareHeight:110,topFlare:8,topFlareHeight:45,radialSegs:24,heightSegs:24,flutingCount:8,flutingDepth:1.4,zoneVal:1});W.rotateZ(R*.08),W.translate(R*245,58,0),n.push(W);const G=ze({length:520,width:28,depth:28,bays:16,chordThick:2.2});G.rotateZ(R*.08),G.translate(R*265,85,0),n.push(G);const N=Xe({finCount:8,finSpan:92,finHeight:125,finThick:3.2,spacing:18});N.translate(R*290,260,0),R<0&&N.rotateY(Math.PI),n.push(N)}const d=[{r:185,y:260,tiltX:.24,tiltZ:-.18,w:22,h:16},{r:255,y:390,tiltX:-.22,tiltZ:.28,w:26,h:18},{r:325,y:520,tiltX:.16,tiltZ:.14,w:24,h:18}],h=(R,O)=>[{dr:-R,dy:-O*.6,zone:1},{dr:0,dy:-O,zone:6},{dr:R,dy:-O*.6,zone:1},{dr:R,dy:O*.6,zone:0},{dr:0,dy:O,zone:6},{dr:-R,dy:O*.6,zone:0}];for(const R of d){const O=ye(h(R.w*.5,R.h*.5),R.r,64,Math.PI*2,!1,0);O.rotateX(R.tiltX),O.rotateZ(R.tiltZ),O.translate(0,R.y,0),n.push(O);const W=Te({radius:R.r+R.w*.72,startAngle:0,arcAngle:Math.PI*2,width:R.w*.65,height:R.h*.75,bays:28});W.rotateX(R.tiltX),W.rotateZ(R.tiltZ),W.translate(0,R.y,0),n.push(W)}const m=[];for(let R=0;R<6;R++){const O=(R+.5)/6*Math.PI*2,W=Math.cos(O)*435,G=Math.sin(O)*435,N=ue({height:288,rTop:4.5,rShaft:10,rBaseFlare:14,flareHeight:54,radialSegs:16,heightSegs:12,zoneVal:6});N.translate(W,-48,G),n.push(N),m.push({start:[W*.96,232,G*.96],end:[Math.cos(O)*185,520,Math.sin(O)*185],sagPower:1.9,halfWidth:2.2,segs:20})}i._addMesh(i._trackGeo(er(m)),s,t,!0),i._addMesh(i._trackGeo(ut(n)),a,t,!0);const p=i._trackGeo(new ie(1,32,24)),f=Pe(i,{vertexShader:Qe,fragmentShader:Kh,uniforms:{uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uSunColor:{value:new ot(1.05,1,.94)},uSkyColor:{value:new ot(.28,.42,.62)},uGroundColor:{value:new ot(.14,.16,.18)}}}),v=[];for(let R=0;R<12;R++){const O=R/11,W=62+O*585,G=32-Math.abs(O-.35)*18,N=i._addMesh(p,f,t,!0);N.position.set(0,W,0),N.scale.setScalar(G),N.castShadow=!0,N.receiveShadow=!0,v.push({mesh:N,yBase:W,phase:R*.75,rad:G})}const y=Pe(i,{vertexShader:Xh,fragmentShader:Qh,transparent:!0,depthWrite:!1,blending:Et,side:Rt,uniforms:{uTime:{value:0},uHaze:{value:1}}}),S=[{r:220,arc:Math.PI*1.45,y0:260,y1:3180,phase:.2},{r:340,arc:Math.PI*1.65,y0:290,y1:3240,phase:1.4},{r:460,arc:Math.PI*1.25,y0:340,y1:2980,phase:2.7},{r:580,arc:Math.PI*1.55,y0:390,y1:3120,phase:4.1},{r:150,arc:Math.PI*1.15,y0:420,y1:3320,phase:5.2}];for(const R of S){const O=i._trackGeo(tm(R.r,R.arc,R.y0,R.y1,72,18,R.phase)),W=i._addMesh(O,y,t,!0);W.renderOrder=16}const x=[],k=ue({height:4.2,rTop:7.2,rShaft:7.4,rBaseFlare:1.8,flareHeight:2,radialSegs:16,heightSegs:6,zoneVal:0});x.push(k);const _=new ie(7.2,20,12,0,Math.PI*2,0,Math.PI*.5);_.translate(0,4.2,0),Ro(_,6),x.push(_);const M=ye([{dr:0,dy:2.8,zone:3},{dr:.35,dy:2.8,zone:3},{dr:.35,dy:3.9,zone:3},{dr:0,dy:3.9,zone:3}],7.25,18,Math.PI*2,!1,0);x.push(M);const g=i._trackGeo(ut(x)),w=[[110,18,55],[-110,18,55],[110,18,-55],[-110,18,-55],[0,22,430],[0,22,-430]],C=i._addInstanced(g,a,w.length,t,!0);for(let R=0;R<w.length;R++){const[O,W,G]=w[R];io.set(O,W,G),yo.setFromAxisAngle(pi,Math.atan2(O,G)),bo.set(1,1,1),Ao.compose(io,yo,bo),C.setMatrixAt(R,Ao)}C.instanceMatrix.needsUpdate=!0;const P=[];P.push(lt({wBot:.55,dBot:.55,wTop:.25,dTop:.25,height:4,bevel:.08,tiers:1,zoneFace:1,zoneBevel:6}));const b=lt({wBot:.72,dBot:.72,wTop:.55,dTop:.55,height:.65,bevel:.1,tiers:1,zoneFace:3,zoneBevel:6});b.translate(0,3.9,0),P.push(b);const A=i._trackGeo(ut(P)),T=[];for(let R=0;R<16;R++){const O=R/16*Math.PI*2;T.push([Math.cos(O)*152,18,Math.sin(O)*152,O])}for(let R=0;R<4;R++){const O=R/4*Math.PI*2,W=Math.cos(O),G=Math.sin(O);for(const N of[205,285,365])T.push([W*N-G*10.5,22,G*N+W*10.5,O]),T.push([W*N+G*10.5,22,G*N-W*10.5,O])}const F=i._addInstanced(A,a,T.length,t,!0);for(let R=0;R<T.length;R++){const[O,W,G,N]=T[R];io.set(O,W,G),yo.setFromAxisAngle(pi,N),bo.set(1,1,1),Ao.compose(io,yo,bo),F.setMatrixAt(R,Ao)}F.instanceMatrix.needsUpdate=!0;const L=i._trackGeo(lt({wBot:14,dBot:.38,wTop:14,dTop:.34,height:1.15,bevel:.08,tiers:1,zoneFace:1,zoneBevel:6})),D=32,E=i._addInstanced(L,a,D,t,!0);for(let R=0;R<D;R++){const O=(R+.5)/D*Math.PI*2;io.set(Math.cos(O)*161,18,Math.sin(O)*161),yo.setFromAxisAngle(pi,-O+Math.PI*.5),bo.set(1,1,1),Ao.compose(io,yo,bo),E.setMatrixAt(R,Ao)}E.instanceMatrix.needsUpdate=!0,i._animables.push(R=>{for(let O=0;O<v.length;O++){const W=v[O],G=Math.sin(R*.95+W.phase)*7.5,N=Math.cos(R*.55+W.phase)*3.2,Z=Math.sin(R*.48+W.phase*1.3)*3.2;W.mesh.position.set(N,W.yBase+G,Z),W.mesh.rotation.y=R*.35+W.phase}}),i._registerCircleDeck(0,0,165,18),i._registerAnnulusDeck(0,0,398,462,22)}function Xo(i,t,e,o,a){for(let s=0;s<t.length;s+=3){const n=t[s],u=t[s+1],l=t[s+2],c=Math.hypot(n,u,l);!Number.isFinite(c)||c<1e-6?(t[s]=0,t[s+1]=1,t[s+2]=0):(t[s]=n/c,t[s+1]=u/c,t[s+2]=l/c)}const r=new te;return r.setAttribute("position",new Yt(i,3)),r.setAttribute("normal",new Yt(t,3)),r.setAttribute("uv",new Yt(e,2)),r.setAttribute("aZone",new Yt(o,1)),a&&a.length>0&&r.setIndex(a),r.computeBoundingSphere(),r}function Qt(i,t,e,o,a,r,s,n,u,l=0,c=null){const d=s[0]-r[0],h=s[1]-r[1],m=s[2]-r[2],p=n[0]-r[0],f=n[1]-r[1],v=n[2]-r[2];let y=h*v-m*f,S=m*p-d*v,x=d*f-h*p;const k=Math.hypot(y,S,x);k<1e-6?(y=0,S=1,x=0):(y/=k,S/=k,x/=k);const _=Math.hypot(d,h,m),M=Math.hypot(u[0]-r[0],u[1]-r[1],u[2]-r[2]),g=c?c[0]:0,w=c?c[1]:0,C=c?c[2]:_,P=c?c[3]:M,b=i.length/3;i.push(r[0],r[1],r[2],s[0],s[1],s[2],n[0],n[1],n[2],u[0],u[1],u[2]);for(let A=0;A<4;A++)t.push(y,S,x),o.push(l);e.push(g,w,C,w,C,P,g,P),a.push(b,b+1,b+2,b,b+2,b+3)}function ss(i,t,e,o,a,r,s,n,u=0,l=null){const c=s[0]-r[0],d=s[1]-r[1],h=s[2]-r[2],m=n[0]-r[0],p=n[1]-r[1],f=n[2]-r[2];let v=d*f-h*p,y=h*m-c*f,S=c*p-d*m;const x=Math.hypot(v,y,S)||1;v/=x,y/=x,S/=x;const k=i.length/3;i.push(r[0],r[1],r[2],s[0],s[1],s[2],n[0],n[1],n[2]);for(let _=0;_<3;_++)t.push(v,y,S),o.push(u);if(l)e.push(l[0][0],l[0][1],l[1][0],l[1][1],l[2][0],l[2][1]);else{const _=Math.hypot(c,d,h),M=Math.hypot(m,p,f);e.push(0,0,_,0,_*.5,M)}a.push(k,k+1,k+2)}function lm(i,t,e,o=0){const a=[],r=[],s=[],n=[],u=[],l=Math.max(0,Math.min(o,t*.42,e*.42)),c=[];if(l>.05){const f=[[-t+l,e],[t-l,e],[t,e-l],[t,-e+l],[t-l,-e],[-t+l,-e],[-t,-e+l],[-t,e-l]];for(const v of f)c.push(v)}else c.push([-t,e],[t,e],[t,-e],[-t,-e]);const d=c.length,h=[];for(let f=0;f<d;f++){const v=c[(f-1+d)%d],y=c[f],S=c[(f+1)%d],x=y[0]-v[0],k=y[1]-v[1],_=Math.hypot(x,k)||1,M=-k/_,g=x/_,w=S[0]-y[0],C=S[1]-y[1],P=Math.hypot(w,C)||1,b=-C/P,A=w/P;let T=M+b,F=g+A;const L=Math.hypot(T,F)||1;T/=L,F/=L;const D=Math.max(.45,T*b+F*A);h.push([T/D,F/D])}const m=i.length,p=new Float32Array(m+1);for(let f=0;f<m;f++){const v=i[f],y=i[(f+1)%m];p[f+1]=p[f]+Math.hypot(y.dr-v.dr,y.dy-v.dy)}for(let f=0;f<m;f++){const v=i[f],y=i[(f+1)%m],S=y.dr-v.dr,x=y.dy-v.dy,k=Math.hypot(S,x);if(k<1e-5)continue;const _=x/k,M=-S/k,g=v.zone??0;let w=0;for(let C=0;C<d;C++){const P=(C+1)%d,b=c[C],A=c[P],T=h[C],F=h[P],L=b[0]+T[0]*v.dr,D=b[1]+T[1]*v.dr,E=A[0]+F[0]*v.dr,R=A[1]+F[1]*v.dr,O=b[0]+T[0]*y.dr,W=b[1]+T[1]*y.dr,G=A[0]+F[0]*y.dr,N=A[1]+F[1]*y.dr,Z=A[0]-b[0],U=A[1]-b[1],B=Math.hypot(Z,U)||1,V=-U/B,H=Z/B,q=V*_,j=M,K=H*_,at=Math.hypot(E-L,R-D),Q=a.length/3;a.push(L,v.dy,D,E,v.dy,R,G,y.dy,N,O,y.dy,W);for(let et=0;et<4;et++)r.push(q,j,K),n.push(g);s.push(w,p[f],w+at,p[f],w+at,p[f+1],w,p[f+1]),u.push(Q,Q+1,Q+2,Q,Q+2,Q+3),w+=at}}return Xo(a,r,s,n,u)}function Gs({width:i=180,depth:t=120,height:e=46,overhang:o=16,eaveCurve:a=1,roofThick:r=3.2,doubleEave:s=!1,dougongCount:n=14,ridgeOrnament:u=!0,zoneRoof:l=6,zoneRidge:c=6,zoneBracket:d=1,zoneUnder:h=2}={}){const m=[],p=(f,v,y,S,x,k,_,M)=>{const g=[],w=[],C=[],P=[],b=[],A=[],T=f*.5+S,F=v*.5+S,L=Math.max(4,T-F*.85),D=28,E=16,R=(N,Z,U)=>{const B=Math.pow(Math.abs(N)*Math.abs(Z),1.6),V=1+.08*a*B,H=N*T*V,q=Z*F*V,j=Math.max(0,Math.abs(H)-L),K=Math.max(1e-4,T*V-L),at=j/K,Q=Math.abs(q)/Math.max(1e-4,F*V),et=Math.min(1,Math.max(at,Q)),nt=Math.pow(1-et,1.55),dt=Math.pow(Math.max(0,et-.65)/.35,2)*y*.14*a,wt=y*.24*a*Math.pow(Math.abs(N)*Math.abs(Z),2.2)*et,bt=nt*y+dt+wt;return[H,M+(U?bt:bt-x),q]},O=N=>{const Z=w.length/3,U=D+1;for(let B=0;B<=E;B++){const V=B/E*2-1;for(let H=0;H<=D;H++){const q=H/D*2-1,j=R(q,V,N),K=Math.max(-1,q-.015),at=Math.min(1,q+.015),Q=Math.max(-1,V-.015),et=Math.min(1,V+.015),nt=R(K,V,N),dt=R(at,V,N),wt=R(q,Q,N),bt=R(q,et,N),Lt=dt[0]-nt[0],At=dt[1]-nt[1],ht=dt[2]-nt[2],zt=bt[0]-wt[0],tt=bt[1]-wt[1],rt=bt[2]-wt[2];let Wt=tt*ht-rt*At,Pt=rt*Lt-zt*ht,Vt=zt*At-tt*Lt;N||(Wt=-Wt,Pt=-Pt,Vt=-Vt);const Kt=Math.hypot(Wt,Pt,Vt);Kt<1e-6?(Wt=0,Pt=N?1:-1,Vt=0):(Wt/=Kt,Pt/=Kt,Vt/=Kt),w.push(j[0],j[1],j[2]),C.push(Wt,Pt,Vt),P.push(j[0],j[2]),b.push(N?l:h)}}for(let B=0;B<E;B++)for(let V=0;V<D;V++){const H=Z+B*U+V,q=H+1,j=H+U,K=j+1;N?A.push(H,j,q,q,j,K):A.push(H,q,j,q,K,j)}};O(!0),O(!1);const W=[...Array.from({length:D},(N,Z)=>[Z/D*2-1,1,(Z+1)/D*2-1,1]),...Array.from({length:E},(N,Z)=>[1,1-Z/E*2,1,1-(Z+1)/E*2]),...Array.from({length:D},(N,Z)=>[1-Z/D*2,-1,1-(Z+1)/D*2,-1]),...Array.from({length:E},(N,Z)=>[-1,-1+Z/E*2,-1,-1+(Z+1)/E*2])];for(const[N,Z,U,B]of W){const V=R(N,Z,!0),H=R(U,B,!0),q=R(N,Z,!1),j=R(U,B,!1);Qt(w,C,P,b,A,q,j,H,V,c)}g.push(Xo(w,C,P,b,A));const G=Math.max(6,Math.round(f/14));for(let N=0;N<=G;N++){const Z=-.92+N/G*1.84;for(const U of[-1,1]){const B=R(Z*(L/T),U*.04,!0),V=R(Z*.96,U*.52,!0),H=R(Z,U*.98,!0),q=lt({wBot:1.4,dBot:Math.hypot(V[0]-B[0],V[2]-B[2])+2,wTop:1,dTop:Math.hypot(V[0]-B[0],V[2]-B[2])+2,height:1.6,bevel:.3,zoneFace:c,zoneBevel:d}),j=Math.atan2(B[1]-V[1],Math.abs(V[2]-B[2]));q.rotateX(U*j),q.translate((B[0]+V[0])*.5,(B[1]+V[1])*.5-.3,(B[2]+V[2])*.5),g.push(q);const K=lt({wBot:1.4,dBot:Math.hypot(H[0]-V[0],H[2]-V[2])+2,wTop:1,dTop:Math.hypot(H[0]-V[0],H[2]-V[2])+2,height:1.6,bevel:.3,zoneFace:c,zoneBevel:d}),at=Math.atan2(V[1]-H[1],Math.abs(H[2]-V[2]));K.rotateX(U*at),K.translate((V[0]+H[0])*.5,(V[1]+H[1])*.5-.3,(V[2]+H[2])*.5),g.push(K)}}if(k){const N=lt({wBot:L*2.08,dBot:4.8,wTop:L*2.02,dTop:3.2,height:4.2,bevel:1,tiers:2,setbackRatio:.85,zoneFace:c,zoneBevel:d});if(N.translate(0,M+y-.5,0),g.push(N),u)for(const Z of[-1,1]){const U=lt({wBot:5.5,dBot:5.2,wTop:2.2,dTop:2.8,height:y*.28,bevel:1,tiers:3,setbackRatio:.82,zoneFace:c,zoneBevel:d});U.rotateZ(Z*-.28),U.translate(Z*(L+1.5),M+y+1.5,0),g.push(U)}}for(const N of[-1,1])for(const Z of[-1,1]){const U=R(N*(L/T),0,!0),B=R(N,Z,!0),V=B[0]-U[0],H=B[1]-U[1],q=B[2]-U[2],j=Math.hypot(V,H,q),K=lt({wBot:3.6,dBot:j,wTop:2.2,dTop:j*.96,height:3.2,bevel:.8,zoneFace:c,zoneBevel:d}),at=Math.atan2(V,q),Q=Math.atan2(-H,Math.hypot(V,q));if(K.rotateX(Q),K.rotateY(at),K.translate((U[0]+B[0])*.5,(U[1]+B[1])*.5-.5,(U[2]+B[2])*.5),g.push(K),u){const et=lt({wBot:3.2,dBot:3.2,wTop:1.2,dTop:1.2,height:4.5,bevel:.6,tiers:2,zoneFace:c,zoneBevel:d});et.translate(B[0]*.96,B[1]+.5,B[2]*.96),g.push(et)}}if(n>0){const N=f*.5,Z=v*.5,U=Math.max(4,Math.round(n)),B=Math.max(3,Math.round(n*(v/Math.max(1,f)))),V=(H,q,j)=>{const K=lt({wBot:3.2,dBot:3.2,wTop:6.4,dTop:6.8,height:5.2,bevel:.7,tiers:3,setbackRatio:1.18,zoneFace:d,zoneBevel:h});K.rotateY(j),K.translate(H,M-5.2,q),g.push(K)};for(let H=0;H<U;H++){const q=((H+.5)/U-.5)*(f*.88);V(q,Z-1.5,0),V(q,-Z+1.5,Math.PI)}for(let H=0;H<B;H++){const q=((H+.5)/B-.5)*(v*.84);V(N-1.5,q,Math.PI*.5),V(-N+1.5,q,-Math.PI*.5)}}return g};return s?(m.push(...p(i*1.16,t*1.18,e*.58,o*.95,r,!1,!0,0)),m.push(...p(i*.84,t*.82,e,o*.9,r,!0,!0,e*.42))):m.push(...p(i,t,e,o,r,!0,!0,0)),ut(m)}function fi({width:i=300,depth:t=300,height:e=36,taludFrac:o=.44,taludSlope:a=14,tableroRecess:r=4.5,corniceOut:s=3.6,bevel:n=4,pilasterCount:u=12,capTop:l=!0,zoneTalud:c=0,zoneTablero:d=3,zoneFrame:h=6,zoneCornice:m=1}={}){const p=[],f=i*.5,v=t*.5,y=e*o,S=Math.max(1.5,e*.075),x=Math.max(2.2,e*.1),k=y+S,_=e-x,M=[{dr:-f*.4,dy:0,zone:c},{dr:a,dy:0,zone:c},{dr:0,dy:y,zone:m},{dr:s*.75,dy:y,zone:h},{dr:s*.75,dy:k,zone:h},{dr:-r,dy:k,zone:d},{dr:-r,dy:_,zone:h},{dr:s,dy:_,zone:h},{dr:s,dy:e-1,zone:h},{dr:s-1.2,dy:e,zone:c},{dr:-f*.4,dy:e,zone:c}];if(p.push(lm(M,f,v,n)),l){const b=lt({wBot:i+s*1.4,dBot:t+s*1.4,wTop:i+s*1.3,dTop:t+s*1.3,height:2,bevel:n,tiers:1,zoneFace:c,zoneBevel:h});b.translate(0,e-2,0),p.push(b)}const g=Math.max(2,_-k),w=Math.max(2,Math.round(u)),C=Math.max(2,Math.round(u*(t/Math.max(1,i)))),P=Math.min(8,(i-n*2)/(w*2.4));for(let b=0;b<w;b++){const A=((b+.5)/w-.5)*(i-n*2.5);for(const T of[-1,1]){const F=lt({wBot:P,dBot:r+1.2,wTop:P*.9,dTop:r+1,height:g,bevel:P*.22,tiers:1,zoneFace:h,zoneBevel:m});F.translate(A,k,T*(v-r*.45)),p.push(F)}}for(let b=0;b<C;b++){const A=((b+.5)/C-.5)*(t-n*2.5);for(const T of[-1,1]){const F=lt({wBot:r+1.2,dBot:P,wTop:r+1,dTop:P*.9,height:g,bevel:P*.22,tiers:1,zoneFace:h,zoneBevel:m});F.translate(T*(f-r*.45),k,A),p.push(F)}}return ut(p)}function Hl({baseWidth:i=520,height:t=340,steppedBaseH:e=44,steppedTiers:o=3,cleftWidth:a=34,capGap:r=18,capHeight:s=52,skirtDrop:n=-48,includeCap:u=!0,zoneFace:l=0,zoneRib:c=1,zoneCleft:d=3,zoneCap:h=6}={}){const m=[],p=lt({wBot:i*1.1,dBot:i*1.1,wTop:i*.96,dTop:i*.96,height:e-n,bevel:i*.04,tiers:Math.max(1,Math.min(4,o)),setbackRatio:.94,zoneFace:l,zoneBevel:h});p.translate(0,n,0),m.push(p);const f=t-s-r,v=Math.max(20,f-e*.7),y=i*(s/Math.max(1,t))*1.15,S=lt({wBot:i*.44,dBot:i*.44,wTop:y*.72,dTop:y*.72,height:v,bevel:12,tiers:3,setbackRatio:.88,zoneFace:d,zoneBevel:c});S.translate(0,e*.7,0),m.push(S);const x=a*.5,k=[],_=[],M=[],g=[],w=[],C=e*.72,P=f;for(const D of[-1,1])for(const E of[-1,1]){const R=D*x,O=D*(i*.47),W=E*x,G=E*(i*.47),N=D*(x*.35),Z=D*(y*.52),U=E*(x*.35),B=E*(y*.52),V=Math.min(R,O),H=Math.max(R,O),q=Math.min(W,G),j=Math.max(W,G),K=Math.min(N,Z),at=Math.max(N,Z),Q=Math.min(U,B),et=Math.max(U,B),nt=[V,C,q],dt=[H,C,q],wt=[H,C,j],bt=[V,C,j],Lt=[K,P,Q],At=[at,P,Q],ht=[at,P,et],zt=[K,P,et],tt=D>0?l:d,rt=D<0?l:d,Wt=E>0?l:d,Pt=E<0?l:d;Qt(k,_,M,g,w,bt,wt,ht,zt,Wt),Qt(k,_,M,g,w,dt,nt,Lt,At,Pt),Qt(k,_,M,g,w,wt,dt,At,ht,tt),Qt(k,_,M,g,w,nt,bt,zt,Lt,rt),Qt(k,_,M,g,w,zt,ht,At,Lt,h)}m.push(Xo(k,_,M,g,w));const b=i*.46,A=y*.5,T=Math.hypot((b-A)*1.414,P-C),F=Math.atan2((b-A)*1.414,P-C);for(let D=0;D<4;D++){const E=D/4*Math.PI*2+Math.PI*.25,R=lt({wBot:i*.045,dBot:i*.055,wTop:i*.022,dTop:i*.028,height:T,bevel:i*.009,tiers:2,setbackRatio:.9,zoneFace:c,zoneBevel:h});R.translate(0,-T*.5,0),R.rotateZ(F);const O=(b+A)*.5*1.38,W=(C+P)*.5;R.translate(O,W,0),R.rotateY(E),m.push(R)}const L=lt({wBot:y*1.18,dBot:y*1.18,wTop:y*1.04,dTop:y*1.04,height:12,bevel:y*.1,tiers:1,zoneFace:c,zoneBevel:h});if(L.translate(0,P-4,0),m.push(L),u){const D=[],E=[],R=[],O=[],W=[],G=y*.54,N=P+r,Z=t,U=[-G,N,-G],B=[G,N,-G],V=[G,N,G],H=[-G,N,G],q=[0,Z,0];ss(D,E,R,O,W,H,V,q,h),ss(D,E,R,O,W,V,B,q,h),ss(D,E,R,O,W,B,U,q,h),ss(D,E,R,O,W,U,H,q,h),Qt(D,E,R,O,W,B,U,H,V,c),m.push(Xo(D,E,R,O,W))}return ut(m)}function En({width:i=120,depth:t=48,colHeight:e=52,colCount:o=8,colRows:a=2,colRadius:r=3.2,pedimentHeight:s=22,entablatureHeight:n=14,stepsHeight:u=8,flutingCount:l=16,zoneMain:c=0,zoneTrim:d=6,zoneRecess:h=3}={}){const m=[],p=lt({wBot:i+10,dBot:t+10,wTop:i+2,dTop:t+2,height:u,bevel:1.5,tiers:3,setbackRatio:.96,zoneFace:c,zoneBevel:d});m.push(p);const f=Math.max(2,Math.round(o)),v=Math.max(1,Math.min(3,Math.round(a))),y=i-r*3.2,S=v>1?t-r*3.5:0,x=ue({height:e,rTop:r*.84,rShaft:r,rBaseFlare:r*.42,flareHeight:e*.1,topFlare:r*.45,topFlareHeight:e*.1,radialSegs:24,heightSegs:14,flutingCount:l,flutingDepth:r*.11,capTop:!0,capBottom:!0,zoneVal:c}),k=lt({wBot:r*2.1,dBot:r*2.1,wTop:r*2.7,dTop:r*2.7,height:r*1.1,bevel:r*.35,tiers:2,setbackRatio:1.12,zoneFace:d,zoneBevel:c});for(let at=0;at<v;at++){const Q=v===1?0:(at/(v-1)-.5)*S;for(let et=0;et<f;et++){if(at>0&&at<v-1&&et>0&&et<f-1)continue;const nt=(et/(f-1)-.5)*y,dt=x.clone();dt.translate(nt,u,Q),m.push(dt);const wt=k.clone();wt.translate(nt,u+e-r*.3,Q),m.push(wt)}}x.dispose(),k.dispose();const _=u+e+r*.7,M=lt({wBot:i+2,dBot:t+2,wTop:i+7,dTop:t+7,height:n,bevel:1.6,tiers:3,setbackRatio:1.03,zoneFace:c,zoneBevel:d});M.translate(0,_,0),m.push(M);const g=Math.max(4,f*2-1);for(let at=0;at<g;at++){const Q=((at+.5)/g-.5)*(i-6),et=lt({wBot:2.4,dBot:2,wTop:2.4,dTop:2,height:n*.42,bevel:.4,zoneFace:d,zoneBevel:h});et.translate(Q,_+n*.32,t*.5+1.8),m.push(et)}const w=_+n,C=i*.5+3.5,P=t*.5+3.5,b=[],A=[],T=[],F=[],L=[],D=[-C,w,P],E=[C,w,P],R=[0,w+s,P],O=[-C,w,-P],W=[C,w,-P],G=[0,w+s,-P];ss(b,A,T,F,L,D,E,R,h),ss(b,A,T,F,L,W,O,G,h),Qt(b,A,T,F,L,D,R,G,O,c),Qt(b,A,T,F,L,R,E,W,G,c),Qt(b,A,T,F,L,O,W,E,D,c);const N=2.6,Z=2.4,U=[-C-Z,w-.4,P+Z],B=[C+Z,w-.4,P+Z],V=[0,w+s+N,P+Z],H=[-C-Z,w-.4,-P-Z],q=[C+Z,w-.4,-P-Z],j=[0,w+s+N,-P-Z];Qt(b,A,T,F,L,U,V,j,H,d),Qt(b,A,T,F,L,V,B,q,j,d),Qt(b,A,T,F,L,D,R,V,U,d),Qt(b,A,T,F,L,R,E,B,V,d),m.push(Xo(b,A,T,F,L));const K=[[0,w+s+N,P*.9,6.5,9],[-C*.95,w+.5,P*.92,4.5,6.5],[C*.95,w+.5,P*.92,4.5,6.5]];for(const[at,Q,et,nt,dt]of K){const wt=lt({wBot:nt,dBot:nt,wTop:nt*.35,dTop:nt*.35,height:dt,bevel:nt*.18,tiers:2,zoneFace:d,zoneBevel:c});wt.translate(at,Q,et),m.push(wt)}return ut(m)}function n0({radius:i=210,height:t=190,thickness:e=18,oculusRadius:o=34,ribCount:a=24,cofferRings:r=5,cofferCols:s=24,steppedRings:n=4,radialSegs:u=64,latSegs:l=20,zoneOuter:c=0,zoneRib:d=6,zoneCoffer:h=3,zoneOculus:m=6}={}){const p=[],f=Math.max(16,Math.round(u)),v=Math.max(8,Math.round(l)),y=Math.max(o+8,i-e),S=Math.max(20,t-e*.65),x=Math.min(.85,o/Math.max(1,i)),k=Math.asin(x),_=Math.PI*.5;{const C=[],P=[],b=[],A=[],T=[];for(let L=0;L<=v;L++){const D=L/v,E=_-D*(_-k),R=Math.sin(E)*i,O=Math.cos(E)*t,W=D<.38?Math.floor((.38-D)*n/.38)*(e*.22):0,G=R+W,N=Math.sin(E)/Math.max(1,i),Z=Math.cos(E)/Math.max(1,t),U=Math.hypot(N,Z)||1;for(let B=0;B<=f;B++){const V=B/f*Math.PI*2,H=Math.cos(V),q=Math.sin(V);C.push(H*G,O,q*G),P.push(H*N/U,Z/U,q*N/U),b.push(V*i,D*t),A.push(D<.38?d:c)}}const F=f+1;for(let L=0;L<v;L++)for(let D=0;D<f;D++){const E=L*F+D,R=E+1,O=E+F,W=O+1;T.push(E,O,R,R,O,W)}p.push(Xo(C,P,b,A,T))}{const C=[],P=[],b=[],A=[],T=[],F=Math.max(8,Math.round(s)),L=Math.max(2,Math.round(r)),D=k+.08,E=_-.05,R=(O,W,G=0)=>{const N=Math.sin(O)*(y+G),Z=Math.cos(O)*(S+G*.5);return[Math.cos(W)*N,Z,Math.sin(W)*N]};for(let O=0;O<L;O++){const W=O/L,G=(O+1)/L,N=E-W*(E-D),Z=E-G*(E-D),U=(N-Z)*.16;for(let B=0;B<F;B++){const V=B/F*Math.PI*2,H=(B+1)/F*Math.PI*2,q=(H-V)*.14,j=R(N,V,0),K=R(N,H,0),at=R(Z,H,0),Q=R(Z,V,0),et=Math.min(e*.42,6.5),nt=R(N-U,V+q,et),dt=R(N-U,H-q,et),wt=R(Z+U,H-q,et),bt=R(Z+U,V+q,et);Qt(C,P,b,A,T,j,nt,dt,K,d),Qt(C,P,b,A,T,K,dt,wt,at,d),Qt(C,P,b,A,T,at,wt,bt,Q,d),Qt(C,P,b,A,T,Q,bt,nt,j,d),Qt(C,P,b,A,T,nt,bt,wt,dt,h)}}for(let O=0;O<F;O++){const W=O/F*Math.PI*2,G=(O+1)/F*Math.PI*2,N=R(D,W,0),Z=R(D,G,0),U=R(k,G,0),B=R(k,W,0);Qt(C,P,b,A,T,N,B,U,Z,d)}p.push(Xo(C,P,b,A,T))}const M=Math.max(4,Math.round(a));for(let C=0;C<M;C++){const P=C/M*Math.PI*2,b=8,A=[],T=[],F=[],L=[],D=[],E=Math.max(2.2,i*2*Math.PI/(M*5.2)),R=Math.max(3.5,e*.34);for(let O=0;O<b;O++){const W=_-O/b*(_-k),G=_-(O+1)/b*(_-k),N=Math.sin(W)*(i-1.5),Z=Math.cos(W)*t,U=N+R,B=Math.sin(G)*(i-1.5),V=Math.cos(G)*t,H=B+R,q=Math.cos(P),j=Math.sin(P),K=-j*E,at=q*E,Q=[q*N-K,Z,j*N-at],et=[q*N+K,Z,j*N+at],nt=[q*B-K,V,j*B-at],dt=[q*B+K,V,j*B+at],wt=[q*U-K*.72,Z+1.2,j*U-at*.72],bt=[q*U+K*.72,Z+1.2,j*U+at*.72],Lt=[q*H-K*.72,V+1.2,j*H-at*.72],At=[q*H+K*.72,V+1.2,j*H+at*.72];Qt(A,T,F,L,D,wt,bt,At,Lt,d),Qt(A,T,F,L,D,Q,wt,Lt,nt,d),Qt(A,T,F,L,D,bt,et,dt,At,d)}p.push(Xo(A,T,F,L,D))}const g=Math.cos(k)*t,w=ue({height:e*.85,rTop:o+7,rShaft:o+9,rBaseFlare:2,flareHeight:4,radialSegs:48,heightSegs:4,capTop:!1,capBottom:!1,zoneVal:m});w.translate(0,g-e*.45,0),p.push(w);{const C=[],P=[],b=[],A=[],T=[],F=Math.sin(k)*y,L=Math.sin(k)*i,D=Math.cos(k)*t,E=Math.cos(k)*S;for(let R=0;R<f;R++){const O=R/f*Math.PI*2,W=(R+1)/f*Math.PI*2,G=[Math.cos(O)*F,E,Math.sin(O)*F],N=[Math.cos(W)*F,E,Math.sin(W)*F],Z=[Math.cos(W)*L,D,Math.sin(W)*L],U=[Math.cos(O)*L,D,Math.sin(O)*L];Qt(C,P,b,A,T,G,U,Z,N,m)}p.push(Xo(C,P,b,A,T))}return ut(p)}function Qo({width:i=64,runLength:t=180,height:e=90,flightCount:o=3,stepsPerFlight:a=14,landingDepth:r=14,balustradeWidth:s=2.6,balustradeHeight:n=1.15,skirtDrop:u=0,zoneTread:l=0,zoneRiser:c=1,zoneBalustrade:d=6}={}){const h=[],m=Math.max(1,Math.round(o)),p=Math.max(2,Math.round(a)),f=Math.max(0,m-1),v=f*r,S=Math.max(10,t-v)/m,x=e/m,k=S/p,_=x/p,g=Math.max(4,i-s*2)*.5,w=[],C=[],P=[],b=[],A=[];let T=0,F=0;for(let L=0;L<m;L++){const D=T,E=F;for(let W=0;W<p;W++){const G=T,N=T+_,Z=F,U=F-k;Qt(w,C,P,b,A,[-g,G,Z],[g,G,Z],[g,N,Z],[-g,N,Z],c),Qt(w,C,P,b,A,[-g,N,Z],[g,N,Z],[g,N,U],[-g,N,U],l),T=N,F=U}const R=T,O=F;Qt(w,C,P,b,A,[g,u,E],[g,u,O],[g,R,O],[g,D,E],c),Qt(w,C,P,b,A,[-g,u,O],[-g,u,E],[-g,D,E],[-g,R,O],c);for(const W of[-1,1]){const G=W*(g+s*.5),N=G-W*(s*.5),Z=G+W*(s*.5),U=Math.min(N,Z),B=Math.max(N,Z),V=[U,D+n,E],H=[B,D+n,E],q=[U,R+n,O],j=[B,R+n,O];Qt(w,C,P,b,A,V,H,j,q,d),Qt(w,C,P,b,A,[B,u,E],[B,u,O],j,H,d),Qt(w,C,P,b,A,[U,u,O],[U,u,E],V,q,d),Qt(w,C,P,b,A,[U,u,E],[B,u,E],H,V,d)}if(L<f){const W=F,G=F-r;Qt(w,C,P,b,A,[-g,T,W],[g,T,W],[g,T,G],[-g,T,G],l),Qt(w,C,P,b,A,[g,u,W],[g,u,G],[g,T,G],[g,T,W],c),Qt(w,C,P,b,A,[-g,u,G],[-g,u,W],[-g,T,W],[-g,T,G],c);for(const N of[-1,1]){const Z=N*(g+s*.5),U=lt({wBot:s,dBot:r,wTop:s*.9,dTop:r,height:T+n-u,bevel:.25,zoneFace:d,zoneBevel:c});U.translate(Z,u,(W+G)*.5),h.push(U);const B=lt({wBot:s*1.45,dBot:s*1.45,wTop:s*1.15,dTop:s*1.15,height:n*1.85,bevel:.35,tiers:2,zoneFace:d,zoneBevel:c});B.translate(Z,T,W-r*.5),h.push(B)}F=G}}for(const L of[-1,1]){const D=L*(g+s*.5),E=lt({wBot:s*1.5,dBot:s*1.5,wTop:s*1.15,dTop:s*1.15,height:n*1.9,bevel:.35,tiers:2,zoneFace:d,zoneBevel:c});E.translate(D,0,0),h.push(E);const R=lt({wBot:s*1.5,dBot:s*1.5,wTop:s*1.15,dTop:s*1.15,height:n*1.9,bevel:.35,tiers:2,zoneFace:d,zoneBevel:c});R.translate(D,T,F),h.push(R)}return Qt(w,C,P,b,A,[g,u,F],[-g,u,F],[-g,T,F],[g,T,F],c),h.unshift(Xo(w,C,P,b,A)),ut(h)}const ya=new Dt,ba=new Ht,Dn=new po,xa=new z,wa=new z,Vl=new z(0,1,0);function Cr(i){if(typeof i=="function")return i;let t=2463534242;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function i0(i,t,e,o,a){for(let s=0;s<t.length;s+=3){const n=t[s],u=t[s+1],l=t[s+2],c=Math.hypot(n,u,l);!Number.isFinite(c)||c<1e-6?(t[s]=0,t[s+1]=1,t[s+2]=0):(t[s]=n/c,t[s+1]=u/c,t[s+2]=l/c)}const r=new te;return r.setAttribute("position",new Yt(i,3)),r.setAttribute("normal",new Yt(t,3)),r.setAttribute("uv",new Yt(e,2)),r.setAttribute("aZone",new Yt(o,1)),a&&a.length>0&&r.setIndex(a),r.computeBoundingSphere(),r}function vi(i,t,e,o,a,r,s,n,u,l=0){const c=s[0]-r[0],d=s[1]-r[1],h=s[2]-r[2],m=n[0]-r[0],p=n[1]-r[1],f=n[2]-r[2];let v=d*f-h*p,y=h*m-c*f,S=c*p-d*m;const x=Math.hypot(v,y,S)||1;v/=x,y/=x,S/=x;const k=Math.hypot(c,d,h),_=Math.hypot(u[0]-r[0],u[1]-r[1],u[2]-r[2]),M=i.length/3;i.push(r[0],r[1],r[2],s[0],s[1],s[2],n[0],n[1],n[2],u[0],u[1],u[2]);for(let g=0;g<4;g++)t.push(v,y,S),o.push(l);e.push(0,0,k,0,k,_,0,_),a.push(M,M+1,M+2,M,M+2,M+3)}const cm=`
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
`,um=`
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
`;function ns(i,t,e,o,a,r=!1){const s=new It({vertexShader:cm,fragmentShader:um,side:r?Rt:ra,uniforms:{uTime:{value:0},uMode:{value:t},uSunDir:{value:new z(.3,.7,-.6).normalize()},uSunColor:{value:new ot(1.05,1,.94)},uSkyColor:{value:new ot(.28,.42,.62)},uGroundColor:{value:new ot(.14,.16,.18)},uPrimaryTint:{value:new ot(e)},uSecondaryTint:{value:new ot(o)},uGlowTint:{value:new ot(a)}}});return i._trackMat(s)}function dm(i=12,t=1.15){const e=[],o=Math.max(2,Math.round(i/3)+1),a=lt({wBot:i,dBot:.36,wTop:i,dTop:.3,height:.18,bevel:.05,zoneFace:6,zoneBevel:1});a.translate(0,t-.18,0),e.push(a);const r=lt({wBot:i,dBot:.42,wTop:i,dTop:.36,height:.22,bevel:.05,zoneFace:0,zoneBevel:1});e.push(r);for(let s=0;s<o;s++){const n=(s/(o-1)-.5)*(i-.5),u=s===0||s===o-1,l=lt({wBot:u?.52:.26,dBot:u?.52:.26,wTop:u?.44:.22,dTop:u?.44:.22,height:u?t*1.16:t-.16,bevel:.06,zoneFace:u?6:1,zoneBevel:0});l.translate(n,.15,0),e.push(l)}return ut(e)}function hm(i="eastern"){const t=[],e=lt({wBot:5.6,dBot:3.4,wTop:4.8,dTop:2.8,height:.65,bevel:.2,tiers:2,zoneFace:0,zoneBevel:6});t.push(e);for(const a of[-1,1]){const r=lt({wBot:.9,dBot:1.4,wTop:.82,dTop:1.3,height:3.9,bevel:.14,zoneFace:1,zoneBevel:6});r.translate(a*1.65,.6,0),t.push(r)}const o=lt({wBot:2.5,dBot:.8,wTop:2.5,dTop:.8,height:3.7,bevel:.1,zoneFace:3,zoneBevel:2});if(o.translate(0,.6,0),t.push(o),i==="eastern"||i==="khmer"||i==="indian"){const a=Gs({width:5.4,depth:2.8,height:1.6,overhang:.8,roofThick:.35,dougongCount:3,ridgeOrnament:!0,zoneRoof:6,zoneRidge:6,zoneBracket:1});a.translate(0,4.4,0),t.push(a)}else{const a=lt({wBot:5.4,dBot:2.2,wTop:i==="gothic"?2.4:5.8,dTop:2.4,height:i==="gothic"?2.2:1.1,bevel:.25,tiers:2,zoneFace:6,zoneBevel:1});a.translate(0,4.4,0),t.push(a)}return ut(t)}function mm(i="eastern"){const t=[],e=lt({wBot:1.3,dBot:1.3,wTop:.72,dTop:.72,height:.8,bevel:.16,tiers:2,zoneFace:0,zoneBevel:6});t.push(e);const o=ue({height:2.2,rTop:.22,rShaft:.24,rBaseFlare:.12,flareHeight:.4,radialSegs:10,heightSegs:4,zoneVal:1});o.translate(0,.8,0),t.push(o);const a=lt({wBot:.9,dBot:.9,wTop:1.05,dTop:1.05,height:.85,bevel:.18,zoneFace:3,zoneBevel:6});a.translate(0,2.9,0),t.push(a);const r=lt({wBot:i==="eastern"?1.7:1.3,dBot:i==="eastern"?1.7:1.3,wTop:.25,dTop:.25,height:.75,bevel:.18,tiers:2,zoneFace:6,zoneBevel:1});return r.translate(0,3.7,0),t.push(r),ut(t)}function pm(i="eastern"){const t=[];if(i==="eastern"||i==="khmer"||i==="indian"){const e=lt({wBot:12.5,dBot:12.5,wTop:11,dTop:11,height:1.6,bevel:1.8,tiers:2,zoneFace:0,zoneBevel:6});t.push(e);for(const a of[-1,1])for(const r of[-1,1]){const s=ue({height:6.2,rTop:.42,rShaft:.46,rBaseFlare:.18,flareHeight:.6,radialSegs:12,heightSegs:4,zoneVal:4});s.translate(a*3.6,1.5,r*3.6),t.push(s)}const o=Gs({width:11.5,depth:11.5,height:4.8,overhang:2.2,roofThick:.45,doubleEave:i==="eastern",dougongCount:4,ridgeOrnament:!0,zoneRoof:6,zoneRidge:6,zoneBracket:1});o.translate(0,7.6,0),t.push(o)}else if(i==="western"||i==="petra"){const e=En({width:12,depth:10,colHeight:6.2,colCount:4,colRows:2,colRadius:.42,pedimentHeight:2.6,entablatureHeight:1.6,stepsHeight:1.2,flutingCount:10,zoneMain:0,zoneTrim:6,zoneRecess:3});t.push(e)}else if(i==="gothic"){const e=lt({wBot:8.5,dBot:11.5,wTop:8.2,dTop:11.2,height:6.8,bevel:.5,zoneFace:0,zoneBevel:3});t.push(e);const o=lt({wBot:9.2,dBot:12.2,wTop:.8,dTop:9.5,height:6.2,bevel:.4,zoneFace:1,zoneBevel:6});o.translate(0,6.7,0),t.push(o)}else{const e=lt({wBot:12,dBot:12,wTop:9.8,dTop:9.8,height:2.2,bevel:1.2,tiers:2,zoneFace:0,zoneBevel:6});t.push(e);for(const a of[-1,1])for(const r of[-1,1]){const s=lt({wBot:1.8,dBot:1.8,wTop:1.5,dTop:1.5,height:5.5,bevel:.25,zoneFace:0,zoneBevel:1});s.translate(a*3.4,2.1,r*3.4),t.push(s)}const o=lt({wBot:10.6,dBot:10.6,wTop:4.5,dTop:4.5,height:3.8,bevel:1.8,tiers:2,zoneFace:6,zoneBevel:5});o.translate(0,7.5,0),t.push(o)}return ut(t)}function fm(i="eastern"){const t=[],e=lt({wBot:2.8,dBot:2.8,wTop:2.2,dTop:2.2,height:1.8,bevel:.35,tiers:2,zoneFace:0,zoneBevel:6});if(t.push(e),i==="egyptian"||i==="aztec"||i==="babylon"){const o=lt({wBot:1.6,dBot:1.1,wTop:.5,dTop:.4,height:4.8,bevel:.2,tiers:2,zoneFace:1,zoneBevel:6});o.translate(0,1.8,0),t.push(o)}else{const o=ue({height:3.4,rTop:.55,rShaft:.72,rBaseFlare:.35,flareHeight:.8,radialSegs:12,heightSegs:6,zoneVal:6});o.translate(0,1.8,0),t.push(o);const a=lt({wBot:.85,dBot:.85,wTop:.45,dTop:.45,height:1.1,bevel:.22,zoneFace:6,zoneBevel:1});a.translate(0,5.1,0),t.push(a)}return ut(t)}function vm(){const i=[],t=lt({wBot:1.8,dBot:1.8,wTop:1.1,dTop:1.1,height:1.6,bevel:.25,zoneFace:0,zoneBevel:6});i.push(t);const e=ue({height:16.4,rTop:.14,rShaft:.22,rBaseFlare:.18,flareHeight:1.5,radialSegs:10,heightSegs:6,zoneVal:6});return e.translate(0,1.6,0),i.push(e),ut(i)}function gm(){const i=[],t=lt({wBot:1.5,dBot:4.8,wTop:2.1,dTop:6.2,height:.95,bevel:.65,zoneFace:4,zoneBevel:6});i.push(t);const e=lt({wBot:1.2,dBot:2.2,wTop:.9,dTop:1.8,height:.85,bevel:.22,zoneFace:6,zoneBevel:1});return e.translate(0,.9,-.3),i.push(e),ut(i)}function ym(i="eastern"){const t=[],e=i==="western"||i==="persian"||i==="gothic"||i==="petra",o=i==="egyptian"||i==="babylon",a=ue({height:o?8.2:e?3.2:4.6,rTop:o?.28:.32,rShaft:.42,rBaseFlare:.3,flareHeight:1.2,radialSegs:8,heightSegs:4,zoneVal:0});if(t.push(a),e)for(let r=0;r<3;r++){const s=ue({height:4.2-r*.6,rTop:.25+(2-r)*.35,rShaft:1.5-r*.32,rBaseFlare:.2,flareHeight:.5,radialSegs:10,heightSegs:4,zoneVal:1});s.translate(0,2.4+r*2.5,0),t.push(s)}else if(o)for(let r=0;r<6;r++){const s=r/6*Math.PI*2,n=lt({wBot:.85,dBot:3.4,wTop:.2,dTop:2.8,height:.32,bevel:.1,zoneFace:1,zoneBevel:1});n.rotateX(.32),n.translate(0,8,1.5),n.rotateY(s),t.push(n)}else{const r=[[0,4.2,3.2,2.6],[-1,6.2,2.4,2.1],[.9,6.8,2.2,1.9],[0,8.2,2.1,1.8]];for(const[s,n,u,l]of r){const c=lt({wBot:u*1.4,dBot:u*1.4,wTop:u*.75,dTop:u*.75,height:l,bevel:u*.42,zoneFace:1,zoneBevel:1});c.translate(s,n,0),t.push(c)}}return ut(t)}function bm(){const i=[],t=[],e=[],o=[],a=[];return vi(i,t,e,o,a,[0,.05,.45],[.12,.04,0],[0,.05,-.45],[-.12,.04,0],0),vi(i,t,e,o,a,[-.1,.04,.15],[-.78,.14,-.05],[-.72,.12,-.28],[-.1,.04,-.18],1),vi(i,t,e,o,a,[.1,.04,-.18],[.72,.12,-.28],[.78,.14,-.05],[.1,.04,.15],1),i0(i,t,e,o,a)}function xm(){const i=lt({wBot:.55,dBot:.55,wTop:.28,dTop:.28,height:.75,bevel:.14,zoneFace:1,zoneBevel:1});return i.translate(0,3.2,0),i}function wm(){const i=[],t=[],e=[],o=[],a=[];for(let s=0;s<4;s++){const n=s/4,u=(s+1)/4,l=.2+n*2.8,c=.2+u*2.8,d=13+n*1.2,h=13+u*1.2,m=i.length/3;i.push(l,d,0,c,h,0,c,17.2,0,l,17.4,0);for(let p=0;p<4;p++)t.push(0,0,1),o.push(2);e.push(n,0,u,0,u,1,n,1),a.push(m,m+1,m+2,m,m+2,m+3)}return i0(i,t,e,o,a)}const Zl={eastern:{leaf:3828552,bark:5059876,bird:16052971,glow:16754744,bannerA:13117472,bannerB:15120448},western:{leaf:3890750,bark:5521972,bird:16184816,glow:16760149,bannerA:2774159,bannerB:14464072},aztec:{leaf:3106874,bark:4929575,bird:15918256,glow:16747562,bannerA:12860452,bannerB:2659966},egyptian:{leaf:5207098,bark:6442294,bird:16117986,glow:16758848,bannerA:13935672,bannerB:1988232},babylon:{leaf:3764802,bark:5652266,bird:16052970,glow:16753720,bannerA:2384560,bannerB:14725692},khmer:{leaf:2974777,bark:4732968,bird:16118502,glow:16755268,bannerA:12088872,bannerB:8004644},indian:{leaf:3501632,bark:5126696,bird:16184298,glow:16755256,bannerA:14243872,bannerB:14856760},petra:{leaf:5006914,bark:5981750,bird:15920354,glow:16752196,bannerA:11028534,bannerB:14198866},persian:{leaf:3564868,bark:5389869,bird:16119538,glow:5825752,bannerA:2001046,bannerB:14726730},gothic:{leaf:3429432,bark:4667436,bird:15395044,glow:16758360,bannerA:8528432,bannerB:3165310}};function gi(i,t,e,o=8){const a=[];if(!i||i.length===0||t<=0)return a;for(let r=0;r<t;r++){const s=i[r%i.length],n=s.y??s.localY??0;if(s.shape==="circle"){const u=Math.max(4,(s.r||40)-o),l=Math.sqrt(e())*u,c=e()*Math.PI*2;a.push({x:(s.cx||0)+Math.cos(c)*l,y:n,z:(s.cz||0)+Math.sin(c)*l,yaw:e()*Math.PI*2})}else if(s.shape==="annulus"){const u=(s.rIn||20)+o*.5,l=Math.max(u+2,(s.rOut||60)-o*.5),c=u+e()*(l-u),d=e()*Math.PI*2;a.push({x:(s.cx||0)+Math.cos(d)*c,y:n,z:(s.cz||0)+Math.sin(d)*c,yaw:-d})}else{const u=Math.max(4,(s.hx||40)-o),l=Math.max(4,(s.hz||40)-o);a.push({x:(s.cx||0)+(e()*2-1)*u,y:n,z:(s.cz||0)+(e()*2-1)*l,yaw:e()*Math.PI*2})}}return a}function Po(i,t,e,o,a=0,r=1,s=1,n=1){const u=i.clone();return(r!==1||s!==1||n!==1)&&u.scale(r,s,n),a!==0&&u.rotateY(a),u.translate(t,e,o),u}function fo(i,t,e={},o=null){const a=Cr(o),r=Zl[e.style]?e.style:"eastern",s=Zl[r],n=Number.isFinite(e.radius)?e.radius:320,u=Number.isFinite(e.baseY)?e.baseY:12,l=Array.isArray(e.deckAreas)?e.deckAreas:[],c=e.archMat||ns(i,3,14209734,10259304,s.glow),d=Array.isArray(e.railingSegments)?e.railingSegments:[],h=Array.isArray(e.humanDoorPositions)?e.humanDoorPositions:[],m=Array.isArray(e.lanternPositions)?e.lanternPositions:l.length>0?gi(l,18,a,6):[],p=Array.isArray(e.pavilionPositions)?e.pavilionPositions:l.length>0?gi(l,4,a,14):[],f=Array.isArray(e.statuePositions)?e.statuePositions:[],v=Array.isArray(e.flagpolePositions)?e.flagpolePositions:[],y=Array.isArray(e.boatPositions)?e.boatPositions:[],S=Number.isFinite(e.treeCount)?e.treeCount:l.length>0?28:0,x=Number.isFinite(e.birdCount)?e.birdCount:24,k=[];if(d.length>0)for(const g of d){let w,C,P,b,A;if(g.ax!==void 0&&g.bx!==void 0){w=(g.ax+g.bx)*.5,P=(g.az+g.bz)*.5,C=g.y??u;const F=g.bx-g.ax,L=g.bz-g.az;b=Math.hypot(F,L),A=-Math.atan2(L,F)}else w=g.x??0,C=g.y??u,P=g.z??0,b=g.length??14,A=g.yaw??0;if(b<1.5)continue;const T=dm(b,1.15);A!==0&&T.rotateY(A),T.translate(w,C,P),k.push(T)}if(h.length>0){const g=hm(r);for(const w of h)k.push(Po(g,w.x,w.y??u,w.z,w.yaw??0,w.scale??1,w.scale??1,w.scale??1));g.dispose()}if(m.length>0){const g=mm(r);for(const w of m)k.push(Po(g,w.x,w.y??u,w.z,w.yaw??0));g.dispose()}if(f.length>0){const g=fm(r);for(const w of f){const C=w.scale??.9+a()*.35;k.push(Po(g,w.x,w.y??u,w.z,w.yaw??0,C,C,C))}g.dispose()}if(v.length>0){const g=vm();for(const w of v)k.push(Po(g,w.x,w.y??u,w.z,w.yaw??0));g.dispose()}if(y.length>0){const g=gm();for(const w of y)k.push(Po(g,w.x,w.y??u,w.z,w.yaw??a()*Math.PI*2));g.dispose()}if(k.length>0&&i._addMesh(i._trackGeo(ut(k)),c,t),p.length>0){const g=i._trackGeo(pm(r)),w=i._addInstanced(g,c,p.length,t);for(let C=0;C<p.length;C++){const P=p[C],b=P.scale??.92+a()*.32;xa.set(P.x,P.y??u,P.z),ba.setFromAxisAngle(Vl,P.yaw??0),wa.set(b,b,b),ya.compose(xa,ba,wa),w.setMatrixAt(C,ya)}w.instanceMatrix.needsUpdate=!0}const _=Array.isArray(e.treePositions)?e.treePositions:gi(l,S,a,8);if(_.length>0){const g=i._trackGeo(ym(r)),w=ns(i,0,s.leaf,s.bark,s.glow,!1),C=i._addInstanced(g,w,_.length,t,!0);for(let P=0;P<_.length;P++){const b=_[P],A=b.scale??.85+a()*.55;xa.set(b.x,b.y??u,b.z),ba.setFromAxisAngle(Vl,b.yaw??a()*Math.PI*2),wa.set(A,A,A),ya.compose(xa,ba,wa),C.setMatrixAt(P,ya)}C.instanceMatrix.needsUpdate=!0}if(x>0){const g=i._trackGeo(bm()),w=ns(i,1,s.bird,15262420,s.glow,!0),C=i._addInstanced(g,w,x,t,!0),P=[];for(let b=0;b<x;b++){const A=n*(.28+a()*.72),T=u+26+a()*145,F=a()>.5?1:-1;P.push({orbitR:A,yBase:T,angle0:a()*Math.PI*2,speed:F*(.045+a()*.055),bobAmp:4+a()*9,bobFreq:.4+a()*.6,scale:.85+a()*.55,dir:F})}i._animables.push(b=>{for(let A=0;A<P.length;A++){const T=P[A],F=T.angle0+b*T.speed,L=Math.cos(F)*T.orbitR,D=Math.sin(F)*T.orbitR,E=T.yBase+Math.sin(b*T.bobFreq+T.angle0)*T.bobAmp,R=T.dir>0?-F:-F+Math.PI;xa.set(L,E,D),Dn.set(0,R,T.dir*.22,"YXZ"),ba.setFromEuler(Dn),wa.setScalar(T.scale),ya.compose(xa,ba,wa),C.setMatrixAt(A,ya)}C.instanceMatrix.needsUpdate=!0})}const M=[];if(m.length>0){const g=xm();for(const w of m)M.push(Po(g,w.x,w.y??u,w.z,0));g.dispose()}if(v.length>0){const g=wm();for(const w of v)M.push(Po(g,w.x,w.y??u,w.z,w.yaw??a()*Math.PI*2));g.dispose()}if(M.length>0){const g=ns(i,2,s.bannerA,s.bannerB,s.glow,!0);i._addMesh(i._trackGeo(ut(M)),g,t,!0)}}function _m(){const i=[],t=lt({wBot:16,dBot:16,wTop:15,dTop:15,height:1.4,bevel:4,zoneFace:0,zoneBevel:6});i.push(t);for(const e of[-1,1])for(const o of[-1,1]){const a=lt({wBot:.9,dBot:.9,wTop:.7,dTop:.7,height:1.9,bevel:.2,zoneFace:1,zoneBevel:3});a.translate(e*6,.2,o*6),i.push(a)}return ut(i)}function Mm(){const i=[],t=lt({wBot:1.4,dBot:8.4,wTop:1.4,dTop:8.4,height:.16,bevel:.1,zoneFace:1,zoneBevel:1});t.translate(-2.4,1.42,0),i.push(t);const e=lt({wBot:1.4,dBot:8.4,wTop:1.4,dTop:8.4,height:.16,bevel:.1,zoneFace:1,zoneBevel:1});e.translate(2.4,1.42,0),i.push(e);const o=lt({wBot:4.8,dBot:1.5,wTop:4.8,dTop:1.5,height:.16,bevel:.1,zoneFace:1,zoneBevel:1});return o.translate(0,1.42,0),i.push(o),ut(i)}function Sm(){const i=[],t=lt({wBot:5.5,dBot:5.5,wTop:4.2,dTop:4.2,height:2.4,bevel:.6,zoneFace:1,zoneBevel:2});i.push(t);const e=ze({length:14.5,width:2.2,depth:2.2,bays:6,chordThick:.28});e.translate(0,2.2,0),i.push(e);const o=ze({length:14,width:1.6,depth:1.8,bays:6,chordThick:.24});o.rotateZ(-Math.PI*.42),o.translate(-2,16.5,0),i.push(o);const a=lt({wBot:2.8,dBot:2.6,wTop:2.5,dTop:2.4,height:2.2,bevel:.35,zoneFace:3,zoneBevel:6});return a.translate(1.2,15.2,0),i.push(a),ut(i)}function Cm(){const i=[],t=lt({wBot:6.4,dBot:9.2,wTop:5.8,dTop:8.6,height:3.6,bevel:.85,tiers:2,zoneFace:0,zoneBevel:1});t.translate(0,.8,0),i.push(t);const e=lt({wBot:6.5,dBot:6.2,wTop:6.5,dTop:6.2,height:.9,bevel:.15,zoneFace:3,zoneBevel:6});e.translate(0,2.2,0),i.push(e);const o=ue({height:3.4,rTop:.08,rShaft:.15,rBaseFlare:.25,flareHeight:.5,radialSegs:8,heightSegs:3,zoneVal:6});return o.translate(1.4,4.3,-2),i.push(o),ut(i)}function km(){const i=[],t=ze({length:11.5,width:1.2,depth:1.2,bays:5,chordThick:.18});i.push(t);const e=lt({wBot:2.2,dBot:1.6,wTop:2.4,dTop:1.8,height:1.4,bevel:.25,zoneFace:1,zoneBevel:6});return e.rotateX(.35),e.translate(0,11.5,.4),i.push(e),ut(i)}function Pm(i=1){const t=[],e=lt({wBot:2.6*i,dBot:11.5*i,wTop:1.8*i,dTop:9.2*i,height:2.2*i,bevel:.65*i,zoneFace:0,zoneBevel:1});t.push(e);const o=lt({wBot:9.4*i,dBot:4.2*i,wTop:7.8*i,dTop:2.6*i,height:.45*i,bevel:.22*i,zoneFace:1,zoneBevel:0});o.translate(0,.75*i,-1.2*i),t.push(o);const a=lt({wBot:1.4*i,dBot:2.6*i,wTop:1*i,dTop:1.8*i,height:.85*i,bevel:.25*i,zoneFace:3,zoneBevel:5});a.translate(0,1.9*i,2.8*i),t.push(a);const r=lt({wBot:1.8*i,dBot:1.2*i,wTop:1.6*i,dTop:1*i,height:1.2*i,bevel:.25*i,zoneFace:5,zoneBevel:3});return r.translate(0,.6*i,-6.1*i),t.push(r),ut(t)}function dn(i,t,e,o,a,r,s){const n=[],u=[],l=_m(),c=Mm(),d=Sm(),h=Cm(),m=km();for(const p of a)if(p.kind==="helipad")n.push(Po(l,p.x,p.y,p.z,p.yaw??0)),u.push(Po(c,p.x,p.y,p.z,p.yaw??0));else if(p.kind==="crane")n.push(Po(d,p.x,p.y,p.z,p.yaw??0));else if(p.kind==="module")n.push(Po(h,p.x,p.y,p.z,p.yaw??0));else if(p.kind==="spotlight"){n.push(Po(m,p.x,p.y,p.z,p.yaw??0));const f=lt({wBot:1.5,dBot:.4,wTop:1.5,dTop:.4,height:.8,bevel:.1,zoneFace:1,zoneBevel:1});f.rotateY(p.yaw??0),f.translate(p.x,p.y+11.8,p.z),u.push(f)}if(l.dispose(),c.dispose(),d.dispose(),h.dispose(),m.dispose(),n.length>0&&i._addMesh(i._trackGeo(ut(n)),e,t),u.length>0){const p=ns(i,2,5825791,16755264,7400703,!0);i._addMesh(i._trackGeo(ut(u)),p,t,!0)}zs(i,t,r,14,o,{baseY:s,ySpread:95,craftScale:1,speedScale:1,glowHex:7137535})}function Am(i,t,e,o,a=null){const r=Cr(a);if(e==="liminal_pool_viaduct"){const s=[],n=[],u=[],l=[],c=[];for(let d=0;d<20;d++){const h=d/20*Math.PI*2;if(s.push({x:Math.cos(h)*218,y:12,z:Math.sin(h)*218,yaw:-h}),d%5===0&&n.push({x:Math.cos(h)*228,y:12,z:Math.sin(h)*228,yaw:-h,scale:1.05}),d%2===0){const m=(d+.5)/20*Math.PI*2;c.push({ax:Math.cos(h)*211,az:Math.sin(h)*211,bx:Math.cos(m)*211,bz:Math.sin(m)*211,y:12})}}for(let d=0;d<6;d++){const h=d/6*Math.PI*2+.3,m=90+r()*85;l.push({x:Math.cos(h)*m,y:9.4,z:Math.sin(h)*m,yaw:h+1.2})}u.push({x:0,y:12,z:228,yaw:0},{x:-275,y:20,z:18,yaw:0}),fo(i,t,{style:"western",archMat:o,radius:260,baseY:12,lanternPositions:s,pavilionPositions:n,humanDoorPositions:u,boatPositions:l,railingSegments:c,deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:215,rOut:242,y:12}],treeCount:16,birdCount:24},r);return}if(e==="ivory_catenary_spire"){const s=[],n=[],u=[],l=[],c=[];for(let d=0;d<24;d++){const h=d/24*Math.PI*2;s.push({x:Math.cos(h)*465,y:14,z:Math.sin(h)*465,yaw:-h}),d%4===0&&(n.push({x:Math.cos(h)*320,y:14,z:Math.sin(h)*320,yaw:-h,scale:1.15}),l.push({x:Math.cos(h+.12)*440,y:14,z:Math.sin(h+.12)*440,yaw:-h})),d%3===0&&u.push({x:Math.cos(h)*195,y:240,z:Math.sin(h)*195,yaw:-h})}for(let d=0;d<16;d++){const h=d/16*Math.PI*2,m=(d+.45)/16*Math.PI*2;c.push({ax:Math.cos(h)*212,az:Math.sin(h)*212,bx:Math.cos(m)*212,bz:Math.sin(m)*212,y:240})}fo(i,t,{style:"western",archMat:o,radius:420,baseY:14,lanternPositions:s,pavilionPositions:n,statuePositions:u,flagpolePositions:l,railingSegments:c,humanDoorPositions:[{x:0,y:14,z:124,yaw:0},{x:124,y:14,z:0,yaw:Math.PI*.5}],deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:250,rOut:470,y:14}],treeCount:32,birdCount:36},r);return}if(e==="cliff_monolith_sanctuary"){const s=[],n=[],u=[],l=[];for(let c=-8;c<=8;c++){const d=c*48;s.push({x:d,y:8,z:36,yaw:0}),c%4===0&&n.push({x:d,y:8,z:-48,yaw:0,scale:1})}for(let c=-420;c<420;c+=28)u.push({ax:c,az:44,bx:c+22,bz:44,y:8});l.push({x:-55,y:12.1,z:6,yaw:.4},{x:45,y:12.1,z:10,yaw:-.6}),fo(i,t,{style:"western",archMat:o,radius:360,baseY:8,lanternPositions:s,pavilionPositions:n,railingSegments:u,boatPositions:l,statuePositions:[{x:-140,y:8,z:22,yaw:0},{x:140,y:8,z:22,yaw:0}],humanDoorPositions:[{x:0,y:8,z:-65,yaw:0}],deckAreas:[{shape:"box",cx:0,cz:-35,hx:380,hz:40,y:8}],treeCount:22,birdCount:26},r);return}if(e==="ancient_stargate_ruin"){const s=[],n=[],u=[],l=[],c=[];for(let d=0;d<16;d++){const h=d/16*Math.PI*2;s.push({x:Math.cos(h)*136,y:28,z:Math.sin(h)*136,yaw:-h}),d%4===0&&(n.push({x:Math.cos(h)*112,y:28,z:Math.sin(h)*112,yaw:-h}),c.push({x:Math.cos(h+.1)*395,y:118,z:Math.sin(h+.1)*395,yaw:-h})),d%2===0&&u.push({x:Math.cos(h)*388,y:118,z:Math.sin(h)*388,yaw:-h})}for(let d=0;d<8;d++){const h=d/8*Math.PI*2+.25,m=220+d%3*42;l.push({x:Math.cos(h)*m,y:8.4,z:Math.sin(h)*m,yaw:h+Math.PI*.5})}fo(i,t,{style:"khmer",archMat:o,radius:360,baseY:28,lanternPositions:s,pavilionPositions:n,statuePositions:u,flagpolePositions:c,boatPositions:l,humanDoorPositions:[{x:0,y:28,z:132,yaw:0},{x:0,y:28,z:-132,yaw:Math.PI}],deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:65,rOut:132,y:28}],treeCount:28,birdCount:30},r);return}if(e==="planetary_engine_thruster"){const s=[];for(let n=0;n<8;n++){const u=n/8*Math.PI*2,l=Math.cos(u)*445,c=Math.sin(u)*445;s.push({kind:n%2===0?"helipad":"crane",x:l,y:385,z:c,yaw:-u}),s.push({kind:"spotlight",x:Math.cos(u+.08)*420,y:385,z:Math.sin(u+.08)*420,yaw:-u}),n%2===1&&s.push({kind:"module",x:Math.cos(u-.08)*440,y:385,z:Math.sin(u-.08)*440,yaw:-u})}dn(i,t,o,r,s,560,440);return}if(e==="blame_abyssal_wall"){const s=[{kind:"helipad",x:0,y:10,z:-260,yaw:0},{kind:"helipad",x:0,y:10,z:260,yaw:0},{kind:"helipad",x:0,y:284,z:0,yaw:.4},{kind:"crane",x:-85,y:10,z:-140,yaw:.3},{kind:"crane",x:85,y:10,z:140,yaw:-.5},{kind:"crane",x:-120,y:134,z:-175,yaw:0},{kind:"module",x:-110,y:10,z:40,yaw:.1},{kind:"module",x:110,y:10,z:-40,yaw:-.2},{kind:"module",x:115,y:134,z:175,yaw:0}];for(let n=-440;n<=440;n+=110)s.push({kind:"spotlight",x:-155,y:10,z:n,yaw:Math.PI*.5}),s.push({kind:"spotlight",x:155,y:10,z:n,yaw:-Math.PI*.5});dn(i,t,o,r,s,420,290);return}if(e==="space_elevator_anchor"){const s=[];for(let n=0;n<6;n++){const u=n/6*Math.PI*2;s.push({kind:"helipad",x:Math.cos(u)*375,y:235,z:Math.sin(u)*375,yaw:-u}),s.push({kind:"crane",x:Math.cos(u+.15)*365,y:235,z:Math.sin(u+.15)*365,yaw:-u}),s.push({kind:"module",x:Math.cos(u-.15)*375,y:235,z:Math.sin(u-.15)*375,yaw:-u}),s.push({kind:"spotlight",x:Math.cos(u)*115,y:34,z:Math.sin(u)*115,yaw:-u})}dn(i,t,o,r,s,490,360);return}if(e==="crashed_oneill_wreck"){const s=[{kind:"helipad",x:235,y:16,z:360,yaw:.2},{kind:"helipad",x:0,y:220,z:-140,yaw:0},{kind:"crane",x:205,y:16,z:330,yaw:-.7},{kind:"crane",x:265,y:16,z:385,yaw:1.4},{kind:"module",x:205,y:16,z:392,yaw:.4},{kind:"module",x:265,y:16,z:325,yaw:-.4},{kind:"spotlight",x:198,y:16,z:360,yaw:-Math.PI*.5},{kind:"spotlight",x:272,y:16,z:360,yaw:Math.PI*.5},{kind:"spotlight",x:-85,y:220,z:-80,yaw:.3},{kind:"spotlight",x:85,y:220,z:-200,yaw:-.3}];dn(i,t,o,r,s,440,210)}}function zs(i,t,e=6700,o=48,a=null,r={}){const s=Cr(a),n=Math.max(1,Math.round(o)),u=r.craftScale??(e>2e3?1.35:1),l=r.baseY??0,c=r.ySpread??(e>2e3?220:85),d=r.radialBand??(e>2e3?Math.max(180,e*.06):Math.max(40,e*.22)),h=r.glowHex??7137535,m=i._trackGeo(Pm(u)),p=ns(i,3,14476526,5661816,h,!1),f=i._addInstanced(m,p,n,t);m.boundingSphere||m.computeBoundingSphere();const v=m.boundingSphere.radius+m.boundingSphere.center.length();let y=0;const S=[];for(let x=0;x<n;x++){const k=s()>.35?1:-1,_=e+(s()*2-1)*d,M=(120+s()*140)*(r.speedScale??1),g=k*(M/Math.max(80,_));S.push({r:_,y0:l+(s()*2-1)*c,angle0:s()*Math.PI*2,angSpeed:g,bobAmp:4+s()*14,bobFreq:.25+s()*.45,scale:.8+s()*.55,dir:k});const w=S[x],C=Math.hypot(w.r,Math.abs(w.y0-l)+w.bobAmp)+v*w.scale;y=Math.max(y,C)}return f.boundingSphere=new fs(new z(0,l,0),y),i._animables.push(x=>{for(let k=0;k<S.length;k++){const _=S[k],M=_.angle0+x*_.angSpeed,g=Math.cos(M)*_.r,w=Math.sin(M)*_.r,C=_.y0+Math.sin(x*_.bobFreq+_.angle0)*_.bobAmp,P=_.dir>0?-M:-M+Math.PI;xa.set(g,C,w),Dn.set(0,P,_.dir*.14,"YXZ"),ba.setFromEuler(Dn),wa.setScalar(_.scale),ya.compose(xa,ba,wa),f.setMatrixAt(k,ya)}f.instanceMatrix.needsUpdate=!0}),f}const Tm=["orbital_ring","halo_ring","oneill_cluster","stanford_torus","wormhole_stargate","dyson_shell","dyson_swarm","penrose_blackhole",...Xc,...e0],ge=new z,Co=new z,lo=new z,co=new Dt,to=new Ht,Yl=new po,uo=new z,ho=new z(0,1,0);function zm(i){let t=i>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function r0(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}const Rm={aerospace_titanium:0,monolith_obsidian:1,ivory_travertine:2,sacred_celadon_gold:3};function Bm(i){const t=(i==null?void 0:i.variant)||{},e=t.materialEthos||"aerospace_titanium";return{seedInt:Number.isFinite(t.seedInt)?t.seedInt:r0(String((i==null?void 0:i.type)||"orbital_ring")),eraState:t.eraState||"constructing",completeness:$.clamp(Number(t.completeness??.72),.35,1),complexity:$.clamp(Number(t.complexity??.76),.15,1),symmetry:$.clamp(Math.round(t.symmetry??6),4,8),materialEthos:e,ethosIndex:Rm[e]??0,formStyle:t.formStyle||"angular"}}const ws=`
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
`,Fm=`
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

${la}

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
`,jl=`
#include <common>
#include <packing>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uPlanetCenter;
uniform float uPlanetRadius;

${la}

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
`,Em=`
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
`,Dm=`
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
`,Im=`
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
`,Lm=`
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
`,Nm=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vLocalXY;
void main() {
  vLocalXY = position.xy;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,Gm=`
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
`;class Wm{constructor(){this.group=new Ct,this.group.name="SkyMegastructureRig",this._materials=[],this._geometries=[],this._animables=[],this._occluders=[],this._sunLockedEntries=[],this._planetRadius=4600,this._orbitalRingMeta=null,this._skyMeta=null,this._activeType=null,this._csmUniforms=null,this._lastCamPos=new z(0,12e3,18e3),this._lastSunDir=new z(.4,.5,-.7).normalize(),this._giScale=1}setGiScale(t){this._giScale=Math.max(0,Number(t)??1)}setCsmUniforms(t){this._csmUniforms=t||null}_trackGeo(t){return Ro(t,0),this._geometries.push(t),t}_trackMat(t){return this._materials.push(t),t}_addMesh(t,e,o,a=!1){var s;const r=new xt(t,e);return a&&(r.frustumCulled=!1),e.transparent||(r.castShadow=!((s=e.userData)!=null&&s.noShadowCast),r.receiveShadow=!0),o.add(r),r}_addInstanced(t,e,o,a,r=!1){var n;const s=new La(t,e,o);return r&&(s.frustumCulled=!1),e.transparent||(s.castShadow=!((n=e.userData)!=null&&n.noShadowCast),s.receiveShadow=!0),a.add(s),s}_addRingSections(t,e,o){for(const a of t)a.length&&this._addMesh(this._trackGeo(ut(a)),e,o)}_addRingGantries(t,e,o,a,r){const s=Array.from({length:8},()=>[]);for(const n of r)s[Math.floor(n*s.length/(2*Math.PI))].push(n);for(const n of s){if(!n.length)continue;const u=this._addInstanced(t,e,n.length,o);for(let l=0;l<n.length;l++){const c=n[l];co.makeRotationY(-c).setPosition(Math.cos(c)*a,0,Math.sin(c)*a),u.setMatrixAt(l,co)}u.instanceMatrix.needsUpdate=!0}}_createCitadelMat(t,e,o=7252688,a=!1,r=!1){const s=e.eraState==="fractured"?2:e.eraState==="constructing"?1:0,n=this._csmUniforms||{},u=new It({vertexShader:ws,fragmentShader:Fm,side:ra,uniforms:{...n,uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uPlanetCenter:{value:new z(0,0,0)},uPlanetRadius:{value:t},uPlanetBounceColor:{value:new ot(o)},uEraMode:{value:s},uEthosIndex:{value:e.ethosIndex??0},uDisableUmbra:{value:a?1:0},uCoreLightPos:{value:new z},uCoreLightColor:{value:new ot(0)},uCoreLightRange:{value:0}}});return u.userData.noShadowCast=!!r,this._trackMat(u)}build(t){var u,l;if(this.dispose(),!t||!t.skyMegastructure||!t.skyMegastructure.type)return;this._planetRadius=Math.max(1600,Number(t.planetRadius??4600));const e=t.skyMegastructure,o=Tm.includes(e.type)?e.type:"orbital_ring";this._activeType=o;const a=Bm(e),r=typeof e.spinSpeed=="number"?e.spinSpeed:.015,s=zm(r0(`${t.seed||"ORBIT-01"}_${o}_${a.seedInt}`)),n=((u=t.palette)==null?void 0:u.skyHorizon)??((l=t.palette)==null?void 0:l.fogColor)??7252688;if(Xc.includes(o))Dh(this,o,this._planetRadius,r,a,s,n);else if(e0.includes(o))em(this,o,this._planetRadius,r,a,s,n);else switch(o){case"orbital_ring":this._buildOrbitalRing(this._planetRadius,r,a,s,n);break;case"halo_ring":this._buildHaloRing(this._planetRadius,r,a,s,n);break;case"oneill_cluster":this._buildONeillCluster(this._planetRadius,r,a,s,n);break;case"stanford_torus":this._buildStanfordTorus(this._planetRadius,r,a,s,n);break;case"wormhole_stargate":this._buildWormholeStargate(this._planetRadius,r,a,s,n);break;case"dyson_shell":this._buildDysonShell(this._planetRadius,r,a,s,n);break;case"dyson_swarm":this._buildDysonSwarm(this._planetRadius,r,a,s,n);break;case"penrose_blackhole":this._buildPenroseBlackhole(this._planetRadius,r,a,s,n);break;default:this._buildOrbitalRing(this._planetRadius,r,a,s,n);break}}_buildOrbitalRing(t,e,o,a,r){const s=Math.round(t*1.46),n=Math.round(s*.082),u=Math.round(s*.044),l=Math.round(u*.56),c=Math.round(n*.4),d=new Ct;d.position.set(0,0,0),d.rotation.set(.14,.42,.1),this.group.add(d);const h=new Ct;d.add(h);const m=this._createCitadelMat(t,o,r,!1),p=32,f=Math.PI*2/p,v=.0042,y=new Array(p).fill("armor");if(o.eraState==="pristine")y[3]="truss",y[14]="truss",y[25]="truss";else if(o.eraState==="constructing")for(const b of[[2,3,4,5],[13,14,15],[24,25,26]])for(const A of b)y[A%p]="truss";else{for(const b of[2,3,5,11,12,14,21,22,28])y[b]="truss";for(const b of[4,13,23,29])y[b]="breach"}const S=Array.from({length:8},()=>[]),x=[],k=[],_=[],M=[],g=o.eraState==="pristine"?6:5,w=Math.floor(p/g),C=new Set;for(let b=0;b<g;b++){let A=(b*w+1)%p;for(let T=0;T<5;T++){const F=(A+T)%p;if(y[F]==="armor"&&!C.has(F)){A=F;break}}y[A]==="armor"&&(C.add(A),x.push((A+.5)*f))}for(let b=0;b<p;b++){const A=b*f+v*.5,T=f-v,F=y[b],L=S[Math.floor(b*S.length/p)];if(F==="armor"){const D=C.has(b),E=D?1.16:.88+a()*.24,R=D?1.15:.86+a()*.26;L.push(mo({radius:s,startAngle:A,arcAngle:T,baseWidth:n*E,baseHeight:u*R,trenchWidth:l*(D?1.06:.96+a()*.12),trenchDepth:c*(D?1.04:.92+a()*.14),tierSeed:(o.seedInt^Math.imul(b+1,2654435761))>>>0,complexity:o.complexity})),k.push(A+T*.28,A+T*.72),!D&&b%2===0&&_.push(A+T*.5)}else F==="truss"?(L.push(Te({coreZone:6,radius:s,startAngle:A-v*.6,arcAngle:T+v*1.2,width:n*.86,height:u*.84,bays:9})),k.push(A+T*.5)):(L.push(Te({coreZone:6,radius:s,startAngle:A-v*.5,arcAngle:T*.26,width:n*.72,height:u*.7,bays:4})),M.push(A+T*.55))}if(this._addRingSections(S,m,h),x.length>0){const b=this._trackGeo(ia({width:n*.92,depth:n*1.15,height:u*4.35})),A=this._addInstanced(b,m,x.length,h);for(let T=0;T<x.length;T++){const F=x[T];ge.set(Math.cos(F)*s,0,Math.sin(F)*s),to.setFromAxisAngle(ho,-F);const L=.92+T%3*.12;uo.set(L,L,L),co.compose(ge,to,uo),A.setMatrixAt(T,co)}A.instanceMatrix.needsUpdate=!0}if(k.length>0){const b=this._trackGeo(As({trenchSpan:l*1.12,depth:c*.65,beamThick:Math.max(10,u*.048)})),A=s+n*.5-c*.12;this._addRingGantries(b,m,h,A,k)}if(_.length>0){const b=this._trackGeo(Xe({finCount:10,finSpan:n*.52,finHeight:u*.56,finThick:Math.max(3.2,u*.013),spacing:Math.max(22,n*.055)})),A=this._addInstanced(b,m,_.length,h),T=s-n*.46;for(let F=0;F<_.length;F++){const L=_[F];ge.set(Math.cos(L)*T,(F%2===0?1:-1)*u*.24,Math.sin(L)*T),to.setFromAxisAngle(ho,-L+Math.PI),uo.set(1,1,1),co.compose(ge,to,uo),A.setMatrixAt(F,co)}A.instanceMatrix.needsUpdate=!0}o.eraState==="fractured"&&M.length>0&&this._scatterFracturedShards(M,s,n,u,m,h,a),zs(this,h,s+n*.72,64,a),this._orbitalRingMeta={anchor:d,ringGrp:h,radius:s,baseWidth:n,baseHeight:u,trenchWidth:l,trenchDepth:c,sectorKinds:y,citadelAngles:x,fullSectorArc:f},this._skyMeta={kind:"ring",anchor:d,ringGrp:h,radius:s,standoff:n*1.9,elevation:u*1.45};const P=new z(0,1,0).applyQuaternion(d.quaternion).normalize();this._occluders.push({isRingOccluder:!0,isPlanetRing:!0,ringObj:h,anchorPos:new z(0,0,0),anchorR:s,halfWidth:n*.68,halfHeight:u*.88,sectorCount:32,ringNormal:P,maxEclipse:.45}),this._animables.push(b=>{h.rotation.y=b*e*.05})}_buildHaloRing(t,e,o,a,r){const s=Math.round(t*1.54),n=Math.round(s*.072),u=Math.round(s*.048),l=new Ct;l.position.set(t*.85,t*1.62,-t*1.75),l.rotation.set(.68,-.34,.28),this.group.add(l);const c=new Ct;l.add(c);const d=this._createCitadelMat(t,o,r,!1),h=this._csmUniforms||{},m=this._trackMat(new It({vertexShader:ws,fragmentShader:jl,side:ra,uniforms:{...h,uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uPlanetCenter:{value:new z(0,0,0)},uPlanetRadius:{value:t}}})),p=24,f=Math.PI*2/p,v=.004,y=Array.from({length:8},()=>[]),S=[],x=[],k=[],_=[],M=n*.5,g=u*.5,w=n*.16,C=u*.28,P=[{dr:-M,dy:-g,zone:6},{dr:M,dy:-g,zone:0},{dr:M+w,dy:-g*.45,zone:1},{dr:M+w,dy:g*.45,zone:0},{dr:M,dy:g,zone:1},{dr:-M,dy:g,zone:6},{dr:-M,dy:g-C,zone:1},{dr:M*.36,dy:g-C,zone:0},{dr:M*.36,dy:-g+C,zone:0},{dr:-M,dy:-g+C,zone:1}],b=[{dr:M*.14,dy:-g+C*1.05,zone:0},{dr:M*.34,dy:-g+C*1.05,zone:0},{dr:M*.34,dy:g-C*1.05,zone:0},{dr:M*.14,dy:g-C*1.05,zone:0}];for(let T=0;T<p;T++){const F=T*f+v*.5,L=f-v,D=T%8===3||o.eraState==="constructing"&&(T%6===2||T%6===3)||o.eraState==="fractured"&&(T===4||T===5||T===14||T===15),E=o.eraState==="fractured"&&(T===6||T===16),R=y[Math.floor(T*y.length/p)];E?(R.push(Te({coreZone:6,radius:s,startAngle:F,arcAngle:L*.32,width:n*.85,height:u*.82,bays:5})),_.push(F+L*.55)):D?R.push(Te({coreZone:6,radius:s,startAngle:F-v,arcAngle:L+v*2,width:n*.92,height:u*.88,bays:9})):(R.push(ye(P,s,10,L,!0,F)),S.push(ye(b,s,10,L,!0,F)),T%4===0&&k.push(F+L*.5),T%2===1&&x.push(F+L*.5))}if(this._addRingSections(y,d,c),S.length&&this._addMesh(this._trackGeo(ut(S)),m,c),k.length){const T=this._trackGeo(ia({width:n*.78,depth:n*.96,height:u*3.1})),F=this._addInstanced(T,d,k.length,c);for(let L=0;L<k.length;L++){const D=k[L],E=s+n*.65;ge.set(Math.cos(D)*E,0,Math.sin(D)*E),to.setFromAxisAngle(ho,-D),uo.set(1,1,1),co.compose(ge,to,uo),F.setMatrixAt(L,co)}F.instanceMatrix.needsUpdate=!0}if(x.length){const T=this._trackGeo(Xe({finCount:8,finSpan:n*.65,finHeight:u*.52,finThick:3.4,spacing:24})),F=this._addInstanced(T,d,x.length,c),L=s+n*.58;for(let D=0;D<x.length;D++){const E=x[D];ge.set(Math.cos(E)*L,0,Math.sin(E)*L),to.setFromAxisAngle(ho,-E),uo.set(1,1,1),co.compose(ge,to,uo),F.setMatrixAt(D,co)}F.instanceMatrix.needsUpdate=!0}o.eraState==="fractured"&&_.length&&this._scatterFracturedShards(_,s,n,u,d,c,a),this._skyMeta={kind:"anchor",anchor:l,radius:s,standoff:s*2.25,elevation:s*.48};const A=new z(0,1,0).applyQuaternion(l.quaternion).normalize();this._occluders.push({isRingOccluder:!0,ringObj:c,anchorPos:l.position.clone(),anchorR:s,halfWidth:n*.55,halfHeight:u*.58,sectorCount:24,ringNormal:A,maxEclipse:.42}),this._animables.push(T=>{c.rotation.y=T*e*.08})}_buildONeillCluster(t,e,o,a,r){const s=Math.round(t*.78),n=Math.round(s*.145),u=n*3.05,l=new Ct;l.position.set(-t*.78,t*1.48,-t*1.15),l.rotation.set(.32,.5,-.38),this.group.add(l);const c=this._createCitadelMat(t,o,r,!1),d=this._csmUniforms||{},h=this._trackMat(new It({vertexShader:ws,fragmentShader:jl,side:dr,uniforms:{...d,uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uPlanetCenter:{value:new z(0,0,0)},uPlanetRadius:{value:t}}})),m=x=>{const k=new Ct,_=[],M=5,g=s*.86/M,w=g*.86,C=Math.PI*2/3,P=C*.62;for(let D=0;D<M;D++){const E=-s*.43+(D+.5)*g,R=D%2===1,O=n*(R?.99:.93),W=n*(R?.25:.2);for(let G=0;G<3;G++){const N=G*C-P*.5+x*.35,Z=mo({radius:O,startAngle:N,arcAngle:P,baseWidth:W,baseHeight:w,trenchWidth:w*.44,trenchDepth:W*.42,tierSeed:(o.seedInt^Math.imul(D*13+G+5+x*7,2654435761))>>>0,complexity:Math.max(.78,o.complexity)});Z.translate(0,E,0),_.push(Z);const U=N+P*.5,B=As({trenchSpan:w*.48,depth:W*.48,beamThick:Math.max(8,n*.032)});B.rotateY(-U),B.translate(Math.cos(U)*(O+W*.34),E,Math.sin(U)*(O+W*.34)),_.push(B)}}for(let D=0;D<4;D++){const E=-s*.46+D/3*(s*.92),R=Te({radius:n*(D===0||D===3?.98:1.06),startAngle:0,arcAngle:Math.PI*2,width:n*.16,height:n*.12,bays:24});R.translate(0,E,0),_.push(R)}for(let D=0;D<3;D++){const E=(D+.5)*C+x*.35,R=ze({length:s*.92,width:n*.14,depth:n*.14,bays:14,chordThick:n*.022});R.translate(n*.94,-s*.46,0),R.rotateY(-E),_.push(R);const O=n*.56,W=as(O,s*.78,12);W.rotateX(Math.PI*.5),W.translate(O*.5,0,0),W.rotateY(-1.04),W.translate(n*1.01,0,0),W.rotateY(-E),_.push(W);for(const G of[-1,1]){const N=As({trenchSpan:n*.72,depth:n*.18,beamThick:Math.max(8,n*.036)});N.rotateZ(Math.PI*.5),N.translate(n*.95,G*s*.24,0),N.rotateY(-E),_.push(N)}}for(const D of[-1,1]){const E=ia({width:n*1.15,depth:n*1.15,height:n*1.65});D<0&&E.rotateZ(Math.PI),E.translate(0,D*s*.49,0),_.push(E)}const b=n*.8,A=s*.88,T=new Ye(b,b,A,36,1,!0),F=T.getAttribute("uv");for(let D=0;D<F.count;D++)F.setXY(D,F.getX(D)*Math.PI*2*b,F.getY(D)*A);F.needsUpdate=!0,this._addMesh(this._trackGeo(T),h,k);const L=this._trackGeo(ut(_));return this._addMesh(L,c,k),k},p=m(0);p.position.set(-u*.5,0,0),l.add(p);const f=m(1);f.position.set(u*.5,0,0),l.add(f);const v=[];for(const x of[-s*.52,s*.52]){const k=ze({length:u*1.15,width:n*.3,depth:n*.3,bays:12,chordThick:n*.034});k.rotateZ(Math.PI*.5),k.translate(u*.575,x,0),v.push(k)}const y=ze({length:s*1.18,width:n*.38,depth:n*.38,bays:16,chordThick:n*.038});y.translate(0,-s*.59,0),v.push(y);const S=ia({width:n*1.18,depth:n*1.28,height:n*2.85});v.push(S);for(const x of[-1,1])for(const k of[-1,1]){const _=Xe({finCount:10,finSpan:n*1.55,finHeight:n*.92,finThick:4.5,spacing:28});k<0&&_.rotateY(Math.PI),_.translate(k*n*.45,x*s*.54,0),v.push(_)}this._addMesh(this._trackGeo(ut(v)),c,l),zs(this,l,s*.58,48,a),c.uniforms.uCoreLightRange.value=s*1.25,this._skyMeta={kind:"anchor",anchor:l,radius:s*.55,standoff:s*2.55,elevation:n*2.2},this._animables.push(x=>{p.rotation.y=x*e*.22,f.rotation.y=-x*e*.22,l.updateMatrixWorld(!0),l.getWorldPosition(c.uniforms.uCoreLightPos.value),c.uniforms.uCoreLightColor.value.setRGB(.22*this._giScale,.38*this._giScale,.62*this._giScale)})}_buildStanfordTorus(t,e,o,a,r){const s=Math.round(t*.52),n=Math.round(s*.145),u=Math.round(s*.105),l=new Ct;l.position.set(t*.62,t*1.42,-t*1.25),l.rotation.set(.54,.28,-.22),this.group.add(l);const c=new Ct;l.add(c);const d=this._createCitadelMat(t,o,r,!1),h=16,m=Math.PI*2/h,p=.006,f=[],v=[];for(let k=0;k<h;k++){const _=k*m+p*.5,M=m-p;o.eraState!=="pristine"&&(k===2||k===9||o.eraState==="fractured"&&k===13)?v.push(Te({radius:s,startAngle:_-p,arcAngle:M+p*2,width:n*.88,height:u*.88,bays:8})):f.push(mo({radius:s,startAngle:_,arcAngle:M,baseWidth:n,baseHeight:u,trenchWidth:u*.44,trenchDepth:n*.36,tierSeed:(o.seedInt^Math.imul(k+3,2246822519))>>>0,complexity:o.complexity}))}for(let k=0;k<6;k++){const _=k/6*Math.PI*2,M=ze({length:s-n*.4,width:u*.32,depth:u*.32,bays:12,chordThick:u*.042});M.rotateZ(-Math.PI*.5),M.rotateY(_),v.push(M)}f.push(ia({width:s*.24,depth:s*.24,height:s*.86}));for(let k=0;k<6;k++){const _=(k+.5)/6*Math.PI*2,M=Xe({finCount:8,finSpan:s*.36,finHeight:u*.65,finThick:3.6,spacing:22});M.translate(s*.14,-s*.22,0),M.rotateY(_),f.push(M)}f.length&&this._addMesh(this._trackGeo(ut(f)),d,c),v.length&&this._addMesh(this._trackGeo(ut(v)),d,c);const y=[];for(let k=0;k<6;k++){const _=k/6*Math.PI*2,M=as(s*.48,s*.72,10);M.rotateX(-.34),M.translate(0,0,s*.46),M.rotateY(_),y.push(M)}const S=this._trackGeo(ut(y)),x=this._addMesh(S,d,l);x.position.set(0,s*.52,0),x.rotation.set(-.46,.22,.18),zs(this,c,s*1.18,44,a),d.uniforms.uCoreLightRange.value=s*1.45,this._skyMeta={kind:"anchor",anchor:l,radius:s,standoff:s*3.45,elevation:s*1.15},this._occluders.push({isRingOccluder:!0,ringObj:c,anchorPos:l.position.clone(),anchorR:s,halfWidth:n*.62,halfHeight:u*.68,sectorCount:16,ringNormal:new z(0,1,0).applyQuaternion(l.quaternion).normalize(),maxEclipse:.25}),this._animables.push(k=>{c.rotation.y=k*e*.18,l.updateMatrixWorld(!0),x.getWorldPosition(Co),d.uniforms.uCoreLightPos.value.copy(Co),d.uniforms.uCoreLightColor.value.setRGB(.24*this._giScale,.42*this._giScale,.68*this._giScale),lo.copy(this._lastCamPos).sub(Co),lo.lengthSq()>.001&&(lo.normalize(),ge.copy(this._lastSunDir).multiplyScalar(.82).addScaledVector(lo,.16).addScaledVector(ho,.22).normalize(),l.getWorldQuaternion(to).invert(),ge.applyQuaternion(to).normalize(),x.quaternion.setFromUnitVectors(ho,ge))})}_buildWormholeStargate(t,e,o,a,r){const s=Math.round(t*.48),n=Math.round(s*.155),u=Math.round(s*.11),l=new Ct;l.position.set(t*.35,t*1.38,-t*1.48),l.rotation.set(Math.PI*.42,-.28,.14),this.group.add(l);const c=new Ct;l.add(c);const d=this._createCitadelMat(t,o,r,!1),h=16,m=Math.PI*2/h,p=.008,f=[],v=[];for(let g=0;g<h;g++){const w=g*m+p*.5,C=m-p;f.push(mo({radius:s,startAngle:w,arcAngle:C,baseWidth:n,baseHeight:u,trenchWidth:u*.48,trenchDepth:n*.4,tierSeed:(o.seedInt^Math.imul(g+7,1597334677))>>>0,complexity:o.complexity}))}v.push(Te({radius:s*1.18,startAngle:0,arcAngle:Math.PI*2,width:n*.62,height:u*.68,bays:48,coreZone:6}));for(let g=0;g<8;g++){const w=g/8*Math.PI*2,C=lt({wBot:n*.85,dBot:u*.72,wTop:n*.22,dTop:u*.24,height:s*.36,bevel:u*.12,tiers:3,setbackRatio:.78,zoneFace:0,zoneBevel:6});C.rotateZ(Math.PI*.5),C.translate(s-n*.25,0,0),C.rotateY(w),f.push(C);const P=Xe({finCount:10,finSpan:n*.64,finHeight:u*.88,finThick:3.8,spacing:24});if(P.translate(s+n*.58,0,0),P.rotateY(w+Math.PI/8),f.push(P),g%2===0){const b=ze({length:s*.22,width:u*.42,depth:u*.42,bays:4,chordThick:u*.055});b.rotateZ(-Math.PI*.5),b.translate(s*.99,0,0),b.rotateY(w),v.push(b);const A=As({trenchSpan:u*.54,depth:n*.42,beamThick:Math.max(8,u*.048)});A.translate(s+n*.38,0,0),A.rotateY(-w),f.push(A)}}this._addMesh(this._trackGeo(ut(f)),d,c),this._addMesh(this._trackGeo(ut(v)),d,c);const y=this._trackGeo(new Ca(s*.86,64));y.rotateX(-Math.PI*.5);const S=this._trackMat(new It({vertexShader:ws,fragmentShader:Em,transparent:!1,depthWrite:!0,side:Rt,uniforms:{uTime:{value:0}}})),x=this._addMesh(y,S,c);x.castShadow=!1;const k=this._trackGeo(new Ca(s*.94,64));k.rotateX(-Math.PI*.5);const _=this._trackMat(new It({vertexShader:ws,fragmentShader:Dm,transparent:!0,depthWrite:!1,blending:Et,side:Rt,uniforms:{uTime:{value:0}}})),M=this._addMesh(k,_,c);M.position.y=4,zs(this,c,s*1.32,40,a),d.uniforms.uCoreLightColor.value.setRGB(.48,1.12,2.25),d.uniforms.uCoreLightRange.value=s*1.65,this._occluders.push({isRingOccluder:!0,ringObj:c,anchorPos:l.position.clone(),anchorR:s,halfWidth:n*.62,halfHeight:u*.65,sectorCount:16,ringNormal:new z(0,1,0).applyQuaternion(l.quaternion).normalize(),maxEclipse:.22}),this._skyMeta={kind:"anchor",anchor:l,radius:s,standoff:s*3.35,elevation:s*.48},this._animables.push(g=>{c.rotation.y=g*e*.14,l.getWorldPosition(d.uniforms.uCoreLightPos.value)})}_buildDysonShell(t,e,o,a,r){const c=new Ct;this.group.add(c);const d=new Ct;c.add(d);const h=this._createCitadelMat(t,o,r,!0,!0),m=[[.12,0,.08],[Math.PI*.5,.34,.12],[Math.PI*.32,1.12,-.45],[-Math.PI*.36,-.78,.52]],p=[],f=[],v=[];for(let y=0;y<m.length;y++){const[S,x,k]=m[y],_=new Dt().makeRotationFromEuler(new po(S,x,k)),M=31e3*(1+(y-1.5)*.025),g=16,w=Math.PI*2/g;for(let C=0;C<g;C++){const P=C*w+.012,b=w-.024,A=a(),T=o.eraState==="pristine"?A<.78:o.eraState==="constructing"?A<.56:A<.42;if(!(o.eraState==="fractured"&&A>.84)){if(T){const L=mo({radius:M,startAngle:P,arcAngle:b,baseWidth:2400,baseHeight:1450,trenchWidth:609,trenchDepth:768,tierSeed:(o.seedInt^Math.imul(y*31+C+1,2654435761))>>>0,complexity:.55});L.applyMatrix4(_),p.push(L)}else{const L=Te({radius:M,startAngle:P,arcAngle:b,width:2016,height:1218,bays:6});L.applyMatrix4(_),f.push(L)}if(C%2===0){const L=P+b*.5;for(const D of[-1,1]){ge.set(Math.cos(L)*M,D*1450*1.45,Math.sin(L)*M).applyMatrix4(_);const E=new Ht().setFromAxisAngle(ho,-L),R=new Ht().setFromEuler(new po(0,0,Math.PI*.5)),O=new Ht().setFromRotationMatrix(_);to.copy(O).multiply(E).multiply(R),uo.set(1,1,1);const W=new Dt().compose(ge,to,uo);v.push(W)}}}}}for(let y=0;y<m.length;y++){const[S,x,k]=m[y],_=new Dt().makeRotationFromEuler(new po(S,x,k)),M=31e3*(1+(y-1.5)*.025);for(const g of[.35,Math.PI+.35]){const w=ia({width:2760,depth:3240,height:7540});w.rotateY(-g),w.translate(Math.cos(g)*M,0,Math.sin(g)*M),w.applyMatrix4(_),p.push(w);for(const C of[-.22,.22]){const P=Xe({finCount:8,finSpan:3480,finHeight:1667.4999999999998,finThick:28,spacing:220});P.translate(M+2400*.55,0,0),P.rotateY(g+C),P.applyMatrix4(_),p.push(P)}}}if(p.length&&this._addMesh(this._trackGeo(ut(p)),h,d),f.length&&this._addMesh(this._trackGeo(ut(f)),h,d),v.length){const y=[];for(const k of[-.36,0,.36]){const _=as(2760,5400,72);_.rotateX(k),_.translate(k*2400*1.4,0,0),y.push(_)}const S=this._trackGeo(ut(y)),x=this._addInstanced(S,h,v.length,d);for(let k=0;k<v.length;k++)x.setMatrixAt(k,v[k]);x.instanceMatrix.needsUpdate=!0}this._sunLockedEntries.push({anchor:c,distance:92e3}),this._skyMeta={kind:"sun_locked",anchor:c,radius:31e3,distance:92e3},this._animables.push(y=>{d.rotation.y=y*e*.03,d.rotation.x=y*e*.012})}_buildDysonSwarm(t,e,o,a,r){const u=new Ct;this.group.add(u);const l=new Ct;u.add(l);const c=this._createCitadelMat(t,o,r,!0,!0),d=[],h=[[.24,0,.14],[-.58,.62,.35],[.82,-.44,-.28],[-.22,1.32,.64]];for(let k=0;k<h.length;k++){const[_,M,g]=h[k],w=new Dt().makeRotationFromEuler(new po(_,M,g)),C=35e3*(.86+k*.09),P=lh({radius:C,width:920,height:620,bays:44,arcAngle:Math.PI*2,chordThick:72});P.applyMatrix4(w),d.push(P)}this._addMesh(this._trackGeo(ut(d)),c,l);const m=[];for(const[k,_,M]of[[-.28,.14,-760],[.28,-.14,760]]){const g=as(1320,2380,48);g.rotateX(k),g.rotateZ(_),g.translate(M,0,0),m.push(g)}const p=ze({length:1450,width:165,depth:165,bays:7,chordThick:26});p.translate(0,-1450,0),m.push(p);const f=ia({width:460,depth:520,height:1120});f.translate(0,-1420,0),m.push(f);const v=Xe({finCount:6,finSpan:860,finHeight:420,finThick:22,spacing:110});v.translate(220,-1240,0),m.push(v);const y=this._trackGeo(ut(m)),S=160,x=this._addInstanced(y,c,S,l);for(let k=0;k<S;k++){const _=k%4,[M,g,w]=h[_],C=new Dt().makeRotationFromEuler(new po(M,g,w)),P=k/S*Math.PI*2*3+a()*.25,b=35e3*(.78+_*.095+(a()-.5)*.08),A=(a()-.5)*4200;ge.set(Math.cos(P)*b,A,Math.sin(P)*b).applyMatrix4(C);const T=Co.copy(ge).negate().normalize();to.setFromUnitVectors(ho,T);const F=.72+a()*.58;uo.set(F,F,F),co.compose(ge,to,uo),x.setMatrixAt(k,co)}x.instanceMatrix.needsUpdate=!0,this._sunLockedEntries.push({anchor:u,distance:92e3}),this._skyMeta={kind:"sun_locked",anchor:u,radius:35e3,distance:92e3},this._animables.push(k=>{l.rotation.y=k*e*.045})}_buildPenroseBlackhole(t,e,o,a,r){const s=Math.round(t*.16),n=Math.round(s*3.6),u=Math.round(s*.44),l=Math.round(s*.28),c=new Ct;c.position.set(t*.72,t*1.56,-t*1.65),c.rotation.set(.42,-.36,.22),this.group.add(c);const d=this._createCitadelMat(t,o,r,!0),h=this._trackGeo(new ie(s,48,32)),m=this._trackMat(new hr({color:0}));m.userData.noShadowCast=!0,this._addMesh(h,m,c);const p=s*1.18,f=s*3.15,v=this._trackGeo(new To(p,f,96,8));v.rotateX(-Math.PI*.5);const y=this._trackMat(new It({vertexShader:Im,fragmentShader:Lm,transparent:!0,depthWrite:!1,side:Rt,blending:Et,uniforms:{uTime:{value:0},uInnerR:{value:p},uOuterR:{value:f}}}));this._addMesh(v,y,c);const S=s*.995,x=s*2.25,k=this._trackGeo(new To(S,x,96,4)),_=this._trackMat(new It({vertexShader:Nm,fragmentShader:Gm,transparent:!0,depthTest:!0,depthWrite:!1,side:Rt,blending:Et,uniforms:{uTime:{value:0},uInnerR:{value:S},uOuterR:{value:x}}})),M=this._addMesh(k,_,c);M.userData.noShadowCast=!0;const g=new Ct;c.add(g);const w=[],C=[],P=16,b=Math.PI*2/P;for(let T=0;T<P;T++){const F=T*b+.008,L=b-.016;o.eraState!=="pristine"&&T%4===1?C.push(Te({coreZone:6,radius:n,startAngle:F-.008,arcAngle:L+.016,width:u*.85,height:l*.85,bays:7})):w.push(mo({radius:n,startAngle:F,arcAngle:L,baseWidth:u,baseHeight:l,trenchWidth:l*.45,trenchDepth:u*.36,tierSeed:(o.seedInt^Math.imul(T+11,2654435761))>>>0,complexity:o.complexity}))}const A=Te({coreZone:6,radius:n*1.16,startAngle:0,arcAngle:Math.PI*2,width:u*.56,height:l*.58,bays:40});A.rotateX(.64),C.push(A);for(let T=0;T<8;T++){const F=T/8*Math.PI*2,L=Xe({finCount:8,finSpan:u*1.45,finHeight:l*.92,finThick:4,spacing:26});L.translate(n+u*.52,0,0),L.rotateY(F),w.push(L)}w.length&&this._addMesh(this._trackGeo(ut(w)),d,g),C.length&&this._addMesh(this._trackGeo(ut(C)),d,g),d.uniforms.uCoreLightColor.value.setRGB(2.45,1.08,.36),d.uniforms.uCoreLightRange.value=n*1.75,this._skyMeta={kind:"anchor",anchor:c,radius:n,standoff:n*2.85,elevation:n*.58},this._animables.push(T=>{g.rotation.y=T*e*.12,c.updateMatrixWorld(!0),c.getWorldPosition(d.uniforms.uCoreLightPos.value),ge.copy(d.uniforms.uCoreLightPos.value),Co.copy(this._lastCamPos).sub(ge),Co.lengthSq()>.001&&(Co.normalize(),M.lookAt(this._lastCamPos),lo.copy(ge).addScaledVector(Co,-s*.15),c.worldToLocal(lo),M.position.copy(lo))})}_scatterFracturedShards(t,e,o,a,r,s,n){const u=this._trackGeo($c({width:o*.24,length:o*.36,thickness:a*.06,bendAngle:.36})),l=t.length*6,c=this._addInstanced(u,r,l,s);let d=0;for(const h of t)for(let m=0;m<6;m++){const p=(n()-.5)*.14,f=e+(n()-.5)*o*1.45;ge.set(Math.cos(h+p)*f,(n()-.5)*a*1.8,Math.sin(h+p)*f),Yl.set(n()*Math.PI,n()*Math.PI,n()*Math.PI),to.setFromEuler(Yl);const v=.55+n()*.85;uo.set(v,v,v),co.compose(ge,to,uo),c.setMatrixAt(d++,co)}c.instanceMatrix.needsUpdate=!0}getOrbitalRingInspectionPose(t,e){const o=this._orbitalRingMeta;if(!o)return this.getSkyInspectionPose(t,e);o.anchor.updateMatrixWorld(!0);const a=o.ringGrp.matrixWorld,r=new Dt().copy(a).invert(),s=(e?e.clone():new z(.3,.7,-.6)).normalize().transformDirection(r).normalize();let n=o.citadelAngles[0]??.4,u=-1e9;const l=o.sectorKinds.length;for(const x of o.citadelAngles){const k=Math.floor(x/o.fullSectorArc)%l,_=Math.cos(x)*s.x+Math.sin(x)*s.z,M=o.sectorKinds[(k+1)%l]==="truss"||o.sectorKinds[(k+2)%l]==="truss"||o.sectorKinds[(k+l-1)%l]==="truss",w=(1-Math.abs(_-.18))*2.2+(M?1.15:0);w>u&&(u=w,n=x)}const c=(x,k,_)=>new z(x,k,_).applyMatrix4(a);if(t==="trench"){const x=n-o.fullSectorArc*1.15,k=o.radius+o.baseWidth*.5-o.trenchDepth*.42,_=c(Math.cos(x)*k,-o.trenchWidth*.06,Math.sin(x)*k),M=x+.085,g=c(Math.cos(M)*(k-o.trenchDepth*.08),o.trenchWidth*.04,Math.sin(M)*(k-o.trenchDepth*.08)),w=new z(0,1,0).transformDirection(a).normalize(),C=g.sub(_).normalize();return{position:_,up:w,forward:C}}const d=n-.16,h=o.radius+o.baseWidth*3.25,m=o.baseHeight*1.85,p=c(Math.cos(d)*h,m,Math.sin(d)*h),f=n+.04,v=c(Math.cos(f)*(o.radius-o.baseWidth*.15),o.baseHeight*.18,Math.sin(f)*(o.radius-o.baseWidth*.15)),y=new z(0,1,0).transformDirection(a).normalize(),S=v.sub(p).normalize();return{position:p,up:y,forward:S}}getSkyInspectionPose(t,e){const o=this._skyMeta;if(!o)return null;const a=(e?e.clone():new z(.3,.7,-.6)).normalize();if(o.kind==="sun_locked"){const m=new z().crossVectors(ho,a);m.lengthSq()<1e-4?m.set(1,0,0):m.normalize();const p=new z().crossVectors(a,m).normalize(),f=this._planetRadius,v=a.clone().multiplyScalar(-f*3.85).addScaledVector(m,f*2.35).addScaledVector(p,f*.78),y=p.clone(),x=a.clone().multiplyScalar(f*5.6).addScaledVector(m,-f*.58).addScaledVector(p,-f*.14).sub(v).normalize();return{position:v,up:y,forward:x}}if(o.kind==="ring"&&o.ringGrp){o.anchor.updateMatrixWorld(!0);const m=o.ringGrp.matrixWorld,p=new z(o.radius,0,0).applyMatrix4(m),f=p.clone().normalize(),v=new z(0,1,0).transformDirection(m).normalize(),y=new z().crossVectors(v,f).normalize(),S=p.clone().addScaledVector(f,o.radius*.56).addScaledVector(v,o.radius*.28).addScaledVector(y,o.radius*.36),k=p.clone().multiplyScalar(.82).sub(S).normalize();return{position:S,up:v,forward:k}}o.anchor.updateMatrixWorld(!0);const r=new z().setFromMatrixPosition(o.anchor.matrixWorld),s=new z().crossVectors(a,ho);s.lengthSq()<1e-4?s.set(1,0,0):s.normalize(),s.dot(r)<0&&s.negate();let n,u=r,l=o.standoff;if(this._activeType==="death_lines_void_filaments")n=a.clone().multiplyScalar(.5).addScaledVector(s,.76).addScaledVector(ho,.41).normalize(),u=new z(0,this._planetRadius*1.18,0),l=o.standoff||this._planetRadius*2.85;else if(this._activeType==="dual_vector_foil_plane")n=new z(0,1,0).transformDirection(o.anchor.matrixWorld).normalize().clone().multiplyScalar(.76).addScaledVector(s,.48).addScaledVector(ho,.36).normalize(),l=Math.max(o.standoff,this._planetRadius*6);else if(this._activeType==="precursor_star_roads"||this._activeType==="cosmic_string_rift"){const m=new z(0,0,1).transformDirection(o.anchor.matrixWorld).normalize(),p=new z(0,1,0).transformDirection(o.anchor.matrixWorld).normalize();n=m.clone().multiplyScalar(.84).addScaledVector(p,.36).addScaledVector(s,.28).normalize(),l=Math.max(o.standoff,this._activeType==="precursor_star_roads"?26e3:21e3)}else n=a.clone().multiplyScalar(.06).addScaledVector(s,.91).addScaledVector(ho,.41).normalize();const c=u.clone().addScaledVector(n,l),d=u.clone().sub(c).normalize(),h=ho.clone();return{position:c,up:h,forward:d}}getRingOccluderData(t,e){for(let o=0;o<this._occluders.length;o++){const a=this._occluders[o];if(a.ringObj&&a.anchorR>1)return a.ringObj.updateMatrixWorld(!0),t.copy(a.ringObj.matrixWorld).invert(),e.set(a.anchorR,a.halfWidth||180,a.halfHeight||120,a.sectorCount||0),!0}return t.identity(),e.set(0,0,0,0),!1}getOverheadRingWorldPoint(t){var s,n,u;const e=this._orbitalRingMeta;if(!e){if(((s=this._skyMeta)==null?void 0:s.kind)==="ring"&&this._skyMeta.ringGrp){this._skyMeta.anchor.updateMatrixWorld(!0);const l=this._skyMeta.ringGrp.matrixWorld;let c=null,d=-1e9;for(let h=0;h<16;h++){const m=h/16*Math.PI*2,p=new z(Math.cos(m)*this._skyMeta.radius,0,Math.sin(m)*this._skyMeta.radius).applyMatrix4(l),f=p.clone().normalize(),y=(t?f.dot(t):f.y)*2.2+f.y*.8;y>d&&(d=y,c=p)}return c}return((n=this._skyMeta)==null?void 0:n.kind)==="anchor"?(this._skyMeta.anchor.updateMatrixWorld(!0),new z().setFromMatrixPosition(this._skyMeta.anchor.matrixWorld)):((u=this._skyMeta)==null?void 0:u.kind)==="sun_locked"?(t?t.clone():new z(.3,.7,-.6)).normalize().multiplyScalar(this._skyMeta.distance):null}e.anchor.updateMatrixWorld(!0);const o=e.ringGrp.matrixWorld;let a=null,r=-1e9;for(let l=0;l<16;l++){const c=l/16*Math.PI*2,d=new z(Math.cos(c)*e.radius,0,Math.sin(c)*e.radius).applyMatrix4(o),h=d.clone().normalize(),p=(t?h.dot(t):h.y)*2.2+h.y*.8;p>r&&(r=p,a=d)}return a}update(t,e,o=null,a=1,r=null){const s=(t%3600+3600)%3600;if(r&&this._lastCamPos.copy(r),e&&this._lastSunDir.copy(e).normalize(),e&&this._sunLockedEntries.length>0){lo.copy(e).normalize();const n=r?r.x:0,u=r?r.y:0,l=r?r.z:0;for(let c=0;c<this._sunLockedEntries.length;c++){const d=this._sunLockedEntries[c];d.anchor.position.set(n+lo.x*d.distance,u+lo.y*d.distance,l+lo.z*d.distance)}}for(let n=0;n<this._materials.length;n++){const u=this._materials[n].uniforms;u&&(u.uTime&&(u.uTime.value=s),u.uSunDir&&e&&u.uSunDir.value.copy(e),u.uPlanetBounceColor&&o&&u.uPlanetBounceColor.value.copy(o))}for(let n=0;n<this._animables.length;n++)this._animables[n](s)}getEclipseFactor(t,e=null){if(!t||this._occluders.length===0)return 0;lo.copy(t).normalize(),e?Co.copy(e):Co.set(0,2e4,0);let o=0;for(let a=0;a<this._occluders.length;a++){const r=this._occluders[a],s=lo.dot(r.ringNormal);if(Math.abs(s)>.025){ge.copy(r.anchorPos).sub(Co);const n=ge.dot(r.ringNormal)/s;if(n>0){ge.copy(Co).addScaledVector(lo,n).sub(r.anchorPos);const u=Math.abs(ge.length()-r.anchorR),l=r.anchorR*.055;if(u<l){const c=1-u/l,d=c*c*(3-2*c)*r.maxEclipse;d>o&&(o=d)}}}}return Math.min(.65,o)}dispose(){for(this.group.traverse(t=>{t.isInstancedMesh&&t.dispose()});this.group.children.length>0;)this.group.remove(this.group.children[0]);for(let t=0;t<this._geometries.length;t++)this._geometries[t].dispose();for(let t=0;t<this._materials.length;t++)this._materials[t].dispose();this._geometries.length=0,this._materials.length=0,this._animables.length=0,this._occluders.length=0,this._sunLockedEntries.length=0,this._orbitalRingMeta=null,this._skyMeta=null,this._activeType=null}}const Om=["imperial_celestial_palace","olympian_pantheon_acropolis","aztec_solar_teocalli","giza_solar_pyramid_complex","babylon_hanging_ziggurat","khmer_angkor_mandala","indian_inverted_stepwell","petra_canyon_sanctuary","persian_muqarnas_dome","gothic_cathedral_citadel"];function Um(i){if(typeof i=="function")return i;let t=135792468;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}const Hm={imperial_celestial_palace:3,olympian_pantheon_acropolis:0,aztec_solar_teocalli:3,giza_solar_pyramid_complex:0,babylon_hanging_ziggurat:3,khmer_angkor_mandala:3,indian_inverted_stepwell:0,petra_canyon_sanctuary:3,persian_muqarnas_dome:3,gothic_cathedral_citadel:1};function Vm(i,t){const e=t?{...t}:{},o=Hm[i]??3;return(!Number.isFinite(e.materialEthosIndex)||!e.materialEthos&&e.materialEthosIndex===0)&&(e.materialEthosIndex=o),Number.isFinite(e.complexity)||(e.complexity=.72),Number.isFinite(e.seedInt)||(e.seedInt=42),e.accentGlowColor||(e.accentGlowColor=new ot(16758872)),e}function kt(i,t,e,o,a,r,s,n,u,l=0,c=0,d=0,h=0){const m=lt({wBot:i,dBot:t,wTop:e,dTop:o,height:a,bevel:r,tiers:s,setbackRatio:.9,zoneFace:n,zoneBevel:u});return h!==0&&m.rotateY(h),m.translate(l,c,d),m}function Pa(i,t,e,o=-48,a=24,r=0,s=6){return kt(i+48,t+48,i,t,e-o,a,1,r,s,0,o,0)}function Xs(i,t,e,o,a){const r=Ro(new so(o,a),0);return r.rotateX(-Math.PI*.5),r.translate(i,t,e),r}function On(i,t,e,o,a,r,s,n){const u=i._trackGeo(Xs(o,a,r,s,n));return i._addMesh(u,e,t)}function l0(i,t,e,o){if(!o||o.length===0)return null;const a=i._trackGeo(ut(o));return i._addMesh(a,e,t)}function ar(i,t,e,o,a,r=6.5){const s=[];s.push(kt(r*3,r*3.2,r*2.2,r*2.4,o-e,r*.5,2,0,1,t,e,a)),s.push(kt(r*1.8,r*1.8,1.2,1.2,28,.5,2,6,1,t,o-2,a));const n=Math.abs(t-i),u=(o-e)*.24,l=Math.hypot(n,u),c=Math.atan2(u,n),d=t>i?-1:1,h=lt({wBot:l,dBot:r*1.15,wTop:l*.98,dTop:r*.95,height:r*1.8,bevel:r*.3,zoneFace:1,zoneBevel:6});return h.rotateZ(d*c),h.translate((i+t)*.5,o-u*.8,a),s.push(h),ut(s)}function ql(i,t,e,o){const a=i._createArchMat(e,{poolBounce:.42,microTileOn:.35}),r=i._createPoolWaterMat(e,360),s=[];s.push(Pa(1100,1240,10,-48,36,0,6));const n=kt(860,140,850,130,8,8,1,6,1,0,4,340);s.push(n),On(i,t,r,0,11.2,340,830,108);for(let M=-2;M<=2;M++){const g=M*78,w=js({points3D:[[g,11,265],[g,19,340],[g,11,415]],deckWidth:M===0?28:16,deckDepth:5.5,parapetHeight:1.15,parapetThick:.65,lengthSegs:16,closed:!1});s.push(w)}const u=[{w:460,d:380,y0:10,h:11},{w:390,d:310,y0:21,h:11},{w:320,d:240,y0:32,h:10}];for(const M of u)s.push(kt(M.w,M.d,M.w-8,M.d-8,M.h,8,1,0,6,0,M.y0,-20));for(const M of[-95,0,95]){const g=Qo({width:M===0?48:28,runLength:92,height:32,flightCount:3,stepsPerFlight:10,landingDepth:10,balustradeWidth:2,balustradeHeight:1.15,skirtDrop:0,zoneTread:0,zoneRiser:1,zoneBalustrade:6});g.translate(M,10,215),s.push(g)}s.push(kt(256,152,250,146,58,6,1,4,3,0,42,-20)),s.push(kt(224,120,224,120,44,4,1,3,6,0,48,-20));for(let M=-5;M<=5;M++)for(const g of[-1,1]){const w=ue({height:54,rTop:3,rShaft:3.4,rBaseFlare:1.8,flareHeight:6,radialSegs:12,heightSegs:6,zoneVal:4});w.translate(M*22,42,-20+g*70),s.push(w)}const l=Gs({width:270,depth:165,height:44,overhang:22,doubleEave:!1,dougongCount:16,zoneRoof:6,zoneRidge:6,zoneBracket:1});l.translate(0,98,-20),s.push(l),s.push(kt(178,104,174,100,56,5,1,4,6,0,130,-20));const c=Gs({width:190,depth:112,height:76,overhang:24,doubleEave:!0,dougongCount:14,zoneRoof:6,zoneRidge:6,zoneBracket:1});c.translate(0,184,-20),s.push(c);for(const M of[-1,1])for(const g of[-1,1]){const w=M*450,C=g*500;s.push(kt(86,86,68,68,84,8,2,0,6,w,10,C)),s.push(kt(54,54,48,48,46,5,1,4,3,w,94,C));const P=Gs({width:58,depth:58,height:36,overhang:12,doubleEave:!0,dougongCount:6,zoneRoof:6,zoneRidge:6,zoneBracket:1});P.translate(w,138,C),s.push(P)}s.push(kt(240,220,155,145,310,22,4,0,6,0,10,-380));const d=Qo({width:44,runLength:140,height:112,flightCount:3,stepsPerFlight:12,landingDepth:12,balustradeHeight:1.15});d.translate(0,10,-145),s.push(d),i._addMesh(i._trackGeo(ut(s)),a,t);const h=ye([{dr:-5,dy:-6,zone:6},{dr:5,dy:-6,zone:1},{dr:5,dy:6,zone:6},{dr:-5,dy:6,zone:1}],115,48,Math.PI*2,!1,0),m=ye([{dr:-4,dy:-5,zone:6},{dr:4,dy:-5,zone:5},{dr:4,dy:5,zone:6},{dr:-4,dy:5,zone:5}],92,48,Math.PI*2,!1,0);m.rotateX(Math.PI*.5);const p=Te({radius:132,startAngle:0,arcAngle:Math.PI*2,width:14,height:14,bays:24});p.rotateZ(.48);const f=lt({wBot:26,dBot:26,wTop:26,dTop:26,height:26,bevel:8,zoneFace:5,zoneBevel:6});f.translate(0,-13,0);const v=i._trackGeo(ut([h,m,p,f])),y=i._addMesh(v,a,t);y.position.set(0,440,-380),i._animables.push(M=>{y.rotation.y=M*.18,y.rotation.z=Math.sin(M*.11)*.25}),i._registerBoxDeck(0,0,540,610,10),i._registerBoxDeck(0,-20,160,120,42),i._registerBoxDeck(0,-380,72,68,320);const S=[];for(let M=0;M<12;M++){const g=M<6?-1:1,w=M%6;S.push({x:g*(290+w%2*85),y:10,z:-260+w*110,yaw:g>0?-Math.PI*.5:Math.PI*.5,scale:1.15})}const x=[],k=[],_=[];for(let M=-4;M<=4;M++)x.push({x:M*48,y:10,z:445,yaw:0}),x.push({x:M*36,y:42,z:92,yaw:0}),(Math.abs(M)===1||Math.abs(M)===3)&&(k.push({x:M*34,y:10,z:430,yaw:0}),_.push({x:M*62,y:10,z:465,yaw:0}));fo(i,t,{style:"eastern",archMat:a,radius:480,baseY:10,pavilionPositions:S,lanternPositions:x,statuePositions:k,flagpolePositions:_,humanDoorPositions:[{x:0,y:42,z:58,yaw:0},{x:-72,y:42,z:58,yaw:0},{x:72,y:42,z:58,yaw:0}],railingSegments:[{ax:-225,az:168,bx:-120,bz:168,y:21},{ax:120,az:168,bx:225,bz:168,y:21},{ax:-190,az:98,bx:-115,bz:98,y:42},{ax:115,az:98,bx:190,bz:98,y:42}],boatPositions:[{x:-195,y:11.1,z:340,yaw:.2},{x:195,y:11.1,z:340,yaw:-.3}],deckAreas:[{shape:"box",cx:-350,cz:50,hx:140,hz:320,y:10},{shape:"box",cx:350,cz:50,hx:140,hz:320,y:10}],treeCount:38,birdCount:32},o)}function Zm(i,t,e,o){const a=i._createArchMat(e,{poolBounce:.2,microTileOn:.65}),r=[];r.push(Pa(1060,1060,14,-48,120,0,6));const s=[{dr:-365,dy:14,zone:0},{dr:385,dy:14,zone:0},{dr:365,dy:46,zone:6},{dr:-365,dy:46,zone:6}];r.push(ye(s,.1,64,Math.PI*2,!1,0));for(let p=0;p<4;p++){const f=Qo({width:82,runLength:96,height:32,flightCount:2,stepsPerFlight:14,landingDepth:12,balustradeHeight:1.15});f.translate(0,14,462),f.rotateY(p/4*Math.PI*2),r.push(f)}for(let p=0;p<36;p++){const f=p/36*Math.PI*2,v=ue({height:86,rTop:5.2,rShaft:6.2,rBaseFlare:2.6,flareHeight:10,topFlare:2.8,topFlareHeight:9,radialSegs:20,heightSegs:12,flutingCount:16,flutingDepth:.65,zoneVal:0});v.translate(Math.cos(f)*336,46,Math.sin(f)*336),r.push(v)}const n=[{dr:-14,dy:132,zone:1},{dr:16,dy:132,zone:0},{dr:18,dy:148,zone:6},{dr:-14,dy:148,zone:6}];r.push(ye(n,336,64,Math.PI*2,!1,0));const u=[{dr:-18,dy:46,zone:0},{dr:18,dy:46,zone:0},{dr:16,dy:135,zone:1},{dr:12,dy:155,zone:3},{dr:16,dy:175,zone:1},{dr:20,dy:224,zone:6},{dr:-18,dy:224,zone:6}];r.push(ye(u,212,64,Math.PI*2,!1,0));for(let p=0;p<24;p++){const f=(p+.5)/24*Math.PI*2,v=ue({height:118,rTop:4.8,rShaft:5.8,rBaseFlare:2.2,flareHeight:12,topFlare:2.5,topFlareHeight:10,radialSegs:18,heightSegs:12,flutingCount:16,flutingDepth:.6,zoneVal:0});v.translate(Math.cos(f)*260,46,Math.sin(f)*260),r.push(v)}for(let p=0;p<24;p++){const f=p/24*Math.PI*2,v=ar(214,266,155,224,0,5.5);v.rotateY(f),r.push(v)}for(let p=0;p<4;p++){const f=En({width:176,depth:76,colHeight:118,colCount:8,colRows:2,colRadius:5.4,pedimentHeight:42,entablatureHeight:22,stepsHeight:10,flutingCount:16});f.translate(0,46,280),f.rotateY(p/4*Math.PI*2),r.push(f)}const l=n0({radius:210,height:220,thickness:22,oculusRadius:36,ribCount:24,cofferRings:5,cofferCols:24,steppedRings:4,radialSegs:64,latSegs:20});l.translate(0,224,0),r.push(l);for(let p=0;p<8;p++){const f=p/8*Math.PI*2,v=kt(4.5,16,2,6,76,1,2,6,1,Math.cos(f)*44,442,Math.sin(f)*44,-f);r.push(v)}const c=Te({radius:56,startAngle:0,arcAngle:Math.PI*2,width:12,height:12,bays:20});c.translate(0,478,0),r.push(c),i._addMesh(i._trackGeo(ut(r)),a,t),i._registerCircleDeck(0,0,520,14),i._registerCircleDeck(0,0,362,46);const d=[],h=[],m=[];for(let p=0;p<16;p++){const f=(p+.5)/16*Math.PI*2;h.push({x:Math.cos(f)*405,y:14,z:Math.sin(f)*405,yaw:-f}),p%2===0&&m.push({x:Math.cos(f)*352,y:46,z:Math.sin(f)*352,yaw:-f}),p%4===1&&d.push({x:Math.cos(f)*445,y:14,z:Math.sin(f)*445,yaw:-f,scale:1.2})}fo(i,t,{style:"western",archMat:a,radius:470,baseY:14,pavilionPositions:d,lanternPositions:h,statuePositions:m,humanDoorPositions:[{x:0,y:56,z:214,yaw:0},{x:0,y:56,z:-214,yaw:Math.PI}],deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:385,rOut:495,y:14}],treeCount:36,birdCount:34},o)}function Ym(i,t,e,o){const a=i._createArchMat(e,{poolBounce:.45,microTileOn:.2}),r=i._createPoolWaterMat(e,420),s=[];s.push(Pa(1150,1150,12,-48,42,0,6)),On(i,t,r,0,13,0,980,980);for(let p=0;p<4;p++){const f=kt(68,560,62,560,16,4,1,0,6,0,4,280);f.rotateY(p/4*Math.PI*2),s.push(f)}s.push(kt(700,700,680,680,18,22,1,0,6,0,4,0));let n=22;for(let p=0;p<9;p++){const f=620-p*56,v=36,y=fi({width:f,depth:f,height:v,taludFrac:.46,taludSlope:15,tableroRecess:4.5,corniceOut:3.6,bevel:6,pilasterCount:Math.max(4,14-p)});y.translate(0,n,0),s.push(y),n+=v}for(let p=0;p<4;p++){const f=Qo({width:68,runLength:235,height:324,flightCount:9,stepsPerFlight:6,landingDepth:6,balustradeWidth:4.2,balustradeHeight:1.15,skirtDrop:-6});f.translate(0,22,326),f.rotateY(p/4*Math.PI*2),s.push(f);for(const v of[-1,1]){const y=kt(11,16,8,12,14,2.2,2,6,1,v*36,22,328);y.rotateY(p/4*Math.PI*2),s.push(y)}}for(const p of[-1,1]){const f=fi({width:58,depth:76,height:32,pilasterCount:4});f.translate(p*42,346,-12),s.push(f),s.push(kt(46,62,36,52,48,5,2,p<0?5:4,6,p*42,378,-12))}for(const p of[-1,1])for(const f of[-1,1]){const v=p*395,y=f*395;s.push(kt(190,190,178,178,16,10,1,0,6,v,4,y));for(let S=0;S<4;S++){const x=152-S*28,k=fi({width:x,depth:x,height:24,taludSlope:7,pilasterCount:6-S});k.translate(v,20+S*24,y),s.push(k)}}i._addMesh(i._trackGeo(ut(s)),a,t);const u=ye([{dr:-8,dy:-6,zone:6},{dr:8,dy:-6,zone:5},{dr:8,dy:6,zone:6},{dr:-8,dy:6,zone:1}],46,40,Math.PI*2,!1,0);u.rotateX(Math.PI*.5);const l=kt(28,28,18,18,16,6,1,5,6,0,-8,0),c=i._addMesh(i._trackGeo(ut([u,l])),a,t);c.position.set(0,442,-12),i._animables.push(p=>{c.rotation.z=p*.22}),i._registerBoxDeck(0,0,340,340,22),i._registerBoxDeck(0,0,82,82,346);const d=[],h=[],m=[];for(let p=0;p<16;p++){const f=p/16*Math.PI*2;d.push({x:Math.cos(f)*320,y:22,z:Math.sin(f)*320,yaw:-f}),p%4===0&&m.push({x:Math.cos(f+.35)*315,y:22,z:Math.sin(f+.35)*315,yaw:-f}),p<8&&h.push({x:Math.cos(f+.2)*435,y:12.9,z:Math.sin(f+.2)*435,yaw:f+Math.PI*.5})}fo(i,t,{style:"aztec",archMat:a,radius:440,baseY:22,pavilionPositions:m,lanternPositions:d,boatPositions:h,statuePositions:[{x:-38,y:346,z:48,yaw:0},{x:38,y:346,z:48,yaw:0}],humanDoorPositions:[{x:-42,y:346,z:26,yaw:0},{x:42,y:346,z:26,yaw:0}],deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:315,rOut:342,y:22}],treeCount:24,birdCount:30},o)}function jm(i,t,e,o){const a=i._createArchMat(e,{poolBounce:0,microTileOn:.25}),r=[];r.push(Pa(1340,1340,10,-48,64,0,6));const s=Hl({baseWidth:600,height:530,steppedBaseH:54,steppedTiers:3,cleftWidth:42,capGap:24,capHeight:68,skirtDrop:-48,includeCap:!0});s.translate(0,0,-210),r.push(s);for(const l of[-1,1]){const c=Hl({baseWidth:215,height:190,steppedBaseH:24,steppedTiers:2,cleftWidth:16,capGap:10,capHeight:28,skirtDrop:-48,includeCap:!0});c.translate(l*440,0,-320),r.push(c)}r.push(kt(96,560,84,550,14,8,1,0,6,0,10,380));for(let l=0;l<6;l++){const c=140+l*30;for(let d=0;d<8;d++){const h=(d-3.5)*26,m=ue({height:54,rTop:3.8,rShaft:4.5,rBaseFlare:2.2,flareHeight:8,topFlare:2.8,topFlareHeight:7,radialSegs:14,heightSegs:8,flutingCount:12,flutingDepth:.45,zoneVal:0});m.translate(h,24,c),r.push(m)}r.push(kt(210,8,206,8,9,1.5,1,6,1,0,78,c))}for(const l of[340,560]){for(const c of[-1,1])r.push(kt(92,42,68,28,108,6,1,0,6,c*74,10,l));r.push(kt(76,30,72,26,22,4,1,6,3,0,64,l))}for(let l=0;l<6;l++){const c=155+l*86,d=135+l%2*32;for(const h of[-1,1]){const m=h*(115+l%2*22);r.push(kt(24,24,19,19,18,3,1,0,1,m,10,c)),r.push(kt(15,15,7,7,d,1.5,1,1,0,m,28,c)),r.push(kt(7.5,7.5,.5,.5,18,.5,1,6,5,m,28+d,c))}}i._addMesh(i._trackGeo(ut(r)),a,t),i._registerBoxDeck(0,0,650,650,10),i._registerBoxDeck(0,380,42,275,24);const n=[],u=[];for(let l=0;l<10;l++){const c=130+l*52;n.push({x:-34,y:24,z:c,yaw:Math.PI*.5}),n.push({x:34,y:24,z:c,yaw:-Math.PI*.5}),l%2===0&&(u.push({x:-24,y:24,z:c,yaw:Math.PI*.5}),u.push({x:24,y:24,z:c,yaw:-Math.PI*.5}))}fo(i,t,{style:"egyptian",archMat:a,radius:520,baseY:10,lanternPositions:n,statuePositions:u,pavilionPositions:[{x:-195,y:10,z:450,yaw:0},{x:195,y:10,z:450,yaw:0},{x:-210,y:10,z:220,yaw:0},{x:210,y:10,z:220,yaw:0}],humanDoorPositions:[{x:0,y:24,z:340,yaw:0},{x:0,y:24,z:560,yaw:0}],deckAreas:[{shape:"box",cx:-280,cz:350,hx:140,hz:220,y:10},{shape:"box",cx:280,cz:350,hx:140,hz:220,y:10}],treeCount:30,birdCount:28},o)}function qm(i,t,e,o){const a=i._createArchMat(e,{poolBounce:.55,microTileOn:.25}),r=i._createPoolWaterMat(e,340),s=[],n=[];s.push(Pa(1060,1060,12,-48,38,0,6)),n.push(Xs(0,13,0,920,920)),s.push(kt(760,760,740,740,18,24,1,0,6,0,4,0));const u=[0,5,4,3,1,5,6],l=[];let c=22;for(let h=0;h<7;h++){const m=660-h*76,p=48+(h===0?12:0);if(s.push(kt(m,m,m-26,m-26,p,14,1,u[h],6,0,c,0)),h>=1&&h<=5){const v=m*.56;for(let S=0;S<4;S++){const x=kt(v,38,v+10,44,14,4,1,0,6,0,c+p-14,m*.48);x.rotateY(S/4*Math.PI*2),s.push(x)}n.push(Xs(0,c+p+.4,m*.48,v*.72,24));const y=Ro(new so(v*.34,p),0);y.translate(0,c+p*.5,m*.5+22),n.push(y)}const f=c+p;l.push({shape:"box",cx:0,cz:0,hx:m*.44,hz:m*.44,y:f}),i._registerBoxDeck(0,0,m*.46,m*.46,f),c=f}l0(i,t,r,n),s.push(kt(128,128,114,114,58,8,2,5,6,0,c,0)),s.push(kt(96,96,34,34,32,12,1,6,5,0,c+58,0));const d=Qo({width:64,runLength:210,height:170,flightCount:4,stepsPerFlight:10,landingDepth:12,balustradeHeight:1.15});d.translate(0,22,410),s.push(d);for(const h of[-1,1]){const m=Qo({width:38,runLength:145,height:60,flightCount:2,stepsPerFlight:10,landingDepth:10,balustradeHeight:1.15});m.rotateY(h*Math.PI*.5),m.translate(h*195,22,345),s.push(m)}for(let h=0;h<4;h++){const m=kt(58,160,54,160,18,4,1,5,6,0,4,420);m.rotateY(h/4*Math.PI*2),s.push(m)}i._addMesh(i._trackGeo(ut(s)),a,t),fo(i,t,{style:"babylon",archMat:a,radius:420,baseY:22,deckAreas:l.slice(0,5),pavilionPositions:[{x:-165,y:22,z:325,yaw:0},{x:165,y:22,z:325,yaw:0},{x:-135,y:178,z:185,yaw:0},{x:135,y:178,z:185,yaw:0}],boatPositions:[{x:-240,y:12.9,z:420,yaw:.4},{x:240,y:12.9,z:420,yaw:-.4}],treeCount:48,birdCount:30},o)}function $m(i,t,e,o){const a=i._createArchMat(e,{poolBounce:.58,microTileOn:.3}),r=i._createPoolWaterMat(e,480),s=[];s.push(Pa(1180,1180,14,-48,32,0,6)),On(i,t,r,0,15,0,980,980);for(let l=0;l<4;l++){const c=kt(54,480,48,480,18,4,1,0,6,0,6,330);c.rotateY(l/4*Math.PI*2),s.push(c)}const n=[{w:640,h:28,y0:14},{w:440,h:36,y0:42},{w:260,h:42,y0:78}];for(const l of n){s.push(kt(l.w,l.w,l.w-16,l.w-16,l.h,12,2,0,6,0,l.y0,0));for(let c=0;c<4;c++){const d=kt(42,42,16,16,62,6,4,1,6,0,l.y0+l.h-4,l.w*.45);d.rotateY(c/4*Math.PI*2),s.push(d)}i._registerBoxDeck(0,0,l.w*.46,l.w*.46,l.y0+l.h)}for(let l=0;l<4;l++){const c=Qo({width:44,runLength:215,height:106,flightCount:3,stepsPerFlight:12,landingDepth:14,balustradeHeight:1.15});c.translate(0,14,335),c.rotateY(l/4*Math.PI*2),s.push(c)}const u=[{x:0,z:0,w:96,h:355},{x:-86,z:-86,w:62,h:235},{x:86,z:-86,w:62,h:235},{x:-86,z:86,w:62,h:235},{x:86,z:86,w:62,h:235}];for(const l of u){let d=120;for(let m=0;m<6;m++){const p=m/6,f=l.w*(1-p*.68),v=l.h/6;s.push(kt(f,f,f*.78,f*.78,v,f*.14,2,m%2===0?0:1,6,l.x,d,l.z)),d+=v}const h=ue({height:l.h*.16,rTop:1.2,rShaft:l.w*.1,rBaseFlare:l.w*.08,flareHeight:12,radialSegs:12,heightSegs:6,zoneVal:6});h.translate(l.x,d-4,l.z),s.push(h)}i._addMesh(i._trackGeo(ut(s)),a,t),fo(i,t,{style:"khmer",archMat:a,radius:420,baseY:14,pavilionPositions:[{x:-190,y:42,z:190,yaw:0},{x:190,y:42,z:190,yaw:0},{x:-190,y:42,z:-190,yaw:Math.PI},{x:190,y:42,z:-190,yaw:Math.PI}],boatPositions:[{x:-340,y:14.9,z:360,yaw:.6},{x:340,y:14.9,z:-360,yaw:-.5},{x:-350,y:14.9,z:-340,yaw:1.1}],humanDoorPositions:[{x:0,y:120,z:112,yaw:0},{x:0,y:120,z:-112,yaw:Math.PI}],deckAreas:[{shape:"box",cx:-245,cz:0,hx:55,hz:220,y:42},{shape:"box",cx:245,cz:0,hx:55,hz:220,y:42}],treeCount:34,birdCount:32},o)}function Xm(i,t,e,o){const a=i._createArchMat(e,{poolBounce:.65,microTileOn:.3}),r=i._createPoolWaterMat(e,140),s=[],n=304,u=280,l=[[0,385,980,210],[0,-385,980,210],[-385,0,210,560],[385,0,210,560]];for(const[p,f,v,y]of l)s.push(kt(v+96,y+96,v,y,n+48,20,4,0,6,p,-48,f));for(let p=0;p<4;p++)for(let f=-3;f<=3;f++){const v=kt(42,86,24,34,n+48,6,3,1,6,f*112,-48,502);v.rotateY(p/4*Math.PI*2),s.push(v)}const c=10,d=[];for(let p=0;p<c;p++){const v=n-p*30-30,y=270-p*21,S=24,x=y*2+S*2;s.push(kt(x,S,x,S,32,2,1,p%2===0?0:1,6,0,v,y+S*.5)),s.push(kt(x,S,x,S,32,2,1,p%2===0?0:1,6,0,v,-y-S*.5)),s.push(kt(S,y*2,S,y*2,32,2,1,p%2===0?0:1,6,-y-S*.5,v,0)),s.push(kt(S,y*2,S,y*2,32,2,1,p%2===0?0:1,6,y+S*.5,v,0));const k=Math.max(2,6-Math.floor(p/2));for(let _=0;_<4;_++)for(let M=0;M<k;M++){const g=((M+.5)/k-.5)*(y*1.55);for(const w of[-1,1]){const C=Qo({width:11,runLength:26,height:30,flightCount:1,stepsPerFlight:10,landingDepth:0,balustradeWidth:.9,balustradeHeight:1.15,skirtDrop:-4});C.rotateY(w*Math.PI*.5),C.translate(g+w*13,v,y-6),C.rotateY(_/4*Math.PI*2),s.push(C)}}p===0&&(d.push({shape:"box",cx:0,cz:385,hx:460,hz:95,y:n}),d.push({shape:"box",cx:0,cz:-385,hx:460,hz:95,y:n}))}s.push(kt(210,210,195,195,52,12,1,0,6,0,-48,0)),On(i,t,r,0,9,0,155,155),s.push(kt(36,36,30,30,22,4,2,1,6,0,4,0));for(let p=0;p<4;p++){for(let v=-5;v<=5;v++){const y=ue({height:26,rTop:2.2,rShaft:2.6,rBaseFlare:1.2,flareHeight:4,radialSegs:12,heightSegs:6,zoneVal:1});y.translate(v*46,n,295),y.rotateY(p/4*Math.PI*2),s.push(y)}const f=kt(540,28,548,32,9,3,1,6,1,0,n+26,295);f.rotateY(p/4*Math.PI*2),s.push(f)}i._addMesh(i._trackGeo(ut(s)),a,t),i._registerBoxDeck(0,385,480,100,n),i._registerBoxDeck(0,-385,480,100,n),i._registerBoxDeck(-385,0,100,280,n),i._registerBoxDeck(385,0,100,280,n),i._registerBoxDeck(0,0,16,16,26);const h=[],m=[];for(let p=0;p<4;p++){const f=p/4*Math.PI*2,v=Math.cos(f),y=Math.sin(f);h.push({x:v*335-y*140,y:n,z:y*335+v*140,yaw:-f}),h.push({x:v*335+y*140,y:n,z:y*335-v*140,yaw:-f});for(let S=-3;S<=3;S++)m.push({x:v*282-y*S*65,y:n,z:y*282+v*S*65,yaw:-f})}fo(i,t,{style:"indian",archMat:a,radius:360,baseY:u+24,pavilionPositions:h,lanternPositions:m,humanDoorPositions:[{x:0,y:n,z:300,yaw:0},{x:0,y:n,z:-300,yaw:Math.PI}],deckAreas:d,treeCount:32,birdCount:30},o)}function Qm(i,t,e,o){const a=i._createArchMat(e,{poolBounce:0,microTileOn:.15}),r=[];r.push(kt(960,340,940,330,275,18,2,0,6,0,-265,-110));for(let d=0;d<9;d++){const h=(d-4)*106;r.push(kt(48,128,34,72,275,7,3,4,1,h,-265,36))}r.push(kt(940,210,860,165,710,32,3,4,0,0,-265,-260));for(const d of[-1,1])r.push(kt(260,240,220,210,460,24,3,4,1,d*330,-48,-145));const s=En({width:280,depth:74,colHeight:122,colCount:6,colRows:2,colRadius:6.4,pedimentHeight:42,entablatureHeight:24,stepsHeight:14,flutingCount:14,zoneMain:4,zoneTrim:6,zoneRecess:3});s.translate(0,10,-145),r.push(s),r.push(kt(54,24,50,22,92,3,1,3,6,0,24,-172));for(const d of[-1,1]){const h=En({width:82,depth:48,colHeight:84,colCount:4,colRows:1,colRadius:3.8,pedimentHeight:26,entablatureHeight:14,stepsHeight:6,flutingCount:12,zoneMain:4,zoneTrim:6,zoneRecess:3});h.translate(d*92,208,-155),r.push(h)}r.push(kt(86,86,80,80,14,18,1,0,6,0,206,-145));for(let d=0;d<8;d++){const h=d/8*Math.PI*2,m=ue({height:82,rTop:3.2,rShaft:3.8,rBaseFlare:1.8,flareHeight:8,radialSegs:12,heightSegs:6,flutingCount:12,flutingDepth:.4,zoneVal:4});m.translate(Math.cos(h)*32,220,-145+Math.sin(h)*32),r.push(m)}const n=ue({height:62,rTop:4.5,rShaft:28,rBaseFlare:12,flareHeight:16,radialSegs:20,heightSegs:10,zoneVal:6});n.translate(0,302,-145),r.push(n);const u=Qo({width:68,runLength:62,height:14,flightCount:1,stepsPerFlight:14,landingDepth:0,balustradeHeight:1.15});u.translate(0,10,-45),r.push(u),i._addMesh(i._trackGeo(ut(r)),a,t),i._registerBoxDeck(0,-110,460,155,10);const l=[],c=[];for(let d=-430;d<=430;d+=48)l.push({ax:d,az:48,bx:d+36,bz:48,y:10}),c.push({x:d,y:10,z:38,yaw:0});fo(i,t,{style:"petra",archMat:a,radius:360,baseY:10,railingSegments:l,lanternPositions:c,statuePositions:[{x:-58,y:10,z:-28,yaw:0},{x:58,y:10,z:-28,yaw:0}],pavilionPositions:[{x:-165,y:10,z:-20,yaw:0},{x:165,y:10,z:-20,yaw:0}],humanDoorPositions:[{x:0,y:24,z:-158,yaw:0}],deckAreas:[{shape:"box",cx:0,cz:-20,hx:170,hz:55,y:10}],treeCount:18,birdCount:26},o)}function Km(i,t,e,o){const a=i._createArchMat(e,{poolBounce:.55,microTileOn:.25}),r=i._createPoolWaterMat(e,360),s=[];s.push(Pa(1080,1180,14,-48,42,0,6)),l0(i,t,r,[Xs(0,14.8,355,110,320),Xs(0,14.8,355,420,76)]),s.push(kt(420,420,405,405,174,88,1,0,6,0,14,-60));const n=ye([{dr:-18,dy:188,zone:5},{dr:14,dy:188,zone:5},{dr:16,dy:224,zone:6},{dr:-18,dy:224,zone:3}],182,56,Math.PI*2,!1,0);n.translate(0,0,-60),s.push(n);const u=n0({radius:192,height:235,thickness:16,oculusRadius:10,ribCount:24,cofferRings:4,cofferCols:20,steppedRings:3,radialSegs:56,latSegs:18,zoneOuter:5,zoneRib:6,zoneCoffer:3,zoneOculus:6});u.translate(0,218,-60),s.push(u);const l=ue({height:64,rTop:1.5,rShaft:5.5,rBaseFlare:8,flareHeight:16,radialSegs:14,heightSegs:8,zoneVal:6});l.translate(0,448,-60),s.push(l);for(let d=0;d<4;d++){const h=d/4*Math.PI*2,m=[];for(const v of[-1,1])m.push(kt(36,56,34,52,184,4,1,5,6,v*74,14,215));m.push(kt(184,56,184,56,36,4,1,5,6,0,178,215)),m.push(kt(112,16,112,16,164,2,1,3,6,0,14,182));const p=5;for(let v=0;v<p;v++){const y=112+v*13.5,S=7-v,x=102-v*14,k=x/S,_=192+v*4.5;for(let M=0;M<S;M++){const g=((M+.5)/S-.5)*x;m.push(kt(k*.92,12,k*1.18,16,13,1.5,2,v%2===0?6:1,3,g,y,_))}}const f=ut(m);f.translate(0,0,-60),f.rotateY(h),s.push(f)}for(const d of[-1,1])for(const h of[-1,1]){const m=d*275,p=h*275-60;s.push(kt(42,42,34,34,44,6,1,5,6,m,14,p));const f=ue({height:315,rTop:11,rShaft:14,rBaseFlare:6,flareHeight:24,topFlare:6,topFlareHeight:16,radialSegs:16,heightSegs:12,flutingCount:16,flutingDepth:.65,zoneVal:0});f.translate(m,58,p),s.push(f),s.push(kt(38,38,42,42,14,8,2,6,3,m,355,p)),s.push(kt(22,22,6,6,48,5,2,5,6,m,372,p))}i._addMesh(i._trackGeo(ut(s)),a,t),i._registerBoxDeck(0,0,520,570,14);const c=[];for(let d=0;d<10;d++){const h=200+d*34;c.push({x:-64,y:14,z:h,yaw:0}),c.push({x:64,y:14,z:h,yaw:0})}fo(i,t,{style:"persian",archMat:a,radius:440,baseY:14,lanternPositions:c,pavilionPositions:[{x:-165,y:14,z:360,yaw:0},{x:165,y:14,z:360,yaw:0},{x:-245,y:14,z:240,yaw:0},{x:245,y:14,z:240,yaw:0}],humanDoorPositions:[{x:0,y:14,z:132,yaw:0}],deckAreas:[{shape:"box",cx:-195,cz:360,hx:110,hz:140,y:14},{shape:"box",cx:195,cz:360,hx:110,hz:140,y:14}],treeCount:36,birdCount:30},o)}function Jm(i,t,e,o){const a=i._createArchMat(e,{poolBounce:0,microTileOn:0}),r=[];r.push(Pa(1120,1240,16,-48,64,0,6)),r.push(kt(116,480,110,476,195,8,2,0,1,0,16,0)),r.push(kt(114,478,8,460,84,3,1,1,6,0,211,0)),r.push(kt(340,102,332,96,190,8,2,0,1,0,16,-20)),r.push(kt(334,98,310,8,80,3,1,1,6,0,206,-20));for(const c of[-1,1])r.push(kt(48,440,44,434,104,6,1,0,1,c*78,16,0));for(let c=0;c<14;c++){const d=-205+c*32;if(!(Math.abs(d+20)<58))for(const h of[-1,1])r.push(ar(h*54,h*145,16,190,d,5.2)),r.push(ar(h*56,h*145,16,145,d,4.4))}for(const c of[-1,1]){const d=c*74;r.push(kt(72,72,58,58,290,10,4,0,1,d,16,240)),r.push(kt(48,48,42,42,74,8,2,3,6,d,306,240)),r.push(kt(42,42,3,3,118,6,3,6,1,d,380,240));for(const h of[-1,1])for(const m of[-1,1])r.push(kt(10,10,1.5,1.5,42,2,1,6,1,d+h*24,306,240+m*24))}r.push(kt(64,64,46,46,110,12,2,1,6,0,240,-20)),r.push(kt(42,42,2.5,2.5,195,8,3,6,1,0,350,-20));const s=(c,d,h,m)=>{const p=ye([{dr:-5,dy:-4,zone:6},{dr:5,dy:-4,zone:1},{dr:5,dy:4,zone:6},{dr:-5,dy:4,zone:1}],36,32,Math.PI*2,!1,0);p.rotateX(Math.PI*.5);const f=kt(66,6,66,6,66,18,1,3,5,0,-33,0),v=ut([p,f]);v.rotateY(m),v.translate(c,d,h),r.push(v)};s(0,148,242,0),s(-172,142,-20,Math.PI*.5),s(172,142,-20,Math.PI*.5);const n=Qo({width:72,runLength:56,height:16,flightCount:2,stepsPerFlight:8,landingDepth:8,balustradeHeight:1.15});n.translate(0,16,315),r.push(n),i._addMesh(i._trackGeo(ut(r)),a,t),i._registerBoxDeck(0,0,540,600,16);const u=[];for(let c=0;c<64;c++){const d=c/64*Math.PI*2*2+o()*.25,h=235+o()*270,m=Math.cos(d)*h,p=Math.sin(d)*h;Math.abs(m)<165&&Math.abs(p)<265||Math.abs(m)<205&&Math.abs(p+20)<95||Math.abs(m)<60&&p>240||u.push({x:m,y:16,z:p,yaw:Math.floor(o()*4)*Math.PI/2,scale:.85+o()*.55})}const l=[];for(let c=0;c<12;c++){const d=290+c*26;l.push({x:-44,y:16,z:d,yaw:0}),l.push({x:44,y:16,z:d,yaw:0})}fo(i,t,{style:"gothic",archMat:a,radius:480,baseY:16,pavilionPositions:u,lanternPositions:l,humanDoorPositions:[{x:0,y:32,z:244,yaw:0},{x:-32,y:32,z:244,yaw:0},{x:32,y:32,z:244,yaw:0}],flagpolePositions:[{x:-64,y:16,z:340,yaw:0},{x:64,y:16,z:340,yaw:0},{x:-64,y:16,z:420,yaw:0},{x:64,y:16,z:420,yaw:0}],deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:270,rOut:510,y:16}],treeCount:28,birdCount:42},o)}function tp(i,t,e,o,a=null){const r=Um(a),s=Vm(t,o);switch(t){case"imperial_celestial_palace":ql(i,e,s,r);break;case"olympian_pantheon_acropolis":Zm(i,e,s,r);break;case"aztec_solar_teocalli":Ym(i,e,s,r);break;case"giza_solar_pyramid_complex":jm(i,e,s,r);break;case"babylon_hanging_ziggurat":qm(i,e,s,r);break;case"khmer_angkor_mandala":$m(i,e,s,r);break;case"indian_inverted_stepwell":Xm(i,e,s,r);break;case"petra_canyon_sanctuary":Qm(i,e,s,r);break;case"persian_muqarnas_dome":Km(i,e,s,r);break;case"gothic_cathedral_citadel":Jm(i,e,s,r);break;default:ql(i,e,s,r);break}}const hn=new Dt,$a=new Ht,Vo=new z,mn=new z,Xa=new z(0,1,0),$l=new ot(1.05,1,.94),Xl=new ot(.28,.42,.62),Ql=new ot(.14,.16,.18);function Ws(i,t){return i instanceof ot?i.clone():typeof i=="number"||typeof i=="string"?new ot(i):new ot(t)}function ep(i){let t=i>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function c0(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}const op={ivory_travertine:0,monolith_obsidian:1,aerospace_titanium:2,sacred_celadon_gold:3,imperial_vermilion_jade:4,pentelic_marble_bronze:5,obsidian_jade_limestone:6,giza_sandstone_electrum:7};function ap(i,t,e,o){const a=(i==null?void 0:i.variant)||{},r=a.materialEthos||"ivory_travertine",s=Number.isFinite(a.materialEthosIndex)?a.materialEthosIndex:op[r]??0,n=a.complexityPole||"minimal_pure",u=Number.isFinite(a.complexity)?$.clamp(Number(a.complexity),.05,1):n==="minimal_pure"?.14:n==="tectonic_layered"?.84:.48;return{seedInt:Number.isFinite(a.seedInt)?a.seedInt:c0(String((i==null?void 0:i.type)||"surf")),eraState:a.eraState||"pristine",materialEthos:r,materialEthosIndex:s,complexityPole:n,complexity:u,curvaturePole:a.curvaturePole||"catenary_curved",repetitionPole:a.repetitionPole||"staggered_ensemble",tierCount:$.clamp(Math.round(a.tierCount??3),1,5),symmetry:$.clamp(Math.round(a.symmetry??8),3,16),completeness:$.clamp(Number(a.completeness??.92),.32,1),aspectScale:$.clamp(Number(a.aspectScale??1),.68,1.48),damageRatio:$.clamp(Number(a.damageRatio??0),0,.8),beamIntensity:$.clamp(Number(a.beamIntensity??.35),0,1.5),secondaryColor:Ws(a.secondaryColor,e),accentGlowColor:Ws(a.accentGlowColor,o),primaryColor:t}}const sp=`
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
`,np=`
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

${la}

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
`,ip=`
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
`,rp=`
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

${la}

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
`,lp=`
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
`,cp=`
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
`,up=`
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
`,dp=`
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
`;function hp(i,t){const e=js({...i,closed:!0}),o=i.lengthSegs,a=e.index.count/(6*o),r=(c,d=0)=>new z().fromBufferAttribute(e.attributes.position,2*((o+1)*d+c)),s=Array.from({length:o},(c,d)=>r(d).lerp(r(d,1),.5)),n=t.map(({center:c})=>s.reduce((d,h,m)=>h.distanceToSquared(c)<s[d].distanceToSquared(c)?m:d,0));function u(c,d){const h=r(c),m=r(c,1).sub(h).normalize();d&&m.negate();const p=r(c,2).sub(r(c,1)).normalize(),f=m.clone().cross(p),v=Array.from({length:a},(S,x)=>{const k=r(c,x).sub(h);return new ao(k.dot(m),k.dot(p))}),y=new K0(new J0(v));return y.applyMatrix4(new Dt().makeBasis(m,p,f).setPosition(h)),Ro(y,1)}const l=n.map((c,d)=>{const h=n[(d+1)%n.length],m=(h-c+o)%o,p=Array.from({length:m+1},(_,M)=>s[(c+M)%o]),f=[];for(let _=0;_<a;_++)for(let M=0;M<m;M++){const g=6*(_*o+(c+M)%o);for(let w=0;w<6;w++)f.push(e.index.getX(g+w))}const v=new te().setIndex(f);for(const[_,M]of Object.entries(e.attributes))v.setAttribute(_,M);const y=v.toNonIndexed(),S=i.deckWidth*.5,x=new wo().setFromPoints(p).expandByScalar(S);return{deck:{shape:"viaduct",path:p,halfWidth:S,bounds:x},pieces:[y,u(c,!1),u(h,!0)]}});return e.dispose(),l}class mp{constructor(){this.group=new Ct,this.group.name="SurfaceMegastructureRig",this._materials=[],this._geometries=[],this._animables=[],this._decks=[],this._deckFailures=[],this._supports=[],this._supportBatch=null,this._elevator=null,this._anchorX=0,this._anchorZ=-1040,this._yaw=0,this._scale=1,this._baseGroundY=0,this._baseRadius=4600,this._isSphericalAnchor=!1,this._isRingworld=!1,this._anchorPos=new z,this._upNormal=new z(0,1,0),this._rootQuat=new Ht,this._invRootQuat=new Ht,this._landmarkGroup=null,this._csmUniforms=null}setCsmUniforms(t){this._csmUniforms=t||null}_trackGeo(t){return Ro(t,0),this._geometries.push(t),t}_trackMat(t){return this._materials.push(t),t}_addMesh(t,e,o,a=!1){var s;const r=new xt(t,e);return a&&(r.frustumCulled=!1),e.transparent||(r.castShadow=!((s=e.userData)!=null&&s.isWater),r.receiveShadow=!0),o.add(r),r}_addInstanced(t,e,o,a,r=!1){var n;const s=new La(t,e,o);return r&&(s.frustumCulled=!1),e.transparent||(s.castShadow=!((n=e.userData)!=null&&n.isWater),s.receiveShadow=!0),a.add(s),s}_createArchMat(t,e={}){const{poolBounce:o=0,microTileOn:a=1,side:r=ra}=e,s=this._csmUniforms||{};return this._trackMat(new It({vertexShader:sp,fragmentShader:np,side:r,uniforms:{...s,uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uSunColor:{value:new ot(1.05,1,.94)},uSkyColor:{value:new ot(.28,.42,.62)},uGroundColor:{value:new ot(.14,.16,.18)},uFogColor:{value:new ot(7252688)},uHaze:{value:1},uEthosIndex:{value:t.materialEthosIndex},uComplexity:{value:t.complexity},uPoolBounce:{value:o},uMicroTileOn:{value:a}}}))}_createPoolWaterMat(t,e=180){const o=t.materialEthos==="monolith_obsidian",a=t.materialEthos==="sacred_celadon_gold",r=o?new ot(2386812):a?new ot(5428932):new ot(5170924),s=o?new ot(731708):a?new ot(1472628):new ot(1418428),n=this._csmUniforms||{},u=new It({vertexShader:ip,fragmentShader:rp,uniforms:{...n,uTime:{value:0},uSunDir:{value:new z(.3,.7,-.6).normalize()},uSunColor:{value:new ot(1.05,1,.94)},uSkyColor:{value:new ot(.28,.42,.62)},uFogColor:{value:new ot(7913702)},uShallowColor:{value:r},uDeepColor:{value:s},uPoolRadius:{value:e}}});return u.userData.isWater=!0,this._trackMat(u)}_createRibbonMat(t,e=.74){const o=t.materialEthos==="monolith_obsidian"?new ot(5923438):t.materialEthos==="aerospace_titanium"?new ot(10265774):t.materialEthos==="sacred_celadon_gold"?new ot(12101250):new ot(12433840);return this._trackMat(new It({vertexShader:lp,fragmentShader:cp,transparent:!0,depthWrite:!1,side:Rt,uniforms:{uRibbonColor:{value:o},uSkyTint:{value:new ot(10012910)},uSunDir:{value:new z(.3,.7,-.6).normalize()},uSunColor:{value:new ot(1.05,1,.94)},uSkyColor:{value:new ot(.28,.42,.62)},uGroundColor:{value:new ot(.14,.16,.18)},uHaze:{value:1},uOpacity:{value:e}}}))}_createPlumeMat(t,e=.9){return this._trackMat(new It({vertexShader:up,fragmentShader:dp,transparent:!0,depthWrite:!1,blending:Et,side:Rt,uniforms:{uTime:{value:0},uBeamColor:{value:Ws(t,7391487)},uIntensity:{value:e}}}))}_registerCircleDeck(t,e,o,a){this._decks.push({shape:"circle",cx:t,cz:e,r:o,localY:a})}_registerBoxDeck(t,e,o,a,r){this._decks.push({shape:"box",cx:t,cz:e,hx:o,hz:a,localY:r})}_registerAnnulusDeck(t,e,o,a,r){this._decks.push({shape:"annulus",cx:t,cz:e,rIn:o,rOut:a,localY:r})}build(t,e=0){this.dispose();const o=t==null?void 0:t.surfaceMegastructure;if(!o||!o.type)return;const a=Gi(o.type)||"liminal_pool_viaduct";this._anchorX=typeof o.anchorX=="number"?o.anchorX:-380,this._anchorZ=typeof o.anchorZ=="number"?o.anchorZ:-1040,this._yaw=typeof o.yaw=="number"?o.yaw:0,this._scale=typeof o.scale=="number"&&o.scale>0?o.scale:1,this._isRingworld=(t==null?void 0:t.worldType)==="ringworld_interior";const r=new Ct;e&&typeof e=="object"&&e.position?(this._isSphericalAnchor=!0,this._anchorPos.copy(e.position),e.upNormal?this._upNormal.copy(e.upNormal).normalize():this._upNormal.copy(this._anchorPos).normalize(),this._baseRadius=Number.isFinite(e.groundRadius)?e.groundRadius:this._anchorPos.length(),this._baseGroundY=this._baseRadius,e.tangentQuat?this._rootQuat.copy(e.tangentQuat):this._rootQuat.setFromUnitVectors(Xa,this._upNormal),$a.setFromAxisAngle(Xa,this._yaw),this._rootQuat.multiply($a),this._invRootQuat.copy(this._rootQuat).invert(),r.position.copy(this._anchorPos),r.quaternion.copy(this._rootQuat)):(this._isSphericalAnchor=!1,this._baseGroundY=typeof e=="number"?e:0,this._anchorPos.set(this._anchorX,this._baseGroundY,this._anchorZ),this._upNormal.set(0,1,0),this._rootQuat.setFromAxisAngle(Xa,this._yaw),this._invRootQuat.copy(this._rootQuat).invert(),this._baseRadius=this._baseGroundY,r.position.copy(this._anchorPos),r.quaternion.copy(this._rootQuat)),r.scale.setScalar(this._scale),this.group.add(r),this._landmarkGroup=r;const s=Ws(o.primaryColor,15263456),n=s.clone().multiplyScalar(.5),u=Ws(o.glowColor,8444159),l=ap(o,s,n,u),c=ep(c0(`${(t==null?void 0:t.seed)||"cosmos"}_${a}_${l.seedInt}`));if(Om.includes(a))tp(this,a,r,l,c);else if(uh.includes(a))Eh(this,a,r,l,c);else if(Ih.includes(a))im(this,a,r,l);else{let d=null;switch(a){case"liminal_pool_viaduct":d=this._buildLiminalPoolViaduct(r,l,c);break;case"ivory_catenary_spire":d=this._buildIvoryCatenarySpire(r,l,c);break;case"cliff_monolith_sanctuary":d=this._buildCliffMonolithSanctuary(r,l,c);break;case"planetary_engine_thruster":d=this._buildPlanetaryEngineThruster(r,l,c);break;case"blame_abyssal_wall":d=this._buildBlameAbyssalWall(r,l,c);break;case"space_elevator_anchor":d=this._buildSpaceElevatorAnchor(r,l,c);break;case"ancient_stargate_ruin":d=this._buildAncientStargateRuin(r,l,c);break;case"crashed_oneill_wreck":d=this._buildCrashedONeillWreck(r,l,c);break;default:d=this._buildLiminalPoolViaduct(r,l,c);break}d&&Am(this,r,a,d,c)}}_buildLiminalPoolViaduct(t,e,o){const a=this._createArchMat(e,{poolBounce:.92,microTileOn:1}),r=this._createPoolWaterMat(e,215),s=[],n=[],u=[{cx:0,cz:0,r:215,deckY:12,waterY:9.5},{cx:-275,cz:-145,r:155,deckY:20,waterY:17.5},{cx:285,cz:-120,r:135,deckY:16,waterY:13.5}];for(const v of u){const y=[{dr:-14,dy:-48,zone:0},{dr:36,dy:-48,zone:0},{dr:32,dy:v.deckY-3,zone:0},{dr:26,dy:v.deckY,zone:6},{dr:-6,dy:v.deckY,zone:6},{dr:-10,dy:v.deckY-2,zone:0},{dr:-10,dy:v.waterY-12,zone:0}],S=ye(y,v.r,64,Math.PI*2,!1,0);S.translate(v.cx,0,v.cz),n.push(S);const x=lt({wBot:v.r*1.98,dBot:v.r*1.98,wTop:v.r*1.96,dTop:v.r*1.96,height:44,bevel:42,tiers:1,zoneFace:0,zoneBevel:0});x.translate(v.cx,-46,v.cz),n.push(x);const k=this._trackGeo(new Ca(v.r-4,64));k.rotateX(-Math.PI*.5),k.translate(v.cx,v.waterY,v.cz),this._addMesh(k,r,t),this._registerAnnulusDeck(v.cx,v.cz,v.r-6,v.r+32,v.deckY)}const l=(v,y,S,x,k,_)=>{const M=[];for(let g=0;g<k;g++){const w=g/k*Math.PI*2+_;M.push(new z(Math.cos(w)*v,S+Math.sin(w*2+_)*x,Math.sin(w)*y-45))}return M},c=[];let d=0,h=0;const m=(v,y,S)=>{const x=y.index.count,k=y.attributes.position.count,_={name:v,firstIndex:d,indexCount:x,firstVertex:h,vertexCount:k,...S};return this._supports.push(_),c.push(y),d+=x,h+=k,_},p=(v,y,S,x,k,_,M)=>{const g=[];for(let C=S;C<y.length;C+=2){const P=y[C],b=P.y-k*.5,A=new Sa(P.x,P.z,b,M.rShaft);s.push(A);const T=ue({...M,height:b+48,radialSegs:28,heightSegs:22});T.translate(P.x,-48,P.z),g.push(m(`Pool${v}Pier${g.length}`,T,{center:P,shaft:M,reflection:A,spans:[]}))}hp({points3D:y,deckWidth:x,deckDepth:k,lengthSegs:_,parapetHeight:1.15,parapetThick:.45},g).forEach(({deck:C,pieces:P},b)=>{const A=y[(2*b+2*S)%y.length],F=y[(2*b+2*S+1)%y.length].clone().sub(A),L=ze({length:F.length(),width:14,depth:12,bays:8,chordThick:1.5});L.applyQuaternion(new Ht().setFromUnitVectors(Xa,F.normalize())),L.translate(A.x,A.y-11,A.z),P.push(L);const D=C.path[Math.floor(C.path.length/2)],E=m(`Pool${v}Span${b}`,ut(P),{center:D,deck:C});g[b].spans.push(E),g[(b+1)%g.length].spans.push(E),this._decks.push(C)})};p("Lower",l(375,290,135,10,12,.15),0,34,12,96,{rTop:14,rShaft:12.5,rBaseFlare:26,flareHeight:54,topFlare:9,topFlareHeight:22}),p("Upper",l(265,225,215,14,12,.85),1,26,10,88,{rTop:12.5,rShaft:11.5,rBaseFlare:24,flareHeight:58,topFlare:8,topFlareHeight:20}),this._supportBatch=this._addMesh(this._trackGeo(ut(c)),a,t),this._supportBatch.name="PoolViaduct",this._supportBatch.userData.support=!0,r.defines.POOL_PIER_COUNT=s.length,r.uniforms.uPiers={value:s};for(let v=0;v<12;v++){const y=v/12*Math.PI*2+.14,S=445+v%2*18,x=315+v%3*32+o()*18,k=Math.cos(y)*S,_=Math.sin(y)*S,M=lt({wBot:46,dBot:46,wTop:34,dTop:34,height:82,bevel:6,tiers:2,setbackRatio:.86,zoneFace:0,zoneBevel:6});M.translate(k,-48,_),n.push(M);const g=ue({height:x+48,rTop:7.5,rShaft:13.5,rBaseFlare:18,flareHeight:62,radialSegs:24,heightSegs:16,flutingCount:12,flutingDepth:1.2,zoneVal:v%3===0?6:0});g.translate(k,-48,_),n.push(g)}const f=lt({wBot:86,dBot:86,wTop:54,dTop:54,height:76,bevel:10,tiers:3,setbackRatio:.82,zoneFace:0,zoneBevel:6});f.translate(0,-48,0),n.push(f);for(const v of[{r:58,y:82,rx:.35,rz:.22},{r:44,y:82,rx:-.42,rz:-.28}]){const y=Te({radius:v.r,startAngle:0,arcAngle:Math.PI*2,width:10,height:10,bays:18});y.rotateX(v.rx),y.rotateZ(v.rz),y.translate(0,v.y,0),n.push(y)}return this._addMesh(this._trackGeo(ut(n)),a,t),a}_unbatchViaduct(){const t=this._supportBatch,e=t.geometry;for(const o of this._supports){const a=new te;for(const[n,u]of Object.entries(e.attributes)){const l=o.firstVertex*u.itemSize,c=u.array.slice(l,l+o.vertexCount*u.itemSize);a.setAttribute(n,new Tt(c,u.itemSize))}const r=e.index.array.slice(o.firstIndex,o.firstIndex+o.indexCount);for(let n=0;n<r.length;n++)r[n]-=o.firstVertex;a.setIndex(new Tt(r,1));const s=this._addMesh(this._trackGeo(a),t.material,t.parent);s.name=o.name,s.userData.support=!0,s.updateWorldMatrix(!1,!1),o.node=s}t.removeFromParent(),this._geometries.splice(this._geometries.indexOf(e),1),e.dispose(),this._supportBatch=null}_cutViaductPier(t,e){const{center:o,reflection:a,shaft:r,node:s}=t,n=a.z,u=$.clamp(e,4,n-r.topFlareHeight),l=$.lerp(r.rShaft,r.rTop,(u+48)/(n+48)),c=ue({...r,height:u+48,topFlare:0,rTop:l,radialSegs:28,heightSegs:12});c.translate(o.x,-48,o.z);const d=this._addMesh(this._trackGeo(c),s.material,s.parent);d.name=t.name+"Footing",d.userData.support=!0,d.updateWorldMatrix(!1,!1);const h=ue({...r,height:n-u,rShaft:l,rBaseFlare:0,radialSegs:28,heightSegs:16,capBottom:!0});return h.translate(o.x,u,o.z),this._geometries.splice(this._geometries.indexOf(s.geometry),1),s.geometry.dispose(),s.geometry=this._trackGeo(h),a.z=u,{foot:d,center:new z(o.x,u,o.z),radius:l}}releaseSupports(t){var n,u;if(!((u=(n=t==null?void 0:t.object)==null?void 0:n.userData)!=null&&u.support)||!this._landmarkGroup)return null;const e=this._landmarkGroup,o=e.worldToLocal(t.point.clone());if(this._elevator){const{sections:l,climbers:c}=this._elevator,d=c.indexOf(t.object);if(d>=0)return[{node:c.splice(d,1)[0],delay:0}];const h=l.findIndex(m=>m.node===t.object);return h<0?[]:this._releaseElevator(h,o,0)}let a;if(t.object===this._supportBatch)if(this._unbatchViaduct(),Number.isInteger(t.faceIndex)){const l=t.faceIndex*3;a=this._supports.find(c=>l>=c.firstIndex&&l<c.firstIndex+c.indexCount)}else{let l=1/0;for(const c of this._supports){c.node.geometry.computeBoundingBox();const d=c.node.geometry.boundingBox.distanceToPoint(o);d<l&&(a=c,l=d)}}else a=this._supports.find(l=>l.node===t.object);if(!a||a.released)return[];const r=[],s=(l,c,d)=>{l.released||(l.released=!0,l.deck&&this._decks.splice(this._decks.indexOf(l.deck),1),d.y=0,d.lengthSq()<1e-6&&d.set(l.center.x,0,l.center.z),l.node.updateWorldMatrix(!0,!1),r.push({node:l.node,delay:c,tilt:d.transformDirection(e.matrixWorld)}))};if(a.shaft){const l=this._cutViaductPier(a,o.y);s(a,0,a.center.clone().sub(o)),r[0].section={point:e.localToWorld(l.center),radius:l.radius*this._scale*1.48,stationary:l.foot},a.spans.forEach((c,d)=>s(c,.24+d*.18,a.center.clone().sub(c.center)))}else{s(a,0,o.sub(a.center));const{path:l,halfWidth:c}=a.deck;r[0].joints=[0,l.length-1].map(d=>({point:e.localToWorld(l[d].clone()),up:l[d].clone().sub(l[d===0?1:d-1]).transformDirection(e.matrixWorld),radius:c*this._scale*1.55,owners:[a.node]}))}return r}_releaseElevator(t,e,o){var d;const{sections:a,climbers:r,cables:s}=this._elevator,n=new z(-e.x,0,-e.z);n.lengthSq()<1e-6&&(n.x=1),n.transformDirection(this._landmarkGroup.matrixWorld);const u=a.splice(t);t===0&&(s.visible=!1);const l=u.map(({node:h},m)=>({node:h,delay:o+m*.2,tilt:n})),c=((d=a.at(-1))==null?void 0:d.node)??this._landmarkGroup.getObjectByName("ElevatorBase");l[0].joints=[{point:this._landmarkGroup.localToWorld(new z(0,u[0].baseY,0)),up:this._upNormal,radius:140*this._scale,owners:[c,u[0].node]}];for(let h=r.length-1;h>=0;h--){const m=r[h],p=u.findLastIndex(f=>m.position.y>=f.baseY);p<0||(r.splice(h,1),l.push({node:m,delay:o+p*.2+.08,tilt:n}))}return l.sort((h,m)=>h.delay-m.delay)}_buildIvoryCatenarySpire(t,e,o){const a=this._createArchMat(e,{poolBounce:.18,microTileOn:1}),r=this._createRibbonMat(e,.78),s=[],n=[{dr:-540,dy:-48,zone:0},{dr:540,dy:-48,zone:0},{dr:500,dy:14,zone:6},{dr:-500,dy:14,zone:6}];s.push(ye(n,.1,48,Math.PI*2,!1,0));const l=ue({height:4200+48,rTop:62,rShaft:108,rBaseFlare:115,flareHeight:420,radialSegs:48,heightSegs:36,flutingCount:24,flutingDepth:7.5,zoneVal:0});l.translate(0,-48,0),s.push(l);for(let f=0;f<4;f++){const v=f/4*Math.PI*2+Math.PI*.25,y=lt({wBot:170,dBot:58,wTop:72,dTop:26,height:1798,bevel:12,tiers:4,setbackRatio:.84,zoneFace:0,zoneBevel:6});y.translate(155,-48,0),y.rotateY(v),s.push(y)}const c=[{y:240,r:235,w:72,h:48,sectors:12,trussMod:4},{y:540,r:185,w:58,h:40,sectors:10,trussMod:3},{y:960,r:148,w:46,h:34,sectors:8,trussMod:4}];for(let f=0;f<c.length;f++){const v=c[f],y=Math.PI*2/v.sectors;for(let S=0;S<v.sectors;S++){const x=S*y+.01,k=y-.02;if(S%v.trussMod===1){const _=Te({radius:v.r,startAngle:x-.01,arcAngle:k+.02,width:v.w*.88,height:v.h*.88,bays:6});_.translate(0,v.y,0),s.push(_)}else{const _=mo({radius:v.r,startAngle:x,arcAngle:k,baseWidth:v.w,baseHeight:v.h,trenchWidth:v.h*.46,trenchDepth:v.w*.36,tierSeed:(e.seedInt^Math.imul(f*31+S+3,2654435761))>>>0,complexity:Math.max(.75,e.complexity)});if(_.translate(0,v.y,0),s.push(_),S%2===0){const M=Xe({finCount:7,finSpan:v.w*1.18,finHeight:v.h*.92,finThick:2.8,spacing:14});M.translate(v.r+v.w*.42,v.y,0),M.rotateY(x+k*.5),s.push(M)}}}}for(let f=0;f<6;f++){const v=f/6*Math.PI*2+.22,y=365,S=480+f%3*85,x=Math.cos(v)*y,k=Math.sin(v)*y,_=mi({width:96,depth:108,height:S,prowSpan:135,skirtDrop:-48});_.rotateY(-v-Math.PI*.5),_.translate(x,0,k),s.push(_);for(const M of[190,380]){const g=M>300?155:205,w=[new z(Math.cos(v)*g,M,Math.sin(v)*g),new z(Math.cos(v)*((g+y)*.5),M-14,Math.sin(v)*((g+y)*.5)),new z(x,M,k)];s.push(js({points3D:w,deckWidth:18,deckDepth:7,parapetHeight:1.15,parapetThick:.45,lengthSegs:20,closed:!1}));const C=ze({length:y-g,width:14,depth:14,bays:8,chordThick:1.6});C.rotateZ(-Math.PI*.5),C.translate(g,M-13,0),C.rotateY(-v),s.push(C)}}this._addMesh(this._trackGeo(ut(s)),a,t);const d=this._trackGeo(lt({wBot:42,dBot:38,wTop:22,dTop:20,height:1,bevel:4.8,tiers:4,setbackRatio:.8,zoneFace:0,zoneBevel:3})),h=96,m=this._addInstanced(d,a,h,t);for(let f=0;f<h;f++){const v=f/h*Math.PI*2*3+o()*.35,y=Math.sqrt(o()),S=165+y*375,x=(1-y*.72)*(180+o()*380)+80,k=.65+o()*1.15;Vo.set(Math.cos(v)*S,-48,Math.sin(v)*S),$a.setFromAxisAngle(Xa,v+o()*.4),mn.set(k,x+48,k*(.75+o()*.5)),hn.compose(Vo,$a,mn),m.setMatrixAt(f,hn)}m.instanceMatrix.needsUpdate=!0;const p=[];for(let f=0;f<52;f++){const v=f/52*Math.PI*2+(o()-.5)*.08,y=720+o()*2100,S=920+o()*360,x=18+o()*95;p.push({start:[Math.cos(v)*98,y,Math.sin(v)*98],end:[Math.cos(v)*S,x,Math.sin(v)*S],sagPower:2.35+o()*.9,halfWidth:4.5+o()*4.5,segs:28})}return this._addMesh(this._trackGeo(er(p)),r,t),this._registerCircleDeck(0,0,495,14),this._registerAnnulusDeck(0,0,155,217,240),a}_buildCliffMonolithSanctuary(t,e,o){const a=this._createArchMat(e,{poolBounce:.45,microTileOn:.5}),r=this._createPoolWaterMat(e,140),s=[],n=lt({wBot:920,dBot:292,wTop:900,dTop:280,height:56,bevel:12,tiers:1,zoneFace:0,zoneBevel:6});n.translate(0,-48,-94),s.push(n);for(let y=0;y<9;y++){const S=(y-4)*102,x=lt({wBot:46,dBot:118,wTop:32,dTop:64,height:273,bevel:6.5,tiers:3,setbackRatio:.9,zoneFace:0,zoneBevel:1});x.translate(S,-265,36),s.push(x)}const u=lt({wBot:256,dBot:80,wTop:252,dTop:76,height:16,bevel:4,tiers:1,zoneFace:6,zoneBevel:1});u.translate(0,-4,6),s.push(u);const l=this._trackGeo(new so(238,62));l.rotateX(-Math.PI*.5),this._addMesh(l,r,t).position.set(0,12.2,6);const d=[[-210,235,-140,180],[195,290,-165,195],[0,355,-230,210],[-95,185,-95,165]];for(const[y,S,x,k]of d){const _=ze({length:k,width:24,depth:22,bays:9,chordThick:2.6});_.rotateZ(Math.PI*.5),_.translate(y+k*.5,S,x),s.push(_);const M=lt({wBot:k+18,dBot:30,wTop:k+14,dTop:28,height:10,bevel:2.5,tiers:1,zoneFace:0,zoneBevel:6});M.translate(y,S+8,x),s.push(M)}for(let y=0;y<6;y++){const S=-340+y*136,x=-150-y%2*85,k=mi({width:78,depth:92,height:360+y%3*65,prowSpan:115,skirtDrop:-48});k.translate(S,0,x),s.push(k)}const h=mo({radius:360,startAngle:Math.PI*1.15,arcAngle:Math.PI*.7,baseWidth:54,baseHeight:38,trenchWidth:16,trenchDepth:20,tierSeed:(e.seedInt^20903)>>>0,complexity:.85});h.translate(0,290,120),s.push(h);const m=Xe({finCount:8,finSpan:95,finHeight:68,finThick:2.8,spacing:16});m.translate(310,220,-140),s.push(m),this._addMesh(this._trackGeo(ut(s)),a,t);const p=this._trackGeo(lt({wBot:46,dBot:42,wTop:34,dTop:30,height:1,bevel:4.8,tiers:3,setbackRatio:.88,zoneFace:0,zoneBevel:1})),f=96,v=this._addInstanced(p,a,f,t);for(let y=0;y<f;y++){const S=y%4,k=(Math.floor(y/4)/23-.5)*860+(o()-.5)*28,_=-65-S*78+(o()-.5)*32,M=Math.exp(-Math.pow(k/340,2)),g=130+S*55+M*240+o()*140,w=.68+o()*.92,C=.72+o()*.88;Vo.set(k,-48,_),$a.setFromAxisAngle(Xa,(o()-.5)*.12),mn.set(w,g+48,C),hn.compose(Vo,$a,mn),v.setMatrixAt(y,hn)}return v.instanceMatrix.needsUpdate=!0,this._registerBoxDeck(0,-94,450,140,8),this._registerBoxDeck(0,-230,105,16,365),a}_buildPlanetaryEngineThruster(t,e,o){const a=this._createArchMat(e,{poolBounce:0,microTileOn:0}),r=[];r.push(Ts({radius:445,height:385,topWidth:92,skirtWidth:240,skirtDrop:-48,radialSegs:64,buttressCount:16})),r.push(Ts({radius:215,height:325,topWidth:64,skirtWidth:150,skirtDrop:-48,radialSegs:48,buttressCount:8}));const s=Te({radius:245,startAngle:0,arcAngle:Math.PI*2,width:68,height:58,bays:32});s.translate(0,365,0),r.push(s);for(let c=0;c<8;c++){const d=c/8*Math.PI*2,h=ze({length:235,width:28,depth:26,bays:8,chordThick:3.4});h.rotateZ(-Math.PI*.5),h.translate(220,325,0),h.rotateY(d),r.push(h)}for(let c=0;c<8;c++){const d=(c+.5)/8*Math.PI*2,h=Xe({finCount:9,finSpan:118,finHeight:88,finThick:2.8,spacing:18});h.translate(486,252,0),h.rotateY(d),r.push(h)}const n=lt({wBot:340,dBot:340,wTop:290,dTop:290,height:95,bevel:42,tiers:2,zoneFace:3,zoneBevel:5});n.translate(0,-48,0),r.push(n),this._addMesh(this._trackGeo(ut(r)),a,t);const u=this._trackGeo(new Ye(165,88,5200,32,1,!0));u.translate(0,2650,0);const l=this._createPlumeMat(e.accentGlowColor,Math.max(.65,e.beamIntensity));return this._addMesh(u,l,t),this._registerAnnulusDeck(0,0,400,492,385),this._registerAnnulusDeck(0,0,185,245,325),a}_buildBlameAbyssalWall(t,e,o){const a=this._createArchMat(e,{poolBounce:0,microTileOn:0}),r=[],s=[-350,0,350];for(let l=0;l<2;l++){const c=l===0?-1:1;for(let h=0;h<s.length;h++){const m=620+(h===1?65:0)+o()*35,p=mi({width:195,depth:235,height:m,prowSpan:235,skirtDrop:-48});p.rotateY(c<0?Math.PI*.5:-Math.PI*.5),p.translate(c*295,0,s[h]),r.push(p);const f=Xe({finCount:8,finSpan:86,finHeight:96,finThick:2.8,spacing:17});c<0&&f.rotateY(Math.PI),f.translate(c*392,345,s[h]),r.push(f)}const d=lt({wBot:135,dBot:1020,wTop:105,dTop:980,height:280,bevel:14,tiers:2,setbackRatio:.9,zoneFace:0,zoneBevel:1});d.translate(c*335,-48,0),r.push(d)}const n=[{y:110,z:-175},{y:110,z:175},{y:260,z:0},{y:430,z:-175},{y:430,z:175}];for(const l of n){const c=ze({length:560,width:34,depth:32,bays:14,chordThick:3.4});c.rotateZ(Math.PI*.5),c.translate(280,l.y,l.z),r.push(c);const d=lt({wBot:540,dBot:42,wTop:530,dTop:40,height:12,bevel:3.5,tiers:1,zoneFace:0,zoneBevel:6});d.translate(0,l.y+12,l.z),r.push(d),this._registerBoxDeck(0,l.z,265,21,l.y+24)}const u=lt({wBot:440,dBot:1080,wTop:410,dTop:1050,height:58,bevel:10,tiers:1,zoneFace:0,zoneBevel:1});return u.translate(0,-48,0),r.push(u),this._registerBoxDeck(0,0,205,525,10),this._addMesh(this._trackGeo(ut(r)),a,t),a}_buildSpaceElevatorAnchor(t,e,o){const a=this._createArchMat(e,{poolBounce:0,microTileOn:0}),r=this._createRibbonMat(e,.72),s=[],n=this._elevator={sections:[],climbers:[]},u=(_,M)=>{const g=this._trackGeo(ut(s)),w=this._addMesh(g,a,t);w.name=_,M!==void 0&&(w.userData.support=!0,n.sections.push({node:w,baseY:M})),s.length=0};s.push(Ts({radius:375,height:235,topWidth:76,skirtWidth:205,skirtDrop:-48,radialSegs:48,buttressCount:12}));const l=lt({wBot:310,dBot:310,wTop:210,dTop:210,height:185,bevel:28,tiers:2,zoneFace:0,zoneBevel:1});l.translate(0,-48,0),s.push(l);const c=ia({width:220,depth:220,height:620});c.translate(0,310,0),s.push(c);for(let _=0;_<6;_++){const M=_/6*Math.PI*2,g=lt({wBot:365,dBot:54,wTop:345,dTop:46,height:82,bevel:8,tiers:1,zoneFace:0,zoneBevel:6});g.translate(195,-48,0),g.rotateY(M),s.push(g);const w=Xe({finCount:8,finSpan:145,finHeight:135,finThick:3.8,spacing:22});w.translate(415,165,0),w.rotateY(M+Math.PI/6),s.push(w)}u("ElevatorBase");const d=[14,30,44];for(let _=0;_<9;_++){const M=540+_*420,g=112+_%2*28,w=mo({radius:g,startAngle:_*.45,arcAngle:Math.PI*1.98,baseWidth:38,baseHeight:38,trenchWidth:16,trenchDepth:15,tierSeed:(e.seedInt^Math.imul(_+3,2654435761))>>>0,complexity:.82});if(w.translate(0,M,0),s.push(w),_%2===1)for(const C of[-1,1]){const P=Xe({finCount:6,finSpan:95,finHeight:54,finThick:3.4,spacing:15});C<0&&P.rotateY(Math.PI),P.translate(C*(g+18),M,0),s.push(P)}if(_%3===2){const C=Math.floor(_/3),P=d[C-1]??0,b=d[C]-P,A=ze({length:4060*b/44,width:74,depth:74,bays:b,chordThick:6.2}),T=240+4060*P/44;A.translate(0,T,0),s.push(A),u(`ElevatorTether${C}`,T)}}const h=4240,m=540,p=8,f=Math.PI*2/p;for(let _=0;_<p;_++){const M=_*f+.01,g=f-.02;if(_===2||_===6){const w=Te({radius:m,startAngle:M-.01,arcAngle:g+.02,width:115,height:82,bays:8});w.translate(0,h,0),s.push(w)}else{const w=mo({radius:m,startAngle:M,arcAngle:g,baseWidth:128,baseHeight:92,trenchWidth:42,trenchDepth:46,tierSeed:(e.seedInt^Math.imul(_+19,2246822519))>>>0,complexity:.88});w.translate(0,h,0),s.push(w);const C=As({trenchSpan:48,depth:44,beamThick:8.5}),P=M+g*.5;C.translate(m+48,h,0),C.rotateY(-P),s.push(C)}}for(let _=0;_<4;_++){const M=_/4*Math.PI*2,g=ze({length:m-60,width:34,depth:34,bays:10,chordThick:3.6});g.rotateZ(-Math.PI*.5),g.translate(0,h,0),g.rotateY(M),s.push(g);const w=Xe({finCount:8,finSpan:210,finHeight:115,finThick:4.5,spacing:26});w.translate(m+68,h,0),w.rotateY(M+Math.PI*.25),s.push(w);const C=as(145,310,12);C.rotateX(-.34),C.translate(0,0,m+175),C.rotateY(M+Math.PI*.25),C.translate(0,h+28,0),s.push(C)}const v=ia({width:195,depth:225,height:620});v.translate(0,h,0),s.push(v),u("ElevatorCounterweight",h);const y=[],S=Te({radius:42,startAngle:0,arcAngle:Math.PI*2,width:24,height:36,bays:12});y.push(S);for(const _ of[0,Math.PI*.5,Math.PI,Math.PI*1.5]){const M=lt({wBot:26,dBot:34,wTop:18,dTop:26,height:46,bevel:4,tiers:2,zoneFace:0,zoneBevel:3});M.translate(44,-23,0),M.rotateY(_),y.push(M)}const x=this._trackGeo(ut(y));for(let _=0;_<2;_++){const M=this._addMesh(x,a,t);M.name=`ElevatorClimber${_}`,M.position.y=2295,M.userData.support=!0,M.userData.phase=_*Math.PI,n.climbers.push(M)}this._animables.push(_=>{if(!(n.sections.length<d.length))for(const M of n.climbers)M.position.y=2295+Math.sin(_*.045+M.userData.phase)*1675});const k=[];for(let _=0;_<12;_++){const M=_/12*Math.PI*2;k.push({start:[Math.cos(M)*58,560+_%2*320,Math.sin(M)*58],end:[Math.cos(M)*690,12,Math.sin(M)*690],sagPower:2.1,halfWidth:3.4,segs:24})}return n.cables=this._addMesh(this._trackGeo(er(k)),r,t),this._registerAnnulusDeck(0,0,338,412,235),this._registerCircleDeck(0,0,145,34),a}_buildAncientStargateRuin(t,e,o){const a=this._createArchMat(e,{poolBounce:.72,microTileOn:.4}),r=this._createPoolWaterMat(e,380),s=[];s.push(Ts({radius:415,height:118,topWidth:68,skirtWidth:168,skirtDrop:-48,radialSegs:64,buttressCount:16}));const n=this._trackGeo(new Ca(382,72));n.rotateX(-Math.PI*.5),this._addMesh(n,r,t).position.set(0,8.5,0);const l=[{dr:-165,dy:-48,zone:0},{dr:165,dy:-48,zone:0},{dr:145,dy:28,zone:6},{dr:-145,dy:28,zone:6}];s.push(ye(l,.1,48,Math.PI*2,!1,0));for(let m=0;m<4;m++){const p=m/4*Math.PI*2,f=Math.cos(p),v=Math.sin(p),y=[new z(f*132,26,v*132),new z(f*215,34,v*215),new z(f*310,34,v*310),new z(f*395,26,v*395)];s.push(js({points3D:y,deckWidth:32,deckDepth:11,parapetHeight:1.15,parapetThick:.45,lengthSegs:36,closed:!1}))}for(let m=0;m<16;m++){const p=(m+.5)/16*Math.PI*2,f=ue({height:293,rTop:4.5,rShaft:10.5,rBaseFlare:14,flareHeight:52,radialSegs:20,heightSegs:16,flutingCount:10,flutingDepth:1,zoneVal:m%2===0?6:0});f.translate(Math.cos(p)*415,-48,Math.sin(p)*415),s.push(f)}const c=195,d=[{start:-.35,arc:Math.PI*.72},{start:Math.PI*.44,arc:Math.PI*.68},{start:Math.PI*1.18,arc:Math.PI*.66}];for(let m=0;m<d.length;m++){const p=d[m],f=mo({radius:c,startAngle:p.start,arcAngle:p.arc,baseWidth:46,baseHeight:34,trenchWidth:15,trenchDepth:16,tierSeed:(e.seedInt^(m+17)*97)>>>0,complexity:Math.max(.5,e.complexity)});f.rotateX(Math.PI*.5),f.translate(0,228,0),s.push(f)}const h=Te({radius:c*.78,startAngle:0,arcAngle:Math.PI*2,width:18,height:18,bays:32});return h.rotateX(Math.PI*.5),h.translate(0,228,0),s.push(h),this._registerCircleDeck(0,0,145,28),this._registerAnnulusDeck(0,0,380,450,118),this._addMesh(this._trackGeo(ut(s)),a,t),a}_buildCrashedONeillWreck(t,e,o){const a=this._createArchMat(e,{poolBounce:0,microTileOn:0}),r=[],s=180,n=new Dt().makeTranslation(0,62,0).multiply(new Dt().makeRotationFromEuler(new po(.24,.12,.14))),u=[-540,-340,-140,280,470];for(let m=0;m<u.length;m++){const p=u[m],f=175,v=m===2?Math.PI*1.15:Math.PI*1.65,y=m===2?-Math.PI*.15:-Math.PI*.35,S=mo({radius:s,startAngle:y,arcAngle:v,baseWidth:38,baseHeight:f,trenchWidth:f*.32,trenchDepth:16,tierSeed:(e.seedInt^Math.imul(m+1,2654435761))>>>0,complexity:.72});S.rotateX(Math.PI*.5),S.translate(0,0,p),S.applyMatrix4(n),r.push(S)}const l=[-35,45,125,205];for(const m of l){const p=Te({radius:s*.94,startAngle:-Math.PI*.25,arcAngle:Math.PI*1.5,width:32,height:44,bays:20});p.rotateX(Math.PI*.5),p.translate(0,0,m),p.applyMatrix4(n),r.push(p)}for(const[m,p]of[[-s*.72,45],[s*.72,45],[0,s*.88]]){const f=ze({length:1220,width:24,depth:24,bays:24,chordThick:2.8});f.rotateX(Math.PI*.5),f.translate(m,p,-610),f.applyMatrix4(n),r.push(f)}const c=lt({wBot:420,dBot:1180,wTop:310,dTop:1080,height:112,bevel:44,tiers:2,zoneFace:0,zoneBevel:2});c.translate(0,-95,-40),r.push(c);const d=[[-285,14,-180,.32,.55,-.42],[295,22,160,-.26,-.48,.36],[-240,18,340,.44,1.12,-.28]];for(const[m,p,f,v,y,S]of d){const x=as(145,290,8);x.rotateX(v),x.rotateY(y),x.rotateZ(S),x.translate(m,p,f),r.push(x)}for(const[m,p,f,v]of[[-240,12,-420,.5],[260,18,-110,-.8]]){const y=Xe({finCount:8,finSpan:135,finHeight:95,finThick:3.6,spacing:22});y.rotateZ(.28),y.rotateY(v),y.translate(m,p,f),r.push(y)}for(let m=0;m<10;m++){const p=$c({width:75+o()*65,length:110+o()*90,thickness:12,bendAngle:.25+o()*.35}),f=m%2===0?-1:1;p.rotateX((o()-.5)*.8),p.rotateY(o()*Math.PI*2),p.rotateZ(f*(.35+o()*.4)),p.translate(f*(230+o()*190),-12+o()*35,(o()-.5)*960),r.push(p)}const h=lt({wBot:110,dBot:110,wTop:96,dTop:96,height:64,bevel:12,tiers:1,zoneFace:1,zoneBevel:6});return h.translate(235,-48,360),r.push(h),this._registerBoxDeck(235,360,48,48,16),this._registerBoxDeck(0,-140,130,320,220),this._addMesh(this._trackGeo(ut(r)),a,t),a}update(t,e,o=null,a=1,r=null){const s=(t%3600+3600)%3600,n=1/Math.PI,u=!!r;u&&(r.sunColor&&$l.copy(r.sunColor).multiplyScalar((r.sunIntensity??3.2)*n),r.skyColor&&Xl.copy(r.skyColor).multiplyScalar((r.hemiIntensity??.9)*n),r.groundColor&&Ql.copy(r.groundColor).multiplyScalar((r.hemiIntensity??.9)*n));const l=o||(u?r.skyColor:null);for(let c=0;c<this._materials.length;c++){const d=this._materials[c].uniforms;d&&(d.uTime&&(d.uTime.value=s),d.uSunDir&&e&&d.uSunDir.value.copy(e),d.uFogColor&&o&&d.uFogColor.value.copy(o),d.uSkyTint&&l&&d.uSkyTint.value.copy(l),d.uHaze&&(d.uHaze.value=a),u&&(d.uSunColor&&r.sunColor&&d.uSunColor.value.copy($l),d.uSkyColor&&r.skyColor&&d.uSkyColor.value.copy(Xl),d.uGroundColor&&r.groundColor&&d.uGroundColor.value.copy(Ql)))}for(let c=0;c<this._animables.length;c++)this._animables[c](s)}markDeckFailure(t,e){var r;if(!this._landmarkGroup||!this._decks.length||!(e>0))return[];const o=this._landmarkGroup.worldToLocal(t.clone()),a=(e/this._scale)**2;return this._deckFailures.push({center:o,radiusSq:a}),(r=this._elevator)!=null&&r.sections.length&&o.y<=620&&o.x**2+o.z**2<a?this._releaseElevator(0,o,.16):[]}_deckHeightAt(t,e,o){const a=this._sampleDeck(t,e,o);if(a===null||t.shape==="viaduct")return a;for(const{center:r,radiusSq:s}of this._deckFailures)if(a>=r.y-.5&&(e-r.x)**2+(o-r.z)**2<s)return null;return a}_sampleDeck(t,e,o){if(t.shape==="viaduct"){const{min:a,max:r}=t.bounds;if(e<a.x||e>r.x||o<a.z||o>r.z)return null;let s=t.halfWidth**2,n=null;for(let u=1;u<t.path.length;u++){const l=t.path[u-1],c=t.path[u],d=c.x-l.x,h=c.z-l.z,m=e-l.x,p=o-l.z,f=(m*d+p*h)/(d*d+h*h);if(u===1&&f<0||u===t.path.length-1&&f>1)continue;const v=$.clamp(f,0,1),y=(m-d*v)**2+(p-h*v)**2;y<=s&&(s=y,n=$.lerp(l.y,c.y,v))}return n}if(t.shape==="circle"){const a=e-t.cx,r=o-t.cz;return a*a+r*r<=t.r*t.r?t.localY:null}if(t.shape==="annulus"){const a=e-t.cx,r=o-t.cz,s=a*a+r*r;return s>=t.rIn*t.rIn&&s<=t.rOut*t.rOut?t.localY:null}return Math.abs(e-t.cx)<=t.hx&&Math.abs(o-t.cz)<=t.hz?t.localY:null}getWalkableDeckRadius(t,e=1/0){if(!t||this._decks.length===0)return null;Vo.copy(t).sub(this._anchorPos).applyQuaternion(this._invRootQuat);const o=1/this._scale,a=Vo.x*o,r=Vo.y*o,s=Vo.z*o;if(a*a+s*s>1500*1500)return null;const n=Number.isFinite(e)?this._isRingworld?r:(e-this._baseRadius)*o:1/0;let u=null;for(let l=0;l<this._decks.length;l++){const c=this._deckHeightAt(this._decks[l],a,s);c!==null&&c<=n+2.5&&(u===null||c>u)&&(u=c)}return u===null?null:this._isSphericalAnchor?this._isRingworld?this._baseRadius+u*this._scale:(Vo.set(a*this._scale,u*this._scale,s*this._scale).applyQuaternion(this._rootQuat).add(this._anchorPos),Vo.length()):this._baseGroundY+u*this._scale}getWalkableDeckHeight(t,e,o=1/0){if(this._decks.length===0)return null;const a=t-this._anchorX,r=e-this._anchorZ,s=Math.cos(-this._yaw),n=Math.sin(-this._yaw),u=1/this._scale,l=(a*s+r*n)*u,c=(-a*n+r*s)*u;let d=null;for(let h=0;h<this._decks.length;h++){const m=this._deckHeightAt(this._decks[h],l,c);if(m===null)continue;const p=this._baseGroundY+m*this._scale;p<=o+2&&(d===null||p>d)&&(d=p)}return d}dispose(){for(this.group.traverse(t=>{t.isInstancedMesh&&t.dispose()});this.group.children.length>0;)this.group.remove(this.group.children[0]);for(const t of this._geometries)t.dispose();for(const t of this._materials)t.dispose();this._geometries.length=0,this._materials.length=0,this._animables.length=0,this._decks.length=0,this._deckFailures.length=0,this._supports.length=0,this._supportBatch=null,this._elevator=null,this._landmarkGroup=null}}const Da=[{id:"cyan",nameZh:"太虚冰青",coreHex:15532031,midHex:3994367,edgeHex:745215},{id:"crimson",nameZh:"赤霄流火",coreHex:16773846,midHex:16734762,edgeHex:12060749},{id:"violet",nameZh:"紫薇量子",coreHex:16182015,midHex:11885567,edgeHex:4724479},{id:"gold",nameZh:"太极流金",coreHex:16777195,midHex:16764995,edgeHex:16741120}],Qa=[{key:"WingBinder_L_Upper",side:1,tier:"Upper",seed:0,rootOffset:[.68,0,-.03],span:[3.25,.18,-.85],halfWidth:.52},{key:"WingBinder_L_Mid",side:1,tier:"Mid",seed:1.4,rootOffset:[.56,0,-.03],span:[3.55,0,-.95],halfWidth:.58},{key:"WingBinder_L_Lower",side:1,tier:"Lower",seed:2.8,rootOffset:[.42,0,-.02],span:[2.85,-.16,-.78],halfWidth:.44},{key:"WingBinder_R_Upper",side:-1,tier:"Upper",seed:.7,rootOffset:[-.68,0,-.03],span:[-3.25,.18,-.85],halfWidth:.52},{key:"WingBinder_R_Mid",side:-1,tier:"Mid",seed:2.1,rootOffset:[-.56,0,-.03],span:[-3.55,0,-.95],halfWidth:.58},{key:"WingBinder_R_Lower",side:-1,tier:"Lower",seed:3.5,rootOffset:[-.42,0,-.02],span:[-2.85,-.16,-.78],halfWidth:.44}],yi=360,pp=`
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
    rel.y *= widthScale;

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
`,fp=`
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

    float rootFade = smoothstep(0.03, 0.16, u);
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
`,vp=`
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
`,gp=`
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
    float energy = (outerOct * 1.2 + innerOct * 1.0 + coreRing * 0.95 + spokes * 0.85 + ticks * 0.75 + haloFade * 0.3) * centerHole * 0.48;

    vec3 col = mix(uEdgeColor, uMidColor, clamp(outerOct + innerOct + spokes, 0.0, 1.0));
    col = mix(col, uCoreColor, clamp(coreRing * 0.85, 0.0, 1.0));

    float pulse = 0.88 + 0.12 * sin(uTime * (4.2 + expand * 8.5));
    float alpha = clamp(energy * uDeploy * pulse * (0.88 + 0.45 * expand), 0.0, 1.0);
    float intensity = 2.1 + 1.2 * expand;
    gl_FragColor = vec4(col * intensity, alpha);
  }
`,yp=`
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
`,bp=`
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
`;function xp(i){const n=new Float32Array(2079),u=new Float32Array(693*2),l=new Float32Array(693),c=[],[d,h,m]=i.rootOffset,[p,f,v]=i.span,y=k=>{const _=d+p*Math.pow(k,.92),M=h+f*Math.pow(k,1.85),g=m+v*Math.pow(k,1.75);return[_,M,g]};let S=0;for(let k=0;k<3;k++){const _=S,M=k===0?1:k===1?.46:.24;for(let g=0;g<=32;g++){const w=g/32,[C,P,b]=y(w),A=Math.min(1,w+.02),T=Math.max(0,w-.02),[F,L,D]=y(A),[E,R,O]=y(T);let W=F-E,G=L-R,N=D-O;const Z=Math.hypot(W,G,N)||1;W/=Z,G/=Z,N/=Z;let U,B,V;k===0||k===2?(U=G*1-N*.22,B=N*0-W*1,V=W*.22-G*0):(U=G*.35-N*.92,B=N*.15-W*.35,V=W*.92-G*.15);const H=Math.hypot(U,B,V)||1;U/=H,B/=H,V/=H;const q=(.24+.76*Math.sin(Math.min(1,w*1.75)*Math.PI*.5))*Math.pow(Math.max(.015,1-w),.7),j=i.halfWidth*M*q;for(let K=0;K<=6;K++){const at=K/6,Q=at*2-1,et=-.1*(1-Q*Q)*(1-w*.45),nt=S*3;n[nt]=C+U*Q*j,n[nt+1]=P+B*Q*j,n[nt+2]=b+V*Q*j+et;const dt=S*2;u[dt]=w,u[dt+1]=at,l[S]=k,S++}}for(let g=0;g<32;g++)for(let w=0;w<6;w++){const C=_+g*7+w,P=_+(g+1)*7+w,b=_+(g+1)*7+(w+1),A=_+g*7+(w+1);c.push(C,P,A,P,b,A)}}const x=new te;return x.setAttribute("position",new Tt(n,3)),x.setAttribute("uv",new Tt(u,2)),x.setAttribute("aRibbonType",new Tt(l,1)),x.setIndex(c),x.computeVertexNormals(),x}class wp{constructor(){this.paletteIdx=0,this.wingpackRoot=null,this.binderNodesMap=null,this.plumes=[],this.haloMesh=null,this.particlePoints=null,this._streamPhase=0,this._coreColor=new ot(Da[0].coreHex),this._midColor=new ot(Da[0].midHex),this._edgeColor=new ot(Da[0].edgeHex),this._tmpOrigin=new z,this._tmpDir=new z,this._disposables=[]}attachToWingpack(t,e={}){if(this.dispose(),this.wingpackRoot=t||null,this.binderNodesMap=e||{},!this.wingpackRoot)return;for(const m of Qa){const p=this.binderNodesMap[m.key]||this.wingpackRoot,f=xp(m),v={uTime:{value:0},uDeploy:{value:1},uWarp:{value:0},uSpeed:{value:0},uBoost:{value:0},uTierSeed:{value:m.seed},uRootOffset:{value:new z(...m.rootOffset)},uCoreColor:{value:this._coreColor.clone()},uMidColor:{value:this._midColor.clone()},uEdgeColor:{value:this._edgeColor.clone()}},y=new It({uniforms:v,vertexShader:pp,fragmentShader:fp,transparent:!0,blending:Et,depthWrite:!1,side:Rt,toneMapped:!1}),S=new xt(f,y);S.name=`WingPlume_${m.key}`,S.frustumCulled=!1,S.renderOrder=12,S.layers.set(1),p.add(S),this.plumes.push({cfg:m,mesh:S,mat:y,uniforms:v}),this._disposables.push(f,y)}const o=new so(1.38,1.38),a={uTime:{value:0},uDeploy:{value:1},uWarp:{value:0},uBoost:{value:0},uCoreColor:{value:this._coreColor.clone()},uMidColor:{value:this._midColor.clone()},uEdgeColor:{value:this._edgeColor.clone()}},r=new It({uniforms:a,vertexShader:vp,fragmentShader:gp,transparent:!0,blending:Et,depthWrite:!1,side:Rt,toneMapped:!1});this.haloMesh=new xt(o,r),this.haloMesh.name="WingPack_ReactorHalo",this.haloMesh.position.set(0,.04,-.14),this.haloMesh.frustumCulled=!1,this.haloMesh.renderOrder=11,this.haloMesh.layers.set(1),this.wingpackRoot.add(this.haloMesh),this._disposables.push(o,r);const s=new Float32Array(yi*3),n=new Float32Array(yi*4);for(let m=0;m<yi;m++){const p=m%Qa.length,f=m*.61803398875%1,v=Math.sin(m*12.9898)*.9,y=.68+.88*(Math.sin(m*78.233)*.5+.5);n[m*4]=p,n[m*4+1]=f,n[m*4+2]=v,n[m*4+3]=y}const u=new te;u.setAttribute("position",new Tt(s,3)),u.setAttribute("aSeed",new Tt(n,4)),u.boundingSphere=new fs(new z(0,0,-2),14);const l=Qa.map(m=>{const p=this.binderNodesMap[m.key],f=p?p.position.x:0,v=p?p.position.y:0,y=p?p.position.z:0;return new z(f+m.rootOffset[0],v+m.rootOffset[1],y+m.rootOffset[2])}),c=Qa.map(m=>new z(m.span[0],m.span[1],m.span[2])),d={uTime:{value:0},uStreamPhase:{value:0},uDeploy:{value:1},uWarp:{value:0},uBoost:{value:0},uOrigins:{value:l},uDirs:{value:c},uCoreColor:{value:this._coreColor.clone()},uMidColor:{value:this._midColor.clone()},uEdgeColor:{value:this._edgeColor.clone()}},h=new It({uniforms:d,vertexShader:yp,fragmentShader:bp,transparent:!0,blending:Et,depthWrite:!1,toneMapped:!1});this.particlePoints=new Ds(u,h),this.particlePoints.name="WingPack_LightParticles",this.particlePoints.frustumCulled=!1,this.particlePoints.renderOrder=13,this.particlePoints.layers.set(1),this.wingpackRoot.add(this.particlePoints),this._disposables.push(u,h),this.setPalette(this.paletteIdx)}setPalette(t){const e=Da.length,o=(Math.floor(t)%e+e)%e;this.paletteIdx=o;const a=Da[o];this._coreColor.setHex(a.coreHex),this._midColor.setHex(a.midHex),this._edgeColor.setHex(a.edgeHex);const r=s=>{s&&(s.uCoreColor.value.copy(this._coreColor),s.uMidColor.value.copy(this._midColor),s.uEdgeColor.value.copy(this._edgeColor))};for(const s of this.plumes)r(s.uniforms);return this.haloMesh&&r(this.haloMesh.material.uniforms),this.particlePoints&&r(this.particlePoints.material.uniforms),a}getPalette(){return Da[this.paletteIdx]}update(t,e,o=1,a=0,r=0,s=0){var f,v,y;const n=Math.max(0,Math.min(.1,Number(t)||0)),u=Number.isFinite(e)?e:0,l=$.clamp(Number(o)||0,0,1),c=$.clamp(Number(a)||0,0,1),d=$.clamp(Number(r)||0,0,2),h=$.clamp(Number(s)||0,0,1),m=Math.max(c,h);this._streamPhase+=n*(.45+.85*Math.min(d,1.5)+2.55*m);const p=l>.005;for(const S of this.plumes)S.mesh.visible=p,S.mesh.scale.set(1,1,1),S.uniforms.uTime.value=u,S.uniforms.uDeploy.value=l,S.uniforms.uWarp.value=c,S.uniforms.uSpeed.value=d,S.uniforms.uBoost.value=h;if(this.haloMesh){this.haloMesh.visible=p;const S=this.haloMesh.material.uniforms;S.uTime.value=u,S.uDeploy.value=l,S.uWarp.value=c,S.uBoost.value=h}if(this.particlePoints){this.particlePoints.visible=p;const S=this.particlePoints.material.uniforms;if(S.uTime.value=u,S.uStreamPhase.value=this._streamPhase,S.uDeploy.value=l,S.uWarp.value=c,S.uBoost.value=h,p&&((f=S.uOrigins)!=null&&f.value)&&((v=S.uDirs)!=null&&v.value))for(let x=0;x<Qa.length;x++){const k=Qa[x],_=(y=this.binderNodesMap)==null?void 0:y[k.key];_&&(this._tmpOrigin.set(k.rootOffset[0],k.rootOffset[1],k.rootOffset[2]).applyQuaternion(_.quaternion).add(_.position),S.uOrigins.value[x].copy(this._tmpOrigin),this._tmpDir.set(k.span[0],k.span[1],k.span[2]).applyQuaternion(_.quaternion),S.uDirs.value[x].copy(this._tmpDir))}}}dispose(){var t;for(const e of this.plumes)e.mesh&&e.mesh.parent&&e.mesh.parent.remove(e.mesh);this.plumes.length=0,this.haloMesh&&(this.haloMesh.parent&&this.haloMesh.parent.remove(this.haloMesh),this.haloMesh=null),this.particlePoints&&(this.particlePoints.parent&&this.particlePoints.parent.remove(this.particlePoints),this.particlePoints=null);for(const e of this._disposables)(t=e==null?void 0:e.dispose)==null||t.call(e);this._disposables.length=0,this.wingpackRoot=null,this.binderNodesMap=null}}const kr=[{clip:"Skill_Yougui_Slash",release:.3645},{clip:"SwordCastThrust",release:.533,takes:[["Skill_Qiyao_Dash",[[0,0],[.24,.13],[.42,.18],[.533,.28],[.62,.42],[.76,.66],[1.04,.98]]]]},{clip:"SwordCastReversal",release:.8,takes:[["Attack2",[[0,.1],[.34,.36],[.51,.46],[.705,.5],[.8,.57],[.89,.66],[1.3,.99]]]]},{clip:"SwordCastGuard",release:1.1,takes:[["Skill_Bahuang_Guard",[[0,0],[.43,.23],[.82,.31],[.949,.34],[1.1,.47],[1.21,.59],[1.65,.98]]]]},{clip:"SwordCastCleave",release:1.6,takes:[["Skill_Jiuxuan_Chant",[[0,0],[.52,.29],[1.18,.64],[1.42,.91]]],["Attack2",[[1.6,.39],[1.7,.463],[1.89,.49]]],["Skill_Yougui_Slash",[[2.09,.72],[2.36,.98]]]]}];function Kl(i){return kr.some(t=>t.clip===i)}function _p(i,t){var o;const e=[];for(const a of kr){if(!a.takes||a.takes.some(([u])=>!t[u]))continue;const r=new Map,s=a.takes.map(([u,l])=>{const c=t[u].getClip(),d=new Map(c.tracks.map(h=>[h.name,h]));for(const h of c.tracks)r.set(h.name,h);return{tracks:d,knots:l,duration:c.duration}}),n=[];for(const[u,l]of r){const{nodeName:c,propertyName:d}=tu.parseTrackName(u),h=(o=i.getObjectByName(c))==null?void 0:o[d],m=[],p=[];for(const{tracks:f,knots:v,duration:y}of s){const S=f.get(u);if(!S){h!=null&&h.toArray&&(m.push(v[0][0],v.at(-1)[0]),p.push(...h.toArray(),...h.toArray()));continue}const x=S.createInterpolant();for(let k=0;k<v.length;k++){const[_,M]=v[k],g=M*y;if(k){const[w,C]=v[k-1],P=C*y;for(const b of S.times)b<=P+1e-6||b>=g-1e-6||(m.push($.mapLinear(b,P,g,w,_)),p.push(...x.evaluate(b)))}m.push(_),p.push(...x.evaluate(g))}}n.push(new l.constructor(u,m,p))}e.push(new eu(a.clip,-1,n))}return e}function u0(){const i=new Ia({name:"Mat_CyberObsidian",color:1449259,metalness:.42,roughness:.28}),t=new Ia({name:"Mat_CyberTitanium",color:8097190,metalness:.45,roughness:.24}),e=new Ia({name:"Mat_AncientBronze",color:13144894,metalness:.45,roughness:.28}),o=new Ia({name:"Mat_CyberJadeCore",color:12515839,emissive:new ot(2943231),emissiveIntensity:3.1,metalness:.08,roughness:.14}),a=new hr({name:"Mat_BladePlasmaHalo",color:3994367,transparent:!0,opacity:.34,blending:Et,depthWrite:!1,side:Rt,toneMapped:!1});return{obsidian:i,titanium:t,bronze:e,jadeCore:o,bladeHalo:a}}function In(i){const t=[],e=[],o=i.length;for(let l=0;l<o;l++){const c=i[l],d=c.halfW,h=d*.56,m=[[0,c.topY,c.z],[h,c.edgeY+.014,c.z],[d,c.edgeY,c.z],[h,c.botY*.72,c.z],[0,c.botY,c.z],[-h,c.botY*.72,c.z],[-d,c.edgeY,c.z],[-h,c.edgeY+.014,c.z]];for(const p of m)t.push(p[0],p[1],p[2])}for(let l=0;l<o-1;l++){const c=l*8,d=(l+1)*8;for(let h=0;h<8;h++){const m=(h+1)%8;e.push(c+h,d+h,d+m),e.push(c+h,d+m,c+m)}}const a=t.length/3,r=i[0];t.push(0,(r.topY+r.botY)*.5,r.z);const s=t.length/3,n=i[o-1];t.push(0,(n.topY+n.botY)*.5,n.z);for(let l=0;l<8;l++){const c=(l+1)%8;e.push(a,l,c);const d=(o-1)*8;e.push(s,d+c,d+l)}const u=new te;return u.setAttribute("position",new Yt(t,3)),u.setIndex(e),u.computeVertexNormals(),u}function pn(i,t,e){const o=[],a=[],r=i.length;for(let u=0;u<r;u++){const l=i[u],c=Array.isArray(t)?t[u]:t,d=Array.isArray(e)?e[u]:e;o.push(l[0]-c,l[1]+d,l[2],l[0]+c,l[1]+d,l[2],l[0]+c,l[1]-d,l[2],l[0]-c,l[1]-d,l[2])}for(let u=0;u<r-1;u++){const l=u*4,c=(u+1)*4;for(let d=0;d<4;d++){const h=(d+1)%4;a.push(l+d,c+d,c+h),a.push(l+d,c+h,l+h)}}a.push(0,3,2,0,2,1);const s=(r-1)*4;a.push(s,s+1,s+3,s+1,s+2,s+3);const n=new te;return n.setAttribute("position",new Yt(o,3)),n.setIndex(a),n.computeVertexNormals(),n}function Mp(){const i=u0(),t=new Ct;t.name="Cyber_Yijian_FlyingLightSword";const e=In([{z:-.66,halfW:.21,topY:.018,botY:-.088,edgeY:-.022},{z:.05,halfW:.22,topY:.02,botY:-.092,edgeY:-.022},{z:.95,halfW:.19,topY:.017,botY:-.082,edgeY:-.02},{z:1.62,halfW:.13,topY:.012,botY:-.06,edgeY:-.016},{z:2.02,halfW:.045,topY:.004,botY:-.028,edgeY:-.01}]),o=new xt(e,i.obsidian);o.name="LightSword_ObsidianCore",t.add(o);const a=In([{z:-.68,halfW:.295,topY:.008,botY:-.056,edgeY:-.018},{z:.1,halfW:.305,topY:.01,botY:-.06,edgeY:-.018},{z:1.05,halfW:.265,topY:.008,botY:-.052,edgeY:-.016},{z:1.75,halfW:.185,topY:.004,botY:-.038,edgeY:-.012},{z:2.16,halfW:.078,topY:-.002,botY:-.022,edgeY:-.01},{z:2.34,halfW:.006,topY:-.008,botY:-.012,edgeY:-.01}]),r=new xt(a,i.titanium);r.name="LightSword_TitaniumBevel",t.add(r);const s=C=>[[C*.3,-.018,-.66],[C*.312,-.018,.1],[C*.272,-.016,1.05],[C*.192,-.013,1.75],[C*.084,-.01,2.16],[0,-.01,2.36]],n=[.022,.022,.02,.018,.014,.008],u=[.014,.014,.013,.011,.009,.006];for(const C of[-1,1]){const P=pn(s(C),n,u),b=new xt(P,i.jadeCore);b.name=C<0?"LightSword_PlasmaEdge_R":"LightSword_PlasmaEdge_L",t.add(b);const A=pn(s(C),n.map(F=>F*2.2),u.map(F=>F*1.9)),T=new xt(A,i.bladeHalo);T.renderOrder=8,t.add(T)}const l=new Ma(.044,.014,2.74),c=new xt(l,i.jadeCore);c.position.set(0,.022,.72),t.add(c);const d=new xt(l.clone(),i.jadeCore);d.scale.set(.8,1,.96),d.position.set(0,-.092,.68),t.add(d);const h=new To(.16,.195,24);h.rotateX(-Math.PI/2);const m=new xt(h,i.jadeCore);m.position.set(0,.023,-.05),t.add(m);const p=new Ma(.46,.088,.24),f=new xt(p,i.obsidian);f.position.set(0,-.025,-.78),t.add(f);const v=new ls(.068,0),y=new xt(v,i.jadeCore);y.scale.set(1.3,.55,1.5),y.position.set(0,.016,-.78),t.add(y);for(const C of[-1,1]){const P=[[C*.18,-.022,-.82],[C*.48,-.016,-.75],[C*.72,-.008,-.58]],b=new xt(pn(P,[.06,.048,.018],[.034,.026,.012]),i.bronze);t.add(b);const A=new xt(pn([[C*.22,-.022,-.74],[C*.52,-.014,-.68],[C*.76,-.005,-.51]],[.024,.02,.008],[.016,.013,.006]),i.jadeCore);t.add(A)}const S=new Ye(.056,.064,.56,8);S.rotateX(Math.PI/2);const x=new xt(S,i.obsidian);x.position.set(0,-.032,-1.16),t.add(x);for(const C of[-.98,-1.12,-1.26]){const P=new Ye(.072,.072,.032,8);P.rotateX(Math.PI/2);const b=new xt(P,i.bronze);b.position.set(0,-.032,C),t.add(b)}const k=new ls(.115,0),_=new xt(k,i.bronze);_.scale.set(1.15,.65,1.35),_.position.set(0,-.032,-1.46),t.add(_);const M=new xt(new ls(.058,0),i.jadeCore);M.scale.set(1,.5,1.4),M.position.set(0,-.016,-1.49),t.add(M);const g=new Ye(.058,.082,.34,8);g.rotateX(Math.PI/2);const w=new Ye(.044,.044,.03,12);w.rotateX(Math.PI/2);for(const C of[-.155,.155]){const P=new xt(g,i.titanium);P.position.set(C,-.065,-1.18),t.add(P);const b=new xt(w,i.jadeCore);b.position.set(C,-.065,-1.35),t.add(b)}return t}function Jl({name:i,side:t,length:e,width:o,thickness:a,sweepBack:r,pivot:s,mats:n,parent:u}){const l=new Ct;l.name=i,l.position.set(s[0],s[1],s[2]),u.add(l);const c=new Ct;c.name=`${i}_AlignedSpan`;const d=new z(t,0,0),h=new z(t*e,0,-r).normalize();c.quaternion.setFromUnitVectors(d,h),l.add(c);const m=Math.hypot(e,r),p=new xt(new Ye(o*.36,o*.36,a*1.6,8),n.bronze);p.rotation.x=Math.PI/2,c.add(p);const f=[[0,0,0],[t*m*.22,0,0],[t*m*.62,0,0],[t*m*.88,0,0],[t*m,0,0]],v=[o*.32,o*.48,o*.42,o*.22,o*.025],y=[a*.62,a*.54,a*.44,a*.26,a*.07],S=f.map((b,A)=>({z:Math.abs(b[0]),halfW:y[A],topY:v[A],botY:-v[A]*.88,edgeY:0})),x=In(S);x.rotateY(t>0?Math.PI/2:-Math.PI/2);const k=new xt(x,n.obsidian);k.name=`${i}_Armor`,c.add(k);const _=new Ma(m*.62,o*.13,a*.9),M=new xt(_,n.titanium);M.position.set(t*m*.36,o*.34,0),M.rotation.z=t*-.05,c.add(M);const g=new Ma(m*.14,o*.68,a*1.4),w=new xt(g,n.bronze);w.position.set(t*m*.07,0,0),c.add(w);const C=new Ma(m*.78,o*.16,a*1.08),P=new xt(C,n.jadeCore);return P.name=`${i}_Core`,P.position.set(t*m*.46,0,0),c.add(P),l}function Sp(){const i=u0(),t=new Ct;t.name="WingPack_Root";const e=new Ct;e.name="WingPod_Core",t.add(e);const o=In([{z:-.34,halfW:.078,topY:.048,botY:-.048,edgeY:0},{z:-.14,halfW:.118,topY:.068,botY:-.062,edgeY:0},{z:.16,halfW:.132,topY:.072,botY:-.066,edgeY:0},{z:.36,halfW:.105,topY:.058,botY:-.054,edgeY:0}]);o.rotateX(-Math.PI/2);const a=new xt(o,i.obsidian);a.position.set(0,.02,-.05),e.add(a);const r=new xt(new Is(.088,.016,6,8),i.bronze);r.position.set(0,.04,-.125),r.rotation.z=Math.PI/8,e.add(r);const s=new xt(new ls(.056,0),i.jadeCore);s.scale.set(.85,1.3,.42),s.position.set(0,.04,-.128),e.add(s);const n=new xt(new Ma(.19,.052,.13),i.bronze);n.position.set(0,.36,-.05),e.add(n);const u=new xt(new Ma(.095,.018,.072),i.jadeCore);u.position.set(0,.39,-.05),e.add(u);const l=[{tier:"Upper",length:1.18,width:.145,thickness:.038,sweepBack:.06,pivot:[.13,.13,-.04]},{tier:"Mid",length:.96,width:.125,thickness:.035,sweepBack:.06,pivot:[.15,.01,-.09]},{tier:"Lower",length:.72,width:.105,thickness:.032,sweepBack:.06,pivot:[.12,-.11,-.14]}];for(const c of l)Jl({...c,name:`WingBinder_L_${c.tier}`,side:1,mats:i,parent:t}),Jl({...c,name:`WingBinder_R_${c.tier}`,side:-1,pivot:[-c.pivot[0],c.pivot[1],c.pivot[2]],mats:i,parent:t});return t}const bi=[{id:"__auto__",labelZh:"自动 (随状态)"},{id:"Idle",labelZh:"持剑静立"},{id:"Skill_Shenzizai_Surf",labelZh:"身自在 · 御剑"},{id:"Skill_Jiuxuan_Chant",labelZh:"九玄剑诀 · 吟唱"},{id:"Skill_Jiuxuan_Release",labelZh:"九玄剑诀 · 破阵"},{id:"Skill_Qiyao_Dash",labelZh:"七曜突刺"},{id:"Skill_Yougui_Slash",labelZh:"有归横斩"},{id:"Skill_Bahuang_Guard",labelZh:"八荒护体"},{id:"Attack1",labelZh:"平剑式 一"},{id:"Attack2",labelZh:"平剑式 二"},{id:"Run",labelZh:"踏风疾行"},{id:"Walk",labelZh:"漫步星原"},{id:"Fishing_Idle",labelZh:"临渊垂钓"}],Cp="./models/heroes/hero_yijian.glb",kp="./models/cosmos/cyber_yijian_sword.glb",tc=1.85,fn=.46,Pp=.025,Ap=.32,ec=new Ht(-.0373,.0773,.1651,.9825).normalize(),oc=["WingBinder_L_Upper","WingBinder_L_Mid","WingBinder_L_Lower","WingBinder_R_Upper","WingBinder_R_Mid","WingBinder_R_Lower"],Tp={WingBinder_L_Upper:{deployed:[0,.16,.74],folded:[0,.38,-1.08]},WingBinder_L_Mid:{deployed:[0,.2,.22],folded:[0,.48,-1.24]},WingBinder_L_Lower:{deployed:[0,.18,-.3],folded:[0,.58,-1.4]},WingBinder_R_Upper:{deployed:[0,-.16,-.74],folded:[0,-.38,1.08]},WingBinder_R_Mid:{deployed:[0,-.2,-.22],folded:[0,-.48,1.24]},WingBinder_R_Lower:{deployed:[0,-.18,.3],folded:[0,-.58,1.4]}},zp=new Set(["Idle","Run","Walk","Skill_Shenzizai_Surf","Skill_Jiuxuan_Chant","Skill_Bahuang_Guard","Fishing_Idle"]),Rp=`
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
`,Bp=`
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
`,Fp=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,Ep=`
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
`,Dp=`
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
`,Ip=`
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
`,xi=72,Lp=`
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
`,Np=`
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
`;function Gp(i){const t={"mixamorigLeftArm.quaternion":[.18887,.01858,.00607,.98181],"mixamorigLeftForeArm.quaternion":[.06879,-.00581,.06524,.99548],"mixamorigRightArm.quaternion":[-.03701,.12727,.0476,.99003]},e=new Ht;for(const{name:o,values:a}of i.tracks){if(!t[o])continue;const r=new Ht(...t[o]).normalize();for(let s=0;s<a.length;s+=4)e.fromArray(a,s).premultiply(r).normalize().toArray(a,s)}}function Wp(i){if(!i||!Array.isArray(i.tracks))return i;for(const t of i.tracks){const e=t.values,o=t.times;if(!e||!o||o.length<1)continue;if(t.getValueSize()===4&&/\.quaternion$/i.test(t.name)){const r=o.length;for(let s=0;s<r;s++){const n=s*4,u=Math.hypot(e[n],e[n+1],e[n+2],e[n+3])||1;if(e[n]/=u,e[n+1]/=u,e[n+2]/=u,e[n+3]/=u,s>0){const l=(s-1)*4;e[l]*e[n]+e[l+1]*e[n+1]+e[l+2]*e[n+2]+e[l+3]*e[n+3]<0&&(e[n]=-e[n],e[n+1]=-e[n+1],e[n+2]=-e[n+2],e[n+3]=-e[n+3])}}}}return i}function Op(i){if(!i)return{forward:0,right:0,up:0,down:0,jump:!1,sprint:!1};const t=h=>typeof i.has=="function"?i.has(h):i.keys?typeof i.keys.has=="function"?i.keys.has(h):!!i.keys[h]:!!i[h],e=(i.forward||i.w||t("KeyW")||t("ArrowUp")?1:0)-(i.backward||i.s||t("KeyS")||t("ArrowDown")?1:0),o=(i.right||i.d||t("KeyD")||t("ArrowRight")?1:0)-(i.left||i.a||t("KeyA")||t("ArrowLeft")?1:0),a=Number.isFinite(i.moveY)?Math.max(-1,Math.min(1,i.moveY)):0,r=Number.isFinite(i.moveX)?Math.max(-1,Math.min(1,i.moveX)):0,s=Math.max(-1,Math.min(1,e+a)),n=Math.max(-1,Math.min(1,o+r)),u=!!(i.up||i.jump||i.space||t("Space")),l=!!(i.down||i.descend||i.crouch||i.ctrl||i.c||t("ControlLeft")||t("ControlRight")||t("KeyC")),c=!!(i.jump||i.space||t("Space")),d=!!(i.sprint||i.shift||t("ShiftLeft")||t("ShiftRight"));return{forward:s,right:n,up:u,down:l,jump:c,sprint:d}}function ac(i=12,t=.135,e=28){const a=e+1,r=new Float32Array(a*2*3),s=new Float32Array(a*2*2),n=[];for(let l=0;l<=e;l++){const c=l/e,d=-c*i,h=t*(1-c*.88);for(let m=0;m<2;m++){const p=l*2+m,f=m===0?-1:1;r[p*3]=f*h,r[p*3+1]=0,r[p*3+2]=d,s[p*2]=c,s[p*2+1]=m}}for(let l=0;l<e;l++){const c=l*2,d=(l+1)*2,h=(l+1)*2+1,m=l*2+1;n.push(c,d,m,d,h,m)}const u=new te;return u.setAttribute("position",new Tt(r,3)),u.setAttribute("uv",new Tt(s,2)),u.setIndex(n),u}function Up(i=28,t=22){const e=i+1,o=t+1,a=new Float32Array(o*e*3),r=new Float32Array(o*e*2),s=[];for(let u=0;u<=t;u++){const l=u/t,c=.03+1.68*Math.pow(l,.56),d=1.92-3.65*(.38*l+.62*l*l);for(let h=0;h<=i;h++){const m=h/i,p=m*Math.PI*2,f=u*e+h;a[f*3]=Math.cos(p)*c,a[f*3+1]=Math.sin(p)*c,a[f*3+2]=d,r[f*2]=m,r[f*2+1]=l}}for(let u=0;u<t;u++)for(let l=0;l<i;l++){const c=u*e+l,d=(u+1)*e+l,h=(u+1)*e+(l+1),m=u*e+(l+1);s.push(c,d,m,d,h,m)}const n=new te;return n.setAttribute("position",new Tt(a,3)),n.setAttribute("uv",new Tt(r,2)),n.setIndex(s),n.computeVertexNormals(),n}function Hp(){const i=xi*2,t=new Float32Array(i*3),e=new Float32Array(i*4);for(let a=0;a<xi;a++){const r=a/xi,s=a*2.39996323%(Math.PI*2),n=Math.sin(a*43.17)*.5+.5;for(let u=0;u<2;u++){const l=a*2+u;e[l*4]=r,e[l*4+1]=s,e[l*4+2]=u,e[l*4+3]=n}}const o=new te;return o.setAttribute("position",new Tt(t,3)),o.setAttribute("aLineAttr",new Tt(e,4)),o.boundingSphere=new fs(new z(0,0,0),40),o}class Vp{constructor(t=null){this.scene=t,this.group=new Ct,this.group.name="CyberYijian_Root",this.modelSlot=new Ct,this.modelSlot.name="CyberYijian_ModelSlot",this.group.add(this.modelSlot),this.scene&&this.scene.add(this.group),this.avatarState={position:[0,0,0],yaw:0,pitch:0,roll:0,mode:"space",swordSheathed:!1,wingsDeployed:!0,wingPaletteIdx:0,activeClip:"__auto__",clipPaused:!1,clipNormalizedTime:0},this.localUp=new z(0,1,0),this.headingDir=new z(0,0,1),this.loader=new ou,this.wingsSystem=new wp,this.isReady=!1,this.rootScale=tc,this.heroWrapper=null,this.heroRoot=null,this.mixer=null,this.actions={},this._currentClipName=null,this.rightHandBone=null,this.spine2Bone=null,this.leftFootBone=null,this.rightFootBone=null,this.leftToeBone=null,this.rightToeBone=null,this._soleMargin=.06,this.handSwordHolder=null,this.scabbardSwordHolder=null,this.wingpackHolder=null,this.wingpackRoot=null,this.binderNodes={},this.surfboardGroup=new Ct,this.surfboardGroup.name="CyberYijian_SurfboardSlot",this.surfboardGroup.visible=!1,this.group.add(this.surfboardGroup),this._thrusterRibbons=[],this._wingContrails=[],this._reentryPivot=new Ct,this._reentryPivot.name="CyberYijian_ReentryPivot",this.group.add(this._reentryPivot),this._reentryMesh=null,this._streakPivot=new Ct,this._streakPivot.name="CyberYijian_VelocityStreakPivot",this.group.add(this._streakPivot),this._velocityStreaks=null,this._streakPhase=0,this._energyCoreMats=[],this._flashMeshes=[],this._disposables=[],this.velocity=new z,this.isGrounded=!0,this.jumpCount=0,this._wasJumpPressed=!1,this._wingDeployAnim=1,this._surfBlend=0,this._surfboardOverride=null,this._photoOverride=null,this._swordTransition=null,this._pulseActive=!1,this._boostActive=!1,this._speedMs=0,this._lastAltitude=2600,this._inAtmosphere=!1,this._speedEffectNorm=0,this._pulseEffectNorm=0,this._reEntryIntensity=0,this._moveSpeedNorm=0,this._planetRadius=4200,this._atmoLimit=1450,this._spaceBlendEnd=1950,this._pulseMinAlt=1150,this._pulseCutoffAlt=980,this._reentryLimit=1520,this._orbitClimbTargetAlt=2600,this._pulseApproachScale=1,this._cruiseTargetPos=null,this._cruiseStandOff=2400,this._warpIntensity=0,this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this._cruiseTargetPos=null,this._wingsManualOverride=null,this._tmpVec=new z,this._tmpForward=new z,this._tmpRight=new z,this._tmpUp=new z,this._tmpSurfUp=new z,this._tmpTargetUp=new z,this._tmpMoveDir=new z,this._tmpVelTan=new z,this._desiredFlightVelocity=new z,this._tmpLeft=new z,this._tmpFootVec=new z,this._tmpLocalVel=new z,this._tmpQuat=new Ht,this._tmpTiltQuat=new Ht,this._tmpInvQuat=new Ht,this._tmpEuler=new po(0,0,0,"YXZ"),this._tmpMat4=new Dt,this._zForward=new z(0,0,1)}attachToScene(t){this.group.parent&&this.group.parent!==t&&this.group.parent.remove(this.group),this.scene=t||null,this.scene&&this.group.parent!==this.scene&&this.scene.add(this.group)}async init(t){const e=[Cp,kp];let o=0;const[a,r]=await Promise.all(e.map(async b=>{const A=await this.loader.loadAsync(b);return t==null||t(++o,e.length),A})),s=a.scene,n=new Ct;n.name="Hero_Yijian_Wrapper",s.rotation.y=-Math.PI/2,n.add(s),n.updateMatrixWorld(!0);const u=new wo().setFromObject(n),l=Math.max(.01,u.max.y-u.min.y),c=tc/l;this.rootScale=c,s.scale.setScalar(c),n.updateMatrixWorld(!0);const d=new wo().setFromObject(n);s.position.y-=d.min.y,n.updateMatrixWorld(!0),s.traverse(b=>{b.isMesh&&(b.castShadow=!0,b.receiveShadow=!0,b.frustumCulled=!1,b.material&&(Array.isArray(b.material)?b.material:[b.material]).forEach(T=>{"roughness"in T&&(T.roughness=Math.max(T.roughness,.65)),"metalness"in T&&(T.metalness=Math.min(T.metalness,.12)),T.color&&T.color.multiplyScalar(1.16),"emissive"in T&&(T.map?(T.emissiveMap=T.map,T.emissive.setHex(16777215),T.emissiveIntensity=.22):(T.emissive.setHex(2631720),T.emissiveIntensity=.2)),T.needsUpdate=!0})),b.isBone&&(!this.rightHandBone&&/RightHand$/i.test(b.name)?this.rightHandBone=b:!this.spine2Bone&&/Spine2$/i.test(b.name)?this.spine2Bone=b:!this.leftFootBone&&/LeftFoot$/i.test(b.name)?this.leftFootBone=b:!this.rightFootBone&&/RightFoot$/i.test(b.name)?this.rightFootBone=b:!this.leftToeBone&&/LeftToe_End$/i.test(b.name)?this.leftToeBone=b:!this.rightToeBone&&/RightToe_End$/i.test(b.name)&&(this.rightToeBone=b))}),this.heroRoot=s,this.heroWrapper=n,this.modelSlot.add(n),this.mixer=new au(s),this.actions={};for(const b of a.animations||[]){b.name==="Skill_Shenzizai_Surf"&&Gp(b),zp.has(b.name)&&Wp(b);const A=this.mixer.clipAction(b);A.setLoop(su,1/0),this.actions[b.name]=A}for(const b of _p(s,this.actions)){const A=this.mixer.clipAction(b);A.setLoop(nu,1),A.clampWhenFinished=!0,this.actions[b.name]=A}this.actions.Idle&&(this.actions.Idle.play(),this.mixer.update(0),this._soleMargin=this._measureLowestFootInModelSlot(),(!Number.isFinite(this._soleMargin)||this._soleMargin<.01)&&(this._soleMargin=.06),this._currentClipName="Idle");const h=(b,A=!1)=>{b.traverse(T=>{if(T.isMesh){A&&T.geometry&&this._disposables.push(T.geometry);const F=T.material&&!Array.isArray(T.material)&&/BladePlasmaHalo/i.test(T.material.name||"");if(T.castShadow=!F,T.receiveShadow=!F,T.frustumCulled=!1,T.material){const D=(Array.isArray(T.material)?T.material:[T.material]).map(E=>{const R=E.clone();return/JadeCore/i.test(R.name||"")?(R.emissiveIntensity=Math.max(R.emissiveIntensity||0,2.8),this._energyCoreMats.push(R)):/BladePlasmaHalo/i.test(R.name||"")?this._energyCoreMats.push(R):("metalness"in R&&(R.metalness=Math.min(R.metalness,.45)),"roughness"in R&&(R.roughness=Math.max(R.roughness,.24))),R.needsUpdate=!0,this._disposables.push(R),R});T.material=Array.isArray(T.material)?D:D[0]}}})},m=r.scene;h(m),this.handSwordHolder=new Ct,this.handSwordHolder.name="Hand_CyberSword_Holder",this.handSwordHolder.position.set(.015,.048,.02),this.handSwordHolder.rotation.set(0,Math.PI*.5,0),this.handSwordHolder.scale.setScalar(1/this.rootScale*fn),this.handSwordHolder.add(m),this.rightHandBone?this.rightHandBone.add(this.handSwordHolder):this.modelSlot.add(this.handSwordHolder);const p=this._createFlashMesh(.45);p.position.set(0,0,.4),this.handSwordHolder.add(p),this._flashMeshes.push(p);const f=Sp();h(f,!0),this.wingpackRoot=f,this.wingpackHolder=new Ct,this.wingpackHolder.name="Wingpack_Holder",this.wingpackHolder.position.set(-.135,.035,0),this.wingpackHolder.rotation.set(0,Math.PI*.5,0),this.wingpackHolder.scale.setScalar(1/this.rootScale*1.12),this.wingpackHolder.add(f),this.spine2Bone?this.spine2Bone.add(this.wingpackHolder):this.modelSlot.add(this.wingpackHolder);let v=null;f.traverse(b=>{oc.includes(b.name)&&(this.binderNodes[b.name]=b),b.name==="WingPod_Core"&&(v=b)});const y=m.clone(!0);h(y),this.scabbardSwordHolder=new Ct,this.scabbardSwordHolder.name="Scabbard_CyberSword_Holder",this.scabbardSwordHolder.position.set(0,.16,-.085),this.scabbardSwordHolder.rotation.set(Math.PI*.5,0,0),this.scabbardSwordHolder.scale.setScalar(fn/1.12),this.scabbardSwordHolder.add(y),this.scabbardSwordHolder.visible=this.avatarState.swordSheathed,this.handSwordHolder.visible=!this.avatarState.swordSheathed;const S=this._createFlashMesh(.55);S.position.set(0,0,.35),this.scabbardSwordHolder.add(S),this._flashMeshes.push(S),v?v.add(this.scabbardSwordHolder):f.add(this.scabbardSwordHolder),this.wingsSystem.attachToWingpack(f,this.binderNodes),this.wingsSystem.setPalette(this.avatarState.wingPaletteIdx);const x=Mp();h(x,!0),this.surfboardGroup.add(x);const k=this.wingsSystem.getPalette(),_=ac(11,.135,28);this._disposables.push(_);for(const b of[-.155,.155]){const A=this._createRibbonMaterial(k),T=new xt(_,A);T.position.set(b,-.065,-1.35),T.frustumCulled=!1,T.renderOrder=10,T.layers.set(1),this.surfboardGroup.add(T),this._thrusterRibbons.push(T)}const M=ac(14,.1,28);this._disposables.push(M);for(const b of[-1.25,1.25]){const A=this._createRibbonMaterial({coreHex:15532031,midHex:2283775}),T=new xt(M,A);T.position.set(b,1.24,-.45),T.frustumCulled=!1,T.renderOrder=10,T.layers.set(1),T.visible=!1,this.group.add(T),this._wingContrails.push(T)}const g=Up(),w=new It({uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:Dp,fragmentShader:Ip,transparent:!0,blending:Et,depthWrite:!1,side:Rt,toneMapped:!1});this._reentryMesh=new xt(g,w),this._reentryMesh.name="CyberYijian_ReentryHeatCone",this._reentryMesh.visible=!1,this._reentryMesh.frustumCulled=!1,this._reentryMesh.renderOrder=14,this._reentryMesh.layers.set(1),this._reentryPivot.add(this._reentryMesh),this._disposables.push(g,w);const C=Hp(),P=new It({uniforms:{uStreamPhase:{value:0},uIntensity:{value:0},uWarpStretch:{value:0},uCoreColor:{value:new ot(k.coreHex)},uMidColor:{value:new ot(k.midHex)}},vertexShader:Lp,fragmentShader:Np,transparent:!0,blending:Et,depthWrite:!1,toneMapped:!1});return this._velocityStreaks=new Sc(C,P),this._velocityStreaks.name="CyberYijian_VelocityStreaks",this._velocityStreaks.visible=!1,this._velocityStreaks.frustumCulled=!1,this._velocityStreaks.renderOrder=14,this._velocityStreaks.layers.set(1),this._streakPivot.add(this._velocityStreaks),this._disposables.push(C,P),this._syncPaletteToEquipment(k),this._wingDeployAnim=this.avatarState.wingsDeployed?1:0,this._applyBinderHinges(this._wingDeployAnim),this._applySwordWristOverride(),this._applyGroupOrientation(),this.isReady=!0,this}_createRibbonMaterial(t){const e=new It({uniforms:{uTime:{value:0},uSpeed:{value:.2},uStretch:{value:1},uOpacity:{value:.9},uCoreColor:{value:new ot(t.coreHex)},uMidColor:{value:new ot(t.midHex)}},vertexShader:Rp,fragmentShader:Bp,transparent:!0,blending:Et,depthWrite:!1,side:Rt,toneMapped:!1});return this._disposables.push(e),e}_createFlashMesh(t=.45){const e=new so(t,t),o=this.wingsSystem.getPalette(),a=new It({uniforms:{uProgress:{value:0},uColor:{value:new ot(o.midHex)}},vertexShader:Fp,fragmentShader:Ep,transparent:!0,blending:Et,depthWrite:!1,side:Rt,toneMapped:!1}),r=new xt(e,a);return r.visible=!1,r.frustumCulled=!1,r.renderOrder=15,r.layers.set(1),this._disposables.push(e,a),r}_measureLowestFootInModelSlot(){this.group.updateMatrixWorld(!0),this.modelSlot.updateMatrixWorld(!0);const t=new Dt().copy(this.modelSlot.matrixWorld).invert(),e=[this.leftFootBone,this.rightFootBone,this.leftToeBone,this.rightToeBone];let o=1/0;for(const a of e)a&&(a.getWorldPosition(this._tmpFootVec),this._tmpFootVec.applyMatrix4(t),this._tmpFootVec.y<o&&(o=this._tmpFootVec.y));return o}_syncPaletteToEquipment(t){if(t){for(const e of this._energyCoreMats)e.color&&e.color.setHex(t.midHex),e.emissive&&e.emissive.setHex(t.midHex);for(const e of this._thrusterRibbons)e.material.uniforms.uCoreColor.value.setHex(t.coreHex),e.material.uniforms.uMidColor.value.setHex(t.midHex);for(const e of this._flashMeshes)e.material.uniforms.uColor.value.setHex(t.midHex);this._velocityStreaks&&(this._velocityStreaks.material.uniforms.uCoreColor.value.setHex(t.coreHex),this._velocityStreaks.material.uniforms.uMidColor.value.setHex(t.midHex))}}toggleSwordSheathe(t=void 0){const e=typeof t=="boolean"?t:!this.avatarState.swordSheathed;return e===this.avatarState.swordSheathed&&!this._swordTransition?this.avatarState.swordSheathed:(this.avatarState.swordSheathed=e,this._swordTransition={elapsed:0,duration:Ap,targetSheathed:e,swapped:!1},this.avatarState.swordSheathed)}toggleWings(t=void 0,e=!1){return t===void 0?(this.avatarState.wingsDeployed=!this.avatarState.wingsDeployed,this._wingsManualOverride=this.avatarState.wingsDeployed):typeof t=="boolean"&&(e?this._wingsManualOverride===null&&(this.avatarState.wingsDeployed=t):(this._wingsManualOverride=t,this.avatarState.wingsDeployed=t)),this.avatarState.wingsDeployed}stowWings(t=!1){var e;t&&(this._wingsManualOverride=!1),this.avatarState.wingsDeployed=!1,this._wingDeployAnim=0,this._applyBinderHinges(0),(e=this.wingsSystem)==null||e.update(0,0,0,0,0,0)}setPlanetScale(t,e,o=!0){const a=Math.max(1500,Number(t)||4200),r=Number(e)||Math.round(a*.35);this._planetRadius=a,this._atmoLimit=o?Math.max(850,Math.round(r)):Math.max(650,Math.round(a*.25)),this._spaceBlendEnd=Math.round(this._atmoLimit*1.35),this._pulseMinAlt=Math.round(this._atmoLimit*.8),this._pulseCutoffAlt=Math.round(this._atmoLimit*.68),this._reentryLimit=o?Math.round(this._atmoLimit*1.04):0,this._orbitClimbTargetAlt=Math.round(Math.max(1150,a*.62))}setPulseApproachScale(t){this._pulseApproachScale=$.clamp(Number(t)||1,.06,1)}engageInterplanetaryCruise(t,e=2400){t&&(this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this._pulseActive=!0,this._cruiseTargetPos=t.clone(),this._cruiseStandOff=Math.max(1100,Number(e)||2400),this.isGrounded=!1,this.avatarState.mode!=="warp"&&(this.avatarState.mode="space"),this._wingsManualOverride=null,this.toggleWings(!0,!0))}shiftCoordinateOrigin(t){t&&(this.group.position.sub(t),this._cruiseTargetPos&&this._cruiseTargetPos.sub(t),this._autoDiveTarget&&this._autoDiveTarget!=="surface_below"&&typeof this._autoDiveTarget.sub=="function"&&this._autoDiveTarget.sub(t),this.avatarState.position[0]=this.group.position.x,this.avatarState.position[1]=this.group.position.y,this.avatarState.position[2]=this.group.position.z)}toggleSurfMode(t=void 0){const e=this.avatarState.mode==="surf"||this.avatarState.mode==="space";return(typeof t=="boolean"?t:!e)?this.setMode(this._lastAltitude<this._atmoLimit?"surf":"space"):this.setMode("walk"),this.avatarState.mode==="surf"||this.avatarState.mode==="space"}togglePulseDrive(t=void 0){return(typeof t=="boolean"?t:!this._pulseActive)?(this._lastAltitude>this._pulseMinAlt?(this._pulseActive=!0,this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this.avatarState.mode!=="warp"&&(this.avatarState.mode="space")):this._pulseActive=!1,this._pulseActive):(this._pulseActive=!1,this._cruiseTargetPos=null,!1)}engageAutoDive(t=null,e=null){this._orbitalClimbActive=!1,this._pulseActive=!1,this._cruiseTargetPos=null,this._autoDiveTarget=t?t.clone():"surface_below",this._autoDivePreferredHeading=e&&e.lengthSq()>1e-6?e.clone().normalize():null,this.avatarState.mode==="walk"&&this.setMode("surf")}engageOrbitalClimb(){this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._cruiseTargetPos=null,this._orbitalClimbActive=!0,this.isGrounded=!1,this.avatarState.mode==="walk"&&this.setMode("surf")}cycleWingPalette(){this.avatarState.wingPaletteIdx=(this.avatarState.wingPaletteIdx+1)%Da.length;const t=this.wingsSystem.setPalette(this.avatarState.wingPaletteIdx);return this._syncPaletteToEquipment(t),t}setMode(t){t!=="orbit"&&t!=="warp"&&t!=="walk"&&t!=="surf"&&t!=="space"||(this.avatarState.mode=t,t==="walk"&&(this.avatarState.pitch=0,this.avatarState.roll=0,this._pulseActive=!1,this._boostActive=!1,this._wingsManualOverride=null,this.toggleWings(!1,!0)),(t==="orbit"||t==="warp")&&(this.isGrounded=!1,this.jumpCount=0,t==="warp"&&(this._pulseActive=!1)))}placeAtTransform(t,e=null,o=null,a=void 0){if(t&&this.group.position.copy(t),e&&e.lengthSq()>1e-6?this.localUp.copy(e).normalize():this.localUp.set(0,1,0),o&&o.lengthSq()>1e-6?this.headingDir.copy(o):this.headingDir.set(0,0,1),this.headingDir.addScaledVector(this.localUp,-this.headingDir.dot(this.localUp)),this.headingDir.lengthSq()<1e-6&&(this.headingDir.set(1,0,0).cross(this.localUp),this.headingDir.lengthSq()<1e-6&&this.headingDir.set(0,0,1).cross(this.localUp)),this.headingDir.normalize(),this.velocity.set(0,0,0),this._speedMs=0,this._moveSpeedNorm=0,this._speedEffectNorm=0,this._pulseEffectNorm=0,this._reEntryIntensity=0,this._pulseActive=!1,this._boostActive=!1,this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this._cruiseTargetPos=null,this._wingsManualOverride=null,a){this.setMode(a);const r=a==="space"||a==="warp";this.toggleWings(r,!0),this._wingDeployAnim=this.avatarState.wingsDeployed?1:0,this._surfBlend=this._isSurfboardActive()?1:0}this.avatarState.pitch=0,this.avatarState.roll=0,this.avatarState.yaw=this._computeYawFromHeading(),this._applyGroupOrientation(),this.avatarState.position[0]=this.group.position.x,this.avatarState.position[1]=this.group.position.y,this.avatarState.position[2]=this.group.position.z}getFlightTelemetry(){return{mode:this.avatarState.mode,speedMs:this._speedMs,altitudeM:this._lastAltitude,inAtmosphere:this._inAtmosphere,pulseActive:this._pulseActive,cruiseActive:!!this._cruiseTargetPos,boostActive:this._boostActive,speedEffectNorm:this._speedEffectNorm,pulseEffectNorm:this._pulseEffectNorm,reEntryIntensity:this._reEntryIntensity,atmoLimit:this._atmoLimit,pulseMinAlt:this._pulseMinAlt,localUp:this.localUp.clone()}}setPhotoPose(t,e=0,o=!1){var n;const a=t||"__auto__",r=$.clamp(Number(e)||0,0,1),s=!!o;if(this.avatarState.activeClip=a,this.avatarState.clipNormalizedTime=r,this.avatarState.clipPaused=s,this._photoOverride={clipId:a,normalizedTime:r,paused:s},this.isReady&&this.mixer){const u=this._resolveClipName();this._playClip(u,s?0:.14);const l=this.actions[u];if(l){const c=((n=l.getClip())==null?void 0:n.duration)||1;s?(l.paused=!1,l.time=r*c,this.mixer.update(0),l.paused=!0):l.paused=!1}this._applySwordWristOverride(),this._updateSurfboardAlignment(0,0,this._surfBlend)}}clearPhotoPose(){this._photoOverride=null,this.avatarState.activeClip="__auto__",this.avatarState.clipPaused=!1,this.avatarState.clipNormalizedTime=0;for(const t of Object.values(this.actions))t&&(t.paused=!1)}setSurfboardOverride(t){this._surfboardOverride=t==null?null:!!t}setYaw(t){const e=Number.isFinite(t)?t:0;this.avatarState.yaw=e,this._buildTangentRef(this.localUp,this._tmpVec),this._tmpQuat.setFromAxisAngle(this.localUp,e),this.headingDir.copy(this._tmpVec).applyQuaternion(this._tmpQuat).normalize(),this._applyGroupOrientation()}_computeYawFromHeading(){if(this._buildTangentRef(this.localUp,this._tmpVec),this._tmpForward.copy(this.headingDir).addScaledVector(this.localUp,-this.headingDir.dot(this.localUp)),this._tmpForward.lengthSq()<1e-6)return 0;this._tmpForward.normalize();const t=$.clamp(this._tmpVec.dot(this._tmpForward),-1,1),e=Math.acos(t);this._tmpLeft.crossVectors(this._tmpVec,this._tmpForward);const o=this._tmpLeft.dot(this.localUp)>=0?1:-1;return e*o}_buildTangentRef(t,e){return e.set(0,0,1),e.addScaledVector(t,-e.dot(t)),e.lengthSq()<1e-4&&(e.set(1,0,0),e.addScaledVector(t,-e.dot(t))),e.normalize(),e}_applyGroupOrientation(){const t=this._tmpUp.copy(this.localUp).normalize(),e=this._tmpForward.copy(this.headingDir);e.addScaledVector(t,-e.dot(t)),e.lengthSq()<1e-6?this._buildTangentRef(t,e):e.normalize(),this.headingDir.copy(e);const o=this._tmpLeft.crossVectors(t,e).normalize();this._tmpMat4.makeBasis(o,t,e),this._tmpQuat.setFromRotationMatrix(this._tmpMat4),this._tmpEuler.set(this.avatarState.pitch,0,this.avatarState.roll,"YXZ"),this._tmpTiltQuat.setFromEuler(this._tmpEuler),this.group.quaternion.copy(this._tmpQuat).multiply(this._tmpTiltQuat)}_alignLocalUp(t,e){if(!t||t.lengthSq()<1e-6)return;this._tmpQuat.setFromUnitVectors(this.localUp,t);const o=$.clamp(this.localUp.dot(t),-1,1);if(Math.acos(o)<1e-5)return;const r=Math.min(1,e);this._tmpTiltQuat.identity().slerp(this._tmpQuat,r),this.localUp.applyQuaternion(this._tmpTiltQuat).normalize(),this.headingDir.applyQuaternion(this._tmpTiltQuat),this.headingDir.addScaledVector(this.localUp,-this.headingDir.dot(this.localUp)),this.headingDir.lengthSq()<1e-6?this._buildTangentRef(this.localUp,this.headingDir):this.headingDir.normalize()}_rotateHeadingToward(t,e){if(!t||t.lengthSq()<1e-6||(this._tmpVec.copy(t).addScaledVector(this.localUp,-t.dot(this.localUp)),this._tmpVec.lengthSq()<1e-5))return 0;this._tmpVec.normalize();const o=$.clamp(this.headingDir.dot(this._tmpVec),-1,1);let a=Math.acos(o);if(a<1e-4)return 0;this._tmpLeft.crossVectors(this.headingDir,this._tmpVec);const r=this._tmpLeft.dot(this.localUp)>=0?1:-1,s=a*r;return this._tmpQuat.setFromAxisAngle(this.localUp,s*Math.min(1,e)),this.headingDir.applyQuaternion(this._tmpQuat).normalize(),s}_resolveClipName(){if(this.avatarState.activeClip&&this.avatarState.activeClip!=="__auto__"&&this.actions[this.avatarState.activeClip])return this.avatarState.activeClip;const t=this.avatarState.mode,e=this._isSurfboardActive();return t==="surf"||t==="space"||t==="warp"||e?this.actions.Skill_Shenzizai_Surf?"Skill_Shenzizai_Surf":"Idle":t==="orbit"?this._moveSpeedNorm>.25?this.actions.Skill_Shenzizai_Surf?"Skill_Shenzizai_Surf":"Run":"Idle":this._moveSpeedNorm<.08?"Idle":this._moveSpeedNorm<.58?this.actions.Walk?"Walk":"Run":this.actions.Run?"Run":"Idle"}_playClip(t,e=.18){if(!this.actions[t])return;if(this._currentClipName===t){const r=this.actions[t];r.isRunning()||r.play();return}const o=this._currentClipName?this.actions[this._currentClipName]:null,a=this.actions[t];a.reset(),a.enabled=!0,a.setEffectiveTimeScale(1),a.setEffectiveWeight(1),a.play(),o&&o!==a&&e>.001?a.crossFadeFrom(o,e,!Kl(t)&&!Kl(this._currentClipName)):o&&o!==a&&o.stop(),this._currentClipName=t}_applySwordWristOverride(){if(!this.rightHandBone||this.avatarState.swordSheathed)return;let t=0;for(const e of["Idle","Run","Walk"]){const o=this.actions[e];o!=null&&o.enabled&&o.isScheduled()&&(t+=o.getEffectiveWeight())}t=$.clamp(t,0,1),t>=.999?this.rightHandBone.quaternion.copy(ec):t>.001&&this.rightHandBone.quaternion.slerp(ec,t)}_applyBinderHinges(t){const e=$.clamp(t,0,1),o=e*e*(3-2*e);for(const a of oc){const r=this.binderNodes[a],s=Tp[a];if(!r||!s)continue;const n=$.lerp(s.folded[0],s.deployed[0],o),u=$.lerp(s.folded[1],s.deployed[1],o),l=$.lerp(s.folded[2],s.deployed[2],o);r.rotation.set(n,u,l)}}_updateSwordTransition(t){const e=this._swordTransition;if(!e||!this.handSwordHolder||!this.scabbardSwordHolder)return;e.elapsed+=t;const o=$.clamp(e.elapsed/e.duration,0,1),a=1/this.rootScale*fn,r=fn/1.12;if(o<.5){const s=o*2,n=$.lerp(1,.06,s*s);e.targetSheathed?this.handSwordHolder.scale.setScalar(a*n):this.scabbardSwordHolder.scale.setScalar(r*n)}else{e.swapped||(e.swapped=!0,this.handSwordHolder.visible=!e.targetSheathed,this.scabbardSwordHolder.visible=e.targetSheathed);const s=(o-.5)*2,n=1-Math.pow(1-s,3),u=$.lerp(.06,1,n);e.targetSheathed?this.scabbardSwordHolder.scale.setScalar(r*u):this.handSwordHolder.scale.setScalar(a*u)}for(const s of this._flashMeshes)s.visible=o>.01&&o<.99,s.material.uniforms.uProgress.value=o;if(o>=1){this.handSwordHolder.visible=!e.targetSheathed,this.scabbardSwordHolder.visible=e.targetSheathed,this.handSwordHolder.scale.setScalar(a),this.scabbardSwordHolder.scale.setScalar(r);for(const s of this._flashMeshes)s.visible=!1;this._swordTransition=null}}_isSurfboardActive(){return this._surfboardOverride!==null?this._surfboardOverride:this.avatarState.mode==="surf"||this.avatarState.mode==="space"||this.avatarState.mode==="warp"}_updateSurfboardAlignment(t,e,o){const a=o>.02;if(this.surfboardGroup.visible=a,!a){this.modelSlot.position.y=$.lerp(this.modelSlot.position.y,0,Math.min(1,t*14));for(const l of this._thrusterRibbons)l.visible=!1;return}const r=$.clamp(o,.05,1);this.surfboardGroup.scale.setScalar(r);const s=this._measureLowestFootInModelSlot();if(Number.isFinite(s)){const l=s-this._soleMargin,c=$.clamp(Pp-l,-.35,.45);this.modelSlot.position.y=c}const n=$.clamp(this._moveSpeedNorm+this._warpIntensity,0,1.5),u=.72+.65*this._speedEffectNorm+.55*this._warpIntensity;for(const l of this._thrusterRibbons)l.visible=!0,l.material.uniforms.uTime.value=e,l.material.uniforms.uSpeed.value=n,l.material.uniforms.uStretch.value=u,l.material.uniforms.uOpacity.value=(.65+.35*Math.min(1,n))*r}_updateHighSpeedVFX(t,e){const o=this.avatarState.mode==="walk"?0:$.clamp(Math.max((this._speedMs-80)/220,this._boostActive?.85:0,this._pulseActive?1:0,this._warpIntensity),0,1),a=.65+.95*this._speedEffectNorm+.55*this._warpIntensity;for(const r of this._wingContrails)r.visible=o>.02,r.visible&&(r.material.uniforms.uTime.value=e,r.material.uniforms.uSpeed.value=$.clamp(this._moveSpeedNorm+this._warpIntensity,0,1.5),r.material.uniforms.uStretch.value=a,r.material.uniforms.uOpacity.value=o*.88);if(this.velocity.lengthSq()>4&&this.avatarState.mode!=="warp"?(this._tmpInvQuat.copy(this.group.quaternion).invert(),this._tmpLocalVel.copy(this.velocity).applyQuaternion(this._tmpInvQuat).normalize()):this._tmpLocalVel.set(0,0,1),this._reentryMesh&&(this._reentryMesh.visible=this._reEntryIntensity>.01,this._reentryMesh.visible&&(this._reentryPivot.quaternion.setFromUnitVectors(this._zForward,this._tmpLocalVel),this._reentryMesh.material.uniforms.uTime.value=e,this._reentryMesh.material.uniforms.uIntensity.value=this._reEntryIntensity)),this._velocityStreaks){const r=$.clamp(Math.max(this._pulseEffectNorm,this._warpIntensity),0,1),s=$.clamp(this._speedEffectNorm*.22,0,.2),n=r*.48,u=Math.max(s,n);this._velocityStreaks.visible=u>.015,this._velocityStreaks.visible&&(this._streakPhase+=t*(.9+1.8*this._speedEffectNorm+4.8*r),this._streakPivot.quaternion.setFromUnitVectors(this._zForward,this._tmpLocalVel),this._velocityStreaks.material.uniforms.uStreamPhase.value=this._streakPhase,this._velocityStreaks.material.uniforms.uIntensity.value=u,this._velocityStreaks.material.uniforms.uWarpStretch.value=r)}}updateWingVisuals(t,e){const o=this.avatarState.wingsDeployed?1:0;this._wingDeployAnim=$.lerp(this._wingDeployAnim,o,Math.min(1,t*7.5)),Math.abs(this._wingDeployAnim-o)<.002&&(this._wingDeployAnim=o),this._applyBinderHinges(this._wingDeployAnim);const a=this._pulseActive?1:this._boostActive?$.clamp((this._speedMs-140)/340,.45,1):0;return this.wingsSystem.update(t,e,this._wingDeployAnim,this._warpIntensity,this._moveSpeedNorm,a),this._wingDeployAnim!==o}_updateSharedVisuals(t,e){var s,n;const o=Math.max(0,Math.min(.1,Number(t)||0)),a=Number.isFinite(e)?e:0;this.updateWingVisuals(o,a);const r=this._isSurfboardActive()?1:0;if(this._surfBlend=$.lerp(this._surfBlend,r,Math.min(1,o*10)),Math.abs(this._surfBlend-r)<.002&&(this._surfBlend=r),this._updateSwordTransition(o),this.isReady&&this.mixer){const u=this._resolveClipName(),l=!!this.avatarState.clipPaused;this._playClip(u,l?0:.18);const c=this.actions[u];if(c)if(l){const d=((s=c.getClip())==null?void 0:s.duration)||1;c.paused=!1,c.time=$.clamp(this.avatarState.clipNormalizedTime,0,1)*d,this.mixer.update(0),c.paused=!0}else{c.paused=!1,this.mixer.update(o);const d=((n=c.getClip())==null?void 0:n.duration)||1;this.avatarState.clipNormalizedTime=c.time%d/d}else this.mixer.update(o);this._applySwordWristOverride(),this._updateSurfboardAlignment(o,a,this._surfBlend)}this._updateHighSpeedVFX(o,a),this.avatarState.position[0]=this.group.position.x,this.avatarState.position[1]=this.group.position.y,this.avatarState.position[2]=this.group.position.z}updateSeamlessMovement(t,e,o,a,r=null,s=!1){const n=Math.max(0,Math.min(.05,Number(t)||0)),u=Number.isFinite(e)?e:0,l=Op(o),c=!!this._photoOverride,d=this.group.position.length(),h=typeof r=="function"?r(this.group.position,d):null,m=h!=null&&h.upNormal?this._tmpSurfUp.copy(h.upNormal).normalize():this._tmpSurfUp.set(0,1,0);let p=Number.isFinite(h==null?void 0:h.altitude)?h.altitude:Math.max(0,this.group.position.y);if(this._lastAltitude=p,this._inAtmosphere=this._reentryLimit>0&&p<this._reentryLimit,c){this._applyGroupOrientation(),this._updateSharedVisuals(t,u);return}if(s){this.avatarState.mode="warp",this._pulseActive=!1,this._cruiseTargetPos=null,this._boostActive=!1,this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this._wingsManualOverride=null,this.toggleWings(!0,!0),this._warpIntensity=$.lerp(this._warpIntensity,1,Math.min(1,n*5)),this._speedMs=$.lerp(this._speedMs,11e4,Math.min(1,n*4)),this._speedEffectNorm=$.lerp(this._speedEffectNorm,1,Math.min(1,n*6)),this._pulseEffectNorm=$.lerp(this._pulseEffectNorm,1,Math.min(1,n*6)),this._reEntryIntensity=$.lerp(this._reEntryIntensity,0,Math.min(1,n*10)),this._moveSpeedNorm=1.4,this.avatarState.pitch=$.lerp(this.avatarState.pitch,.28,Math.min(1,n*6)),this.avatarState.roll=$.lerp(this.avatarState.roll,Math.sin(u*2.4)*.08,Math.min(1,n*6)),this._applyGroupOrientation(),this._updateSharedVisuals(t,u);return}if(this._warpIntensity=$.lerp(this._warpIntensity,0,Math.min(1,n*6)),n>0){const f=(a==null?void 0:a.quaternion)||this._tmpQuat.identity();this._tmpForward.set(0,0,-1).applyQuaternion(f).normalize(),this._tmpRight.set(1,0,0).applyQuaternion(f).normalize(),this._tmpUp.set(0,1,0).applyQuaternion(f).normalize();const v=l.forward!==0||l.right!==0||l.up||l.down;v&&(this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this._cruiseTargetPos&&(this._cruiseTargetPos=null,this._pulseActive=!1)),p>=this._atmoLimit?(this.avatarState.mode==="surf"||this.avatarState.mode==="walk"||this.avatarState.mode==="orbit"||this.avatarState.mode==="warp")&&(this.avatarState.mode="space"):((this.avatarState.mode==="space"||this.avatarState.mode==="orbit"||this.avatarState.mode==="warp")&&(this.avatarState.mode="surf"),p<this._pulseCutoffAlt&&this._pulseActive&&!this._cruiseTargetPos&&(this._pulseActive=!1));const y=$.smoothstep(p,this._atmoLimit,this._spaceBlendEnd);this._tmpTargetUp.copy(m).lerp(this._tmpUp,y).normalize();const S=this.avatarState.mode==="walk"?n*14:n*((1-y)*8+y*3.5);this._alignLocalUp(this._tmpTargetUp,S);const x=this.avatarState.mode;if(x==="walk"){this._boostActive=l.sprint&&(l.forward!==0||l.right!==0),this._pulseActive=!1;const g=l.sprint?16:9,w=this._tmpMoveDir.copy(this._tmpForward).addScaledVector(this.localUp,-this._tmpForward.dot(this.localUp));w.lengthSq()<1e-4&&w.copy(this._tmpUp).addScaledVector(this.localUp,-this._tmpUp.dot(this.localUp)),w.normalize();const C=this._tmpLeft.crossVectors(w,this.localUp).normalize();this._tmpVec.set(0,0,0),this._tmpVec.addScaledVector(w,l.forward),this._tmpVec.addScaledVector(C,l.right);const P=this._tmpVec.length();if(P>1e-5){const E=Math.min(1,P);this._tmpVec.multiplyScalar(g*E/P)}let b=this.velocity.dot(m);this._tmpVelTan.copy(this.velocity).addScaledVector(m,-b);const A=this.isGrounded?Math.min(1,n*12):Math.min(1,n*5);this._tmpVelTan.lerp(this._tmpVec,A),l.jump&&!this._wasJumpPressed&&(this.isGrounded?(b=10.5,this.isGrounded=!1,this.jumpCount=1):(this.setMode("surf"),b=Math.max(b,16),this._surfBlend=Math.max(this._surfBlend,.15))),this._wasJumpPressed=l.jump,b-=24*n,this.velocity.copy(this._tmpVelTan).addScaledVector(m,b),this.group.position.addScaledVector(this.velocity,n);const T=typeof r=="function"?r(this.group.position,this.group.position.length()):null,F=T!=null&&T.upNormal?this._tmpSurfUp.copy(T.upNormal).normalize():m,L=Number.isFinite(T==null?void 0:T.altitude)?T.altitude:this.group.position.y;if(p=L,this._lastAltitude=L,L<=0){this.group.position.addScaledVector(F,-L);const E=this.velocity.dot(F);E<0&&this.velocity.addScaledVector(F,-E),this.isGrounded=!0,this.jumpCount=0,p=0,this._lastAltitude=0}else this.isGrounded=L<=.14&&this.velocity.dot(F)<=.2;const D=this._tmpVelTan.length();this._speedMs=this.velocity.length(),this._moveSpeedNorm=$.clamp(D/16,0,1),D>.25&&this._rotateHeadingToward(this._tmpVelTan,n*11),this.avatarState.pitch=$.lerp(this.avatarState.pitch,0,Math.min(1,n*10)),this.avatarState.roll=$.lerp(this.avatarState.roll,0,Math.min(1,n*10))}else{this._wasJumpPressed=l.jump;const g=x==="space",w=this._desiredFlightVelocity.set(0,0,0);let C=g?5.5:7.5,P=g?3.2:4.2;if(this._autoDiveTarget){this._boostActive=!0,this._pulseActive=!1,this._autoDiveTarget==="surface_below"?w.copy(m).multiplyScalar(-1):(w.copy(this._autoDiveTarget).sub(this.group.position),w.lengthSq()<1e-4&&w.copy(m).multiplyScalar(-1)),w.normalize();let b=420;if(p>4800?b=1100:p>900?b=430:p>180?b=$.lerp(70,320,(p-180)/720):b=42,w.multiplyScalar(b),P=4.5,p<220&&this._autoDivePreferredHeading&&this._rotateHeadingToward(this._autoDivePreferredHeading,n*4.5),p<=58){this._autoDiveTarget=null,this._boostActive=!1,this._autoDivePreferredHeading&&(this._rotateHeadingToward(this._autoDivePreferredHeading,1),this._autoDivePreferredHeading=null);const A=this._tmpMoveDir.copy(this.headingDir).addScaledVector(m,-this.headingDir.dot(m));A.lengthSq()<1e-4?this._buildTangentRef(m,A):A.normalize(),this.velocity.copy(A).multiplyScalar(24),w.copy(this.velocity)}}else if(this._orbitalClimbActive){this._boostActive=!0,this._pulseActive=!1,w.copy(m).multiplyScalar(.92).addScaledVector(this.headingDir,.39).normalize();const b=p<this._atmoLimit?440:780;w.multiplyScalar(b),P=4,p>=this._orbitClimbTargetAlt&&(this._orbitalClimbActive=!1)}else if(this._cruiseTargetPos){this._boostActive=!0,this._pulseActive=!0,w.copy(this._cruiseTargetPos).sub(this.group.position);const b=w.length(),A=b-this._cruiseStandOff;if(A<=180)this._cruiseTargetPos=null,this._pulseActive=!1,this._boostActive=!1,this.velocity.multiplyScalar(.18),w.set(0,0,0),P=4.5;else{w.divideScalar(b||1);const T=$.clamp(A*.72,480,11e4);w.multiplyScalar(T),P=2.4,C=6}}else if(this._pulseActive){this._boostActive=!0,w.copy(this._tmpForward).multiplyScalar(l.forward<0?.5:1),w.addScaledVector(this._tmpRight,l.right*.55),l.up&&w.addScaledVector(this._tmpUp,.45),l.down&&w.addScaledVector(this._tmpUp,-.45),w.lengthSq()<1e-4&&w.copy(this._tmpForward);const b=Math.max(1600,11e4*this._pulseApproachScale);w.normalize().multiplyScalar(b),P=1.65,C=5}else{const b=l.sprint;this._boostActive=b;const A=b&&!v?1:l.forward;if(w.addScaledVector(this._tmpForward,A),w.addScaledVector(this._tmpRight,l.right),l.up&&w.addScaledVector(g?this._tmpUp:m,1),l.down&&w.addScaledVector(g?this._tmpUp:m,-1),w.lengthSq()>1e-4){w.normalize();const T=l.up||l.down?1:Math.min(1,Math.hypot(A,l.right)),F=b?1:$.lerp(.18,1,T*T);let L;if(g)L=(b?680:180)*F,P=b?2.6:4.2;else{L=(b?460:145)*F;const D=this.velocity.length();!b&&T>.45&&D<28&&this.velocity.addScaledVector(w,Math.min(28,(28-D)*Math.min(1,n*8))),P=b?2.2:3.8}w.multiplyScalar(L)}else w.set(0,0,0),P=g?3:3.5}if(!g&&!this._autoDiveTarget&&!this._orbitalClimbActive){const b=this.velocity.length(),A=this._boostActive?500:190;if(b>A){const T=$.lerp(b,A,Math.min(1,n*2.5));this.velocity.multiplyScalar(T/b)}}if(this.velocity.lerp(w,Math.min(1,n*P)),this.group.position.addScaledVector(this.velocity,n),!g||p<this._atmoLimit*1.15){const b=typeof r=="function"?r(this.group.position,this.group.position.length()):null,A=b!=null&&b.upNormal?this._tmpSurfUp.copy(b.upNormal).normalize():m,T=Number.isFinite(b==null?void 0:b.altitude)?b.altitude:this.group.position.y;p=T,this._lastAltitude=T;const F=.45;if(T<F){this.group.position.addScaledVector(A,F-T);const L=this.velocity.dot(A);L<0&&this.velocity.addScaledVector(A,-L),p=F,this._lastAltitude=F}this.isGrounded=p<=F+.1}else this.isGrounded=!1;if(this._speedMs=this.velocity.length(),this._moveSpeedNorm=$.clamp(this._speedMs/145,0,1.5),this._speedMs>1.2){const b=this._rotateHeadingToward(this.velocity,n*C),A=$.clamp(this.velocity.dot(this.localUp)/this._speedMs,-.95,.95),T=$.clamp(-Math.asin(A)*.65,-.62,.62),F=$.clamp(-b*.55,-.45,.45);this.avatarState.pitch=$.lerp(this.avatarState.pitch,T,Math.min(1,n*6)),this.avatarState.roll=$.lerp(this.avatarState.roll,F,Math.min(1,n*6))}else this.avatarState.pitch=$.lerp(this.avatarState.pitch,Math.sin(u*1.4)*.03,Math.min(1,n*4)),this.avatarState.roll=$.lerp(this.avatarState.roll,0,Math.min(1,n*4))}let k=0;this._speedMs>110&&(this._speedMs<=480?k=$.smoothstep(this._speedMs,110,480)*.52:this._speedMs<=720?k=.52+$.smoothstep(this._speedMs,480,720)*.2:k=.72+$.smoothstep(this._speedMs,720,18e3)*.28),this._speedEffectNorm=$.lerp(this._speedEffectNorm,k,Math.min(1,n*6));const _=this._pulseActive?$.clamp(.35+$.smoothstep(this._speedMs,900,18e3)*.65,0,1):0;this._pulseEffectNorm=$.lerp(this._pulseEffectNorm,_,Math.min(1,n*3.8)),this._inAtmosphere=this._reentryLimit>0&&p<this._reentryLimit;let M=0;if(this._inAtmosphere&&this._speedMs>=245){const g=$.smoothstep(this._speedMs,245,430),w=1-$.smoothstep(p,this._reentryLimit*.82,this._reentryLimit);M=g*w}if(this._reEntryIntensity=$.lerp(this._reEntryIntensity,M,Math.min(1,n*7.5)),this._wingsManualOverride===null){const g=this.avatarState.mode==="walk"?!1:this.avatarState.mode==="warp"||this._pulseActive||this._boostActive||this._orbitalClimbActive||!!this._autoDiveTarget||this.avatarState.mode==="space"&&this._speedMs>28;this.toggleWings(g,!0)}this.avatarState.yaw=this._computeYawFromHeading()}this._applyGroupOrientation(),this._updateSharedVisuals(t,u)}updateSurfaceMovement(t,e,o,a=0,r=0,s=null){const u={quaternion:this._tmpQuat.setFromEuler(this._tmpEuler.set(r,a,0,"YXZ"))},l=c=>{const d=typeof s=="function"?s(c.x,c.z,c.y):0;return{groundRadius:d,altitude:c.y-d,upNormal:new z(0,1,0),isRingworld:!1}};this.updateSeamlessMovement(t,e,o,u,l,!1)}updateOrbitOrWarp(t,e,o,a,r=!1){const s={quaternion:a||new Ht},n=u=>({groundRadius:0,altitude:Math.max(6800,u.length()),upNormal:new z(0,1,0),isRingworld:!1});this.updateSeamlessMovement(t,e,o,s,n,r)}dispose(){var e;this.wingsSystem.dispose(),this.mixer&&(this.mixer.stopAllAction(),this.heroRoot&&this.mixer.uncacheRoot(this.heroRoot),this.mixer=null),(o=>{o&&o.traverse(a=>{var r,s,n,u;a.geometry&&((s=(r=a.geometry).dispose)==null||s.call(r)),a.material&&(Array.isArray(a.material)?a.material.forEach(l=>{var c;return(c=l==null?void 0:l.dispose)==null?void 0:c.call(l)}):(u=(n=a.material)==null?void 0:n.dispose)==null||u.call(n))})})(this.group);for(const o of this._disposables)(e=o==null?void 0:o.dispose)==null||e.call(o);this._disposables.length=0,this.group.parent&&this.group.parent.remove(this.group),this.actions={},this.binderNodes={},this._energyCoreMats=[],this._thrusterRibbons=[],this._wingContrails=[],this._flashMeshes=[],this._reentryMesh=null,this._velocityStreaks=null,this.isReady=!1}}const Zp="cosmos_zen_album_v1",Yp=1,ka="photos",sc={free:null,"16:9":16/9,"21:9":21/9,"2.39:1":2.39,"9:16":9/16,"1:1":1},jp={none:0,cyber:1,dune:2,ink:3,mono:4};function Pr(){return new Promise((i,t)=>{if(typeof indexedDB>"u"){t(new Error("IndexedDB unavailable"));return}const e=indexedDB.open(Zp,Yp);e.onupgradeneeded=()=>{const o=e.result;o.objectStoreNames.contains(ka)||o.createObjectStore(ka,{keyPath:"id"})},e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)})}async function qp(i){const t=await Pr();return new Promise((e,o)=>{const a=t.transaction(ka,"readwrite");a.objectStore(ka).put(i),a.oncomplete=()=>{t.close(),e()},a.onerror=()=>{t.close(),o(a.error)}})}async function $p(){const i=await Pr();return new Promise((t,e)=>{const a=i.transaction(ka,"readonly").objectStore(ka).getAll();a.onsuccess=()=>{const r=Array.isArray(a.result)?a.result:[];r.sort((s,n)=>(n.timestamp||0)-(s.timestamp||0)),i.close(),t(r)},a.onerror=()=>{i.close(),e(a.error)}})}async function Xp(i){const t=await Pr();return new Promise((e,o)=>{const a=t.transaction(ka,"readwrite");a.objectStore(ka).delete(i),a.oncomplete=()=>{t.close(),e()},a.onerror=()=>{t.close(),o(a.error)}})}function wi(i,t){const e=document.createElement("a");e.href=i,e.download=t,document.body.appendChild(e),e.click(),document.body.removeChild(e)}function Qp(i){const t=new Date(i),e=o=>String(o).padStart(2,"0");return`${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())} ${e(t.getHours())}:${e(t.getMinutes())}`}class Kp{constructor({renderer:t,atmospherePipeline:e,scene:o,camera:a,worldClock:r,yijian:s,getCurrentPlanetSpec:n,getCurrentMode:u,getShaderTimeSec:l,onRequestWarpSeed:c,onShutter:d,onUiClick:h,isMobile:m,showToast:p}){this.renderer=t,this.atmospherePipeline=e,this.scene=o,this.camera=a,this.worldClock=r,this.yijian=s,this.getCurrentPlanetSpec=n,this.getCurrentMode=u,this.getShaderTimeSec=l,this.onRequestWarpSeed=c,this.onShutter=d,this.onUiClick=h,this.isMobile=!!m,this.showToast=p||(()=>{}),this._mobilePreview=null,this.active=!1,this.albumOpen=!1,this.savedCamPos=new z,this.savedCamQuat=new Ht,this.savedCamFov=64,this.savedBloomStrength=.18,this.savedVignette=.12,this.savedGradeMode=0,this.refUp=new z(0,1,0),this.basisQuat=new Ht,this.camYaw=0,this.camPitch=0,this.camRollDeg=0,this.fov=42,this.vignette=.35,this.bloomStrength=.28,this.aspect="free",this.grade="none",this.clipId="__auto__",this.frameNorm=0,this.framePaused=!1,this.heroYawDeg=0,this.surfboardOverride=null,this.sunAzDeg=0,this.sunElDeg=28,this.hazeMult=1,this._tmpEuler=new po(0,0,0,"YXZ"),this._tmpQuat=new Ht,this._tmpMat4=new Dt,this._tmpForward=new z,this._tmpRight=new z,this._tmpUp=new z,this._tmpHorizFwd=new z,this._tmpHorizRight=new z,this._tmpHorizBack=new z,this._tmpSun=new z,this._cacheDom(),this._populateClips(),this._bindEvents()}_cacheDom(){const t=e=>document.getElementById(e);this.dom={hudRoot:t("cosmos-hud"),drawer:t("photo-studio-drawer"),btnClosePhoto:t("btn-close-photo"),btnTogglePhoto:t("btn-toggle-photo"),letterTop:t("cinema-letterbox-top"),letterBottom:t("cinema-letterbox-bottom"),letterLeft:t("cinema-letterbox-left"),letterRight:t("cinema-letterbox-right"),vignetteEl:t("cinema-vignette"),shutterFlash:t("shutter-flash"),ctrlFov:t("ctrl-fov"),valFov:t("val-fov"),ctrlRoll:t("ctrl-roll"),valRoll:t("val-roll"),ctrlVig:t("ctrl-vig"),valVig:t("val-vig"),ctrlBloom:t("ctrl-bloom"),valBloom:t("val-bloom"),ctrlAspect:t("ctrl-aspect"),ctrlGrade:t("ctrl-grade"),ctrlClip:t("ctrl-clip"),ctrlFrame:t("ctrl-frame"),valFrame:t("val-frame"),btnFramePlay:t("btn-frame-play"),btnFrameFreeze:t("btn-frame-freeze"),ctrlYaw:t("ctrl-yaw"),valYaw:t("val-yaw"),btnSword:t("btn-photo-sword"),btnWings:t("btn-photo-wings"),btnBoard:t("btn-photo-board"),btnPalette:t("btn-photo-palette"),ctrlSunAz:t("ctrl-sun-az"),valSunAz:t("val-sun-az"),ctrlSunEl:t("ctrl-sun-el"),valSunEl:t("val-sun-el"),ctrlHaze:t("ctrl-haze"),valHaze:t("val-haze"),btnResetSun:t("btn-reset-sun"),ctrlWatermark:t("ctrl-watermark"),btnShutter:t("btn-shutter"),btnShutterMobile:t("btn-shutter-mobile"),btnPhotoCollapse:t("btn-photo-collapse"),photoTabs:Array.from(document.querySelectorAll(".photo-tab-btn")),albumModal:t("album-modal"),albumGrid:t("album-grid"),btnCloseAlbum:t("btn-close-album")}}_populateClips(){const t=this.dom.ctrlClip;if(!t)return;t.innerHTML="";const e=Array.isArray(bi)&&bi.length>0?bi:[{id:"__auto__",labelZh:"自动 (随状态)"}];for(const o of e){const a=document.createElement("option");a.value=o.id,a.textContent=o.labelZh||o.id,t.appendChild(a)}}_bindEvents(){var e,o,a,r,s,n,u,l,c,d,h,m,p,f,v,y,S,x,k,_,M,g,w,C,P,b,A;const t=this.dom;(e=t.drawer)==null||e.addEventListener("pointerdown",T=>T.stopPropagation()),(o=t.drawer)==null||o.addEventListener("wheel",T=>T.stopPropagation(),{passive:!0}),(a=t.btnClosePhoto)==null||a.addEventListener("click",()=>this.exit());for(const T of t.photoTabs||[])T.addEventListener("click",()=>{const F=T.dataset.photoTab||"lens";t.drawer&&(t.drawer.dataset.activeTab=F,t.drawer.classList.remove("is-collapsed")),t.btnPhotoCollapse&&(t.btnPhotoCollapse.textContent="收起调参");for(const L of t.photoTabs)L.classList.toggle("active",L===T)});if((r=t.btnPhotoCollapse)==null||r.addEventListener("click",()=>{if(!t.drawer)return;const T=t.drawer.classList.toggle("is-collapsed");t.btnPhotoCollapse.textContent=T?"展开调参":"收起调参"}),this.isMobile){t.btnWings&&(t.btnWings.textContent="星穹光翼");const T=(s=t.btnShutter)==null?void 0:s.querySelector("span");T&&(T.textContent="按下快门并保存高清图")}(n=t.ctrlFov)==null||n.addEventListener("input",()=>{this.fov=$.clamp(parseFloat(t.ctrlFov.value),10,100),t.valFov&&(t.valFov.textContent=`${Math.round(this.fov)}°`),this.camera.fov=this.fov,this.camera.updateProjectionMatrix()}),(u=t.ctrlRoll)==null||u.addEventListener("input",()=>{this.camRollDeg=$.clamp(parseFloat(t.ctrlRoll.value),-45,45),t.valRoll&&(t.valRoll.textContent=`${Math.round(this.camRollDeg)}°`),this._applyCameraEuler()}),(l=t.ctrlVig)==null||l.addEventListener("input",()=>{const T=$.clamp(parseFloat(t.ctrlVig.value),0,90);this.vignette=T/100,t.valVig&&(t.valVig.textContent=`${Math.round(T)}%`),this._applyPostEffects()}),(c=t.ctrlBloom)==null||c.addEventListener("input",()=>{this.bloomStrength=$.clamp(parseFloat(t.ctrlBloom.value),0,1.8),t.valBloom&&(t.valBloom.textContent=this.bloomStrength.toFixed(2)),this._applyPostEffects()}),(d=t.ctrlAspect)==null||d.addEventListener("change",()=>{this.aspect=t.ctrlAspect.value,this.applyAspectBars()}),(h=t.ctrlGrade)==null||h.addEventListener("change",()=>{this.grade=t.ctrlGrade.value,this._applyPostEffects()}),(m=t.ctrlClip)==null||m.addEventListener("change",()=>{this.clipId=t.ctrlClip.value,this._applyPose()}),(p=t.ctrlFrame)==null||p.addEventListener("input",()=>{this.frameNorm=$.clamp(parseFloat(t.ctrlFrame.value),0,1),this.framePaused=!0,this._syncFrameButtons(),this._applyPose()}),(f=t.btnFramePlay)==null||f.addEventListener("click",()=>{this.framePaused=!1,this._syncFrameButtons(),this._applyPose()}),(v=t.btnFrameFreeze)==null||v.addEventListener("click",()=>{var T,F;this.frameNorm=((F=(T=this.yijian)==null?void 0:T.avatarState)==null?void 0:F.clipNormalizedTime)??this.frameNorm,t.ctrlFrame&&(t.ctrlFrame.value=String(this.frameNorm)),this.framePaused=!0,this._syncFrameButtons(),this._applyPose()}),(y=t.ctrlYaw)==null||y.addEventListener("input",()=>{var T,F;this.heroYawDeg=parseFloat(t.ctrlYaw.value),t.valYaw&&(t.valYaw.textContent=`${Math.round(this.heroYawDeg)}°`),(F=(T=this.yijian)==null?void 0:T.setYaw)==null||F.call(T,$.degToRad(this.heroYawDeg))}),(S=t.btnSword)==null||S.addEventListener("click",()=>{var T,F;(F=(T=this.yijian)==null?void 0:T.toggleSwordSheathe)==null||F.call(T),this._syncHeroToggles()}),(x=t.btnWings)==null||x.addEventListener("click",()=>{var T,F;(F=(T=this.yijian)==null?void 0:T.toggleWings)==null||F.call(T),this._syncHeroToggles()}),(k=t.btnBoard)==null||k.addEventListener("click",()=>{var L,D,E;const T=((L=this.getCurrentMode)==null?void 0:L.call(this))||"orbit",F=this.surfboardOverride!==null?this.surfboardOverride:T==="surf"||T==="space"||T==="orbit";this.surfboardOverride=!F,(E=(D=this.yijian)==null?void 0:D.setSurfboardOverride)==null||E.call(D,this.surfboardOverride),this._syncHeroToggles()}),(_=t.btnPalette)==null||_.addEventListener("click",()=>{var T,F;(F=(T=this.yijian)==null?void 0:T.cycleWingPalette)==null||F.call(T),this.showToast("已切换光翼能量配色")}),(M=t.ctrlSunAz)==null||M.addEventListener("input",()=>{this.sunAzDeg=parseFloat(t.ctrlSunAz.value),t.valSunAz&&(t.valSunAz.textContent=`${Math.round(this.sunAzDeg)}°`),this._applyCelestialOverrides()}),(g=t.ctrlSunEl)==null||g.addEventListener("input",()=>{this.sunElDeg=parseFloat(t.ctrlSunEl.value),t.valSunEl&&(t.valSunEl.textContent=`${Math.round(this.sunElDeg)}°`),this._applyCelestialOverrides()}),(w=t.ctrlHaze)==null||w.addEventListener("input",()=>{this.hazeMult=parseFloat(t.ctrlHaze.value),t.valHaze&&(t.valHaze.textContent=`${this.hazeMult.toFixed(2)}x`),this._applyCelestialOverrides()}),(C=t.btnResetSun)==null||C.addEventListener("click",()=>{var T,F;(F=(T=this.worldClock)==null?void 0:T.resetPhotoCelestialToLive)==null||F.call(T),this._syncSunFromLiveClock(),this.showToast("已恢复当前星球实时天体光影")}),(P=t.btnShutter)==null||P.addEventListener("click",()=>this.capturePhoto()),(b=t.btnShutterMobile)==null||b.addEventListener("click",()=>this.capturePhoto()),(A=t.btnCloseAlbum)==null||A.addEventListener("click",()=>this.closeAlbum()),this._onResize=()=>{this.active&&this.applyAspectBars()},window.addEventListener("resize",this._onResize)}_buildSphericalCameraBasis(){var o;const t=(o=this.yijian)==null?void 0:o.localUp;t&&t.lengthSq()>.5?this.refUp.copy(t).normalize():this.refUp.set(0,1,0),this._tmpForward.set(0,0,-1).applyQuaternion(this.camera.quaternion).normalize();const e=$.clamp(this._tmpForward.dot(this.refUp),-.99,.99);this.camPitch=$.clamp(Math.asin(e),-1.48,1.48),this._tmpHorizFwd.copy(this._tmpForward).addScaledVector(this.refUp,-this._tmpForward.dot(this.refUp)),this._tmpHorizFwd.lengthSq()<1e-6&&(this._tmpRight.set(1,0,0).applyQuaternion(this.camera.quaternion),this._tmpHorizFwd.crossVectors(this.refUp,this._tmpRight),this._tmpHorizFwd.lengthSq()<1e-6&&this._tmpHorizFwd.set(0,0,-1)),this._tmpHorizFwd.normalize(),this._tmpHorizRight.crossVectors(this._tmpHorizFwd,this.refUp),this._tmpHorizRight.lengthSq()<1e-6&&this._tmpHorizRight.set(1,0,0),this._tmpHorizRight.normalize(),this._tmpHorizBack.copy(this._tmpHorizFwd).negate(),this._tmpMat4.makeBasis(this._tmpHorizRight,this.refUp,this._tmpHorizBack),this.basisQuat.setFromRotationMatrix(this._tmpMat4),this.camYaw=0,this.camRollDeg=0}enter(){var a,r,s,n,u,l,c,d,h,m,p;if(this.active)return;this.active=!0,this.savedCamPos.copy(this.camera.position),this.savedCamQuat.copy(this.camera.quaternion),this.savedCamFov=this.camera.fov;const t=(a=this.atmospherePipeline)==null?void 0:a.bloomPass,e=(s=(r=this.atmospherePipeline)==null?void 0:r.gradeWarpPass)==null?void 0:s.uniforms;this.savedBloomStrength=typeof(t==null?void 0:t.strength)=="number"?t.strength:.18,this.savedVignette=typeof((n=e==null?void 0:e.uVignette)==null?void 0:n.value)=="number"?e.uVignette.value:.08,this.savedGradeMode=typeof((u=e==null?void 0:e.uGradeMode)==null?void 0:u.value)=="number"?e.uGradeMode.value:0,this._buildSphericalCameraBasis(),this.fov=$.clamp(Math.round(this.camera.fov),10,100),this.bloomStrength=$.clamp(Math.max(.24,this.savedBloomStrength),0,1.8),(c=(l=this.worldClock)==null?void 0:l.enterPhotoMode)==null||c.call(l),this._populateClips();const o=((d=this.yijian)==null?void 0:d.avatarState)||{};this.clipId=o.activeClip||"__auto__",this.frameNorm=Number(o.clipNormalizedTime||0),this.framePaused=!!o.clipPaused,this.surfboardOverride=null,this.syncHeroYaw(),this._syncSunFromLiveClock(),this._syncAllUiControls(),this._applyPostEffects(),this.applyAspectBars(),(h=this.dom.hudRoot)==null||h.classList.add("photo-mode"),this.dom.drawer&&(this.dom.drawer.classList.remove("hidden","is-collapsed"),this.dom.drawer.dataset.activeTab||(this.dom.drawer.dataset.activeTab="lens")),this.dom.btnPhotoCollapse&&(this.dom.btnPhotoCollapse.textContent="收起调参"),(m=this.dom.btnTogglePhoto)==null||m.classList.add("active"),((p=this.worldClock)==null?void 0:p.pausedAt)!=null?this.showToast(this.isMobile?"时停旅拍 · 单指环视 / 双指推拉 · 调整后快门留影":"时停旅拍 · WASD 走位 · Q/E 降升 · H 隐藏界面 · 空格快门"):this.showToast(this.isMobile?"进入旅拍导演台 · 单指运镜 / 双指推拉":"进入旅拍导演台 · WASD/QE(沿局部天顶) 运镜 · Space 快门")}syncHeroYaw(){var e,o,a,r;const t=((o=(e=this.yijian)==null?void 0:e._computeYawFromHeading)==null?void 0:o.call(e))??((r=(a=this.yijian)==null?void 0:a.avatarState)==null?void 0:r.yaw)??0;this.heroYawDeg=Math.round($.radToDeg(t)),this.dom.ctrlYaw&&(this.dom.ctrlYaw.value=String(this.heroYawDeg)),this.dom.valYaw&&(this.dom.valYaw.textContent=`${this.heroYawDeg}°`)}exit(){var t,e,o,a,r,s,n,u,l,c,d,h;this.active&&(this.active=!1,(e=(t=this.worldClock)==null?void 0:t.exitPhotoMode)==null||e.call(t),(a=(o=this.yijian)==null?void 0:o.clearPhotoPose)==null||a.call(o),(s=(r=this.yijian)==null?void 0:r.setSurfboardOverride)==null||s.call(r,null),this.surfboardOverride=null,this.camera.position.copy(this.savedCamPos),this.camera.quaternion.copy(this.savedCamQuat),this.camera.fov=this.savedCamFov,this.camera.updateProjectionMatrix(),this.aspect="free",this.grade="none",this.vignette=this.savedVignette,this.bloomStrength=this.savedBloomStrength,(u=(n=this.atmospherePipeline)==null?void 0:n.setPostParams)==null||u.call(n,{bloomStrength:this.savedBloomStrength,vignette:this.savedVignette,gradeMode:this.savedGradeMode}),this.applyAspectBars(),(l=this.dom.hudRoot)==null||l.classList.remove("photo-mode"),(c=this.dom.drawer)==null||c.classList.add("hidden"),(d=this.dom.btnTogglePhoto)==null||d.classList.remove("active"),((h=this.worldClock)==null?void 0:h.pausedAt)!=null?this.showToast(this.isMobile?"仍在时停 · 点击右上角播放图标恢复时间":"仍在时停 · K 继续"):this.showToast("已退出导演台并恢复实时星钟"))}toggle(){this.active?this.exit():this.enter()}isActive(){return this.active}_syncSunFromLiveClock(){var o,a,r;const t=(o=this.getCurrentPlanetSpec)==null?void 0:o.call(this);if(this.sunAzDeg=0,this.hazeMult=1,t&&((a=this.worldClock)!=null&&a.getSunDirection)){this.worldClock.getSunDirection(t,this._tmpSun);const s=(r=this.yijian)!=null&&r.localUp&&this.yijian.localUp.lengthSq()>.5?this.yijian.localUp:this.refUp,n=$.clamp(this._tmpSun.dot(s),-1,1),u=Math.asin(n);this.sunElDeg=Math.round($.clamp($.radToDeg(u),-12,82))}else this.sunElDeg=28;const e=this.dom;e.ctrlSunAz&&(e.ctrlSunAz.value=String(this.sunAzDeg)),e.valSunAz&&(e.valSunAz.textContent=`${this.sunAzDeg}°`),e.ctrlSunEl&&(e.ctrlSunEl.value=String(this.sunElDeg)),e.valSunEl&&(e.valSunEl.textContent=`${this.sunElDeg}°`),e.ctrlHaze&&(e.ctrlHaze.value=String(this.hazeMult)),e.valHaze&&(e.valHaze.textContent=`${this.hazeMult.toFixed(2)}x`)}_syncAllUiControls(){const t=this.dom;t.ctrlFov&&(t.ctrlFov.value=String(this.fov)),t.valFov&&(t.valFov.textContent=`${Math.round(this.fov)}°`),t.ctrlRoll&&(t.ctrlRoll.value=String(this.camRollDeg)),t.valRoll&&(t.valRoll.textContent=`${Math.round(this.camRollDeg)}°`),t.ctrlVig&&(t.ctrlVig.value=String(Math.round(this.vignette*100))),t.valVig&&(t.valVig.textContent=`${Math.round(this.vignette*100)}%`),t.ctrlBloom&&(t.ctrlBloom.value=String(this.bloomStrength)),t.valBloom&&(t.valBloom.textContent=this.bloomStrength.toFixed(2)),t.ctrlAspect&&(t.ctrlAspect.value=this.aspect),t.ctrlGrade&&(t.ctrlGrade.value=this.grade),t.ctrlClip&&(t.ctrlClip.value=this.clipId),t.ctrlFrame&&(t.ctrlFrame.value=String(this.frameNorm)),this._syncFrameButtons(),this._syncHeroToggles()}_syncFrameButtons(){var e,o,a,r;const t=this.dom;this.framePaused?((e=t.btnFramePlay)==null||e.classList.remove("active"),(o=t.btnFrameFreeze)==null||o.classList.add("active"),t.valFrame&&(t.valFrame.textContent=`${(this.frameNorm*100).toFixed(1)}%`)):((a=t.btnFramePlay)==null||a.classList.add("active"),(r=t.btnFrameFreeze)==null||r.classList.remove("active"),t.valFrame&&(t.valFrame.textContent="实时"))}_syncHeroToggles(){var o,a;const t=((o=this.yijian)==null?void 0:o.avatarState)||{},e=this.dom;if(e.btnSword&&(e.btnSword.classList.toggle("active",!!t.swordSheathed),e.btnSword.textContent=this.isMobile?t.swordSheathed?"已收剑":"持剑在手":t.swordSheathed?"已收剑 [I]":"持剑在手 [I]"),e.btnWings&&e.btnWings.classList.toggle("active",!!t.wingsDeployed),e.btnBoard){const r=((a=this.getCurrentMode)==null?void 0:a.call(this))||"orbit",s=this.surfboardOverride!==null?this.surfboardOverride:r==="surf"||r==="space"||r==="orbit";e.btnBoard.classList.toggle("active",!!s)}}_applyPose(){var t,e;(e=(t=this.yijian)==null?void 0:t.setPhotoPose)==null||e.call(t,this.clipId,this.frameNorm,this.framePaused)}_applyCelestialOverrides(){var t,e;(e=(t=this.worldClock)==null?void 0:t.setPhotoOverrides)==null||e.call(t,{sunAzimuthOffsetDeg:this.sunAzDeg,sunElevationOverrideDeg:this.sunElDeg,hazeMultiplier:this.hazeMult})}_applyPostEffects(){var t,e;(e=(t=this.atmospherePipeline)==null?void 0:t.setPostParams)==null||e.call(t,{bloomStrength:this.bloomStrength,vignette:this.active?this.vignette:this.savedVignette,gradeMode:jp[this.grade]??0}),this.dom.vignetteEl&&(this.dom.vignetteEl.style.opacity="0")}applyAspectBars(){const t=this.dom,e=sc[this.aspect]??null;let o=0,a=0;if(e&&window.innerHeight>0&&window.innerWidth>0){const r=window.innerWidth/window.innerHeight;r>e?a=Math.max(0,(window.innerWidth-window.innerHeight*e)*.5):r<e&&(o=Math.max(0,(window.innerHeight-window.innerWidth/e)*.5))}t.letterTop&&(t.letterTop.style.height=`${o}px`),t.letterBottom&&(t.letterBottom.style.height=`${o}px`),t.letterLeft&&(t.letterLeft.style.width=`${a}px`),t.letterRight&&(t.letterRight.style.width=`${a}px`)}_applyCameraEuler(){this._tmpEuler.set(this.camPitch,this.camYaw,$.degToRad(this.camRollDeg),"YXZ"),this._tmpQuat.setFromEuler(this._tmpEuler),this.camera.quaternion.copy(this.basisQuat).multiply(this._tmpQuat)}update(t,e){var h,m,p,f,v;if(!this.active)return;const o=Math.min(t,.05),a=((m=(h=this.yijian)==null?void 0:h.getFlightTelemetry)==null?void 0:m.call(h))||{},r=Number.isFinite(a.altitudeM)?a.altitudeM:0,s=((p=this.worldClock)==null?void 0:p.pausedAt)!=null,n=!s&&(r>4200||(((f=this.getCurrentMode)==null?void 0:f.call(this))||"")==="orbit");if((v=this.yijian)!=null&&v.localUp&&this.yijian.localUp.lengthSq()>.5&&this.refUp.copy(this.yijian.localUp).normalize(),e.lookDx||e.lookDy){const y=e.touchLookActive?2.6/Math.max(320,Math.min(window.innerWidth||390,window.innerHeight||844)):.0032;this.camYaw-=e.lookDx*y,this.camPitch=$.clamp(this.camPitch-e.lookDy*y,-1.48,1.48),e.lookDx=0,e.lookDy=0}if(this._applyCameraEuler(),this._tmpForward.set(0,0,-1).applyQuaternion(this.camera.quaternion).normalize(),this._tmpRight.set(1,0,0).applyQuaternion(this.camera.quaternion).normalize(),this._tmpUp.set(0,1,0).applyQuaternion(this.camera.quaternion).normalize(),e.panDx||e.panDy){const y=n?.12:.032;this.camera.position.addScaledVector(this._tmpRight,-e.panDx*y),this.camera.position.addScaledVector(this._tmpUp,e.panDy*y),e.panDx=0,e.panDy=0}if(e.wheelDelta||e.pinchDelta){const y=s?.004:n?.06:.024;if(e.wheelDelta&&(this.camera.position.addScaledVector(this._tmpForward,-e.wheelDelta*y),e.wheelDelta=0),e.pinchDelta){const S=s?.014:n?.16:.05;this.camera.position.addScaledVector(this._tmpForward,-e.pinchDelta*S),e.pinchDelta=0}}const u=s?{}:e.keys||{},l=!!(u.ShiftLeft||u.ShiftRight),d=$.lerp(18,92,$.smoothstep(r,80,4500))*(l?3.2:1)*o;u.KeyW&&this.camera.position.addScaledVector(this._tmpForward,d),u.KeyS&&this.camera.position.addScaledVector(this._tmpForward,-d),u.KeyD&&this.camera.position.addScaledVector(this._tmpRight,d),u.KeyA&&this.camera.position.addScaledVector(this._tmpRight,-d),u.KeyE&&this.camera.position.addScaledVector(this.refUp,d),u.KeyQ&&this.camera.position.addScaledVector(this.refUp,-d),Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}async capturePhoto(){var _,M,g,w,C,P,b,A,T;if(!this.renderer||!this.atmospherePipeline||!this.scene)return;const t=((M=(_=this.worldClock)==null?void 0:_.getSimTime)==null?void 0:M.call(_))??Date.now()*.001,e=((g=this.getShaderTimeSec)==null?void 0:g.call(this))??(t%3600+3600)%3600;this.atmospherePipeline.render(this.scene,this.camera,e);const o=this.renderer.domElement,a=o.width,r=o.height;if(!a||!r)return;const s=sc[this.aspect]??null;let n=0,u=0,l=a,c=r;if(s){const F=a/r;F>s?(l=Math.round(r*s),n=Math.round((a-l)*.5)):F<s&&(c=Math.round(a/s),u=Math.round((r-c)*.5))}const d=document.createElement("canvas");d.width=l,d.height=c;const h=d.getContext("2d");if(!h)return;h.drawImage(o,n,u,l,c,0,0,l,c);const m=((w=this.getCurrentPlanetSpec)==null?void 0:w.call(this))||{seed:"UNKNOWN",nameZh:"未知星域",skyMegastructure:{nameZh:""}};if((C=this.dom.ctrlWatermark)!=null&&C.checked){const F=((P=m.skyMegastructure)==null?void 0:P.nameZh)||"",L=F?`${m.nameZh} · ${m.seed} · ${F}`:`${m.nameZh} · ${m.seed}`,D=Math.max(18,Math.round(Math.min(l,c)*.026)),E=Math.max(13,Math.round(Math.min(l,c)*.019));h.save(),h.font=`500 ${E}px "PingFang SC", "Microsoft YaHei", Consolas, monospace`,h.textAlign="right",h.textBaseline="bottom",h.shadowColor="rgba(0, 0, 0, 0.85)",h.shadowBlur=10,h.fillStyle="rgba(238, 246, 255, 0.86)",h.fillText(L,l-D,c-D);const R=h.measureText(L).width;h.strokeStyle="rgba(88, 232, 255, 0.65)",h.lineWidth=Math.max(1.5,E*.09),h.beginPath(),h.moveTo(l-D-R,c-D-E-6),h.lineTo(l-D,c-D-E-6),h.stroke(),h.restore()}this.dom.shutterFlash&&((b=this.onShutter)==null||b.call(this),this.dom.shutterFlash.classList.add("flash"),requestAnimationFrame(()=>{requestAnimationFrame(()=>{var F;(F=this.dom.shutterFlash)==null||F.classList.remove("flash")})}));const p=Date.now(),v=`megacosmos_${String(m.seed||"COSMOS").replace(/[^a-zA-Z0-9_-]/g,"_")}_${p}.png`;d.toBlob(F=>{if(!F)return;const L=URL.createObjectURL(F);this.isMobile?this._openMobilePhotoPreview(F,L,v):(wi(L,v),setTimeout(()=>URL.revokeObjectURL(L),4e3))},"image/png");const S=Math.min(1,512/l),x=document.createElement("canvas");x.width=Math.max(1,Math.round(l*S)),x.height=Math.max(1,Math.round(c*S));const k=x.getContext("2d");if(k){k.drawImage(d,0,0,x.width,x.height);const F=x.toDataURL("image/webp",.82),L={id:`${p}_${Math.random().toString(36).slice(2,7)}`,seed:m.seed,planetName:m.nameZh,megaName:((A=m.skyMegastructure)==null?void 0:A.nameZh)||"星海奇观",mode:((T=this.getCurrentMode)==null?void 0:T.call(this))||"orbit",timestamp:p,thumbDataUrl:F};try{await qp(L),this.albumOpen&&await this.renderAlbumGrid(),this.showToast(`已定格「${m.nameZh}」并存入星海相册`)}catch(D){console.warn("Album IndexedDB save failed:",D),this.showToast("已下载高清成片（相册本地存储受限）")}}}_openMobilePhotoPreview(t,e,o){if(!this._mobilePreview){const r=document.createElement("div");r.id="mobile-photo-preview",r.className="cosmos-modal mobile-photo-modal hidden",r.innerHTML=`
        <div class="modal-card mobile-photo-card">
          <div class="modal-header">
            <div>
              <div class="modal-title">旅拍成片已定格</div>
              <div class="modal-sub">长按下方图片可保存至手机相册</div>
            </div>
            <button id="btn-close-mob-photo" class="close-btn" type="button" aria-label="关闭预览"><svg class="ui-svg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.8 6.8 L17.2 17.2 M17.2 6.8 L6.8 17.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
          </div>
          <div class="mob-photo-frame">
            <img id="mob-photo-img" alt="旅拍成片" />
          </div>
          <div class="mob-photo-actions">
            <button id="btn-mob-photo-share" type="button" class="shutter-btn">分享 / 存相册</button>
            <button id="btn-mob-photo-dl" type="button" class="mini-btn">直接下载</button>
          </div>
        </div>
      `,document.body.appendChild(r);const s=r.querySelector("#mob-photo-img"),n=r.querySelector("#btn-close-mob-photo"),u=r.querySelector("#btn-mob-photo-share"),l=r.querySelector("#btn-mob-photo-dl"),c={modal:r,img:s,btnShare:u,btnDl:l,currentUrl:"",currentBlob:null,currentFile:""},d=()=>{r.classList.add("hidden"),c.currentUrl&&(URL.revokeObjectURL(c.currentUrl),c.currentUrl=""),c.currentBlob=null};n==null||n.addEventListener("click",d),r.addEventListener("click",h=>{h.target===r&&d()}),l==null||l.addEventListener("click",()=>{c.currentUrl&&wi(c.currentUrl,c.currentFile||"cosmos.png")}),u==null||u.addEventListener("click",async()=>{if(!(!c.currentBlob||typeof(navigator==null?void 0:navigator.share)!="function"))try{const h=new File([c.currentBlob],c.currentFile||"cosmos.png",{type:"image/png"});!navigator.canShare||navigator.canShare({files:[h]})?await navigator.share({files:[h],title:"大荒星途旅拍"}):this.showToast("当前浏览器不支持系统分享，请长按图片保存")}catch{}}),this._mobilePreview=c}const a=this._mobilePreview;a.currentUrl&&a.currentUrl!==e&&URL.revokeObjectURL(a.currentUrl),a.currentUrl=e,a.currentBlob=t,a.currentFile=o,a.img&&(a.img.src=e),a.btnShare&&a.btnShare.classList.toggle("hidden",typeof(navigator==null?void 0:navigator.share)!="function"),a.modal.classList.remove("hidden")}async openAlbum(){var t;this.albumOpen=!0,(t=this.dom.albumModal)==null||t.classList.remove("hidden"),await this.renderAlbumGrid()}closeAlbum(){var t;this.albumOpen=!1,(t=this.dom.albumModal)==null||t.classList.add("hidden")}toggleAlbum(){this.albumOpen?this.closeAlbum():this.openAlbum()}isAlbumOpen(){return this.albumOpen}async renderAlbumGrid(){const t=this.dom.albumGrid;if(!t)return;let e=[];try{e=await $p()}catch(o){console.warn("Album load error:",o)}if(t.innerHTML="",!e.length){const o=document.createElement("div");o.className="album-empty",o.textContent=this.isMobile?"相册尚空 · 点击右上角相机图标并拍摄留影，将宇宙奇观与星系种子永久留存":"相册尚空 · 按 [P] 打开旅拍导演台并按下快门 [Space]，将宇宙奇观与坐标种子永久留存",t.appendChild(o);return}for(const o of e){const a=document.createElement("div");a.className="album-item";const r=document.createElement("img");r.src=o.thumbDataUrl,r.alt=`${o.planetName||""} ${o.seed||""}`,a.appendChild(r);const s=document.createElement("div");s.className="album-meta";const n=document.createElement("div");n.className="album-title",n.textContent=`${o.planetName||"未知星球"} · ${o.seed||""}`;const u=document.createElement("div");u.className="album-sub",u.textContent=`${o.megaName||""} · ${Qp(o.timestamp)}`;const l=document.createElement("div");l.className="album-btns";const c=document.createElement("button");c.textContent="一念重游",c.title=`跃迁至 ${o.seed}`,c.addEventListener("click",()=>{var m;this.closeAlbum(),this.active&&this.exit(),(m=this.onRequestWarpSeed)==null||m.call(this,o.seed)});const d=document.createElement("button");d.textContent="导出",d.addEventListener("click",()=>{const m=String(o.seed||"COSMOS").replace(/[^a-zA-Z0-9_-]/g,"_");wi(o.thumbDataUrl,`taixu_${m}_${o.timestamp}.webp`)});const h=document.createElement("button");h.className="del",h.textContent="删除",h.addEventListener("click",async()=>{try{await Xp(o.id),await this.renderAlbumGrid()}catch(m){console.warn("Delete photo failed:",m)}}),l.appendChild(c),l.appendChild(d),l.appendChild(h),s.appendChild(n),s.appendChild(u),s.appendChild(l),a.appendChild(s),t.appendChild(a)}}dispose(){window.removeEventListener("resize",this._onResize)}}const sr=8;class Jp{constructor(t){this.hero=t,this.origin=t.group.position.clone(),this.rotation=t.group.quaternion.clone(),this.heading=t.headingDir.clone(),this.yaw=t.avatarState.yaw,this.forward=new z,this.right=new z,this.step=new z,this.next=new z}update(t,e,o,a){const{keys:r,moveX:s,moveY:n,up:u,down:l}=e,c=s+ +!!r.KeyD-+!!r.KeyA,d=n+ +!!r.KeyW-+!!r.KeyS,h=Number(u||!!r.KeyE)-Number(l||!!r.KeyQ);if(!c&&!d&&!h)return!1;const{hero:m,forward:p,right:f,step:v,next:y,origin:S}=this,x=m.localUp;o.getWorldDirection(p).projectOnPlane(x),p.lengthSq()<1e-6&&(f.set(1,0,0).applyQuaternion(o.quaternion),p.crossVectors(x,f)),p.normalize(),f.crossVectors(p,x).normalize(),v.copy(p).multiplyScalar(d).addScaledVector(f,c),v.lengthSq()>1e-6&&(m._rotateHeadingToward(v,1-Math.exp(-8*t)),m.avatarState.yaw=m._computeYawFromHeading(),m._applyGroupOrientation());const k=r.ShiftLeft||r.ShiftRight?.6:2.4;v.addScaledVector(x,h).clampLength(0,1).multiplyScalar(t*k),y.copy(m.group.position).add(v).sub(S).clampLength(0,sr).add(S);const _=a(y,y.length());return _.altitude<0&&y.addScaledVector(_.upNormal,-_.altitude),y.distanceToSquared(S)<=sr**2+1e-8&&(m.group.position.copy(y),y.toArray(m.avatarState.position)),!0}restore(){const{hero:t}=this;t.group.position.copy(this.origin),this.origin.toArray(t.avatarState.position),t.group.quaternion.copy(this.rotation),t.headingDir.copy(this.heading),t.avatarState.yaw=this.yaw}}const tf=[{keys:"WASD + 鼠标拖拽",desc:"左键自由环视，保持航向 · 右键拖动调整航向"},{keys:"Shift",desc:"御剑加力 / 音障再入推进"},{keys:"J",desc:"太空 24 km/s 脉冲跃行（自由飞往邻近星体）"},{keys:"点击星球 / E / O",desc:"锁定探测巨构、俯冲降落星球或一键升空入轨"},{keys:"F",desc:"切换赛博御剑飞行 / 地表步行踏勘"},{keys:"I / G",desc:"切换身后剑匣展开与光翼形态"},{keys:"M",desc:"打开无限宇宙星图，自由漫游并跃迁至任意星系"},{keys:"P / B",desc:"打开旅拍相机（自由构图与时间轴）与旅拍相册"}],ef=[{keys:"左下浮动摇杆",desc:"轻推慢行 · 推至外圈金环自动加力冲刺"},{keys:"右侧划屏 / 双指",desc:"单指划屏环视运镜 · 双指捏合缩放焦距"},{keys:"右下矢量轮盘",desc:"蓄力剑气斩 / 升降 / 光翼 / 御剑 / 脉冲 / 升空着陆"},{keys:"右上星仪图标",desc:"依次为宇宙星图 · 旅拍导演台 · 时停定格 · 更多功能"},{keys:"星图手势",desc:"单指拖动漫游无限宇宙 · 双指缩放 · 轻点星辰选定跃迁"},{keys:"旅拍手势",desc:"支持镜头/姿态/天时分页切换，可收起调参纯享取景快门"}];class of{constructor(t){this.opts=t,this._open=!1,this._canDismiss=!1,this._hasStartedOnce=!1,this._activeIndex=0,this._activeDrawer=null,this._menuButtons=[],this._buildDom(),this._bindEvents()}_buildDom(){const t=document.createElement("div");t.id="cosmos-title-screen",t.className="cosmos-title-screen hidden",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-label","大荒星途主菜单"),t.innerHTML=`
      <div class="cosmos-title-backdrop"></div>
      <button id="btn-title-resume" class="cosmos-title-resume hidden" type="button">${this.opts.isMobile?"返回星域":"返回星域 [Esc]"}</button>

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
          <button id="btn-title-drawer-close" class="close-btn" type="button" aria-label="关闭抽屉"><svg class="ui-svg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.8 6.8 L17.2 17.2 M17.2 6.8 L6.8 17.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
        </div>
        <div class="cosmos-title-drawer-body" id="title-drawer-body"></div>
      </aside>
    `,document.body.appendChild(t),this.root=t,this.stageEl=t.querySelector(".cosmos-title-stage"),this.resumeBtn=t.querySelector("#btn-title-resume"),this.drawerEl=t.querySelector("#cosmos-title-drawer"),this.drawerTitleEl=t.querySelector("#title-drawer-title"),this.drawerSubEl=t.querySelector("#title-drawer-sub"),this.drawerBodyEl=t.querySelector("#title-drawer-body"),this.drawerCloseBtn=t.querySelector("#btn-title-drawer-close"),this.startLabelEl=t.querySelector("#title-start-label"),this.startTagEl=t.querySelector("#title-start-tag"),this.presetsTagEl=t.querySelector("#title-presets-tag"),this.albumTagEl=t.querySelector("#title-album-tag"),this._menuButtons=Array.from(t.querySelectorAll(".cosmos-title-item")),this._setFocusIndex(0)}_bindEvents(){var e,o;const t=a=>a.stopPropagation();for(const a of[this.stageEl,this.drawerEl,this.resumeBtn])a==null||a.addEventListener("pointerdown",t),a==null||a.addEventListener("wheel",t,{passive:!0});this.root.addEventListener("pointerdown",a=>{var r,s;if(this._open&&this._activeDrawer){const n=(r=this.stageEl)==null?void 0:r.contains(a.target),u=(s=this.drawerEl)==null?void 0:s.contains(a.target);!n&&!u&&this._closeDrawer()}}),(e=this.resumeBtn)==null||e.addEventListener("click",()=>{var a,r;this.resumeBtn.blur(),this._canDismiss&&(this.close(),this.opts.onResumeExplore?this.opts.onResumeExplore():(r=(a=this.opts).onStartExplore)==null||r.call(a))}),(o=this.drawerCloseBtn)==null||o.addEventListener("click",()=>{this.drawerCloseBtn.blur(),this._closeDrawer()}),this._menuButtons.forEach((a,r)=>{a.addEventListener("mouseenter",()=>{var s,n;this._activeIndex!==r&&((n=(s=this.opts).onUiHover)==null||n.call(s)),this._setFocusIndex(r)}),a.addEventListener("click",()=>{var s,n;a.blur(),(n=(s=this.opts).onUiClick)==null||n.call(s),this._setFocusIndex(r),this._activateAction(a.dataset.action)})}),this._onKeyDown=a=>{var n,u,l,c,d,h,m,p,f,v,y;if(!this._open||a.isComposing||a.keyCode===229)return;const r=(n=document.activeElement)==null?void 0:n.tagName;if(r==="INPUT"||r==="TEXTAREA"||r==="SELECT"){a.code==="Escape"&&(a.preventDefault(),a.stopPropagation(),(l=(u=document.activeElement)==null?void 0:u.blur)==null||l.call(u));return}if(a.code==="ArrowUp"||a.code==="KeyW")a.preventDefault(),a.stopPropagation(),(d=(c=this.opts).onUiHover)==null||d.call(c),this._setFocusIndex((this._activeIndex-1+this._menuButtons.length)%this._menuButtons.length);else if(a.code==="ArrowDown"||a.code==="KeyS")a.preventDefault(),a.stopPropagation(),(m=(h=this.opts).onUiHover)==null||m.call(h),this._setFocusIndex((this._activeIndex+1)%this._menuButtons.length);else if(a.code==="Enter"||a.code==="Space"){a.preventDefault(),a.stopPropagation(),(f=(p=this.opts).onUiClick)==null||f.call(p);const S=this._menuButtons[this._activeIndex];S&&this._activateAction(S.dataset.action)}else a.code==="Escape"&&(a.preventDefault(),a.stopPropagation(),this._activeDrawer?this._closeDrawer():this._canDismiss&&(this.close(),this.opts.onResumeExplore?this.opts.onResumeExplore():(y=(v=this.opts).onStartExplore)==null||y.call(v)))},window.addEventListener("keydown",this._onKeyDown,!0)}_setFocusIndex(t){this._activeIndex=Math.max(0,Math.min(this._menuButtons.length-1,t)),this._menuButtons.forEach((e,o)=>{e.classList.toggle("is-active",o===this._activeIndex)})}_activateAction(t){var e,o,a,r,s,n,u,l,c,d;switch(t){case"start":this._hasStartedOnce=!0,this.close(),(o=(e=this.opts).onStartExplore)==null||o.call(e);break;case"random":this._hasStartedOnce=!0,this.close(),(r=(a=this.opts).onRandomStart)==null||r.call(a);break;case"starmap":this._hasStartedOnce=!0,this.close(),(n=(s=this.opts).onOpenStarMap)==null||n.call(s);break;case"album":this._hasStartedOnce=!0,this.close(),(l=(u=this.opts).onOpenAlbum)==null||l.call(u);break;case"settings":this._hasStartedOnce=!0,this.close(),(d=(c=this.opts).onOpenSettings)==null||d.call(c);break;case"controls":this._toggleDrawer("controls");break}}_toggleDrawer(t){var e;if(this._activeDrawer===t){this._closeDrawer();return}this._activeDrawer=t,this._syncMenuDrawerHighlight(),t==="presets"?this._renderPresetsDrawer():t==="controls"&&this._renderControlsDrawer(),(e=this.drawerEl)==null||e.classList.remove("hidden")}_closeDrawer(){var t;this._activeDrawer=null,this._syncMenuDrawerHighlight(),(t=this.drawerEl)==null||t.classList.add("hidden")}_syncMenuDrawerHighlight(){this._menuButtons.forEach(t=>{const e=t.dataset.action;t.classList.toggle("is-drawer-open",!!this._activeDrawer&&e===this._activeDrawer)})}_renderPresetsDrawer(){var u,l,c;if(!this.drawerBodyEl)return;const t=(l=(u=this.opts).getCurrentSpec)==null?void 0:l.call(u),e=this.opts.presets||[];this.drawerTitleEl&&(this.drawerTitleEl.textContent="已知奇观星图"),this.drawerSubEl&&(this.drawerSubEl.textContent=`输入任意星域种子或选择 ${e.length} 处精选奇观坐标`),this.drawerBodyEl.innerHTML="";const o=document.createElement("div");o.className="title-seed-row";const a=document.createElement("input");a.id="title-seed-input",a.type="text",a.maxLength=24,a.placeholder="输入种子如 YG-4092 / PENROSE-0001",a.value=(t==null?void 0:t.seed)||"YG-4092";const r=document.createElement("button");r.id="btn-title-seed-go",r.type="button",r.className="glass-btn accent",r.textContent="跃迁进入";const s=()=>{var h,m;const d=a.value.trim();d&&(this._hasStartedOnce=!0,this.close(),(m=(h=this.opts).onSelectPresetSeed)==null||m.call(h,d))};r.addEventListener("click",()=>{r.blur(),s()}),a.addEventListener("keydown",d=>{d.isComposing||d.keyCode===229||d.key==="Enter"&&(d.preventDefault(),d.stopPropagation(),s())}),o.appendChild(a),o.appendChild(r),this.drawerBodyEl.appendChild(o);const n=document.createElement("div");n.className="title-preset-list";for(const d of e){const h=document.createElement("button");h.type="button",h.className="title-preset-item",h.dataset.presetSeed=d.seed,((c=t==null?void 0:t.seed)==null?void 0:c.toUpperCase())===d.seed.toUpperCase()&&h.classList.add("is-current");const m=document.createElement("div");m.className="title-preset-top";const p=document.createElement("span");p.className="title-preset-name",p.textContent=d.title;const f=document.createElement("span");f.className="title-preset-seed",f.textContent=d.seed,m.appendChild(p),m.appendChild(f);const v=document.createElement("div");v.className="title-preset-sub",v.textContent=d.subtitle,h.appendChild(m),h.appendChild(v),h.addEventListener("click",()=>{var y,S;h.blur(),this._hasStartedOnce=!0,this.close(),(S=(y=this.opts).onSelectPresetSeed)==null||S.call(y,d.seed)}),n.appendChild(h)}this.drawerBodyEl.appendChild(n)}_renderControlsDrawer(){if(!this.drawerBodyEl)return;this.drawerTitleEl&&(this.drawerTitleEl.textContent="御剑飞行与旅拍指南"),this.drawerSubEl&&(this.drawerSubEl.textContent="所有星体皆可自由抵达、无缝降落与实景旅拍"),this.drawerBodyEl.innerHTML="";const t=document.createElement("div");t.className="title-controls-list";const e=this.opts.isMobile?ef:tf;for(const o of e){const a=document.createElement("div");a.className="title-control-row";const r=document.createElement("kbd");r.className="title-control-key",r.textContent=o.keys;const s=document.createElement("span");s.className="title-control-desc",s.textContent=o.desc,a.appendChild(r),a.appendChild(s),t.appendChild(a)}this.drawerBodyEl.appendChild(t)}refreshMeta(){var t,e,o,a;if((e=(t=this.opts).getCurrentSpec)==null||e.call(t),this.startLabelEl&&(this.startLabelEl.textContent="开始星途"),this.startTagEl&&(this.startTagEl.textContent="随机降临巨构星球"),this.presetsTagEl&&(this.presetsTagEl.textContent=`${(this.opts.presets||[]).length} 处坐标`),this.albumTagEl){const r=Number(((a=(o=this.opts).getAlbumCount)==null?void 0:a.call(o))||0);this.albumTagEl.textContent=`${r} 张留影`}this._open&&this._activeDrawer==="presets"&&this._renderPresetsDrawer()}open(t={}){var e,o,a;this._canDismiss=!!t.canDismiss,this._canDismiss&&(this._hasStartedOnce=!0),this._open=!0,this._closeDrawer(),this.refreshMeta(),(e=this.resumeBtn)==null||e.classList.toggle("hidden",!this._canDismiss),this.root.classList.remove("hidden"),(a=(o=this.opts).onOpenChange)==null||a.call(o,!0)}close(){var t,e;this._open&&(this._open=!1,this._closeDrawer(),this.root.classList.add("hidden"),(e=(t=this.opts).onOpenChange)==null||e.call(t,!1))}isOpen(){return this._open}dispose(){var t;window.removeEventListener("keydown",this._onKeyDown,!0),(t=this.root)==null||t.remove()}}const eo=220,Zo=660,nc="cosmos_visited_systems_v1",_i=["天枢","天璇","天玑","天权","玉衡","开阳","瑶光","紫微","织女","牛郎","参宿","心宿","轩辕","太白","南门","北落","勾陈","文昌","老人","角宿","氐宿","昴宿","毕宿","虚宿"],is=[{id:"O",labelZh:"O型蓝巨星",weight:.05,rgb:[148,206,255],radius:4.8},{id:"B",labelZh:"B型蓝白星",weight:.1,rgb:[182,224,255],radius:4.1},{id:"A",labelZh:"A型白星",weight:.14,rgb:[236,246,255],radius:3.6},{id:"F",labelZh:"F型黄白星",weight:.16,rgb:[255,246,214],radius:3.3},{id:"G",labelZh:"G型黄矮星",weight:.22,rgb:[255,224,146],radius:3.1},{id:"K",labelZh:"K型橙矮星",weight:.17,rgb:[255,178,108],radius:2.8},{id:"M",labelZh:"M型红矮星",weight:.1,rgb:[255,118,96],radius:2.4},{id:"BINARY",labelZh:"双星系统",weight:.06,rgb:[134,238,255],radius:4.2}],af=[{cx:0,cy:0,seed:"YG-4092",dx:0,dy:0,spectralIdx:4},{cx:1,cy:-1,seed:"HALO-801",dx:.22,dy:-.18,spectralIdx:1},{cx:-1,cy:1,seed:"RINGWORLD-88",dx:-.26,dy:.14,spectralIdx:2},{cx:2,cy:1,seed:"DYSON-1024",dx:.12,dy:-.24,spectralIdx:4},{cx:-2,cy:-1,seed:"PENROSE-0001",dx:-.18,dy:-.12,spectralIdx:6},{cx:0,cy:2,seed:"SWARM-1088",dx:.28,dy:.16,spectralIdx:5},{cx:-2,cy:2,seed:"ONEILL-42",dx:-.14,dy:.24,spectralIdx:3},{cx:3,cy:-1,seed:"TORUS-777",dx:-.2,dy:.22,spectralIdx:7},{cx:-1,cy:-3,seed:"ELEVATOR-7318",dx:.16,dy:-.26,spectralIdx:1},{cx:2,cy:-3,seed:"CITADEL-8808",dx:-.22,dy:.1,spectralIdx:3},{cx:1,cy:3,seed:"BLAME-9000",dx:.08,dy:-.2,spectralIdx:0}],d0=new Map,h0=new Map;for(const i of af)d0.set(`${i.cx},${i.cy}`,i),h0.set(i.seed.toUpperCase(),i);function Be(i,t,e=0){let o=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1442695041);return o=o^o>>>13|0,o=Math.imul(o,1274126177),o=(o^o>>>16)>>>0,o/4294967296}function sf(i){let t=0;for(let e=0;e<is.length;e++)if(t+=is[e].weight,i<=t)return is[e];return is[4]}function ic(i,t,e){const o=Math.abs(i);return`${i>=0?t:e}${String(o).padStart(3,"0")}`}function vn(i,t,e,o,a,r=-1){const s=r>=0&&r<is.length?is[r]:sf(o),n=_i[Math.floor(a*_i.length)%_i.length],u=String(100+Math.floor(Be(Math.round(t),Math.round(e),91)*900)%900);return{seed:i,wx:t,wy:e,catalogName:`${n}-${u}`,spectralClass:s.id,spectralLabelZh:s.labelZh,rgb:s.rgb,radius:s.radius}}function nf(i,t){const e=Math.hypot(i,t),o=Math.atan2(t,i),a=.5+.5*Math.sin(o*2-e*.0042+Math.cos(i*.0011)*.9),r=.5+.5*Math.sin(i*.0021+.7)*Math.cos(t*.0019-.4);return .35+.42*a+.23*r}class rf{constructor(t){var e,o;this.opts=t,this.canvas=t.canvas,this.ctx=((e=this.canvas)==null?void 0:e.getContext("2d"))||null,this._open=!1,this._rafId=0,this._width=800,this._height=520,this._dpr=Math.min(2,window.devicePixelRatio||1),this.camX=0,this.camY=0,this.zoom=1.05,this.velX=0,this.velY=0,this._dragging=!1,this._dragMovedSq=0,this._lastPtrX=0,this._lastPtrY=0,this._pointers=new Map,this._pinchDist=0,this._wasPinching=!1,this._hoverStar=null,this._selectedStar=null,this._currentSeed=t.initialSeed||"YG-4092",this._currentStar=null,this._visibleStars=[],this._cellCache=new Map,this._visited=this._loadVisited(),this._bindEvents(),this._syncSize(),this._resizeObserver=typeof ResizeObserver<"u"&&this.canvas?new ResizeObserver(()=>this._syncSize()):null,this._resizeObserver&&((o=this.canvas)!=null&&o.parentElement)&&this._resizeObserver.observe(this.canvas.parentElement),this.setCurrentSeed(this._currentSeed,!0)}_loadVisited(){try{const t=localStorage.getItem(nc);if(t){const e=JSON.parse(t);if(Array.isArray(e))return new Set(e.map(o=>String(o).toUpperCase()))}}catch{}return new Set(["YG-4092"])}_saveVisited(){try{localStorage.setItem(nc,JSON.stringify([...this._visited].slice(-250)))}catch{}}getStarForSeed(t){const e=String(t||"YG-4092").trim()||"YG-4092",o=e.toUpperCase(),a=h0.get(o);if(a)return this._resolveAnchorStar(a);const r=/^GX-([EW])(\d+)-([NS])(\d+)(?:-B)?$/.exec(o);if(r){const f=(r[1]==="E"?1:-1)*parseInt(r[2],10),v=(r[3]==="N"?1:-1)*parseInt(r[4],10),S=this._getCellStars(f,v).find(x=>x.seed.toUpperCase()===o);if(S)return S}const[s,n,u]=Na(o),l=(s&65535)/65536*Math.PI*2,c=340+(s>>>16&65535)/65536*2800,d=Math.round(Math.cos(l)*c),h=Math.round(Math.sin(l)*c),m=(n&65535)/65536,p=(u&65535)/65536;return vn(e,d,h,m,p)}_resolveAnchorStar(t){const e=t.cx*eo+t.dx*eo,o=t.cy*eo+t.dy*eo,a=Be(t.cx,t.cy,7);return vn(t.seed,e,o,.5,a,t.spectralIdx)}_getCellStars(t,e){const o=`${t},${e}`,a=this._cellCache.get(o);if(a)return a;const r=[],s=d0.get(o);if(s)r.push(this._resolveAnchorStar(s));else{const n=(t+.5)*eo,u=(e+.5)*eo,l=nf(n,u);if(Be(t,e,1)<.42+l*.46){const d=(Be(t,e,2)-.5)*eo*.78,h=(Be(t,e,3)-.5)*eo*.78,m=`GX-${ic(t,"E","W")}-${ic(e,"N","S")}`;if(r.push(vn(m,n+d,u+h,Be(t,e,4),Be(t,e,5))),l>.68&&Be(t,e,6)<.34){const p=(Be(t,e,8)-.5)*eo*.72,f=(Be(t,e,9)-.5)*eo*.72;Math.hypot(p-d,f-h)>36&&r.push(vn(`${m}-B`,n+p,u+f,Be(t,e,10),Be(t,e,11)))}}}return this._cellCache.size>4e3&&this._cellCache.clear(),this._cellCache.set(o,r),r}setCurrentSeed(t,e=!1){const o=String(t||"YG-4092").trim()||"YG-4092";this._currentSeed=o,this._visited.add(o.toUpperCase()),this._saveVisited(),this._currentStar=this.getStarForSeed(o),e&&this._currentStar&&(this.camX=this._currentStar.wx,this.camY=this._currentStar.wy,this.velX=0,this.velY=0),(!this._selectedStar||this._selectedStar.seed.toUpperCase()===o.toUpperCase())&&(this._selectedStar=this._currentStar),this._updateInspector()}centerOnCurrent(){this._currentStar&&(this.camX=this._currentStar.wx,this.camY=this._currentStar.wy,this.velX=0,this.velY=0,this._selectedStar=this._currentStar,this._updateInspector())}focusRandomNearbyStar(){const t=Math.random()*Math.PI*2,e=650+Math.random()*1800,o=this.camX+Math.cos(t)*e,a=this.camY+Math.sin(t)*e,r=Math.floor(o/eo),s=Math.floor(a/eo);let n=null;for(let u=-2;u<=2&&!n;u++)for(let l=-2;l<=2&&!n;l++){const c=this._getCellStars(r+l,s+u);c.length>0&&(n=c[0])}n&&(this.camX=n.wx,this.camY=n.wy,this.velX=0,this.velY=0,this._selectedStar=n,this._updateInspector())}zoomBy(t){this.zoom=Math.max(.24,Math.min(2.8,this.zoom*t))}open(){this._open||(this._open=!0,this._syncSize(),this._selectedStar||(this._selectedStar=this._currentStar),this._updateInspector(),this._startLoop())}close(){this._open=!1,this._dragging=!1,this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=0)}_syncSize(){var a,r;if(!this.canvas)return;const t=this.canvas.getBoundingClientRect(),e=Math.max(320,Math.round(t.width||((a=this.canvas.parentElement)==null?void 0:a.clientWidth)||800)),o=Math.max(240,Math.round(t.height||((r=this.canvas.parentElement)==null?void 0:r.clientHeight)||520));this._dpr=Math.min(2,window.devicePixelRatio||1),this._width=e,this._height=o,(this.canvas.width!==e*this._dpr||this.canvas.height!==o*this._dpr)&&(this.canvas.width=e*this._dpr,this.canvas.height=o*this._dpr)}_worldToScreen(t,e){return{sx:this._width*.5+(t-this.camX)*this.zoom,sy:this._height*.5-(e-this.camY)*this.zoom}}_screenToWorld(t,e){return{wx:this.camX+(t-this._width*.5)/this.zoom,wy:this.camY-(e-this._height*.5)/this.zoom}}_pickStarAtScreen(t,e,o=!1){let a=null,r=o?34:18;const s=o?24:12;for(let n=0;n<this._visibleStars.length;n++){const u=this._visibleStars[n],{sx:l,sy:c}=this._worldToScreen(u.wx,u.wy),d=Math.hypot(l-t,c-e),h=Math.max(s,u.radius*Math.min(1.5,Math.max(.8,this.zoom))+(o?14:8));d<h&&d<r&&(r=d,a=u)}return a}_bindEvents(){var e;if(!this.canvas)return;this.canvas.addEventListener("pointerdown",o=>{var n,u;o.stopPropagation();const a=this.canvas.getBoundingClientRect(),r=o.clientX-a.left,s=o.clientY-a.top;this._pointers.set(o.pointerId,{sx:r,sy:s});try{(u=(n=this.canvas).setPointerCapture)==null||u.call(n,o.pointerId)}catch{}if(this.velX=0,this.velY=0,this._pointers.size>=2){this._dragging=!1,this._wasPinching=!0,this._dragMovedSq=9999;const l=Array.from(this._pointers.values());this._pinchDist=Math.hypot(l[1].sx-l[0].sx,l[1].sy-l[0].sy);return}this._wasPinching=!1,this._dragging=!0,this._dragMovedSq=0,this._lastPtrX=r,this._lastPtrY=s}),this.canvas.addEventListener("pointermove",o=>{o.stopPropagation();const a=this.canvas.getBoundingClientRect(),r=o.clientX-a.left,s=o.clientY-a.top;if(this._pointers.has(o.pointerId)&&this._pointers.set(o.pointerId,{sx:r,sy:s}),this._pointers.size===2){const n=Array.from(this._pointers.values()),u=Math.hypot(n[1].sx-n[0].sx,n[1].sy-n[0].sy);if(this._pinchDist>8&&u>8){const l=Math.max(.7,Math.min(1.4,u/this._pinchDist)),c=(n[0].sx+n[1].sx)*.5,d=(n[0].sy+n[1].sy)*.5,h=this._screenToWorld(c,d),m=Math.max(.24,Math.min(2.8,this.zoom*l));if(Math.abs(m-this.zoom)>=1e-5){this.zoom=m;const p=this._screenToWorld(c,d);this.camX+=h.wx-p.wx,this.camY+=h.wy-p.wy}}this._pinchDist=u;return}if(this._dragging&&!this._wasPinching){const n=r-this._lastPtrX,u=s-this._lastPtrY;this._dragMovedSq+=n*n+u*u,this._lastPtrX=r,this._lastPtrY=s;const l=-n/this.zoom,c=u/this.zoom;this.camX+=l,this.camY+=c,this.velX=l*.65,this.velY=c*.65;return}this._hoverStar=this._pickStarAtScreen(r,s),this.canvas.style.cursor=this._hoverStar?"pointer":"grab"});const t=o=>{var a,r,s,n;this._pointers.delete(o.pointerId);try{(r=(a=this.canvas).releasePointerCapture)==null||r.call(a,o.pointerId)}catch{}if(this._pointers.size===1){const[u]=this._pointers.values();this._lastPtrX=u.sx,this._lastPtrY=u.sy,this._pinchDist=0;return}if(this._pointers.size===0){const u=o.pointerType==="touch",l=u?144:36,c=this._dragging&&!this._wasPinching&&this._dragMovedSq<l;if(this._dragging=!1,this._wasPinching=!1,this._pinchDist=0,c){const d=this.canvas.getBoundingClientRect(),h=this._pickStarAtScreen(o.clientX-d.left,o.clientY-d.top,u);h&&(this._selectedStar=h,this._updateInspector(),(n=(s=this.opts).onSelectStar)==null||n.call(s,h))}}};this.canvas.addEventListener("pointerup",t),this.canvas.addEventListener("pointercancel",t),this.canvas.addEventListener("pointerleave",()=>{this._hoverStar=null}),this.canvas.addEventListener("dblclick",o=>{var n,u;o.stopPropagation();const a=this.canvas.getBoundingClientRect(),s=this._pickStarAtScreen(o.clientX-a.left,o.clientY-a.top)||this._selectedStar;s&&(this._selectedStar=s,this._updateInspector(),(u=(n=this.opts).onWarpToSeed)==null||u.call(n,s.seed))}),this.canvas.addEventListener("wheel",o=>{o.preventDefault(),o.stopPropagation();const a=this.canvas.getBoundingClientRect(),r=o.clientX-a.left,s=o.clientY-a.top,n=this._screenToWorld(r,s),u=o.deltaY<0?1.16:1/1.16,l=Math.max(.24,Math.min(2.8,this.zoom*u));if(Math.abs(l-this.zoom)<1e-5)return;this.zoom=l;const c=this._screenToWorld(r,s);this.camX+=n.wx-c.wx,this.camY+=n.wy-c.wy},{passive:!1}),(e=this.opts.inspJumpBtn)==null||e.addEventListener("click",()=>{var o,a;this._selectedStar&&((a=(o=this.opts).onWarpToSeed)==null||a.call(o,this._selectedStar.seed))})}_updateInspector(){const t=this._selectedStar||this._currentStar;if(!t)return;const e=t.seed.toUpperCase()===this._currentSeed.toUpperCase(),o=this._visited.has(t.seed.toUpperCase()),a=this._currentStar?Math.hypot(t.wx-this._currentStar.wx,t.wy-this._currentStar.wy):0;if(this.opts.inspectorEl&&this.opts.inspectorEl.classList.remove("hidden"),this.opts.inspBadgeEl){this.opts.inspBadgeEl.textContent=t.spectralLabelZh;const[r,s,n]=t.rgb;this.opts.inspBadgeEl.style.color=`rgb(${r},${s},${n})`,this.opts.inspBadgeEl.style.borderColor=`rgba(${r},${s},${n},0.45)`,this.opts.inspBadgeEl.style.background=`rgba(${r},${s},${n},0.12)`}this.opts.inspStatusEl&&(this.opts.inspStatusEl.textContent=e?"当前所在":o?"曾抵达":"未探索星系",this.opts.inspStatusEl.classList.toggle("is-current",e),this.opts.inspStatusEl.classList.toggle("is-visited",!e&&o)),this.opts.inspNameEl&&(this.opts.inspNameEl.textContent=`${t.catalogName}  [${t.seed}]`),this.opts.inspMetaEl&&(this.opts.inspMetaEl.textContent=`坐标 (${Math.round(t.wx)}, ${Math.round(t.wy)}) ly · 距当前 ${a.toFixed(1)} ly`),this.opts.inspJumpBtn&&(this.opts.inspJumpBtn.textContent=e?"重新跃迁至此星系":`展开光翼跃迁至此星系 (${a.toFixed(0)} ly)`)}_startLoop(){this._rafId&&cancelAnimationFrame(this._rafId);const t=e=>{this._open&&(this._rafId=requestAnimationFrame(t),!this._dragging&&(Math.abs(this.velX)>.02||Math.abs(this.velY)>.02)&&(this.camX+=this.velX,this.camY+=this.velY,this.velX*=.88,this.velY*=.88),this._draw(e*.001))};this._rafId=requestAnimationFrame(t)}_draw(t){var G,N,Z;const e=this.ctx;if(!e)return;const o=this._width,a=this._height;e.save(),e.setTransform(this._dpr,0,0,this._dpr,0,0);const r=e.createRadialGradient(o*.5,a*.48,20,o*.5,a*.5,Math.max(o,a)*.78);r.addColorStop(0,"#091426"),r.addColorStop(.6,"#050b16"),r.addColorStop(1,"#02040a"),e.fillStyle=r,e.fillRect(0,0,o,a);const s=o*.5/this.zoom,n=a*.5/this.zoom,u=Math.floor((this.camX-s-Zo)/Zo),l=Math.floor((this.camX+s+Zo)/Zo),c=Math.floor((this.camY-n-Zo)/Zo),d=Math.floor((this.camY+n+Zo)/Zo);for(let U=c;U<=d;U++)for(let B=u;B<=l;B++){if(Be(B,U,31)>.62)continue;const V=(B+.25+Be(B,U,32)*.5)*Zo,H=(U+.25+Be(B,U,33)*.5)*Zo,q=(240+Be(B,U,34)*260)*this.zoom,{sx:j,sy:K}=this._worldToScreen(V,H),at=Be(B,U,35),Q=at<.34?"rgba(42, 132, 210, 0.085)":at<.68?"rgba(130, 76, 196, 0.075)":"rgba(208, 136, 72, 0.07)",et=e.createRadialGradient(j,K,0,j,K,q);et.addColorStop(0,Q),et.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=et,e.beginPath(),e.arc(j,K,q,0,Math.PI*2),e.fill()}const h=140,m=this.camX*.35,p=this.camY*.35,f=Math.floor((m-s)/h)-1,v=Math.floor((m+s)/h)+1,y=Math.floor((p-n)/h)-1,S=Math.floor((p+n)/h)+1;e.fillStyle="rgba(205, 228, 255, 0.35)";for(let U=y;U<=S;U++)for(let B=f;B<=v;B++){if(Be(B,U,51)>.72)continue;const V=(B+Be(B,U,52))*h,H=(U+Be(B,U,53))*h,q=o*.5+(V-m)*this.zoom,j=a*.5-(H-p)*this.zoom,K=.8+Be(B,U,54)*1.1;e.fillRect(q,j,K,K)}let x=200;this.zoom<.45?x=500:this.zoom>1.7&&(x=100);const k=Math.floor((this.camX-s)/x)*x,_=Math.ceil((this.camX+s)/x)*x,M=Math.floor((this.camY-n)/x)*x,g=Math.ceil((this.camY+n)/x)*x;e.lineWidth=1,e.font="10px ui-monospace, Consolas, monospace";for(let U=k;U<=_;U+=x){const{sx:B}=this._worldToScreen(U,0);e.strokeStyle=U===0?"rgba(88, 232, 255, 0.16)":"rgba(112, 224, 255, 0.055)",e.beginPath(),e.moveTo(B,0),e.lineTo(B,a),e.stroke(),e.fillStyle="rgba(140, 184, 220, 0.38)",e.fillText(`${U}`,B+4,14)}for(let U=M;U<=g;U+=x){const{sy:B}=this._worldToScreen(0,U);e.strokeStyle=U===0?"rgba(88, 232, 255, 0.16)":"rgba(112, 224, 255, 0.055)",e.beginPath(),e.moveTo(0,B),e.lineTo(o,B),e.stroke(),e.fillStyle="rgba(140, 184, 220, 0.38)",e.fillText(`${U}`,6,B-4)}const w=Math.floor((this.camX-s-60)/eo),C=Math.floor((this.camX+s+60)/eo),P=Math.floor((this.camY-n-60)/eo),b=Math.floor((this.camY+n+60)/eo),A=[];let T=!1;const F=this._currentSeed.toUpperCase();for(let U=P;U<=b;U++)for(let B=w;B<=C;B++){const V=this._getCellStars(B,U);for(let H=0;H<V.length;H++)A.push(V[H]),V[H].seed.toUpperCase()===F&&(T=!0)}if(!T&&this._currentStar){const U=this._currentStar;Math.abs(U.wx-this.camX)<=s+120&&Math.abs(U.wy-this.camY)<=n+120&&A.push(U)}this._visibleStars=A,e.strokeStyle="rgba(92, 188, 240, 0.11)",e.lineWidth=1;const L=240,D=L*L;e.beginPath();for(let U=0;U<A.length;U++){const B=A[U],V=this._worldToScreen(B.wx,B.wy);let H=0;for(let q=U+1;q<A.length&&H<2;q++){const j=A[q],K=B.wx-j.wx,at=B.wy-j.wy;if(K*K+at*at<D){const Q=this._worldToScreen(j.wx,j.wy);e.moveTo(V.sx,V.sy),e.lineTo(Q.sx,Q.sy),H++}}}e.stroke();const E=this._selectedStar;if(this._currentStar&&E&&E.seed.toUpperCase()!==F){const U=this._worldToScreen(this._currentStar.wx,this._currentStar.wy),B=this._worldToScreen(E.wx,E.wy);e.save(),e.setLineDash([6,5]),e.lineDashOffset=-t*24,e.strokeStyle="rgba(232, 192, 114, 0.68)",e.lineWidth=1.5,e.beginPath(),e.moveTo(U.sx,U.sy),e.lineTo(B.sx,B.sy),e.stroke(),e.restore()}const R=this.zoom>=.62,O=((N=(G=this._hoverStar)==null?void 0:G.seed)==null?void 0:N.toUpperCase())||"",W=((Z=E==null?void 0:E.seed)==null?void 0:Z.toUpperCase())||"";for(let U=0;U<A.length;U++){const B=A[U],V=B.seed.toUpperCase(),{sx:H,sy:q}=this._worldToScreen(B.wx,B.wy);if(H<-40||H>o+40||q<-40||q>a+40)continue;const j=V===F,K=V===W,at=V===O,Q=this._visited.has(V),[et,nt,dt]=B.rgb,wt=B.radius*Math.min(1.35,Math.max(.7,Math.sqrt(this.zoom))),bt=wt*(j||K?4.8:3.2),Lt=e.createRadialGradient(H,q,0,H,q,bt);if(Lt.addColorStop(0,`rgba(${et}, ${nt}, ${dt}, 0.65)`),Lt.addColorStop(.45,`rgba(${et}, ${nt}, ${dt}, 0.16)`),Lt.addColorStop(1,`rgba(${et}, ${nt}, ${dt}, 0)`),e.fillStyle=Lt,e.beginPath(),e.arc(H,q,bt,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(H,q,Math.max(1.8,wt*.56),0,Math.PI*2),e.fill(),e.fillStyle=`rgb(${et}, ${nt}, ${dt})`,e.beginPath(),e.arc(H,q,Math.max(1.2,wt*.36),0,Math.PI*2),e.fill(),Q&&!j&&(e.strokeStyle="rgba(232, 192, 114, 0.55)",e.lineWidth=1.1,e.beginPath(),e.arc(H,q,wt+4.5,0,Math.PI*2),e.stroke()),j){const At=.5+.5*Math.sin(t*3.2);e.strokeStyle=`rgba(88, 232, 255, ${.45+.45*At})`,e.lineWidth=1.6,e.beginPath(),e.arc(H,q,wt+7+At*4,0,Math.PI*2),e.stroke()}if(K||at){const At=wt+(K?10.5:8.5);e.save(),e.translate(H,q),K&&e.rotate(t*.6),e.strokeStyle=K?"#e8c072":"rgba(88, 232, 255, 0.85)",e.lineWidth=K?1.6:1.2;for(let ht=0;ht<4;ht++){const zt=ht*Math.PI/2-.32,tt=ht*Math.PI/2+.32;e.beginPath(),e.arc(0,0,At,zt,tt),e.stroke()}e.restore()}(R||j||K||at)&&(e.font=j||K?'600 11.5px "PingFang SC", "Microsoft YaHei", sans-serif':'10.5px "PingFang SC", "Microsoft YaHei", sans-serif',e.fillStyle=j?"#82f2ff":K?"#ffe5a8":"rgba(218, 234, 248, 0.72)",e.fillText(B.catalogName,H+wt+8,q+4))}this.opts.coordsEl&&(this.opts.coordsEl.textContent=`坐标 (${Math.round(this.camX)}, ${Math.round(this.camY)}) ly · ${this.zoom.toFixed(2)}x`),e.restore()}dispose(){var t;this.close(),(t=this._resizeObserver)==null||t.disconnect()}}const lf="cosmos_graphics_settings_v1",cf="cosmos_graphics_settings_mobile_v1",_a={ultra:{label:"极致拉满",renderScale:1,maxDpr:2,ssgi:"ultra",ssgiIntensity:1.25,csm:"high",sssAo:!0,clouds:"ultra",bloom:!0,lensFlare:!0,msaa:!0,fxaa:!0,ambientBoost:0,mobileLod:!1},high:{label:"高画质",renderScale:1,maxDpr:1.75,ssgi:"standard",ssgiIntensity:1.05,csm:"high",sssAo:!0,clouds:"standard",bloom:!0,lensFlare:!0,msaa:!1,fxaa:!0,ambientBoost:0,mobileLod:!1},balanced:{label:"均衡流畅",renderScale:.9,maxDpr:1.5,ssgi:"off",ssgiIntensity:1,csm:"standard",sssAo:!0,clouds:"low",bloom:!0,lensFlare:!0,msaa:!1,fxaa:!0,ambientBoost:0,mobileLod:!1},performance:{label:"性能优先",renderScale:.75,maxDpr:1,ssgi:"off",ssgiIntensity:0,csm:"off",sssAo:!1,clouds:"low",bloom:!1,lensFlare:!1,msaa:!1,fxaa:!0,ambientBoost:0,mobileLod:!1},mobile:{label:"移动流畅",renderScale:.78,maxDpr:1.25,ssgi:"off",ssgiIntensity:0,csm:"mobile",sssAo:!1,clouds:"mobile",bloom:!0,lensFlare:!1,msaa:!1,fxaa:!0,ambientBoost:.14,mobileLod:!0}};function Mi(i={},t="high"){const e=_a[t]?t:"high",o=_a[i.preset]?i.preset:e,a=_a[o],r=i.csm==="off"||i.csm==="mobile"||i.csm==="standard"||i.csm==="high",s=i.clouds==="mobile"||i.clouds==="low"||i.clouds==="standard"||i.clouds==="ultra";return{preset:i.preset==="custom"?"custom":o,renderScale:$.clamp(Number(i.renderScale??a.renderScale)||a.renderScale,.5,1),maxDpr:$.clamp(Number(i.maxDpr??a.maxDpr)||a.maxDpr,1,2),ssgi:i.ssgi==="off"||i.ssgi==="standard"||i.ssgi==="ultra"?i.ssgi:a.ssgi,ssgiIntensity:$.clamp(Number.isFinite(Number(i.ssgiIntensity))?Number(i.ssgiIntensity):a.ssgiIntensity,0,2),csm:r?i.csm:a.csm,sssAo:i.sssAo!==void 0?!!i.sssAo:a.sssAo,clouds:s?i.clouds:a.clouds,bloom:i.bloom!==void 0?!!i.bloom:a.bloom,lensFlare:i.lensFlare!==void 0?!!i.lensFlare:a.lensFlare,msaa:i.msaa!==void 0?!!i.msaa:a.msaa,fxaa:i.fxaa!==void 0?!!i.fxaa:a.fxaa,ambientBoost:$.clamp(Number.isFinite(Number(i.ambientBoost))?Number(i.ambientBoost):a.ambientBoost,0,.5),mobileLod:i.mobileLod!==void 0?!!i.mobileLod:a.mobileLod,showFps:!!i.showFps}}class uf{constructor(t){this.deps=t,this._drawerOpen=!1,this._hasUrlOverride=!1,this._isMobile=!!(t!=null&&t.isMobile),this._isLowEnd=!!(t!=null&&t.isLowEnd),this._storageKey=this._isMobile?cf:lf,this._defaultPreset=this._isMobile?"mobile":"high",this._tmpSize=new ao,this._fpsFrames=0,this._fpsAccumSec=0,this._frameTimes=new Float32Array(240),this._sampleCount=0,this.state=this._loadInitialState(t.urlParams),this._cacheDom(),this._bindDom(),this.applyAll(!1),this.syncUi()}_loadInitialState(t){let e={};try{const a=localStorage.getItem(this._storageKey);a&&(e=JSON.parse(a)||{})}catch{e={}}let o=Mi(_a[e.preset]?{preset:e.preset,showFps:e.showFps}:e,this._defaultPreset);if(this._isMobile&&this._isLowEnd&&o.preset==="mobile"&&!e.renderScale&&(o.renderScale=.68,o.maxDpr=1,o.bloom=!1),t){const a=(t.get("quality")||"").trim().toLowerCase();_a[a]&&(o=Mi({..._a[a],preset:a,showFps:o.showFps},this._defaultPreset),this._hasUrlOverride=!0);const r=t.get("ssgi");if(r!==null){const n={0:"off",off:"off",1:"standard",standard:"standard",2:"ultra",ultra:"ultra"};n[r]&&(o.ssgi=n[r],o.ssgi!=="off"&&o.ssgiIntensity<.05&&(o.ssgiIntensity=1.05),o.preset="custom",this._hasUrlOverride=!0)}const s=t.get("ssgiIntensity");s!==null&&Number.isFinite(Number(s))&&(o.ssgiIntensity=$.clamp(Number(s),0,2),this._hasUrlOverride=!0)}return o}_saveState(){if(!this._hasUrlOverride)try{localStorage.setItem(this._storageKey,JSON.stringify(this.state))}catch{}}_cacheDom(){this.dom={btnToggle:document.getElementById("btn-toggle-settings"),drawer:document.getElementById("graphics-settings-drawer"),btnClose:document.getElementById("btn-close-settings"),fpsPill:document.getElementById("fps-monitor-pill"),summaryBadge:document.getElementById("settings-preset-badge"),presetBtns:Array.from(document.querySelectorAll("[data-gfx-preset]")),ssgiBtns:Array.from(document.querySelectorAll("[data-gfx-ssgi]")),csmBtns:Array.from(document.querySelectorAll("[data-gfx-csm]")),cloudBtns:Array.from(document.querySelectorAll("[data-gfx-clouds]")),sliderGi:document.getElementById("ctrl-ssgi-intensity"),valGi:document.getElementById("val-ssgi-intensity"),sliderScale:document.getElementById("ctrl-render-scale"),valScale:document.getElementById("val-render-scale"),togSssAo:document.getElementById("btn-gfx-sssao"),togBloom:document.getElementById("btn-gfx-bloom"),togFlare:document.getElementById("btn-gfx-flare"),togMsaa:document.getElementById("btn-gfx-msaa"),togFxaa:document.getElementById("btn-gfx-fxaa"),togFps:document.getElementById("btn-gfx-fps")}}_bindDom(){var a,r,s,n,u,l,c;const{dom:t}=this,e=d=>d.stopPropagation();(a=t.drawer)==null||a.addEventListener("pointerdown",e),(r=t.drawer)==null||r.addEventListener("wheel",e,{passive:!0}),(s=t.btnToggle)==null||s.addEventListener("click",()=>{t.btnToggle.blur(),this.toggleDrawer()}),(n=t.btnClose)==null||n.addEventListener("click",()=>{t.btnClose.blur(),this.closeDrawer()});for(const d of t.presetBtns)d.addEventListener("click",()=>{const h=d.dataset.gfxPreset;this.applyPreset(h,!0)});for(const d of t.ssgiBtns)d.addEventListener("click",()=>{const h=d.dataset.gfxSsgi;(h==="off"||h==="standard"||h==="ultra")&&(this.state.ssgi=h,h!=="off"&&this.state.ssgiIntensity<.05&&(this.state.ssgiIntensity=h==="ultra"?1.25:1.05),this._markCustomAndApply())});for(const d of t.csmBtns)d.addEventListener("click",()=>{const h=d.dataset.gfxCsm;(h==="off"||h==="mobile"||h==="standard"||h==="high")&&(this.state.csm=h,this._markCustomAndApply())});for(const d of t.cloudBtns)d.addEventListener("click",()=>{const h=d.dataset.gfxClouds;(h==="mobile"||h==="low"||h==="standard"||h==="ultra")&&(this.state.clouds=h,this._markCustomAndApply())});(u=t.sliderGi)==null||u.addEventListener("input",()=>{this.state.ssgiIntensity=$.clamp(Number(t.sliderGi.value)||0,0,2),this._markCustomAndApply()}),(l=t.sliderScale)==null||l.addEventListener("input",()=>{this.state.renderScale=$.clamp(Number(t.sliderScale.value)||1,.5,1),this._markCustomAndApply()});const o=(d,h)=>{d==null||d.addEventListener("click",()=>{this.state[h]=!this.state[h],this._markCustomAndApply()})};o(t.togSssAo,"sssAo"),o(t.togBloom,"bloom"),o(t.togFlare,"lensFlare"),o(t.togMsaa,"msaa"),o(t.togFxaa,"fxaa"),(c=t.togFps)==null||c.addEventListener("click",()=>{this.state.showFps=!this.state.showFps,this.applyFpsVisibility(),this._saveState(),this.syncUi()})}_markCustomAndApply(){this.state.preset="custom",this._hasUrlOverride=!1,this.applyAll(!0),this.syncUi()}applyPreset(t,e=!1){var a,r;const o=_a[t];o&&(this._hasUrlOverride=!1,this.state=Mi({...o,preset:t,showFps:this.state.showFps},this._defaultPreset),this._isMobile&&this._isLowEnd&&t==="mobile"&&(this.state.renderScale=.68,this.state.maxDpr=1,this.state.bloom=!1),this.applyAll(!0),this.syncUi(),e&&((r=(a=this.deps).showToast)==null||r.call(a,`已切换画质预设：${o.label}`)))}applyResolution(){const{renderer:t,camera:e,atmospherePipeline:o}=this.deps;if(!t||!o)return;const a=Math.max(1,window.innerWidth||1280),r=Math.max(1,window.innerHeight||720),s=Math.min(window.devicePixelRatio||1,this.state.maxDpr||2),n=Math.max(.5,s*(this.state.renderScale||1));e&&(e.aspect=a/r,e.updateProjectionMatrix());const u=t.getSize(this._tmpSize);t.getPixelRatio()!==n&&t.setPixelRatio(n),(u.x!==a||u.y!==r)&&t.setSize(a,r),o.setSize(a,r,n)}applyFpsVisibility(){var t;(t=this.dom.fpsPill)==null||t.classList.toggle("hidden",!this.state.showFps),this.state.showFps||(this._fpsAccumSec=this._fpsFrames=this._sampleCount=0)}applyAll(t=!0){var s,n,u,l,c;const{renderer:e,atmospherePipeline:o,csmRig:a,skyMegaRig:r}=this.deps;this.applyResolution(),(s=a==null?void 0:a.setQuality)==null||s.call(a,this.state.csm,e),(o==null?void 0:o.msaaAvailable)===!1&&(this.state.msaa=!1),(n=o==null?void 0:o.setGraphicsQuality)==null||n.call(o,{ssgi:this.state.ssgi,ssgiIntensity:this.state.ssgiIntensity,sssAo:this.state.sssAo,clouds:this.state.clouds,bloom:this.state.bloom,bloomScale:this.state.mobileLod?.5:1,lensFlare:this.state.lensFlare,msaa:this.state.msaa,fxaa:this.state.fxaa,mobileAmbientBoost:this.state.ambientBoost||0}),(u=r==null?void 0:r.setGiScale)==null||u.call(r,this.state.ssgi==="off"?0:this.state.ssgiIntensity),this.applyFpsVisibility(),(c=(l=this.deps).onRenderChange)==null||c.call(l),t&&this._saveState()}syncUi(){var a,r,s,n,u,l,c;const{dom:t,state:e}=this;if(!t)return;const o=((a=_a[e.preset])==null?void 0:a.label)||"自定义";t.summaryBadge&&(t.summaryBadge.textContent=o);for(const d of t.presetBtns)d.classList.toggle("active",d.dataset.gfxPreset===e.preset);for(const d of t.ssgiBtns)d.classList.toggle("active",d.dataset.gfxSsgi===e.ssgi);for(const d of t.csmBtns)d.classList.toggle("active",d.dataset.gfxCsm===e.csm);for(const d of t.cloudBtns)d.classList.toggle("active",d.dataset.gfxClouds===e.clouds);t.sliderGi&&(t.sliderGi.value=String(e.ssgiIntensity.toFixed(2))),t.valGi&&(t.valGi.textContent=`${Math.round(e.ssgiIntensity*100)}%`),t.sliderScale&&(t.sliderScale.value=String(e.renderScale.toFixed(2))),t.valScale&&(t.valScale.textContent=`${Math.round(e.renderScale*100)}%`),(r=t.togSssAo)==null||r.classList.toggle("active",e.sssAo),(s=t.togBloom)==null||s.classList.toggle("active",e.bloom),(n=t.togFlare)==null||n.classList.toggle("active",e.lensFlare),t.togMsaa&&(t.togMsaa.disabled=((u=this.deps.atmospherePipeline)==null?void 0:u.msaaAvailable)===!1,t.togMsaa.title=t.togMsaa.disabled?"当前设备不支持 HDR 4× MSAA":"减少模型和结构边缘的锯齿，增加显存与渲染开销",t.togMsaa.classList.toggle("active",e.msaa)),(l=t.togFxaa)==null||l.classList.toggle("active",e.fxaa),(c=t.togFps)==null||c.classList.toggle("active",e.showFps)}updateFps(t){if(!this.state.showFps||!this.dom.fpsPill||!Number.isFinite(t)||t<=0)return;const e=this._frameTimes;if(e[this._sampleCount++%e.length]=t*1e3,this._fpsFrames+=1,this._fpsAccumSec+=t,this._fpsAccumSec>=.45){const o=Math.round(this._fpsFrames/this._fpsAccumSec),a=this._fpsAccumSec/this._fpsFrames*1e3;this.dom.fpsPill.textContent=`${o} FPS · ${a.toFixed(1)} ms`;const r=e.slice(0,Math.min(this._sampleCount,e.length)).sort(),s=n=>r[Math.ceil(n*r.length)-1].toFixed(1);this.dom.fpsPill.title=`最近 ${r.length} 帧（毫秒） · 中位数 ${s(.5)} · P95 ${s(.95)} · P99 ${s(.99)}`,this._fpsFrames=0,this._fpsAccumSec=0}}isDrawerOpen(){return this._drawerOpen}openDrawer(){var t,e,o,a;this._drawerOpen||((e=(t=this.deps).onBeforeOpenDrawer)==null||e.call(t),this._drawerOpen=!0,this.syncUi(),(o=this.dom.drawer)==null||o.classList.remove("hidden"),(a=this.dom.btnToggle)==null||a.classList.add("active"))}closeDrawer(){var t,e;this._drawerOpen&&(this._drawerOpen=!1,(t=this.dom.drawer)==null||t.classList.add("hidden"),(e=this.dom.btnToggle)==null||e.classList.remove("active"))}toggleDrawer(){this._drawerOpen?this.closeDrawer():this.openDrawer()}}const rc="cosmos_audio_settings_v1",gn={muted:!1,bgmVolume:.55,sfxVolume:.78},Si={warp_engage:"./audio/sfx_warp_engage.mp3",warp_arrive:"./audio/sfx_warp_arrive.mp3",pulse_drive:"./audio/sfx_pulse_drive.mp3",planet_arrive:"./audio/sfx_planet_arrive.mp3",planet_split:"./audio/sfx_planet_split.mp3",thruster_boost:"./audio/sfx_thruster_boost.mp3",wings_deploy:"./audio/sfx_wings_deploy.mp3",sword_latch:"./audio/sfx_sword_latch.mp3",target_lock:"./audio/sfx_target_lock.mp3",starmap_open:"./audio/sfx_starmap_open.mp3",ui_hover:"./audio/sfx_ui_hover.mp3",ui_click:"./audio/sfx_ui_click.mp3",shutter:"./audio/sfx_shutter.mp3",sword_charge:"./audio/sfx_sword_charge.mp3",sword_slash:"./audio/sfx_sword_slash.mp3",sword_slash_heavy:"./audio/sfx_sword_slash_heavy.mp3",sword_hit:"./audio/sfx_sword_hit.mp3",sword_hit_heavy:"./audio/sfx_sword_hit_heavy.mp3",debris_crack:"./audio/sfx_debris_crack.mp3",debris_crash:"./audio/sfx_debris_crash.mp3",water_splash:"./audio/sfx_water_splash.mp3"},df="./audio/bgm_titan.mp3";function Yo(i){const t=Number(i);return Number.isFinite(t)?Math.min(1,Math.max(0,t)):0}function yn(i,t){const e=i.sampleRate,o=Math.ceil(e*(t?.21:.28)),a=i.createBuffer(t?1:2,o,e),r=a.getChannelData(0),s=t?null:a.getChannelData(1),n=2*Math.PI,u=t?8e-4:.042;let l=0,c=0,d=0;for(let h=0;h<o;h++){const m=h/e,p=Math.min(1,m/u),f=Math.min(1,(o-1-h)/(.008*e)),v=p*Math.exp(-Math.max(0,m-u)*(t?62:18)),y=t?4400+5600*v:620+5100*v*v,S=t?1250:170+520*v;c+=(Math.random()*2-1-c)*(1-Math.exp(-n*y/e)),l+=(c-l)*(1-Math.exp(-n*S/e));const x=c-l;if(t){const k=Math.sin(n*(156*m+5.2*(1-Math.exp(-54*m)))),_=Math.sin(n*1657*m)+.56*Math.sin(n*2744*m);r[h]=p*f*(.58*x*Math.exp(-67*m)+.32*k*Math.exp(-36*m)+.13*_*Math.exp(-24*m))}else{d+=n*(146+335*v)/e;const k=.115*Math.sin(d)+.046*Math.sin(d*3.08),_=(.86*x+k)*v*f,M=.88*Math.min(1,m/.106)-.44;r[h]=_*Math.sqrt(1-M),s[h]=_*Math.sqrt(1+M)}}return a}function hf(i,t,e){const o=i.sampleRate,a=i.createBuffer(1,Math.ceil(o*e),o),r=a.getChannelData(0),s=(t-1)/4;let n=0,u=0;for(let l=0;l<r.length;l++){const c=l/o,d=c/e;n+=2*Math.PI*(126-54*s)*(1+.56*d+.72*d**4)/o,u+=(.07+d*d*.32)*(Math.random()*2-1-u);const h=Math.min(1,c*13,(e-c)*40)*(.3+.7*d);r[l]=h*(.13*s*Math.sin(n)+.075*Math.sin(n*1.5)+.036*Math.sin(n*4.02)+.32*u)}return a}class mf{constructor(){this.state=this._loadState(),this._ctx=null,this._sfxMasterGain=null,this._bgmSource=null,this._bgmGain=null,this._bgmMediaSourceFailed=!1,this._rawBuffers=new Map,this._decodedBuffers=new Map,this._chargeBuffers=new Map,this._failedKeys=new Set,this._preloadStarted=!1,this._decodingStarted=!1,this._unlocked=!1,this._paused=!1,this._bgPaused=!1,this._currentDuck=1,this._impactDuckUntil=0,this._effectiveBgmVol=0,this._lastPlayMs=new Map,this._lastLockSeed="",this._playedEvents=[],this._wasBoosting=!1,this._wasPulsing=!1,this._bgm=typeof Audio<"u"?new Audio(df):null,this._bgmReady=!1,this._bgm&&(this._bgm.loop=!0,this._bgm.preload="none",this._bgm.volume=0,this._bgm.addEventListener("canplaythrough",()=>{this._bgmReady=!0}),this._bgm.addEventListener("loadeddata",()=>{this._bgmReady=!0})),this._bindUnlockGesture()}_loadState(){try{const t=localStorage.getItem(rc);if(!t)return{...gn};const e=JSON.parse(t);return{muted:!!e.muted,bgmVolume:e.bgmVolume!==void 0?Yo(e.bgmVolume):gn.bgmVolume,sfxVolume:e.sfxVolume!==void 0?Yo(e.sfxVolume):gn.sfxVolume}}catch{return{...gn}}}_saveState(){try{localStorage.setItem(rc,JSON.stringify(this.state))}catch{}}_bindUnlockGesture(){if(typeof window>"u")return;const t=()=>{this.unlock()};this._onGesture=t,window.addEventListener("pointerdown",t,{capture:!0,passive:!0}),window.addEventListener("keydown",t,{capture:!0,passive:!0})}startBackgroundPreload(){this._preloadStarted||this._prefetchSfxRaw()}_setBgmEffectiveGain(t){const e=Yo(t);this._bgmGain&&this._ctx?this._bgmGain.gain.setTargetAtTime(e,this._ctx.currentTime,.025):this._bgm&&(this._bgm.volume=e)}_ensureBgmGainNode(){if(!(!this._ctx||!this._bgm||this._bgmGain||this._bgmMediaSourceFailed))try{this._bgmSource=this._ctx.createMediaElementSource(this._bgm),this._bgmGain=this._ctx.createGain(),this._bgmGain.gain.value=Yo(this._effectiveBgmVol),this._bgmSource.connect(this._bgmGain),this._bgmGain.connect(this._ctx.destination),this._bgm.volume=1}catch{this._bgmMediaSourceFailed=!0,this._bgmSource=null,this._bgmGain=null}}setPaused(t){var e,o,a;this._paused=!!t,this._paused||this._bgPaused?((e=this._bgm)==null||e.pause(),(o=this._ctx)==null||o.suspend().catch(()=>{})):(this.unlock(),(a=this._ctx)==null||a.resume().catch(()=>{}))}setBackgroundPaused(t){var e,o;this._bgPaused=!!t,this._paused||this._bgPaused?((e=this._bgm)==null||e.pause(),(o=this._ctx)==null||o.suspend().catch(()=>{})):(this._ctx&&(this._ctx.state==="suspended"||this._ctx.state==="interrupted")&&this._ctx.resume().catch(()=>{}),this._unlocked&&this._bgm&&!this.state.muted&&this._bgm.paused&&this._bgm.play().catch(()=>{}))}unlock(){if(!(this._paused||this._bgPaused)){if(this.startBackgroundPreload(),!this._ctx&&typeof window<"u"){const t=window.AudioContext||window.webkitAudioContext;if(t)try{this._ctx=new t,this._sfxMasterGain=this._ctx.createGain(),this._sfxMasterGain.gain.value=this.state.muted?0:this.state.sfxVolume,this._sfxMasterGain.connect(this._ctx.destination)}catch{this._ctx=null}}this._ctx&&(this._ctx.state==="suspended"||this._ctx.state==="interrupted")&&this._ctx.resume().catch(()=>{}),this._ensureBgmGainNode(),this._ctx&&!this._decodingStarted&&this._decodeAllBufferedSfx(),this._bgm&&!this.state.muted&&this._bgm.paused?(this._bgm.preload==="none"&&(this._bgm.preload="metadata"),this._bgm.play().then(()=>{this._unlocked=!0}).catch(()=>{})):this._ctx&&this._ctx.state==="running"&&(this._unlocked=!0),this._unlocked&&this._onGesture&&(window.removeEventListener("pointerdown",this._onGesture,{capture:!0}),window.removeEventListener("keydown",this._onGesture,{capture:!0}),this._onGesture=null)}}async _prefetchSfxRaw(){this._preloadStarted||typeof fetch>"u"||(this._preloadStarted=!0,await Promise.all(Object.entries(Si).map(async([t,e])=>{try{const o=await fetch(e);if(!o.ok)throw new Error(`HTTP ${o.status}`);const a=await o.arrayBuffer();this._rawBuffers.set(t,a),this._ctx&&await this._decodeKey(t)}catch{this._failedKeys.add(t)}})))}async _decodeAllBufferedSfx(){this._ctx&&(this._decodingStarted=!0,await Promise.all(Object.keys(Si).map(t=>this._decodeKey(t))))}async _decodeKey(t){if(!this._ctx||this._decodedBuffers.has(t)||this._failedKeys.has(t))return;const e=this._rawBuffers.get(t);if(e)try{const o=await this._ctx.decodeAudioData(e.slice(0));this._decodedBuffers.set(t,o)}catch{this._failedKeys.add(t)}}_recordEvent(t){this._playedEvents.push(t),this._playedEvents.length>40&&this._playedEvents.shift()}_playSfx(t,e={}){var s,n;if(this._recordEvent(t),this._paused||this._bgPaused||this.state.muted||this.state.sfxVolume<=.005||(this.unlock(),!this._ctx||!this._sfxMasterGain))return!1;const o=performance.now(),a=e.cooldownMs??60,r=this._lastPlayMs.get(t)??-1e9;if(o-r<a)return!1;this._lastPlayMs.set(t,o);try{const u=this._decodedBuffers.get(t)??((s=e.getBuffer)==null?void 0:s.call(e,this._ctx));if(!u)return!1;const l=this._ctx.createBufferSource();l.buffer=u;const c=e.playbackRate??1,d=e.pitchJitter??0;l.playbackRate.value=Math.max(.5,Math.min(1.8,c+(Math.random()*2-1)*d));const h=this._ctx.createGain();return h.gain.value=e.gain??1,l.connect(h),h.connect(this._sfxMasterGain),l.start(),(n=e.onStart)==null||n.call(e,l,h),!0}catch{return!1}}setMuted(t){return this.state.muted=!!t,this._saveState(),this._sfxMasterGain&&this._ctx&&this._sfxMasterGain.gain.setTargetAtTime(this.state.muted?0:this.state.sfxVolume,this._ctx.currentTime,.04),this._bgm&&(this.state.muted?(this._effectiveBgmVol=0,this._setBgmEffectiveGain(0),this._bgm.paused||this._bgm.pause()):!this._paused&&!this._bgPaused&&(this.unlock(),this._bgm.play().catch(()=>{}))),this.state.muted}toggleMute(){return this.setMuted(!this.state.muted)}setBgmVolume(t){this.state.bgmVolume=Yo(t),this.state.bgmVolume>.01&&this.state.muted&&(this.state.muted=!1),this._saveState(),this.state.muted||this.unlock()}setSfxVolume(t){this.state.sfxVolume=Yo(t),this.state.sfxVolume>.01&&this.state.muted&&(this.state.muted=!1),this._saveState(),this._sfxMasterGain&&this._ctx&&this._sfxMasterGain.gain.setTargetAtTime(this.state.muted?0:this.state.sfxVolume,this._ctx.currentTime,.03)}getState(){return{...this.state}}playWarpEngage(){return this._playSfx("warp_engage",{gain:.96,cooldownMs:400})}playWarpArrive(){return this._playSfx("warp_arrive",{gain:1,cooldownMs:400})}playPulseToggle(t){return this._playSfx("pulse_drive",{gain:t?.88:.42,playbackRate:t?1:.78,cooldownMs:240})}playInterplanetaryLaunch(){return this._playSfx("pulse_drive",{gain:.92,playbackRate:1.06,cooldownMs:450})}playPlanetArrival(){return this._playSfx("planet_arrive",{gain:.88,cooldownMs:900})}playOrbitalTransition(t="climb"){return this._playSfx("thruster_boost",{gain:.85,playbackRate:t==="dive"?.9:1.08,cooldownMs:450})}playWingsToggle(t=!0){return this._playSfx("wings_deploy",{gain:t?.85:.48,playbackRate:t?1.04:.76,cooldownMs:220})}playSwordToggle(){return this._playSfx("sword_latch",{gain:.78,pitchJitter:.04,cooldownMs:160})}playSwordCharge(t,e){this.stopSwordCharge();const o=Yo((t-1)/4);this._playSfx("sword_charge",{getBuffer:a=>(this._chargeBuffers.has(t)||this._chargeBuffers.set(t,hf(a,t,e)),this._chargeBuffers.get(t)),gain:.56+.14*t,playbackRate:.92+.24*o,cooldownMs:0,onStart:(a,r)=>{this._charge={src:a,gain:r}}})}stopSwordCharge(){if(!this._charge)return;const{src:t,gain:e}=this._charge;this._charge=null;try{const o=this._ctx.currentTime;e.gain.setTargetAtTime(0,o,.015),t.stop(o+.05)}catch{}}playSwordWave(t=1){const e=Yo((t-1)/4),o=this._playSfx("sword_slash",{getBuffer:a=>this._waveBuffer??(this._waveBuffer=yn(a,!1)),gain:.82+.16*e,playbackRate:1.08-.16*e,pitchJitter:.035,cooldownMs:65});return t>=3&&this._playSfx("sword_slash_heavy",{getBuffer:a=>this._waveBuffer??(this._waveBuffer=yn(a,!1)),gain:.68+.26*e,playbackRate:1.04-.14*e,pitchJitter:.03,cooldownMs:65}),o}playSwordWaveHit(t=1,e=0){const o=Yo((t-1)/4),a=Math.max(.38,1/Math.sqrt(1+Math.max(0,Number(e)||0)/850)),r=this._playSfx("sword_hit",{getBuffer:s=>this._waveHitBuffer??(this._waveHitBuffer=yn(s,!0)),gain:(.86+.18*o)*a,playbackRate:1.05-.16*o,pitchJitter:.04,cooldownMs:50});return t>=2&&this._playSfx("sword_hit_heavy",{getBuffer:s=>this._waveHitBuffer??(this._waveHitBuffer=yn(s,!0)),gain:(.62+.34*o)*a,playbackRate:1.06-.2*o,pitchJitter:.03,cooldownMs:55}),t>=3&&(this._impactDuckUntil=performance.now()+550),r}playPlanetSplit(){this._impactDuckUntil=performance.now()+900;const t=this._playSfx("planet_split",{gain:.96,cooldownMs:280}),e=this._playSfx("sword_hit_heavy",{gain:.92,playbackRate:.84,cooldownMs:220});!t&&!e&&this.playStructureImpact(156,900,!1)}playStructureBurst(t,e){const o=Math.min(.68,t/64*.72)/(1+e/2600);o<.025||this._playSfx("debris_crack",{gain:o,playbackRate:1.04,pitchJitter:.16,cooldownMs:85})}playStructureImpact(t,e,o){const a=Math.min(.92,t/82)/(1+e/1800);a<.025||this._playSfx(o?"water_splash":"debris_crash",{gain:a,playbackRate:o?1:.96,pitchJitter:.09,cooldownMs:180})}playSurfToggle(t="surf"){return this._playSfx("sword_latch",{gain:.75,playbackRate:t==="walk"?.84:1.12,cooldownMs:200})}playTargetLock(t=""){const e=String(t||"");return!e||e===this._lastLockSeed?!1:(this._lastLockSeed=e,this._playSfx("target_lock",{gain:.72,pitchJitter:.02,cooldownMs:240}))}resetTargetLock(){this._lastLockSeed=""}playStarMapToggle(t=!0){return this._playSfx("starmap_open",{gain:t?.82:.56,playbackRate:t?1:.86,cooldownMs:180})}playShutter(){return this._playSfx("shutter",{gain:.92,cooldownMs:140})}playUiHover(){return this._playSfx("ui_hover",{gain:.42,pitchJitter:.03,cooldownMs:75})}playUiClick(){return this._playSfx("ui_click",{gain:.68,pitchJitter:.02,cooldownMs:65})}update(t,e=null,o=null){if(e){const a=!!(e.boostActive&&!(o!=null&&o.active));a&&!this._wasBoosting&&this._playSfx("thruster_boost",{gain:.62,pitchJitter:.04,cooldownMs:1100}),this._wasBoosting=a;const r=!!(e.pulseActive&&!(o!=null&&o.active));this._wasPulsing=r}if(this._bgm){const a=performance.now()<this._impactDuckUntil?.58:1,r=Math.min(o!=null&&o.active?.45:1,a),s=1-Math.exp(-5*t);this._currentDuck+=(r-this._currentDuck)*s;const n=this.state.muted?0:Yo(this.state.bgmVolume*this._currentDuck),u=1-Math.exp(-6.5*t);this._effectiveBgmVol+=(n-this._effectiveBgmVol)*u,this._setBgmEffectiveGain(this._effectiveBgmVol)}}getDebugState(){return{muted:this.state.muted,bgmVolume:this.state.bgmVolume,sfxVolume:this.state.sfxVolume,unlocked:this._unlocked,bgmReady:!!(this._bgmReady||this._bgm&&this._bgm.readyState>=2),bgmPlaying:!!(this._bgm&&!this._bgm.paused),bgmCurrentTime:this._bgm?Number(this._bgm.currentTime.toFixed(2)):0,expectedCount:Object.keys(Si).length,rawCount:this._rawBuffers.size,decodedCount:this._decodedBuffers.size,failedKeys:Array.from(this._failedKeys),playedEvents:[...this._playedEvents]}}}function pf(i,t,e,o){const a=new Map,r=new te;for(let n=0;n<t.length;n++){const u=t[n];a.has(u)||a.set(u,a.size),t[n]=a.get(u)}const s=i.attributes.position.count;for(const[n,u]of Object.entries(i.attributes)){const l=u.itemSize,c=new u.array.constructor(a.size*l);for(const[d,h]of a)if(d<s)for(let m=0;m<l;m++)c[h*l+m]=u.array[d*l+m];else{const{a:m,b:p,t:f}=e[d-s];for(let v=0;v<l;v++)c[h*l+v]=$.lerp(u.array[m*l+v],u.array[p*l+v],f)}r.setAttribute(n,new Tt(c,l,u.normalized))}return r.setIndex(t),(o==null?void 0:o.length)>1&&(r.userData.partEnds=Uint32Array.from(o)),r}function ff(i,t,e,o,a,r){const s=[],n=[];for(let u=0;u<3;u++){const l=(u+1)%3,c=t[u],d=t[l];if(c>=0&&s.push(i[u]),c<=0&&n.push(i[u]),c*d<0){const h=r+a.length;a.push({a:i[u],b:i[l],t:c/(c-d)}),s.push(h),n.push(h)}}for(let u=2;u<s.length;u++)e.push(s[0],s[u-1],s[u]);for(let u=2;u<n.length;u++)o.push(n[0],n[u-1],n[u])}function vf(i,t,e,o){var _;const a=i.attributes.position,r=(_=i.index)==null?void 0:_.array,s=i.userData.partEnds||[(r==null?void 0:r.length)??a.count],n=[],u=[],l=new Map([[0,[]]]),c=l.get(0);function d(M){return l.has(M)||l.set(M,[]),l.get(M)}const h=new z,m=new z,p=new z,f=new wo,v=new z,y=new z,S=new z;let x=0;for(const M of s){f.makeEmpty();for(let A=x;A<M;A++)f.expandByPoint(h.fromBufferAttribute(a,r?r[A]:A).applyMatrix4(t));const g=o>=x&&o<M;f.getCenter(m),f.getSize(p);const w=Math.max(p.x,p.z),C=!e.sky&&f.min.y<0&&f.max.y>0,P=w>e.radius*1.65||p.y>e.step*1.8,b=c.length;if(!g&&!e.intersects(f)||!P&&!C){const A=g?e.id(m,!0):e.id(m),T=d(A);for(let F=x;F<M;F++)T.push(r?r[F]:F)}else for(let A=x;A<M;A+=3){const T=r?r[A]:A,F=r?r[A+1]:A+1,L=r?r[A+2]:A+2;if(v.fromBufferAttribute(a,T).applyMatrix4(t),y.fromBufferAttribute(a,F).applyMatrix4(t),S.fromBufferAttribute(a,L).applyMatrix4(t),h.copy(v).add(y).add(S).multiplyScalar(1/3),C&&Math.min(v.y,y.y,S.y)<0&&Math.max(v.y,y.y,S.y)>0){h.y=0;const D=e.id(h,A===o);if(D){ff([T,F,L],[v.y,y.y,S.y],d(D),c,u,a.count);continue}}d(e.id(h,A===o)).push(T,F,L)}c.length>b&&n.push(c.length),x=M}if(l.size===1)return null;const k=new Map;for(const[M,g]of l)g.length&&k.set(M,pf(i,g,u,M===0?n:null));return k}function gf(i,t,e,o){const a=new Ht().setFromUnitVectors(new z(0,1,0),e),r=new Dt().makeRotationFromQuaternion(a).setPosition(i.point).invert(),s=t?o*.55:Math.max(95,o*1.1),n=new z;return{sky:t,radius:o,inverse:r,step:s,intersects(u){return u.clampPoint(n.set(0,0,0),n),t?n.lengthSq()<o*o:u.max.y>=0&&n.x**2+n.z**2<=(o*1.5)**2},id(u,l=!1){if(t)return!l&&u.lengthSq()>o*o?0:1+Math.floor((Math.atan2(u.z,u.x)+Math.PI)*(3/Math.PI))%6+(u.y>0?6:0);const c=o+Math.min(o*.5,Math.max(0,u.y)*.18);return!l&&(u.y<0||u.x*u.x+u.z*u.z>c*c)?0:1+$.clamp(Math.floor(u.y/s),0,9)*2+(u.x+.36*u.z>0?1:0)}}}function Ln(i){var t;return i.isMesh&&!i.isSkinnedMesh&&((t=i.geometry)==null?void 0:t.attributes.position)&&i.material&&!Array.isArray(i.material)&&i.material.visible&&!i.material.transparent&&!i.material.userData.isWater}function yf(i,t,e){const o=new xt(t,i.material);return o.castShadow=i.castShadow,o.receiveShadow=i.receiveShadow,o.matrixAutoUpdate=!1,o.matrix.copy(e),o}function bf(i,t,{sky:e,up:o,radius:a,owned:r}){const s=gf(t,e,o,a),n=new Map;function u(f,v){n.has(f)||n.set(f,new Ct),n.get(f).add(v)}const l=new Dt,c=new Dt,d=new z,h=new Dt,m=new Dt().makeScale(0,0,0);i.traverseVisible(f=>{if(!Ln(f)||f.userData.support)return;const v=f.geometry;if(f.isInstancedMesh){v.boundingBox||v.computeBoundingBox();const S=new Map;for(let x=0;x<f.count;x++){if(f.getMatrixAt(x,l),l.elements[0]===0&&l.elements[1]===0&&l.elements[2]===0)continue;c.multiplyMatrices(f.matrixWorld,l),v.boundingBox.getCenter(d).applyMatrix4(c).applyMatrix4(s.inverse);const k=s.id(d,f===t.object&&t.instanceId===x);k&&(S.has(k)||S.set(k,[]),S.get(k).push(l.clone()),f.setMatrixAt(x,m))}for(const[x,k]of S){const _=new La(v,f.material,k.length);_.matrixAutoUpdate=!1,_.matrix.copy(f.matrixWorld),_.castShadow=f.castShadow,_.receiveShadow=f.receiveShadow,k.forEach((M,g)=>_.setMatrixAt(g,M)),u(x,_)}S.size&&(f.instanceMatrix.needsUpdate=!0);return}if(h.multiplyMatrices(s.inverse,f.matrixWorld),f!==t.object&&(v.boundingBox||v.computeBoundingBox(),!s.intersects(v.boundingBox.clone().applyMatrix4(h))))return;const y=vf(v,h,s,f===t.object?t.faceIndex*3:-1);if(y){for(const[S,x]of y)r.add(x),S===0?f.geometry=x:u(S,yf(f,x,f.matrixWorld));y.has(0)||(f.visible=!1),r.delete(v)&&v.dispose()}});const p=[];for(const[f,v]of n){const y=Math.floor((f-1)/2);p.push({node:v,delay:e?f%3*.045:y*.14+f%2*.075})}return p}const lc=new WeakMap,Rs=new z,Ci=new z,ki=new z,Ka=new Dt,Pi=new Dt,xf=new Gn,Ai=new z,ga=new iu,Ti=new wo,zi=new z,Ri=new z;function wf(i){let t=lc.get(i);if(t)return t;t=[];const{index:e,drawRange:o,attributes:{position:a}}=i,r=Math.min((e==null?void 0:e.count)??a.count,o.start+o.count);for(let s=o.start;s<r;s+=96){const n=new wo,u=Math.min(s+96,r);for(let l=s;l<u;l++)n.expandByPoint(Rs.fromBufferAttribute(a,e?e.getX(l):l));t.push({start:s,stop:u,box:n})}return lc.set(i,t),t}const Bs=new z,Sn=new z,nr=new z,cc=new Ht,uc=new wo;function _f(i,t){const e=i.geometry;e.boundingBox||e.computeBoundingBox();const{index:o,attributes:{position:a}}=e,r=(s,n)=>s.fromBufferAttribute(a,o?o.getX(n):n);for(let s=0;s<(i.isInstancedMesh?i.count:1);s++){if(i.isInstancedMesh?(i.getMatrixAt(s,Ka),Ka.premultiply(i.matrixWorld)):Ka.copy(i.matrixWorld),Pi.copy(Ka).invert(),ga.origin.copy(Bs).applyMatrix4(Pi),Ai.copy(Sn).applyMatrix4(Pi),Ti.makeEmpty().expandByPoint(ga.origin).expandByPoint(Ai),!Ti.intersectsBox(e.boundingBox))continue;ga.direction.subVectors(Ai,ga.origin);const n=ga.direction.lengthSq();ga.direction.normalize();for(const u of wf(e))if(Ti.intersectsBox(u.box))for(let l=u.start;l+2<u.stop;l+=3){if(r(Rs,l),r(Ci,l+1),r(ki,l+2),!ga.intersectTriangle(Rs,Ci,ki,!0,zi))continue;const c=zi.distanceToSquared(ga.origin);if(c<1e-10*n||c>n)continue;Ri.crossVectors(Ci.sub(Rs),ki.sub(Rs)).applyNormalMatrix(xf.getNormalMatrix(Ka));const d=-nr.dot(Ri)/t;if(d>7)return{point:zi.clone().applyMatrix4(Ka),normal:Ri.clone(),speed:d}}}}function dc(i,t,e){cc.copy(t.beforeRotation).invert();for(const o of i.witnesses)if(Bs.copy(o.point).applyQuaternion(i.beforeRotation).add(i.beforePosition),Bs.sub(t.beforePosition).applyQuaternion(cc).applyQuaternion(t.node.quaternion).add(t.node.position),Sn.copy(o.point).applyQuaternion(i.node.quaternion).add(i.node.position),nr.subVectors(Sn,Bs),!(nr.lengthSq()<(7*e)**2)&&(uc.makeEmpty().expandByPoint(Bs).expandByPoint(Sn),!!uc.intersectsBox(t.box))){t.synced||(t.node.updateWorldMatrix(!0,!0),t.synced=!0);for(const a of t.meshes){const r=_f(a,e);if(r)return r}}}function Mf(i,t,e){for(let o=0;o<i.length;o++){const a=i[o];if(!(!a.node.visible||a.burning))for(let r=o+1;r<i.length;r++){const s=i[r];if(!s.node.visible||s.burning||a.burning||a.struck.has(s)||!(a.moved||s.moved)||!a.sweptBox.intersectsBox(s.sweptBox))continue;const n=dc(a,s,t)??dc(s,a,t);if(!n)continue;a.struck.add(s);const u=a.size<s.size?a:s;e({...n,pair:!0,body:u,node:u.node,size:u.size,sky:u.sky,otherSize:Math.max(a.size,s.size)})}}}const ir=27,{clamp:Os,smoothstep:Us}=$,Io=new z,zo=new z,Ja=new z,bn=new z,Bi=new z,hc=new z,Hs=new Ht,Fs=[];for(let i=-1;i<=1;i++)for(let t=-1;t<=1;t++)for(let e=-1;e<=1;e++)(i||t||e)&&Fs.push(new z(i,t,e).normalize());function Sf(i){i.updateWorldMatrix(!0,!0);const t=new Dt().compose(i.position,i.quaternion,new z(1,1,1)).invert(),e=new Dt,o=new Dt,a=new wo,r=[],s=[];let n=0;const u=Fs.map(()=>new z),l=Fs.map(()=>-1/0),c=new z,d=new z,h=new z;let m=0;function p(M){const g=M.lengthSq();m=Math.max(m,g),a.expandByPoint(M);for(let w=0;w<Fs.length;w++){const C=M.dot(Fs[w]);(C>l[w]||C===l[w]&&g<u[w].lengthSq())&&(l[w]=C,u[w].copy(M))}}i.traverseVisible(M=>{var F;const g=M.geometry,w=(F=g==null?void 0:g.attributes)==null?void 0:F.position;if(!M.isMesh||!w)return;r.push(M);const{index:C,drawRange:P}=g,b=Math.min((C==null?void 0:C.count)??w.count,P.start+P.count),A=3*Math.max(1,Math.ceil((b-P.start)/384)),T=(L,D)=>L.fromBufferAttribute(w,C?C.getX(D):D).applyMatrix4(e);for(let L=0;L<(M.isInstancedMesh?M.count:1);L++){e.multiplyMatrices(t,M.matrixWorld),M.isInstancedMesh&&(M.getMatrixAt(L,o),e.multiply(o));for(let D=P.start;D+2<b;D+=A){p(T(c,D)),p(T(d,D+1)),p(T(h,D+2)),n++;const E=n<=64?n-1:(Math.imul(n,2654435761)>>>0)%n;E<64&&(s[E]??(s[E]=new z)).addVectors(c,d).add(h).multiplyScalar(1/3),b-P.start<=72&&(p(zo.lerpVectors(c,d,.5)),p(zo.lerpVectors(d,h,.5)),p(zo.lerpVectors(h,c,.5)))}}});const v=u.filter((M,g)=>u.findIndex(w=>M.equals(w))===g).map(M=>({point:M,sample:new z,height:null,wet:!1})),{x:y,y:S,z:x}=a.getSize(new z),k=Math.max(.1,y,S,x),_=(M,g)=>12/Math.max(M*M+g*g,k*k*.0025);return{meshes:r,samples:s,bounds:a,witnesses:v,size:k,radius:Math.max(.05,Math.sqrt(m)),invInertia:new z(_(S,x),_(x,y),_(y,S))}}function rr(i,t,e){t.isRingworld?e.set(0,t.R-i.y,-i.z):e.copy(i);const o=e.length();return o>0?e.divideScalar(o):e.set(0,1,0),t.isRingworld?t.R-o:o-t.R}function mc(i,t,e){const o=Math.max(0,i/t.R);if(t.isRingworld){const a=Math.abs(e.x)/t.R;return(1-Us(a,Math.PI/6,.63))*(1-o)*Us(i/t.R,-.15,-.04)}return(1-Us(o,.56,1.5))/((1+o)*(1+o))}function xn(i,t,e=!1){const{node:o,contact:a,size:r}=i,s=t.evaluator;a.gap=1/0;const n=Os(r*.035,.35,8);for(const u of i.witnesses){if(zo.copy(u.point).applyQuaternion(o.quaternion),Ja.addVectors(o.position,zo),s.isRingworld&&Math.abs(Ja.x)>Math.PI/6*s.R)continue;const l=rr(Ja,s,bn);if(Bi.copy(Ja).addScaledVector(bn,-l),e||u.height===null||Bi.distanceToSquared(u.sample)>n*n){const d=t.getSurfaceInfoAtWorldPos(Ja);u.sample.copy(Bi),u.wet=d.isWater,u.height=d.isWater?s.waterLevel:l-d.altitude}const c=l-u.height;c<a.gap&&(a.gap=c,a.offset.copy(zo),a.normal.copy(bn),a.point.copy(Ja).addScaledVector(bn,-c),a.wet=u.wet)}return a}function Cf(i,t){const{node:e,contact:o,witnesses:a,size:r}=i;if(o.gap>Math.max(.5,r*.012))return null;const s=-o.offset.dot(Io);if(s<.1)return null;let n=0;for(const u of a)zo.copy(u.point).applyQuaternion(e.quaternion),zo.dot(Io)+s<r*.04&&(n=Math.max(n,zo.dot(t)));return n>s*.85?null:{arm:t.clone().multiplyScalar(n).addScaledVector(Io,-s),initial:e.quaternion.clone(),angle:Math.atan2(n,s)+.25,duration:Os(.62*Math.sqrt(2*s/ir),.5,3)}}function kf(i){const{hinge:t,node:e,tipAxis:o,angularVelocity:a}=i,r=Math.min(1,i.age/t.duration);Hs.setFromAxisAngle(o,t.angle*r*r),zo.copy(t.arm).applyQuaternion(Hs),e.position.copy(i.start).add(t.arm).sub(zo),e.quaternion.multiplyQuaternions(Hs,t.initial),a.copy(o).multiplyScalar(2*t.angle*r/t.duration),i.velocity.crossVectors(zo,a),r===1&&(i.hinge=null)}const Fi=new z,Ei=new z,Pf=new z;function pc(i,t,e,o=1/0){const a=i.node.quaternion;Fi.crossVectors(i.contact.offset,t),Ei.copy(Fi).applyQuaternion(Hs.copy(a).invert()).multiply(i.invInertia).applyQuaternion(a);const r=Math.min(o,e/(1+Ei.dot(Fi)));return i.velocity.addScaledVector(t,r),i.angularVelocity.addScaledVector(Ei,r),r}function lr(i){return Pf.crossVectors(i.angularVelocity,i.contact.offset).add(i.velocity)}function Af(i,t){const{node:e,velocity:o,angularVelocity:a,contact:r}=i,{normal:s,gap:n,wet:u}=r;e.position.addScaledVector(s,-n);const l=-lr(i).dot(s);if(l>0){const d=u||l<5?0:.09,h=pc(i,s,l*(1+d)),m=lr(i).projectOnPlane(s),p=m.length();p>1e-6&&pc(i,m.multiplyScalar(-1/p),p,h*.65)}const c=Math.exp(-(i.tipping?.05:u?5.5:2.5)*t);return o.multiplyScalar(c),a.multiplyScalar(c),l}class Tf{constructor({planet:t,onImpact:e}){this.planet=t,this.onImpact=e,this.bodies=[],this._settled=0}get activeCount(){return this.bodies.length-this._settled}get settledCount(){return this._settled}clear(){this.bodies.length=0,this._settled=0}remove(t){const e=this.bodies.indexOf(t);return e===-1?!1:(this.bodies.splice(e,1),t.phase==="settled"&&this._settled--,!0)}add(t,{sky:e=!1,delay:o=0,origin:a,drift:r,tilt:s}={}){const n=Sf(t),u=this.planet.evaluator,l=rr(t.position,u,Io),c=(s==null?void 0:s.clone())??t.position.clone().sub(a??t.position);c.projectOnPlane(Io),c.lengthSq()<1e-6&&(c.set(1,0,0),Math.abs(Io.x)>.9&&c.set(0,0,1),c.projectOnPlane(Io)),c.normalize();const d=new z().crossVectors(Io,c),h=Os(Math.sqrt(ir/n.size),.09,1.4),m=new z,p=new z;e&&(r?m.copy(r):m.copy(c).multiplyScalar(Os(Math.sqrt(n.size),4,30)),p.copy(d).multiplyScalar(h*.44).addScaledVector(Io,h*.19));const f={...n,node:t,sky:e,delay:o,velocity:m,angularVelocity:p,spin:h,tipAxis:d,beforePosition:t.position.clone(),beforeRotation:t.quaternion.clone(),box:new wo,sweptBox:new wo,struck:new WeakSet,start:t.position.clone(),age:0,impacted:!1,supported:0,phase:o>0?"waiting":mc(l,u,t.position)>0?"falling":"drifting",contact:{offset:new z,normal:new z,point:new z}};return!e&&l-n.radius<u.R*.18&&(xn(f,this.planet),f.hinge=Cf(f,c),f.tipping=!!f.hinge),this.bodies.push(f),f}update(t){if(!(t>0)||!this.activeCount)return;const e=Math.min(t,.125),o=Math.ceil(e*60),a=e/o,r=this.bodies.length>1&&this.onImpact;for(const s of this.bodies){const{node:n}=s;if(s.moved=!1,r&&(s.beforePosition.copy(n.position),s.beforeRotation.copy(n.quaternion),s.synced=!1,n.updateMatrix(),s.box.copy(s.bounds).applyMatrix4(n.matrix),s.sweptBox.copy(s.box)),s.phase!=="settled"){for(let u=0;u<o&&s.phase!=="settled";u++){const l=Math.min(a,Math.max(0,s.delay));s.delay-=l,a>l&&this._advance(s,a-l)}s.age>0&&(n.updateMatrix(),r&&(s.box.copy(s.bounds).applyMatrix4(n.matrix),s.sweptBox.union(s.box),s.moved=s.age>.12))}}r&&Mf(this.bodies,e,this.onImpact)}_advance(t,e){var _,M;const{node:o,sky:a,velocity:r,angularVelocity:s,size:n,radius:u}=t,l=this.planet.evaluator,c=rr(o.position,l,Io),d=mc(c,l,o.position);if(t.age+=e,t.phase=d>0?"falling":"drifting",t.hinge){kf(t);return}const h=a?1:Us(t.age,0,.82);h<1&&s.addScaledVector(t.tipAxis,t.spin*1.6*e*(1-h)),r.addScaledVector(Io,-ir*d*h*e);const m=(_=this.planet.planetSpec)==null?void 0:_.atmosphere;if((m==null?void 0:m.enabled)!==!1&&d>0){const g=1-Us(c,0,(m==null?void 0:m.height)??l.R*.3),w=g*.00175/Math.cbrt(Math.max(1,n/12));r.multiplyScalar(1/(1+r.length()*w*e)),s.multiplyScalar(Math.exp(-.09*g*e))}o.position.addScaledVector(r,e);const p=s.length();if(p>1e-7&&(hc.copy(s).divideScalar(p),o.quaternion.premultiply(Hs.setFromAxisAngle(hc,p*e)).normalize()),!d||c-u>Math.max(l.R*.18,(l.reliefScale||0)*3))return;const f=xn(t,this.planet);if(f.gap>0){f.gap>.3&&(t.supported=0);return}const v=t.start.distanceTo(o.position),y=!t.impacted&&(a||t.age>.5&&v>Os(n*.015,.08,2)),S=t.tipping?3:.75;if(y&&-lr(t).dot(f.normal)>S&&xn(t,this.planet,!0).gap>0)return;const x=Af(t,e);if(y&&x>S&&(t.impacted=!0,(M=this.onImpact)==null||M.call(this,{body:t,node:o,point:f.point.clone(),normal:f.normal.clone(),speed:x,size:n,sky:a})),t.tipping&&!t.impacted&&t.age<8)return;t.tipping=!1,t.supported+=e;const k=r.length()+s.length()*u<1.2;h===1&&(t.supported>.45&&k||t.supported>3.5)&&(xn(t,this.planet,!0),o.position.addScaledVector(f.normal,-f.gap),r.setScalar(0),s.setScalar(0),t.phase="settled",this._settled++)}}const{clamp:fc}=$;function zf(i,t,e){const o={value:0},a={value:new z},r=new Map,s=[];for(const u of i.meshes){const l=u.material;if(!(!(l!=null&&l.isShaderMaterial)||!l.fragmentShader.includes("varying vec3 vWorldPos"))){if(!r.has(l)){const c=new It({vertexShader:l.vertexShader,defines:{...l.defines},side:l.side,uniforms:{...l.uniforms,burnCentre:a,burnFront:o,burnSpan:{value:e}},fragmentShader:`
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
        `});r.set(l,c)}s.push([u,l]),u.material=r.get(l)}}const n=u=>{a.value.copy(t).applyQuaternion(i.node.quaternion).add(i.node.position),o.value=u*1.08};return n(0),{update:n,dispose(){for(const[u,l]of s)u.material=l;for(const u of r.values())u.dispose()}}}function Rf(i){var S;const{point:t,body:e,speed:o,size:a,pair:r,sky:s}=i,{node:n,samples:u,witnesses:l}=e,c=r?a<i.otherSize*.48&&o>32:o>(s?46:68),d=t.clone().sub(n.position).applyQuaternion(n.quaternion.clone().invert()),h=u.concat(l.map(x=>x.point)).map(x=>({p:x,distance:x.distanceTo(d)})).sort((x,k)=>x.distance-k.distance),m=(S=h.at(-1))==null?void 0:S.distance;if(!m)return null;const p=c?fc(.47+Math.sqrt(a)*.011,.55,1.08):.38,f=c?fc(Math.round(Math.sqrt(a)*.16),3,8):r||o<17?1:2,v=[];let y=0;for(let x=1;x<=f;x++){const k=(x-.24)/f*(c?1:.34),_=m*k,M=h.reduce((g,w)=>Math.abs(w.distance-_)<Math.abs(g.distance-_)?w:g);M.distance<y+m*.055||!c&&M.distance>m*.45||(v.push({p:M.p,time:p*M.distance/m/(c?1.08:.45)}),y=M.distance)}return c&&(e.burning=!0,e.velocity.multiplyScalar(.32),e.angularVelocity.multiplyScalar(.24)),{body:e,event:i,consume:c,duration:p,sites:v,age:0,hull:c?zf(e,d,m):null}}const Bf=new z(0,1,0),Ff=6,Ef=18,{clamp:Fa}=$;function Df(){const t=new Uint8Array(32768);let e=713;for(let a=0;a<t.length;a++)e=Math.imul(e,1664525)+1013904223,t[a]=e>>>24;const o=new _c(t,32,32,32);return o.format=ru,o.wrapS=o.wrapT=o.wrapR=rs,o.minFilter=o.magFilter=He,o.needsUpdate=!0,o}const If=`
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
`,Lf=`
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
`,Nf=`
  #include <logdepthbuf_pars_fragment>
  varying vec3 vColor;
  void main() {
    #include <logdepthbuf_fragment>
    gl_FragColor = vec4(vColor, 1.);
  }
`,Gf=`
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
`,Wf=`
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
`,Of=`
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
`,Uf=`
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
`,Hf=`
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
`,Vf=`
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
`;function Zf(i,t){const e=new Ct;e.name="Mega impact",i.add(e);const o={uNoise:{value:t},uLocalUp:{value:new z}};for(const d of["uAge","uRadius","uEnergy","uSeed","uFall","uGlint","uSag","uWater","uSky","uBreak","uBlast"])o[d]={value:0};function a(d,h,m,p,f,v=ra){d.boundingSphere=new fs(new z,2.1);const y=new It({uniforms:o,vertexShader:If+h,fragmentShader:m,transparent:!!p,depthWrite:!p,blending:f,side:v,forceSinglePass:!0,toneMapped:!1}),S=new xt(d,y);return S.layers.set(1),S.renderOrder=p,e.add(S),S}const r=new so(2,2),s=d=>new Vs().copy(d),n=a(s(new Ua(1)),Lf,Nf,0,Pn),u=a(new To(.5,1,96,2),Of,Uf,1,Et,Rt),l=a(s(r),Gf,Wf,2,Pn),c=a(s(r),Hf,Vf,3,Et);return{group:e,uniforms:o,chips:n,ring:u,plume:l,sparks:c}}class Yf{constructor(t,{onBurst:e,onConsumed:o}={}){this.scene=t,this.onBurst=e,this.onConsumed=o,this.sequences=new Map,this.blasts=[],this.slots=[],this.noise=null,this.serial=0}impact(t){var a;if((a=t.body)!=null&&a.burning||(t.pair||this._spawn(t,!1),!t.body||t.speed<7)||(this._blast(t,t.point,1),this.sequences.get(t.node)&&t.pair))return;this.retire(t.node);const o=Rf(t);o&&this.sequences.set(t.node,o)}_blast(t,e,o){const{size:a,speed:r,pair:s,sky:n}=t,u=Fa(Math.sqrt(r/110),.34,1),l=Fa(a*(n?.48:.29),4,n?1040:138)*(.55+.45*u)*o;this._spawn({...t,point:e,size:l*(s?.69:1),water:!1},!1,!0)}retire(t){var o;const e=this.sequences.get(t);e&&((o=e.hull)==null||o.dispose(),e.body.burning=!1,this.sequences.delete(t))}fracture(t){this._spawn(t,!0)}_spawn({point:t,normal:e,up:o=e,size:a,speed:r=0,sky:s=!1,water:n=!1,vacuum:u=!1},l,c=!1){if(!this.scene)return;const d=c?this.blasts:this.slots;a=Fa(a,3,1e3);const h=l?.52:Math.sqrt(Fa(r/180,0,1)),m=c?a:l?Fa(.09*a,.9,22):(1.8+2.1*Math.pow(a,.81))*(.49+.84*h)*(s?1.1:1);let p=!l&&d.find(w=>w.group.visible&&!w.uniforms.uBreak.value&&w.uniforms.uAge.value*w.seconds<.16&&w.group.position.distanceToSquared(t)<(.28*Math.max(m,w.priority))**2);if(p&&m<p.priority*1.15)return;p||(p=d.find(w=>!w.group.visible)),!p&&d.length<(c?Ef:Ff)&&(this.noise??(this.noise=Df()),p=Zf(this.scene,this.noise),d.push(p));const f=m*(l?.1:1);if(!p&&(p=d.reduce((w,C)=>w.weight<C.weight?w:C),p.weight>f))return;const{group:v,uniforms:y,chips:S,ring:x,plume:k,sparks:_}=p,M=e.clone().normalize();v.position.copy(t),v.quaternion.setFromUnitVectors(Bf,M),v.scale.setScalar(m),v.visible=!0,p.priority=p.weight=f,p.seconds=c?.34+.17*h:l?.52:Fa(.38+.108*Math.sqrt(m),.65,2.7),p.flashSeconds=c?.15:l?.13:.17+.09*h,p.hasAir=!u||c,y.uBlast.value=c,p.plumeEnd=c?u?.83:2.36:l||n?2:3.06,y.uWater.value=!l&&n,y.uBreak.value=l,y.uSky.value=s,y.uEnergy.value=h,y.uRadius.value=m,y.uSeed.value=++this.serial%1024*1.317,y.uAge.value=0,y.uGlint.value=1,y.uLocalUp.value.copy(o).normalize().applyQuaternion(v.quaternion.clone().invert()),y.uFall.value=Fa(9.81*p.seconds**2/m,l?.12:.86,1.85);const g=t.length();y.uSag.value=t.dot(M)>.9*g&&g>m?m/(2*g):0,S.visible=_.visible=!0,k.visible=p.hasAir,x.visible=!c&&!l&&!u,S.geometry.instanceCount=l?11:Math.round(15+h*20),_.geometry.instanceCount=l?34:Math.round(32+h*53),k.geometry.instanceCount=c?13:l?6:Math.round(19+h*13)}update(t){var e,o,a;if(t>0){this._advanceSlots(this.slots,t),this._advanceSlots(this.blasts,t);for(const[r,s]of this.sequences){for(s.age+=t,(e=s.hull)==null||e.update(s.age/s.duration);s.sites.length&&s.sites[0].time<=s.age;){const n=s.sites.shift(),u=n.p.clone().applyQuaternion(r.quaternion).add(r.position);this._blast(s.event,u,.66+.32*Math.abs(Math.sin(n.time*28))),(o=this.onBurst)==null||o.call(this,s.event,u)}s.age<s.duration||(this.retire(r),s.consume&&((a=this.onConsumed)==null||a.call(this,s.body)))}}}_advanceSlots(t,e){for(const o of t){const{group:a,uniforms:r}=o;if(!a.visible)continue;const s=r.uAge.value+=e/o.seconds,n=Math.max(0,1-s*o.seconds/o.flashSeconds);r.uGlint.value=r.uBreak.value?n:n*n,o.weight=o.priority*Math.exp(-2*s),o.ring.visible=o.hasAir&&!r.uBlast.value&&!r.uBreak.value&&s<(r.uWater.value?1.56:.94),o.chips.visible=s<1.77,o.sparks.visible=s<1.67,o.plume.visible=o.hasAir&&s<o.plumeEnd,a.visible=o.chips.visible||o.plume.visible}}clear(){for(const t of this.sequences.keys())this.retire(t);for(const t of[...this.slots,...this.blasts])t.group.visible=!1}dispose(){var t;this.clear();for(const{group:e}of[...this.slots,...this.blasts]){e.removeFromParent();for(const o of e.children)o.geometry.dispose(),o.material.dispose()}this.slots.length=this.blasts.length=0,(t=this.noise)==null||t.dispose(),this.noise=this.scene=null}}const Nn=1.36,m0=1.16,p0=Math.sin(Nn),f0=[32,128,1500,2800,9600],v0=96,g0=.32;function jf(){const i=[],t=[],e=[],o=v0,a=16;for(let s=0;s<=o;s++){const n=s/o*2-1,u=Math.sin(Nn*n)/p0,l=m0*(1-Math.cos(Nn*n)),c=Math.pow(1-n*n,.76);for(let d=0;d<a;d++){const h=2*Math.PI*d/a,m=(1-Math.cos(h))/2;if(i.push(u,.043*c*Math.sin(h),l+.17*c*m),t.push(n,m),!s)continue;const p=s*a+d,f=s*a+(d+1)%a;e.push(p-a,f-a,p,f-a,f,p)}}const r=new te;return r.setAttribute("position",new Yt(i,3)),r.setAttribute("uv",new Yt(t,2)),r.setIndex(e),r}const Un=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float uTime, uPower, uEnd, uTravel;
  // The wave travels along -Z. Sweep the entire leading lip back along
  // +Z, limiting its extent to the distance actually flown since release.
  vec2 lip(float x) {
    float a = x * ${Nn};
    return vec2(sin(a)/${p0}, (1.-cos(a))*${m0});
  }
  float wakeLength() {
    float radius = max(.001, length(modelMatrix[0].xyz));
    return min(uTravel / radius, 5.8 + 1.2*uPower);
  }
  // When the camera is inside a large cast, soften only its near glow.
  // No vertex positions or dimensions depend on the view.
  float nearGain(vec4 p) {
    return smoothstep(0., .72, -p.z / max(.001, length(modelViewMatrix[0].xyz)));
  }
  varying vec2 v;
`,Hn=`
  #include <logdepthbuf_pars_fragment>
  uniform float uTime, uPower, uFade, uEnd;
  varying vec2 v;
  const vec3 ice = vec3(.045, 1.55, 2.85);
  const vec3 gold = vec3(4.4, 1.94, .39);
  float filament(float y, float w) {
    float aa = max(fwidth(y) * .65, .0001);
    return (1. - smoothstep(max(0., w-aa), w+aa, abs(y))) * min(1., w/aa);
  }
`,qf=Un+`
  varying float vGain;
  void main() {
    v = uv;
    vec4 p = modelViewMatrix * vec4(position, 1.);
    vGain = nearGain(p);
    gl_Position = projectionMatrix * p;
    #include <logdepthbuf_vertex>
  }
`,$f=Hn+`
  varying float vGain;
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
    float fade = smoothstep(0.,.072,w)*uFade*density*vGain;
    float opacity = gl_FrontFacing ? .87 : 0.;
    #include <logdepthbuf_fragment>
    gl_FragColor = vec4(c * fade, opacity*fade);
  }
`,Xf=Un+`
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
    float h = open*(.061*flow + side*(.14+.065*sin(phase*.71)));
    vec3 p = vec3(edge.x, h, edge.y + dist*t);
    vec4 viewP = modelViewMatrix * vec4(p,1.);
    vec3 normal = normalize(modelViewMatrix[1].xyz);
    float facing = abs(dot(normal,normalize(viewP.xyz)));
    vGain = nearGain(viewP)*mix(.90,1.,smoothstep(.02,.46,facing))*smoothstep(.03,.63,dist);
    gl_Position = projectionMatrix * viewP;
    #include <logdepthbuf_vertex>
  }
`,Qf=Hn+`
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
    float fade = uEnd < 0. ? uFade : 1.-smoothstep(.0,${g0},uEnd);
    fade *= span * soft * vGain * mix(.48,1.,core);
    #include <logdepthbuf_fragment>
    gl_FragColor = vec4(col*fade, (.09+.12*wisps)*fade);
  }
`,Kf=Un+`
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
      center = vec3(edge.x, (r.y-.5)*(.10+.42*lag), edge.y + .05 + lag*dist);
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
    vLight = vec2(r.w, light * nearGain(p));
    gl_Position = projectionMatrix * p;
    #include <logdepthbuf_vertex>
  }
`,Jf=Hn+`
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
`,t1=Un+`
  void main() {
    v = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    #include <logdepthbuf_vertex>
  }
`,e1=Hn+`
  void main() {
    float rim = filament(v.x-.87,.037);
    float silk = filament(v.x-.66+.06*sin(v.y*7.), .009);
    float fade = pow(max(0.,1.-v.y), 1.7) * smoothstep(0.,.86,v.x);
    vec3 c = ice * (.55*v.x + 1.6*exp(-abs(v.x-.87)*19.)) + vec3(3.,4.,5.)*rim + gold*silk;
    fade *= 1.-smoothstep(.9, 1., v.x);
    #include <logdepthbuf_fragment>
    gl_FragColor = vec4(c, fade);
  }
`,vc=20,_s=.145,wn=3,Ms=4,{smoothstep:gc}=$;class o1{constructor(t){this.root=new Ct,this.root.name="SwordWave",t.add(this.root),this.wave=new Ct,this.root.add(this.wave),this.uniforms={uTime:{value:0},uPower:{value:0},uEnd:{value:-1},uFade:{value:0},uTravel:{value:0}};const e=(s,n,u,l,c=!1)=>{const d=new xt(n,new It({vertexShader:u,fragmentShader:l,uniforms:this.uniforms,transparent:!0,depthWrite:!1,toneMapped:!1,blending:c?Pn:Et,premultipliedAlpha:c,side:Rt,forceSinglePass:!0}));return d.renderOrder=c?15:16,d.layers.set(1),d.frustumCulled=!1,s.add(d),d};this.edge=e(this.wave,jf(),qf,$f,!0);const o=new Vs().copy(new so(2,1,v0,28));o.instanceCount=3,this.wake=e(this.wave,o,Xf,Qf,!0),this.wake.renderOrder=14;const a=new Vs().copy(new so(2,2));this.sparks=e(this.wave,a,Kf,Jf);const r=new so(1,1,Ms,(vc-1)*wn);r.attributes.position.setUsage(Ni),r.attributes.uv.setUsage(Ni),this.trail=e(this.root,r,t1,e1),this.samples=Array.from({length:vc},()=>({hilt:new z,tip:new z,age:1/0})),this.hiltPath=new xo([],!1,"catmullrom"),this.tipPath=new xo([],!1,"catmullrom"),this.axisX=new z,this.axisY=new z,this.axisZ=new z,this.basis=new Dt,this.clear()}trace(t,e){if(!(t!=null&&t.visible))return;t.updateWorldMatrix(!0,!1);const o=this.samples.pop();this.samples.unshift(o),o.age=0,o.hilt.set(0,0,.36).applyMatrix4(t.matrixWorld).sub(e),o.tip.set(0,0,3.42).applyMatrix4(t.matrixWorld).sub(e)}_ribbon(t){const{geometry:e}=this.trail,{position:o,uv:a}=e.attributes;let r=0;for(const s of this.samples){if(s.age>=_s)break;this.hiltPath.points[r]=s.hilt,this.tipPath.points[r++]=s.tip}if(this.trail.visible=r>=2,this.trail.visible){this.hiltPath.points.length=this.tipPath.points.length=r;const s=wn*(r-1);for(let n=0;n<=s;n++){const u=this.hiltPath.getPoint(n/s,this.axisX),l=this.tipPath.getPoint(n/s,this.axisY),c=Math.min(r-2,Math.floor(n/wn)),d=$.lerp(this.samples[c].age,this.samples[c+1].age,n/wn-c);for(let h=0;h<=Ms;h++){const m=n*(Ms+1)+h,p=this.axisZ.lerpVectors(u,l,h/Ms);o.setXYZ(m,p.x,p.y,p.z),a.setY(m,d/_s)}}e.setDrawRange(0,6*Ms*s),o.needsUpdate=a.needsUpdate=!0}for(let s=0;s<r;s++)this.samples[s].age+=t}update(t,e){(this.trail.visible||this.samples[0].age<_s)&&(this.trail.position.copy(e),this._ribbon(t));const o=this.uniforms;if(!this.wave.visible||o.uEnd.value<0)return;const a=o.uEnd.value+=t;o.uTime.value+=t,this.edge.position.z=this.wake.position.z=-Math.min(1.16,a*8.2),o.uFade.value=1-gc(a,.063,.155),this.edge.visible=a<.155,this.wake.visible=a<g0,this.wave.visible=a<.48}launch(t,e,o,a){const r=this.uniforms;r.uPower.value=(o-1)/4,r.uEnd.value=-1,this.edge.position.z=this.wake.position.z=0,r.uTravel.value=0,this.wave.visible=this.edge.visible=!0,this.wake.visible=!1,this.sparks.geometry.instanceCount=68+o*12,this.up=new z(0,1,0).applyQuaternion(t.quaternion),this.right=new z(1,0,0).applyQuaternion(t.quaternion);const s=this.samples[0],n=this.samples.find(u=>u.age>=.045&&u.age<_s)??this.samples[1];this.sweep=!Number.isFinite(a)&&n.age<_s?s.tip.clone().sub(n.tip):null,this.roll=Number.isFinite(a)?a:-.46,this.wave.scale.setScalar(f0[o-1]*.5),this.sparks.scale.setScalar(1)}fly({origin:t,direction:e,meters:o,speed:a,flight:r},s,n){const u=this.uniforms;u.uTime.value=r,u.uFade.value=n?1:1-gc(s,.7,1);const l=this.axisZ.copy(e).negate(),c=this.axisX.set(0,0,0);this.sweep&&c.copy(this.sweep).projectOnPlane(l);const d=c.lengthSq()>.0025;d||(c.crossVectors(this.up,l),c.lengthSq()<.001&&c.copy(this.right).projectOnPlane(l)),c.normalize();const h=this.axisY.crossVectors(l,c).normalize();this.wave.quaternion.setFromRotationMatrix(this.basis.makeBasis(c,h,l)),d||this.wave.rotateZ(this.roll);const m=Math.max(0,o-a*r);u.uTravel.value=m,this.wake.visible=m>.05,this.wave.position.copy(t).addScaledVector(e,o)}end(t){if(!t){this.wave.visible=this.wake.visible=!1;return}this.uniforms.uEnd.value=0,this.sparks.scale.setScalar(Math.min(1,(.78+.28*this.uniforms.uTravel.value)/this.wave.scale.x)),this.sparks.geometry.instanceCount=144}clear(){for(const t of this.samples)t.age=1/0;this.wave.visible=this.wake.visible=this.trail.visible=!1}dispose(){this.root.removeFromParent(),this.root.traverse(t=>{t.isMesh&&(t.geometry.dispose(),t.material.dispose())})}}const y0=`
  #include <common>
  uniform vec3 hilt, tip;
  uniform float power, charge, age, after;
  varying vec2 v;
  varying float intensity, gold;
`,Vn=i=>y0+`
  #include <logdepthbuf_pars_vertex>
  void main() {
    v = position.xy;
    intensity = 1.;
    gold = 0.;
    ${i}
    gl_Position = projectionMatrix * eye;
    #include <logdepthbuf_vertex>
  }
`,Zn=i=>y0+`
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    vec3 cold = vec3(.12, 1.22, 2.35);
    vec3 hot = vec3(2.85, 1.11, .18);
    vec3 tint = mix(cold, hot, gold);
    float alpha = 0.;
    ${i}
    float env = smoothstep(0.,.19,charge) * (1.-smoothstep(.025,.34,after));
    gl_FragColor = vec4(tint, alpha * intensity * env);
  }
`,a1=Vn(`
  float i = float(gl_InstanceID);
  vec3 seed = fract((i + 1.) * vec3(.618034, .324718, .754878));
  float phase = fract(seed.y + age*(.83 + seed.x*.91) + charge*charge*.53);
  float a = seed.x*PI2 + phase*2.67;
  vec3 radial = vec3(cos(a), (seed.z-.5)*1.26, sin(a));
  float radius = (1.1 + 2.95*power) * (1.-phase);
  vec3 to = mix(hilt,tip, .34+.66*seed.z);
  vec3 p = mix(vec3(0.,1.,0.),to,phase) + radial*radius;
  vec3 tangent = to-vec3(0.,1.,0.)-radial*(1.1+2.95*power)
               + vec3(-sin(a),0.,cos(a))*radius*2.67;
  intensity = sin(phase*PI) * (.38+charge) * (1.-smoothstep(0.,.064,after));
  float size = .044 + .19*phase*charge;
  if (mod(i,3.) < .5) {
    p = to + radial * (after*(3.+seed.y*13.) + .1);
    tangent = radial;
    intensity = 1.6 * smoothstep(0.,.028,after);
    size = .14+.28*seed.y;
  }
  vec4 eye = modelViewMatrix*vec4(p,1.);
  vec2 axis = (modelViewMatrix*vec4(tangent,0.)).xy;
  axis /= max(.0001,length(axis));
  eye.xy += axis*v.x*size + vec2(-axis.y,axis.x)*v.y*(.009+.012*seed.y);
  gold = step(.7,power)*step(.42,seed.z);
`),s1=Zn(`
  alpha = pow(max(0.,1.-abs(v.y)),1.8)*(1.-abs(v.x));
  tint += vec3(.62)*alpha;
`),n1=Vn(`
  float i = float(gl_InstanceID);
  float t = uv.x;
  float collapse = smoothstep(.70,.97,charge);
  float angle = i*2.4 + age*4.4 + t*4.7;
  float radius = (1.-t) * (.45+power*1.57) * (1.-collapse*.82);
  vec3 base = mix(hilt,vec3(0.,.13+i*.08,0.),power*power);
  vec3 p = mix(base, mix(hilt,tip,.85),t) + radius*vec3(cos(angle),.15*sin(angle),sin(angle));
  vec4 eye = modelViewMatrix*vec4(p,1.);
  vec3 tangent = tip-base+radius*4.7*vec3(-sin(angle),.15*cos(angle),cos(angle));
  vec2 axis = (modelViewMatrix*vec4(tangent,0.)).xy;
  eye.xy += vec2(-axis.y,axis.x)/max(length(axis),.001)*v.y*(.019+.036*power);
  float head = fract(age*1.95 + i*.322);
  intensity = sin(t*PI)*(.4+1.6*exp(-abs(head-t)*12.))*(1.-collapse);
  gold = step(.9,power) * mod(i,2.);
`),i1=Zn(`
  alpha = exp(-4.*abs(v.y))*1.46;
`),r1=Vn(`
  vec3 end = mix(hilt,tip,.86);
  vec4 eye = modelViewMatrix*vec4(end,1.);
  if (gl_InstanceID == 0) {
    vec2 axis = (modelViewMatrix*vec4(tip-hilt,0.)).xy;
    axis /= max(.001,length(axis));
    eye = modelViewMatrix*vec4(mix(hilt,tip,uv.x),1.);
    eye.xy += vec2(-axis.y,axis.x)*v.y*(.12+.19*charge);
    gold = step(.99,power)*charge;
  } else {
    float pulse = exp(-after*14.)*pow(charge,5.);
    eye.xy += v*(.26+.52*charge+power*.43+1.24*pulse)*vec2(1.65,1.);
    intensity = .14+.39*charge+pulse;
    gold = -1.;
    v.x *= 1.65;
  }
`),l1=Zn(`
  if (gold < 0.) {
    tint = mix(cold,hot,step(.7,power));
    float r = length(v);
    alpha = .47*exp(-4.5*r)+3.*exp(-24.*r)
          + exp(-abs(v.y)*142.-abs(v.x)*2.8)+.62*exp(-abs(v.x)*111.-abs(v.y)*6.);
    alpha *= 1.-smoothstep(.74,1.,max(abs(v.x)/1.65,abs(v.y)));
    tint += vec3(1.9)*exp(-18.*r);
  } else {
    float d = abs(v.y);
    alpha = (exp(-d*4.)*.61+exp(-d*26.)*3.)*(1.-v.x*v.x);
    tint += vec3(1.6)*exp(-d*17.);
  }
`),c1=Vn(`
  float outer = float(gl_InstanceID);
  float radius = (.91+power*1.23+.55*outer) *
      (.55+.45*smoothstep(.0,.44,charge)-.13*pow(charge,5.)+after*3.2);
  vec3 p = vec3(v.x*radius,.12+outer*(.14+charge*.28)+after*1.3,v.y*radius);
  vec4 eye = modelViewMatrix * vec4(p,1.);
  intensity = (.54+charge)*smoothstep(.05+outer*.26,.48+outer*.22,charge);
  gold = outer;
`),u1=Zn(`
  float r = length(v);
  float a = atan(v.y,v.x)+(1.-2.*gold)*(age*.56+charge*charge*.62);
  float aa = max(fwidth(r),.003);
  float rim = 1.-smoothstep(.003,aa+.005,abs(r-.83));
  float band = 1.-smoothstep(.004,aa+.008,abs(r-.746));
  float tick = step(.78,cos(80.*a))*smoothstep(.74,.76,r)*(1.-smoothstep(.78,.81,r));
  float ray = pow(max(cos(8.*a),0.),48.);
  float diamond = 1.-smoothstep(.0,.014+aa,abs(abs(r-.83)+abs(sin(4.*a))*.42-.088));
  alpha = (.74*rim+1.43*band*smoothstep(-.5,.6,cos(4.*a))+.63*tick
        +diamond*.92+ray*exp(-abs(r-.83)*12.)+.26*exp(-abs(r-.83)*24.))
        * min(1.,.015/aa);
`);class d1{constructor(t){this.root=new Ct,this.root.visible=!1,t.add(this.root),this.uniforms={hilt:{value:new z},tip:{value:new z},charge:{value:0},age:{value:0},after:{value:0},power:{value:0}};const e=(o,a,r,s=1)=>{const n=new Vs().copy(new so(2,2,s));n.instanceCount=r;const u=new xt(n,new It({uniforms:this.uniforms,vertexShader:o,fragmentShader:a,transparent:!0,blending:Et,side:Rt,forceSinglePass:!0,depthWrite:!1,toneMapped:!1}));return u.layers.set(1),u.frustumCulled=!1,u.renderOrder=15,this.root.add(u),u};e(r1,l1,2),this.currents=e(n1,i1,0,40),this.motes=e(a1,s1,0),this.seal=e(c1,u1,0)}update(t,e,o,a){const r=t.handSwordHolder;if(this.root.visible=!!(r!=null&&r.visible)&&a<.34,!this.root.visible)return;this.root.position.copy(t.group.position),this.root.quaternion.copy(t.group.quaternion),this.root.updateWorldMatrix(!0,!1),r.updateWorldMatrix(!0,!1);const s=this.uniforms;this.root.worldToLocal(s.hilt.value.set(0,0,.32).applyMatrix4(r.matrixWorld)),this.root.worldToLocal(s.tip.value.set(0,0,3.12).applyMatrix4(r.matrixWorld)),s.power.value=(e-1)*.25,s.charge.value=$.clamp(1+a/o,0,1),s.age.value=o+a,s.after.value=Math.max(0,a),this.motes.geometry.instanceCount=18+9*e*e,this.currents.visible=e>1&&s.charge.value<.97,this.currents.geometry.instanceCount=e-1,this.seal.visible=e>=3,this.seal.geometry.instanceCount=e>=4?2:1}}const h1=`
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
`,m1=`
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
`;function p1(i,t){var a;const e=r=>[r.x,r.z].map(s=>Math.round(s*5e3)).join(","),o=new Map;for(const[r,s]of i){const n=e(r),u=e(s);n!==u&&(o.has(n)||o.set(n,new Map),o.has(u)||o.set(u,new Map),o.get(n).set(u,s),o.get(u).set(n,r))}for(const r of o.keys()){const s=[];let n,u=r;for(;((a=o.get(u))==null?void 0:a.size)===2;){const[c,d]=[...o.get(u)].find(([h])=>h!==n);s.push(d),o.delete(u),n=u,u=c}if(u!==r||s.length<3){o.delete(r);continue}const l=s.map(c=>new ao(c.x,c.z));for(const[c,d,h]of Mc.triangulateShape(l,[]))t(s[c],s[d],s[h])}}function f1(i,t,e){const o=i.geometry,a=o.attributes.position,r=o.index,s=[],n=[],u=[],l=t.clone().invert(),c=new z,d=c.clone(),h=c.clone(),m=c.clone(),p=new Dt,f=new Dt,v=(_,M,g)=>{for(const w of[_,M,g])n.push(w.x,w.y,w.z),c.copy(w).applyMatrix4(l),s.push(c.x,c.y,c.z)},y=new wo;o.boundingBox||o.computeBoundingBox();const S=(_,M)=>_.fromBufferAttribute(a,r?r.getX(M):M).applyMatrix4(f),x=new wo(new z(-1,-.14,-1),new z(1,.14,1));for(let _=0;_<(i.isInstancedMesh?i.count:1);_++){if(f.copy(t),i.isInstancedMesh){if(i.getMatrixAt(_,p),!p.determinant())continue;f.multiply(p)}if(y.copy(o.boundingBox).applyMatrix4(f).intersectsBox(x)){for(let M=0;M<((r==null?void 0:r.count)??a.count);M+=3)if(S(d,M),S(h,M+1),S(m,M+2),!!y.makeEmpty().expandByPoint(d).expandByPoint(h).expandByPoint(m).intersectsBox(x)){if(v(d,h,m),e&&u.length<2048){const g=[d,h,m].filter(w=>Math.abs(w.y)<4e-5);g.length===2&&u.push(g.map(w=>w.clone()))}if(s.length>=9*8192)break}if(s.length>=9*8192)break}}if(!s.length)return null;u.length&&p1(u,v);const k=new te;return k.setAttribute("position",new Yt(s,3)),k.setAttribute("section",new Yt(n,3)),k}class v1{constructor(){this.patches=[]}strike({point:t,up:e,tangent:o,radius:a,owners:r,fill:s,contact:n=t,direction:u,delay:l=0}){const c=e.clone().normalize(),d=o.clone().projectOnPlane(c);d.lengthSq()<1e-6&&d.set(Math.abs(c.x)<.8?1:0,Math.abs(c.x)<.8?0:1,0).projectOnPlane(c),d.normalize();const h=new Dt().makeBasis(d,c,d.clone().cross(c)).scale(new z().setScalar(a)).setPosition(t).invert(),m={value:-l},p={value:n.clone().applyMatrix4(h)},f={value:(u==null?void 0:u.clone().transformDirection(h))??new z(0,0,-1)},v={value:.01},y=new z;let S=0;for(const x of r){if(S>=12)break;if(!(x!=null&&x.visible)||!Ln(x))continue;x.updateWorldMatrix(!0,!1);const k=f1(x,h.clone().multiply(x.matrixWorld),s);if(!k)continue;const _=k.attributes.section;for(let w=0;w<_.count;w++)y.fromBufferAttribute(_,w),!(Math.abs(y.y)>.14)&&(v.value=Math.max(v.value,Math.min(1,y.distanceTo(p.value))));const M=new It({vertexShader:h1,fragmentShader:m1,uniforms:{age:m,entry:p,flight:f,reach:v},side:Rt,transparent:!0,depthWrite:!1,forceSinglePass:!0,toneMapped:!1}),g=new xt(k,M);g.layers.set(1),g.name="Fracture surface",g.renderOrder=1,x.add(g),this.patches.push({owner:x,source:x.geometry,mark:g,age:m}),S++}for(v.value===.01&&(v.value=1);this.patches.length>36;)this._remove(0)}update(t){let e;for(let o=this.patches.length-1;o>=0;o--){const{owner:a,source:r,age:s}=this.patches[o];if(a.geometry!==r||!a.visible){this._remove(o);continue}e!==s&&(s.value=Math.min(15,s.value+t)),e=s}}_remove(t){const{mark:e}=this.patches.splice(t,1)[0];e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}retire(t){for(let e=this.patches.length-1;e>=0;e--)for(let o=this.patches[e].owner;o;o=o.parent)if(o===t){this._remove(e);break}}clear(){for(;this.patches.length;)this._remove(this.patches.length-1)}}const g1=64,b0=[4e3,12e3,32e3,8e4,2e5],cr=[0,2,5,9,14],x0=cr.at(-1);function yc(i=0){const t=Math.max(0,cr.findLastIndex(e=>i>=e));return{level:t+1,range:b0[t],next:cr[t+1]}}class y1{constructor({scene:t,planet:e,surface:o,orbital:a,hero:r,audio:s,camera:n,strikes:u=0,onRank:l,onOutOfRange:c,onPlanetHit:d}){this.planet=e,this.surface=o,this.orbital=a,this.hero=r,this.audio=s,this.camera=n,this.root=new Ct,this.root.name="MegaDebris",t.add(this.root),this.owned=new Set,this.fx=new Yf(t,{onBurst:(h,m)=>{var p,f;h.vacuum||(f=(p=this.audio)==null?void 0:p.playStructureBurst)==null||f.call(p,h.speed,m.distanceTo(n.position))},onConsumed:h=>{this.motion.remove(h)&&this._retire(h.node)}}),this.sword=new o1(t),this.charge=new d1(this.sword.root),this.cuts=new v1,this.strikes=Math.max(0,Math.min(x0,Math.floor(Number(u)||0))),this.rank=yc(this.strikes),this.onRank=l,this.onOutOfRange=c,this.onPlanetHit=d,this.motion=new Tf({planet:e,onImpact:h=>this._impact(h)}),this.cast=new Cc,this.action=null,this.hits=0,this.impacts=0}pick(t,e=!1){this.camera.updateMatrixWorld(),this.cast.setFromCamera(t,this.camera);let o=null;for(const r of[this.surface,this.orbital])r.group.updateWorldMatrix(!0,!0),r.group.traverseVisible(s=>{if(!Ln(s))return;const n=this.cast.intersectObject(s,!1)[0];n&&(!o||n.distance<o.distance)&&(o=n,o.sky=r===this.orbital)});if(!o&&!e)return null;const a=this.planet.raycastPlanet(this.cast);return a&&(!o||a.distance+1<o.distance)?e?{point:a.point??this.cast.ray.at(a.distance,new z)}:null:o}trigger(t,e){var u,l,c;if(this.action)return"busy";const o=this.pick(t,!0),a=o!=null&&o.object?o:null,r=kr[this.rank.level-1],s=(u=this.hero.actions)==null?void 0:u[r.clip],n=(s==null?void 0:s.getClip().duration)??r.release+.53;return this.action={hit:a,roll:e,age:0,duration:n,releaseAt:r.release,clip:r.clip,level:this.rank.level,local:a==null?void 0:a.object.worldToLocal(a.point.clone()),aim:o==null?void 0:o.point,direction:this.cast.ray.direction.clone(),flight:0,finished:!1},this.hero.avatarState.swordSheathed&&this.hero.toggleSwordSheathe(!1),s&&(this.hero.avatarState.activeClip=r.clip,s.reset()),(c=(l=this.audio)==null?void 0:l.playSwordCharge)==null||c.call(l,this.rank.level,r.release),a?a.sky?"sky":"surface":"free"}cancelAction(){var t,e;this.action&&this.hero.avatarState.activeClip===this.action.clip&&(this.hero.avatarState.activeClip="__auto__"),(e=(t=this.audio)==null?void 0:t.stopSwordCharge)==null||e.call(t),this.charge.root.visible=!1,this.action=null,this.sword.clear()}_swing(t){var r,s,n,u,l,c;const e=this.action;e.age+=t;const o=this.hero,a=((s=(r=o.actions)==null?void 0:r[e.clip])==null?void 0:s.time)??e.age;if(a>=e.releaseAt-.18&&a<e.releaseAt+.14&&e.age<e.duration&&this.sword.trace(o.handSwordHolder,o.group.position),this.charge.update(o,e.level,e.releaseAt,e.origin?e.age-e.released:a-e.releaseAt),!e.origin&&a>=e.releaseAt){e.released=e.age;const d=o.handSwordHolder;d!=null&&d.visible?e.origin=d.localToWorld(new z(0,0,3.06)):e.origin=o.group.position.clone().addScaledVector(o.localUp,1.25),(u=(n=this.audio)==null?void 0:n.stopSwordCharge)==null||u.call(n),this.sword.launch(this.camera,e.origin,e.level,e.roll),(c=(l=this.audio)==null?void 0:l.playSwordWave)==null||c.call(l,e.level)}e.origin&&!e.finished&&this._fly(e,t),e.age>=e.duration-.035&&(o.avatarState.activeClip===e.clip&&(o.avatarState.activeClip="__auto__"),e.finished&&(this.action=null))}_fly(t,e){var S,x,k,_;const{level:o,range:a}=this.rank,{hit:r,aim:s,direction:n,origin:u}=t;r&&r.object.localToWorld(s.copy(t.local));const l=s?u.distanceTo(s):a;if(s&&l>.001&&n.subVectors(s,u).normalize(),!t.flight){r&&l>a&&((S=this.onOutOfRange)==null||S.call(this,l,a));const M=this.hero.velocity;t.speed=Math.max(0,(M==null?void 0:M.dot(n))??0),t.drift=M==null?void 0:M.clone().projectOnPlane(n)}const c=!!s&&l<=a,d=c?l:a;t.flight+=e;const h=Math.log1p(d/7),m=.078+.086*h,p=Math.min(1,t.flight/m),f=p*(1.38-.38*p),v=Math.min(.85,1.65*f0[o-1]/Math.max(.001,d)),y=$.lerp(7*Math.expm1(f*h),d*f,v)+t.speed*t.flight;if(t.meters=p<1?Math.min(d,y):d,this.sword.fly(t,Math.max(p,t.meters/Math.max(.001,d)),c),t.meters<d){if(t.drift){const M=Math.min(t.flight,d/Math.max(1,t.drift.length()));this.sword.wave.position.addScaledVector(t.drift,M*(1-t.meters/d))}return}if(t.finished=!0,this.sword.end(c),!!c){if((k=(x=this.audio)==null?void 0:x.playSwordWaveHit)==null||k.call(x,o,s.distanceTo(this.camera.position)),!r){o===b0.length&&!this.planet.evaluator.isRingworld&&((_=this.onPlanetHit)==null||_.call(this,s,new z(1,0,0).applyQuaternion(this.sword.wave.quaternion)));return}(r.sky?this.orbital:this.surface).group.updateWorldMatrix(!0,!0),r.tangent=new z(1,0,0).applyQuaternion(this.sword.wave.quaternion),r.direction=n,this._release(r)}}_release(t){var v,y,S,x,k;const e=t.sky,{planet:o,surface:a,orbital:r}=this,s=o.getSurfaceInfoAtWorldPos(t.point),n=e?s.upNormal:a._upNormal,u=e?$.clamp(o.evaluator.R*.31,580,2300):$.clamp(155*a._scale,85,340);let l=e?null:a.releaseSupports(t);const c=l===null;if(l===null&&(l=bf((e?r:a).group,t,{sky:e,up:n,radius:u,owned:this.owned}),!e&&l.length&&l.push(...a.markDeckFailure(t.point,u))),!l.length)return;if(this.hits++,this.rank.next){const _=this.rank.level;this.rank=yc(++this.strikes),(v=this.onRank)==null||v.call(this,this.rank,this.strikes,this.rank.level>_)}const d=((y=t.face)==null?void 0:y.normal.clone().transformDirection(t.object.matrixWorld))??n;this.fx.fracture({point:t.point,normal:d,up:n,sky:e,size:Math.min(220,u),vacuum:((S=o.planetSpec.atmosphere)==null?void 0:S.enabled)===!1||s.altitude>(((x=o.planetSpec.atmosphere)==null?void 0:x.height)??1500)});const h=l[0].section,m=new Set;h?m.add(h.stationary):(k=t.object)!=null&&k.parent&&m.add(t.object);for(const _ of l){if(this.motion.bodies.length>=g1){const b=this.motion.bodies.find(A=>A.phase==="settled")||this.motion.bodies[0];this.motion.remove(b),this._retire(b.node)}const{node:M,delay:g,tilt:w}=_;M.updateWorldMatrix(!0,!0);const C=new wo().setFromObject(M).getCenter(new z),P=new Ct;P.position.copy(C),P.name=M.name||(e?"Orbit fragment":"Surface fragment"),this.root.add(P),P.attach(M),this.motion.add(P,{sky:e,delay:g+.205,tilt:w,origin:t.point}),M.traverseVisible(b=>{Ln(b)&&m.add(b)});for(const b of _.joints??[])this.cuts.strike({...b,delay:.205,tangent:t.tangent??new z(1,0,0)})}const p=t.tangent||new z(1,0,0).applyQuaternion(this.camera.quaternion),f=e||!h&&Math.abs(d.dot(n))>.82?new z().crossVectors(d,p).normalize():n;this.cuts.strike({point:(h==null?void 0:h.point)??t.point,radius:(h==null?void 0:h.radius)??u*(e?.86:c?.22:.55),contact:t.point,direction:t.direction,up:f.lengthSq()>.5?f:n,tangent:p,owners:m,fill:c&&!e})}_impact(t){var c,d,h,m;const{point:e,speed:o,size:a}=t;if(o<5||a<1)return;this.impacts++;const r=this.planet.getSurfaceInfoAtWorldPos(e),s=!t.pair&&r.isWater,n=this.planet.planetSpec.atmosphere,u=(n==null?void 0:n.enabled)===!1||r.altitude>((n==null?void 0:n.height)??1500);if(this.fx.impact({...t,water:s,vacuum:u}),u)return;const l=e.distanceTo(this.camera.position);t.pair?(d=(c=this.audio)==null?void 0:c.playStructureBurst)==null||d.call(c,o,l):(m=(h=this.audio)==null?void 0:h.playStructureImpact)==null||m.call(h,o,l,s)}update(t){this.cuts.update(t),this.action&&this._swing(t),this.sword.update(t,this.hero.group.position),this.motion.update(t),this.fx.update(t)}_retire(t){this.fx.retire(t),this.cuts.retire(t),t.removeFromParent(),t.traverse(e=>{e.isInstancedMesh&&e.dispose(),this.owned.delete(e.geometry)&&e.geometry.dispose()})}clear(){for(this.cancelAction(),this.motion.clear(),this.fx.clear(),this.cuts.clear();this.root.children.length;)this._retire(this.root.children.at(-1));for(const t of this.owned)t.dispose();this.owned.clear(),this.hits=this.impacts=0}stats(){var t,e;return{hits:this.hits,impacts:this.impacts,active:this.motion.activeCount,settled:this.motion.settledCount,sword:{...this.rank,strikes:this.strikes,meters:((t=this.action)==null?void 0:t.meters)??null,form:((e=this.action)==null?void 0:e.clip)??null,charge:this.action&&!this.action.origin?Math.min(1,this.action.age/this.action.releaseAt):null},pieces:this.motion.bodies.map(o=>({name:o.node.name,phase:o.phase,sky:o.sky,age:o.age,speed:o.velocity.length(),position:o.node.position.toArray()}))}}dispose(){this.clear(),this.root.removeFromParent(),this.fx.dispose(),this.sword.dispose()}}function b1(i,t){const e=i.clone().normalize(),o=t.clone().projectOnPlane(e);return o.lengthSq()<1e-6&&o.set(Math.abs(e.x)<.8?1:0,Math.abs(e.x)<.8?0:1,0).projectOnPlane(e),o.normalize(),new Dt().makeBasis(o,e.clone().cross(o),e)}const w0=`
  uniform float reach, charge;
  float arrival(vec3 n) {
    return reach - acos(clamp(n.z / max(.001, length(n.xz)), -1., 1.));
  }
`,x1=w0+`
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
`,w1=`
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
`,_1=w0+`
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
`,M1=`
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
`,S1=`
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
`,C1=`
  void main() {
    #include <logdepthbuf_fragment>
    float limb = length(cross(normalize(outward),normalize(cameraPosition-world)));
    float r = limb*1.83;
    float f = max(0.,r-1.);
    float fire = fbm(vec3(p.xy*8.,age*.39));
    float strength = (.44+fire)*exp(-f*7.)*(1.-smoothstep(1.46,1.79,r));
    gl_FragColor = vec4(vec3(2.36,.49,.067),strength*opened);
  }
`,k1=`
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
`,P1=`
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
`,A1=`
  #include <logdepthbuf_pars_fragment>
  varying vec2 uvJet;
  varying vec3 tint;
  varying float intensity;
  void main() {
    #include <logdepthbuf_fragment>
    float a = (1.-abs(uvJet.y))*smoothstep(-1.,.74,uvJet.x)*(1.-smoothstep(.65,1.,uvJet.x));
    gl_FragColor = vec4(tint,a*intensity);
  }
`;class bc{constructor({radius:t,point:e,tangent:o,mapGLSL:a,textures:r}){en(this,"sweepSeconds",.6);en(this,"flashAt",this.sweepSeconds+.43);en(this,"burstAt",this.flashAt+.055);const s=b1(e,o);this.root=new Ct,this.root.name="PlanetSplit",this.root.quaternion.setFromRotationMatrix(s),this.root.scale.setScalar(t);const n=this.uniforms={...r,age:{value:0},opened:{value:0},reach:{value:0},charge:{value:0},frame:{value:new Gn().setFromMatrix4(s)}},u=(v,y)=>new It({uniforms:n,vertexShader:x1,fragmentShader:w1+v,...y}),l=u(a+_1,{defines:{CUT_SURFACE:1}}),c=u(M1,{side:Rt}),d=this.halves=[],h=new Ca(1,192).rotateX(Math.PI/2);for(const v of[-1,1]){const y=new Ct;y.name=v<0?"Lower hemisphere":"Upper hemisphere";const S=v<0?Math.PI/2:0,x=new ie(1,192,56,0,2*Math.PI,S,Math.PI/2);y.add(new xt(x,l),new xt(h,c)),this.root.add(y),d.push(y)}this.core=new xt(new ie(.257,96,56),u(S1)),this.core.name="Exposed core",this.glow=new xt(new ie(.47,72,36),u(C1,{transparent:!0,blending:Et,depthWrite:!1,side:dr})),this.root.add(this.core,this.glow);const m={transparent:!0,depthWrite:!1,blending:Et,side:Rt,forceSinglePass:!0},p=u(k1,m);this.fissure=new xt(new Ye(1.004,1.004,.4,192,1,!0),p),this.sheet=new xt(new To(.24,1.82,192).rotateX(Math.PI/2),p);const f=new Vs().copy(new so(2,2));f.instanceCount=2100,this.jets=new xt(f,new It({uniforms:n,vertexShader:P1,fragmentShader:A1,...m})),this.jets.frustumCulled=!1,this.root.add(this.fissure,this.sheet,this.jets),this.setTime(0)}setTime(t){const e=Math.max(0,t-this.flashAt),o=t>=this.flashAt;this.uniforms.age.value=e;const a=$.clamp(t/this.sweepSeconds,0,1);this.uniforms.reach.value=(Math.PI+.05)*a*(.46+.54*a),this.uniforms.charge.value=$.clamp((t-this.sweepSeconds)/(this.flashAt-this.sweepSeconds),0,1);const r=Math.max(0,t-this.burstAt),s=1-Math.pow(1-Math.min(1,r/.132),3),n=1-Math.exp(-Math.max(0,r-.117)*.265),u=.082*s+.505*n,l=.1*s+.9*n;this.uniforms.opened.value=l,this.jets.visible=o&&e<2.5,this.sheet.visible=this.fissure.visible=o&&e<1.05;for(let c=0;c<2;c++){const d=c===0?-1:1,h=this.halves[c];h.position.set(d*.08*l,d*u,0),h.rotation.x=-d*.215*l,h.children[1].visible=u>0}this.core.visible=this.glow.visible=u>0,this.core.rotation.y=e*.22}dispose(){this.root.removeFromParent();const t=new Set,e=new Set;this.root.traverse(o=>{o.isMesh&&(t.add(o.geometry),e.add(o.material))});for(const o of t)o.dispose();for(const o of e)o.dispose()}}const T1=[[0,0,1],[1,0,0],[0,0,-1],[-1,0,0],[0,1,0],[0,-1,0]],_0=1.015/Math.sqrt(35),z1=`
  uniform sampler2D side0, side1, side2, side3, side4, side5;
  vec3 mapPlanet(vec3 d) {
    vec3 w = pow(abs(d), vec3(11.));
    vec3 q = .5 / ((6.-abs(d))*${_0});
    vec3 z = d.z>0. ? texture2D(side0,.5+d.xy*q.z).rgb : texture2D(side2,.5+vec2(-d.x,d.y)*q.z).rgb;
    vec3 x = d.x>0. ? texture2D(side1,.5+vec2(-d.z,d.y)*q.x).rgb : texture2D(side3,.5+d.zy*q.x).rgb;
    vec3 y = d.y>0. ? texture2D(side4,.5+vec2(d.x,-d.z)*q.y).rgb : texture2D(side5,.5+d.xz*q.y).rgb;
    return (x*w.x+y*w.y+z*w.z)/max(.00001,w.x+w.y+w.z);
  }
`;function R1(i,t){return new xt(new ie(i*1.095,112,64),new It({uniforms:{sun:{value:t},fade:{value:1}},transparent:!0,depthWrite:!1,blending:Et,vertexShader:`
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
      `}))}class B1{constructor({scene:t,camera:e,planet:o,surface:a,pipeline:r,audio:s,effect:n=bc}){Object.assign(this,{scene:t,camera:e,planet:o,surface:a,pipeline:r,audio:s,effect:n}),this.maps=[],this.fx=null,this.age=0}canStart(){const t=this.planet.evaluator;return t&&!t.isRingworld&&this.camera.position.length()>1.85*t.R}_capture(t){const{scene:e,planet:o,pipeline:a}=this,r=this.maps.length,s=o.evaluator.R,n=new kc($.radToDeg(2*Math.atan(_0)),1,1,this.camera.far);n.position.set(...T1[r]).multiplyScalar(s*6),r>=4&&n.up.set(0,0,r===4?-1:1),n.lookAt(0,0,0);const u=new Ea(512,512,{type:Ii,depthBuffer:!1}),l=e.children.filter(p=>p.visible&&!p.isLight&&p!==o.group),c=[],d=p=>{var f;p.depth<2&&((f=p.children)!=null&&f.length)&&p.children.every(v=>v.mesh)?p.children.forEach(d):p.mesh&&c.push(p.mesh)};o.roots.forEach(d);const{shadowMap:h}=a.renderer,m=h.autoUpdate;try{h.autoUpdate=!1;for(const p of l)p.visible=!1;for(const p of o.activeMeshes)p.visible=!1;for(const p of c)p.visible=!0;a.render(e,n,t,u),this.maps.push(u)}finally{this.maps.length===r&&u.dispose(),h.autoUpdate=m;for(const p of c)p.visible=!1;for(const p of o.activeMeshes)p.visible=!0;for(const p of l)p.visible=!0}}strike(t,e){var a,r;if(this.fx||!this.canStart()||this.maps.length!==6)return!1;const o={};return this.maps.forEach((s,n)=>{o["side"+n]={value:s.texture}}),this.fx=new this.effect({radius:this.planet.evaluator.R,point:t,tangent:e,mapGLSL:z1,textures:o,sun:this.planet.terrainMat.userData.uniforms.uSunDir.value}),this.age=0,this.scene.add(this.fx.root),((a=this.planet.planetSpec.atmosphere)==null?void 0:a.enabled)!==!1&&!((r=this.planet.planetSpec.terrain)!=null&&r.isVacuum)&&(this.rim=R1(this.planet.evaluator.R,this.planet.terrainMat.userData.uniforms.uSunDir.value),this.scene.add(this.rim)),this.pipeline.planetSeparated=!0,this.previous=[this.planet.group.visible,this.surface.group.visible],this.planet.group.visible=this.surface.group.visible=!1,!0}update(t,e,o){var s,n,u;if(this.fx){if(this.camera.position.length()<this.planet.evaluator.R*1.65){this.clear();return}const l=this.fx.burstAt;if(this.age<l&&this.age+t>=l&&(this.fx instanceof bc?(n=(s=this.audio)==null?void 0:s.playPlanetSplit)==null||n.call(s):(u=this.audio)==null||u.playStructureImpact(156,1100,!1)),this.age+=t,this.rim){const c=l+.16;this.rim.visible=this.age<c,this.rim.material.uniforms.fade.value=1-$.smoothstep(this.age,this.fx.flashAt??0,c)}this.fx.setTime(this.age,this.camera);return}const{action:a,rank:r}=o;r.level===5&&(a!=null&&a.aim)&&!a.finished&&!a.hit&&this.canStart()&&a.aim.distanceTo(o.hero.group.position)<r.range+4?this.maps.length<6&&this._capture(e):this.maps.length&&this.clear()}clear(){this.rim&&(this.rim.removeFromParent(),this.rim.geometry.dispose(),this.rim.material.dispose(),this.rim=null),this.fx&&(this.fx.dispose(),this.fx=null,[this.planet.group.visible,this.surface.group.visible]=this.previous,this.pipeline.planetSeparated=!1);for(const t of this.maps)t.dispose();this.maps.length=this.age=0}}function F1(i=null){var v,y,S;const t=(v=i==null?void 0:i.get)==null?void 0:v.call(i,"mobile"),e=typeof navigator<"u"&&navigator.userAgent||"",o=typeof navigator<"u"&&navigator.platform||"",a=typeof navigator<"u"&&navigator.maxTouchPoints||0,r=/iPhone|iPad|iPod/i.test(e)||o==="MacIntel"&&a>1,s=typeof window<"u"&&!!((S=(y=window.matchMedia)==null?void 0:y.call(window,"(pointer: coarse)"))!=null&&S.matches),n=typeof window<"u"&&Math.min(window.innerWidth||1280,window.innerHeight||720)<=920;let c=/Android|iPhone|iPad|iPod|Mobile|HarmonyOS|MicroMessenger/i.test(e)||s&&n,d=!1;t==="1"||t==="true"?(c=!0,d=!0):(t==="0"||t==="false")&&(c=!1,d=!0);const h=c||s||typeof window<"u"&&"ontouchstart"in window&&a>0,m=typeof navigator<"u"?Number(navigator.deviceMemory||0):0,p=typeof navigator<"u"?Number(navigator.hardwareConcurrency||0):0,f=!!(c&&(m>0&&m<=4||p>0&&p<=4));return{isMobile:c,isTouch:h,isIOS:r,isLowEnd:f,forced:d}}function E1(i){if(typeof document>"u"||!i)return;const t=[document.documentElement,document.body].filter(Boolean);for(const e of t)e.classList.toggle("is-mobile",!!i.isMobile),e.classList.toggle("is-touch",!!i.isTouch),e.classList.toggle("is-ios",!!i.isIOS),e.classList.toggle("is-mobile-low",!!i.isLowEnd)}const $t={joystickBase:`
    <svg class="mob-svg mob-svg-joy-ring" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.26" />
      <circle cx="60" cy="60" r="46" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 6" opacity="0.42" />
      <circle cx="60" cy="60" r="24" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.22" />
      <path d="M60 6 L63 14 L57 14 Z" fill="currentColor" opacity="0.72" />
      <path d="M60 114 L63 106 L57 106 Z" fill="currentColor" opacity="0.42" />
      <path d="M6 60 L14 57 L14 63 Z" fill="currentColor" opacity="0.42" />
      <path d="M114 60 L106 57 L106 63 Z" fill="currentColor" opacity="0.42" />
      <path d="M22 22 L27 27 M98 22 L93 27 M22 98 L27 93 M98 98 L93 93" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity="0.34" />
    </svg>
  `.trim(),joystickKnob:`
    <svg class="mob-svg mob-svg-joy-knob" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.55" />
      <polygon points="24,9 29,24 24,39 19,24" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.78" />
      <circle cx="24" cy="24" r="5" fill="currentColor" opacity="0.95" />
    </svg>
  `.trim(),strike:`
    <svg class="mob-svg mob-svg-strike" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="13.5" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3" opacity="0.42" />
      <path d="M23.5 5.5 L20.5 14.2 L14.2 20.5 L11.5 17.8 L17.8 11.5 Z" fill="currentColor" opacity="0.92" />
      <path d="M23.5 5.5 L12.8 16.2" stroke="#ffffff" stroke-width="1.1" stroke-linecap="round" opacity="0.85" />
      <path d="M10.2 16.5 L15.5 21.8" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" />
      <path d="M12.2 19.8 L7.5 24.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      <circle cx="7" cy="25" r="1.5" fill="currentColor" />
      <path d="M6 12 C9 7, 17 5, 25 8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity="0.55" />
    </svg>
  `.trim(),ascend:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4.5 L5.5 11.5 M12 4.5 L18.5 11.5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M12 5 V19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      <path d="M7.5 16.5 L12 12 L16.5 16.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.65" />
    </svg>
  `.trim(),descend:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 19.5 L5.5 12.5 M12 19.5 L18.5 12.5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M12 19 V5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      <path d="M7.5 7.5 L12 12 L16.5 7.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.65" />
    </svg>
  `.trim(),wings:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 12 L3.5 6 C5 10.5 7.2 13 10.8 14.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M12 12 L20.5 6 C19 10.5 16.8 13 13.2 14.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M11 13.5 L4.5 15 C6.5 17.2 8.8 17.8 11.2 16.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.72" />
      <path d="M13 13.5 L19.5 15 C17.5 17.2 15.2 17.8 12.8 16.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.72" />
      <circle cx="12" cy="11.8" r="2" fill="currentColor" />
      <path d="M12 14 V20" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity="0.75" />
    </svg>
  `.trim(),surf:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 17.5 L18.5 7.5 L20.5 6 L19.5 8.8 L5.5 19 Z" fill="currentColor" opacity="0.9" />
      <path d="M9.5 10.2 L12.2 12.9" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />
      <circle cx="12" cy="6.2" r="1.7" fill="currentColor" opacity="0.85" />
      <path d="M4 13.5 Q8 12 11.5 9.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity="0.6" />
    </svg>
  `.trim(),walk:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="5.5" r="2.1" fill="currentColor" />
      <path d="M12 8.5 V13.5 L9.2 19 M12 13.5 L15 19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M8.5 11.5 L12 10 L15.8 11.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M5.5 20.5 H18.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity="0.45" />
    </svg>
  `.trim(),pulse:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="16 5" opacity="0.78" />
      <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.9" />
      <circle cx="12" cy="12" r="1.7" fill="currentColor" />
      <path d="M3 12 H6.5 M17.5 12 H21" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
      <path d="M7.5 6.5 L10 9 M14 15 L16.5 17.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity="0.7" />
    </svg>
  `.trim(),restore:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.2 9.5 A7.2 7.2 0 1 1 6 14.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />
      <path d="M4.2 6.8 L5.8 10.6 L9.6 9.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      <polygon points="12,9.2 14.6,12 12,14.8 9.4,12" fill="currentColor" opacity="0.75" />
    </svg>
  `.trim(),orbitClimb:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 18.5 A9.5 9.5 0 0 1 20 18.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity="0.58" />
      <path d="M12 15 V5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      <path d="M8 9.5 L12 5 L16 9.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="12" cy="17.5" r="2" fill="currentColor" />
    </svg>
  `.trim(),planetDive:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.5 17 A9 9 0 0 1 19.5 17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" opacity="0.82" />
      <path d="M12 4.5 V13.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      <path d="M8.5 10.5 L12 14 L15.5 10.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="17.5" cy="7.5" r="1.3" fill="currentColor" opacity="0.65" />
    </svg>
  `.trim(),planetLock:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" fill="currentColor" opacity="0.9" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(-24 12 12)" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.82" />
      <path d="M12 3 V5.5 M12 18.5 V21 M3 12 H5.5 M18.5 12 H21" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity="0.72" />
    </svg>
  `.trim(),starmap:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.8" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.6" />
      <ellipse cx="12" cy="12" rx="8.8" ry="3.6" transform="rotate(-28 12 12)" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.82" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <circle cx="18.2" cy="7.2" r="1.4" fill="currentColor" opacity="0.9" />
      <circle cx="6.2" cy="16.2" r="1.2" fill="currentColor" opacity="0.72" />
    </svg>
  `.trim(),photo:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.5 9.2 A2 2 0 0 1 6.5 7.2 H8.5 L9.8 5.2 H14.2 L15.5 7.2 H17.5 A2 2 0 0 1 19.5 9.2 V17.2 A2 2 0 0 1 17.5 19.2 H6.5 A2 2 0 0 1 4.5 17.2 Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />
      <circle cx="12" cy="13" r="3.4" fill="none" stroke="currentColor" stroke-width="1.7" />
      <circle cx="12" cy="13" r="1.1" fill="currentColor" />
    </svg>
  `.trim(),timeStop:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.8" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.65" />
      <rect x="8.6" y="7.8" width="2.4" height="8.4" rx="1" fill="currentColor" />
      <rect x="13" y="7.8" width="2.4" height="8.4" rx="1" fill="currentColor" />
    </svg>
  `.trim(),timeResume:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.8" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.72" />
      <polygon points="9.8,7.8 17.2,12 9.8,16.2" fill="currentColor" />
    </svg>
  `.trim(),moreGrid:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="7.5" cy="7.5" r="1.9" fill="currentColor" />
      <circle cx="16.5" cy="7.5" r="1.9" fill="currentColor" />
      <circle cx="7.5" cy="16.5" r="1.9" fill="currentColor" />
      <circle cx="16.5" cy="16.5" r="1.9" fill="currentColor" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" opacity="0.68" />
    </svg>
  `.trim(),closeCross:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.8 6.8 L17.2 17.2 M17.2 6.8 L6.8 17.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
    </svg>
  `.trim(),warp:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.2 L14.4 9.6 L20.8 12 L14.4 14.4 L12 20.8 L9.6 14.4 L3.2 12 L9.6 9.6 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
    </svg>
  `.trim(),album:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4.5" y="5.5" width="15" height="13" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.7" />
      <path d="M6.5 15.8 L10.2 11.8 L13.4 14.6 L15.8 12.2 L18 15.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="15.2" cy="9.2" r="1.4" fill="currentColor" />
    </svg>
  `.trim(),audioOn:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 10 H8.5 L13.2 6 V18 L8.5 14 H5 Z" fill="currentColor" opacity="0.9" />
      <path d="M16 9.2 A4.2 4.2 0 0 1 16 14.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
      <path d="M18.6 6.8 A7.2 7.2 0 0 1 18.6 17.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity="0.72" />
    </svg>
  `.trim(),audioOff:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 10 H8.5 L13.2 6 V18 L8.5 14 H5 Z" fill="currentColor" opacity="0.72" />
      <path d="M16.2 9.4 L20.4 14.6 M20.4 9.4 L16.2 14.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />
    </svg>
  `.trim(),settings:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8" />
      <path d="M12 4.2 V6.2 M12 17.8 V19.8 M4.2 12 H6.2 M17.8 12 H19.8 M6.5 6.5 L7.9 7.9 M16.1 16.1 L17.5 17.5 M17.5 6.5 L16.1 7.9 M7.9 16.1 L6.5 17.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
    </svg>
  `.trim(),eyeHide:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.5 12 C6.2 7.8 9 6.2 12 6.2 C15 6.2 17.8 7.8 20.5 12 C17.8 16.2 15 17.8 12 17.8 C9 17.8 6.2 16.2 3.5 12 Z" fill="none" stroke="currentColor" stroke-width="1.7" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <path d="M5 19 L19 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
    </svg>
  `.trim(),eyeShow:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.5 12 C6.2 7.8 9 6.2 12 6.2 C15 6.2 17.8 7.8 20.5 12 C17.8 16.2 15 17.8 12 17.8 C9 17.8 6.2 16.2 3.5 12 Z" fill="none" stroke="currentColor" stroke-width="1.7" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
    </svg>
  `.trim(),homePortal:`
    <svg class="mob-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.5 11.2 L12 4.8 L19.5 11.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M7.2 10.2 V18.5 H16.8 V10.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="12" cy="14.2" r="1.6" fill="currentColor" />
    </svg>
  `.trim(),centerReticle:`
    <svg class="mob-svg mob-svg-reticle" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="11" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.72" />
      <path d="M20 4 V10 M20 30 V36 M4 20 H10 M30 20 H36" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" opacity="0.85" />
      <circle cx="20" cy="20" r="1.6" fill="currentColor" opacity="0.95" />
    </svg>
  `.trim()};function xc(i=1){const t=Math.max(1,Math.min(5,Math.round(Number(i)||1))),e=34,o=34,a=30.5,r=-215,s=50,n=36,u=[];for(let l=0;l<5;l+=1){const c=(r+l*s)*Math.PI/180,d=(r+l*s+n)*Math.PI/180,h=(e+a*Math.cos(c)).toFixed(2),m=(o+a*Math.sin(c)).toFixed(2),p=(e+a*Math.cos(d)).toFixed(2),f=(o+a*Math.sin(d)).toFixed(2),v=l<t;u.push(`<path d="M ${h} ${m} A ${a} ${a} 0 0 1 ${p} ${f}" class="mob-rank-seg${v?" is-lit":""}" />`)}return`<svg class="mob-rank-arc-svg" viewBox="0 0 68 68" aria-hidden="true">${u.join("")}</svg>`}class D1{constructor({hudRoot:t,canvasEl:e,inputState:o,btnMore:a,btnRestoreUi:r,callbacks:s}){this.hudRoot=t,this.canvasEl=e,this.inputState=o,this.btnMoreLegacy=a,this.btnRestoreUi=r,this.callbacks=s||{},this.joyZoneEl=null,this.joyEl=null,this.joyKnobEl=null,this.actionPadEl=null,this.topDockEl=null,this.trayEl=null,this.reticleEl=null,this.buttons={},this._cachedIcons=new Map,this._cachedRank=-1,this.joyPointerId=null,this.camPointerId=null,this.joyOriginX=0,this.joyOriginY=0,this.joySustainAt=0,this.joyMaxRadius=46,this.activeTouches=new Map,this.lastPinchDist=0,this.trayOpen=!1,this.isHidden=!1,this.uiHidden=!1,this._destroyed=!1,this._buildDom(),this._bindEvents()}_setIcon(t,e,o){!e||this._cachedIcons.get(t)===o||(this._cachedIcons.set(t,o),e.innerHTML=o)}_makeIconBtn(t,e,o,a,r=""){const s=document.createElement("button");return s.id=t,s.type="button",s.className=e,s.setAttribute("aria-label",o),s.title=o,s.innerHTML=a+r,s}_buildDom(){if(!this.hudRoot)return;const t=document.createElement("div");t.id="mobile-center-reticle",t.className="mob-center-reticle hidden",t.innerHTML=$t.centerReticle,this.hudRoot.appendChild(t),this.reticleEl=t;const e=document.createElement("div");e.id="mobile-top-dock",e.className="mob-top-dock hidden";const o=this._makeIconBtn("btn-mob-starmap","mob-dock-btn","宇宙星图",$t.starmap),a=this._makeIconBtn("btn-mob-photo","mob-dock-btn","旅拍导演台",$t.photo),r=this._makeIconBtn("btn-mob-timestop","mob-dock-btn","定格时间",$t.timeStop),s=this._makeIconBtn("btn-mob-more","mob-dock-btn is-more","更多功能",$t.moreGrid);e.append(o,a,r,s),this.hudRoot.appendChild(e),this.topDockEl=e;const n=document.createElement("div");n.id="mobile-tool-tray",n.className="mob-tool-tray hidden";const u=this._makeIconBtn("btn-mob-tray-warp","mob-tray-btn","随机星系跃迁",$t.warp),l=this._makeIconBtn("btn-mob-tray-album","mob-tray-btn","旅拍相册",$t.album,'<span class="mob-tray-dot hidden" aria-hidden="true"></span>'),c=this._makeIconBtn("btn-mob-tray-audio","mob-tray-btn","静音与音效",$t.audioOn),d=this._makeIconBtn("btn-mob-tray-settings","mob-tray-btn","画质与性能",$t.settings),h=this._makeIconBtn("btn-mob-tray-hide","mob-tray-btn","隐藏界面",$t.eyeHide),m=this._makeIconBtn("btn-mob-tray-home","mob-tray-btn","返回主界面",$t.homePortal);n.append(u,l,c,d,h,m),this.hudRoot.appendChild(n),this.trayEl=n;const p=document.createElement("div");p.id="mobile-joy-zone",p.className="mob-joy-zone hidden",this.hudRoot.appendChild(p),this.joyZoneEl=p;const f=document.createElement("div");f.id="mobile-joystick",f.className="mob-joystick hidden",f.style.setProperty("--joy-angle","0deg"),f.style.setProperty("--joy-mag","0");const v=document.createElement("div");v.className="mob-joy-halo";const y=document.createElement("div");y.className="mob-joy-ring",y.innerHTML=$t.joystickBase;const S=document.createElement("div");S.className="mob-joy-knob",S.innerHTML=$t.joystickKnob,f.append(v,y,S),this.hudRoot.appendChild(f),this.joyEl=f,this.joyKnobEl=S;const x=document.createElement("div");x.id="mobile-action-pad",x.className="mob-action-pad hidden";const k=this._makeIconBtn("btn-mob-strike","mob-act-btn is-strike","蓄力剑气斩",`<span class="mob-strike-arc">${xc(1)}</span><span class="mob-icon-slot">${$t.strike}</span>`);this._cachedRank=1;const _=this._makeIconBtn("btn-mob-up","mob-act-btn pos-up","上升",$t.ascend),M=this._makeIconBtn("btn-mob-down","mob-act-btn pos-down","下降",$t.descend),g=this._makeIconBtn("btn-mob-context","mob-act-btn pos-context","轨道跃升或着陆",$t.orbitClimb),w=this._makeIconBtn("btn-mob-wings","mob-act-btn pos-wings","星穹光翼",$t.wings),C=this._makeIconBtn("btn-mob-surf","mob-act-btn pos-surf","御剑或步行",$t.surf),P=this._makeIconBtn("btn-mob-pulse","mob-act-btn pos-pulse","曲速脉冲",$t.pulse),b=this._makeIconBtn("btn-mob-restore","mob-act-btn pos-restore hidden","复原巨构",$t.restore);x.append(k,_,M,g,w,C,P,b),this.hudRoot.appendChild(x),this.actionPadEl=x,this.btnMoreLegacy&&(this._setIcon("btnMoreLegacy",this.btnMoreLegacy,$t.moreGrid),this.btnMoreLegacy.setAttribute("aria-label","更多功能")),this.btnRestoreUi&&(this._setIcon("btnRestoreUi",this.btnRestoreUi,$t.eyeShow),this.btnRestoreUi.setAttribute("aria-label","恢复界面"),this.btnRestoreUi.title="恢复界面"),this.buttons={starmap:o,photo:a,timestop:r,more:s,trayWarp:u,trayAlbum:l,albumDot:l.querySelector(".mob-tray-dot"),trayAudio:c,traySettings:d,trayHide:h,trayHome:m,strike:k,strikeArc:k.querySelector(".mob-strike-arc"),up:_,down:M,context:g,wings:w,surf:C,pulse:P,restore:b}}_resetJoystick(){this.joyPointerId=null,this.joySustainAt=0,this.inputState.moveX=0,this.inputState.moveY=0,this.inputState.sprint=!1,this.joyKnobEl&&(this.joyKnobEl.style.transform="translate(-50%, -50%) translate3d(0px, 0px, 0)"),this.joyEl&&(this.joyEl.classList.remove("active","is-floating","is-sprinting"),this.joyEl.style.left="",this.joyEl.style.top="",this.joyEl.style.setProperty("--joy-mag","0"))}_clampJoyCenter(t,e){const a=typeof window<"u"&&window.innerWidth||390,r=typeof window<"u"&&window.innerHeight||844,s=62,n=Math.max(s+24,a*.44),u=Math.max(180,r-62),l=Math.min(u-24,r*.46);return[Math.max(s,Math.min(n,t)),Math.max(l,Math.min(u,e))]}_updateJoystickFromClient(t,e){if(!this.joyEl||!this.joyKnobEl)return;const o=this.joyEl.getBoundingClientRect(),a=Math.max(28,o.width*.36);this.joyMaxRadius=a;let r=this.joyEl.classList.contains("is-floating")?this.joyOriginX:o.left+o.width*.5,s=this.joyEl.classList.contains("is-floating")?this.joyOriginY:o.top+o.height*.5,n=t-r,u=e-s;const l=Math.hypot(n,u),c=a*1.42;if(this.joyEl.classList.contains("is-floating")&&l>c){const x=Math.min(l-c,24),[k,_]=this._clampJoyCenter(r+n/l*x,s+u/l*x);this.joyOriginX=k,this.joyOriginY=_,this.joyEl.style.left=`${k.toFixed(1)}px`,this.joyEl.style.top=`${_.toFixed(1)}px`,r=k,s=_,n=t-r,u=e-s}let d=n,h=u;const m=Math.hypot(d,h);if(m>a){const x=a/m;d*=x,h*=x}this.joyKnobEl.style.transform=`translate(-50%, -50%) translate3d(${d.toFixed(1)}px, ${h.toFixed(1)}px, 0)`;const p=.14,f=d/a,v=-h/a,y=Math.min(1,Math.hypot(f,v)),S=Math.atan2(h,d)*180/Math.PI;if(this.joyEl.style.setProperty("--joy-angle",`${S.toFixed(1)}deg`),this.joyEl.style.setProperty("--joy-mag",y>p?y.toFixed(2):"0"),y<p)this.inputState.moveX=0,this.inputState.moveY=0,this.joySustainAt=0,this.inputState.sprint=!1,this.joyEl.classList.remove("is-sprinting");else{const k=(y-p)/(1-p)/y;this.inputState.moveX=f*k,this.inputState.moveY=v*k;const _=typeof performance<"u"?performance.now():Date.now();y>.94?this.joySustainAt||(this.joySustainAt=_):this.joySustainAt=0;const M=l>a*1.14||this.joySustainAt>0&&_-this.joySustainAt>220;this.inputState.sprint=M,this.joyEl.classList.toggle("is-sprinting",M)}}_bindEvents(){const t=s=>n=>{var h;if(n.preventDefault(),n.stopPropagation(),this.joyPointerId!==null||!this.joyEl)return;this.joyPointerId=n.pointerId;try{(h=s.setPointerCapture)==null||h.call(s,n.pointerId)}catch{}const u=this.joyEl.getBoundingClientRect(),l=u.left+u.width*.5,c=u.top+u.height*.5;if(Math.hypot(n.clientX-l,n.clientY-c)>u.width*.45){const[m,p]=this._clampJoyCenter(n.clientX,n.clientY);this.joyOriginX=m,this.joyOriginY=p,this.joyEl.classList.add("is-floating"),this.joyEl.style.left=`${m.toFixed(1)}px`,this.joyEl.style.top=`${p.toFixed(1)}px`}this.joyEl.classList.add("active"),this._updateJoystickFromClient(n.clientX,n.clientY)},e=s=>{s.pointerId===this.joyPointerId&&(s.preventDefault(),s.stopPropagation(),this._updateJoystickFromClient(s.clientX,s.clientY))},o=s=>{s.pointerId===this.joyPointerId&&(s.stopPropagation(),this._resetJoystick())};for(const s of[this.joyEl,this.joyZoneEl])s&&(s.addEventListener("pointerdown",t(s)),s.addEventListener("pointermove",e),s.addEventListener("pointerup",o),s.addEventListener("pointercancel",o),s.addEventListener("lostpointercapture",o));const a=(s,n)=>{if(!s)return;const u=c=>{var d;c.preventDefault(),c.stopPropagation();try{(d=s.setPointerCapture)==null||d.call(s,c.pointerId)}catch{}this.inputState[n]=!0,s.classList.add("active")},l=c=>{c.stopPropagation(),this.inputState[n]=!1,s.classList.remove("active")};s.addEventListener("pointerdown",u),s.addEventListener("pointerup",l),s.addEventListener("pointercancel",l),s.addEventListener("lostpointercapture",l)};a(this.buttons.up,"up"),a(this.buttons.down,"down");const r=(s,n)=>{!s||typeof n!="function"||(s.addEventListener("pointerdown",u=>u.stopPropagation()),s.addEventListener("click",u=>{u.preventDefault(),u.stopPropagation(),n()}))};r(this.buttons.starmap,()=>{var s,n;this.setTrayOpen(!1),(n=(s=this.callbacks).onOpenStarMap)==null||n.call(s)}),r(this.buttons.photo,()=>{var s,n;this.setTrayOpen(!1),(n=(s=this.callbacks).onOpenPhoto)==null||n.call(s)}),r(this.buttons.timestop,()=>{var s,n;this.setTrayOpen(!1),(n=(s=this.callbacks).onToggleTimeStop)==null||n.call(s)}),r(this.buttons.more,()=>this.toggleTray()),r(this.btnMoreLegacy,()=>this.toggleTray()),r(this.buttons.strike,()=>{var s,n;return(n=(s=this.callbacks).onSwordStrike)==null?void 0:n.call(s)}),r(this.buttons.context,()=>{var s,n;return(n=(s=this.callbacks).onContextPrimary)==null?void 0:n.call(s)}),r(this.buttons.wings,()=>{var s,n;return(n=(s=this.callbacks).onToggleWings)==null?void 0:n.call(s)}),r(this.buttons.surf,()=>{var s,n;return(n=(s=this.callbacks).onToggleSurf)==null?void 0:n.call(s)}),r(this.buttons.pulse,()=>{var s,n;return(n=(s=this.callbacks).onTogglePulse)==null?void 0:n.call(s)}),r(this.buttons.restore,()=>{var s,n;return(n=(s=this.callbacks).onRestoreStructures)==null?void 0:n.call(s)}),r(this.buttons.trayWarp,()=>{var s,n;this.setTrayOpen(!1),(n=(s=this.callbacks).onRandomWarp)==null||n.call(s)}),r(this.buttons.trayAlbum,()=>{var s,n;this.setTrayOpen(!1),(n=(s=this.callbacks).onOpenAlbum)==null||n.call(s)}),r(this.buttons.trayAudio,()=>{var s,n;(n=(s=this.callbacks).onToggleAudio)==null||n.call(s),this._refreshAudioIcon()}),r(this.buttons.traySettings,()=>{var s,n;this.setTrayOpen(!1),(n=(s=this.callbacks).onOpenSettings)==null||n.call(s)}),r(this.buttons.trayHide,()=>{var s,n;this.setTrayOpen(!1),(n=(s=this.callbacks).onHideUi)==null||n.call(s,!0)}),r(this.buttons.trayHome,()=>{var s,n;this.setTrayOpen(!1),(n=(s=this.callbacks).onOpenTitle)==null||n.call(s)}),r(this.btnRestoreUi,()=>{var s,n;(n=(s=this.callbacks).onHideUi)==null||n.call(s,!1)}),this.canvasEl&&(this._onHudPointerDown=s=>{var n,u,l;this.trayOpen&&!((n=this.trayEl)!=null&&n.contains(s.target))&&!((u=this.buttons.more)!=null&&u.contains(s.target))&&!((l=this.btnMoreLegacy)!=null&&l.contains(s.target))&&this.setTrayOpen(!1)},document.addEventListener("pointerdown",this._onHudPointerDown,{passive:!0}))}_refreshAudioIcon(t){var o,a,r;const e=typeof t=="boolean"?t:!!((a=(o=this.callbacks).getAudioMuted)!=null&&a.call(o));this._setIcon("trayAudio",this.buttons.trayAudio,e?$t.audioOff:$t.audioOn),(r=this.buttons.trayAudio)==null||r.classList.toggle("is-muted",e)}isJoystickPointer(t){return this.joyPointerId!==null&&t===this.joyPointerId}handleCanvasPointerDown(t){if(t.pointerType!=="touch")return{handled:!1};if(this.isJoystickPointer(t.pointerId))return{handled:!0,mode:"joystick"};if(this.activeTouches.set(t.pointerId,{x:t.clientX,y:t.clientY,downX:t.clientX,downY:t.clientY,movedSq:0}),this.activeTouches.size===1)return this.camPointerId=t.pointerId,this.lastPinchDist=0,this.inputState.pointerDownX=t.clientX,this.inputState.pointerDownY=t.clientY,this.inputState.pointerMovedSq=0,{handled:!0,mode:"camera"};this.camPointerId=null;const e=[...this.activeTouches.values()];return this.lastPinchDist=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y),this.inputState.touchLookActive=!1,{handled:!0,mode:"pinch"}}handleCanvasPointerMove(t){if(t.pointerType!=="touch")return!1;if(this.isJoystickPointer(t.pointerId))return!0;const e=this.activeTouches.get(t.pointerId);if(!e)return!1;const o=t.clientX-e.x,a=t.clientY-e.y;e.x=t.clientX,e.y=t.clientY;const r=t.clientX-e.downX,s=t.clientY-e.downY;if(e.movedSq=Math.max(e.movedSq,r*r+s*s),this.activeTouches.size>=2){const n=[...this.activeTouches.values()],u=Math.hypot(n[0].x-n[1].x,n[0].y-n[1].y);return this.lastPinchDist>0&&(this.inputState.pinchDelta+=this.lastPinchDist-u),this.lastPinchDist=u,this.inputState.touchLookActive=!1,!0}return t.pointerId===this.camPointerId&&(this.inputState.lookDx+=o,this.inputState.lookDy+=a,this.inputState.touchLookActive=!0,this.inputState.pointerMovedSq=Math.max(this.inputState.pointerMovedSq||0,e.movedSq)),!0}handleCanvasPointerUp(t){if(t.pointerType!=="touch")return{handled:!1,wasTap:!1};if(this.isJoystickPointer(t.pointerId))return{handled:!0,wasTap:!1};const e=this.activeTouches.size>=2,o=this.activeTouches.get(t.pointerId),a=!e&&!!o&&o.movedSq<64&&t.pointerId===this.camPointerId;if(this.activeTouches.delete(t.pointerId),this.activeTouches.size<2&&(this.lastPinchDist=0),t.pointerId===this.camPointerId&&(this.camPointerId=null,this.inputState.touchLookActive=!1),this.activeTouches.size===1){const[r]=this.activeTouches.keys();this.camPointerId=r}return{handled:!0,wasTap:a}}toggleTray(){this.setTrayOpen(!this.trayOpen)}setTrayOpen(t){var e,o,a;this.trayOpen=!!t,(e=this.trayEl)==null||e.classList.toggle("hidden",!this.trayOpen),(o=this.buttons.more)==null||o.classList.toggle("active",this.trayOpen),(a=this.btnMoreLegacy)==null||a.classList.toggle("active",this.trayOpen),this._setIcon("btnMoreDock",this.buttons.more,this.trayOpen?$t.closeCross:$t.moreGrid),this._setIcon("btnMoreLegacy",this.btnMoreLegacy,this.trayOpen?$t.closeCross:$t.moreGrid),this.trayOpen&&this._refreshAudioIcon()}sync(t={}){var r,s,n,u,l,c;if(this._destroyed)return;const e=!!(t.overlayBlocked||t.uiHidden);this.isHidden=e,this.uiHidden=!!t.uiHidden,(r=this.joyZoneEl)==null||r.classList.toggle("hidden",e),(s=this.joyEl)==null||s.classList.toggle("hidden",e),(n=this.actionPadEl)==null||n.classList.toggle("hidden",e),(u=this.topDockEl)==null||u.classList.toggle("hidden",e),e&&(this._resetJoystick(),this.activeTouches.clear(),this.camPointerId=null,this.lastPinchDist=0,this.inputState.touchLookActive=!1,this.inputState.up=!1,this.inputState.down=!1,this.setTrayOpen(!1));const o=!e&&!t.timeStopped;(l=this.reticleEl)==null||l.classList.toggle("hidden",!o),(c=this.btnRestoreUi)==null||c.classList.toggle("hidden",!t.uiHidden||!!t.overlayBlocked);const a=!!t.timeStopped;if(this.buttons.timestop&&(this.buttons.timestop.classList.toggle("active",a),this._setIcon("timestop",this.buttons.timestop,a?$t.timeResume:$t.timeStop),this.buttons.timestop.setAttribute("aria-label",a?"恢复流动":"定格时间")),this.buttons.starmap&&(this.buttons.starmap.disabled=a,this.buttons.starmap.classList.toggle("is-disabled",a)),this.buttons.trayWarp&&(this.buttons.trayWarp.disabled=a,this.buttons.trayWarp.classList.toggle("is-disabled",a)),this.buttons.pulse&&(this.buttons.pulse.classList.toggle("active",!!t.pulseActive),this.buttons.pulse.classList.toggle("ready",!!t.pulseReady&&!t.pulseActive),this.buttons.pulse.disabled=a,this.buttons.pulse.classList.toggle("is-disabled",a)),this.buttons.wings&&this.buttons.wings.classList.toggle("active",!!t.wingsDeployed),this.buttons.surf){const d=t.surfMode!=="walk";this.buttons.surf.classList.toggle("active",d),this.buttons.surf.disabled=a,this.buttons.surf.classList.toggle("is-disabled",a),this._setIcon("surf",this.buttons.surf,d?$t.surf:$t.walk)}if(this.buttons.strike){this.buttons.strike.disabled=a,this.buttons.strike.classList.toggle("is-disabled",a),this.buttons.strike.classList.toggle("is-charging",!!t.swordCharging);const d=Math.max(1,Math.min(5,Math.round(Number(t.swordLevel)||1)));this._cachedRank!==d&&this.buttons.strikeArc&&(this._cachedRank=d,this.buttons.strikeArc.innerHTML=xc(d))}if(this.buttons.context){this.buttons.context.disabled=a,this.buttons.context.classList.toggle("is-disabled",a);const d=t.contextMode||(t.inSpace?"dive":"climb");this.buttons.context.classList.toggle("is-locked",!!t.targetLocked),this.buttons.context.classList.toggle("active",d==="lock"||d==="dive");const h=d==="lock"?$t.planetLock:d==="dive"?$t.planetDive:$t.orbitClimb;this._setIcon("context",this.buttons.context,h)}this.buttons.restore&&this.buttons.restore.classList.toggle("hidden",!t.hasDestruction||a),this.buttons.albumDot&&this.buttons.albumDot.classList.toggle("hidden",!(Number(t.albumCount)>0)),this._refreshAudioIcon(t.audioMuted)}destroy(){var t,e,o,a,r,s;this._destroyed=!0,this._resetJoystick(),this._onHudPointerDown&&document.removeEventListener("pointerdown",this._onHudPointerDown),(t=this.reticleEl)==null||t.remove(),(e=this.topDockEl)==null||e.remove(),(o=this.trayEl)==null||o.remove(),(a=this.joyZoneEl)==null||a.remove(),(r=this.joyEl)==null||r.remove(),(s=this.actionPadEl)==null||s.remove()}}const I1={orbit:"轨道光翼巡航",space:"星海自由飞行",pulse:"脉冲跃行巡航",warp:"超空间光翼跃迁",walk:"行星地表踏勘",surf:"赛博御剑飞行"};function L1(){const i=document.getElementById("toast-msg");let t=null;return e=>{if(!(!i||!e)){if(i.textContent=e,!e){clearTimeout(t),i.classList.remove("show");return}i.classList.add("show"),t&&clearTimeout(t),t=setTimeout(()=>i.classList.remove("show"),2400)}}}async function N1(){var Br,Fr,Er,Dr,Ir,Lr,Nr,Gr,Wr,Or,Ur,Hr,Vr,Zr,Yr,jr,qr,$r,Xr;const i=L1(),t=document.getElementById("cosmos-canvas-host"),e=document.getElementById("cosmos-loading"),o=document.getElementById("cosmos-loading-sub"),a=document.getElementById("loading-track"),r=document.getElementById("loading-fill"),s=document.getElementById("loading-percent"),n=(I,Y)=>{a.setAttribute("aria-valuenow",String(I)),r.style.transform=`scaleX(${I/100})`,s.textContent=I+"%",o.textContent=Y},u=()=>new Promise(I=>requestAnimationFrame(()=>requestAnimationFrame(I)));n(8,"正在初始化渲染器"),await u();const l=new URLSearchParams(window.location.search),c=F1(l);E1(c);const d=new lu({antialias:!1,logarithmicDepthBuffer:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});d.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),d.setSize(window.innerWidth,window.innerHeight),d.toneMapping=wc,d.outputColorSpace=ur,d.autoClear=!1,d.shadowMap.enabled=!0,d.shadowMap.type=cu,t.appendChild(d.domElement);const h=new Li,m=new kc(64,window.innerWidth/window.innerHeight,.25,4e6),p=new Di(16774370,3.4);p.castShadow=!0,p.shadow.mapSize.set(2048,2048),p.shadow.camera.near=10,p.shadow.camera.far=1800,p.shadow.camera.left=-340,p.shadow.camera.right=340,p.shadow.camera.top=340,p.shadow.camera.bottom=-340,p.shadow.bias=-5e-4,p.shadow.normalBias=.04,h.add(p),h.add(p.target);const f=new uu(8961006,3359829,.65);h.add(f);const v=new Lu(h,p),y=new Yu(d,window.innerWidth,window.innerHeight),S=y.warmupAtmosphere();n(20,"正在加载掌门与装备");const x=new pu;let k=x.getSimTime(),_=null;const M=new Cd(h),g=new mf,w=new ih(h);w.setCsmUniforms(v.uniforms);const C=new Wm;C.setCsmUniforms(v.uniforms),h.add(C.group);const P=new mp;P.setCsmUniforms(v.uniforms),h.add(P.group);const b=new Vp(h),A=l.get("debugView"),T=A==="planet_break",F=l.get("planetBreak")==="shatter",L=new B1({scene:h,planet:w,surface:P,camera:m,pipeline:y,audio:g,effect:F?(await ol(async()=>{const{PlanetShatterFx:I}=await import("./planetShatterFx-CuEq1L8Z.js");return{PlanetShatterFx:I}},__vite__mapDeps([0,1]),import.meta.url)).PlanetShatterFx:void 0}),D="cosmos_sword_strikes_v1",E=document.getElementById("sword-rank");let R=0;try{R=Number(localStorage.getItem(D))||0}catch{}function O({level:I,range:Y,next:X},it){E.textContent=`剑气 Lv.${I} · ${Y/1e3} km`,E.title="朝指针方向挥剑，斩断巨构提升剑气等级"+(X?`，再命中 ${X-it} 次升级`:"，从远轨道瞄准星球表面可破星，R 复原")}const W=new y1({scene:h,planet:w,surface:P,orbital:C,hero:b,audio:g,camera:m,strikes:T?x0:R,onPlanetHit(I,Y){var X;L.strike(I,Y)&&(q=null,(X=J.orbitReticle)==null||X.classList.add("hidden"),i(F?"星体崩解 · R 复原":"一剑开星 · R 复原"))},onRank(I,Y,X){try{T||localStorage.setItem(D,String(Y))}catch{}O(I,Y),X&&i(`剑气升至 Lv.${I.level} · 射程 ${I.range/1e3} km`)},onOutOfRange(I,Y){i(`巨构距离 ${(I/1e3).toFixed(1)} km · 剑气射程 ${Y/1e3} km，请靠近后再斩`)}});O(W.rank,W.strikes);const G=l.get("debugPanel")==="1",Z=(l.get("seed")||"").trim()||"STANFORD-618";M.prepareSky(Z);const U=new Od(h,Z);w.preparePlanet(U.activeBody.spec);let B=null,V=null,H=!1,q=null,j=null,K=null,at=null,Q=null,et=null,nt=null,dt=null,wt=0,bt=typeof document<"u"?!!document.hidden:!1,Lt=!1;const At=new Set,ht={active:!1,elapsed:0,duration:3,crossoverAt:1.65,swapped:!1,nextSeed:"",effect:0},zt={quaternion:new Ht,locked:!1},tt={up:new z(0,1,0),basisQuat:new Ht,yaw:0,pitch:.16,yawVel:0,pitchVel:0,dist:10.5,fov:64,cinematicFov:null,shoulder:!1,userZoomAdjusted:!1,userLookAdjusted:!1,smoothTarget:new z,desiredPos:new z,lookTarget:new z},rt={keys:{},moveX:0,moveY:0,up:!1,down:!1,sprint:!1,lookDx:0,lookDy:0,panDx:0,panDy:0,wheelDelta:0,pinchDelta:0,touchLookActive:!1,lastManualLookMs:0,draggingLeft:!1,draggingRight:!1,pointerDownX:0,pointerDownY:0,pointerMovedSq:0,lastPointerX:0,lastPointerY:0,pointerNdc:new ao(0,0),pointerOnCanvas:!1},Wt=new Cc,Pt=new z(.4,.5,-.7).normalize(),Vt=new z,Kt=new z,re=new z,ve=new ot(7252688),be=new Dt,ee=new Sa(0,0,0,0),le={sunColor:null,sunIntensity:0,skyColor:null,groundColor:null,hemiIntensity:0},qe=new Dt,oe=new Ht,Oe=new Ht,Ue=new po(0,0,0,"YXZ"),J={root:document.getElementById("cosmos-hud"),planetName:document.getElementById("hud-planet-name"),planetCode:document.getElementById("hud-planet-code"),seedText:document.getElementById("hud-seed-text"),btnCopySeed:document.getElementById("btn-copy-seed"),modeBadge:document.getElementById("hud-mode-badge"),megaDesc:document.getElementById("hud-megastructure-desc"),btnContextPrimary:document.getElementById("btn-context-primary"),contextPill:document.getElementById("context-action-pill"),contextSubhint:document.getElementById("context-subhint"),orbitReticle:document.getElementById("orbit-reticle"),reticleTitle:document.getElementById("reticle-title"),reticleMeta:document.getElementById("reticle-meta"),reticleMega:document.getElementById("reticle-mega"),teleBiome:document.getElementById("tele-biome"),teleSpeed:document.getElementById("tele-speed"),teleAltitude:document.getElementById("tele-altitude"),pillPulse:document.getElementById("pill-pulse"),pillBoost:document.getElementById("pill-boost"),pillSurf:document.getElementById("pill-surf"),btnOpenTitle:document.getElementById("btn-open-title"),btnTimeStop:document.getElementById("btn-time-stop"),btnStarMap:document.getElementById("btn-toggle-starmap"),btnRandomWarp:document.getElementById("btn-random-warp"),btnPhoto:document.getElementById("btn-toggle-photo"),btnAlbum:document.getElementById("btn-toggle-album"),btnAudio:document.getElementById("btn-toggle-audio"),btnAudioMute:document.getElementById("btn-audio-mute"),ctrlBgmVol:document.getElementById("ctrl-bgm-vol"),valBgmVol:document.getElementById("val-bgm-vol"),ctrlSfxVol:document.getElementById("ctrl-sfx-vol"),valSfxVol:document.getElementById("val-sfx-vol"),btnHideUi:document.getElementById("btn-hide-ui"),btnMobileMore:document.getElementById("btn-mobile-more"),btnMobileRestoreUi:document.getElementById("btn-mobile-restore-ui"),starMapModal:document.getElementById("starmap-modal"),btnCloseStarMap:document.getElementById("btn-close-starmap"),inputSeed:document.getElementById("input-seed"),btnWarpSeed:document.getElementById("btn-warp-seed"),starMapCanvas:document.getElementById("starmap-canvas"),starMapCoords:document.getElementById("starmap-coords"),starMapInspector:document.getElementById("starmap-inspector"),starMapInspBadge:document.getElementById("starmap-insp-badge"),starMapInspStatus:document.getElementById("starmap-insp-status"),starMapInspName:document.getElementById("starmap-insp-name"),starMapInspMeta:document.getElementById("starmap-insp-meta"),starMapInspJump:document.getElementById("btn-starmap-jump"),btnStarMapHome:document.getElementById("btn-starmap-home"),btnStarMapRandom:document.getElementById("btn-starmap-random"),btnStarMapZoomIn:document.getElementById("btn-starmap-zoom-in"),btnStarMapZoomOut:document.getElementById("btn-starmap-zoom-out")};function Ce(I,Y){const X=w.getSurfaceInfoAtWorldPos(I),it=Number.isFinite(Y)?Y:I.length();if(P)if(X.isRingworld){if(V){const vt=V.groundRadius+X.altitude,_t=P.getWalkableDeckRadius(I,vt);if(_t!==null){const st=_t-V.groundRadius;if(st>0)return{groundRadius:X.groundRadius,altitude:X.altitude-st,upNormal:X.upNormal,isRingworld:!0}}}}else{const vt=P.getWalkableDeckRadius(I,it);if(vt!==null&&vt>X.groundRadius)return{groundRadius:vt,altitude:it-vt,upNormal:X.upNormal,isRingworld:!1}}return{groundRadius:X.groundRadius,altitude:X.altitude,upNormal:X.upNormal,isRingworld:X.isRingworld}}function xe(I,Y){if(I==="walk"||Y<=20)return .02;if(Y>=350)return 0;const X=$.smoothstep(Y,30,120);return $.lerp(-.05,-.15,X)}function Ke(I,Y,X,it,vt){if(vt>=2200)return;let _t=Ce(I,I.length());if(!(_t.altitude>=.85))if(vt<50){if(it>2.6){let ft=2.6,pt=it;for(let gt=0;gt<6;gt++){const St=.5*(ft+pt);re.copy(Y).addScaledVector(X,St),Ce(re,re.length()).altitude>=.85?ft=St:pt=St}I.copy(Y).addScaledVector(X,ft),_t=Ce(I,I.length())}if(_t.altitude<.85){const ft=.85-_t.altitude;I.addScaledVector(_t.upNormal,ft),Y.addScaledVector(_t.upNormal,ft*.35)}}else I.addScaledVector(_t.upNormal,.85-_t.altitude)}function ro(I){if(tt.lookTarget.copy(tt.smoothTarget).addScaledVector(tt.up,I),!tt.shoulder||tt.cinematicFov===null)return;const Y=tt.dist*Math.tan($.degToRad(tt.cinematicFov*.5)),X=Kt.set(.48*Math.min(m.aspect,2),.27,0).applyQuaternion(Oe);tt.lookTarget.addScaledVector(X,Y)}function he(I,Y=null,X=null,it=null,vt=0,_t=!1){var Gt;const st=I.up.clone().normalize(),ft=I.forward.clone().normalize();zt.locked=!1,tt.up.copy(st),tt.shoulder=_t;const pt=Vt.copy(ft).addScaledVector(st,-ft.dot(st));pt.lengthSq()<1e-6?pt.set(0,0,-1).addScaledVector(st,st.z).normalize():pt.normalize();const gt=Kt.crossVectors(pt,st).normalize(),St=re.copy(pt).negate();qe.makeBasis(gt,st,St),tt.basisQuat.setFromRotationMatrix(qe),tt.yaw=typeof vt=="number"?vt:0;const yt=$.clamp(ft.dot(st),-.95,.95);tt.pitch=typeof Y=="number"?Y:$.clamp(Math.asin(yt)*.68,-1.15,.85),tt.dist=typeof X=="number"?X:10.5,typeof X=="number"&&X>14&&(tt.userZoomAdjusted=!0),typeof it=="number"?(tt.fov=it,tt.cinematicFov=it<55?it:null,m.fov=it,m.updateProjectionMatrix()):tt.cinematicFov=null,tt.smoothTarget.copy(I.position),Ue.set(tt.pitch,tt.yaw,0,"YXZ"),oe.setFromEuler(Ue),Oe.copy(tt.basisQuat).multiply(oe);const Mt=Vt.set(0,0,1).applyQuaternion(Oe).normalize(),mt=tt.dist>22?1.85+Math.min(4.2,(tt.dist-22)*.16):((Gt=b.avatarState)==null?void 0:Gt.mode)==="walk"?1.42:1.32;ro(mt),m.position.copy(tt.lookTarget).addScaledVector(Mt,tt.dist);const Ft=Ce(I.position,I.position.length()).altitude;Ke(m.position,tt.lookTarget,Mt,tt.dist,Ft),m.up.copy(tt.up),m.lookAt(tt.lookTarget),m.updateMatrixWorld()}function Nt(I,Y=!1){var pt,gt,St,yt;_&&No(),L.clear(),W.clear();const X=((pt=B==null?void 0:B.starConfig)==null?void 0:pt.exoticStarType)||"standard",it=(B==null?void 0:B.exoticWorldType)||"standard";B=I;const vt=((gt=B==null?void 0:B.starConfig)==null?void 0:gt.exoticStarType)||"standard",_t=(B==null?void 0:B.exoticWorldType)||"standard";(!Y||X!==vt||it!==_t)&&M.loadSystem(B),w.loadPlanet(B),y.configurePlanet(B),C.build(B),V=w.getSurfaceMegastructureAnchor(),P.build(B,V),b.setPlanetScale(B.planetRadius,(St=B.atmosphere)==null?void 0:St.height,((yt=B.atmosphere)==null?void 0:yt.enabled)!==!1);const st=new URL(window.location.href);if(st.searchParams.set("seed",B.seed),window.history.replaceState(null,"",st.toString()),!Y){const Mt=w.getInitialOrbitSpawn();b.placeAtTransform(Mt.position,Mt.up,Mt.forward,"space"),b.toggleWings(!0),tt.userZoomAdjusted=!1,tt.userLookAdjusted=!1,he(Mt)}const ft=x.getShaderTimeSec();x.getSunDirection(B,Pt),w.update(.016,m.position,Pt,ft,m,me.state),se(),Ie(!0),Q==null||Q.refreshMeta(),et==null||et.refresh()}function Ae(I){const Y=String(I||"YG-4092").trim()||"YG-4092",X=U.warpToSeed(Y);q=null,j=null,Nt(X.spec,!1),dt==null||dt.setCurrentSeed(X.spec.seed||Y,!0)}function Jt(){let I=Ba();for(let Y=0;Y<8;Y++){const X=Y===0?I:Ba(),it=Vi(X,{lat:0,lon:0},{role:"primary"});if(it.surfaceMegastructure||it.skyMegastructure||it.isRingworld){I=X;break}}if(Ae(I),x.getSunDirection(B,Pt),!(B!=null&&B.isRingworld)&&(B!=null&&B.surfaceMegastructure)&&V){const Y=V.position.clone(),X=V.upNormal.clone().normalize(),it=Pt.clone().addScaledVector(X,-Pt.dot(X));it.lengthSq()<1e-4&&it.set(0,0,1).addScaledVector(X,-X.z),it.normalize().applyAxisAngle(X,.75).normalize();const vt=Math.max(560,(B.surfaceMegastructure.padRadius||460)*1.32),_t=Y.clone().addScaledVector(it,vt),st=w.getSurfaceInfoAtWorldPos(_t),ft=st.upNormal.clone().normalize(),pt=38,gt=st.groundPoint.clone().addScaledVector(ft,pt),St=Y.clone().addScaledVector(X,110).sub(gt).normalize(),yt=$.clamp(Math.asin($.clamp(St.dot(ft),-.45,.45)),-.15,.28);b.placeAtTransform(gt,ft,St,"surf"),b._lastAltitude=pt,b.stowWings(!0),tt.userZoomAdjusted=!1,tt.userLookAdjusted=!0,he({position:gt,up:ft,forward:St},yt,8.5,64,0),w._updateStreamedProps(gt,!0),Ie(!0)}else ce("surface_ground");i(`已降临「${(B==null?void 0:B.nameZh)||I}」· ${Bt(B).text}`),g.playPlanetArrival()}function ce(I){var _t;if(!B)return;const Y=B.planetRadius||4200,X=B.atmosphere||{};Number(X.height);const it=!!(B.isRingworld||(_t=w.evaluator)!=null&&_t.isRingworld),vt=x.getShaderTimeSec();if(x.getSunDirection(B,Pt),I==="orbit_globe"){const st=Pt.clone().normalize(),ft=C._orbitalRingMeta;let pt=Math.abs(st.y)<.85?new z(0,1,0):new z(0,0,1);ft!=null&&ft.anchor&&(ft.anchor.updateMatrixWorld(!0),pt=new z(0,1,0).applyQuaternion(ft.anchor.quaternion).normalize());const gt=new z().crossVectors(pt,st).normalize(),yt=st.clone().multiplyScalar(.12).addScaledVector(gt,.74).addScaledVector(pt,.66).normalize().clone().multiplyScalar(ft?Y*4.45:Y*4.85),Mt=pt.clone(),mt=yt.clone().negate().normalize(),Ft=$.clamp(Math.asin($.clamp(mt.dot(Mt),-.92,.92)),-.95,.95);b.placeAtTransform(yt,Mt,mt,"space"),b.stowWings(!0),tt.userZoomAdjusted=!0,tt.userLookAdjusted=!0,he({position:yt,up:Mt,forward:mt},Ft,10.5,46,-.05,!0)}else if(I==="cloud_sea"){const st=X.enabled===!1?Math.round(Y*.12):Math.round((X.cloudBase||280)+(X.cloudThickness||280)*1.18),ft=it?new z(0,0,16):new z(.08,.98,.18).normalize().multiplyScalar(Y),pt=w.getSurfaceInfoAtWorldPos(ft),gt=pt.upNormal.clone().normalize(),St=pt.groundPoint.clone().addScaledVector(gt,st),yt=new z(0,0,-1);yt.addScaledVector(gt,-yt.dot(gt)).normalize(),b.placeAtTransform(St,gt,yt,"surf"),b._lastAltitude=st,b.stowWings(!0),tt.userZoomAdjusted=!1,tt.userLookAdjusted=!0,he({position:St,up:gt,forward:yt},-.22,9.2,68)}else if(I==="sky_mega_closeup"){const st=B.skyMegastructure;if(!st){i("当前星球未探测到轨道巨构"),ce("orbit_globe");return}const ft=C.getOrbitalRingInspectionPose("citadel",Pt);if(ft){const{position:pt,up:gt,forward:St}=ft,yt=$.clamp(Math.asin($.clamp(St.dot(gt),-.92,.92)),-.95,.95),Mt=st.type==="dyson_shell"||st.type==="dyson_swarm",mt=st.type==="jormungandr_world_serpent"||st.type==="death_lines_void_filaments"||st.type==="dual_vector_foil_plane"||st.type==="four_d_fragment_bubble"||st.type==="precursor_star_roads"||st.type==="cosmic_string_rift";b.placeAtTransform(pt,gt,St,"space"),b.stowWings(!0),tt.userZoomAdjusted=!0,tt.userLookAdjusted=!0,he({position:pt,up:gt,forward:St},yt,42,mt?52:Mt?29:26,mt?0:Mt?-.02:-.04)}else{ce("orbit_globe");return}}else if(I==="trench_flythrough"){const st=C.getOrbitalRingInspectionPose("trench",Pt);if(!st){i("当前无赤道轨道环船坞深沟"),ce("orbit_globe");return}const{position:ft,up:pt,forward:gt}=st,St=$.clamp(Math.asin($.clamp(gt.dot(pt),-.92,.92)),-.95,.95);b.placeAtTransform(ft,pt,gt,"space"),b.stowWings(!0),tt.userZoomAdjusted=!0,tt.userLookAdjusted=!0,he({position:ft,up:pt,forward:gt},St,24,32,0)}else if(I==="surface_mega_vista"){const st=B.surfaceMegastructure;if(!st||!V){i("当前星球无地表巨构，可先在列表中点击生成"),ce("surface_ground");return}const ft=V.position.clone(),pt=V.upNormal.clone().normalize(),gt=V.tangentQuat?V.tangentQuat.clone():new Ht().setFromUnitVectors(new z(0,1,0),pt),St=new Ht().setFromAxisAngle(new z(0,1,0),typeof st.yaw=="number"?st.yaw:0);gt.multiply(St);let yt,Mt,mt,Ft=85,Gt=36,ae=29;if(st.type==="liminal_pool_viaduct"){const Zt=new z(-230,88,610).applyQuaternion(gt),jt=new z(10,115,-40).applyQuaternion(gt);yt=ft.clone().add(Zt),Mt=yt.clone().normalize(),mt=ft.clone().add(jt),Ft=88,Gt=36,ae=30}else if(st.type==="ivory_catenary_spire"){const Zt=new z(-210,340,1680).applyQuaternion(gt),jt=new z(0,640,0).applyQuaternion(gt),Ut=ft.clone().add(Zt),ne=w.getSurfaceInfoAtWorldPos(Ut);Mt=ne.upNormal.clone().normalize(),Ft=340,yt=ne.groundPoint.clone().addScaledVector(Mt,Ft),mt=ft.clone().add(jt),Gt=34,ae=34}else if(st.type==="cliff_monolith_sanctuary"||st.type==="petra_canyon_sanctuary"){const Zt=st.type==="petra_canyon_sanctuary",jt=new z(Zt?220:310,35,Zt?680:860).applyQuaternion(gt),Ut=new z(-10,Zt?115:155,-20).applyQuaternion(gt);yt=ft.clone().add(jt);const ne=w.getSurfaceInfoAtWorldPos(yt);Mt=ne.upNormal.clone().normalize();const Re=ne.groundPoint.clone().addScaledVector(Mt,65);yt.length()<Re.length()&&yt.copy(Re),mt=ft.clone().add(Ut),Ft=Math.max(65,yt.length()-ne.groundRadius),Gt=36,ae=29}else if(st.type==="imperial_celestial_palace"){const Zt=new z(240,220,1080).applyQuaternion(gt),jt=new z(0,165,-80).applyQuaternion(gt),Ut=ft.clone().add(Zt),ne=w.getSurfaceInfoAtWorldPos(Ut);Mt=ne.upNormal.clone().normalize(),Ft=220,yt=ne.groundPoint.clone().addScaledVector(Mt,Ft),mt=ft.clone().add(jt),Gt=18,ae=35}else if(st.type==="indian_inverted_stepwell"){const Zt=new z(140,515,560).applyQuaternion(gt),jt=new z(0,140,0).applyQuaternion(gt),Ut=ft.clone().add(Zt),ne=w.getSurfaceInfoAtWorldPos(Ut);Mt=ne.upNormal.clone().normalize(),Ft=515,yt=ne.groundPoint.clone().addScaledVector(Mt,Ft),mt=ft.clone().add(jt),Gt=18,ae=46}else if(st.type==="yggdrasil_world_tree"||st.type==="fusang_ten_suns_tree"||st.type==="jianmu_sky_pillar"){const Zt=Pt.clone().addScaledVector(pt,-Pt.dot(pt));Zt.lengthSq()<1e-4&&Zt.set(0,0,1).addScaledVector(pt,-pt.z),Zt.normalize().applyAxisAngle(pt,.72).normalize();const jt=st.type==="jianmu_sky_pillar",Ut=jt?3550:3050,ne=ft.clone().addScaledVector(Zt,Ut),Re=w.getSurfaceInfoAtWorldPos(ne);Mt=Re.upNormal.clone().normalize(),Ft=440,yt=Re.groundPoint.clone().addScaledVector(Mt,Ft),mt=ft.clone().addScaledVector(pt,jt?1380:1120),Gt=24,ae=48}else if(st.type==="blame_abyssal_wall"){const jt=new z(-.04,.996,.08).normalize().clone().multiplyScalar(Y),Ut=jt.clone().sub(ft);Ut.addScaledVector(pt,-Ut.dot(pt)),Ut.lengthSq()<1e-4&&Ut.set(0,0,1),Ut.normalize();const ne=new z().crossVectors(pt,Ut).normalize(),Re=jt.clone().addScaledVector(Ut,1080).addScaledVector(ne,340),qt=w.getSurfaceInfoAtWorldPos(Re);Mt=qt.upNormal.clone().normalize(),Ft=560,yt=qt.groundPoint.clone().addScaledVector(Mt,Ft),mt=jt.clone().lerp(ft,.52).addScaledVector(pt,95),Gt=38,ae=32}else if(st.type==="ancient_stargate_ruin"){const jt=new z(0,0,1).applyQuaternion(gt).dot(Pt)>=0?1:-1,Ut=new z(240*jt,205,1320*jt).applyQuaternion(gt),ne=new z(0,215,0).applyQuaternion(gt),Re=ft.clone().add(Ut),qt=w.getSurfaceInfoAtWorldPos(Re);Mt=qt.upNormal.clone().normalize(),Ft=205,yt=qt.groundPoint.clone().addScaledVector(Mt,Ft),mt=ft.clone().add(ne),Gt=30,ae=30}else{const Zt=Pt.clone().addScaledVector(pt,-Pt.dot(pt));Zt.lengthSq()<1e-4&&Zt.set(0,0,1).addScaledVector(pt,-pt.z),Zt.normalize(),Zt.applyAxisAngle(pt,1.18).normalize();const jt=Math.max(1520,(st.padRadius||460)*3.1),Ut=ft.clone().addScaledVector(pt,240);let ne=null,Re=null,qt=-1e9;const So=[1.18,.52,-.45,2.05];for(const Fo of So){const Ra=Zt.clone().applyAxisAngle(pt,Fo-1.18).normalize(),ea=ft.clone().addScaledVector(Ra,jt),Va=w.getSurfaceInfoAtWorldPos(ea),ha=Va.upNormal.clone().normalize(),no=Va.groundPoint.clone().addScaledVector(ha,310);let Wo=1e9;for(let ys=1;ys<=4;ys++){const jn=ys/5,Qr=no.clone().lerp(Ut,jn),k0=w.getSurfaceInfoAtWorldPos(Qr),Kr=Qr.length()-k0.groundRadius;Kr<Wo&&(Wo=Kr)}Wo>qt&&(qt=Wo,ne=no,Re=ha)}Mt=Re,Ft=310,yt=ne,mt=Ut,Gt=28,ae=30}const Ne=mt.sub(yt).normalize(),ke=$.clamp(Math.asin($.clamp(Ne.dot(Mt),-.85,.85)),-.65,.65);b.placeAtTransform(yt,Mt,Ne,"surf"),b._lastAltitude=Ft,b.stowWings(!0),tt.userZoomAdjusted=!0,tt.userLookAdjusted=!0,he({position:yt,up:Mt,forward:Ne},ke,Gt,ae),w._updateStreamedProps(yt,!0)}else if(I==="surface_mega_closeup"){const st=B.surfaceMegastructure;if(!st||!V){i("当前星球无地表巨构，可先在列表中点击生成"),ce("surface_ground");return}const ft=V.position.clone(),pt=V.upNormal.clone().normalize(),gt=V.tangentQuat?V.tangentQuat.clone():new Ht().setFromUnitVectors(new z(0,1,0),pt),St=new Ht().setFromAxisAngle(new z(0,1,0),typeof st.yaw=="number"?st.yaw:0);gt.multiply(St);let yt,Mt;const mt=st.type;mt==="liminal_pool_viaduct"?(yt=new z(-155,18,228),Mt=new z(-25,42,-30)):mt==="imperial_celestial_palace"?(yt=new z(28,28,485),Mt=new z(0,92,-20)):mt==="cliff_monolith_sanctuary"||mt==="petra_canyon_sanctuary"?(yt=new z(55,18,125),Mt=new z(0,58,-45)):mt==="indian_inverted_stepwell"?(yt=new z(0,312,265),Mt=new z(0,140,0)):mt==="cosmic_leviathan_fall"?(yt=new z(72,16,165),Mt=new z(0,52,-20)):mt==="blame_abyssal_wall"?(yt=new z(24,18,220),Mt=new z(0,120,-40)):mt==="yggdrasil_world_tree"||mt==="fusang_ten_suns_tree"||mt==="jianmu_sky_pillar"||mt==="dark_bramble_canopy"?(yt=new z(48,20,245),Mt=new z(0,95,0)):(yt=new z(42,20,275),Mt=new z(0,82,0));const Ft=ft.clone().add(yt.clone().applyQuaternion(gt)),Gt=w.getSurfaceInfoAtWorldPos(Ft),ae=Gt.upNormal.clone().normalize(),Ne=Math.max(Ft.length(),Gt.groundRadius+10),ke=Ft.clone().normalize().multiplyScalar(Ne);Gt.isRingworld&&ke.copy(Gt.groundPoint).addScaledVector(ae,Math.max(12,yt.y));const jt=ft.clone().add(Mt.applyQuaternion(gt)).sub(ke).normalize(),Ut=$.clamp(Math.asin($.clamp(jt.dot(ae),-.85,.85)),-.75,.65),ne=Math.max(10,Ce(ke,ke.length()).altitude);b.placeAtTransform(ke,ae,jt,"surf"),b._lastAltitude=ne,b.stowWings(!0),tt.userZoomAdjusted=!0,tt.userLookAdjusted=!0,he({position:ke,up:ae,forward:jt},Ut,8.5,50),w._updateStreamedProps(ke,!0)}else if(I==="exotic_star_vista"){const st=Pt.clone().normalize(),ft=Math.abs(st.y)<.85?new z(0,1,0):new z(0,0,1),pt=new z().crossVectors(ft,st).normalize(),gt=ft.clone().multiplyScalar(.92).addScaledVector(st,-.3).addScaledVector(pt,.24).normalize(),St=it?new z(0,Y*.35,Y*.45):gt.clone().multiplyScalar(Y*1.42),yt=it?new z(0,1,0):St.clone().normalize(),Mt=St.clone().negate().normalize(),mt=st.clone().multiplyScalar(.96).addScaledVector(Mt,.14).normalize(),Ft=$.clamp(Math.asin($.clamp(mt.dot(yt),-.92,.92)),-.95,.95);b.placeAtTransform(St,yt,mt,"space"),b.stowWings(!0),tt.userZoomAdjusted=!0,tt.userLookAdjusted=!0,he({position:St,up:yt,forward:mt},Ft,28,52,0)}else if(I==="surface_ground"){const st=C.getOverheadRingWorldPoint(Pt);if(st&&!it){const ft=st.clone().normalize(),pt=new z(0,1,0).addScaledVector(ft,-ft.y);pt.lengthSq()<1e-4&&pt.set(1,0,0),pt.normalize();let gt=null,St=null,yt=54,Mt=-1e9;for(const ke of[0,.45,-.45,.95,-.95,1.45]){const Zt=pt.clone().applyAxisAngle(ft,ke).normalize(),jt=ft.clone().multiplyScalar(.92).addScaledVector(Zt,.39).normalize(),Ut=w.getSurfaceInfoAtWorldPos(jt.multiplyScalar(Y)),ne=Ut.upNormal.clone().normalize(),Re=st.clone().sub(Ut.groundPoint);if(Re.addScaledVector(ne,-Re.dot(ne)),Re.lengthSq()<1e-4)continue;Re.normalize();let qt=0;for(const Ra of[80,180,320,480]){const ea=Ut.groundPoint.clone().addScaledVector(Re,Ra),ha=w.getSurfaceInfoAtWorldPos(ea).groundRadius-Ut.groundRadius;ha>qt&&(qt=ha)}const So=Math.max(54,Math.min(220,qt+42)),Fo=Ut.groundRadius-qt*1.4;Fo>Mt&&(Mt=Fo,St=ne,yt=So,gt=Ut.groundPoint.clone().addScaledVector(ne,So))}const mt=St||new z(0,1,0),Ft=yt,Gt=gt||ft.clone().multiplyScalar(Y+60),ae=st.clone().sub(Gt).normalize(),Ne=$.clamp(Math.asin($.clamp(ae.dot(mt),-.75,.72)),.18,.62);b.placeAtTransform(Gt,mt,ae,"surf"),b._lastAltitude=Ft,b.toggleWings(!1,!0),tt.userZoomAdjusted=!1,tt.userLookAdjusted=!0,he({position:Gt,up:mt,forward:ae},Ne,7.8,66,0),w._updateStreamedProps(Gt,!0)}else{window.__COSMOS_DEBUG__.teleportToGroundVista(42,"surf");return}}M.update(vt,Pt,1,m.position),C.update(vt,Pt,null,x.getHazeMultiplier(),m.position),w.update(.016,m.position,Pt,vt,m,me.state),b.updateSeamlessMovement(.016,Go,{keys:{}},m,Ce,!1),Ie(!0)}function Jo(I,Y={},X=null){var ae;const it=String(I||(B==null?void 0:B.seed)||"YG-4092").trim()||"YG-4092",vt=!B||it.toUpperCase()!==B.seed.toUpperCase(),_t=!!(B!=null&&B.isRingworld),st=b.group.position.clone(),ft=Ce(st,st.length()),pt=Math.max(0,ft.altitude),gt=st.lengthSq()>1?st.clone().normalize():new z(0,1,0),St=Number((ae=B==null?void 0:B.atmosphere)==null?void 0:ae.height)||1400,yt=pt>St*1.15;let Mt=U.activeBody;(vt||!Mt)&&(Mt=U.warpToSeed(it));const mt={role:(Mt==null?void 0:Mt.role)||"primary",sectorArchetype:(Mt==null?void 0:Mt.sectorArchetype)||"solitary"};Y.biomeOverride&&Y.biomeOverride!=="auto"&&(mt.biomeOverride=Y.biomeOverride),Number.isFinite(Y.radiusOverride)&&Y.radiusOverride>=1600&&(mt.radiusOverride=Y.radiusOverride),Y.hydrologyOverride&&Y.hydrologyOverride!=="auto"&&(mt.hydrologyOverride=Y.hydrologyOverride),Y.mountainStyleOverride&&Y.mountainStyleOverride!=="auto"&&(mt.mountainStyleOverride=Y.mountainStyleOverride),Y.ringMode==="ring"?(mt.forceRing=!0,mt.forceNoRing=!1):Y.ringMode==="no_ring"&&(mt.forceNoRing=!0,mt.forceRing=!1),Number.isFinite(Y.cloudCoverageOverride)&&(mt.cloudCoverageOverride=Y.cloudCoverageOverride),Y.skyMegaTypeOverride&&Y.skyMegaTypeOverride!=="auto"&&(mt.skyMegaTypeOverride=Y.skyMegaTypeOverride),Y.skyEraOverride&&Y.skyEraOverride!=="auto"&&(mt.skyEraOverride=Y.skyEraOverride),Y.skyEthosOverride&&Y.skyEthosOverride!=="auto"&&(mt.skyEthosOverride=Y.skyEthosOverride),Y.skyComplexityOverride&&Y.skyComplexityOverride!=="auto"&&(mt.skyComplexityOverride=Y.skyComplexityOverride),Y.skyCurvatureOverride&&Y.skyCurvatureOverride!=="auto"&&(mt.skyCurvatureOverride=Y.skyCurvatureOverride),Y.skyRepetitionOverride&&Y.skyRepetitionOverride!=="auto"&&(mt.skyRepetitionOverride=Y.skyRepetitionOverride),Y.skyVariantSalt&&(mt.skyVariantSalt=Y.skyVariantSalt),Y.surfaceMegaTypeOverride&&Y.surfaceMegaTypeOverride!=="auto"&&(mt.surfaceMegaTypeOverride=Y.surfaceMegaTypeOverride),Y.surfEraOverride&&Y.surfEraOverride!=="auto"&&(mt.surfEraOverride=Y.surfEraOverride),Y.surfEthosOverride&&Y.surfEthosOverride!=="auto"&&(mt.surfEthosOverride=Y.surfEthosOverride),Y.surfComplexityOverride&&Y.surfComplexityOverride!=="auto"&&(mt.surfComplexityOverride=Y.surfComplexityOverride),Y.surfCurvatureOverride&&Y.surfCurvatureOverride!=="auto"&&(mt.surfCurvatureOverride=Y.surfCurvatureOverride),Y.surfRepetitionOverride&&Y.surfRepetitionOverride!=="auto"&&(mt.surfRepetitionOverride=Y.surfRepetitionOverride),Y.surfVariantSalt&&(mt.surfVariantSalt=Y.surfVariantSalt),Y.exoticStarOverride&&Y.exoticStarOverride!=="auto"&&(mt.exoticStarOverride=Y.exoticStarOverride),Y.exoticWorldOverride&&Y.exoticWorldOverride!=="auto"&&(mt.exoticWorldOverride=Y.exoticWorldOverride);const Ft=Vi(it,{lat:0,lon:0},mt);Mt&&(Mt.spec=Ft),q=null,j=null;const Gt=X===null&&(vt||_t!==!!Ft.isRingworld);if(Nt(Ft,!Gt),X)ce(X);else if(!Gt&&!Ft.isRingworld&&(!yt||Ft.planetRadius>st.length()*.75)){const Ne=gt.clone().multiplyScalar(Ft.planetRadius),ke=w.getSurfaceInfoAtWorldPos(Ne),Zt=Math.max(8,Math.min(pt,Ft.planetRadius*1.4)),jt=ke.groundPoint.clone().addScaledVector(ke.upNormal,Zt),Ut=jt.clone().sub(b.group.position);b.group.position.copy(jt),m.position.add(Ut),tt.smoothTarget.add(Ut),tt.lookTarget.add(Ut),w.update(.016,m.position,Pt,x.getShaderTimeSec(),m,me.state),w._updateStreamedProps(jt,!0)}Q==null||Q.refreshMeta(),et==null||et.refresh()}function Bt(I){var X,it,vt;if(!I)return{hasMega:!1,text:"未探测到巨构信号"};const Y=[];if(I.isRingworld?Y.push("环形世界"):I.worldType==="blame_megacity_crust"&&Y.push("硅基巨构表壳"),(X=I.skyMegastructure)!=null&&X.type){const _t=Zs[I.skyMegastructure.type]||I.skyMegastructure.nameZh||I.skyMegastructure.type;Y.push(`轨道：${_t}`)}if((it=I.secondarySkyMegastructure)!=null&&it.type){const _t=Zs[I.secondarySkyMegastructure.type]||I.secondarySkyMegastructure.nameZh||I.secondarySkyMegastructure.type;Y.push(`伴随轨道：${_t}`)}if((vt=I.surfaceMegastructure)!=null&&vt.type){const _t=mr[I.surfaceMegastructure.type]||I.surfaceMegastructure.nameZh||I.surfaceMegastructure.type;Y.push(`地表：${_t}`)}return{hasMega:Y.length>0,text:Y.length>0?Y.join(" · "):"未探测到巨构信号（自然行星）"}}function Ot(I,Y,X,it=null,vt=!1){if(!I||!J.orbitReticle||W.action||L.fx)return!1;const _t=At.has(I.seed);At.add(I.seed);const st=Bt(I),ft=$.clamp(Y,36,Math.max(40,window.innerWidth-260)),pt=$.clamp(X,36,Math.max(40,window.innerHeight-110));if(J.orbitReticle.classList.remove("hidden"),J.orbitReticle.style.left=`${ft}px`,J.orbitReticle.style.top=`${pt}px`,J.reticleTitle&&(J.reticleTitle.textContent=`锁定行星 · ${I.nameZh}`),J.reticleMeta){const gt=((I.planetRadius||4200)/1e3).toFixed(2),St=it!==null?`${(it/1e3).toFixed(1)} km`:"当前环绕";J.reticleMeta.textContent=`${St} · R=${gt}km · ${I.biomeNameZh||I.biome}`}return J.reticleMega&&(J.reticleMega.textContent=`巨构类型：${st.text}`,J.reticleMega.classList.toggle("has-mega",st.hasMega)),J.contextSubhint&&(J.contextSubhint.textContent=vt?`已锁定「${I.nameZh}」· 巨构类型：${st.text} · 点击或按 [E] 俯冲降落`:`已锁定「${I.nameZh}」· 巨构类型：${st.text} · 点击或按 [E] 飞往降落`),vt&&!_t&&se(),g.playTargetLock(I.seed),!0}function se(){if(!B)return;J.planetName&&(J.planetName.textContent=B.nameZh),J.planetCode&&(J.planetCode.textContent=B.codeEn),J.seedText&&(J.seedText.textContent=B.seed);const I=((B.planetRadius||4200)/1e3).toFixed(2),Y=B.biomeNameZh||B.biome,X=b.getFlightTelemetry(),it=Number(X.atmoLimit)||1450;Number(X.altitudeM)<=it*.75&&At.add(B.seed);const _t=At.has(B.seed)||G,st=[`半径 ${I}km · ${Y}`];if(_t){const ft=Bt(B);st.push(`巨构类型：${ft.text}`)}else st.push("瞄准或悬停行星以锁定探测巨构类型");J.megaDesc&&(J.megaDesc.textContent=st.join(" · ")),J.teleBiome&&(J.teleBiome.textContent=Y)}let $e=0;function Ie(I=!1){var pt,gt;const Y=performance.now();if(!I&&Y-$e<60)return;$e=Y;const X=b.getFlightTelemetry(),it=Math.max(0,Number(X.speedMs)||0),vt=Number(X.altitudeM)||0,_t=Number(X.atmoLimit)||1450,st=Number(X.pulseMinAlt)||1150,ft=Math.max(6e3,((B==null?void 0:B.planetRadius)||4200)*2.2);if(J.teleSpeed&&(it>=1e3?J.teleSpeed.innerHTML=`${(it/1e3).toFixed(2)} <small>km/s</small>`:J.teleSpeed.innerHTML=`${Math.round(it)} <small>m/s</small>`),J.teleAltitude&&(vt>ft?(J.teleAltitude.textContent="OPEN SPACE",J.teleAltitude.classList.add("open-space")):(J.teleAltitude.classList.remove("open-space"),vt>=1e3?J.teleAltitude.innerHTML=`${(vt/1e3).toFixed(2)} <small>km</small>`:J.teleAltitude.innerHTML=`${Math.max(0,Math.round(vt))} <small>m</small>`)),J.pillPulse&&(J.pillPulse.classList.toggle("pulse-active",!!X.pulseActive),J.pillPulse.classList.toggle("ready",!X.pulseActive&&vt>st)),J.pillBoost&&J.pillBoost.classList.toggle("boost-active",!!(X.boostActive||X.reEntryIntensity>.1)),J.pillSurf){const St=X.mode==="surf"||X.mode==="space"||X.mode==="orbit";J.pillSurf.classList.toggle("active",St)}if(J.modeBadge){let St=X.mode;ht.active?St="warp":X.pulseActive?St="pulse":X.mode==="space"&&vt>_t&&vt<ft&&(St="orbit"),J.modeBadge.textContent=I1[St]||St}ht.active?(J.btnContextPrimary&&(J.btnContextPrimary.textContent="超空间光翼跃迁中..."),J.contextSubhint&&(J.contextSubhint.textContent="正在穿越星际折叠通道"),(pt=J.orbitReticle)==null||pt.classList.add("hidden")):vt>_t*.75?(J.btnContextPrimary&&(J.btnContextPrimary.textContent=j?`[E] 脉冲飞往「${j.spec.nameZh}」`:"[E] 俯冲降落星球"),J.contextSubhint&&!q&&!j&&(J.contextSubhint.textContent="俯冲降落当前星球，或瞄准远方星体点击 / 按 [J] 脉冲飞往其他星球")):(J.btnContextPrimary&&(J.btnContextPrimary.textContent="[O] 升空返回轨道"),J.contextSubhint&&(J.contextSubhint.textContent=X.mode==="walk"?"地表漫步中 · [F] 御剑飞行 · [Shift] 冲刺 · [I] 剑匣 · [G] 光翼":"大气内御剑飞行 · [Shift] 音障再入加力 · [F] 收板踏勘 · [O] 升空"),(gt=J.orbitReticle)==null||gt.classList.add("hidden"))}function _o(I=null){var vt,_t;if(ht.active||ct.isActive())return;let Y=I,X=null;if(!Y){const st=!!(B!=null&&B.isRingworld||(vt=w.evaluator)!=null&&vt.isRingworld),ft=(B==null?void 0:B.planetRadius)||2e4,pt=st?new z(0,0,18):new z(0,ft,18),gt=w.getSurfaceInfoAtWorldPos(pt);Y=gt.groundPoint.clone().addScaledVector(gt.upNormal,35),X=new z(0,0,-1)}q=null,B!=null&&B.seed&&(At.add(B.seed),se()),(_t=J.orbitReticle)==null||_t.classList.add("hidden"),b.engageAutoDive(Y,X),g.playOrbitalTransition("dive");const it=Bt(B);i(I?`锁定着陆区 · ${it.text}`:`锁定北极景观谷地 · ${it.text}`)}function ua(){ht.active||ct.isActive()||(b.engageOrbitalClimb(),g.playOrbitalTransition("climb"),i(`正加速突破大气层返回「${(B==null?void 0:B.nameZh)||"星海"}」低轨`))}function ta(I){var X;if(_||ht.active)return;W.cancelAction();const Y=String(I||"").trim()||Ba();q=null,(X=J.orbitReticle)==null||X.classList.add("hidden"),H&&Le(),ct.isAlbumOpen()&&ct.closeAlbum(),ct.isActive()&&ct.exit(),ht.active=!0,ht.elapsed=0,ht.swapped=!1,ht.nextSeed=Y,ht.effect=0,M.prepareSky(Y),w.preparePlanet(U.prepareWarp(Y)),b.setMode("warp"),b.toggleWings(!0),g.playWarpEngage(),Ie(!0),i(`展开光翼 · 超空间跃迁至 ${Y}`)}function gs(){var I;_||(ct.isActive()&&ct.exit(),ct.isAlbumOpen()&&ct.closeAlbum(),H=!0,(I=J.starMapModal)==null||I.classList.remove("hidden"),J.inputSeed&&B&&(J.inputSeed.value=B.seed),dt==null||dt.setCurrentSeed((B==null?void 0:B.seed)||Z,!1),dt==null||dt.open(),g.playStarMapToggle(!0))}function Le(){var I;H&&g.playStarMapToggle(!1),H=!1,(I=J.starMapModal)==null||I.classList.add("hidden"),dt==null||dt.close()}function da(){var I,Y,X,it;J.starMapCanvas&&(dt=new rf({initialSeed:Z,canvas:J.starMapCanvas,coordsEl:J.starMapCoords,inspectorEl:J.starMapInspector,inspBadgeEl:J.starMapInspBadge,inspStatusEl:J.starMapInspStatus,inspNameEl:J.starMapInspName,inspMetaEl:J.starMapInspMeta,inspJumpBtn:J.starMapInspJump,onSelectStar:()=>g.playUiClick(),onWarpToSeed:vt=>ta(vt)}),(I=J.btnStarMapHome)==null||I.addEventListener("click",()=>dt==null?void 0:dt.centerOnCurrent()),(Y=J.btnStarMapRandom)==null||Y.addEventListener("click",()=>dt==null?void 0:dt.focusRandomNearbyStar()),(X=J.btnStarMapZoomIn)==null||X.addEventListener("click",()=>dt==null?void 0:dt.zoomBy(1.28)),(it=J.btnStarMapZoomOut)==null||it.addEventListener("click",()=>dt==null?void 0:dt.zoomBy(1/1.28)))}const ct=new Kp({renderer:d,atmospherePipeline:y,scene:h,camera:m,worldClock:x,yijian:b,isMobile:c.isMobile,getCurrentPlanetSpec:()=>B,getCurrentMode:()=>{var I;return ht.active?"warp":((I=b.avatarState)==null?void 0:I.mode)||"space"},getShaderTimeSec:()=>x.getShaderTimeSec(),onRequestWarpSeed:I=>ta(I),onShutter:()=>g.playShutter(),onUiClick:()=>g.playUiClick(),showToast:i}),me=new uf({renderer:d,camera:m,isMobile:c.isMobile,isLowEnd:c.isLowEnd,onRenderChange:()=>{_&&(_.redraw=!0)},atmospherePipeline:y,csmRig:v,skyMegaRig:C,urlParams:l,onBeforeOpenDrawer:()=>{H&&Le(),ct.isActive()&&ct.exit(),ct.isAlbumOpen()&&ct.closeAlbum()},showToast:i});Q=new of({isMobile:c.isMobile,getCurrentSpec:()=>B,presets:gu,getAlbumCount:()=>(ct==null?void 0:ct.albumCount)||0,onStartExplore:()=>{var I;(I=J.root)==null||I.classList.remove("title-open"),Jt()},onResumeExplore:()=>{var I;(I=J.root)==null||I.classList.remove("title-open")},onRandomStart:()=>{var Y;(Y=J.root)==null||Y.classList.remove("title-open");const I=Ba();Ae(I),i(`已跃迁至全新星域：${(B==null?void 0:B.nameZh)||I}`)},onSelectPresetSeed:I=>{var Y;(Y=J.root)==null||Y.classList.remove("title-open"),Ae(I),i(`已抵达星系：${(B==null?void 0:B.nameZh)||I}`)},onOpenStarMap:()=>{var I;(I=J.root)==null||I.classList.remove("title-open"),gs()},onOpenAlbum:()=>{var I;(I=J.root)==null||I.classList.remove("title-open"),ct.toggleAlbum()},onOpenSettings:()=>{var I;(I=J.root)==null||I.classList.remove("title-open"),me.openDrawer()},onUiHover:()=>g.playUiHover(),onUiClick:()=>g.playUiClick(),onOpenChange:I=>{var Y,X;(Y=J.root)==null||Y.classList.toggle("title-open",I),I&&(q=null,j=null,(X=J.orbitReticle)==null||X.classList.add("hidden"))}});async function Aa(){return et||(nt||(nt=ol(async()=>{const{CosmosPcgDebugPanel:I}=await import("./pcgDebugPanel-D85jiTyv.js");return{CosmosPcgDebugPanel:I}},__vite__mapDeps([2,3,1]),import.meta.url).then(({CosmosPcgDebugPanel:I})=>(et=new I({getCurrentSpec:()=>B,getUniverseSummary:()=>U.getDebugBodiesSummary(),onRebuildPcg:(Y,X,it)=>{Jo(Y,X,it)},onFrameViewpoint:Y=>{ce(Y)},onFlyNeighbor:()=>{var X;const Y=(X=window.__COSMOS_DEBUG__)==null?void 0:X.flyToNeighborBody(0,!0);Y!=null&&Y.handedOff?(et==null||et.refresh(),i(`已抵达邻星「${Y.activeName}」(${(Y.planetRadius/1e3).toFixed(2)} km)`)):i("当前星区附近暂无邻星可跃迁")},onExitToTitle:()=>{Q==null||Q.open({canDismiss:!0})},onStateChange:({active:Y,drawerOpen:X})=>{var it,vt;(it=J.root)==null||it.classList.toggle("pcg-debug-active",Y),(vt=J.root)==null||vt.classList.toggle("pcg-drawer-open",Y&&X)}}),et))),nt)}G&&await Aa(),await b.init((I,Y)=>n(20+Math.round(I/Math.max(1,Y)*20),`正在加载掌门与装备 · ${I}/${Y}`)),n(44,"正在生成云层与星图"),await y.cloudReady,da(),n(50,"正在构建行星与巨构"),await u(),Nt(U.activeBody.spec),n(60,"正在准备材质与光影"),y.updateEnvironment(0,m,Pt,x.getHazeMultiplier(),C.getEclipseFactor(Pt,m.position),p,f,h),await y.warmupScene(h,m),n(80,"正在编译大气与云层"),await S,n(90,"正在准备首帧"),await u();let de=null;(c.isMobile||c.isTouch)&&(de=new D1({hudRoot:J.root,canvasEl:d.domElement,inputState:rt,btnMore:J.btnMobileMore,btnRestoreUi:J.btnMobileRestoreUi,callbacks:{onSwordStrike:()=>{Ks()&&W.trigger(new ao(0,0))},onToggleWings:()=>{var I,Y;b.toggleWings(),_&&(_.wingsChanging=!0),g.playWingsToggle(!!((I=b.avatarState)!=null&&I.wingsDeployed)),(Y=ct._syncHeroToggles)==null||Y.call(ct)},onToggleSurf:()=>{var I;_||!ct.isActive()&&!ht.active&&(b.toggleSurfMode(),g.playSurfToggle((I=b.avatarState)==null?void 0:I.mode),Ie(!0))},onTogglePulse:()=>{if(_||ct.isActive()||ht.active)return;const I=b.togglePulseDrive(),Y=b.getFlightTelemetry(),X=Math.round(Number(Y.pulseMinAlt)||1150);!I&&Y.altitudeM<=X?i(`需升空至 ${X.toLocaleString()}m 以上太空才可开启脉冲巡航`):(g.playPulseToggle(I),i(I?"曲速气泡开启 · 极速 110 km/s · 可飞往任意远方星体":"已退出曲速跃行")),Ie(!0)},onRestoreStructures:()=>{Ks()&&Yn()},onContextPrimary:()=>{var I;_||(I=J.btnContextPrimary)==null||I.click()},onOpenStarMap:()=>{var I;_||(I=J.btnStarMap)==null||I.click()},onOpenPhoto:()=>{var I;return(I=J.btnPhoto)==null?void 0:I.click()},onToggleTimeStop:()=>No(),onOpenTitle:()=>{var I;return(I=J.btnOpenTitle)==null?void 0:I.click()},onRandomWarp:()=>ta(Ba()),onOpenAlbum:()=>{var I;return(I=J.btnAlbum)==null?void 0:I.click()},onToggleAudio:()=>Ha(),onOpenSettings:()=>{H&&Le(),ct.isAlbumOpen()&&ct.closeAlbum(),me.toggleDrawer(),g.playUiClick()},onHideUi:I=>za(I),getAudioMuted:()=>{var I;return!!((I=g.getState())!=null&&I.muted)},getTimeStopped:()=>!!_}}));function No(){var Y;const I=!_;if(H&&Le(),ct.isAlbumOpen()&&ct.closeAlbum(),!I&&ct.isActive()&&ct.exit(),x.setPaused(I,k),g.setPaused(I),rt.keys={},rt.lookDx=rt.lookDy=rt.panDx=rt.panDy=rt.wheelDelta=0,rt.draggingLeft=rt.draggingRight=!1,I){const X=m.position.clone(),it=m.quaternion.clone(),vt=m.getWorldDirection(new z),_t=vt.dot(tt.lookTarget.clone().sub(X)),st=new du(m,d.domElement);st.enableDamping=!0,st.dampingFactor=.09,st.rotateSpeed=c.isMobile?.72:1,st.target.copy(X).addScaledVector(vt,_t>0?_t:tt.dist),st.minDistance=.25,st.maxDistance=Math.max(200,_t*4),st.update(),m.position.copy(X),m.quaternion.copy(it),st.enabled=!ct.isActive(),_={position:X,orientation:it,controls:st,movement:new Jp(b),redraw:!1},st.addEventListener("change",()=>{_&&(_.redraw=!0)}),(Y=J.orbitReticle)==null||Y.classList.add("hidden")}else _.controls.dispose(),_.movement.restore(),m.position.copy(_.position),m.quaternion.copy(_.orientation),m.updateMatrixWorld(),_=null,Bo=performance.now();i(I?`时停摄影 · 可在 ${sr} 米内走位 · 继续时回到原位`:""),J.root.classList.toggle("time-stopped",I),J.btnTimeStop.setAttribute("aria-pressed",String(I)),J.btnTimeStop.textContent=I?"继续 [K]":"时停 [K]",J.btnTimeStop.title=I?"继续时间 [K]，返回原位与视角":"时停 [K] · 小范围走位，拖动运镜，空格拍照";for(const X of[J.btnStarMap,J.btnRandomWarp,J.btnWarpSeed,J.btnContextPrimary,J.pillPulse,J.pillSurf])X&&(X.disabled=I)}J.btnTimeStop.addEventListener("click",()=>{J.btnTimeStop.blur(),No()}),(Br=J.btnOpenTitle)==null||Br.addEventListener("click",()=>{_&&No(),J.btnOpenTitle.blur(),H&&Le(),ct.isActive()&&ct.exit(),ct.isAlbumOpen()&&ct.closeAlbum(),me.closeDrawer(),et!=null&&et.isSessionActive()&&et.exitSession(),Q==null||Q.open({canDismiss:!0})}),(Fr=J.btnCopySeed)==null||Fr.addEventListener("click",async()=>{if(B)try{await navigator.clipboard.writeText(B.seed),i(`已复制星球种子：${B.seed}`)}catch{i(`当前种子：${B.seed}`)}}),(Er=J.btnContextPrimary)==null||Er.addEventListener("click",()=>{const I=b.getFlightTelemetry(),Y=Number(I.atmoLimit)||1450,X=j||at;if(X&&I.altitudeM>Y*.75){const it=X,vt=Bt(it.spec),_t=Math.round(it.spec.planetRadius*1.65);b.engageInterplanetaryCruise(it.scenePos,_t),g.playInterplanetaryLaunch(),i(`展开光翼 · 脉冲飞往「${it.spec.nameZh}」（巨构类型：${vt.text}）`)}else I.altitudeM>Y*.75?_o(q||K):ua()}),(Dr=J.pillPulse)==null||Dr.addEventListener("click",()=>{if(ct.isActive()||ht.active)return;const I=b.togglePulseDrive(),Y=b.getFlightTelemetry(),X=Math.round(Number(Y.pulseMinAlt)||1150);!I&&Y.altitudeM<=X?i(`需升空至 ${X.toLocaleString()}m 以上太空才可开启脉冲巡航 [J]`):(g.playPulseToggle(I),i(I?"曲速气泡开启 · 极速 110 km/s · 可飞往任意远方星体":"已退出曲速跃行"))}),(Ir=J.pillSurf)==null||Ir.addEventListener("click",()=>{var I;ct.isActive()||ht.active||(b.toggleSurfMode(),g.playSurfToggle((I=b.avatarState)==null?void 0:I.mode),Ie(!0))});function Ta(){const I=g.getState();J.btnAudio&&(J.btnAudio.textContent=I.muted?"静音 [N]":"音乐 [N]",J.btnAudio.classList.toggle("is-muted",I.muted)),J.btnAudioMute&&(J.btnAudioMute.textContent=I.muted?"已静音 [N]":"开启音频 [N]",J.btnAudioMute.classList.toggle("active",!I.muted)),J.ctrlBgmVol&&(J.ctrlBgmVol.value=String(I.bgmVolume)),J.valBgmVol&&(J.valBgmVol.textContent=`${Math.round(I.bgmVolume*100)}%`),J.ctrlSfxVol&&(J.ctrlSfxVol.value=String(I.sfxVolume)),J.valSfxVol&&(J.valSfxVol.textContent=`${Math.round(I.sfxVolume*100)}%`)}Ta();const Ha=()=>{const I=g.toggleMute();Ta(),I||g.playUiClick(),i(I?"已静音（按 [N] 恢复星海配乐与音效）":"已开启星海配乐与空间音效")};(Lr=J.btnAudio)==null||Lr.addEventListener("click",()=>{J.btnAudio.blur(),Ha()}),(Nr=J.btnAudioMute)==null||Nr.addEventListener("click",()=>{J.btnAudioMute.blur(),Ha()}),(Gr=J.ctrlBgmVol)==null||Gr.addEventListener("input",()=>{g.setBgmVolume(parseFloat(J.ctrlBgmVol.value)),Ta()}),(Wr=J.ctrlSfxVol)==null||Wr.addEventListener("input",()=>{g.setSfxVolume(parseFloat(J.ctrlSfxVol.value)),Ta()}),(Or=J.btnStarMap)==null||Or.addEventListener("click",()=>{H?Le():gs()}),(Ur=J.btnCloseStarMap)==null||Ur.addEventListener("click",()=>Le()),(Hr=J.starMapModal)==null||Hr.addEventListener("click",I=>{I.target===J.starMapModal&&Le()}),(Vr=J.btnWarpSeed)==null||Vr.addEventListener("click",()=>{var I;ta((I=J.inputSeed)==null?void 0:I.value)}),(Zr=J.inputSeed)==null||Zr.addEventListener("keydown",I=>{I.key==="Enter"&&(I.preventDefault(),ta(J.inputSeed.value))}),(Yr=J.btnRandomWarp)==null||Yr.addEventListener("click",()=>{ta(Ba())}),(jr=J.btnPhoto)==null||jr.addEventListener("click",()=>{J.btnPhoto.blur(),H&&Le(),ct.isAlbumOpen()&&ct.closeAlbum(),me.closeDrawer(),ct.toggle()}),(qr=J.btnAlbum)==null||qr.addEventListener("click",()=>{H&&Le(),ct.toggleAlbum()});function za(I){var X,it,vt,_t,st;const Y=typeof I=="boolean"?I:!((X=J.root)!=null&&X.classList.contains("ui-hidden"));return(it=J.root)==null||it.classList.toggle("ui-hidden",Y),Y&&i(""),(vt=et==null?void 0:et.setUiHidden)==null||vt.call(et,Y),(st=de==null?void 0:de.sync)==null||st.call(de,{overlayBlocked:!!(Q!=null&&Q.isOpen()||ht.active||H||ct.isActive()||ct.isAlbumOpen()||me.isDrawerOpen()),uiHidden:Y,timeStopped:!!_,audioMuted:!!((_t=g.getState())!=null&&_t.muted),albumCount:Number((ct==null?void 0:ct.albumCount)||0)}),Y}($r=J.btnHideUi)==null||$r.addEventListener("click",()=>{za()});const Mo=d.domElement;Mo.addEventListener("contextmenu",I=>I.preventDefault()),Mo.addEventListener("pointerdown",I=>{if(!(_&&!ct.isActive())){if(I.pointerType==="touch"&&de){de.handleCanvasPointerDown(I);return}I.button===0?rt.draggingLeft=!0:I.button===2&&(rt.draggingRight=!0),rt.pointerDownX=I.clientX,rt.pointerDownY=I.clientY,rt.pointerMovedSq=0,rt.lastPointerX=I.clientX,rt.lastPointerY=I.clientY}});const Ar=I=>{var X;let Y=!1;if(I.pointerType==="touch"&&de){const it=de.handleCanvasPointerUp(I);if(!(it!=null&&it.handled))return;Y=!!it.wasTap}else{const it=I.pointerType==="mouse"?25:64;Y=I.button===0&&rt.draggingLeft&&rt.pointerMovedSq<it,I.button===0?rt.draggingLeft=!1:I.button===2&&(rt.draggingRight=!1)}if(Y&&I.target===Mo&&!(Q!=null&&Q.isOpen())&&!ht.active&&!ct.isActive()&&!H&&!ct.isAlbumOpen()){const it=b.getFlightTelemetry(),vt=Number(it.atmoLimit)||1450;if(it.altitudeM>vt*.65){const _t=Mo.getBoundingClientRect();if(_t.width>0&&_t.height>0){const st=new ao((I.clientX-_t.left)/_t.width*2-1,-((I.clientY-_t.top)/_t.height)*2+1);Wt.setFromCamera(st,m);const ft=w.raycastPlanet(Wt);if(ft)_o(ft.point);else{const pt=U.raycastDistantBodies(Wt);if(pt){const gt=pt.body,St=Bt(gt.spec);At.add(gt.spec.seed);const yt=Math.round(gt.spec.planetRadius*1.65);b.engageInterplanetaryCruise(gt.scenePos,yt),j=null,(X=J.orbitReticle)==null||X.classList.add("hidden"),i(`锁定「${gt.spec.nameZh}」(${St.text}) · 脉冲飞往 ${(pt.distanceM/1e3).toFixed(1)} km`)}}}}}};window.addEventListener("pointerup",Ar),window.addEventListener("pointercancel",Ar),window.addEventListener("pointermove",I=>{var ft,pt;if(I.pointerType==="touch"){de==null||de.handleCanvasPointerMove(I),!_&&!ct.isActive()&&!(Q!=null&&Q.isOpen())&&rt.touchLookActive&&(zt.locked=!1);return}const Y=I.clientX-rt.lastPointerX,X=I.clientY-rt.lastPointerY;if(rt.lastPointerX=I.clientX,rt.lastPointerY=I.clientY,(Y||X)&&!_&&!ct.isActive()&&!(Q!=null&&Q.isOpen())&&(rt.draggingRight?zt.locked=!1:rt.draggingLeft&&!zt.locked&&(zt.quaternion.copy(m.quaternion),zt.locked=!0)),rt.draggingLeft){rt.lookDx+=Y,rt.lookDy+=X;const gt=I.clientX-rt.pointerDownX,St=I.clientY-rt.pointerDownY;rt.pointerMovedSq=Math.max(rt.pointerMovedSq,gt*gt+St*St)}rt.draggingRight&&(rt.panDx+=Y,rt.panDy+=X);const it=Mo.getBoundingClientRect(),vt=I.clientX>=it.left&&I.clientX<=it.right&&I.clientY>=it.top&&I.clientY<=it.bottom;if(rt.pointerOnCanvas=vt,vt&&it.width>0&&it.height>0&&rt.pointerNdc.set((I.clientX-it.left)/it.width*2-1,-((I.clientY-it.top)/it.height)*2+1),_)return;const _t=b.getFlightTelemetry(),st=Number(_t.atmoLimit)||1450;if(_t.altitudeM>st*.65&&vt&&!(Q!=null&&Q.isOpen())&&!ht.active&&!ct.isActive()&&!H&&!ct.isAlbumOpen()){Wt.setFromCamera(rt.pointerNdc,m);const gt=w.raycastPlanet(Wt);if(gt&&J.orbitReticle)q=gt.point,j=null,Ot(B,I.clientX,I.clientY,gt.distance??null,!0);else{const St=U.raycastDistantBodies(Wt);St&&J.orbitReticle?(q=null,j=St.body,Ot(St.body.spec,I.clientX,I.clientY,St.distanceM,!1)):(q=null,j=null,(ft=J.orbitReticle)==null||ft.classList.add("hidden"))}}else q=null,j=null,(pt=J.orbitReticle)==null||pt.classList.add("hidden")}),Mo.addEventListener("wheel",I=>{I.preventDefault(),(!_||ct.isActive())&&(rt.wheelDelta+=I.deltaY)},{passive:!1});function Ks(){return!_&&!(Q!=null&&Q.isOpen())&&!ht.active&&!H&&!ct.isActive()&&!ct.isAlbumOpen()&&!me.isDrawerOpen()&&!!B}function Yn(){if(_)return;const I=!!L.fx;if(L.clear(),!W.hits){W.cancelAction(),I&&i("已复原当前星球");return}W.clear(),C.build(B),P.build(B,V),i("已复原当前星球的巨构")}window.addEventListener("keydown",I=>{var vt,_t,st,ft,pt,gt,St;if(I.isComposing||I.keyCode===229)return;const Y=(vt=document.activeElement)==null?void 0:vt.tagName,it=!(ct.isActive()&&((_t=ct.dom.drawer)==null?void 0:_t.contains(document.activeElement)))&&(Y==="INPUT"||Y==="TEXTAREA"||Y==="SELECT");if(I.code==="KeyK"&&!it&&!I.ctrlKey&&!I.metaKey&&!I.altKey&&!(Q!=null&&Q.isOpen())){I.preventDefault(),I.repeat||No();return}if(I.code==="F2"&&!it&&G){_&&No(),I.preventDefault(),Q!=null&&Q.isOpen()?(Q.close(),et==null||et.enterSession({openDrawer:!0})):(ct.isActive()&&ct.exit(),H&&Le(),et==null||et.toggleDrawer());return}if(!(Q!=null&&Q.isOpen())){if(I.code==="Escape"){if(me.isDrawerOpen()){me.closeDrawer();return}if(ct.isActive()){ct.exit();return}if(H){Le();return}if(ct.isAlbumOpen()){ct.closeAlbum();return}if(!it&&!(et!=null&&et.isSessionActive())){if(_){No();return}Q==null||Q.open({canDismiss:!0});return}}if(!it){if(_){if(I.ctrlKey||I.metaKey||I.altKey)return;if(I.code==="Space"){I.preventDefault(),I.repeat||ct.capturePhoto();return}if(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight"].includes(I.code)){I.preventDefault(),rt.keys[I.code]=!0;return}if(!["KeyG","KeyH","KeyN","KeyP","KeyB","KeyV"].includes(I.code))return}if(rt.keys[I.code]=!0,!I.repeat)switch(I.code){case"KeyX":if(!I.ctrlKey&&!I.metaKey&&Ks()){const yt=rt.pointerOnCanvas?rt.pointerNdc:new ao;W.trigger(yt)}break;case"KeyR":!I.ctrlKey&&!I.metaKey&&Ks()&&Yn();break;case"KeyP":H&&Le(),ct.isAlbumOpen()&&ct.closeAlbum(),me.closeDrawer(),ct.toggle();break;case"KeyV":H&&Le(),ct.isAlbumOpen()&&ct.closeAlbum(),me.toggleDrawer(),g.playUiClick();break;case"KeyN":Ha();break;case"KeyH":za();break;case"KeyM":ct.isActive()||(H?Le():gs());break;case"KeyB":H&&Le(),ct.toggleAlbum(),g.playUiClick();break;case"KeyT":ta(Ba());break;case"KeyI":b.toggleSwordSheathe(),g.playSwordToggle(),(st=ct._syncHeroToggles)==null||st.call(ct);break;case"KeyG":b.toggleWings(),_&&(_.wingsChanging=!0),g.playWingsToggle(!!((ft=b.avatarState)!=null&&ft.wingsDeployed)),(pt=ct._syncHeroToggles)==null||pt.call(ct);break;case"KeyF":!ct.isActive()&&!ht.active&&(b.toggleSurfMode(),g.playSurfToggle((gt=b.avatarState)==null?void 0:gt.mode),Ie(!0));break;case"KeyJ":if(!ct.isActive()&&!ht.active){const yt=b.togglePulseDrive(),Mt=b.getFlightTelemetry(),mt=Math.round(Number(Mt.pulseMinAlt)||1150);!yt&&Mt.altitudeM<=mt?i(`需升空至 ${mt.toLocaleString()}m 以上太空才可开启脉冲巡航 [J]`):(g.playPulseToggle(yt),i(yt?"曲速气泡开启 · 极速 110 km/s · 可飞往任意远方星体":"已退出曲速跃行")),Ie(!0)}break;case"KeyE":if(!ct.isActive()&&!H&&!ht.active){const yt=b.getFlightTelemetry(),Mt=j||at;if(Mt&&yt.altitudeM>(Number(yt.atmoLimit)||1450)*.65){const mt=Mt,Ft=Math.round(mt.spec.planetRadius*1.65);b.engageInterplanetaryCruise(mt.scenePos,Ft),g.playInterplanetaryLaunch(),j=null,at=null,(St=J.orbitReticle)==null||St.classList.add("hidden"),g.resetTargetLock(),i(`展开光翼 · 脉冲飞往「${mt.spec.nameZh}」(${mt.spec.biomeNameZh})`)}else yt.altitudeM>200&&_o(q||K)}break;case"KeyO":!ct.isActive()&&!H&&!ht.active&&ua();break;case"Space":ct.isActive()&&(I.preventDefault(),ct.capturePhoto());break}}}}),window.addEventListener("keyup",I=>{rt.keys[I.code]=!1}),window.addEventListener("resize",()=>{me.applyResolution(),_&&(_.redraw=!0)});const M0=()=>{bt=typeof document<"u"&&!!document.hidden,g.setBackgroundPaused(bt),bt?(rt.keys={},rt.moveX=0,rt.moveY=0,rt.up=!1,rt.down=!1,rt.sprint=!1,rt.draggingLeft=!1,rt.draggingRight=!1):Bo=performance.now()};document.addEventListener("visibilitychange",M0),window.addEventListener("pagehide",()=>g.setBackgroundPaused(!0)),window.addEventListener("pageshow",()=>{bt=typeof document<"u"&&!!document.hidden,g.setBackgroundPaused(bt),Bo=performance.now()}),Mo.addEventListener("webglcontextlost",I=>{I.preventDefault(),Lt=!0,i("渲染上下文暂停，正在恢复...")}),Mo.addEventListener("webglcontextrestored",()=>{Lt=!1,Bo=performance.now(),me.applyResolution(),_&&(_.redraw=!0),i("星海渲染已恢复")}),window.__COSMOS_DEBUG__={isTimeStopped:()=>!!_,getPlanetBreak:()=>({mode:F?"shatter":"split",active:!!L.fx,age:L.age}),getDebrisStats:()=>W.stats(),restoreStructures:Yn,getMode:()=>{var I;return ht.active?"warp":((I=b.avatarState)==null?void 0:I.mode)||"space"},getSeed:()=>(B==null?void 0:B.seed)||"",getSimTime:()=>x.getSimTime(),isPhotoMode:()=>ct.isActive(),isTitleOpen:()=>!!(Q!=null&&Q.isOpen()),isPcgDebugActive:()=>!!(et!=null&&et.isSessionActive()),openPcgDebug:async()=>{Q==null||Q.close();const I=await Aa();return I==null||I.enterSession({openDrawer:!0}),!0},spawnSkyMega:async(I,Y=!0)=>{const X=await Aa();return X==null||X.spawnSkyMegastructure(I,Y),window.__COSMOS_DEBUG__.getPlanetSpecSummary()},spawnSurfaceMega:async(I,Y=!0)=>{const X=await Aa();return X==null||X.spawnSurfaceMegastructure(I,Y),window.__COSMOS_DEBUG__.getPlanetSpecSummary()},frameCameraViewpoint:I=>(ce(I),!0),frameSurfaceCloseup:()=>(ce("surface_mega_closeup"),!0),frameExoticStar:()=>(ce("exotic_star_vista"),!0),hideUi:I=>za(I),getAudioDebugState:()=>g.getDebugState(),getAvatarState:()=>({...b.avatarState||{}}),getFlightTelemetry:()=>({...b.getFlightTelemetry()}),getPlanetSpecSummary:()=>B?{seed:B.seed,nameZh:B.nameZh,biome:B.biome,biomeNameZh:B.biomeNameZh,planetRadius:B.planetRadius,sizeClassZh:B.sizeClassZh,hasPlanetaryRing:!!B.hasPlanetaryRing,hasSkyMega:!!B.skyMegastructure,hasSecondarySkyMega:!!B.secondarySkyMegastructure,hasSurfaceMega:!!B.surfaceMegastructure,atmosphere:{...B.atmosphere},terrain:{...B.terrain}}:null,getUniverseBodies:()=>U.getDebugBodiesSummary(),warpToSeedImmediate:I=>_?!1:(Ae(I),window.__COSMOS_DEBUG__.getPlanetSpecSummary()),flyToNeighborBody:(I=0,Y=!1)=>{if(_)return!1;const X=U.getNeighborBodiesSorted();if(!X||X.length===0)return null;const it=X[Math.max(0,Math.min(X.length-1,I))],vt=it.body,_t=Math.round(vt.spec.planetRadius*1.65);if(Y){const st=vt.scenePos.clone().normalize(),ft=vt.scenePos.clone().addScaledVector(st,-(vt.spec.planetRadius*2.1));b.group.position.copy(ft);const pt=U.checkHandoff(b.group.position);pt&&(b.shiftCoordinateOrigin(pt.shift),m.position.sub(pt.shift),tt.smoothTarget.sub(pt.shift),tt.lookTarget.sub(pt.shift),Nt(pt.body.spec,!0));const gt=b.group.position.clone().normalize(),St=new z(0,0,-1).addScaledVector(gt,gt.z).normalize();return he({position:b.group.position.clone(),up:gt,forward:St},-.35,10.5,68),{handedOff:!!pt,activeSeed:B==null?void 0:B.seed,activeName:B==null?void 0:B.nameZh,planetRadius:B==null?void 0:B.planetRadius,biome:B==null?void 0:B.biome}}return b.engageInterplanetaryCruise(vt.scenePos,_t),{targetSeed:vt.seed,targetName:vt.spec.nameZh,distanceM:Math.round(it.distanceM)}},sampleNearbyPropPositions:(I=260)=>w.getDebugNearbyPropsSummary(b.group.position,I),moveLaterallyOnSurface:(I=350,Y=0,X=45)=>{const it=b.group.position.clone(),vt=w.getSurfaceInfoAtWorldPos(it),_t=vt.upNormal.clone().normalize(),st=Math.abs(_t.y)<.9?new z(0,1,0):new z(1,0,0),ft=new z().crossVectors(st,_t).normalize(),pt=new z().crossVectors(_t,ft).normalize(),gt=vt.groundPoint.clone().addScaledVector(ft,I).addScaledVector(pt,Y),St=w.getSurfaceInfoAtWorldPos(gt),yt=St.upNormal.clone().normalize(),Mt=St.groundPoint.clone().addScaledVector(yt,X),mt=new z(0,0,-1).addScaledVector(yt,yt.z).normalize();b.placeAtTransform(Mt,yt,mt,"surf"),he({position:Mt,up:yt,forward:mt},-.08,8.5,65);const Ft=x.getShaderTimeSec();return x.getSunDirection(B,Pt),w.update(.016,m.position,Pt,Ft,m,me.state),w._updateStreamedProps(Mt,!0),{position:[Mt.x,Mt.y,Mt.z],altitudeM:X}},getSunDirection:()=>{const I=new z;return x.getSunDirection(B,I),[I.x,I.y,I.z]},teleportToGroundVista:(I=75,Y="surf")=>{var ae,Ne,ke,Zt;const X=Math.max(0,Number(I)||0),it=Number((ae=B==null?void 0:B.atmosphere)==null?void 0:ae.height)||1450,vt=Y==="walk"?"walk":X>=it?"space":"surf",_t=!!(B!=null&&B.isRingworld||(Ne=w.evaluator)!=null&&Ne.isRingworld),st=(B==null?void 0:B.planetRadius)||4200,ft=_t?new z(0,0,16):new z(0,st,16),pt=w.getSurfaceInfoAtWorldPos(ft),gt=pt.upNormal.clone().normalize(),St=pt.groundPoint.clone().addScaledVector(gt,X),yt=new z(0,0,-1);yt.addScaledVector(gt,-yt.dot(gt)).normalize(),b.placeAtTransform(St,gt,yt,vt),b.isGrounded=vt==="walk"&&X<=.1,b._lastAltitude=X,vt!=="walk"&&X>=it*.65&&(b.toggleWings(!0,!0),b._wingDeployAnim=1);const Mt=vt==="walk"?6.2:X<350?8.5:10.5,mt=vt==="walk"||X<350?65:68,Ft=xe(vt,X);tt.userZoomAdjusted=!1,tt.userLookAdjusted=!1,he({position:St,up:gt,forward:yt},Ft,Mt,mt);const Gt=x.getShaderTimeSec();return x.getSunDirection(B,Pt),w.update(.016,m.position,Pt,Gt,m,me.state),w._updateStreamedProps(St,!0),b.updateSeamlessMovement(.016,Go,{keys:{}},m,Ce,!1),Ie(!0),{position:[St.x,St.y,St.z],altitudeM:b.getFlightTelemetry().altitudeM,mode:(ke=b.avatarState)==null?void 0:ke.mode,wingsDeployed:!!((Zt=b.avatarState)!=null&&Zt.wingsDeployed)}}};function Js(I,Y,X){const it=X.altitudeM,vt=Number(X.atmoLimit)||1450,_t=it>=vt&&!ht.active;if(rt.lookDx||rt.lookDy||rt.panDx||rt.panDy){const mt=rt.lookDx+rt.panDx,Ft=rt.lookDy+rt.panDy,Gt=_t?-1.32:-1.24,ae=_t?1.32:.68,Ne=!!rt.touchLookActive,ke=Math.max(320,Math.min(window.innerWidth||390,window.innerHeight||844)),Zt=Ne?-mt*(3.2/ke):-mt*.0045,jt=Ne?-Ft*(2.1/ke):-Ft*.0038;if(tt.yaw+=Zt,tt.pitch=$.clamp(tt.pitch+jt,Gt,ae),tt.userLookAdjusted=!0,Ne&&I>5e-4){const Ut=1/Math.max(I,.008);tt.yawVel=$.lerp(tt.yawVel,Zt*Ut,.45),tt.pitchVel=$.lerp(tt.pitchVel,jt*Ut,.45),rt.lastManualLookMs=performance.now()}else tt.yawVel=0,tt.pitchVel=0;rt.lookDx=0,rt.lookDy=0,rt.panDx=0,rt.panDy=0}else if(Math.abs(tt.yawVel)>1e-4||Math.abs(tt.pitchVel)>1e-4){const mt=_t?-1.32:-1.24,Ft=_t?1.32:.68,Gt=Math.exp(-9.5*I);tt.yaw+=tt.yawVel*I,tt.pitch=$.clamp(tt.pitch+tt.pitchVel*I,mt,Ft),tt.yawVel*=Gt,tt.pitchVel*=Gt,Math.abs(tt.yawVel)<1e-4&&(tt.yawVel=0),Math.abs(tt.pitchVel)<1e-4&&(tt.pitchVel=0)}if(c.isMobile&&!rt.touchLookActive&&Math.abs(rt.moveX)>.22&&rt.moveY>-.25&&performance.now()-rt.lastManualLookMs>650&&(tt.yaw-=rt.moveX*.85*I),rt.wheelDelta||rt.pinchDelta){const mt=X.mode==="walk"?3.8:5.5,Ft=_t?90:65;let Gt=tt.dist;rt.wheelDelta&&(Gt+=rt.wheelDelta*.014,rt.wheelDelta=0),rt.pinchDelta&&(Gt*=Math.exp(rt.pinchDelta*.0045),rt.pinchDelta=0),tt.dist=$.clamp(Gt,mt,Ft),tt.userZoomAdjusted=!0,tt.dist<(tt.shoulder?7:14)&&(tt.cinematicFov=null)}if(!tt.userZoomAdjusted){const mt=X.mode==="walk"?6.2:it<350?8.5:10.5;tt.dist=$.lerp(tt.dist,mt,1-Math.exp(-4*I))}if(!tt.userLookAdjusted&&it<350){const mt=xe(X.mode,it);tt.pitch=$.lerp(tt.pitch,mt,1-Math.exp(-2.8*I))}const st=1-$.smoothstep(it,vt,vt*1.38);if(st>.005&&X.localUp){const mt=st*(1-Math.exp(-9*I));Vt.copy(tt.up).lerp(X.localUp,mt).normalize(),oe.setFromUnitVectors(tt.up,Vt),tt.basisQuat.premultiply(oe).normalize(),zt.locked&&zt.quaternion.premultiply(oe).normalize(),tt.up.copy(Vt)}!_t&&tt.pitch>.68&&(tt.pitch=$.lerp(tt.pitch,.68,1-Math.exp(-6*I)));const ft=b.group.position,pt=1-Math.exp(-16*I);tt.smoothTarget.lerp(ft,pt),Ue.set(tt.pitch,tt.yaw,0,"YXZ"),oe.setFromEuler(Ue),Oe.copy(tt.basisQuat).multiply(oe);const gt=Vt.set(0,0,1).applyQuaternion(Oe).normalize(),St=tt.dist>22?1.85+Math.min(4.2,(tt.dist-22)*.16):X.mode==="walk"?1.42:1.32;ro(St),tt.desiredPos.copy(tt.lookTarget).addScaledVector(gt,tt.dist),Ke(tt.desiredPos,tt.lookTarget,gt,tt.dist,it),m.position.lerp(tt.desiredPos,1-Math.exp(-20*I)),(ht.active||X.pulseActive||X.boostActive&&X.speedMs>30)&&(tt.cinematicFov=null);let yt=tt.cinematicFov??65;if(ht.active?yt=88:X.pulseActive?yt=84:X.boostActive&&X.speedMs>25?yt=76:tt.cinematicFov===null&&(X.mode==="walk"||it<350?yt=65:(X.mode==="surf"||X.mode==="space")&&(yt=68)),m.aspect<.92){const mt=$.degToRad(yt*.5),Ft=2*Math.atan(Math.tan(mt)/Math.max(m.aspect,.46)),Gt=$.radToDeg(Ft);yt=$.clamp($.lerp(yt,Gt,.58),yt,94)}tt.fov=$.lerp(tt.fov,yt,1-Math.exp(-5.5*I)),Math.abs(m.fov-tt.fov)>.02&&(m.fov=tt.fov,m.updateProjectionMatrix());const Mt=(X.reEntryIntensity||0)*.095+(ht.active?.085:Math.max(0,(X.speedEffectNorm||0)-.35)*.055);if(Mt>.002){const mt=Kt.set(1,0,0).applyQuaternion(Oe),Ft=re.set(0,1,0).applyQuaternion(Oe),Gt=Math.sin(Y*43)*Math.cos(Y*19)*Mt,ae=Math.cos(Y*37)*Math.sin(Y*23)*Mt;m.position.addScaledVector(mt,Gt),m.position.addScaledVector(Ft,ae)}m.up.copy(tt.up),m.lookAt(tt.lookTarget)}let Bo=performance.now(),Go=0,Tr=!0;function zr(I){var yt,Mt,mt,Ft,Gt,ae,Ne,ke,Zt,jt,Ut,ne,Re;if(requestAnimationFrame(zr),bt||Lt){Bo=I;return}if(_){const qt=$.clamp((I-Bo)*.001,0,.05);Bo=I;const So=ct.isActive(),Fo=(Q==null?void 0:Q.isOpen())||H||ct.isAlbumOpen()||me.isDrawerOpen()||(et==null?void 0:et.isSessionActive());de==null||de.sync({overlayBlocked:!!(Fo||So),uiHidden:!!((yt=J.root)!=null&&yt.classList.contains("ui-hidden")),wingsDeployed:b.avatarState.wingsDeployed,timeStopped:!0,audioMuted:!!((Mt=g.getState())!=null&&Mt.muted),albumCount:Number((ct==null?void 0:ct.albumCount)||0),swordLevel:Number(((mt=W.rank)==null?void 0:mt.level)||1)});const Ra=!So&&!Fo;if(Ra!==_.controls.enabled&&(_.controls.enabled=Ra,_.redraw=!0),_.controls.enabled&&_.controls.update(),!Fo&&_.movement.update(qt,rt,m,Ce)&&(So&&ct.syncHeroYaw(),_.redraw=!0),So&&!Fo?(ct.update(qt,rt),b._updateSharedVisuals(qt,Go),_.redraw=!0):_.wingsChanging&&(_.wingsChanging=b.updateWingVisuals(qt,Go),_.redraw=!0),_.redraw){_.redraw=!1;const ea=x.getShaderTimeSec();Rr(0,ea),w.update(0,m.position,Pt,ea,m,me.state),y.render(h,m,ea)}return}const Y=Math.max(0,(I-Bo)*.001),X=$.clamp(Y,.001,.05);Bo=I,Go+=X,me.updateFps(Y);const it=x.getSimTime();k=it;const vt=(it%3600+3600)%3600;if(ht.active)if(ht.elapsed+=X,ht.elapsed<ht.crossoverAt){const qt=ht.elapsed/ht.crossoverAt;ht.effect=Math.pow($.clamp(qt,0,1),1.25)}else if(ht.swapped||(ht.swapped=!0,Ae(ht.nextSeed),b.setMode("warp"),g.playWarpArrive()),ht.elapsed>=ht.duration)ht.active=!1,ht.effect=0,b.setMode("space");else{const qt=(ht.elapsed-ht.crossoverAt)/(ht.duration-ht.crossoverAt);ht.effect=Math.max(0,1-Math.pow($.clamp(qt,0,1),.85))}else ht.effect=0;if(ct.isActive())de==null||de.sync({overlayBlocked:!0,uiHidden:!!((Ft=J.root)!=null&&Ft.classList.contains("ui-hidden"))}),ct.update(X,rt),b.updateSeamlessMovement(X,Go,{keys:{}},m,Ce,!1);else if(Q!=null&&Q.isOpen()){de==null||de.sync({overlayBlocked:!0,uiHidden:!!((Gt=J.root)!=null&&Gt.classList.contains("ui-hidden"))}),!rt.draggingLeft&&!rt.draggingRight&&(tt.yaw+=X*.032),b.updateSeamlessMovement(X,Go,{keys:{}},m,Ce,!1);const qt=b.getFlightTelemetry();Js(X,Go,qt)}else{if(b.setPulseApproachScale(U.getNearestApproachScale(b.group.position)),b.updateSeamlessMovement(X,Go,rt,zt.locked?zt:m,Ce,ht.active),!ht.active){const no=U.checkHandoff(b.group.position);no&&(b.shiftCoordinateOrigin(no.shift),m.position.sub(no.shift),tt.smoothTarget.sub(no.shift),tt.lookTarget.sub(no.shift),q=null,j=null,Nt(no.body.spec,!0),g.playPlanetArrival(),i(`已进入「${no.body.spec.nameZh}」引力圈 · ${no.body.spec.biomeNameZh}`))}const qt=b.getFlightTelemetry();Js(X,Go,qt),Ie(!1);const So=j||at,Fo=Number(qt.atmoLimit)||1450,ea=qt.altitudeM>Fo*.75?So?"lock":"dive":"climb";de==null||de.sync({overlayBlocked:!!(Q!=null&&Q.isOpen()||ht.active||H||ct.isActive()||ct.isAlbumOpen()||me.isDrawerOpen()||et!=null&&et.isSessionActive()),uiHidden:!!((ae=J.root)!=null&&ae.classList.contains("ui-hidden")),inSpace:qt.altitudeM>(Number(qt.pulseMinAlt)||1150),pulseActive:qt.pulseActive,pulseReady:qt.altitudeM>(Number(qt.pulseMinAlt)||1150),surfMode:(Ne=b.avatarState)==null?void 0:Ne.mode,wingsDeployed:(ke=b.avatarState)==null?void 0:ke.wingsDeployed,hasDestruction:!!(W.hits||L.fx),timeStopped:!!_,audioMuted:!!((Zt=g.getState())!=null&&Zt.muted),albumCount:Number((ct==null?void 0:ct.albumCount)||0),swordLevel:Number(((jt=W.rank)==null?void 0:jt.level)||1),swordCharging:!!W.action,contextMode:ea,targetLocked:!!(So||q||K)});const Va=Number(qt.atmoLimit)||1450,ha=!!(W.action||L.fx&&L.age<6);if((Ut=J.contextPill)==null||Ut.classList.toggle("hidden",ha),ha)(ne=J.orbitReticle)==null||ne.classList.add("hidden");else if(qt.altitudeM>Va*.75&&!ht.active&&!H&&!ct.isAlbumOpen()&&!q&&!j&&I-wt>120){wt=I,Wt.setFromCamera(Vt.set(0,0,0),m);const no=w.raycastPlanet(Wt);if(no)K=no.point,at=null,Ot(B,window.innerWidth*.5,window.innerHeight*.44,no.distance??null,!0);else{K=null;const Wo=U.raycastDistantBodies(Wt,.052);if(Wo){if(at=Wo.body,Kt.copy(Wo.body.scenePos).project(m),Kt.z<1){const ys=(Kt.x*.5+.5)*window.innerWidth,jn=(-Kt.y*.5+.5)*window.innerHeight;Ot(Wo.body.spec,ys,jn,Wo.distanceM,!1)}}else at=null,(Re=J.orbitReticle)==null||Re.classList.add("hidden"),g.resetTargetLock()}}else qt.altitudeM<=Va*.75&&(K=null,at=null)}const _t=b.getFlightTelemetry();g.update(X,_t,ht);const st=ht.active?1:_t.speedEffectNorm||0,ft=ht.active?1:_t.pulseEffectNorm||0,pt=Number(_t.atmoLimit)||1450,gt=$.smoothstep(_t.altitudeM||0,pt*.65,pt*1.45),St={speedEffect:ct.isActive()?0:st,pulseEffect:ct.isActive()?0:ft,warpEffect:ct.isActive()?0:ht.effect};ct.isActive()||(St.bloomStrength=$.lerp(.22,.34,gt)),y.setPostParams(St),Rr(X,vt),!ct.isActive()&&!(Q!=null&&Q.isOpen())?W.update(X):(W.action||W.sword.wave.visible)&&W.cancelAction(),w.update(X,m.position,Pt,vt,m,me.state),L.update(X,vt,W),y.render(h,m,vt),Tr&&(Tr=!1,n(100,"星域已就绪"),requestAnimationFrame(()=>e.classList.add("fade-out")),setTimeout(()=>{e.classList.add("hidden"),g.startBackgroundPreload()},600))}function Rr(I,Y){var st,ft,pt;x.getSunDirection(B,Pt);const X=C.getEclipseFactor(Pt,m.position),it=x.getHazeMultiplier(),vt=y.updateEnvironment(I,m,Pt,it,X,p,f,h);v.update(m,b.group.position,Pt,B,ct.isActive()),M.update(Y,Pt,vt.starFade,m.position);const _t=((st=B==null?void 0:B.starConfig)==null?void 0:st.sunColor)??((ft=B==null?void 0:B.palette)==null?void 0:ft.sunColor)??16774370;U.update(I,Y,Pt,_t,m.position),ve.set(((pt=B==null?void 0:B.palette)==null?void 0:pt.skyHorizon)??7252688),C.update(Y,Pt,ve,it,m.position),C.getRingOccluderData(be,ee),w.setRingOccluder(be,ee),y.setRingOccluder(be,ee),le.sunColor=p.color,le.sunIntensity=p.intensity,le.skyColor=f.color,le.groundColor=f.groundColor,le.hemiIntensity=f.intensity,P.update(Y,Pt,f.color,it,le)}const tn=l.get("debugAlt"),S0=l.get("debugPanel"),C0=l.get("skipTitle");if(tn!==null&&tn!==""&&Number.isFinite(Number(tn))){const I=Math.max(0,Number(tn)),Y=l.get("debugMode")||(I>(((Xr=B==null?void 0:B.atmosphere)==null?void 0:Xr.height)||1400)?"space":"surf"),X=l.get("debugPitch"),it=X!==null&&X!==""&&Number.isFinite(Number(X))?Number(X):null;if(window.__COSMOS_DEBUG__.teleportToGroundVista(I,Y),it!==null){tt.pitch=$.clamp(it,-1.2,.9),tt.userLookAdjusted=!0;const vt=b.getFlightTelemetry();Js(.016,0,vt)}}else T?(ce("orbit_globe"),i("破星预览 · 指向星球按 X · R 复原")):["orbit_globe","surface_mega_vista","surface_mega_closeup","sky_mega_closeup"].includes(A)?ce(A):S0==="1"?et==null||et.enterSession({openDrawer:!0}):C0!=="1"&&(ce("sky_mega_closeup"),tt.yaw+=.16,Js(.016,0,b.getFlightTelemetry()),Q==null||Q.open({canDismiss:!1}));n(94,"正在绘制星域"),await u(),Bo=performance.now(),zr(Bo)}N1().catch(i=>{console.error("Cosmos initialization error:",i),document.getElementById("cosmos-loading").classList.add("failed"),document.getElementById("cosmos-loading-sub").textContent="星域加载失败，请重试",document.getElementById("loading-percent").textContent="";const t=document.getElementById("loading-retry");t.classList.remove("hidden"),t.addEventListener("click",()=>location.reload())});export{Z1 as B,$n as C,Su as E,Y1 as H,j1 as M,Qn as R,H1 as S,V1 as a,Cu as b,q1 as c,qn as d,Xn as e,Ba as r};
