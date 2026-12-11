import{V as B,M as Re,O as Kr,B as it,F as Ue,C as J,a as Rt,W as Vo,H as Eo,U as Mn,S as Ee,A as Be,b as Wn,c as We,D as Ia,R as Xt,d as Sn,N as dr,e as On,f as oi,g as ai,h as Aa,L as yt,i as Vs,j as Fs,k as La,l as hr,m as Jr,P as el,n as tl,o as ol,p as mr,q as pr,r as lt,s as fr,t as ra,u as al,G as Me,v as la,w as ze,x as vo,y as wo,T as Qa,z as Zo,I as Do,E as sl,J as Se,K as Ka,Q as Oa,X as nl,Y as il,Z as vr,_ as rl,$ as ll,a0 as cl,a1 as ul,a2 as dl,a3 as Rs,a4 as hl,a5 as ml,a6 as Q,a7 as oo,a8 as pl,a9 as Zs,aa as $e,ab as fl,ac as ya,ad as vl,ae as gl,af as yl,ag as Yo,ah as bl,ai as xl,aj as gr,ak as yr,al as _l,am as si,an as wl,ao as Ml,ap as Sl,aq as Cl,ar as Tl,as as Pl,at as Al}from"./GLTFLoader-BwhFgCgO.js";function fa(s){const e=String(s??"YG-4092");let t=1779033703,o=3144134277,a=1013904242,i=2773480762;for(let n=0;n<e.length;n++){const r=e.charCodeAt(n);t=o^Math.imul(t^r,597399067),o=a^Math.imul(o^r,2869860233),a=i^Math.imul(a^r,951274213),i=t^Math.imul(i^r,2716044179)}return t=Math.imul(a^t>>>18,597399067),o=Math.imul(i^o>>>22,2869860233),a=Math.imul(t^a>>>17,951274213),i=Math.imul(o^i>>>19,2716044179),t^=o^a^i,o^=t,a^=t,i^=t,[t>>>0,o>>>0,a>>>0,i>>>0]}function Fo(s){const[e,t,o,a]=Array.isArray(s)?s:fa(s);let i=e>>>0,n=t>>>0,r=o>>>0,u=a>>>0;const l=()=>{i|=0,n|=0,r|=0,u|=0;const c=(i+n|0)+u|0;return u=u+1|0,i=n^n>>>9,n=r+(r<<3)|0,r=r<<21|r>>>11,r=r+c|0,(c>>>0)/4294967296};for(let c=0;c<12;c++)l();return l}class kl{constructor(){this.inPhotoMode=!1,this.isPhotoOverride=!1,this.photoFrozenSimTime=this.getRealTimeSec(),this.sunAzimuthOffsetDeg=0,this.sunElevationOverrideDeg=null,this.hazeMultiplier=1}getRealTimeSec(){return Date.now()*.001}enterPhotoMode(){this.inPhotoMode=!0,this.photoFrozenSimTime=this.getRealTimeSec(),this.isPhotoOverride=!0}exitPhotoMode(){this.inPhotoMode=!1,this.isPhotoOverride=!1,this.sunAzimuthOffsetDeg=0,this.sunElevationOverrideDeg=null,this.hazeMultiplier=1}setPhotoOverrides(e={}){if(this.isPhotoOverride||(this.photoFrozenSimTime=this.getRealTimeSec()),this.isPhotoOverride=!0,e.sunAzimuthOffsetDeg!==void 0&&(this.sunAzimuthOffsetDeg=Number(e.sunAzimuthOffsetDeg)||0),e.sunElevationOverrideDeg!==void 0&&(this.sunElevationOverrideDeg=e.sunElevationOverrideDeg===null?null:Number(e.sunElevationOverrideDeg)),e.hazeMultiplier!==void 0){const t=Number(e.hazeMultiplier);this.hazeMultiplier=Number.isFinite(t)?t:1}}resetPhotoCelestialToLive(){this.isPhotoOverride=!1,this.sunAzimuthOffsetDeg=0,this.sunElevationOverrideDeg=null,this.hazeMultiplier=1}getSimTime(){return this.isPhotoOverride?this.photoFrozenSimTime:this.getRealTimeSec()}getShaderTimeSec(){return(this.getSimTime()%3600+3600)%3600}getSunDirection(e,t=new B){const o=this.getSimTime(),a=(e==null?void 0:e.sunBaseAzimuth)??.25,i=(e==null?void 0:e.sunBaseElevation)??.44,n=(e==null?void 0:e.sunCycleSpeed)??.006,r=a+Math.sin(o*n*.35)*.22,u=this.isPhotoOverride?this.sunAzimuthOffsetDeg*Math.PI/180:0,l=r+u;let c;this.isPhotoOverride&&this.sunElevationOverrideDeg!==null&&this.sunElevationOverrideDeg!==void 0&&Number.isFinite(this.sunElevationOverrideDeg)?c=this.sunElevationOverrideDeg*Math.PI/180:(this.isPhotoOverride,c=Math.max(.46,i+Math.sin(o*n*.22+a)*.08));const d=Math.cos(c),h=Math.sin(l)*d,m=Math.sin(c),f=-Math.cos(l)*d;return t.set(h,m,f).normalize()}getHazeMultiplier(){return this.isPhotoOverride?this.hazeMultiplier:1}}const Ns=["orbital_ring","halo_ring","oneill_cluster","stanford_torus","wormhole_stargate","dyson_shell","dyson_swarm","penrose_blackhole","jormungandr_world_serpent","death_lines_void_filaments","dual_vector_foil_plane","four_d_fragment_bubble","precursor_star_roads","cosmic_string_rift"],Is=["liminal_pool_viaduct","ivory_catenary_spire","cliff_monolith_sanctuary","planetary_engine_thruster","blame_abyssal_wall","space_elevator_anchor","ancient_stargate_ruin","crashed_oneill_wreck","imperial_celestial_palace","olympian_pantheon_acropolis","aztec_solar_teocalli","giza_solar_pyramid_complex","babylon_hanging_ziggurat","khmer_angkor_mandala","indian_inverted_stepwell","petra_canyon_sanctuary","persian_muqarnas_dome","gothic_cathedral_citadel","yggdrasil_world_tree","fusang_ten_suns_tree","jianmu_sky_pillar","cosmic_leviathan_fall","dark_bramble_canopy","magnetosphere_aurora_harp"],zl={dyson_cage:"dyson_shell",alderson_disk:"halo_ring",niven_ringworld:"halo_ring",bishop_ring:"orbital_ring",shkadov_thruster:"dyson_swarm",matrioshka_brain:"dyson_shell"},Rl={dreamcore_pool:"liminal_pool_viaduct",white_spire:"ivory_catenary_spire",cliff_city:"cliff_monolith_sanctuary",planetary_engine:"planetary_engine_thruster",intake_silos:"blame_abyssal_wall"};function gs(s){if(!s||s==="none")return null;const e=String(s);return Ns.includes(e)?e:zl[e]||null}function Cn(s){if(!s||s==="none")return null;const e=String(s);return Is.includes(e)?e:Rl[e]||null}const Bl=[{seed:"ORBIT-01",title:"天垣·赤道星环城 × 行星发动机",subtitle:"翠微青山 · 32段退台装甲星环 + 1.1km 穿云行星发动机堡垒",archetypeHint:"orbital_ring"},{seed:"POOL-1001",title:"净水穹廊·梦核无边天池",subtitle:"镜面盐湖 · 920m 碧水焦散天池 + 双层曲面高架廊桥",archetypeHint:"liminal_pool_viaduct"},{seed:"SPIRE-2048",title:"天穹白塔·悬链穿云巨尖",subtitle:"翠微青山 · 4.2km 穿云凹槽白塔 + 2.2km 悬链天索群",archetypeHint:"ivory_catenary_spire"},{seed:"CLIFF-3090",title:"悬崖巨碑·240米绝壁圣域",subtitle:"玄武岩柱林 · 240m 悬崖绝壁 + 920m 悬挑露台与参差巨碑群",archetypeHint:"cliff_monolith_sanctuary"},{seed:"SILO-5050",title:"深渊进气塔·650米悬挑巨壁",subtitle:"硅基巨构表壳 · 6座 650m 粗野主义悬挑进气塔与三层桁架天桥",archetypeHint:"blame_abyssal_wall"},{seed:"YG-4092",title:"瑶光·恒星戴森球壳奇观",subtitle:"翠微青山 · 锁定真太阳的 31km 戴森巨构球壳 + 太空电梯锚塔",archetypeHint:"dyson_shell"},{seed:"HALO-9904",title:"先行者光环·内壁生态环带",subtitle:"沧澜珊瑚浅海 · 24段U型装甲光环 + 内壁海洋云层生态",archetypeHint:"halo_ring"},{seed:"ONEILL-5520",title:"奥尼尔双生生态圆筒",subtitle:"浮空喀斯特 · 反向自转重装生态筒 + 蓝宝石光伏反射镜翼",archetypeHint:"oneill_cluster"},{seed:"STANFORD-618",title:"斯坦福环城枢纽",subtitle:"晶簇冻原 · 16段阶梯环城 + 六向沃伦桁架轮辐与中央星港",archetypeHint:"stanford_torus"},{seed:"STARGATE-999",title:"虫洞星门阵列",subtitle:"黑曜石沙海 · 16段重型加速器环 + 引力透镜爱因斯坦环",archetypeHint:"wormhole_stargate"},{seed:"SWARM-1088",title:"戴森光帆蜂群·恒星阵列",subtitle:"丹霞赤壁峡谷 · 160座蓝宝石/金箔采能帆阵包裹主恒星",archetypeHint:"dyson_swarm"},{seed:"PENROSE-0001",title:"彭罗斯黑洞吸积能环",subtitle:"赤霄火山口 · 史瓦西视界 + 多普勒吸积盘 + 铜石墨散热环",archetypeHint:"penrose_blackhole"},{seed:"ELEVATOR-7318",title:"九霄天梯·6.2公里轨道锚塔",subtitle:"甲烷群岛海 · 940m 环堡港口 + 6.2km 3D桁架金芯太空缆",archetypeHint:"space_elevator_anchor"},{seed:"CITADEL-8808",title:"太古圣环·900米玉金圣城",subtitle:"翠玉云峰 · 900m 鎏金环湖圣殿 + 440m 巨型远古星门",archetypeHint:"ancient_stargate_ruin"},{seed:"WRECK-5510",title:"坠毁殖民筒·1.3公里残骸峡谷",subtitle:"丹霞赤壁峡谷 · 1.3km 倾覆奥尼尔筒体 + 裸露可穿行3D龙骨",archetypeHint:"crashed_oneill_wreck"},{seed:"BLAME-9000",title:"硅基巨构表壳·无尽都市层",subtitle:"硅基巨构表壳 · 战损赤道轨道环 + 650m 进气巨塔峡谷",archetypeHint:"blame_abyssal_wall"},{seed:"PALACE-9999",title:"东方·九霄天阙重檐星宫",subtitle:"白玉云海 · 三层汉白玉须弥座 + 太和重檐大殿 + 浑天星仪",archetypeHint:"imperial_celestial_palace"},{seed:"PANTHEON-404",title:"西方·星穹万神殿卫城穹廊",subtitle:"沧澜珊瑚浅海 · 双环柱廊 + 古典山花门廊 + 420m 肋拱穹顶",archetypeHint:"olympian_pantheon_acropolis"},{seed:"AZTEC-1325",title:"美洲·羽蛇太阳圣坛梯城",subtitle:"翠微青山 · 九重塔鲁德-塔布莱罗金字塔 + 运河水上园田",archetypeHint:"aztec_solar_teocalli"},{seed:"GIZA-2560",title:"埃及·拉神大金字塔方尖圣域",subtitle:"黑曜石沙海 · 裂隙金字塔悬浮琥珀金顶 + 700m 仪仗神道",archetypeHint:"giza_solar_pyramid_complex"},{seed:"BABYLON-777",title:"巴比伦·七彩通天塔空中花园",subtitle:"丹霞赤壁峡谷 · 七重琉璃星占阶梯塔 + 悬空瀑布绿洲平台",archetypeHint:"babylon_hanging_ziggurat"},{seed:"ANGKOR-1150",title:"高棉·吴哥曼陀罗莲花圣山",subtitle:"翠微青山 · 矩形护城圣池 + 三重回廊 + 五座莲苞尖塔群",archetypeHint:"khmer_angkor_mandala"},{seed:"STEPWELL-3500",title:"印度·倒金字塔深渊阶井",subtitle:"丹霞赤壁峡谷 · 300m 地下分形阶井 + 翡翠焦散圣水潭",archetypeHint:"indian_inverted_stepwell"},{seed:"PETRA-312",title:"佩特拉·玫瑰绝壁凿岩圣城",subtitle:"丹霞赤壁峡谷 · 240m 悬崖凿刻古典柱廊立面 + 峡谷广场",archetypeHint:"petra_canyon_sanctuary"},{seed:"ISFAHAN-1611",title:"波斯·蜂巢星穹绿松石巨殿",subtitle:"镜面盐湖 · 绿松石大穹顶 + 3D 穆卡纳斯蜂巢伊万拱门",archetypeHint:"persian_muqarnas_dome"},{seed:"GOTHIC-1163",title:"哥特·星穹飞扶壁尖塔圣城",subtitle:"玄武岩柱林 · 双层飞扶壁中殿 + 玫瑰花窗 + 中世纪城镇屋群",archetypeHint:"gothic_cathedral_citadel"},{seed:"YGGDRASIL-09",title:"北欧·尤克特拉希尔世界树",subtitle:"白玉云海 · 2.6km 穿云神树 + 三眼圣泉 + 树皮悬空栈道",archetypeHint:"yggdrasil_world_tree"},{seed:"FUSANG-10",title:"东方·扶桑十日黄金神木",subtitle:"沧澜珊瑚浅海 · 双生青铜巨桑 + 十日金乌日冕 + 海面牌坊木船",archetypeHint:"fusang_ten_suns_tree"},{seed:"JIANMU-88",title:"山海·建木通天无影神柱",subtitle:"白玉云海 · 3km 紫檀直干无影树 + 青蛇盘绕冠盖 + 黄华黑实",archetypeHint:"jianmu_sky_pillar"},{seed:"SERPENT-360",title:"尘世巨蟒·耶梦加得环星蛇",subtitle:"晶簇冻原 · 360° 首尾相衔环星巨蟒 + 背脊灯塔残骸对比",archetypeHint:"jormungandr_world_serpent"},{seed:"LEVIATHAN-01",title:"星海·巨鲲太古陨落巨骸",subtitle:"紫宸荧光菌林 · 1.6km 巨兽肋骨穹窿 + 荧光孢子帘 + 科考营地",archetypeHint:"cosmic_leviathan_fall"},{seed:"BRAMBLE-42",title:"深空·黑棘星域幽光藤穹",subtitle:"紫宸荧光菌林 · 多公里扭曲荆棘迷宫 + 透明孢子囊 + 诱光球",archetypeHint:"dark_bramble_canopy"},{seed:"BLACKLINE-05",title:"三体·黑域死线群（灰星真空）",subtitle:"真空死线灰星 · 五根绝对零反光纯黑死线刺破灰暗极地直入深空",archetypeHint:"death_lines_void_filaments"},{seed:"FOIL-2D",title:"三体·二向箔二维化星系画卷",subtitle:"黑曜石沙海 · 零厚度发光梵高星云画卷 + 半坍缩行星剥离粒子流",archetypeHint:"dual_vector_foil_plane"},{seed:"FOURD-4D",title:"三体·四维碎块与透视魔戒",subtitle:"浮空喀斯特 · 虹彩肥皂泡高维多面体 + X光透视内外同观魔戒",archetypeHint:"four_d_fragment_bubble"},{seed:"STARROAD-01",title:"光环·先驱者神经物理星路网",subtitle:"沧澜珊瑚浅海 · 35km 发光编织星路双弧 + 黑洞光环锚点",archetypeHint:"precursor_star_roads"},{seed:"STRING-01",title:"宇宙弦·时空拓扑裂隙",subtitle:"晶簇冻原 · 110km 笔直白紫奇点裂隙 + RGB 色散双像折射带",archetypeHint:"cosmic_string_rift"},{seed:"AURORA-77",title:"极光竖琴·磁暴天穹共鸣阵",subtitle:"晶簇冻原 · 950m 电磁共振环 + 3km 立体极光幕 + 悬浮水银球",archetypeHint:"magnetosphere_aurora_harp"},{seed:"REDGIANT-01",title:"天体·红巨星沸腾巨日末世",subtitle:"赤霄火山口 · 遮天蔽日深红沸腾对流巨日 + 柔光日冕",archetypeHint:"red_giant"},{seed:"NEBULA-WD",title:"天体·白矮星猫眼彩环星云",subtitle:"镜面盐湖 · 炽白矮星核心 + 多层电离彩壳行星状星云",archetypeHint:"white_dwarf_nebula"},{seed:"PULSAR-01",title:"天体·脉冲星磁星双极灯塔",subtitle:"晶簇冻原 · 高速自转中子星 + 140km 相对论蓝紫灯塔光束",archetypeHint:"pulsar_magnetar"},{seed:"VAMPIRE-L1",title:"天体·洛希吸积流吸血鬼双星",subtitle:"玄武岩柱林 · 泪滴供星喷涌 L1 等离子桥注入致密伴星吸积盘",archetypeHint:"roche_vampire_binary"},{seed:"QUASAR-01",title:"天体·类星体白洞相对论喷流",subtitle:"黑曜石沙海 · 炽白青核心 + 金紫暴烈吸积盘 + 160km 极地喷流",archetypeHint:"quasar_whitehole"},{seed:"EYEBALL-01",title:"异星·潮汐锁定晨昏极光眼球星",subtitle:"晶簇冻原 · 昼夜晨昏线环绕金青色极光带",archetypeHint:"eyeball_planet"},{seed:"SHATTER-01",title:"异星·洛希极限碎裂浮岛星",subtitle:"赤霄火山口 · 180+ 熔岩底面碎裂地壳浮岛环绕天际",archetypeHint:"shattered_roche_planet"},{seed:"HOURGLASS-02",title:"异星·沙漏双子等离子桥行星",subtitle:"丹霞赤壁峡谷 · 姐妹伴星近距悬空 + 流动沙暴等离子柱桥",archetypeHint:"hourglass_twins"},{seed:"HOLLOW-BH",title:"异星·碎壳空心黑洞核心星",subtitle:"玄武岩柱林 · 轨道裂谷火山灯笼卫星 + 深层引力核心辉光",archetypeHint:"brittle_blackhole_core"}],is={orbital_ring:"赤道轨道星环城",halo_ring:"先行者生态光环",oneill_cluster:"奥尼尔双生圆筒",stanford_torus:"斯坦福环城枢纽",wormhole_stargate:"虫洞星门阵列",dyson_shell:"恒星戴森球壳",dyson_swarm:"戴森光帆蜂群",penrose_blackhole:"彭罗斯黑洞能环",jormungandr_world_serpent:"尘世巨蟒耶梦加得",death_lines_void_filaments:"黑域死线群",dual_vector_foil_plane:"二向箔二维画卷",four_d_fragment_bubble:"四维碎块与魔戒",precursor_star_roads:"先驱者星路网",cosmic_string_rift:"宇宙弦时空裂隙"},Un={liminal_pool_viaduct:"净水穹廊天池",ivory_catenary_spire:"天穹悬链白塔",cliff_monolith_sanctuary:"绝壁悬崖巨碑群",planetary_engine_thruster:"穿云行星发动机",blame_abyssal_wall:"深渊悬挑进气巨壁",space_elevator_anchor:"太空电梯轨道锚塔",ancient_stargate_ruin:"远古环湖星门圣殿",crashed_oneill_wreck:"坠毁殖民筒巨骸",imperial_celestial_palace:"东方·九霄天阙重檐星宫",olympian_pantheon_acropolis:"西方·星穹万神殿卫城穹廊",aztec_solar_teocalli:"美洲·羽蛇太阳圣坛阿兹特克梯城",giza_solar_pyramid_complex:"埃及·拉神大金字塔方尖圣域",babylon_hanging_ziggurat:"巴比伦·七彩通天塔与空中花园",khmer_angkor_mandala:"高棉·吴哥曼陀罗圣山",indian_inverted_stepwell:"印度·倒金字塔深渊阶井",petra_canyon_sanctuary:"佩特拉·玫瑰绝壁凿岩圣城",persian_muqarnas_dome:"波斯·蜂巢星穹绿松石巨殿",gothic_cathedral_citadel:"哥特·星穹飞扶壁尖塔圣城",yggdrasil_world_tree:"北欧·尤克特拉希尔世界树",fusang_ten_suns_tree:"东方·扶桑十日神木",jianmu_sky_pillar:"山海·建木通天无影神柱",cosmic_leviathan_fall:"星海·巨鲲太古陨落巨骸",dark_bramble_canopy:"深空·黑棘星域幽光藤穹",magnetosphere_aurora_harp:"奇观·磁暴极光共振竖琴"},Bs=[{id:"pristine",labelZh:"完好全盛"},{id:"constructing",labelZh:"未完在建"},{id:"fractured",labelZh:"战损崩解"}],Ja=[{id:"ivory_travertine",labelZh:"梦核纯白微砖",index:0},{id:"monolith_obsidian",labelZh:"极简黑曜冷银",index:1},{id:"aerospace_titanium",labelZh:"硬核星航钛陶",index:2},{id:"sacred_celadon_gold",labelZh:"太古玉魄鎏金",index:3},{id:"imperial_vermilion_jade",labelZh:"东方朱红琉璃鎏金",index:4},{id:"pentelic_marble_bronze",labelZh:"古典白大理石青铜",index:5},{id:"obsidian_jade_limestone",labelZh:"阿兹特克赤砂青玉",index:6},{id:"giza_sandstone_electrum",labelZh:"埃及金砂岩琥珀金",index:7}],es=[{id:"minimal_pure",labelZh:"极简留白"},{id:"balanced",labelZh:"均衡建构"},{id:"tectonic_layered",labelZh:"繁复精密"}],ts=[{id:"catenary_curved",labelZh:"悬链流线曲面"},{id:"angular_folded",labelZh:"粗野折线切面"}],os=[{id:"singular_hero",labelZh:"孤高单一母体"},{id:"staggered_ensemble",labelZh:"参差韵律群落"}],El=["none","mirror_escort_swarm","defense_gimbal_rings","radial_tether_spokes","shepherd_station_fleet","shattered_debris_halo"],Dl=[3,4,5,6,8,10,12,16],Fl=["","一","二","三","四","五","六","七","八","九","十","十二","十六"],Da={verdant_hills:{biomeNameZh:"翠微青山",hasWater:!0,waterLevel:-16,heightScale:52,freq:.0024,ridgeWeight:.42,terraceSteps:0,atmoProfile:"elysia",farPalette:{low:3826732,mid:6063930,high:11889987,peak:14655083},palette:{skyZenith:1925032,skyHorizon:10211560,fogColor:7252688,sunColor:16775920,groundLow:3892777,groundMid:6393403,groundHigh:12742977,groundAccent:14916451,waterColor:1530490,emissiveAccent:3732223}},mirror_salt_flat:{biomeNameZh:"镜面盐湖",hasWater:!0,waterLevel:0,heightScale:36,freq:.0022,ridgeWeight:.35,terraceSteps:0,atmoProfile:"elysia",farPalette:{low:10270921,mid:7573923,high:4545902,peak:14282229},palette:{skyZenith:463398,skyHorizon:3895180,fogColor:2509667,sunColor:16775920,groundLow:12769504,groundMid:9349045,groundHigh:4742766,groundAccent:6485480,waterColor:1722462,emissiveAccent:3732223}},basalt_pillars:{biomeNameZh:"玄武岩柱林",hasWater:!0,waterLevel:-6,heightScale:52,freq:.003,ridgeWeight:.55,terraceSteps:10,atmoProfile:"sahra",farPalette:{low:2961723,mid:5000793,high:7367790,peak:10917256},palette:{skyZenith:921631,skyHorizon:6836809,fogColor:4076083,sunColor:16758635,groundLow:2237483,groundMid:3816775,groundHigh:6052707,groundAccent:16751938,waterColor:1516592,emissiveAccent:16755268}},floating_karst:{biomeNameZh:"浮空喀斯特",hasWater:!0,waterLevel:-8,heightScale:72,freq:.0026,ridgeWeight:.72,terraceSteps:7,atmoProfile:"elysia",farPalette:{low:2900564,mid:4942461,high:8231336,peak:12966630},palette:{skyZenith:726576,skyHorizon:5400990,fogColor:2899046,sunColor:16775920,groundLow:2569541,groundMid:4809075,groundHigh:9020338,groundAccent:10190079,waterColor:1715786,emissiveAccent:11963647}},methane_archipelago:{biomeNameZh:"甲烷群岛海",hasWater:!0,waterLevel:0,heightScale:46,freq:.0024,ridgeWeight:.42,terraceSteps:0,atmoProfile:"vesper",farPalette:{low:2180934,mid:3434848,high:6195834,peak:10470578},palette:{skyZenith:334372,skyHorizon:3112312,fogColor:1855314,sunColor:16774374,groundLow:1980475,groundMid:3037524,groundHigh:6063480,groundAccent:5177289,waterColor:866368,emissiveAccent:3801034}},crystal_tundra:{biomeNameZh:"晶簇冻原",hasWater:!1,waterLevel:-20,heightScale:58,freq:.0027,ridgeWeight:.68,terraceSteps:0,atmoProfile:"nivalis",farPalette:{low:5995673,mid:9416908,high:12769771,peak:15792383},palette:{skyZenith:462116,skyHorizon:5011624,fogColor:2572902,sunColor:16775920,groundLow:7574704,groundMid:10798299,groundHigh:14479615,groundAccent:5891071,waterColor:1785692,emissiveAccent:6091519}},crimson_caldera:{biomeNameZh:"赤霄火山口",hasWater:!1,waterLevel:-24,heightScale:68,freq:.0025,ridgeWeight:.65,terraceSteps:6,atmoProfile:"crimson",farPalette:{low:2496538,mid:5057065,high:7881531,peak:11562584},palette:{skyZenith:1508875,skyHorizon:8006437,fogColor:4658968,sunColor:16749140,groundLow:1905430,groundMid:4006436,groundHigh:7027252,groundAccent:16732454,waterColor:4855308,emissiveAccent:16736809}},obsidian_dunes:{biomeNameZh:"黑曜石沙海",hasWater:!1,waterLevel:-25,heightScale:48,freq:.0021,ridgeWeight:.38,terraceSteps:0,atmoProfile:"sahra",farPalette:{low:2499113,mid:4866629,high:7890263,peak:11901052},palette:{skyZenith:854810,skyHorizon:7559491,fogColor:4009771,sunColor:16765578,groundLow:1512988,groundMid:2960179,groundHigh:5524296,groundAccent:16103778,waterColor:1315868,emissiveAccent:16759378}},sandstone_canyon:{biomeNameZh:"丹霞赤壁峡谷",hasWater:!0,waterLevel:-12,heightScale:62,freq:.0025,ridgeWeight:.62,terraceSteps:9,atmoProfile:"sahra",farPalette:{low:9391154,mid:12544577,high:14258011,peak:15912864},palette:{skyZenith:1451074,skyHorizon:13932138,fogColor:10052936,sunColor:16770232,groundLow:8537132,groundMid:12083769,groundHigh:14256724,groundAccent:16761976,waterColor:1989739,emissiveAccent:16754770}},biolum_mycelium:{biomeNameZh:"紫宸荧光菌林",hasWater:!0,waterLevel:-10,heightScale:46,freq:.0024,ridgeWeight:.44,terraceSteps:4,atmoProfile:"vesper",farPalette:{low:2629189,mid:4534894,high:7294361,peak:11701478},palette:{skyZenith:723492,skyHorizon:4931461,fogColor:2827348,sunColor:15130879,groundLow:2366013,groundMid:4008803,groundHigh:6834316,groundAccent:5439449,waterColor:1387594,emissiveAccent:5177307}},coral_pelagic:{biomeNameZh:"沧澜珊瑚浅海",hasWater:!0,waterLevel:4,heightScale:44,freq:.0026,ridgeWeight:.48,terraceSteps:0,atmoProfile:"elysia",farPalette:{low:14075804,mid:4887658,high:4158813,peak:15260094},palette:{skyZenith:1068428,skyHorizon:8378600,fogColor:5091012,sunColor:16775920,groundLow:14272926,groundMid:4099937,groundHigh:6519400,groundAccent:16743275,waterColor:883340,emissiveAccent:4390896}},jade_cloud_peaks:{biomeNameZh:"白玉云海奇峰",hasWater:!0,waterLevel:-14,heightScale:74,freq:.0027,ridgeWeight:.78,terraceSteps:5,atmoProfile:"nivalis",farPalette:{low:4156260,mid:7249041,high:11192254,peak:15135470},palette:{skyZenith:1259609,skyHorizon:10473942,fogColor:7055024,sunColor:16776693,groundLow:3892831,groundMid:6986126,groundHigh:11586755,groundAccent:7405536,waterColor:1596523,emissiveAccent:6750179}},ringworld_interior:{biomeNameZh:"环形世界内陆",hasWater:!0,waterLevel:-2,heightScale:42,freq:.0023,ridgeWeight:.4,terraceSteps:0,atmoProfile:"elysia",farPalette:{low:2974022,mid:4947283,high:8754290,peak:14279640},palette:{skyZenith:728895,skyHorizon:5940932,fogColor:3829644,sunColor:16775920,groundLow:3038790,groundMid:4947283,groundHigh:9281146,groundAccent:4911832,waterColor:1596536,emissiveAccent:4718566}},blame_megacity_crust:{biomeNameZh:"硅基巨构地壳",hasWater:!1,waterLevel:-30,heightScale:54,freq:.0024,ridgeWeight:.38,terraceSteps:5,atmoProfile:"cyber_obsidian",farPalette:{low:461328,mid:988447,high:1581358,peak:2371648},palette:{skyZenith:263950,skyHorizon:1781058,fogColor:857892,sunColor:16774374,groundLow:527378,groundMid:1054240,groundHigh:1712944,groundAccent:2503492,waterColor:726044,emissiveAccent:2402559}}},ni={elysia:{betaR:[68e-6,185e-6,495e-6],mieBeta:36e-6,absorb:[6e-6,135e-7,7e-7],mieG:.76,cloudColor:16777215},sahra:{betaR:[36e-5,23e-5,115e-6],mieBeta:88e-6,absorb:[95e-7,18e-6,29e-6],mieG:.76,cloudColor:16770764},nivalis:{betaR:[1e-4,31e-5,65e-5],mieBeta:46e-6,absorb:[68e-7,12e-6,17e-6],mieG:.78,cloudColor:15923967},vesper:{betaR:[105e-6,33e-5,51e-5],mieBeta:64e-6,absorb:[85e-7,75e-7,2e-5],mieG:.76,cloudColor:14942199},crimson:{betaR:[46e-5,17e-5,125e-6],mieBeta:98e-6,absorb:[12e-6,27e-6,39e-6],mieG:.79,cloudColor:16766916},cyber_obsidian:{betaR:[16e-6,38e-6,96e-6],mieBeta:85e-7,absorb:[22e-6,18e-6,8e-6],mieG:.76,cloudColor:4083043}},br=new Set(["orbital_ring","halo_ring","stanford_torus","oneill_cluster","wormhole_stargate","jormungandr_world_serpent","four_d_fragment_bubble","precursor_star_roads"]),Tn=new Set(["dyson_shell","dyson_swarm"]),Nl={jormungandr_world_serpent:"organic",death_lines_void_filaments:"anomaly",dual_vector_foil_plane:"anomaly",four_d_fragment_bubble:"anomaly",precursor_star_roads:"anomaly",cosmic_string_rift:"anomaly"},Il={imperial_celestial_palace:"civilization",olympian_pantheon_acropolis:"civilization",aztec_solar_teocalli:"civilization",giza_solar_pyramid_complex:"civilization",babylon_hanging_ziggurat:"civilization",khmer_angkor_mandala:"civilization",indian_inverted_stepwell:"civilization",petra_canyon_sanctuary:"civilization",persian_muqarnas_dome:"civilization",gothic_cathedral_citadel:"civilization",yggdrasil_world_tree:"organic",fusang_ten_suns_tree:"organic",jianmu_sky_pillar:"organic",cosmic_leviathan_fall:"organic",dark_bramble_canopy:"organic",magnetosphere_aurora_harp:"anomaly"},Pn={orbital_ring:32e3,halo_ring:27e3,stanford_torus:17500,oneill_cluster:16e3,wormhole_stargate:18500,jormungandr_world_serpent:3e4,four_d_fragment_bubble:22e3,precursor_star_roads:42e3,dyson_shell:64e3,dyson_swarm:68e3,penrose_blackhole:48e3,death_lines_void_filaments:65e3,dual_vector_foil_plane:48e3,cosmic_string_rift:72e3},An=["verdant_hills","mirror_salt_flat","basalt_pillars","floating_karst","methane_archipelago","crystal_tundra","crimson_caldera","obsidian_dunes","sandstone_canyon","biolum_mycelium","coral_pelagic","jade_cloud_peaks"],ii=["瑶光","天枢","玉衡","开阳","太微","紫薇","勾陈","玄冥","赤霄","扶摇","昆仑","蓬莱","青丘","归墟","重明","太虚","幽都","少司","云梦","沧溟","星河","九霄","羲和","烛龙"],Ll=["I","II","III","IV","V","VI","VII","IX","Alpha","Prime","Zero"],Ls=["YG","TX","KX","ZY","LX","QM","CX","BH","SY","JW"],xr={liminal_pool_viaduct:465,ivory_catenary_spire:475,cliff_monolith_sanctuary:460,space_elevator_anchor:445,planetary_engine_thruster:480,blame_abyssal_wall:470,ancient_stargate_ruin:450,crashed_oneill_wreck:475,imperial_celestial_palace:525,olympian_pantheon_acropolis:515,aztec_solar_teocalli:520,giza_solar_pyramid_complex:540,babylon_hanging_ziggurat:500,khmer_angkor_mandala:520,indian_inverted_stepwell:480,petra_canyon_sanctuary:485,persian_muqarnas_dome:495,gothic_cathedral_citadel:510,yggdrasil_world_tree:520,fusang_ten_suns_tree:505,jianmu_sky_pillar:490,cosmic_leviathan_fall:535,dark_bramble_canopy:515,magnetosphere_aurora_harp:490},_r={cliff_monolith_sanctuary:"cliff_escarpment",petra_canyon_sanctuary:"cliff_escarpment"},io=Ns.map(s=>({id:s,nameZh:is[s]||s,category:Nl[s]||"scifi",orbitClass:br.has(s)?"orbital":"stellar",isSunLocked:Tn.has(s),baseScale:Pn[s]||36e3})),ro=Is.map(s=>({id:s,nameZh:Un[s]||s,category:Il[s]||"scifi",padRadius:xr[s]||480,padMode:_r[s]||"flat_terrace"})),Es=[{id:"standard",labelZh:"标准主序恒星"},{id:"red_giant",labelZh:"红巨星膨胀巨日"},{id:"white_dwarf_nebula",labelZh:"白矮星彩环星云"},{id:"pulsar_magnetar",labelZh:"脉冲星磁星灯塔"},{id:"roche_vampire_binary",labelZh:"洛希吸积双星"},{id:"foil_collapsing_star",labelZh:"二向箔坍缩恒星"},{id:"quasar_whitehole",labelZh:"类星体白洞喷流"}],Ds=[{id:"standard",labelZh:"标准生态/岩质行星"},{id:"eyeball_planet",labelZh:"潮汐锁定眼球星"},{id:"shattered_roche_planet",labelZh:"洛希潮汐碎裂星"},{id:"hourglass_twins",labelZh:"沙漏双生伴星"},{id:"brittle_blackhole_core",labelZh:"空心黑洞碎壳星"},{id:"grey_star_void",labelZh:"死线灰星真空界"}],ri=[...An.map(s=>{var e;return{id:s,nameZh:((e=Da[s])==null?void 0:e.biomeNameZh)||s,worldType:"natural",isVacuum:!1}}),{id:"ringworld_interior",nameZh:Da.ringworld_interior.biomeNameZh,worldType:"ringworld_interior",isVacuum:!1},{id:"blame_megacity_crust",nameZh:Da.blame_megacity_crust.biomeNameZh,worldType:"blame_megacity_crust",isVacuum:!1},{id:"vacuum_crater",nameZh:"真空陨坑星体",worldType:"natural",isVacuum:!0}],wr=[{id:"pelagic_archipelago",labelZh:"群岛深海"},{id:"continental_oceans",labelZh:"大陆海洋"},{id:"inland_lakes",labelZh:"内陆湖泊群"},{id:"arid_oasis",labelZh:"干旱绿洲湖"},{id:"dry",labelZh:"无水荒漠"}],Mr=[{id:"cordillera_belts",labelZh:"褶皱山脉带"},{id:"clustered_massifs",labelZh:"群峰地块"},{id:"alpine_spires",labelZh:"尖峰林立"},{id:"rolling_highlands",labelZh:"丘陵高原"}],li=Bs;function ta(){const s=Ls[Math.floor(Math.random()*Ls.length)],e=1e3+Math.floor(Math.random()*9e3);return`${s}-${e}`}function $t(s,e){return e[Math.floor(s()*e.length)%e.length]}function Gl(s,e){let t=Math.abs(s),o=Math.abs(e);for(;o!==0;){const a=o;o=t%o,t=a}return t}function bo(s,e,t){const o=s>>16&255,a=s>>8&255,i=s&255,n=e>>16&255,r=e>>8&255,u=e&255,l=Math.round(o+(n-o)*t)&255,c=Math.round(a+(r-a)*t)&255,d=Math.round(i+(u-i)*t)&255;return l<<16|c<<8|d}function ys(s,e){let t=0;for(let a=0;a<e.length;a++)t+=e[a][1];let o=s()*t;for(let a=0;a<e.length;a++)if(o-=e[a][1],o<=0)return e[a][0];return e[e.length-1][0]}function Ks(s,e,t,o,a={}){var ae,te,me,le;const i=a.eraState?Bs.find(he=>he.id===a.eraState)||Bs[0]:$t(s,Bs),n=i.id,r=i.labelZh;let u;t==="liminal_pool_viaduct"?u=[["ivory_travertine",.56],["sacred_celadon_gold",.22],["monolith_obsidian",.14],["aerospace_titanium",.08]]:t==="ivory_catenary_spire"?u=[["ivory_travertine",.52],["monolith_obsidian",.22],["sacred_celadon_gold",.16],["aerospace_titanium",.1]]:t==="cliff_monolith_sanctuary"?u=[["ivory_travertine",.42],["monolith_obsidian",.34],["sacred_celadon_gold",.16],["aerospace_titanium",.08]]:t==="ancient_stargate_ruin"?u=[["sacred_celadon_gold",.44],["ivory_travertine",.32],["monolith_obsidian",.18],["aerospace_titanium",.06]]:t==="imperial_celestial_palace"||t==="fusang_ten_suns_tree"?u=[["imperial_vermilion_jade",.72],["sacred_celadon_gold",.2],["ivory_travertine",.08]]:t==="olympian_pantheon_acropolis"||t==="gothic_cathedral_citadel"?u=[["pentelic_marble_bronze",.72],["ivory_travertine",.2],["monolith_obsidian",.08]]:t==="aztec_solar_teocalli"||t==="khmer_angkor_mandala"?u=[["obsidian_jade_limestone",.72],["sacred_celadon_gold",.18],["giza_sandstone_electrum",.1]]:t==="giza_solar_pyramid_complex"||t==="babylon_hanging_ziggurat"||t==="indian_inverted_stepwell"||t==="petra_canyon_sanctuary"||t==="persian_muqarnas_dome"?u=[["giza_sandstone_electrum",.72],["sacred_celadon_gold",.18],["obsidian_jade_limestone",.1]]:t==="blame_abyssal_wall"||t==="wormhole_stargate"||t==="penrose_blackhole"?u=[["monolith_obsidian",.5],["aerospace_titanium",.28],["ivory_travertine",.12],["sacred_celadon_gold",.1]]:u=[["aerospace_titanium",.42],["monolith_obsidian",.26],["ivory_travertine",.18],["sacred_celadon_gold",.14]];const l=a.materialEthos&&((ae=Ja.find(he=>he.id===a.materialEthos))==null?void 0:ae.id)||ys(s,u),c=Ja.find(he=>he.id===l)||Ja[0],d=c.id,h=c.index,m=c.labelZh;let f;t==="liminal_pool_viaduct"||t==="ivory_catenary_spire"||t==="cliff_monolith_sanctuary"?f=[["minimal_pure",.56],["balanced",.3],["tectonic_layered",.14]]:t==="dyson_shell"||t==="orbital_ring"||t==="planetary_engine_thruster"?f=[["minimal_pure",.2],["balanced",.42],["tectonic_layered",.38]]:f=[["minimal_pure",.32],["balanced",.4],["tectonic_layered",.28]];const p=a.complexityPole&&((te=es.find(he=>he.id===a.complexityPole))==null?void 0:te.id)||ys(s,f),v=es.find(he=>he.id===p)||es[1],y=v.id,T=v.labelZh,_=Number((y==="minimal_pure"?.08+s()*.2:y==="balanced"?.4+s()*.24:.72+s()*.26).toFixed(3)),C=t==="liminal_pool_viaduct"||t==="ivory_catenary_spire"||t==="halo_ring"||t==="stanford_torus"?.72:t==="cliff_monolith_sanctuary"||t==="blame_abyssal_wall"||t==="planetary_engine_thruster"?.26:.5,P=a.curvaturePole&&((me=ts.find(he=>he.id===a.curvaturePole))==null?void 0:me.id)||(s()<C?"catenary_curved":"angular_folded"),b=ts.find(he=>he.id===P)||ts[0],g=b.id,x=b.labelZh,w=t==="cliff_monolith_sanctuary"||t==="dyson_swarm"||t==="oneill_cluster"?.78:t==="ivory_catenary_spire"||t==="liminal_pool_viaduct"?.62:.46,S=a.repetitionPole&&((le=os.find(he=>he.id===a.repetitionPole))==null?void 0:le.id)||(s()<w?"staggered_ensemble":"singular_hero"),M=os.find(he=>he.id===S)||os[0],A=M.id,k=M.labelZh,F=a.tierCount??1+Math.floor(s()*5),D=a.symmetry??$t(s,Dl),E=a.knotP??2+Math.floor(s()*6),z=[];for(let he=3;he<=11;he++)he!==E&&Gl(E,he)===1&&z.push(he);const R=a.knotQ??$t(s,z);let L;a.completeness!==void 0?L=a.completeness:n==="pristine"||n==="overdrive"?L=.85+s()*.15:n==="constructing"?L=.42+s()*.34:n==="fractured"?L=.38+s()*.4:L=.6+s()*.34,L=Number(Math.min(1,Math.max(.32,L)).toFixed(3));const G=Number((a.aspectScale??.72+s()*.72).toFixed(3));let W;a.damageRatio!==void 0?W=a.damageRatio:n==="fractured"?W=.4+s()*.36:n==="ancient_dormant"?W=.16+s()*.28:n==="constructing"?W=.08+s()*.22:W=s()*.08,W=Number(Math.min(.8,Math.max(0,W)).toFixed(3));const O=a.addonType??$t(s,El),Z=a.debrisCount??0,I=a.greebleMode??h,N=a.energyWaveform??(n==="overdrive"?2:n==="fractured"?3:Math.floor(s()*4)),H=t==="wormhole_stargate"||t==="planetary_engine_thruster"||t==="penrose_blackhole";let U;a.beamIntensity!==void 0?U=a.beamIntensity:d==="ivory_travertine"&&y==="minimal_pure"?U=0:n==="overdrive"?U=.9+s()*.45:H?U=.65+s()*.55:n==="ancient_dormant"?U=s()*.2:U=.15+s()*.45,U=Number(Math.min(1.5,Math.max(0,U)).toFixed(3));const q=[14541544,2765630,6056054,10135966,3685960,13218951],$=[9492735,16765578,7792856,15267071,16751454,12113151],X=bo($t(s,q),o.groundHigh,.18),ee=bo(o.emissiveAccent,$t(s,$),.55);let V;return n==="constructing"||L<.62?V=`${Math.round(L*100)}%骨架`:y==="minimal_pure"?V=A==="staggered_ensemble"?"极简群落":"极简纯构":g==="catenary_curved"?V="流线悬构":g==="angular_folded"?V="折线切构":V=`${Fl[F]||String(F)}重`,{seedInt:e,eraState:n,eraLabelZh:r,subMorphLabelZh:V,materialEthos:d,materialEthosIndex:h,materialEthosLabelZh:m,complexityPole:y,complexityLabelZh:T,complexity:_,curvaturePole:g,curvatureLabelZh:x,repetitionPole:A,repetitionLabelZh:k,tierCount:F,symmetry:D,knotP:E,knotQ:R,completeness:L,aspectScale:G,damageRatio:W,debrisCount:Z,greebleMode:I,energyWaveform:N,beamIntensity:U,addonType:O,secondaryColor:X,accentGlowColor:ee}}function Js(s,e){return`${e.eraLabelZh}·${e.subMorphLabelZh}${s}`}const kn={"ORBIT-01":{nameZh:"天垣·I",worldType:"natural",biome:"verdant_hills",skyMegaType:"orbital_ring",surfaceMegaType:"planetary_engine_thruster",sunBaseAzimuth:-.62,sunBaseElevation:.56,skyMegaAzDeg:0,skyMegaElDeg:26,isBinary:!1,skyVariant:{eraState:"constructing",materialEthos:"aerospace_titanium",complexityPole:"tectonic_layered",completeness:.72,symmetry:6},surfVariant:{eraState:"pristine",materialEthos:"aerospace_titanium",complexityPole:"tectonic_layered"}},"POOL-1001":{nameZh:"沧溟·净池",worldType:"natural",biome:"mirror_salt_flat",skyMegaType:"orbital_ring",surfaceMegaType:"liminal_pool_viaduct",sunBaseAzimuth:-.45,sunBaseElevation:.64,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"ivory_travertine",complexityPole:"minimal_pure",curvaturePole:"catenary_curved"}},"SPIRE-2048":{nameZh:"天枢·白塔",worldType:"natural",biome:"verdant_hills",skyMegaType:"halo_ring",surfaceMegaType:"ivory_catenary_spire",sunBaseAzimuth:-.52,sunBaseElevation:.58,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"ivory_travertine",complexityPole:"minimal_pure",curvaturePole:"catenary_curved"}},"CLIFF-3090":{nameZh:"玄冥·绝壁",worldType:"natural",biome:"basalt_pillars",skyMegaType:"orbital_ring",surfaceMegaType:"cliff_monolith_sanctuary",sunBaseAzimuth:-.58,sunBaseElevation:.54,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"monolith_obsidian",complexityPole:"balanced",curvaturePole:"angular_folded"}},"SILO-5050":{nameZh:"归墟·进气塔",worldType:"blame_megacity_crust",biome:"blame_megacity_crust",skyMegaType:"orbital_ring",surfaceMegaType:"blame_abyssal_wall",sunBaseAzimuth:-.6,sunBaseElevation:.52,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"monolith_obsidian",complexityPole:"tectonic_layered",curvaturePole:"angular_folded"}},"YG-4092":{nameZh:"瑶光·Prime",worldType:"natural",biome:"verdant_hills",skyMegaType:"dyson_shell",surfaceMegaType:"space_elevator_anchor",sunBaseAzimuth:-.48,sunBaseElevation:.56,isBinary:!1,skyVariant:{eraState:"constructing",materialEthos:"aerospace_titanium"},surfVariant:{eraState:"pristine",materialEthos:"aerospace_titanium"}},"HALO-9904":{nameZh:"沧澜·光环",worldType:"natural",biome:"coral_pelagic",skyMegaType:"halo_ring",surfaceMegaType:"ancient_stargate_ruin",sunBaseAzimuth:-.5,sunBaseElevation:.6,isBinary:!1,skyVariant:{eraState:"constructing",materialEthos:"aerospace_titanium"},surfVariant:{eraState:"pristine",materialEthos:"sacred_celadon_gold"}},"ONEILL-5520":{nameZh:"扶摇·双筒",worldType:"natural",biome:"floating_karst",skyMegaType:"oneill_cluster",surfaceMegaType:"ivory_catenary_spire",sunBaseAzimuth:-.56,sunBaseElevation:.58,isBinary:!1,skyVariant:{eraState:"pristine",materialEthos:"aerospace_titanium"}},"STANFORD-618":{nameZh:"玉衡·环城",worldType:"natural",biome:"crystal_tundra",skyMegaType:"stanford_torus",surfaceMegaType:"space_elevator_anchor",sunBaseAzimuth:-.55,sunBaseElevation:.55,isBinary:!1,skyVariant:{eraState:"pristine",materialEthos:"ivory_travertine"}},"STARGATE-999":{nameZh:"幽都·星门",worldType:"natural",biome:"obsidian_dunes",skyMegaType:"wormhole_stargate",surfaceMegaType:"ancient_stargate_ruin",sunBaseAzimuth:-.64,sunBaseElevation:.52,isBinary:!1,skyVariant:{eraState:"pristine",materialEthos:"monolith_obsidian"}},"SWARM-1088":{nameZh:"羲和·光帆",worldType:"natural",biome:"sandstone_canyon",skyMegaType:"dyson_swarm",surfaceMegaType:"planetary_engine_thruster",sunBaseAzimuth:-.5,sunBaseElevation:.54,isBinary:!1,skyVariant:{eraState:"pristine",materialEthos:"aerospace_titanium"}},"PENROSE-0001":{nameZh:"烛龙·视界",worldType:"natural",biome:"crimson_caldera",skyMegaType:"penrose_blackhole",surfaceMegaType:"blame_abyssal_wall",sunBaseAzimuth:-.6,sunBaseElevation:.5,isBinary:!1,skyVariant:{eraState:"pristine",materialEthos:"monolith_obsidian"}},"ELEVATOR-7318":{nameZh:"九霄·天梯",worldType:"natural",biome:"methane_archipelago",skyMegaType:"orbital_ring",surfaceMegaType:"space_elevator_anchor",sunBaseAzimuth:-.46,sunBaseElevation:.6,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"aerospace_titanium"}},"CITADEL-8808":{nameZh:"昆仑·圣城",worldType:"natural",biome:"jade_cloud_peaks",skyMegaType:"halo_ring",surfaceMegaType:"ancient_stargate_ruin",sunBaseAzimuth:-.52,sunBaseElevation:.62,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"sacred_celadon_gold"}},"WRECK-5510":{nameZh:"赤壁·巨骸",worldType:"natural",biome:"sandstone_canyon",skyMegaType:"orbital_ring",surfaceMegaType:"crashed_oneill_wreck",sunBaseAzimuth:-.66,sunBaseElevation:.52,isBinary:!1,skyVariant:{eraState:"fractured",materialEthos:"aerospace_titanium"},surfVariant:{eraState:"fractured",materialEthos:"aerospace_titanium"}},"BLAME-9000":{nameZh:"太虚·硅城",worldType:"blame_megacity_crust",biome:"blame_megacity_crust",skyMegaType:"orbital_ring",surfaceMegaType:"blame_abyssal_wall",sunBaseAzimuth:-.64,sunBaseElevation:.48,isBinary:!1,skyVariant:{eraState:"fractured",materialEthos:"monolith_obsidian"},surfVariant:{eraState:"pristine",materialEthos:"monolith_obsidian"}},"PALACE-9999":{nameZh:"紫微·九霄星宫",worldType:"natural",biome:"jade_cloud_peaks",skyMegaType:"halo_ring",surfaceMegaType:"imperial_celestial_palace",sunBaseAzimuth:-.5,sunBaseElevation:.56,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"imperial_vermilion_jade",complexityPole:"tectonic_layered"}},"PANTHEON-404":{nameZh:"泰阿·万神卫城",worldType:"natural",biome:"coral_pelagic",skyMegaType:"orbital_ring",surfaceMegaType:"olympian_pantheon_acropolis",sunBaseAzimuth:-.46,sunBaseElevation:.6,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"pentelic_marble_bronze",complexityPole:"balanced"}},"AZTEC-1325":{nameZh:"羽蛇·太阳圣城",worldType:"natural",biome:"verdant_hills",skyMegaType:"orbital_ring",surfaceMegaType:"aztec_solar_teocalli",sunBaseAzimuth:-.54,sunBaseElevation:.58,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"obsidian_jade_limestone",complexityPole:"tectonic_layered"}},"GIZA-2560":{nameZh:"拉神·金字塔域",worldType:"natural",biome:"obsidian_dunes",skyMegaType:"orbital_ring",surfaceMegaType:"giza_solar_pyramid_complex",sunBaseAzimuth:-.56,sunBaseElevation:.52,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"giza_sandstone_electrum",complexityPole:"balanced"}},"BABYLON-777":{nameZh:"巴比伦·空中悬园",worldType:"natural",biome:"sandstone_canyon",skyMegaType:"halo_ring",surfaceMegaType:"babylon_hanging_ziggurat",sunBaseAzimuth:-.48,sunBaseElevation:.54,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"giza_sandstone_electrum",complexityPole:"tectonic_layered"}},"ANGKOR-1150":{nameZh:"吴哥·曼陀罗山",worldType:"natural",biome:"verdant_hills",skyMegaType:null,surfaceMegaType:"khmer_angkor_mandala",sunBaseAzimuth:-.44,sunBaseElevation:.58,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"obsidian_jade_limestone",complexityPole:"tectonic_layered"}},"STEPWELL-3500":{nameZh:"月亮·倒锥阶井",worldType:"natural",biome:"sandstone_canyon",skyMegaType:null,surfaceMegaType:"indian_inverted_stepwell",sunBaseAzimuth:-.42,sunBaseElevation:.68,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"giza_sandstone_electrum",complexityPole:"tectonic_layered"}},"PETRA-312":{nameZh:"佩特拉·玫瑰绝壁",worldType:"natural",biome:"sandstone_canyon",skyMegaType:null,surfaceMegaType:"petra_canyon_sanctuary",sunBaseAzimuth:-.58,sunBaseElevation:.56,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"giza_sandstone_electrum",complexityPole:"balanced"}},"ISFAHAN-1611":{nameZh:"伊斯法罕·松石星穹",worldType:"natural",biome:"mirror_salt_flat",skyMegaType:null,surfaceMegaType:"persian_muqarnas_dome",sunBaseAzimuth:-.46,sunBaseElevation:.6,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"sacred_celadon_gold",complexityPole:"tectonic_layered"}},"GOTHIC-1163":{nameZh:"圣穹·飞扶壁城",worldType:"natural",biome:"basalt_pillars",skyMegaType:null,surfaceMegaType:"gothic_cathedral_citadel",sunBaseAzimuth:-.56,sunBaseElevation:.5,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"pentelic_marble_bronze",complexityPole:"tectonic_layered"}},"YGGDRASIL-09":{nameZh:"世界树·九界圣株",worldType:"natural",biome:"jade_cloud_peaks",skyMegaType:null,surfaceMegaType:"yggdrasil_world_tree",sunBaseAzimuth:-.52,sunBaseElevation:.54,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"sacred_celadon_gold"}},"FUSANG-10":{nameZh:"扶桑·十日汤谷",worldType:"natural",biome:"coral_pelagic",skyMegaType:null,surfaceMegaType:"fusang_ten_suns_tree",sunBaseAzimuth:-.48,sunBaseElevation:.52,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"imperial_vermilion_jade"}},"JIANMU-88":{nameZh:"建木·都广无影",worldType:"natural",biome:"jade_cloud_peaks",skyMegaType:null,surfaceMegaType:"jianmu_sky_pillar",sunBaseAzimuth:-.32,sunBaseElevation:.72,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"sacred_celadon_gold"}},"SERPENT-360":{nameZh:"尘世·环星巨蟒",worldType:"natural",biome:"crystal_tundra",skyMegaType:"jormungandr_world_serpent",surfaceMegaType:"yggdrasil_world_tree",sunBaseAzimuth:-.54,sunBaseElevation:.52,isBinary:!1,forceNoRing:!0},"LEVIATHAN-01":{nameZh:"归墟·巨鲲陨骨",worldType:"natural",biome:"biolum_mycelium",skyMegaType:null,surfaceMegaType:"cosmic_leviathan_fall",sunBaseAzimuth:-.6,sunBaseElevation:.46,isBinary:!1,surfVariant:{eraState:"fractured",materialEthos:"monolith_obsidian"}},"BRAMBLE-42":{nameZh:"黑棘·幽光藤穹",worldType:"natural",biome:"biolum_mycelium",skyMegaType:null,surfaceMegaType:"dark_bramble_canopy",sunBaseAzimuth:-.56,sunBaseElevation:.42,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"monolith_obsidian"}},"BLACKLINE-05":{nameZh:"黑域·五根死线",worldType:"natural",biome:"crystal_tundra",isVacuum:!0,exoticStarType:"standard",exoticWorldType:"grey_star_void",skyMegaType:"death_lines_void_filaments",surfaceMegaType:null,forceNoRing:!0,sunBaseAzimuth:-.45,sunBaseElevation:.62,isBinary:!1},"FOIL-2D":{nameZh:"歌者·二向箔画卷",worldType:"natural",biome:"obsidian_dunes",exoticStarType:"foil_collapsing_star",exoticWorldType:"standard",skyMegaType:"dual_vector_foil_plane",surfaceMegaType:null,sunBaseAzimuth:-.48,sunBaseElevation:.52,isBinary:!1},"FOURD-4D":{nameZh:"四维·碎块魔戒",worldType:"natural",biome:"floating_karst",skyMegaType:"four_d_fragment_bubble",surfaceMegaType:null,sunBaseAzimuth:-.52,sunBaseElevation:.54,isBinary:!1},"STARROAD-01":{nameZh:"先行者·星路长弧",worldType:"natural",biome:"coral_pelagic",skyMegaType:"precursor_star_roads",surfaceMegaType:"ancient_stargate_ruin",sunBaseAzimuth:-.46,sunBaseElevation:.54,isBinary:!1},"STRING-01":{nameZh:"奇点·宇宙弦裂隙",worldType:"natural",biome:"crystal_tundra",skyMegaType:"cosmic_string_rift",surfaceMegaType:null,sunBaseAzimuth:-.58,sunBaseElevation:.52,isBinary:!1},"AURORA-77":{nameZh:"极光·磁暴竖琴",worldType:"natural",biome:"crystal_tundra",skyMegaType:null,surfaceMegaType:"magnetosphere_aurora_harp",sunBaseAzimuth:-.66,sunBaseElevation:.16,isBinary:!1,surfVariant:{eraState:"pristine",materialEthos:"aerospace_titanium"}},"REDGIANT-01":{nameZh:"赤霄·红巨星末日",worldType:"natural",biome:"crimson_caldera",exoticStarType:"red_giant",exoticWorldType:"standard",sunColor:16734762,skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.25,sunBaseElevation:.24,isBinary:!1},"NEBULA-WD":{nameZh:"猫眼·白矮星云",worldType:"natural",biome:"mirror_salt_flat",exoticStarType:"white_dwarf_nebula",exoticWorldType:"standard",sunColor:10082559,skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.22,sunBaseElevation:.28,isBinary:!1},"PULSAR-01":{nameZh:"脉冲·磁星灯塔",worldType:"natural",biome:"crystal_tundra",exoticStarType:"pulsar_magnetar",exoticWorldType:"standard",sunColor:8440063,skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.2,sunBaseElevation:.3,isBinary:!1},"VAMPIRE-L1":{nameZh:"洛希·吸积双星",worldType:"natural",biome:"basalt_pillars",exoticStarType:"roche_vampire_binary",exoticWorldType:"standard",sunColor:16751186,skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.24,sunBaseElevation:.26,isBinary:!1},"QUASAR-01":{nameZh:"白洞·类星喷流",worldType:"natural",biome:"obsidian_dunes",exoticStarType:"quasar_whitehole",exoticWorldType:"standard",sunColor:12775679,skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.24,sunBaseElevation:.28,isBinary:!1},"EYEBALL-01":{nameZh:"晨昏·潮汐眼球星",worldType:"natural",biome:"crystal_tundra",exoticStarType:"standard",exoticWorldType:"eyeball_planet",skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.4,sunBaseElevation:.08,isBinary:!1},"SHATTER-01":{nameZh:"洛希·碎裂浮岛星",worldType:"natural",biome:"crimson_caldera",exoticStarType:"standard",exoticWorldType:"shattered_roche_planet",skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.45,sunBaseElevation:.44,isBinary:!1,forceNoRing:!0},"HOURGLASS-02":{nameZh:"沙漏·双子等离子星",worldType:"natural",biome:"sandstone_canyon",exoticStarType:"standard",exoticWorldType:"hourglass_twins",skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.42,sunBaseElevation:.46,isBinary:!1,forceNoRing:!0},"HOLLOW-BH":{nameZh:"空心·黑洞碎壳星",worldType:"natural",biome:"basalt_pillars",exoticStarType:"standard",exoticWorldType:"brittle_blackhole_core",skyMegaType:null,surfaceMegaType:null,sunBaseAzimuth:-.48,sunBaseElevation:.42,isBinary:!1}};function Wl(s){return kn[s]?kn[s]:s.includes("POOL")?{surfaceMegaType:"liminal_pool_viaduct"}:s.includes("SPIRE")?{surfaceMegaType:"ivory_catenary_spire"}:s.includes("CLIFF")?{surfaceMegaType:"cliff_monolith_sanctuary"}:s.includes("SILO")||s.includes("BLAME")?{surfaceMegaType:"blame_abyssal_wall"}:s.includes("PALACE")?{surfaceMegaType:"imperial_celestial_palace"}:s.includes("PANTHEON")?{surfaceMegaType:"olympian_pantheon_acropolis"}:s.includes("AZTEC")?{surfaceMegaType:"aztec_solar_teocalli"}:s.includes("GIZA")?{surfaceMegaType:"giza_solar_pyramid_complex"}:s.includes("BABYLON")?{surfaceMegaType:"babylon_hanging_ziggurat"}:s.includes("ANGKOR")?{surfaceMegaType:"khmer_angkor_mandala"}:s.includes("STEPWELL")?{surfaceMegaType:"indian_inverted_stepwell"}:s.includes("PETRA")?{surfaceMegaType:"petra_canyon_sanctuary"}:s.includes("ISFAHAN")||s.includes("PERSIAN")?{surfaceMegaType:"persian_muqarnas_dome"}:s.includes("GOTHIC")?{surfaceMegaType:"gothic_cathedral_citadel"}:s.includes("YGGDRASIL")?{surfaceMegaType:"yggdrasil_world_tree"}:s.includes("FUSANG")?{surfaceMegaType:"fusang_ten_suns_tree"}:s.includes("JIANMU")?{surfaceMegaType:"jianmu_sky_pillar"}:s.includes("LEVIATHAN")?{surfaceMegaType:"cosmic_leviathan_fall"}:s.includes("BRAMBLE")?{surfaceMegaType:"dark_bramble_canopy"}:s.includes("AURORA")?{surfaceMegaType:"magnetosphere_aurora_harp"}:s.includes("DYSON")?{skyMegaType:"dyson_shell"}:s.includes("SWARM")?{skyMegaType:"dyson_swarm"}:s.includes("HALO")?{skyMegaType:"halo_ring"}:s.includes("ONEILL")?{skyMegaType:"oneill_cluster"}:s.includes("PENROSE")?{skyMegaType:"penrose_blackhole"}:s.includes("SERPENT")||s.includes("JORMUNGANDR")?{skyMegaType:"jormungandr_world_serpent"}:s.includes("BLACKLINE")||s.includes("DEATHLINE")?{skyMegaType:"death_lines_void_filaments",exoticWorldType:"grey_star_void",isVacuum:!0,surfaceMegaType:null}:s.includes("FOIL")?{skyMegaType:"dual_vector_foil_plane",exoticStarType:"foil_collapsing_star"}:s.includes("FOURD")?{skyMegaType:"four_d_fragment_bubble"}:s.includes("STARROAD")?{skyMegaType:"precursor_star_roads"}:s.includes("STRING")?{skyMegaType:"cosmic_string_rift"}:s.includes("REDGIANT")?{exoticStarType:"red_giant",sunColor:16734762}:s.includes("NEBULA")?{exoticStarType:"white_dwarf_nebula",sunColor:10082559}:s.includes("PULSAR")?{exoticStarType:"pulsar_magnetar",sunColor:8440063}:s.includes("VAMPIRE")?{exoticStarType:"roche_vampire_binary",sunColor:16751186}:s.includes("QUASAR")?{exoticStarType:"quasar_whitehole",sunColor:12775679}:s.includes("EYEBALL")?{exoticWorldType:"eyeball_planet"}:s.includes("SHATTER")?{exoticWorldType:"shattered_roche_planet"}:s.includes("HOURGLASS")?{exoticWorldType:"hourglass_twins"}:s.includes("HOLLOW")?{exoticWorldType:"brittle_blackhole_core"}:null}function ci(s,e,t,o,a,i=!1,n=4200){const r=br.has(s),u=r?"orbital":"stellar",l=Math.max(1600,Number(n)||4200);let c;if(r)if((s==="orbital_ring"||s==="jormungandr_world_serpent")&&!i)c=0;else{const p=Math.max(l*1.85,l*1.38+o*1.08),v=Math.max(p+l*.6,l*3.8+o*.75);c=p+a()*(v-p)}else{const p=Math.max(l*3.8,l*2.2+o*1.15),v=Math.max(p+l*1.8,Math.min(26e3,l*5.8+o*1.25));c=p+a()*(v-p)}const d=e*Math.PI/180,h=t*Math.PI/180,m=Math.cos(h),f=[Math.round(m*Math.sin(d)*c),Math.round(Math.sin(h)*c),Math.round(-m*Math.cos(d)*c)];return{orbitClass:u,distance:Math.round(c),position:f}}function zn(s,e={lat:0,lon:0},t={}){const o=String(s||"YG-4092").trim()||"YG-4092",a=o.toUpperCase(),i=Fo(o),[n,r,u]=fa(o),l=Wl(a),c=(t==null?void 0:t.role)||"primary",d=t!=null&&t.biomeOverride&&t.biomeOverride!=="auto"?String(t.biomeOverride):null;let m=(t!=null&&t.worldTypeOverride&&t.worldTypeOverride!=="auto"?String(t.worldTypeOverride):null)||(l==null?void 0:l.worldType),f=l==null?void 0:l.biome,p=null;if(d&&(d==="ringworld_interior"?(m="ringworld_interior",f="ringworld_interior",p=!1):d==="blame_megacity_crust"?(m="blame_megacity_crust",f="blame_megacity_crust",p=!1):d==="vacuum_crater"?(m="natural",(!f||f==="ringworld_interior"||f==="blame_megacity_crust")&&(f=$t(i,An)),p=!0):Da[d]&&(m="natural",f=d,p=!1)),!m)if(c==="moon")m=i()<.08?"blame_megacity_crust":"natural";else{const Fe=i();Fe<.06?m="ringworld_interior":Fe<.14?m="blame_megacity_crust":m="natural"}f||(m==="ringworld_interior"?f="ringworld_interior":m==="blame_megacity_crust"?f="blame_megacity_crust":f=$t(i,An));const v=Da[f]||Da.mirror_salt_flat,y=!!kn[a];let T,_="标准生态行星";if(m==="ringworld_interior")T=6800,_="环形人造世界";else if(Number.isFinite(t==null?void 0:t.radiusOverride)&&t.radiusOverride>=1600)T=Math.round(t.radiusOverride),T<2900?_="微型矮行星":T<4150?_="紧凑岩质行星":T<5350?_="标准生态行星":_="巨型生态行星";else if(c==="moon")T=Math.round(1850+i()*850),_="伴星卫星";else if(y)T=Math.round(4550+i()*1450),_=T>5300?"巨型生态行星":"标准生态行星";else{const Fe=i();Fe<.16&&c!=="primary"?(T=Math.round(2200+i()*800),_="微型矮行星"):Fe<.44&&c!=="primary"?(T=Math.round(3050+i()*1050),_="紧凑岩质行星"):Fe<.8?(T=Math.round(4450+i()*950),_="标准生态行星"):(T=Math.round(5400+i()*1250),_="巨型生态行星")}const C=T/4200,P=t!=null&&t.exoticStarOverride&&t.exoticStarOverride!=="auto"?String(t.exoticStarOverride):null,b=t!=null&&t.exoticWorldOverride&&t.exoticWorldOverride!=="auto"?String(t.exoticWorldOverride):null,g=P&&Es.some(Fe=>Fe.id===P)?P:(l==null?void 0:l.exoticStarType)||"standard",x=b&&Ds.some(Fe=>Fe.id===b)?b:(l==null?void 0:l.exoticWorldType)||"standard",w=a.startsWith("VACUUM")||a.startsWith("AIRLESS")||a.startsWith("MOON"),S=c==="moon"?.38:.14;let M=w||!!(l!=null&&l.isVacuum)||x==="grey_star_void"||!y&&m==="natural"&&i()<S;typeof(t==null?void 0:t.isVacuumOverride)=="boolean"?M=t.isVacuumOverride:p!==null&&x!=="grey_star_void"&&!(l!=null&&l.isVacuum)&&(M=p);const k=l?v.palette.emissiveAccent:$t(i,[3732223,16755268,10190079,3801034,16734774,16769126]),F=i()*.22,D=x==="grey_star_void",E={skyZenith:M?131848:v.palette.skyZenith,skyHorizon:M?592916:bo(v.palette.skyHorizon,k,F*.45),fogColor:M?527122:bo(v.palette.fogColor,k,F*.25),sunColor:(l==null?void 0:l.sunColor)!==void 0?l.sunColor:M?16774888:v.palette.sunColor,groundLow:D?5791078:M?2500912:v.palette.groundLow,groundMid:D?8159884:M?4540754:v.palette.groundMid,groundHigh:D?10660018:M?7041146:v.palette.groundHigh,groundAccent:D?13160150:M?10133674:bo(v.palette.groundAccent,k,.35),waterColor:v.palette.waterColor,emissiveAccent:k},z=D?{low:5396320,mid:7765126,high:10265260,peak:12765392}:M?{low:2237739,mid:4211789,high:6712181,peak:10133674}:{low:v.farPalette.low,mid:v.farPalette.mid,high:v.farPalette.high,peak:bo(v.farPalette.peak,k,.14)},R=(l==null?void 0:l.atmoProfile)||v.atmoProfile||"elysia",L=ni[R]||ni.elysia,G=!M,W=.88+i()*.24,O=Math.round(T*(.28+i()*.06)),Z=Math.max(.8,Math.min(1.25,4400/T)),I=Math.round(T*(.125+i()*.032)),N=Math.round(T*(.052+i()*.022)),H=G?Number((.26+i()*.18).toFixed(3)):0,U=G&&Number.isFinite(t==null?void 0:t.cloudCoverageOverride)?Number(Math.min(.85,Math.max(0,t.cloudCoverageOverride)).toFixed(3)):H,q={enabled:G,height:O,HR:Math.round(O*.21),HM:Math.round(O*.075),mieG:Number((L.mieG+(i()-.5)*.03).toFixed(3)),betaR:G?[Number((L.betaR[0]*W*Z).toExponential(3)),Number((L.betaR[1]*(.94+i()*.12)*Z).toExponential(3)),Number((L.betaR[2]*(.92+i()*.16)*Z).toExponential(3))]:[0,0,0],mieBeta:G?Number((L.mieBeta*(.85+i()*.3)*Z).toExponential(3)):0,absorb:G?L.absorb.map(Fe=>Number((Fe*Z).toExponential(3))):[0,0,0],cloudBase:I,cloudThickness:N,cloudAlt:I+Math.round(N*.38),cloudCoverage:U,cloudDensity:G?Number((.038+i()*.018).toFixed(4)):0,cloudScale:Math.round(T*(.2+i()*.06)),cloudColor:L.cloudColor},$=Number((e==null?void 0:e.lat)??0),X=Number((e==null?void 0:e.lon)??0),ee=`${o}@${Math.round($*10)},${Math.round(X*10)}`;Fo(ee);let V="dry",ae=0,te=0;if(!M&&m!=="blame_megacity_crust"){const Fe=i();f==="coral_pelagic"||f==="methane_archipelago"?V=Fe<.72?"pelagic_archipelago":"continental_oceans":f==="mirror_salt_flat"?V=Fe<.58?"inland_lakes":"continental_oceans":f==="crimson_caldera"||f==="obsidian_dunes"?V=Fe<.42?"dry":Fe<.8?"arid_oasis":"inland_lakes":f==="sandstone_canyon"||f==="crystal_tundra"?V=Fe<.22?"dry":Fe<.56?"inland_lakes":Fe<.82?"arid_oasis":"continental_oceans":Fe<.22?V="pelagic_archipelago":Fe<.58?V="continental_oceans":Fe<.86?V="inland_lakes":Fe<.96?V="arid_oasis":V="dry",t!=null&&t.hydrologyOverride&&t.hydrologyOverride!=="auto"&&(V=String(t.hydrologyOverride))}V==="pelagic_archipelago"?(ae=Number((.62+i()*.2).toFixed(3)),te=Number((.2+i()*.25).toFixed(3))):V==="continental_oceans"?(ae=Number((.32+i()*.26).toFixed(3)),te=Number((.4+i()*.38).toFixed(3))):V==="inland_lakes"?(ae=0,te=Number((.55+i()*.38).toFixed(3))):V==="arid_oasis"?(ae=0,te=Number((.18+i()*.22).toFixed(3))):(ae=0,te=0);const me=["cordillera_belts","clustered_massifs","alpine_spires","rolling_highlands"];let le=$t(i,me);t!=null&&t.mountainStyleOverride&&t.mountainStyleOverride!=="auto"&&me.includes(t.mountainStyleOverride)&&(le=t.mountainStyleOverride);const he=Number((1.15+i()*2.35).toFixed(3)),Ce=Number((4.6+i()*6.4).toFixed(3)),we=Number((2.1+i()*3.7).toFixed(3)),_e=Number((1.15+i()*1.15).toFixed(3)),Pe=Number(((.7+i()*.85)*Math.pow(C,.6)).toFixed(3)),Ae=v.heightScale*(.48+.38*Math.pow(C,.7))*(.85+i()*.34),Xe={heightScale:Number(Ae.toFixed(2)),freq:v.freq*(.92+i()*.18),ridgeWeight:M?.5:v.ridgeWeight,terraceSteps:M?0:v.terraceSteps,waterLevel:v.waterLevel,hasWater:V!=="dry",hydrologyMode:V,oceanCoverage:ae,lakeDensity:te,continentFreq:he,lakeFreq:Ce,mountainStyle:le,mountainFreq:we,mountainSharpness:_e,peakScale:Pe,isVacuum:M,planetRadius:T,curvatureRadius:m==="ringworld_interior"?4600:T},Oe=t!=null&&t.forceNoRing?!1:t!=null&&t.forceRing?!0:l!=null&&l.forceNoRing?!1:!Ol(m)&&T>=3600&&i()<.15,qe=Oe?{innerMul:Number((1.42+i()*.18).toFixed(3)),outerMul:Number((2.15+i()*.45).toFixed(3)),tiltX:Number((.28+i()*.55).toFixed(3)),tiltZ:Number(((i()-.5)*.55).toFixed(3)),colorA:bo(14206632,E.groundHigh,.25),colorB:bo(7240591,k,.22)}:null,Le=(l==null?void 0:l.isBinary)!==void 0?l.isBinary:i()<.22,ct=$t(i,[6732031,16739146,13737727,16765301]),at={sunColor:E.sunColor,sunAngularSize:.032+i()*.024,exoticStarType:g,isBinary:Le,secondaryColor:ct,secondaryOffset:{az:.14+i()*.12,el:-.06+i()*.1},moons:[]},mt=.004+i()*.006,De=(l==null?void 0:l.sunBaseAzimuth)!==void 0?l.sunBaseAzimuth:(i()-.5)*.72,pt=(l==null?void 0:l.sunBaseElevation)!==void 0?l.sunBaseElevation:.48+i()*.26,ve=t!=null&&t.skyMegaTypeOverride&&t.skyMegaTypeOverride!=="auto"?String(t.skyMegaTypeOverride):null;let Ze=null;ve==="none"?Ze=null:ve?Ze=gs(ve)||"orbital_ring":(l==null?void 0:l.skyMegaType)!==void 0?Ze=gs(l.skyMegaType):(c==="primary"||i()<.3)&&(Ze=$t(i,Ns));let Jt=null,St=null;const qt=Math.max(.14,Math.min(.42,T/18500));if(Ze){const Fe=(t==null?void 0:t.skyVariantSalt)!==void 0&&t.skyVariantSalt!==null&&t.skyVariantSalt!==""&&t.skyVariantSalt!==0,Lt=Fe?`:v${t.skyVariantSalt}`:"",Ye=Fo(`${o}:skyMega:${Ze}${Lt}`),Gt=!Fe&&(l==null?void 0:l.skyMegaAzDeg)!==void 0?l.skyMegaAzDeg:(i()-.5)*44,So=!Fe&&(l==null?void 0:l.skyMegaElDeg)!==void 0?l.skyMegaElDeg:18+i()*22,Te=Fe?{}:{...(l==null?void 0:l.skyVariant)||{}};t!=null&&t.skyEraOverride&&t.skyEraOverride!=="auto"&&(Te.eraState=String(t.skyEraOverride)),t!=null&&t.skyEthosOverride&&t.skyEthosOverride!=="auto"&&(Te.materialEthos=String(t.skyEthosOverride)),t!=null&&t.skyComplexityOverride&&t.skyComplexityOverride!=="auto"&&(Te.complexityPole=String(t.skyComplexityOverride)),t!=null&&t.skyCurvatureOverride&&t.skyCurvatureOverride!=="auto"&&(Te.curvaturePole=String(t.skyCurvatureOverride)),t!=null&&t.skyRepetitionOverride&&t.skyRepetitionOverride!=="auto"&&(Te.repetitionPole=String(t.skyRepetitionOverride));const Ie=Fe?fa(`${o}:sky:${Ze}${Lt}`)[0]:r,tt=Ks(Ye,Ie,Ze,E,Te),Wt=Js(is[Ze]||"太虚巨构",tt),Co=(Pn[Ze]||36e3)*qt,go=Math.round(Math.max(T*.95,Math.min(T*3.2,Co*(.86+i()*.26)))),jo=ci(Ze,Gt,So,go,i,!1,T),hs=Tn.has(Ze),ms=!ve&&!!gs(l==null?void 0:l.secondarySkyMegaType);let Ha=Wt;if(ms){const Wo=gs(l.secondarySkyMegaType),To=Fo(`${o}:skyMega2`),Y=Ks(To,u,Wo,E),j=Js(is[Wo]||"伴生巨构",Y),K=Gt>=0?-1:1,re=Gt+K*(42+To()*38),de=Math.min(54,Math.max(14,So+(To()-.35)*18)),ge=(Pn[Wo]||28e3)*qt,ne=Math.round(Math.max(T*.85,Math.min(T*2.5,ge*(.76+To()*.2)))),ie=ci(Wo,re,de,ne,To,!0,T);St={type:Wo,nameZh:j,orbitClass:ie.orbitClass,isSunLocked:Tn.has(Wo),distance:ie.distance,position:ie.position,scale:ne,elevationDeg:de,azimuthDeg:re,tiltRad:.2+To()*.65,spinSpeed:.01+To()*.032,primaryColor:bo(4873070,E.groundHigh,.3),glowColor:Y.accentGlowColor,variant:Y},Ha=`${Wt} + ${j}`}Jt={type:Ze,nameZh:Ha,orbitClass:jo.orbitClass,isSunLocked:hs,distance:jo.distance,position:jo.position,scale:go,elevationDeg:So,azimuthDeg:Gt,tiltRad:.18+i()*.58,spinSpeed:.012+i()*.035,primaryColor:bo(5399930,E.groundHigh,.3),glowColor:E.emissiveAccent,variant:tt}}const so=t!=null&&t.surfaceMegaTypeOverride&&t.surfaceMegaTypeOverride!=="auto"?String(t.surfaceMegaTypeOverride):null;let et=null;so==="none"?et=null:so?et=Cn(so)||"planetary_engine_thruster":(l==null?void 0:l.surfaceMegaType)!==void 0?et=Cn(l.surfaceMegaType):(c==="primary"||i()<.42)&&(et=$t(i,Is));let Ut=null;if(et){const Fe=(t==null?void 0:t.surfVariantSalt)!==void 0&&t.surfVariantSalt!==null&&t.surfVariantSalt!==""&&t.surfVariantSalt!==0,Lt=Fe?`:v${t.surfVariantSalt}`:"",Ye=Fo(`${o}:surfMega:${et}${Lt}`),Gt=Fe?{}:{...(l==null?void 0:l.surfVariant)||{}};t!=null&&t.surfEraOverride&&t.surfEraOverride!=="auto"&&(Gt.eraState=String(t.surfEraOverride)),t!=null&&t.surfEthosOverride&&t.surfEthosOverride!=="auto"&&(Gt.materialEthos=String(t.surfEthosOverride)),t!=null&&t.surfComplexityOverride&&t.surfComplexityOverride!=="auto"&&(Gt.complexityPole=String(t.surfComplexityOverride)),t!=null&&t.surfCurvatureOverride&&t.surfCurvatureOverride!=="auto"&&(Gt.curvaturePole=String(t.surfCurvatureOverride)),t!=null&&t.surfRepetitionOverride&&t.surfRepetitionOverride!=="auto"&&(Gt.repetitionPole=String(t.surfRepetitionOverride));const So=Fe?fa(`${o}:surf:${et}${Lt}`)[0]:u,Te=Ks(Ye,So,et,E,Gt),Ie=xr[et]||460,tt=_r[et]||"flat_terrace",Wt=Math.round(-380+(Ye()-.5)*120),Co=Math.round(-1040+(Ye()-.5)*140),go=tt==="cliff_escarpment"?0:Number(((Ye()-.5)*.85).toFixed(3));Ut={type:et,nameZh:Js(Un[et]||"地表巨构",Te),anchorX:Wt,anchorZ:Co,yaw:go,scale:1,padRadius:Ie,padMode:tt,primaryColor:bo(14210768,E.groundHigh,.22),glowColor:Te.accentGlowColor,variant:Te}}const Ht=(l==null?void 0:l.nameZh)||`${ii[n%ii.length]}·${$t(i,Ll)}`,eo=/^[A-Z0-9-]{3,16}$/.test(a)?a:`${Ls[n%Ls.length]}-${String(n%9e3+1e3)}`;return{seed:o,nameZh:Ht,codeEn:eo,sizeClassZh:_,worldType:m,exoticWorldType:x,isRingworld:m==="ringworld_interior",isVacuumWorld:M,sectorArchetype:(t==null?void 0:t.sectorArchetype)||"solitary",biome:f,biomeNameZh:M?`${v.biomeNameZh} · 真空陨坑`:v.biomeNameZh,planetRadius:T,hasPlanetaryRing:Oe,ringConfig:qe,atmosphere:q,farPalette:z,palette:E,terrain:Xe,starConfig:at,sunCycleSpeed:mt,sunBaseAzimuth:De,sunBaseElevation:pt,skyMegastructure:Jt,secondarySkyMegastructure:St,surfaceMegastructure:Ut}}function Ol(s){return s==="ringworld_interior"}class Sr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ul=new Kr(-1,1,1,-1,0,1);class Hl extends it{constructor(){super(),this.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ue([0,2,0,0,2,0],2))}}const Vl=new Hl;class ma{constructor(e){this._mesh=new Re(Vl,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ul)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const en={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Zl={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new J(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ga extends Sr{constructor(e,t=1,o,a){super(),this.strength=t,this.radius=o,this.threshold=a,this.resolution=e!==void 0?new Rt(e.x,e.y):new Rt(256,256),this.clearColor=new J(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new Vo(i,n,{type:Eo}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const d=new Vo(i,n,{type:Eo});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new Vo(i,n,{type:Eo});h.texture.name="UnrealBloomPass.v"+c,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),i=Math.round(i/2),n=Math.round(n/2)}const r=Zl;this.highPassUniforms=Mn.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ee({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const u=[3,5,7,9,11];i=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(u[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Rt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Mn.clone(en.uniforms),this.blendMaterial=new Ee({uniforms:this.copyUniforms,vertexShader:en.vertexShader,fragmentShader:en.fragmentShader,blending:Be,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new J,this._oldClearAlpha=1,this._basic=new Wn,this._fsQuad=new ma(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let o=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(o,a);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(o,a),this.renderTargetsVertical[i].setSize(o,a),this.separableBlurMaterials[i].uniforms.invSize.value=new Rt(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2)}render(e,t,o,a,i){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let r=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this._fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[u].uniforms.direction.value=Ga.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[u]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=Ga.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[u]),e.clear(),this._fsQuad.render(e),r=this.renderTargetsVertical[u];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=n}_getSeparableBlurMaterial(e){const t=[];for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(e*e))/e);return new Ee({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Rt(.5,.5)},direction:{value:new Rt(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new Ee({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ga.BlurDirectionX=new Rt(1,0);Ga.BlurDirectionY=new Rt(0,1);class Yl extends Sr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ee?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Mn.clone(e.uniforms),this.material=new Ee({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ma(this.material)}render(e,t,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const $l={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Rt(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},ql=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,jl=`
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
`;class Xl{constructor(){this.uniforms={tDiffuse:{value:null},uSpeed:{value:0},uPulse:{value:0},uWarp:{value:0},uGradeMode:{value:0},uVignette:{value:.08},uExposure:{value:1.05},uTime:{value:0},uAspect:{value:16/9}},this.material=new Ee({name:"GradeWarpPassMaterial",uniforms:this.uniforms,vertexShader:ql,fragmentShader:jl,depthTest:!1,depthWrite:!1,toneMapped:!1}),this._fsQuad=new ma(this.material)}setUniforms(e={}){e.speedEffect!==void 0&&(this.uniforms.uSpeed.value=Number(e.speedEffect)||0),e.pulseEffect!==void 0&&(this.uniforms.uPulse.value=Number(e.pulseEffect)||0),e.warpEffect!==void 0&&(this.uniforms.uWarp.value=Number(e.warpEffect)||0),e.gradeMode!==void 0&&(this.uniforms.uGradeMode.value=Number(e.gradeMode)||0),e.vignette!==void 0&&(this.uniforms.uVignette.value=Number(e.vignette)||0),e.exposure!==void 0&&(this.uniforms.uExposure.value=Number(e.exposure)||1.05),e.time!==void 0&&(this.uniforms.uTime.value=(Number(e.time)%3600+3600)%3600),e.aspect!==void 0&&(this.uniforms.uAspect.value=Math.max(.25,Number(e.aspect)||1.777))}render(e,t,o){this.uniforms.tDiffuse.value=t.texture,e.setRenderTarget(o??null),e.clear(!0,!1,!1),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Ql=new We().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function tn(s,e,t){const o=Math.max(0,Math.min(1,(t-s)/Math.max(1e-5,e-s)));return o*o*(3-2*o)}function ut(s,e,t){return s+(e-s)*t}const $o=`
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
`,Hn=`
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
`;class Kl{constructor(e,t){this.scene=e,this.sunLight=t,this._fallbackTex=new Ia(new Uint8Array([255,255,255,255]),1,1,Xt),this._fallbackTex.needsUpdate=!0,this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.bias=-25e-5,this.sunLight.shadow.normalBias=.05,this.sunLight.shadow.radius=1.6,this.sunLight.shadow.autoUpdate=!0,this.csmLight1=new Sn(16777215,0),this.csmLight1.name="CosmosCsmCascade1",this.csmLight1.castShadow=!0,this.csmLight1.shadow.mapSize.set(2048,2048),this.csmLight1.shadow.bias=-35e-5,this.csmLight1.shadow.normalBias=.22,this.csmLight1.shadow.radius=1.5,this.csmLight1.shadow.autoUpdate=!0,this.csmLight2=new Sn(16777215,0),this.csmLight2.name="CosmosCsmCascade2",this.csmLight2.castShadow=!0,this.csmLight2.shadow.mapSize.set(1024,1024),this.csmLight2.shadow.bias=-45e-5,this.csmLight2.shadow.normalBias=.85,this.csmLight2.shadow.radius=1.2,this.csmLight2.shadow.autoUpdate=!0,e.add(this.csmLight1),e.add(this.csmLight1.target),e.add(this.csmLight2),e.add(this.csmLight2.target),this.lights=[this.sunLight,this.csmLight1,this.csmLight2],this.mapSizes=[2048,2048,1024],this._quality="high",this.uniforms={uCsmMap0:{value:this._fallbackTex},uCsmMap1:{value:this._fallbackTex},uCsmMap2:{value:this._fallbackTex},uCsmMat0:{value:new We},uCsmMat1:{value:new We},uCsmMat2:{value:new We},uCsmBias:{value:new B(-3e-4,-42e-5,-6e-4)},uCsmNormalBias:{value:new B(.18,.65,2.2)},uCsmMapSizes:{value:new B(2048,2048,1024)}},this._csmMats=[this.uniforms.uCsmMat0.value,this.uniforms.uCsmMat1.value,this.uniforms.uCsmMat2.value],this._csmMaps=[this.uniforms.uCsmMap0,this.uniforms.uCsmMap1,this.uniforms.uCsmMap2],this._L=new B,this._fwd=new B,this._refUp=new B,this._lightRight=new B,this._lightUp=new B,this._center=new B,this._vp=new We}setQuality(e,t=null){const o=e==="off"||e==="standard"?e:"high";if(this._quality=o,o==="off"){t&&(t.shadowMap.enabled=!1);for(let i=0;i<3;i++)this.lights[i].castShadow=!1,this._csmMaps[i].value=this._fallbackTex;return}t&&(t.shadowMap.enabled=!0);const a=o==="standard"?[1024,1024,512]:[2048,2048,1024];for(let i=0;i<3;i++){const n=this.lights[i];n.castShadow=!0,this.mapSizes[i]!==a[i]&&(this.mapSizes[i]=a[i],n.shadow.mapSize.set(a[i],a[i]),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null))}this.uniforms.uCsmMapSizes.value.set(this.mapSizes[0],this.mapSizes[1],this.mapSizes[2])}update(e,t,o,a){if(this._quality==="off"||!e||!o)return;this._L.copy(o).normalize(),e.getWorldDirection(this._fwd).normalize();const i=Math.max(1600,Number(a==null?void 0:a.planetRadius)||4600),n=!!(a!=null&&a.isRingworld);let r=0;if(n){const p=Math.hypot(e.position.y-i,e.position.z);r=Math.max(0,i-p)}else r=Math.max(0,e.position.length()-i);const u=tn(220,1400,r),l=tn(1400,5500,r);Math.abs(this._L.y)>.95?this._refUp.set(0,0,1):this._refUp.set(0,1,0),this._lightRight.crossVectors(this._refUp,this._L).normalize(),this._lightUp.crossVectors(this._L,this._lightRight).normalize();const c=[ut(ut(145,250,u),540,l),ut(ut(720,1150,u),2400,l),ut(ut(2600,3800,u),8200,l)],d=[ut(ut(45,90,u),220,l),ut(ut(280,460,u),950,l),ut(ut(960,1350,u),2800,l)],h=[ut(ut(1800,2600,u),3500,l),ut(ut(3800,4800,u),6800,l),ut(ut(6200,7600,u),13500,l)],m=[ut(ut(3800,5400,u),7500,l),ut(ut(7800,9800,u),14500,l),ut(ut(13e3,15500,u),28e3,l)],f=ut(ut(1,1.45,u),2.5,l);this.uniforms.uCsmNormalBias.value.set(.18*f,.72*f,2.4*f),this.sunLight.shadow.normalBias=.05*f,this.csmLight1.shadow.normalBias=.24*f,this.csmLight2.shadow.normalBias=.9*f;for(let p=0;p<3;p++){const v=this.lights[p],y=c[p],T=d[p],_=h[p],C=m[p],P=this.mapSizes[p];if(this._center.copy(e.position).addScaledVector(this._fwd,T),p===0&&t&&r<140){const F=1-tn(30,140,r);this._center.lerp(t,F*.55)}const b=2*y/P,g=this._center.dot(this._lightRight),x=this._center.dot(this._lightUp),w=this._center.dot(this._L),S=Math.round(g/b)*b,M=Math.round(x/b)*b;this._center.set(0,0,0).addScaledVector(this._lightRight,S).addScaledVector(this._lightUp,M).addScaledVector(this._L,w),v.target.position.copy(this._center),v.target.updateMatrixWorld(),v.position.copy(this._center).addScaledVector(this._L,_),v.updateMatrixWorld();const A=v.shadow.camera;A.left=-y,A.right=y,A.top=y,A.bottom=-y,A.near=10,A.far=C,A.updateProjectionMatrix(),A.position.copy(v.position),A.lookAt(this._center),A.updateMatrixWorld(!0),this._vp.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),this._csmMats[p].multiplyMatrices(Ql,this._vp);const k=v.shadow.map?v.shadow.map.texture:this._fallbackTex;this._csmMaps[p].value!==k&&(this._csmMaps[p].value=k)}}dispose(){var e,t,o,a;this.scene.remove(this.csmLight1.target),this.scene.remove(this.csmLight1),this.scene.remove(this.csmLight2.target),this.scene.remove(this.csmLight2),(t=(e=this.csmLight1.shadow)==null?void 0:e.map)==null||t.dispose(),(a=(o=this.csmLight2.shadow)==null?void 0:o.map)==null||a.dispose(),this._fallbackTex.dispose()}}const Gs=128,Ws=64,ui=96,Jl=64,ec=32,Xo=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]];function on(s){return s*s*s*(s*(s*6-15)+10)}function Qo(s,e,t,o){let a=Math.imul(s,374761393)+Math.imul(e,668265263)+Math.imul(t,2147483647)+Math.imul(o,1274126177)|0;return a=Math.imul(a^a>>>13,1274126177),a=a^a>>>16,(a>>>0)%12}function qa(s,e,t,o,a){const i=s*o,n=e*o,r=t*o,u=Math.floor(i),l=Math.floor(n),c=Math.floor(r),d=i-u,h=n-l,m=r-c,f=on(d),p=on(h),v=on(m),y=(u%o+o)%o,T=(l%o+o)%o,_=(c%o+o)%o,C=(y+1)%o,P=(T+1)%o,b=(_+1)%o,g=Xo[Qo(y,T,_,a)],x=Xo[Qo(C,T,_,a)],w=Xo[Qo(y,P,_,a)],S=Xo[Qo(C,P,_,a)],M=Xo[Qo(y,T,b,a)],A=Xo[Qo(C,T,b,a)],k=Xo[Qo(y,P,b,a)],F=Xo[Qo(C,P,b,a)],D=g[0]*d+g[1]*h+g[2]*m,E=x[0]*(d-1)+x[1]*h+x[2]*m,z=w[0]*d+w[1]*(h-1)+w[2]*m,R=S[0]*(d-1)+S[1]*(h-1)+S[2]*m,L=M[0]*d+M[1]*h+M[2]*(m-1),G=A[0]*(d-1)+A[1]*h+A[2]*(m-1),W=k[0]*d+k[1]*(h-1)+k[2]*(m-1),O=F[0]*(d-1)+F[1]*(h-1)+F[2]*(m-1),Z=D+f*(E-D),I=z+f*(R-z),N=L+f*(G-L),H=W+f*(O-W),U=Z+p*(I-Z),q=N+p*(H-N);return U+v*(q-U)}function Fa(s,e){const t=s*s*s,o=new Float32Array(t*3);let a=0;for(let i=0;i<s;i++)for(let n=0;n<s;n++)for(let r=0;r<s;r++){let u=Math.imul(r,374761393)+Math.imul(n,668265263)+Math.imul(i,2147483647)+Math.imul(e,1274126177)|0;u=Math.imul(u^u>>>13,1274126177);const l=Math.imul((u^u>>>16)+1013904223,1664525),c=Math.imul((l^l>>>15)+1442695041,2246822519);o[a++]=(u>>>0)/4294967296,o[a++]=(l>>>0)/4294967296,o[a++]=(c>>>0)/4294967296}return o}function Na(s,e,t,o,a){const i=s*o,n=e*o,r=t*o,u=Math.floor(i),l=Math.floor(n),c=Math.floor(r);let d=1e9;const h=o*o;for(let f=-1;f<=1;f++){const p=c+f,y=(p%o+o)%o*h;for(let T=-1;T<=1;T++){const _=l+T,C=(_%o+o)%o,P=y+C*o;for(let b=-1;b<=1;b++){const g=u+b,x=(g%o+o)%o,w=(P+x)*3,S=g+a[w]-i,M=_+a[w+1]-n,A=p+a[w+2]-r,k=S*S+M*M+A*A;k<d&&(d=k)}}}const m=Math.sqrt(d);return Math.max(0,Math.min(1,1-m))}function tc(s,e,t){const o=Math.max(1e-4,t-e),a=(s-e)/o;return a<0?0:a>1?1:a}function oc(){const s=Jl,e=s*s*s,t=new Uint8Array(e*4),o=new Float32Array(e),a=1/s,i=Fa(4,131),n=Fa(8,257),r=Fa(16,521);let u=1e9,l=-1e9,c=0,d=0;for(let f=0;f<s;f++){const p=f*a;for(let v=0;v<s;v++){const y=v*a;for(let T=0;T<s;T++){const _=T*a,C=qa(_,y,p,2,11),P=qa(_,y,p,4,29),b=qa(_,y,p,8,47),g=qa(_,y,p,16,71),x=C*.56+P*.26+b*.12+g*.06,w=Math.max(0,Math.min(1,x*1.48+.5)),S=Na(_,y,p,4,i),M=Na(_,y,p,8,n),A=Na(_,y,p,16,r),k=S*.625+M*.25+A*.125,F=tc(w,-(1-k)*.65,1);o[c++]=F,F<u&&(u=F),F>l&&(l=F),t[d++]=0,t[d++]=Math.round(S*255),t[d++]=Math.round(M*255),t[d++]=Math.round(A*255)}}}const h=1/Math.max(.05,l-u);for(let f=0;f<e;f++){const p=Math.max(0,Math.min(1,(o[f]-u)*h));t[f*4]=Math.round(p*255)}const m=new fr(t,s,s,s);return m.format=Xt,m.type=Vs,m.minFilter=yt,m.magFilter=yt,m.wrapS=ra,m.wrapT=ra,m.wrapR=ra,m.generateMipmaps=!1,m.needsUpdate=!0,m}function ac(){const s=ec,e=s*s*s,t=new Uint8Array(e*4),o=new Float32Array(e),a=new Float32Array(e),i=1/s,n=Fa(4,701),r=Fa(8,829),u=Fa(16,977);let l=1e9,c=-1e9,d=1e9,h=-1e9,m=0,f=0;for(let T=0;T<s;T++){const _=T*i;for(let C=0;C<s;C++){const P=C*i;for(let b=0;b<s;b++){const g=b*i,x=Na(g,P,_,4,n),w=Na(g,P,_,8,r),S=Na(g,P,_,16,u),M=x*.55+w*.3+S*.15,A=w*.62+S*.38;o[m]=M,a[m]=A,M<l&&(l=M),M>c&&(c=M),A<d&&(d=A),A>h&&(h=A),m++;const k=Math.max(0,Math.min(1,qa(g,P,_,4,887)*1.45+.5));t[f++]=0,t[f++]=0,t[f++]=Math.round(k*255),t[f++]=255}}}const p=1/Math.max(.05,c-l),v=1/Math.max(.05,h-d);for(let T=0;T<e;T++){const _=Math.max(0,Math.min(1,(o[T]-l)*p)),C=Math.max(0,Math.min(1,(a[T]-d)*v));t[T*4]=Math.round(_*255),t[T*4+1]=Math.round(C*255)}const y=new fr(t,s,s,s);return y.format=Xt,y.type=Vs,y.minFilter=yt,y.magFilter=yt,y.wrapS=ra,y.wrapT=ra,y.wrapR=ra,y.generateMipmaps=!1,y.needsUpdate=!0,y}function di(s,e,t,o,a){const i=e+t,n=al.toHalfFloat;let r=0;for(let u=0;u<Ws;u++){const l=u/(Ws-1),c=l*l*t,d=e+c;for(let h=0;h<Gs;h++){const f=h/(Gs-1)*2-1,p=d*f,v=d*d-i*i,y=Math.max(0,p*p-v),_=Math.max(1,-p+Math.sqrt(y))/ui,C=Math.sqrt(Math.max(0,1-f*f));let P=0,b=0,g=0;for(let x=0;x<ui;x++){const w=(x+.5)*_,S=C*w,M=d+f*w,A=Math.hypot(S,M),k=Math.max(0,A-e);P+=Math.exp(-k/o)*_,b+=Math.exp(-k/a)*_;const F=(k-t*.45)/(t*.24);g+=Math.exp(-F*F)*_}s[r++]=n(P/1e3),s[r++]=n(b/1e3),s[r++]=n(g/1e3),s[r++]=n(1)}}}const bs=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,sc=`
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

varying vec2 vUv;

const float PI = 3.14159265359;

${Hn}

vec2 raySphere(vec3 ro, vec3 rd, float rad) {
  float b = dot(ro, rd);
  float c = dot(ro, ro) - rad * rad;
  float disc = b * b - c;
  if (disc < 0.0) return vec2(-1.0, -1.0);
  float s = sqrt(disc);
  return vec2(-b - s, -b + s);
}

vec2 rayCylinderX(vec3 ro, vec3 rd, float R) {
  vec2 roYZ = vec2(ro.y - R, ro.z);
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
 * Ultra-lightweight 2-tap analytical orbital cloud shell for far-orbit & deep-space views.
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

  // Only 2 texture fetches total (vs 300+ in 3D volumetric raymarching)
  float wMacro = texture(tCloudNoise, su * 0.56 + vec3(0.13, 0.29, 0.41)).r;
  vec2 wBand = texture(tCloudNoise, su * 1.28 + vec3(0.57, 0.11, 0.73)).gb;
  float weather = wMacro * 0.68 + wBand.x * 0.32;

  float clearCut = mix(0.72, 0.38, clamp(uCloudCoverage, 0.0, 1.0));
  float localCov = smoothstep(clearCut, clearCut + 0.24, weather);
  if (localCov <= 0.004) return;

  float wispy = smoothstep(0.10, 0.82, localCov * (0.58 + 0.62 * wBand.y));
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
  float relief = 0.78 + 0.28 * wBand.y;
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

  // Dynamically scale step budget down as camera pulls away from the planet + per quality setting
  int maxSteps = int(mix(72.0, 24.0, smoothstep(0.28, 1.15, camAltRatio)));
  bool cheapSunShadow = camAltRatio > 0.55;
  if (uCloudQuality < 0.5) {
    maxSteps = int(mix(28.0, 12.0, smoothstep(0.28, 1.15, camAltRatio)));
    cheapSunShadow = true;
  } else if (uCloudQuality > 1.5) {
    maxSteps = int(mix(84.0, 30.0, smoothstep(0.28, 1.15, camAltRatio)));
  }

  // Tight adaptive step sizing to eliminate horizontal horizon-slicing bands
  float baseStep = clamp(
    mix(effCloudThick / 28.0, span / float(maxSteps), smoothstep(effCloudThick * 1.8, effCloudThick * 8.5, span)),
    2.5,
    64.0
  );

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
    if (i >= maxSteps || t >= marchEnd || outTrans < 0.008) break;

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

      // Detail-aware 3-tap sun-cone optical depth near/mid; fast 1-tap analytical above mid-orbit
      vec3 sunConeDir = normalize(uSunDir + localUp * 0.12);
      float tauSun;
      if (cheapSunShadow) {
        float dS = evalCloudAtPointSimpleBase(p + sunConeDir * sunStep2, planetR, ringworld, effCloudBase, effCloudThick);
        tauSun = (dS * sunStep2 * 1.65 + (1.0 - hFrac) * dens * effCloudThick * 0.16) * densScale;
      } else {
        float dS1 = evalCloudAtPointDetailedBase(p + sunConeDir * sunStep1, planetR, ringworld, t, effCloudBase, effCloudThick);
        float dS2 = evalCloudAtPointDetailedBase(p + sunConeDir * sunStep2, planetR, ringworld, t, effCloudBase, effCloudThick);
        float dS3 = evalCloudAtPointSimpleBase(p + sunConeDir * sunStep3, planetR, ringworld, effCloudBase, effCloudThick);
        tauSun = (dS1 * sunStep1 * 1.45 + dS2 * (sunStep2 - sunStep1) * 0.95 + dS3 * (sunStep3 - sunStep2) * 0.42) * densScale * 1.05;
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
      vec3 p1 = pSurf + uSunDir * mix(tA, tB, 0.25);
      vec3 p2 = pSurf + uSunDir * mix(tA, tB, 0.58);
      float c1 = evalCloudAtPointSimple(p1, planetR, false);
      float c2 = evalCloudAtPointSimple(p2, planetR, false);
      float cDens = clamp((c1 + c2) * 0.85, 0.0, 1.0);
      float sunFade = smoothstep(-0.02, 0.16, dot(normalize(pSurf), uSunDir));
      behind *= mix(1.0, 0.42, cDens * 0.88 * sunFade);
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
      behind *= mix(1.0, 0.48, cDens * 0.80);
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
    // Crisp foreground (0..220m), progressive layered aerial perspective (no artificial sky-box shadow tricks)
    float aer = isSky ? 1.0 : mix(0.06, 1.0, smoothstep(45.0, 580.0, tScene));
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
          int atmoFullSteps = altRatio >= 1.35 ? 14 : 16;
          int atmoHalfSteps = 8;

          // Terrain cloud shadows: full 2-tap near/mid, 1-tap weather shadow in far orbit, skipped beyond 3.2*R
          vec3 behind = col;
          if (!isSky && uCloudCoverage > 0.005 && effCloudThick > 1.0) {
            if (farCloudBlend < 0.995) {
              behind = applyTerrainCloudShadow(col, uCamPos, rd, tScene, isSky, Rc0, Rc1, false, planetR);
            } else if (altRatio < 3.2) {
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
                behind *= mix(1.0, 0.54, shCov * 0.78 * sunFade * distFade);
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

          // 2) Ultra-fast 2-tap analytical orbital cloud shell for far orbit / deep space (and smooth cross-fade)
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
          integrateSegment(uCamPos, rd, tStart, tSplit, 8, true, planetR, true, aer, mieMask, uAtmoHeight, 0.0, Sf, Tf);
          integrateSegment(uCamPos, rd, tSplit, tEnd, 8, false, planetR, true, aer, mieMask, uAtmoHeight, 0.0, Sb, Tb);
          col = Sf + Tf * (cloudScat + cloudTrans * (Sb + Tb * behind));
          rayTransForSun = Tf * cloudTrans * Tb;
        } else {
          vec3 S, T;
          integrateSegment(uCamPos, rd, tStart, tEnd, 16, true, planetR, true, aer, mieMask, uAtmoHeight, 0.0, S, T);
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

  gl_FragColor = vec4(col, 1.0);
}
`,nc=`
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
`,ic=`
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
`,rc=`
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
`,lc=`
varying vec3 vWorldDir;
void main() {
  vWorldDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,cc=`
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
`;class uc{constructor(e,t,o){this.renderer=e,this.renderer.toneMapping=dr,this.renderer.outputColorSpace=On,this.renderer.autoClear=!1;const a=e.getPixelRatio?e.getPixelRatio():1;this._width=Math.max(1,t||window.innerWidth||1280),this._height=Math.max(1,o||window.innerHeight||720),this._pixelRatio=a;const i=Math.max(1,Math.floor(this._width*a)),n=Math.max(1,Math.floor(this._height*a)),r=new oi(i,n,ai);r.minFilter=Aa,r.magFilter=Aa,r.generateMipmaps=!1,this.sceneRT=new Vo(i,n,{type:Eo,format:Xt,minFilter:yt,magFilter:yt,depthTexture:r,samples:4,stencilBuffer:!1});const u=new oi(i,n,ai);u.minFilter=Aa,u.magFilter=Aa,u.generateMipmaps=!1,this.hdrRT=new Vo(i,n,{type:Eo,format:Xt,minFilter:yt,magFilter:yt,depthTexture:u}),this.ldrRT=new Vo(i,n,{type:Vs,format:Xt,minFilter:yt,magFilter:yt});const l=Math.max(1,Math.floor(i*.25)),c=Math.max(1,Math.floor(n*.25)),d=Math.max(1,Math.floor(i*.5)),h=Math.max(1,Math.floor(n*.5));this.ssgiPrefilterRT=new Vo(l,c,{type:Eo,format:Xt,minFilter:yt,magFilter:yt,depthBuffer:!1,stencilBuffer:!1}),this.ssgiRawRT=new Vo(d,h,{type:Eo,format:Xt,minFilter:yt,magFilter:yt,depthBuffer:!1,stencilBuffer:!1}),this.ssgiBlurRT=new Vo(d,h,{type:Eo,format:Xt,minFilter:yt,magFilter:yt,depthBuffer:!1,stencilBuffer:!1}),this._blackTex=new Ia(new Uint8Array([0,0,0,0]),1,1,Xt),this._blackTex.needsUpdate=!0,this._lutData=new Uint16Array(Gs*Ws*4),this.tLUT=new Ia(this._lutData,Gs,Ws,Xt,Eo),this.tLUT.minFilter=yt,this.tLUT.magFilter=yt,this.tLUT.wrapS=Fs,this.tLUT.wrapT=Fs,this.tLUT.generateMipmaps=!1,this.tCloudNoise=oc(),this.tCloudDetail=ac(),this._atmoUniforms={tScene:{value:this.sceneRT.texture},tDepth:{value:this.sceneRT.depthTexture},tLUT:{value:this.tLUT},tCloudNoise:{value:this.tCloudNoise},tCloudDetail:{value:this.tCloudDetail},uProj:{value:new La(1,1,0,0)},uCamRot:{value:new hr},uCamPos:{value:new B},uViewProj:{value:new We},uLogFar:{value:Math.log2(4000001)},uSkyDepth:{value:.9999},uAspect:{value:this._width/this._height},uTime:{value:0},uInvRes:{value:new Rt(1/i,1/n)},uAtmoEnabled:{value:1},uIsRingworld:{value:0},uPlanetRadius:{value:2e4},uAtmoHeight:{value:5e3},uHR:{value:900},uHM:{value:340},uMieG:{value:.77},uBetaR:{value:new B(36e-6,88e-6,22e-5)},uMieBeta:{value:48e-6},uAbsorb:{value:new B(32e-7,76e-7,4e-7)},uHazeMult:{value:1},uCloudAlt:{value:440},uCloudBase:{value:300},uCloudThickness:{value:320},uCloudDensity:{value:.108},uCloudScale:{value:960},uCloudCoverage:{value:.44},uCloudColor:{value:new J(16777215)},uGroundBounceColor:{value:new J(4877128)},uSunDir:{value:new B(.5,.4,-.76).normalize()},uSunColor:{value:new J(16768926)},uSunAngularSize:{value:.042},uSunDiscScale:{value:1},uEclipseFactor:{value:0},tSsgi:{value:this._blackTex},uSsgiEnabled:{value:1},uSsgiIntensity:{value:1.05},uSssAoEnabled:{value:1},uLensFlareEnabled:{value:1},uCloudQuality:{value:1},uRingShadowInvMat:{value:new We},uRingShadowParams:{value:new La(0,0,0,0)}},this._ssgiMode=1,this._bloomEnabled=!0,this._fxaaEnabled=!0,this._ssgiPrefilterUniforms={tScene:{value:this.sceneRT.texture},tDepth:{value:this.sceneRT.depthTexture},uSrcInvRes:{value:new Rt(1/i,1/n)},uSkyDepth:this._atmoUniforms.uSkyDepth},this._ssgiPrefilterMat=new Ee({name:"SsgiPrefilterMaterial",uniforms:this._ssgiPrefilterUniforms,vertexShader:bs,fragmentShader:nc,depthTest:!1,depthWrite:!1,toneMapped:!1}),this._ssgiPrefilterQuad=new ma(this._ssgiPrefilterMat),this._ssgiTraceUniforms={tPrefilter:{value:this.ssgiPrefilterRT.texture},tDepth:{value:this.sceneRT.depthTexture},uProj:this._atmoUniforms.uProj,uCamRot:this._atmoUniforms.uCamRot,uCamPos:this._atmoUniforms.uCamPos,uLogFar:this._atmoUniforms.uLogFar,uSkyDepth:this._atmoUniforms.uSkyDepth,uAspect:this._atmoUniforms.uAspect,uHalfInvRes:{value:new Rt(1/d,1/h)},uRayCount:{value:8}},this._ssgiTraceMat=new Ee({name:"SsgiTraceMaterial",uniforms:this._ssgiTraceUniforms,vertexShader:bs,fragmentShader:ic,depthTest:!1,depthWrite:!1,toneMapped:!1}),this._ssgiTraceQuad=new ma(this._ssgiTraceMat),this._ssgiBlurUniforms={tSsgiRaw:{value:this.ssgiRawRT.texture},tDepth:{value:this.sceneRT.depthTexture},uProj:this._atmoUniforms.uProj,uCamRot:this._atmoUniforms.uCamRot,uCamPos:this._atmoUniforms.uCamPos,uLogFar:this._atmoUniforms.uLogFar,uSkyDepth:this._atmoUniforms.uSkyDepth,uHalfInvRes:{value:new Rt(1/d,1/h)}},this._ssgiBlurMat=new Ee({name:"SsgiBlurMaterial",uniforms:this._ssgiBlurUniforms,vertexShader:bs,fragmentShader:rc,depthTest:!1,depthWrite:!1,toneMapped:!1}),this._ssgiBlurQuad=new ma(this._ssgiBlurMat),this._atmoMaterial=new Ee({name:"AtmospherePassMaterial",uniforms:this._atmoUniforms,vertexShader:bs,fragmentShader:sc,depthTest:!0,depthFunc:Jr,depthWrite:!0,toneMapped:!1}),this._atmoQuad=new ma(this._atmoMaterial),this.bloomPass=new Ga(new Rt(i,n),.3,.52,1.24),this.bloomPass.renderToScreen=!1,this.gradeWarpPass=new Xl,this.fxaaPass=new Yl($l),this.fxaaPass.uniforms.resolution.value.set(1/i,1/n),this._pmremGen=new el(e),this._pmremGen.compileCubemapShader(),this._cubeRT=new tl(64,{type:Eo,format:Xt,generateMipmaps:!1,minFilter:yt,magFilter:yt}),this._cubeCamera=new ol(.1,100,this._cubeRT),this._skyEnvScene=new mr,this._skyEnvUniforms={uUp:{value:new B(0,1,0)},uSunDir:{value:new B(0,1,0)},uZenithColor:{value:new J(728120)},uHorizonColor:{value:new J(5013176)},uGroundColor:{value:new J(2041392)},uSunColor:{value:new J(16768926)},uSunVis:{value:1}},this._skyEnvMat=new Ee({uniforms:this._skyEnvUniforms,vertexShader:lc,fragmentShader:cc,side:pr,depthWrite:!1,toneMapped:!1}),this._skyEnvMesh=new Re(new lt(50,24,16),this._skyEnvMat),this._skyEnvScene.add(this._skyEnvMesh),this._envRT=null,this.starFade=1,this._planetSpec=null,this._lastEnvUp=new B(0,1,0),this._lastEnvSun=new B(0,1,0),this._lastEnvEclipse=-1,this._lastEnvAltBlend=-1,this._envTimer=10,this._envDirty=!0,this._scratchUp=new B,this._scratchCamYZ=new Rt,this._scratchViewProj=new We,this._scratchZenith=new J,this._scratchHorizon=new J,this._scratchGround=new J,this._scratchSunTint=new J,this._scratchSkyBlue=new J(7120104),di(this._lutData,2e4,5e3,900,340),this.tLUT.needsUpdate=!0}configurePlanet(e){var b,g,x,w,S,M,A;this._planetSpec=e;const t=(e==null?void 0:e.worldType)==="ringworld_interior",o=Number(((b=e==null?void 0:e.terrain)==null?void 0:b.planetRadius)??(e==null?void 0:e.planetRadius)??(t?26e3:2e4)),a=(e==null?void 0:e.atmosphere)||{},n=!((e==null?void 0:e.exoticWorldType)==="grey_star_void")&&a.enabled!==!1&&!((g=e==null?void 0:e.terrain)!=null&&g.isVacuum),r=Number(a.height??5e3),u=Number(a.HR??900),l=Number(a.HM??340),c=Number(a.mieG??.77),d=Array.isArray(a.betaR)?a.betaR:[36e-6,88e-6,22e-5],h=Number(a.mieBeta??48e-6),m=Array.isArray(a.absorb)?a.absorb:[32e-7,76e-7,4e-7],f=Number(a.cloudBase??Math.round(o*.07)),p=Number(a.cloudThickness??Math.round(o*.072)),v=Number(a.cloudAlt??f+p*.38),y=n?Number(a.cloudDensity??.108):0,T=Number(a.cloudScale??Math.round(o*.23)),_=n?Number(a.cloudCoverage??.44):0;this._atmoUniforms.uAtmoEnabled.value=n?1:0,this._atmoUniforms.uIsRingworld.value=t?1:0,this._atmoUniforms.uPlanetRadius.value=o,this._atmoUniforms.uAtmoHeight.value=r,this._atmoUniforms.uHR.value=u,this._atmoUniforms.uHM.value=l,this._atmoUniforms.uMieG.value=c,this._atmoUniforms.uBetaR.value.set(d[0],d[1],d[2]),this._atmoUniforms.uMieBeta.value=h,this._atmoUniforms.uAbsorb.value.set(m[0],m[1],m[2]),this._atmoUniforms.uCloudAlt.value=v,this._atmoUniforms.uCloudBase.value=f,this._atmoUniforms.uCloudThickness.value=p,this._atmoUniforms.uCloudDensity.value=y,this._atmoUniforms.uCloudScale.value=T,this._atmoUniforms.uCloudCoverage.value=_,this._atmoUniforms.uCloudColor.value.setHex(a.cloudColor??16777215),this._atmoUniforms.uGroundBounceColor.value.setHex(((x=e==null?void 0:e.palette)==null?void 0:x.groundMid)??4877128);const C=((w=e==null?void 0:e.starConfig)==null?void 0:w.sunColor)??((S=e==null?void 0:e.palette)==null?void 0:S.sunColor)??16768926;this._atmoUniforms.uSunColor.value.setHex(C),this._atmoUniforms.uSunAngularSize.value=Number(((M=e==null?void 0:e.starConfig)==null?void 0:M.sunAngularSize)??.042);const P=((A=e==null?void 0:e.starConfig)==null?void 0:A.exoticStarType)||"standard";this._atmoUniforms.uSunDiscScale.value=P!=="standard"?.08:1,di(this._lutData,o,r,u,l),this.tLUT.needsUpdate=!0,this._envDirty=!0}_evalSunTransmittanceJS(e,t,o,a,i,n,r,u,l){const c=o+a,d=o+Math.max(0,e),h=-Math.sqrt(Math.max(0,d*d-o*o))/Math.max(d,1),m=this._atmoUniforms.uIsRingworld.value>.5;let f=1;if(m){const g=Math.max(0,Math.min(1,(t+.38)/.42));f=g*g*(3-2*g)}else{const g=Math.max(0,Math.min(1,(t-(h-.032))/.057));f=g*g*(3-2*g)}if(f<=.001)return[0,0,0];const p=d*t,v=Math.max(0,p*p-(d*d-c*c)),y=Math.max(1,-p+Math.sqrt(v)),T=12,_=y/T,C=Math.sqrt(Math.max(0,1-t*t));let P=0,b=0;for(let g=0;g<T;g++){const x=(g+.5)*_,w=Math.hypot(C*x,d+t*x),S=Math.max(0,w-o);P+=Math.exp(-S/i)*_,b+=Math.exp(-S/n)*_}return[Math.exp(-(P*r.x+b*u*l))*f,Math.exp(-(P*r.y+b*u*l))*f,Math.exp(-(P*r.z+b*u*l))*f]}updateEnvironment(e,t,o,a=1,i=0,n=null,r=null,u=null){var R,L;const l=this._atmoUniforms;l.uSunDir.value.copy(o).normalize(),l.uHazeMult.value=Math.max(.1,Number(a)||1),l.uEclipseFactor.value=Math.max(0,Math.min(1,Number(i)||0));const c=l.uIsRingworld.value>.5,d=l.uPlanetRadius.value,h=l.uAtmoHeight.value,m=l.uAtmoEnabled.value>.5;let f=0;if(c){this._scratchCamYZ.set(t.position.y-d,t.position.z);const G=this._scratchCamYZ.length();f=Math.max(0,d-G),G>1e-4?this._scratchUp.set(0,-this._scratchCamYZ.x/G,-this._scratchCamYZ.y/G):this._scratchUp.set(0,1,0)}else{const G=t.position.length();f=Math.max(0,G-d),G>1e-4?this._scratchUp.copy(t.position).divideScalar(G):this._scratchUp.set(0,1,0)}const p=this._scratchUp.dot(l.uSunDir.value),v=m?Math.max(0,Math.min(1,(f-h*.65)/(h*.55))):1;let y=[1,1,1];m&&f<h*1.4&&(y=this._evalSunTransmittanceJS(f,p,d,h,l.uHR.value,l.uHM.value,l.uBetaR.value,l.uMieBeta.value,l.uHazeMult.value));const T=l.uSunColor.value,_=y[0]*(1-v)+v,C=y[1]*(1-v)+v,P=y[2]*(1-v)+v,b=Math.max(0,1-Math.max(0,p)/.28)*(1-v);this._scratchSunTint.setRGB(T.r*Math.max(.25,_)*(1+.14*b),T.g*Math.max(.18,C)*(1-.12*b),T.b*Math.max(.12,P)*(1-.34*b));const g=1-l.uEclipseFactor.value*.75,x=Math.max(0,Math.min(1,(p+.08)/.32)),w=(.18+.82*x)*(1-v)+v;n&&(n.color.copy(this._scratchSunTint),n.intensity=3.6*g*w);let S=0;if(m&&f<h*1.25){const G=Math.exp(-f/Math.max(1,l.uHR.value)),W=Math.exp(-f/Math.max(1,l.uHM.value)),O=Math.max(0,Math.min(1,(p+.14)/.42))*g,Z=G*l.uHR.value*1.45*O,I=W*l.uHM.value*.28*l.uHazeMult.value*O,N=(l.uBetaR.value.x*Z+l.uMieBeta.value*I)*T.r,H=(l.uBetaR.value.y*Z+l.uMieBeta.value*I)*T.g,U=(l.uBetaR.value.z*Z+l.uMieBeta.value*I)*T.b;S=.2126*N+.7152*H+.0722*U,this._scratchZenith.setRGB(Math.min(1.8,N*1.1+.015),Math.min(1.8,H*1.1+.025),Math.min(1.8,U*1.1+.05)),this._scratchHorizon.setRGB(Math.min(2,N*1.55+.12*b*O+.03),Math.min(2,H*1.45+.06*b*O+.04),Math.min(2,U*1.35+.06))}else this._scratchZenith.setRGB(.02,.03,.06),this._scratchHorizon.setRGB(.04,.06,.11);const M=((L=(R=this._planetSpec)==null?void 0:R.palette)==null?void 0:L.groundMid)??3884114;if(this._scratchGround.setHex(M).multiplyScalar(.18+.35*Math.max(0,p)*g),r){r.color.copy(this._scratchZenith).lerp(this._scratchHorizon,.45);const G=l.uBetaR.value.z>l.uBetaR.value.x*1.15;if(m&&G&&x>.2){const W=Math.min(1,(x-.2)/.8)*(1-v)*.55;r.color.lerp(this._scratchSkyBlue,W)}r.groundColor.copy(this._scratchGround),r.intensity=m?.72+.48*(1-v)*Math.max(.15,x):.35}const A=Math.exp(-S*40),k=1-Math.exp(-Math.max(.001,e||.016)*3);this.starFade+=(A-this.starFade)*k,this.starFade=Math.max(0,Math.min(1,this.starFade)),this._envTimer+=Math.max(0,e||.016);const F=this._lastEnvUp.dot(this._scratchUp)<.994,D=this._lastEnvSun.dot(l.uSunDir.value)<.996,E=Math.abs(this._lastEnvEclipse-l.uEclipseFactor.value)>.04,z=Math.abs(this._lastEnvAltBlend-v)>.06;return u&&(this._envDirty||this._envTimer>.25&&(F||D||E||z))&&(this._rebuildSkyPMREM(u,l.uSunDir.value,w*g),this._lastEnvUp.copy(this._scratchUp),this._lastEnvSun.copy(l.uSunDir.value),this._lastEnvEclipse=l.uEclipseFactor.value,this._lastEnvAltBlend=v,this._envTimer=0,this._envDirty=!1),{starFade:this.starFade,skyLuminance:S}}_rebuildSkyPMREM(e,t,o){const a=this.renderer.getRenderTarget(),i=this._skyEnvUniforms;i.uUp.value.copy(this._scratchUp),i.uSunDir.value.copy(t),i.uZenithColor.value.copy(this._scratchZenith),i.uHorizonColor.value.copy(this._scratchHorizon),i.uGroundColor.value.copy(this._scratchGround),i.uSunColor.value.copy(this._scratchSunTint),i.uSunVis.value=o,this._cubeCamera.update(this.renderer,this._skyEnvScene);const n=this._pmremGen.fromCubemap(this._cubeRT.texture);this._envRT&&this._envRT.dispose(),this._envRT=n,e.environment=n.texture,this.renderer.setRenderTarget(a)}setGraphicsQuality(e={}){if(e.ssgi!==void 0){const t=e.ssgi==="off"?0:e.ssgi==="ultra"?2:1;this._ssgiMode=t,this._ssgiTraceUniforms.uRayCount.value=t===2?14:8}e.ssgiIntensity!==void 0&&(this._atmoUniforms.uSsgiIntensity.value=Math.max(0,Math.min(2.5,Number(e.ssgiIntensity)||0))),e.sssAo!==void 0&&(this._atmoUniforms.uSssAoEnabled.value=e.sssAo?1:0),e.clouds!==void 0&&(this._atmoUniforms.uCloudQuality.value=e.clouds==="low"?0:e.clouds==="ultra"?2:1),e.bloom!==void 0&&(this._bloomEnabled=!!e.bloom),e.lensFlare!==void 0&&(this._atmoUniforms.uLensFlareEnabled.value=e.lensFlare?1:0),e.fxaa!==void 0&&(this._fxaaEnabled=!!e.fxaa)}setRingOccluder(e,t){e&&this._atmoUniforms.uRingShadowInvMat.value.copy(e),t&&this._atmoUniforms.uRingShadowParams.value.copy(t)}setPostParams(e={}){e.bloomStrength!==void 0&&(this.bloomPass.strength=Math.max(0,Number(e.bloomStrength)||0)),this.gradeWarpPass.setUniforms({speedEffect:e.speedEffect,pulseEffect:e.pulseEffect,warpEffect:e.warpEffect,gradeMode:e.gradeMode,vignette:e.vignette,exposure:e.exposure})}setSize(e,t,o=this._pixelRatio){this._width=Math.max(1,e),this._height=Math.max(1,t),this._pixelRatio=Math.max(.5,o||1);const a=Math.max(1,Math.floor(this._width*this._pixelRatio)),i=Math.max(1,Math.floor(this._height*this._pixelRatio)),n=Math.max(1,Math.floor(a*.25)),r=Math.max(1,Math.floor(i*.25)),u=Math.max(1,Math.floor(a*.5)),l=Math.max(1,Math.floor(i*.5));this.sceneRT.setSize(a,i),this.hdrRT.setSize(a,i),this.ldrRT.setSize(a,i),this.ssgiPrefilterRT.setSize(n,r),this.ssgiRawRT.setSize(u,l),this.ssgiBlurRT.setSize(u,l),this.bloomPass.setSize(a,i),this.fxaaPass.uniforms.resolution.value.set(1/a,1/i),this._atmoUniforms.uAspect.value=this._width/this._height,this._atmoUniforms.uInvRes.value.set(1/a,1/i),this._ssgiPrefilterUniforms.uSrcInvRes.value.set(1/a,1/i),this._ssgiTraceUniforms.uHalfInvRes.value.set(1/u,1/l),this._ssgiBlurUniforms.uHalfInvRes.value.set(1/u,1/l),this.gradeWarpPass.setUniforms({aspect:this._width/this._height})}render(e,t,o=0){const a=(Number(o||0)%3600+3600)%3600;t.updateMatrixWorld();const i=t.projectionMatrix.elements,n=this._atmoUniforms;n.uProj.value.set(1/i[0],1/i[5],i[8],i[9]),n.uCamRot.value.setFromMatrix4(t.matrixWorld),n.uCamPos.value.copy(t.position),this._scratchViewProj.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.uViewProj.value.copy(this._scratchViewProj),n.uLogFar.value=Math.log2(Math.max(10,t.far)+1),n.uAspect.value=t.aspect||this._width/this._height,n.uTime.value=a,this.gradeWarpPass.setUniforms({time:a,aspect:n.uAspect.value});const r=this.renderer.getRenderTarget(),u=t.layers.mask,l=this.renderer.autoClear,c=e.background,d=this.renderer.shadowMap.autoUpdate;t.layers.set(0),this.renderer.setRenderTarget(this.sceneRT),this.renderer.clear(!0,!0,!0),this.renderer.render(e,t),this._ssgiMode>0&&n.uSsgiIntensity.value>.001?(this.renderer.setRenderTarget(this.ssgiPrefilterRT),this.renderer.clear(!0,!1,!1),this._ssgiPrefilterQuad.render(this.renderer),this.renderer.setRenderTarget(this.ssgiRawRT),this.renderer.clear(!0,!1,!1),this._ssgiTraceQuad.render(this.renderer),this.renderer.setRenderTarget(this.ssgiBlurRT),this.renderer.clear(!0,!1,!1),this._ssgiBlurQuad.render(this.renderer),n.tSsgi.value=this.ssgiBlurRT.texture,n.uSsgiEnabled.value=1):(n.tSsgi.value=this._blackTex,n.uSsgiEnabled.value=0),this.renderer.setRenderTarget(this.hdrRT),this.renderer.clear(!0,!0,!1),this._atmoQuad.render(this.renderer),t.layers.set(1),e.background=null,this.renderer.shadowMap.autoUpdate=!1,this.renderer.autoClear=!1,this.renderer.render(e,t),this.renderer.autoClear=l,this.renderer.shadowMap.autoUpdate=d,e.background=c,t.layers.mask=u,this._bloomEnabled&&this.bloomPass.strength>.001&&this.bloomPass.render(this.renderer,this.hdrRT,this.hdrRT,.016,!1),this._fxaaEnabled?(this.gradeWarpPass.render(this.renderer,this.hdrRT,this.ldrRT),this.fxaaPass.renderToScreen=r===null,this.fxaaPass.render(this.renderer,r,this.ldrRT,.016,!1)):this.gradeWarpPass.render(this.renderer,this.hdrRT,r),this.renderer.setRenderTarget(r)}dispose(){this.sceneRT.dispose(),this.hdrRT.dispose(),this.ldrRT.dispose(),this.ssgiPrefilterRT.dispose(),this.ssgiRawRT.dispose(),this.ssgiBlurRT.dispose(),this._blackTex.dispose(),this.tLUT.dispose(),this.tCloudNoise.dispose(),this.tCloudDetail.dispose(),this._ssgiPrefilterMat.dispose(),this._ssgiPrefilterQuad.dispose(),this._ssgiTraceMat.dispose(),this._ssgiTraceQuad.dispose(),this._ssgiBlurMat.dispose(),this._ssgiBlurQuad.dispose(),this._atmoMaterial.dispose(),this._atmoQuad.dispose(),this.bloomPass.dispose(),this.gradeWarpPass.dispose(),this.fxaaPass.dispose(),this._envRT&&this._envRT.dispose(),this._cubeRT.dispose(),this._pmremGen.dispose(),this._skyEnvMesh.geometry.dispose(),this._skyEnvMat.dispose()}}const dc=185e3,xs=new B(0,1,0),hc=new B(0,0,1),It=`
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
`,ft=`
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
`,mc=`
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
`,pc=`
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
`,fc=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,hi=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,an=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,mi=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,vc=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,pi=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,gc=`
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
`,yc=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,bc=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,fi=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,xc=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,_c=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,wc=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,Mc=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,vi=`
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
`,gi=`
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
`,Sc=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,Cc=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,Tc=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,yi=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,Pc=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}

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
`,Ac=`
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
`,kc=`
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
`;function Rn(s){let e=0,t=0;for(const c of s)e+=c.attributes.position.count,t+=c.index?c.index.count:c.attributes.position.count;const o=new Float32Array(e*3),a=new Float32Array(e*3),i=new Float32Array(e*2),n=new Uint32Array(t);let r=0,u=0;for(const c of s){const d=c.attributes.position,h=c.attributes.normal,m=c.attributes.uv,f=d.count;if(o.set(d.array,r*3),h&&a.set(h.array,r*3),m&&i.set(m.array,r*2),c.index){const p=c.index.array;for(let v=0;v<p.length;v++)n[u+v]=p[v]+r;u+=p.length}else{for(let p=0;p<f;p++)n[u+p]=r+p;u+=f}r+=f}const l=new it;return l.setAttribute("position",new Se(o,3)),l.setAttribute("normal",new Se(a,3)),l.setAttribute("uv",new Se(i,2)),l.setIndex(new Se(n,1)),l}function zc(){const o=[];for(let i=0;i<2;i++){const n=i*Math.PI,r=2329,u=new Float32Array(r*3),l=new Float32Array(r*2),c=[];let d=0,h=0;for(let p=0;p<=136;p++){const v=p/136,y=n+v*Math.PI*3.45,T=11500+Math.pow(v,1.32)*98e3,_=(4800+v*27e3)*Math.sin(Math.pow(v,.72)*Math.PI*.92+.14),C=Math.sin(v*8.5+n)*(4200+v*10500);for(let P=0;P<=16;P++){const b=P/16,g=(b-.5)*2,x=T+g*_,w=C+g*4200*Math.cos(v*5.2+n);u[d++]=x*Math.cos(y),u[d++]=x*Math.sin(y),u[d++]=w,l[h++]=v,l[h++]=b}}const m=17;for(let p=0;p<136;p++)for(let v=0;v<16;v++){const y=p*m+v,T=y+1,_=(p+1)*m+v,C=_+1;c.push(y,_,T,T,_,C)}const f=new it;f.setAttribute("position",new Se(u,3)),f.setAttribute("uv",new Se(l,2)),f.setIndex(c),f.computeVertexNormals(),o.push(f)}const a=Rn(o);for(const i of o)i.dispose();return a}function Rc(){const s=new Oa(1,1),e=s.attributes.position;for(let t=0;t<e.count;t++){const o=e.getX(t),a=e.getY(t),i=e.getZ(t),n=Math.atan2(i,o),r=.85+.28*Math.sin(n*3+a*2.4)+.16*Math.cos(n*5-o*3.1);let u=a*.42;a>.15?u=.26+(a-.15)*.18:a<-.1&&(u=a*(.68+.36*Math.abs(Math.sin(o*4.7+i*5.3)))),e.setXYZ(t,o*r,u,i*r)}return s.computeVertexNormals(),s}function Bc(s,e,t,o=220){const i=(o+1)*7,n=new Float32Array(i*3),r=new Float32Array(i*2),u=[];let l=0,c=0;for(let m=0;m<=o;m++){const f=m/o,p=f*Math.PI*2,v=Math.sin(p*5)*.55+Math.cos(p*9+.8)*.35+Math.sin(p*14)*.18,y=Math.sin(p*7+.4)*t,T=s+v*t*.45;for(let _=0;_<=6;_++){const C=_/6,P=T+C*e,b=y+(C-.35)*t*(1.2+.5*Math.cos(p*4));n[l++]=P*Math.cos(p),n[l++]=b,n[l++]=P*Math.sin(p),r[c++]=f,r[c++]=C}}const d=7;for(let m=0;m<o;m++)for(let f=0;f<6;f++){const p=m*d+f,v=p+1,y=(m+1)*d+f,T=y+1;u.push(p,y,v,v,y,T)}const h=new it;return h.setAttribute("position",new Se(n,3)),h.setAttribute("uv",new Se(r,2)),h.setIndex(u),h.computeVertexNormals(),h}function bi(s,e,t,o=64,a=40){const i=(a+1)*(o+1),n=new Float32Array(i*3),r=new Float32Array(i*2),u=[];let l=0,c=0;for(let m=0;m<=a;m++){const f=m/a,p=(f-.5)*2,v=t+(e-t)*Math.pow(Math.abs(p),1.85),y=f*s;for(let T=0;T<=o;T++){const _=T/o,C=_*Math.PI*2;n[l++]=v*Math.cos(C),n[l++]=y,n[l++]=v*Math.sin(C),r[c++]=_,r[c++]=f}}const d=o+1;for(let m=0;m<a;m++)for(let f=0;f<o;f++){const p=m*d+f,v=p+1,y=(m+1)*d+f,T=y+1;u.push(p,y,v,v,y,T)}const h=new it;return h.setAttribute("position",new Se(n,3)),h.setAttribute("uv",new Se(r,2)),h.setIndex(u),h.computeVertexNormals(),h}function sn(s,e,t,o,a=96){const i=(a+1)*2,n=new Float32Array(i*3),r=new Float32Array(i*2),u=[];let l=0,c=0;for(let h=0;h<=a;h++){const m=h/a,f=t+(o-t)*m,p=Math.cos(f),v=Math.sin(f),y=Math.sin(m*Math.PI*5)*e*.35;n[l++]=(s-e+y)*p,n[l++]=Math.sin(m*Math.PI*3)*e*.2,n[l++]=(s-e+y)*v,r[c++]=m,r[c++]=0,n[l++]=(s+e+y)*p,n[l++]=Math.sin(m*Math.PI*3)*e*.2,n[l++]=(s+e+y)*v,r[c++]=m,r[c++]=1}for(let h=0;h<a;h++){const m=h*2,f=m+1,p=m+2,v=m+3;u.push(m,p,f,f,p,v)}const d=new it;return d.setAttribute("position",new Se(n,3)),d.setAttribute("uv",new Se(r,2)),d.setIndex(u),d.computeVertexNormals(),d}class Ec{constructor(e){this.scene=e,this.group=new Me,this.group.name="ExoticSkyBodiesGroup",this.scene&&this.scene.add(this.group),this.starType="standard",this.worldType="standard",this.starGroup=null,this.worldGroup=null,this._disposables=[],this._timeUniforms=[],this._sunUniforms=[],this._animables=[],this._sunDir=new B(.5,.4,-.76).normalize(),this._forwardScratch=new B,this._rightScratch=new B,this._upScratch=new B,this._basisMat=new We}_track(e){return e&&this._disposables.push(e),e}_makeMat(e){var o,a;const t=new Ee({toneMapped:!1,...e});return(o=t.uniforms)!=null&&o.uTime&&this._timeUniforms.push(t.uniforms.uTime),(a=t.uniforms)!=null&&a.uSunDir&&this._sunUniforms.push(t.uniforms.uSunDir),this._track(t)}_clear(){for(const e of this._disposables)e&&typeof e.dispose=="function"&&e.dispose();for(this._disposables.length=0,this._timeUniforms.length=0,this._sunUniforms.length=0,this._animables.length=0;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.starGroup=null,this.worldGroup=null}loadSystem(e){var r,u,l,c;this._clear(),this.scene&&!this.group.parent&&this.scene.add(this.group),this.starType=((r=e==null?void 0:e.starConfig)==null?void 0:r.exoticStarType)||"standard",this.worldType=(e==null?void 0:e.exoticWorldType)||"standard";const t=(e==null?void 0:e.seed)||"YG-4092",o=Fo(`${t}:exoticSky`),a=Number((e==null?void 0:e.planetRadius)??((u=e==null?void 0:e.terrain)==null?void 0:u.planetRadius)??4600),i=((l=e==null?void 0:e.starConfig)==null?void 0:l.sunColor)??((c=e==null?void 0:e.palette)==null?void 0:c.sunColor)??16768926,n=new J(i);this.starType!=="standard"&&(this.starGroup=new Me,this.starGroup.name=`ExoticStar_${this.starType}`,this.group.add(this.starGroup),this._buildExoticStar(this.starType,o)),this.worldType!=="standard"&&(this.worldGroup=new Me,this.worldGroup.name=`ExoticWorld_${this.worldType}`,this.group.add(this.worldGroup),this._buildExoticWorld(this.worldType,a,n,o))}_buildExoticStar(e,t){switch(e){case"red_giant":this._buildRedGiant();break;case"white_dwarf_nebula":this._buildWhiteDwarfNebula();break;case"pulsar_magnetar":this._buildPulsarMagnetar();break;case"roche_vampire_binary":this._buildRocheVampireBinary();break;case"foil_collapsing_star":this._buildFoilCollapsingStar();break;case"quasar_whitehole":this._buildQuasarWhitehole();break}}_buildRedGiant(){const e=this._track(new lt(38e3,96,64)),t=this._makeMat({name:"ExoticRedGiantCore",uniforms:{uTime:{value:0}},vertexShader:ft,fragmentShader:fc}),o=new Re(e,t);o.frustumCulled=!1,o.renderOrder=3,this.starGroup.add(o);const a=this._track(new lt(56e3,64,48)),i=this._makeMat({name:"ExoticRedGiantCorona",uniforms:{uTime:{value:0},uCoreRatio:{value:38e3/56e3}},vertexShader:ft,fragmentShader:hi,transparent:!0,blending:Be,depthWrite:!1,side:la}),n=new Re(a,i);n.frustumCulled=!1,n.renderOrder=4,this.starGroup.add(n);const r=this._track(new lt(76e3,48,32)),u=this._makeMat({name:"ExoticRedGiantOuterHalo",uniforms:{uTime:{value:0},uCoreRatio:{value:38e3/76e3}},vertexShader:ft,fragmentShader:hi,transparent:!0,blending:Be,depthWrite:!1,side:la}),l=new Re(r,u);l.frustumCulled=!1,l.renderOrder=5,this.starGroup.add(l),this._animables.push(c=>{o.rotation.y=c*.015,n.rotation.y=-c*.01})}_buildWhiteDwarfNebula(){const e=this._track(new lt(4200,48,32)),t=this._makeMat({name:"ExoticWhiteDwarfCore",uniforms:{uTime:{value:0}},vertexShader:ft,fragmentShader:an}),o=new Re(e,t);o.frustumCulled=!1,o.renderOrder=3,this.starGroup.add(o);const a=new Me;a.rotation.set(.52,.25,-.35),this.starGroup.add(a);const i=[{r:24e3,scale:[1,1.18,.92],colA:[.12,2.25,2.85],colB:[.32,2.75,1.65],op:.95,seed:1.3,tilt:[0,0,0]},{r:34500,scale:[1.14,.9,1.06],colA:[2.55,.28,1.45],colB:[2.85,.92,.35],op:.78,seed:4.7,tilt:[.38,-.25,.2]},{r:46e3,scale:[1.04,1.08,1],colA:[.55,.35,2.45],colB:[.22,1.65,2.65],op:.56,seed:8.9,tilt:[-.28,.42,-.15]}],n=[];for(const r of i){const u=this._track(new lt(r.r,64,48)),l=this._makeMat({name:"ExoticPlanetaryNebulaShell",uniforms:{uTime:{value:0},uColorA:{value:new B(...r.colA)},uColorB:{value:new B(...r.colB)},uOpacity:{value:r.op},uSeed:{value:r.seed}},vertexShader:ft,fragmentShader:mi,transparent:!0,blending:Be,depthWrite:!1,side:ze}),c=new Re(u,l);c.scale.set(...r.scale),c.rotation.set(...r.tilt),c.frustumCulled=!1,c.renderOrder=4,a.add(c),n.push(c)}this._animables.push(r=>{a.rotation.y=.25+r*.012,n[0]&&(n[0].rotation.z=r*.018),n[1]&&(n[1].rotation.z=.2-r*.014)})}_buildPulsarMagnetar(){const e=new Me;e.rotation.set(.42,0,-.24),this.starGroup.add(e);const t=new Me;e.add(t);const o=new Me;o.rotation.set(.55,0,.18),t.add(o);const a=this._track(new lt(3500,48,32)),i=this._makeMat({name:"ExoticPulsarCore",uniforms:{uTime:{value:0}},vertexShader:ft,fragmentShader:vc}),n=new Re(a,i);n.frustumCulled=!1,n.renderOrder=3,o.add(n);const r=14e4,u=this._track(new vo(12500,950,r,36,16,!0));u.translate(0,r*.5+2800,0);const l=this._makeMat({name:"ExoticPulsarBeam",uniforms:{uTime:{value:0},uColorCore:{value:new B(2.8,4.4,6.2)},uColorEdge:{value:new B(.55,.28,2.8)},uSpeed:{value:14},uStrength:{value:1.4}},vertexShader:ft,fragmentShader:pi,transparent:!0,blending:Be,depthWrite:!1,side:ze}),c=new Re(u,l);c.frustumCulled=!1,c.renderOrder=4,o.add(c);const d=new Re(u,l);d.rotation.x=Math.PI,d.frustumCulled=!1,d.renderOrder=4,o.add(d);const h=[],m=[{rMax:44e3,count:8,tube:290},{rMax:7e4,count:6,tube:360}];for(const y of m)for(let T=0;T<y.count;T++){const _=T/y.count*Math.PI*2+(y.rMax>5e4?.25:0),C=Math.cos(_),P=Math.sin(_),b=[],g=28,x=.24,w=Math.PI-.24;for(let M=0;M<=g;M++){const A=x+(w-x)*(M/g),k=Math.sin(A),F=y.rMax*k*k;b.push(new B(F*k*C,F*Math.cos(A),F*k*P))}const S=new wo(b);h.push(new Qa(S,36,y.tube,8,!1))}const f=this._track(Rn(h));for(const y of h)y.dispose();const p=this._makeMat({name:"ExoticPulsarDipoleArcs",uniforms:{uTime:{value:0}},vertexShader:ft,fragmentShader:gc,transparent:!0,blending:Be,depthWrite:!1,side:ze}),v=new Re(f,p);v.frustumCulled=!1,v.renderOrder=4,o.add(v),this._animables.push(y=>{t.rotation.y=y*2.8})}_buildRocheVampireBinary(){const e=new Me;e.rotation.set(.44,0,-.14),this.starGroup.add(e);const t=this._track(new lt(24e3,72,48)),o=this._makeMat({name:"ExoticRocheDonorStar",uniforms:{uTime:{value:0}},vertexShader:mc,fragmentShader:yc}),a=new Re(t,o);a.position.set(-32e3,0,0),a.frustumCulled=!1,a.renderOrder=3,e.add(a);const i=this._track(new lt(4600,48,32)),n=this._makeMat({name:"ExoticRocheCompanionStar",uniforms:{uTime:{value:0}},vertexShader:ft,fragmentShader:an}),r=new Re(i,n);r.position.set(44e3,0,0),r.frustumCulled=!1,r.renderOrder=3,e.add(r);const u=this._track(new Zo(5600,29e3,128,6));u.rotateX(-Math.PI/2);const l=this._makeMat({name:"ExoticRocheAccretionDisk",uniforms:{uTime:{value:0},uInnerR:{value:5600},uOuterR:{value:29e3},uColorInner:{value:new B(2.8,4.2,5.8)},uColorMid:{value:new B(.45,1.95,3.6)},uColorOuter:{value:new B(2.5,.78,.22)},uSpinSpeed:{value:2.1},uHotSpotAngle:{value:2.35}},vertexShader:ft,fragmentShader:fi,transparent:!0,blending:Be,depthWrite:!1,side:ze}),c=new Re(u,l);c.position.copy(r.position),c.frustumCulled=!1,c.renderOrder=4,e.add(c);const d=new wo([new B(-9e3,0,0),new B(2500,600,2400),new B(14500,900,8200),new B(23500,400,13e3),new B(32500,0,11500)]),h=this._track(new Qa(d,64,1550,14,!1)),m=this._track(new Qa(d,64,3400,14,!1)),f=this._makeMat({name:"ExoticRocheL1Stream",uniforms:{uTime:{value:0}},vertexShader:ft,fragmentShader:bc,transparent:!0,blending:Be,depthWrite:!1,side:ze}),p=new Re(h,f);p.frustumCulled=!1,p.renderOrder=4,e.add(p);const v=new Re(m,f);v.frustumCulled=!1,v.renderOrder=5,e.add(v),this._animables.push(y=>{e.rotation.y=Math.sin(y*.08)*.22})}_buildFoilCollapsingStar(){const e=new Me;e.rotation.set(.36,-.18,.12),this.starGroup.add(e);const t=this._track(new lt(12500,64,48)),o=this._makeMat({name:"ExoticFoilCollapsingCore",uniforms:{uTime:{value:0}},vertexShader:ft,fragmentShader:xc}),a=new Re(t,o);a.frustumCulled=!1,a.renderOrder=3,e.add(a);const i=this._track(zc()),n=this._makeMat({name:"ExoticVanGoghSpiralSheet",uniforms:{uTime:{value:0}},vertexShader:pc,fragmentShader:_c,transparent:!0,blending:Be,depthWrite:!1,side:ze}),r=new Re(i,n);r.frustumCulled=!1,r.renderOrder=4,e.add(r),this._animables.push(u=>{r.rotation.z=u*.035,a.rotation.y=u*.08})}_buildQuasarWhitehole(){const e=new Me;e.rotation.set(.42,0,-.26),this.starGroup.add(e);const t=this._track(new lt(7600,64,48)),o=this._makeMat({name:"ExoticQuasarCore",uniforms:{uTime:{value:0}},vertexShader:ft,fragmentShader:an}),a=new Re(t,o);a.frustumCulled=!1,a.renderOrder=3,e.add(a);const i=this._track(new lt(16500,48,32)),n=this._makeMat({name:"ExoticQuasarHalo",uniforms:{uTime:{value:0},uColorA:{value:new B(1.6,3.4,4.8)},uColorB:{value:new B(2.8,1.8,4.2)},uOpacity:{value:.9},uSeed:{value:2.1}},vertexShader:ft,fragmentShader:mi,transparent:!0,blending:Be,depthWrite:!1,side:ze}),r=new Re(i,n);r.frustumCulled=!1,r.renderOrder=4,e.add(r);const u=this._track(new Zo(8400,62e3,144,10));u.rotateX(-Math.PI/2);const l=this._makeMat({name:"ExoticQuasarAccretionDisk",uniforms:{uTime:{value:0},uInnerR:{value:8400},uOuterR:{value:62e3},uColorInner:{value:new B(4.5,3.4,1.35)},uColorMid:{value:new B(3.1,.65,2.25)},uColorOuter:{value:new B(.95,.25,2.65)},uSpinSpeed:{value:2.6},uHotSpotAngle:{value:-10}},vertexShader:ft,fragmentShader:fi,transparent:!0,blending:Be,depthWrite:!1,side:ze}),c=new Re(u,l);c.frustumCulled=!1,c.renderOrder=4,e.add(c);const d=16e4,h=this._track(new vo(16500,1400,d,36,18,!0));h.translate(0,d*.5+5200,0);const m=this._makeMat({name:"ExoticQuasarPolarJet",uniforms:{uTime:{value:0},uColorCore:{value:new B(3.4,5,6.5)},uColorEdge:{value:new B(1.4,.38,3.2)},uSpeed:{value:16},uStrength:{value:1.55}},vertexShader:ft,fragmentShader:pi,transparent:!0,blending:Be,depthWrite:!1,side:ze}),f=new Re(h,m);f.frustumCulled=!1,f.renderOrder=5,e.add(f);const p=new Re(h,m);p.rotation.x=Math.PI,p.frustumCulled=!1,p.renderOrder=5,e.add(p),this._animables.push(v=>{c.rotation.y=v*.14,f.rotation.y=v*.4,p.rotation.y=-v*.4})}_buildExoticWorld(e,t,o,a){switch(e){case"shattered_roche_planet":this._buildShatteredRochePlanet(t,o,a);break;case"hourglass_twins":this._buildHourglassTwins(t,o);break;case"brittle_blackhole_core":this._buildBrittleBlackholeCore(t,o);break;case"eyeball_planet":this._buildEyeballPlanet(t);break;case"grey_star_void":this._buildGreyStarVoid(a);break}}_buildShatteredRochePlanet(e,t,o){const a=new Me;a.rotation.set(.38,.25,-.22),this.worldGroup.add(a);const i=220,n=this._track(Rc()),r=this._makeMat({name:"ExoticRocheCrustIslands",uniforms:{uSunDir:{value:this._sunDir.clone()},uSunColor:{value:t.clone()},uTime:{value:0}},vertexShader:ft,fragmentShader:wc}),u=new Do(n,r,i);u.frustumCulled=!1,u.renderOrder=2;const l=new sl,c=new B;for(let b=0;b<i;b++){const g=b/i,x=b<145?-.35+g/.66*Math.PI*1.45+(o()-.5)*.18:o()*Math.PI*2,w=e*(1.18+Math.pow(o(),.9)*.77),S=(o()-.5)*e*(.14+.16*(w/e-1.18));l.position.set(Math.cos(x)*w,S,Math.sin(x)*w),c.copy(l.position).normalize(),l.quaternion.setFromUnitVectors(xs,c),l.rotateY(o()*Math.PI*2);const M=e*(.028+Math.pow(o(),1.8)*.068),A=M*(.45+o()*.55);l.scale.set(M,A,M*(.72+o()*.55)),l.updateMatrix(),u.setMatrixAt(b,l.matrix)}u.instanceMatrix.needsUpdate=!0,a.add(u);const d=1400,h=new Float32Array(d*3),m=new Float32Array(d),f=new Float32Array(d);for(let b=0;b<d;b++){const g=o()*Math.PI*2,x=e*(1.16+o()*.82),w=(o()-.5)*e*.24;h[b*3]=Math.cos(g)*x,h[b*3+1]=w,h[b*3+2]=Math.sin(g)*x,m[b]=14+o()*44,f[b]=o()*Math.PI*2}const p=this._track(new it);p.setAttribute("position",new Se(h,3)),p.setAttribute("aSize",new Se(m,1)),p.setAttribute("aPhase",new Se(f,1));const v=this._makeMat({name:"ExoticRocheEmberClouds",uniforms:{uTime:{value:0},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1},uColorA:{value:new B(2.4,.35,.04)},uColorB:{value:new B(4,1.85,.38)}},vertexShader:vi,fragmentShader:gi,transparent:!0,blending:Be,depthWrite:!1}),y=new Ka(p,v);y.frustumCulled=!1,y.renderOrder=3,a.add(y);const T=[sn(e*1.21,e*.042,-.4,Math.PI*1.15),sn(e*1.36,e*.055,.3,Math.PI*1.65),sn(e*1.56,e*.048,-.9,Math.PI*.85)],_=this._track(Rn(T));for(const b of T)b.dispose();const C=this._makeMat({name:"ExoticRocheMagmaHaloArcs",uniforms:{uTime:{value:0}},vertexShader:ft,fragmentShader:Mc,transparent:!0,blending:Be,depthWrite:!1,side:ze}),P=new Re(_,C);P.frustumCulled=!1,P.renderOrder=3,a.add(P),this._animables.push(b=>{a.rotation.y=.25+b*.012})}_buildHourglassTwins(e,t){const o=new B(.42,.78,-.46).normalize(),a=e*3.6,i=e*.78,n=o.clone().multiplyScalar(a),r=this._track(new lt(i,72,48)),u=this._makeMat({name:"ExoticHourglassSisterPlanet",uniforms:{uSunDir:{value:this._sunDir.clone()},uSunColor:{value:t.clone()},uTwinAxis:{value:o.clone().negate()},uTime:{value:0}},vertexShader:ft,fragmentShader:Sc}),l=new Re(r,u);l.position.copy(n),l.frustumCulled=!1,l.renderOrder=2,this.worldGroup.add(l);const c=e*.94,h=a-i*.94-c,m=new Me;m.position.copy(o).multiplyScalar(c),m.quaternion.setFromUnitVectors(xs,o),this.worldGroup.add(m);const f=this._track(bi(h,e*.44,e*.13)),p=this._track(bi(h,e*.22,e*.065)),v=this._makeMat({name:"ExoticHourglassVortexBridge",uniforms:{uTime:{value:0}},vertexShader:ft,fragmentShader:Cc,transparent:!0,blending:Be,depthWrite:!1,side:ze}),y=new Re(f,v);y.frustumCulled=!1,y.renderOrder=3,m.add(y);const T=new Re(p,v);T.frustumCulled=!1,T.renderOrder=4,m.add(T);const _=900,C=new Float32Array(_*3),P=new Float32Array(_),b=new Float32Array(_),g=Fo("hourglass:bridge");for(let M=0;M<_;M++){const A=g(),k=(A-.5)*2,F=(e*.06+e*.28*Math.pow(Math.abs(k),1.8))*(.3+g()*.7),D=g()*Math.PI*2;C[M*3]=Math.cos(D)*F,C[M*3+1]=A*h,C[M*3+2]=Math.sin(D)*F,P[M]=12+g()*32,b[M]=g()*Math.PI*2}const x=this._track(new it);x.setAttribute("position",new Se(C,3)),x.setAttribute("aSize",new Se(P,1)),x.setAttribute("aPhase",new Se(b,1));const w=this._makeMat({name:"ExoticHourglassSandParticles",uniforms:{uTime:{value:0},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1},uColorA:{value:new B(2.5,1.55,.52)},uColorB:{value:new B(.45,2.4,3.2)}},vertexShader:vi,fragmentShader:gi,transparent:!0,blending:Be,depthWrite:!1}),S=new Ka(x,w);S.frustumCulled=!1,S.renderOrder=4,m.add(S),this._animables.push(M=>{S.rotation.y=M*.28})}_buildBrittleBlackholeCore(e,t){const o=e*2.6,a=e*.24,i=this._track(new lt(a,64,48)),n=this._makeMat({name:"ExoticVolcanicLanternMoon",uniforms:{uSunDir:{value:this._sunDir.clone()},uSunColor:{value:t.clone()},uTime:{value:0}},vertexShader:ft,fragmentShader:Tc}),r=new Re(i,n);r.frustumCulled=!1,r.renderOrder=2,this.worldGroup.add(r);const u=this._track(new lt(e*1.028,64,48)),l=this._makeMat({name:"ExoticBrittleHorizonRifts",uniforms:{uTime:{value:0},uMode:{value:0}},vertexShader:ft,fragmentShader:yi,transparent:!0,blending:Be,depthWrite:!1,side:ze}),c=new Re(u,l);c.frustumCulled=!1,c.renderOrder=3,this.worldGroup.add(c);const d=this._track(new Zo(e*1.03,e*1.24,128,2));d.rotateX(-Math.PI/2);const h=this._makeMat({name:"ExoticBrittleLensingRing",uniforms:{uTime:{value:0},uMode:{value:1}},vertexShader:ft,fragmentShader:yi,transparent:!0,blending:Be,depthWrite:!1,side:ze}),m=new Re(d,h);m.rotation.set(.32,0,-.22),m.frustumCulled=!1,m.renderOrder=3,this.worldGroup.add(m);const f=new Re(d,h);f.rotation.set(-.48,.85,.34),f.frustumCulled=!1,f.renderOrder=3,this.worldGroup.add(f),this._animables.push(p=>{const v=.55+p*.032,y=.42+Math.sin(v*1)*.28,T=Math.cos(y);r.position.set(T*Math.sin(v)*o,Math.sin(y)*o,-T*Math.cos(v)*o),r.rotation.y=p*.05,m.rotation.y=p*.04,f.rotation.y=.85-p*.03})}_buildEyeballPlanet(e){const t=new Me;this.worldGroup.add(t);const o=[{r:e*1.024,h:e*.075,amp:e*.026,idx:0},{r:e*1.034,h:e*.105,amp:e*.034,idx:1}];for(const a of o){const i=this._track(Bc(a.r,a.h,a.amp)),n=this._makeMat({name:"ExoticEyeballTerminatorAurora",uniforms:{uTime:{value:0},uLayer:{value:a.idx}},vertexShader:ft,fragmentShader:Pc,transparent:!0,blending:Be,depthWrite:!1,side:ze}),r=new Re(i,n);r.frustumCulled=!1,r.renderOrder=3,t.add(r)}this._animables.push(()=>{t.quaternion.setFromUnitVectors(xs,this._sunDir)})}_buildGreyStarVoid(e){const o=new Float32Array(2700),a=new Float32Array(900),i=12e5;for(let c=0;c<900;c++){const d=e()*2-1,h=e()*Math.PI*2,m=Math.sqrt(Math.max(0,1-d*d));o[c*3]=m*Math.cos(h)*i,o[c*3+1]=d*i,o[c*3+2]=m*Math.sin(h)*i,a[c]=1.1+Math.pow(e(),2.6)*1.9}const n=this._track(new it);n.setAttribute("position",new Se(o,3)),n.setAttribute("aSize",new Se(a,1));const r={value:1},u=this._makeMat({name:"ExoticGreyStarVoidEnhancer",uniforms:{uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1},uFade:r},vertexShader:Ac,fragmentShader:kc,transparent:!0,blending:Be,depthWrite:!1}),l=new Ka(n,u);l.frustumCulled=!1,l.renderOrder=-1,this.worldGroup.add(l),this._animables.push((c,d,h)=>{r.value=.35+.65*d,h&&l.position.copy(h)})}update(e,t,o=1,a=null){const i=(Number(e||0)%3600+3600)%3600,n=Math.max(0,Math.min(1,Number(o??1)));t&&t.lengthSq()>1e-6&&this._sunDir.copy(t).normalize();for(const r of this._timeUniforms)r.value=i;for(const r of this._sunUniforms)r.value.copy(this._sunDir);if(this.starGroup){a?this.starGroup.position.copy(a):this.starGroup.position.set(0,0,0),this.starGroup.position.addScaledVector(this._sunDir,dc),this._forwardScratch.copy(this._sunDir).negate();const r=Math.abs(this._forwardScratch.y)<.94?xs:hc;this._rightScratch.crossVectors(r,this._forwardScratch).normalize(),this._upScratch.crossVectors(this._forwardScratch,this._rightScratch).normalize(),this._basisMat.makeBasis(this._rightScratch,this._upScratch,this._forwardScratch),this.starGroup.quaternion.setFromRotationMatrix(this._basisMat)}for(const r of this._animables)r(i,n,a)}dispose(){this._clear(),this.scene&&this.group&&this.scene.remove(this.group)}}const xa=6e3,nn=15e5,Bn=75e3,va=102e3,rs=158e3,Vn=`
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
`,Dc=`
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
`,Fc=`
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
`,rn=`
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
`,Nc=`
#include <common>
#include <logdepthbuf_pars_fragment>

${Vn}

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
  if (r < ${va.toFixed(1)} || r > ${rs.toFixed(1)}) return 0.0;
  float u = (r - ${va.toFixed(1)}) / ${(rs-va).toFixed(1)};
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
`,Ic=`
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
`,Lc=`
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
  if (r < ${va.toFixed(1)} || r > ${rs.toFixed(1)}) discard;

  float u = (r - ${va.toFixed(1)}) / ${(rs-va).toFixed(1)};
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
    shadow = smoothstep(${(Bn*.985).toFixed(1)}, ${(Bn*1.015).toFixed(1)}, dPerp);
  }

  // Forward scattering when backlit
  vec3 rd = normalize(vWorldPos - cameraPosition);
  float mu = dot(rd, normalize(uSunDir));
  float forwardScatter = pow(max(mu, 0.0), 8.0) * 1.85;

  vec3 baseCol = mix(uRingTintA, uRingTintB, 0.5 + 0.5 * sin(u * 38.0 + 0.7));
  vec3 col = baseCol * uSunColor * ((1.05 + forwardScatter) * shadow + 0.012);

  gl_FragColor = vec4(col, alpha);
}
`,Gc=`
#include <common>
#include <logdepthbuf_pars_fragment>

${Vn}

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
`,Wc=`
#include <common>
#include <logdepthbuf_pars_fragment>

${Vn}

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
`;function xi(s,e,t){let o=0,a=.5,i=1;for(let n=0;n<4;n++){const r=s*i+t*1.37,u=e*i-t*.91,l=Math.sin(r*1.7+Math.cos(u*2.1))*Math.cos(u*1.9-Math.sin(r*1.3));o+=a*(.5+.5*l),i*=2.07,a*=.5}return o}function Oc(s){const e=Fo(`${s}:milkyway`),t=2048,o=1024,a=512,i=256,n=document.createElement("canvas");n.width=a,n.height=i;const r=n.getContext("2d"),u=r.createImageData(a,i),l=u.data,c=.56,d=Math.sin(c)*.45,h=Math.cos(c),m=Math.sin(c)*.89,f=Math.hypot(d,h,m),p=d/f,v=h/f,y=m/f,T=e()*10,_=e()*10;let C=0;for(let x=0;x<i;x++){const S=(.5-(x+.5)/i)*Math.PI,M=Math.cos(S),A=Math.sin(S);for(let k=0;k<a;k++){const D=(k+.5)/a*Math.PI*2,E=M*Math.cos(D),z=A,R=M*Math.sin(D),L=E*p+z*v+R*y,G=Math.exp(-L*L*26),W=Math.exp(-L*L*5.2),O=Math.pow(Math.max(0,.5+.5*(E*.72+R*.69)),3.2),Z=xi(E*2.4+R*1.9,z*2.7+R*1.3,T),I=xi(E*5.6-z*4.1,R*5.2+E*2.1,_),H=1-Math.exp(-Math.pow((L+(I-.5)*.08)*18,2))*(.48+.35*Z),U=G*(.38+.95*Z)*H,q=W*Math.max(0,I-.32)*.55,$=Math.min(255,Math.round((2+32*U+58*U*O+26*q)*1)),X=Math.min(255,Math.round((3+38*U+44*U*O+34*q)*1)),ee=Math.min(255,Math.round((7+62*U+34*U*O+58*q)*1));l[C++]=$,l[C++]=X,l[C++]=ee,l[C++]=255}}r.putImageData(u,0,0);const P=document.createElement("canvas");P.width=t,P.height=o;const b=P.getContext("2d");b.imageSmoothingEnabled=!0,b.drawImage(n,0,0,t,o),b.globalCompositeOperation="lighter";for(let x=0;x<42;x++){const w=e(),S=w*Math.PI*2,M=(e()-.5)*.24,A=Math.cos(S),k=Math.sin(S),F=-(A*p+k*y)/Math.max(.2,v)+M,D=Math.hypot(A,F,k),E=Math.asin(Math.max(-.98,Math.min(.98,F/D))),z=w*t,R=(.5-E/Math.PI)*o,L=50+e()*140,G=b.createRadialGradient(z,R,0,z,R,L),W=e()<.4;G.addColorStop(0,W?"rgba(95, 62, 42, 0.14)":"rgba(42, 78, 128, 0.14)"),G.addColorStop(1,"rgba(0, 0, 0, 0)"),b.fillStyle=G,b.beginPath(),b.arc(z,R,L,0,Math.PI*2),b.fill()}for(let x=0;x<3600;x++){const w=e()*t,S=e()*o,M=e()<.08?1.4:.75,A=.2+e()*.75,k=e();b.fillStyle=k<.25?`rgba(170, 205, 255, ${A})`:k<.8?`rgba(240, 244, 255, ${A})`:`rgba(255, 224, 178, ${A})`,b.fillRect(w,S,M,M)}const g=new nl(P);return g.mapping=il,g.colorSpace=On,g.needsUpdate=!0,g}class Uc{constructor(e){this.scene=e,this.group=new Me,this.group.name="SkyBodiesGroup",this.scene.add(this.group),this.milkyWayTexture=null,this.starsMesh=null,this.starUniforms=null,this.gasGiantGroup=null,this.gasGiantMesh=null,this.ringMesh=null,this.gasGiantUniforms=null,this.ringUniforms=null,this.thalassaMesh=null,this.thalassaUniforms=null,this.pellMesh=null,this.pellUniforms=null,this._systemDisposables=[],this._moonMeta={thalassaDist:56e3,thalassaBaseAz:-.62,thalassaEl:.36,pellDist:44e3,pellBaseAz:.42,pellEl:.48},this._invGasMatrix=new We,this._invGasRot=new hr,this._sunLocalScratch=new B,this._camScratch=new B,this.exoticRig=new Ec(e)}_clearSystem(){for(const e of this._systemDisposables)e&&typeof e.dispose=="function"&&e.dispose();for(this._systemDisposables.length=0;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.milkyWayTexture&&(this.milkyWayTexture.dispose(),this.milkyWayTexture=null),this.starsMesh=null,this.starUniforms=null,this.gasGiantGroup=null,this.gasGiantMesh=null,this.ringMesh=null,this.gasGiantUniforms=null,this.ringUniforms=null,this.thalassaMesh=null,this.thalassaUniforms=null,this.pellMesh=null,this.pellUniforms=null,this.exoticRig&&this.exoticRig.dispose()}loadSystem(e){this._clearSystem();const t=(e==null?void 0:e.seed)||"YG-4092",o=Fo(`${t}:skyBodies`);this.milkyWayTexture=Oc(t),this.scene.background=this.milkyWayTexture,this.scene.backgroundIntensity=.56,this._buildSpectralStars(o),this.exoticRig&&this.exoticRig.loadSystem(e)}_buildSpectralStars(e){const t=new Float32Array(xa*3),o=new Float32Array(xa*3),a=new Float32Array(xa),i=new Float32Array(xa),n=.56,r=new B(Math.sin(n)*.45,Math.cos(n),Math.sin(n)*.89).normalize(),u=new B(1,0,0).cross(r).normalize(),l=new B().crossVectors(r,u).normalize(),c=[[.62,.78,1],[.84,.91,1],[.98,.98,.96],[1,.94,.8],[1,.8,.58],[1,.66,.48]],d=new B,h=Math.floor(xa*.35);for(let p=0;p<xa;p++){if(p<h){const T=e()*Math.PI*2,_=(e()+e()-1)*.16;d.copy(u).multiplyScalar(Math.cos(T)).addScaledVector(l,Math.sin(T)).addScaledVector(r,_).normalize()}else{const T=e()*2-1,_=e()*Math.PI*2,C=Math.sqrt(Math.max(0,1-T*T));d.set(C*Math.cos(_),T,C*Math.sin(_))}t[p*3]=d.x*nn,t[p*3+1]=d.y*nn,t[p*3+2]=d.z*nn;const v=c[Math.floor(e()*c.length)],y=.55+Math.pow(e(),2.2)*.85;o[p*3]=v[0]*y,o[p*3+1]=v[1]*y,o[p*3+2]=v[2]*y,a[p]=1.4+Math.pow(e(),3)*3.4,i[p]=e()*Math.PI*2}const m=new it;m.setAttribute("position",new Se(t,3)),m.setAttribute("aColor",new Se(o,3)),m.setAttribute("aSize",new Se(a,1)),m.setAttribute("aPhase",new Se(i,1)),this.starUniforms={uTime:{value:0},uPixelRatio:{value:typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1},uFade:{value:1}};const f=new Ee({name:"SpectralStarsMaterial",uniforms:this.starUniforms,vertexShader:Dc,fragmentShader:Fc,blending:Be,depthTest:!0,depthWrite:!1,transparent:!0,toneMapped:!1});this.starsMesh=new Ka(m,f),this.starsMesh.name="SpectralStars6000",this.starsMesh.frustumCulled=!1,this.starsMesh.renderOrder=-1,this.group.add(this.starsMesh),this._systemDisposables.push(m,f)}_buildGasGiant(e,t){var C,P,b;const o=(e==null?void 0:e.worldType)==="ringworld_interior",a=o?36:26+t()*8,i=o?24:22+t()*6,n=235e3+t()*14e3,r=a*Math.PI/180,u=i*Math.PI/180,l=Math.cos(u);this.gasGiantGroup=new Me,this.gasGiantGroup.name="TethysGasGiantGroup",this.gasGiantGroup.position.set(l*Math.sin(r)*n,Math.sin(u)*n,-l*Math.cos(r)*n),this.gasGiantGroup.rotation.set(.34+(t()-.5)*.22,(t()-.5)*.8,-.38+(t()-.5)*.24),this.group.add(this.gasGiantGroup);const c=((C=e==null?void 0:e.starConfig)==null?void 0:C.sunColor)??((P=e==null?void 0:e.palette)==null?void 0:P.sunColor)??16768926,d=new J(c),h=new J(((b=e==null?void 0:e.palette)==null?void 0:b.emissiveAccent)??3732223),m=new J(14067060).lerp(h,.1),f=new J(16445660),p=new J(9403502).lerp(h,.12);this.gasGiantUniforms={uSunDir:{value:new B(.5,.4,-.76).normalize()},uSunDirLocal:{value:new B(.5,.4,-.76).normalize()},uSunColor:{value:d},uTime:{value:0},uBandTintA:{value:m},uBandTintB:{value:f},uBandTintC:{value:p},uStormCenter:{value:new Rt((t()-.5)*1.4,-.36+(t()-.5)*.2)}};const v=new lt(Bn,96,64),y=new Ee({name:"TethysGasGiantMaterial",uniforms:this.gasGiantUniforms,vertexShader:rn,fragmentShader:Nc,toneMapped:!1});this.gasGiantMesh=new Re(v,y),this.gasGiantMesh.renderOrder=1,this.gasGiantGroup.add(this.gasGiantMesh);const T=new Zo(va,rs,180,2);T.rotateX(-Math.PI/2),this.ringUniforms={uSunDir:{value:new B(.5,.4,-.76).normalize()},uSunDirLocal:{value:new B(.5,.4,-.76).normalize()},uSunColor:{value:d},uRingTintA:{value:new J(13218970).lerp(h,.08)},uRingTintB:{value:new J(15918286)}};const _=new Ee({name:"TethysPlanetaryRingsMaterial",uniforms:this.ringUniforms,vertexShader:Ic,fragmentShader:Lc,side:ze,transparent:!0,depthWrite:!1,toneMapped:!1});this.ringMesh=new Re(T,_),this.ringMesh.renderOrder=2,this.gasGiantGroup.add(this.ringMesh),this._systemDisposables.push(v,y,T,_)}_buildCompanionMoons(e,t){var m,f,p;const o=(e==null?void 0:e.worldType)==="ringworld_interior",a=((m=e==null?void 0:e.starConfig)==null?void 0:m.sunColor)??((f=e==null?void 0:e.palette)==null?void 0:f.sunColor)??16768926,i=new J(a),n=new J(((p=e==null?void 0:e.palette)==null?void 0:p.emissiveAccent)??3732223);this._moonMeta.thalassaDist=o?78e3:54e3+t()*12e3,this._moonMeta.thalassaBaseAz=o?1.15:-.58+(t()-.5)*.25,this._moonMeta.thalassaEl=o?.34:.36+t()*.14,this._moonMeta.pellDist=o?64e3:42e3+t()*1e4,this._moonMeta.pellBaseAz=o?-1.08:.42+(t()-.5)*.25,this._moonMeta.pellEl=o?.42:.48+t()*.14;const r=3200+t()*750,u=new lt(r,64,48);this.thalassaUniforms={uSunDir:{value:new B(.5,.4,-.76).normalize()},uSunColor:{value:i},uTime:{value:0},uOceanColor:{value:new J(735846).lerp(n,.12)},uLandColor:{value:new J(5010266).lerp(n,.1)}};const l=new Ee({name:"ThalassaOceanMoonMaterial",uniforms:this.thalassaUniforms,vertexShader:rn,fragmentShader:Gc,toneMapped:!1});this.thalassaMesh=new Re(u,l),this.thalassaMesh.name="MoonThalassa",this.group.add(this.thalassaMesh);const c=2200+t()*600,d=new lt(c,64,48);this.pellUniforms={uSunDir:{value:new B(.5,.4,-.76).normalize()},uSunColor:{value:i},uRegolithColor:{value:new J(9212572).lerp(n,.08)}};const h=new Ee({name:"PellCrateredMoonMaterial",uniforms:this.pellUniforms,vertexShader:rn,fragmentShader:Wc,toneMapped:!1});this.pellMesh=new Re(d,h),this.pellMesh.name="MoonPell",this.group.add(this.pellMesh),this._systemDisposables.push(u,l,d,h)}update(e,t,o=1,a=null){const i=(Number(e||0)%3600+3600)%3600,n=Math.max(0,Math.min(1,Number(o??1)));this.scene.backgroundIntensity=.56*n,this.starsMesh&&this.starUniforms&&(this.starUniforms.uTime.value=i,this.starUniforms.uFade.value=n,a&&this.starsMesh.position.copy(a)),this.exoticRig&&this.exoticRig.update(i,t,n,a)}dispose(){this._clearSystem(),this.scene&&this.group&&this.scene.remove(this.group)}}const Zn=28,Yn=36,ja=64,Cr=4;function Tr(s){const e=String(s??"SILO-5050");let t=2166136261;for(let o=0;o<e.length;o++)t^=e.charCodeAt(o),t=Math.imul(t,16777619)>>>0;return t>>>0}function Hc(s){let e=s>>>0||135792468;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function as(s,e,t){return s<e?e:s>t?t:s}function lo(s,e,t){const o=as((t-s)/Math.max(e-s,1e-6),0,1);return o*o*(3-2*o)}function Ko(s,e,t){const o=Math.hypot(s,e,t)||1;return[s/o,e/o,t/o]}function Pr(s=0){const e=Hc(s>>>0^1369950691),t=[],o=[{dir:Ko(-.04,.996,.08),angR:.135,tier:0},{dir:Ko(.22,.955,-.19),angR:.125,tier:0},{dir:Ko(-.24,.94,.22),angR:.115,tier:0},{dir:Ko(.56,.54,-.63),angR:.152,tier:0},{dir:Ko(-.48,.62,-.62),angR:.132,tier:0},{dir:Ko(.74,-.26,.62),angR:.144,tier:0}];for(let l=0;l<o.length;l++){const c=o[l];t.push({index:l,ux:c.dir[0],uy:c.dir[1],uz:c.dir[2],angR:c.angR,tier:c.tier,rotPhase:(l*1.913+e()*.4)%(Math.PI*2)})}const a=Zn-t.length,i=Math.PI*(3-Math.sqrt(5));for(let l=0;l<a;l++){const d=1-2*((l+.5)/a),h=Math.sqrt(Math.max(0,1-d*d)),m=l*i+(e()-.5)*.45;let[f,p,v]=Ko(Math.cos(m)*h+(e()-.5)*.16,d+(e()-.5)*.14,Math.sin(m)*h+(e()-.5)*.16);for(let C=0;C<t.length;C++){const P=t[C];f*P.ux+p*P.uy+v*P.uz>.945&&([f,p,v]=Ko(f+(f-P.ux)*.55,p+(p-P.uy)*.55,v+(v-P.uz)*.55))}const y=e(),T=y<.22?0:y<.58?1:2,_=T===0?.118+e()*.036:T===1?.068+e()*.032:.036+e()*.022;t.push({index:t.length,ux:f,uy:p,uz:v,angR:_,tier:T,rotPhase:e()*Math.PI*2})}const n=[],r=new Set;for(let l=0;l<t.length;l++){const c=t[l],d=[];for(let m=0;m<t.length;m++){if(l===m)continue;const f=t[m],p=as(c.ux*f.ux+c.uy*f.uy+c.uz*f.uz,-1,1),v=Math.acos(p);v>.16&&v<1.18&&d.push({j:m,ang:v})}d.sort((m,f)=>m.ang-f.ang);const h=Math.min(3,d.length);for(let m=0;m<h;m++){const f=d[m].j,p=Math.min(l,f),v=Math.max(l,f),y=`${p}_${v}`;r.has(y)||(r.add(y),n.push({i:p,j:v,ang:d[m].ang}))}}n.sort((l,c)=>{const d=l.i<5?-.35:0,h=c.i<5?-.35:0;return l.ang+d-(c.ang+h)});const u=[];for(let l=0;l<n.length&&u.length<Yn;l++){const c=n[l],d=t[c.i],h=t[c.j],m=d.uy*h.uz-d.uz*h.uy,f=d.uz*h.ux-d.ux*h.uz,p=d.ux*h.uy-d.uy*h.ux,v=Math.hypot(m,f,p);if(v<1e-4)continue;const y=m/v,T=f/v,_=p/v,C=l<14?.0024:.0017;u.push({ax:d.ux,ay:d.uy,az:d.uz,bx:h.ux,by:h.uy,bz:h.uz,nx:y,ny:T,nz:_,ra:d.angR*.24,rb:h.angR*.24,widthRad:C})}return{seedInt:s>>>0,hubs:t,segments:u}}function Vc(s){const e=new Float32Array(ja*Cr*4),{hubs:t,segments:o}=s;for(let r=0;r<Math.min(Zn,t.length);r++){const u=t[r],l=r*4;e[l]=u.ux,e[l+1]=u.uy,e[l+2]=u.uz,e[l+3]=u.angR}const a=ja*4,i=ja*2*4,n=ja*3*4;for(let r=0;r<Math.min(Yn,o.length);r++){const u=o[r],l=r*4;e[a+l]=u.ax,e[a+l+1]=u.ay,e[a+l+2]=u.az,e[a+l+3]=u.ra,e[i+l]=u.bx,e[i+l+1]=u.by,e[i+l+2]=u.bz,e[i+l+3]=u.rb,e[n+l]=u.nx,e[n+l+1]=u.ny,e[n+l+2]=u.nz,e[n+l+3]=u.widthRad}return e}function Zc(s,e,t,o){if(!o)return{chasmWall:0,blueCore:0,depthMeters:0};let a=0,i=0;const{hubs:n,segments:r}=o;for(let l=0;l<n.length;l++){const c=n[l],d=s*c.ux+e*c.uy+t*c.uz,h=c.angR*1.12;if(1-d>.55*h*h)continue;const f=Math.acos(as(d,-1,1))/c.angR;if(f>1.08)continue;const p=Math.abs(c.uy)<.9?0:1,v=Math.abs(c.uy)<.9?1:0,y=0;let T=v*c.uz-y*c.uy,_=y*c.ux-p*c.uz,C=p*c.uy-v*c.ux;const P=Math.hypot(T,_,C)||1;T/=P,_/=P,C/=P;const b=c.uy*C-c.uz*_,g=c.uz*T-c.ux*C,x=c.ux*_-c.uy*T,w=s-c.ux*d,S=e-c.uy*d,M=t-c.uz*d,A=Math.atan2(w*b+S*g+M*x,w*T+S*_+M*C)+c.rotPhase,k=1-lo(.095,.145,f),F=1-lo(.045,.095,f),D=c.tier===0?.032:c.tier===1?.038:.048,E=1-lo(D*.55,D*1.35,Math.abs(f-.3)),z=1-lo(D*.45,D*1.15,Math.abs(f-.52)),R=lo(-.35,.05,Math.sin(A*3+l%5*1.1)),L=(1-lo(D*.55,D*1.35,Math.abs(f-.74)))*R,G=lo(-.15,.25,Math.cos(A*2-l%3*1.4)),W=(1-lo(D*.5,D*1.25,Math.abs(f-.96)))*G,O=lo(.16,.22,f)*(1-lo(.72,.78,f))*(1-lo(.015,.038,Math.abs(Math.sin(A*4))*Math.max(f,.2))),Z=Math.max(k,E,z,L,W,O*.85),I=Math.max(F,E*.88,z*.72,L*.82,W*.65,O*.65);Z>a&&(a=Z),I>i&&(i=I)}for(let l=0;l<r.length;l++){const c=r[l],d=Math.abs(s*c.nx+e*c.ny+t*c.nz),h=c.widthRad*2.1;if(d>h)continue;const m=c.ay*t-c.az*e,f=c.az*s-c.ax*t,p=c.ax*e-c.ay*s,v=m*c.nx+f*c.ny+p*c.nz,y=e*c.bz-t*c.by,T=t*c.bx-s*c.bz,_=s*c.by-e*c.bx,C=y*c.nx+T*c.ny+_*c.nz;if(v<0||C<0)continue;const P=Math.acos(as(s*c.ax+e*c.ay+t*c.az,-1,1)),b=Math.acos(as(s*c.bx+e*c.by+t*c.bz,-1,1));if(P<c.ra||b<c.rb)continue;const g=1-lo(c.widthRad*.75,h,d),x=1-lo(c.widthRad*.25,c.widthRad*.85,d);g>a&&(a=g),x>i&&(i=x)}const u=-(a*44+i*26);return{chasmWall:a,blueCore:i,depthMeters:u}}const Ar=`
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

  for (int i = 0; i < ${Zn}; i++) {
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

  for (int s = 0; s < ${Yn}; s++) {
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
`;function kr(s){const e=Pr(Tr(s)),t=Vc(e),o=new Ia(t,ja,Cr,Xt,cl);return o.minFilter=Aa,o.magFilter=Aa,o.wrapS=Fs,o.wrapT=Fs,o.generateMipmaps=!1,o.needsUpdate=!0,o}const En=512;let ln=null;function _s(s,e,t){let o=Math.imul(s,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041)|0;return o=Math.imul(o^o>>>13,1274126177),o^=o>>>16,(o>>>0)/4294967296}function _i(s){return s*s*s*(s*(s*6-15)+10)}function Ca(s,e,t,o){const a=s*t,i=e*t,n=Math.floor(a),r=Math.floor(i),u=_i(a-n),l=_i(i-r),c=t-1,d=n&c,h=n+1&c,m=r&c,f=r+1&c,p=_s(d,m,o),v=_s(h,m,o),y=_s(d,f,o),T=_s(h,f,o),_=p+(v-p)*u,C=y+(T-y)*u;return _+(C-_)*l}function Po(s,e,t,o,a,i=2,n=.5){let r=0,u=.5,l=0,c=t;for(let d=0;d<o;d++)r+=u*Ca(s,e,c,a+d*97),l+=u,c*=i,u*=n;return r/l}function Ho(s){return s<0?0:s>1?1:s}function ws(s,e,t){const o=Ho((t-s)/(e-s));return o*o*(3-2*o)}function wi(s){const e=new Ia(s,En,En,Xt,Vs);return e.wrapS=ra,e.wrapT=ra,e.colorSpace=ul,e.generateMipmaps=!0,e.minFilter=dl,e.magFilter=yt,e.anisotropy=4,e.needsUpdate=!0,e}function Za(s,e){const t=En,o=new Float32Array(t*t),a=new Uint8Array(t*t*4),i=new Uint8Array(t*t*4),n=new Float32Array(t*t);let r=2.6;for(let l=0;l<t;l++){const c=l/t;for(let d=0;d<t;d++){const h=d/t,m=l*t+d,f=m*4;let p=.5,v=.5,y=.5,T=.5,_=.8;if(s==="grass_moss"){const C=Po(h,c,8,4,101+e),P=Po(h,c,16,3,307+e),b=Ca(h,c,128,509+e);p=C*.64+P*.24+b*.12;const g=ws(.22,.8,p);v=.78+g*.14+(b-.5)*.02,y=.8+g*.14+(P-.5)*.02,T=.76+g*.12,_=.84+(1-g)*.1,r=.48}else if(s==="sand_regolith"){const C=Po(h,c,8,3,211+e)*.24,P=(h*8+c*3+C*4)*Math.PI*2,b=Math.pow(.5+.5*Math.sin(P),1.35),g=Po(h,c,8,4,419+e),x=Ca(h,c,128,613+e);p=b*.24+g*.62+x*.14;const w=ws(.35,.85,p);v=.76+w*.24+(x-.5)*.07,y=.72+w*.22+(x-.5)*.06,T=.66+w*.18+(x-.5)*.05,_=.66+(1-w)*.22,r=.85}else if(s==="cliff_rock"){const C=c+(Po(h,c,8,3,701+e)-.5)*.14,P=.5+.5*Math.sin(C*Math.PI*16),b=Math.abs(Po(h,c,16,4,823+e)-.5)*2,g=ws(.06,.28,b),x=Ca(h,c,128,941+e);p=(P*.35+g*.45+x*.2)*(.45+.55*g);const w=.54+P*.24+g*.26+(x-.5)*.1;v=w*1.03,y=w*.99,T=w*.95,_=.64+(1-P)*.18+(1-g)*.12,r=3.8}else if(s==="snow_ice"){const C=Po(h*.5,c*2,8,4,1103+e),P=Math.pow(Po(h,c,16,3,1217+e),1.4),b=Ca(h,c,128,1301+e);p=C*.55+P*.35+b*.1;const g=ws(.45,.92,p);v=.8+g*.18,y=.84+g*.16,T=.88+g*.12,_=.28+(1-g)*.3,r=1.6}else{const C=Po(h,c,8,4,1511+e),P=Po(h*.25,c*2,16,3,1609+e),b=Ca(h,c,128,1701+e),g=.5+.5*Math.sin((h*12+(C-.5)*.4)*Math.PI*2);p=C*.45+P*.35+g*.12+b*.08;const x=.52+C*.28+P*.14+(b-.5)*.06;v=x*.92,y=x*.98,T=x*1.06,_=.32+(1-P)*.24+(1-g)*.1,r=1.45}o[m]=p,n[m]=Ho(_),a[f]=Math.round(Ho(v)*255),a[f+1]=Math.round(Ho(y)*255),a[f+2]=Math.round(Ho(T)*255),a[f+3]=Math.round(Ho(p)*255)}}const u=t-1;for(let l=0;l<t;l++){const c=l-1&u,d=l+1&u;for(let h=0;h<t;h++){const m=h-1&u,f=h+1&u,p=l*t+h,v=p*4,y=o[l*t+m],T=o[l*t+f],_=o[c*t+h],C=o[d*t+h],P=o[p];let b=(y-T)*r,g=(_-C)*r;const w=1/Math.hypot(b,g,1);b*=w,g*=w;const S=.25*(y+T+_+C),M=Ho(.84+(P-S)*2.2);i[v]=Math.round(Ho(b*.5+.5)*255),i[v+1]=Math.round(Ho(g*.5+.5)*255),i[v+2]=Math.round(n[p]*255),i[v+3]=Math.round(M*255)}}return{albedo:wi(a),normalRough:wi(i)}}function Yc(){return ln||(ln={grass_moss:Za("grass_moss",11),sand_regolith:Za("sand_regolith",23),cliff_rock:Za("cliff_rock",37),snow_ice:Za("snow_ice",53),cyber_crust:Za("cyber_crust",71)}),ln}function $c(s){const e=Yc();switch((s==null?void 0:s.biome)||"mirror_salt_flat"){case"verdant_hills":return[e.grass_moss,e.grass_moss,e.cliff_rock,e.cliff_rock];case"ringworld_interior":case"methane_archipelago":case"floating_karst":return[e.grass_moss,e.sand_regolith,e.cliff_rock,e.snow_ice];case"crystal_tundra":return[e.snow_ice,e.sand_regolith,e.cliff_rock,e.snow_ice];case"blame_megacity_crust":return[e.cyber_crust,e.cliff_rock,e.cyber_crust,e.cliff_rock];case"basalt_pillars":case"crimson_caldera":return[e.sand_regolith,e.cliff_rock,e.cliff_rock,e.snow_ice];case"mirror_salt_flat":case"obsidian_dunes":default:return[e.sand_regolith,e.grass_moss,e.cliff_rock,e.snow_ice]}}function Oo(s,e){return s instanceof J?s.clone():typeof s=="number"||typeof s=="string"?new J(s):new J(e)}function qc(s){const e=(s==null?void 0:s.palette)||{},t=(s==null?void 0:s.farPalette)||{},o=(s==null?void 0:s.terrain)||{},a=(s==null?void 0:s.worldType)||"natural",i=(s==null?void 0:s.biome)||"mirror_salt_flat",n=$c(s),r=Number((s==null?void 0:s.planetRadius)??(a==="ringworld_interior"?26e3:2e4)),u=a==="ringworld_interior",l=a==="blame_megacity_crust"||i==="blame_megacity_crust",c=i==="mirror_salt_flat",d=Oo(e.groundLow,3820095),h=Oo(e.groundMid,7760981),m=Oo(e.groundHigh,6052707),f=Oo(t.peak??e.groundAccent,14214898),p=Oo(t.low,d).lerp(new J(e.groundLow??3820095),.35),v=Oo(t.mid,h),y=Oo(t.high,m),T=Oo(t.peak,f),_=l?kr(s==null?void 0:s.seed):null,C={uCamLocal:{value:new B(0,r+6800,0)},uTime:{value:0},uPlanetRadius:{value:r},uWaterLevel:{value:Number(o.waterLevel??0)},uHasWater:{value:o.hasWater?1:0},uIsRingworld:{value:u?1:0},uIsBlameCrust:{value:l?1:0},uIsSaltFlat:{value:c?1:0},uGlyphTex:{value:_||n[0].albedo},uAlb0:{value:n[0].albedo},uAlb1:{value:n[1].albedo},uAlb2:{value:n[2].albedo},uAlb3:{value:n[3].albedo},uNR0:{value:n[0].normalRough},uNR1:{value:n[1].normalRough},uNR2:{value:n[2].normalRough},uNR3:{value:n[3].normalRough},uTint0:{value:d},uTint1:{value:h},uTint2:{value:m},uTint3:{value:f},uFarLow:{value:p},uFarMid:{value:v},uFarHigh:{value:y},uFarPeak:{value:T},uEmissiveAccent:{value:Oo(e.emissiveAccent,2402559)},uSunDir:{value:new B(.4,.5,-.7).normalize()},uRingShadowInvMat:{value:new We},uRingShadowParams:{value:new La(0,0,0,0)}},P=new vr({color:16777215,roughness:l?.56:.85,metalness:l?.68:.04,envMapIntensity:l?1.15:.85});P.customProgramCacheKey=()=>`spherical-terrain-pbr-v3-${u?"rw":"sp"}-${l?"bl":"nat"}`,P.onBeforeCompile=g=>{Object.assign(g.uniforms,C),g.vertexShader=g.vertexShader.replace("#include <common>",`
        #include <common>
        attribute vec3 aPlanet;
        attribute vec3 aTex;
        attribute vec4 aW;
        attribute vec4 aMorph;
        attribute vec3 aMorphN;
        attribute vec4 aWM;

        uniform vec3 uCamLocal;

        varying vec3 vPlanetPos;
        varying vec3 vTexCoord;
        varying vec4 vW;
        varying vec3 vWorldNorm;
        `).replace("#include <beginnormal_vertex>",`
        float tMorphT = clamp((length(aPlanet - uCamLocal) / max(aMorph.w, 1.0) - 3.4) / 0.48, 0.0, 1.0);
        vec3 objectNormal = normalize(mix(vec3(normal), aMorphN, tMorphT));
        #ifdef USE_TANGENT
          vec3 objectTangent = vec3(tangent.xyz);
        #endif
        `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        transformed += aMorph.xyz * tMorphT;
        vPlanetPos = aPlanet + aMorph.xyz * tMorphT;
        vTexCoord = aTex + aMorph.xyz * tMorphT;
        vW = mix(aW, aWM, tMorphT);
        vWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
        `),g.fragmentShader=g.fragmentShader.replace("#include <common>",`
        #include <common>
        uniform vec3 uCamLocal;
        uniform float uTime;
        uniform float uPlanetRadius;
        uniform float uWaterLevel;
        uniform float uHasWater;
        uniform float uIsRingworld;
        uniform float uIsBlameCrust;
        uniform float uIsSaltFlat;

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

        ${Ar}
        ${Hn}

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
          if (W.x > 0.01) {
            vec3 a, n; float r, ao;
            evalDualScaleLayer(uAlb0, uNR0, vTexCoord, dPdx, dPdy, triW, Nw, detailMix, microFade, a, n, r, ao);
            blendAlb += a * uTint0 * W.x;
            blendNorm += n * W.x;
            blendRough += r * W.x;
            blendAo += ao * W.x;
          }
          if (W.y > 0.01) {
            vec3 a, n; float r, ao;
            evalDualScaleLayer(uAlb1, uNR1, vTexCoord, dPdx, dPdy, triW, Nw, detailMix, microFade, a, n, r, ao);
            blendAlb += a * uTint1 * W.y;
            blendNorm += n * W.y;
            blendRough += r * W.y;
            blendAo += ao * W.y;
          }
          if (W.z > 0.01) {
            vec3 a, n; float r, ao;
            evalDualScaleLayer(uAlb2, uNR2, vTexCoord, dPdx, dPdy, triW, Nw, detailMix, microFade, a, n, r, ao);
            blendAlb += a * uTint2 * W.z;
            blendNorm += n * W.z;
            blendRough += r * W.z;
            blendAo += ao * W.z;
          }
          if (W.w > 0.01) {
            vec3 a, n; float r, ao;
            evalDualScaleLayer(uAlb3, uNR3, vTexCoord, dPdx, dPdy, triW, Nw, detailMix, microFade, a, n, r, ao);
            blendAlb += a * uTint3 * W.w;
            blendNorm += n * W.w;
            blendRough += r * W.w;
            blendAo += ao * W.w;
          }
        }

        // Smooth macro tint fallback when microFade -> 0
        vec3 macroTint = uTint0 * W.x + uTint1 * W.y + uTint2 * W.z + uTint3 * W.w;
        vec3 nearAlbedo = mix(macroTint * 0.72, blendAlb * 1.35, microFade);
        vec3 triWorldNormal = microFade > 0.01 ? normalize(blendNorm) : Nw;
        float triRoughness = microFade > 0.01 ? mix(0.84, blendRough, microFade) : 0.84;
        float triAo = microFade > 0.01 ? blendAo : 1.0;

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
          float wetMask = smoothstep(2.8, -0.4, shoreDist) * (1.0 - farMix);
          nearAlbedo = mix(nearAlbedo, nearAlbedo * 0.48, wetMask * 0.78);
          triRoughness = mix(triRoughness, 0.16, wetMask * 0.85);
        }

        // Mirror salt flat crystalline reflection
        if (uIsSaltFlat > 0.5 && uHasWater > 0.5) {
          float saltFlatMask = smoothstep(4.5, 0.2, abs(alt - uWaterLevel)) * (1.0 - farMix);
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
        `)};const b=new rl({depthPacking:ll});return b.onBeforeCompile=g=>{g.uniforms.uCamLocal=C.uCamLocal,g.vertexShader=g.vertexShader.replace("#include <common>",`
        #include <common>
        attribute vec3 aPlanet;
        attribute vec4 aMorph;
        uniform vec3 uCamLocal;
        `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float tMorphT = clamp((length(aPlanet - uCamLocal) / max(aMorph.w, 1.0) - 3.4) / 0.48, 0.0, 1.0);
        transformed += aMorph.xyz * tMorphT;
        `)},P.userData.customDepthMaterial=b,_&&P.addEventListener("dispose",()=>_.dispose()),P.userData.uniforms=C,P.userData.updateUniforms=(g,x=0,w=null,S=null,M=null)=>{g&&C.uCamLocal.value.copy(g),C.uTime.value=x,w&&C.uSunDir.value.copy(w).normalize(),S&&C.uRingShadowInvMat.value.copy(S),M&&C.uRingShadowParams.value.copy(M)},P}const cn=9e5,un=["YG","TX","KX","ZY","LX","QM","CX","BH","SY","JW"];function jc(){const e=new Uint8Array(16384);for(let o=0;o<64;o++)for(let a=0;a<64;a++){const i=(a+.5)/64*2-1,n=(o+.5)/64*2-1,r=i*i+n*n,u=Math.exp(-r*42)*1.15,l=Math.exp(-r*7.5)*.34,c=Math.exp(-Math.abs(n)*28)*Math.exp(-Math.abs(i)*3.8)*.28,d=Math.exp(-Math.abs(i)*28)*Math.exp(-Math.abs(n)*3.8)*.28,h=Math.max(0,1-Math.sqrt(r)),m=Math.min(1,(u+l+c+d)*h),f=(o*64+a)*4;e[f]=255,e[f+1]=255,e[f+2]=255,e[f+3]=Math.round(m*255)}const t=new Ia(e,64,64,Xt);return t.minFilter=yt,t.magFilter=yt,t.needsUpdate=!0,t}const Xc=`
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
`,Qc=`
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

${Ar}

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
`,Kc=`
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
`,Jc=`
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
`;function Mi(s,e,t){return`${s},${e},${t}`}function Ms(s,e,t,o,a){const i=un[Math.floor(s()*un.length)%un.length],n=1e3+Math.floor(s()*9e3),r=Math.abs((e*73+t*31+o*17+a)%97);return`${i}-${n}${r<10,""}`}function Si(s,e=.16){const t=s()*Math.PI*2,o=(s()*2-1)*e,a=Math.sqrt(Math.max(.01,1-o*o));return[a*Math.cos(t),o,a*Math.sin(t)]}function e0(s,e,t){const o=s()*Math.PI*2,a=new B(Math.cos(o),(s()-.5)*.04,Math.sin(o));return a.applyEuler(new oo(e||0,0,t||0)),a.normalize(),[a.x,a.y,a.z]}class t0{constructor(e,t="YG-4092"){this.scene=e,this.group=new Me,this.group.name="InfiniteUniverseProxies",this.scene.add(this.group),this.galaxySalt="TAISHU-GALAXY-V1",this.sectorCache=new Map,this.proxyMap=new Map,this.activeBody=null,this.universeOrigin=[0,0,0],this.anchoredHomeSectorKey=null,this.anchoredHomeSeed=null,this._sharedSphereGeo=new lt(1,48,32),this._sharedMegaTorusGeo=new Rs(1,.045,8,48),this._sharedBeaconTex=jc(),this._scratchVecA=new B,this._scratchVecB=new B,this._scratchSun=new B(.5,.4,-.76).normalize(),this._scratchSunColor=new J(16774370),this.warpToSeed(t)}warpToSeed(e){const t=String(e||"YG-4092").trim()||"YG-4092",[o,a,i]=fa(`home:${t}`),n=o%2001-1e3|0,r=a%2001-1e3|0,u=i%2001-1e3|0;this._clearAllProxies(),this.sectorCache.clear(),this.anchoredHomeSectorKey=Mi(n,r,u),this.anchoredHomeSeed=t;const c=this._getOrCreateSector(n,r,u).bodies[0];return this.activeBody=c,this.universeOrigin=[c.universePos[0],c.universePos[1],c.universePos[2]],this._syncNeighborhoodProxies(),c}_getOrCreateSector(e,t,o){var _,C;const a=Mi(e,t,o),i=this.sectorCache.get(a);if(i)return i;const n=a===this.anchoredHomeSectorKey&&!!this.anchoredHomeSeed,r=n?`sector:anchored:${this.anchoredHomeSeed}`:`sector:${this.galaxySalt}:${e}:${t}:${o}`,u=Fo(r),l=u();let c="solitary";l<.36?c="solitary":l<.72?c="planet_moon":l<.88?c="multi_planet":c="ringed_system";const d=e*cn,h=t*cn,m=o*cn,f=[],p=(P,b,g,x={})=>{const w=zn(P,{lat:0,lon:0},{role:g,sectorArchetype:c,...x}),S=d+b[0],M=h+b[1],A=m+b[2],F={id:`${a}#${f.length}:${w.seed}`,sector:{sx:e,sy:t,sz:o},sectorArchetype:c,role:g,seed:w.seed,spec:w,universePos:[S,M,A],scenePos:new B};return f.push(F),F},v=[(u()-.5)*9e4,(u()-.5)*24e3,(u()-.5)*9e4],y=n?this.anchoredHomeSeed:Ms(u,e,t,o,0);if(c==="solitary")p(y,v,"primary",{forceNoRing:!0});else if(c==="planet_moon"){const P=p(y,v,"primary",{forceNoRing:!0}),b=Si(u,.18),g=115e3+u()*7e4,x=[v[0]+b[0]*g,v[1]+b[1]*g,v[2]+b[2]*g],w=Math.max(1650,Math.round(P.spec.planetRadius*.44)),S=Math.round(Math.min(w,1650+u()*650));p(Ms(u,e,t,o,1),x,"moon",{forceNoRing:!0,radiusOverride:S})}else if(c==="multi_planet"){p(y,v,"primary",{forceNoRing:!0});const P=1+(u()<.48?1:0);for(let b=0;b<P;b++){let g=null;for(let x=0;x<28;x++){const w=Si(u,.14),S=34e4+u()*32e4,M=[v[0]+w[0]*S,v[1]+w[1]*S,v[2]+w[2]*S];let A=!0;for(let k=0;k<f.length;k++){const F=d+M[0]-f[k].universePos[0],D=h+M[1]-f[k].universePos[1],E=m+M[2]-f[k].universePos[2];if(Math.hypot(F,D,E)<3e5){A=!1;break}}if(A){g=M;break}}g&&p(Ms(u,e,t,o,b+1),g,"planet",{forceNoRing:!0})}}else{const P=p(y,v,"primary",{forceRing:!0,radiusOverride:Math.round(5400+u()*1300)}),b=((_=P.spec.ringConfig)==null?void 0:_.tiltX)??.35,g=((C=P.spec.ringConfig)==null?void 0:C.tiltZ)??0,x=1+(u()<.42?1:0);for(let w=0;w<x;w++){const S=e0(u,b,g),M=135e3+w*58e3+u()*52e3,A=[v[0]+S[0]*M,v[1]+S[1]*M,v[2]+S[2]*M],k=Math.round(1650+u()*620);p(Ms(u,e,t,o,w+1),A,"moon",{forceNoRing:!0,radiusOverride:k})}}const T={sx:e,sy:t,sz:o,key:a,archetype:c,bodies:f};if(this.sectorCache.set(a,T),this.sectorCache.size>125)for(const P of this.sectorCache.keys()){if(this.sectorCache.size<=90)break;const b=this.sectorCache.get(P);if(!this.activeBody)break;const g=Math.abs(b.sx-this.activeBody.sector.sx),x=Math.abs(b.sy-this.activeBody.sector.sy),w=Math.abs(b.sz-this.activeBody.sector.sz);(g>2||x>2||w>2)&&this.sectorCache.delete(P)}return T}_buildProxyForBody(e){var y,T,_,C,P,b,g,x,w,S,M,A,k,F,D,E,z,R,L,G,W,O;const t=e.spec,o=t.planetRadius||4e3,a=new Me;a.name=`DistantPlanet_${t.seed}`;const i=[],[n]=fa(t.seed),r=n%1e3/1e3,u=t.worldType==="blame_megacity_crust"||t.biome==="blame_megacity_crust",l=u?kr(t.seed):null;l&&i.push(l);const c={uSunDir:{value:this._scratchSun.clone()},uSunColor:{value:new J(((y=t.palette)==null?void 0:y.sunColor)??16774370)},uLowColor:{value:new J(((T=t.farPalette)==null?void 0:T.low)??((_=t.palette)==null?void 0:_.groundLow)??3892777)},uMidColor:{value:new J(((C=t.farPalette)==null?void 0:C.mid)??((P=t.palette)==null?void 0:P.groundMid)??6393403)},uHighColor:{value:new J(((b=t.farPalette)==null?void 0:b.high)??((g=t.palette)==null?void 0:g.groundHigh)??9137750)},uPeakColor:{value:new J(((x=t.farPalette)==null?void 0:x.peak)??15262424)},uWaterColor:{value:new J(((w=t.palette)==null?void 0:w.waterColor)??1530490)},uAtmoColor:{value:new J(((S=t.palette)==null?void 0:S.skyHorizon)??7055065)},uCloudColor:{value:new J(((M=t.atmosphere)==null?void 0:M.cloudColor)??16777215)},uHasWater:{value:(A=t.terrain)!=null&&A.hasWater?1:0},uOceanCov:{value:Number(((k=t.terrain)==null?void 0:k.oceanCoverage)??0)},uLakeDens:{value:Number(((F=t.terrain)==null?void 0:F.lakeDensity)??0)},uContFreq:{value:Number(((D=t.terrain)==null?void 0:D.continentFreq)??2.2)},uMtnFreq:{value:Number(((E=t.terrain)==null?void 0:E.mountainFreq)??3.2)},uAtmoEnabled:{value:((z=t.atmosphere)==null?void 0:z.enabled)!==!1?1:0},uCloudCov:{value:Number(((R=t.atmosphere)==null?void 0:R.cloudCoverage)??0)},uDistMeters:{value:25e4},uTime:{value:0},uSeedPhase:{value:r},uIsBlameCrust:{value:u?1:0},uGlyphTex:{value:l||this._sharedBeaconTex}},d=new Ee({uniforms:c,vertexShader:Xc,fragmentShader:Qc,toneMapped:!1}),h=new Re(this._sharedSphereGeo,d);h.scale.setScalar(o),h.frustumCulled=!0,a.add(h),i.push(d);let m=null;if(t.hasPlanetaryRing&&t.ringConfig){const Z=o*t.ringConfig.innerMul,I=o*t.ringConfig.outerMul,N=new Zo(Z,I,96,1);N.rotateX(-Math.PI/2),m={uColorA:{value:new J(t.ringConfig.colorA)},uColorB:{value:new J(t.ringConfig.colorB)},uSunColor:{value:new J(((L=t.palette)==null?void 0:L.sunColor)??16774370)},uSunDir:{value:this._scratchSun.clone()},uInnerR:{value:Z},uOuterR:{value:I},uPlanetR:{value:o},uPlanetCenter:{value:new B}};const H=new Ee({uniforms:m,vertexShader:Kc,fragmentShader:Jc,side:ze,transparent:!0,depthWrite:!1,toneMapped:!1}),U=new Re(N,H);U.rotation.set(t.ringConfig.tiltX,0,t.ringConfig.tiltZ),a.add(U),i.push(N,H)}if(t.skyMegastructure){const Z=new Wn({color:t.skyMegastructure.glowColor??3732223,transparent:!0,opacity:.72,toneMapped:!1}),I=new Re(this._sharedMegaTorusGeo,Z),N=t.skyMegastructure.position||[0,0,0],H=Math.max(o*.45,Math.min(o*1.85,(t.skyMegastructure.scale||o)*.42));t.skyMegastructure.type==="orbital_ring"?(I.scale.setScalar(o*1.42),I.rotation.set(.32,.2,.18)):(I.position.set(N[0]*.55,N[1]*.55,N[2]*.55),I.scale.setScalar(H),I.rotation.set(t.skyMegastructure.tiltRad||.4,.5,.2)),a.add(I),i.push(Z)}const f=new J(((G=t.atmosphere)==null?void 0:G.enabled)!==!1?((W=t.palette)==null?void 0:W.skyHorizon)??12114175:((O=t.farPalette)==null?void 0:O.high)??13159636).lerp(new J(16777215),.42),p=new hl({map:this._sharedBeaconTex,color:f,transparent:!0,opacity:0,blending:Be,depthWrite:!1,toneMapped:!1}),v=new ml(p);return v.visible=!1,a.add(v),i.push(p),this.group.add(a),{group:a,uniforms:c,ringUniforms:m,beaconSprite:v,beaconMat:p,beaconBaseColor:f,body:e,disposables:i}}_disposeProxy(e){var t;if(e){this.group.remove(e.group);for(const o of e.disposables)(t=o==null?void 0:o.dispose)==null||t.call(o);e.disposables.length=0}}_clearAllProxies(){for(const e of this.proxyMap.values())this._disposeProxy(e);this.proxyMap.clear()}_syncNeighborhoodProxies(){if(!this.activeBody)return;const{sx:e,sy:t,sz:o}=this.activeBody.sector,a=new Set;for(let i=-1;i<=1;i++)for(let n=-1;n<=1;n++){const r=this._getOrCreateSector(e+n,t,o+i);for(let u=0;u<r.bodies.length;u++){const l=r.bodies[u];if(l.scenePos.set(l.universePos[0]-this.universeOrigin[0],l.universePos[1]-this.universeOrigin[1],l.universePos[2]-this.universeOrigin[2]),l.id===this.activeBody.id)continue;a.add(l.id);let c=this.proxyMap.get(l.id);c||(c=this._buildProxyForBody(l),this.proxyMap.set(l.id,c)),c.body=l,c.group.position.copy(l.scenePos),c.group.visible=l.scenePos.length()<145e4,c.ringUniforms&&c.ringUniforms.uPlanetCenter.value.copy(l.scenePos)}}for(const[i,n]of this.proxyMap.entries())a.has(i)||(this._disposeProxy(n),this.proxyMap.delete(i))}update(e,t,o,a=null,i=null){o&&this._scratchSun.copy(o).normalize(),a instanceof J?this._scratchSunColor.copy(a):typeof a=="number"&&this._scratchSunColor.setHex(a);const n=(Number(t||0)%3600+3600)%3600;for(const r of this.proxyMap.values()){const u=r.body.scenePos;i?this._scratchVecA.copy(i).sub(u):this._scratchVecA.copy(u).negate();const l=this._scratchVecA.length();if(r.group.visible=l<145e4,!!r.group.visible&&(r.uniforms.uSunDir.value.copy(this._scratchSun),r.uniforms.uSunColor.value.copy(this._scratchSunColor),r.uniforms.uDistMeters.value=l,r.uniforms.uTime.value=n,r.ringUniforms&&(r.ringUniforms.uSunDir.value.copy(this._scratchSun),r.ringUniforms.uSunColor.value.copy(this._scratchSunColor),r.ringUniforms.uPlanetCenter.value.copy(u)),r.beaconSprite&&r.beaconMat)){const c=Q.smoothstep(l,14e4,28e4)*(1-Q.smoothstep(l,115e4,145e4));if(c>.01){this._scratchVecA.divideScalar(Math.max(l,1));const d=Q.clamp(.5+.5*this._scratchVecA.dot(this._scratchSun),.06,1);r.beaconSprite.visible=!0;const h=l*.0135*(.62+.48*d);r.beaconSprite.scale.set(h,h,1),r.beaconMat.opacity=c*(.34+.56*d),r.beaconMat.color.copy(r.beaconBaseColor).multiply(this._scratchSunColor)}else r.beaconSprite.visible=!1}}}checkHandoff(e){if(!this.activeBody||!e)return null;const t=this.activeBody.spec.planetRadius||4e3,o=e.length()-t;if(o<Math.max(7e3,t*2.2))return null;let a=null,i=1/0;for(const u of this.proxyMap.values()){const l=u.body,c=l.spec.planetRadius||4e3,d=e.distanceTo(l.scenePos)-c;d<i&&(i=d,a=l)}if(!a)return null;const n=a.spec.planetRadius||4e3,r=Math.max(28e3,n*6);return i<r&&i<o*.88?this.handoffToBody(a):null}handoffToBody(e){var o;if(!e||e.id===((o=this.activeBody)==null?void 0:o.id))return null;const t=new B(e.universePos[0]-this.universeOrigin[0],e.universePos[1]-this.universeOrigin[1],e.universePos[2]-this.universeOrigin[2]);return this.activeBody=e,this.universeOrigin=[e.universePos[0],e.universePos[1],e.universePos[2]],this._syncNeighborhoodProxies(),{body:e,shift:t}}getNearestApproachScale(e){if(!e)return 1;let t=10;if(this.activeBody){const a=this.activeBody.spec.planetRadius||4e3,i=Math.max(0,e.length()-a);t=Math.min(t,i/Math.max(a,2e3))}for(const a of this.proxyMap.values()){const i=a.body,n=i.spec.planetRadius||4e3,r=Math.max(0,e.distanceTo(i.scenePos)-n);t=Math.min(t,r/Math.max(n,2e3))}const o=Q.smoothstep(t,1.8,28);return Q.lerp(.025,1,o*o)}raycastDistantBodies(e,t=.036){if(!e)return null;const o=e.ray.origin,a=e.ray.direction;let i=null,n=1/0;for(const r of this.proxyMap.values()){const u=r.body,l=u.spec.planetRadius||4e3;this._scratchVecA.copy(u.scenePos).sub(o);const c=this._scratchVecA.length();if(c<1e3)continue;const d=this._scratchVecA.dot(a);if(d<=0)continue;const h=Math.max(0,c*c-d*d),m=Math.sqrt(h),f=Math.atan2(m,d),p=Math.atan2(l*1.45,c),v=Math.max(p,t);if(f<=v){const y=f/v;y<n&&(n=y,i={body:u,distanceM:c,point:u.scenePos.clone()})}}return i}getNeighborBodiesSorted(){const e=[];for(const t of this.proxyMap.values()){const o=t.body;e.push({body:o,distanceM:o.scenePos.length()})}return e.sort((t,o)=>t.distanceM-o.distanceM),e}getDebugBodiesSummary(){var o,a,i,n;const e=this.activeBody,t=this.getNeighborBodiesSorted().map(({body:r,distanceM:u})=>{var l,c,d,h;return{id:r.id,seed:r.seed,nameZh:r.spec.nameZh,role:r.role,biome:r.spec.biome,biomeNameZh:r.spec.biomeNameZh,planetRadius:r.spec.planetRadius,sizeClassZh:r.spec.sizeClassZh,hydrologyMode:(l=r.spec.terrain)==null?void 0:l.hydrologyMode,oceanCoverage:(c=r.spec.terrain)==null?void 0:c.oceanCoverage,lakeDensity:(d=r.spec.terrain)==null?void 0:d.lakeDensity,mountainStyle:(h=r.spec.terrain)==null?void 0:h.mountainStyle,hasPlanetaryRing:!!r.spec.hasPlanetaryRing,hasSkyMega:!!r.spec.skyMegastructure,hasSurfaceMega:!!r.spec.surfaceMegastructure,sectorArchetype:r.sectorArchetype,distanceM:Math.round(u),scenePos:[Math.round(r.scenePos.x),Math.round(r.scenePos.y),Math.round(r.scenePos.z)]}});return{active:e?{id:e.id,seed:e.seed,nameZh:e.spec.nameZh,biome:e.spec.biome,biomeNameZh:e.spec.biomeNameZh,planetRadius:e.spec.planetRadius,sizeClassZh:e.spec.sizeClassZh,hydrologyMode:(o=e.spec.terrain)==null?void 0:o.hydrologyMode,oceanCoverage:(a=e.spec.terrain)==null?void 0:a.oceanCoverage,lakeDensity:(i=e.spec.terrain)==null?void 0:i.lakeDensity,mountainStyle:(n=e.spec.terrain)==null?void 0:n.mountainStyle,hasPlanetaryRing:!!e.spec.hasPlanetaryRing,hasSkyMega:!!e.spec.skyMegastructure,hasSurfaceMega:!!e.spec.surfaceMegastructure,sectorArchetype:e.sectorArchetype}:null,totalBodiesInNeighborhood:t.length+(e?1:0),neighborCount:t.length,neighbors:t.slice(0,16)}}dispose(){this._clearAllProxies(),this._sharedSphereGeo.dispose(),this._sharedMegaTorusGeo.dispose(),this._sharedBeaconTex.dispose(),this.sectorCache.clear(),this.scene&&this.group&&this.scene.remove(this.group)}}const He=33,co=He-1,Vt=He+2,o0=4*He,Jo=He*He+o0,_a=256,a0=1/3,Ao=1/6,Ss=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]];function zr(s){const e=String(s??"YG-4092");let t=1779033703,o=3144134277,a=1013904242,i=2773480762;for(let n=0;n<e.length;n++){const r=e.charCodeAt(n);t=o^Math.imul(t^r,597399067),o=a^Math.imul(o^r,2869860233),a=i^Math.imul(a^r,951274213),i=t^Math.imul(i^r,2716044179)}return t=Math.imul(a^t>>>18,597399067),o=Math.imul(i^o>>>22,2869860233),a=Math.imul(t^a>>>17,951274213),i=Math.imul(o^i>>>19,2716044179),t^=o^a^i,o^=t,a^=t,i^=t,[t>>>0,o>>>0,a>>>0,i>>>0]}function s0(s){let[e,t,o,a]=zr(s);const i=()=>{e|=0,t|=0,o|=0,a|=0;const n=(e+t|0)+a|0;return a=a+1|0,e=t^t>>>9,t=o+(o<<3)|0,o=o<<21|o>>>11,o=o+n|0,(n>>>0)/4294967296};for(let n=0;n<12;n++)i();return i}class n0{constructor(e){const t=s0(e),o=new Uint8Array(256);for(let a=0;a<256;a++)o[a]=a;for(let a=255;a>0;a--){const i=Math.floor(t()*(a+1)),n=o[a];o[a]=o[i],o[i]=n}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let a=0;a<512;a++)this.perm[a]=o[a&255],this.permMod12[a]=this.perm[a]%12}noise3D(e,t,o){const a=this.perm,i=this.permMod12,n=(e+t+o)*a0,r=Math.floor(e+n),u=Math.floor(t+n),l=Math.floor(o+n),c=(r+u+l)*Ao,d=e-(r-c),h=t-(u-c),m=o-(l-c);let f,p,v,y,T,_;d>=h?h>=m?(f=1,p=0,v=0,y=1,T=1,_=0):d>=m?(f=1,p=0,v=0,y=1,T=0,_=1):(f=0,p=0,v=1,y=1,T=0,_=1):h<m?(f=0,p=0,v=1,y=0,T=1,_=1):d<m?(f=0,p=1,v=0,y=0,T=1,_=1):(f=0,p=1,v=0,y=1,T=1,_=0);const C=d-f+Ao,P=h-p+Ao,b=m-v+Ao,g=d-y+2*Ao,x=h-T+2*Ao,w=m-_+2*Ao,S=d-1+3*Ao,M=h-1+3*Ao,A=m-1+3*Ao,k=r&255,F=u&255,D=l&255,E=i[k+a[F+a[D]]],z=i[k+f+a[F+p+a[D+v]]],R=i[k+y+a[F+T+a[D+_]]],L=i[k+1+a[F+1+a[D+1]]];let G=0,W=.6-d*d-h*h-m*m;if(W>=0){W*=W;const q=Ss[E];G=W*W*(q[0]*d+q[1]*h+q[2]*m)}let O=0,Z=.6-C*C-P*P-b*b;if(Z>=0){Z*=Z;const q=Ss[z];O=Z*Z*(q[0]*C+q[1]*P+q[2]*b)}let I=0,N=.6-g*g-x*x-w*w;if(N>=0){N*=N;const q=Ss[R];I=N*N*(q[0]*g+q[1]*x+q[2]*w)}let H=0,U=.6-S*S-M*M-A*A;if(U>=0){U*=U;const q=Ss[L];H=U*U*(q[0]*S+q[1]*M+q[2]*A)}return 32*(G+O+I+H)}fbm3D(e,t,o,a=4,i=2.03,n=.5){let r=0,u=.5,l=1,c=0;for(let d=0;d<a;d++)r+=u*this.noise3D(e*l,t*l,o*l),c+=u,l*=i,u*=n;return c>0?r/c:0}ridged3D(e,t,o,a=4,i=2.12,n=.5){let r=0,u=.5,l=1,c=1,d=0;for(let h=0;h<a;h++){let m=1-Math.abs(this.noise3D(e*l,t*l,o*l));m*=m*c,c=m*1.8,c>1?c=1:c<0&&(c=0),r+=m*u,d+=u,l*=i,u*=n}return d>0?r/d:0}billow3D(e,t,o,a=3,i=2,n=.5){let r=0,u=.5,l=1,c=0;for(let d=0;d<a;d++)r+=u*Math.abs(this.noise3D(e*l,t*l,o*l)),c+=u,l*=i,u*=n;return c>0?r/c:0}}function Mt(s){return s<0?0:s>1?1:s}function zt(s,e,t){const o=Mt((t-s)/(e-s));return o*o*(3-2*o)}function ko(s,e,t){return s+(e-s)*t}function Uo(s,e){if(!e||e<=1)return s;const t=s*e,o=Math.floor(t),a=t-o;return(o+zt(.18,.82,a))/e}function Ci(s,e,t,o){let a=Math.imul(s,374761393)+Math.imul(e,668265263)+Math.imul(t,2147483647)+Math.imul(o,1442695041)|0;return a=Math.imul(a^a>>>13,1274126177),a^=a>>>16,a>>>0}function i0(s,e,t,o,a,i,n,r){const u=s/o,l=e/o,c=t/o,d=Math.floor(u),h=Math.floor(l),m=Math.floor(c);let f=0;for(let p=-1;p<=1;p++)for(let v=-1;v<=1;v++)for(let y=-1;y<=1;y++){const T=d+y,_=h+v,C=m+p,P=Ci(T,_,C,a);if((P&255)/255>i)continue;const b=Ci(T+17,_-31,C+53,a),g=T+.2+.6*((P>>>8&255)/255),x=_+.2+.6*((P>>>16&255)/255),w=C+.2+.6*((P>>>24&255)/255),S=u-g,M=l-x,A=c-w,k=Math.sqrt(S*S+M*M+A*A),F=.24+.2*((b&255)/255);if(k>=F*1.35)continue;const D=k/F;if(D<1){const z=1-D*D;f-=n*z*z}const E=(D-.94)/.16;f+=r*Math.exp(-E*E)}return f}function Dn(s,e,t,o=[0,0,0]){let a,i,n;switch(s){case 0:a=1,i=t,n=-e;break;case 1:a=-1,i=t,n=e;break;case 2:a=e,i=1,n=-t;break;case 3:a=e,i=-1,n=t;break;case 4:a=e,i=t,n=1;break;default:a=-e,i=t,n=-1;break}const r=a*a,u=i*i,l=n*n;return o[0]=a*Math.sqrt(Math.max(0,1-.5*(u+l)+u*l/3)),o[1]=i*Math.sqrt(Math.max(0,1-.5*(l+r)+l*r/3)),o[2]=n*Math.sqrt(Math.max(0,1-.5*(r+u)+r*u/3)),o}function r0(s,e,t){const o=Math.abs(s),a=Math.abs(e),i=Math.abs(t);return o>=a&&o>=i?s>=0?{face:0,u:-t/o,v:e/o}:{face:1,u:t/o,v:e/o}:a>=o&&a>=i?e>=0?{face:2,u:s/a,v:-t/a}:{face:3,u:s/a,v:t/a}:t>=0?{face:4,u:s/i,v:e/i}:{face:5,u:-s/i,v:e/i}}function Fn(s,e,t,o){const a=Math.PI/6*o,i=s*(Math.PI/3),n=e*a,r=i+t*(Math.PI/6);return{x:n,theta:r}}function Rr(s){const e=s||{},t=String(e.seed||"YG-4092"),o=zr(t)[0],a=new n0(t),i=e.worldType||"natural",n=e.biome||"mirror_salt_flat",r=i==="ringworld_interior",u=i==="blame_megacity_crust"||n==="blame_megacity_crust",l=u&&!r?Pr(Tr(t)):null,c=Number(e.planetRadius??(r?6800:4200)),d=e.terrain||{},h=!!d.hasWater,m=Number(d.waterLevel??0),f=Number(d.heightScale??34),p=Number(d.freq??.0025)*.28,v=Number(d.ridgeWeight??.45),y=Number(d.terraceSteps??0),T=e.atmosphere&&e.atmosphere.enabled===!1;d.hydrologyMode;const _=Number(d.oceanCoverage??(h?.42:0)),C=Number(d.lakeDensity??(h?.5:0)),P=Number(d.continentFreq??2.1),b=Number(d.lakeFreq??7.2),g=d.mountainStyle||"cordillera_belts",x=Number(d.mountainFreq??3.4),w=Number(d.mountainSharpness??1.45),S=Number(d.peakScale??1),M=f*4.4,A=e.surfaceMegastructure||null,k=A?Number(A.anchorX??0):0,F=A?Number(A.anchorZ??-400):-400,D=A?Number(A.padRadius??110):110,E=(A==null?void 0:A.padMode)||"flat_terrace",z=Number((A==null?void 0:A.yaw)??0),R=Math.sin(z),L=Math.cos(z);let G=[0,c,0],W=[0,c,0];if(r){const te=-F/c;G=[k,c*(1-Math.cos(te)),-c*Math.sin(te)],W=[0,0,0]}else{const te=Math.hypot(k,c,F);G=[k/te*c,c/te*c,F/te*c],W=[0,c,0]}function O(te,me,le,he,Ce){const we=1/Math.max(c,1),_e=r?he*we:te*we,Pe=r?Math.cos(Ce):me*we,Ae=r?Math.sin(Ce):le*we,Xe=a.fbm3D(_e*P*.6+3.7,Pe*P*.6-5.1,Ae*P*.6+2.3,2,2,.5),Oe=a.fbm3D(_e*P*.6-8.3,Pe*P*.6+6.7,Ae*P*.6-4.1,2,2,.5),qe=a.fbm3D(_e*P*.6+12.1,Pe*P*.6+1.9,Ae*P*.6-9.4,2,2,.5),Le=a.fbm3D((_e+Xe*.28)*P,(Pe+Oe*.28)*P,(Ae+qe*.28)*P,4,2.04,.52),Je=Mt(Le*.5+.5),ct=(_e+Xe*.22)*x,at=(Pe+Oe*.22)*x,mt=(Ae+qe*.22)*x;let De=.5;if(g==="cordillera_belts"){const Te=1-Math.abs(a.fbm3D(ct+14.2,at-8.7,mt+5.9,3,2.05,.5))*1.95;De=Math.pow(Mt(Te),1.55)}else g==="clustered_massifs"?De=zt(.1,.66,a.fbm3D(ct-6.4,at+11.3,mt-3.8,3,2.02,.5)*.5+.5):g==="alpine_spires"?De=Math.pow(Mt(a.ridged3D(ct+21.1,at-13.4,mt+9.2,4,2.1,.5)),1.45):De=.22+.58*Mt(a.fbm3D(ct+4.5,at+7.2,mt-12.6,3,2,.5)*.5+.5);const pt=p*.58,ve=a.fbm3D(te*pt+11.3,me*pt-7.1,le*pt+4.9,3,2.02,.5),Ze=a.fbm3D(te*pt-19.7,me*pt+23.4,le*pt-13.2,3,2.02,.5),Jt=a.fbm3D(te*pt+31.1,me*pt+5.7,le*pt-29.8,3,2.02,.5),St=.55/Math.max(p,1e-5),qt=(te+ve*St)*p,so=(me+Ze*St)*p,et=(le+Jt*St)*p,Ut=a.fbm3D(qt*.52,so*.52,et*.52,4,2.03,.5),Ht=a.fbm3D(qt*1.45,so*1.45,et*1.45,4,2.05,.5),eo=a.ridged3D(qt*1.25+17.3,so*1.25-9.7,et*1.25+5.1,4,2.12,.5),Fe=a.billow3D(qt*2.1-8.2,so*2.1+14.5,et*2.1-3.6,3,2,.5),Lt=Math.pow(Mt(eo),w)*De*S*M;let Ye=0;switch(n){case"verdant_hills":{const Te=a.fbm3D(te*.0044+3.1,me*.0044-2.7,le*.0044+5.4,3,2.02,.5)*26+(a.billow3D(te*.0032-7.3,me*.0032+4.1,le*.0032-1.9,3,2,.5)-.35)*20,Ie=a.fbm3D(te*.013-11.2,me*.013+8.6,le*.013+2.3,2,2,.5)*5.2;Ye=Te+Ie+Lt*1.18+14;break}case"mirror_salt_flat":{const Te=zt(.28,.68,De*.72+eo*.36),Ie=m+2.4+Ht*1.8,tt=Uo(Mt(eo),5)*M*.92*S;Ye=Ie+Te*tt;break}case"basalt_pillars":{const Te=Ut*.45+(eo-.25)*v+Ht*.22,Ie=Mt(Te*.55+.46),tt=Uo(Ie,y>1?y:9),Wt=Uo(Mt(Fe),4)*7.5;Ye=(tt*1.35-.42)*M+Lt*.62+Wt;break}case"floating_karst":{const Te=Math.pow(Mt(eo),1.35),Ie=Uo(Te,y>1?y:7);Ye=Ut*M*.38+Ie*M*.95*(.45+.85*De)*S-14;break}case"methane_archipelago":{const Te=(Je-.35)*M*.75;Ye=m+Te+Lt*.88+Ht*12;break}case"crystal_tundra":{const Te=Ut*.34+Fe*.16,Ie=Math.pow(Mt(eo),1.65)*(.55+v*.45)*(.35+.85*De);Ye=(Te+Ie*S)*M+Ht*11-8;break}case"crimson_caldera":{const Te=Ut*.42+eo*.68;Ye=(Uo(Mt(Te*.5+.45),6)-.32)*M*.95+Lt*.85+Fe*18;break}case"obsidian_dunes":{const Te=qt*3.4+et*2.1+Ht*2.2,Ie=Math.pow(1-Math.abs(Math.sin(Te)),1.35);Ye=Ut*M*.42+Ie*M*.36+Lt*.65;break}case"sandstone_canyon":{const Te=Uo(Mt(Ut*.45+.48+De*.38),9),Ie=Math.abs(a.fbm3D(qt*.68+5.2,so*.68-3.1,et*.68+8.4,3,2,.5)),tt=Math.exp(-Ie*Ie*34)*M*.46;Ye=(Te-.24)*M*1.05*S+Lt*.45-tt+Ht*6.5;break}case"biolum_mycelium":{Ye=(Uo(Mt(Fe*.65+Ut*.35+.3),5)-.28)*M*.62+Lt*.72+Ht*9+10;break}case"coral_pelagic":{const Te=Math.exp(-Math.pow((Je-.52)*7.5,2))*22;Ye=m-14+Te+Lt*.92+Fe*14;break}case"jade_cloud_peaks":{const Te=Math.pow(Mt(eo*.85+Fe*.25),1.55),Ie=Uo(Te,6);Ye=Ut*M*.26+Ie*M*1.25*(.3+.95*De)*S-10;break}case"ringworld_interior":{const Te=Ut*.48+Fe*.16,Ie=Math.abs(a.fbm3D(qt*.42+2.1,so*.42,et*.42-1.7,3)),tt=Math.exp(-Ie*Ie*28)*28;Ye=Te*M*.65+Lt*.82-tt+m+8;break}case"blame_megacity_crust":{const Te=a.fbm3D(_e*2.8+3.1,Pe*2.8-1.7,Ae*2.8+4.3,3,2,.5),Ie=Uo(Mt(Te*.5+.5),y>1?y:5),tt=Math.pow(Mt(eo),1.35)*.35*De,Wt=l?Zc(_e,Pe,Ae,l):{depthMeters:0};Ye=(Ie-.35+tt)*M*.36+Wt.depthMeters+Ht*2.4;break}default:{Ye=ko(Ut,eo*2-1,v)*M+Lt*.5;break}}if(h&&!u&&!r){if(_>.01){const Te=zt(_-.1,_+.12,Je),Ie=m-M*(.14+.42*Mt((_-Je)/Math.max(_,.15))),tt=Math.max(m+3.5,Ye);Ye=ko(Ie,tt,Te)}else Ye=Math.max(m+5+Ht*4,Ye);if(C>.02&&(_<=.01||Je>_+.06)&&De<.52){const Ie=a.fbm3D(_e*b+41.2+Xe*.35,Pe*b-19.8+Oe*.35,Ae*b+7.4+qe*.35,3,2.05,.5)*.5+.5,tt=ko(.74,.5,Mt(C));if(Ie>tt){const Wt=zt(tt,Math.min(.96,tt+.16),Ie),Co=1-zt(.28,.52,De),go=Wt*Co,jo=m-(6+16*Wt);Ye=ko(Ye,jo,go)}}}const Gt=n==="verdant_hills"||n==="coral_pelagic"||n==="biolum_mycelium"?0:T?.72:n==="crimson_caldera"||n==="obsidian_dunes"?.42:.18;if(Gt>0){const Te=Math.max(320,c*.14),Ie=T?M*.42:M*.22,tt=Ie*.36;Ye+=i0(te,me,le,Te,o^2654435769,Gt,Ie,tt)}const So=n==="verdant_hills"||n==="biolum_mycelium"?.9:3.2;if(Ye+=a.noise3D(te*.018,me*.018,le*.018)*So,r){const Te=Math.PI/6*c,Ie=Math.abs(he),tt=Te*.84,Wt=Te*.91;if(Ie>tt){const Co=zt(tt,tt+Te*.04,Ie),go=1-zt(Wt,Wt+Te*.07,Ie);Ye+=Co*go*Math.max(240,c*.055)}}return Ye}const Z=O(W[0],W[1],W[2],0,0),I=h?m+5.5:3.5,N=Math.max(I+(n==="verdant_hills"?14:8),Z),H=O(G[0],G[1],G[2],k,r?-F/c:0),U=Math.max(I+1,H);function q(te,me,le,he=0,Ce=0){let we=O(te,me,le,he,Ce);const _e=Math.hypot(te-W[0],me-W[1],le-W[2]);if(_e<24){const Pe=1-zt(10,24,_e);we=ko(we,N,Pe)}if(A){const Pe=G[0]-W[0],Ae=G[1]-W[1],Xe=G[2]-W[2],Oe=Pe*Pe+Ae*Ae+Xe*Xe;if(Oe>1){const Le=te-W[0],Je=me-W[1],ct=le-W[2],at=Mt((Le*Pe+Je*Ae+ct*Xe)/Oe),mt=W[0]+at*Pe,De=W[1]+at*Ae,pt=W[2]+at*Xe,ve=Math.hypot(te-mt,me-De,le-pt);if(ve<110){const Jt=ko(N,U,at)+65;if(we>Jt){const St=1-zt(32,110,ve);we=ko(we,Jt,St)}}}const qe=Math.hypot(te-G[0],me-G[1],le-G[2]);if(E==="cliff_escarpment"){const Le=D*1.95;if(qe<Le){const Je=1-zt(D*1.12,Le,qe),ct=(te-G[0])*R+(le-G[2])*L,at=zt(10,74,ct),mt=ko(U+55,U-185,at);we=ko(we,mt,Je)}}else{const Le=D*1.75;if(qe<Le){const Je=1-zt(D,Le,qe);we=ko(we,U,Je)}}}return we}function $(te,me,le){return q(te*c,me*c,le*c,0,0)}function X(te,me){const le=te,he=c*(1-Math.cos(me)),Ce=-c*Math.sin(me);return q(le,he,Ce,te,me)}function ee(te,me){if(n==="verdant_hills"){const Je=zt(.2,.44,me),ct=M*.72,at=te>ct?zt(ct,M*1.08,te)*(1-Je*.45):0,mt=zt(-8,32,te),De=Je,pt=at*(1-De*.45),ve=Math.max(0,1-De-pt),Ze=ve*(1-mt),Jt=ve*mt,St=Ze+Jt+De+pt||1;return[Ze/St,Jt/St,De/St,pt/St]}const le=zt(.16,.48,me),he=M*.56,Ce=zt(he*.65,he*1.25,te)*(1-le*.55),we=h?m+M*.16:M*.12,_e=zt(we-M*.18,we+M*.28,te),Pe=le,Ae=Ce*(1-Pe*.45),Xe=Math.max(0,1-Pe-Ae),Oe=Xe*(1-_e),qe=Xe*_e,Le=Oe+qe+Pe+Ae||1;return[Oe/Le,qe/Le,Pe/Le,Ae/Le]}function V(te,me,le){if(r){const Oe=me-c,qe=Math.hypot(Oe,le)||c,Le=Math.atan2(-le,-Oe),Je=X(te,Le),ct=c-Je,at=ct-qe,mt=0,De=-Oe/qe,pt=-le/qe;return{h:Je,groundRadius:ct,altitude:at,upNormal:[mt,De,pt],groundPoint:[te,c-De*ct,-pt*ct],ringCenter:[te,c,0],isWater:h&&Je<m,isRingworld:!0}}const he=Math.hypot(te,me,le)||c,Ce=te/he,we=me/he,_e=le/he,Pe=$(Ce,we,_e),Ae=c+Pe,Xe=he-Ae;return{h:Pe,groundRadius:Ae,altitude:Xe,upNormal:[Ce,we,_e],groundPoint:[Ce*Ae,we*Ae,_e*Ae],ringCenter:null,isWater:h&&Pe<m,isRingworld:!1}}function ae(){if(r){const _e=-F/c,Pe=X(k,_e),Ae=c-Pe,Xe=Math.cos(_e),Oe=Math.sin(_e);return{position:[k,c-Xe*Ae,-Oe*Ae],upNormal:[0,Xe,Oe],groundRadius:Ae,h:Pe}}const te=Math.hypot(k,c,F),me=k/te,le=c/te,he=F/te,Ce=$(me,le,he),we=c+Ce;return{position:[me*we,le*we,he*we],upNormal:[me,le,he],groundRadius:we,h:Ce}}return{R:c,isRingworld:r,isBlameCrust:u,blameGlyphNet:l,hasWater:h,waterLevel:m,reliefScale:M,spawnPadH:N,anchorPadH:U,evaluateAtSphereDir:$,evaluateAtRingworld:X,evaluateAtWorldPos:V,computeWeights:ee,getAnchorInfo:ae}}let dn=null;function l0(){if(dn)return dn;const s=new Uint16Array(1024*6+768);let e=0;for(let r=0;r<co;r++)for(let u=0;u<co;u++){const l=r*He+u,c=l+1,d=l+He,h=d+1;s[e++]=l,s[e++]=c,s[e++]=h,s[e++]=l,s[e++]=h,s[e++]=d}const t=He*He;for(let r=0;r<co;r++){const u=r,l=r+1,c=t+r,d=t+r+1;s[e++]=u,s[e++]=c,s[e++]=d,s[e++]=u,s[e++]=d,s[e++]=l}const o=t+He,a=co*He;for(let r=0;r<co;r++){const u=a+r,l=a+r+1,c=o+r,d=o+r+1;s[e++]=u,s[e++]=l,s[e++]=d,s[e++]=u,s[e++]=d,s[e++]=c}const i=t+He*2;for(let r=0;r<co;r++){const u=r*He,l=(r+1)*He,c=i+r,d=i+r+1;s[e++]=u,s[e++]=l,s[e++]=d,s[e++]=u,s[e++]=d,s[e++]=c}const n=t+He*3;for(let r=0;r<co;r++){const u=r*He+co,l=(r+1)*He+co,c=n+r,d=n+r+1;s[e++]=u,s[e++]=c,s[e++]=d,s[e++]=u,s[e++]=d,s[e++]=l}return dn=s,s}function Nn(s,e,t,o,a,i,n){const{R:r,isRingworld:u}=s,l=(a-t)/co,c=(i-o)/co,d=new Float32Array(Vt*Vt*3),h=new Float32Array(Vt*Vt*3),m=new Float32Array(Vt*Vt),f=[0,0,0];for(let W=0;W<Vt;W++){const O=o+(W-1)*c;for(let Z=0;Z<Vt;Z++){const I=t+(Z-1)*l,N=W*Vt+Z,H=N*3;if(u){const{x:U,theta:q}=Fn(e,I,O,r),$=s.evaluateAtRingworld(U,q),X=Math.cos(q),ee=Math.sin(q),V=r-$;m[N]=$,h[H]=0,h[H+1]=X,h[H+2]=ee,d[H]=U,d[H+1]=r-V*X,d[H+2]=-V*ee}else{Dn(e,I,O,f);const U=s.evaluateAtSphereDir(f[0],f[1],f[2]),q=r+U;m[N]=U,h[H]=f[0],h[H+1]=f[1],h[H+2]=f[2],d[H]=f[0]*q,d[H+1]=f[1]*q,d[H+2]=f[2]*q}}}const p=(17*Vt+17)*3,v=d[p],y=d[p+1],T=d[p+2],_=Math.floor(v/_a)*_a,C=Math.floor(y/_a)*_a,P=Math.floor(T/_a)*_a,b=new Float32Array(Jo*3),g=new Float32Array(Jo*3),x=new Float32Array(Jo*3),w=new Float32Array(Jo*3),S=new Float32Array(Jo*4),M=new Float32Array(Jo*4),A=new Float32Array(Jo*3),k=new Float32Array(Jo*4);let F=1/0,D=-1/0,E=0;for(let W=0;W<He;W++){const O=W+1;for(let Z=0;Z<He;Z++){const I=Z+1,N=W*He+Z,H=N*3,U=N*4,q=O*Vt+I,$=q*3,X=d[$],ee=d[$+1],V=d[$+2],ae=m[q];ae<F&&(F=ae),ae>D&&(D=ae);const te=X-v,me=ee-y,le=V-T,he=te*te+me*me+le*le;he>E&&(E=he),b[H]=te,b[H+1]=me,b[H+2]=le,x[H]=X,x[H+1]=ee,x[H+2]=V,w[H]=X-_,w[H+1]=ee-C,w[H+2]=V-P;const Ce=(O*Vt+(I-1))*3,we=(O*Vt+(I+1))*3,_e=((O-1)*Vt+I)*3,Pe=((O+1)*Vt+I)*3,Ae=d[we]-d[Ce],Xe=d[we+1]-d[Ce+1],Oe=d[we+2]-d[Ce+2],qe=d[Pe]-d[_e],Le=d[Pe+1]-d[_e+1],Je=d[Pe+2]-d[_e+2];let ct=Xe*Je-Oe*Le,at=Oe*qe-Ae*Je,mt=Ae*Le-Xe*qe;const De=Math.hypot(ct,at,mt)||1;ct/=De,at/=De,mt/=De,g[H]=ct,g[H+1]=at,g[H+2]=mt;const pt=ct*h[$]+at*h[$+1]+mt*h[$+2],ve=Mt(1-Math.max(0,pt)),Ze=s.computeWeights(ae,ve);S[U]=Ze[0],S[U+1]=Ze[1],S[U+2]=Ze[2],S[U+3]=Ze[3]}}for(let W=0;W<He;W++){const O=W&1;for(let Z=0;Z<He;Z++){const I=Z&1,N=W*He+Z,H=N*3,U=N*4;let q=N,$=N;if(I&&O?(q=(W-1)*He+(Z-1),$=(W+1)*He+(Z+1)):I?(q=W*He+(Z-1),$=W*He+(Z+1)):O&&(q=(W-1)*He+Z,$=(W+1)*He+Z),q===$)M[U]=0,M[U+1]=0,M[U+2]=0,M[U+3]=n,A[H]=g[H],A[H+1]=g[H+1],A[H+2]=g[H+2],k[U]=S[U],k[U+1]=S[U+1],k[U+2]=S[U+2],k[U+3]=S[U+3];else{const X=q*3,ee=$*3,V=q*4,ae=$*4;M[U]=.5*(x[X]+x[ee])-x[H],M[U+1]=.5*(x[X+1]+x[ee+1])-x[H+1],M[U+2]=.5*(x[X+2]+x[ee+2])-x[H+2],M[U+3]=n;let te=.5*(g[X]+g[ee]),me=.5*(g[X+1]+g[ee+1]),le=.5*(g[X+2]+g[ee+2]);const he=Math.hypot(te,me,le)||1;A[H]=te/he,A[H+1]=me/he,A[H+2]=le/he,k[U]=.5*(S[V]+S[ae]),k[U+1]=.5*(S[V+1]+S[ae+1]),k[U+2]=.5*(S[V+2]+S[ae+2]),k[U+3]=.5*(S[V+3]+S[ae+3])}}}const z=n/32*2.2+2,R=He*He,L=(W,O,Z)=>{const I=O*He+W,N=I*3,H=I*4,U=Z*3,q=Z*4,$=((O+1)*Vt+(W+1))*3,X=-h[$]*z,ee=-h[$+1]*z,V=-h[$+2]*z;b[U]=b[N]+X,b[U+1]=b[N+1]+ee,b[U+2]=b[N+2]+V,x[U]=x[N]+X,x[U+1]=x[N+1]+ee,x[U+2]=x[N+2]+V,w[U]=w[N]+X,w[U+1]=w[N+1]+ee,w[U+2]=w[N+2]+V,g[U]=g[N],g[U+1]=g[N+1],g[U+2]=g[N+2],S[q]=S[H],S[q+1]=S[H+1],S[q+2]=S[H+2],S[q+3]=S[H+3],M[q]=M[H],M[q+1]=M[H+1],M[q+2]=M[H+2],M[q+3]=M[H+3],A[U]=A[N],A[U+1]=A[N+1],A[U+2]=A[N+2],k[q]=k[H],k[q+1]=k[H+1],k[q+2]=k[H+2],k[q+3]=k[H+3]};for(let W=0;W<He;W++)L(W,0,R+W),L(W,co,R+He+W),L(0,W,R+He*2+W),L(co,W,R+He*3+W);const G=new Uint16Array(l0());return{center:[v,y,T],boundingRadius:Math.sqrt(E)+z+12,minH:F,maxH:D,position:b,normal:g,aPlanet:x,aTex:w,aW:S,aMorph:M,aMorphN:A,aWM:k,index:G}}const c0=typeof window>"u"&&typeof self<"u"&&typeof self.postMessage=="function";if(c0){let s=-1,e=null;self.onmessage=t=>{const o=t.data;if(o){if(o.type==="init"){s=o.genId,e=Rr(o.planetSpec);return}if(o.type==="buildChunk"){if(o.genId!==s||!e)return;const a=Nn(e,o.face,o.u0,o.v0,o.u1,o.v1,o.edgeMeters),i=[a.position.buffer,a.normal.buffer,a.aPlanet.buffer,a.aTex.buffer,a.aW.buffer,a.aMorph.buffer,a.aMorphN.buffer,a.aWM.buffer,a.index.buffer];self.postMessage({type:"chunkReady",genId:o.genId,key:o.key,face:o.face,depth:o.depth,center:a.center,boundingRadius:a.boundingRadius,minH:a.minH,maxH:a.maxH,position:a.position,normal:a.normal,aPlanet:a.aPlanet,aTex:a.aTex,aW:a.aW,aMorph:a.aMorph,aMorphN:a.aMorphN,aWM:a.aWM,index:a.index},i)}}}}const u0=10,d0=2,Ti=720,h0=32,ea=new B,da=new B,Pi=new B,m0=new B,zo=new We,yo=new $e,Ai=new $e,wa=new B,Ya=new B(0,1,0),ki=new pl,zi=new We,Ri=new Zs;function p0(s){const e=String(s??"YG-4092");let t=2166136261;for(let o=0;o<e.length;o++)t^=e.charCodeAt(o),t=Math.imul(t,16777619)>>>0;return t>>>0}function f0(s,e,t){const o=Math.max(0,Math.min(1,(t-s)/(e-s)));return o*o*(3-2*o)}function v0(s){let e=s|0;return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)>>>0}function Go(s){let e=s>>>0||1;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function ds(s,e,t){return Math.sin(s*1.7+e*2.3+t*1.1)*.45+Math.cos(s*3.1-e*1.9+t*2.7)*.32+Math.sin(s*5.3+e*4.7-t*4.1)*.23}function Ua(s){let e=0,t=0;for(const l of s)e+=l.pos.length/3,t+=l.idx.length;const o=new Float32Array(e*3),a=new Float32Array(e*3),i=new Uint32Array(t);let n=0,r=0;for(const l of s){o.set(l.pos,n*3),a.set(l.col,n*3);for(let c=0;c<l.idx.length;c++)i[r+c]=l.idx[c]+n;n+=l.pos.length/3,r+=l.idx.length}const u=new it;return u.setAttribute("position",new Se(o,3)),u.setAttribute("color",new Se(a,3)),u.setIndex(new Se(i,1)),u.computeVertexNormals(),u}function g0(s,e,t){const o=Go(t),a=new J(s).multiplyScalar(.84),i=new J(s),n=new J(e).lerp(i,.55),r=28,u=12,l=[],c=[],d=[],h=o()*10,m=o()*10;for(let v=0;v<=r;v++){const T=(v/r-.5)*2,_=T*9,C=(1-T*T)*10.5-.8,P=Math.sin(T*2.1+h)*.9,b=18,g=-2*T*10.5*2,x=Math.cos(T*2.1+h)*2.1*.9*2,w=new B(b,g,x).normalize(),S=new B(0,0,1).cross(w);S.lengthSq()<1e-4&&S.set(1,0,0),S.normalize();const M=new B().crossVectors(w,S).normalize(),k=1.42*(1+Math.pow(Math.abs(T),2)*1.75);for(let F=0;F<=u;F++){const D=F/u*Math.PI*2,E=Math.cos(D),z=Math.sin(D),R=C+M.y*E*k,L=Math.floor(R*1.15+.5)/1.15,G=1+.16*Math.sin(L*3.1+m)+.08*Math.sin(R*5),W=Math.sign(E)*Math.pow(Math.abs(E),.78),O=Math.sign(z)*Math.pow(Math.abs(z),.78),Z=1+.2*ds(_*.4+E,R*.5,z+h),I=k*G*Z*1.22,N=k*G*Z*.9,H=_+M.x*W*I+S.x*O*N;let U=C+M.y*W*I+S.y*O*N;const q=P+M.z*W*I+S.z*O*N;U>9.4&&(U=9.4+(U-9.4)*.22),l.push(H,U,q);const $=.5+.5*Math.sin(L*2.2+m),X=a.clone().lerp(i,Q.clamp((U+1)/10.5,0,1));X.lerp(n,$*.38),c.push(X.r,X.g,X.b)}}const f=u+1;for(let v=0;v<r;v++)for(let y=0;y<u;y++){const T=v*f+y,_=(v+1)*f+y,C=(v+1)*f+y+1,P=v*f+y+1;d.push(T,_,C,T,C,P)}const p=new it;return p.setAttribute("position",new Ue(l,3)),p.setAttribute("color",new Ue(c,3)),p.setIndex(d),p.computeVertexNormals(),p}function y0(s,e,t){const o=Go(t),a=new J(s).multiplyScalar(.84),i=new J(s),n=new J(e).lerp(i,.45),r=20,u=11,l=[],c=[],d=[],h=o()*12;for(let p=0;p<=r;p++){const v=p/r,y=v*9.5-.6,T=Math.exp(-v*4.5)*1.9,_=1-.48*Math.exp(-Math.pow((v-.62)/.16,2)),C=.65*Math.exp(-Math.pow((v-.84)/.11,2)),P=v>.88?Math.max(.08,1-(v-.88)/.13):1,b=1+.16*Math.sin(v*Math.PI*11+h),g=(.85*_+T+C)*P*b;for(let x=0;x<=u;x++){const w=x/u*Math.PI*2,S=Math.cos(w),M=Math.sin(w),A=1+.24*ds(S*1.8+h,v*4.2,M*1.8-h),k=g*A;l.push(S*k,y,M*k);const F=.5+.5*Math.sin(y*2.4+h),D=a.clone().lerp(i,Q.clamp(v*1.1,0,1)).lerp(n,F*.35);c.push(D.r,D.g,D.b)}}const m=u+1;for(let p=0;p<r;p++)for(let v=0;v<u;v++){const y=p*m+v,T=(p+1)*m+v,_=(p+1)*m+v+1,C=p*m+v+1;d.push(y,T,_,y,_,C)}const f=new it;return f.setAttribute("position",new Ue(l,3)),f.setAttribute("color",new Ue(c,3)),f.setIndex(d),f.computeVertexNormals(),f}function Bi(s,e=.35){const t=.2126*s.r+.7152*s.g+.0722*s.b,o=Math.pow(Math.max(t,0),1/2.2);if(o<e){const a=new J(10918797),i=Q.clamp((e-o)/Math.max(.05,.62-o),0,.92);s.lerp(a,i)}return s}function Br(s,e){const t=Go(e),o=new Oa(1,2),a=o.index?o.toNonIndexed():o.clone();o.dispose();const i=a.attributes.position,n=new Float32Array(i.count*3),r=Bi(new J(s),.46),u=Bi(r.clone().multiplyScalar(.76),.35),l=t()*20,c=[new B(.8,.5,.2).normalize(),new B(-.6,.7,-.3).normalize(),new B(.2,-.9,.4).normalize()],d=new B;for(let h=0;h<i.count;h++){d.fromBufferAttribute(i,h);for(const v of c){const y=d.dot(v);y>.62&&d.addScaledVector(v,(.62-y)*.75)}const m=.85+.28*ds(d.x*2.1+l,d.y*2.1,d.z*2.1-l);d.multiplyScalar(m),d.y*=.72,d.y+=.35,i.setXYZ(h,d.x,d.y,d.z);const f=Q.clamp(.35+d.y*.45,0,1),p=u.clone().lerp(r,f);n[h*3]=p.r,n[h*3+1]=p.g,n[h*3+2]=p.b}return a.setAttribute("color",new Se(n,3)),a.computeVertexNormals(),a}function b0(s,e,t){const o=Go(t),a=[],i=new vo(.14,.32,3.4,7,4);i.translate(0,1.7,0);const n=i.attributes.position;for(let h=0;h<n.count;h++){const m=n.getY(h);n.setX(h,n.getX(h)+Math.sin(m*.7)*.16)}const r=new J(s),u=new Float32Array(n.count*3);for(let h=0;h<n.count;h++)u[h*3]=r.r,u[h*3+1]=r.g,u[h*3+2]=r.b;a.push({pos:n.array.slice(),col:u,idx:Array.from(i.index.array)}),i.dispose();const l=new J(e),c=l.clone().multiplyScalar(.72),d=[[0,3.9,0,1.45,1.15,1.45],[.75,3.3,.45,1.05,.85,1.05],[-.7,3.45,-.35,1.1,.9,1],[.15,4.6,-.2,.95,.85,.95]];for(let h=0;h<d.length;h++){const[m,f,p,v,y,T]=d[h],_=new Oa(1,1),C=_.attributes.position,P=new Float32Array(C.count*3),b=o()*10+h*3;for(let x=0;x<C.count;x++){const w=C.getX(x),S=C.getY(x),M=C.getZ(x),A=.86+.26*ds(w*2+b,S*2,M*2);C.setXYZ(x,m+w*v*A,f+S*y*A,p+M*T*A);const k=c.clone().lerp(l,Q.clamp(S*.5+.55,0,1));P[x*3]=k.r,P[x*3+1]=k.g,P[x*3+2]=k.b}const g=_.index?Array.from(_.index.array):Array.from({length:C.count},(x,w)=>w);a.push({pos:C.array.slice(),col:P,idx:g}),_.dispose()}return Ua(a)}function x0(s,e,t){const o=Go(t),a=[],i=new J(s),n=new J(e).multiplyScalar(.76),r=[[0,.52,0,1.05,.72,1.05],[.62,.38,.35,.72,.54,.72],[-.58,.4,-.32,.76,.56,.74],[.12,.78,-.18,.66,.52,.66]];for(let u=0;u<r.length;u++){const[l,c,d,h,m,f]=r[u],p=new Oa(1,1),v=p.attributes.position,y=new Float32Array(v.count*3),T=o()*10+u*3;for(let C=0;C<v.count;C++){const P=v.getX(C),b=v.getY(C),g=v.getZ(C),x=.86+.24*ds(P*2.1+T,b*2.1,g*2.1);v.setXYZ(C,l+P*h*x,Math.max(-.08,c+b*m*x),d+g*f*x);const w=n.clone().lerp(i,Q.clamp(b*.5+.58,0,1));y[C*3]=w.r,y[C*3+1]=w.g,y[C*3+2]=w.b}const _=p.index?Array.from(p.index.array):Array.from({length:v.count},(C,P)=>P);a.push({pos:v.array.slice(),col:y,idx:_}),p.dispose()}return Ua(a)}function Ei(s,e,t){const o=Go(t),a=[],i=Br(s,t+5),n=i.attributes.position.array.slice();for(let d=0;d<n.length;d+=3)n[d]*=1.3,n[d+1]*=.65,n[d+2]*=1.3;const r=[];for(let d=0;d<n.length/3;d++)r.push(d);a.push({pos:n,col:i.attributes.color.array.slice(),idx:r}),i.dispose();const u=new J(e).lerp(new J(13493493),.45),l=u.clone().multiplyScalar(.62),c=[[0,0,.12,.1,3.2,.34],[.55,.25,-.38,.28,2.3,.26],[-.5,-.2,.44,-.24,2,.24],[.15,-.5,-.25,-.35,1.7,.22]];for(const[d,h,m,f,p,v]of c){const y=new vo(v*.22,v,p,6,1);y.translate(0,p*.5,0),y.rotateX(m),y.rotateZ(f),y.translate(d,.2,h);const T=y.toNonIndexed();y.dispose();const _=T.attributes.position,C=new Float32Array(_.count*3);for(let b=0;b<_.count;b++){const g=Q.clamp(_.getY(b)/(p+.3),0,1),x=l.clone().lerp(u,g+o()*.05);C[b*3]=x.r,C[b*3+1]=x.g,C[b*3+2]=x.b}const P=[];for(let b=0;b<_.count;b++)P.push(b);a.push({pos:_.array.slice(),col:C,idx:P}),T.dispose()}return Ua(a)}function _0(s,e,t=null){var d;const{R:o,isRingworld:a,waterLevel:i}=e,n=(s==null?void 0:s.palette)||{},r=(s==null?void 0:s.biome)==="mirror_salt_flat";let u;if(a){const p=Math.PI/6*o*.88,v=o-i,y=[],T=[],_=[],C=[];for(let b=0;b<=640;b++){const g=b/640*Math.PI*2,x=Math.cos(g),w=Math.sin(g),S=x,M=w,A=o-v*x,k=-v*w;for(let F=0;F<=144;F++){const D=-p+F/144*(p*2);y.push(D,A,k),T.push(0,S,M);const E=e.evaluateAtRingworld(D,g),z=F===0||F===144?Math.min(i-E,-10):i-E;_.push(z)}}const P=145;for(let b=0;b<640;b++)for(let g=0;g<144;g++){const x=b*P+g,w=x+1,S=x+P,M=S+1;_[x]<-.5&&_[w]<-.5&&_[S]<-.5&&_[M]<-.5||C.push(x,w,M,x,M,S)}u=new it,u.setAttribute("position",new Ue(y,3)),u.setAttribute("normal",new Ue(T,3)),u.setAttribute("aShoreDepth",new Ue(_,1)),u.setIndex(C)}else{u=new lt(o+i,192,128);const h=u.attributes.position,m=u.attributes.normal,f=new Float32Array(h.count);for(let v=0;v<h.count;v++){const y=m.getX(v),T=m.getY(v),_=m.getZ(v),C=e.evaluateAtSphereDir(y,T,_);f[v]=i-C}u.setAttribute("aShoreDepth",new Se(f,1));const p=u.index;if(p){const v=[],y=p.array;for(let T=0;T<y.length;T+=3){const _=y[T],C=y[T+1],P=y[T+2];f[_]<-4&&f[C]<-4&&f[P]<-4||v.push(_,C,P)}u.setIndex(v)}}const l=new Ee({transparent:!0,depthWrite:!1,uniforms:{...t||{},uSunDir:{value:new B(.4,.5,-.7).normalize()},uSunColor:{value:new J(((d=s==null?void 0:s.starConfig)==null?void 0:d.sunColor)??n.sunColor??16770749)},uWaterColor:{value:new J(n.waterColor??1066082)},uSkyZenith:{value:new J(n.skyZenith??728124)},uSkyHorizon:{value:new J(n.skyHorizon??4950456)},uTime:{value:0},uIsSaltFlat:{value:r?1:0},uIsRingworld:{value:a?1:0},uRingShadowInvMat:{value:new We},uRingShadowParams:{value:new La(0,0,0,0)}},vertexShader:`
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

      ${$o}
      ${Hn}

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

        // Local tangent basis around spherical/ringworld up normal
        vec3 refAxis = abs(Nbase.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 T = normalize(cross(refAxis, Nbase));
        vec3 B = cross(Nbase, T);

        // Dual animated normal ripples (projecting world position onto local tangent plane)
        vec2 uv = vec2(dot(vWorldPos, T), dot(vWorldPos, B));
        float rippleFade = 1.0 - smoothstep(400.0, 6000.0, camDist);
        float freq = mix(0.22, 0.07, uIsSaltFlat);
        float amp = mix(0.11, 0.018, uIsSaltFlat) * rippleFade;

        float n1 = noise2(uv * freq + vec2(uTime * 0.42, -uTime * 0.31));
        float n2 = noise2(uv * (freq * 2.4) + vec2(-uTime * 0.51, uTime * 0.46));
        float nx = (n1 - 0.5) * amp + (n2 - 0.5) * amp * 0.6;
        float nz = (noise2(uv * freq + 17.3 + vec2(-uTime * 0.35, uTime * 0.28)) - 0.5) * amp;
        vec3 N = normalize(Nbase + T * nx + B * nz);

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
    `}),c=new Re(u,l);return c.frustumCulled=!1,c.renderOrder=2,c.name="SphericalOceanShell",{mesh:c,geo:u,mat:l}}function w0(s,e,t,o){const a=Go(o),i=new J(s),n=new J(e),r=new J(t),u=[],l=new vo(.45,.95,5.2,8,3);l.translate(0,2.5,0);const c=l.attributes.position,d=new Float32Array(c.count*3);for(let p=0;p<c.count;p++){const v=c.getY(p);c.setX(p,c.getX(p)+Math.sin(v*.45+a()*.2)*.28);const y=i.clone().lerp(r,Math.min(1,v/6)*.25);d[p*3]=y.r,d[p*3+1]=y.g,d[p*3+2]=y.b}u.push({pos:new Float32Array(c.array),col:d,idx:new Uint32Array(l.index.array)}),l.dispose();const h=new lt(2.8,12,8,0,Math.PI*2,0,Math.PI*.58);h.scale(1.15,.58,1.15),h.translate(.18,4.9,0);const m=h.attributes.position,f=new Float32Array(m.count*3);for(let p=0;p<m.count;p++){const v=m.getX(p),y=m.getZ(p),T=Math.hypot(v,y),_=Q.clamp(T/3.1,0,1),C=n.clone().lerp(r,_*.65);f[p*3]=C.r,f[p*3+1]=C.g,f[p*3+2]=C.b}return u.push({pos:new Float32Array(m.array),col:f,idx:new Uint32Array(h.index.array)}),h.dispose(),Ua(u)}function Di(s,e,t){const o=Go(t),a=new J(s),i=new J(e),n=[];for(let r=0;r<5;r++){const u=r/5*Math.PI*2+o()*.4,l=2.4+o()*2.8,c=.42+o()*.25,d=new vo(c,c*.55,l,7,1);d.translate(0,l*.5,0),d.rotateZ((o()-.5)*.55),d.rotateY(u),d.translate(Math.cos(u)*.65,-.2,Math.sin(u)*.65);const h=d.attributes.position,m=new Float32Array(h.count*3);for(let f=0;f<h.count;f++){const p=Q.clamp(h.getY(f)/l,0,1),v=a.clone().lerp(i,p*.85);m[f*3]=v.r,m[f*3+1]=v.g,m[f*3+2]=v.b}n.push({pos:new Float32Array(h.array),col:m,idx:new Uint32Array(d.index.array)}),d.dispose()}return Ua(n)}function Fi(s,e,t){const o=Go(t),a=new J(s).multiplyScalar(.85),i=new J(e),n=[];for(let r=0;r<5;r++){const u=r/5*Math.PI*2+o()*.25,l=r===0?0:1.05+o()*.45,c=r===0?5.6:2.6+o()*2.8,d=new vo(.68,.74,c,6,1);d.translate(Math.cos(u)*l,c*.5-.3,Math.sin(u)*l);const h=d.attributes.position,m=new Float32Array(h.count*3);for(let f=0;f<h.count;f++){const p=Q.clamp(h.getY(f)/c,0,1),v=a.clone().lerp(i,p*.55);m[f*3]=v.r,m[f*3+1]=v.g,m[f*3+2]=v.b}n.push({pos:new Float32Array(h.array),col:m,idx:new Uint32Array(d.index.array)}),d.dispose()}return Ua(n)}class M0{constructor(e){this.scene=e,this.group=new Me,this.group.name="SphericalPlanetGroup",this.scene.add(this.group),this.planetSpec=null,this.evaluator=null,this.terrainMat=null,this.ocean=null,this._blameRayMat=null,this._csmUniforms=null,this._ringShadowInvMat=new We,this._ringShadowParams=new La(0,0,0,0),this.landmarkGroup=new Me,this.landmarkGroup.name="NaturalLandmarksAndProps",this.group.add(this.landmarkGroup),this.propDisposables=[],this.dynamicProps=null,this.propCellCache=new Map,this.propCellDiv=32,this.propSeedInt=1,this.maxLodDepth=u0,this._lastPropUpdateCamPos=new B(1/0,1/0,1/0),this._activeCellKeys=new Set,this.generationId=0,this.frameCounter=0,this.roots=[],this.activeMeshes=[],this.lruCache=new Map,this.protectedKeys=new Set,this.inFlight=new Map,this.pendingQueue=[],this.worker=null,this._initWorker()}setCsmUniforms(e){this._csmUniforms=e||null}_initWorker(){if(!(typeof Worker>"u"))try{this.worker=new Worker(new URL(""+new URL("chunkWorker-CIA1ckB9.js",import.meta.url).href,import.meta.url),{type:"module"}),this.worker.onmessage=e=>this._onWorkerMessage(e.data),this.worker.onerror=e=>{console.warn("[SphericalPlanet] chunkWorker error, falling back to sync:",(e==null?void 0:e.message)||e),this.worker=null}}catch{this.worker=null}}_onWorkerMessage(e){if(!e||e.type!=="chunkReady"||e.genId!==this.generationId)return;const t=this.inFlight.get(e.key);this.inFlight.delete(e.key),!(!t||t.genId!==this.generationId)&&this._applyChunkDataToNode(t,e)}_applyChunkDataToNode(e,t){var i,n;const o=new it;o.setAttribute("position",new Se(t.position,3)),o.setAttribute("normal",new Se(t.normal,3)),o.setAttribute("aPlanet",new Se(t.aPlanet,3)),o.setAttribute("aTex",new Se(t.aTex,3)),o.setAttribute("aW",new Se(t.aW,4)),o.setAttribute("aMorph",new Se(t.aMorph,4)),o.setAttribute("aMorphN",new Se(t.aMorphN,3)),o.setAttribute("aWM",new Se(t.aWM,4)),o.setIndex(new Se(t.index,1)),o.boundingSphere=new Zs(new B(0,0,0),t.boundingRadius);const a=new Re(o,this.terrainMat);a.position.set(t.center[0],t.center[1],t.center[2]),a.castShadow=!0,a.receiveShadow=!0,(n=(i=this.terrainMat)==null?void 0:i.userData)!=null&&n.customDepthMaterial&&(a.customDepthMaterial=this.terrainMat.userData.customDepthMaterial),a.visible=!1,a.matrixAutoUpdate=!0,a.updateMatrix(),a.updateMatrixWorld(!0),this.group.add(a),e.geo=o,e.mesh=a,e.center.set(t.center[0],t.center[1],t.center[2]),e.boundingRadius=t.boundingRadius,e.state="ready",this._touchLru(e.key,e)}_touchLru(e,t){if(this.lruCache.has(e)&&this.lruCache.delete(e),this.lruCache.set(e,t),this.lruCache.size>Ti)for(const[o,a]of this.lruCache){if(this.lruCache.size<=Ti)break;a.depth===0||this.protectedKeys.has(o)||a.mesh&&a.mesh.visible||(this._disposeNodeGeometry(a),this.lruCache.delete(o))}}_disposeNodeGeometry(e){e.mesh&&(this.group.remove(e.mesh),e.mesh=null),e.geo&&(e.geo.dispose(),e.geo=null),e.state==="ready"&&(e.state="empty")}_clearAllChunks(){this.inFlight.clear(),this.pendingQueue.length=0;const e=t=>{if(t&&(t.mesh&&(this.group.remove(t.mesh),t.mesh=null),t.geo&&(t.geo.dispose(),t.geo=null),t.children)){for(const o of t.children)e(o);t.children=null}};for(const t of this.roots)e(t);this.roots=[],this.activeMeshes=[],this.lruCache.clear(),this.protectedKeys.clear()}_clearPropsAndOcean(){for(this.ocean&&(this.group.remove(this.ocean.mesh),this.ocean.geo.dispose(),this.ocean.mat.dispose(),this.ocean=null),this._blameRayMat=null;this.landmarkGroup.children.length>0;)this.landmarkGroup.remove(this.landmarkGroup.children[0]);for(const e of this.propDisposables)e&&typeof e.dispose=="function"&&e.dispose();this.propDisposables.length=0,this.dynamicProps=null,this.propCellCache.clear(),this._activeCellKeys.clear(),this._lastPropUpdateCamPos.set(1/0,1/0,1/0)}loadPlanet(e){this.generationId+=1,this.planetSpec=e,this._clearAllChunks(),this._clearPropsAndOcean(),this.terrainMat&&(this.terrainMat.dispose(),this.terrainMat=null),this.evaluator=Rr(e),this.terrainMat=qc(e),this.worker&&this.worker.postMessage({type:"init",genId:this.generationId,planetSpec:e});const{R:t,isRingworld:o}=this.evaluator,a=o?Math.PI/3*t:Math.PI*.5*t;this.maxLodDepth=Math.max(8,Math.min(11,Math.round(Math.log2(a/14))));for(let i=0;i<6;i++){const n=this._createNode(i,0,-1,-1,1,1,a),r=Nn(this.evaluator,i,-1,-1,1,1,a);this._applyChunkDataToNode(n,r),this.roots.push(n)}this.evaluator.hasWater&&(this.ocean=_0(e,this.evaluator,this._csmUniforms),this.group.add(this.ocean.mesh)),this._buildLandmarksAndPropPools(e),this.evaluator.isBlameCrust&&!this.evaluator.isRingworld&&this.evaluator.blameGlyphNet&&this._buildBlameBlueLightRays(e)}_buildBlameBlueLightRays(e){var v,y;const t=(v=this.evaluator)==null?void 0:v.blameGlyphNet;if(!t||!((y=t.hubs)!=null&&y.length))return;const{R:o,hubs:a}={R:this.evaluator.R,hubs:t.hubs},i=`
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
    `,n=`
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
    `,r=new vo(.65,1,1,16,1,!0);r.translate(0,.5,0);const u=new vo(.18,.34,1,12,1,!0);u.translate(0,.5,0);const l=new Ee({vertexShader:i,fragmentShader:n,transparent:!0,depthWrite:!1,blending:Be,side:ze,toneMapped:!1,uniforms:{uTime:{value:0}}});this._blameRayMat=l;const c=this.evaluator.getAnchorInfo(),d=new B(...c.position),h=210,m=[];for(let T=0;T<a.length;T++){const _=a[T];if(new B(_.ux*o,_.uy*o,_.uz*o).distanceTo(d)<h)continue;const P=this.evaluator.evaluateAtSphereDir(_.ux,_.uy,_.uz),b=o+P-18,g=_.tier===0?2900:_.tier===1?1850:1150,x=_.tier===0?54:_.tier===1?34:20;if(m.push({ux:_.ux,uy:_.uy,uz:_.uz,baseR:b,w:x,h:g}),_.tier<=1){const w=new B(_.ux,_.uy,_.uz).normalize(),S=Math.abs(w.y)<.9?new B(0,1,0):new B(1,0,0),M=new B().crossVectors(S,w).normalize(),A=new B().crossVectors(w,M).normalize(),k=_.tier===0?6:3;for(let F=0;F<k;F++){const D=_.rotPhase+F/k*Math.PI*2+.31,E=F%2===0?.3:.74,z=_.angR*E,R=w.clone().multiplyScalar(Math.cos(z)).addScaledVector(M,Math.sin(z)*Math.cos(D)).addScaledVector(A,Math.sin(z)*Math.sin(D)).normalize();if(R.clone().multiplyScalar(o).distanceTo(d)<h)continue;const G=this.evaluator.evaluateAtSphereDir(R.x,R.y,R.z);m.push({ux:R.x,uy:R.y,uz:R.z,baseR:o+G-14,w:_.tier===0?18:11,h:_.tier===0?1550:880})}}}if(m.length===0){r.dispose(),u.dispose(),l.dispose(),this._blameRayMat=null;return}const f=new Do(r,l,m.length),p=new Do(u,l,m.length);f.frustumCulled=!1,p.frustumCulled=!1;for(let T=0;T<m.length;T++){const _=m[T];ea.set(_.ux,_.uy,_.uz).normalize(),yo.setFromUnitVectors(Ya,ea),da.copy(ea).multiplyScalar(_.baseR),wa.set(_.w,_.h,_.w),zo.compose(da,yo,wa),f.setMatrixAt(T,zo),wa.set(_.w*.65,_.h*1.12,_.w*.65),zo.compose(da,yo,wa),p.setMatrixAt(T,zo)}f.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,this.landmarkGroup.add(f,p),this.propDisposables.push(r,u,l)}_createNode(e,t,o,a,i,n,r){const u=.5*(o+i),l=.5*(a+n),{R:c,isRingworld:d}=this.evaluator,h=new B,m=new B;if(d){const{x:f,theta:p}=Fn(e,u,l,c),v=this.evaluator.evaluateAtRingworld(f,p),y=c-v;m.set(f,c-y*Math.cos(p),-y*Math.sin(p)),h.set(0,Math.cos(p),Math.sin(p))}else{const f=Dn(e,u,l);h.set(f[0],f[1],f[2]);const p=this.evaluator.evaluateAtSphereDir(f[0],f[1],f[2]);m.copy(h).multiplyScalar(c+p)}return{genId:this.generationId,key:`${this.generationId}:${e}:${t}:${o.toFixed(6)}:${a.toFixed(6)}`,face:e,depth:t,u0:o,v0:a,u1:i,v1:n,edgeMeters:r,unitDir:h,center:m,boundingRadius:r*.85+480,state:"empty",mesh:null,geo:null,children:null}}_ensureChildren(e){if(e.children)return e.children;const t=.5*(e.u0+e.u1),o=.5*(e.v0+e.v1),a=e.depth+1,i=e.edgeMeters*.5;return e.children=[this._createNode(e.face,a,e.u0,e.v0,t,o,i),this._createNode(e.face,a,t,e.v0,e.u1,o,i),this._createNode(e.face,a,e.u0,o,t,e.v1,i),this._createNode(e.face,a,t,o,e.u1,e.v1,i)],e.children}_requestNode(e,t){if(e.state==="empty"){if(this.lruCache.has(e.key)){const o=this.lruCache.get(e.key);if(o&&o.geo&&o.mesh){this._touchLru(e.key,o);return}}e.state="pending",this.pendingQueue.push({node:e,priority:t})}}_flushWorkerQueue(){if(this.pendingQueue.length!==0){for(this.pendingQueue.sort((e,t)=>e.priority-t.priority);this.pendingQueue.length>0&&this.inFlight.size<h0;){const{node:e}=this.pendingQueue.shift();if(!(e.genId!==this.generationId||e.state!=="pending"))if(this.worker)this.inFlight.set(e.key,e),this.worker.postMessage({type:"buildChunk",genId:this.generationId,key:e.key,face:e.face,depth:e.depth,u0:e.u0,v0:e.v0,u1:e.u1,v1:e.v1,edgeMeters:e.edgeMeters});else{const t=Nn(this.evaluator,e.face,e.u0,e.v0,e.u1,e.v1,e.edgeMeters);this._applyChunkDataToNode(e,t)}}for(let e=0;e<this.pendingQueue.length;e++){const t=this.pendingQueue[e].node;t.state==="pending"&&(t.state="empty")}this.pendingQueue.length=0}}_buildLandmarksAndPropPools(e){var W,O;const t=(e==null?void 0:e.palette)||{},o=(e==null?void 0:e.biome)||"mirror_salt_flat",a=!!((W=e==null?void 0:e.terrain)!=null&&W.isVacuum||((O=e==null?void 0:e.atmosphere)==null?void 0:O.enabled)===!1),i=p0(`${(e==null?void 0:e.seed)||"YG-4092"}:${o}`);this.propSeedInt=i;const{R:n,isRingworld:r}=this.evaluator;this.propCellDiv=Math.max(16,Math.min(96,Math.round(Math.PI*.5*n/115)));const u=!a&&o==="biolum_mycelium",l=!a&&(o==="coral_pelagic"||o==="methane_archipelago"),c=!a&&(o==="basalt_pillars"||o==="crimson_caldera"),d=!a&&(o==="crystal_tundra"||o==="mirror_salt_flat"),h=!a&&(o==="sandstone_canyon"||o==="obsidian_dunes"),m=o==="blame_megacity_crust",f=!a&&(o==="verdant_hills"||o==="ringworld_interior"||o==="floating_karst"||o==="jade_cloud_peaks"||u||l),p=t.groundHigh??8024936,v=t.groundMid??10062712,y=a?6053994:p,T=u?t.groundHigh??7294361:l?3903330:o==="jade_cloud_peaks"?3829347:o==="verdant_hills"?5606456:t.groundLow??3886400,_=u?t.emissiveAccent??5177307:l?t.groundAccent??16743275:o==="verdant_hills"?7515460:T,C=u?3878233:6046514,P=new vr({vertexColors:!0,roughness:m?.45:d?.35:.85,metalness:m?.35:d?.12:.04,envMapIntensity:.88});this.propDisposables.push(P);const b=g0(p,v,i+11),g=c?Fi(p,t.groundAccent??v,i+29):d?Ei(p,t.groundAccent??8120575,i+29):y0(p,v,i+29),x=Br(y,i+47);let w;u?w=Di(t.groundMid??4534894,t.emissiveAccent??5177307,i+67):l?w=Di(t.groundMid??4099937,t.groundAccent??16743275,i+67):f?w=x0(_,T,i+67):c?w=Fi(y,t.groundAccent??v,i+67):w=Ei(y,d?t.groundAccent??8959180:v,i+83);let S=null;u?S=w0(C,T,t.emissiveAccent??5177307,i+97):f&&(S=b0(C,T,i+97)),this.propDisposables.push(b,g,x,w),S&&this.propDisposables.push(S);const M=this.evaluator.getAnchorInfo(),A=new B(...M.position),F=!!(e!=null&&e.surfaceMegastructure)?(e.surfaceMegastructure.padRadius||95)+22:0,D=new Do(x,P,480);D.castShadow=!0,D.receiveShadow=!0,D.frustumCulled=!1,this.landmarkGroup.add(D);const E=new Do(w,P,a?140:560);E.castShadow=!0,E.receiveShadow=!0,E.frustumCulled=!1,this.landmarkGroup.add(E);let z=null;S&&(z=new Do(S,P,380),z.castShadow=!0,z.receiveShadow=!0,z.frustumCulled=!1,this.landmarkGroup.add(z));const R=new Do(b,P,48);R.castShadow=!0,R.receiveShadow=!0,R.frustumCulled=!1,this.landmarkGroup.add(R);const L=new Do(g,P,110);L.castShadow=!0,L.receiveShadow=!0,L.frustumCulled=!1,this.landmarkGroup.add(L),this.dynamicProps={boulderIM:D,floraIM:E,treeIM:z,dynArchIM:R,dynHoodooIM:L,hasTrees:f,isVacuum:a,isMycelium:u,isCoral:l,isCanyon:h,isIcyOrSalt:d,isBasalt:c,isBlame:m,anchorVec:A,anchorClearDist:F,seedInt:i,isRingworld:r};const G=this._localTangentOffsetToWorld(0,0);this._updateStreamedProps(G,!0)}_localTangentOffsetToWorld(e,t){const{R:o,isRingworld:a}=this.evaluator;if(a){const i=-t/o;return new B(e,o*(1-Math.cos(i)),-o*Math.sin(i))}return new B(e,o,t).normalize().multiplyScalar(o)}_worldPosToPropCell(e,t,o){const a=this.propCellDiv,{R:i,isRingworld:n}=this.evaluator;if(n){const d=Math.PI/6*i,h=t-i;let m=Math.atan2(-o,-h);m<0&&(m+=Math.PI*2);const f=Math.floor(m/(Math.PI/3))%6,p=f*(Math.PI/3),v=Q.clamp(e/d,-.9999,.9999),y=Q.clamp((m-p)/(Math.PI/6),-.9999,.9999),T=Math.min(a-1,Math.max(0,Math.floor((v+1)*.5*a))),_=Math.min(a-1,Math.max(0,Math.floor((y+1)*.5*a)));return{face:f,ci:T,cj:_}}const r=Math.hypot(e,t,o)||1,u=r0(e/r,t/r,o/r),l=Math.min(a-1,Math.max(0,Math.floor((u.u+1)*.5*a))),c=Math.min(a-1,Math.max(0,Math.floor((u.v+1)*.5*a)));return{face:u.face,ci:l,cj:c}}_getOrBuildPropCell(e,t,o){const a=e<<20|t<<10|o,i=this.propCellCache.get(a);if(i)return i;const n=[],r=this.dynamicProps;if(!r||!this.evaluator)return n;const u=this.propCellDiv,l=-1+t/u*2,c=-1+(t+1)/u*2,d=-1+o/u*2,h=-1+(o+1)/u*2,m=v0(r.seedInt^Math.imul(e+1,73856093)^Math.imul(t+17,19349663)^Math.imul(o+31,83492791)),f=Go(m),{R:p,isRingworld:v,hasWater:y,waterLevel:T}=this.evaluator,_=(w,S,M,A,k=!1)=>{for(let F=0;F<S;F++){const D=l+f()*(c-l),E=d+f()*(h-d),z=f()*Math.PI*2,R=M[0]+f()*(M[1]-M[0]),L=.84+f()*.34;let G,W,O;if(v){const{x:X,theta:ee}=Fn(e,D,E,p);G=X,W=p*(1-Math.cos(ee)),O=-p*Math.sin(ee)}else{const X=Dn(e,D,E);G=X[0]*p,W=X[1]*p,O=X[2]*p}const Z=this.evaluator.evaluateAtWorldPos(G,W,O),I=Z.h;if(y){const X=k?T-4.5:T+.6;if(I<X)continue}const N=Z.groundPoint;if(r.anchorClearDist>0&&Math.hypot(N[0]-r.anchorVec.x,N[1]-r.anchorVec.y,N[2]-r.anchorVec.z)<r.anchorClearDist||!v&&Math.hypot(N[0],N[1]-p,N[2])<22)continue;const H=Z.upNormal,U=N[0]-H[0]*A,q=N[1]-H[1]*A,$=N[2]-H[2]*A;ea.set(H[0],H[1],H[2]).normalize(),yo.setFromUnitVectors(Ya,ea),Ai.setFromAxisAngle(Ya,z),yo.multiply(Ai),n.push({id:`${a}:${w}:${F}`,kind:w,px:U,py:q,pz:$,qx:yo.x,qy:yo.y,qz:yo.z,qw:yo.w,sx:R,sy:R*L,sz:R})}},C=r.isBlame?2:r.isVacuum?6:5,P=r.isVacuum?2:r.isBlame?1:r.hasTrees?7:4,b=r.treeIM?r.isMycelium?5:4:0,g=r.isCanyon||r.isBasalt||r.isIcyOrSalt?2:f()<.45?1:0,x=r.isCanyon?.34:r.isVacuum||r.isBlame?.08:.16;if(_("boulder",C,[1,2.9],.35,!1),_("flora",P,r.hasTrees?[1.2,2.7]:[.85,1.9],.22,r.isCoral),b>0&&_("tree",b,r.isMycelium?[1.3,2.6]:[1.35,2.85],.35,!1),g>0&&_("hoodoo",g,[1.05,2.25],.85,!1),f()<x&&_("arch",1,[1.5,2.75],1.25,!1),this.propCellCache.size>=512){const w=this.propCellCache.keys().next().value;w!==void 0&&this.propCellCache.delete(w)}return this.propCellCache.set(a,n),n}_updateStreamedProps(e,t=!1){if(!this.dynamicProps||!this.evaluator||!t&&e.distanceToSquared(this._lastPropUpdateCamPos)<144)return;this._lastPropUpdateCamPos.copy(e);const o=this.dynamicProps,a=this.getSurfaceInfoAtWorldPos(e),i=a.groundPoint,n=a.upNormal,r=Math.abs(n.y)<.9?Pi.set(0,1,0):Pi.set(1,0,0),u=m0.crossVectors(r,n).normalize(),l=new B().crossVectors(n,u).normalize(),c=[];this._activeCellKeys.clear();const d=6,h=96;for(let w=-d;w<=d;w++)for(let S=-d;S<=d;S++){const M=S*h,A=w*h;if(M*M+A*A>650*650)continue;da.copy(i).addScaledVector(u,M).addScaledVector(l,A);const k=this._worldPosToPropCell(da.x,da.y,da.z),F=k.face<<20|k.ci<<10|k.cj;this._activeCellKeys.has(F)||(this._activeCellKeys.add(F),c.push(k))}const m=580,f=490;let p=0,v=0,y=0,T=0,_=0;const C=o.boulderIM.instanceMatrix.count,P=o.floraIM.instanceMatrix.count,b=o.treeIM?o.treeIM.instanceMatrix.count:0,g=o.dynArchIM.instanceMatrix.count,x=o.dynHoodooIM.instanceMatrix.count;for(let w=0;w<c.length;w++){const S=c[w],M=this._getOrBuildPropCell(S.face,S.ci,S.cj);for(let A=0;A<M.length;A++){const k=M[A],F=Math.hypot(k.px-i.x,k.py-i.y,k.pz-i.z);if(F>m)continue;const D=F<=f?1:f0(m,f,F);D<=.02||(ea.set(k.px,k.py,k.pz),yo.set(k.qx,k.qy,k.qz,k.qw),wa.set(k.sx*D,k.sy*D,k.sz*D),zo.compose(ea,yo,wa),k.kind==="boulder"&&p<C?o.boulderIM.setMatrixAt(p++,zo):k.kind==="flora"&&v<P?o.floraIM.setMatrixAt(v++,zo):k.kind==="tree"&&o.treeIM&&y<b?o.treeIM.setMatrixAt(y++,zo):k.kind==="arch"&&T<g?o.dynArchIM.setMatrixAt(T++,zo):k.kind==="hoodoo"&&_<x&&o.dynHoodooIM.setMatrixAt(_++,zo))}}o.boulderIM.count=p,o.boulderIM.instanceMatrix.needsUpdate=!0,o.floraIM.count=v,o.floraIM.instanceMatrix.needsUpdate=!0,o.treeIM&&(o.treeIM.count=y,o.treeIM.instanceMatrix.needsUpdate=!0),o.dynArchIM.count=T,o.dynArchIM.visible=T>0,o.dynArchIM.instanceMatrix.needsUpdate=!0,o.dynHoodooIM.count=_,o.dynHoodooIM.visible=_>0,o.dynHoodooIM.instanceMatrix.needsUpdate=!0}_rescatterDynamicProps(e){this._updateStreamedProps(e,!0)}getDebugNearbyPropsSummary(e,t=260){if(!this.dynamicProps||!this.evaluator||!e)return{cellCount:0,props:[]};const a=this.getSurfaceInfoAtWorldPos(e).groundPoint,i=[];for(const n of this._activeCellKeys){const r=this.propCellCache.get(n);if(r)for(let u=0;u<r.length;u++){const l=r[u];Math.hypot(l.px-a.x,l.py-a.y,l.pz-a.z)<=t&&i.push({id:l.id,kind:l.kind,x:Number(l.px.toFixed(4)),y:Number(l.py.toFixed(4)),z:Number(l.pz.toFixed(4))})}}return{cellCount:this._activeCellKeys.size,props:i}}update(e,t,o,a=0,i=null){if(!this.evaluator||!this.terrainMat)return;if(this.frameCounter+=1,this.terrainMat.userData.updateUniforms(t,a,o,this._ringShadowInvMat,this._ringShadowParams),this.ocean){const p=this.ocean.mat.uniforms;o&&p.uSunDir.value.copy(o).normalize(),p.uTime.value=a,p.uRingShadowInvMat.value.copy(this._ringShadowInvMat),p.uRingShadowParams.value.copy(this._ringShadowParams)}this._blameRayMat&&(this._blameRayMat.uniforms.uTime.value=a),i&&(i.updateMatrixWorld(),zi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ki.setFromProjectionMatrix(zi));const{R:n,isRingworld:r}=this.evaluator,u=t.length(),l=ea.copy(t).divideScalar(u||1),c=Math.min(250,n*.08),d=!r&&u>n+c?(n-c*.85)/u:-1,h=d>-1?Math.acos(Q.clamp(d,-1,1)):Math.PI;for(const p of this.activeMeshes)p.visible=!1;this.activeMeshes.length=0,this.protectedKeys.clear();const m=p=>{if(this.protectedKeys.add(p.key),!r&&p.depth>=1&&u>n+c){const T=Math.acos(Q.clamp(l.dot(p.unitDir),-1,1)),_=p.edgeMeters*.78/n;if(T-_>h+.14)return}if(i&&p.depth>=1&&(Ri.set(p.center,p.boundingRadius),!ki.intersectsSphere(Ri)))return;const v=Math.max(1,t.distanceTo(p.center)-p.edgeMeters*.28);if(p.depth<this.maxLodDepth&&v<p.edgeMeters*d0){const T=this._ensureChildren(p);for(let C=0;C<4;C++)this.protectedKeys.add(T[C].key);let _=!0;for(let C=0;C<4;C++){const P=T[C];if(P.state==="ready")this._touchLru(P.key,P);else{_=!1;const b=t.distanceTo(P.center);this._requestNode(P,b/Math.max(P.edgeMeters,1))}}if(_){for(let C=0;C<4;C++)m(T[C]);return}}p.state==="ready"&&p.mesh?(p.mesh.visible=!0,this.activeMeshes.push(p.mesh),this._touchLru(p.key,p)):this._requestNode(p,v/Math.max(p.edgeMeters,1))};for(const p of this.roots)m(p);this._flushWorkerQueue(),this.getSurfaceInfoAtWorldPos(t).altitude<1650&&this._updateStreamedProps(t,!1)}getSurfaceInfoAtWorldPos(e){if(!this.evaluator)return{groundRadius:2e4,altitude:e.length()-2e4,groundPoint:e.clone().normalize().multiplyScalar(2e4),upNormal:e.clone().normalize(),isWater:!1,isRingworld:!1,ringCenter:null};const t=this.evaluator.evaluateAtWorldPos(e.x,e.y,e.z);return{groundRadius:t.groundRadius,altitude:t.altitude,groundPoint:new B(t.groundPoint[0],t.groundPoint[1],t.groundPoint[2]),upNormal:new B(t.upNormal[0],t.upNormal[1],t.upNormal[2]),isWater:t.isWater,isRingworld:t.isRingworld,ringCenter:t.ringCenter?new B(t.ringCenter[0],t.ringCenter[1],t.ringCenter[2]):null}}getInitialOrbitSpawn(){const e=this.evaluator?this.evaluator.R:4200;if(this.evaluator?this.evaluator.isRingworld:!1){const c=Math.round(Math.max(1400,e*.34)),d=new B(0,c,Math.round(c*.48)),h=new B(0,e-c,-Math.round(c*.48)).normalize(),m=new B(0,-.02,-.999).normalize();return{position:d,up:h,forward:m}}const o=Math.round(Math.max(1050,e*.52)),a=new B(.04,1,.27).normalize(),i=this.getSurfaceInfoAtWorldPos(a.clone().multiplyScalar(e)),n=a.clone().multiplyScalar(i.groundRadius+o),r=a.clone(),u=new B(0,0,-1);u.addScaledVector(r,-u.dot(r)).normalize();const l=u.multiplyScalar(Math.cos(.64)).addScaledVector(r,-Math.sin(.64)).normalize();return{position:n,up:r,forward:l}}getSurfaceMegastructureAnchor(){var r,u;if(!this.evaluator)return{position:new B(0,2e4,-400),upNormal:new B(0,1,0),tangentQuat:new $e,groundRadius:2e4};const e=this.evaluator.getAnchorInfo(),t=new B(...e.position),o=new B(...e.upNormal).normalize(),a=Number(((u=(r=this.planetSpec)==null?void 0:r.surfaceMegastructure)==null?void 0:u.yaw)??0),i=new $e().setFromUnitVectors(Ya,o),n=new $e().setFromAxisAngle(Ya,a);return i.multiply(n),{position:t,upNormal:o,tangentQuat:i,groundRadius:e.groundRadius}}setRingOccluder(e,t){e&&this._ringShadowInvMat.copy(e),t&&this._ringShadowParams.copy(t)}raycastPlanet(e){if(!e||this.activeMeshes.length===0)return null;const t=e.intersectObjects(this.activeMeshes,!1);if(!t||t.length===0)return null;const o=t[0],a=o.face?o.face.normal.clone().transformDirection(o.object.matrixWorld).normalize():this.getSurfaceInfoAtWorldPos(o.point).upNormal;return{hit:!0,point:o.point.clone(),normal:a}}dispose(){this.generationId+=1,this._clearAllChunks(),this._clearPropsAndOcean(),this.terrainMat&&(this.terrainMat.dispose(),this.terrainMat=null),this.worker&&(this.worker.terminate(),this.worker=null),this.scene.remove(this.group)}}function qo(s,e,t,o,a){const i=new it;return i.setAttribute("position",new Ue(s,3)),i.setAttribute("normal",new Ue(e,3)),i.setAttribute("uv",new Ue(t,2)),i.setAttribute("aZone",new Ue(o,1)),a&&a.length>0&&i.setIndex(a),i.computeBoundingSphere(),i}function Mo(s,e=0){if(!s.getAttribute("aZone")){const t=s.getAttribute("position").count,o=new Float32Array(t);o.fill(e),s.setAttribute("aZone",new Se(o,1))}return s}function se(s){let e=0,t=0;for(const d of s){if(!d)continue;Mo(d,0);const h=d.getAttribute("position");e+=h.count,t+=d.index?d.index.count:h.count}const o=new Float32Array(e*3),a=new Float32Array(e*3),i=new Float32Array(e*2),n=new Float32Array(e),r=new Uint32Array(t);let u=0,l=0;for(const d of s){if(!d)continue;const h=d.getAttribute("position"),m=d.getAttribute("normal"),f=d.getAttribute("uv"),p=d.getAttribute("aZone"),v=h.count;if(o.set(h.array,u*3),m&&a.set(m.array,u*3),f&&i.set(f.array,u*2),p&&n.set(p.array,u),d.index){const y=d.index.array;for(let T=0;T<y.length;T++)r[l++]=y[T]+u}else for(let y=0;y<v;y++)r[l++]=u+y;u+=v,d.dispose()}const c=new it;return c.setAttribute("position",new Se(o,3)),c.setAttribute("normal",new Se(a,3)),c.setAttribute("uv",new Se(i,2)),c.setAttribute("aZone",new Se(n,1)),c.setIndex(new Se(r,1)),c.computeBoundingSphere(),c}function ht(s,e,t=96,o=Math.PI*2,a=!0,i=0){const n=s,r=n.length,u=o>=Math.PI*1.998,l=Math.max(4,Math.round(t)),c=[],d=[],h=[],m=[],f=[],p=new Float32Array(r+1);for(let v=0;v<r;v++){const y=n[v],T=n[(v+1)%r];p[v+1]=p[v]+Math.hypot(T.dr-y.dr,T.dy-y.dy)}for(let v=0;v<r;v++){const y=n[v],T=n[(v+1)%r],_=T.dr-y.dr,C=T.dy-y.dy,P=Math.hypot(_,C);if(P<1e-6)continue;const b=C/P,g=-_/P,x=y.zone??0,w=c.length/3,S=Math.max(.05,e+y.dr),M=Math.max(.05,e+T.dr);for(let A=0;A<=l;A++){const k=A/l,F=i+k*o,D=Math.cos(F),E=Math.sin(F),z=F*e,R=D*b,L=E*b;c.push(D*S,y.dy,E*S),d.push(R,g,L),h.push(z,p[v]),m.push(x),c.push(D*M,T.dy,E*M),d.push(R,g,L),h.push(z,p[v+1]),m.push(x)}for(let A=0;A<l;A++){const k=w+A*2,F=k+1,D=k+2,E=k+3;f.push(k,F,D,F,E,D)}}if(!u&&a&&r>=3){let v=0;for(let P=0;P<r;P++){const b=n[P],g=n[(P+1)%r];v+=b.dr*g.dy-g.dr*b.dy}const y=v>=0?n:[...n].reverse(),T=y.map(P=>new Rt(P.dr,P.dy)),_=fl.triangulateShape(T,[]),C=(P,b)=>{const g=Math.cos(P),x=Math.sin(P),w=b?-1:1,S=-x*w,M=g*w,A=c.length/3;for(let k=0;k<y.length;k++){const F=y[k],D=Math.max(.05,e+F.dr);c.push(g*D,F.dy,x*D),d.push(S,0,M),h.push(F.dr,F.dy),m.push(1)}for(let k=0;k<_.length;k++){const[F,D,E]=_[k];b?f.push(A+F,A+E,A+D):f.push(A+F,A+D,A+E)}};C(i,!0),C(i+o,!1)}return qo(c,d,h,m,f)}function nt({height:s=40,rTop:e=4.5,rShaft:t=5,rBaseFlare:o=6.5,flareHeight:a=14,topFlare:i=0,topFlareHeight:n=8,radialSegs:r=36,heightSegs:u=24,flutingCount:l=0,flutingDepth:c=0,capTop:d=!0,capBottom:h=!1,zoneVal:m=0}={}){const f=[],p=[],v=[],y=[],T=[],_=Math.max(8,Math.round(r)),C=Math.max(4,Math.round(u)),P=(g,x)=>{const w=Math.max(0,Math.min(1,g/Math.max(s,1e-4)));let S=t+(e-t)*w;if(o>0&&a>0&&g<a){const M=1-g/a;S+=o*M*M*M}if(i>0&&n>0&&g>s-n){const M=(g-(s-n))/n;S+=i*M*M}if(l>0&&c>0){const M=a>0?Math.min(1,Math.max(0,(g-a*.25)/(a*.65))):1,A=.5-.5*Math.cos(x*l);S-=c*A*M}return Math.max(.05,S)};for(let g=0;g<=C;g++){const x=g/C,S=(x<.5?Math.pow(x*2,1.35)*.5:.5+(x-.5))*s,M=Math.max(.02,s*.002);for(let A=0;A<=_;A++){const F=A/_*Math.PI*2,D=Math.cos(F),E=Math.sin(F),z=P(S,F),R=P(Math.min(s,S+M),F),L=P(Math.max(0,S-M),F),G=(R-L)/Math.max(1e-4,Math.min(s,S+M)-Math.max(0,S-M)),W=.01,O=(P(S,F+W)-P(S,F-W))/(2*W),Z=O*D-z*E,I=O*E+z*D,N=G*D,H=1,U=G*E;let q=H*I-U*0,$=U*Z-N*I,X=N*0-H*Z;const ee=Math.hypot(q,$,X)||1;q/=ee,$/=ee,X/=ee,f.push(D*z,S,E*z),p.push(q,$,X),v.push(F*t,S),y.push(m)}}const b=_+1;for(let g=0;g<C;g++)for(let x=0;x<_;x++){const w=g*b+x,S=w+1,M=w+b,A=M+1;T.push(w,M,S,S,M,A)}if(d){const g=f.length/3;f.push(0,s,0),p.push(0,1,0),v.push(0,0),y.push(1);const x=f.length/3;for(let w=0;w<=_;w++){const S=w/_*Math.PI*2,M=P(s,S),A=Math.cos(S)*M,k=Math.sin(S)*M;f.push(A,s,k),p.push(0,1,0),v.push(A,k),y.push(1)}for(let w=0;w<_;w++)T.push(g,x+w+1,x+w)}if(h){const g=f.length/3;f.push(0,0,0),p.push(0,-1,0),v.push(0,0),y.push(1);const x=f.length/3;for(let w=0;w<=_;w++){const S=w/_*Math.PI*2,M=P(0,S),A=Math.cos(S)*M,k=Math.sin(S)*M;f.push(A,0,k),p.push(0,-1,0),v.push(A,k),y.push(1)}for(let w=0;w<_;w++)T.push(g,x+w,x+w+1)}return qo(f,p,v,y,T)}function ka({points3D:s,deckWidth:e=18,deckDepth:t=3.8,parapetHeight:o=1.35,parapetThick:a=.55,lengthSegs:i=68,closed:n=!1}={}){const r=new wo(s.map(g=>g instanceof B?g:new B(g[0],g[1],g[2])),n,"catmullrom",.45),u=e*.5,l=u-a,c=Math.min(t*.42,u*.25),d=[{x:-l,y:0,zone:0},{x:l,y:0,zone:0},{x:l,y:o,zone:6},{x:u,y:o,zone:0},{x:u,y:-t+c,zone:6},{x:u-c*1.35,y:-t,zone:0},{x:-u+c*1.35,y:-t,zone:6},{x:-u,y:-t+c,zone:0},{x:-u,y:o,zone:6},{x:-l,y:o,zone:0}],h=d.length,m=new Float32Array(h+1);for(let g=0;g<h;g++){const x=d[g],w=d[(g+1)%h];m[g+1]=m[g]+Math.hypot(w.x-x.x,w.y-x.y)}const f=Math.max(8,Math.round(i)),p=r.getLength(),v=new B(0,1,0),y=[];for(let g=0;g<=f;g++){const x=g/f,w=r.getPointAt(x),S=r.getTangentAt(x).normalize(),M=new B().crossVectors(S,v);M.lengthSq()<1e-5?M.set(1,0,0):M.normalize();const A=new B().crossVectors(M,S).normalize();y.push({origin:w,right:M,up:A,uMetric:x*p})}const T=[],_=[],C=[],P=[],b=[];for(let g=0;g<h;g++){const x=d[g],w=d[(g+1)%h],S=w.x-x.x,M=w.y-x.y,A=Math.hypot(S,M);if(A<1e-5)continue;const k=-M/A,F=S/A,D=x.zone??0,E=T.length/3;for(let z=0;z<=f;z++){const R=y[z],L=R.right.x*k+R.up.x*F,G=R.right.y*k+R.up.y*F,W=R.right.z*k+R.up.z*F;T.push(R.origin.x+R.right.x*x.x+R.up.x*x.y,R.origin.y+R.right.y*x.x+R.up.y*x.y,R.origin.z+R.right.z*x.x+R.up.z*x.y),_.push(L,G,W),C.push(R.uMetric,m[g]),P.push(D),T.push(R.origin.x+R.right.x*w.x+R.up.x*w.y,R.origin.y+R.right.y*w.x+R.up.y*w.y,R.origin.z+R.right.z*w.x+R.up.z*w.y),_.push(L,G,W),C.push(R.uMetric,m[g+1]),P.push(D)}for(let z=0;z<f;z++){const R=E+z*2,L=R+1,G=R+2,W=R+3;b.push(R,L,G,L,W,G)}}return qo(T,_,C,P,b)}function In(s){const e=[],t=[],o=[],a=[],i=[],n=new B,r=new B,u=new B,l=new B,c=new B,d=new B,h=new B(0,1,0),m=new B;for(let f=0;f<s.length;f++){const p=s[f];Array.isArray(p.start)?n.set(p.start[0],p.start[1],p.start[2]):n.set(p.start.x,p.start.y,p.start.z),Array.isArray(p.end)?r.set(p.end[0],p.end[1],p.end[2]):r.set(p.end.x,p.end.y,p.end.z);const v=p.sagPower??(p.sag?Math.min(4.2,Math.max(1.8,1.9+p.sag/180)):2.6),y=p.halfWidth??(p.width?p.width*.5:1.45),T=Math.max(10,p.segs??28),_=(P,b)=>{const g=Math.pow(P,.88),x=Math.pow(Math.max(0,1-P),v);return b.set(n.x+(r.x-n.x)*g,r.y+(n.y-r.y)*x,n.z+(r.z-n.z)*g),b},C=e.length/3;for(let P=0;P<=T;P++){const b=P/T;_(b,u),_(Math.min(1,b+.01),l),P===T?(_(Math.max(0,b-.01),l),c.subVectors(u,l).normalize()):c.subVectors(l,u).normalize(),m.set(r.x-n.x,0,r.z-n.z),m.lengthSq()<1e-4?m.set(1,0,0):m.normalize(),d.crossVectors(c,m),d.lengthSq()<1e-4&&d.crossVectors(c,h),d.normalize();const g=new B().crossVectors(d,c).normalize(),x=.65+.55*(1-b*.45),w=y*x;e.push(u.x-d.x*w,u.y-d.y*w,u.z-d.z*w),t.push(g.x,g.y,g.z),o.push(b,0),a.push(0),e.push(u.x+d.x*w,u.y+d.y*w,u.z+d.z*w),t.push(g.x,g.y,g.z),o.push(b,1),a.push(0)}for(let P=0;P<T;P++){const b=C+P*2,g=b+1,x=b+2,w=b+3;i.push(b,g,x,g,w,x)}}return qo(e,t,o,a,i)}function oe({wBot:s=10,dBot:e=10,wTop:t=9,dTop:o=9,height:a=40,bevel:i=1,tiers:n=1,setbackRatio:r=.8,zoneFace:u=0,zoneBevel:l=1}={}){const c=[],d=Math.max(1,Math.min(5,Math.round(n)));let h=0;for(let m=0;m<d;m++){const f=m/d,p=(m+1)/d,v=Math.pow(r,m),y=a/d,T=Q.lerp(s,t,f)*v,_=Q.lerp(e,o,f)*v,C=Q.lerp(s,t,p)*v,P=Q.lerp(e,o,p)*v;c.push(S0(T,_,C,P,h,h+y,i*v,u,l)),h+=y}return c.length===1?c[0]:se(c)}function S0(s,e,t,o,a,i,n,r,u){const l=[],c=[],d=[],h=[],m=[],f=(g,x,w)=>{const S=g*.5,M=x*.5,A=Math.min(w,S*.42,M*.42);return[[-S+A,M,r],[S-A,M,u],[S,M-A,r],[S,-M+A,u],[S-A,-M,r],[-S+A,-M,u],[-S,-M+A,r],[-S,M-A,u]]},p=f(s,e,n),v=f(t,o,n),y=Math.max(.01,i-a);let T=0;for(let g=0;g<8;g++){const x=(g+1)%8,[w,S,M]=p[g],[A,k]=p[x],[F,D]=v[g],[E,z]=v[x],R=Math.hypot(A-w,k-S);if(R<1e-5)continue;const L=A-w,G=0,W=k-S,O=F-w,Z=y,I=D-S;let N=G*I-W*Z,H=W*O-L*I,U=L*Z-G*O;const q=Math.hypot(N,H,U)||1;N/=q,H/=q,U/=q;const $=l.length/3;l.push(w,a,S,A,a,k,E,i,z,F,i,D),c.push(N,H,U,N,H,U,N,H,U,N,H,U),d.push(T,a,T+R,a,T+R,i,T,i),h.push(M,M,M,M),m.push($,$+1,$+2,$,$+2,$+3),T+=R}const _=l.length/3;l.push(0,i,0),c.push(0,1,0),d.push(0,0),h.push(u);const C=l.length/3;for(let g=0;g<8;g++)l.push(v[g][0],i,v[g][1]),c.push(0,1,0),d.push(v[g][0],v[g][1]),h.push(u);for(let g=0;g<8;g++)m.push(_,C+g,C+(g+1)%8);const P=l.length/3;l.push(0,a,0),c.push(0,-1,0),d.push(0,0),h.push(u);const b=l.length/3;for(let g=0;g<8;g++)l.push(p[g][0],a,p[g][1]),c.push(0,-1,0),d.push(p[g][0],p[g][1]),h.push(u);for(let g=0;g<8;g++)m.push(P,b+(g+1)%8,b+g);return qo(l,c,d,h,m)}function Pt(s,e,t,o,a,i,n,r,u=2){const l=n.x-i.x,c=n.y-i.y,d=n.z-i.z,h=Math.hypot(l,c,d);if(h<1e-4)return;const m=new B(l/h,c/h,d/h),f=Math.abs(m.y)<.9?new B(0,1,0):new B(1,0,0),p=new B().crossVectors(m,f).normalize(),v=new B().crossVectors(m,p).normalize(),y=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let T=0;T<4;T++){const _=y[T],C=y[(T+1)%4],P=(_[0]+C[0])*.5,b=(_[1]+C[1])*.5,g=new B().addScaledVector(p,P).addScaledVector(v,b).normalize(),x=new B().copy(i).addScaledVector(p,_[0]*r).addScaledVector(v,_[1]*r),w=new B().copy(i).addScaledVector(p,C[0]*r).addScaledVector(v,C[1]*r),S=new B().copy(n).addScaledVector(p,C[0]*r).addScaledVector(v,C[1]*r),M=new B().copy(n).addScaledVector(p,_[0]*r).addScaledVector(v,_[1]*r),A=s.length/3;s.push(x.x,x.y,x.z,w.x,w.y,w.z,S.x,S.y,S.z,M.x,M.y,M.z),e.push(g.x,g.y,g.z,g.x,g.y,g.z,g.x,g.y,g.z,g.x,g.y,g.z),t.push(0,0,r*2,0,r*2,h,0,h),o.push(u,u,u,u),a.push(A,A+1,A+2,A,A+2,A+3)}}function C0({radius:s=1e3,width:e=80,height:t=50,bays:o=24,arcAngle:a=Math.PI*.5,chordThick:i=5,startAngle:n=0}={}){const r=[],u=[],l=[],c=[],d=[],h=Math.max(3,Math.round(o)),m=e*.5,f=t*.5,p=i*.5,v=(_,C,P)=>{const b=n+_/h*a,g=Math.max(1,s+C);return new B(Math.cos(b)*g,P,Math.sin(b)*g)},y=[[-m,-f],[m,-f],[m,f],[-m,f]];for(let _=0;_<h;_++){const C=y.map(([b,g])=>v(_,b,g)),P=y.map(([b,g])=>v(_+1,b,g));for(let b=0;b<4;b++)Pt(r,u,l,c,d,C[b],P[b],p*1.15,2),Pt(r,u,l,c,d,C[b],C[(b+1)%4],p*.85,2),(_+b)%2===0?Pt(r,u,l,c,d,C[b],P[(b+1)%4],p*.65,2):Pt(r,u,l,c,d,C[(b+1)%4],P[b],p*.65,2)}const T=y.map(([_,C])=>v(h,_,C));for(let _=0;_<4;_++)Pt(r,u,l,c,d,T[_],T[(_+1)%4],p*.85,2);return qo(r,u,l,c,d)}function _t({length:s=120,width:e=12,depth:t=12,bays:o=10,chordThick:a=.85}={}){const i=[],n=[],r=[],u=[],l=[],c=Math.max(2,Math.round(o)),d=e*.5,h=t*.5,m=a*.5,f=[[-d,-h],[d,-h],[d,h],[-d,h]];for(let p=0;p<c;p++){const v=p/c*s,y=(p+1)/c*s,T=f.map(([C,P])=>new B(C,v,P)),_=f.map(([C,P])=>new B(C,y,P));for(let C=0;C<4;C++)Pt(i,n,r,u,l,T[C],_[C],m*1.15,2),Pt(i,n,r,u,l,T[C],T[(C+1)%4],m*.8,2),(p+C)%2===0?Pt(i,n,r,u,l,T[C],_[(C+1)%4],m*.6,2):Pt(i,n,r,u,l,T[(C+1)%4],_[C],m*.6,2)}return qo(i,n,r,u,l)}function pa(s=40,e=75,t=1.6){const o=s*.5,a=Math.max(t*2,s*.048),i=Math.max(t*2.4,s*.036),n=[],r=[],u=[],l=[],c=[],d=(g,x,w,S,M,A,k,F,D,E)=>{const z=g-S*.5,R=g+S*.5,L=x-M*.5,G=x+M*.5,W=w-A*.5,O=w+A*.5,Z=[{c:[[z,G,O],[R,G,O],[R,G,W],[z,G,W]],n:[0,1,0],z:k,u:[D,E]},{c:[[z,L,W],[R,L,W],[R,L,O],[z,L,O]],n:[0,-1,0],z:k,u:[D,E]},{c:[[R,L,O],[R,L,W],[R,G,W],[R,G,O]],n:[1,0,0],z:F,u:[E,D*.2]},{c:[[z,L,W],[z,L,O],[z,G,O],[z,G,W]],n:[-1,0,0],z:F,u:[E,D*.2]},{c:[[z,L,O],[R,L,O],[R,G,O],[z,G,O]],n:[0,0,1],z:F,u:[D,D*.2]},{c:[[R,L,W],[z,L,W],[z,G,W],[R,G,W]],n:[0,0,-1],z:F,u:[D,D*.2]}];for(const I of Z){const N=n.length/3,H=[[0,0],[I.u[0],0],[I.u[0],I.u[1]],[0,I.u[1]]];for(let U=0;U<4;U++)n.push(I.c[U][0],I.c[U][1],I.c[U][2]),r.push(I.n[0],I.n[1],I.n[2]),u.push(H[U][0],H[U][1]),l.push(I.z);c.push(N,N+1,N+2,N,N+2,N+3)}};d(0,0,0,a,i,e*.96,1,2,40,240);const h=6,m=e*.92,f=m/h,p=e*.016,v=f-p,y=a*.66,T=[.78,.96,1,1,.94,.72],_=Math.max(t*.38,s*.005),C=(g,x,w,S,M)=>{const A=Math.cos(S),k=Math.sin(S),F=x*A-w*k,D=x*k+w*A,E=Math.cos(M),z=Math.sin(M),R=g*E-F*z,L=g*z+F*E;return[R,L,D]},P=Math.max(p*.72,e*.009),b=i*.74;for(let g=0;g<=h;g++){const x=-m*.5+g*f,w=T[Math.min(h-1,g)],S=T[Math.max(0,g-1)],M=Math.max(a*1.4,o*Math.max(w,S)*.96);d(0,0,x,M*2,b,P,1,1,80,16)}for(let g=0;g<h;g++){const x=-m*.5+(g+.5)*f,w=Math.max(y+a*.8,o*T[g]),S=w-y,M=(g%2===0?1:-1)*.042+(g-2.5)*.014,A=g*80,k=(g+1)*80;for(const F of[-1,1]){const D=F*.075,E=F>0?y:-w,z=F>0?w:-y,R=-v*.5,L=v*.5,G=F>0?0:120,W=F>0?120:0,O=(H,U,q)=>{const[$,X,ee]=C(H,U,q,M,D);return[$,X,ee+x]},Z=(H,U,q)=>C(H,U,q,M,D);for(const H of[1,-1]){const[U,q,$]=Z(0,H,0),X=H*_,ee=H>0?[[E,X,L,G,k],[z,X,L,W,k],[z,X,R,W,A],[E,X,R,G,A]]:[[E,X,R,G,A],[z,X,R,W,A],[z,X,L,W,k],[E,X,L,G,k]],V=n.length/3;for(const ae of ee){const[te,me,le]=O(ae[0],ae[1],ae[2]);n.push(te,me,le),r.push(U,q,$),u.push(ae[3],ae[4]),l.push(5)}c.push(V,V+1,V+2,V,V+2,V+3)}const I=(H,U,q,$,X,ee)=>{const[V,ae,te]=Z(X[0],X[1],X[2]),me=[H,U,q,$],le=[[0,0],[ee,0],[ee,6],[0,6]],he=n.length/3;for(let Ce=0;Ce<4;Ce++){const[we,_e,Pe]=O(me[Ce][0],me[Ce][1],me[Ce][2]);n.push(we,_e,Pe),r.push(V,ae,te),u.push(le[Ce][0],le[Ce][1]),l.push(1)}c.push(he,he+1,he+2,he,he+2,he+3)},N=Math.max(20,S*.25);I([E,-_,L],[z,-_,L],[z,_,L],[E,_,L],[0,0,1],N),I([z,-_,R],[E,-_,R],[E,_,R],[z,_,R],[0,0,-1],N),I([z,-_,L],[z,-_,R],[z,_,R],[z,_,L],[1,0,0],80),I([E,-_,R],[E,-_,L],[E,_,L],[E,_,R],[-1,0,0],80)}}return qo(n,r,u,l,c)}function T0(s){let e=s>>>0||1;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Qt({radius:s=6700,startAngle:e=0,arcAngle:t=Math.PI/16,baseWidth:o=540,baseHeight:a=290,trenchWidth:i=165,trenchDepth:n=220,tierSeed:r=101,complexity:u=.72}={}){const l=T0(r),c=[],d=o*.5,h=a*.5,m=Math.min(a*.16,o*.1),f=Math.min(i*.5,h-m*1.45),p=Math.min(n,o*.52),v=Math.min(h*.34,h-m*1.35),y=Math.min(o*.16,o*.24),T=Math.max(8,Math.round(t*72)),_=[{dr:-d+m,dy:-h,zone:0},{dr:d-m,dy:-h,zone:0},{dr:d,dy:-h+m,zone:1},{dr:d,dy:-f-m*.4,zone:0},{dr:d-m*.5,dy:-f,zone:1},{dr:d-p,dy:-f*.88,zone:3},{dr:d-p,dy:f*.88,zone:3},{dr:d-m*.5,dy:f,zone:1},{dr:d,dy:f+m*.4,zone:0},{dr:d,dy:h-m,zone:1},{dr:d-m,dy:h,zone:0},{dr:-d+m,dy:h,zone:0},{dr:-d,dy:h-m,zone:1},{dr:-d,dy:v,zone:0},{dr:-d+y,dy:v*.82,zone:3},{dr:-d+y,dy:-v*.82,zone:3},{dr:-d,dy:-v,zone:0},{dr:-d,dy:-h+m,zone:1}];c.push(ht(_,s,T,t,!0,e));const C=u>.5?3+(l()>.45?1:0):2;for(let P=0;P<C;P++){const g=P%2===0?1:-1,x=.28+l()*.44,w=t*x,S=e+t*(.06+l()*Math.max(.05,.88-x)),M=Math.max(4,Math.round(w*64)),A=o*(.36+l()*.34),k=(l()-.5)*(o-A)*.55,F=1+(l()>.35?1:0)+(l()>.72?1:0);let D=g*(h-2),E=A;for(let z=0;z<F;z++){const R=a*(.18+l()*.16)*Math.pow(.76,z),L=Math.min(R*.25,E*.14),G=E*.5,W=D,O=D+g*R,Z=Math.min(W,O),I=Math.max(W,O),N=z===F-1&&F>=2?3:0,H=[{dr:k-G,dy:Z,zone:0},{dr:k+G,dy:Z,zone:0},{dr:k+G,dy:I-L,zone:N},{dr:k+G-L,dy:I,zone:1},{dr:k-G+L,dy:I,zone:0},{dr:k-G,dy:I-L,zone:1}];c.push(ht(H,s,M,w*Math.pow(.8,z),!0,S+w*z*.08)),D=O-g*1.5,E*=.68}}for(let P=0;P<2;P++){const b=t*(.18+l()*.14),g=e+t*(P===0?.14:.62),x=P%2===0?1:-1,w=x>0?f+m*.5:-h+m*.8,S=x>0?h-m*.8:-f-m*.5;if(S-w>8){const M=o*.085,A=Math.min(M*.45,(S-w)*.22),k=[{dr:d-2,dy:w,zone:1},{dr:d+M-A,dy:w,zone:1},{dr:d+M,dy:w+A,zone:0},{dr:d+M,dy:S-A,zone:0},{dr:d+M-A,dy:S,zone:1},{dr:d-2,dy:S,zone:1}];c.push(ht(k,s,6,b,!0,g))}}return se(c)}function xt({radius:s=6700,startAngle:e=0,arcAngle:t=Math.PI/8,width:o=480,height:a=260,bays:i=16}={}){const n=[],r=Math.max(4,Math.round(i)),u=o*.48,l=a*.46,c=Math.min(a*.19,o*.14),d=-u*.22,h=c*.42,m=[{dr:d-h,dy:-c,zone:5},{dr:d+h,dy:-c,zone:1},{dr:d+c,dy:-h,zone:5},{dr:d+c,dy:h,zone:1},{dr:d+h,dy:c,zone:5},{dr:d-h,dy:c,zone:1},{dr:d-c,dy:h,zone:5},{dr:d-c,dy:-h,zone:1}];n.push(ht(m,s,Math.max(8,r),t,!0,e));const f=[],p=[],v=[],y=[],T=[],_=(S,M,A)=>{const k=e+S/r*t,F=Math.max(1,s+M);return new B(Math.cos(k)*F,A,Math.sin(k)*F)},C=Math.max(4.5,a*.036),P=C*.62,b=C*1.15,g=[[-u,-l],[u,-l],[u,-l*.46],[u*.12,-l*.42],[u*.12,l*.42],[u,l*.46],[u,l],[-u,l]],x=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0]];for(let S=0;S<r;S++){const M=g.map(([D,E])=>_(S,D,E)),A=g.map(([D,E])=>_(S+1,D,E));for(let D=0;D<g.length;D++)Pt(f,p,v,y,T,M[D],A[D],C,2);for(let D=0;D<x.length;D++){const[E,z]=x[D];(S+D)%2===0?Pt(f,p,v,y,T,M[E],A[z],P,2):Pt(f,p,v,y,T,M[z],A[E],P,2)}const k=S%2===0?1:2,F=S%2===0?b:C*.78;for(let D=0;D<x.length;D++){const[E,z]=x[D];Pt(f,p,v,y,T,M[E],M[z],F,k)}if(S%2===0){const D=_(S,d,c),E=_(S,d,-c),z=_(S,d+c,0);Pt(f,p,v,y,T,E,M[0],P*.95,1),Pt(f,p,v,y,T,E,M[1],P*.95,1),Pt(f,p,v,y,T,D,M[7],P*.95,1),Pt(f,p,v,y,T,D,M[6],P*.95,1),Pt(f,p,v,y,T,z,M[3],P*.85,1),Pt(f,p,v,y,T,z,M[4],P*.85,1)}}const w=g.map(([S,M])=>_(r,S,M));for(let S=0;S<x.length;S++){const[M,A]=x[S];Pt(f,p,v,y,T,w[M],w[A],b,1)}return n.push(qo(f,p,v,y,T)),se(n)}function oa({trenchSpan:s=175,depth:e=110,beamThick:t=14}={}){const o=[],a=s*.5,i=_t({length:s+t*2.4,width:t*1.4,depth:t*1.8,bays:8,chordThick:t*.18});i.translate(e*.35,-a-t*1.2,0),o.push(i);for(const r of[-1,1]){const u=oe({wBot:e*.85,dBot:t*2.2,wTop:e*.72,dTop:t*1.7,height:t*1.9,bevel:t*.32,tiers:1,zoneFace:1,zoneBevel:0});u.translate(0,r>0?a-t*.2:-a-t*1.7,0),o.push(u)}const n=oe({wBot:t*2.4,dBot:t*2.6,wTop:t*1.8,dTop:t*2,height:t*2.2,bevel:t*.3,tiers:1,zoneFace:0,zoneBevel:3});return n.translate(e*.42,-t*1.1,0),o.push(n),se(o)}function xo({width:s=420,depth:e=520,height:t=1180}={}){const o=[],a=t*.5,i=oe({wBot:s,dBot:e*.86,wTop:s*.32,dTop:e*.36,height:a,bevel:s*.08,tiers:4,setbackRatio:.82,zoneFace:0,zoneBevel:1});o.push(i);const n=oe({wBot:s*.94,dBot:e*.82,wTop:s*.24,dTop:e*.28,height:a*.92,bevel:s*.08,tiers:3,setbackRatio:.78,zoneFace:0,zoneBevel:1});n.rotateZ(Math.PI),o.push(n);for(const c of[-1,1]){const d=oe({wBot:s*.76,dBot:e*.52,wTop:s*.62,dTop:e*.44,height:t*.14,bevel:s*.06,tiers:2,setbackRatio:.85,zoneFace:0,zoneBevel:3});d.translate(0,t*.12,c*e*.44),o.push(d)}const r=oe({wBot:s*1.12,dBot:e*.32,wTop:s*1.08,dTop:e*.28,height:t*.28,bevel:s*.04,tiers:1,zoneFace:3,zoneBevel:1});r.translate(0,-t*.14,0),o.push(r);const u=[[0,0,t*.42],[s*.14,e*.12,t*.28],[-s*.12,-e*.14,t*.24]];for(const[c,d,h]of u){const m=oe({wBot:s*.045,dBot:s*.045,wTop:s*.008,dTop:s*.008,height:h,bevel:s*.008,tiers:2,setbackRatio:.75,zoneFace:1,zoneBevel:2});m.translate(c,a*.88,d),o.push(m)}const l=_t({length:t*.38,width:s*.08,depth:s*.08,bays:10,chordThick:s*.012});return l.rotateZ(Math.PI),l.translate(0,-a*.84,0),o.push(l),se(o)}function Dt({finCount:s=10,finSpan:e=240,finHeight:t=140,finThick:o=3.5,spacing:a=24}={}){const i=[],n=(s-1)*a+24,r=_t({length:n,width:o*4.5,depth:o*4.5,bays:Math.max(4,s),chordThick:o*.65});r.rotateX(Math.PI*.5),r.translate(0,0,-n*.5),i.push(r);for(let u=0;u<s;u++){const l=(u-(s-1)*.5)*a,c=oe({wBot:e,dBot:o,wTop:e*.82,dTop:o*.7,height:t,bevel:o*.35,tiers:1,zoneFace:4,zoneBevel:1});c.translate(e*.5,-t*.5,l);const d=c.getAttribute("position"),h=c.getAttribute("uv");for(let m=0;m<d.count;m++)h.setXY(m,Math.max(0,d.getX(m)),d.getY(m)+t*.5);h.needsUpdate=!0,i.push(c)}return se(i)}function Er({width:s=110,length:e=175,thickness:t=14,bendAngle:o=.34}={}){const a=[],i=oe({wBot:s,dBot:e*.58,wTop:s*.72,dTop:e*.44,height:t,bevel:t*.35,tiers:1,zoneFace:0,zoneBevel:1});i.translate(0,-t*.5,-e*.24),a.push(i);const n=oe({wBot:s*.86,dBot:e*.52,wTop:s*.48,dTop:e*.34,height:t*.85,bevel:t*.3,tiers:1,zoneFace:0,zoneBevel:2});return n.rotateX(o),n.translate(s*.08,-t*.2,e*.22),a.push(n),se(a)}function Xa({radius:s=420,height:e=360,topWidth:t=85,skirtWidth:o=220,skirtDrop:a=-48,radialSegs:i=64,buttressCount:n=16,arcAngle:r=Math.PI*2,startAngle:u=0}={}){const l=[],c=t*.5,d=Math.max(c+42,o*.62),h=Math.max(c+26,o*.42),m=c+(d-c)*.38,f=c+14,p=Math.min(18,t*.22),v=Math.min(14,t*.16),y=[{dr:-h,dy:a,zone:0},{dr:d,dy:a,zone:0},{dr:m,dy:e*.54,zone:1},{dr:f+6,dy:e*.62,zone:3},{dr:f-p,dy:e*.66,zone:3},{dr:f-p,dy:e*.8,zone:1},{dr:f,dy:e*.84,zone:0},{dr:c,dy:e-v,zone:6},{dr:c-v,dy:e,zone:6},{dr:-c+v,dy:e,zone:6},{dr:-c,dy:e-v,zone:3},{dr:-c,dy:e*.72,zone:1},{dr:-c-16,dy:e*.6,zone:0}];l.push(ht(y,s,Math.max(16,Math.round(i)),r,!0,u));const T=Math.max(0,Math.round(n)),_=r>=Math.PI*1.998,C=e*.86-a,P=d-c+34,b=Math.max(14,Math.min(34,s*r/Math.max(12,T*3.8)));for(let g=0;g<T;g++){const x=_?g/T:(g+.5)/T,w=u+x*r,S=oe({wBot:P,dBot:b,wTop:P*.28,dTop:b*.56,height:C,bevel:b*.18,tiers:2,setbackRatio:.86,zoneFace:0,zoneBevel:1}),M=s+c+P*.34;if(S.translate(M,a,0),S.rotateY(-w),l.push(S),g%2===0){const A=oe({wBot:t*.62,dBot:b*1.15,wTop:t*.36,dTop:b*.72,height:e*.2,bevel:b*.16,tiers:2,setbackRatio:.82,zoneFace:1,zoneBevel:6});A.translate(s,e-6,0),A.rotateY(-w),l.push(A)}}return se(l)}function hn({width:s=180,depth:e=220,height:t=640,prowSpan:o=240,skirtDrop:a=-48}={}){const i=[],r=t*.24-a,u=oe({wBot:s*1.62,dBot:e*1.56,wTop:s*1.06,dTop:e*1.04,height:r,bevel:s*.1,tiers:2,setbackRatio:.88,zoneFace:0,zoneBevel:1});u.translate(0,a,0),i.push(u);const l=t*.2,c=oe({wBot:s,dBot:e,wTop:s*.74,dTop:e*.78,height:t-l,bevel:s*.08,tiers:3,setbackRatio:.9,zoneFace:0,zoneBevel:1});c.translate(0,l,0),i.push(c);for(const T of[-1,1]){const _=oe({wBot:s*.14,dBot:e*.62,wTop:s*.12,dTop:e*.54,height:t*.64,bevel:s*.025,tiers:1,zoneFace:3,zoneBevel:2});_.translate(T*s*.46,t*.24,0),i.push(_);for(const C of[-e*.34,e*.34]){const P=_t({length:t*.68,width:s*.09,depth:s*.09,bays:12,chordThick:s*.015});P.translate(T*s*.48,t*.22,C),i.push(P)}}const d=t*.56,h=t*.17,m=oe({wBot:s*.64,dBot:o,wTop:s*.72,dTop:o*.92,height:h,bevel:s*.07,tiers:2,setbackRatio:.92,zoneFace:0,zoneBevel:1});m.translate(0,d,e*.34+o*.42),i.push(m);const f=oe({wBot:s*.7,dBot:o*.78,wTop:s*.68,dTop:o*.76,height:h*.26,bevel:s*.02,tiers:1,zoneFace:3,zoneBevel:6});f.translate(0,d+h*.44,e*.34+o*.46),i.push(f);const p=t*.24;for(const T of[-1,1]){const _=oe({wBot:s*.12,dBot:o*.22,wTop:s*.1,dTop:o*.56,height:p,bevel:s*.02,tiers:1,zoneFace:2,zoneBevel:1});_.translate(T*s*.22,d-p+6,e*.42+o*.24),i.push(_)}const v=oe({wBot:s*.78,dBot:e*.8,wTop:s*.66,dTop:e*.68,height:t*.05,bevel:s*.05,tiers:1,zoneFace:6,zoneBevel:1});v.translate(0,t-4,0),i.push(v);const y=[[0,-e*.12,t*.26,s*.045],[s*.18,e*.1,t*.18,s*.032],[-s*.16,e*.14,t*.15,s*.028]];for(const[T,_,C,P]of y){const b=oe({wBot:P,dBot:P,wTop:P*.18,dTop:P*.18,height:C,bevel:P*.16,tiers:2,setbackRatio:.76,zoneFace:1,zoneBevel:2});b.translate(T,t+t*.03,_),i.push(b)}return se(i)}const P0=["yggdrasil_world_tree","fusang_ten_suns_tree","jianmu_sky_pillar","cosmic_leviathan_fall","dark_bramble_canopy"],Dr=["jormungandr_world_serpent"],vt=new We,Ft=new $e,No=new oo,Nt=new B;new B;const At=new B,A0=new B(0,1,0);function Ys(s,e,t,o,a){const i=new it;return i.setAttribute("position",new Ue(s,3)),i.setAttribute("normal",new Ue(e,3)),i.setAttribute("uv",new Ue(t,2)),i.setAttribute("aZone",new Ue(o,1)),a&&a.length>0&&i.setIndex(a),i.computeBoundingSphere(),i}function k0(s,e,t,o=0){const a=new yl(s,e,t),i=a.getAttribute("uv"),n=a.getAttribute("normal");for(let r=0;r<i.count;r++){const u=Math.abs(n.getX(r)),l=Math.abs(n.getY(r)),c=u>.5?t:s,d=l>.5?t:e;i.setXY(r,i.getX(r)*c,i.getY(r)*d)}return Mo(a,o)}function Ta(s,e,t,o=12,a=0,i=!1){const n=new vo(s,e,t,o,1,i),r=n.getAttribute("uv"),u=Math.max(.2,(s+e)*.5);for(let l=0;l<r.count;l++)r.setXY(l,r.getX(l)*Math.PI*2*u,r.getY(l)*t);return Mo(n,a)}function ga(s,e=16,t=12,o=0){const a=new lt(s,e,t),i=a.getAttribute("uv");for(let n=0;n<i.count;n++)i.setXY(n,i.getX(n)*Math.PI*2*s,i.getY(n)*Math.PI*s);return Mo(a,o)}function Ln(s,e,t=10,o=0){const a=new vl(s,e,t,1),i=a.getAttribute("uv");for(let n=0;n<i.count;n++)i.setXY(n,i.getX(n)*Math.PI*s,i.getY(n)*e);return Mo(a,o)}function gt(s,{rStart:e=12,rEnd:t=4,radiusFn:o=null,radialSegs:a=16,lengthSegs:i=32,fluteCount:n=0,fluteAmp:r=0,fluteTwist:u=0,ridgeFreq:l=0,ridgeAmp:c=0,scaleX:d=1,scaleY:h=1,zoneVal:m=0,zoneFn:f=null,capStart:p=!1,capEnd:v=!0,closed:y=!1}={}){const T=s.map($=>$ instanceof B?$:new B($[0],$[1],$[2])),_=new wo(T,y,"catmullrom",.45),C=Math.max(1,_.getLength()),P=Math.max(4,Math.round(i)),b=Math.max(5,Math.round(a)),g=[],x=[],w=[],S=[];for(let $=0;$<=P;$++){const X=$/P;g.push(_.getPointAt(X)),x.push(_.getTangentAt(X).normalize())}const M=x[0],A=Math.abs(M.y)<.9?new B(0,1,0):new B(1,0,0),k=new B().crossVectors(A,M).normalize(),F=new B().crossVectors(M,k).normalize();w.push(k),S.push(F);const D=new $e;for(let $=1;$<=P;$++){D.setFromUnitVectors(x[$-1],x[$]);const X=w[$-1].clone().applyQuaternion(D);X.addScaledVector(x[$],-X.dot(x[$])).normalize();const ee=new B().crossVectors(x[$],X).normalize();w.push(X),S.push(ee)}const E=[],z=[],R=[],L=[],G=[];for(let $=0;$<=P;$++){const X=$/P,ee=g[$],V=w[$],ae=S[$],te=o?o(X):Q.lerp(e,t,X),me=X*C,le=l>0?1+c*Math.sin(X*Math.PI*2*l):1;for(let he=0;he<=b;he++){const we=he/b*Math.PI*2;let _e=te*le;if(n>0&&r!==0){const Le=1-.55*X;_e*=1+r*Le*Math.cos(we*n+X*u*Math.PI*2)}_e=Math.max(.05,_e);const Pe=Math.cos(we)*d,Ae=Math.sin(we)*h,Xe=ee.x+(V.x*Pe+ae.x*Ae)*_e,Oe=ee.y+(V.y*Pe+ae.y*Ae)*_e,qe=ee.z+(V.z*Pe+ae.z*Ae)*_e;E.push(Xe,Oe,qe),z.push(0,1,0),R.push(we*Math.max(.5,te),me),L.push(f?f(X,we):m)}}const W=b+1;for(let $=0;$<P;$++)for(let X=0;X<b;X++){const ee=$*W+X,V=ee+1,ae=ee+W,te=ae+1;G.push(ee,V,ae,V,te,ae)}const O=new Float32Array(E.length),Z=new B,I=new B,N=new B,H=new B,U=new B,q=new B;for(let $=0;$<G.length;$+=3){const X=G[$],ee=G[$+1],V=G[$+2];Z.set(E[X*3],E[X*3+1],E[X*3+2]),I.set(E[ee*3],E[ee*3+1],E[ee*3+2]),N.set(E[V*3],E[V*3+1],E[V*3+2]),H.subVectors(I,Z),U.subVectors(N,Z),q.crossVectors(H,U),O[X*3]+=q.x,O[X*3+1]+=q.y,O[X*3+2]+=q.z,O[ee*3]+=q.x,O[ee*3+1]+=q.y,O[ee*3+2]+=q.z,O[V*3]+=q.x,O[V*3+1]+=q.y,O[V*3+2]+=q.z}for(let $=0;$<=P;$++){const X=$*W*3,ee=($*W+b)*3,V=O[X]+O[ee],ae=O[X+1]+O[ee+1],te=O[X+2]+O[ee+2];O[X]=O[ee]=V,O[X+1]=O[ee+1]=ae,O[X+2]=O[ee+2]=te}for(let $=0;$<E.length;$+=3){const X=Math.hypot(O[$],O[$+1],O[$+2])||1;z[$]=O[$]/X,z[$+1]=O[$+1]/X,z[$+2]=O[$+2]/X}if(v&&!y){const $=P,X=g[$],ee=x[$],V=E.length/3;E.push(X.x,X.y,X.z),z.push(ee.x,ee.y,ee.z),R.push(0,C),L.push(m);const ae=$*W;for(let te=0;te<b;te++)G.push(V,ae+te,ae+te+1)}if(p&&!y){const $=g[0],X=x[0].clone().negate(),ee=E.length/3;E.push($.x,$.y,$.z),z.push(X.x,X.y,X.z),R.push(0,0),L.push(m);for(let V=0;V<b;V++)G.push(ee,V+1,V)}return Ys(E,z,R,L,G)}function $n(s,{widthStart:e=6,widthEnd:t=1.5,lengthSegs:o=22,twistTurns:a=.6,zoneVal:i=1}={}){const n=new wo(s.map(T=>T instanceof B?T:new B(T[0],T[1],T[2])),!1,"catmullrom",.45),r=Math.max(1,n.getLength()),u=Math.max(6,o),l=[],c=[],d=[],h=[],m=[],f=new B(0,1,0),p=new B,v=new B,y=new B;for(let T=0;T<=u;T++){const _=T/u,C=n.getPointAt(_),P=n.getTangentAt(_).normalize();p.crossVectors(P,f),p.lengthSq()<1e-4?p.set(1,0,0):p.normalize(),v.crossVectors(p,P).normalize();const b=_*Math.PI*2*a,g=Math.cos(b),x=Math.sin(b),w=p.x*g+v.x*x,S=p.y*g+v.y*x,M=p.z*g+v.z*x;y.set(v.x*g-p.x*x,v.y*g-p.y*x,v.z*g-p.z*x).normalize();const A=Q.lerp(e,t,_)*.5*(.75+.25*Math.sin(_*Math.PI));l.push(C.x-w*A,C.y-S*A,C.z-M*A),c.push(y.x,y.y,y.z),d.push(0,_*r),h.push(i),l.push(C.x+w*A,C.y+S*A,C.z+M*A),c.push(y.x,y.y,y.z),d.push(A*2,_*r),h.push(i)}for(let T=0;T<u;T++){const _=T*2;m.push(_,_+1,_+2,_+1,_+3,_+2)}return Ys(l,c,d,h,m)}function Os({blades:s=7,spread:e=1,height:t=.65,droop:o=.22}={}){const a=[],i=[],n=[],r=[],u=[],l=(c,d,h,m)=>{const f=Math.cos(c),p=Math.sin(c),v=Math.cos(d),y=Math.sin(d),T=(w,S,M)=>{const A=S*v-M*y,k=S*y+M*v;return[(w*f+k*p)*h,A*h,(-w*p+k*f)*h]},_=[[0,0,0,.5,0,0],[-.48*e,.16*t,.42*e,0,.45,m],[.48*e,.16*t,.42*e,1,.45,m],[0,-o*t,1.08*e,.5,1,Math.min(6,m+1)]],C=_.map(w=>T(w[0],w[1],w[2])),P=new B(C[1][0]-C[0][0],C[1][1]-C[0][1],C[1][2]-C[0][2]),b=new B(C[3][0]-C[0][0],C[3][1]-C[0][1],C[3][2]-C[0][2]),g=new B().crossVectors(b,P).normalize(),x=a.length/3;for(let w=0;w<4;w++)a.push(C[w][0],C[w][1],C[w][2]),i.push(g.x,g.y,g.z),n.push(_[w][3],_[w][4]),r.push(_[w][5]);u.push(x,x+2,x+3,x,x+3,x+1)};for(let c=0;c<s;c++){const d=c/s*Math.PI*2+c%2*.28,h=.22+c%3*.24,m=.78+c%3*.16;l(d,h,m,c%2===0?0:1)}return l(.4,.85,.75,1),l(2.5,.92,.72,1),Ys(a,i,n,r,u)}function z0(s=10,e=2.2){return gt([[0,0,0],[e*.3,s*.45,e*.1],[e*1.15,s,0]],{rStart:e,rEnd:.12,radialSegs:7,lengthSegs:6,zoneVal:1,capEnd:!0})}function R0(){const s=[0,0,.65,-.16,.04,-.5,.16,.04,-.5,-.12,.03,.25,-.85,.22,-.15,-.15,.02,-.35,.12,.03,.25,.15,.02,-.35,.85,.22,-.15],e=new Array(s.length).fill(0);for(let i=0;i<9;i++)e[i*3+1]=1;return Ys(s,e,[.5,1,0,0,1,0,.5,.7,0,.2,.5,.1,.5,.7,.5,.1,1,.2],[0,0,0,1,1,1,1,1,1],[0,1,2,3,4,5,6,7,8])}const B0=`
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
`,E0=`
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

${$o}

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
`,D0=`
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
`,F0=`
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

${$o}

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
`,N0=`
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
`,I0=`
#include <common>
#include <packing>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyColor;
uniform vec3 uCoreGlow;
uniform vec3 uDeepColor;

${$o}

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
`,L0=`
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
`,G0=`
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
`,W0=`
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
`,O0=`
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
`,U0=`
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
`,H0=`
#include <common>
#include <packing>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uPlanetCenter;
uniform float uPlanetRadius;
uniform vec3 uPlanetBounceColor;

${$o}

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
`;function qn(s){return{uCsmMap0:{value:null},uCsmMap1:{value:null},uCsmMap2:{value:null},uCsmMat0:{value:new We},uCsmMat1:{value:new We},uCsmMat2:{value:new We},uCsmBias:{value:new B(-3e-4,-42e-5,-6e-4)},uCsmNormalBias:{value:new B(.18,.65,2.2)},uCsmMapSizes:{value:new B(2048,2048,1024)},...s._csmUniforms||{}}}function _o(s,e,t={}){const{shadowRecv:o=1,glowTint:a=5824767,side:i=la}=t;return s._trackMat(new Ee({vertexShader:B0,fragmentShader:E0,side:i,uniforms:{...qn(s),uTime:{value:0},uSunDir:{value:new B(.3,.7,-.6).normalize()},uSunColor:{value:new J(1.05,1,.94)},uSkyColor:{value:new J(.28,.42,.62)},uGroundColor:{value:new J(.14,.16,.18)},uStyle:{value:e},uShadowRecv:{value:o},uGlowTint:{value:new J(a)}}}))}function jn(s,{colorA:e=1728050,colorB:t=6469706,emissiveColor:o=0,emissiveGain:a=0,swayAmp:i=.35,shadowRecv:n=1}={}){return s._trackMat(new Ee({vertexShader:D0,fragmentShader:F0,side:ze,uniforms:{...qn(s),uTime:{value:0},uSunDir:{value:new B(.3,.7,-.6).normalize()},uSunColor:{value:new J(1.05,1,.94)},uSkyColor:{value:new J(.28,.42,.62)},uGroundColor:{value:new J(.14,.16,.18)},uLeafColorA:{value:new J(e)},uLeafColorB:{value:new J(t)},uEmissiveColor:{value:new J(o)},uEmissiveGain:{value:a},uSwayAmp:{value:i},uShadowRecv:{value:n}}}))}function Fr(s,e=6878463,t=669782){const o=new Ee({vertexShader:N0,fragmentShader:I0,uniforms:{...qn(s),uTime:{value:0},uSunDir:{value:new B(.3,.7,-.6).normalize()},uSunColor:{value:new J(1.05,1,.94)},uSkyColor:{value:new J(.28,.42,.62)},uCoreGlow:{value:new J(e)},uDeepColor:{value:new J(t)}}});return o.userData.isWater=!0,s._trackMat(o)}function Ni(s,e=16774328,t=16736792,o=0){const a=new Ee({vertexShader:L0,fragmentShader:G0,uniforms:{uTime:{value:0},uCoreColor:{value:new J(e)},uFlareColor:{value:new J(t)},uPhase:{value:o}}});return a.userData.isWater=!0,s._trackMat(a)}function ls(s,{colorInner:e=2283775,colorRim:t=11862015,opacity:o=.78,gain:a=1.45,pulseAmp:i=.03,additive:n=!1}={}){return s._trackMat(new Ee({vertexShader:W0,fragmentShader:O0,transparent:!0,depthWrite:!1,blending:n?Be:gl,side:ze,uniforms:{uTime:{value:0},uColorInner:{value:new J(e)},uColorRim:{value:new J(t)},uOpacity:{value:o},uGain:{value:a},uPulseAmp:{value:i}}}))}function dt(s,e,t,o,a,i,n,r,u=0,l=0,c=0){const d=k0(e,t,o,r);u&&d.rotateX(u),l&&d.rotateY(l),c&&d.rotateZ(c),d.translate(a,i,n),s.push(d)}function Bt(s,e,t,o,a,i,n,r,u,l=0,c=0,d=0){const h=Ta(e,t,o,a,u);l&&h.rotateX(l),c&&h.rotateY(c),d&&h.rotateZ(d),h.translate(i,n,r),s.push(h)}function Nr(){const s=[];return Bt(s,.14,.18,2.2,6,0,1.1,0,1),dt(s,.65,.85,.65,0,2.45,0,3),Bt(s,.1,.72,.55,6,0,3.1,0,6),se(s)}function cs(s=3.2,e=8){const t=[];dt(t,s,.32,e,0,0,0,0);const o=s*.46;for(const a of[-o,o])dt(t,.18,1.15,.18,a,.65,-e*.42,0),dt(t,.18,1.15,.18,a,.65,0,0),dt(t,.18,1.15,.18,a,.65,e*.42,0),dt(t,.14,.14,e,a,1.15,0,0),dt(t,.1,.1,e,a,.62,0,1);return se(t)}function V0(){const s=[],e=[-6.2,-2.6,2.6,6.2];for(let t=0;t<e.length;t++){const o=t===1||t===2?10.2:7.8;dt(s,1.3,1.2,1.3,e[t],.6,0,2),Bt(s,.42,.48,o,8,e[t],1.2+o*.5,0,6)}return dt(s,14.4,.85,.9,0,8.2,0,6),dt(s,6.8,.95,1,0,10.6,0,6),dt(s,7.6,.45,2.4,0,11.4,0,1),dt(s,4.4,.45,2,-4.4,8.9,0,1,0,0,.08),dt(s,4.4,.45,2,4.4,8.9,0,1,0,0,-.08),se(s)}function Z0(){const s=[],e=gt([[0,.45,-4.5],[0,-.1,-2],[0,-.15,0],[0,-.1,2.2],[0,.65,4.6]],{radiusFn:t=>.18+Math.sin(t*Math.PI)*1.15,radialSegs:8,lengthSegs:8,scaleX:1.2,scaleY:.48,zoneVal:0,capStart:!0,capEnd:!0});return s.push(e),dt(s,1.4,1.1,2.4,0,.72,-.3,0),Bt(s,.08,.1,2.2,6,0,1.1,3.3,1),dt(s,.42,.55,.42,0,2.25,3.3,3),se(s)}function Ir(){const s=[];Bt(s,2.8,3,3.6,8,0,2.6,0,4),Bt(s,1.8,2.8,1.1,8,0,4.9,0,5);for(let e=0;e<4;e++){const t=e/4*Math.PI*2+.4;Bt(s,.2,.25,1.8,6,Math.cos(t)*2.5,.8,Math.sin(t)*2.5,1),dt(s,.9,.65,.25,Math.cos(t+.4)*2.85,2.7,Math.sin(t+.4)*2.85,3,0,-(t+.4)+Math.PI*.5,0)}return Bt(s,.08,.12,2.2,6,.8,6.2,.4,1),se(s)}function Lr(){const s=[];return Bt(s,1.7,2.6,9.6,10,0,4.8,0,2),Bt(s,2.1,2.1,.5,10,0,9.8,0,1),Bt(s,1.35,1.35,1.8,8,0,10.9,0,3),Bt(s,.15,1.85,1.4,8,0,12.4,0,6),se(s)}function Y0(){const s=[],e=gt([[0,1.6,-7],[0,.2,-3],[0,0,0],[0,.4,3.5],[0,2.4,7.2]],{radiusFn:t=>.25+Math.sin(t*Math.PI)*1.95,radialSegs:8,lengthSegs:8,scaleX:1.25,scaleY:.62,zoneVal:2,capStart:!0,capEnd:!0});return s.push(e),Bt(s,.16,.24,6.5,6,0,3.6,.4,2,.18,0,-.22),dt(s,4.2,.22,.22,0,5.4,.6,2,0,.2,-.15),se(s)}function Ii(s,e,t,o){const a=_o(s,0,{glowTint:7794943}),i=_o(s,5),n=jn(s,{colorA:1463341,colorB:7259211,emissiveColor:2511902,emissiveGain:.22,swayAmp:.42}),r=Fr(s,7928063,537676),u=ls(s,{colorInner:15268863,colorRim:16777215,opacity:.85,gain:1.6,pulseAmp:0,additive:!0}),l=[],c=[],d=[{cx:0,cz:315,r:125,waterY:4.5,rimY:7.5},{cx:-285,cz:-180,r:100,waterY:6.5,rimY:9.5},{cx:290,cz:-165,r:110,waterY:5.5,rimY:8.5}];for(const z of d){const R=[{dr:-12,dy:-54,zone:6},{dr:30,dy:-54,zone:6},{dr:24,dy:z.rimY-2,zone:6},{dr:18,dy:z.rimY,zone:6},{dr:-5,dy:z.rimY,zone:6},{dr:-8,dy:z.waterY-12,zone:0}],L=ht(R,z.r,48,Math.PI*2,!1,0);L.translate(z.cx,0,z.cz),l.push(L);const G=s._trackGeo(new ya(z.r-3,48));G.rotateX(-Math.PI*.5),s._addMesh(G,r,e,!0).position.set(z.cx,z.waterY,z.cz),s._registerAnnulusDeck(z.cx,z.cz,z.r-5,z.r+24,z.rimY)}const h=nt({height:76,rTop:95,rShaft:145,rBaseFlare:175,flareHeight:55,radialSegs:28,heightSegs:10,zoneVal:0});h.translate(0,-58,0),l.push(h);const m=[[0,-52,0],[12,320,-10],[-18,860,22],[15,1480,-16],[-8,2050,12],[0,2580,0]],f=new wo(m.map(z=>new B(z[0],z[1],z[2])));l.push(gt(m,{radiusFn:z=>{const R=Math.pow(Math.max(0,1-z*4.2),2.5)*65;return 62*(1-z*.72)+R},radialSegs:28,lengthSegs:52,fluteCount:16,fluteAmp:.13,fluteTwist:.75,zoneVal:1,capEnd:!0}));for(let z=0;z<9;z++){const R=z/9*Math.PI*2+(o()-.5)*.16,L=320+o()*145,G=42+o()*52,W=Math.cos(R),O=Math.sin(R),Z=[[W*42,165+o()*55,O*42],[W*(L*.34),G,O*(L*.34)],[W*(L*.68),18+o()*16,O*(L*.68)],[W*L,-58,O*L]];l.push(gt(Z,{rStart:24,rEnd:7,radialSegs:12,lengthSegs:20,fluteCount:7,fluteAmp:.14,fluteTwist:.4,zoneVal:1}))}const p=[],v=(z,R,L)=>{for(let G=0;G<L;G++){const W=o()*Math.PI*2,O=Math.acos(2*o()-1),Z=R*Math.pow(o(),.45),I=z.x+Math.sin(O)*Math.cos(W)*Z,N=z.y+Math.cos(O)*Z*.52,H=z.z+Math.sin(O)*Math.sin(W)*Z,U=26+o()*32;p.push({x:I,y:N,z:H,sc:U,yaw:o()*Math.PI*2,tilt:(o()-.5)*.35})}};v(new B(0,2560,0),260,180);const y=9;for(let z=0;z<y;z++){const R=.42+z/y*.42,L=f.getPointAt(R),G=z/y*Math.PI*2+(o()-.5)*.25,W=520+o()*380,O=460+o()*320,Z=Math.cos(G),I=Math.sin(G),N=[L,new B(L.x+Z*W*.35,L.y+O*.38,L.z+I*W*.35),new B(L.x+Z*W*.72,L.y+O*.78,L.z+I*W*.72),new B(L.x+Z*W,L.y+O,L.z+I*W)];l.push(gt(N,{rStart:19*(1-R*.35),rEnd:4.5,radialSegs:10,lengthSegs:20,fluteCount:6,fluteAmp:.1,zoneVal:0}));const H=new wo(N);v(N[3],220,130);for(let U=0;U<3;U++){const q=.42+U*.24,$=H.getPointAt(q),X=G+(U%2===0?1:-1)*(.48+o()*.35),ee=210+o()*140,V=130+o()*110,ae=new B($.x+Math.cos(X)*ee,$.y+V,$.z+Math.sin(X)*ee),te=$.clone().lerp(ae,.5).add(new B(0,38,0));l.push(gt([$,te,ae],{rStart:7.5,rEnd:1.8,radialSegs:7,lengthSegs:10,zoneVal:0})),v(ae,165,95)}}s._addMesh(s._trackGeo(se(l)),a,e,!0);const T=s._trackGeo(Os({blades:7,spread:1,height:.65})),_=s._addInstanced(T,n,p.length,e,!0);for(let z=0;z<p.length;z++){const R=p[z];Nt.set(R.x,R.y,R.z),No.set(R.tilt,R.yaw,0),Ft.setFromEuler(No),At.setScalar(R.sc),vt.compose(Nt,Ft,At),_.setMatrixAt(z,vt)}_.instanceMatrix.needsUpdate=!0;const C=520,P=s._trackGeo(ga(1.6,6,5,0)),b=s._addInstanced(P,u,C,e,!0),g=[];for(let z=0;z<C;z++){const R=o()*Math.PI*2,L=110+o()*780;g.push({x:Math.cos(R)*L,z:Math.sin(R)*L,y0:40+o()*2100,speed:22+o()*28,sc:.6+o()*1.15})}const x=[],w=44;for(let z=0;z<w;z++){const R=z/w,L=(z+1)/w,G=R*Math.PI*4.5,W=L*Math.PI*4.5,O=12+R*115,Z=12+L*115,I=76-R*12,N=76-L*12,H=new B(Math.cos(G)*I,O,Math.sin(G)*I),U=new B(Math.cos(W)*N,Z,Math.sin(W)*N),q=H.clone().lerp(U,.5),$=H.distanceTo(U),X=Math.atan2(U.x-H.x,U.z-H.z),ee=Math.asin(Q.clamp((Z-O)/Math.max(.1,$),-.8,.8)),V=cs(3.2,$*1.04);V.rotateX(-ee),V.rotateY(X),V.translate(q.x,q.y,q.z),c.push(V),dt(c,1.2,.6,12,q.x*.92,q.y-1.5,q.z*.92,0,0,Math.atan2(q.x,q.z),0),z%2===0&&x.push(q.clone().add(new B(Math.cos(G)*1.5,1.2,Math.sin(G)*1.5)))}for(let z=0;z<d.length;z++){const R=d[z],L=Math.atan2(R.cz,R.cx),G=12;for(let W=0;W<G;W++){const O=(W+.5)/G,Z=R.r*(.85-O*1.65),I=R.cx+Math.cos(L)*Z,N=R.cz+Math.sin(L)*Z,H=R.rimY+1.5+Math.sin(O*Math.PI)*5.5,U=cs(3.6,R.r*1.65/G);U.rotateY(L+Math.PI*.5),U.translate(I,H,N),c.push(U),W%3===1&&x.push(new B(I,H+1.2,N))}}s._addMesh(s._trackGeo(se(c)),i,e,!0);const S=s._trackGeo(Nr()),M=s._addInstanced(S,i,x.length,e,!0);for(let z=0;z<x.length;z++)vt.makeTranslation(x[z].x,x[z].y,x[z].z),M.setMatrixAt(z,vt);M.instanceMatrix.needsUpdate=!0;const A=64,k=s._trackGeo(R0()),F=_o(s,5,{side:ze}),D=s._addInstanced(k,F,A,e,!0),E=[];for(let z=0;z<A;z++)E.push({radius:86+o()*145,yBase:42+o()*195,phase:o()*Math.PI*2,speed:(.14+o()*.14)*(o()>.5?1:-1),bob:4+o()*8,sc:1.2+o()*.65});s._animables.push(z=>{for(let R=0;R<C;R++){const L=g[R],G=((L.y0-z*L.speed)%2100+2100)%2100+20;Nt.set(L.x+Math.sin(z*.5+R)*6,G,L.z+Math.cos(z*.4+R)*6),Ft.identity(),At.set(L.sc,L.sc*1.8,L.sc),vt.compose(Nt,Ft,At),b.setMatrixAt(R,vt)}b.instanceMatrix.needsUpdate=!0;for(let R=0;R<A;R++){const L=E[R],G=L.phase+z*L.speed,W=Math.cos(G)*L.radius,O=Math.sin(G)*L.radius,Z=L.yBase+Math.sin(z*1.8+L.phase)*L.bob,I=L.speed>0?-G:-G+Math.PI;Nt.set(W,Z,O),No.set(0,I,Math.sin(z*7.5+L.phase)*.28),Ft.setFromEuler(No),At.setScalar(L.sc),vt.compose(Nt,Ft,At),D.setMatrixAt(R,vt)}D.instanceMatrix.needsUpdate=!0})}function $0(s,e,t,o){const a=_o(s,1,{glowTint:16746530}),i=_o(s,5),n=jn(s,{colorA:9382678,colorB:15114030,emissiveColor:9057288,emissiveGain:.35,swayAmp:.25}),r=s._createPoolWaterMat(t,440),u=[],l=[],c=440,d=[{dr:-15,dy:-56,zone:2},{dr:42,dy:-56,zone:2},{dr:34,dy:6,zone:2},{dr:26,dy:8,zone:6},{dr:-6,dy:8,zone:6},{dr:-10,dy:-10,zone:2}];u.push(ht(d,c,64,Math.PI*2,!1,0));const h=s._trackGeo(new ya(c-3,64));h.rotateX(-Math.PI*.5),s._addMesh(h,r,e,!0).position.set(0,4,0);const f=oe({wBot:260,dBot:260,wTop:215,dTop:215,height:66,bevel:62,tiers:2,setbackRatio:.86,zoneFace:2,zoneBevel:6});f.translate(0,-56,0),u.push(f),s._registerCircleDeck(0,0,105,10);const p=2.4,v=2150,y=[];for(const W of[0,1]){const O=W*Math.PI,Z=[],I=28;for(let N=0;N<=I;N++){const H=N/I,U=-48+H*(v+48),q=(1-H*.72)*(H<.08?48:42)*Math.sin(Math.min(1,H*5)*Math.PI*.5),$=O+H*Math.PI*2*p;Z.push([Math.cos($)*q,U,Math.sin($)*q])}u.push(gt(Z,{radiusFn:N=>36*(1-N*.74)+Math.pow(Math.max(0,1-N*4.5),2)*28,radialSegs:20,lengthSegs:48,fluteCount:10,fluteAmp:.11,fluteTwist:.8,ridgeFreq:18,ridgeAmp:.04,zoneVal:1}))}for(let W=0;W<8;W++){const O=W/8*Math.PI*2+.2;u.push(gt([[Math.cos(O)*32,95,Math.sin(O)*32],[Math.cos(O)*76,26,Math.sin(O)*76],[Math.cos(O)*116,-48,Math.sin(O)*116]],{rStart:16,rEnd:5,radialSegs:10,lengthSegs:14,zoneVal:1}))}const T=[];for(let W=0;W<9;W++){const O=Math.floor(W/3),Z=680+O*460+W%3*55,I=W*2.39996+.35,N=380-O*55+o()*45,H=Math.cos(I),U=Math.sin(I),q=[[H*24,Z,U*24],[H*(N*.45),Z-30,U*(N*.45)],[H*(N*.85),Z+65,U*(N*.85)],[H*N,Z+185,U*N]];u.push(gt(q,{rStart:15-O*2,rEnd:6,radialSegs:12,lengthSegs:20,ridgeFreq:8,ridgeAmp:.06,zoneVal:1}));const $=new B(H*N,Z+185,U*N),X=ht([{dr:-4,dy:0,zone:6},{dr:18,dy:0,zone:6},{dr:36,dy:22,zone:6},{dr:28,dy:26,zone:6},{dr:12,dy:8,zone:6}],18,24,Math.PI*2,!1,0);X.translate($.x,$.y,$.z),u.push(X),T.push({pos:$.clone().add(new B(0,56,0)),radius:34,phase:W*1.1});for(let ee=0;ee<160;ee++){const V=.35+o()*.65,ae=115*o(),te=o()*Math.PI*2;y.push({x:$.x*V+Math.cos(te)*ae,y:Z+75+(o()-.3)*120,z:$.z*V+Math.sin(te)*ae,sc:18+o()*22,yaw:o()*Math.PI*2})}}const _=ht([{dr:-8,dy:-8,zone:6},{dr:8,dy:-8,zone:6},{dr:8,dy:8,zone:6},{dr:-8,dy:8,zone:6}],115,40,Math.PI*2,!1,0);_.rotateX(Math.PI*.5),_.translate(0,2330,0);const C=s._addMesh(s._trackGeo(_),a,e,!0);C.position.set(0,0,0),s._addMesh(s._trackGeo(se(u)),a,e,!0);const P=s._trackGeo(Os({blades:6,spread:1.05,height:.7})),b=s._addInstanced(P,n,y.length,e,!0);for(let W=0;W<y.length;W++){const O=y[W];Nt.set(O.x,O.y,O.z),No.set(0,O.yaw,0),Ft.setFromEuler(No),At.setScalar(O.sc),vt.compose(Nt,Ft,At),b.setMatrixAt(W,vt)}b.instanceMatrix.needsUpdate=!0;const g=s._trackGeo(ga(1,24,18,0)),x=[];for(let W=0;W<T.length;W++){const O=T[W],Z=Ni(s,16774084,16734740,O.phase),I=s._addMesh(g,Z,e,!0);I.position.copy(O.pos),I.scale.setScalar(O.radius),I.castShadow=!1,x.push({mesh:I,basePos:O.pos.clone(),phase:O.phase})}const w=Ni(s,16777215,16742168,7.7),S=s._addMesh(g,w,e,!0);S.position.set(0,2330,0),S.scale.setScalar(68),S.castShadow=!1;const M=330,A=40,k=[];for(let W=0;W<A;W++){const O=102+(W+.5)*(M/A),Z=cs(4.4,M/A+.2);Z.translate(0,8.2,O),l.push(Z),W%4===0&&(Bt(l,.7,1.1,22,8,-1.8,-2.5,O,2),Bt(l,.7,1.1,22,8,1.8,-2.5,O,2),k.push(new B(-2.1,9.4,O),new B(2.1,9.4,O)))}s._registerBoxDeck(0,102+M*.5,2.6,M*.5,8.2);const F=V0();F.translate(0,8.2,424),l.push(F),s._addMesh(s._trackGeo(se(l)),i,e,!0);const D=s._trackGeo(Nr()),E=s._addInstanced(D,i,k.length,e,!0);for(let W=0;W<k.length;W++)vt.makeTranslation(k[W].x,k[W].y,k[W].z),E.setMatrixAt(W,vt);E.instanceMatrix.needsUpdate=!0;const z=12,R=s._trackGeo(Z0()),L=s._addInstanced(R,i,z,e,!0),G=[];for(let W=0;W<z;W++){const O=.35+W/z*Math.PI*1.75,Z=175+o()*210;G.push({r:Z,a:O,speed:.018+o()*.02,phase:o()*6.28})}s._animables.push(W=>{for(let O=0;O<x.length;O++){const Z=x[O];Z.mesh.position.y=Z.basePos.y+Math.sin(W*1.1+Z.phase)*5}S.position.y=2330+Math.sin(W*.8)*12,C.rotation.z=W*.18;for(let O=0;O<z;O++){const Z=G[O],I=Z.a+W*Z.speed;Nt.set(Math.cos(I)*Z.r,4.1+Math.sin(W*1.7+Z.phase)*.22,Math.sin(I)*Z.r),No.set(Math.sin(W*1.4+Z.phase)*.04,-I,Math.cos(W*1.2+Z.phase)*.05),Ft.setFromEuler(No),At.setScalar(1),vt.compose(Nt,Ft,At),L.setMatrixAt(O,vt)}L.instanceMatrix.needsUpdate=!0})}function q0(s,e,t,o){const a=_o(s,2,{shadowRecv:0,side:ze}),i=_o(s,5,{shadowRecv:1}),n=jn(s,{colorA:683130,colorB:3994879,emissiveColor:1484996,emissiveGain:.55,swayAmp:.3,shadowRecv:0}),r=Fr(s,5433599,928330),u=[],l=[],c=[],d=[],h=[[0,-52,0],[0,600,0],[4,1400,-3],[-3,2200,4],[0,2850,0]];u.push(gt(h,{radiusFn:w=>52*(1-w*.54)+Math.pow(Math.max(0,1-w*6.5),2.2)*58,radialSegs:28,lengthSegs:48,fluteCount:12,fluteAmp:.08,fluteTwist:.35,zoneVal:0,capEnd:!0}));for(let w=0;w<9;w++){const S=w/9*Math.PI*2,M=Math.cos(S),A=Math.sin(S);u.push(gt([[M*45,110,A*45],[M*95+A*25,32,A*95-M*25],[M*145,-48,A*145]],{rStart:16,rEnd:4.5,radialSegs:10,lengthSegs:14,zoneVal:0}))}for(let w=0;w<18;w++){const S=280+w/18*2100,M=w*2.1,A=52*(1-S/2900*.54),k=180+o()*210,F=26+o()*38,D=[];for(let E=0;E<=5;E++){const z=E/5,R=M+z*.55,L=A+Math.pow(z,1.5)*F;D.push([Math.cos(R)*L,S-z*k,Math.sin(R)*L])}u.push($n(D,{widthStart:9,widthEnd:2.2,lengthSegs:16,twistTurns:.45,zoneVal:1}))}for(let w=0;w<9;w++){const S=w/9*Math.PI*2,M=2580+w%3*110,A=[],k=10;for(let D=0;D<=k;D++){const E=D/k,z=S+E*1.45,R=26+E*410,L=M+Math.sin(E*Math.PI*.85)*220+E*160;A.push([Math.cos(z)*R,L,Math.sin(z)*R])}u.push(gt(A,{rStart:14,rEnd:3.5,radialSegs:10,lengthSegs:22,zoneVal:0}));const F=new wo(A.map(D=>new B(D[0],D[1],D[2])));for(let D=0;D<140;D++){const E=F.getPointAt(.25+o()*.75);d.push({x:E.x+(o()-.5)*120,y:E.y+(o()-.5)*75,z:E.z+(o()-.5)*120,sc:22+o()*24,yaw:o()*Math.PI*2})}for(let D=0;D<12;D++){const E=F.getPointAt(.3+D/12*.68);l.push({x:E.x+(o()-.5)*45,y:E.y+18+o()*24,z:E.z+(o()-.5)*45,sc:10+o()*8}),c.push({x:E.x+(o()-.5)*40,y:E.y-16-o()*20,z:E.z+(o()-.5)*40,sc:6.5+o()*5})}}const m=s._addMesh(s._trackGeo(se(u)),a,e,!0);m.castShadow=!1,m.receiveShadow=!1;const f=s._trackGeo(Os({blades:8,spread:1.1,height:.45,droop:.35})),p=s._addInstanced(f,n,d.length,e,!0);p.castShadow=!1,p.receiveShadow=!1;for(let w=0;w<d.length;w++){const S=d[w];Nt.set(S.x,S.y,S.z),No.set(0,S.yaw,0),Ft.setFromEuler(No),At.setScalar(S.sc),vt.compose(Nt,Ft,At),p.setMatrixAt(w,vt)}p.instanceMatrix.needsUpdate=!0;const v=s._trackGeo(Os({blades:5,spread:.9,height:.55,droop:-.2})),y=v.getAttribute("aZone");for(let w=0;w<y.count;w++)y.setX(w,4);const T=s._addInstanced(v,a,l.length,e,!0);T.castShadow=!1,T.receiveShadow=!1;for(let w=0;w<l.length;w++){const S=l[w];Nt.set(S.x,S.y,S.z),Ft.identity(),At.setScalar(S.sc),vt.compose(Nt,Ft,At),T.setMatrixAt(w,vt)}T.instanceMatrix.needsUpdate=!0;const _=s._trackGeo(ga(1,12,10,6)),C=s._addInstanced(_,a,c.length,e,!0);C.castShadow=!1,C.receiveShadow=!1;for(let w=0;w<c.length;w++){const S=c[w];Nt.set(S.x,S.y,S.z),Ft.identity(),At.set(S.sc,S.sc*1.25,S.sc),vt.compose(Nt,Ft,At),C.setMatrixAt(w,vt)}C.instanceMatrix.needsUpdate=!0;const P=[],b=oe({wBot:420,dBot:420,wTop:360,dTop:360,height:60,bevel:95,tiers:2,setbackRatio:.9,zoneFace:2,zoneBevel:6});b.translate(0,-54,0),P.push(b),s._registerAnnulusDeck(0,0,105,185,6);const g=s._trackGeo(new Zo(155,185,56));g.rotateX(-Math.PI*.5),s._addMesh(g,r,e,!0).position.set(0,6.2,0);for(let w=0;w<12;w++){const S=w/12*Math.PI*2,M=Math.cos(S)*145,A=Math.sin(S)*145;dt(P,3.6,1,2.2,M,6.5,A,2,0,-S,0),dt(P,2.6,7.2,1.1,M,10.6,A,2,0,-S,0),dt(P,3,.8,1.5,M,14.5,A,6,0,-S,0)}for(let w=0;w<4;w++){const S=w/4*Math.PI*2+Math.PI*.25,M=Math.cos(S)*195,A=Math.sin(S)*195;dt(P,9,1.2,9,M,6.6,A,2);for(const k of[-3.2,3.2])for(const F of[-3.2,3.2])Bt(P,.35,.4,5.2,8,M+k,9.8,A+F,6);Bt(P,.3,6.6,3,8,M,13.8,A,1)}s._addMesh(s._trackGeo(se(P)),i,e,!0)}function j0(s,e,t,o){const a=_o(s,3),i=_o(s,5),n=ls(s,{colorInner:821416,colorRim:7798783,opacity:.9,gain:1.55,pulseAmp:.025}),r=ls(s,{colorInner:2025727,colorRim:12124159,opacity:.52,gain:1.75,pulseAmp:.01,additive:!0}),u=[],l=[],c=[],d=[],h=oe({wBot:390,dBot:1620,wTop:260,dTop:1460,height:66,bevel:85,tiers:2,setbackRatio:.84,zoneFace:2,zoneBevel:0});h.translate(0,-58,20),u.push(h);const m=[];for(let _=0;_<=24;_++){const C=_/24,P=-720+C*1160,b=Math.sin(C*Math.PI*1.4)*58,g=24+Math.sin(C*Math.PI*.9)*32;m.push(new B(b,g,P))}const f=new wo(m);for(let _=0;_<24;_++){const C=_/23,P=f.getPointAt(C),b=f.getTangentAt(C).normalize(),g=.65+Math.sin(C*Math.PI)*.65,x=Math.atan2(b.x,b.z),w=Ta(16*g,18*g,28*g,12,0);w.rotateX(Math.PI*.5),w.rotateY(x),w.translate(P.x,P.y,P.z),u.push(w);const S=gt([[P.x,P.y+8*g,P.z],[P.x-b.x*16*g,P.y+52*g,P.z-b.z*16*g],[P.x-b.x*32*g,P.y+88*g,P.z-b.z*32*g]],{rStart:9*g,rEnd:2.2*g,radialSegs:8,lengthSegs:8,zoneVal:3});u.push(S)}for(let _=0;_<14;_++){const C=.24+_/13*.64,P=f.getPointAt(C),b=135+Math.sin((_+1)/15*Math.PI)*85,g=140+Math.sin((_+1)/15*Math.PI)*85;for(const x of[-1,1]){const w=[[P.x+x*14,P.y+16,P.z],[P.x+x*b*.58,P.y+g*.92,P.z+18],[P.x+x*b,P.y+g*.35,P.z+26],[P.x+x*(b*.88),-48,P.z+18]];if(u.push(gt(w,{rStart:12,rEnd:7,radialSegs:12,lengthSegs:24,scaleX:1.35,scaleY:.72,zoneVal:_%2===0?3:0})),_%2===0)for(let S=0;S<3;S++){const M=P.x+x*(b*(.35+S*.22)),A=P.y+g*(.85-S*.16),k=P.z+14,F=45+o()*65;c.push($n([[M,A,k],[M+(o()-.5)*8,A-F*.5,k+(o()-.5)*8],[M+(o()-.5)*12,A-F,k+(o()-.5)*12]],{widthStart:4.5,widthEnd:.6,lengthSegs:10,twistTurns:.3,zoneVal:0}))}if(o()>.3){const S=P.x+x*(b*(.45+o()*.4)),M=P.y+g*(.4+o()*.45),A=Ta(16+o()*18,4,7,12,0);A.rotateZ(x*.45),A.translate(S,M,P.z+18),l.push(A)}}}const p=[gt([[0,65,430],[0,92,560],[0,62,710],[0,32,815]],{radiusFn:_=>115*Math.sin((1-_*.72)*Math.PI*.5),radialSegs:16,lengthSegs:20,scaleX:1.05,scaleY:.68,zoneVal:3,capStart:!0,capEnd:!0})];for(const _ of[-1,1]){p.push(gt([[_*55,110,510],[_*125,165,410],[_*175,215,280]],{rStart:24,rEnd:4,radialSegs:10,lengthSegs:16,zoneVal:3})),p.push(gt([[_*72,18,460],[_*64,8,620],[0,6,785]],{rStart:22,rEnd:10,radialSegs:10,lengthSegs:14,zoneVal:0}));for(let C=0;C<6;C++){const P=540+C*42,b=Ln(4.5,24,7,0);b.rotateX(Math.PI),b.translate(_*(66-C*8),42,P),p.push(b)}}u.push(...p);for(const _ of[-1,1])u.push(gt([[0,24,-710],[_*65,85,-770],[_*125,155,-830]],{rStart:14,rEnd:3,radialSegs:8,lengthSegs:12,zoneVal:0}));for(let _=0;_<28;_++){const C=-480+o()*980,P=(o()-.5)*190,b=10+o()*22,g=Ta(b,b*.25,5+o()*6,12,0);g.translate(P,12+o()*26,C),l.push(g);const x=Ta(b*.16,b*.24,18+o()*22,8,0);x.translate(P,4+o()*10,C),l.push(x)}s._addMesh(s._trackGeo(se(u)),a,e,!0),s._addMesh(s._trackGeo(se(l)),n,e,!0),s._addMesh(s._trackGeo(se(c)),r,e,!0);const v=8;dt(d,54,16,110,0,v-8,40,2),s._registerBoxDeck(0,40,27,55,v);const y=[[-14,16],[14,16],[-14,52],[14,52],[0,82]];for(const[_,C]of y){const P=Ir();P.translate(_,v,C),d.push(P)}for(let _=0;_<16;_++){const C=cs(3.2,8.8);C.translate(0,v+.5,-25+_*8.8),d.push(C)}for(const _ of[-9,9])dt(d,1.2,22,1.2,_,v+11,28,5);dt(d,22,1.6,1.8,0,v+22,28,5);const T=[];for(const[_,C,P]of[[-22,6,-55],[22,6,55],[-22,74,-55],[22,74,55]]){Bt(d,.25,.45,11,6,_,v+5.5,C,1),dt(d,1.4,1,1.4,_,v+11.2,C,3);const b=Ta(16,.8,120,12,0,!0);b.translate(0,60,0),b.rotateZ(P>0?-.45:.45),b.translate(_,v+11.2,C),T.push(b)}s._addMesh(s._trackGeo(se(d)),i,e,!0),s._addMesh(s._trackGeo(se(T)),r,e,!0)}function X0(s,e,t,o){const a=_o(s,4),i=_o(s,5),n=ls(s,{colorInner:2003080,colorRim:16762478,opacity:.72,gain:1.45,pulseAmp:.035}),r=ls(s,{colorInner:16771230,colorRim:6484735,opacity:.92,gain:2.1,pulseAmp:.06,additive:!0}),u=[],l=[],c=[],d=[],h=[],m=oe({wBot:1120,dBot:1120,wTop:980,dTop:980,height:60,bevel:240,tiers:1,zoneFace:3,zoneBevel:3});m.translate(0,-56,0),u.push(m);for(let w=0;w<18;w++){const S=w/18*Math.PI*2+(o()-.5)*.2,M=S+Math.PI*(.68+o()*.55),A=260+o()*290,k=280+o()*340,F=380+o()*410,D=(o()-.5)*260,E=[[Math.cos(S)*A,-54,Math.sin(S)*A],[Math.cos(S)*(A*.65)+D*.4,F*.65,Math.sin(S)*(A*.65)],[D*.5,F,-D*.4],[Math.cos(M)*(k*.65),F*.58,Math.sin(M)*(k*.65)+D*.4],[Math.cos(M)*k,-54,Math.sin(M)*k]],z=new wo(E.map(R=>new B(R[0],R[1],R[2])));u.push(gt(E,{radiusFn:R=>16+Math.sin(R*Math.PI)*14,radialSegs:12,lengthSegs:34,fluteCount:5,fluteAmp:.18,fluteTwist:2.2,zoneVal:0}));for(let R=0;R<16;R++){const L=.12+R/16*.76,G=z.getPointAt(L),W=z.getTangentAt(L).normalize(),O=new B(o()-.5,o()-.5,o()-.5).cross(W).normalize(),Z=new $e().setFromUnitVectors(A0,O);if(l.push({pos:G.clone().addScaledVector(O,14),quat:Z,sc:.9+o()*.9}),R%3===0&&G.y>110){const I=55+o()*95;d.push($n([[G.x,G.y-10,G.z],[G.x+(o()-.5)*14,G.y-I*.5,G.z+(o()-.5)*14],[G.x+(o()-.5)*20,G.y-I,G.z+(o()-.5)*20]],{widthStart:4.5,widthEnd:.5,lengthSegs:10,twistTurns:.5,zoneVal:0}))}}}for(let w=0;w<9;w++){const S=w/9*Math.PI*2+.3,M=w===0?0:125+o()*210,A=Math.cos(S)*M,k=Math.sin(S)*M,F=90+o()*290,D=w===0?88:38+o()*44,E=ga(D,18,14,0);E.translate(A,F,k),c.push(E);const z=ga(D*.45,12,10,1);z.translate(A,F,k),d.push(z)}s._addMesh(s._trackGeo(se(u)),a,e,!0),s._addMesh(s._trackGeo(se(c)),n,e,!0),s._addMesh(s._trackGeo(se(d)),r,e,!0);const f=s._trackGeo(z0(14,3.2)),p=s._addInstanced(f,a,l.length,e,!0);for(let w=0;w<l.length;w++){const S=l[w];At.setScalar(S.sc),vt.compose(S.pos,S.quat,At),p.setMatrixAt(w,vt)}p.instanceMatrix.needsUpdate=!0;const v=45,y=s._trackGeo(ga(3.2,10,8,0)),T=s._addInstanced(y,r,v,e,!0),_=[];for(let w=0;w<v;w++){const S=o()*Math.PI*2,M=40+o()*360;_.push({cx:Math.cos(S)*M,cy:35+o()*420,cz:Math.sin(S)*M,phase:o()*Math.PI*2,sc:.75+o()*1.35})}const C=220,P=320,b=4;Bt(h,26,32,60,12,C,b-30,P,2),s._registerCircleDeck(C,P,24,b);const g=Ir();g.translate(C-7,b,P+5),h.push(g);const x=Lr();x.scale(1.15,1.25,1.15),x.translate(C+7,b,P-4),h.push(x);for(let w=0;w<7;w++){const S=cs(2.8,7.5);S.rotateY(-.62),S.translate(C-16-w*4.4,b+.6,P-22-w*6),h.push(S)}s._addMesh(s._trackGeo(se(h)),i,e,!0),s._animables.push(w=>{for(let S=0;S<v;S++){const M=_[S];Nt.set(M.cx+Math.sin(w*.42+M.phase)*18,M.cy+Math.cos(w*.55+M.phase)*14,M.cz+Math.sin(w*.38+M.phase*1.3)*18),Ft.identity(),At.setScalar(M.sc),vt.compose(Nt,Ft,At),T.setMatrixAt(S,vt)}T.instanceMatrix.needsUpdate=!0})}function Li(s,e,t,o,a,i){const n=Math.round(e*1.12),r=Math.round(e*.036),u=new Me;u.position.set(0,0,0),u.rotation.set(.36,.22,-.24),s.group.add(u);const l=new Me;u.add(l);const c=s._csmUniforms||{},d=s._trackMat(new Ee({vertexShader:U0,fragmentShader:H0,side:la,uniforms:{uCsmMap0:{value:null},uCsmMap1:{value:null},uCsmMap2:{value:null},uCsmMat0:{value:new We},uCsmMat1:{value:new We},uCsmMat2:{value:new We},uCsmBias:{value:new B(-3e-4,-42e-5,-6e-4)},uCsmNormalBias:{value:new B(.18,.65,2.2)},uCsmMapSizes:{value:new B(2048,2048,1024)},...c,uTime:{value:0},uWaveAmp:{value:r*.55},uSunDir:{value:new B(.3,.7,-.6).normalize()},uPlanetCenter:{value:new B(0,0,0)},uPlanetRadius:{value:e},uPlanetBounceColor:{value:new J(i||7252688)}}})),h=260,m=[];for(let x=0;x<h;x++){const w=x/h*Math.PI*2;m.push(new B(Math.cos(w)*n,0,Math.sin(w)*n))}const p=[gt(m,{radiusFn:x=>{const w=x>.84?1-(x-.84)/.16*.72:1,S=x<.05?1+(1-x/.05)*.25:1;return r*w*S},radialSegs:20,lengthSegs:h,ridgeFreq:72,ridgeAmp:.045,scaleX:1.05,scaleY:.88,zoneFn:(x,w)=>{const S=Math.sin(w);return S<-.45?2:S>.72?6:0},closed:!0})],v=96,y=oe({wBot:r*.22,dBot:r*1.45,wTop:r*.06,dTop:r*.45,height:r*1.15,bevel:r*.05,tiers:1,zoneFace:6,zoneBevel:6});for(let x=2;x<v-2;x++){const w=x/v,S=w*Math.PI*2,M=w>.84?1-(w-.84)/.16*.65:1,A=y.clone();A.scale(M,M,M),A.rotateX(.35),A.rotateY(-S),A.translate(Math.cos(S)*n,r*.75*M,Math.sin(S)*n),p.push(A)}y.dispose();const T=[],_=gt([[n,r*.35,110],[n,r*.78,-60],[n,r*.58,-260],[n,r*.35,-430]],{radiusFn:x=>r*(1.32-x*.68),radialSegs:16,lengthSegs:18,scaleX:1.25,scaleY:.72,zoneVal:0,capStart:!0,capEnd:!0});T.push(_);const C=gt([[n,-r*.45,70],[n,-r*.62,-140],[n,-r*.28,-360]],{radiusFn:x=>r*(1.02-x*.58),radialSegs:14,lengthSegs:14,scaleX:1.15,scaleY:.55,zoneVal:2,capStart:!0,capEnd:!0});T.push(C);for(const x of[-1,1]){T.push(gt([[n+x*r*.75,r*.95,-40],[n+x*r*1.45,r*1.65,160],[n+x*r*1.95,r*2.15,360]],{rStart:r*.28,rEnd:r*.04,radialSegs:10,lengthSegs:14,zoneVal:4}));const w=ga(r*.24,12,10,5);w.translate(n+x*r*1.08,r*.78,-120),T.push(w);for(let S=0;S<5;S++){const M=-180-S*52,A=Ln(r*.09,r*.46,8,4);A.rotateX(Math.PI),A.translate(n+x*r*(.68-S*.08),r*.12,M),T.push(A);const k=Ln(r*.075,r*.36,8,4);k.translate(n+x*r*(.58-S*.07),-r*.14,M+18),T.push(k)}}p.push(...T);const P=Lr(),b=Y0(),g=[.65,1.55,2.45,3.35,4.25,5.15];for(let x=0;x<g.length;x++){const w=g[x],S=Math.cos(w)*n,M=Math.sin(w)*n,A=r*.88,k=x%2===0?P.clone():b.clone();k.scale(1.6,1.6,1.6),k.rotateY(-w+.4),k.translate(S,A,M),p.push(k)}if(P.dispose(),b.dispose(),s._addMesh(s._trackGeo(se(p)),d,l,!0),typeof s._createCitadelMat=="function"){const x=s._createCitadelMat(e,o||{eraState:"fractured",ethosIndex:1,complexity:.85,seedInt:333},i||7252688,!1),w=[],S=[.95,2.85,4.75];for(let M=0;M<S.length;M++){const A=S[M],k=r*1.55,F=Qt({radius:k,startAngle:.15,arcAngle:Math.PI*1.72,baseWidth:r*.42,baseHeight:r*.48,trenchWidth:r*.22,trenchDepth:r*.18,tierSeed:((o==null?void 0:o.seedInt)||33)+M*97,complexity:.85});F.rotateZ(Math.PI*.5),F.rotateY(-A),F.translate(Math.cos(A)*n,0,Math.sin(A)*n),w.push(F);const D=xt({radius:k*1.18,startAngle:0,arcAngle:Math.PI*2,width:r*.28,height:r*.3,bays:16});D.rotateZ(Math.PI*.5),D.rotateY(-A),D.translate(Math.cos(A)*n,0,Math.sin(A)*n),w.push(D)}s._addMesh(s._trackGeo(se(w)),x,l,!0)}s._skyMeta={kind:"ring",anchor:u,ringGrp:l,radius:n,standoff:n*.45,elevation:n*.25},s._animables.push(x=>{l.rotation.y=x*t*.22})}function Q0(s,e,t,o,a){switch(e){case"yggdrasil_world_tree":Ii(s,t,o,a);break;case"fusang_ten_suns_tree":$0(s,t,o,a);break;case"jianmu_sky_pillar":q0(s,t,o,a);break;case"cosmic_leviathan_fall":j0(s,t,o,a);break;case"dark_bramble_canopy":X0(s,t,o,a);break;default:Ii(s,t,o,a);break}}function K0(s,e,t,o,a,i,n){switch(e){case"jormungandr_world_serpent":Li(s,t,o,a,i,n);break;default:Li(s,t,o,a,i,n);break}}const Gr=["death_lines_void_filaments","dual_vector_foil_plane","four_d_fragment_bubble","precursor_star_roads","cosmic_string_rift"],J0=["magnetosphere_aurora_harp"],Kt=new B;new B;new B;const fo=new We,uo=new $e,Wa=new oo,ho=new B,mn=new B(0,1,0),Ot=`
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
`,Xn=`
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
`,Wr=`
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
`,eu=`
#include <common>
#include <logdepthbuf_pars_fragment>

void main() {
  gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
  #include <logdepthbuf_fragment>
}
`,tu=`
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
`,ou=`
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
`,au=`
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
`,su=`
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
`,nu=`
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
`,iu=`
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
`,ru=`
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
`,Gi=`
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
`,Wi=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform vec3 uColor;
uniform float uOpacity;

void main() {
  gl_FragColor = vec4(uColor, uOpacity);
  #include <logdepthbuf_fragment>
}
`,lu=`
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
`,Oi=`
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
`,cu=`
#include <common>
#include <logdepthbuf_pars_fragment>

void main() {
  gl_FragColor = vec4(0.004, 0.006, 0.015, 1.0);
  #include <logdepthbuf_fragment>
}
`,uu=`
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
`,Or=`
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
`,du=`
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
`,hu=`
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
`,mu=`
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
`,pu=`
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
`,fu=`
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
`;function bt(s,e){return s._trackMat(new Ee(e))}function Ur(s,e,t=0){const o=s.length,a=[],i=[],n=[],r=[],u=[],l=new B,c=new B,d=new B,h=new B(0,1,0);for(let f=0;f<o;f++){const p=f/Math.max(1,o-1),v=s[f];f<o-1?l.subVectors(s[f+1],v):l.subVectors(v,s[f-1]),l.lengthSq()<1e-6&&l.set(1,0,0),l.normalize(),c.crossVectors(l,h),c.lengthSq()<1e-4&&c.crossVectors(l,new B(1,0,0)),c.normalize(),d.crossVectors(c,l).normalize();const y=e(p)*.5;a.push(v.x-c.x*y,v.y-c.y*y,v.z-c.z*y),i.push(d.x,d.y,d.z),n.push(p,0),r.push(t),a.push(v.x+c.x*y,v.y+c.y*y,v.z+c.z*y),i.push(d.x,d.y,d.z),n.push(p,1),r.push(t)}for(let f=0;f<o-1;f++){const p=f*2,v=p+1,y=p+2,T=p+3;u.push(p,y,v,v,y,T)}const m=new it;return m.setAttribute("position",new Ue(a,3)),m.setAttribute("normal",new Ue(i,3)),m.setAttribute("uv",new Ue(n,2)),m.setAttribute("aZone",new Ue(r,1)),m.setIndex(u),m.computeBoundingSphere(),m}function Ui(s,e,t=24){const o=[];for(let a=0;a<3;a++){const i=a/3*Math.PI,n=Math.cos(i),r=Math.sin(i),u=[],l=[],c=[],d=[],h=[];for(let f=0;f<=t;f++){const p=f/t,v=(p-.5)*s;u.push(v,-e*n,-e*r),l.push(0,-r,n),c.push(p,0),d.push(0),u.push(v,e*n,e*r),l.push(0,-r,n),c.push(p,1),d.push(0)}for(let f=0;f<t;f++){const p=f*2;h.push(p,p+2,p+1,p+1,p+2,p+3)}const m=new it;m.setAttribute("position",new Ue(u,3)),m.setAttribute("normal",new Ue(l,3)),m.setAttribute("uv",new Ue(c,2)),m.setAttribute("aZone",new Ue(d,1)),m.setIndex(h),o.push(m)}return se(o)}function vu(s,e){const t=new Oa(s,2),o=t.getAttribute("position"),a=new Map,i=new B;for(let r=0;r<o.count;r++){i.fromBufferAttribute(o,r);const u=`${Math.round(i.x*10)},${Math.round(i.y*10)},${Math.round(i.z*10)}`;let l=a.get(u);if(l===void 0){const c=i.clone().normalize();l=.9+(Math.sin(c.x*4.3+c.y*3.1)*.14+Math.cos(c.z*5.2-c.x*2.7)*.12+(e()-.5)*.16),a.set(u,l)}i.multiplyScalar(l),o.setXYZ(r,i.x,i.y,i.z)}const n=t.toNonIndexed();return t.dispose(),n.computeVertexNormals(),Mo(n,0),n.computeBoundingSphere(),n}function gu(s,e,t,o,a=72,i=18,n=0){const r=[],u=[],l=[],c=[],d=[];for(let f=0;f<=i;f++){const p=f/i,v=Q.lerp(t,o,p);for(let y=0;y<=a;y++){const T=y/a,_=(T-.5)*e+n,C=s+Math.sin(T*Math.PI*4+n)*65+Math.cos(T*Math.PI*7)*32,P=Math.cos(_),b=Math.sin(_);r.push(P*C,v,b*C),u.push(P,0,b),l.push(T,p),c.push(0)}}const h=a+1;for(let f=0;f<i;f++)for(let p=0;p<a;p++){const v=f*h+p,y=v+1,T=v+h,_=T+1;d.push(v,T,y,y,T,_)}const m=new it;return m.setAttribute("position",new Ue(r,3)),m.setAttribute("normal",new Ue(u,3)),m.setAttribute("uv",new Ue(l,2)),m.setAttribute("aZone",new Ue(c,1)),m.setIndex(d),m.computeBoundingSphere(),m}function yu(s,e,t,o,a,i,n=7252688){switch(e){case"death_lines_void_filaments":return Hi(s,t,o,a,i,n);case"dual_vector_foil_plane":return bu(s,t,o,a,i,n);case"four_d_fragment_bubble":return xu(s,t,o,a,i,n);case"precursor_star_roads":return _u(s,t,o,a,i,n);case"cosmic_string_rift":return wu(s,t,o,a,i,n);default:return Hi(s,t,o,a,i,n)}}function ba(s,e,t,o,a,i,n,{sectorCount:r=6,fullRing:u=!1,euler:l=[.22,-.35,.14],disableUmbra:c=!0}={}){if(!(s!=null&&s._createCitadelMat))return null;const d=s._createCitadelMat(s._planetRadius||4600,a||{eraState:"pristine",ethosIndex:0,complexity:.85,seedInt:777},i||7252688,c),h=new Me;h.position.copy(t),h.rotation.set(l[0],l[1],l[2]),e.add(h);const m=Math.round(o*.16),f=Math.round(o*.105),p=[],v=[],y=Math.max(4,r),T=u?Math.PI*2:Math.PI*1.45,_=T/y;for(let b=0;b<y;b++){const g=b*_+.008,x=_-.016;if(b%4===1)v.push(xt({radius:o,startAngle:g-.008,arcAngle:x+.016,width:m*.88,height:f*.88,bays:8}));else{p.push(Qt({radius:o,startAngle:g,arcAngle:x,baseWidth:m,baseHeight:f,trenchWidth:f*.45,trenchDepth:m*.38,tierSeed:(((a==null?void 0:a.seedInt)||91)^Math.imul(b+5,2654435761))>>>0,complexity:.82}));const w=g+x*.5,S=oa({trenchSpan:f*.48,depth:m*.42,beamThick:Math.max(7,f*.05)});S.translate(o+m*.36,0,0),S.rotateY(-w),p.push(S)}}const C=T*.48,P=xo({width:m*1.05,depth:m*1.25,height:f*4.4});P.translate(o,0,0),P.rotateY(-C),p.push(P);for(const b of[-.18,.18]){const g=Dt({finCount:8,finSpan:m*1.55,finHeight:f*.92,finThick:Math.max(3.5,f*.025),spacing:Math.max(18,m*.12)});g.translate(o+m*.52,0,0),g.rotateY(C+b),p.push(g)}if(p.length&&s._addMesh(s._trackGeo(se(p)),d,h,!0),v.length&&s._addMesh(s._trackGeo(se(v)),d,h,!0),typeof s._createSunTrackingSolarFlower=="function")s._createSunTrackingSolarFlower(h,new B(Math.cos(C)*o,f*2.15,Math.sin(C)*o),m*.95,m*1.85,4,.34,d,m*1.05,0);else{const b=pa(m*.95,m*1.85,Math.max(8,m*.04));b.translate(Math.cos(C)*o,f*2.15,Math.sin(C)*o),s._addMesh(s._trackGeo(b),d,h,!0)}return n&&n()>.3&&(d.uniforms.uCoreLightRange.value=o*1.4),h}function Hi(s,e,t,o,a,i){const n=new Me;n.position.set(0,e*1.18,0),s.group.add(n);const r=bt(s,{vertexShader:Ot,fragmentShader:eu,transparent:!1,depthWrite:!0,depthTest:!0,toneMapped:!1,side:ze}),u=bt(s,{vertexShader:Ot,fragmentShader:tu,transparent:!0,depthWrite:!1,blending:Be,side:ze,uniforms:{uTime:{value:0}}}),l=bt(s,{vertexShader:Ot,fragmentShader:ou,transparent:!0,depthWrite:!1,blending:Be,side:ze,uniforms:{uTime:{value:0}}}),c=[{bx:-680,bz:-320,tx:-7200,tz:-3600,len:68e3,r:46,bendX:-1650,bendZ:920},{bx:-240,bz:360,tx:-2600,tz:4800,len:82e3,r:56,bendX:980,bendZ:1750},{bx:80,bz:-60,tx:1100,tz:-1200,len:95e3,r:64,bendX:-820,bendZ:-950},{bx:480,bz:410,tx:5600,tz:4400,len:76e3,r:50,bendX:1620,bendZ:-740},{bx:740,bz:-380,tx:8800,tz:-5200,len:65e3,r:44,bendX:1280,bendZ:1420}],h=e*.86-n.position.y,m=[];for(let g=0;g<c.length;g++){const x=c[g],w=[],S=6;for(let E=0;E<=S;E++){const z=E/S,R=Math.sin(z*Math.PI),L=x.bx+x.tx*z+x.bendX*R*.55,G=h+x.len*z,W=x.bz+x.tz*z+x.bendZ*R*.55;w.push(new B(L,G,W))}const M=new wo(w);m.push({curve:M,r:x.r});const A=s._trackGeo(new Qa(M,140,x.r,10,!1)),k=s._addMesh(A,r,n,!0);k.castShadow=!1,k.receiveShadow=!1,k.renderOrder=30;const F=s._trackGeo(new Qa(M,110,x.r*1.56,10,!1)),D=s._addMesh(F,u,n,!0);D.renderOrder=31}const f=s._trackGeo(new Yo(2900,2900));f.rotateX(-Math.PI*.5),s._addMesh(f,l,n,!0).position.set(120,e*1.005-n.position.y,20),ba(s,n,new B(60,e*1.18-n.position.y,0),e*.42,o,i,a,{sectorCount:10,fullRing:!0,euler:[.12,.45,-.08],disableUmbra:!1});const v=new Oa(1,0),y=v.getAttribute("position");for(let g=0;g<y.count;g++){const x=y.getX(g),w=y.getY(g),S=y.getZ(g),M=.72+.45*Math.abs(Math.sin(x*13.7+w*7.3+S*5.1));y.setXYZ(g,x*M,w*M*.78,S*M)}v.computeVertexNormals();const T=s._trackGeo(v),_=bt(s,{vertexShader:Xn,fragmentShader:au,uniforms:{uSunDir:{value:new B(.3,.7,-.6).normalize()},uPlanetBounceColor:{value:new J(i)}}}),C=180,P=s._addInstanced(T,_,C,n,!0);P.castShadow=!1,P.receiveShadow=!1;const b=[];for(let g=0;g<C;g++)b.push({fIdx:g%m.length,tCurve:.015+a()*.14,angle0:a()*Math.PI*2,orbitSpd:(a()>.5?1:-1)*(.25+a()*.65),driftSpd:.045+a()*.085,phase0:a(),maxDist:360+a()*980,scale:11+a()*18,spinSpd:.4+a()*1.4});s._animables.push(g=>{for(let x=0;x<C;x++){const w=b[x],S=m[w.fIdx],M=(g*w.driftSpd+w.phase0)%1,A=(1-M)*w.maxDist;if(A<=S.r+6||M>.965)ho.set(0,0,0),Kt.set(0,0,0),uo.identity();else{S.curve.getPointAt(w.tCurve,Kt);const k=w.angle0+g*w.orbitSpd+M*2.2;Kt.x+=Math.cos(k)*A,Kt.z+=Math.sin(k)*A,Wa.set(g*w.spinSpd,k,g*w.spinSpd*.7),uo.setFromEuler(Wa);const F=Math.min(1,M*6),D=w.scale*F;ho.set(D,D,D)}fo.compose(Kt,uo,ho),P.setMatrixAt(x,fo)}P.instanceMatrix.needsUpdate=!0}),s._skyMeta={kind:"anchor",anchor:n,radius:e*1.9,standoff:e*2.85,elevation:e*1.18}}function bu(s,e,t,o,a,i){const n=e*3.8,r=new Me;r.position.set(e*2.65,e*3.2,-e*2.35),r.rotation.set(Q.degToRad(38),-.34,.22),s.group.add(r);const u=s._trackGeo(new Yo(n*2.15,n*2.15,1,1));u.rotateX(-Math.PI*.5);const l=bt(s,{vertexShader:Ot,fragmentShader:su,transparent:!1,depthWrite:!0,toneMapped:!1,side:ze,uniforms:{uTime:{value:0}}}),c=s._addMesh(u,l,r,!0);c.castShadow=!1,c.receiveShadow=!1;const d=s._trackGeo(new Yo(n*2.32,n*2.32,1,1));d.rotateX(-Math.PI*.5);const h=bt(s,{vertexShader:Ot,fragmentShader:nu,transparent:!0,depthWrite:!1,blending:Be,side:ze,uniforms:{uTime:{value:0}}});s._addMesh(d,h,r,!0);const m=e*.34,f=s._trackGeo(new lt(m,44,32)),p=bt(s,{vertexShader:Ot,fragmentShader:iu,side:ze,uniforms:{uTime:{value:0},uSunDir:{value:new B(.3,.7,-.6).normalize()}}}),v=s._addMesh(f,p,r,!0),y=n*.9;v.position.set(y,0,0),v.scale.set(1.12,.44,1.08),v.castShadow=!1,ba(s,r,new B(-n*.52,n*.14,n*.72),e*.48,o,i,a,{sectorCount:6,fullRing:!1,euler:[.28,.55,-.18],disableUmbra:!0});const T=240,_=s._trackGeo(new yr(1,0)),C=bt(s,{vertexShader:Xn,fragmentShader:ru,transparent:!1,toneMapped:!1,uniforms:{uTime:{value:0}}}),P=s._addInstanced(_,C,T,r,!0);P.castShadow=!1,P.receiveShadow=!1;const b=[];for(let g=0;g<T;g++)b.push({phase0:a(),speed:.08+a()*.14,startTheta:a()*Math.PI*2,startY:(a()>.5?1:-1)*(.08+a()*.42)*m,spiralArc:.35+a()*.85,size:18+a()*38});s._animables.push(g=>{v.rotation.y=g*t*.4;for(let x=0;x<T;x++){const w=b[x],S=(g*w.speed+w.phase0)%1,M=y+Math.cos(w.startTheta)*m*.65,A=Math.sin(w.startTheta)*m*.65,k=n*(.88-S*.52),F=S*w.spiralArc+Math.sin(w.startTheta)*.25,D=Q.lerp(M,Math.cos(F)*k,S),E=Q.lerp(A,Math.sin(F)*k,S),z=w.startY*Math.pow(1-S,1.8);Kt.set(D,z,E),Wa.set(0,-F,0),uo.setFromEuler(Wa);const R=Math.max(.05,1-S*.94),L=1-Q.smoothstep(S,.82,1),G=w.size*(1+S*2.2)*L;ho.set(G,w.size*.28*R*L,w.size*.35*L),fo.compose(Kt,uo,ho),P.setMatrixAt(x,fo)}P.instanceMatrix.needsUpdate=!0}),s._skyMeta={kind:"anchor",anchor:r,radius:e*3.8,standoff:e*5.8,elevation:e*3.2}}function xu(s,e,t,o,a,i){const n=e*.72,r=new Me;r.position.set(-e*.88,e*1.48,-e*1.55),s.group.add(r),ba(s,r,new B(0,0,0),n*1.18,o,i,a,{sectorCount:12,fullRing:!0,euler:[-.26,.42,.2],disableUmbra:!1});const u=new Me;r.add(u);const l=s._trackGeo(vu(n,a)),c=bt(s,{vertexShader:Ot,fragmentShader:Gi,transparent:!0,depthWrite:!1,side:ze,uniforms:{uTime:{value:0}}}),d=s._addMesh(l,c,u,!0);d.renderOrder=18;const h=s._trackGeo(new xl(l,6)),m=bt(s,{vertexShader:Ot,fragmentShader:Wi,transparent:!0,depthWrite:!1,blending:Be,uniforms:{uColor:{value:new J(.55,.92,1.35)},uOpacity:{value:.42}}}),f=new gr(h,m);f.frustumCulled=!1,u.add(f);const p=new Me;p.rotation.set(.48,.25,-.32),r.add(p);const v=n*.4,y=n*.085,T=s._trackGeo(new Rs(v,y,18,48)),_=bt(s,{vertexShader:Ot,fragmentShader:lu,transparent:!0,depthWrite:!1,side:ze,uniforms:{uTime:{value:0},uSunDir:{value:new B(.3,.7,-.6).normalize()}}}),C=s._addMesh(T,_,p,!0);C.renderOrder=14;const P=bt(s,{vertexShader:Ot,fragmentShader:Wi,transparent:!0,depthWrite:!1,wireframe:!0,uniforms:{uColor:{value:new J(.68,.9,1.25)},uOpacity:{value:.44}}}),b=s._addMesh(T,P,p,!0);b.renderOrder=15;const g=s._trackGeo(new Rs(v,y*.48,12,48)),x=bt(s,{vertexShader:Ot,fragmentShader:Oi,transparent:!0,depthWrite:!1,blending:Be,side:ze,uniforms:{uTime:{value:0},uTint:{value:new J(.35,.85,1.45)}}}),w=s._addMesh(g,x,p,!0);w.renderOrder=13;const S=bt(s,{vertexShader:Ot,fragmentShader:Oi,transparent:!0,depthWrite:!1,blending:Be,side:ze,uniforms:{uTime:{value:0},uTint:{value:new J(1.05,.55,1.45)}}}),M=[];for(let G=0;G<12;G++){const W=G/12*Math.PI*2,O=new Zo(y*.25,y*.96,16);O.translate(v,0,0),O.rotateY(W),M.push(O)}const A=new Rs(v*.72,y*.22,8,40);A.rotateX(Math.PI*.35),M.push(A);const k=s._trackGeo(se(M)),F=s._addMesh(k,S,p,!0);F.renderOrder=13;const D=36,E=s._trackGeo(new yr(n*.045,0)),z=bt(s,{vertexShader:Xn,fragmentShader:Gi,transparent:!0,depthWrite:!1,blending:Be,side:ze,uniforms:{uTime:{value:0}}}),R=s._addInstanced(E,z,D,r,!0),L=[];for(let G=0;G<D;G++)L.push({orbitR:n*(.55+a()*.72),theta0:a()*Math.PI*2,phi0:(a()-.5)*Math.PI*.85,spd:(a()>.5?1:-1)*(.08+a()*.16),pulseSpd:.45+a()*.9,sc:.65+a()*1.45});s._animables.push(G=>{u.rotation.y=G*t*.22,u.rotation.x=Math.sin(G*.15)*.08,p.rotation.y=-G*t*.35,p.rotation.z=-.32+Math.sin(G*.24)*.12;for(let W=0;W<D;W++){const O=L[W],Z=O.theta0+G*O.spd,I=O.phi0+Math.sin(G*O.pulseSpd+O.theta0)*.18,N=O.orbitR*(.92+.08*Math.cos(G*O.pulseSpd));Kt.set(Math.cos(I)*Math.cos(Z)*N,Math.sin(I)*N,Math.cos(I)*Math.sin(Z)*N),Wa.set(G*O.spd*2.1,Z,I),uo.setFromEuler(Wa);const H=.35+.65*Math.abs(Math.sin(G*O.pulseSpd+W));ho.set(O.sc*H,O.sc*1.45*H,O.sc*.65*H),fo.compose(Kt,uo,ho),R.setMatrixAt(W,fo)}R.instanceMatrix.needsUpdate=!0}),s._skyMeta={kind:"anchor",anchor:r,radius:n*1.35,standoff:n*3.8,elevation:n*.9}}function _u(s,e,t,o,a,i){const n=new Me;n.position.set(0,e*2.25,-e*1.55),s.group.add(n);const r=14800,u=new B(-r,-1800,1400),l=new B(r,2100,-1400),c=980;ba(s,n,u,c*2.25,o,i,a,{sectorCount:12,fullRing:!0,euler:[.35,.48,-.22],disableUmbra:!0}),ba(s,n,l,c*2.25,o,i,a,{sectorCount:12,fullRing:!0,euler:[-.28,-.42,.3],disableUmbra:!0});const d=s._trackGeo(new lt(c,42,30)),h=bt(s,{vertexShader:Ot,fragmentShader:cu,transparent:!1,depthWrite:!0,toneMapped:!1}),m=s._trackGeo(new Yo(c*6.8,c*6.8)),f=bt(s,{vertexShader:Ot,fragmentShader:uu,transparent:!0,depthWrite:!1,blending:Be,side:ze,uniforms:{uTime:{value:0}}}),p=[];for(const x of[u,l]){const w=s._addMesh(d,h,n,!0);w.position.copy(x),w.castShadow=!1,w.receiveShadow=!1;const S=s._addMesh(m,f,n,!0);S.position.copy(x),p.push(S)}const v=[],y=[{count:96,archY:7400,archZ:2800,braidR:1380,turns:3.4},{count:84,archY:-1600,archZ:-5200,braidR:1180,turns:-2.8}],T=new B,_=new B(0,1,0),C=new B,P=new B;for(const x of y){const w=new B().addVectors(u,l).multiplyScalar(.5);w.y+=x.archY,w.z+=x.archZ;const S=new bl(u,w,l);for(let M=0;M<x.count;M++){const A=a(),k=a()*Math.PI*2,F=.18+Math.pow(a(),.72)*.82,D=x.braidR*F,E=26+a()*44,z=38,R=[];for(let L=0;L<=z;L++){const G=L/z,W=S.getPoint(G);S.getTangent(G,T).normalize(),C.crossVectors(T,_),C.lengthSq()<1e-4?C.set(1,0,0):C.normalize(),P.crossVectors(C,T).normalize();const O=Math.sin(G*Math.PI),Z=k+G*Math.PI*2*x.turns,I=D*Math.pow(O,.75);W.addScaledVector(C,Math.cos(Z)*I),W.addScaledVector(P,Math.sin(Z)*I),R.push(W)}v.push(Ur(R,L=>E*(.45+.55*Math.sin(L*Math.PI)),A))}}const b=s._trackGeo(se(v)),g=bt(s,{vertexShader:Wr,fragmentShader:Or,transparent:!0,depthWrite:!1,blending:Be,side:ze,uniforms:{uTime:{value:0}}});s._addMesh(b,g,n,!0),s._animables.push(x=>{n.rotation.y=Math.sin(x*t*.15)*.04;for(let w=0;w<p.length;w++)p[w].lookAt(s._lastCamPos)}),s._skyMeta={kind:"anchor",anchor:n,radius:15e3,standoff:22500,elevation:e*2.25}}function wu(s,e,t,o,a,i){const r=new Me;r.position.set(e*1.15,e*2.15,-e*1.85),r.rotation.set(.22,-.35,.58),s.group.add(r),ba(s,r,new B(-e*1.15,0,0),e*.52,o,i,a,{sectorCount:10,fullRing:!0,euler:[0,0,Math.PI*.5],disableUmbra:!0}),ba(s,r,new B(e*1.15,0,0),e*.52,o,i,a,{sectorCount:10,fullRing:!0,euler:[.18,0,Math.PI*.5],disableUmbra:!0});const u=s._trackGeo(Ui(11e4,210,20)),l=bt(s,{vertexShader:Ot,fragmentShader:du,transparent:!0,depthWrite:!1,blending:Be,side:ze,uniforms:{uTime:{value:0}}});s._addMesh(u,l,r,!0);const c=s._trackGeo(Ui(11e4*.94,1850,24)),d=bt(s,{vertexShader:Ot,fragmentShader:hu,transparent:!0,depthWrite:!1,blending:Be,side:ze,uniforms:{uTime:{value:0}}});s._addMesh(c,d,r,!0);const h=[];for(let p=0;p<110;p++){const v=(a()-.5)*11e4*.72,y=(a()>.5?1:-1)*(240+a()*2400),T=(a()-.5)*2600,_=1400+a()*3400,C=(a()>.5?1:-1)*(.04+a()*.14),P=[new B(v-_*.5,y-_*C,T),new B(v,y,T+40),new B(v+_*.5,y+_*C,T)];h.push(Ur(P,b=>38*Math.sin(b*Math.PI),a()))}const m=s._trackGeo(se(h)),f=bt(s,{vertexShader:Wr,fragmentShader:Or,transparent:!0,depthWrite:!1,blending:Be,side:ze,uniforms:{uTime:{value:0}}});s._addMesh(m,f,r,!0),s._skyMeta={kind:"anchor",anchor:r,radius:14e3,standoff:18500,elevation:e*2.15}}function Mu(s,e,t,o,a){if(e==="magnetosphere_aurora_harp")return Su(s,t,o)}function Su(s,e,t,o){const a=s._createArchMat(t,{poolBounce:.45,microTileOn:.25}),i=s._createPoolWaterMat(t,370),n=s._createRibbonMat(t,.72),r=[];r.push(Xa({radius:430,height:22,topWidth:64,skirtWidth:148,skirtDrop:-48,radialSegs:64,buttressCount:16}));const u=s._trackGeo(new ya(395,72));u.rotateX(-Math.PI*.5),s._addMesh(u,i,e,!0).position.set(0,6.5,0);const c=[{dr:-178,dy:-48,zone:0},{dr:178,dy:-48,zone:0},{dr:165,dy:18,zone:6},{dr:-165,dy:18,zone:6}];r.push(ht(c,.1,48,Math.PI*2,!1,0));for(let R=0;R<4;R++){const L=R/4*Math.PI*2,G=Math.cos(L),W=Math.sin(L),O=[new B(G*155,18,W*155),new B(G*245,22,W*245),new B(G*335,22,W*335),new B(G*412,22,W*412)];r.push(ka({points3D:O,deckWidth:24,deckDepth:8,parapetHeight:1.15,parapetThick:.45,lengthSegs:28,closed:!1}))}for(const R of[-1,1]){const L=oe({wBot:112,dBot:124,wTop:78,dTop:88,height:110,bevel:14,tiers:2,setbackRatio:.88,zoneFace:0,zoneBevel:1});L.translate(R*245,-48,0),r.push(L);const G=nt({height:620,rTop:12,rShaft:22,rBaseFlare:26,flareHeight:110,topFlare:8,topFlareHeight:45,radialSegs:24,heightSegs:24,flutingCount:8,flutingDepth:1.4,zoneVal:1});G.rotateZ(R*.08),G.translate(R*245,58,0),r.push(G);const W=_t({length:520,width:28,depth:28,bays:16,chordThick:2.2});W.rotateZ(R*.08),W.translate(R*265,85,0),r.push(W);const O=Dt({finCount:8,finSpan:92,finHeight:125,finThick:3.2,spacing:18});O.translate(R*290,260,0),R<0&&O.rotateY(Math.PI),r.push(O)}const d=[{r:185,y:260,tiltX:.24,tiltZ:-.18,w:22,h:16},{r:255,y:390,tiltX:-.22,tiltZ:.28,w:26,h:18},{r:325,y:520,tiltX:.16,tiltZ:.14,w:24,h:18}],h=(R,L)=>[{dr:-R,dy:-L*.6,zone:1},{dr:0,dy:-L,zone:6},{dr:R,dy:-L*.6,zone:1},{dr:R,dy:L*.6,zone:0},{dr:0,dy:L,zone:6},{dr:-R,dy:L*.6,zone:0}];for(const R of d){const L=ht(h(R.w*.5,R.h*.5),R.r,64,Math.PI*2,!1,0);L.rotateX(R.tiltX),L.rotateZ(R.tiltZ),L.translate(0,R.y,0),r.push(L);const G=xt({radius:R.r+R.w*.72,startAngle:0,arcAngle:Math.PI*2,width:R.w*.65,height:R.h*.75,bays:28});G.rotateX(R.tiltX),G.rotateZ(R.tiltZ),G.translate(0,R.y,0),r.push(G)}const m=[];for(let R=0;R<6;R++){const L=(R+.5)/6*Math.PI*2,G=Math.cos(L)*435,W=Math.sin(L)*435,O=nt({height:288,rTop:4.5,rShaft:10,rBaseFlare:14,flareHeight:54,radialSegs:16,heightSegs:12,zoneVal:6});O.translate(G,-48,W),r.push(O),m.push({start:[G*.96,232,W*.96],end:[Math.cos(L)*185,520,Math.sin(L)*185],sagPower:1.9,halfWidth:2.2,segs:20})}s._addMesh(s._trackGeo(In(m)),n,e,!0),s._addMesh(s._trackGeo(se(r)),a,e,!0);const f=s._trackGeo(new lt(1,32,24)),p=bt(s,{vertexShader:Ot,fragmentShader:fu,uniforms:{uTime:{value:0},uSunDir:{value:new B(.3,.7,-.6).normalize()},uSunColor:{value:new J(1.05,1,.94)},uSkyColor:{value:new J(.28,.42,.62)},uGroundColor:{value:new J(.14,.16,.18)}}}),v=[];for(let R=0;R<12;R++){const L=R/11,G=62+L*585,W=32-Math.abs(L-.35)*18,O=s._addMesh(f,p,e,!0);O.position.set(0,G,0),O.scale.setScalar(W),O.castShadow=!0,O.receiveShadow=!0,v.push({mesh:O,yBase:G,phase:R*.75,rad:W})}const y=bt(s,{vertexShader:mu,fragmentShader:pu,transparent:!0,depthWrite:!1,blending:Be,side:ze,uniforms:{uTime:{value:0},uHaze:{value:1}}}),T=[{r:220,arc:Math.PI*1.45,y0:260,y1:3180,phase:.2},{r:340,arc:Math.PI*1.65,y0:290,y1:3240,phase:1.4},{r:460,arc:Math.PI*1.25,y0:340,y1:2980,phase:2.7},{r:580,arc:Math.PI*1.55,y0:390,y1:3120,phase:4.1},{r:150,arc:Math.PI*1.15,y0:420,y1:3320,phase:5.2}];for(const R of T){const L=s._trackGeo(gu(R.r,R.arc,R.y0,R.y1,72,18,R.phase)),G=s._addMesh(L,y,e,!0);G.renderOrder=16}const _=[],C=nt({height:4.2,rTop:7.2,rShaft:7.4,rBaseFlare:1.8,flareHeight:2,radialSegs:16,heightSegs:6,zoneVal:0});_.push(C);const P=new lt(7.2,20,12,0,Math.PI*2,0,Math.PI*.5);P.translate(0,4.2,0),Mo(P,6),_.push(P);const b=ht([{dr:0,dy:2.8,zone:3},{dr:.35,dy:2.8,zone:3},{dr:.35,dy:3.9,zone:3},{dr:0,dy:3.9,zone:3}],7.25,18,Math.PI*2,!1,0);_.push(b);const g=s._trackGeo(se(_)),x=[[110,18,55],[-110,18,55],[110,18,-55],[-110,18,-55],[0,22,430],[0,22,-430]],w=s._addInstanced(g,a,x.length,e,!0);for(let R=0;R<x.length;R++){const[L,G,W]=x[R];Kt.set(L,G,W),uo.setFromAxisAngle(mn,Math.atan2(L,W)),ho.set(1,1,1),fo.compose(Kt,uo,ho),w.setMatrixAt(R,fo)}w.instanceMatrix.needsUpdate=!0;const S=[];S.push(oe({wBot:.55,dBot:.55,wTop:.25,dTop:.25,height:4,bevel:.08,tiers:1,zoneFace:1,zoneBevel:6}));const M=oe({wBot:.72,dBot:.72,wTop:.55,dTop:.55,height:.65,bevel:.1,tiers:1,zoneFace:3,zoneBevel:6});M.translate(0,3.9,0),S.push(M);const A=s._trackGeo(se(S)),k=[];for(let R=0;R<16;R++){const L=R/16*Math.PI*2;k.push([Math.cos(L)*152,18,Math.sin(L)*152,L])}for(let R=0;R<4;R++){const L=R/4*Math.PI*2,G=Math.cos(L),W=Math.sin(L);for(const O of[205,285,365])k.push([G*O-W*10.5,22,W*O+G*10.5,L]),k.push([G*O+W*10.5,22,W*O-G*10.5,L])}const F=s._addInstanced(A,a,k.length,e,!0);for(let R=0;R<k.length;R++){const[L,G,W,O]=k[R];Kt.set(L,G,W),uo.setFromAxisAngle(mn,O),ho.set(1,1,1),fo.compose(Kt,uo,ho),F.setMatrixAt(R,fo)}F.instanceMatrix.needsUpdate=!0;const D=s._trackGeo(oe({wBot:14,dBot:.38,wTop:14,dTop:.34,height:1.15,bevel:.08,tiers:1,zoneFace:1,zoneBevel:6})),E=32,z=s._addInstanced(D,a,E,e,!0);for(let R=0;R<E;R++){const L=(R+.5)/E*Math.PI*2;Kt.set(Math.cos(L)*161,18,Math.sin(L)*161),uo.setFromAxisAngle(mn,-L+Math.PI*.5),ho.set(1,1,1),fo.compose(Kt,uo,ho),z.setMatrixAt(R,fo)}z.instanceMatrix.needsUpdate=!0,s._animables.push(R=>{for(let L=0;L<v.length;L++){const G=v[L],W=Math.sin(R*.95+G.phase)*7.5,O=Math.cos(R*.55+G.phase)*3.2,Z=Math.sin(R*.48+G.phase*1.3)*3.2;G.mesh.position.set(O,G.yBase+W,Z),G.mesh.rotation.y=R*.35+G.phase}}),s._registerCircleDeck(0,0,165,18),s._registerAnnulusDeck(0,0,398,462,22)}function Io(s,e,t,o,a){for(let n=0;n<e.length;n+=3){const r=e[n],u=e[n+1],l=e[n+2],c=Math.hypot(r,u,l);!Number.isFinite(c)||c<1e-6?(e[n]=0,e[n+1]=1,e[n+2]=0):(e[n]=r/c,e[n+1]=u/c,e[n+2]=l/c)}const i=new it;return i.setAttribute("position",new Ue(s,3)),i.setAttribute("normal",new Ue(e,3)),i.setAttribute("uv",new Ue(t,2)),i.setAttribute("aZone",new Ue(o,1)),a&&a.length>0&&i.setIndex(a),i.computeBoundingSphere(),i}function Ve(s,e,t,o,a,i,n,r,u,l=0,c=null){const d=n[0]-i[0],h=n[1]-i[1],m=n[2]-i[2],f=r[0]-i[0],p=r[1]-i[1],v=r[2]-i[2];let y=h*v-m*p,T=m*f-d*v,_=d*p-h*f;const C=Math.hypot(y,T,_);C<1e-6?(y=0,T=1,_=0):(y/=C,T/=C,_/=C);const P=Math.hypot(d,h,m),b=Math.hypot(u[0]-i[0],u[1]-i[1],u[2]-i[2]),g=c?c[0]:0,x=c?c[1]:0,w=c?c[2]:P,S=c?c[3]:b,M=s.length/3;s.push(i[0],i[1],i[2],n[0],n[1],n[2],r[0],r[1],r[2],u[0],u[1],u[2]);for(let A=0;A<4;A++)e.push(y,T,_),o.push(l);t.push(g,x,w,x,w,S,g,S),a.push(M,M+1,M+2,M,M+2,M+3)}function za(s,e,t,o,a,i,n,r,u=0,l=null){const c=n[0]-i[0],d=n[1]-i[1],h=n[2]-i[2],m=r[0]-i[0],f=r[1]-i[1],p=r[2]-i[2];let v=d*p-h*f,y=h*m-c*p,T=c*f-d*m;const _=Math.hypot(v,y,T)||1;v/=_,y/=_,T/=_;const C=s.length/3;s.push(i[0],i[1],i[2],n[0],n[1],n[2],r[0],r[1],r[2]);for(let P=0;P<3;P++)e.push(v,y,T),o.push(u);if(l)t.push(l[0][0],l[0][1],l[1][0],l[1][1],l[2][0],l[2][1]);else{const P=Math.hypot(c,d,h),b=Math.hypot(m,f,p);t.push(0,0,P,0,P*.5,b)}a.push(C,C+1,C+2)}function Cu(s,e,t,o=0){const a=[],i=[],n=[],r=[],u=[],l=Math.max(0,Math.min(o,e*.42,t*.42)),c=[];if(l>.05){const p=[[-e+l,t],[e-l,t],[e,t-l],[e,-t+l],[e-l,-t],[-e+l,-t],[-e,-t+l],[-e,t-l]];for(const v of p)c.push(v)}else c.push([-e,t],[e,t],[e,-t],[-e,-t]);const d=c.length,h=[];for(let p=0;p<d;p++){const v=c[(p-1+d)%d],y=c[p],T=c[(p+1)%d],_=y[0]-v[0],C=y[1]-v[1],P=Math.hypot(_,C)||1,b=-C/P,g=_/P,x=T[0]-y[0],w=T[1]-y[1],S=Math.hypot(x,w)||1,M=-w/S,A=x/S;let k=b+M,F=g+A;const D=Math.hypot(k,F)||1;k/=D,F/=D;const E=Math.max(.45,k*M+F*A);h.push([k/E,F/E])}const m=s.length,f=new Float32Array(m+1);for(let p=0;p<m;p++){const v=s[p],y=s[(p+1)%m];f[p+1]=f[p]+Math.hypot(y.dr-v.dr,y.dy-v.dy)}for(let p=0;p<m;p++){const v=s[p],y=s[(p+1)%m],T=y.dr-v.dr,_=y.dy-v.dy,C=Math.hypot(T,_);if(C<1e-5)continue;const P=_/C,b=-T/C,g=v.zone??0;let x=0;for(let w=0;w<d;w++){const S=(w+1)%d,M=c[w],A=c[S],k=h[w],F=h[S],D=M[0]+k[0]*v.dr,E=M[1]+k[1]*v.dr,z=A[0]+F[0]*v.dr,R=A[1]+F[1]*v.dr,L=M[0]+k[0]*y.dr,G=M[1]+k[1]*y.dr,W=A[0]+F[0]*y.dr,O=A[1]+F[1]*y.dr,Z=A[0]-M[0],I=A[1]-M[1],N=Math.hypot(Z,I)||1,H=-I/N,U=Z/N,q=H*P,$=b,X=U*P,ee=Math.hypot(z-D,R-E),V=a.length/3;a.push(D,v.dy,E,z,v.dy,R,W,y.dy,O,L,y.dy,G);for(let ae=0;ae<4;ae++)i.push(q,$,X),r.push(g);n.push(x,f[p],x+ee,f[p],x+ee,f[p+1],x,f[p+1]),u.push(V,V+1,V+2,V,V+2,V+3),x+=ee}}return Io(a,i,n,r,u)}function ss({width:s=180,depth:e=120,height:t=46,overhang:o=16,eaveCurve:a=1,roofThick:i=3.2,doubleEave:n=!1,dougongCount:r=14,ridgeOrnament:u=!0,zoneRoof:l=6,zoneRidge:c=6,zoneBracket:d=1,zoneUnder:h=2}={}){const m=[],f=(p,v,y,T,_,C,P,b)=>{const g=[],x=[],w=[],S=[],M=[],A=[],k=p*.5+T,F=v*.5+T,D=Math.max(4,k-F*.85),E=28,z=16,R=(O,Z,I)=>{const N=Math.pow(Math.abs(O)*Math.abs(Z),1.6),H=1+.08*a*N,U=O*k*H,q=Z*F*H,$=Math.max(0,Math.abs(U)-D),X=Math.max(1e-4,k*H-D),ee=$/X,V=Math.abs(q)/Math.max(1e-4,F*H),ae=Math.min(1,Math.max(ee,V)),te=Math.pow(1-ae,1.55),me=Math.pow(Math.max(0,ae-.65)/.35,2)*y*.14*a,le=y*.24*a*Math.pow(Math.abs(O)*Math.abs(Z),2.2)*ae,he=te*y+me+le;return[U,b+(I?he:he-_),q]},L=O=>{const Z=x.length/3,I=E+1;for(let N=0;N<=z;N++){const H=N/z*2-1;for(let U=0;U<=E;U++){const q=U/E*2-1,$=R(q,H,O),X=Math.max(-1,q-.015),ee=Math.min(1,q+.015),V=Math.max(-1,H-.015),ae=Math.min(1,H+.015),te=R(X,H,O),me=R(ee,H,O),le=R(q,V,O),he=R(q,ae,O),Ce=me[0]-te[0],we=me[1]-te[1],_e=me[2]-te[2],Pe=he[0]-le[0],Ae=he[1]-le[1],Xe=he[2]-le[2];let Oe=Ae*_e-Xe*we,qe=Xe*Ce-Pe*_e,Le=Pe*we-Ae*Ce;O||(Oe=-Oe,qe=-qe,Le=-Le);const Je=Math.hypot(Oe,qe,Le);Je<1e-6?(Oe=0,qe=O?1:-1,Le=0):(Oe/=Je,qe/=Je,Le/=Je),x.push($[0],$[1],$[2]),w.push(Oe,qe,Le),S.push($[0],$[2]),M.push(O?l:h)}}for(let N=0;N<z;N++)for(let H=0;H<E;H++){const U=Z+N*I+H,q=U+1,$=U+I,X=$+1;O?A.push(U,$,q,q,$,X):A.push(U,q,$,q,X,$)}};L(!0),L(!1);const G=[...Array.from({length:E},(O,Z)=>[Z/E*2-1,1,(Z+1)/E*2-1,1]),...Array.from({length:z},(O,Z)=>[1,1-Z/z*2,1,1-(Z+1)/z*2]),...Array.from({length:E},(O,Z)=>[1-Z/E*2,-1,1-(Z+1)/E*2,-1]),...Array.from({length:z},(O,Z)=>[-1,-1+Z/z*2,-1,-1+(Z+1)/z*2])];for(const[O,Z,I,N]of G){const H=R(O,Z,!0),U=R(I,N,!0),q=R(O,Z,!1),$=R(I,N,!1);Ve(x,w,S,M,A,q,$,U,H,c)}g.push(Io(x,w,S,M,A));const W=Math.max(6,Math.round(p/14));for(let O=0;O<=W;O++){const Z=-.92+O/W*1.84;for(const I of[-1,1]){const N=R(Z*(D/k),I*.04,!0),H=R(Z*.96,I*.52,!0),U=R(Z,I*.98,!0),q=oe({wBot:1.4,dBot:Math.hypot(H[0]-N[0],H[2]-N[2])+2,wTop:1,dTop:Math.hypot(H[0]-N[0],H[2]-N[2])+2,height:1.6,bevel:.3,zoneFace:c,zoneBevel:d}),$=Math.atan2(N[1]-H[1],Math.abs(H[2]-N[2]));q.rotateX(I*$),q.translate((N[0]+H[0])*.5,(N[1]+H[1])*.5-.3,(N[2]+H[2])*.5),g.push(q);const X=oe({wBot:1.4,dBot:Math.hypot(U[0]-H[0],U[2]-H[2])+2,wTop:1,dTop:Math.hypot(U[0]-H[0],U[2]-H[2])+2,height:1.6,bevel:.3,zoneFace:c,zoneBevel:d}),ee=Math.atan2(H[1]-U[1],Math.abs(U[2]-H[2]));X.rotateX(I*ee),X.translate((H[0]+U[0])*.5,(H[1]+U[1])*.5-.3,(H[2]+U[2])*.5),g.push(X)}}if(C){const O=oe({wBot:D*2.08,dBot:4.8,wTop:D*2.02,dTop:3.2,height:4.2,bevel:1,tiers:2,setbackRatio:.85,zoneFace:c,zoneBevel:d});if(O.translate(0,b+y-.5,0),g.push(O),u)for(const Z of[-1,1]){const I=oe({wBot:5.5,dBot:5.2,wTop:2.2,dTop:2.8,height:y*.28,bevel:1,tiers:3,setbackRatio:.82,zoneFace:c,zoneBevel:d});I.rotateZ(Z*-.28),I.translate(Z*(D+1.5),b+y+1.5,0),g.push(I)}}for(const O of[-1,1])for(const Z of[-1,1]){const I=R(O*(D/k),0,!0),N=R(O,Z,!0),H=N[0]-I[0],U=N[1]-I[1],q=N[2]-I[2],$=Math.hypot(H,U,q),X=oe({wBot:3.6,dBot:$,wTop:2.2,dTop:$*.96,height:3.2,bevel:.8,zoneFace:c,zoneBevel:d}),ee=Math.atan2(H,q),V=Math.atan2(-U,Math.hypot(H,q));if(X.rotateX(V),X.rotateY(ee),X.translate((I[0]+N[0])*.5,(I[1]+N[1])*.5-.5,(I[2]+N[2])*.5),g.push(X),u){const ae=oe({wBot:3.2,dBot:3.2,wTop:1.2,dTop:1.2,height:4.5,bevel:.6,tiers:2,zoneFace:c,zoneBevel:d});ae.translate(N[0]*.96,N[1]+.5,N[2]*.96),g.push(ae)}}if(r>0){const O=p*.5,Z=v*.5,I=Math.max(4,Math.round(r)),N=Math.max(3,Math.round(r*(v/Math.max(1,p)))),H=(U,q,$)=>{const X=oe({wBot:3.2,dBot:3.2,wTop:6.4,dTop:6.8,height:5.2,bevel:.7,tiers:3,setbackRatio:1.18,zoneFace:d,zoneBevel:h});X.rotateY($),X.translate(U,b-5.2,q),g.push(X)};for(let U=0;U<I;U++){const q=((U+.5)/I-.5)*(p*.88);H(q,Z-1.5,0),H(q,-Z+1.5,Math.PI)}for(let U=0;U<N;U++){const q=((U+.5)/N-.5)*(v*.84);H(O-1.5,q,Math.PI*.5),H(-O+1.5,q,-Math.PI*.5)}}return g};return n?(m.push(...f(s*1.16,e*1.18,t*.58,o*.95,i,!1,!0,0)),m.push(...f(s*.84,e*.82,t,o*.9,i,!0,!0,t*.42))):m.push(...f(s,e,t,o,i,!0,!0,0)),se(m)}function pn({width:s=300,depth:e=300,height:t=36,taludFrac:o=.44,taludSlope:a=14,tableroRecess:i=4.5,corniceOut:n=3.6,bevel:r=4,pilasterCount:u=12,capTop:l=!0,zoneTalud:c=0,zoneTablero:d=3,zoneFrame:h=6,zoneCornice:m=1}={}){const f=[],p=s*.5,v=e*.5,y=t*o,T=Math.max(1.5,t*.075),_=Math.max(2.2,t*.1),C=y+T,P=t-_,b=[{dr:-p*.4,dy:0,zone:c},{dr:a,dy:0,zone:c},{dr:0,dy:y,zone:m},{dr:n*.75,dy:y,zone:h},{dr:n*.75,dy:C,zone:h},{dr:-i,dy:C,zone:d},{dr:-i,dy:P,zone:h},{dr:n,dy:P,zone:h},{dr:n,dy:t-1,zone:h},{dr:n-1.2,dy:t,zone:c},{dr:-p*.4,dy:t,zone:c}];if(f.push(Cu(b,p,v,r)),l){const M=oe({wBot:s+n*1.4,dBot:e+n*1.4,wTop:s+n*1.3,dTop:e+n*1.3,height:2,bevel:r,tiers:1,zoneFace:c,zoneBevel:h});M.translate(0,t-2,0),f.push(M)}const g=Math.max(2,P-C),x=Math.max(2,Math.round(u)),w=Math.max(2,Math.round(u*(e/Math.max(1,s)))),S=Math.min(8,(s-r*2)/(x*2.4));for(let M=0;M<x;M++){const A=((M+.5)/x-.5)*(s-r*2.5);for(const k of[-1,1]){const F=oe({wBot:S,dBot:i+1.2,wTop:S*.9,dTop:i+1,height:g,bevel:S*.22,tiers:1,zoneFace:h,zoneBevel:m});F.translate(A,C,k*(v-i*.45)),f.push(F)}}for(let M=0;M<w;M++){const A=((M+.5)/w-.5)*(e-r*2.5);for(const k of[-1,1]){const F=oe({wBot:i+1.2,dBot:S,wTop:i+1,dTop:S*.9,height:g,bevel:S*.22,tiers:1,zoneFace:h,zoneBevel:m});F.translate(k*(p-i*.45),C,A),f.push(F)}}return se(f)}function Vi({baseWidth:s=520,height:e=340,steppedBaseH:t=44,steppedTiers:o=3,cleftWidth:a=34,capGap:i=18,capHeight:n=52,skirtDrop:r=-48,includeCap:u=!0,zoneFace:l=0,zoneRib:c=1,zoneCleft:d=3,zoneCap:h=6}={}){const m=[],f=oe({wBot:s*1.1,dBot:s*1.1,wTop:s*.96,dTop:s*.96,height:t-r,bevel:s*.04,tiers:Math.max(1,Math.min(4,o)),setbackRatio:.94,zoneFace:l,zoneBevel:h});f.translate(0,r,0),m.push(f);const p=e-n-i,v=Math.max(20,p-t*.7),y=s*(n/Math.max(1,e))*1.15,T=oe({wBot:s*.44,dBot:s*.44,wTop:y*.72,dTop:y*.72,height:v,bevel:12,tiers:3,setbackRatio:.88,zoneFace:d,zoneBevel:c});T.translate(0,t*.7,0),m.push(T);const _=a*.5,C=[],P=[],b=[],g=[],x=[],w=t*.72,S=p;for(const E of[-1,1])for(const z of[-1,1]){const R=E*_,L=E*(s*.47),G=z*_,W=z*(s*.47),O=E*(_*.35),Z=E*(y*.52),I=z*(_*.35),N=z*(y*.52),H=Math.min(R,L),U=Math.max(R,L),q=Math.min(G,W),$=Math.max(G,W),X=Math.min(O,Z),ee=Math.max(O,Z),V=Math.min(I,N),ae=Math.max(I,N),te=[H,w,q],me=[U,w,q],le=[U,w,$],he=[H,w,$],Ce=[X,S,V],we=[ee,S,V],_e=[ee,S,ae],Pe=[X,S,ae],Ae=E>0?l:d,Xe=E<0?l:d,Oe=z>0?l:d,qe=z<0?l:d;Ve(C,P,b,g,x,he,le,_e,Pe,Oe),Ve(C,P,b,g,x,me,te,Ce,we,qe),Ve(C,P,b,g,x,le,me,we,_e,Ae),Ve(C,P,b,g,x,te,he,Pe,Ce,Xe),Ve(C,P,b,g,x,Pe,_e,we,Ce,h)}m.push(Io(C,P,b,g,x));const M=s*.46,A=y*.5,k=Math.hypot((M-A)*1.414,S-w),F=Math.atan2((M-A)*1.414,S-w);for(let E=0;E<4;E++){const z=E/4*Math.PI*2+Math.PI*.25,R=oe({wBot:s*.045,dBot:s*.055,wTop:s*.022,dTop:s*.028,height:k,bevel:s*.009,tiers:2,setbackRatio:.9,zoneFace:c,zoneBevel:h});R.translate(0,-k*.5,0),R.rotateZ(F);const L=(M+A)*.5*1.38,G=(w+S)*.5;R.translate(L,G,0),R.rotateY(z),m.push(R)}const D=oe({wBot:y*1.18,dBot:y*1.18,wTop:y*1.04,dTop:y*1.04,height:12,bevel:y*.1,tiers:1,zoneFace:c,zoneBevel:h});if(D.translate(0,S-4,0),m.push(D),u){const E=[],z=[],R=[],L=[],G=[],W=y*.54,O=S+i,Z=e,I=[-W,O,-W],N=[W,O,-W],H=[W,O,W],U=[-W,O,W],q=[0,Z,0];za(E,z,R,L,G,U,H,q,h),za(E,z,R,L,G,H,N,q,h),za(E,z,R,L,G,N,I,q,h),za(E,z,R,L,G,I,U,q,h),Ve(E,z,R,L,G,N,I,U,H,c),m.push(Io(E,z,R,L,G))}return se(m)}function Us({width:s=120,depth:e=48,colHeight:t=52,colCount:o=8,colRows:a=2,colRadius:i=3.2,pedimentHeight:n=22,entablatureHeight:r=14,stepsHeight:u=8,flutingCount:l=16,zoneMain:c=0,zoneTrim:d=6,zoneRecess:h=3}={}){const m=[],f=oe({wBot:s+10,dBot:e+10,wTop:s+2,dTop:e+2,height:u,bevel:1.5,tiers:3,setbackRatio:.96,zoneFace:c,zoneBevel:d});m.push(f);const p=Math.max(2,Math.round(o)),v=Math.max(1,Math.min(3,Math.round(a))),y=s-i*3.2,T=v>1?e-i*3.5:0,_=nt({height:t,rTop:i*.84,rShaft:i,rBaseFlare:i*.42,flareHeight:t*.1,topFlare:i*.45,topFlareHeight:t*.1,radialSegs:24,heightSegs:14,flutingCount:l,flutingDepth:i*.11,capTop:!0,capBottom:!0,zoneVal:c}),C=oe({wBot:i*2.1,dBot:i*2.1,wTop:i*2.7,dTop:i*2.7,height:i*1.1,bevel:i*.35,tiers:2,setbackRatio:1.12,zoneFace:d,zoneBevel:c});for(let ee=0;ee<v;ee++){const V=v===1?0:(ee/(v-1)-.5)*T;for(let ae=0;ae<p;ae++){if(ee>0&&ee<v-1&&ae>0&&ae<p-1)continue;const te=(ae/(p-1)-.5)*y,me=_.clone();me.translate(te,u,V),m.push(me);const le=C.clone();le.translate(te,u+t-i*.3,V),m.push(le)}}_.dispose(),C.dispose();const P=u+t+i*.7,b=oe({wBot:s+2,dBot:e+2,wTop:s+7,dTop:e+7,height:r,bevel:1.6,tiers:3,setbackRatio:1.03,zoneFace:c,zoneBevel:d});b.translate(0,P,0),m.push(b);const g=Math.max(4,p*2-1);for(let ee=0;ee<g;ee++){const V=((ee+.5)/g-.5)*(s-6),ae=oe({wBot:2.4,dBot:2,wTop:2.4,dTop:2,height:r*.42,bevel:.4,zoneFace:d,zoneBevel:h});ae.translate(V,P+r*.32,e*.5+1.8),m.push(ae)}const x=P+r,w=s*.5+3.5,S=e*.5+3.5,M=[],A=[],k=[],F=[],D=[],E=[-w,x,S],z=[w,x,S],R=[0,x+n,S],L=[-w,x,-S],G=[w,x,-S],W=[0,x+n,-S];za(M,A,k,F,D,E,z,R,h),za(M,A,k,F,D,G,L,W,h),Ve(M,A,k,F,D,E,R,W,L,c),Ve(M,A,k,F,D,R,z,G,W,c),Ve(M,A,k,F,D,L,G,z,E,c);const O=2.6,Z=2.4,I=[-w-Z,x-.4,S+Z],N=[w+Z,x-.4,S+Z],H=[0,x+n+O,S+Z],U=[-w-Z,x-.4,-S-Z],q=[w+Z,x-.4,-S-Z],$=[0,x+n+O,-S-Z];Ve(M,A,k,F,D,I,H,$,U,d),Ve(M,A,k,F,D,H,N,q,$,d),Ve(M,A,k,F,D,E,R,H,I,d),Ve(M,A,k,F,D,R,z,N,H,d),m.push(Io(M,A,k,F,D));const X=[[0,x+n+O,S*.9,6.5,9],[-w*.95,x+.5,S*.92,4.5,6.5],[w*.95,x+.5,S*.92,4.5,6.5]];for(const[ee,V,ae,te,me]of X){const le=oe({wBot:te,dBot:te,wTop:te*.35,dTop:te*.35,height:me,bevel:te*.18,tiers:2,zoneFace:d,zoneBevel:c});le.translate(ee,V,ae),m.push(le)}return se(m)}function Hr({radius:s=210,height:e=190,thickness:t=18,oculusRadius:o=34,ribCount:a=24,cofferRings:i=5,cofferCols:n=24,steppedRings:r=4,radialSegs:u=64,latSegs:l=20,zoneOuter:c=0,zoneRib:d=6,zoneCoffer:h=3,zoneOculus:m=6}={}){const f=[],p=Math.max(16,Math.round(u)),v=Math.max(8,Math.round(l)),y=Math.max(o+8,s-t),T=Math.max(20,e-t*.65),_=Math.min(.85,o/Math.max(1,s)),C=Math.asin(_),P=Math.PI*.5;{const w=[],S=[],M=[],A=[],k=[];for(let D=0;D<=v;D++){const E=D/v,z=P-E*(P-C),R=Math.sin(z)*s,L=Math.cos(z)*e,G=E<.38?Math.floor((.38-E)*r/.38)*(t*.22):0,W=R+G,O=Math.sin(z)/Math.max(1,s),Z=Math.cos(z)/Math.max(1,e),I=Math.hypot(O,Z)||1;for(let N=0;N<=p;N++){const H=N/p*Math.PI*2,U=Math.cos(H),q=Math.sin(H);w.push(U*W,L,q*W),S.push(U*O/I,Z/I,q*O/I),M.push(H*s,E*e),A.push(E<.38?d:c)}}const F=p+1;for(let D=0;D<v;D++)for(let E=0;E<p;E++){const z=D*F+E,R=z+1,L=z+F,G=L+1;k.push(z,L,R,R,L,G)}f.push(Io(w,S,M,A,k))}{const w=[],S=[],M=[],A=[],k=[],F=Math.max(8,Math.round(n)),D=Math.max(2,Math.round(i)),E=C+.08,z=P-.05,R=(L,G,W=0)=>{const O=Math.sin(L)*(y+W),Z=Math.cos(L)*(T+W*.5);return[Math.cos(G)*O,Z,Math.sin(G)*O]};for(let L=0;L<D;L++){const G=L/D,W=(L+1)/D,O=z-G*(z-E),Z=z-W*(z-E),I=(O-Z)*.16;for(let N=0;N<F;N++){const H=N/F*Math.PI*2,U=(N+1)/F*Math.PI*2,q=(U-H)*.14,$=R(O,H,0),X=R(O,U,0),ee=R(Z,U,0),V=R(Z,H,0),ae=Math.min(t*.42,6.5),te=R(O-I,H+q,ae),me=R(O-I,U-q,ae),le=R(Z+I,U-q,ae),he=R(Z+I,H+q,ae);Ve(w,S,M,A,k,$,te,me,X,d),Ve(w,S,M,A,k,X,me,le,ee,d),Ve(w,S,M,A,k,ee,le,he,V,d),Ve(w,S,M,A,k,V,he,te,$,d),Ve(w,S,M,A,k,te,he,le,me,h)}}for(let L=0;L<F;L++){const G=L/F*Math.PI*2,W=(L+1)/F*Math.PI*2,O=R(E,G,0),Z=R(E,W,0),I=R(C,W,0),N=R(C,G,0);Ve(w,S,M,A,k,O,N,I,Z,d)}f.push(Io(w,S,M,A,k))}const b=Math.max(4,Math.round(a));for(let w=0;w<b;w++){const S=w/b*Math.PI*2,M=8,A=[],k=[],F=[],D=[],E=[],z=Math.max(2.2,s*2*Math.PI/(b*5.2)),R=Math.max(3.5,t*.34);for(let L=0;L<M;L++){const G=P-L/M*(P-C),W=P-(L+1)/M*(P-C),O=Math.sin(G)*(s-1.5),Z=Math.cos(G)*e,I=O+R,N=Math.sin(W)*(s-1.5),H=Math.cos(W)*e,U=N+R,q=Math.cos(S),$=Math.sin(S),X=-$*z,ee=q*z,V=[q*O-X,Z,$*O-ee],ae=[q*O+X,Z,$*O+ee],te=[q*N-X,H,$*N-ee],me=[q*N+X,H,$*N+ee],le=[q*I-X*.72,Z+1.2,$*I-ee*.72],he=[q*I+X*.72,Z+1.2,$*I+ee*.72],Ce=[q*U-X*.72,H+1.2,$*U-ee*.72],we=[q*U+X*.72,H+1.2,$*U+ee*.72];Ve(A,k,F,D,E,le,he,we,Ce,d),Ve(A,k,F,D,E,V,le,Ce,te,d),Ve(A,k,F,D,E,he,ae,me,we,d)}f.push(Io(A,k,F,D,E))}const g=Math.cos(C)*e,x=nt({height:t*.85,rTop:o+7,rShaft:o+9,rBaseFlare:2,flareHeight:4,radialSegs:48,heightSegs:4,capTop:!1,capBottom:!1,zoneVal:m});x.translate(0,g-t*.45,0),f.push(x);{const w=[],S=[],M=[],A=[],k=[],F=Math.sin(C)*y,D=Math.sin(C)*s,E=Math.cos(C)*e,z=Math.cos(C)*T;for(let R=0;R<p;R++){const L=R/p*Math.PI*2,G=(R+1)/p*Math.PI*2,W=[Math.cos(L)*F,z,Math.sin(L)*F],O=[Math.cos(G)*F,z,Math.sin(G)*F],Z=[Math.cos(G)*D,E,Math.sin(G)*D],I=[Math.cos(L)*D,E,Math.sin(L)*D];Ve(w,S,M,A,k,W,I,Z,O,m)}f.push(Io(w,S,M,A,k))}return se(f)}function Lo({width:s=64,runLength:e=180,height:t=90,flightCount:o=3,stepsPerFlight:a=14,landingDepth:i=14,balustradeWidth:n=2.6,balustradeHeight:r=1.15,skirtDrop:u=0,zoneTread:l=0,zoneRiser:c=1,zoneBalustrade:d=6}={}){const h=[],m=Math.max(1,Math.round(o)),f=Math.max(2,Math.round(a)),p=Math.max(0,m-1),v=p*i,T=Math.max(10,e-v)/m,_=t/m,C=T/f,P=_/f,g=Math.max(4,s-n*2)*.5,x=[],w=[],S=[],M=[],A=[];let k=0,F=0;for(let D=0;D<m;D++){const E=k,z=F;for(let G=0;G<f;G++){const W=k,O=k+P,Z=F,I=F-C;Ve(x,w,S,M,A,[-g,W,Z],[g,W,Z],[g,O,Z],[-g,O,Z],c),Ve(x,w,S,M,A,[-g,O,Z],[g,O,Z],[g,O,I],[-g,O,I],l),k=O,F=I}const R=k,L=F;Ve(x,w,S,M,A,[g,u,z],[g,u,L],[g,R,L],[g,E,z],c),Ve(x,w,S,M,A,[-g,u,L],[-g,u,z],[-g,E,z],[-g,R,L],c);for(const G of[-1,1]){const W=G*(g+n*.5),O=W-G*(n*.5),Z=W+G*(n*.5),I=Math.min(O,Z),N=Math.max(O,Z),H=[I,E+r,z],U=[N,E+r,z],q=[I,R+r,L],$=[N,R+r,L];Ve(x,w,S,M,A,H,U,$,q,d),Ve(x,w,S,M,A,[N,u,z],[N,u,L],$,U,d),Ve(x,w,S,M,A,[I,u,L],[I,u,z],H,q,d),Ve(x,w,S,M,A,[I,u,z],[N,u,z],U,H,d)}if(D<p){const G=F,W=F-i;Ve(x,w,S,M,A,[-g,k,G],[g,k,G],[g,k,W],[-g,k,W],l),Ve(x,w,S,M,A,[g,u,G],[g,u,W],[g,k,W],[g,k,G],c),Ve(x,w,S,M,A,[-g,u,W],[-g,u,G],[-g,k,G],[-g,k,W],c);for(const O of[-1,1]){const Z=O*(g+n*.5),I=oe({wBot:n,dBot:i,wTop:n*.9,dTop:i,height:k+r-u,bevel:.25,zoneFace:d,zoneBevel:c});I.translate(Z,u,(G+W)*.5),h.push(I);const N=oe({wBot:n*1.45,dBot:n*1.45,wTop:n*1.15,dTop:n*1.15,height:r*1.85,bevel:.35,tiers:2,zoneFace:d,zoneBevel:c});N.translate(Z,k,G-i*.5),h.push(N)}F=W}}for(const D of[-1,1]){const E=D*(g+n*.5),z=oe({wBot:n*1.5,dBot:n*1.5,wTop:n*1.15,dTop:n*1.15,height:r*1.9,bevel:.35,tiers:2,zoneFace:d,zoneBevel:c});z.translate(E,0,0),h.push(z);const R=oe({wBot:n*1.5,dBot:n*1.5,wTop:n*1.15,dTop:n*1.15,height:r*1.9,bevel:.35,tiers:2,zoneFace:d,zoneBevel:c});R.translate(E,k,F),h.push(R)}return Ve(x,w,S,M,A,[g,u,F],[-g,u,F],[-g,k,F],[g,k,F],c),h.unshift(Io(x,w,S,M,A)),se(h)}const aa=new We,sa=new $e,Hs=new oo,na=new B,ia=new B,Zi=new B(0,1,0);function Qn(s){if(typeof s=="function")return s;let e=2463534242;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Vr(s,e,t,o,a){for(let n=0;n<e.length;n+=3){const r=e[n],u=e[n+1],l=e[n+2],c=Math.hypot(r,u,l);!Number.isFinite(c)||c<1e-6?(e[n]=0,e[n+1]=1,e[n+2]=0):(e[n]=r/c,e[n+1]=u/c,e[n+2]=l/c)}const i=new it;return i.setAttribute("position",new Ue(s,3)),i.setAttribute("normal",new Ue(e,3)),i.setAttribute("uv",new Ue(t,2)),i.setAttribute("aZone",new Ue(o,1)),a&&a.length>0&&i.setIndex(a),i.computeBoundingSphere(),i}function fn(s,e,t,o,a,i,n,r,u,l=0){const c=n[0]-i[0],d=n[1]-i[1],h=n[2]-i[2],m=r[0]-i[0],f=r[1]-i[1],p=r[2]-i[2];let v=d*p-h*f,y=h*m-c*p,T=c*f-d*m;const _=Math.hypot(v,y,T)||1;v/=_,y/=_,T/=_;const C=Math.hypot(c,d,h),P=Math.hypot(u[0]-i[0],u[1]-i[1],u[2]-i[2]),b=s.length/3;s.push(i[0],i[1],i[2],n[0],n[1],n[2],r[0],r[1],r[2],u[0],u[1],u[2]);for(let g=0;g<4;g++)e.push(v,y,T),o.push(l);t.push(0,0,C,0,C,P,0,P),a.push(b,b+1,b+2,b,b+2,b+3)}const Tu=`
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
`,Pu=`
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
`;function Ra(s,e,t,o,a,i=!1){const n=new Ee({vertexShader:Tu,fragmentShader:Pu,side:i?ze:la,uniforms:{uTime:{value:0},uMode:{value:e},uSunDir:{value:new B(.3,.7,-.6).normalize()},uSunColor:{value:new J(1.05,1,.94)},uSkyColor:{value:new J(.28,.42,.62)},uGroundColor:{value:new J(.14,.16,.18)},uPrimaryTint:{value:new J(t)},uSecondaryTint:{value:new J(o)},uGlowTint:{value:new J(a)}}});return s._trackMat(n)}function Au(s=12,e=1.15){const t=[],o=Math.max(2,Math.round(s/3)+1),a=oe({wBot:s,dBot:.36,wTop:s,dTop:.3,height:.18,bevel:.05,zoneFace:6,zoneBevel:1});a.translate(0,e-.18,0),t.push(a);const i=oe({wBot:s,dBot:.42,wTop:s,dTop:.36,height:.22,bevel:.05,zoneFace:0,zoneBevel:1});t.push(i);for(let n=0;n<o;n++){const r=(n/(o-1)-.5)*(s-.5),u=n===0||n===o-1,l=oe({wBot:u?.52:.26,dBot:u?.52:.26,wTop:u?.44:.22,dTop:u?.44:.22,height:u?e*1.16:e-.16,bevel:.06,zoneFace:u?6:1,zoneBevel:0});l.translate(r,.15,0),t.push(l)}return se(t)}function ku(s="eastern"){const e=[],t=oe({wBot:5.6,dBot:3.4,wTop:4.8,dTop:2.8,height:.65,bevel:.2,tiers:2,zoneFace:0,zoneBevel:6});e.push(t);for(const a of[-1,1]){const i=oe({wBot:.9,dBot:1.4,wTop:.82,dTop:1.3,height:3.9,bevel:.14,zoneFace:1,zoneBevel:6});i.translate(a*1.65,.6,0),e.push(i)}const o=oe({wBot:2.5,dBot:.8,wTop:2.5,dTop:.8,height:3.7,bevel:.1,zoneFace:3,zoneBevel:2});if(o.translate(0,.6,0),e.push(o),s==="eastern"||s==="khmer"||s==="indian"){const a=ss({width:5.4,depth:2.8,height:1.6,overhang:.8,roofThick:.35,dougongCount:3,ridgeOrnament:!0,zoneRoof:6,zoneRidge:6,zoneBracket:1});a.translate(0,4.4,0),e.push(a)}else{const a=oe({wBot:5.4,dBot:2.2,wTop:s==="gothic"?2.4:5.8,dTop:2.4,height:s==="gothic"?2.2:1.1,bevel:.25,tiers:2,zoneFace:6,zoneBevel:1});a.translate(0,4.4,0),e.push(a)}return se(e)}function zu(s="eastern"){const e=[],t=oe({wBot:1.3,dBot:1.3,wTop:.72,dTop:.72,height:.8,bevel:.16,tiers:2,zoneFace:0,zoneBevel:6});e.push(t);const o=nt({height:2.2,rTop:.22,rShaft:.24,rBaseFlare:.12,flareHeight:.4,radialSegs:10,heightSegs:4,zoneVal:1});o.translate(0,.8,0),e.push(o);const a=oe({wBot:.9,dBot:.9,wTop:1.05,dTop:1.05,height:.85,bevel:.18,zoneFace:3,zoneBevel:6});a.translate(0,2.9,0),e.push(a);const i=oe({wBot:s==="eastern"?1.7:1.3,dBot:s==="eastern"?1.7:1.3,wTop:.25,dTop:.25,height:.75,bevel:.18,tiers:2,zoneFace:6,zoneBevel:1});return i.translate(0,3.7,0),e.push(i),se(e)}function Ru(s="eastern"){const e=[];if(s==="eastern"||s==="khmer"||s==="indian"){const t=oe({wBot:12.5,dBot:12.5,wTop:11,dTop:11,height:1.6,bevel:1.8,tiers:2,zoneFace:0,zoneBevel:6});e.push(t);for(const a of[-1,1])for(const i of[-1,1]){const n=nt({height:6.2,rTop:.42,rShaft:.46,rBaseFlare:.18,flareHeight:.6,radialSegs:12,heightSegs:4,zoneVal:4});n.translate(a*3.6,1.5,i*3.6),e.push(n)}const o=ss({width:11.5,depth:11.5,height:4.8,overhang:2.2,roofThick:.45,doubleEave:s==="eastern",dougongCount:4,ridgeOrnament:!0,zoneRoof:6,zoneRidge:6,zoneBracket:1});o.translate(0,7.6,0),e.push(o)}else if(s==="western"||s==="petra"){const t=Us({width:12,depth:10,colHeight:6.2,colCount:4,colRows:2,colRadius:.42,pedimentHeight:2.6,entablatureHeight:1.6,stepsHeight:1.2,flutingCount:10,zoneMain:0,zoneTrim:6,zoneRecess:3});e.push(t)}else if(s==="gothic"){const t=oe({wBot:8.5,dBot:11.5,wTop:8.2,dTop:11.2,height:6.8,bevel:.5,zoneFace:0,zoneBevel:3});e.push(t);const o=oe({wBot:9.2,dBot:12.2,wTop:.8,dTop:9.5,height:6.2,bevel:.4,zoneFace:1,zoneBevel:6});o.translate(0,6.7,0),e.push(o)}else{const t=oe({wBot:12,dBot:12,wTop:9.8,dTop:9.8,height:2.2,bevel:1.2,tiers:2,zoneFace:0,zoneBevel:6});e.push(t);for(const a of[-1,1])for(const i of[-1,1]){const n=oe({wBot:1.8,dBot:1.8,wTop:1.5,dTop:1.5,height:5.5,bevel:.25,zoneFace:0,zoneBevel:1});n.translate(a*3.4,2.1,i*3.4),e.push(n)}const o=oe({wBot:10.6,dBot:10.6,wTop:4.5,dTop:4.5,height:3.8,bevel:1.8,tiers:2,zoneFace:6,zoneBevel:5});o.translate(0,7.5,0),e.push(o)}return se(e)}function Bu(s="eastern"){const e=[],t=oe({wBot:2.8,dBot:2.8,wTop:2.2,dTop:2.2,height:1.8,bevel:.35,tiers:2,zoneFace:0,zoneBevel:6});if(e.push(t),s==="egyptian"||s==="aztec"||s==="babylon"){const o=oe({wBot:1.6,dBot:1.1,wTop:.5,dTop:.4,height:4.8,bevel:.2,tiers:2,zoneFace:1,zoneBevel:6});o.translate(0,1.8,0),e.push(o)}else{const o=nt({height:3.4,rTop:.55,rShaft:.72,rBaseFlare:.35,flareHeight:.8,radialSegs:12,heightSegs:6,zoneVal:6});o.translate(0,1.8,0),e.push(o);const a=oe({wBot:.85,dBot:.85,wTop:.45,dTop:.45,height:1.1,bevel:.22,zoneFace:6,zoneBevel:1});a.translate(0,5.1,0),e.push(a)}return se(e)}function Eu(){const s=[],e=oe({wBot:1.8,dBot:1.8,wTop:1.1,dTop:1.1,height:1.6,bevel:.25,zoneFace:0,zoneBevel:6});s.push(e);const t=nt({height:16.4,rTop:.14,rShaft:.22,rBaseFlare:.18,flareHeight:1.5,radialSegs:10,heightSegs:6,zoneVal:6});return t.translate(0,1.6,0),s.push(t),se(s)}function Du(){const s=[],e=oe({wBot:1.5,dBot:4.8,wTop:2.1,dTop:6.2,height:.95,bevel:.65,zoneFace:4,zoneBevel:6});s.push(e);const t=oe({wBot:1.2,dBot:2.2,wTop:.9,dTop:1.8,height:.85,bevel:.22,zoneFace:6,zoneBevel:1});return t.translate(0,.9,-.3),s.push(t),se(s)}function Fu(s="eastern"){const e=[],t=s==="western"||s==="persian"||s==="gothic"||s==="petra",o=s==="egyptian"||s==="babylon",a=nt({height:o?8.2:t?3.2:4.6,rTop:o?.28:.32,rShaft:.42,rBaseFlare:.3,flareHeight:1.2,radialSegs:8,heightSegs:4,zoneVal:0});if(e.push(a),t)for(let i=0;i<3;i++){const n=nt({height:4.2-i*.6,rTop:.25+(2-i)*.35,rShaft:1.5-i*.32,rBaseFlare:.2,flareHeight:.5,radialSegs:10,heightSegs:4,zoneVal:1});n.translate(0,2.4+i*2.5,0),e.push(n)}else if(o)for(let i=0;i<6;i++){const n=i/6*Math.PI*2,r=oe({wBot:.85,dBot:3.4,wTop:.2,dTop:2.8,height:.32,bevel:.1,zoneFace:1,zoneBevel:1});r.rotateX(.32),r.translate(0,8,1.5),r.rotateY(n),e.push(r)}else{const i=[[0,4.2,3.2,2.6],[-1,6.2,2.4,2.1],[.9,6.8,2.2,1.9],[0,8.2,2.1,1.8]];for(const[n,r,u,l]of i){const c=oe({wBot:u*1.4,dBot:u*1.4,wTop:u*.75,dTop:u*.75,height:l,bevel:u*.42,zoneFace:1,zoneBevel:1});c.translate(n,r,0),e.push(c)}}return se(e)}function Nu(){const s=[],e=[],t=[],o=[],a=[];return fn(s,e,t,o,a,[0,.05,.45],[.12,.04,0],[0,.05,-.45],[-.12,.04,0],0),fn(s,e,t,o,a,[-.1,.04,.15],[-.78,.14,-.05],[-.72,.12,-.28],[-.1,.04,-.18],1),fn(s,e,t,o,a,[.1,.04,-.18],[.72,.12,-.28],[.78,.14,-.05],[.1,.04,.15],1),Vr(s,e,t,o,a)}function Iu(){const s=oe({wBot:.55,dBot:.55,wTop:.28,dTop:.28,height:.75,bevel:.14,zoneFace:1,zoneBevel:1});return s.translate(0,3.2,0),s}function Lu(){const s=[],e=[],t=[],o=[],a=[];for(let n=0;n<4;n++){const r=n/4,u=(n+1)/4,l=.2+r*2.8,c=.2+u*2.8,d=13+r*1.2,h=13+u*1.2,m=s.length/3;s.push(l,d,0,c,h,0,c,17.2,0,l,17.4,0);for(let f=0;f<4;f++)e.push(0,0,1),o.push(2);t.push(r,0,u,0,u,1,r,1),a.push(m,m+1,m+2,m,m+2,m+3)}return Vr(s,e,t,o,a)}const Yi={eastern:{leaf:3828552,bark:5059876,bird:16052971,glow:16754744,bannerA:13117472,bannerB:15120448},western:{leaf:3890750,bark:5521972,bird:16184816,glow:16760149,bannerA:2774159,bannerB:14464072},aztec:{leaf:3106874,bark:4929575,bird:15918256,glow:16747562,bannerA:12860452,bannerB:2659966},egyptian:{leaf:5207098,bark:6442294,bird:16117986,glow:16758848,bannerA:13935672,bannerB:1988232},babylon:{leaf:3764802,bark:5652266,bird:16052970,glow:16753720,bannerA:2384560,bannerB:14725692},khmer:{leaf:2974777,bark:4732968,bird:16118502,glow:16755268,bannerA:12088872,bannerB:8004644},indian:{leaf:3501632,bark:5126696,bird:16184298,glow:16755256,bannerA:14243872,bannerB:14856760},petra:{leaf:5006914,bark:5981750,bird:15920354,glow:16752196,bannerA:11028534,bannerB:14198866},persian:{leaf:3564868,bark:5389869,bird:16119538,glow:5825752,bannerA:2001046,bannerB:14726730},gothic:{leaf:3429432,bark:4667436,bird:15395044,glow:16758360,bannerA:8528432,bannerB:3165310}};function vn(s,e,t,o=8){const a=[];if(!s||s.length===0||e<=0)return a;for(let i=0;i<e;i++){const n=s[i%s.length],r=n.y??n.localY??0;if(n.shape==="circle"){const u=Math.max(4,(n.r||40)-o),l=Math.sqrt(t())*u,c=t()*Math.PI*2;a.push({x:(n.cx||0)+Math.cos(c)*l,y:r,z:(n.cz||0)+Math.sin(c)*l,yaw:t()*Math.PI*2})}else if(n.shape==="annulus"){const u=(n.rIn||20)+o*.5,l=Math.max(u+2,(n.rOut||60)-o*.5),c=u+t()*(l-u),d=t()*Math.PI*2;a.push({x:(n.cx||0)+Math.cos(d)*c,y:r,z:(n.cz||0)+Math.sin(d)*c,yaw:-d})}else{const u=Math.max(4,(n.hx||40)-o),l=Math.max(4,(n.hz||40)-o);a.push({x:(n.cx||0)+(t()*2-1)*u,y:r,z:(n.cz||0)+(t()*2-1)*l,yaw:t()*Math.PI*2})}}return a}function po(s,e,t,o,a=0,i=1,n=1,r=1){const u=s.clone();return(i!==1||n!==1||r!==1)&&u.scale(i,n,r),a!==0&&u.rotateY(a),u.translate(e,t,o),u}function ao(s,e,t={},o=null){const a=Qn(o),i=Yi[t.style]?t.style:"eastern",n=Yi[i],r=Number.isFinite(t.radius)?t.radius:320,u=Number.isFinite(t.baseY)?t.baseY:12,l=Array.isArray(t.deckAreas)?t.deckAreas:[],c=t.archMat||Ra(s,3,14209734,10259304,n.glow),d=Array.isArray(t.railingSegments)?t.railingSegments:[],h=Array.isArray(t.humanDoorPositions)?t.humanDoorPositions:[],m=Array.isArray(t.lanternPositions)?t.lanternPositions:l.length>0?vn(l,18,a,6):[],f=Array.isArray(t.pavilionPositions)?t.pavilionPositions:l.length>0?vn(l,4,a,14):[],p=Array.isArray(t.statuePositions)?t.statuePositions:[],v=Array.isArray(t.flagpolePositions)?t.flagpolePositions:[],y=Array.isArray(t.boatPositions)?t.boatPositions:[],T=Number.isFinite(t.treeCount)?t.treeCount:l.length>0?28:0,_=Number.isFinite(t.birdCount)?t.birdCount:24,C=[];if(d.length>0)for(const g of d){let x,w,S,M,A;if(g.ax!==void 0&&g.bx!==void 0){x=(g.ax+g.bx)*.5,S=(g.az+g.bz)*.5,w=g.y??u;const F=g.bx-g.ax,D=g.bz-g.az;M=Math.hypot(F,D),A=-Math.atan2(D,F)}else x=g.x??0,w=g.y??u,S=g.z??0,M=g.length??14,A=g.yaw??0;if(M<1.5)continue;const k=Au(M,1.15);A!==0&&k.rotateY(A),k.translate(x,w,S),C.push(k)}if(h.length>0){const g=ku(i);for(const x of h)C.push(po(g,x.x,x.y??u,x.z,x.yaw??0,x.scale??1,x.scale??1,x.scale??1));g.dispose()}if(m.length>0){const g=zu(i);for(const x of m)C.push(po(g,x.x,x.y??u,x.z,x.yaw??0));g.dispose()}if(p.length>0){const g=Bu(i);for(const x of p){const w=x.scale??.9+a()*.35;C.push(po(g,x.x,x.y??u,x.z,x.yaw??0,w,w,w))}g.dispose()}if(v.length>0){const g=Eu();for(const x of v)C.push(po(g,x.x,x.y??u,x.z,x.yaw??0));g.dispose()}if(y.length>0){const g=Du();for(const x of y)C.push(po(g,x.x,x.y??u,x.z,x.yaw??a()*Math.PI*2));g.dispose()}if(C.length>0&&s._addMesh(s._trackGeo(se(C)),c,e,!0),f.length>0){const g=s._trackGeo(Ru(i)),x=s._addInstanced(g,c,f.length,e,!0);for(let w=0;w<f.length;w++){const S=f[w],M=S.scale??.92+a()*.32;na.set(S.x,S.y??u,S.z),sa.setFromAxisAngle(Zi,S.yaw??0),ia.set(M,M,M),aa.compose(na,sa,ia),x.setMatrixAt(w,aa)}x.instanceMatrix.needsUpdate=!0}const P=Array.isArray(t.treePositions)?t.treePositions:vn(l,T,a,8);if(P.length>0){const g=s._trackGeo(Fu(i)),x=Ra(s,0,n.leaf,n.bark,n.glow,!1),w=s._addInstanced(g,x,P.length,e,!0);for(let S=0;S<P.length;S++){const M=P[S],A=M.scale??.85+a()*.55;na.set(M.x,M.y??u,M.z),sa.setFromAxisAngle(Zi,M.yaw??a()*Math.PI*2),ia.set(A,A,A),aa.compose(na,sa,ia),w.setMatrixAt(S,aa)}w.instanceMatrix.needsUpdate=!0}if(_>0){const g=s._trackGeo(Nu()),x=Ra(s,1,n.bird,15262420,n.glow,!0),w=s._addInstanced(g,x,_,e,!0),S=[];for(let M=0;M<_;M++){const A=r*(.28+a()*.72),k=u+26+a()*145,F=a()>.5?1:-1;S.push({orbitR:A,yBase:k,angle0:a()*Math.PI*2,speed:F*(.045+a()*.055),bobAmp:4+a()*9,bobFreq:.4+a()*.6,scale:.85+a()*.55,dir:F})}s._animables.push(M=>{for(let A=0;A<S.length;A++){const k=S[A],F=k.angle0+M*k.speed,D=Math.cos(F)*k.orbitR,E=Math.sin(F)*k.orbitR,z=k.yBase+Math.sin(M*k.bobFreq+k.angle0)*k.bobAmp,R=k.dir>0?-F:-F+Math.PI;na.set(D,z,E),Hs.set(0,R,k.dir*.22,"YXZ"),sa.setFromEuler(Hs),ia.setScalar(k.scale),aa.compose(na,sa,ia),w.setMatrixAt(A,aa)}w.instanceMatrix.needsUpdate=!0})}const b=[];if(m.length>0){const g=Iu();for(const x of m)b.push(po(g,x.x,x.y??u,x.z,0));g.dispose()}if(v.length>0){const g=Lu();for(const x of v)b.push(po(g,x.x,x.y??u,x.z,x.yaw??a()*Math.PI*2));g.dispose()}if(b.length>0){const g=Ra(s,2,n.bannerA,n.bannerB,n.glow,!0);s._addMesh(s._trackGeo(se(b)),g,e,!0)}}function Gu(){const s=[],e=oe({wBot:16,dBot:16,wTop:15,dTop:15,height:1.4,bevel:4,zoneFace:0,zoneBevel:6});s.push(e);for(const t of[-1,1])for(const o of[-1,1]){const a=oe({wBot:.9,dBot:.9,wTop:.7,dTop:.7,height:1.9,bevel:.2,zoneFace:1,zoneBevel:3});a.translate(t*6,.2,o*6),s.push(a)}return se(s)}function Wu(){const s=[],e=oe({wBot:1.4,dBot:8.4,wTop:1.4,dTop:8.4,height:.16,bevel:.1,zoneFace:1,zoneBevel:1});e.translate(-2.4,1.42,0),s.push(e);const t=oe({wBot:1.4,dBot:8.4,wTop:1.4,dTop:8.4,height:.16,bevel:.1,zoneFace:1,zoneBevel:1});t.translate(2.4,1.42,0),s.push(t);const o=oe({wBot:4.8,dBot:1.5,wTop:4.8,dTop:1.5,height:.16,bevel:.1,zoneFace:1,zoneBevel:1});return o.translate(0,1.42,0),s.push(o),se(s)}function Ou(){const s=[],e=oe({wBot:5.5,dBot:5.5,wTop:4.2,dTop:4.2,height:2.4,bevel:.6,zoneFace:1,zoneBevel:2});s.push(e);const t=_t({length:14.5,width:2.2,depth:2.2,bays:6,chordThick:.28});t.translate(0,2.2,0),s.push(t);const o=_t({length:14,width:1.6,depth:1.8,bays:6,chordThick:.24});o.rotateZ(-Math.PI*.42),o.translate(-2,16.5,0),s.push(o);const a=oe({wBot:2.8,dBot:2.6,wTop:2.5,dTop:2.4,height:2.2,bevel:.35,zoneFace:3,zoneBevel:6});return a.translate(1.2,15.2,0),s.push(a),se(s)}function Uu(){const s=[],e=oe({wBot:6.4,dBot:9.2,wTop:5.8,dTop:8.6,height:3.6,bevel:.85,tiers:2,zoneFace:0,zoneBevel:1});e.translate(0,.8,0),s.push(e);const t=oe({wBot:6.5,dBot:6.2,wTop:6.5,dTop:6.2,height:.9,bevel:.15,zoneFace:3,zoneBevel:6});t.translate(0,2.2,0),s.push(t);const o=nt({height:3.4,rTop:.08,rShaft:.15,rBaseFlare:.25,flareHeight:.5,radialSegs:8,heightSegs:3,zoneVal:6});return o.translate(1.4,4.3,-2),s.push(o),se(s)}function Hu(){const s=[],e=_t({length:11.5,width:1.2,depth:1.2,bays:5,chordThick:.18});s.push(e);const t=oe({wBot:2.2,dBot:1.6,wTop:2.4,dTop:1.8,height:1.4,bevel:.25,zoneFace:1,zoneBevel:6});return t.rotateX(.35),t.translate(0,11.5,.4),s.push(t),se(s)}function Vu(s=1){const e=[],t=oe({wBot:2.6*s,dBot:11.5*s,wTop:1.8*s,dTop:9.2*s,height:2.2*s,bevel:.65*s,zoneFace:0,zoneBevel:1});e.push(t);const o=oe({wBot:9.4*s,dBot:4.2*s,wTop:7.8*s,dTop:2.6*s,height:.45*s,bevel:.22*s,zoneFace:1,zoneBevel:0});o.translate(0,.75*s,-1.2*s),e.push(o);const a=oe({wBot:1.4*s,dBot:2.6*s,wTop:1*s,dTop:1.8*s,height:.85*s,bevel:.25*s,zoneFace:3,zoneBevel:5});a.translate(0,1.9*s,2.8*s),e.push(a);const i=oe({wBot:1.8*s,dBot:1.2*s,wTop:1.6*s,dTop:1*s,height:1.2*s,bevel:.25*s,zoneFace:5,zoneBevel:3});return i.translate(0,.6*s,-6.1*s),e.push(i),se(e)}function Cs(s,e,t,o,a,i,n){const r=[],u=[],l=Gu(),c=Wu(),d=Ou(),h=Uu(),m=Hu();for(const f of a)if(f.kind==="helipad")r.push(po(l,f.x,f.y,f.z,f.yaw??0)),u.push(po(c,f.x,f.y,f.z,f.yaw??0));else if(f.kind==="crane")r.push(po(d,f.x,f.y,f.z,f.yaw??0));else if(f.kind==="module")r.push(po(h,f.x,f.y,f.z,f.yaw??0));else if(f.kind==="spotlight"){r.push(po(m,f.x,f.y,f.z,f.yaw??0));const p=oe({wBot:1.5,dBot:.4,wTop:1.5,dTop:.4,height:.8,bevel:.1,zoneFace:1,zoneBevel:1});p.rotateY(f.yaw??0),p.translate(f.x,f.y+11.8,f.z),u.push(p)}if(l.dispose(),c.dispose(),d.dispose(),h.dispose(),m.dispose(),r.length>0&&s._addMesh(s._trackGeo(se(r)),t,e,!0),u.length>0){const f=Ra(s,2,5825791,16755264,7400703,!0);s._addMesh(s._trackGeo(se(u)),f,e,!0)}Pa(s,e,i,14,o,{baseY:n,ySpread:95,craftScale:1,speedScale:1,glowHex:7137535})}function Zu(s,e,t,o,a=null){const i=Qn(a);if(t==="liminal_pool_viaduct"){const n=[],r=[],u=[],l=[],c=[];for(let d=0;d<20;d++){const h=d/20*Math.PI*2;if(n.push({x:Math.cos(h)*218,y:12,z:Math.sin(h)*218,yaw:-h}),d%5===0&&r.push({x:Math.cos(h)*228,y:12,z:Math.sin(h)*228,yaw:-h,scale:1.05}),d%2===0){const m=(d+.5)/20*Math.PI*2;c.push({ax:Math.cos(h)*211,az:Math.sin(h)*211,bx:Math.cos(m)*211,bz:Math.sin(m)*211,y:12})}}for(let d=0;d<6;d++){const h=d/6*Math.PI*2+.3,m=90+i()*85;l.push({x:Math.cos(h)*m,y:9.4,z:Math.sin(h)*m,yaw:h+1.2})}u.push({x:0,y:12,z:228,yaw:0},{x:-275,y:20,z:18,yaw:0}),ao(s,e,{style:"western",archMat:o,radius:260,baseY:12,lanternPositions:n,pavilionPositions:r,humanDoorPositions:u,boatPositions:l,railingSegments:c,deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:215,rOut:242,y:12}],treeCount:16,birdCount:24},i);return}if(t==="ivory_catenary_spire"){const n=[],r=[],u=[],l=[],c=[];for(let d=0;d<24;d++){const h=d/24*Math.PI*2;n.push({x:Math.cos(h)*465,y:14,z:Math.sin(h)*465,yaw:-h}),d%4===0&&(r.push({x:Math.cos(h)*320,y:14,z:Math.sin(h)*320,yaw:-h,scale:1.15}),l.push({x:Math.cos(h+.12)*440,y:14,z:Math.sin(h+.12)*440,yaw:-h})),d%3===0&&u.push({x:Math.cos(h)*195,y:240,z:Math.sin(h)*195,yaw:-h})}for(let d=0;d<16;d++){const h=d/16*Math.PI*2,m=(d+.45)/16*Math.PI*2;c.push({ax:Math.cos(h)*212,az:Math.sin(h)*212,bx:Math.cos(m)*212,bz:Math.sin(m)*212,y:240})}ao(s,e,{style:"western",archMat:o,radius:420,baseY:14,lanternPositions:n,pavilionPositions:r,statuePositions:u,flagpolePositions:l,railingSegments:c,humanDoorPositions:[{x:0,y:14,z:124,yaw:0},{x:124,y:14,z:0,yaw:Math.PI*.5}],deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:250,rOut:470,y:14}],treeCount:32,birdCount:36},i);return}if(t==="cliff_monolith_sanctuary"){const n=[],r=[],u=[],l=[];for(let c=-8;c<=8;c++){const d=c*48;n.push({x:d,y:8,z:36,yaw:0}),c%4===0&&r.push({x:d,y:8,z:-48,yaw:0,scale:1})}for(let c=-420;c<420;c+=28)u.push({ax:c,az:44,bx:c+22,bz:44,y:8});l.push({x:-55,y:12.1,z:6,yaw:.4},{x:45,y:12.1,z:10,yaw:-.6}),ao(s,e,{style:"western",archMat:o,radius:360,baseY:8,lanternPositions:n,pavilionPositions:r,railingSegments:u,boatPositions:l,statuePositions:[{x:-140,y:8,z:22,yaw:0},{x:140,y:8,z:22,yaw:0}],humanDoorPositions:[{x:0,y:8,z:-65,yaw:0}],deckAreas:[{shape:"box",cx:0,cz:-35,hx:380,hz:40,y:8}],treeCount:22,birdCount:26},i);return}if(t==="ancient_stargate_ruin"){const n=[],r=[],u=[],l=[],c=[];for(let d=0;d<16;d++){const h=d/16*Math.PI*2;n.push({x:Math.cos(h)*136,y:28,z:Math.sin(h)*136,yaw:-h}),d%4===0&&(r.push({x:Math.cos(h)*112,y:28,z:Math.sin(h)*112,yaw:-h}),c.push({x:Math.cos(h+.1)*395,y:118,z:Math.sin(h+.1)*395,yaw:-h})),d%2===0&&u.push({x:Math.cos(h)*388,y:118,z:Math.sin(h)*388,yaw:-h})}for(let d=0;d<8;d++){const h=d/8*Math.PI*2+.25,m=220+d%3*42;l.push({x:Math.cos(h)*m,y:8.4,z:Math.sin(h)*m,yaw:h+Math.PI*.5})}ao(s,e,{style:"khmer",archMat:o,radius:360,baseY:28,lanternPositions:n,pavilionPositions:r,statuePositions:u,flagpolePositions:c,boatPositions:l,humanDoorPositions:[{x:0,y:28,z:132,yaw:0},{x:0,y:28,z:-132,yaw:Math.PI}],deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:65,rOut:132,y:28}],treeCount:28,birdCount:30},i);return}if(t==="planetary_engine_thruster"){const n=[];for(let r=0;r<8;r++){const u=r/8*Math.PI*2,l=Math.cos(u)*445,c=Math.sin(u)*445;n.push({kind:r%2===0?"helipad":"crane",x:l,y:385,z:c,yaw:-u}),n.push({kind:"spotlight",x:Math.cos(u+.08)*420,y:385,z:Math.sin(u+.08)*420,yaw:-u}),r%2===1&&n.push({kind:"module",x:Math.cos(u-.08)*440,y:385,z:Math.sin(u-.08)*440,yaw:-u})}Cs(s,e,o,i,n,560,440);return}if(t==="blame_abyssal_wall"){const n=[{kind:"helipad",x:0,y:10,z:-260,yaw:0},{kind:"helipad",x:0,y:10,z:260,yaw:0},{kind:"helipad",x:0,y:284,z:0,yaw:.4},{kind:"crane",x:-85,y:10,z:-140,yaw:.3},{kind:"crane",x:85,y:10,z:140,yaw:-.5},{kind:"crane",x:-120,y:134,z:-175,yaw:0},{kind:"module",x:-110,y:10,z:40,yaw:.1},{kind:"module",x:110,y:10,z:-40,yaw:-.2},{kind:"module",x:115,y:134,z:175,yaw:0}];for(let r=-440;r<=440;r+=110)n.push({kind:"spotlight",x:-155,y:10,z:r,yaw:Math.PI*.5}),n.push({kind:"spotlight",x:155,y:10,z:r,yaw:-Math.PI*.5});Cs(s,e,o,i,n,420,290);return}if(t==="space_elevator_anchor"){const n=[];for(let r=0;r<6;r++){const u=r/6*Math.PI*2;n.push({kind:"helipad",x:Math.cos(u)*375,y:235,z:Math.sin(u)*375,yaw:-u}),n.push({kind:"crane",x:Math.cos(u+.15)*365,y:235,z:Math.sin(u+.15)*365,yaw:-u}),n.push({kind:"module",x:Math.cos(u-.15)*375,y:235,z:Math.sin(u-.15)*375,yaw:-u}),n.push({kind:"spotlight",x:Math.cos(u)*115,y:34,z:Math.sin(u)*115,yaw:-u})}Cs(s,e,o,i,n,490,360);return}if(t==="crashed_oneill_wreck"){const n=[{kind:"helipad",x:235,y:16,z:360,yaw:.2},{kind:"helipad",x:0,y:220,z:-140,yaw:0},{kind:"crane",x:205,y:16,z:330,yaw:-.7},{kind:"crane",x:265,y:16,z:385,yaw:1.4},{kind:"module",x:205,y:16,z:392,yaw:.4},{kind:"module",x:265,y:16,z:325,yaw:-.4},{kind:"spotlight",x:198,y:16,z:360,yaw:-Math.PI*.5},{kind:"spotlight",x:272,y:16,z:360,yaw:Math.PI*.5},{kind:"spotlight",x:-85,y:220,z:-80,yaw:.3},{kind:"spotlight",x:85,y:220,z:-200,yaw:-.3}];Cs(s,e,o,i,n,440,210)}}function Pa(s,e,t=6700,o=48,a=null,i={}){const n=Qn(a),r=Math.max(1,Math.round(o)),u=i.craftScale??(t>2e3?1.35:1),l=i.baseY??0,c=i.ySpread??(t>2e3?220:85),d=i.radialBand??(t>2e3?Math.max(180,t*.06):Math.max(40,t*.22)),h=i.glowHex??7137535,m=s._trackGeo(Vu(u)),f=Ra(s,3,14476526,5661816,h,!1),p=s._addInstanced(m,f,r,e,!0),v=[];for(let y=0;y<r;y++){const T=n()>.35?1:-1,_=t+(n()*2-1)*d,C=(120+n()*140)*(i.speedScale??1),P=T*(C/Math.max(80,_));v.push({r:_,y0:l+(n()*2-1)*c,angle0:n()*Math.PI*2,angSpeed:P,bobAmp:4+n()*14,bobFreq:.25+n()*.45,scale:.8+n()*.55,dir:T})}return s._animables.push(y=>{for(let T=0;T<v.length;T++){const _=v[T],C=_.angle0+y*_.angSpeed,P=Math.cos(C)*_.r,b=Math.sin(C)*_.r,g=_.y0+Math.sin(y*_.bobFreq+_.angle0)*_.bobAmp,x=_.dir>0?-C:-C+Math.PI;na.set(P,g,b),Hs.set(0,x,_.dir*.14,"YXZ"),sa.setFromEuler(Hs),ia.setScalar(_.scale),aa.compose(na,sa,ia),p.setMatrixAt(T,aa)}p.instanceMatrix.needsUpdate=!0}),p}const Yu=["orbital_ring","halo_ring","oneill_cluster","stanford_torus","wormhole_stargate","dyson_shell","dyson_swarm","penrose_blackhole",...Dr,...Gr],st=new B,mo=new B,to=new B,Zt=new We,Tt=new $e,$i=new oo,Et=new B,kt=new B(0,1,0);function $u(s){let e=s>>>0||1;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Zr(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}const qu={aerospace_titanium:0,monolith_obsidian:1,ivory_travertine:2,sacred_celadon_gold:3};function ju(s){const e=(s==null?void 0:s.variant)||{},t=e.materialEthos||"aerospace_titanium";return{seedInt:Number.isFinite(e.seedInt)?e.seedInt:Zr(String((s==null?void 0:s.type)||"orbital_ring")),eraState:e.eraState||"constructing",completeness:Q.clamp(Number(e.completeness??.72),.35,1),complexity:Q.clamp(Number(e.complexity??.76),.15,1),symmetry:Q.clamp(Math.round(e.symmetry??6),4,8),materialEthos:t,ethosIndex:qu[t]??0,formStyle:e.formStyle||"angular"}}const $a=`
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
`,Xu=`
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

${$o}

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
`,qi=`
#include <common>
#include <packing>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uPlanetCenter;
uniform float uPlanetRadius;

${$o}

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
`,Qu=`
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
`,Ku=`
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
`,Ju=`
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
`,ed=`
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
`,td=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vLocalXY;
void main() {
  vLocalXY = position.xy;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,od=`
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
`;class ad{constructor(){this.group=new Me,this.group.name="SkyMegastructureRig",this._materials=[],this._geometries=[],this._animables=[],this._occluders=[],this._sunLockedEntries=[],this._planetRadius=4600,this._orbitalRingMeta=null,this._skyMeta=null,this._activeType=null,this._csmUniforms=null,this._lastCamPos=new B(0,12e3,18e3),this._lastSunDir=new B(.4,.5,-.7).normalize(),this._giScale=1}setGiScale(e){this._giScale=Math.max(0,Number(e)??1)}setCsmUniforms(e){this._csmUniforms=e||null}_trackGeo(e){return Mo(e,0),this._geometries.push(e),e}_trackMat(e){return this._materials.push(e),e}_addMesh(e,t,o,a=!1){var n;const i=new Re(e,t);return a&&(i.frustumCulled=!1),t.transparent||(i.castShadow=!((n=t.userData)!=null&&n.noShadowCast),i.receiveShadow=!0),o.add(i),i}_addInstanced(e,t,o,a,i=!1){var r;const n=new Do(e,t,o);return i&&(n.frustumCulled=!1),t.transparent||(n.castShadow=!((r=t.userData)!=null&&r.noShadowCast),n.receiveShadow=!0),a.add(n),n}_createCitadelMat(e,t,o=7252688,a=!1,i=!1){const n=t.eraState==="fractured"?2:t.eraState==="constructing"?1:0,r=this._csmUniforms||{},u=new Ee({vertexShader:$a,fragmentShader:Xu,side:la,uniforms:{...r,uTime:{value:0},uSunDir:{value:new B(.3,.7,-.6).normalize()},uPlanetCenter:{value:new B(0,0,0)},uPlanetRadius:{value:e},uPlanetBounceColor:{value:new J(o)},uEraMode:{value:n},uEthosIndex:{value:t.ethosIndex??0},uDisableUmbra:{value:a?1:0},uCoreLightPos:{value:new B},uCoreLightColor:{value:new J(0)},uCoreLightRange:{value:0}}});return u.userData.noShadowCast=!!i,this._trackMat(u)}_createSunTrackingSolarFlower(e,t,o,a,i,n,r,u=0,l=0){const c=[],d=Math.max(2,Math.round(i)),h=u>0?u:a*.58;for(let C=0;C<d;C++){const P=C/d*Math.PI*2,b=n+(C%2===0?.04:-.05),g=pa(o,a,Math.max(8,o*.028));g.rotateX(-b),g.translate(0,0,h),g.rotateY(P),c.push(g)}const m=this._trackGeo(se(c)),f=this._addMesh(m,r,e,!0);t&&f.position.copy(t);const p=new B,v=new B,y=new B,T=new $e,_=new $e;return this._animables.push(C=>{e.updateMatrixWorld(!0),f.getWorldPosition(p),v.copy(this._lastCamPos).sub(p),v.lengthSq()>.001&&(v.normalize(),y.copy(this._lastSunDir).multiplyScalar(.8).addScaledVector(v,.18).addScaledVector(kt,.2).normalize(),e.getWorldQuaternion(T).invert(),y.applyQuaternion(T).normalize(),f.quaternion.setFromUnitVectors(kt,y),Math.abs(l)>1e-5&&(_.setFromAxisAngle(kt,C*l),f.quaternion.multiply(_)))}),f}build(e){var u,l;if(this.dispose(),!e||!e.skyMegastructure||!e.skyMegastructure.type)return;this._planetRadius=Math.max(1600,Number(e.planetRadius??4600));const t=e.skyMegastructure,o=Yu.includes(t.type)?t.type:"orbital_ring";this._activeType=o;const a=ju(t),i=typeof t.spinSpeed=="number"?t.spinSpeed:.015,n=$u(Zr(`${e.seed||"ORBIT-01"}_${o}_${a.seedInt}`)),r=((u=e.palette)==null?void 0:u.skyHorizon)??((l=e.palette)==null?void 0:l.fogColor)??7252688;if(Dr.includes(o))K0(this,o,this._planetRadius,i,a,n,r);else if(Gr.includes(o))yu(this,o,this._planetRadius,i,a,n,r);else switch(o){case"orbital_ring":this._buildOrbitalRing(this._planetRadius,i,a,n,r);break;case"halo_ring":this._buildHaloRing(this._planetRadius,i,a,n,r);break;case"oneill_cluster":this._buildONeillCluster(this._planetRadius,i,a,n,r);break;case"stanford_torus":this._buildStanfordTorus(this._planetRadius,i,a,n,r);break;case"wormhole_stargate":this._buildWormholeStargate(this._planetRadius,i,a,n,r);break;case"dyson_shell":this._buildDysonShell(this._planetRadius,i,a,n,r);break;case"dyson_swarm":this._buildDysonSwarm(this._planetRadius,i,a,n,r);break;case"penrose_blackhole":this._buildPenroseBlackhole(this._planetRadius,i,a,n,r);break;default:this._buildOrbitalRing(this._planetRadius,i,a,n,r);break}}_buildOrbitalRing(e,t,o,a,i){const n=Math.round(e*1.46),r=Math.round(n*.082),u=Math.round(n*.044),l=Math.round(u*.56),c=Math.round(r*.4),d=new Me;d.position.set(0,0,0),d.rotation.set(.14,.42,.1),this.group.add(d);const h=new Me;d.add(h);const m=this._createCitadelMat(e,o,i,!1),f=32,p=Math.PI*2/f,v=.0042,y=new Array(f).fill("armor");if(o.eraState==="pristine")y[3]="truss",y[14]="truss",y[25]="truss";else if(o.eraState==="constructing")for(const A of[[2,3,4,5],[13,14,15],[24,25,26]])for(const k of A)y[k%f]="truss";else{for(const A of[2,3,5,11,12,14,21,22,28])y[A]="truss";for(const A of[4,13,23,29])y[A]="breach"}const T=[],_=[],C=[],P=[],b=[],g=[],x=o.eraState==="pristine"?6:5,w=Math.floor(f/x),S=new Set;for(let A=0;A<x;A++){let k=(A*w+1)%f;for(let F=0;F<5;F++){const D=(k+F)%f;if(y[D]==="armor"&&!S.has(D)){k=D;break}}y[k]==="armor"&&(S.add(k),C.push((k+.5)*p))}for(let A=0;A<f;A++){const k=A*p+v*.5,F=p-v,D=y[A];if(D==="armor"){const E=S.has(A),z=E?1.16:.88+a()*.24,R=E?1.15:.86+a()*.26;T.push(Qt({radius:n,startAngle:k,arcAngle:F,baseWidth:r*z,baseHeight:u*R,trenchWidth:l*(E?1.06:.96+a()*.12),trenchDepth:c*(E?1.04:.92+a()*.14),tierSeed:(o.seedInt^Math.imul(A+1,2654435761))>>>0,complexity:o.complexity})),P.push(k+F*.28,k+F*.72),!E&&A%2===0&&b.push(k+F*.5)}else D==="truss"?(_.push(xt({radius:n,startAngle:k-v*.6,arcAngle:F+v*1.2,width:r*.86,height:u*.84,bays:9})),P.push(k+F*.5)):(_.push(xt({radius:n,startAngle:k-v*.5,arcAngle:F*.26,width:r*.72,height:u*.7,bays:4})),g.push(k+F*.55))}if(T.length>0&&this._addMesh(this._trackGeo(se(T)),m,h,!0),_.length>0&&this._addMesh(this._trackGeo(se(_)),m,h,!0),C.length>0){const A=this._trackGeo(xo({width:r*.92,depth:r*1.15,height:u*4.35})),k=this._addInstanced(A,m,C.length,h,!0);for(let F=0;F<C.length;F++){const D=C[F];st.set(Math.cos(D)*n,0,Math.sin(D)*n),Tt.setFromAxisAngle(kt,-D);const E=.92+F%3*.12;Et.set(E,E,E),Zt.compose(st,Tt,Et),k.setMatrixAt(F,Zt)}k.instanceMatrix.needsUpdate=!0}if(P.length>0){const A=this._trackGeo(oa({trenchSpan:l*1.12,depth:c*.65,beamThick:Math.max(10,u*.048)})),k=this._addInstanced(A,m,P.length,h,!0),F=n+r*.5-c*.12;for(let D=0;D<P.length;D++){const E=P[D];st.set(Math.cos(E)*F,0,Math.sin(E)*F),Tt.setFromAxisAngle(kt,-E),Et.set(1,1,1),Zt.compose(st,Tt,Et),k.setMatrixAt(D,Zt)}k.instanceMatrix.needsUpdate=!0}if(b.length>0){const A=this._trackGeo(Dt({finCount:10,finSpan:r*.52,finHeight:u*.56,finThick:Math.max(3.2,u*.013),spacing:Math.max(22,r*.055)})),k=this._addInstanced(A,m,b.length,h,!0),F=n-r*.46;for(let D=0;D<b.length;D++){const E=b[D];st.set(Math.cos(E)*F,(D%2===0?1:-1)*u*.24,Math.sin(E)*F),Tt.setFromAxisAngle(kt,-E+Math.PI),Et.set(1,1,1),Zt.compose(st,Tt,Et),k.setMatrixAt(D,Zt)}k.instanceMatrix.needsUpdate=!0}o.eraState==="fractured"&&g.length>0&&this._scatterFracturedShards(g,n,r,u,m,h,a);for(let A=0;A<C.length;A+=2){const k=C[A],F=new B(Math.cos(k)*n,u*2.15,Math.sin(k)*n);this._createSunTrackingSolarFlower(h,F,r*.56,r*1.15,4,.34,m,r*.65,0)}Pa(this,h,n+r*.72,64,a),this._orbitalRingMeta={anchor:d,ringGrp:h,radius:n,baseWidth:r,baseHeight:u,trenchWidth:l,trenchDepth:c,sectorKinds:y,citadelAngles:C,fullSectorArc:p},this._skyMeta={kind:"ring",anchor:d,ringGrp:h,radius:n,standoff:r*1.9,elevation:u*1.45};const M=new B(0,1,0).applyQuaternion(d.quaternion).normalize();this._occluders.push({isRingOccluder:!0,isPlanetRing:!0,ringObj:h,anchorPos:new B(0,0,0),anchorR:n,halfWidth:r*.68,halfHeight:u*.88,sectorCount:32,ringNormal:M,maxEclipse:.45}),this._animables.push(A=>{h.rotation.y=A*t*.05})}_buildHaloRing(e,t,o,a,i){const n=Math.round(e*1.54),r=Math.round(n*.072),u=Math.round(n*.048),l=new Me;l.position.set(e*.85,e*1.62,-e*1.75),l.rotation.set(.68,-.34,.28),this.group.add(l);const c=new Me;l.add(c);const d=this._createCitadelMat(e,o,i,!1),h=this._csmUniforms||{},m=this._trackMat(new Ee({vertexShader:$a,fragmentShader:qi,side:la,uniforms:{...h,uTime:{value:0},uSunDir:{value:new B(.3,.7,-.6).normalize()},uPlanetCenter:{value:new B(0,0,0)},uPlanetRadius:{value:e}}})),f=24,p=Math.PI*2/f,v=.004,y=[],T=[],_=[],C=[],P=[],b=[],g=r*.5,x=u*.5,w=u*.28,S=[{dr:-g,dy:-x,zone:6},{dr:g*.42,dy:-x,zone:0},{dr:g*.42,dy:-x+w,zone:1},{dr:-g,dy:-x+w,zone:1}],M=[{dr:-g,dy:x-w,zone:1},{dr:g*.42,dy:x-w,zone:1},{dr:g*.42,dy:x,zone:0},{dr:-g,dy:x,zone:6}],A=[{dr:g*.12,dy:-x+w*1.04,zone:0},{dr:g*.34,dy:-x+w*1.04,zone:0},{dr:g*.34,dy:x-w*1.04,zone:0},{dr:g*.12,dy:x-w*1.04,zone:0}],k=[];for(let D=0;D<f;D++){const E=D*p+v*.5,z=p-v,R=D%8===3||o.eraState==="constructing"&&(D%6===2||D%6===3)||o.eraState==="fractured"&&(D===4||D===5||D===14||D===15);o.eraState==="fractured"&&(D===6||D===16)?(_.push(xt({radius:n,startAngle:E,arcAngle:z*.32,width:r*.85,height:u*.82,bays:5})),b.push(E+z*.55)):R?(_.push(xt({radius:n,startAngle:E-v,arcAngle:z+v*2,width:r*.92,height:u*.88,bays:9})),k.push(E+z*.5)):(y.push(ht(S,n,10,z,!0,E)),y.push(ht(M,n,10,z,!0,E)),y.push(Qt({radius:n+r*.44,startAngle:E,arcAngle:z,baseWidth:r*.62,baseHeight:u*.98,trenchWidth:u*.46,trenchDepth:r*.28,tierSeed:(o.seedInt^Math.imul(D+9,2246822519))>>>0,complexity:Math.max(.75,o.complexity)})),T.push(ht(A,n,10,z,!0,E)),k.push(E+z*.3,E+z*.7),D%4===0&&P.push(E+z*.5),D%2===1&&C.push(E+z*.5))}if(y.length&&this._addMesh(this._trackGeo(se(y)),d,c,!0),T.length&&this._addMesh(this._trackGeo(se(T)),m,c,!0),_.length&&this._addMesh(this._trackGeo(se(_)),d,c,!0),k.length){const D=this._trackGeo(oa({trenchSpan:u*.52,depth:r*.24,beamThick:Math.max(10,u*.05)})),E=this._addInstanced(D,d,k.length,c,!0),z=n+r*.72;for(let R=0;R<k.length;R++){const L=k[R];st.set(Math.cos(L)*z,0,Math.sin(L)*z),Tt.setFromAxisAngle(kt,-L),Et.set(1,1,1),Zt.compose(st,Tt,Et),E.setMatrixAt(R,Zt)}E.instanceMatrix.needsUpdate=!0}if(P.length){const D=this._trackGeo(xo({width:r*.78,depth:r*.96,height:u*3.1})),E=this._addInstanced(D,d,P.length,c,!0);for(let z=0;z<P.length;z++){const R=P[z],L=n+r*.65;st.set(Math.cos(R)*L,0,Math.sin(R)*L),Tt.setFromAxisAngle(kt,-R),Et.set(1,1,1),Zt.compose(st,Tt,Et),E.setMatrixAt(z,Zt)}E.instanceMatrix.needsUpdate=!0;for(let z=0;z<P.length;z+=2){const R=P[z],L=n+r*.65;this._createSunTrackingSolarFlower(c,new B(Math.cos(R)*L,u*1.45,Math.sin(R)*L),r*.65,r*1.25,4,.34,d,r*.72,0)}}if(C.length){const D=this._trackGeo(Dt({finCount:8,finSpan:r*.65,finHeight:u*.52,finThick:3.4,spacing:24})),E=this._addInstanced(D,d,C.length,c,!0),z=n+r*.58;for(let R=0;R<C.length;R++){const L=C[R];st.set(Math.cos(L)*z,0,Math.sin(L)*z),Tt.setFromAxisAngle(kt,-L),Et.set(1,1,1),Zt.compose(st,Tt,Et),E.setMatrixAt(R,Zt)}E.instanceMatrix.needsUpdate=!0}o.eraState==="fractured"&&b.length&&this._scatterFracturedShards(b,n,r,u,d,c,a),Pa(this,c,n*.92,48,a),this._skyMeta={kind:"anchor",anchor:l,radius:n,standoff:n*2.25,elevation:n*.48};const F=new B(0,1,0).applyQuaternion(l.quaternion).normalize();this._occluders.push({isRingOccluder:!0,ringObj:c,anchorPos:l.position.clone(),anchorR:n,halfWidth:r*.55,halfHeight:u*.58,sectorCount:24,ringNormal:F,maxEclipse:.42}),this._animables.push(D=>{c.rotation.y=D*t*.08})}_buildONeillCluster(e,t,o,a,i){const n=Math.round(e*.78),r=Math.round(n*.145),u=r*3.05,l=new Me;l.position.set(-e*.78,e*1.48,-e*1.15),l.rotation.set(.32,.5,-.38),this.group.add(l);const c=this._createCitadelMat(e,o,i,!1),d=this._csmUniforms||{},h=this._trackMat(new Ee({vertexShader:$a,fragmentShader:qi,side:pr,uniforms:{...d,uTime:{value:0},uSunDir:{value:new B(.3,.7,-.6).normalize()},uPlanetCenter:{value:new B(0,0,0)},uPlanetRadius:{value:e}}})),m=_=>{const C=new Me,P=[],b=5,g=n*.86/b,x=g*.86,w=Math.PI*2/3,S=w*.62;for(let E=0;E<b;E++){const z=-n*.43+(E+.5)*g,R=E%2===1,L=r*(R?.99:.93),G=r*(R?.25:.2);for(let W=0;W<3;W++){const O=W*w-S*.5+_*.35,Z=Qt({radius:L,startAngle:O,arcAngle:S,baseWidth:G,baseHeight:x,trenchWidth:x*.44,trenchDepth:G*.42,tierSeed:(o.seedInt^Math.imul(E*13+W+5+_*7,2654435761))>>>0,complexity:Math.max(.78,o.complexity)});Z.translate(0,z,0),P.push(Z);const I=O+S*.5,N=oa({trenchSpan:x*.48,depth:G*.48,beamThick:Math.max(8,r*.032)});N.rotateY(-I),N.translate(Math.cos(I)*(L+G*.34),z,Math.sin(I)*(L+G*.34)),P.push(N)}}for(let E=0;E<4;E++){const z=-n*.46+E/3*(n*.92),R=xt({radius:r*(E===0||E===3?.98:1.06),startAngle:0,arcAngle:Math.PI*2,width:r*.16,height:r*.12,bays:24});R.translate(0,z,0),P.push(R)}for(let E=0;E<3;E++){const z=(E+.5)*w+_*.35,R=_t({length:n*.92,width:r*.14,depth:r*.14,bays:14,chordThick:r*.022});R.translate(r*.94,-n*.46,0),R.rotateY(-z),P.push(R);for(const L of[-1,1]){const G=oa({trenchSpan:r*.72,depth:r*.18,beamThick:Math.max(8,r*.036)});G.rotateZ(Math.PI*.5),G.translate(r*.95,L*n*.24,0),G.rotateY(-z),P.push(G)}}for(const E of[-1,1]){const z=xo({width:r*1.15,depth:r*1.15,height:r*1.65});E<0&&z.rotateZ(Math.PI),z.translate(0,E*n*.49,0),P.push(z)}const M=r*.8,A=n*.88,k=new vo(M,M,A,36,1,!0),F=k.getAttribute("uv");for(let E=0;E<F.count;E++)F.setXY(E,F.getX(E)*Math.PI*2*M,F.getY(E)*A);F.needsUpdate=!0,this._addMesh(this._trackGeo(k),h,C,!0);const D=this._trackGeo(se(P));return this._addMesh(D,c,C,!0),C},f=m(0);f.position.set(-u*.5,0,0),l.add(f);const p=m(1);p.position.set(u*.5,0,0),l.add(p);const v=[];for(const _ of[-n*.52,n*.52]){const C=_t({length:u*1.15,width:r*.3,depth:r*.3,bays:12,chordThick:r*.034});C.rotateZ(Math.PI*.5),C.translate(u*.575,_,0),v.push(C)}const y=_t({length:n*1.18,width:r*.38,depth:r*.38,bays:16,chordThick:r*.038});y.translate(0,-n*.59,0),v.push(y);const T=xo({width:r*1.18,depth:r*1.28,height:r*2.85});v.push(T);for(const _ of[-1,1])for(const C of[-1,1]){const P=Dt({finCount:10,finSpan:r*1.55,finHeight:r*.92,finThick:4.5,spacing:28});C<0&&P.rotateY(Math.PI),P.translate(C*r*.45,_*n*.54,0),v.push(P)}this._addMesh(this._trackGeo(se(v)),c,l,!0);for(const _ of[-1,1])this._createSunTrackingSolarFlower(l,new B(_*u*.96,n*.08,r*.35),r*1.25,n*.44,4,.34,c,n*.28,0);this._createSunTrackingSolarFlower(l,new B(0,n*.62,0),r*1.15,n*.38,5,.32,c,n*.24,0),Pa(this,l,n*.58,48,a),c.uniforms.uCoreLightRange.value=n*1.25,this._skyMeta={kind:"anchor",anchor:l,radius:n*.55,standoff:n*2.55,elevation:r*2.2},this._animables.push(_=>{f.rotation.y=_*t*.22,p.rotation.y=-_*t*.22,l.updateMatrixWorld(!0),l.getWorldPosition(c.uniforms.uCoreLightPos.value),c.uniforms.uCoreLightColor.value.setRGB(.22*this._giScale,.38*this._giScale,.62*this._giScale)})}_buildStanfordTorus(e,t,o,a,i){const n=Math.round(e*.52),r=Math.round(n*.145),u=Math.round(n*.105),l=new Me;l.position.set(e*.62,e*1.42,-e*1.25),l.rotation.set(.54,.28,-.22),this.group.add(l);const c=new Me;l.add(c);const d=this._createCitadelMat(e,o,i,!1),h=16,m=Math.PI*2/h,f=.006,p=[],v=[];for(let C=0;C<h;C++){const P=C*m+f*.5,b=m-f;o.eraState!=="pristine"&&(C===2||C===9||o.eraState==="fractured"&&C===13)?v.push(xt({radius:n,startAngle:P-f,arcAngle:b+f*2,width:r*.88,height:u*.88,bays:8})):p.push(Qt({radius:n,startAngle:P,arcAngle:b,baseWidth:r,baseHeight:u,trenchWidth:u*.44,trenchDepth:r*.36,tierSeed:(o.seedInt^Math.imul(C+3,2246822519))>>>0,complexity:o.complexity}))}for(let C=0;C<6;C++){const P=C/6*Math.PI*2,b=_t({length:n-r*.4,width:u*.32,depth:u*.32,bays:12,chordThick:u*.042});b.rotateZ(-Math.PI*.5),b.rotateY(P),v.push(b)}p.push(xo({width:n*.24,depth:n*.24,height:n*.86}));for(let C=0;C<6;C++){const P=(C+.5)/6*Math.PI*2,b=Dt({finCount:8,finSpan:n*.36,finHeight:u*.65,finThick:3.6,spacing:22});b.translate(n*.14,-n*.22,0),b.rotateY(P),p.push(b)}p.length&&this._addMesh(this._trackGeo(se(p)),d,c,!0),v.length&&this._addMesh(this._trackGeo(se(v)),d,c,!0);const y=[];for(let C=0;C<6;C++){const P=C/6*Math.PI*2,b=pa(n*.48,n*.72,10);b.rotateX(-.34),b.translate(0,0,n*.46),b.rotateY(P),y.push(b)}const T=this._trackGeo(se(y)),_=this._addMesh(T,d,l,!0);_.position.set(0,n*.52,0),_.rotation.set(-.46,.22,.18),Pa(this,c,n*1.18,44,a),d.uniforms.uCoreLightRange.value=n*1.45,this._skyMeta={kind:"anchor",anchor:l,radius:n,standoff:n*3.45,elevation:n*1.15},this._occluders.push({isRingOccluder:!0,ringObj:c,anchorPos:l.position.clone(),anchorR:n,halfWidth:r*.62,halfHeight:u*.68,sectorCount:16,ringNormal:new B(0,1,0).applyQuaternion(l.quaternion).normalize(),maxEclipse:.25}),this._animables.push(C=>{c.rotation.y=C*t*.18,l.updateMatrixWorld(!0),_.getWorldPosition(mo),d.uniforms.uCoreLightPos.value.copy(mo),d.uniforms.uCoreLightColor.value.setRGB(.24*this._giScale,.42*this._giScale,.68*this._giScale),to.copy(this._lastCamPos).sub(mo),to.lengthSq()>.001&&(to.normalize(),st.copy(this._lastSunDir).multiplyScalar(.82).addScaledVector(to,.16).addScaledVector(kt,.22).normalize(),l.getWorldQuaternion(Tt).invert(),st.applyQuaternion(Tt).normalize(),_.quaternion.setFromUnitVectors(kt,st))})}_buildWormholeStargate(e,t,o,a,i){const n=Math.round(e*.48),r=Math.round(n*.155),u=Math.round(n*.11),l=new Me;l.position.set(e*.35,e*1.38,-e*1.48),l.rotation.set(Math.PI*.42,-.28,.14),this.group.add(l);const c=new Me;l.add(c);const d=this._createCitadelMat(e,o,i,!1),h=16,m=Math.PI*2/h,f=.008,p=[],v=[];for(let g=0;g<h;g++){const x=g*m+f*.5,w=m-f;p.push(Qt({radius:n,startAngle:x,arcAngle:w,baseWidth:r,baseHeight:u,trenchWidth:u*.48,trenchDepth:r*.4,tierSeed:(o.seedInt^Math.imul(g+7,1597334677))>>>0,complexity:o.complexity}))}v.push(xt({radius:n*1.18,startAngle:0,arcAngle:Math.PI*2,width:r*.62,height:u*.68,bays:48}));for(let g=0;g<8;g++){const x=g/8*Math.PI*2,w=oe({wBot:r*.85,dBot:u*.72,wTop:r*.22,dTop:u*.24,height:n*.36,bevel:u*.12,tiers:3,setbackRatio:.78,zoneFace:0,zoneBevel:6});w.rotateZ(Math.PI*.5),w.translate(n-r*.25,0,0),w.rotateY(x),p.push(w);const S=Dt({finCount:10,finSpan:n*.34,finHeight:u*.88,finThick:3.8,spacing:24});if(S.translate(n*1.18+r*.25,0,0),S.rotateY(x+Math.PI/8),p.push(S),g%2===0){const M=_t({length:n*.22,width:u*.42,depth:u*.42,bays:4,chordThick:u*.055});M.rotateZ(-Math.PI*.5),M.translate(n*.99,0,0),M.rotateY(x),v.push(M);const A=oa({trenchSpan:u*.54,depth:r*.42,beamThick:Math.max(8,u*.048)});A.translate(n+r*.38,0,0),A.rotateY(-x),p.push(A)}}for(let g=0;g<4;g++){const x=g/4*Math.PI*2+Math.PI*.25,w=n*1.24+r*.48;this._createSunTrackingSolarFlower(c,new B(Math.cos(x)*w,0,Math.sin(x)*w),r*.95,r*1.95,4,.34,d,r*1.15,0)}this._addMesh(this._trackGeo(se(p)),d,c,!0),this._addMesh(this._trackGeo(se(v)),d,c,!0);const y=this._trackGeo(new ya(n*.86,64));y.rotateX(-Math.PI*.5);const T=this._trackMat(new Ee({vertexShader:$a,fragmentShader:Qu,transparent:!1,depthWrite:!0,side:ze,uniforms:{uTime:{value:0}}})),_=this._addMesh(y,T,c,!0);_.castShadow=!1;const C=this._trackGeo(new ya(n*.94,64));C.rotateX(-Math.PI*.5);const P=this._trackMat(new Ee({vertexShader:$a,fragmentShader:Ku,transparent:!0,depthWrite:!1,blending:Be,side:ze,uniforms:{uTime:{value:0}}})),b=this._addMesh(C,P,c,!0);b.position.y=4,Pa(this,c,n*1.32,40,a),d.uniforms.uCoreLightColor.value.setRGB(.48,1.12,2.25),d.uniforms.uCoreLightRange.value=n*1.65,this._occluders.push({isRingOccluder:!0,ringObj:c,anchorPos:l.position.clone(),anchorR:n,halfWidth:r*.62,halfHeight:u*.65,sectorCount:16,ringNormal:new B(0,1,0).applyQuaternion(l.quaternion).normalize(),maxEclipse:.22}),this._skyMeta={kind:"anchor",anchor:l,radius:n,standoff:n*3.35,elevation:n*.48},this._animables.push(g=>{c.rotation.y=g*t*.14,l.getWorldPosition(d.uniforms.uCoreLightPos.value)})}_buildDysonShell(e,t,o,a,i){const c=new Me;this.group.add(c);const d=new Me;c.add(d);const h=this._createCitadelMat(e,o,i,!0,!0),m=[[.12,0,.08],[Math.PI*.5,.34,.12],[Math.PI*.32,1.12,-.45],[-Math.PI*.36,-.78,.52]],f=[],p=[],v=[];for(let y=0;y<m.length;y++){const[T,_,C]=m[y],P=new We().makeRotationFromEuler(new oo(T,_,C)),b=31e3*(1+(y-1.5)*.025),g=16,x=Math.PI*2/g;for(let w=0;w<g;w++){const S=w*x+.012,M=x-.024,A=a(),k=o.eraState==="pristine"?A<.78:o.eraState==="constructing"?A<.56:A<.42;if(!(o.eraState==="fractured"&&A>.84)){if(k){const D=Qt({radius:b,startAngle:S,arcAngle:M,baseWidth:2400,baseHeight:1450,trenchWidth:609,trenchDepth:768,tierSeed:(o.seedInt^Math.imul(y*31+w+1,2654435761))>>>0,complexity:.55});D.applyMatrix4(P),f.push(D)}else{const D=xt({radius:b,startAngle:S,arcAngle:M,width:2016,height:1218,bays:6});D.applyMatrix4(P),p.push(D)}if(w%2===0){const D=S+M*.5;for(const E of[-1,1]){st.set(Math.cos(D)*b,E*1450*1.45,Math.sin(D)*b).applyMatrix4(P);const z=new $e().setFromAxisAngle(kt,-D),R=new $e().setFromEuler(new oo(0,0,Math.PI*.5)),L=new $e().setFromRotationMatrix(P);Tt.copy(L).multiply(z).multiply(R),Et.set(1,1,1);const G=new We().compose(st,Tt,Et);v.push(G)}}}}}for(let y=0;y<m.length;y++){const[T,_,C]=m[y],P=new We().makeRotationFromEuler(new oo(T,_,C)),b=31e3*(1+(y-1.5)*.025);for(const g of[.35,Math.PI+.35]){const x=xo({width:2760,depth:3240,height:7540});x.rotateY(-g),x.translate(Math.cos(g)*b,0,Math.sin(g)*b),x.applyMatrix4(P),f.push(x);for(const w of[-.22,.22]){const S=Dt({finCount:8,finSpan:3480,finHeight:1667.4999999999998,finThick:28,spacing:220});S.translate(b+2400*.55,0,0),S.rotateY(g+w),S.applyMatrix4(P),f.push(S)}}}if(f.length&&this._addMesh(this._trackGeo(se(f)),h,d,!0),p.length&&this._addMesh(this._trackGeo(se(p)),h,d,!0),v.length){const y=[];for(const C of[-.36,0,.36]){const P=pa(2760,5400,72);P.rotateX(C),P.translate(C*2400*1.4,0,0),y.push(P)}const T=this._trackGeo(se(y)),_=this._addInstanced(T,h,v.length,d,!0);for(let C=0;C<v.length;C++)_.setMatrixAt(C,v[C]);_.instanceMatrix.needsUpdate=!0}this._sunLockedEntries.push({anchor:c,distance:92e3}),this._skyMeta={kind:"sun_locked",anchor:c,radius:31e3,distance:92e3},this._animables.push(y=>{d.rotation.y=y*t*.03,d.rotation.x=y*t*.012})}_buildDysonSwarm(e,t,o,a,i){const u=new Me;this.group.add(u);const l=new Me;u.add(l);const c=this._createCitadelMat(e,o,i,!0,!0),d=[],h=[[.24,0,.14],[-.58,.62,.35],[.82,-.44,-.28],[-.22,1.32,.64]];for(let C=0;C<h.length;C++){const[P,b,g]=h[C],x=new We().makeRotationFromEuler(new oo(P,b,g)),w=35e3*(.86+C*.09),S=C0({radius:w,width:920,height:620,bays:44,arcAngle:Math.PI*2,chordThick:72});S.applyMatrix4(x),d.push(S)}this._addMesh(this._trackGeo(se(d)),c,l,!0);const m=[];for(const[C,P,b]of[[-.28,.14,-760],[.28,-.14,760]]){const g=pa(1320,2380,48);g.rotateX(C),g.rotateZ(P),g.translate(b,0,0),m.push(g)}const f=_t({length:1450,width:165,depth:165,bays:7,chordThick:26});f.translate(0,-1450,0),m.push(f);const p=xo({width:460,depth:520,height:1120});p.translate(0,-1420,0),m.push(p);const v=Dt({finCount:6,finSpan:860,finHeight:420,finThick:22,spacing:110});v.translate(220,-1240,0),m.push(v);const y=this._trackGeo(se(m)),T=160,_=this._addInstanced(y,c,T,l,!0);for(let C=0;C<T;C++){const P=C%4,[b,g,x]=h[P],w=new We().makeRotationFromEuler(new oo(b,g,x)),S=C/T*Math.PI*2*3+a()*.25,M=35e3*(.78+P*.095+(a()-.5)*.08),A=(a()-.5)*4200;st.set(Math.cos(S)*M,A,Math.sin(S)*M).applyMatrix4(w);const k=mo.copy(st).negate().normalize();Tt.setFromUnitVectors(kt,k);const F=.72+a()*.58;Et.set(F,F,F),Zt.compose(st,Tt,Et),_.setMatrixAt(C,Zt)}_.instanceMatrix.needsUpdate=!0,this._sunLockedEntries.push({anchor:u,distance:92e3}),this._skyMeta={kind:"sun_locked",anchor:u,radius:35e3,distance:92e3},this._animables.push(C=>{l.rotation.y=C*t*.045})}_buildPenroseBlackhole(e,t,o,a,i){const n=Math.round(e*.16),r=Math.round(n*3.6),u=Math.round(n*.44),l=Math.round(n*.28),c=new Me;c.position.set(e*.72,e*1.56,-e*1.65),c.rotation.set(.42,-.36,.22),this.group.add(c);const d=this._createCitadelMat(e,o,i,!0),h=this._trackGeo(new lt(n,48,32)),m=this._trackMat(new Wn({color:0}));m.userData.noShadowCast=!0,this._addMesh(h,m,c,!0);const f=n*1.18,p=n*3.15,v=this._trackGeo(new Zo(f,p,96,8));v.rotateX(-Math.PI*.5);const y=this._trackMat(new Ee({vertexShader:Ju,fragmentShader:ed,transparent:!0,depthWrite:!1,side:ze,blending:Be,uniforms:{uTime:{value:0},uInnerR:{value:f},uOuterR:{value:p}}}));this._addMesh(v,y,c,!0);const T=n*.995,_=n*2.25,C=this._trackGeo(new Zo(T,_,96,4)),P=this._trackMat(new Ee({vertexShader:td,fragmentShader:od,transparent:!0,depthTest:!0,depthWrite:!1,side:ze,blending:Be,uniforms:{uTime:{value:0},uInnerR:{value:T},uOuterR:{value:_}}})),b=this._addMesh(C,P,c,!0);b.userData.noShadowCast=!0;const g=new Me;c.add(g);const x=[],w=[],S=16,M=Math.PI*2/S;for(let k=0;k<S;k++){const F=k*M+.008,D=M-.016;o.eraState!=="pristine"&&k%4===1?w.push(xt({radius:r,startAngle:F-.008,arcAngle:D+.016,width:u*.85,height:l*.85,bays:7})):x.push(Qt({radius:r,startAngle:F,arcAngle:D,baseWidth:u,baseHeight:l,trenchWidth:l*.45,trenchDepth:u*.36,tierSeed:(o.seedInt^Math.imul(k+11,2654435761))>>>0,complexity:o.complexity}))}const A=xt({radius:r*1.16,startAngle:0,arcAngle:Math.PI*2,width:u*.56,height:l*.58,bays:40});A.rotateX(.64),w.push(A);for(let k=0;k<8;k++){const F=k/8*Math.PI*2,D=Dt({finCount:8,finSpan:u*1.45,finHeight:l*.92,finThick:4,spacing:26});D.translate(r+u*.52,0,0),D.rotateY(F),x.push(D);const E=oa({trenchSpan:l*.5,depth:u*.36,beamThick:Math.max(8,l*.048)});if(E.translate(r+u*.36,0,0),E.rotateY(-F),x.push(E),k%2===0){const z=xo({width:u*.85,depth:u*1.05,height:l*3.8});z.translate(r,0,0),z.rotateY(-F),x.push(z),this._createSunTrackingSolarFlower(g,new B(Math.cos(F)*r,l*1.85,Math.sin(F)*r),u*.92,u*1.75,4,.34,d,u*.98,0)}}x.length&&this._addMesh(this._trackGeo(se(x)),d,g,!0),w.length&&this._addMesh(this._trackGeo(se(w)),d,g,!0),d.uniforms.uCoreLightColor.value.setRGB(2.45,1.08,.36),d.uniforms.uCoreLightRange.value=r*1.75,this._skyMeta={kind:"anchor",anchor:c,radius:r,standoff:r*2.85,elevation:r*.58},this._animables.push(k=>{g.rotation.y=k*t*.12,c.updateMatrixWorld(!0),c.getWorldPosition(d.uniforms.uCoreLightPos.value),st.copy(d.uniforms.uCoreLightPos.value),mo.copy(this._lastCamPos).sub(st),mo.lengthSq()>.001&&(mo.normalize(),b.lookAt(this._lastCamPos),to.copy(st).addScaledVector(mo,-n*.15),c.worldToLocal(to),b.position.copy(to))})}_scatterFracturedShards(e,t,o,a,i,n,r){const u=this._trackGeo(Er({width:o*.24,length:o*.36,thickness:a*.06,bendAngle:.36})),l=e.length*6,c=this._addInstanced(u,i,l,n,!0);let d=0;for(const h of e)for(let m=0;m<6;m++){const f=(r()-.5)*.14,p=t+(r()-.5)*o*1.45;st.set(Math.cos(h+f)*p,(r()-.5)*a*1.8,Math.sin(h+f)*p),$i.set(r()*Math.PI,r()*Math.PI,r()*Math.PI),Tt.setFromEuler($i);const v=.55+r()*.85;Et.set(v,v,v),Zt.compose(st,Tt,Et),c.setMatrixAt(d++,Zt)}c.instanceMatrix.needsUpdate=!0}getOrbitalRingInspectionPose(e,t){const o=this._orbitalRingMeta;if(!o)return this.getSkyInspectionPose(e,t);o.anchor.updateMatrixWorld(!0);const a=o.ringGrp.matrixWorld,i=new We().copy(a).invert(),n=(t?t.clone():new B(.3,.7,-.6)).normalize().transformDirection(i).normalize();let r=o.citadelAngles[0]??.4,u=-1e9;const l=o.sectorKinds.length;for(const _ of o.citadelAngles){const C=Math.floor(_/o.fullSectorArc)%l,P=Math.cos(_)*n.x+Math.sin(_)*n.z,b=o.sectorKinds[(C+1)%l]==="truss"||o.sectorKinds[(C+2)%l]==="truss"||o.sectorKinds[(C+l-1)%l]==="truss",x=(1-Math.abs(P-.18))*2.2+(b?1.15:0);x>u&&(u=x,r=_)}const c=(_,C,P)=>new B(_,C,P).applyMatrix4(a);if(e==="trench"){const _=r-o.fullSectorArc*1.15,C=o.radius+o.baseWidth*.5-o.trenchDepth*.42,P=c(Math.cos(_)*C,-o.trenchWidth*.06,Math.sin(_)*C),b=_+.085,g=c(Math.cos(b)*(C-o.trenchDepth*.08),o.trenchWidth*.04,Math.sin(b)*(C-o.trenchDepth*.08)),x=new B(0,1,0).transformDirection(a).normalize(),w=g.sub(P).normalize();return{position:P,up:x,forward:w}}const d=r-.16,h=o.radius+o.baseWidth*3.25,m=o.baseHeight*1.85,f=c(Math.cos(d)*h,m,Math.sin(d)*h),p=r+.04,v=c(Math.cos(p)*(o.radius-o.baseWidth*.15),o.baseHeight*.18,Math.sin(p)*(o.radius-o.baseWidth*.15)),y=new B(0,1,0).transformDirection(a).normalize(),T=v.sub(f).normalize();return{position:f,up:y,forward:T}}getSkyInspectionPose(e,t){const o=this._skyMeta;if(!o)return null;const a=(t?t.clone():new B(.3,.7,-.6)).normalize();if(o.kind==="sun_locked"){const m=new B().crossVectors(kt,a);m.lengthSq()<1e-4?m.set(1,0,0):m.normalize();const f=new B().crossVectors(a,m).normalize(),p=this._planetRadius,v=a.clone().multiplyScalar(-p*3.85).addScaledVector(m,p*2.35).addScaledVector(f,p*.78),y=f.clone(),_=a.clone().multiplyScalar(p*5.6).addScaledVector(m,-p*.58).addScaledVector(f,-p*.14).sub(v).normalize();return{position:v,up:y,forward:_}}if(o.kind==="ring"&&o.ringGrp){o.anchor.updateMatrixWorld(!0);const m=o.ringGrp.matrixWorld,f=new B(o.radius,0,0).applyMatrix4(m),p=f.clone().normalize(),v=new B(0,1,0).transformDirection(m).normalize(),y=new B().crossVectors(v,p).normalize(),T=f.clone().addScaledVector(p,o.radius*.56).addScaledVector(v,o.radius*.28).addScaledVector(y,o.radius*.36),C=f.clone().multiplyScalar(.82).sub(T).normalize();return{position:T,up:v,forward:C}}o.anchor.updateMatrixWorld(!0);const i=new B().setFromMatrixPosition(o.anchor.matrixWorld),n=new B().crossVectors(a,kt);n.lengthSq()<1e-4?n.set(1,0,0):n.normalize(),n.dot(i)<0&&n.negate();let r,u=i,l=o.standoff;if(this._activeType==="death_lines_void_filaments")r=a.clone().multiplyScalar(.5).addScaledVector(n,.76).addScaledVector(kt,.41).normalize(),u=new B(0,this._planetRadius*1.18,0),l=o.standoff||this._planetRadius*2.85;else if(this._activeType==="dual_vector_foil_plane")r=new B(0,1,0).transformDirection(o.anchor.matrixWorld).normalize().clone().multiplyScalar(.76).addScaledVector(n,.48).addScaledVector(kt,.36).normalize(),l=Math.max(o.standoff,this._planetRadius*6);else if(this._activeType==="precursor_star_roads"||this._activeType==="cosmic_string_rift"){const m=new B(0,0,1).transformDirection(o.anchor.matrixWorld).normalize(),f=new B(0,1,0).transformDirection(o.anchor.matrixWorld).normalize();r=m.clone().multiplyScalar(.84).addScaledVector(f,.36).addScaledVector(n,.28).normalize(),l=Math.max(o.standoff,this._activeType==="precursor_star_roads"?26e3:21e3)}else r=a.clone().multiplyScalar(.06).addScaledVector(n,.91).addScaledVector(kt,.41).normalize();const c=u.clone().addScaledVector(r,l),d=u.clone().sub(c).normalize(),h=kt.clone();return{position:c,up:h,forward:d}}getRingOccluderData(e,t){for(let o=0;o<this._occluders.length;o++){const a=this._occluders[o];if(a.ringObj&&a.anchorR>1)return a.ringObj.updateMatrixWorld(!0),e.copy(a.ringObj.matrixWorld).invert(),t.set(a.anchorR,a.halfWidth||180,a.halfHeight||120,a.sectorCount||0),!0}return e.identity(),t.set(0,0,0,0),!1}getOverheadRingWorldPoint(e){var n,r,u;const t=this._orbitalRingMeta;if(!t){if(((n=this._skyMeta)==null?void 0:n.kind)==="ring"&&this._skyMeta.ringGrp){this._skyMeta.anchor.updateMatrixWorld(!0);const l=this._skyMeta.ringGrp.matrixWorld;let c=null,d=-1e9;for(let h=0;h<16;h++){const m=h/16*Math.PI*2,f=new B(Math.cos(m)*this._skyMeta.radius,0,Math.sin(m)*this._skyMeta.radius).applyMatrix4(l),p=f.clone().normalize(),y=(e?p.dot(e):p.y)*2.2+p.y*.8;y>d&&(d=y,c=f)}return c}return((r=this._skyMeta)==null?void 0:r.kind)==="anchor"?(this._skyMeta.anchor.updateMatrixWorld(!0),new B().setFromMatrixPosition(this._skyMeta.anchor.matrixWorld)):((u=this._skyMeta)==null?void 0:u.kind)==="sun_locked"?(e?e.clone():new B(.3,.7,-.6)).normalize().multiplyScalar(this._skyMeta.distance):null}t.anchor.updateMatrixWorld(!0);const o=t.ringGrp.matrixWorld;let a=null,i=-1e9;for(let l=0;l<16;l++){const c=l/16*Math.PI*2,d=new B(Math.cos(c)*t.radius,0,Math.sin(c)*t.radius).applyMatrix4(o),h=d.clone().normalize(),f=(e?h.dot(e):h.y)*2.2+h.y*.8;f>i&&(i=f,a=d)}return a}update(e,t,o=null,a=1,i=null){const n=(e%3600+3600)%3600;if(i&&this._lastCamPos.copy(i),t&&this._lastSunDir.copy(t).normalize(),t&&this._sunLockedEntries.length>0){to.copy(t).normalize();const r=i?i.x:0,u=i?i.y:0,l=i?i.z:0;for(let c=0;c<this._sunLockedEntries.length;c++){const d=this._sunLockedEntries[c];d.anchor.position.set(r+to.x*d.distance,u+to.y*d.distance,l+to.z*d.distance)}}for(let r=0;r<this._materials.length;r++){const u=this._materials[r].uniforms;u&&(u.uTime&&(u.uTime.value=n),u.uSunDir&&t&&u.uSunDir.value.copy(t),u.uPlanetBounceColor&&o&&u.uPlanetBounceColor.value.copy(o))}for(let r=0;r<this._animables.length;r++)this._animables[r](n)}getEclipseFactor(e,t=null){if(!e||this._occluders.length===0)return 0;to.copy(e).normalize(),t?mo.copy(t):mo.set(0,2e4,0);let o=0;for(let a=0;a<this._occluders.length;a++){const i=this._occluders[a],n=to.dot(i.ringNormal);if(Math.abs(n)>.025){st.copy(i.anchorPos).sub(mo);const r=st.dot(i.ringNormal)/n;if(r>0){st.copy(mo).addScaledVector(to,r).sub(i.anchorPos);const u=Math.abs(st.length()-i.anchorR),l=i.anchorR*.055;if(u<l){const c=1-u/l,d=c*c*(3-2*c)*i.maxEclipse;d>o&&(o=d)}}}}return Math.min(.65,o)}dispose(){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);for(let e=0;e<this._geometries.length;e++)this._geometries[e].dispose();for(let e=0;e<this._materials.length;e++)this._materials[e].dispose();this._geometries.length=0,this._materials.length=0,this._animables.length=0,this._occluders.length=0,this._sunLockedEntries.length=0,this._orbitalRingMeta=null,this._skyMeta=null,this._activeType=null}}const sd=["imperial_celestial_palace","olympian_pantheon_acropolis","aztec_solar_teocalli","giza_solar_pyramid_complex","babylon_hanging_ziggurat","khmer_angkor_mandala","indian_inverted_stepwell","petra_canyon_sanctuary","persian_muqarnas_dome","gothic_cathedral_citadel"];function nd(s){if(typeof s=="function")return s;let e=135792468;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}const id={imperial_celestial_palace:3,olympian_pantheon_acropolis:0,aztec_solar_teocalli:3,giza_solar_pyramid_complex:0,babylon_hanging_ziggurat:3,khmer_angkor_mandala:3,indian_inverted_stepwell:0,petra_canyon_sanctuary:3,persian_muqarnas_dome:3,gothic_cathedral_citadel:1};function rd(s,e){const t=e?{...e}:{},o=id[s]??3;return(!Number.isFinite(t.materialEthosIndex)||!t.materialEthos&&t.materialEthosIndex===0)&&(t.materialEthosIndex=o),Number.isFinite(t.complexity)||(t.complexity=.72),Number.isFinite(t.seedInt)||(t.seedInt=42),t.accentGlowColor||(t.accentGlowColor=new J(16758872)),t}function xe(s,e,t,o,a,i,n,r,u,l=0,c=0,d=0,h=0){const m=oe({wBot:s,dBot:e,wTop:t,dTop:o,height:a,bevel:i,tiers:n,setbackRatio:.9,zoneFace:r,zoneBevel:u});return h!==0&&m.rotateY(h),m.translate(l,c,d),m}function ua(s,e,t,o=-48,a=24,i=0,n=6){return xe(s+48,e+48,s,e,t-o,a,1,i,n,0,o,0)}function us(s,e,t,o,a){const i=Mo(new Yo(o,a),0);return i.rotateX(-Math.PI*.5),i.translate(s,e,t),i}function $s(s,e,t,o,a,i,n,r){const u=s._trackGeo(us(o,a,i,n,r));return s._addMesh(u,t,e,!0)}function Yr(s,e,t,o){if(!o||o.length===0)return null;const a=s._trackGeo(se(o));return s._addMesh(a,t,e,!0)}function Gn(s,e,t,o,a,i=6.5){const n=[];n.push(xe(i*3,i*3.2,i*2.2,i*2.4,o-t,i*.5,2,0,1,e,t,a)),n.push(xe(i*1.8,i*1.8,1.2,1.2,28,.5,2,6,1,e,o-2,a));const r=Math.abs(e-s),u=(o-t)*.24,l=Math.hypot(r,u),c=Math.atan2(u,r),d=e>s?-1:1,h=oe({wBot:l,dBot:i*1.15,wTop:l*.98,dTop:i*.95,height:i*1.8,bevel:i*.3,zoneFace:1,zoneBevel:6});return h.rotateZ(d*c),h.translate((s+e)*.5,o-u*.8,a),n.push(h),se(n)}function ji(s,e,t,o){const a=s._createArchMat(t,{poolBounce:.42,microTileOn:.35}),i=s._createPoolWaterMat(t,360),n=[];n.push(ua(1100,1240,10,-48,36,0,6));const r=xe(860,140,850,130,8,8,1,6,1,0,4,340);n.push(r),$s(s,e,i,0,11.2,340,830,108);for(let b=-2;b<=2;b++){const g=b*78,x=ka({points3D:[[g,11,265],[g,19,340],[g,11,415]],deckWidth:b===0?28:16,deckDepth:5.5,parapetHeight:1.15,parapetThick:.65,lengthSegs:16,closed:!1});n.push(x)}const u=[{w:460,d:380,y0:10,h:11},{w:390,d:310,y0:21,h:11},{w:320,d:240,y0:32,h:10}];for(const b of u)n.push(xe(b.w,b.d,b.w-8,b.d-8,b.h,8,1,0,6,0,b.y0,-20));for(const b of[-95,0,95]){const g=Lo({width:b===0?48:28,runLength:92,height:32,flightCount:3,stepsPerFlight:10,landingDepth:10,balustradeWidth:2,balustradeHeight:1.15,skirtDrop:0,zoneTread:0,zoneRiser:1,zoneBalustrade:6});g.translate(b,10,215),n.push(g)}n.push(xe(256,152,250,146,58,6,1,4,3,0,42,-20)),n.push(xe(224,120,224,120,44,4,1,3,6,0,48,-20));for(let b=-5;b<=5;b++)for(const g of[-1,1]){const x=nt({height:54,rTop:3,rShaft:3.4,rBaseFlare:1.8,flareHeight:6,radialSegs:12,heightSegs:6,zoneVal:4});x.translate(b*22,42,-20+g*70),n.push(x)}const l=ss({width:270,depth:165,height:44,overhang:22,doubleEave:!1,dougongCount:16,zoneRoof:6,zoneRidge:6,zoneBracket:1});l.translate(0,98,-20),n.push(l),n.push(xe(178,104,174,100,56,5,1,4,6,0,130,-20));const c=ss({width:190,depth:112,height:76,overhang:24,doubleEave:!0,dougongCount:14,zoneRoof:6,zoneRidge:6,zoneBracket:1});c.translate(0,184,-20),n.push(c);for(const b of[-1,1])for(const g of[-1,1]){const x=b*450,w=g*500;n.push(xe(86,86,68,68,84,8,2,0,6,x,10,w)),n.push(xe(54,54,48,48,46,5,1,4,3,x,94,w));const S=ss({width:58,depth:58,height:36,overhang:12,doubleEave:!0,dougongCount:6,zoneRoof:6,zoneRidge:6,zoneBracket:1});S.translate(x,138,w),n.push(S)}n.push(xe(240,220,155,145,310,22,4,0,6,0,10,-380));const d=Lo({width:44,runLength:140,height:112,flightCount:3,stepsPerFlight:12,landingDepth:12,balustradeHeight:1.15});d.translate(0,10,-145),n.push(d),s._addMesh(s._trackGeo(se(n)),a,e,!0);const h=ht([{dr:-5,dy:-6,zone:6},{dr:5,dy:-6,zone:1},{dr:5,dy:6,zone:6},{dr:-5,dy:6,zone:1}],115,48,Math.PI*2,!1,0),m=ht([{dr:-4,dy:-5,zone:6},{dr:4,dy:-5,zone:5},{dr:4,dy:5,zone:6},{dr:-4,dy:5,zone:5}],92,48,Math.PI*2,!1,0);m.rotateX(Math.PI*.5);const f=xt({radius:132,startAngle:0,arcAngle:Math.PI*2,width:14,height:14,bays:24});f.rotateZ(.48);const p=oe({wBot:26,dBot:26,wTop:26,dTop:26,height:26,bevel:8,zoneFace:5,zoneBevel:6});p.translate(0,-13,0);const v=s._trackGeo(se([h,m,f,p])),y=s._addMesh(v,a,e,!0);y.position.set(0,440,-380),s._animables.push(b=>{y.rotation.y=b*.18,y.rotation.z=Math.sin(b*.11)*.25}),s._registerBoxDeck(0,0,540,610,10),s._registerBoxDeck(0,-20,160,120,42),s._registerBoxDeck(0,-380,72,68,320);const T=[];for(let b=0;b<12;b++){const g=b<6?-1:1,x=b%6;T.push({x:g*(290+x%2*85),y:10,z:-260+x*110,yaw:g>0?-Math.PI*.5:Math.PI*.5,scale:1.15})}const _=[],C=[],P=[];for(let b=-4;b<=4;b++)_.push({x:b*48,y:10,z:445,yaw:0}),_.push({x:b*36,y:42,z:92,yaw:0}),(Math.abs(b)===1||Math.abs(b)===3)&&(C.push({x:b*34,y:10,z:430,yaw:0}),P.push({x:b*62,y:10,z:465,yaw:0}));ao(s,e,{style:"eastern",archMat:a,radius:480,baseY:10,pavilionPositions:T,lanternPositions:_,statuePositions:C,flagpolePositions:P,humanDoorPositions:[{x:0,y:42,z:58,yaw:0},{x:-72,y:42,z:58,yaw:0},{x:72,y:42,z:58,yaw:0}],railingSegments:[{ax:-225,az:168,bx:-120,bz:168,y:21},{ax:120,az:168,bx:225,bz:168,y:21},{ax:-190,az:98,bx:-115,bz:98,y:42},{ax:115,az:98,bx:190,bz:98,y:42}],boatPositions:[{x:-195,y:11.1,z:340,yaw:.2},{x:195,y:11.1,z:340,yaw:-.3}],deckAreas:[{shape:"box",cx:-350,cz:50,hx:140,hz:320,y:10},{shape:"box",cx:350,cz:50,hx:140,hz:320,y:10}],treeCount:38,birdCount:32},o)}function ld(s,e,t,o){const a=s._createArchMat(t,{poolBounce:.2,microTileOn:.65}),i=[];i.push(ua(1060,1060,14,-48,120,0,6));const n=[{dr:-365,dy:14,zone:0},{dr:385,dy:14,zone:0},{dr:365,dy:46,zone:6},{dr:-365,dy:46,zone:6}];i.push(ht(n,.1,64,Math.PI*2,!1,0));for(let f=0;f<4;f++){const p=Lo({width:82,runLength:96,height:32,flightCount:2,stepsPerFlight:14,landingDepth:12,balustradeHeight:1.15});p.translate(0,14,462),p.rotateY(f/4*Math.PI*2),i.push(p)}for(let f=0;f<36;f++){const p=f/36*Math.PI*2,v=nt({height:86,rTop:5.2,rShaft:6.2,rBaseFlare:2.6,flareHeight:10,topFlare:2.8,topFlareHeight:9,radialSegs:20,heightSegs:12,flutingCount:16,flutingDepth:.65,zoneVal:0});v.translate(Math.cos(p)*336,46,Math.sin(p)*336),i.push(v)}const r=[{dr:-14,dy:132,zone:1},{dr:16,dy:132,zone:0},{dr:18,dy:148,zone:6},{dr:-14,dy:148,zone:6}];i.push(ht(r,336,64,Math.PI*2,!1,0));const u=[{dr:-18,dy:46,zone:0},{dr:18,dy:46,zone:0},{dr:16,dy:135,zone:1},{dr:12,dy:155,zone:3},{dr:16,dy:175,zone:1},{dr:20,dy:224,zone:6},{dr:-18,dy:224,zone:6}];i.push(ht(u,212,64,Math.PI*2,!1,0));for(let f=0;f<24;f++){const p=(f+.5)/24*Math.PI*2,v=nt({height:118,rTop:4.8,rShaft:5.8,rBaseFlare:2.2,flareHeight:12,topFlare:2.5,topFlareHeight:10,radialSegs:18,heightSegs:12,flutingCount:16,flutingDepth:.6,zoneVal:0});v.translate(Math.cos(p)*260,46,Math.sin(p)*260),i.push(v)}for(let f=0;f<24;f++){const p=f/24*Math.PI*2,v=Gn(214,266,155,224,0,5.5);v.rotateY(p),i.push(v)}for(let f=0;f<4;f++){const p=Us({width:176,depth:76,colHeight:118,colCount:8,colRows:2,colRadius:5.4,pedimentHeight:42,entablatureHeight:22,stepsHeight:10,flutingCount:16});p.translate(0,46,280),p.rotateY(f/4*Math.PI*2),i.push(p)}const l=Hr({radius:210,height:220,thickness:22,oculusRadius:36,ribCount:24,cofferRings:5,cofferCols:24,steppedRings:4,radialSegs:64,latSegs:20});l.translate(0,224,0),i.push(l);for(let f=0;f<8;f++){const p=f/8*Math.PI*2,v=xe(4.5,16,2,6,76,1,2,6,1,Math.cos(p)*44,442,Math.sin(p)*44,-p);i.push(v)}const c=xt({radius:56,startAngle:0,arcAngle:Math.PI*2,width:12,height:12,bays:20});c.translate(0,478,0),i.push(c),s._addMesh(s._trackGeo(se(i)),a,e,!0),s._registerCircleDeck(0,0,520,14),s._registerCircleDeck(0,0,362,46);const d=[],h=[],m=[];for(let f=0;f<16;f++){const p=(f+.5)/16*Math.PI*2;h.push({x:Math.cos(p)*405,y:14,z:Math.sin(p)*405,yaw:-p}),f%2===0&&m.push({x:Math.cos(p)*352,y:46,z:Math.sin(p)*352,yaw:-p}),f%4===1&&d.push({x:Math.cos(p)*445,y:14,z:Math.sin(p)*445,yaw:-p,scale:1.2})}ao(s,e,{style:"western",archMat:a,radius:470,baseY:14,pavilionPositions:d,lanternPositions:h,statuePositions:m,humanDoorPositions:[{x:0,y:56,z:214,yaw:0},{x:0,y:56,z:-214,yaw:Math.PI}],deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:385,rOut:495,y:14}],treeCount:36,birdCount:34},o)}function cd(s,e,t,o){const a=s._createArchMat(t,{poolBounce:.45,microTileOn:.2}),i=s._createPoolWaterMat(t,420),n=[];n.push(ua(1150,1150,12,-48,42,0,6)),$s(s,e,i,0,13,0,980,980);for(let f=0;f<4;f++){const p=xe(68,560,62,560,16,4,1,0,6,0,4,280);p.rotateY(f/4*Math.PI*2),n.push(p)}n.push(xe(700,700,680,680,18,22,1,0,6,0,4,0));let r=22;for(let f=0;f<9;f++){const p=620-f*56,v=36,y=pn({width:p,depth:p,height:v,taludFrac:.46,taludSlope:15,tableroRecess:4.5,corniceOut:3.6,bevel:6,pilasterCount:Math.max(4,14-f)});y.translate(0,r,0),n.push(y),r+=v}for(let f=0;f<4;f++){const p=Lo({width:68,runLength:235,height:324,flightCount:9,stepsPerFlight:6,landingDepth:6,balustradeWidth:4.2,balustradeHeight:1.15,skirtDrop:-6});p.translate(0,22,326),p.rotateY(f/4*Math.PI*2),n.push(p);for(const v of[-1,1]){const y=xe(11,16,8,12,14,2.2,2,6,1,v*36,22,328);y.rotateY(f/4*Math.PI*2),n.push(y)}}for(const f of[-1,1]){const p=pn({width:58,depth:76,height:32,pilasterCount:4});p.translate(f*42,346,-12),n.push(p),n.push(xe(46,62,36,52,48,5,2,f<0?5:4,6,f*42,378,-12))}for(const f of[-1,1])for(const p of[-1,1]){const v=f*395,y=p*395;n.push(xe(190,190,178,178,16,10,1,0,6,v,4,y));for(let T=0;T<4;T++){const _=152-T*28,C=pn({width:_,depth:_,height:24,taludSlope:7,pilasterCount:6-T});C.translate(v,20+T*24,y),n.push(C)}}s._addMesh(s._trackGeo(se(n)),a,e,!0);const u=ht([{dr:-8,dy:-6,zone:6},{dr:8,dy:-6,zone:5},{dr:8,dy:6,zone:6},{dr:-8,dy:6,zone:1}],46,40,Math.PI*2,!1,0);u.rotateX(Math.PI*.5);const l=xe(28,28,18,18,16,6,1,5,6,0,-8,0),c=s._addMesh(s._trackGeo(se([u,l])),a,e,!0);c.position.set(0,442,-12),s._animables.push(f=>{c.rotation.z=f*.22}),s._registerBoxDeck(0,0,340,340,22),s._registerBoxDeck(0,0,82,82,346);const d=[],h=[],m=[];for(let f=0;f<16;f++){const p=f/16*Math.PI*2;d.push({x:Math.cos(p)*320,y:22,z:Math.sin(p)*320,yaw:-p}),f%4===0&&m.push({x:Math.cos(p+.35)*315,y:22,z:Math.sin(p+.35)*315,yaw:-p}),f<8&&h.push({x:Math.cos(p+.2)*435,y:12.9,z:Math.sin(p+.2)*435,yaw:p+Math.PI*.5})}ao(s,e,{style:"aztec",archMat:a,radius:440,baseY:22,pavilionPositions:m,lanternPositions:d,boatPositions:h,statuePositions:[{x:-38,y:346,z:48,yaw:0},{x:38,y:346,z:48,yaw:0}],humanDoorPositions:[{x:-42,y:346,z:26,yaw:0},{x:42,y:346,z:26,yaw:0}],deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:315,rOut:342,y:22}],treeCount:24,birdCount:30},o)}function ud(s,e,t,o){const a=s._createArchMat(t,{poolBounce:0,microTileOn:.25}),i=[];i.push(ua(1340,1340,10,-48,64,0,6));const n=Vi({baseWidth:600,height:530,steppedBaseH:54,steppedTiers:3,cleftWidth:42,capGap:24,capHeight:68,skirtDrop:-48,includeCap:!0});n.translate(0,0,-210),i.push(n);for(const l of[-1,1]){const c=Vi({baseWidth:215,height:190,steppedBaseH:24,steppedTiers:2,cleftWidth:16,capGap:10,capHeight:28,skirtDrop:-48,includeCap:!0});c.translate(l*440,0,-320),i.push(c)}i.push(xe(96,560,84,550,14,8,1,0,6,0,10,380));for(let l=0;l<6;l++){const c=140+l*30;for(let d=0;d<8;d++){const h=(d-3.5)*26,m=nt({height:54,rTop:3.8,rShaft:4.5,rBaseFlare:2.2,flareHeight:8,topFlare:2.8,topFlareHeight:7,radialSegs:14,heightSegs:8,flutingCount:12,flutingDepth:.45,zoneVal:0});m.translate(h,24,c),i.push(m)}i.push(xe(210,8,206,8,9,1.5,1,6,1,0,78,c))}for(const l of[340,560]){for(const c of[-1,1])i.push(xe(92,42,68,28,108,6,1,0,6,c*74,10,l));i.push(xe(76,30,72,26,22,4,1,6,3,0,64,l))}for(let l=0;l<6;l++){const c=155+l*86,d=135+l%2*32;for(const h of[-1,1]){const m=h*(115+l%2*22);i.push(xe(24,24,19,19,18,3,1,0,1,m,10,c)),i.push(xe(15,15,7,7,d,1.5,1,1,0,m,28,c)),i.push(xe(7.5,7.5,.5,.5,18,.5,1,6,5,m,28+d,c))}}s._addMesh(s._trackGeo(se(i)),a,e,!0),s._registerBoxDeck(0,0,650,650,10),s._registerBoxDeck(0,380,42,275,24);const r=[],u=[];for(let l=0;l<10;l++){const c=130+l*52;r.push({x:-34,y:24,z:c,yaw:Math.PI*.5}),r.push({x:34,y:24,z:c,yaw:-Math.PI*.5}),l%2===0&&(u.push({x:-24,y:24,z:c,yaw:Math.PI*.5}),u.push({x:24,y:24,z:c,yaw:-Math.PI*.5}))}ao(s,e,{style:"egyptian",archMat:a,radius:520,baseY:10,lanternPositions:r,statuePositions:u,pavilionPositions:[{x:-195,y:10,z:450,yaw:0},{x:195,y:10,z:450,yaw:0},{x:-210,y:10,z:220,yaw:0},{x:210,y:10,z:220,yaw:0}],humanDoorPositions:[{x:0,y:24,z:340,yaw:0},{x:0,y:24,z:560,yaw:0}],deckAreas:[{shape:"box",cx:-280,cz:350,hx:140,hz:220,y:10},{shape:"box",cx:280,cz:350,hx:140,hz:220,y:10}],treeCount:30,birdCount:28},o)}function dd(s,e,t,o){const a=s._createArchMat(t,{poolBounce:.55,microTileOn:.25}),i=s._createPoolWaterMat(t,340),n=[],r=[];n.push(ua(1060,1060,12,-48,38,0,6)),r.push(us(0,13,0,920,920)),n.push(xe(760,760,740,740,18,24,1,0,6,0,4,0));const u=[0,5,4,3,1,5,6],l=[];let c=22;for(let h=0;h<7;h++){const m=660-h*76,f=48+(h===0?12:0);if(n.push(xe(m,m,m-26,m-26,f,14,1,u[h],6,0,c,0)),h>=1&&h<=5){const v=m*.56;for(let T=0;T<4;T++){const _=xe(v,38,v+10,44,14,4,1,0,6,0,c+f-14,m*.48);_.rotateY(T/4*Math.PI*2),n.push(_)}r.push(us(0,c+f+.4,m*.48,v*.72,24));const y=Mo(new Yo(v*.34,f),0);y.translate(0,c+f*.5,m*.5+22),r.push(y)}const p=c+f;l.push({shape:"box",cx:0,cz:0,hx:m*.44,hz:m*.44,y:p}),s._registerBoxDeck(0,0,m*.46,m*.46,p),c=p}Yr(s,e,i,r),n.push(xe(128,128,114,114,58,8,2,5,6,0,c,0)),n.push(xe(96,96,34,34,32,12,1,6,5,0,c+58,0));const d=Lo({width:64,runLength:210,height:170,flightCount:4,stepsPerFlight:10,landingDepth:12,balustradeHeight:1.15});d.translate(0,22,410),n.push(d);for(const h of[-1,1]){const m=Lo({width:38,runLength:145,height:60,flightCount:2,stepsPerFlight:10,landingDepth:10,balustradeHeight:1.15});m.rotateY(h*Math.PI*.5),m.translate(h*195,22,345),n.push(m)}for(let h=0;h<4;h++){const m=xe(58,160,54,160,18,4,1,5,6,0,4,420);m.rotateY(h/4*Math.PI*2),n.push(m)}s._addMesh(s._trackGeo(se(n)),a,e,!0),ao(s,e,{style:"babylon",archMat:a,radius:420,baseY:22,deckAreas:l.slice(0,5),pavilionPositions:[{x:-165,y:22,z:325,yaw:0},{x:165,y:22,z:325,yaw:0},{x:-135,y:178,z:185,yaw:0},{x:135,y:178,z:185,yaw:0}],boatPositions:[{x:-240,y:12.9,z:420,yaw:.4},{x:240,y:12.9,z:420,yaw:-.4}],treeCount:48,birdCount:30},o)}function hd(s,e,t,o){const a=s._createArchMat(t,{poolBounce:.58,microTileOn:.3}),i=s._createPoolWaterMat(t,480),n=[];n.push(ua(1180,1180,14,-48,32,0,6)),$s(s,e,i,0,15,0,980,980);for(let l=0;l<4;l++){const c=xe(54,480,48,480,18,4,1,0,6,0,6,330);c.rotateY(l/4*Math.PI*2),n.push(c)}const r=[{w:640,h:28,y0:14},{w:440,h:36,y0:42},{w:260,h:42,y0:78}];for(const l of r){n.push(xe(l.w,l.w,l.w-16,l.w-16,l.h,12,2,0,6,0,l.y0,0));for(let c=0;c<4;c++){const d=xe(42,42,16,16,62,6,4,1,6,0,l.y0+l.h-4,l.w*.45);d.rotateY(c/4*Math.PI*2),n.push(d)}s._registerBoxDeck(0,0,l.w*.46,l.w*.46,l.y0+l.h)}for(let l=0;l<4;l++){const c=Lo({width:44,runLength:215,height:106,flightCount:3,stepsPerFlight:12,landingDepth:14,balustradeHeight:1.15});c.translate(0,14,335),c.rotateY(l/4*Math.PI*2),n.push(c)}const u=[{x:0,z:0,w:96,h:355},{x:-86,z:-86,w:62,h:235},{x:86,z:-86,w:62,h:235},{x:-86,z:86,w:62,h:235},{x:86,z:86,w:62,h:235}];for(const l of u){let d=120;for(let m=0;m<6;m++){const f=m/6,p=l.w*(1-f*.68),v=l.h/6;n.push(xe(p,p,p*.78,p*.78,v,p*.14,2,m%2===0?0:1,6,l.x,d,l.z)),d+=v}const h=nt({height:l.h*.16,rTop:1.2,rShaft:l.w*.1,rBaseFlare:l.w*.08,flareHeight:12,radialSegs:12,heightSegs:6,zoneVal:6});h.translate(l.x,d-4,l.z),n.push(h)}s._addMesh(s._trackGeo(se(n)),a,e,!0),ao(s,e,{style:"khmer",archMat:a,radius:420,baseY:14,pavilionPositions:[{x:-190,y:42,z:190,yaw:0},{x:190,y:42,z:190,yaw:0},{x:-190,y:42,z:-190,yaw:Math.PI},{x:190,y:42,z:-190,yaw:Math.PI}],boatPositions:[{x:-340,y:14.9,z:360,yaw:.6},{x:340,y:14.9,z:-360,yaw:-.5},{x:-350,y:14.9,z:-340,yaw:1.1}],humanDoorPositions:[{x:0,y:120,z:112,yaw:0},{x:0,y:120,z:-112,yaw:Math.PI}],deckAreas:[{shape:"box",cx:-245,cz:0,hx:55,hz:220,y:42},{shape:"box",cx:245,cz:0,hx:55,hz:220,y:42}],treeCount:34,birdCount:32},o)}function md(s,e,t,o){const a=s._createArchMat(t,{poolBounce:.65,microTileOn:.3}),i=s._createPoolWaterMat(t,140),n=[],r=304,u=280,l=[[0,385,980,210],[0,-385,980,210],[-385,0,210,560],[385,0,210,560]];for(const[f,p,v,y]of l)n.push(xe(v+96,y+96,v,y,r+48,20,4,0,6,f,-48,p));for(let f=0;f<4;f++)for(let p=-3;p<=3;p++){const v=xe(42,86,24,34,r+48,6,3,1,6,p*112,-48,502);v.rotateY(f/4*Math.PI*2),n.push(v)}const c=10,d=[];for(let f=0;f<c;f++){const v=r-f*30-30,y=270-f*21,T=24,_=y*2+T*2;n.push(xe(_,T,_,T,32,2,1,f%2===0?0:1,6,0,v,y+T*.5)),n.push(xe(_,T,_,T,32,2,1,f%2===0?0:1,6,0,v,-y-T*.5)),n.push(xe(T,y*2,T,y*2,32,2,1,f%2===0?0:1,6,-y-T*.5,v,0)),n.push(xe(T,y*2,T,y*2,32,2,1,f%2===0?0:1,6,y+T*.5,v,0));const C=Math.max(2,6-Math.floor(f/2));for(let P=0;P<4;P++)for(let b=0;b<C;b++){const g=((b+.5)/C-.5)*(y*1.55);for(const x of[-1,1]){const w=Lo({width:11,runLength:26,height:30,flightCount:1,stepsPerFlight:10,landingDepth:0,balustradeWidth:.9,balustradeHeight:1.15,skirtDrop:-4});w.rotateY(x*Math.PI*.5),w.translate(g+x*13,v,y-6),w.rotateY(P/4*Math.PI*2),n.push(w)}}f===0&&(d.push({shape:"box",cx:0,cz:385,hx:460,hz:95,y:r}),d.push({shape:"box",cx:0,cz:-385,hx:460,hz:95,y:r}))}n.push(xe(210,210,195,195,52,12,1,0,6,0,-48,0)),$s(s,e,i,0,9,0,155,155),n.push(xe(36,36,30,30,22,4,2,1,6,0,4,0));for(let f=0;f<4;f++){for(let v=-5;v<=5;v++){const y=nt({height:26,rTop:2.2,rShaft:2.6,rBaseFlare:1.2,flareHeight:4,radialSegs:12,heightSegs:6,zoneVal:1});y.translate(v*46,r,295),y.rotateY(f/4*Math.PI*2),n.push(y)}const p=xe(540,28,548,32,9,3,1,6,1,0,r+26,295);p.rotateY(f/4*Math.PI*2),n.push(p)}s._addMesh(s._trackGeo(se(n)),a,e,!0),s._registerBoxDeck(0,385,480,100,r),s._registerBoxDeck(0,-385,480,100,r),s._registerBoxDeck(-385,0,100,280,r),s._registerBoxDeck(385,0,100,280,r),s._registerBoxDeck(0,0,16,16,26);const h=[],m=[];for(let f=0;f<4;f++){const p=f/4*Math.PI*2,v=Math.cos(p),y=Math.sin(p);h.push({x:v*335-y*140,y:r,z:y*335+v*140,yaw:-p}),h.push({x:v*335+y*140,y:r,z:y*335-v*140,yaw:-p});for(let T=-3;T<=3;T++)m.push({x:v*282-y*T*65,y:r,z:y*282+v*T*65,yaw:-p})}ao(s,e,{style:"indian",archMat:a,radius:360,baseY:u+24,pavilionPositions:h,lanternPositions:m,humanDoorPositions:[{x:0,y:r,z:300,yaw:0},{x:0,y:r,z:-300,yaw:Math.PI}],deckAreas:d,treeCount:32,birdCount:30},o)}function pd(s,e,t,o){const a=s._createArchMat(t,{poolBounce:0,microTileOn:.15}),i=[];i.push(xe(960,340,940,330,275,18,2,0,6,0,-265,-110));for(let d=0;d<9;d++){const h=(d-4)*106;i.push(xe(48,128,34,72,275,7,3,4,1,h,-265,36))}i.push(xe(940,210,860,165,710,32,3,4,0,0,-265,-260));for(const d of[-1,1])i.push(xe(260,240,220,210,460,24,3,4,1,d*330,-48,-145));const n=Us({width:280,depth:74,colHeight:122,colCount:6,colRows:2,colRadius:6.4,pedimentHeight:42,entablatureHeight:24,stepsHeight:14,flutingCount:14,zoneMain:4,zoneTrim:6,zoneRecess:3});n.translate(0,10,-145),i.push(n),i.push(xe(54,24,50,22,92,3,1,3,6,0,24,-172));for(const d of[-1,1]){const h=Us({width:82,depth:48,colHeight:84,colCount:4,colRows:1,colRadius:3.8,pedimentHeight:26,entablatureHeight:14,stepsHeight:6,flutingCount:12,zoneMain:4,zoneTrim:6,zoneRecess:3});h.translate(d*92,208,-155),i.push(h)}i.push(xe(86,86,80,80,14,18,1,0,6,0,206,-145));for(let d=0;d<8;d++){const h=d/8*Math.PI*2,m=nt({height:82,rTop:3.2,rShaft:3.8,rBaseFlare:1.8,flareHeight:8,radialSegs:12,heightSegs:6,flutingCount:12,flutingDepth:.4,zoneVal:4});m.translate(Math.cos(h)*32,220,-145+Math.sin(h)*32),i.push(m)}const r=nt({height:62,rTop:4.5,rShaft:28,rBaseFlare:12,flareHeight:16,radialSegs:20,heightSegs:10,zoneVal:6});r.translate(0,302,-145),i.push(r);const u=Lo({width:68,runLength:62,height:14,flightCount:1,stepsPerFlight:14,landingDepth:0,balustradeHeight:1.15});u.translate(0,10,-45),i.push(u),s._addMesh(s._trackGeo(se(i)),a,e,!0),s._registerBoxDeck(0,-110,460,155,10);const l=[],c=[];for(let d=-430;d<=430;d+=48)l.push({ax:d,az:48,bx:d+36,bz:48,y:10}),c.push({x:d,y:10,z:38,yaw:0});ao(s,e,{style:"petra",archMat:a,radius:360,baseY:10,railingSegments:l,lanternPositions:c,statuePositions:[{x:-58,y:10,z:-28,yaw:0},{x:58,y:10,z:-28,yaw:0}],pavilionPositions:[{x:-165,y:10,z:-20,yaw:0},{x:165,y:10,z:-20,yaw:0}],humanDoorPositions:[{x:0,y:24,z:-158,yaw:0}],deckAreas:[{shape:"box",cx:0,cz:-20,hx:170,hz:55,y:10}],treeCount:18,birdCount:26},o)}function fd(s,e,t,o){const a=s._createArchMat(t,{poolBounce:.55,microTileOn:.25}),i=s._createPoolWaterMat(t,360),n=[];n.push(ua(1080,1180,14,-48,42,0,6)),Yr(s,e,i,[us(0,14.8,355,110,320),us(0,14.8,355,420,76)]),n.push(xe(420,420,405,405,174,88,1,0,6,0,14,-60));const r=ht([{dr:-18,dy:188,zone:5},{dr:14,dy:188,zone:5},{dr:16,dy:224,zone:6},{dr:-18,dy:224,zone:3}],182,56,Math.PI*2,!1,0);r.translate(0,0,-60),n.push(r);const u=Hr({radius:192,height:235,thickness:16,oculusRadius:10,ribCount:24,cofferRings:4,cofferCols:20,steppedRings:3,radialSegs:56,latSegs:18,zoneOuter:5,zoneRib:6,zoneCoffer:3,zoneOculus:6});u.translate(0,218,-60),n.push(u);const l=nt({height:64,rTop:1.5,rShaft:5.5,rBaseFlare:8,flareHeight:16,radialSegs:14,heightSegs:8,zoneVal:6});l.translate(0,448,-60),n.push(l);for(let d=0;d<4;d++){const h=d/4*Math.PI*2,m=[];for(const v of[-1,1])m.push(xe(36,56,34,52,184,4,1,5,6,v*74,14,215));m.push(xe(184,56,184,56,36,4,1,5,6,0,178,215)),m.push(xe(112,16,112,16,164,2,1,3,6,0,14,182));const f=5;for(let v=0;v<f;v++){const y=112+v*13.5,T=7-v,_=102-v*14,C=_/T,P=192+v*4.5;for(let b=0;b<T;b++){const g=((b+.5)/T-.5)*_;m.push(xe(C*.92,12,C*1.18,16,13,1.5,2,v%2===0?6:1,3,g,y,P))}}const p=se(m);p.translate(0,0,-60),p.rotateY(h),n.push(p)}for(const d of[-1,1])for(const h of[-1,1]){const m=d*275,f=h*275-60;n.push(xe(42,42,34,34,44,6,1,5,6,m,14,f));const p=nt({height:315,rTop:11,rShaft:14,rBaseFlare:6,flareHeight:24,topFlare:6,topFlareHeight:16,radialSegs:16,heightSegs:12,flutingCount:16,flutingDepth:.65,zoneVal:0});p.translate(m,58,f),n.push(p),n.push(xe(38,38,42,42,14,8,2,6,3,m,355,f)),n.push(xe(22,22,6,6,48,5,2,5,6,m,372,f))}s._addMesh(s._trackGeo(se(n)),a,e,!0),s._registerBoxDeck(0,0,520,570,14);const c=[];for(let d=0;d<10;d++){const h=200+d*34;c.push({x:-64,y:14,z:h,yaw:0}),c.push({x:64,y:14,z:h,yaw:0})}ao(s,e,{style:"persian",archMat:a,radius:440,baseY:14,lanternPositions:c,pavilionPositions:[{x:-165,y:14,z:360,yaw:0},{x:165,y:14,z:360,yaw:0},{x:-245,y:14,z:240,yaw:0},{x:245,y:14,z:240,yaw:0}],humanDoorPositions:[{x:0,y:14,z:132,yaw:0}],deckAreas:[{shape:"box",cx:-195,cz:360,hx:110,hz:140,y:14},{shape:"box",cx:195,cz:360,hx:110,hz:140,y:14}],treeCount:36,birdCount:30},o)}function vd(s,e,t,o){const a=s._createArchMat(t,{poolBounce:0,microTileOn:0}),i=[];i.push(ua(1120,1240,16,-48,64,0,6)),i.push(xe(116,480,110,476,195,8,2,0,1,0,16,0)),i.push(xe(114,478,8,460,84,3,1,1,6,0,211,0)),i.push(xe(340,102,332,96,190,8,2,0,1,0,16,-20)),i.push(xe(334,98,310,8,80,3,1,1,6,0,206,-20));for(const c of[-1,1])i.push(xe(48,440,44,434,104,6,1,0,1,c*78,16,0));for(let c=0;c<14;c++){const d=-205+c*32;if(!(Math.abs(d+20)<58))for(const h of[-1,1])i.push(Gn(h*54,h*145,16,190,d,5.2)),i.push(Gn(h*56,h*145,16,145,d,4.4))}for(const c of[-1,1]){const d=c*74;i.push(xe(72,72,58,58,290,10,4,0,1,d,16,240)),i.push(xe(48,48,42,42,74,8,2,3,6,d,306,240)),i.push(xe(42,42,3,3,118,6,3,6,1,d,380,240));for(const h of[-1,1])for(const m of[-1,1])i.push(xe(10,10,1.5,1.5,42,2,1,6,1,d+h*24,306,240+m*24))}i.push(xe(64,64,46,46,110,12,2,1,6,0,240,-20)),i.push(xe(42,42,2.5,2.5,195,8,3,6,1,0,350,-20));const n=(c,d,h,m)=>{const f=ht([{dr:-5,dy:-4,zone:6},{dr:5,dy:-4,zone:1},{dr:5,dy:4,zone:6},{dr:-5,dy:4,zone:1}],36,32,Math.PI*2,!1,0);f.rotateX(Math.PI*.5);const p=xe(66,6,66,6,66,18,1,3,5,0,-33,0),v=se([f,p]);v.rotateY(m),v.translate(c,d,h),i.push(v)};n(0,148,242,0),n(-172,142,-20,Math.PI*.5),n(172,142,-20,Math.PI*.5);const r=Lo({width:72,runLength:56,height:16,flightCount:2,stepsPerFlight:8,landingDepth:8,balustradeHeight:1.15});r.translate(0,16,315),i.push(r),s._addMesh(s._trackGeo(se(i)),a,e,!0),s._registerBoxDeck(0,0,540,600,16);const u=[];for(let c=0;c<64;c++){const d=c/64*Math.PI*2*2+o()*.25,h=235+o()*270,m=Math.cos(d)*h,f=Math.sin(d)*h;Math.abs(m)<165&&Math.abs(f)<265||Math.abs(m)<205&&Math.abs(f+20)<95||Math.abs(m)<60&&f>240||u.push({x:m,y:16,z:f,yaw:Math.floor(o()*4)*Math.PI/2,scale:.85+o()*.55})}const l=[];for(let c=0;c<12;c++){const d=290+c*26;l.push({x:-44,y:16,z:d,yaw:0}),l.push({x:44,y:16,z:d,yaw:0})}ao(s,e,{style:"gothic",archMat:a,radius:480,baseY:16,pavilionPositions:u,lanternPositions:l,humanDoorPositions:[{x:0,y:32,z:244,yaw:0},{x:-32,y:32,z:244,yaw:0},{x:32,y:32,z:244,yaw:0}],flagpolePositions:[{x:-64,y:16,z:340,yaw:0},{x:64,y:16,z:340,yaw:0},{x:-64,y:16,z:420,yaw:0},{x:64,y:16,z:420,yaw:0}],deckAreas:[{shape:"annulus",cx:0,cz:0,rIn:270,rOut:510,y:16}],treeCount:28,birdCount:42},o)}function gd(s,e,t,o,a=null){const i=nd(a),n=rd(e,o);switch(e){case"imperial_celestial_palace":ji(s,t,n,i);break;case"olympian_pantheon_acropolis":ld(s,t,n,i);break;case"aztec_solar_teocalli":cd(s,t,n,i);break;case"giza_solar_pyramid_complex":ud(s,t,n,i);break;case"babylon_hanging_ziggurat":dd(s,t,n,i);break;case"khmer_angkor_mandala":hd(s,t,n,i);break;case"indian_inverted_stepwell":md(s,t,n,i);break;case"petra_canyon_sanctuary":pd(s,t,n,i);break;case"persian_muqarnas_dome":fd(s,t,n,i);break;case"gothic_cathedral_citadel":vd(s,t,n,i);break;default:ji(s,t,n,i);break}}const Ts=new We,Ma=new $e,Ro=new B,Ps=new B,Sa=new B(0,1,0),Xi=new J(1.05,1,.94),Qi=new J(.28,.42,.62),Ki=new J(.14,.16,.18);function ns(s,e){return s instanceof J?s.clone():typeof s=="number"||typeof s=="string"?new J(s):new J(e)}function yd(s){let e=s>>>0||1;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function $r(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}const bd={ivory_travertine:0,monolith_obsidian:1,aerospace_titanium:2,sacred_celadon_gold:3,imperial_vermilion_jade:4,pentelic_marble_bronze:5,obsidian_jade_limestone:6,giza_sandstone_electrum:7};function xd(s,e,t,o){const a=(s==null?void 0:s.variant)||{},i=a.materialEthos||"ivory_travertine",n=Number.isFinite(a.materialEthosIndex)?a.materialEthosIndex:bd[i]??0,r=a.complexityPole||"minimal_pure",u=Number.isFinite(a.complexity)?Q.clamp(Number(a.complexity),.05,1):r==="minimal_pure"?.14:r==="tectonic_layered"?.84:.48;return{seedInt:Number.isFinite(a.seedInt)?a.seedInt:$r(String((s==null?void 0:s.type)||"surf")),eraState:a.eraState||"pristine",materialEthos:i,materialEthosIndex:n,complexityPole:r,complexity:u,curvaturePole:a.curvaturePole||"catenary_curved",repetitionPole:a.repetitionPole||"staggered_ensemble",tierCount:Q.clamp(Math.round(a.tierCount??3),1,5),symmetry:Q.clamp(Math.round(a.symmetry??8),3,16),completeness:Q.clamp(Number(a.completeness??.92),.32,1),aspectScale:Q.clamp(Number(a.aspectScale??1),.68,1.48),damageRatio:Q.clamp(Number(a.damageRatio??0),0,.8),beamIntensity:Q.clamp(Number(a.beamIntensity??.35),0,1.5),secondaryColor:ns(a.secondaryColor,t),accentGlowColor:ns(a.accentGlowColor,o),primaryColor:e}}const _d=`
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
`,wd=`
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

${$o}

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
`,Md=`
#include <common>
#include <logdepthbuf_pars_vertex>

varying vec3 vWorldPos;
varying vec3 vStructPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

void main() {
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
`,Sd=`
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

${$o}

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

  float cA = causticLayer(refracted * 0.11 + vec2(uTime * 0.10, -uTime * 0.07), uTime * 1.05);
  float cB = causticLayer(refracted * 0.19 - vec2(uTime * 0.08, uTime * 0.12), uTime * 1.32 + 2.1);
  float caustics = clamp((cA * 0.65 + cB * 0.55) * 1.40, 0.0, 1.20) * (1.0 - smoothstep(420.0, 1600.0, distCam));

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

  vec3 H = normalize(L + V);
  float sunSpec = (pow(max(dot(N, H), 0.0), 160.0) * 1.9 + pow(max(dot(N, H), 0.0), 28.0) * 0.24) * csmShadow;

  float wallEdge = smoothstep(0.95, 1.0, radialNorm);
  vec3 col = mix(bedCol, skyRefl, fresnel) + uSunColor * sunSpec * max(dot(N0, L), 0.15);
  vec3 foamLit = clamp(uSunColor * 0.55 * mix(0.35, 1.0, csmShadow) + uSkyColor * 1.10, vec3(0.08), vec3(1.25));
  col = mix(col, vec3(0.88, 0.97, 0.99) * foamLit, wallEdge * 0.45);

  gl_FragColor = vec4(col, 1.0);
  #include <logdepthbuf_fragment>
}
`,Cd=`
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
`,Td=`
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
`,Pd=`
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
`,Ad=`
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
`;class kd{constructor(){this.group=new Me,this.group.name="SurfaceMegastructureRig",this._materials=[],this._geometries=[],this._animables=[],this._decks=[],this._anchorX=0,this._anchorZ=-1040,this._yaw=0,this._scale=1,this._baseGroundY=0,this._baseRadius=4600,this._isSphericalAnchor=!1,this._isRingworld=!1,this._anchorPos=new B,this._upNormal=new B(0,1,0),this._rootQuat=new $e,this._invRootQuat=new $e,this._landmarkGroup=null,this._csmUniforms=null}setCsmUniforms(e){this._csmUniforms=e||null}_trackGeo(e){return Mo(e,0),this._geometries.push(e),e}_trackMat(e){return this._materials.push(e),e}_addMesh(e,t,o,a=!0){var n;const i=new Re(e,t);return a&&(i.frustumCulled=!1),t.transparent||(i.castShadow=!((n=t.userData)!=null&&n.isWater),i.receiveShadow=!0),o.add(i),i}_addInstanced(e,t,o,a,i=!0){var r;const n=new Do(e,t,o);return i&&(n.frustumCulled=!1),t.transparent||(n.castShadow=!((r=t.userData)!=null&&r.isWater),n.receiveShadow=!0),a.add(n),n}_createArchMat(e,t={}){const{poolBounce:o=0,microTileOn:a=1,side:i=la}=t,n=this._csmUniforms||{};return this._trackMat(new Ee({vertexShader:_d,fragmentShader:wd,side:i,uniforms:{...n,uTime:{value:0},uSunDir:{value:new B(.3,.7,-.6).normalize()},uSunColor:{value:new J(1.05,1,.94)},uSkyColor:{value:new J(.28,.42,.62)},uGroundColor:{value:new J(.14,.16,.18)},uFogColor:{value:new J(7252688)},uHaze:{value:1},uEthosIndex:{value:e.materialEthosIndex},uComplexity:{value:e.complexity},uPoolBounce:{value:o},uMicroTileOn:{value:a}}}))}_createPoolWaterMat(e,t=180){const o=e.materialEthos==="monolith_obsidian",a=e.materialEthos==="sacred_celadon_gold",i=o?new J(2386812):a?new J(5428932):new J(5170924),n=o?new J(731708):a?new J(1472628):new J(1418428),r=this._csmUniforms||{},u=new Ee({vertexShader:Md,fragmentShader:Sd,uniforms:{...r,uTime:{value:0},uSunDir:{value:new B(.3,.7,-.6).normalize()},uSunColor:{value:new J(1.05,1,.94)},uSkyColor:{value:new J(.28,.42,.62)},uFogColor:{value:new J(7913702)},uShallowColor:{value:i},uDeepColor:{value:n},uPoolRadius:{value:t}}});return u.userData.isWater=!0,this._trackMat(u)}_createRibbonMat(e,t=.74){const o=e.materialEthos==="monolith_obsidian"?new J(5923438):e.materialEthos==="aerospace_titanium"?new J(10265774):e.materialEthos==="sacred_celadon_gold"?new J(12101250):new J(12433840);return this._trackMat(new Ee({vertexShader:Cd,fragmentShader:Td,transparent:!0,depthWrite:!1,side:ze,uniforms:{uRibbonColor:{value:o},uSkyTint:{value:new J(10012910)},uSunDir:{value:new B(.3,.7,-.6).normalize()},uSunColor:{value:new J(1.05,1,.94)},uSkyColor:{value:new J(.28,.42,.62)},uGroundColor:{value:new J(.14,.16,.18)},uHaze:{value:1},uOpacity:{value:t}}}))}_createPlumeMat(e,t=.9){return this._trackMat(new Ee({vertexShader:Pd,fragmentShader:Ad,transparent:!0,depthWrite:!1,blending:Be,side:ze,uniforms:{uTime:{value:0},uBeamColor:{value:ns(e,7391487)},uIntensity:{value:t}}}))}_registerCircleDeck(e,t,o,a){this._decks.push({shape:"circle",cx:e,cz:t,r:o,localY:a})}_registerBoxDeck(e,t,o,a,i){this._decks.push({shape:"box",cx:e,cz:t,hx:o,hz:a,localY:i})}_registerAnnulusDeck(e,t,o,a,i){this._decks.push({shape:"annulus",cx:e,cz:t,rIn:o,rOut:a,localY:i})}build(e,t=0){this.dispose();const o=e==null?void 0:e.surfaceMegastructure;if(!o||!o.type)return;const a=Cn(o.type)||"liminal_pool_viaduct";this._anchorX=typeof o.anchorX=="number"?o.anchorX:-380,this._anchorZ=typeof o.anchorZ=="number"?o.anchorZ:-1040,this._yaw=typeof o.yaw=="number"?o.yaw:0,this._scale=typeof o.scale=="number"&&o.scale>0?o.scale:1,this._isRingworld=(e==null?void 0:e.worldType)==="ringworld_interior";const i=new Me;t&&typeof t=="object"&&t.position?(this._isSphericalAnchor=!0,this._anchorPos.copy(t.position),t.upNormal?this._upNormal.copy(t.upNormal).normalize():this._upNormal.copy(this._anchorPos).normalize(),this._baseRadius=Number.isFinite(t.groundRadius)?t.groundRadius:this._anchorPos.length(),this._baseGroundY=this._baseRadius,t.tangentQuat?this._rootQuat.copy(t.tangentQuat):this._rootQuat.setFromUnitVectors(Sa,this._upNormal),Ma.setFromAxisAngle(Sa,this._yaw),this._rootQuat.multiply(Ma),this._invRootQuat.copy(this._rootQuat).invert(),i.position.copy(this._anchorPos),i.quaternion.copy(this._rootQuat)):(this._isSphericalAnchor=!1,this._baseGroundY=typeof t=="number"?t:0,this._anchorPos.set(this._anchorX,this._baseGroundY,this._anchorZ),this._upNormal.set(0,1,0),this._rootQuat.setFromAxisAngle(Sa,this._yaw),this._invRootQuat.copy(this._rootQuat).invert(),this._baseRadius=this._baseGroundY,i.position.copy(this._anchorPos),i.quaternion.copy(this._rootQuat)),i.scale.setScalar(this._scale),this.group.add(i),this._landmarkGroup=i;const n=ns(o.primaryColor,15263456),r=n.clone().multiplyScalar(.5),u=ns(o.glowColor,8444159),l=xd(o,n,r,u),c=yd($r(`${(e==null?void 0:e.seed)||"cosmos"}_${a}_${l.seedInt}`));if(sd.includes(a))gd(this,a,i,l,c);else if(P0.includes(a))Q0(this,a,i,l,c);else if(J0.includes(a))Mu(this,a,i,l);else{let d=null;switch(a){case"liminal_pool_viaduct":d=this._buildLiminalPoolViaduct(i,l,c);break;case"ivory_catenary_spire":d=this._buildIvoryCatenarySpire(i,l,c);break;case"cliff_monolith_sanctuary":d=this._buildCliffMonolithSanctuary(i,l,c);break;case"planetary_engine_thruster":d=this._buildPlanetaryEngineThruster(i,l,c);break;case"blame_abyssal_wall":d=this._buildBlameAbyssalWall(i,l,c);break;case"space_elevator_anchor":d=this._buildSpaceElevatorAnchor(i,l,c);break;case"ancient_stargate_ruin":d=this._buildAncientStargateRuin(i,l,c);break;case"crashed_oneill_wreck":d=this._buildCrashedONeillWreck(i,l,c);break;default:d=this._buildLiminalPoolViaduct(i,l,c);break}d&&Zu(this,i,a,d,c)}}_buildLiminalPoolViaduct(e,t,o){const a=this._createArchMat(t,{poolBounce:.92,microTileOn:1}),i=this._createPoolWaterMat(t,215),n=[],r=[{cx:0,cz:0,r:215,deckY:12,waterY:9.5},{cx:-275,cz:-145,r:155,deckY:20,waterY:17.5},{cx:285,cz:-120,r:135,deckY:16,waterY:13.5}];for(const h of r){const m=[{dr:-14,dy:-48,zone:0},{dr:36,dy:-48,zone:0},{dr:32,dy:h.deckY-3,zone:0},{dr:26,dy:h.deckY,zone:6},{dr:-6,dy:h.deckY,zone:6},{dr:-10,dy:h.deckY-2,zone:0},{dr:-10,dy:h.waterY-12,zone:0}],f=ht(m,h.r,64,Math.PI*2,!1,0);f.translate(h.cx,0,h.cz),n.push(f);const p=oe({wBot:h.r*1.98,dBot:h.r*1.98,wTop:h.r*1.96,dTop:h.r*1.96,height:44,bevel:42,tiers:1,zoneFace:0,zoneBevel:0});p.translate(h.cx,-46,h.cz),n.push(p);const v=this._trackGeo(new ya(h.r-4,64));v.rotateX(-Math.PI*.5),this._addMesh(v,i,e,!0).position.set(h.cx,h.waterY,h.cz),this._registerAnnulusDeck(h.cx,h.cz,h.r-6,h.r+32,h.deckY)}const u=(h,m,f,p,v,y)=>{const T=[];for(let _=0;_<v;_++){const C=_/v*Math.PI*2+y;T.push(new B(Math.cos(C)*h,f+Math.sin(C*2+y)*p,Math.sin(C)*m-45))}return T},l=u(375,290,135,10,12,.15);n.push(ka({points3D:l,deckWidth:34,deckDepth:12,parapetHeight:1.15,parapetThick:.45,lengthSegs:96,closed:!0}));const c=u(265,225,215,14,12,.85);n.push(ka({points3D:c,deckWidth:26,deckDepth:10,parapetHeight:1.15,parapetThick:.45,lengthSegs:88,closed:!0}));for(let h=0;h<l.length;h+=2){const m=l[h],f=m.y-6+48,p=nt({height:f,rTop:14,rShaft:12.5,rBaseFlare:26,flareHeight:54,topFlare:9,topFlareHeight:22,radialSegs:28,heightSegs:22,zoneVal:0});p.translate(m.x,-48,m.z),n.push(p)}for(let h=1;h<c.length;h+=2){const m=c[h],f=m.y-5+48,p=nt({height:f,rTop:12.5,rShaft:11.5,rBaseFlare:24,flareHeight:58,topFlare:8,topFlareHeight:20,radialSegs:28,heightSegs:22,zoneVal:0});p.translate(m.x,-48,m.z),n.push(p)}for(let h=0;h<12;h++){const m=h/12*Math.PI*2+.14,f=445+h%2*18,p=315+h%3*32+o()*18,v=Math.cos(m)*f,y=Math.sin(m)*f,T=oe({wBot:46,dBot:46,wTop:34,dTop:34,height:82,bevel:6,tiers:2,setbackRatio:.86,zoneFace:0,zoneBevel:6});T.translate(v,-48,y),n.push(T);const _=nt({height:p+48,rTop:7.5,rShaft:13.5,rBaseFlare:18,flareHeight:62,radialSegs:24,heightSegs:16,flutingCount:12,flutingDepth:1.2,zoneVal:h%3===0?6:0});_.translate(v,-48,y),n.push(_)}for(const h of[l,c])for(let m=0;m<h.length;m+=2){const f=h[m],p=h[(m+1)%h.length],v=p.clone().sub(f),y=v.length();f.clone().add(p).multiplyScalar(.5);const T=_t({length:y,width:14,depth:12,bays:8,chordThick:1.5});T.applyQuaternion(new $e().setFromUnitVectors(Sa,v.clone().normalize())),T.translate(f.x,f.y-11,f.z),n.push(T)}const d=oe({wBot:86,dBot:86,wTop:54,dTop:54,height:76,bevel:10,tiers:3,setbackRatio:.82,zoneFace:0,zoneBevel:6});d.translate(0,-48,0),n.push(d);for(const h of[{r:58,y:82,rx:.35,rz:.22},{r:44,y:82,rx:-.42,rz:-.28}]){const m=xt({radius:h.r,startAngle:0,arcAngle:Math.PI*2,width:10,height:10,bays:18});m.rotateX(h.rx),m.rotateZ(h.rz),m.translate(0,h.y,0),n.push(m)}return this._registerAnnulusDeck(0,-45,315,395,135),this._registerAnnulusDeck(0,-45,225,285,215),this._addMesh(this._trackGeo(se(n)),a,e,!0),a}_buildIvoryCatenarySpire(e,t,o){const a=this._createArchMat(t,{poolBounce:.18,microTileOn:1}),i=this._createRibbonMat(t,.78),n=[],r=[{dr:-540,dy:-48,zone:0},{dr:540,dy:-48,zone:0},{dr:500,dy:14,zone:6},{dr:-500,dy:14,zone:6}];n.push(ht(r,.1,48,Math.PI*2,!1,0));const l=nt({height:4200+48,rTop:62,rShaft:108,rBaseFlare:115,flareHeight:420,radialSegs:48,heightSegs:36,flutingCount:24,flutingDepth:7.5,zoneVal:0});l.translate(0,-48,0),n.push(l);for(let p=0;p<4;p++){const v=p/4*Math.PI*2+Math.PI*.25,y=oe({wBot:170,dBot:58,wTop:72,dTop:26,height:1798,bevel:12,tiers:4,setbackRatio:.84,zoneFace:0,zoneBevel:6});y.translate(155,-48,0),y.rotateY(v),n.push(y)}const c=[{y:240,r:235,w:72,h:48,sectors:12,trussMod:4},{y:540,r:185,w:58,h:40,sectors:10,trussMod:3},{y:960,r:148,w:46,h:34,sectors:8,trussMod:4}];for(let p=0;p<c.length;p++){const v=c[p],y=Math.PI*2/v.sectors;for(let T=0;T<v.sectors;T++){const _=T*y+.01,C=y-.02;if(T%v.trussMod===1){const P=xt({radius:v.r,startAngle:_-.01,arcAngle:C+.02,width:v.w*.88,height:v.h*.88,bays:6});P.translate(0,v.y,0),n.push(P)}else{const P=Qt({radius:v.r,startAngle:_,arcAngle:C,baseWidth:v.w,baseHeight:v.h,trenchWidth:v.h*.46,trenchDepth:v.w*.36,tierSeed:(t.seedInt^Math.imul(p*31+T+3,2654435761))>>>0,complexity:Math.max(.75,t.complexity)});if(P.translate(0,v.y,0),n.push(P),T%2===0){const b=Dt({finCount:7,finSpan:v.w*1.18,finHeight:v.h*.92,finThick:2.8,spacing:14});b.translate(v.r+v.w*.42,v.y,0),b.rotateY(_+C*.5),n.push(b)}}}}for(let p=0;p<6;p++){const v=p/6*Math.PI*2+.22,y=365,T=480+p%3*85,_=Math.cos(v)*y,C=Math.sin(v)*y,P=hn({width:96,depth:108,height:T,prowSpan:135,skirtDrop:-48});P.rotateY(-v-Math.PI*.5),P.translate(_,0,C),n.push(P);for(const b of[190,380]){const g=b>300?155:205,x=[new B(Math.cos(v)*g,b,Math.sin(v)*g),new B(Math.cos(v)*((g+y)*.5),b-14,Math.sin(v)*((g+y)*.5)),new B(_,b,C)];n.push(ka({points3D:x,deckWidth:18,deckDepth:7,parapetHeight:1.15,parapetThick:.45,lengthSegs:20,closed:!1}));const w=_t({length:y-g,width:14,depth:14,bays:8,chordThick:1.6});w.rotateZ(-Math.PI*.5),w.translate(g,b-13,0),w.rotateY(-v),n.push(w)}}this._addMesh(this._trackGeo(se(n)),a,e,!0);const d=this._trackGeo(oe({wBot:42,dBot:38,wTop:22,dTop:20,height:1,bevel:4.8,tiers:4,setbackRatio:.8,zoneFace:0,zoneBevel:3})),h=96,m=this._addInstanced(d,a,h,e,!0);for(let p=0;p<h;p++){const v=p/h*Math.PI*2*3+o()*.35,y=Math.sqrt(o()),T=165+y*375,_=(1-y*.72)*(180+o()*380)+80,C=.65+o()*1.15;Ro.set(Math.cos(v)*T,-48,Math.sin(v)*T),Ma.setFromAxisAngle(Sa,v+o()*.4),Ps.set(C,_+48,C*(.75+o()*.5)),Ts.compose(Ro,Ma,Ps),m.setMatrixAt(p,Ts)}m.instanceMatrix.needsUpdate=!0;const f=[];for(let p=0;p<52;p++){const v=p/52*Math.PI*2+(o()-.5)*.08,y=720+o()*2100,T=920+o()*360,_=18+o()*95;f.push({start:[Math.cos(v)*98,y,Math.sin(v)*98],end:[Math.cos(v)*T,_,Math.sin(v)*T],sagPower:2.35+o()*.9,halfWidth:4.5+o()*4.5,segs:28})}return this._addMesh(this._trackGeo(In(f)),i,e,!0),this._registerCircleDeck(0,0,495,14),this._registerAnnulusDeck(0,0,155,217,240),a}_buildCliffMonolithSanctuary(e,t,o){const a=this._createArchMat(t,{poolBounce:.45,microTileOn:.5}),i=this._createPoolWaterMat(t,140),n=[],r=oe({wBot:920,dBot:292,wTop:900,dTop:280,height:56,bevel:12,tiers:1,zoneFace:0,zoneBevel:6});r.translate(0,-48,-94),n.push(r);for(let y=0;y<9;y++){const T=(y-4)*102,_=oe({wBot:46,dBot:118,wTop:32,dTop:64,height:273,bevel:6.5,tiers:3,setbackRatio:.9,zoneFace:0,zoneBevel:1});_.translate(T,-265,36),n.push(_)}const u=oe({wBot:256,dBot:80,wTop:252,dTop:76,height:16,bevel:4,tiers:1,zoneFace:6,zoneBevel:1});u.translate(0,-4,6),n.push(u);const l=this._trackGeo(new Yo(238,62));l.rotateX(-Math.PI*.5),this._addMesh(l,i,e,!0).position.set(0,12.2,6);const d=[[-210,235,-140,180],[195,290,-165,195],[0,355,-230,210],[-95,185,-95,165]];for(const[y,T,_,C]of d){const P=_t({length:C,width:24,depth:22,bays:9,chordThick:2.6});P.rotateZ(Math.PI*.5),P.translate(y+C*.5,T,_),n.push(P);const b=oe({wBot:C+18,dBot:30,wTop:C+14,dTop:28,height:10,bevel:2.5,tiers:1,zoneFace:0,zoneBevel:6});b.translate(y,T+8,_),n.push(b)}for(let y=0;y<6;y++){const T=-340+y*136,_=-150-y%2*85,C=hn({width:78,depth:92,height:360+y%3*65,prowSpan:115,skirtDrop:-48});C.translate(T,0,_),n.push(C)}const h=Qt({radius:360,startAngle:Math.PI*1.15,arcAngle:Math.PI*.7,baseWidth:54,baseHeight:38,trenchWidth:16,trenchDepth:20,tierSeed:(t.seedInt^20903)>>>0,complexity:.85});h.translate(0,290,120),n.push(h);const m=Dt({finCount:8,finSpan:95,finHeight:68,finThick:2.8,spacing:16});m.translate(310,220,-140),n.push(m),this._addMesh(this._trackGeo(se(n)),a,e,!0);const f=this._trackGeo(oe({wBot:46,dBot:42,wTop:34,dTop:30,height:1,bevel:4.8,tiers:3,setbackRatio:.88,zoneFace:0,zoneBevel:1})),p=96,v=this._addInstanced(f,a,p,e,!0);for(let y=0;y<p;y++){const T=y%4,C=(Math.floor(y/4)/23-.5)*860+(o()-.5)*28,P=-65-T*78+(o()-.5)*32,b=Math.exp(-Math.pow(C/340,2)),g=130+T*55+b*240+o()*140,x=.68+o()*.92,w=.72+o()*.88;Ro.set(C,-48,P),Ma.setFromAxisAngle(Sa,(o()-.5)*.12),Ps.set(x,g+48,w),Ts.compose(Ro,Ma,Ps),v.setMatrixAt(y,Ts)}return v.instanceMatrix.needsUpdate=!0,this._registerBoxDeck(0,-94,450,140,8),this._registerBoxDeck(0,-230,105,16,365),a}_buildPlanetaryEngineThruster(e,t,o){const a=this._createArchMat(t,{poolBounce:0,microTileOn:0}),i=[];i.push(Xa({radius:445,height:385,topWidth:92,skirtWidth:240,skirtDrop:-48,radialSegs:64,buttressCount:16})),i.push(Xa({radius:215,height:325,topWidth:64,skirtWidth:150,skirtDrop:-48,radialSegs:48,buttressCount:8}));const n=xt({radius:245,startAngle:0,arcAngle:Math.PI*2,width:68,height:58,bays:32});n.translate(0,365,0),i.push(n);for(let c=0;c<8;c++){const d=c/8*Math.PI*2,h=_t({length:235,width:28,depth:26,bays:8,chordThick:3.4});h.rotateZ(-Math.PI*.5),h.translate(220,325,0),h.rotateY(d),i.push(h)}for(let c=0;c<8;c++){const d=(c+.5)/8*Math.PI*2,h=Dt({finCount:9,finSpan:118,finHeight:88,finThick:2.8,spacing:18});h.translate(486,252,0),h.rotateY(d),i.push(h)}const r=oe({wBot:340,dBot:340,wTop:290,dTop:290,height:95,bevel:42,tiers:2,zoneFace:3,zoneBevel:5});r.translate(0,-48,0),i.push(r),this._addMesh(this._trackGeo(se(i)),a,e,!0);const u=this._trackGeo(new vo(165,88,5200,32,1,!0));u.translate(0,2650,0);const l=this._createPlumeMat(t.accentGlowColor,Math.max(.65,t.beamIntensity));return this._addMesh(u,l,e,!0),this._registerAnnulusDeck(0,0,400,492,385),this._registerAnnulusDeck(0,0,185,245,325),a}_buildBlameAbyssalWall(e,t,o){const a=this._createArchMat(t,{poolBounce:0,microTileOn:0}),i=[],n=[-350,0,350];for(let l=0;l<2;l++){const c=l===0?-1:1;for(let h=0;h<n.length;h++){const m=620+(h===1?65:0)+o()*35,f=hn({width:195,depth:235,height:m,prowSpan:235,skirtDrop:-48});f.rotateY(c<0?Math.PI*.5:-Math.PI*.5),f.translate(c*295,0,n[h]),i.push(f);const p=Dt({finCount:8,finSpan:86,finHeight:96,finThick:2.8,spacing:17});c<0&&p.rotateY(Math.PI),p.translate(c*392,345,n[h]),i.push(p)}const d=oe({wBot:135,dBot:1020,wTop:105,dTop:980,height:280,bevel:14,tiers:2,setbackRatio:.9,zoneFace:0,zoneBevel:1});d.translate(c*335,-48,0),i.push(d)}const r=[{y:110,z:-175},{y:110,z:175},{y:260,z:0},{y:430,z:-175},{y:430,z:175}];for(const l of r){const c=_t({length:560,width:34,depth:32,bays:14,chordThick:3.4});c.rotateZ(Math.PI*.5),c.translate(280,l.y,l.z),i.push(c);const d=oe({wBot:540,dBot:42,wTop:530,dTop:40,height:12,bevel:3.5,tiers:1,zoneFace:0,zoneBevel:6});d.translate(0,l.y+12,l.z),i.push(d),this._registerBoxDeck(0,l.z,265,21,l.y+24)}const u=oe({wBot:440,dBot:1080,wTop:410,dTop:1050,height:58,bevel:10,tiers:1,zoneFace:0,zoneBevel:1});return u.translate(0,-48,0),i.push(u),this._registerBoxDeck(0,0,205,525,10),this._addMesh(this._trackGeo(se(i)),a,e,!0),a}_buildSpaceElevatorAnchor(e,t,o){const a=this._createArchMat(t,{poolBounce:0,microTileOn:0}),i=this._createRibbonMat(t,.72),n=[];n.push(Xa({radius:375,height:235,topWidth:76,skirtWidth:205,skirtDrop:-48,radialSegs:48,buttressCount:12}));const r=oe({wBot:310,dBot:310,wTop:210,dTop:210,height:185,bevel:28,tiers:2,zoneFace:0,zoneBevel:1});r.translate(0,-48,0),n.push(r);const u=xo({width:220,depth:220,height:620});u.translate(0,310,0),n.push(u);for(let P=0;P<6;P++){const b=P/6*Math.PI*2,g=oe({wBot:365,dBot:54,wTop:345,dTop:46,height:82,bevel:8,tiers:1,zoneFace:0,zoneBevel:6});g.translate(195,-48,0),g.rotateY(b),n.push(g);const x=Dt({finCount:8,finSpan:145,finHeight:135,finThick:3.8,spacing:22});x.translate(415,165,0),x.rotateY(b+Math.PI/6),n.push(x)}const l=_t({length:4060,width:74,depth:74,bays:44,chordThick:6.2});l.translate(0,240,0),n.push(l);for(let P=0;P<9;P++){const b=540+P*420,g=112+P%2*28,x=Qt({radius:g,startAngle:P*.45,arcAngle:Math.PI*1.98,baseWidth:38,baseHeight:38,trenchWidth:16,trenchDepth:15,tierSeed:(t.seedInt^Math.imul(P+3,2654435761))>>>0,complexity:.82});if(x.translate(0,b,0),n.push(x),P%2===1)for(const w of[-1,1]){const S=Dt({finCount:6,finSpan:95,finHeight:54,finThick:3.4,spacing:15});w<0&&S.rotateY(Math.PI),S.translate(w*(g+18),b,0),n.push(S)}}const c=4240,d=540,h=8,m=Math.PI*2/h;for(let P=0;P<h;P++){const b=P*m+.01,g=m-.02;if(P===2||P===6){const x=xt({radius:d,startAngle:b-.01,arcAngle:g+.02,width:115,height:82,bays:8});x.translate(0,c,0),n.push(x)}else{const x=Qt({radius:d,startAngle:b,arcAngle:g,baseWidth:128,baseHeight:92,trenchWidth:42,trenchDepth:46,tierSeed:(t.seedInt^Math.imul(P+19,2246822519))>>>0,complexity:.88});x.translate(0,c,0),n.push(x);const w=oa({trenchSpan:48,depth:44,beamThick:8.5}),S=b+g*.5;w.translate(d+48,c,0),w.rotateY(-S),n.push(w)}}for(let P=0;P<4;P++){const b=P/4*Math.PI*2,g=_t({length:d-60,width:34,depth:34,bays:10,chordThick:3.6});g.rotateZ(-Math.PI*.5),g.translate(0,c,0),g.rotateY(b),n.push(g);const x=Dt({finCount:8,finSpan:210,finHeight:115,finThick:4.5,spacing:26});x.translate(d+68,c,0),x.rotateY(b+Math.PI*.25),n.push(x);const w=pa(145,310,12);w.rotateX(-.34),w.translate(0,0,d+175),w.rotateY(b+Math.PI*.25),w.translate(0,c+28,0),n.push(w)}const f=xo({width:195,depth:225,height:620});f.translate(0,c,0),n.push(f),this._addMesh(this._trackGeo(se(n)),a,e,!0);const p=[],v=xt({radius:42,startAngle:0,arcAngle:Math.PI*2,width:24,height:36,bays:12});p.push(v);for(const P of[0,Math.PI*.5,Math.PI,Math.PI*1.5]){const b=oe({wBot:26,dBot:34,wTop:18,dTop:26,height:46,bevel:4,tiers:2,zoneFace:0,zoneBevel:3});b.translate(44,-23,0),b.rotateY(P),p.push(b)}const y=this._trackGeo(se(p)),T=this._addMesh(y,a,e,!0),_=this._addMesh(y,a,e,!0);this._animables.push(P=>{const b=.5+.5*Math.sin(P*.045),g=.5+.5*Math.sin(P*.045+Math.PI);T.position.y=620+b*3350,_.position.y=620+g*3350});const C=[];for(let P=0;P<12;P++){const b=P/12*Math.PI*2;C.push({start:[Math.cos(b)*58,560+P%2*320,Math.sin(b)*58],end:[Math.cos(b)*690,12,Math.sin(b)*690],sagPower:2.1,halfWidth:3.4,segs:24})}return this._addMesh(this._trackGeo(In(C)),i,e,!0),this._registerAnnulusDeck(0,0,338,412,235),this._registerCircleDeck(0,0,145,34),a}_buildAncientStargateRuin(e,t,o){const a=this._createArchMat(t,{poolBounce:.72,microTileOn:.4}),i=this._createPoolWaterMat(t,380),n=[];n.push(Xa({radius:415,height:118,topWidth:68,skirtWidth:168,skirtDrop:-48,radialSegs:64,buttressCount:16}));const r=this._trackGeo(new ya(382,72));r.rotateX(-Math.PI*.5),this._addMesh(r,i,e,!0).position.set(0,8.5,0);const l=[{dr:-165,dy:-48,zone:0},{dr:165,dy:-48,zone:0},{dr:145,dy:28,zone:6},{dr:-145,dy:28,zone:6}];n.push(ht(l,.1,48,Math.PI*2,!1,0));for(let m=0;m<4;m++){const f=m/4*Math.PI*2,p=Math.cos(f),v=Math.sin(f),y=[new B(p*132,26,v*132),new B(p*215,34,v*215),new B(p*310,34,v*310),new B(p*395,26,v*395)];n.push(ka({points3D:y,deckWidth:32,deckDepth:11,parapetHeight:1.15,parapetThick:.45,lengthSegs:36,closed:!1}))}for(let m=0;m<16;m++){const f=(m+.5)/16*Math.PI*2,p=nt({height:293,rTop:4.5,rShaft:10.5,rBaseFlare:14,flareHeight:52,radialSegs:20,heightSegs:16,flutingCount:10,flutingDepth:1,zoneVal:m%2===0?6:0});p.translate(Math.cos(f)*415,-48,Math.sin(f)*415),n.push(p)}const c=195,d=[{start:-.35,arc:Math.PI*.72},{start:Math.PI*.44,arc:Math.PI*.68},{start:Math.PI*1.18,arc:Math.PI*.66}];for(let m=0;m<d.length;m++){const f=d[m],p=Qt({radius:c,startAngle:f.start,arcAngle:f.arc,baseWidth:46,baseHeight:34,trenchWidth:15,trenchDepth:16,tierSeed:(t.seedInt^(m+17)*97)>>>0,complexity:Math.max(.5,t.complexity)});p.rotateX(Math.PI*.5),p.translate(0,228,0),n.push(p)}const h=xt({radius:c*.78,startAngle:0,arcAngle:Math.PI*2,width:18,height:18,bays:32});return h.rotateX(Math.PI*.5),h.translate(0,228,0),n.push(h),this._registerCircleDeck(0,0,145,28),this._registerAnnulusDeck(0,0,380,450,118),this._addMesh(this._trackGeo(se(n)),a,e,!0),a}_buildCrashedONeillWreck(e,t,o){const a=this._createArchMat(t,{poolBounce:0,microTileOn:0}),i=[],n=180,r=new We().makeTranslation(0,62,0).multiply(new We().makeRotationFromEuler(new oo(.24,.12,.14))),u=[-540,-340,-140,280,470];for(let m=0;m<u.length;m++){const f=u[m],p=175,v=m===2?Math.PI*1.15:Math.PI*1.65,y=m===2?-Math.PI*.15:-Math.PI*.35,T=Qt({radius:n,startAngle:y,arcAngle:v,baseWidth:38,baseHeight:p,trenchWidth:p*.32,trenchDepth:16,tierSeed:(t.seedInt^Math.imul(m+1,2654435761))>>>0,complexity:.72});T.rotateX(Math.PI*.5),T.translate(0,0,f),T.applyMatrix4(r),i.push(T)}const l=[-35,45,125,205];for(const m of l){const f=xt({radius:n*.94,startAngle:-Math.PI*.25,arcAngle:Math.PI*1.5,width:32,height:44,bays:20});f.rotateX(Math.PI*.5),f.translate(0,0,m),f.applyMatrix4(r),i.push(f)}for(const[m,f]of[[-n*.72,45],[n*.72,45],[0,n*.88]]){const p=_t({length:1220,width:24,depth:24,bays:24,chordThick:2.8});p.rotateX(Math.PI*.5),p.translate(m,f,-610),p.applyMatrix4(r),i.push(p)}const c=oe({wBot:420,dBot:1180,wTop:310,dTop:1080,height:112,bevel:44,tiers:2,zoneFace:0,zoneBevel:2});c.translate(0,-95,-40),i.push(c);const d=[[-285,14,-180,.32,.55,-.42],[295,22,160,-.26,-.48,.36],[-240,18,340,.44,1.12,-.28]];for(const[m,f,p,v,y,T]of d){const _=pa(145,290,8);_.rotateX(v),_.rotateY(y),_.rotateZ(T),_.translate(m,f,p),i.push(_)}for(const[m,f,p,v]of[[-240,12,-420,.5],[260,18,-110,-.8]]){const y=Dt({finCount:8,finSpan:135,finHeight:95,finThick:3.6,spacing:22});y.rotateZ(.28),y.rotateY(v),y.translate(m,f,p),i.push(y)}for(let m=0;m<10;m++){const f=Er({width:75+o()*65,length:110+o()*90,thickness:12,bendAngle:.25+o()*.35}),p=m%2===0?-1:1;f.rotateX((o()-.5)*.8),f.rotateY(o()*Math.PI*2),f.rotateZ(p*(.35+o()*.4)),f.translate(p*(230+o()*190),-12+o()*35,(o()-.5)*960),i.push(f)}const h=oe({wBot:110,dBot:110,wTop:96,dTop:96,height:64,bevel:12,tiers:1,zoneFace:1,zoneBevel:6});return h.translate(235,-48,360),i.push(h),this._registerBoxDeck(235,360,48,48,16),this._registerBoxDeck(0,-140,130,320,220),this._addMesh(this._trackGeo(se(i)),a,e,!0),a}update(e,t,o=null,a=1,i=null){const n=(e%3600+3600)%3600,r=1/Math.PI,u=!!i;u&&(i.sunColor&&Xi.copy(i.sunColor).multiplyScalar((i.sunIntensity??3.2)*r),i.skyColor&&Qi.copy(i.skyColor).multiplyScalar((i.hemiIntensity??.9)*r),i.groundColor&&Ki.copy(i.groundColor).multiplyScalar((i.hemiIntensity??.9)*r));const l=o||(u?i.skyColor:null);for(let c=0;c<this._materials.length;c++){const d=this._materials[c].uniforms;d&&(d.uTime&&(d.uTime.value=n),d.uSunDir&&t&&d.uSunDir.value.copy(t),d.uFogColor&&o&&d.uFogColor.value.copy(o),d.uSkyTint&&l&&d.uSkyTint.value.copy(l),d.uHaze&&(d.uHaze.value=a),u&&(d.uSunColor&&i.sunColor&&d.uSunColor.value.copy(Xi),d.uSkyColor&&i.skyColor&&d.uSkyColor.value.copy(Qi),d.uGroundColor&&i.groundColor&&d.uGroundColor.value.copy(Ki)))}for(let c=0;c<this._animables.length;c++)this._animables[c](n)}_isInsideDeck(e,t,o){if(e.shape==="circle"){const a=t-e.cx,i=o-e.cz;return a*a+i*i<=e.r*e.r}if(e.shape==="annulus"){const a=t-e.cx,i=o-e.cz,n=a*a+i*i;return n>=e.rIn*e.rIn&&n<=e.rOut*e.rOut}return Math.abs(t-e.cx)<=e.hx&&Math.abs(o-e.cz)<=e.hz}getWalkableDeckRadius(e,t=1/0){if(!e||this._decks.length===0)return null;Ro.copy(e).sub(this._anchorPos).applyQuaternion(this._invRootQuat);const o=1/this._scale,a=Ro.x*o,i=Ro.y*o,n=Ro.z*o;if(a*a+n*n>1500*1500)return null;const r=Number.isFinite(t)?this._isRingworld?i:(t-this._baseRadius)*o:1/0;let u=null;for(let l=0;l<this._decks.length;l++){const c=this._decks[l];this._isInsideDeck(c,a,n)&&c.localY<=r+2.5&&(u===null||c.localY>u)&&(u=c.localY)}return u===null?null:this._isSphericalAnchor?this._isRingworld?this._baseRadius+u*this._scale:(Ro.set(a*this._scale,u*this._scale,n*this._scale).applyQuaternion(this._rootQuat).add(this._anchorPos),Ro.length()):this._baseGroundY+u*this._scale}getWalkableDeckHeight(e,t,o=1/0){if(this._decks.length===0)return null;const a=e-this._anchorX,i=t-this._anchorZ,n=Math.cos(-this._yaw),r=Math.sin(-this._yaw),u=1/this._scale,l=(a*n+i*r)*u,c=(-a*r+i*n)*u;let d=null;for(let h=0;h<this._decks.length;h++){const m=this._decks[h];if(!this._isInsideDeck(m,l,c))continue;const f=this._baseGroundY+m.localY*this._scale;f<=o+2&&(d===null||f>d)&&(d=f)}return d}dispose(){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);for(const e of this._geometries)e.dispose();for(const e of this._materials)e.dispose();this._geometries.length=0,this._materials.length=0,this._animables.length=0,this._decks.length=0,this._landmarkGroup=null}}const ha=[{id:"cyan",nameZh:"太虚冰青",coreHex:15532031,midHex:3994367,edgeHex:745215},{id:"crimson",nameZh:"赤霄流火",coreHex:16773846,midHex:16734762,edgeHex:12060749},{id:"violet",nameZh:"紫薇量子",coreHex:16182015,midHex:11885567,edgeHex:4724479},{id:"gold",nameZh:"太极流金",coreHex:16777195,midHex:16764995,edgeHex:16741120}],As=[{key:"WingBinder_L_Upper",side:1,tier:"Upper",seed:0,rootOffset:[.22,.16,-.1],span:[3.38,1.95,-2.3],halfWidth:.66},{key:"WingBinder_L_Mid",side:1,tier:"Mid",seed:1.4,rootOffset:[.24,.02,-.12],span:[3.84,.3,-2.68],halfWidth:.74},{key:"WingBinder_L_Lower",side:1,tier:"Lower",seed:2.8,rootOffset:[.21,-.11,-.1],span:[3.02,-1.28,-2.2],halfWidth:.56},{key:"WingBinder_R_Upper",side:-1,tier:"Upper",seed:.7,rootOffset:[-.22,.16,-.1],span:[-3.38,1.95,-2.3],halfWidth:.66},{key:"WingBinder_R_Mid",side:-1,tier:"Mid",seed:2.1,rootOffset:[-.24,.02,-.12],span:[-3.84,.3,-2.68],halfWidth:.74},{key:"WingBinder_R_Lower",side:-1,tier:"Lower",seed:3.5,rootOffset:[-.21,-.11,-.1],span:[-3.02,-1.28,-2.2],halfWidth:.56}],gn=360,zd=`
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
`,Rd=`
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
`,Bd=`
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
`,Ed=`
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
`,Dd=`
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
`,Fd=`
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
`;function Nd(s){const r=new Float32Array(2079),u=new Float32Array(693*2),l=new Float32Array(693),c=[],[d,h,m]=s.rootOffset,[f,p,v]=s.span,y=C=>{const P=d+f*Math.pow(C,.86),b=h+p*(C*.68+Math.sin(C*Math.PI*.72)*.38),g=m+v*(.24*C+.76*C*C);return[P,b,g]};let T=0;for(let C=0;C<3;C++){const P=T,b=C===0?1:C===1?.46:.24;for(let g=0;g<=32;g++){const x=g/32,[w,S,M]=y(x),A=Math.min(1,x+.02),k=Math.max(0,x-.02),[F,D,E]=y(A),[z,R,L]=y(k);let G=F-z,W=D-R,O=E-L;const Z=Math.hypot(G,W,O)||1;G/=Z,W/=Z,O/=Z;let I,N,H;C===0||C===2?(I=W*1-O*.22,N=O*0-G*1,H=G*.22-W*0):(I=W*.35-O*.92,N=O*.15-G*.35,H=G*.92-W*.15);const U=Math.hypot(I,N,H)||1;I/=U,N/=U,H/=U;const q=(.24+.76*Math.sin(Math.min(1,x*1.75)*Math.PI*.5))*Math.pow(Math.max(.015,1-x),.7),$=s.halfWidth*b*q;for(let X=0;X<=6;X++){const ee=X/6,V=ee*2-1,ae=-.1*(1-V*V)*(1-x*.45),te=T*3;r[te]=w+I*V*$,r[te+1]=S+N*V*$,r[te+2]=M+H*V*$+ae;const me=T*2;u[me]=x,u[me+1]=ee,l[T]=C,T++}}for(let g=0;g<32;g++)for(let x=0;x<6;x++){const w=P+g*7+x,S=P+(g+1)*7+x,M=P+(g+1)*7+(x+1),A=P+g*7+(x+1);c.push(w,S,A,S,M,A)}}const _=new it;return _.setAttribute("position",new Se(r,3)),_.setAttribute("uv",new Se(u,2)),_.setAttribute("aRibbonType",new Se(l,1)),_.setIndex(c),_.computeVertexNormals(),_}class Id{constructor(){this.paletteIdx=0,this.wingpackRoot=null,this.binderNodesMap=null,this.plumes=[],this.haloMesh=null,this.particlePoints=null,this._streamPhase=0,this._coreColor=new J(ha[0].coreHex),this._midColor=new J(ha[0].midHex),this._edgeColor=new J(ha[0].edgeHex),this._disposables=[]}attachToWingpack(e,t={}){if(this.dispose(),this.wingpackRoot=e||null,this.binderNodesMap=t||{},!this.wingpackRoot)return;for(const m of As){const f=this.binderNodesMap[m.key]||this.wingpackRoot,p=Nd(m),v={uTime:{value:0},uDeploy:{value:1},uWarp:{value:0},uSpeed:{value:0},uBoost:{value:0},uTierSeed:{value:m.seed},uRootOffset:{value:new B(...m.rootOffset)},uCoreColor:{value:this._coreColor.clone()},uMidColor:{value:this._midColor.clone()},uEdgeColor:{value:this._edgeColor.clone()}},y=new Ee({uniforms:v,vertexShader:zd,fragmentShader:Rd,transparent:!0,blending:Be,depthWrite:!1,side:ze,toneMapped:!1}),T=new Re(p,y);T.name=`WingPlume_${m.key}`,T.frustumCulled=!1,T.renderOrder=12,T.layers.set(1),f.add(T),this.plumes.push({cfg:m,mesh:T,mat:y,uniforms:v}),this._disposables.push(p,y)}const o=new Yo(1.76,1.76),a={uTime:{value:0},uDeploy:{value:1},uWarp:{value:0},uBoost:{value:0},uCoreColor:{value:this._coreColor.clone()},uMidColor:{value:this._midColor.clone()},uEdgeColor:{value:this._edgeColor.clone()}},i=new Ee({uniforms:a,vertexShader:Bd,fragmentShader:Ed,transparent:!0,blending:Be,depthWrite:!1,side:ze,toneMapped:!1});this.haloMesh=new Re(o,i),this.haloMesh.name="WingPack_ReactorHalo",this.haloMesh.position.set(0,.04,-.14),this.haloMesh.frustumCulled=!1,this.haloMesh.renderOrder=11,this.haloMesh.layers.set(1),this.wingpackRoot.add(this.haloMesh),this._disposables.push(o,i);const n=new Float32Array(gn*3),r=new Float32Array(gn*4);for(let m=0;m<gn;m++){const f=m%As.length,p=m*.61803398875%1,v=Math.sin(m*12.9898)*.9,y=.68+.88*(Math.sin(m*78.233)*.5+.5);r[m*4]=f,r[m*4+1]=p,r[m*4+2]=v,r[m*4+3]=y}const u=new it;u.setAttribute("position",new Se(n,3)),u.setAttribute("aSeed",new Se(r,4)),u.boundingSphere=new Zs(new B(0,0,-2),14);const l=As.map(m=>{const f=this.binderNodesMap[m.key],p=f?f.position.x:0,v=f?f.position.y:0,y=f?f.position.z:0;return new B(p+m.rootOffset[0],v+m.rootOffset[1],y+m.rootOffset[2])}),c=As.map(m=>new B(m.span[0],m.span[1],m.span[2])),d={uTime:{value:0},uStreamPhase:{value:0},uDeploy:{value:1},uWarp:{value:0},uBoost:{value:0},uOrigins:{value:l},uDirs:{value:c},uCoreColor:{value:this._coreColor.clone()},uMidColor:{value:this._midColor.clone()},uEdgeColor:{value:this._edgeColor.clone()}},h=new Ee({uniforms:d,vertexShader:Dd,fragmentShader:Fd,transparent:!0,blending:Be,depthWrite:!1,toneMapped:!1});this.particlePoints=new Ka(u,h),this.particlePoints.name="WingPack_LightParticles",this.particlePoints.frustumCulled=!1,this.particlePoints.renderOrder=13,this.particlePoints.layers.set(1),this.wingpackRoot.add(this.particlePoints),this._disposables.push(u,h),this.setPalette(this.paletteIdx)}setPalette(e){const t=ha.length,o=(Math.floor(e)%t+t)%t;this.paletteIdx=o;const a=ha[o];this._coreColor.setHex(a.coreHex),this._midColor.setHex(a.midHex),this._edgeColor.setHex(a.edgeHex);const i=n=>{n&&(n.uCoreColor.value.copy(this._coreColor),n.uMidColor.value.copy(this._midColor),n.uEdgeColor.value.copy(this._edgeColor))};for(const n of this.plumes)i(n.uniforms);return this.haloMesh&&i(this.haloMesh.material.uniforms),this.particlePoints&&i(this.particlePoints.material.uniforms),a}getPalette(){return ha[this.paletteIdx]}update(e,t,o=1,a=0,i=0,n=0){const r=Math.max(0,Math.min(.1,Number(e)||0)),u=Number.isFinite(t)?t:0,l=Q.clamp(Number(o)||0,0,1),c=Q.clamp(Number(a)||0,0,1),d=Q.clamp(Number(i)||0,0,2),h=Q.clamp(Number(n)||0,0,1),m=Math.max(c,h);this._streamPhase+=r*(.45+.85*Math.min(d,1.5)+2.55*m);const f=l>.005,p=.78+.22*l+.26*m;for(const v of this.plumes)v.mesh.visible=f,v.mesh.scale.set(1,p,1),v.uniforms.uTime.value=u,v.uniforms.uDeploy.value=l,v.uniforms.uWarp.value=c,v.uniforms.uSpeed.value=d,v.uniforms.uBoost.value=h;if(this.haloMesh){this.haloMesh.visible=f;const v=this.haloMesh.material.uniforms;v.uTime.value=u,v.uDeploy.value=l,v.uWarp.value=c,v.uBoost.value=h}if(this.particlePoints){this.particlePoints.visible=f;const v=this.particlePoints.material.uniforms;v.uTime.value=u,v.uStreamPhase.value=this._streamPhase,v.uDeploy.value=l,v.uWarp.value=c,v.uBoost.value=h}}dispose(){var e;for(const t of this.plumes)t.mesh&&t.mesh.parent&&t.mesh.parent.remove(t.mesh);this.plumes.length=0,this.haloMesh&&(this.haloMesh.parent&&this.haloMesh.parent.remove(this.haloMesh),this.haloMesh=null),this.particlePoints&&(this.particlePoints.parent&&this.particlePoints.parent.remove(this.particlePoints),this.particlePoints=null);for(const t of this._disposables)(e=t==null?void 0:t.dispose)==null||e.call(t);this._disposables.length=0,this.wingpackRoot=null,this.binderNodesMap=null}}const yn=[{id:"__auto__",labelZh:"自动 (随状态)"},{id:"Idle",labelZh:"持剑静立"},{id:"Skill_Shenzizai_Surf",labelZh:"身自在 · 御剑"},{id:"Skill_Jiuxuan_Chant",labelZh:"九玄剑诀 · 吟唱"},{id:"Skill_Jiuxuan_Release",labelZh:"九玄剑诀 · 破阵"},{id:"Skill_Qiyao_Dash",labelZh:"七曜突刺"},{id:"Skill_Yougui_Slash",labelZh:"有归横斩"},{id:"Skill_Bahuang_Guard",labelZh:"八荒护体"},{id:"Attack1",labelZh:"平剑式 一"},{id:"Attack2",labelZh:"平剑式 二"},{id:"Run",labelZh:"踏风疾行"},{id:"Walk",labelZh:"漫步星原"},{id:"Fishing_Idle",labelZh:"临渊垂钓"}],Ld="./models/heroes/hero_yijian.glb",Gd="./models/cosmos/cyber_yijian_sword.glb",Wd="./models/cosmos/cyber_yijian_wingpack.glb",Od="./models/cosmos/cyber_yijian_surfboard.glb",Ji=1.85,ks=.46,Ud=.025,Hd=.32,er=new $e(-.0373,.0773,.1651,.9825).normalize(),tr=["WingBinder_L_Upper","WingBinder_L_Mid","WingBinder_L_Lower","WingBinder_R_Upper","WingBinder_R_Mid","WingBinder_R_Lower"],Vd={WingBinder_L_Upper:{deployed:[0,.24,.16],folded:[0,.48,-1.16]},WingBinder_L_Mid:{deployed:[0,.28,.01],folded:[0,.52,-1.24]},WingBinder_L_Lower:{deployed:[0,.24,-.18],folded:[0,.48,-1.32]},WingBinder_R_Upper:{deployed:[0,-.24,-.16],folded:[0,-.48,1.16]},WingBinder_R_Mid:{deployed:[0,-.28,-.01],folded:[0,-.52,1.24]},WingBinder_R_Lower:{deployed:[0,-.24,.18],folded:[0,-.48,1.32]}},Zd=new Set(["Idle","Run","Walk","Skill_Shenzizai_Surf","Skill_Jiuxuan_Chant","Skill_Bahuang_Guard","Fishing_Idle"]),Yd=`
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
`,$d=`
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
`,qd=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,jd=`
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
`,Xd=`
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
`,Qd=`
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
`,bn=72,Kd=`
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
`,Jd=`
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
`;function eh(s){if(!s||!Array.isArray(s.tracks))return s;for(const e of s.tracks){const t=e.values,o=e.times;if(!t||!o||o.length<1)continue;if(e.getValueSize()===4&&/\.quaternion$/i.test(e.name)){const i=o.length;for(let n=0;n<i;n++){const r=n*4,u=Math.hypot(t[r],t[r+1],t[r+2],t[r+3])||1;if(t[r]/=u,t[r+1]/=u,t[r+2]/=u,t[r+3]/=u,n>0){const l=(n-1)*4;t[l]*t[r]+t[l+1]*t[r+1]+t[l+2]*t[r+2]+t[l+3]*t[r+3]<0&&(t[r]=-t[r],t[r+1]=-t[r+1],t[r+2]=-t[r+2],t[r+3]=-t[r+3])}}}}return s}function th(s){if(!s)return{forward:0,right:0,up:0,down:0,jump:!1,sprint:!1};const e=u=>typeof s.has=="function"?s.has(u):s.keys?typeof s.keys.has=="function"?s.keys.has(u):!!s.keys[u]:!!s[u],t=(s.forward||s.w||e("KeyW")||e("ArrowUp")?1:0)-(s.backward||s.s||e("KeyS")||e("ArrowDown")?1:0),o=(s.right||s.d||e("KeyD")||e("ArrowRight")?1:0)-(s.left||s.a||e("KeyA")||e("ArrowLeft")?1:0),a=!!(s.up||s.jump||s.space||e("Space")),i=!!(s.down||s.descend||s.crouch||s.ctrl||s.c||e("ControlLeft")||e("ControlRight")||e("KeyC")),n=!!(s.jump||s.space||e("Space")),r=!!(s.sprint||s.shift||e("ShiftLeft")||e("ShiftRight"));return{forward:t,right:o,up:a,down:i,jump:n,sprint:r}}function or(s=12,e=.135,t=28){const a=t+1,i=new Float32Array(a*2*3),n=new Float32Array(a*2*2),r=[];for(let l=0;l<=t;l++){const c=l/t,d=-c*s,h=e*(1-c*.88);for(let m=0;m<2;m++){const f=l*2+m,p=m===0?-1:1;i[f*3]=p*h,i[f*3+1]=0,i[f*3+2]=d,n[f*2]=c,n[f*2+1]=m}}for(let l=0;l<t;l++){const c=l*2,d=(l+1)*2,h=(l+1)*2+1,m=l*2+1;r.push(c,d,m,d,h,m)}const u=new it;return u.setAttribute("position",new Se(i,3)),u.setAttribute("uv",new Se(n,2)),u.setIndex(r),u}function oh(s=28,e=22){const t=s+1,o=e+1,a=new Float32Array(o*t*3),i=new Float32Array(o*t*2),n=[];for(let u=0;u<=e;u++){const l=u/e,c=.03+1.68*Math.pow(l,.56),d=1.92-3.65*(.38*l+.62*l*l);for(let h=0;h<=s;h++){const m=h/s,f=m*Math.PI*2,p=u*t+h;a[p*3]=Math.cos(f)*c,a[p*3+1]=Math.sin(f)*c,a[p*3+2]=d,i[p*2]=m,i[p*2+1]=l}}for(let u=0;u<e;u++)for(let l=0;l<s;l++){const c=u*t+l,d=(u+1)*t+l,h=(u+1)*t+(l+1),m=u*t+(l+1);n.push(c,d,m,d,h,m)}const r=new it;return r.setAttribute("position",new Se(a,3)),r.setAttribute("uv",new Se(i,2)),r.setIndex(n),r.computeVertexNormals(),r}function ah(){const s=bn*2,e=new Float32Array(s*3),t=new Float32Array(s*4);for(let a=0;a<bn;a++){const i=a/bn,n=a*2.39996323%(Math.PI*2),r=Math.sin(a*43.17)*.5+.5;for(let u=0;u<2;u++){const l=a*2+u;t[l*4]=i,t[l*4+1]=n,t[l*4+2]=u,t[l*4+3]=r}}const o=new it;return o.setAttribute("position",new Se(e,3)),o.setAttribute("aLineAttr",new Se(t,4)),o.boundingSphere=new Zs(new B(0,0,0),40),o}class sh{constructor(e=null){this.scene=e,this.group=new Me,this.group.name="CyberYijian_Root",this.modelSlot=new Me,this.modelSlot.name="CyberYijian_ModelSlot",this.group.add(this.modelSlot),this.scene&&this.scene.add(this.group),this.avatarState={position:[0,0,0],yaw:0,pitch:0,roll:0,mode:"space",swordSheathed:!1,wingsDeployed:!0,wingPaletteIdx:0,activeClip:"__auto__",clipPaused:!1,clipNormalizedTime:0},this.localUp=new B(0,1,0),this.headingDir=new B(0,0,1),this.loader=new _l,this.wingsSystem=new Id,this.isReady=!1,this.rootScale=Ji,this.heroWrapper=null,this.heroRoot=null,this.mixer=null,this.actions={},this._currentClipName=null,this.rightHandBone=null,this.spine2Bone=null,this.leftFootBone=null,this.rightFootBone=null,this.leftToeBone=null,this.rightToeBone=null,this._soleMargin=.06,this.handSwordHolder=null,this.scabbardSwordHolder=null,this.wingpackHolder=null,this.wingpackRoot=null,this.binderNodes={},this.surfboardGroup=new Me,this.surfboardGroup.name="CyberYijian_SurfboardSlot",this.surfboardGroup.visible=!1,this.group.add(this.surfboardGroup),this._thrusterRibbons=[],this._wingContrails=[],this._reentryPivot=new Me,this._reentryPivot.name="CyberYijian_ReentryPivot",this.group.add(this._reentryPivot),this._reentryMesh=null,this._streakPivot=new Me,this._streakPivot.name="CyberYijian_VelocityStreakPivot",this.group.add(this._streakPivot),this._velocityStreaks=null,this._streakPhase=0,this._energyCoreMats=[],this._flashMeshes=[],this._disposables=[],this.velocity=new B,this.isGrounded=!0,this.jumpCount=0,this._wasJumpPressed=!1,this._wingDeployAnim=1,this._surfBlend=0,this._surfboardOverride=null,this._photoOverride=null,this._swordTransition=null,this._pulseActive=!1,this._boostActive=!1,this._speedMs=0,this._lastAltitude=2600,this._inAtmosphere=!1,this._speedEffectNorm=0,this._pulseEffectNorm=0,this._reEntryIntensity=0,this._moveSpeedNorm=0,this._planetRadius=4200,this._atmoLimit=1450,this._spaceBlendEnd=1950,this._pulseMinAlt=1150,this._pulseCutoffAlt=980,this._reentryLimit=1520,this._orbitClimbTargetAlt=2600,this._pulseApproachScale=1,this._cruiseTargetPos=null,this._cruiseStandOff=2400,this._warpIntensity=0,this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this._cruiseTargetPos=null,this._wingsManualOverride=null,this._tmpVec=new B,this._tmpForward=new B,this._tmpRight=new B,this._tmpUp=new B,this._tmpSurfUp=new B,this._tmpTargetUp=new B,this._tmpMoveDir=new B,this._tmpVelTan=new B,this._tmpLeft=new B,this._tmpFootVec=new B,this._tmpLocalVel=new B,this._tmpQuat=new $e,this._tmpTiltQuat=new $e,this._tmpInvQuat=new $e,this._tmpEuler=new oo(0,0,0,"YXZ"),this._tmpMat4=new We,this._zForward=new B(0,0,1)}attachToScene(e){this.group.parent&&this.group.parent!==e&&this.group.parent.remove(this.group),this.scene=e||null,this.scene&&this.group.parent!==this.scene&&this.scene.add(this.group)}async init(){const[e,t,o,a]=await Promise.all([this.loader.loadAsync(Ld),this.loader.loadAsync(Gd),this.loader.loadAsync(Wd),this.loader.loadAsync(Od)]),i=e.scene,n=new Me;n.name="Hero_Yijian_Wrapper",i.rotation.y=-Math.PI/2,n.add(i),n.updateMatrixWorld(!0);const r=new si().setFromObject(n),u=Math.max(.01,r.max.y-r.min.y),l=Ji/u;this.rootScale=l,i.scale.setScalar(l),n.updateMatrixWorld(!0);const c=new si().setFromObject(n);i.position.y-=c.min.y,n.updateMatrixWorld(!0),i.traverse(S=>{S.isMesh&&(S.castShadow=!0,S.receiveShadow=!0,S.frustumCulled=!1,S.material&&(Array.isArray(S.material)?S.material:[S.material]).forEach(A=>{"roughness"in A&&(A.roughness=Math.max(A.roughness,.65)),"metalness"in A&&(A.metalness=Math.min(A.metalness,.12)),A.color&&A.color.multiplyScalar(1.16),"emissive"in A&&(A.map?(A.emissiveMap=A.map,A.emissive.setHex(16777215),A.emissiveIntensity=.22):(A.emissive.setHex(2631720),A.emissiveIntensity=.2)),A.needsUpdate=!0})),S.isBone&&(!this.rightHandBone&&/RightHand$/i.test(S.name)?this.rightHandBone=S:!this.spine2Bone&&/Spine2$/i.test(S.name)?this.spine2Bone=S:!this.leftFootBone&&/LeftFoot$/i.test(S.name)?this.leftFootBone=S:!this.rightFootBone&&/RightFoot$/i.test(S.name)?this.rightFootBone=S:!this.leftToeBone&&/LeftToe_End$/i.test(S.name)?this.leftToeBone=S:!this.rightToeBone&&/RightToe_End$/i.test(S.name)&&(this.rightToeBone=S))}),this.heroRoot=i,this.heroWrapper=n,this.modelSlot.add(n),this.mixer=new wl(i),this.actions={};for(const S of e.animations||[]){Zd.has(S.name)&&eh(S);const M=this.mixer.clipAction(S);M.setLoop(Ml,1/0),this.actions[S.name]=M}this.actions.Idle&&(this.actions.Idle.play(),this.mixer.update(0),this._soleMargin=this._measureLowestFootInModelSlot(),(!Number.isFinite(this._soleMargin)||this._soleMargin<.01)&&(this._soleMargin=.06),this._currentClipName="Idle");const d=S=>{S.traverse(M=>{if(M.isMesh&&(M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,M.material)){const k=(Array.isArray(M.material)?M.material:[M.material]).map(F=>{const D=F.clone();return/JadeCore/i.test(D.name||"")?(D.emissiveIntensity=2.4,this._energyCoreMats.push(D)):("metalness"in D&&(D.metalness=Math.min(D.metalness,.45)),"roughness"in D&&(D.roughness=Math.max(D.roughness,.26))),D.needsUpdate=!0,this._disposables.push(D),D});M.material=Array.isArray(M.material)?k:k[0]}})},h=t.scene;d(h),this.handSwordHolder=new Me,this.handSwordHolder.name="Hand_CyberSword_Holder",this.handSwordHolder.position.set(.015,.048,.02),this.handSwordHolder.rotation.set(0,Math.PI*.5,0),this.handSwordHolder.scale.setScalar(1/this.rootScale*ks),this.handSwordHolder.add(h),this.rightHandBone?this.rightHandBone.add(this.handSwordHolder):this.modelSlot.add(this.handSwordHolder);const m=this._createFlashMesh(.45);m.position.set(0,0,.4),this.handSwordHolder.add(m),this._flashMeshes.push(m);const f=o.scene;d(f),this.wingpackRoot=f,this.wingpackHolder=new Me,this.wingpackHolder.name="Wingpack_Holder",this.wingpackHolder.position.set(-.135,.035,0),this.wingpackHolder.rotation.set(0,Math.PI*.5,0),this.wingpackHolder.scale.setScalar(1/this.rootScale*1.12),this.wingpackHolder.add(f),this.spine2Bone?this.spine2Bone.add(this.wingpackHolder):this.modelSlot.add(this.wingpackHolder);let p=null;f.traverse(S=>{tr.includes(S.name)&&(this.binderNodes[S.name]=S),S.name==="WingPod_Core"&&(p=S)});const v=h.clone(!0);d(v),this.scabbardSwordHolder=new Me,this.scabbardSwordHolder.name="Scabbard_CyberSword_Holder",this.scabbardSwordHolder.position.set(0,.16,-.085),this.scabbardSwordHolder.rotation.set(Math.PI*.5,0,0),this.scabbardSwordHolder.scale.setScalar(ks/1.12),this.scabbardSwordHolder.add(v),this.scabbardSwordHolder.visible=this.avatarState.swordSheathed,this.handSwordHolder.visible=!this.avatarState.swordSheathed;const y=this._createFlashMesh(.55);y.position.set(0,0,.35),this.scabbardSwordHolder.add(y),this._flashMeshes.push(y),p?p.add(this.scabbardSwordHolder):f.add(this.scabbardSwordHolder),this.wingsSystem.attachToWingpack(f,this.binderNodes),this.wingsSystem.setPalette(this.avatarState.wingPaletteIdx);const T=a.scene;d(T),this.surfboardGroup.add(T);const _=this.wingsSystem.getPalette(),C=or(11,.135,28);this._disposables.push(C);for(const S of[-.155,.155]){const M=this._createRibbonMaterial(_),A=new Re(C,M);A.position.set(S,-.065,-1.35),A.frustumCulled=!1,A.renderOrder=10,A.layers.set(1),this.surfboardGroup.add(A),this._thrusterRibbons.push(A)}const P=or(14,.1,28);this._disposables.push(P);for(const S of[-1.25,1.25]){const M=this._createRibbonMaterial({coreHex:15532031,midHex:2283775}),A=new Re(P,M);A.position.set(S,1.24,-.45),A.frustumCulled=!1,A.renderOrder=10,A.layers.set(1),A.visible=!1,this.group.add(A),this._wingContrails.push(A)}const b=oh(),g=new Ee({uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:Xd,fragmentShader:Qd,transparent:!0,blending:Be,depthWrite:!1,side:ze,toneMapped:!1});this._reentryMesh=new Re(b,g),this._reentryMesh.name="CyberYijian_ReentryHeatCone",this._reentryMesh.visible=!1,this._reentryMesh.frustumCulled=!1,this._reentryMesh.renderOrder=14,this._reentryMesh.layers.set(1),this._reentryPivot.add(this._reentryMesh),this._disposables.push(b,g);const x=ah(),w=new Ee({uniforms:{uStreamPhase:{value:0},uIntensity:{value:0},uWarpStretch:{value:0},uCoreColor:{value:new J(_.coreHex)},uMidColor:{value:new J(_.midHex)}},vertexShader:Kd,fragmentShader:Jd,transparent:!0,blending:Be,depthWrite:!1,toneMapped:!1});return this._velocityStreaks=new gr(x,w),this._velocityStreaks.name="CyberYijian_VelocityStreaks",this._velocityStreaks.visible=!1,this._velocityStreaks.frustumCulled=!1,this._velocityStreaks.renderOrder=14,this._velocityStreaks.layers.set(1),this._streakPivot.add(this._velocityStreaks),this._disposables.push(x,w),this._syncPaletteToEquipment(_),this._wingDeployAnim=this.avatarState.wingsDeployed?1:0,this._applyBinderHinges(this._wingDeployAnim),this._applySwordWristOverride(),this._applyGroupOrientation(),this.isReady=!0,this}_createRibbonMaterial(e){const t=new Ee({uniforms:{uTime:{value:0},uSpeed:{value:.2},uStretch:{value:1},uOpacity:{value:.9},uCoreColor:{value:new J(e.coreHex)},uMidColor:{value:new J(e.midHex)}},vertexShader:Yd,fragmentShader:$d,transparent:!0,blending:Be,depthWrite:!1,side:ze,toneMapped:!1});return this._disposables.push(t),t}_createFlashMesh(e=.45){const t=new Yo(e,e),o=this.wingsSystem.getPalette(),a=new Ee({uniforms:{uProgress:{value:0},uColor:{value:new J(o.midHex)}},vertexShader:qd,fragmentShader:jd,transparent:!0,blending:Be,depthWrite:!1,side:ze,toneMapped:!1}),i=new Re(t,a);return i.visible=!1,i.frustumCulled=!1,i.renderOrder=15,i.layers.set(1),this._disposables.push(t,a),i}_measureLowestFootInModelSlot(){this.group.updateMatrixWorld(!0),this.modelSlot.updateMatrixWorld(!0);const e=new We().copy(this.modelSlot.matrixWorld).invert(),t=[this.leftFootBone,this.rightFootBone,this.leftToeBone,this.rightToeBone];let o=1/0;for(const a of t)a&&(a.getWorldPosition(this._tmpFootVec),this._tmpFootVec.applyMatrix4(e),this._tmpFootVec.y<o&&(o=this._tmpFootVec.y));return o}_syncPaletteToEquipment(e){if(e){for(const t of this._energyCoreMats)t.color&&t.color.setHex(e.midHex),t.emissive&&t.emissive.setHex(e.midHex);for(const t of this._thrusterRibbons)t.material.uniforms.uCoreColor.value.setHex(e.coreHex),t.material.uniforms.uMidColor.value.setHex(e.midHex);for(const t of this._flashMeshes)t.material.uniforms.uColor.value.setHex(e.midHex);this._velocityStreaks&&(this._velocityStreaks.material.uniforms.uCoreColor.value.setHex(e.coreHex),this._velocityStreaks.material.uniforms.uMidColor.value.setHex(e.midHex))}}toggleSwordSheathe(e=void 0){const t=typeof e=="boolean"?e:!this.avatarState.swordSheathed;return t===this.avatarState.swordSheathed&&!this._swordTransition?this.avatarState.swordSheathed:(this.avatarState.swordSheathed=t,this._swordTransition={elapsed:0,duration:Hd,targetSheathed:t,swapped:!1},this.avatarState.swordSheathed)}toggleWings(e=void 0,t=!1){return e===void 0?(this.avatarState.wingsDeployed=!this.avatarState.wingsDeployed,this._wingsManualOverride=this.avatarState.wingsDeployed):typeof e=="boolean"&&(t?this._wingsManualOverride===null&&(this.avatarState.wingsDeployed=e):(this._wingsManualOverride=e,this.avatarState.wingsDeployed=e)),this.avatarState.wingsDeployed}stowWings(e=!1){var t;e&&(this._wingsManualOverride=!1),this.avatarState.wingsDeployed=!1,this._wingDeployAnim=0,this._applyBinderHinges(0),(t=this.wingsSystem)==null||t.update(0,0,0,0,0,0)}setPlanetScale(e,t,o=!0){const a=Math.max(1500,Number(e)||4200),i=Number(t)||Math.round(a*.35);this._planetRadius=a,this._atmoLimit=o?Math.max(850,Math.round(i)):Math.max(650,Math.round(a*.25)),this._spaceBlendEnd=Math.round(this._atmoLimit*1.35),this._pulseMinAlt=Math.round(this._atmoLimit*.8),this._pulseCutoffAlt=Math.round(this._atmoLimit*.68),this._reentryLimit=o?Math.round(this._atmoLimit*1.04):0,this._orbitClimbTargetAlt=Math.round(Math.max(1150,a*.62))}setPulseApproachScale(e){this._pulseApproachScale=Q.clamp(Number(e)||1,.06,1)}engageInterplanetaryCruise(e,t=2400){e&&(this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this._pulseActive=!0,this._cruiseTargetPos=e.clone(),this._cruiseStandOff=Math.max(1100,Number(t)||2400),this.isGrounded=!1,this.avatarState.mode!=="warp"&&(this.avatarState.mode="space"),this._wingsManualOverride=null,this.toggleWings(!0,!0))}shiftCoordinateOrigin(e){e&&(this.group.position.sub(e),this._cruiseTargetPos&&this._cruiseTargetPos.sub(e),this._autoDiveTarget&&this._autoDiveTarget!=="surface_below"&&typeof this._autoDiveTarget.sub=="function"&&this._autoDiveTarget.sub(e),this.avatarState.position[0]=this.group.position.x,this.avatarState.position[1]=this.group.position.y,this.avatarState.position[2]=this.group.position.z)}toggleSurfMode(e=void 0){const t=this.avatarState.mode==="surf"||this.avatarState.mode==="space";return(typeof e=="boolean"?e:!t)?this.setMode(this._lastAltitude<this._atmoLimit?"surf":"space"):this.setMode("walk"),this.avatarState.mode==="surf"||this.avatarState.mode==="space"}togglePulseDrive(e=void 0){return(typeof e=="boolean"?e:!this._pulseActive)?(this._lastAltitude>this._pulseMinAlt?(this._pulseActive=!0,this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this.avatarState.mode!=="warp"&&(this.avatarState.mode="space")):this._pulseActive=!1,this._pulseActive):(this._pulseActive=!1,this._cruiseTargetPos=null,!1)}engageAutoDive(e=null,t=null){this._orbitalClimbActive=!1,this._pulseActive=!1,this._cruiseTargetPos=null,this._autoDiveTarget=e?e.clone():"surface_below",this._autoDivePreferredHeading=t&&t.lengthSq()>1e-6?t.clone().normalize():null,this.avatarState.mode==="walk"&&this.setMode("surf")}engageOrbitalClimb(){this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._cruiseTargetPos=null,this._orbitalClimbActive=!0,this.isGrounded=!1,this.avatarState.mode==="walk"&&this.setMode("surf")}cycleWingPalette(){this.avatarState.wingPaletteIdx=(this.avatarState.wingPaletteIdx+1)%ha.length;const e=this.wingsSystem.setPalette(this.avatarState.wingPaletteIdx);return this._syncPaletteToEquipment(e),e}setMode(e){e!=="orbit"&&e!=="warp"&&e!=="walk"&&e!=="surf"&&e!=="space"||(this.avatarState.mode=e,e==="walk"&&(this.avatarState.pitch=0,this.avatarState.roll=0,this._pulseActive=!1,this._boostActive=!1,this._wingsManualOverride=null,this.toggleWings(!1,!0)),(e==="orbit"||e==="warp")&&(this.isGrounded=!1,this.jumpCount=0,e==="warp"&&(this._pulseActive=!1)))}placeAtTransform(e,t=null,o=null,a=void 0){if(e&&this.group.position.copy(e),t&&t.lengthSq()>1e-6?this.localUp.copy(t).normalize():this.localUp.set(0,1,0),o&&o.lengthSq()>1e-6?this.headingDir.copy(o):this.headingDir.set(0,0,1),this.headingDir.addScaledVector(this.localUp,-this.headingDir.dot(this.localUp)),this.headingDir.lengthSq()<1e-6&&(this.headingDir.set(1,0,0).cross(this.localUp),this.headingDir.lengthSq()<1e-6&&this.headingDir.set(0,0,1).cross(this.localUp)),this.headingDir.normalize(),this.velocity.set(0,0,0),this._speedMs=0,this._moveSpeedNorm=0,this._speedEffectNorm=0,this._pulseEffectNorm=0,this._reEntryIntensity=0,this._pulseActive=!1,this._boostActive=!1,this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this._cruiseTargetPos=null,this._wingsManualOverride=null,a){this.setMode(a);const i=a==="space"||a==="warp";this.toggleWings(i,!0),this._wingDeployAnim=this.avatarState.wingsDeployed?1:0,this._surfBlend=this._isSurfboardActive()?1:0}this.avatarState.pitch=0,this.avatarState.roll=0,this.avatarState.yaw=this._computeYawFromHeading(),this._applyGroupOrientation(),this.avatarState.position[0]=this.group.position.x,this.avatarState.position[1]=this.group.position.y,this.avatarState.position[2]=this.group.position.z}getFlightTelemetry(){return{mode:this.avatarState.mode,speedMs:this._speedMs,altitudeM:this._lastAltitude,inAtmosphere:this._inAtmosphere,pulseActive:this._pulseActive,cruiseActive:!!this._cruiseTargetPos,boostActive:this._boostActive,speedEffectNorm:this._speedEffectNorm,pulseEffectNorm:this._pulseEffectNorm,reEntryIntensity:this._reEntryIntensity,atmoLimit:this._atmoLimit,pulseMinAlt:this._pulseMinAlt,localUp:this.localUp.clone()}}setPhotoPose(e,t=0,o=!1){var r;const a=e||"__auto__",i=Q.clamp(Number(t)||0,0,1),n=!!o;if(this.avatarState.activeClip=a,this.avatarState.clipNormalizedTime=i,this.avatarState.clipPaused=n,this._photoOverride={clipId:a,normalizedTime:i,paused:n},this.isReady&&this.mixer){const u=this._resolveClipName();this._playClip(u,n?0:.14);const l=this.actions[u];if(l){const c=((r=l.getClip())==null?void 0:r.duration)||1;n?(l.paused=!1,l.time=i*c,this.mixer.update(0),l.paused=!0):l.paused=!1}this._applySwordWristOverride(),this._updateSurfboardAlignment(0,0,this._surfBlend)}}clearPhotoPose(){this._photoOverride=null,this.avatarState.activeClip="__auto__",this.avatarState.clipPaused=!1,this.avatarState.clipNormalizedTime=0;for(const e of Object.values(this.actions))e&&(e.paused=!1)}setSurfboardOverride(e){this._surfboardOverride=e==null?null:!!e}setYaw(e){const t=Number.isFinite(e)?e:0;this.avatarState.yaw=t,this._buildTangentRef(this.localUp,this._tmpVec),this._tmpQuat.setFromAxisAngle(this.localUp,t),this.headingDir.copy(this._tmpVec).applyQuaternion(this._tmpQuat).normalize(),this._applyGroupOrientation()}_computeYawFromHeading(){if(this._buildTangentRef(this.localUp,this._tmpVec),this._tmpForward.copy(this.headingDir).addScaledVector(this.localUp,-this.headingDir.dot(this.localUp)),this._tmpForward.lengthSq()<1e-6)return 0;this._tmpForward.normalize();const e=Q.clamp(this._tmpVec.dot(this._tmpForward),-1,1),t=Math.acos(e);this._tmpLeft.crossVectors(this._tmpVec,this._tmpForward);const o=this._tmpLeft.dot(this.localUp)>=0?1:-1;return t*o}_buildTangentRef(e,t){return t.set(0,0,1),t.addScaledVector(e,-t.dot(e)),t.lengthSq()<1e-4&&(t.set(1,0,0),t.addScaledVector(e,-t.dot(e))),t.normalize(),t}_applyGroupOrientation(){const e=this._tmpUp.copy(this.localUp).normalize(),t=this._tmpForward.copy(this.headingDir);t.addScaledVector(e,-t.dot(e)),t.lengthSq()<1e-6?this._buildTangentRef(e,t):t.normalize(),this.headingDir.copy(t);const o=this._tmpLeft.crossVectors(e,t).normalize();this._tmpMat4.makeBasis(o,e,t),this._tmpQuat.setFromRotationMatrix(this._tmpMat4),this._tmpEuler.set(this.avatarState.pitch,0,this.avatarState.roll,"YXZ"),this._tmpTiltQuat.setFromEuler(this._tmpEuler),this.group.quaternion.copy(this._tmpQuat).multiply(this._tmpTiltQuat)}_alignLocalUp(e,t){if(!e||e.lengthSq()<1e-6)return;this._tmpQuat.setFromUnitVectors(this.localUp,e);const o=Q.clamp(this.localUp.dot(e),-1,1);if(Math.acos(o)<1e-5)return;const i=Math.min(1,t);this._tmpTiltQuat.identity().slerp(this._tmpQuat,i),this.localUp.applyQuaternion(this._tmpTiltQuat).normalize(),this.headingDir.applyQuaternion(this._tmpTiltQuat),this.headingDir.addScaledVector(this.localUp,-this.headingDir.dot(this.localUp)),this.headingDir.lengthSq()<1e-6?this._buildTangentRef(this.localUp,this.headingDir):this.headingDir.normalize()}_rotateHeadingToward(e,t){if(!e||e.lengthSq()<1e-6||(this._tmpVec.copy(e).addScaledVector(this.localUp,-e.dot(this.localUp)),this._tmpVec.lengthSq()<1e-5))return 0;this._tmpVec.normalize();const o=Q.clamp(this.headingDir.dot(this._tmpVec),-1,1);let a=Math.acos(o);if(a<1e-4)return 0;this._tmpLeft.crossVectors(this.headingDir,this._tmpVec);const i=this._tmpLeft.dot(this.localUp)>=0?1:-1,n=a*i;return this._tmpQuat.setFromAxisAngle(this.localUp,n*Math.min(1,t)),this.headingDir.applyQuaternion(this._tmpQuat).normalize(),n}_resolveClipName(){if(this.avatarState.activeClip&&this.avatarState.activeClip!=="__auto__"&&this.actions[this.avatarState.activeClip])return this.avatarState.activeClip;const e=this.avatarState.mode,t=this._isSurfboardActive();return e==="surf"||e==="space"||e==="warp"||t?this.actions.Skill_Shenzizai_Surf?"Skill_Shenzizai_Surf":"Idle":e==="orbit"?this._moveSpeedNorm>.25?this.actions.Skill_Shenzizai_Surf?"Skill_Shenzizai_Surf":"Run":"Idle":this._moveSpeedNorm<.08?"Idle":this._moveSpeedNorm<.58?this.actions.Walk?"Walk":"Run":this.actions.Run?"Run":"Idle"}_playClip(e,t=.18){if(!this.actions[e])return;if(this._currentClipName===e){const i=this.actions[e];i.isRunning()||i.play();return}const o=this._currentClipName?this.actions[this._currentClipName]:null,a=this.actions[e];a.reset(),a.enabled=!0,a.setEffectiveTimeScale(1),a.setEffectiveWeight(1),a.play(),o&&o!==a&&t>.001?a.crossFadeFrom(o,t,!0):o&&o!==a&&o.stop(),this._currentClipName=e}_applySwordWristOverride(){if(!this.rightHandBone||this.avatarState.swordSheathed)return;let e=0;for(const t of["Idle","Run","Walk"]){const o=this.actions[t];o&&o.isRunning()&&(e+=o.getEffectiveWeight())}e=Q.clamp(e,0,1),e>=.999?this.rightHandBone.quaternion.copy(er):e>.001&&this.rightHandBone.quaternion.slerp(er,e)}_applyBinderHinges(e){const t=Q.clamp(e,0,1),o=t*t*(3-2*t);for(const a of tr){const i=this.binderNodes[a],n=Vd[a];if(!i||!n)continue;const r=Q.lerp(n.folded[0],n.deployed[0],o),u=Q.lerp(n.folded[1],n.deployed[1],o),l=Q.lerp(n.folded[2],n.deployed[2],o);i.rotation.set(r,u,l)}}_updateSwordTransition(e){const t=this._swordTransition;if(!t||!this.handSwordHolder||!this.scabbardSwordHolder)return;t.elapsed+=e;const o=Q.clamp(t.elapsed/t.duration,0,1),a=1/this.rootScale*ks,i=ks/1.12;if(o<.5){const n=o*2,r=Q.lerp(1,.06,n*n);t.targetSheathed?this.handSwordHolder.scale.setScalar(a*r):this.scabbardSwordHolder.scale.setScalar(i*r)}else{t.swapped||(t.swapped=!0,this.handSwordHolder.visible=!t.targetSheathed,this.scabbardSwordHolder.visible=t.targetSheathed);const n=(o-.5)*2,r=1-Math.pow(1-n,3),u=Q.lerp(.06,1,r);t.targetSheathed?this.scabbardSwordHolder.scale.setScalar(i*u):this.handSwordHolder.scale.setScalar(a*u)}for(const n of this._flashMeshes)n.visible=o>.01&&o<.99,n.material.uniforms.uProgress.value=o;if(o>=1){this.handSwordHolder.visible=!t.targetSheathed,this.scabbardSwordHolder.visible=t.targetSheathed,this.handSwordHolder.scale.setScalar(a),this.scabbardSwordHolder.scale.setScalar(i);for(const n of this._flashMeshes)n.visible=!1;this._swordTransition=null}}_isSurfboardActive(){return this._surfboardOverride!==null?this._surfboardOverride:this.avatarState.mode==="surf"||this.avatarState.mode==="space"||this.avatarState.mode==="warp"}_updateSurfboardAlignment(e,t,o){const a=o>.02;if(this.surfboardGroup.visible=a,!a){this.modelSlot.position.y=Q.lerp(this.modelSlot.position.y,0,Math.min(1,e*14));for(const l of this._thrusterRibbons)l.visible=!1;return}const i=Q.clamp(o,.05,1);this.surfboardGroup.scale.setScalar(i);const n=this._measureLowestFootInModelSlot();if(Number.isFinite(n)){const l=n-this._soleMargin,c=Q.clamp(Ud-l,-.35,.45);this.modelSlot.position.y=c}const r=Q.clamp(this._moveSpeedNorm+this._warpIntensity,0,1.5),u=.72+.65*this._speedEffectNorm+.55*this._warpIntensity;for(const l of this._thrusterRibbons)l.visible=!0,l.material.uniforms.uTime.value=t,l.material.uniforms.uSpeed.value=r,l.material.uniforms.uStretch.value=u,l.material.uniforms.uOpacity.value=(.65+.35*Math.min(1,r))*i}_updateHighSpeedVFX(e,t){const o=this.avatarState.mode==="walk"?0:Q.clamp(Math.max((this._speedMs-80)/220,this._boostActive?.85:0,this._pulseActive?1:0,this._warpIntensity),0,1),a=.65+.95*this._speedEffectNorm+.55*this._warpIntensity;for(const i of this._wingContrails)i.visible=o>.02,i.visible&&(i.material.uniforms.uTime.value=t,i.material.uniforms.uSpeed.value=Q.clamp(this._moveSpeedNorm+this._warpIntensity,0,1.5),i.material.uniforms.uStretch.value=a,i.material.uniforms.uOpacity.value=o*.88);if(this.velocity.lengthSq()>4&&this.avatarState.mode!=="warp"?(this._tmpInvQuat.copy(this.group.quaternion).invert(),this._tmpLocalVel.copy(this.velocity).applyQuaternion(this._tmpInvQuat).normalize()):this._tmpLocalVel.set(0,0,1),this._reentryMesh&&(this._reentryMesh.visible=this._reEntryIntensity>.01,this._reentryMesh.visible&&(this._reentryPivot.quaternion.setFromUnitVectors(this._zForward,this._tmpLocalVel),this._reentryMesh.material.uniforms.uTime.value=t,this._reentryMesh.material.uniforms.uIntensity.value=this._reEntryIntensity)),this._velocityStreaks){const i=Q.clamp(Math.max(this._pulseEffectNorm,this._warpIntensity),0,1),n=Q.clamp(this._speedEffectNorm*.22,0,.2),r=i*.48,u=Math.max(n,r);this._velocityStreaks.visible=u>.015,this._velocityStreaks.visible&&(this._streakPhase+=e*(.9+1.8*this._speedEffectNorm+4.8*i),this._streakPivot.quaternion.setFromUnitVectors(this._zForward,this._tmpLocalVel),this._velocityStreaks.material.uniforms.uStreamPhase.value=this._streakPhase,this._velocityStreaks.material.uniforms.uIntensity.value=u,this._velocityStreaks.material.uniforms.uWarpStretch.value=i)}}_updateSharedVisuals(e,t){var u,l;const o=Math.max(0,Math.min(.1,Number(e)||0)),a=Number.isFinite(t)?t:0,i=this.avatarState.wingsDeployed?1:0;this._wingDeployAnim=Q.lerp(this._wingDeployAnim,i,Math.min(1,o*7.5)),Math.abs(this._wingDeployAnim-i)<.002&&(this._wingDeployAnim=i),this._applyBinderHinges(this._wingDeployAnim);const n=this._isSurfboardActive()?1:0;if(this._surfBlend=Q.lerp(this._surfBlend,n,Math.min(1,o*10)),Math.abs(this._surfBlend-n)<.002&&(this._surfBlend=n),this._updateSwordTransition(o),this.isReady&&this.mixer){const c=this._resolveClipName(),d=!!this.avatarState.clipPaused;this._playClip(c,d?0:.18);const h=this.actions[c];if(h)if(d){const m=((u=h.getClip())==null?void 0:u.duration)||1;h.paused=!1,h.time=Q.clamp(this.avatarState.clipNormalizedTime,0,1)*m,this.mixer.update(0),h.paused=!0}else{h.paused=!1,this.mixer.update(o);const m=((l=h.getClip())==null?void 0:l.duration)||1;this.avatarState.clipNormalizedTime=h.time%m/m}else this.mixer.update(o);this._applySwordWristOverride(),this._updateSurfboardAlignment(o,a,this._surfBlend)}const r=this._pulseActive?1:this._boostActive?Q.clamp((this._speedMs-140)/340,.45,1):0;this.wingsSystem.update(o,a,this._wingDeployAnim,this._warpIntensity,this._moveSpeedNorm,r),this._updateHighSpeedVFX(o,a),this.avatarState.position[0]=this.group.position.x,this.avatarState.position[1]=this.group.position.y,this.avatarState.position[2]=this.group.position.z}updateSeamlessMovement(e,t,o,a,i=null,n=!1){const r=Math.max(0,Math.min(.05,Number(e)||0)),u=Number.isFinite(t)?t:0,l=th(o),c=!!this._photoOverride,d=this.group.position.length(),h=typeof i=="function"?i(this.group.position,d):null,m=h!=null&&h.upNormal?this._tmpSurfUp.copy(h.upNormal).normalize():this._tmpSurfUp.set(0,1,0);let f=Number.isFinite(h==null?void 0:h.altitude)?h.altitude:Math.max(0,this.group.position.y);if(this._lastAltitude=f,this._inAtmosphere=this._reentryLimit>0&&f<this._reentryLimit,c){this._applyGroupOrientation(),this._updateSharedVisuals(e,u);return}if(n){this.avatarState.mode="warp",this._pulseActive=!1,this._cruiseTargetPos=null,this._boostActive=!1,this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this._wingsManualOverride=null,this.toggleWings(!0,!0),this._warpIntensity=Q.lerp(this._warpIntensity,1,Math.min(1,r*5)),this._speedMs=Q.lerp(this._speedMs,11e4,Math.min(1,r*4)),this._speedEffectNorm=Q.lerp(this._speedEffectNorm,1,Math.min(1,r*6)),this._pulseEffectNorm=Q.lerp(this._pulseEffectNorm,1,Math.min(1,r*6)),this._reEntryIntensity=Q.lerp(this._reEntryIntensity,0,Math.min(1,r*10)),this._moveSpeedNorm=1.4,this.avatarState.pitch=Q.lerp(this.avatarState.pitch,.28,Math.min(1,r*6)),this.avatarState.roll=Q.lerp(this.avatarState.roll,Math.sin(u*2.4)*.08,Math.min(1,r*6)),this._applyGroupOrientation(),this._updateSharedVisuals(e,u);return}if(this._warpIntensity=Q.lerp(this._warpIntensity,0,Math.min(1,r*6)),r>0){const p=(a==null?void 0:a.quaternion)||this._tmpQuat.identity();this._tmpForward.set(0,0,-1).applyQuaternion(p).normalize(),this._tmpRight.set(1,0,0).applyQuaternion(p).normalize(),this._tmpUp.set(0,1,0).applyQuaternion(p).normalize();const v=l.forward!==0||l.right!==0||l.up||l.down;v&&(this._autoDiveTarget=null,this._autoDivePreferredHeading=null,this._orbitalClimbActive=!1,this._cruiseTargetPos&&(this._cruiseTargetPos=null,this._pulseActive=!1)),f>=this._atmoLimit?(this.avatarState.mode==="surf"||this.avatarState.mode==="walk"||this.avatarState.mode==="orbit"||this.avatarState.mode==="warp")&&(this.avatarState.mode="space"):((this.avatarState.mode==="space"||this.avatarState.mode==="orbit"||this.avatarState.mode==="warp")&&(this.avatarState.mode="surf"),f<this._pulseCutoffAlt&&this._pulseActive&&!this._cruiseTargetPos&&(this._pulseActive=!1));const y=Q.smoothstep(f,this._atmoLimit,this._spaceBlendEnd);this._tmpTargetUp.copy(m).lerp(this._tmpUp,y).normalize();const T=this.avatarState.mode==="walk"?r*14:r*((1-y)*8+y*3.5);this._alignLocalUp(this._tmpTargetUp,T);const _=this.avatarState.mode;if(_==="walk"){this._boostActive=l.sprint&&(l.forward!==0||l.right!==0),this._pulseActive=!1;const g=l.sprint?16:9,x=this._tmpMoveDir.copy(this._tmpForward).addScaledVector(this.localUp,-this._tmpForward.dot(this.localUp));x.lengthSq()<1e-4&&x.copy(this._tmpUp).addScaledVector(this.localUp,-this._tmpUp.dot(this.localUp)),x.normalize();const w=this._tmpLeft.crossVectors(x,this.localUp).normalize();this._tmpVec.set(0,0,0),this._tmpVec.addScaledVector(x,l.forward),this._tmpVec.addScaledVector(w,l.right),this._tmpVec.lengthSq()>1e-5&&this._tmpVec.normalize().multiplyScalar(g);let S=this.velocity.dot(m);this._tmpVelTan.copy(this.velocity).addScaledVector(m,-S);const M=this.isGrounded?Math.min(1,r*12):Math.min(1,r*5);this._tmpVelTan.lerp(this._tmpVec,M),l.jump&&!this._wasJumpPressed&&(this.isGrounded?(S=10.5,this.isGrounded=!1,this.jumpCount=1):(this.setMode("surf"),S=Math.max(S,16),this._surfBlend=Math.max(this._surfBlend,.15))),this._wasJumpPressed=l.jump,S-=24*r,this.velocity.copy(this._tmpVelTan).addScaledVector(m,S),this.group.position.addScaledVector(this.velocity,r);const A=typeof i=="function"?i(this.group.position,this.group.position.length()):null,k=A!=null&&A.upNormal?this._tmpSurfUp.copy(A.upNormal).normalize():m,F=Number.isFinite(A==null?void 0:A.altitude)?A.altitude:this.group.position.y;if(f=F,this._lastAltitude=F,F<=0){this.group.position.addScaledVector(k,-F);const E=this.velocity.dot(k);E<0&&this.velocity.addScaledVector(k,-E),this.isGrounded=!0,this.jumpCount=0,f=0,this._lastAltitude=0}else this.isGrounded=F<=.14&&this.velocity.dot(k)<=.2;const D=this._tmpVelTan.length();this._speedMs=this.velocity.length(),this._moveSpeedNorm=Q.clamp(D/16,0,1),D>.25&&this._rotateHeadingToward(this._tmpVelTan,r*11),this.avatarState.pitch=Q.lerp(this.avatarState.pitch,0,Math.min(1,r*10)),this.avatarState.roll=Q.lerp(this.avatarState.roll,0,Math.min(1,r*10))}else{this._wasJumpPressed=l.jump;const g=_==="space";let x=this._tmpVec.set(0,0,0),w=g?5.5:7.5,S=g?3.2:4.2;if(this._autoDiveTarget){this._boostActive=!0,this._pulseActive=!1,this._autoDiveTarget==="surface_below"?x.copy(m).multiplyScalar(-1):(x.copy(this._autoDiveTarget).sub(this.group.position),x.lengthSq()<1e-4&&x.copy(m).multiplyScalar(-1)),x.normalize();let M=420;if(f>4800?M=1100:f>900?M=430:f>180?M=Q.lerp(70,320,(f-180)/720):M=42,x.multiplyScalar(M),S=4.5,f<220&&this._autoDivePreferredHeading&&this._rotateHeadingToward(this._autoDivePreferredHeading,r*4.5),f<=58){this._autoDiveTarget=null,this._boostActive=!1,this._autoDivePreferredHeading&&(this._rotateHeadingToward(this._autoDivePreferredHeading,1),this._autoDivePreferredHeading=null);const A=this._tmpMoveDir.copy(this.headingDir).addScaledVector(m,-this.headingDir.dot(m));A.lengthSq()<1e-4?this._buildTangentRef(m,A):A.normalize(),this.velocity.copy(A).multiplyScalar(24),x.copy(this.velocity)}}else if(this._orbitalClimbActive){this._boostActive=!0,this._pulseActive=!1,x.copy(m).multiplyScalar(.92).addScaledVector(this.headingDir,.39).normalize();const M=f<this._atmoLimit?440:780;x.multiplyScalar(M),S=4,f>=this._orbitClimbTargetAlt&&(this._orbitalClimbActive=!1)}else if(this._cruiseTargetPos){this._boostActive=!0,this._pulseActive=!0,x.copy(this._cruiseTargetPos).sub(this.group.position);const M=x.length(),A=M-this._cruiseStandOff;if(A<=180)this._cruiseTargetPos=null,this._pulseActive=!1,this._boostActive=!1,this.velocity.multiplyScalar(.18),x.set(0,0,0),S=4.5;else{x.divideScalar(M||1);const k=Q.clamp(A*.72,480,11e4);x.multiplyScalar(k),S=2.4,w=6}}else if(this._pulseActive){this._boostActive=!0,x.copy(this._tmpForward).multiplyScalar(l.forward<0?.5:1),x.addScaledVector(this._tmpRight,l.right*.55),l.up&&x.addScaledVector(this._tmpUp,.45),l.down&&x.addScaledVector(this._tmpUp,-.45),x.lengthSq()<1e-4&&x.copy(this._tmpForward);const M=Math.max(1600,11e4*this._pulseApproachScale);x.normalize().multiplyScalar(M),S=1.65,w=5}else{const M=l.sprint;this._boostActive=M;const A=M&&!v?1:l.forward;if(x.addScaledVector(this._tmpForward,A),x.addScaledVector(this._tmpRight,l.right),l.up&&x.addScaledVector(g?this._tmpUp:m,1),l.down&&x.addScaledVector(g?this._tmpUp:m,-1),x.lengthSq()>1e-4){x.normalize();let k;if(g)k=M?680:180,S=M?2.6:4.2;else{k=M?460:145;const F=this.velocity.length();!M&&F<28&&this.velocity.addScaledVector(x,Math.min(28,(28-F)*Math.min(1,r*8))),S=M?2.2:3.8}x.multiplyScalar(k)}else x.set(0,0,0),S=g?3:3.5}if(!g&&!this._autoDiveTarget&&!this._orbitalClimbActive){const M=this.velocity.length(),A=this._boostActive?500:190;if(M>A){const k=Q.lerp(M,A,Math.min(1,r*2.5));this.velocity.multiplyScalar(k/M)}}if(this.velocity.lerp(x,Math.min(1,r*S)),this.group.position.addScaledVector(this.velocity,r),!g||f<this._atmoLimit*1.15){const M=typeof i=="function"?i(this.group.position,this.group.position.length()):null,A=M!=null&&M.upNormal?this._tmpSurfUp.copy(M.upNormal).normalize():m,k=Number.isFinite(M==null?void 0:M.altitude)?M.altitude:this.group.position.y;f=k,this._lastAltitude=k;const F=.45;if(k<F){this.group.position.addScaledVector(A,F-k);const D=this.velocity.dot(A);D<0&&this.velocity.addScaledVector(A,-D),f=F,this._lastAltitude=F}this.isGrounded=f<=F+.1}else this.isGrounded=!1;if(this._speedMs=this.velocity.length(),this._moveSpeedNorm=Q.clamp(this._speedMs/145,0,1.5),this._speedMs>1.2){const M=this._rotateHeadingToward(this.velocity,r*w),A=Q.clamp(this.velocity.dot(this.localUp)/this._speedMs,-.95,.95),k=Q.clamp(-Math.asin(A)*.65,-.62,.62),F=Q.clamp(-M*.55,-.45,.45);this.avatarState.pitch=Q.lerp(this.avatarState.pitch,k,Math.min(1,r*6)),this.avatarState.roll=Q.lerp(this.avatarState.roll,F,Math.min(1,r*6))}else this.avatarState.pitch=Q.lerp(this.avatarState.pitch,Math.sin(u*1.4)*.03,Math.min(1,r*4)),this.avatarState.roll=Q.lerp(this.avatarState.roll,0,Math.min(1,r*4))}let C=0;this._speedMs>110&&(this._speedMs<=480?C=Q.smoothstep(this._speedMs,110,480)*.52:this._speedMs<=720?C=.52+Q.smoothstep(this._speedMs,480,720)*.2:C=.72+Q.smoothstep(this._speedMs,720,18e3)*.28),this._speedEffectNorm=Q.lerp(this._speedEffectNorm,C,Math.min(1,r*6));const P=this._pulseActive?Q.clamp(.35+Q.smoothstep(this._speedMs,900,18e3)*.65,0,1):0;this._pulseEffectNorm=Q.lerp(this._pulseEffectNorm,P,Math.min(1,r*3.8)),this._inAtmosphere=this._reentryLimit>0&&f<this._reentryLimit;let b=0;if(this._inAtmosphere&&this._speedMs>=245){const g=Q.smoothstep(this._speedMs,245,430),x=1-Q.smoothstep(f,this._reentryLimit*.82,this._reentryLimit);b=g*x}if(this._reEntryIntensity=Q.lerp(this._reEntryIntensity,b,Math.min(1,r*7.5)),this._wingsManualOverride===null){const g=this.avatarState.mode==="walk"?!1:this.avatarState.mode==="warp"||this._pulseActive||this._boostActive||this._orbitalClimbActive||!!this._autoDiveTarget||this.avatarState.mode==="space"&&this._speedMs>28;this.toggleWings(g,!0)}this.avatarState.yaw=this._computeYawFromHeading()}this._applyGroupOrientation(),this._updateSharedVisuals(e,u)}updateSurfaceMovement(e,t,o,a=0,i=0,n=null){const u={quaternion:this._tmpQuat.setFromEuler(this._tmpEuler.set(i,a,0,"YXZ"))},l=c=>{const d=typeof n=="function"?n(c.x,c.z,c.y):0;return{groundRadius:d,altitude:c.y-d,upNormal:new B(0,1,0),isRingworld:!1}};this.updateSeamlessMovement(e,t,o,u,l,!1)}updateOrbitOrWarp(e,t,o,a,i=!1){const n={quaternion:a||new $e},r=u=>({groundRadius:0,altitude:Math.max(6800,u.length()),upNormal:new B(0,1,0),isRingworld:!1});this.updateSeamlessMovement(e,t,o,n,r,i)}dispose(){var t;this.wingsSystem.dispose(),this.mixer&&(this.mixer.stopAllAction(),this.heroRoot&&this.mixer.uncacheRoot(this.heroRoot),this.mixer=null),(o=>{o&&o.traverse(a=>{var i,n,r,u;a.geometry&&((n=(i=a.geometry).dispose)==null||n.call(i)),a.material&&(Array.isArray(a.material)?a.material.forEach(l=>{var c;return(c=l==null?void 0:l.dispose)==null?void 0:c.call(l)}):(u=(r=a.material)==null?void 0:r.dispose)==null||u.call(r))})})(this.group);for(const o of this._disposables)(t=o==null?void 0:o.dispose)==null||t.call(o);this._disposables.length=0,this.group.parent&&this.group.parent.remove(this.group),this.actions={},this.binderNodes={},this._energyCoreMats=[],this._thrusterRibbons=[],this._wingContrails=[],this._flashMeshes=[],this._reentryMesh=null,this._velocityStreaks=null,this.isReady=!1}}const nh="cosmos_zen_album_v1",ih=1,ca="photos",ar={free:null,"16:9":16/9,"21:9":21/9,"2.39:1":2.39,"9:16":9/16,"1:1":1},rh={none:0,cyber:1,dune:2,ink:3,mono:4};function Kn(){return new Promise((s,e)=>{if(typeof indexedDB>"u"){e(new Error("IndexedDB unavailable"));return}const t=indexedDB.open(nh,ih);t.onupgradeneeded=()=>{const o=t.result;o.objectStoreNames.contains(ca)||o.createObjectStore(ca,{keyPath:"id"})},t.onsuccess=()=>s(t.result),t.onerror=()=>e(t.error)})}async function lh(s){const e=await Kn();return new Promise((t,o)=>{const a=e.transaction(ca,"readwrite");a.objectStore(ca).put(s),a.oncomplete=()=>{e.close(),t()},a.onerror=()=>{e.close(),o(a.error)}})}async function ch(){const s=await Kn();return new Promise((e,t)=>{const a=s.transaction(ca,"readonly").objectStore(ca).getAll();a.onsuccess=()=>{const i=Array.isArray(a.result)?a.result:[];i.sort((n,r)=>(r.timestamp||0)-(n.timestamp||0)),s.close(),e(i)},a.onerror=()=>{s.close(),t(a.error)}})}async function uh(s){const e=await Kn();return new Promise((t,o)=>{const a=e.transaction(ca,"readwrite");a.objectStore(ca).delete(s),a.oncomplete=()=>{e.close(),t()},a.onerror=()=>{e.close(),o(a.error)}})}function sr(s,e){const t=document.createElement("a");t.href=s,t.download=e,document.body.appendChild(t),t.click(),document.body.removeChild(t)}function dh(s){const e=new Date(s),t=o=>String(o).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())} ${t(e.getHours())}:${t(e.getMinutes())}`}class hh{constructor({renderer:e,atmospherePipeline:t,scene:o,camera:a,worldClock:i,yijian:n,getCurrentPlanetSpec:r,getCurrentMode:u,getShaderTimeSec:l,onRequestWarpSeed:c,showToast:d}){this.renderer=e,this.atmospherePipeline=t,this.scene=o,this.camera=a,this.worldClock=i,this.yijian=n,this.getCurrentPlanetSpec=r,this.getCurrentMode=u,this.getShaderTimeSec=l,this.onRequestWarpSeed=c,this.showToast=d||(()=>{}),this.active=!1,this.albumOpen=!1,this.savedCamPos=new B,this.savedCamQuat=new $e,this.savedCamFov=64,this.savedBloomStrength=.18,this.savedVignette=.12,this.savedGradeMode=0,this.refUp=new B(0,1,0),this.basisQuat=new $e,this.camYaw=0,this.camPitch=0,this.camRollDeg=0,this.fov=42,this.vignette=.35,this.bloomStrength=.28,this.aspect="free",this.grade="none",this.clipId="__auto__",this.frameNorm=0,this.framePaused=!1,this.heroYawDeg=0,this.surfboardOverride=null,this.sunAzDeg=0,this.sunElDeg=28,this.hazeMult=1,this._tmpEuler=new oo(0,0,0,"YXZ"),this._tmpQuat=new $e,this._tmpMat4=new We,this._tmpForward=new B,this._tmpRight=new B,this._tmpUp=new B,this._tmpHorizFwd=new B,this._tmpHorizRight=new B,this._tmpHorizBack=new B,this._tmpSun=new B,this._cacheDom(),this._populateClips(),this._bindEvents()}_cacheDom(){const e=t=>document.getElementById(t);this.dom={hudRoot:e("cosmos-hud"),drawer:e("photo-studio-drawer"),btnClosePhoto:e("btn-close-photo"),btnTogglePhoto:e("btn-toggle-photo"),letterTop:e("cinema-letterbox-top"),letterBottom:e("cinema-letterbox-bottom"),letterLeft:e("cinema-letterbox-left"),letterRight:e("cinema-letterbox-right"),vignetteEl:e("cinema-vignette"),shutterFlash:e("shutter-flash"),ctrlFov:e("ctrl-fov"),valFov:e("val-fov"),ctrlRoll:e("ctrl-roll"),valRoll:e("val-roll"),ctrlVig:e("ctrl-vig"),valVig:e("val-vig"),ctrlBloom:e("ctrl-bloom"),valBloom:e("val-bloom"),ctrlAspect:e("ctrl-aspect"),ctrlGrade:e("ctrl-grade"),ctrlClip:e("ctrl-clip"),ctrlFrame:e("ctrl-frame"),valFrame:e("val-frame"),btnFramePlay:e("btn-frame-play"),btnFrameFreeze:e("btn-frame-freeze"),ctrlYaw:e("ctrl-yaw"),valYaw:e("val-yaw"),btnSword:e("btn-photo-sword"),btnWings:e("btn-photo-wings"),btnBoard:e("btn-photo-board"),btnPalette:e("btn-photo-palette"),ctrlSunAz:e("ctrl-sun-az"),valSunAz:e("val-sun-az"),ctrlSunEl:e("ctrl-sun-el"),valSunEl:e("val-sun-el"),ctrlHaze:e("ctrl-haze"),valHaze:e("val-haze"),btnResetSun:e("btn-reset-sun"),ctrlWatermark:e("ctrl-watermark"),btnShutter:e("btn-shutter"),albumModal:e("album-modal"),albumGrid:e("album-grid"),btnCloseAlbum:e("btn-close-album")}}_populateClips(){const e=this.dom.ctrlClip;if(!e)return;e.innerHTML="";const t=Array.isArray(yn)&&yn.length>0?yn:[{id:"__auto__",labelZh:"自动 (随状态)"}];for(const o of t){const a=document.createElement("option");a.value=o.id,a.textContent=o.labelZh||o.id,e.appendChild(a)}}_bindEvents(){var t,o,a,i,n,r,u,l,c,d,h,m,f,p,v,y,T,_,C,P,b,g;const e=this.dom;(t=e.btnClosePhoto)==null||t.addEventListener("click",()=>this.exit()),(o=e.ctrlFov)==null||o.addEventListener("input",()=>{this.fov=Q.clamp(parseFloat(e.ctrlFov.value),10,100),e.valFov&&(e.valFov.textContent=`${Math.round(this.fov)}°`),this.camera.fov=this.fov,this.camera.updateProjectionMatrix()}),(a=e.ctrlRoll)==null||a.addEventListener("input",()=>{this.camRollDeg=Q.clamp(parseFloat(e.ctrlRoll.value),-45,45),e.valRoll&&(e.valRoll.textContent=`${Math.round(this.camRollDeg)}°`),this._applyCameraEuler()}),(i=e.ctrlVig)==null||i.addEventListener("input",()=>{const x=Q.clamp(parseFloat(e.ctrlVig.value),0,90);this.vignette=x/100,e.valVig&&(e.valVig.textContent=`${Math.round(x)}%`),this._applyPostEffects()}),(n=e.ctrlBloom)==null||n.addEventListener("input",()=>{this.bloomStrength=Q.clamp(parseFloat(e.ctrlBloom.value),0,1.8),e.valBloom&&(e.valBloom.textContent=this.bloomStrength.toFixed(2)),this._applyPostEffects()}),(r=e.ctrlAspect)==null||r.addEventListener("change",()=>{this.aspect=e.ctrlAspect.value,this.applyAspectBars()}),(u=e.ctrlGrade)==null||u.addEventListener("change",()=>{this.grade=e.ctrlGrade.value,this._applyPostEffects()}),(l=e.ctrlClip)==null||l.addEventListener("change",()=>{this.clipId=e.ctrlClip.value,this._applyPose()}),(c=e.ctrlFrame)==null||c.addEventListener("input",()=>{this.frameNorm=Q.clamp(parseFloat(e.ctrlFrame.value),0,1),this.framePaused=!0,this._syncFrameButtons(),this._applyPose()}),(d=e.btnFramePlay)==null||d.addEventListener("click",()=>{this.framePaused=!1,this._syncFrameButtons(),this._applyPose()}),(h=e.btnFrameFreeze)==null||h.addEventListener("click",()=>{this.framePaused=!0,this._syncFrameButtons(),this._applyPose()}),(m=e.ctrlYaw)==null||m.addEventListener("input",()=>{var x,w;this.heroYawDeg=parseFloat(e.ctrlYaw.value),e.valYaw&&(e.valYaw.textContent=`${Math.round(this.heroYawDeg)}°`),(w=(x=this.yijian)==null?void 0:x.setYaw)==null||w.call(x,Q.degToRad(this.heroYawDeg))}),(f=e.btnSword)==null||f.addEventListener("click",()=>{var x,w;(w=(x=this.yijian)==null?void 0:x.toggleSwordSheathe)==null||w.call(x),this._syncHeroToggles()}),(p=e.btnWings)==null||p.addEventListener("click",()=>{var x,w;(w=(x=this.yijian)==null?void 0:x.toggleWings)==null||w.call(x),this._syncHeroToggles()}),(v=e.btnBoard)==null||v.addEventListener("click",()=>{var S,M,A;const x=((S=this.getCurrentMode)==null?void 0:S.call(this))||"orbit",w=this.surfboardOverride!==null?this.surfboardOverride:x==="surf"||x==="space"||x==="orbit";this.surfboardOverride=!w,(A=(M=this.yijian)==null?void 0:M.setSurfboardOverride)==null||A.call(M,this.surfboardOverride),this._syncHeroToggles()}),(y=e.btnPalette)==null||y.addEventListener("click",()=>{var x,w;(w=(x=this.yijian)==null?void 0:x.cycleWingPalette)==null||w.call(x),this.showToast("已切换光翼能量配色")}),(T=e.ctrlSunAz)==null||T.addEventListener("input",()=>{this.sunAzDeg=parseFloat(e.ctrlSunAz.value),e.valSunAz&&(e.valSunAz.textContent=`${Math.round(this.sunAzDeg)}°`),this._applyCelestialOverrides()}),(_=e.ctrlSunEl)==null||_.addEventListener("input",()=>{this.sunElDeg=parseFloat(e.ctrlSunEl.value),e.valSunEl&&(e.valSunEl.textContent=`${Math.round(this.sunElDeg)}°`),this._applyCelestialOverrides()}),(C=e.ctrlHaze)==null||C.addEventListener("input",()=>{this.hazeMult=parseFloat(e.ctrlHaze.value),e.valHaze&&(e.valHaze.textContent=`${this.hazeMult.toFixed(2)}x`),this._applyCelestialOverrides()}),(P=e.btnResetSun)==null||P.addEventListener("click",()=>{var x,w;(w=(x=this.worldClock)==null?void 0:x.resetPhotoCelestialToLive)==null||w.call(x),this._syncSunFromLiveClock(),this.showToast("已恢复当前星球实时天体光影")}),(b=e.btnShutter)==null||b.addEventListener("click",()=>this.capturePhoto()),(g=e.btnCloseAlbum)==null||g.addEventListener("click",()=>this.closeAlbum()),this._onResize=()=>{this.active&&this.applyAspectBars()},window.addEventListener("resize",this._onResize)}_buildSphericalCameraBasis(){var o;const e=(o=this.yijian)==null?void 0:o.localUp;e&&e.lengthSq()>.5?this.refUp.copy(e).normalize():this.refUp.set(0,1,0),this._tmpForward.set(0,0,-1).applyQuaternion(this.camera.quaternion).normalize();const t=Q.clamp(this._tmpForward.dot(this.refUp),-.99,.99);this.camPitch=Q.clamp(Math.asin(t),-1.48,1.48),this._tmpHorizFwd.copy(this._tmpForward).addScaledVector(this.refUp,-this._tmpForward.dot(this.refUp)),this._tmpHorizFwd.lengthSq()<1e-6&&(this._tmpRight.set(1,0,0).applyQuaternion(this.camera.quaternion),this._tmpHorizFwd.crossVectors(this.refUp,this._tmpRight),this._tmpHorizFwd.lengthSq()<1e-6&&this._tmpHorizFwd.set(0,0,-1)),this._tmpHorizFwd.normalize(),this._tmpHorizRight.crossVectors(this._tmpHorizFwd,this.refUp),this._tmpHorizRight.lengthSq()<1e-6&&this._tmpHorizRight.set(1,0,0),this._tmpHorizRight.normalize(),this._tmpHorizBack.copy(this._tmpHorizFwd).negate(),this._tmpMat4.makeBasis(this._tmpHorizRight,this.refUp,this._tmpHorizBack),this.basisQuat.setFromRotationMatrix(this._tmpMat4),this.camYaw=0,this.camRollDeg=0}enter(){var n,r,u,l,c,d,h,m,f,p,v,y,T;if(this.active)return;this.active=!0,this.savedCamPos.copy(this.camera.position),this.savedCamQuat.copy(this.camera.quaternion),this.savedCamFov=this.camera.fov;const e=(n=this.atmospherePipeline)==null?void 0:n.bloomPass,t=(u=(r=this.atmospherePipeline)==null?void 0:r.gradeWarpPass)==null?void 0:u.uniforms;this.savedBloomStrength=typeof(e==null?void 0:e.strength)=="number"?e.strength:.18,this.savedVignette=typeof((l=t==null?void 0:t.uVignette)==null?void 0:l.value)=="number"?t.uVignette.value:.08,this.savedGradeMode=typeof((c=t==null?void 0:t.uGradeMode)==null?void 0:c.value)=="number"?t.uGradeMode.value:0,this._buildSphericalCameraBasis(),this.fov=Q.clamp(Math.round(this.camera.fov),10,100),this.bloomStrength=Q.clamp(Math.max(.24,this.savedBloomStrength),0,1.8),(h=(d=this.worldClock)==null?void 0:d.enterPhotoMode)==null||h.call(d),this._populateClips();const o=((m=this.yijian)==null?void 0:m.avatarState)||{};this.clipId=o.activeClip||"__auto__",this.frameNorm=Number(o.clipNormalizedTime||0),this.framePaused=!!o.clipPaused,this.surfboardOverride=null;const a=(p=(f=this.yijian)==null?void 0:f._computeYawFromHeading)==null?void 0:p.call(f);let i=Q.radToDeg(Number.isFinite(a)?a:o.yaw||0);i=((i+180)%360+360)%360-180,this.heroYawDeg=Math.round(i),this._syncSunFromLiveClock(),this._syncAllUiControls(),this._applyPostEffects(),this.applyAspectBars(),(v=this.dom.hudRoot)==null||v.classList.add("photo-mode"),(y=this.dom.drawer)==null||y.classList.remove("hidden"),(T=this.dom.btnTogglePhoto)==null||T.classList.add("active"),this.showToast("进入旅拍导演台 · WASD/QE(沿局部天顶) 运镜 · Space 快门")}exit(){var e,t,o,a,i,n,r,u,l,c,d;this.active&&(this.active=!1,(t=(e=this.worldClock)==null?void 0:e.exitPhotoMode)==null||t.call(e),(a=(o=this.yijian)==null?void 0:o.clearPhotoPose)==null||a.call(o),(n=(i=this.yijian)==null?void 0:i.setSurfboardOverride)==null||n.call(i,null),this.surfboardOverride=null,this.camera.position.copy(this.savedCamPos),this.camera.quaternion.copy(this.savedCamQuat),this.camera.fov=this.savedCamFov,this.camera.updateProjectionMatrix(),this.aspect="free",this.grade="none",this.vignette=this.savedVignette,this.bloomStrength=this.savedBloomStrength,(u=(r=this.atmospherePipeline)==null?void 0:r.setPostParams)==null||u.call(r,{bloomStrength:this.savedBloomStrength,vignette:this.savedVignette,gradeMode:this.savedGradeMode}),this.applyAspectBars(),(l=this.dom.hudRoot)==null||l.classList.remove("photo-mode"),(c=this.dom.drawer)==null||c.classList.add("hidden"),(d=this.dom.btnTogglePhoto)==null||d.classList.remove("active"),this.showToast("已退出导演台并恢复实时星钟"))}toggle(){this.active?this.exit():this.enter()}isActive(){return this.active}_syncSunFromLiveClock(){var o,a,i;const e=(o=this.getCurrentPlanetSpec)==null?void 0:o.call(this);if(this.sunAzDeg=0,this.hazeMult=1,e&&((a=this.worldClock)!=null&&a.getSunDirection)){this.worldClock.getSunDirection(e,this._tmpSun);const n=(i=this.yijian)!=null&&i.localUp&&this.yijian.localUp.lengthSq()>.5?this.yijian.localUp:this.refUp,r=Q.clamp(this._tmpSun.dot(n),-1,1),u=Math.asin(r);this.sunElDeg=Math.round(Q.clamp(Q.radToDeg(u),-12,82))}else this.sunElDeg=28;const t=this.dom;t.ctrlSunAz&&(t.ctrlSunAz.value=String(this.sunAzDeg)),t.valSunAz&&(t.valSunAz.textContent=`${this.sunAzDeg}°`),t.ctrlSunEl&&(t.ctrlSunEl.value=String(this.sunElDeg)),t.valSunEl&&(t.valSunEl.textContent=`${this.sunElDeg}°`),t.ctrlHaze&&(t.ctrlHaze.value=String(this.hazeMult)),t.valHaze&&(t.valHaze.textContent=`${this.hazeMult.toFixed(2)}x`)}_syncAllUiControls(){const e=this.dom;e.ctrlFov&&(e.ctrlFov.value=String(this.fov)),e.valFov&&(e.valFov.textContent=`${Math.round(this.fov)}°`),e.ctrlRoll&&(e.ctrlRoll.value=String(this.camRollDeg)),e.valRoll&&(e.valRoll.textContent=`${Math.round(this.camRollDeg)}°`),e.ctrlVig&&(e.ctrlVig.value=String(Math.round(this.vignette*100))),e.valVig&&(e.valVig.textContent=`${Math.round(this.vignette*100)}%`),e.ctrlBloom&&(e.ctrlBloom.value=String(this.bloomStrength)),e.valBloom&&(e.valBloom.textContent=this.bloomStrength.toFixed(2)),e.ctrlAspect&&(e.ctrlAspect.value=this.aspect),e.ctrlGrade&&(e.ctrlGrade.value=this.grade),e.ctrlClip&&(e.ctrlClip.value=this.clipId),e.ctrlFrame&&(e.ctrlFrame.value=String(this.frameNorm)),e.ctrlYaw&&(e.ctrlYaw.value=String(this.heroYawDeg)),e.valYaw&&(e.valYaw.textContent=`${this.heroYawDeg}°`),this._syncFrameButtons(),this._syncHeroToggles()}_syncFrameButtons(){var t,o,a,i;const e=this.dom;this.framePaused?((t=e.btnFramePlay)==null||t.classList.remove("active"),(o=e.btnFrameFreeze)==null||o.classList.add("active"),e.valFrame&&(e.valFrame.textContent=`${(this.frameNorm*100).toFixed(1)}%`)):((a=e.btnFramePlay)==null||a.classList.add("active"),(i=e.btnFrameFreeze)==null||i.classList.remove("active"),e.valFrame&&(e.valFrame.textContent="实时"))}_syncHeroToggles(){var o,a;const e=((o=this.yijian)==null?void 0:o.avatarState)||{},t=this.dom;if(t.btnSword&&(t.btnSword.classList.toggle("active",!!e.swordSheathed),t.btnSword.textContent=e.swordSheathed?"已收剑 [I]":"持剑在手 [I]"),t.btnWings&&t.btnWings.classList.toggle("active",!!e.wingsDeployed),t.btnBoard){const i=((a=this.getCurrentMode)==null?void 0:a.call(this))||"orbit",n=this.surfboardOverride!==null?this.surfboardOverride:i==="surf"||i==="space"||i==="orbit";t.btnBoard.classList.toggle("active",!!n)}}_applyPose(){var e,t;(t=(e=this.yijian)==null?void 0:e.setPhotoPose)==null||t.call(e,this.clipId,this.frameNorm,this.framePaused)}_applyCelestialOverrides(){var e,t;(t=(e=this.worldClock)==null?void 0:e.setPhotoOverrides)==null||t.call(e,{sunAzimuthOffsetDeg:this.sunAzDeg,sunElevationOverrideDeg:this.sunElDeg,hazeMultiplier:this.hazeMult})}_applyPostEffects(){var e,t;(t=(e=this.atmospherePipeline)==null?void 0:e.setPostParams)==null||t.call(e,{bloomStrength:this.bloomStrength,vignette:this.active?this.vignette:this.savedVignette,gradeMode:rh[this.grade]??0}),this.dom.vignetteEl&&(this.dom.vignetteEl.style.opacity="0")}applyAspectBars(){const e=this.dom,t=ar[this.aspect]??null;let o=0,a=0;if(t&&window.innerHeight>0&&window.innerWidth>0){const i=window.innerWidth/window.innerHeight;i>t?a=Math.max(0,(window.innerWidth-window.innerHeight*t)*.5):i<t&&(o=Math.max(0,(window.innerHeight-window.innerWidth/t)*.5))}e.letterTop&&(e.letterTop.style.height=`${o}px`),e.letterBottom&&(e.letterBottom.style.height=`${o}px`),e.letterLeft&&(e.letterLeft.style.width=`${a}px`),e.letterRight&&(e.letterRight.style.width=`${a}px`)}_applyCameraEuler(){this._tmpEuler.set(this.camPitch,this.camYaw,Q.degToRad(this.camRollDeg),"YXZ"),this._tmpQuat.setFromEuler(this._tmpEuler),this.camera.quaternion.copy(this.basisQuat).multiply(this._tmpQuat)}update(e,t){var d,h,m,f;if(!this.active)return;const o=Math.min(e,.05),a=((h=(d=this.yijian)==null?void 0:d.getFlightTelemetry)==null?void 0:h.call(d))||{},i=Number.isFinite(a.altitudeM)?a.altitudeM:0,n=i>4200||(((m=this.getCurrentMode)==null?void 0:m.call(this))||"")==="orbit";if((f=this.yijian)!=null&&f.localUp&&this.yijian.localUp.lengthSq()>.5&&this.refUp.copy(this.yijian.localUp).normalize(),(t.lookDx||t.lookDy)&&(this.camYaw-=t.lookDx*.0032,this.camPitch=Q.clamp(this.camPitch-t.lookDy*.0032,-1.48,1.48),t.lookDx=0,t.lookDy=0),this._applyCameraEuler(),this._tmpForward.set(0,0,-1).applyQuaternion(this.camera.quaternion).normalize(),this._tmpRight.set(1,0,0).applyQuaternion(this.camera.quaternion).normalize(),this._tmpUp.set(0,1,0).applyQuaternion(this.camera.quaternion).normalize(),t.panDx||t.panDy){const p=n?.12:.032;this.camera.position.addScaledVector(this._tmpRight,-t.panDx*p),this.camera.position.addScaledVector(this._tmpUp,t.panDy*p),t.panDx=0,t.panDy=0}if(t.wheelDelta){const p=n?.06:.024;this.camera.position.addScaledVector(this._tmpForward,-t.wheelDelta*p),t.wheelDelta=0}const r=t.keys||{},u=!!(r.ShiftLeft||r.ShiftRight),c=Q.lerp(18,92,Q.smoothstep(i,80,4500))*(u?3.2:1)*o;r.KeyW&&this.camera.position.addScaledVector(this._tmpForward,c),r.KeyS&&this.camera.position.addScaledVector(this._tmpForward,-c),r.KeyD&&this.camera.position.addScaledVector(this._tmpRight,c),r.KeyA&&this.camera.position.addScaledVector(this._tmpRight,-c),r.KeyE&&this.camera.position.addScaledVector(this.refUp,c),r.KeyQ&&this.camera.position.addScaledVector(this.refUp,-c),Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}async capturePhoto(){var P,b,g,x,w,S,M,A;if(!this.renderer||!this.atmospherePipeline||!this.scene)return;const e=((b=(P=this.worldClock)==null?void 0:P.getSimTime)==null?void 0:b.call(P))??Date.now()*.001,t=((g=this.getShaderTimeSec)==null?void 0:g.call(this))??(e%3600+3600)%3600;this.atmospherePipeline.render(this.scene,this.camera,t);const o=this.renderer.domElement,a=o.width,i=o.height;if(!a||!i)return;const n=ar[this.aspect]??null;let r=0,u=0,l=a,c=i;if(n){const k=a/i;k>n?(l=Math.round(i*n),r=Math.round((a-l)*.5)):k<n&&(c=Math.round(a/n),u=Math.round((i-c)*.5))}const d=document.createElement("canvas");d.width=l,d.height=c;const h=d.getContext("2d");if(!h)return;h.drawImage(o,r,u,l,c,0,0,l,c);const m=((x=this.getCurrentPlanetSpec)==null?void 0:x.call(this))||{seed:"UNKNOWN",nameZh:"未知星域",skyMegastructure:{nameZh:""}};if((w=this.dom.ctrlWatermark)!=null&&w.checked){const k=((S=m.skyMegastructure)==null?void 0:S.nameZh)||"",F=k?`${m.nameZh} · ${m.seed} · ${k}`:`${m.nameZh} · ${m.seed}`,D=Math.max(18,Math.round(Math.min(l,c)*.026)),E=Math.max(13,Math.round(Math.min(l,c)*.019));h.save(),h.font=`500 ${E}px "PingFang SC", "Microsoft YaHei", Consolas, monospace`,h.textAlign="right",h.textBaseline="bottom",h.shadowColor="rgba(0, 0, 0, 0.85)",h.shadowBlur=10,h.fillStyle="rgba(238, 246, 255, 0.86)",h.fillText(F,l-D,c-D);const z=h.measureText(F).width;h.strokeStyle="rgba(88, 232, 255, 0.65)",h.lineWidth=Math.max(1.5,E*.09),h.beginPath(),h.moveTo(l-D-z,c-D-E-6),h.lineTo(l-D,c-D-E-6),h.stroke(),h.restore()}this.dom.shutterFlash&&(this.dom.shutterFlash.classList.add("flash"),requestAnimationFrame(()=>{requestAnimationFrame(()=>{var k;(k=this.dom.shutterFlash)==null||k.classList.remove("flash")})}));const f=Date.now(),v=`megacosmos_${String(m.seed||"COSMOS").replace(/[^a-zA-Z0-9_-]/g,"_")}_${f}.png`;d.toBlob(k=>{if(!k)return;const F=URL.createObjectURL(k);sr(F,v),setTimeout(()=>URL.revokeObjectURL(F),4e3)},"image/png");const T=Math.min(1,512/l),_=document.createElement("canvas");_.width=Math.max(1,Math.round(l*T)),_.height=Math.max(1,Math.round(c*T));const C=_.getContext("2d");if(C){C.drawImage(d,0,0,_.width,_.height);const k=_.toDataURL("image/webp",.82),F={id:`${f}_${Math.random().toString(36).slice(2,7)}`,seed:m.seed,planetName:m.nameZh,megaName:((M=m.skyMegastructure)==null?void 0:M.nameZh)||"星海奇观",mode:((A=this.getCurrentMode)==null?void 0:A.call(this))||"orbit",timestamp:f,thumbDataUrl:k};try{await lh(F),this.albumOpen&&await this.renderAlbumGrid(),this.showToast(`已定格「${m.nameZh}」并存入星海相册`)}catch(D){console.warn("Album IndexedDB save failed:",D),this.showToast("已下载高清成片（相册本地存储受限）")}}}async openAlbum(){var e;this.albumOpen=!0,(e=this.dom.albumModal)==null||e.classList.remove("hidden"),await this.renderAlbumGrid()}closeAlbum(){var e;this.albumOpen=!1,(e=this.dom.albumModal)==null||e.classList.add("hidden")}toggleAlbum(){this.albumOpen?this.closeAlbum():this.openAlbum()}isAlbumOpen(){return this.albumOpen}async renderAlbumGrid(){const e=this.dom.albumGrid;if(!e)return;let t=[];try{t=await ch()}catch(o){console.warn("Album load error:",o)}if(e.innerHTML="",!t.length){const o=document.createElement("div");o.className="album-empty",o.textContent="相册尚空 · 按 [P] 打开旅拍导演台并按下快门 [Space]，将宇宙奇观与坐标种子永久留存",e.appendChild(o);return}for(const o of t){const a=document.createElement("div");a.className="album-item";const i=document.createElement("img");i.src=o.thumbDataUrl,i.alt=`${o.planetName||""} ${o.seed||""}`,a.appendChild(i);const n=document.createElement("div");n.className="album-meta";const r=document.createElement("div");r.className="album-title",r.textContent=`${o.planetName||"未知星球"} · ${o.seed||""}`;const u=document.createElement("div");u.className="album-sub",u.textContent=`${o.megaName||""} · ${dh(o.timestamp)}`;const l=document.createElement("div");l.className="album-btns";const c=document.createElement("button");c.textContent="一念重游",c.title=`跃迁至 ${o.seed}`,c.addEventListener("click",()=>{var m;this.closeAlbum(),this.active&&this.exit(),(m=this.onRequestWarpSeed)==null||m.call(this,o.seed)});const d=document.createElement("button");d.textContent="导出",d.addEventListener("click",()=>{const m=String(o.seed||"COSMOS").replace(/[^a-zA-Z0-9_-]/g,"_");sr(o.thumbDataUrl,`taixu_${m}_${o.timestamp}.webp`)});const h=document.createElement("button");h.className="del",h.textContent="删除",h.addEventListener("click",async()=>{try{await uh(o.id),await this.renderAlbumGrid()}catch(m){console.warn("Delete photo failed:",m)}}),l.appendChild(c),l.appendChild(d),l.appendChild(h),n.appendChild(r),n.appendChild(u),n.appendChild(l),a.appendChild(n),e.appendChild(a)}}dispose(){window.removeEventListener("resize",this._onResize)}}const mh=[{keys:"WASD + 鼠标拖拽",desc:"360° 轨道 / 大气内自由飞行与镜头环视"},{keys:"Shift",desc:"御剑加力 / 音障再入推进"},{keys:"J",desc:"太空 24 km/s 脉冲跃行（自由飞往邻近星体）"},{keys:"点击星球 / E / O",desc:"锁定探测巨构、俯冲降落星球或一键升空入轨"},{keys:"F",desc:"切换赛博御剑飞行 / 地表步行踏勘"},{keys:"I / G",desc:"切换身后剑匣展开与光翼形态"},{keys:"M",desc:"打开无限宇宙星图，自由漫游并跃迁至任意星系"},{keys:"P / B",desc:"打开旅拍相机（自由构图与时间轴）与旅拍相册"}];class ph{constructor(e){this.opts=e,this._open=!1,this._canDismiss=!1,this._hasStartedOnce=!1,this._activeIndex=0,this._activeDrawer=null,this._menuButtons=[],this._buildDom(),this._bindEvents()}_buildDom(){const e=document.createElement("div");e.id="cosmos-title-screen",e.className="cosmos-title-screen hidden",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","大荒星途主菜单"),e.innerHTML=`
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
    `,document.body.appendChild(e),this.root=e,this.stageEl=e.querySelector(".cosmos-title-stage"),this.resumeBtn=e.querySelector("#btn-title-resume"),this.drawerEl=e.querySelector("#cosmos-title-drawer"),this.drawerTitleEl=e.querySelector("#title-drawer-title"),this.drawerSubEl=e.querySelector("#title-drawer-sub"),this.drawerBodyEl=e.querySelector("#title-drawer-body"),this.drawerCloseBtn=e.querySelector("#btn-title-drawer-close"),this.startLabelEl=e.querySelector("#title-start-label"),this.startTagEl=e.querySelector("#title-start-tag"),this.presetsTagEl=e.querySelector("#title-presets-tag"),this.albumTagEl=e.querySelector("#title-album-tag"),this._menuButtons=Array.from(e.querySelectorAll(".cosmos-title-item")),this._setFocusIndex(0)}_bindEvents(){var t,o;const e=a=>a.stopPropagation();for(const a of[this.stageEl,this.drawerEl,this.resumeBtn])a==null||a.addEventListener("pointerdown",e),a==null||a.addEventListener("wheel",e,{passive:!0});this.root.addEventListener("pointerdown",a=>{var i,n;if(this._open&&this._activeDrawer){const r=(i=this.stageEl)==null?void 0:i.contains(a.target),u=(n=this.drawerEl)==null?void 0:n.contains(a.target);!r&&!u&&this._closeDrawer()}}),(t=this.resumeBtn)==null||t.addEventListener("click",()=>{var a,i;this.resumeBtn.blur(),this._canDismiss&&(this.close(),this.opts.onResumeExplore?this.opts.onResumeExplore():(i=(a=this.opts).onStartExplore)==null||i.call(a))}),(o=this.drawerCloseBtn)==null||o.addEventListener("click",()=>{this.drawerCloseBtn.blur(),this._closeDrawer()}),this._menuButtons.forEach((a,i)=>{a.addEventListener("mouseenter",()=>{this._setFocusIndex(i)}),a.addEventListener("click",()=>{a.blur(),this._setFocusIndex(i),this._activateAction(a.dataset.action)})}),this._onKeyDown=a=>{var r,u,l,c,d;if(!this._open||a.isComposing||a.keyCode===229)return;const i=(r=document.activeElement)==null?void 0:r.tagName;if(i==="INPUT"||i==="TEXTAREA"||i==="SELECT"){a.code==="Escape"&&(a.preventDefault(),a.stopPropagation(),(l=(u=document.activeElement)==null?void 0:u.blur)==null||l.call(u));return}if(a.code==="ArrowUp"||a.code==="KeyW")a.preventDefault(),a.stopPropagation(),this._setFocusIndex((this._activeIndex-1+this._menuButtons.length)%this._menuButtons.length);else if(a.code==="ArrowDown"||a.code==="KeyS")a.preventDefault(),a.stopPropagation(),this._setFocusIndex((this._activeIndex+1)%this._menuButtons.length);else if(a.code==="Enter"||a.code==="Space"){a.preventDefault(),a.stopPropagation();const h=this._menuButtons[this._activeIndex];h&&this._activateAction(h.dataset.action)}else a.code==="Escape"&&(a.preventDefault(),a.stopPropagation(),this._activeDrawer?this._closeDrawer():this._canDismiss&&(this.close(),this.opts.onResumeExplore?this.opts.onResumeExplore():(d=(c=this.opts).onStartExplore)==null||d.call(c)))},window.addEventListener("keydown",this._onKeyDown,!0)}_setFocusIndex(e){this._activeIndex=Math.max(0,Math.min(this._menuButtons.length-1,e)),this._menuButtons.forEach((t,o)=>{t.classList.toggle("is-active",o===this._activeIndex)})}_activateAction(e){var t,o,a,i,n,r,u,l,c,d;switch(e){case"start":this._hasStartedOnce=!0,this.close(),(o=(t=this.opts).onStartExplore)==null||o.call(t);break;case"random":this._hasStartedOnce=!0,this.close(),(i=(a=this.opts).onRandomStart)==null||i.call(a);break;case"starmap":this._hasStartedOnce=!0,this.close(),(r=(n=this.opts).onOpenStarMap)==null||r.call(n);break;case"album":this._hasStartedOnce=!0,this.close(),(l=(u=this.opts).onOpenAlbum)==null||l.call(u);break;case"settings":this._hasStartedOnce=!0,this.close(),(d=(c=this.opts).onOpenSettings)==null||d.call(c);break;case"controls":this._toggleDrawer("controls");break}}_toggleDrawer(e){var t;if(this._activeDrawer===e){this._closeDrawer();return}this._activeDrawer=e,this._syncMenuDrawerHighlight(),e==="presets"?this._renderPresetsDrawer():e==="controls"&&this._renderControlsDrawer(),(t=this.drawerEl)==null||t.classList.remove("hidden")}_closeDrawer(){var e;this._activeDrawer=null,this._syncMenuDrawerHighlight(),(e=this.drawerEl)==null||e.classList.add("hidden")}_syncMenuDrawerHighlight(){this._menuButtons.forEach(e=>{const t=e.dataset.action;e.classList.toggle("is-drawer-open",!!this._activeDrawer&&t===this._activeDrawer)})}_renderPresetsDrawer(){var u,l,c;if(!this.drawerBodyEl)return;const e=(l=(u=this.opts).getCurrentSpec)==null?void 0:l.call(u),t=this.opts.presets||[];this.drawerTitleEl&&(this.drawerTitleEl.textContent="已知奇观星图"),this.drawerSubEl&&(this.drawerSubEl.textContent=`输入任意星域种子或选择 ${t.length} 处精选奇观坐标`),this.drawerBodyEl.innerHTML="";const o=document.createElement("div");o.className="title-seed-row";const a=document.createElement("input");a.id="title-seed-input",a.type="text",a.maxLength=24,a.placeholder="输入种子如 YG-4092 / PENROSE-0001",a.value=(e==null?void 0:e.seed)||"YG-4092";const i=document.createElement("button");i.id="btn-title-seed-go",i.type="button",i.className="glass-btn accent",i.textContent="跃迁进入";const n=()=>{var h,m;const d=a.value.trim();d&&(this._hasStartedOnce=!0,this.close(),(m=(h=this.opts).onSelectPresetSeed)==null||m.call(h,d))};i.addEventListener("click",()=>{i.blur(),n()}),a.addEventListener("keydown",d=>{d.isComposing||d.keyCode===229||d.key==="Enter"&&(d.preventDefault(),d.stopPropagation(),n())}),o.appendChild(a),o.appendChild(i),this.drawerBodyEl.appendChild(o);const r=document.createElement("div");r.className="title-preset-list";for(const d of t){const h=document.createElement("button");h.type="button",h.className="title-preset-item",h.dataset.presetSeed=d.seed,((c=e==null?void 0:e.seed)==null?void 0:c.toUpperCase())===d.seed.toUpperCase()&&h.classList.add("is-current");const m=document.createElement("div");m.className="title-preset-top";const f=document.createElement("span");f.className="title-preset-name",f.textContent=d.title;const p=document.createElement("span");p.className="title-preset-seed",p.textContent=d.seed,m.appendChild(f),m.appendChild(p);const v=document.createElement("div");v.className="title-preset-sub",v.textContent=d.subtitle,h.appendChild(m),h.appendChild(v),h.addEventListener("click",()=>{var y,T;h.blur(),this._hasStartedOnce=!0,this.close(),(T=(y=this.opts).onSelectPresetSeed)==null||T.call(y,d.seed)}),r.appendChild(h)}this.drawerBodyEl.appendChild(r)}_renderControlsDrawer(){if(!this.drawerBodyEl)return;this.drawerTitleEl&&(this.drawerTitleEl.textContent="御剑飞行与旅拍指南"),this.drawerSubEl&&(this.drawerSubEl.textContent="所有星体皆可自由抵达、无缝降落与实景旅拍"),this.drawerBodyEl.innerHTML="";const e=document.createElement("div");e.className="title-controls-list";for(const t of mh){const o=document.createElement("div");o.className="title-control-row";const a=document.createElement("kbd");a.className="title-control-key",a.textContent=t.keys;const i=document.createElement("span");i.className="title-control-desc",i.textContent=t.desc,o.appendChild(a),o.appendChild(i),e.appendChild(o)}this.drawerBodyEl.appendChild(e)}refreshMeta(){var e,t,o,a;if((t=(e=this.opts).getCurrentSpec)==null||t.call(e),this.startLabelEl&&(this.startLabelEl.textContent="开始星途"),this.startTagEl&&(this.startTagEl.textContent="随机降临巨构星球"),this.presetsTagEl&&(this.presetsTagEl.textContent=`${(this.opts.presets||[]).length} 处坐标`),this.albumTagEl){const i=Number(((a=(o=this.opts).getAlbumCount)==null?void 0:a.call(o))||0);this.albumTagEl.textContent=`${i} 张留影`}this._open&&this._activeDrawer==="presets"&&this._renderPresetsDrawer()}open(e={}){var t,o,a;this._canDismiss=!!e.canDismiss,this._canDismiss&&(this._hasStartedOnce=!0),this._open=!0,this._closeDrawer(),this.refreshMeta(),(t=this.resumeBtn)==null||t.classList.toggle("hidden",!this._canDismiss),this.root.classList.remove("hidden"),(a=(o=this.opts).onOpenChange)==null||a.call(o,!0)}close(){var e,t;this._open&&(this._open=!1,this._closeDrawer(),this.root.classList.add("hidden"),(t=(e=this.opts).onOpenChange)==null||t.call(e,!1))}isOpen(){return this._open}dispose(){var e;window.removeEventListener("keydown",this._onKeyDown,!0),(e=this.root)==null||e.remove()}}const nr=Object.fromEntries(wr.map(s=>[s.id,s.labelZh])),ir=Object.fromEntries(Mr.map(s=>[s.id,s.labelZh])),fh={solitary:"孤星深空区",planet_moon:"行星-伴星双体区",multi_planet:"多行星星团区",ringed_system:"稀行星环星系"},xn=[{id:"auto",label:"随机",radius:null},{id:"mini",label:"微型 2.3km",radius:2300},{id:"compact",label:"紧凑 3.5km",radius:3500},{id:"standard",label:"标准 4.7km",radius:4700},{id:"giant",label:"巨型 6.1km",radius:6100}];function rr(){return{biomeOverride:"auto",exoticStarOverride:"auto",exoticWorldOverride:"auto",sizePreset:"auto",radiusOverride:null,hydrologyOverride:"auto",mountainStyleOverride:"auto",ringMode:"auto",cloudCoverageOverride:null,skyMegaTypeOverride:"auto",skyEraOverride:"auto",skyEthosOverride:"auto",skyComplexityOverride:"auto",skyCurvatureOverride:"auto",skyRepetitionOverride:"auto",skyVariantSalt:0,surfaceMegaTypeOverride:"auto",surfEraOverride:"auto",surfEthosOverride:"auto",surfComplexityOverride:"auto",surfCurvatureOverride:"auto",surfRepetitionOverride:"auto",surfVariantSalt:0}}class vh{constructor(e){this.opts=e,this.sessionActive=!1,this.drawerOpen=!1,this.activeTab="sky_mega",this.skyClassFilter="all",this.skyCategoryFilter="all",this.surfCategoryFilter="all",this.skySearch="",this.surfSearch="",this.overrides=rr(),this._buildDom(),this._bindEvents()}_buildDom(){const e=document.createElement("div");e.id="cosmos-debug-mode-bar",e.className="cosmos-debug-bar hidden",e.innerHTML=`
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
            <div class="pcg-panel-sub">全量 ${io.length}+${ro.length} 奇观巨构 · 古今文明 / 神木巨骸 / 空间异常 / 奇异天体</div>
          </div>
          <button id="btn-pcg-close-drawer" class="close-btn" type="button" title="收起调试台 [F2]">✕</button>
        </div>
        <div class="pcg-tabs" role="tablist">
          <button id="tab-pcg-planet" class="pcg-tab" type="button" role="tab" data-tab="planet">星球与天体</button>
          <button id="tab-pcg-sky" class="pcg-tab is-active" type="button" role="tab" data-tab="sky_mega">轨道奇观 (${io.length})</button>
          <button id="tab-pcg-surf" class="pcg-tab" type="button" role="tab" data-tab="surface_mega">地表奇观 (${ro.length})</button>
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
            <button type="button" class="pcg-pill is-active" data-sky-cat="all">全部 (${io.length})</button>
            <button type="button" class="pcg-pill" data-sky-cat="scifi">科幻 (${io.filter(o=>o.category==="scifi").length})</button>
            <button type="button" class="pcg-pill" data-sky-cat="organic">神兽 (${io.filter(o=>o.category==="organic").length})</button>
            <button type="button" class="pcg-pill" data-sky-cat="anomaly">异常 (${io.filter(o=>o.category==="anomaly").length})</button>
          </div>

          <div class="pcg-pill-row" id="pcg-sky-class-pills">
            <button type="button" class="pcg-pill is-active" data-sky-class="all">全轨道 (${io.length})</button>
            <button type="button" class="pcg-pill" data-sky-class="orbital">近地轨道 (${io.filter(o=>o.orbitClass==="orbital").length})</button>
            <button type="button" class="pcg-pill" data-sky-class="stellar">恒星级/深空 (${io.filter(o=>o.orbitClass!=="orbital").length})</button>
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
            <button type="button" class="pcg-pill is-active" data-surf-cat="all">全部 (${ro.length})</button>
            <button type="button" class="pcg-pill" data-surf-cat="civilization">古今文明 (${ro.filter(o=>o.category==="civilization").length})</button>
            <button type="button" class="pcg-pill" data-surf-cat="organic">神木巨骸 (${ro.filter(o=>o.category==="organic").length})</button>
            <button type="button" class="pcg-pill" data-surf-cat="anomaly">奇观异常 (${ro.filter(o=>o.category==="anomaly").length})</button>
            <button type="button" class="pcg-pill" data-surf-cat="scifi">未来科幻 (${ro.filter(o=>o.category==="scifi").length})</button>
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
    `,document.body.appendChild(t),this.panelEl=t,this.closeDrawerBtn=t.querySelector("#btn-pcg-close-drawer"),this.tabBtns=Array.from(t.querySelectorAll(".pcg-tab")),this.panes={planet:t.querySelector("#pcg-pane-planet"),sky_mega:t.querySelector("#pcg-pane-sky"),surface_mega:t.querySelector("#pcg-pane-surf")},this.btnRollPlanet=t.querySelector("#btn-pcg-roll-planet"),this.btnRerollVariant=t.querySelector("#btn-pcg-reroll-variant"),this.btnResetLocks=t.querySelector("#btn-pcg-reset-locks"),this.seedInput=t.querySelector("#pcg-seed-input"),this.btnApplySeed=t.querySelector("#btn-pcg-apply-seed"),this.planetGenomeEl=t.querySelector("#pcg-planet-genome"),this.biomePillsEl=t.querySelector("#pcg-biome-pills"),this.biomeLockStateEl=t.querySelector("#pcg-biome-lock-state"),this.exoticStarPillsEl=t.querySelector("#pcg-exotic-star-pills"),this.exoticStarStateEl=t.querySelector("#pcg-exotic-star-state"),this.exoticWorldPillsEl=t.querySelector("#pcg-exotic-world-pills"),this.exoticWorldStateEl=t.querySelector("#pcg-exotic-world-state"),this.sizePillsEl=t.querySelector("#pcg-size-pills"),this.radiusValEl=t.querySelector("#pcg-radius-val"),this.radiusSlider=t.querySelector("#pcg-radius-slider"),this.hydroPillsEl=t.querySelector("#pcg-hydro-pills"),this.hydroLockStateEl=t.querySelector("#pcg-hydro-lock-state"),this.mtnPillsEl=t.querySelector("#pcg-mtn-pills"),this.mtnLockStateEl=t.querySelector("#pcg-mtn-lock-state"),this.ringPillsEl=t.querySelector("#pcg-ring-pills"),this.cloudSlider=t.querySelector("#pcg-cloud-slider"),this.cloudValEl=t.querySelector("#pcg-cloud-val"),this.btnCloudAuto=t.querySelector("#btn-pcg-cloud-auto"),this.btnRandomSky=t.querySelector("#btn-pcg-random-sky"),this.btnMutateSky=t.querySelector("#btn-pcg-mutate-sky"),this.btnJumpTrench=t.querySelector("#btn-pcg-jump-trench"),this.btnClearSky=t.querySelector("#btn-pcg-clear-sky"),this.skySearchInput=t.querySelector("#pcg-sky-search"),this.skyCatPillsEl=t.querySelector("#pcg-sky-cat-pills"),this.skyClassPillsEl=t.querySelector("#pcg-sky-class-pills"),this.skyEraPillsEl=t.querySelector("#pcg-sky-era-pills"),this.skyEthosPillsEl=t.querySelector("#pcg-sky-ethos-pills"),this.skyComplexPillsEl=t.querySelector("#pcg-sky-complex-pills"),this.skyCurvePillsEl=t.querySelector("#pcg-sky-curve-pills"),this.skyRepPillsEl=t.querySelector("#pcg-sky-rep-pills"),this.skyGenomeEl=t.querySelector("#pcg-sky-genome"),this.skyMetaEl=t.querySelector("#pcg-sky-meta"),this.skyListEl=t.querySelector("#pcg-sky-list"),this.btnRandomSurf=t.querySelector("#btn-pcg-random-surf"),this.btnMutateSurf=t.querySelector("#btn-pcg-mutate-surf"),this.btnClearSurf=t.querySelector("#btn-pcg-clear-surf"),this.surfSearchInput=t.querySelector("#pcg-surf-search"),this.surfCatPillsEl=t.querySelector("#pcg-surf-cat-pills"),this.surfEraPillsEl=t.querySelector("#pcg-surf-era-pills"),this.surfEthosPillsEl=t.querySelector("#pcg-surf-ethos-pills"),this.surfComplexPillsEl=t.querySelector("#pcg-surf-complex-pills"),this.surfCurvePillsEl=t.querySelector("#pcg-surf-curve-pills"),this.surfRepPillsEl=t.querySelector("#pcg-surf-rep-pills"),this.surfGenomeEl=t.querySelector("#pcg-surf-genome"),this.surfMetaEl=t.querySelector("#pcg-surf-meta"),this.surfListEl=t.querySelector("#pcg-surf-list"),this._populateStaticPills()}_populateStaticPills(){if(this.biomePillsEl){const t=[{id:"auto",nameZh:"随机 (纯PCG)"},...ri];this.biomePillsEl.innerHTML="";for(const o of t){const a=document.createElement("button");a.type="button",a.className="pcg-pill",a.dataset.biome=o.id,a.textContent=o.nameZh,this.biomePillsEl.appendChild(a)}}if(this.sizePillsEl){this.sizePillsEl.innerHTML="";for(const t of xn){const o=document.createElement("button");o.type="button",o.className="pcg-pill",o.dataset.size=t.id,o.textContent=t.label,this.sizePillsEl.appendChild(o)}}if(this.hydroPillsEl){const t=[{id:"auto",labelZh:"随机"},...wr];this.hydroPillsEl.innerHTML="";for(const o of t){const a=document.createElement("button");a.type="button",a.className="pcg-pill",a.dataset.hydro=o.id,a.textContent=o.labelZh,this.hydroPillsEl.appendChild(a)}}if(this.mtnPillsEl){const t=[{id:"auto",labelZh:"随机"},...Mr];this.mtnPillsEl.innerHTML="";for(const o of t){const a=document.createElement("button");a.type="button",a.className="pcg-pill",a.dataset.mtn=o.id,a.textContent=o.labelZh,this.mtnPillsEl.appendChild(a)}}const e=(t,o,a,i)=>{if(!t)return;const n=[{id:"auto",labelZh:a},...i];t.innerHTML="";for(const r of n){const u=document.createElement("button");u.type="button",u.className="pcg-pill",u.dataset[o]=r.id,u.textContent=r.labelZh,t.appendChild(u)}};e(this.skyEraPillsEl,"skyEra","随机纪元",li),e(this.surfEraPillsEl,"surfEra","随机纪元",li),e(this.skyEthosPillsEl,"skyEthos","随机材质",Ja),e(this.surfEthosPillsEl,"surfEthos","随机材质",Ja),e(this.skyComplexPillsEl,"skyComplex","随机繁简",es),e(this.surfComplexPillsEl,"surfComplex","随机繁简",es),e(this.skyCurvePillsEl,"skyCurve","随机曲直",ts),e(this.surfCurvePillsEl,"surfCurve","随机曲直",ts),e(this.skyRepPillsEl,"skyRep","随机单复",os),e(this.surfRepPillsEl,"surfRep","随机单复",os),e(this.exoticStarPillsEl,"exoticStar","自动",Es),e(this.exoticWorldPillsEl,"exoticWorld","自动",Ds)}_bindEvents(){var n,r,u,l,c,d,h,m,f,p,v,y,T,_,C,P,b,g,x,w,S,M,A,k,F,D,E,z,R,L,G,W,O,Z;const e=I=>I.stopPropagation();for(const I of[this.barEl,this.panelEl])I.addEventListener("pointerdown",e),I.addEventListener("wheel",e,{passive:!0});const t=I=>{I==null||I.addEventListener("keydown",N=>{N.isComposing||N.keyCode===229||N.key==="Escape"&&(N.preventDefault(),N.stopPropagation(),I.blur())})};t(this.seedInput),t(this.skySearchInput),t(this.surfSearchInput),(n=this.toggleDrawerBtn)==null||n.addEventListener("click",()=>{this.toggleDrawerBtn.blur(),this.setDrawerOpen(!this.drawerOpen)}),(r=this.closeDrawerBtn)==null||r.addEventListener("click",()=>{this.closeDrawerBtn.blur(),this.setDrawerOpen(!1)}),(u=this.exitBtn)==null||u.addEventListener("click",()=>{var I,N;this.exitBtn.blur(),this.exitSession(),(N=(I=this.opts).onExitToTitle)==null||N.call(I)});for(const I of this.viewBtns)I.addEventListener("click",()=>{var H,U;I.blur();const N=I.dataset.view;N&&((U=(H=this.opts).onFrameViewpoint)==null||U.call(H,N))});for(const I of this.tabBtns)I.addEventListener("click",()=>{I.blur();const N=I.dataset.tab;N&&this.setActiveTab(N)});(l=this.btnRollPlanet)==null||l.addEventListener("click",()=>{this.btnRollPlanet.blur();const I=ta();this.overrides.skyVariantSalt=0,this.overrides.surfVariantSalt=0,this._triggerRebuild(I,null)}),(c=this.btnRerollVariant)==null||c.addEventListener("click",()=>{var H,U;this.btnRerollVariant.blur();const I=(U=(H=this.opts).getCurrentSpec)==null?void 0:U.call(H);this.overrides.biomeOverride==="auto"&&I&&(this.overrides.biomeOverride=I.isVacuumWorld?"vacuum_crater":I.biome);const N=ta();this._triggerRebuild(N,null)}),(d=this.btnResetLocks)==null||d.addEventListener("click",()=>{var N,H,U;this.btnResetLocks.blur(),this.overrides=rr();const I=((U=(H=(N=this.opts).getCurrentSpec)==null?void 0:H.call(N))==null?void 0:U.seed)||"YG-4092";this._triggerRebuild(I,null)});const o=()=>{var N;const I=(((N=this.seedInput)==null?void 0:N.value)||"").trim();I&&(this.overrides.skyVariantSalt=0,this.overrides.surfVariantSalt=0,this._triggerRebuild(I,null))};(h=this.btnApplySeed)==null||h.addEventListener("click",()=>{this.btnApplySeed.blur(),o()}),(m=this.seedInput)==null||m.addEventListener("keydown",I=>{I.isComposing||I.keyCode===229||I.key==="Enter"&&(I.preventDefault(),I.stopPropagation(),o(),this.seedInput.blur())}),(f=this.biomePillsEl)==null||f.addEventListener("click",I=>{const N=I.target.closest("button[data-biome]");N&&(N.blur(),this.overrides.biomeOverride=N.dataset.biome,this._triggerRebuildCurrent(null))}),(p=this.exoticStarPillsEl)==null||p.addEventListener("click",I=>{const N=I.target.closest("button[data-exotic-star]");N&&(N.blur(),this.overrides.exoticStarOverride=N.dataset.exoticStar,this._triggerRebuildCurrent(null))}),(v=this.exoticWorldPillsEl)==null||v.addEventListener("click",I=>{const N=I.target.closest("button[data-exotic-world]");N&&(N.blur(),this.overrides.exoticWorldOverride=N.dataset.exoticWorld,this._triggerRebuildCurrent(null))}),(y=this.sizePillsEl)==null||y.addEventListener("click",I=>{const N=I.target.closest("button[data-size]");if(!N)return;N.blur();const H=xn.find(U=>U.id===N.dataset.size)||xn[0];this.overrides.sizePreset=H.id,this.overrides.radiusOverride=H.radius,this._triggerRebuildCurrent(null)}),(T=this.radiusSlider)==null||T.addEventListener("input",()=>{const I=Number(this.radiusSlider.value);this.overrides.sizePreset="custom",this.overrides.radiusOverride=I,this.radiusValEl&&(this.radiusValEl.textContent=`${(I/1e3).toFixed(2)} km (${I}m)`)}),(_=this.radiusSlider)==null||_.addEventListener("change",()=>{this.radiusSlider.blur(),this._triggerRebuildCurrent(null)}),(C=this.hydroPillsEl)==null||C.addEventListener("click",I=>{const N=I.target.closest("button[data-hydro]");N&&(N.blur(),this.overrides.hydrologyOverride=N.dataset.hydro,this._triggerRebuildCurrent(null))}),(P=this.mtnPillsEl)==null||P.addEventListener("click",I=>{const N=I.target.closest("button[data-mtn]");N&&(N.blur(),this.overrides.mountainStyleOverride=N.dataset.mtn,this._triggerRebuildCurrent(null))}),(b=this.ringPillsEl)==null||b.addEventListener("click",I=>{const N=I.target.closest("button[data-ring]");N&&(N.blur(),this.overrides.ringMode=N.dataset.ring,this._triggerRebuildCurrent(null))}),(g=this.cloudSlider)==null||g.addEventListener("input",()=>{const I=Number(this.cloudSlider.value);this.overrides.cloudCoverageOverride=Number((I/100).toFixed(2)),this.cloudValEl&&(this.cloudValEl.textContent=`云量锁定: ${I}%`)}),(x=this.cloudSlider)==null||x.addEventListener("change",()=>{this.cloudSlider.blur(),this._triggerRebuildCurrent(null)}),(w=this.btnCloudAuto)==null||w.addEventListener("click",()=>{this.btnCloudAuto.blur(),this.overrides.cloudCoverageOverride=null,this._triggerRebuildCurrent(null)}),(S=this.btnRandomSky)==null||S.addEventListener("click",()=>{var U,q,$,X;this.btnRandomSky.blur();const I=(X=($=(q=(U=this.opts).getCurrentSpec)==null?void 0:q.call(U))==null?void 0:$.skyMegastructure)==null?void 0:X.type,N=io.filter(ee=>ee.id!==I),H=N[Math.floor(Math.random()*N.length)]||io[0];this.overrides.skyMegaTypeOverride=H.id,this.overrides.skyVariantSalt=(this.overrides.skyVariantSalt||0)+1,this._triggerRebuildCurrent("sky_mega_closeup")}),(M=this.btnMutateSky)==null||M.addEventListener("click",()=>{var N,H,U,q;this.btnMutateSky.blur();const I=((q=(U=(H=(N=this.opts).getCurrentSpec)==null?void 0:H.call(N))==null?void 0:U.skyMegastructure)==null?void 0:q.type)||"orbital_ring";this.overrides.skyMegaTypeOverride=I,this.overrides.skyVariantSalt=(this.overrides.skyVariantSalt||0)+1,this._triggerRebuildCurrent("sky_mega_closeup")}),(A=this.btnJumpTrench)==null||A.addEventListener("click",()=>{var I,N;this.btnJumpTrench.blur(),(N=(I=this.opts).onFrameViewpoint)==null||N.call(I,"trench_flythrough")}),(k=this.btnClearSky)==null||k.addEventListener("click",()=>{this.btnClearSky.blur(),this.overrides.skyMegaTypeOverride="none",this._triggerRebuildCurrent(null)}),(F=this.skySearchInput)==null||F.addEventListener("input",()=>{this.skySearch=this.skySearchInput.value.trim().toLowerCase(),this._renderSkyCatalog()}),(D=this.skyCatPillsEl)==null||D.addEventListener("click",I=>{const N=I.target.closest("button[data-sky-cat]");N&&(N.blur(),this.skyCategoryFilter=N.dataset.skyCat,this._syncFilterPills(),this._renderSkyCatalog())}),(E=this.skyClassPillsEl)==null||E.addEventListener("click",I=>{const N=I.target.closest("button[data-sky-class]");N&&(N.blur(),this.skyClassFilter=N.dataset.skyClass,this._syncFilterPills(),this._renderSkyCatalog())});const a=(I,N,H)=>{I==null||I.addEventListener("click",U=>{var ee,V,ae,te;const q=U.target.closest(`button[data-${N}]`);if(!q)return;q.blur();const $=N.replace(/-([a-z])/g,(me,le)=>le.toUpperCase());this.overrides[H]=q.dataset[$];const X=(te=(ae=(V=(ee=this.opts).getCurrentSpec)==null?void 0:V.call(ee))==null?void 0:ae.skyMegastructure)==null?void 0:te.type;X&&this.overrides.skyMegaTypeOverride==="auto"&&(this.overrides.skyMegaTypeOverride=X),this._triggerRebuildCurrent(null)})};a(this.skyEraPillsEl,"sky-era","skyEraOverride"),a(this.skyEthosPillsEl,"sky-ethos","skyEthosOverride"),a(this.skyComplexPillsEl,"sky-complex","skyComplexityOverride"),a(this.skyCurvePillsEl,"sky-curve","skyCurvatureOverride"),a(this.skyRepPillsEl,"sky-rep","skyRepetitionOverride"),(z=this.skyListEl)==null||z.addEventListener("click",I=>{const N=I.target.closest("button[data-focus-sky]");if(N){N.blur();const U=N.dataset.focusSky;this.spawnSkyMegastructure(U,!0);return}const H=I.target.closest("button[data-spawn-sky]");if(H){H.blur();const U=H.dataset.spawnSky;this.spawnSkyMegastructure(U,!1)}}),(R=this.btnRandomSurf)==null||R.addEventListener("click",()=>{var U,q,$,X;this.btnRandomSurf.blur();const I=(X=($=(q=(U=this.opts).getCurrentSpec)==null?void 0:q.call(U))==null?void 0:$.surfaceMegastructure)==null?void 0:X.type,N=ro.filter(ee=>ee.id!==I),H=N[Math.floor(Math.random()*N.length)]||ro[0];this.overrides.surfaceMegaTypeOverride=H.id,this.overrides.surfVariantSalt=(this.overrides.surfVariantSalt||0)+1,this._triggerRebuildCurrent("surface_mega_vista")}),(L=this.btnMutateSurf)==null||L.addEventListener("click",()=>{var N,H,U,q;this.btnMutateSurf.blur();const I=(q=(U=(H=(N=this.opts).getCurrentSpec)==null?void 0:H.call(N))==null?void 0:U.surfaceMegastructure)==null?void 0:q.type;if(I)this.overrides.surfaceMegaTypeOverride=I;else{const $=ro[Math.floor(Math.random()*ro.length)];this.overrides.surfaceMegaTypeOverride=$.id}this.overrides.surfVariantSalt=(this.overrides.surfVariantSalt||0)+1,this._triggerRebuildCurrent("surface_mega_vista")}),(G=this.btnClearSurf)==null||G.addEventListener("click",()=>{this.btnClearSurf.blur(),this.overrides.surfaceMegaTypeOverride="none",this._triggerRebuildCurrent(null)}),(W=this.surfSearchInput)==null||W.addEventListener("input",()=>{this.surfSearch=this.surfSearchInput.value.trim().toLowerCase(),this._renderSurfCatalog()}),(O=this.surfCatPillsEl)==null||O.addEventListener("click",I=>{const N=I.target.closest("button[data-surf-cat]");N&&(N.blur(),this.surfCategoryFilter=N.dataset.surfCat,this._syncFilterPills(),this._renderSurfCatalog())});const i=(I,N,H)=>{I==null||I.addEventListener("click",U=>{var ee,V,ae,te;const q=U.target.closest(`button[data-${N}]`);if(!q)return;q.blur();const $=N.replace(/-([a-z])/g,(me,le)=>le.toUpperCase());this.overrides[H]=q.dataset[$];const X=(te=(ae=(V=(ee=this.opts).getCurrentSpec)==null?void 0:V.call(ee))==null?void 0:ae.surfaceMegastructure)==null?void 0:te.type;X&&this.overrides.surfaceMegaTypeOverride==="auto"&&(this.overrides.surfaceMegaTypeOverride=X),this._triggerRebuildCurrent(null)})};i(this.surfEraPillsEl,"surf-era","surfEraOverride"),i(this.surfEthosPillsEl,"surf-ethos","surfEthosOverride"),i(this.surfComplexPillsEl,"surf-complex","surfComplexityOverride"),i(this.surfCurvePillsEl,"surf-curve","surfCurvatureOverride"),i(this.surfRepPillsEl,"surf-rep","surfRepetitionOverride"),(Z=this.surfListEl)==null||Z.addEventListener("click",I=>{const N=I.target.closest("button[data-focus-surf]");if(N){N.blur();const U=N.dataset.focusSurf;this.spawnSurfaceMegastructure(U,!0);return}const H=I.target.closest("button[data-spawn-surf]");if(H){H.blur();const U=H.dataset.spawnSurf;this.spawnSurfaceMegastructure(U,!1)}})}_triggerRebuildCurrent(e){var o,a,i;const t=((i=(a=(o=this.opts).getCurrentSpec)==null?void 0:a.call(o))==null?void 0:i.seed)||"YG-4092";this._triggerRebuild(t,e)}_triggerRebuild(e,t){var o,a;(a=(o=this.opts).onRebuildPcg)==null||a.call(o,e,{...this.overrides},t),this.refresh()}spawnSkyMegastructure(e,t=!1){e&&(this.overrides.skyMegaTypeOverride=e,this._triggerRebuildCurrent(t?"sky_mega_closeup":null))}spawnSurfaceMegastructure(e,t=!1){e&&(this.overrides.surfaceMegaTypeOverride=e,this._triggerRebuildCurrent(t?"surface_mega_vista":null))}enterSession({openDrawer:e=!0}={}){var t;this.sessionActive=!0,this.drawerOpen=!!e,this.barEl.classList.remove("hidden"),this.panelEl.classList.toggle("hidden",!this.drawerOpen),(t=this.toggleDrawerBtn)==null||t.classList.toggle("is-active",this.drawerOpen),this.refresh(),this._emitState()}exitSession(){var e;this.sessionActive=!1,this.drawerOpen=!1,this.barEl.classList.add("hidden"),this.panelEl.classList.add("hidden"),(e=this.toggleDrawerBtn)==null||e.classList.remove("is-active",!1),this._emitState()}setDrawerOpen(e){var t;if(!this.sessionActive){this.enterSession({openDrawer:e});return}this.drawerOpen=!!e,this.panelEl.classList.toggle("hidden",!this.drawerOpen),(t=this.toggleDrawerBtn)==null||t.classList.toggle("is-active",this.drawerOpen),this.drawerOpen&&this.refresh(),this._emitState()}toggleDrawer(){this.sessionActive?this.setDrawerOpen(!this.drawerOpen):this.enterSession({openDrawer:!0})}setActiveTab(e){if(this.panes[e]){this.activeTab=e;for(const t of this.tabBtns)t.classList.toggle("is-active",t.dataset.tab===e);for(const[t,o]of Object.entries(this.panes))o==null||o.classList.toggle("hidden",t!==e);this.refresh()}}isSessionActive(){return this.sessionActive}isDrawerOpen(){return this.sessionActive&&this.drawerOpen}_emitState(){var e,t;(t=(e=this.opts).onStateChange)==null||t.call(e,{active:this.sessionActive,drawerOpen:this.sessionActive&&this.drawerOpen})}_syncFilterPills(){var a,i,n,r,u,l,c,d,h,m,f,p,v;const e=this.overrides;if((a=this.biomePillsEl)==null||a.querySelectorAll("button[data-biome]").forEach(y=>{y.classList.toggle("is-active",y.dataset.biome===e.biomeOverride)}),this.biomeLockStateEl)if(e.biomeOverride==="auto")this.biomeLockStateEl.textContent="随机 (纯PCG)";else{const y=ri.find(T=>T.id===e.biomeOverride);this.biomeLockStateEl.textContent=`锁定: ${(y==null?void 0:y.nameZh)||e.biomeOverride}`}(i=this.sizePillsEl)==null||i.querySelectorAll("button[data-size]").forEach(y=>{y.classList.toggle("is-active",y.dataset.size===e.sizePreset)});const t=(r=(n=this.opts).getCurrentSpec)==null?void 0:r.call(n);if(this.radiusSlider&&t){const y=e.radiusOverride??t.planetRadius??4200;this.radiusSlider.value=String(Math.max(1850,Math.min(6800,Math.round(y))))}if(this.radiusValEl&&(e.radiusOverride?this.radiusValEl.textContent=`锁定 ${(e.radiusOverride/1e3).toFixed(2)} km`:t?this.radiusValEl.textContent=`随机 (${(t.planetRadius/1e3).toFixed(2)} km)`:this.radiusValEl.textContent="随机"),(u=this.hydroPillsEl)==null||u.querySelectorAll("button[data-hydro]").forEach(y=>{y.classList.toggle("is-active",y.dataset.hydro===e.hydrologyOverride)}),this.hydroLockStateEl&&(this.hydroLockStateEl.textContent=e.hydrologyOverride==="auto"?"随机":`锁定: ${nr[e.hydrologyOverride]||e.hydrologyOverride}`),(l=this.mtnPillsEl)==null||l.querySelectorAll("button[data-mtn]").forEach(y=>{y.classList.toggle("is-active",y.dataset.mtn===e.mountainStyleOverride)}),this.mtnLockStateEl&&(this.mtnLockStateEl.textContent=e.mountainStyleOverride==="auto"?"随机":`锁定: ${ir[e.mountainStyleOverride]||e.mountainStyleOverride}`),(c=this.ringPillsEl)==null||c.querySelectorAll("button[data-ring]").forEach(y=>{y.classList.toggle("is-active",y.dataset.ring===e.ringMode)}),this.cloudSlider){const y=e.cloudCoverageOverride!==null?e.cloudCoverageOverride:Number(((d=t==null?void 0:t.atmosphere)==null?void 0:d.cloudCoverage)??.45);this.cloudSlider.value=String(Math.round(Math.max(0,Math.min(.82,y))*100))}this.cloudValEl&&(e.cloudCoverageOverride!==null?this.cloudValEl.textContent=`云量锁定: ${Math.round(e.cloudCoverageOverride*100)}%`:((h=t==null?void 0:t.atmosphere)==null?void 0:h.enabled)===!1?this.cloudValEl.textContent="无大气层 (真空)":this.cloudValEl.textContent=`云量: 随机 (${Math.round((((m=t==null?void 0:t.atmosphere)==null?void 0:m.cloudCoverage)??0)*100)}%)`),(f=this.skyCatPillsEl)==null||f.querySelectorAll("button[data-sky-cat]").forEach(y=>{y.classList.toggle("is-active",y.dataset.skyCat===this.skyCategoryFilter)}),(p=this.surfCatPillsEl)==null||p.querySelectorAll("button[data-surf-cat]").forEach(y=>{y.classList.toggle("is-active",y.dataset.surfCat===this.surfCategoryFilter)}),(v=this.skyClassPillsEl)==null||v.querySelectorAll("button[data-sky-class]").forEach(y=>{y.classList.toggle("is-active",y.dataset.skyClass===this.skyClassFilter)});const o=(y,T,_)=>{const C=T.replace(/-([a-z])/g,(P,b)=>b.toUpperCase());y==null||y.querySelectorAll(`button[data-${T}]`).forEach(P=>{P.classList.toggle("is-active",P.dataset[C]===_)})};if(o(this.exoticStarPillsEl,"exotic-star",e.exoticStarOverride),o(this.exoticWorldPillsEl,"exotic-world",e.exoticWorldOverride),this.exoticStarStateEl){const y=Es.find(T=>T.id===e.exoticStarOverride);this.exoticStarStateEl.textContent=e.exoticStarOverride==="auto"?"自动":`锁定: ${(y==null?void 0:y.labelZh)||e.exoticStarOverride}`}if(this.exoticWorldStateEl){const y=Ds.find(T=>T.id===e.exoticWorldOverride);this.exoticWorldStateEl.textContent=e.exoticWorldOverride==="auto"?"自动":`锁定: ${(y==null?void 0:y.labelZh)||e.exoticWorldOverride}`}o(this.skyEraPillsEl,"sky-era",e.skyEraOverride),o(this.skyEthosPillsEl,"sky-ethos",e.skyEthosOverride),o(this.skyComplexPillsEl,"sky-complex",e.skyComplexityOverride),o(this.skyCurvePillsEl,"sky-curve",e.skyCurvatureOverride),o(this.skyRepPillsEl,"sky-rep",e.skyRepetitionOverride),o(this.surfEraPillsEl,"surf-era",e.surfEraOverride),o(this.surfEthosPillsEl,"surf-ethos",e.surfEthosOverride),o(this.surfComplexPillsEl,"surf-complex",e.surfComplexityOverride),o(this.surfCurvePillsEl,"surf-curve",e.surfCurvatureOverride),o(this.surfRepPillsEl,"surf-rep",e.surfRepetitionOverride)}_renderPlanetGenome(){var m,f,p,v,y,T;if(!this.planetGenomeEl)return;const e=(f=(m=this.opts).getCurrentSpec)==null?void 0:f.call(m),t=(v=(p=this.opts).getUniverseSummary)==null?void 0:v.call(p);if(!e){this.planetGenomeEl.innerHTML='<div class="pcg-genome-empty">尚未加载星球</div>';return}this.seedInput&&document.activeElement!==this.seedInput&&(this.seedInput.value=e.seed||"");const o=((e.planetRadius||4200)/1e3).toFixed(2),a=e.terrain||{},i=e.atmosphere||{},n=nr[a.hydrologyMode]||a.hydrologyMode||"未知",r=ir[a.mountainStyle]||a.mountainStyle||"未知",u=fh[e.sectorArchetype]||e.sectorArchetype||"孤星深空区",l=Math.max(0,((t==null?void 0:t.totalBodiesInNeighborhood)||1)-1),c=((y=Es.find(_=>{var C;return _.id===(((C=e.starConfig)==null?void 0:C.exoticStarType)||"standard")}))==null?void 0:y.labelZh)||"标准恒星",d=((T=Ds.find(_=>_.id===(e.exoticWorldType||"standard")))==null?void 0:T.labelZh)||"标准行星";this.planetGenomeEl.innerHTML=`
      <div class="pcg-genome-title">
        <span>${e.nameZh}</span>
        <span class="pcg-genome-code">${e.seed} · ${e.sizeClassZh||"标准星体"}</span>
      </div>
      <div class="pcg-genome-grid">
        <div><span>生态地貌</span><b>${e.biomeNameZh}</b></div>
        <div><span>半径 / 星环</span><b>${o} km · ${e.hasPlanetaryRing?"有星环":"无星环"}</b></div>
        <div><span>水文分布</span><b>${n} (海 ${Math.round((a.oceanCoverage||0)*100)}% / 湖 ${Math.round((a.lakeDensity||0)*100)}%)</b></div>
        <div><span>山峰构造</span><b>${r} (峰 ${Number(a.peakScale||1).toFixed(2)}× / 陡 ${Number(a.mountainSharpness||1).toFixed(2)})</b></div>
        <div><span>大气与体积云</span><b>${i.enabled===!1?"真空无大气":`厚 ${i.height}m · 云底 ${i.cloudBase}m / 厚 ${i.cloudThickness}m · ${Math.round((i.cloudCoverage||0)*100)}%`}</b></div>
        <div><span>星区 / 天体</span><b>${u} · ${c} / ${d}</b></div>
      </div>
      ${l>0?'<div class="pcg-genome-foot"><button id="btn-pcg-fly-neighbor" class="pcg-mini-chip is-cyan" type="button">飞往最近邻星检验 ↗</button></div>':""}
    `;const h=this.planetGenomeEl.querySelector("#btn-pcg-fly-neighbor");h==null||h.addEventListener("click",()=>{var _,C;h.blur(),(C=(_=this.opts).onFlyNeighbor)==null||C.call(_)})}_renderSkyGenome(){var r,u;if(!this.skyGenomeEl)return;const e=(u=(r=this.opts).getCurrentSpec)==null?void 0:u.call(r),t=e==null?void 0:e.skyMegastructure;if(!t){this.skyGenomeEl.innerHTML=`
        <div class="pcg-genome-title">
          <span>当前轨道巨构：无（原生纯净星空）</span>
        </div>
        <div class="pcg-genome-empty">点击下方任意巨构的「生成」或「特写」即可立即检验。</div>
      `;return}const o=t.variant||{},a=t.isSunLocked?"真日锁定恒星级":t.orbitClass==="orbital"?"近地轨道型":"恒星宏伟型",i=((t.distance||0)/1e3).toFixed(1),n=((t.scale||0)/1e3).toFixed(1);this.skyGenomeEl.innerHTML=`
      <div class="pcg-genome-title">
        <span>${t.nameZh}</span>
        <span class="pcg-genome-code">${t.type}</span>
      </div>
      <div class="pcg-genome-grid">
        <div><span>轨道 / 纪元</span><b>${a} · ${o.eraLabelZh||"-"}</b></div>
        <div><span>材质母题</span><b>${o.materialEthosLabelZh||"-"}</b></div>
        <div><span>繁简 / 曲直</span><b>${o.complexityLabelZh||"-"} · ${o.curvatureLabelZh||"-"}</b></div>
        <div><span>单复 / 对称</span><b>${o.repetitionLabelZh||"-"} · ${o.symmetry||"-"}对称</b></div>
        <div><span>尺度 / 位置</span><b>${t.isSunLocked?"195 km 真日环抱":`${n} km · ${t.distance===0?"赤道环绕星球":`${i} km`}`}</b></div>
        <div><span>完整度 / 盐值</span><b>${Math.round((o.completeness??1)*100)}% · 变体 #${this.overrides.skyVariantSalt||0}</b></div>
      </div>
    `}_renderSurfGenome(){var a,i;if(!this.surfGenomeEl)return;const e=(i=(a=this.opts).getCurrentSpec)==null?void 0:i.call(a),t=e==null?void 0:e.surfaceMegastructure;if(!t){this.surfGenomeEl.innerHTML=`
        <div class="pcg-genome-title">
          <span>当前地表巨构：无（原生自然地表）</span>
        </div>
        <div class="pcg-genome-empty">点击下方任意遗址的「生成」或「传送观赏」即可低空检验。</div>
      `;return}const o=t.variant||{};this.surfGenomeEl.innerHTML=`
      <div class="pcg-genome-title">
        <span>${t.nameZh}</span>
        <span class="pcg-genome-code">${t.type}</span>
      </div>
      <div class="pcg-genome-grid">
        <div><span>纪元 / 材质</span><b>${o.eraLabelZh||"-"} · ${o.materialEthosLabelZh||"-"}</b></div>
        <div><span>繁简 / 曲直</span><b>${o.complexityLabelZh||"-"} · ${o.curvatureLabelZh||"-"}</b></div>
        <div><span>单复 / 地貌</span><b>${o.repetitionLabelZh||"-"} · ${t.padMode==="cliff_escarpment"?"90m悬崖峭壁":`基台 ${t.padRadius||110}m`}</b></div>
        <div><span>完整度 / 盐值</span><b>${Math.round((o.completeness??1)*100)}% · 变体 #${this.overrides.surfVariantSalt||0}</b></div>
      </div>
    `}_renderSkyCatalog(){var a,i,n,r;if(!this.skyListEl)return;const e=((r=(n=(i=(a=this.opts).getCurrentSpec)==null?void 0:i.call(a))==null?void 0:n.skyMegastructure)==null?void 0:r.type)||null,t=this.skySearch,o=io.filter(u=>!(this.skyCategoryFilter!=="all"&&u.category!==this.skyCategoryFilter||this.skyClassFilter!=="all"&&u.orbitClass!==this.skyClassFilter||t&&!u.nameZh.toLowerCase().includes(t)&&!u.id.toLowerCase().includes(t)));this.skyMetaEl&&(this.skyMetaEl.textContent=`显示 ${o.length} / ${io.length} 种轨道巨构`),this.skyListEl.innerHTML="";for(const u of o){const l=document.createElement("div");l.className="pcg-cat-row",u.id===e&&l.classList.add("is-active");const c=document.createElement("div");c.className="pcg-cat-info";const d=document.createElement("div");d.className="pcg-cat-top";const h=document.createElement("span");h.className="pcg-cat-name",h.textContent=u.nameZh;const m=document.createElement("span");m.className=`pcg-cat-badge ${u.orbitClass==="orbital"?"is-orbital":"is-stellar"}`,m.textContent=u.orbitClass==="orbital"?"近地轨道":"恒星宏伟",d.appendChild(h),d.appendChild(m);const f=document.createElement("div");f.className="pcg-cat-id",f.textContent=u.id,c.appendChild(d),c.appendChild(f);const p=document.createElement("div");p.className="pcg-cat-actions";const v=document.createElement("button");v.id=`btn-spawn-sky-${u.id}`,v.type="button",v.className="pcg-row-btn",v.dataset.spawnSky=u.id,v.textContent="生成";const y=document.createElement("button");y.id=`btn-focus-sky-${u.id}`,y.type="button",y.className="pcg-row-btn is-accent",y.dataset.focusSky=u.id,y.textContent="特写",p.appendChild(v),p.appendChild(y),l.appendChild(c),l.appendChild(p),this.skyListEl.appendChild(l)}}_renderSurfCatalog(){var a,i,n,r;if(!this.surfListEl)return;const e=((r=(n=(i=(a=this.opts).getCurrentSpec)==null?void 0:i.call(a))==null?void 0:n.surfaceMegastructure)==null?void 0:r.type)||null,t=this.surfSearch,o=ro.filter(u=>!(this.surfCategoryFilter!=="all"&&u.category!==this.surfCategoryFilter||t&&!u.nameZh.toLowerCase().includes(t)&&!u.id.toLowerCase().includes(t)));this.surfMetaEl&&(this.surfMetaEl.textContent=`显示 ${o.length} / ${ro.length} 种可降落地表巨构`),this.surfListEl.innerHTML="";for(const u of o){const l=document.createElement("div");l.className="pcg-cat-row",u.id===e&&l.classList.add("is-active");const c=document.createElement("div");c.className="pcg-cat-info";const d=document.createElement("div");d.className="pcg-cat-top";const h=document.createElement("span");h.className="pcg-cat-name",h.textContent=u.nameZh;const m=document.createElement("span");m.className="pcg-cat-badge is-surface",m.textContent=`基台 ${u.padRadius}m`,d.appendChild(h),d.appendChild(m);const f=document.createElement("div");f.className="pcg-cat-id",f.textContent=u.id,c.appendChild(d),c.appendChild(f);const p=document.createElement("div");p.className="pcg-cat-actions";const v=document.createElement("button");v.id=`btn-spawn-surf-${u.id}`,v.type="button",v.className="pcg-row-btn",v.dataset.spawnSurf=u.id,v.textContent="生成";const y=document.createElement("button");y.id=`btn-focus-surf-${u.id}`,y.type="button",y.className="pcg-row-btn is-accent",y.dataset.focusSurf=u.id,y.textContent="传送观赏",p.appendChild(v),p.appendChild(y),l.appendChild(c),l.appendChild(p),this.surfListEl.appendChild(l)}}setUiHidden(e){const t=!!e;this.barEl&&(this.barEl.style.display=t?"none":""),this.panelEl&&(this.panelEl.style.display=t?"none":"")}refresh(){this._syncFilterPills(),this._renderPlanetGenome(),this._renderSkyGenome(),this._renderSurfGenome(),this._renderSkyCatalog(),this._renderSurfCatalog()}dispose(){var e,t;(e=this.barEl)==null||e.remove(),(t=this.panelEl)==null||t.remove()}}const Yt=220,Bo=660,lr="cosmos_visited_systems_v1",_n=["天枢","天璇","天玑","天权","玉衡","开阳","瑶光","紫微","织女","牛郎","参宿","心宿","轩辕","太白","南门","北落","勾陈","文昌","老人","角宿","氐宿","昴宿","毕宿","虚宿"],Ba=[{id:"O",labelZh:"O型蓝巨星",weight:.05,rgb:[148,206,255],radius:4.8},{id:"B",labelZh:"B型蓝白星",weight:.1,rgb:[182,224,255],radius:4.1},{id:"A",labelZh:"A型白星",weight:.14,rgb:[236,246,255],radius:3.6},{id:"F",labelZh:"F型黄白星",weight:.16,rgb:[255,246,214],radius:3.3},{id:"G",labelZh:"G型黄矮星",weight:.22,rgb:[255,224,146],radius:3.1},{id:"K",labelZh:"K型橙矮星",weight:.17,rgb:[255,178,108],radius:2.8},{id:"M",labelZh:"M型红矮星",weight:.1,rgb:[255,118,96],radius:2.4},{id:"BINARY",labelZh:"双星系统",weight:.06,rgb:[134,238,255],radius:4.2}],gh=[{cx:0,cy:0,seed:"YG-4092",dx:0,dy:0,spectralIdx:4},{cx:1,cy:-1,seed:"HALO-801",dx:.22,dy:-.18,spectralIdx:1},{cx:-1,cy:1,seed:"RINGWORLD-88",dx:-.26,dy:.14,spectralIdx:2},{cx:2,cy:1,seed:"DYSON-1024",dx:.12,dy:-.24,spectralIdx:4},{cx:-2,cy:-1,seed:"PENROSE-0001",dx:-.18,dy:-.12,spectralIdx:6},{cx:0,cy:2,seed:"SWARM-1088",dx:.28,dy:.16,spectralIdx:5},{cx:-2,cy:2,seed:"ONEILL-42",dx:-.14,dy:.24,spectralIdx:3},{cx:3,cy:-1,seed:"TORUS-777",dx:-.2,dy:.22,spectralIdx:7},{cx:-1,cy:-3,seed:"ELEVATOR-7318",dx:.16,dy:-.26,spectralIdx:1},{cx:2,cy:-3,seed:"CITADEL-8808",dx:-.22,dy:.1,spectralIdx:3},{cx:1,cy:3,seed:"BLAME-9000",dx:.08,dy:-.2,spectralIdx:0}],qr=new Map,jr=new Map;for(const s of gh)qr.set(`${s.cx},${s.cy}`,s),jr.set(s.seed.toUpperCase(),s);function wt(s,e,t=0){let o=Math.imul(s|0,374761393)+Math.imul(e|0,668265263)+Math.imul(t|0,1442695041);return o=o^o>>>13|0,o=Math.imul(o,1274126177),o=(o^o>>>16)>>>0,o/4294967296}function yh(s){let e=0;for(let t=0;t<Ba.length;t++)if(e+=Ba[t].weight,s<=e)return Ba[t];return Ba[4]}function cr(s,e,t){const o=Math.abs(s);return`${s>=0?e:t}${String(o).padStart(3,"0")}`}function zs(s,e,t,o,a,i=-1){const n=i>=0&&i<Ba.length?Ba[i]:yh(o),r=_n[Math.floor(a*_n.length)%_n.length],u=String(100+Math.floor(wt(Math.round(e),Math.round(t),91)*900)%900);return{seed:s,wx:e,wy:t,catalogName:`${r}-${u}`,spectralClass:n.id,spectralLabelZh:n.labelZh,rgb:n.rgb,radius:n.radius}}function bh(s,e){const t=Math.hypot(s,e),o=Math.atan2(e,s),a=.5+.5*Math.sin(o*2-t*.0042+Math.cos(s*.0011)*.9),i=.5+.5*Math.sin(s*.0021+.7)*Math.cos(e*.0019-.4);return .35+.42*a+.23*i}class xh{constructor(e){var t,o;this.opts=e,this.canvas=e.canvas,this.ctx=((t=this.canvas)==null?void 0:t.getContext("2d"))||null,this._open=!1,this._rafId=0,this._width=800,this._height=520,this._dpr=Math.min(2,window.devicePixelRatio||1),this.camX=0,this.camY=0,this.zoom=1.05,this.velX=0,this.velY=0,this._dragging=!1,this._dragMovedSq=0,this._lastPtrX=0,this._lastPtrY=0,this._hoverStar=null,this._selectedStar=null,this._currentSeed="YG-4092",this._currentStar=null,this._visibleStars=[],this._cellCache=new Map,this._visited=this._loadVisited(),this._bindEvents(),this._syncSize(),this._resizeObserver=typeof ResizeObserver<"u"&&this.canvas?new ResizeObserver(()=>this._syncSize()):null,this._resizeObserver&&((o=this.canvas)!=null&&o.parentElement)&&this._resizeObserver.observe(this.canvas.parentElement),this.setCurrentSeed(this._currentSeed,!0)}_loadVisited(){try{const e=localStorage.getItem(lr);if(e){const t=JSON.parse(e);if(Array.isArray(t))return new Set(t.map(o=>String(o).toUpperCase()))}}catch{}return new Set(["YG-4092"])}_saveVisited(){try{localStorage.setItem(lr,JSON.stringify([...this._visited].slice(-250)))}catch{}}getStarForSeed(e){const t=String(e||"YG-4092").trim()||"YG-4092",o=t.toUpperCase(),a=jr.get(o);if(a)return this._resolveAnchorStar(a);const i=/^GX-([EW])(\d+)-([NS])(\d+)(?:-B)?$/.exec(o);if(i){const p=(i[1]==="E"?1:-1)*parseInt(i[2],10),v=(i[3]==="N"?1:-1)*parseInt(i[4],10),T=this._getCellStars(p,v).find(_=>_.seed.toUpperCase()===o);if(T)return T}const[n,r,u]=fa(o),l=(n&65535)/65536*Math.PI*2,c=340+(n>>>16&65535)/65536*2800,d=Math.round(Math.cos(l)*c),h=Math.round(Math.sin(l)*c),m=(r&65535)/65536,f=(u&65535)/65536;return zs(t,d,h,m,f)}_resolveAnchorStar(e){const t=e.cx*Yt+e.dx*Yt,o=e.cy*Yt+e.dy*Yt,a=wt(e.cx,e.cy,7);return zs(e.seed,t,o,.5,a,e.spectralIdx)}_getCellStars(e,t){const o=`${e},${t}`,a=this._cellCache.get(o);if(a)return a;const i=[],n=qr.get(o);if(n)i.push(this._resolveAnchorStar(n));else{const r=(e+.5)*Yt,u=(t+.5)*Yt,l=bh(r,u);if(wt(e,t,1)<.42+l*.46){const d=(wt(e,t,2)-.5)*Yt*.78,h=(wt(e,t,3)-.5)*Yt*.78,m=`GX-${cr(e,"E","W")}-${cr(t,"N","S")}`;if(i.push(zs(m,r+d,u+h,wt(e,t,4),wt(e,t,5))),l>.68&&wt(e,t,6)<.34){const f=(wt(e,t,8)-.5)*Yt*.72,p=(wt(e,t,9)-.5)*Yt*.72;Math.hypot(f-d,p-h)>36&&i.push(zs(`${m}-B`,r+f,u+p,wt(e,t,10),wt(e,t,11)))}}}return this._cellCache.size>4e3&&this._cellCache.clear(),this._cellCache.set(o,i),i}setCurrentSeed(e,t=!1){const o=String(e||"YG-4092").trim()||"YG-4092";this._currentSeed=o,this._visited.add(o.toUpperCase()),this._saveVisited(),this._currentStar=this.getStarForSeed(o),t&&this._currentStar&&(this.camX=this._currentStar.wx,this.camY=this._currentStar.wy,this.velX=0,this.velY=0),(!this._selectedStar||this._selectedStar.seed.toUpperCase()===o.toUpperCase())&&(this._selectedStar=this._currentStar),this._updateInspector()}centerOnCurrent(){this._currentStar&&(this.camX=this._currentStar.wx,this.camY=this._currentStar.wy,this.velX=0,this.velY=0,this._selectedStar=this._currentStar,this._updateInspector())}focusRandomNearbyStar(){const e=Math.random()*Math.PI*2,t=650+Math.random()*1800,o=this.camX+Math.cos(e)*t,a=this.camY+Math.sin(e)*t,i=Math.floor(o/Yt),n=Math.floor(a/Yt);let r=null;for(let u=-2;u<=2&&!r;u++)for(let l=-2;l<=2&&!r;l++){const c=this._getCellStars(i+l,n+u);c.length>0&&(r=c[0])}r&&(this.camX=r.wx,this.camY=r.wy,this.velX=0,this.velY=0,this._selectedStar=r,this._updateInspector())}zoomBy(e){this.zoom=Math.max(.24,Math.min(2.8,this.zoom*e))}open(){this._open||(this._open=!0,this._syncSize(),this._selectedStar||(this._selectedStar=this._currentStar),this._updateInspector(),this._startLoop())}close(){this._open=!1,this._dragging=!1,this._rafId&&(cancelAnimationFrame(this._rafId),this._rafId=0)}_syncSize(){var a,i;if(!this.canvas)return;const e=this.canvas.getBoundingClientRect(),t=Math.max(320,Math.round(e.width||((a=this.canvas.parentElement)==null?void 0:a.clientWidth)||800)),o=Math.max(240,Math.round(e.height||((i=this.canvas.parentElement)==null?void 0:i.clientHeight)||520));this._dpr=Math.min(2,window.devicePixelRatio||1),this._width=t,this._height=o,(this.canvas.width!==t*this._dpr||this.canvas.height!==o*this._dpr)&&(this.canvas.width=t*this._dpr,this.canvas.height=o*this._dpr)}_worldToScreen(e,t){return{sx:this._width*.5+(e-this.camX)*this.zoom,sy:this._height*.5-(t-this.camY)*this.zoom}}_screenToWorld(e,t){return{wx:this.camX+(e-this._width*.5)/this.zoom,wy:this.camY-(t-this._height*.5)/this.zoom}}_pickStarAtScreen(e,t){let o=null,a=18;for(let i=0;i<this._visibleStars.length;i++){const n=this._visibleStars[i],{sx:r,sy:u}=this._worldToScreen(n.wx,n.wy),l=Math.hypot(r-e,u-t),c=Math.max(12,n.radius*Math.min(1.5,Math.max(.8,this.zoom))+8);l<c&&l<a&&(a=l,o=n)}return o}_bindEvents(){var t;if(!this.canvas)return;this.canvas.addEventListener("pointerdown",o=>{var i,n;o.stopPropagation();const a=this.canvas.getBoundingClientRect();this._dragging=!0,this._dragMovedSq=0,this._lastPtrX=o.clientX-a.left,this._lastPtrY=o.clientY-a.top,this.velX=0,this.velY=0,(n=(i=this.canvas).setPointerCapture)==null||n.call(i,o.pointerId)}),this.canvas.addEventListener("pointermove",o=>{o.stopPropagation();const a=this.canvas.getBoundingClientRect(),i=o.clientX-a.left,n=o.clientY-a.top;if(this._dragging){const r=i-this._lastPtrX,u=n-this._lastPtrY;this._dragMovedSq+=r*r+u*u,this._lastPtrX=i,this._lastPtrY=n;const l=-r/this.zoom,c=u/this.zoom;this.camX+=l,this.camY+=c,this.velX=l*.65,this.velY=c*.65;return}this._hoverStar=this._pickStarAtScreen(i,n),this.canvas.style.cursor=this._hoverStar?"pointer":"grab"});const e=o=>{var a,i;if(this._dragging&&(this._dragging=!1,(i=(a=this.canvas).releasePointerCapture)==null||i.call(a,o.pointerId),this._dragMovedSq<36)){const n=this.canvas.getBoundingClientRect(),r=this._pickStarAtScreen(o.clientX-n.left,o.clientY-n.top);r&&(this._selectedStar=r,this._updateInspector())}};this.canvas.addEventListener("pointerup",e),this.canvas.addEventListener("pointercancel",e),this.canvas.addEventListener("pointerleave",()=>{this._hoverStar=null}),this.canvas.addEventListener("dblclick",o=>{var r,u;o.stopPropagation();const a=this.canvas.getBoundingClientRect(),n=this._pickStarAtScreen(o.clientX-a.left,o.clientY-a.top)||this._selectedStar;n&&(this._selectedStar=n,this._updateInspector(),(u=(r=this.opts).onWarpToSeed)==null||u.call(r,n.seed))}),this.canvas.addEventListener("wheel",o=>{o.preventDefault(),o.stopPropagation();const a=this.canvas.getBoundingClientRect(),i=o.clientX-a.left,n=o.clientY-a.top,r=this._screenToWorld(i,n),u=o.deltaY<0?1.16:1/1.16,l=Math.max(.24,Math.min(2.8,this.zoom*u));if(Math.abs(l-this.zoom)<1e-5)return;this.zoom=l;const c=this._screenToWorld(i,n);this.camX+=r.wx-c.wx,this.camY+=r.wy-c.wy},{passive:!1}),(t=this.opts.inspJumpBtn)==null||t.addEventListener("click",()=>{var o,a;this._selectedStar&&((a=(o=this.opts).onWarpToSeed)==null||a.call(o,this._selectedStar.seed))})}_updateInspector(){const e=this._selectedStar||this._currentStar;if(!e)return;const t=e.seed.toUpperCase()===this._currentSeed.toUpperCase(),o=this._visited.has(e.seed.toUpperCase()),a=this._currentStar?Math.hypot(e.wx-this._currentStar.wx,e.wy-this._currentStar.wy):0;if(this.opts.inspectorEl&&this.opts.inspectorEl.classList.remove("hidden"),this.opts.inspBadgeEl){this.opts.inspBadgeEl.textContent=e.spectralLabelZh;const[i,n,r]=e.rgb;this.opts.inspBadgeEl.style.color=`rgb(${i},${n},${r})`,this.opts.inspBadgeEl.style.borderColor=`rgba(${i},${n},${r},0.45)`,this.opts.inspBadgeEl.style.background=`rgba(${i},${n},${r},0.12)`}this.opts.inspStatusEl&&(this.opts.inspStatusEl.textContent=t?"当前所在":o?"曾抵达":"未探索星系",this.opts.inspStatusEl.classList.toggle("is-current",t),this.opts.inspStatusEl.classList.toggle("is-visited",!t&&o)),this.opts.inspNameEl&&(this.opts.inspNameEl.textContent=`${e.catalogName}  [${e.seed}]`),this.opts.inspMetaEl&&(this.opts.inspMetaEl.textContent=`坐标 (${Math.round(e.wx)}, ${Math.round(e.wy)}) ly · 距当前 ${a.toFixed(1)} ly`),this.opts.inspJumpBtn&&(this.opts.inspJumpBtn.textContent=t?"重新跃迁至此星系":`展开光翼跃迁至此星系 (${a.toFixed(0)} ly)`)}_startLoop(){this._rafId&&cancelAnimationFrame(this._rafId);const e=t=>{this._open&&(this._rafId=requestAnimationFrame(e),!this._dragging&&(Math.abs(this.velX)>.02||Math.abs(this.velY)>.02)&&(this.camX+=this.velX,this.camY+=this.velY,this.velX*=.88,this.velY*=.88),this._draw(t*.001))};this._rafId=requestAnimationFrame(e)}_draw(e){var W,O,Z;const t=this.ctx;if(!t)return;const o=this._width,a=this._height;t.save(),t.setTransform(this._dpr,0,0,this._dpr,0,0);const i=t.createRadialGradient(o*.5,a*.48,20,o*.5,a*.5,Math.max(o,a)*.78);i.addColorStop(0,"#091426"),i.addColorStop(.6,"#050b16"),i.addColorStop(1,"#02040a"),t.fillStyle=i,t.fillRect(0,0,o,a);const n=o*.5/this.zoom,r=a*.5/this.zoom,u=Math.floor((this.camX-n-Bo)/Bo),l=Math.floor((this.camX+n+Bo)/Bo),c=Math.floor((this.camY-r-Bo)/Bo),d=Math.floor((this.camY+r+Bo)/Bo);for(let I=c;I<=d;I++)for(let N=u;N<=l;N++){if(wt(N,I,31)>.62)continue;const H=(N+.25+wt(N,I,32)*.5)*Bo,U=(I+.25+wt(N,I,33)*.5)*Bo,q=(240+wt(N,I,34)*260)*this.zoom,{sx:$,sy:X}=this._worldToScreen(H,U),ee=wt(N,I,35),V=ee<.34?"rgba(42, 132, 210, 0.085)":ee<.68?"rgba(130, 76, 196, 0.075)":"rgba(208, 136, 72, 0.07)",ae=t.createRadialGradient($,X,0,$,X,q);ae.addColorStop(0,V),ae.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=ae,t.beginPath(),t.arc($,X,q,0,Math.PI*2),t.fill()}const h=140,m=this.camX*.35,f=this.camY*.35,p=Math.floor((m-n)/h)-1,v=Math.floor((m+n)/h)+1,y=Math.floor((f-r)/h)-1,T=Math.floor((f+r)/h)+1;t.fillStyle="rgba(205, 228, 255, 0.35)";for(let I=y;I<=T;I++)for(let N=p;N<=v;N++){if(wt(N,I,51)>.72)continue;const H=(N+wt(N,I,52))*h,U=(I+wt(N,I,53))*h,q=o*.5+(H-m)*this.zoom,$=a*.5-(U-f)*this.zoom,X=.8+wt(N,I,54)*1.1;t.fillRect(q,$,X,X)}let _=200;this.zoom<.45?_=500:this.zoom>1.7&&(_=100);const C=Math.floor((this.camX-n)/_)*_,P=Math.ceil((this.camX+n)/_)*_,b=Math.floor((this.camY-r)/_)*_,g=Math.ceil((this.camY+r)/_)*_;t.lineWidth=1,t.font="10px ui-monospace, Consolas, monospace";for(let I=C;I<=P;I+=_){const{sx:N}=this._worldToScreen(I,0);t.strokeStyle=I===0?"rgba(88, 232, 255, 0.16)":"rgba(112, 224, 255, 0.055)",t.beginPath(),t.moveTo(N,0),t.lineTo(N,a),t.stroke(),t.fillStyle="rgba(140, 184, 220, 0.38)",t.fillText(`${I}`,N+4,14)}for(let I=b;I<=g;I+=_){const{sy:N}=this._worldToScreen(0,I);t.strokeStyle=I===0?"rgba(88, 232, 255, 0.16)":"rgba(112, 224, 255, 0.055)",t.beginPath(),t.moveTo(0,N),t.lineTo(o,N),t.stroke(),t.fillStyle="rgba(140, 184, 220, 0.38)",t.fillText(`${I}`,6,N-4)}const x=Math.floor((this.camX-n-60)/Yt),w=Math.floor((this.camX+n+60)/Yt),S=Math.floor((this.camY-r-60)/Yt),M=Math.floor((this.camY+r+60)/Yt),A=[];let k=!1;const F=this._currentSeed.toUpperCase();for(let I=S;I<=M;I++)for(let N=x;N<=w;N++){const H=this._getCellStars(N,I);for(let U=0;U<H.length;U++)A.push(H[U]),H[U].seed.toUpperCase()===F&&(k=!0)}if(!k&&this._currentStar){const I=this._currentStar;Math.abs(I.wx-this.camX)<=n+120&&Math.abs(I.wy-this.camY)<=r+120&&A.push(I)}this._visibleStars=A,t.strokeStyle="rgba(92, 188, 240, 0.11)",t.lineWidth=1;const D=240,E=D*D;t.beginPath();for(let I=0;I<A.length;I++){const N=A[I],H=this._worldToScreen(N.wx,N.wy);let U=0;for(let q=I+1;q<A.length&&U<2;q++){const $=A[q],X=N.wx-$.wx,ee=N.wy-$.wy;if(X*X+ee*ee<E){const V=this._worldToScreen($.wx,$.wy);t.moveTo(H.sx,H.sy),t.lineTo(V.sx,V.sy),U++}}}t.stroke();const z=this._selectedStar;if(this._currentStar&&z&&z.seed.toUpperCase()!==F){const I=this._worldToScreen(this._currentStar.wx,this._currentStar.wy),N=this._worldToScreen(z.wx,z.wy);t.save(),t.setLineDash([6,5]),t.lineDashOffset=-e*24,t.strokeStyle="rgba(232, 192, 114, 0.68)",t.lineWidth=1.5,t.beginPath(),t.moveTo(I.sx,I.sy),t.lineTo(N.sx,N.sy),t.stroke(),t.restore()}const R=this.zoom>=.62,L=((O=(W=this._hoverStar)==null?void 0:W.seed)==null?void 0:O.toUpperCase())||"",G=((Z=z==null?void 0:z.seed)==null?void 0:Z.toUpperCase())||"";for(let I=0;I<A.length;I++){const N=A[I],H=N.seed.toUpperCase(),{sx:U,sy:q}=this._worldToScreen(N.wx,N.wy);if(U<-40||U>o+40||q<-40||q>a+40)continue;const $=H===F,X=H===G,ee=H===L,V=this._visited.has(H),[ae,te,me]=N.rgb,le=N.radius*Math.min(1.35,Math.max(.7,Math.sqrt(this.zoom))),he=le*($||X?4.8:3.2),Ce=t.createRadialGradient(U,q,0,U,q,he);if(Ce.addColorStop(0,`rgba(${ae}, ${te}, ${me}, 0.65)`),Ce.addColorStop(.45,`rgba(${ae}, ${te}, ${me}, 0.16)`),Ce.addColorStop(1,`rgba(${ae}, ${te}, ${me}, 0)`),t.fillStyle=Ce,t.beginPath(),t.arc(U,q,he,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.arc(U,q,Math.max(1.8,le*.56),0,Math.PI*2),t.fill(),t.fillStyle=`rgb(${ae}, ${te}, ${me})`,t.beginPath(),t.arc(U,q,Math.max(1.2,le*.36),0,Math.PI*2),t.fill(),V&&!$&&(t.strokeStyle="rgba(232, 192, 114, 0.55)",t.lineWidth=1.1,t.beginPath(),t.arc(U,q,le+4.5,0,Math.PI*2),t.stroke()),$){const we=.5+.5*Math.sin(e*3.2);t.strokeStyle=`rgba(88, 232, 255, ${.45+.45*we})`,t.lineWidth=1.6,t.beginPath(),t.arc(U,q,le+7+we*4,0,Math.PI*2),t.stroke()}if(X||ee){const we=le+(X?10.5:8.5);t.save(),t.translate(U,q),X&&t.rotate(e*.6),t.strokeStyle=X?"#e8c072":"rgba(88, 232, 255, 0.85)",t.lineWidth=X?1.6:1.2;for(let _e=0;_e<4;_e++){const Pe=_e*Math.PI/2-.32,Ae=_e*Math.PI/2+.32;t.beginPath(),t.arc(0,0,we,Pe,Ae),t.stroke()}t.restore()}(R||$||X||ee)&&(t.font=$||X?'600 11.5px "PingFang SC", "Microsoft YaHei", sans-serif':'10.5px "PingFang SC", "Microsoft YaHei", sans-serif',t.fillStyle=$?"#82f2ff":X?"#ffe5a8":"rgba(218, 234, 248, 0.72)",t.fillText(N.catalogName,U+le+8,q+4))}this.opts.coordsEl&&(this.opts.coordsEl.textContent=`坐标 (${Math.round(this.camX)}, ${Math.round(this.camY)}) ly · ${this.zoom.toFixed(2)}x`),t.restore()}dispose(){var e;this.close(),(e=this._resizeObserver)==null||e.disconnect()}}const ur="cosmos_graphics_settings_v1",Ea={ultra:{label:"极致拉满",renderScale:1,maxDpr:2,ssgi:"ultra",ssgiIntensity:1.25,csm:"high",sssAo:!0,clouds:"ultra",bloom:!0,lensFlare:!0,fxaa:!0},high:{label:"高画质",renderScale:1,maxDpr:1.75,ssgi:"standard",ssgiIntensity:1.05,csm:"high",sssAo:!0,clouds:"standard",bloom:!0,lensFlare:!0,fxaa:!0},balanced:{label:"均衡流畅",renderScale:.9,maxDpr:1.5,ssgi:"off",ssgiIntensity:1,csm:"standard",sssAo:!0,clouds:"standard",bloom:!0,lensFlare:!0,fxaa:!0},performance:{label:"性能优先",renderScale:.75,maxDpr:1,ssgi:"off",ssgiIntensity:0,csm:"off",sssAo:!1,clouds:"low",bloom:!1,lensFlare:!1,fxaa:!1}};function wn(s={}){const e=Ea[s.preset]?s.preset:"high",t=Ea[e];return{preset:s.preset==="custom"?"custom":e,renderScale:Q.clamp(Number(s.renderScale??t.renderScale)||t.renderScale,.5,1),maxDpr:Q.clamp(Number(s.maxDpr??t.maxDpr)||t.maxDpr,1,2),ssgi:s.ssgi==="off"||s.ssgi==="standard"||s.ssgi==="ultra"?s.ssgi:t.ssgi,ssgiIntensity:Q.clamp(Number.isFinite(Number(s.ssgiIntensity))?Number(s.ssgiIntensity):t.ssgiIntensity,0,2),csm:s.csm==="off"||s.csm==="standard"||s.csm==="high"?s.csm:t.csm,sssAo:s.sssAo!==void 0?!!s.sssAo:t.sssAo,clouds:s.clouds==="low"||s.clouds==="standard"||s.clouds==="ultra"?s.clouds:t.clouds,bloom:s.bloom!==void 0?!!s.bloom:t.bloom,lensFlare:s.lensFlare!==void 0?!!s.lensFlare:t.lensFlare,fxaa:s.fxaa!==void 0?!!s.fxaa:t.fxaa,showFps:!!s.showFps}}class _h{constructor(e){this.deps=e,this._drawerOpen=!1,this._hasUrlOverride=!1,this._fpsFrames=0,this._fpsAccumSec=0,this.state=this._loadInitialState(e.urlParams),this._cacheDom(),this._bindDom(),this.applyAll(!1),this.syncUi()}_loadInitialState(e){let t={};try{const a=localStorage.getItem(ur);a&&(t=JSON.parse(a)||{})}catch{t={}}let o=wn(t);if(e){const a=(e.get("quality")||"").trim().toLowerCase();Ea[a]&&(o=wn({...Ea[a],preset:a,showFps:o.showFps}),this._hasUrlOverride=!0);const i=e.get("ssgi");if(i!==null){const r={0:"off",off:"off",1:"standard",standard:"standard",2:"ultra",ultra:"ultra"};r[i]&&(o.ssgi=r[i],o.ssgi!=="off"&&o.ssgiIntensity<.05&&(o.ssgiIntensity=1.05),o.preset="custom",this._hasUrlOverride=!0)}const n=e.get("ssgiIntensity");n!==null&&Number.isFinite(Number(n))&&(o.ssgiIntensity=Q.clamp(Number(n),0,2),this._hasUrlOverride=!0)}return o}_saveState(){if(!this._hasUrlOverride)try{localStorage.setItem(ur,JSON.stringify(this.state))}catch{}}_cacheDom(){this.dom={btnToggle:document.getElementById("btn-toggle-settings"),drawer:document.getElementById("graphics-settings-drawer"),btnClose:document.getElementById("btn-close-settings"),fpsPill:document.getElementById("fps-monitor-pill"),summaryBadge:document.getElementById("settings-preset-badge"),presetBtns:Array.from(document.querySelectorAll("[data-gfx-preset]")),ssgiBtns:Array.from(document.querySelectorAll("[data-gfx-ssgi]")),csmBtns:Array.from(document.querySelectorAll("[data-gfx-csm]")),cloudBtns:Array.from(document.querySelectorAll("[data-gfx-clouds]")),sliderGi:document.getElementById("ctrl-ssgi-intensity"),valGi:document.getElementById("val-ssgi-intensity"),sliderScale:document.getElementById("ctrl-render-scale"),valScale:document.getElementById("val-render-scale"),togSssAo:document.getElementById("btn-gfx-sssao"),togBloom:document.getElementById("btn-gfx-bloom"),togFlare:document.getElementById("btn-gfx-flare"),togFxaa:document.getElementById("btn-gfx-fxaa"),togFps:document.getElementById("btn-gfx-fps")}}_bindDom(){var a,i,n,r,u,l,c;const{dom:e}=this,t=d=>d.stopPropagation();(a=e.drawer)==null||a.addEventListener("pointerdown",t),(i=e.drawer)==null||i.addEventListener("wheel",t,{passive:!0}),(n=e.btnToggle)==null||n.addEventListener("click",()=>{e.btnToggle.blur(),this.toggleDrawer()}),(r=e.btnClose)==null||r.addEventListener("click",()=>{e.btnClose.blur(),this.closeDrawer()});for(const d of e.presetBtns)d.addEventListener("click",()=>{const h=d.dataset.gfxPreset;this.applyPreset(h,!0)});for(const d of e.ssgiBtns)d.addEventListener("click",()=>{const h=d.dataset.gfxSsgi;(h==="off"||h==="standard"||h==="ultra")&&(this.state.ssgi=h,h!=="off"&&this.state.ssgiIntensity<.05&&(this.state.ssgiIntensity=h==="ultra"?1.25:1.05),this._markCustomAndApply())});for(const d of e.csmBtns)d.addEventListener("click",()=>{const h=d.dataset.gfxCsm;(h==="off"||h==="standard"||h==="high")&&(this.state.csm=h,this._markCustomAndApply())});for(const d of e.cloudBtns)d.addEventListener("click",()=>{const h=d.dataset.gfxClouds;(h==="low"||h==="standard"||h==="ultra")&&(this.state.clouds=h,this._markCustomAndApply())});(u=e.sliderGi)==null||u.addEventListener("input",()=>{this.state.ssgiIntensity=Q.clamp(Number(e.sliderGi.value)||0,0,2),this._markCustomAndApply()}),(l=e.sliderScale)==null||l.addEventListener("input",()=>{this.state.renderScale=Q.clamp(Number(e.sliderScale.value)||1,.5,1),this._markCustomAndApply()});const o=(d,h)=>{d==null||d.addEventListener("click",()=>{this.state[h]=!this.state[h],this._markCustomAndApply()})};o(e.togSssAo,"sssAo"),o(e.togBloom,"bloom"),o(e.togFlare,"lensFlare"),o(e.togFxaa,"fxaa"),(c=e.togFps)==null||c.addEventListener("click",()=>{this.state.showFps=!this.state.showFps,this.applyFpsVisibility(),this._saveState(),this.syncUi()})}_markCustomAndApply(){this.state.preset="custom",this._hasUrlOverride=!1,this.applyAll(!0),this.syncUi()}applyPreset(e,t=!1){var a,i;const o=Ea[e];o&&(this._hasUrlOverride=!1,this.state=wn({...o,preset:e,showFps:this.state.showFps}),this.applyAll(!0),this.syncUi(),t&&((i=(a=this.deps).showToast)==null||i.call(a,`已切换画质预设：${o.label}`)))}applyResolution(){const{renderer:e,camera:t,atmospherePipeline:o}=this.deps;if(!e||!o)return;const a=Math.max(1,window.innerWidth||1280),i=Math.max(1,window.innerHeight||720),n=Math.min(window.devicePixelRatio||1,this.state.maxDpr||2),r=Math.max(.5,n*(this.state.renderScale||1));t&&(t.aspect=a/i,t.updateProjectionMatrix()),e.setPixelRatio(r),e.setSize(a,i),o.setSize(a,i,r)}applyFpsVisibility(){var e;(e=this.dom.fpsPill)==null||e.classList.toggle("hidden",!this.state.showFps)}applyAll(e=!0){var n,r,u;const{renderer:t,atmospherePipeline:o,csmRig:a,skyMegaRig:i}=this.deps;this.applyResolution(),(n=a==null?void 0:a.setQuality)==null||n.call(a,this.state.csm,t),(r=o==null?void 0:o.setGraphicsQuality)==null||r.call(o,{ssgi:this.state.ssgi,ssgiIntensity:this.state.ssgiIntensity,sssAo:this.state.sssAo,clouds:this.state.clouds,bloom:this.state.bloom,lensFlare:this.state.lensFlare,fxaa:this.state.fxaa}),(u=i==null?void 0:i.setGiScale)==null||u.call(i,this.state.ssgi==="off"?0:this.state.ssgiIntensity),this.applyFpsVisibility(),e&&this._saveState()}syncUi(){var a,i,n,r,u,l;const{dom:e,state:t}=this;if(!e)return;const o=((a=Ea[t.preset])==null?void 0:a.label)||"自定义";e.summaryBadge&&(e.summaryBadge.textContent=o);for(const c of e.presetBtns)c.classList.toggle("active",c.dataset.gfxPreset===t.preset);for(const c of e.ssgiBtns)c.classList.toggle("active",c.dataset.gfxSsgi===t.ssgi);for(const c of e.csmBtns)c.classList.toggle("active",c.dataset.gfxCsm===t.csm);for(const c of e.cloudBtns)c.classList.toggle("active",c.dataset.gfxClouds===t.clouds);e.sliderGi&&(e.sliderGi.value=String(t.ssgiIntensity.toFixed(2))),e.valGi&&(e.valGi.textContent=`${Math.round(t.ssgiIntensity*100)}%`),e.sliderScale&&(e.sliderScale.value=String(t.renderScale.toFixed(2))),e.valScale&&(e.valScale.textContent=`${Math.round(t.renderScale*100)}%`),(i=e.togSssAo)==null||i.classList.toggle("active",t.sssAo),(n=e.togBloom)==null||n.classList.toggle("active",t.bloom),(r=e.togFlare)==null||r.classList.toggle("active",t.lensFlare),(u=e.togFxaa)==null||u.classList.toggle("active",t.fxaa),(l=e.togFps)==null||l.classList.toggle("active",t.showFps)}updateFps(e){if(!(!this.state.showFps||!this.dom.fpsPill)&&(this._fpsFrames+=1,this._fpsAccumSec+=Math.max(1e-4,e||.016),this._fpsAccumSec>=.45)){const t=Math.round(this._fpsFrames/this._fpsAccumSec),o=this._fpsAccumSec/this._fpsFrames*1e3;this.dom.fpsPill.textContent=`${t} FPS · ${o.toFixed(1)} ms`,this._fpsFrames=0,this._fpsAccumSec=0}}isDrawerOpen(){return this._drawerOpen}openDrawer(){var e,t,o,a;this._drawerOpen||((t=(e=this.deps).onBeforeOpenDrawer)==null||t.call(e),this._drawerOpen=!0,this.syncUi(),(o=this.dom.drawer)==null||o.classList.remove("hidden"),(a=this.dom.btnToggle)==null||a.classList.add("active"))}closeDrawer(){var e,t;this._drawerOpen&&(this._drawerOpen=!1,(e=this.dom.drawer)==null||e.classList.add("hidden"),(t=this.dom.btnToggle)==null||t.classList.remove("active"))}toggleDrawer(){this._drawerOpen?this.closeDrawer():this.openDrawer()}}const wh={orbit:"轨道光翼巡航",space:"星海自由飞行",pulse:"脉冲跃行巡航",warp:"超空间光翼跃迁",walk:"行星地表踏勘",surf:"赛博御剑飞行"};function Mh(){const s=document.getElementById("toast-msg");let e=null;return t=>{!s||!t||(s.textContent=t,s.classList.add("show"),e&&clearTimeout(e),e=setTimeout(()=>s.classList.remove("show"),2400))}}async function Sh(){var Ye,Gt,So,Te,Ie,tt,Wt,Co,go,jo,hs,ms,Ha,Wo,To;const s=Mh(),e=document.getElementById("cosmos-canvas-host"),t=document.getElementById("cosmos-loading"),o=document.getElementById("cosmos-loading-sub"),a=new Sl({antialias:!1,logarithmicDepthBuffer:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.setSize(window.innerWidth,window.innerHeight),a.toneMapping=dr,a.outputColorSpace=On,a.autoClear=!1,a.shadowMap.enabled=!0,a.shadowMap.type=Cl,e.appendChild(a.domElement);const i=new mr,n=new Tl(64,window.innerWidth/window.innerHeight,.25,4e6),r=new Sn(16774370,3.4);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.camera.near=10,r.shadow.camera.far=1800,r.shadow.camera.left=-340,r.shadow.camera.right=340,r.shadow.camera.top=340,r.shadow.camera.bottom=-340,r.shadow.bias=-5e-4,r.shadow.normalBias=.04,i.add(r),i.add(r.target);const u=new Pl(8961006,3359829,.65);i.add(u);const l=new Kl(i,r),c=new uc(a,window.innerWidth,window.innerHeight),d=new kl,h=new Uc(i),m=new M0(i);m.setCsmUniforms(l.uniforms);const f=new ad;f.setCsmUniforms(l.uniforms),i.add(f.group);const p=new kd;p.setCsmUniforms(l.uniforms),i.add(p.group);const v=new sh(i),y=new URLSearchParams(window.location.search),T=y.get("debugPanel")==="1",C=(y.get("seed")||"").trim()||"STANFORD-618",P=new t0(i,C);let b=null,g=null,x=!1,w=null,S=null,M=null,A=null,k=null,F=0;const D=new Set,E={active:!1,elapsed:0,duration:3,crossoverAt:1.65,swapped:!1,nextSeed:"",effect:0},z={up:new B(0,1,0),basisQuat:new $e,yaw:0,pitch:.16,dist:10.5,fov:64,cinematicFov:null,userZoomAdjusted:!1,userLookAdjusted:!1,smoothTarget:new B,desiredPos:new B,lookTarget:new B},R={keys:{},lookDx:0,lookDy:0,panDx:0,panDy:0,wheelDelta:0,draggingLeft:!1,draggingRight:!1,pointerDownX:0,pointerDownY:0,pointerMovedSq:0,lastPointerX:0,lastPointerY:0,pointerNdc:new Rt(0,0),pointerOnCanvas:!1},L=new Al,G=new B(.4,.5,-.7).normalize(),W=new B,O=new B,Z=new B,I=new J(7252688),N=new We,H=new La(0,0,0,0),U={sunColor:null,sunIntensity:0,skyColor:null,groundColor:null,hemiIntensity:0},q=new We,$=new $e,X=new $e,ee=new oo(0,0,0,"YXZ"),V={root:document.getElementById("cosmos-hud"),planetName:document.getElementById("hud-planet-name"),planetCode:document.getElementById("hud-planet-code"),seedText:document.getElementById("hud-seed-text"),btnCopySeed:document.getElementById("btn-copy-seed"),modeBadge:document.getElementById("hud-mode-badge"),megaDesc:document.getElementById("hud-megastructure-desc"),btnContextPrimary:document.getElementById("btn-context-primary"),contextSubhint:document.getElementById("context-subhint"),orbitReticle:document.getElementById("orbit-reticle"),reticleTitle:document.getElementById("reticle-title"),reticleMeta:document.getElementById("reticle-meta"),reticleMega:document.getElementById("reticle-mega"),teleBiome:document.getElementById("tele-biome"),teleSpeed:document.getElementById("tele-speed"),teleAltitude:document.getElementById("tele-altitude"),pillPulse:document.getElementById("pill-pulse"),pillBoost:document.getElementById("pill-boost"),pillSurf:document.getElementById("pill-surf"),btnOpenTitle:document.getElementById("btn-open-title"),btnStarMap:document.getElementById("btn-toggle-starmap"),btnRandomWarp:document.getElementById("btn-random-warp"),btnPhoto:document.getElementById("btn-toggle-photo"),btnAlbum:document.getElementById("btn-toggle-album"),btnHideUi:document.getElementById("btn-hide-ui"),starMapModal:document.getElementById("starmap-modal"),btnCloseStarMap:document.getElementById("btn-close-starmap"),inputSeed:document.getElementById("input-seed"),btnWarpSeed:document.getElementById("btn-warp-seed"),starMapCanvas:document.getElementById("starmap-canvas"),starMapCoords:document.getElementById("starmap-coords"),starMapInspector:document.getElementById("starmap-inspector"),starMapInspBadge:document.getElementById("starmap-insp-badge"),starMapInspStatus:document.getElementById("starmap-insp-status"),starMapInspName:document.getElementById("starmap-insp-name"),starMapInspMeta:document.getElementById("starmap-insp-meta"),starMapInspJump:document.getElementById("btn-starmap-jump"),btnStarMapHome:document.getElementById("btn-starmap-home"),btnStarMapRandom:document.getElementById("btn-starmap-random"),btnStarMapZoomIn:document.getElementById("btn-starmap-zoom-in"),btnStarMapZoomOut:document.getElementById("btn-starmap-zoom-out")};function ae(Y,j){const K=m.getSurfaceInfoAtWorldPos(Y),re=Number.isFinite(j)?j:Y.length();if(p)if(K.isRingworld){if(g){const de=g.groundRadius+K.altitude,ge=p.getWalkableDeckRadius(Y,de);if(ge!==null){const ne=ge-g.groundRadius;if(ne>0)return{groundRadius:K.groundRadius,altitude:K.altitude-ne,upNormal:K.upNormal,isRingworld:!0}}}}else{const de=p.getWalkableDeckRadius(Y,re);if(de!==null&&de>K.groundRadius)return{groundRadius:de,altitude:re-de,upNormal:K.upNormal,isRingworld:!1}}return{groundRadius:K.groundRadius,altitude:K.altitude,upNormal:K.upNormal,isRingworld:K.isRingworld}}function te(Y,j){if(Y==="walk"||j<=20)return .02;if(j>=350)return 0;const K=Q.smoothstep(j,30,120);return Q.lerp(-.05,-.15,K)}function me(Y,j,K,re,de){if(de>=2200)return;let ge=ae(Y,Y.length());if(!(ge.altitude>=.85))if(de<50){if(re>2.6){let ie=2.6,ue=re;for(let ce=0;ce<6;ce++){const be=.5*(ie+ue);Z.copy(j).addScaledVector(K,be),ae(Z,Z.length()).altitude>=.85?ie=be:ue=be}Y.copy(j).addScaledVector(K,ie),ge=ae(Y,Y.length())}if(ge.altitude<.85){const ie=.85-ge.altitude;Y.addScaledVector(ge.upNormal,ie),j.addScaledVector(ge.upNormal,ie*.35)}}else Y.addScaledVector(ge.upNormal,.85-ge.altitude)}function le(Y,j=null,K=null,re=null,de=0){var ke;const ge=Y.up.clone().normalize(),ne=Y.forward.clone().normalize();z.up.copy(ge);const ie=W.copy(ne).addScaledVector(ge,-ne.dot(ge));ie.lengthSq()<1e-6?ie.set(0,0,-1).addScaledVector(ge,ge.z).normalize():ie.normalize();const ue=O.crossVectors(ie,ge).normalize(),ce=Z.copy(ie).negate();q.makeBasis(ue,ge,ce),z.basisQuat.setFromRotationMatrix(q),z.yaw=typeof de=="number"?de:0;const be=Q.clamp(ne.dot(ge),-.95,.95);z.pitch=typeof j=="number"?j:Q.clamp(Math.asin(be)*.68,-1.15,.85),z.dist=typeof K=="number"?K:10.5,typeof K=="number"&&K>14&&(z.userZoomAdjusted=!0),typeof re=="number"?(z.fov=re,z.cinematicFov=re<55?re:null,n.fov=re,n.updateProjectionMatrix()):z.cinematicFov=null,z.smoothTarget.copy(Y.position),ee.set(z.pitch,z.yaw,0,"YXZ"),$.setFromEuler(ee),X.copy(z.basisQuat).multiply($);const fe=W.set(0,0,1).applyQuaternion(X).normalize(),ye=z.dist>22?1.85+Math.min(4.2,(z.dist-22)*.16):((ke=v.avatarState)==null?void 0:ke.mode)==="walk"?1.42:1.32;z.lookTarget.copy(z.smoothTarget).addScaledVector(z.up,ye),n.position.copy(z.lookTarget).addScaledVector(fe,z.dist);const pe=ae(Y.position,Y.position.length()).altitude;me(n.position,z.lookTarget,fe,z.dist,pe),n.up.copy(z.up),n.lookAt(z.lookTarget),n.updateMatrixWorld()}function he(Y,j=!1){var ue,ce,be,fe;const K=((ue=b==null?void 0:b.starConfig)==null?void 0:ue.exoticStarType)||"standard",re=(b==null?void 0:b.exoticWorldType)||"standard";b=Y;const de=((ce=b==null?void 0:b.starConfig)==null?void 0:ce.exoticStarType)||"standard",ge=(b==null?void 0:b.exoticWorldType)||"standard";(!j||K!==de||re!==ge)&&h.loadSystem(b),m.loadPlanet(b),c.configurePlanet(b),f.build(b),g=m.getSurfaceMegastructureAnchor(),p.build(b,g),v.setPlanetScale(b.planetRadius,(be=b.atmosphere)==null?void 0:be.height,((fe=b.atmosphere)==null?void 0:fe.enabled)!==!1);const ne=new URL(window.location.href);if(ne.searchParams.set("seed",b.seed),window.history.replaceState(null,"",ne.toString()),!j){const ye=m.getInitialOrbitSpawn();v.placeAtTransform(ye.position,ye.up,ye.forward,"space"),v.toggleWings(!0),z.userZoomAdjusted=!1,z.userLookAdjusted=!1,le(ye)}const ie=d.getShaderTimeSec();d.getSunDirection(b,G),m.update(.016,n.position,G,ie,n),Oe(),Le(!0),M==null||M.refreshMeta(),A==null||A.refresh()}function Ce(Y){const j=String(Y||"YG-4092").trim()||"YG-4092",K=P.warpToSeed(j);w=null,S=null,he(K.spec,!1),k==null||k.setCurrentSeed(K.spec.seed||j,!0)}function we(){let Y=ta();for(let j=0;j<8;j++){const K=j===0?Y:ta(),re=zn(K,{lat:0,lon:0},{role:"primary"});if(re.surfaceMegastructure||re.skyMegastructure||re.isRingworld){Y=K;break}}if(Ce(Y),d.getSunDirection(b,G),!(b!=null&&b.isRingworld)&&(b!=null&&b.surfaceMegastructure)&&g){const j=g.position.clone(),K=g.upNormal.clone().normalize(),re=G.clone().addScaledVector(K,-G.dot(K));re.lengthSq()<1e-4&&re.set(0,0,1).addScaledVector(K,-K.z),re.normalize().applyAxisAngle(K,.75).normalize();const de=Math.max(560,(b.surfaceMegastructure.padRadius||460)*1.32),ge=j.clone().addScaledVector(re,de),ne=m.getSurfaceInfoAtWorldPos(ge),ie=ne.upNormal.clone().normalize(),ue=38,ce=ne.groundPoint.clone().addScaledVector(ie,ue),be=j.clone().addScaledVector(K,110).sub(ce).normalize(),fe=Q.clamp(Math.asin(Q.clamp(be.dot(ie),-.45,.45)),-.15,.28);v.placeAtTransform(ce,ie,be,"surf"),v._lastAltitude=ue,v.stowWings(!0),z.userZoomAdjusted=!1,z.userLookAdjusted=!0,le({position:ce,up:ie,forward:be},fe,8.5,64,0),m._updateStreamedProps(ce,!0),Le(!0)}else _e("surface_ground");s(`已降临「${(b==null?void 0:b.nameZh)||Y}」· ${Ae(b).text}`)}function _e(Y){var ge;if(!b)return;const j=b.planetRadius||4200,K=b.atmosphere||{};Number(K.height);const re=!!(b.isRingworld||(ge=m.evaluator)!=null&&ge.isRingworld),de=d.getShaderTimeSec();if(d.getSunDirection(b,G),Y==="orbit_globe"){const ne=G.clone().normalize(),ie=f._orbitalRingMeta;let ue=Math.abs(ne.y)<.85?new B(0,1,0):new B(0,0,1);ie!=null&&ie.anchor&&(ie.anchor.updateMatrixWorld(!0),ue=new B(0,1,0).applyQuaternion(ie.anchor.quaternion).normalize());const ce=new B().crossVectors(ue,ne).normalize(),fe=ne.clone().multiplyScalar(.12).addScaledVector(ce,.74).addScaledVector(ue,.66).normalize().clone().multiplyScalar(ie?j*4.45:j*4.85),ye=ue.clone(),pe=fe.clone().negate().normalize(),ke=Q.clamp(Math.asin(Q.clamp(pe.dot(ye),-.92,.92)),-.95,.95);v.placeAtTransform(fe,ye,pe,"space"),v.stowWings(!0),z.userZoomAdjusted=!0,z.userLookAdjusted=!0,le({position:fe,up:ye,forward:pe},ke,42,27,-.05)}else if(Y==="cloud_sea"){const ne=K.enabled===!1?Math.round(j*.12):Math.round((K.cloudBase||280)+(K.cloudThickness||280)*1.18),ie=re?new B(0,0,16):new B(.08,.98,.18).normalize().multiplyScalar(j),ue=m.getSurfaceInfoAtWorldPos(ie),ce=ue.upNormal.clone().normalize(),be=ue.groundPoint.clone().addScaledVector(ce,ne),fe=new B(0,0,-1);fe.addScaledVector(ce,-fe.dot(ce)).normalize(),v.placeAtTransform(be,ce,fe,"surf"),v._lastAltitude=ne,v.stowWings(!0),z.userZoomAdjusted=!1,z.userLookAdjusted=!0,le({position:be,up:ce,forward:fe},-.22,9.2,68)}else if(Y==="sky_mega_closeup"){const ne=b.skyMegastructure;if(!ne){s("当前星球未探测到轨道巨构"),_e("orbit_globe");return}const ie=f.getOrbitalRingInspectionPose("citadel",G);if(ie){const{position:ue,up:ce,forward:be}=ie,fe=Q.clamp(Math.asin(Q.clamp(be.dot(ce),-.92,.92)),-.95,.95),ye=ne.type==="dyson_shell"||ne.type==="dyson_swarm",pe=ne.type==="jormungandr_world_serpent"||ne.type==="death_lines_void_filaments"||ne.type==="dual_vector_foil_plane"||ne.type==="four_d_fragment_bubble"||ne.type==="precursor_star_roads"||ne.type==="cosmic_string_rift";v.placeAtTransform(ue,ce,be,"space"),v.stowWings(!0),z.userZoomAdjusted=!0,z.userLookAdjusted=!0,le({position:ue,up:ce,forward:be},fe,42,pe?52:ye?29:26,pe?0:ye?-.02:-.04)}else{_e("orbit_globe");return}}else if(Y==="trench_flythrough"){const ne=f.getOrbitalRingInspectionPose("trench",G);if(!ne){s("当前无赤道轨道环船坞深沟"),_e("orbit_globe");return}const{position:ie,up:ue,forward:ce}=ne,be=Q.clamp(Math.asin(Q.clamp(ce.dot(ue),-.92,.92)),-.95,.95);v.placeAtTransform(ie,ue,ce,"space"),v.stowWings(!0),z.userZoomAdjusted=!0,z.userLookAdjusted=!0,le({position:ie,up:ue,forward:ce},be,24,32,0)}else if(Y==="surface_mega_vista"){const ne=b.surfaceMegastructure;if(!ne||!g){s("当前星球无地表巨构，可先在列表中点击生成"),_e("surface_ground");return}const ie=g.position.clone(),ue=g.upNormal.clone().normalize(),ce=g.tangentQuat?g.tangentQuat.clone():new $e().setFromUnitVectors(new B(0,1,0),ue),be=new $e().setFromAxisAngle(new B(0,1,0),typeof ne.yaw=="number"?ne.yaw:0);ce.multiply(be);let fe,ye,pe,ke=85,Qe=36,Ke=29;if(ne.type==="liminal_pool_viaduct"){const je=new B(-230,88,610).applyQuaternion(ce),Ne=new B(10,115,-40).applyQuaternion(ce);fe=ie.clone().add(je),ye=fe.clone().normalize(),pe=ie.clone().add(Ne),ke=88,Qe=36,Ke=30}else if(ne.type==="ivory_catenary_spire"){const je=new B(-210,340,1680).applyQuaternion(ce),Ne=new B(0,640,0).applyQuaternion(ce),Ge=ie.clone().add(je),ot=m.getSurfaceInfoAtWorldPos(Ge);ye=ot.upNormal.clone().normalize(),ke=340,fe=ot.groundPoint.clone().addScaledVector(ye,ke),pe=ie.clone().add(Ne),Qe=34,Ke=34}else if(ne.type==="cliff_monolith_sanctuary"||ne.type==="petra_canyon_sanctuary"){const je=ne.type==="petra_canyon_sanctuary",Ne=new B(je?220:310,35,je?680:860).applyQuaternion(ce),Ge=new B(-10,je?115:155,-20).applyQuaternion(ce);fe=ie.clone().add(Ne);const ot=m.getSurfaceInfoAtWorldPos(fe);ye=ot.upNormal.clone().normalize();const Ct=ot.groundPoint.clone().addScaledVector(ye,65);fe.length()<Ct.length()&&fe.copy(Ct),pe=ie.clone().add(Ge),ke=Math.max(65,fe.length()-ot.groundRadius),Qe=36,Ke=29}else if(ne.type==="imperial_celestial_palace"){const je=new B(240,220,1080).applyQuaternion(ce),Ne=new B(0,165,-80).applyQuaternion(ce),Ge=ie.clone().add(je),ot=m.getSurfaceInfoAtWorldPos(Ge);ye=ot.upNormal.clone().normalize(),ke=220,fe=ot.groundPoint.clone().addScaledVector(ye,ke),pe=ie.clone().add(Ne),Qe=18,Ke=35}else if(ne.type==="indian_inverted_stepwell"){const je=new B(140,515,560).applyQuaternion(ce),Ne=new B(0,140,0).applyQuaternion(ce),Ge=ie.clone().add(je),ot=m.getSurfaceInfoAtWorldPos(Ge);ye=ot.upNormal.clone().normalize(),ke=515,fe=ot.groundPoint.clone().addScaledVector(ye,ke),pe=ie.clone().add(Ne),Qe=18,Ke=46}else if(ne.type==="yggdrasil_world_tree"||ne.type==="fusang_ten_suns_tree"||ne.type==="jianmu_sky_pillar"){const je=G.clone().addScaledVector(ue,-G.dot(ue));je.lengthSq()<1e-4&&je.set(0,0,1).addScaledVector(ue,-ue.z),je.normalize().applyAxisAngle(ue,.72).normalize();const Ne=ne.type==="jianmu_sky_pillar",Ge=Ne?3550:3050,ot=ie.clone().addScaledVector(je,Ge),Ct=m.getSurfaceInfoAtWorldPos(ot);ye=Ct.upNormal.clone().normalize(),ke=440,fe=Ct.groundPoint.clone().addScaledVector(ye,ke),pe=ie.clone().addScaledVector(ue,Ne?1380:1120),Qe=24,Ke=48}else if(ne.type==="blame_abyssal_wall"){const Ne=new B(-.04,.996,.08).normalize().clone().multiplyScalar(j),Ge=Ne.clone().sub(ie);Ge.addScaledVector(ue,-Ge.dot(ue)),Ge.lengthSq()<1e-4&&Ge.set(0,0,1),Ge.normalize();const ot=new B().crossVectors(ue,Ge).normalize(),Ct=Ne.clone().addScaledVector(Ge,1080).addScaledVector(ot,340),no=m.getSurfaceInfoAtWorldPos(Ct);ye=no.upNormal.clone().normalize(),ke=560,fe=no.groundPoint.clone().addScaledVector(ye,ke),pe=Ne.clone().lerp(ie,.52).addScaledVector(ue,95),Qe=38,Ke=32}else if(ne.type==="ancient_stargate_ruin"){const Ne=new B(0,0,1).applyQuaternion(ce).dot(G)>=0?1:-1,Ge=new B(240*Ne,205,1320*Ne).applyQuaternion(ce),ot=new B(0,215,0).applyQuaternion(ce),Ct=ie.clone().add(Ge),no=m.getSurfaceInfoAtWorldPos(Ct);ye=no.upNormal.clone().normalize(),ke=205,fe=no.groundPoint.clone().addScaledVector(ye,ke),pe=ie.clone().add(ot),Qe=30,Ke=30}else{const je=G.clone().addScaledVector(ue,-G.dot(ue));je.lengthSq()<1e-4&&je.set(0,0,1).addScaledVector(ue,-ue.z),je.normalize(),je.applyAxisAngle(ue,1.18).normalize();const Ne=Math.max(1520,(ne.padRadius||460)*3.1),Ge=ie.clone().addScaledVector(ue,240);let ot=null,Ct=null,no=-1e9;const ps=[1.18,.52,-.45,2.05];for(const fs of ps){const qs=je.clone().applyAxisAngle(ue,fs-1.18).normalize(),js=ie.clone().addScaledVector(qs,Ne),Xs=m.getSurfaceInfoAtWorldPos(js),Va=Xs.upNormal.clone().normalize(),Jn=Xs.groundPoint.clone().addScaledVector(Va,310);let vs=1e9;for(let Qs=1;Qs<=4;Qs++){const Xr=Qs/5,ei=Jn.clone().lerp(Ge,Xr),Qr=m.getSurfaceInfoAtWorldPos(ei),ti=ei.length()-Qr.groundRadius;ti<vs&&(vs=ti)}vs>no&&(no=vs,ot=Jn,Ct=Va)}ye=Ct,ke=310,fe=ot,pe=Ge,Qe=28,Ke=30}const jt=pe.sub(fe).normalize(),rt=Q.clamp(Math.asin(Q.clamp(jt.dot(ye),-.85,.85)),-.65,.65);v.placeAtTransform(fe,ye,jt,"surf"),v._lastAltitude=ke,v.stowWings(!0),z.userZoomAdjusted=!0,z.userLookAdjusted=!0,le({position:fe,up:ye,forward:jt},rt,Qe,Ke),m._updateStreamedProps(fe,!0)}else if(Y==="surface_mega_closeup"){const ne=b.surfaceMegastructure;if(!ne||!g){s("当前星球无地表巨构，可先在列表中点击生成"),_e("surface_ground");return}const ie=g.position.clone(),ue=g.upNormal.clone().normalize(),ce=g.tangentQuat?g.tangentQuat.clone():new $e().setFromUnitVectors(new B(0,1,0),ue),be=new $e().setFromAxisAngle(new B(0,1,0),typeof ne.yaw=="number"?ne.yaw:0);ce.multiply(be);let fe,ye;const pe=ne.type;pe==="liminal_pool_viaduct"?(fe=new B(-155,18,228),ye=new B(-25,42,-30)):pe==="imperial_celestial_palace"?(fe=new B(28,28,485),ye=new B(0,92,-20)):pe==="cliff_monolith_sanctuary"||pe==="petra_canyon_sanctuary"?(fe=new B(55,18,125),ye=new B(0,58,-45)):pe==="indian_inverted_stepwell"?(fe=new B(0,312,265),ye=new B(0,140,0)):pe==="cosmic_leviathan_fall"?(fe=new B(72,16,165),ye=new B(0,52,-20)):pe==="blame_abyssal_wall"?(fe=new B(24,18,220),ye=new B(0,120,-40)):pe==="yggdrasil_world_tree"||pe==="fusang_ten_suns_tree"||pe==="jianmu_sky_pillar"||pe==="dark_bramble_canopy"?(fe=new B(48,20,245),ye=new B(0,95,0)):(fe=new B(42,20,275),ye=new B(0,82,0));const ke=ie.clone().add(fe.clone().applyQuaternion(ce)),Qe=m.getSurfaceInfoAtWorldPos(ke),Ke=Qe.upNormal.clone().normalize(),jt=Math.max(ke.length(),Qe.groundRadius+10),rt=ke.clone().normalize().multiplyScalar(jt);Qe.isRingworld&&rt.copy(Qe.groundPoint).addScaledVector(Ke,Math.max(12,fe.y));const Ne=ie.clone().add(ye.applyQuaternion(ce)).sub(rt).normalize(),Ge=Q.clamp(Math.asin(Q.clamp(Ne.dot(Ke),-.85,.85)),-.75,.65),ot=Math.max(10,ae(rt,rt.length()).altitude);v.placeAtTransform(rt,Ke,Ne,"surf"),v._lastAltitude=ot,v.stowWings(!0),z.userZoomAdjusted=!0,z.userLookAdjusted=!0,le({position:rt,up:Ke,forward:Ne},Ge,8.5,50),m._updateStreamedProps(rt,!0)}else if(Y==="exotic_star_vista"){const ne=G.clone().normalize(),ie=Math.abs(ne.y)<.85?new B(0,1,0):new B(0,0,1),ue=new B().crossVectors(ie,ne).normalize(),ce=ie.clone().multiplyScalar(.92).addScaledVector(ne,-.3).addScaledVector(ue,.24).normalize(),be=re?new B(0,j*.35,j*.45):ce.clone().multiplyScalar(j*1.42),fe=re?new B(0,1,0):be.clone().normalize(),ye=be.clone().negate().normalize(),pe=ne.clone().multiplyScalar(.96).addScaledVector(ye,.14).normalize(),ke=Q.clamp(Math.asin(Q.clamp(pe.dot(fe),-.92,.92)),-.95,.95);v.placeAtTransform(be,fe,pe,"space"),v.stowWings(!0),z.userZoomAdjusted=!0,z.userLookAdjusted=!0,le({position:be,up:fe,forward:pe},ke,28,52,0)}else if(Y==="surface_ground"){const ne=f.getOverheadRingWorldPoint(G);if(ne&&!re){const ie=ne.clone().normalize(),ue=new B(0,1,0).addScaledVector(ie,-ie.y);ue.lengthSq()<1e-4&&ue.set(1,0,0),ue.normalize();let ce=null,be=null,fe=54,ye=-1e9;for(const rt of[0,.45,-.45,.95,-.95,1.45]){const je=ue.clone().applyAxisAngle(ie,rt).normalize(),Ne=ie.clone().multiplyScalar(.92).addScaledVector(je,.39).normalize(),Ge=m.getSurfaceInfoAtWorldPos(Ne.multiplyScalar(j)),ot=Ge.upNormal.clone().normalize(),Ct=ne.clone().sub(Ge.groundPoint);if(Ct.addScaledVector(ot,-Ct.dot(ot)),Ct.lengthSq()<1e-4)continue;Ct.normalize();let no=0;for(const qs of[80,180,320,480]){const js=Ge.groundPoint.clone().addScaledVector(Ct,qs),Va=m.getSurfaceInfoAtWorldPos(js).groundRadius-Ge.groundRadius;Va>no&&(no=Va)}const ps=Math.max(54,Math.min(220,no+42)),fs=Ge.groundRadius-no*1.4;fs>ye&&(ye=fs,be=ot,fe=ps,ce=Ge.groundPoint.clone().addScaledVector(ot,ps))}const pe=be||new B(0,1,0),ke=fe,Qe=ce||ie.clone().multiplyScalar(j+60),Ke=ne.clone().sub(Qe).normalize(),jt=Q.clamp(Math.asin(Q.clamp(Ke.dot(pe),-.75,.72)),.18,.62);v.placeAtTransform(Qe,pe,Ke,"surf"),v._lastAltitude=ke,v.toggleWings(!1,!0),z.userZoomAdjusted=!1,z.userLookAdjusted=!0,le({position:Qe,up:pe,forward:Ke},jt,7.8,66,0),m._updateStreamedProps(Qe,!0)}else{window.__COSMOS_DEBUG__.teleportToGroundVista(42,"surf");return}}h.update(de,G,1,n.position),f.update(de,G,null,d.getHazeMultiplier(),n.position),m.update(.016,n.position,G,de,n),v.updateSeamlessMovement(.016,et,{keys:{}},n,ae,!1),Le(!0)}function Pe(Y,j={},K=null){var Ke;const re=String(Y||(b==null?void 0:b.seed)||"YG-4092").trim()||"YG-4092",de=!b||re.toUpperCase()!==b.seed.toUpperCase(),ge=!!(b!=null&&b.isRingworld),ne=v.group.position.clone(),ie=ae(ne,ne.length()),ue=Math.max(0,ie.altitude),ce=ne.lengthSq()>1?ne.clone().normalize():new B(0,1,0),be=Number((Ke=b==null?void 0:b.atmosphere)==null?void 0:Ke.height)||1400,fe=ue>be*1.15;let ye=P.activeBody;(de||!ye)&&(ye=P.warpToSeed(re));const pe={role:(ye==null?void 0:ye.role)||"primary",sectorArchetype:(ye==null?void 0:ye.sectorArchetype)||"solitary"};j.biomeOverride&&j.biomeOverride!=="auto"&&(pe.biomeOverride=j.biomeOverride),Number.isFinite(j.radiusOverride)&&j.radiusOverride>=1600&&(pe.radiusOverride=j.radiusOverride),j.hydrologyOverride&&j.hydrologyOverride!=="auto"&&(pe.hydrologyOverride=j.hydrologyOverride),j.mountainStyleOverride&&j.mountainStyleOverride!=="auto"&&(pe.mountainStyleOverride=j.mountainStyleOverride),j.ringMode==="ring"?(pe.forceRing=!0,pe.forceNoRing=!1):j.ringMode==="no_ring"&&(pe.forceNoRing=!0,pe.forceRing=!1),Number.isFinite(j.cloudCoverageOverride)&&(pe.cloudCoverageOverride=j.cloudCoverageOverride),j.skyMegaTypeOverride&&j.skyMegaTypeOverride!=="auto"&&(pe.skyMegaTypeOverride=j.skyMegaTypeOverride),j.skyEraOverride&&j.skyEraOverride!=="auto"&&(pe.skyEraOverride=j.skyEraOverride),j.skyEthosOverride&&j.skyEthosOverride!=="auto"&&(pe.skyEthosOverride=j.skyEthosOverride),j.skyComplexityOverride&&j.skyComplexityOverride!=="auto"&&(pe.skyComplexityOverride=j.skyComplexityOverride),j.skyCurvatureOverride&&j.skyCurvatureOverride!=="auto"&&(pe.skyCurvatureOverride=j.skyCurvatureOverride),j.skyRepetitionOverride&&j.skyRepetitionOverride!=="auto"&&(pe.skyRepetitionOverride=j.skyRepetitionOverride),j.skyVariantSalt&&(pe.skyVariantSalt=j.skyVariantSalt),j.surfaceMegaTypeOverride&&j.surfaceMegaTypeOverride!=="auto"&&(pe.surfaceMegaTypeOverride=j.surfaceMegaTypeOverride),j.surfEraOverride&&j.surfEraOverride!=="auto"&&(pe.surfEraOverride=j.surfEraOverride),j.surfEthosOverride&&j.surfEthosOverride!=="auto"&&(pe.surfEthosOverride=j.surfEthosOverride),j.surfComplexityOverride&&j.surfComplexityOverride!=="auto"&&(pe.surfComplexityOverride=j.surfComplexityOverride),j.surfCurvatureOverride&&j.surfCurvatureOverride!=="auto"&&(pe.surfCurvatureOverride=j.surfCurvatureOverride),j.surfRepetitionOverride&&j.surfRepetitionOverride!=="auto"&&(pe.surfRepetitionOverride=j.surfRepetitionOverride),j.surfVariantSalt&&(pe.surfVariantSalt=j.surfVariantSalt),j.exoticStarOverride&&j.exoticStarOverride!=="auto"&&(pe.exoticStarOverride=j.exoticStarOverride),j.exoticWorldOverride&&j.exoticWorldOverride!=="auto"&&(pe.exoticWorldOverride=j.exoticWorldOverride);const ke=zn(re,{lat:0,lon:0},pe);ye&&(ye.spec=ke),w=null,S=null;const Qe=K===null&&(de||ge!==!!ke.isRingworld);if(he(ke,!Qe),K)_e(K);else if(!Qe&&!ke.isRingworld&&(!fe||ke.planetRadius>ne.length()*.75)){const jt=ce.clone().multiplyScalar(ke.planetRadius),rt=m.getSurfaceInfoAtWorldPos(jt),je=Math.max(8,Math.min(ue,ke.planetRadius*1.4)),Ne=rt.groundPoint.clone().addScaledVector(rt.upNormal,je),Ge=Ne.clone().sub(v.group.position);v.group.position.copy(Ne),n.position.add(Ge),z.smoothTarget.add(Ge),z.lookTarget.add(Ge),m.update(.016,n.position,G,d.getShaderTimeSec(),n),m._updateStreamedProps(Ne,!0)}M==null||M.refreshMeta(),A==null||A.refresh()}function Ae(Y){var K,re,de;if(!Y)return{hasMega:!1,text:"未探测到巨构信号"};const j=[];if(Y.isRingworld?j.push("环形世界"):Y.worldType==="blame_megacity_crust"&&j.push("硅基巨构表壳"),(K=Y.skyMegastructure)!=null&&K.type){const ge=is[Y.skyMegastructure.type]||Y.skyMegastructure.nameZh||Y.skyMegastructure.type;j.push(`轨道：${ge}`)}if((re=Y.secondarySkyMegastructure)!=null&&re.type){const ge=is[Y.secondarySkyMegastructure.type]||Y.secondarySkyMegastructure.nameZh||Y.secondarySkyMegastructure.type;j.push(`伴随轨道：${ge}`)}if((de=Y.surfaceMegastructure)!=null&&de.type){const ge=Un[Y.surfaceMegastructure.type]||Y.surfaceMegastructure.nameZh||Y.surfaceMegastructure.type;j.push(`地表：${ge}`)}return{hasMega:j.length>0,text:j.length>0?j.join(" · "):"未探测到巨构信号（自然行星）"}}function Xe(Y,j,K,re=null,de=!1){if(!Y||!V.orbitReticle)return!1;const ge=D.has(Y.seed);D.add(Y.seed);const ne=Ae(Y),ie=Q.clamp(j,36,Math.max(40,window.innerWidth-260)),ue=Q.clamp(K,36,Math.max(40,window.innerHeight-110));if(V.orbitReticle.classList.remove("hidden"),V.orbitReticle.style.left=`${ie}px`,V.orbitReticle.style.top=`${ue}px`,V.reticleTitle&&(V.reticleTitle.textContent=`锁定行星 · ${Y.nameZh}`),V.reticleMeta){const ce=((Y.planetRadius||4200)/1e3).toFixed(2),be=re!==null?`${(re/1e3).toFixed(1)} km`:"当前环绕";V.reticleMeta.textContent=`${be} · R=${ce}km · ${Y.biomeNameZh||Y.biome}`}return V.reticleMega&&(V.reticleMega.textContent=`巨构类型：${ne.text}`,V.reticleMega.classList.toggle("has-mega",ne.hasMega)),V.contextSubhint&&(V.contextSubhint.textContent=de?`已锁定「${Y.nameZh}」· 巨构类型：${ne.text} · 点击或按 [E] 俯冲降落`:`已锁定「${Y.nameZh}」· 巨构类型：${ne.text} · 点击或按 [E] 飞往降落`),de&&!ge&&Oe(),!0}function Oe(){if(!b)return;V.planetName&&(V.planetName.textContent=b.nameZh),V.planetCode&&(V.planetCode.textContent=b.codeEn),V.seedText&&(V.seedText.textContent=b.seed);const Y=((b.planetRadius||4200)/1e3).toFixed(2),j=b.biomeNameZh||b.biome,K=v.getFlightTelemetry(),re=Number(K.atmoLimit)||1450;Number(K.altitudeM)<=re*.75&&D.add(b.seed);const ge=D.has(b.seed)||T,ne=[`半径 ${Y}km · ${j}`];if(ge){const ie=Ae(b);ne.push(`巨构类型：${ie.text}`)}else ne.push("瞄准或悬停行星以锁定探测巨构类型");V.megaDesc&&(V.megaDesc.textContent=ne.join(" · ")),V.teleBiome&&(V.teleBiome.textContent=j)}let qe=0;function Le(Y=!1){var ue,ce;const j=performance.now();if(!Y&&j-qe<60)return;qe=j;const K=v.getFlightTelemetry(),re=Math.max(0,Number(K.speedMs)||0),de=Number(K.altitudeM)||0,ge=Number(K.atmoLimit)||1450,ne=Number(K.pulseMinAlt)||1150,ie=Math.max(6e3,((b==null?void 0:b.planetRadius)||4200)*2.2);if(V.teleSpeed&&(re>=1e3?V.teleSpeed.innerHTML=`${(re/1e3).toFixed(2)} <small>km/s</small>`:V.teleSpeed.innerHTML=`${Math.round(re)} <small>m/s</small>`),V.teleAltitude&&(de>ie?(V.teleAltitude.textContent="OPEN SPACE",V.teleAltitude.classList.add("open-space")):(V.teleAltitude.classList.remove("open-space"),de>=1e3?V.teleAltitude.innerHTML=`${(de/1e3).toFixed(2)} <small>km</small>`:V.teleAltitude.innerHTML=`${Math.max(0,Math.round(de))} <small>m</small>`)),V.pillPulse&&(V.pillPulse.classList.toggle("pulse-active",!!K.pulseActive),V.pillPulse.classList.toggle("ready",!K.pulseActive&&de>ne)),V.pillBoost&&V.pillBoost.classList.toggle("boost-active",!!(K.boostActive||K.reEntryIntensity>.1)),V.pillSurf){const be=K.mode==="surf"||K.mode==="space"||K.mode==="orbit";V.pillSurf.classList.toggle("active",be)}if(V.modeBadge){let be=K.mode;E.active?be="warp":K.pulseActive?be="pulse":K.mode==="space"&&de>ge&&de<ie&&(be="orbit"),V.modeBadge.textContent=wh[be]||be}E.active?(V.btnContextPrimary&&(V.btnContextPrimary.textContent="超空间光翼跃迁中..."),V.contextSubhint&&(V.contextSubhint.textContent="正在穿越星际折叠通道"),(ue=V.orbitReticle)==null||ue.classList.add("hidden")):de>ge*.75?(V.btnContextPrimary&&(V.btnContextPrimary.textContent=S?`[E] 脉冲飞往「${S.spec.nameZh}」`:"[E] 俯冲降落星球"),V.contextSubhint&&!w&&!S&&(V.contextSubhint.textContent="俯冲降落当前星球，或瞄准远方星体点击 / 按 [J] 脉冲飞往其他星球")):(V.btnContextPrimary&&(V.btnContextPrimary.textContent="[O] 升空返回轨道"),V.contextSubhint&&(V.contextSubhint.textContent=K.mode==="walk"?"地表漫步中 · [F] 御剑飞行 · [Shift] 冲刺 · [I] 剑匣 · [G] 光翼":"大气内御剑飞行 · [Shift] 音障再入加力 · [F] 收板踏勘 · [O] 升空"),(ce=V.orbitReticle)==null||ce.classList.add("hidden"))}function Je(Y=null){var de,ge;if(E.active||ve.isActive())return;let j=Y,K=null;if(!j){const ne=!!(b!=null&&b.isRingworld||(de=m.evaluator)!=null&&de.isRingworld),ie=(b==null?void 0:b.planetRadius)||2e4,ue=ne?new B(0,0,18):new B(0,ie,18),ce=m.getSurfaceInfoAtWorldPos(ue);j=ce.groundPoint.clone().addScaledVector(ce.upNormal,35),K=new B(0,0,-1)}w=null,b!=null&&b.seed&&(D.add(b.seed),Oe()),(ge=V.orbitReticle)==null||ge.classList.add("hidden"),v.engageAutoDive(j,K);const re=Ae(b);s(Y?`锁定着陆区 · ${re.text}`:`锁定北极景观谷地 · ${re.text}`)}function ct(){E.active||ve.isActive()||(v.engageOrbitalClimb(),s(`正加速突破大气层返回「${(b==null?void 0:b.nameZh)||"星海"}」低轨`))}function at(Y){var K;if(E.active)return;const j=String(Y||"").trim()||ta();w=null,(K=V.orbitReticle)==null||K.classList.add("hidden"),x&&De(),ve.isAlbumOpen()&&ve.closeAlbum(),ve.isActive()&&ve.exit(),E.active=!0,E.elapsed=0,E.swapped=!1,E.nextSeed=j,E.effect=0,v.setMode("warp"),v.toggleWings(!0),Le(!0),s(`展开光翼 · 超空间跃迁至 ${j}`)}function mt(){var Y;ve.isActive()&&ve.exit(),ve.isAlbumOpen()&&ve.closeAlbum(),x=!0,(Y=V.starMapModal)==null||Y.classList.remove("hidden"),V.inputSeed&&b&&(V.inputSeed.value=b.seed),k==null||k.setCurrentSeed((b==null?void 0:b.seed)||C,!1),k==null||k.open()}function De(){var Y;x=!1,(Y=V.starMapModal)==null||Y.classList.add("hidden"),k==null||k.close()}function pt(){var Y,j,K,re;V.starMapCanvas&&(k=new xh({canvas:V.starMapCanvas,coordsEl:V.starMapCoords,inspectorEl:V.starMapInspector,inspBadgeEl:V.starMapInspBadge,inspStatusEl:V.starMapInspStatus,inspNameEl:V.starMapInspName,inspMetaEl:V.starMapInspMeta,inspJumpBtn:V.starMapInspJump,onWarpToSeed:de=>at(de)}),(Y=V.btnStarMapHome)==null||Y.addEventListener("click",()=>k==null?void 0:k.centerOnCurrent()),(j=V.btnStarMapRandom)==null||j.addEventListener("click",()=>k==null?void 0:k.focusRandomNearbyStar()),(K=V.btnStarMapZoomIn)==null||K.addEventListener("click",()=>k==null?void 0:k.zoomBy(1.28)),(re=V.btnStarMapZoomOut)==null||re.addEventListener("click",()=>k==null?void 0:k.zoomBy(1/1.28)))}const ve=new hh({renderer:a,atmospherePipeline:c,scene:i,camera:n,worldClock:d,yijian:v,getCurrentPlanetSpec:()=>b,getCurrentMode:()=>{var Y;return E.active?"warp":((Y=v.avatarState)==null?void 0:Y.mode)||"space"},getShaderTimeSec:()=>d.getShaderTimeSec(),onRequestWarpSeed:Y=>at(Y),showToast:s}),Ze=new _h({renderer:a,camera:n,atmospherePipeline:c,csmRig:l,skyMegaRig:f,urlParams:y,onBeforeOpenDrawer:()=>{x&&De(),ve.isActive()&&ve.exit(),ve.isAlbumOpen()&&ve.closeAlbum()},showToast:s});M=new ph({getCurrentSpec:()=>b,presets:Bl,getAlbumCount:()=>(ve==null?void 0:ve.albumCount)||0,onStartExplore:()=>{var Y;(Y=V.root)==null||Y.classList.remove("title-open"),we()},onResumeExplore:()=>{var Y;(Y=V.root)==null||Y.classList.remove("title-open")},onRandomStart:()=>{var j;(j=V.root)==null||j.classList.remove("title-open");const Y=ta();Ce(Y),s(`已跃迁至全新星域：${(b==null?void 0:b.nameZh)||Y}`)},onSelectPresetSeed:Y=>{var j;(j=V.root)==null||j.classList.remove("title-open"),Ce(Y),s(`已抵达星系：${(b==null?void 0:b.nameZh)||Y}`)},onOpenStarMap:()=>{var Y;(Y=V.root)==null||Y.classList.remove("title-open"),mt()},onOpenAlbum:()=>{var Y;(Y=V.root)==null||Y.classList.remove("title-open"),ve.toggleAlbum()},onOpenSettings:()=>{var Y;(Y=V.root)==null||Y.classList.remove("title-open"),Ze.openDrawer()},onOpenChange:Y=>{var j,K;(j=V.root)==null||j.classList.toggle("title-open",Y),Y&&(w=null,S=null,(K=V.orbitReticle)==null||K.classList.add("hidden"))}}),T&&(A=new vh({getCurrentSpec:()=>b,getUniverseSummary:()=>P.getDebugBodiesSummary(),onRebuildPcg:(Y,j,K)=>{Pe(Y,j,K)},onFrameViewpoint:Y=>{_e(Y)},onFlyNeighbor:()=>{var j;const Y=(j=window.__COSMOS_DEBUG__)==null?void 0:j.flyToNeighborBody(0,!0);Y!=null&&Y.handedOff?(A==null||A.refresh(),s(`已抵达邻星「${Y.activeName}」(${(Y.planetRadius/1e3).toFixed(2)} km)`)):s("当前星区附近暂无邻星可跃迁")},onExitToTitle:()=>{M==null||M.open({canDismiss:!0})},onStateChange:({active:Y,drawerOpen:j})=>{var K,re;(K=V.root)==null||K.classList.toggle("pcg-debug-active",Y),(re=V.root)==null||re.classList.toggle("pcg-drawer-open",Y&&j)}}));try{o&&(o.textContent="正在校准星海航道与光翼系统..."),await v.init(),pt(),o&&(o.textContent=`正在构建 3D 球面星域「${C}」...`),Ce(C)}catch(Y){console.error("Cosmos initialization error:",Y),s("星海初始化部分资源异常，已进入安全模式")}finally{t&&(t.classList.add("fade-out"),setTimeout(()=>t.classList.add("hidden"),600))}(Ye=V.btnOpenTitle)==null||Ye.addEventListener("click",()=>{V.btnOpenTitle.blur(),x&&De(),ve.isActive()&&ve.exit(),ve.isAlbumOpen()&&ve.closeAlbum(),Ze.closeDrawer(),A!=null&&A.isSessionActive()&&A.exitSession(),M==null||M.open({canDismiss:!0})}),(Gt=V.btnCopySeed)==null||Gt.addEventListener("click",async()=>{if(b)try{await navigator.clipboard.writeText(b.seed),s(`已复制星球种子：${b.seed}`)}catch{s(`当前种子：${b.seed}`)}}),(So=V.btnContextPrimary)==null||So.addEventListener("click",()=>{const Y=v.getFlightTelemetry(),j=Number(Y.atmoLimit)||1450;if(S&&Y.altitudeM>j*.75){const K=S,re=Ae(K.spec),de=Math.round(K.spec.planetRadius*1.65);v.engageInterplanetaryCruise(K.scenePos,de),s(`展开光翼 · 脉冲飞往「${K.spec.nameZh}」（巨构类型：${re.text}）`)}else Y.altitudeM>j*.75?Je(null):ct()}),(Te=V.pillPulse)==null||Te.addEventListener("click",()=>{if(ve.isActive()||E.active)return;const Y=v.togglePulseDrive(),j=v.getFlightTelemetry(),K=Math.round(Number(j.pulseMinAlt)||1150);!Y&&j.altitudeM<=K?s(`需升空至 ${K.toLocaleString()}m 以上太空才可开启脉冲巡航 [J]`):s(Y?"曲速气泡开启 · 极速 110 km/s · 可飞往任意远方星体":"已退出曲速跃行")}),(Ie=V.pillSurf)==null||Ie.addEventListener("click",()=>{ve.isActive()||E.active||(v.toggleSurfMode(),Le(!0))}),(tt=V.btnStarMap)==null||tt.addEventListener("click",()=>{x?De():mt()}),(Wt=V.btnCloseStarMap)==null||Wt.addEventListener("click",()=>De()),(Co=V.starMapModal)==null||Co.addEventListener("click",Y=>{Y.target===V.starMapModal&&De()}),(go=V.btnWarpSeed)==null||go.addEventListener("click",()=>{var Y;at((Y=V.inputSeed)==null?void 0:Y.value)}),(jo=V.inputSeed)==null||jo.addEventListener("keydown",Y=>{Y.key==="Enter"&&(Y.preventDefault(),at(V.inputSeed.value))}),(hs=V.btnRandomWarp)==null||hs.addEventListener("click",()=>{at(ta())}),(ms=V.btnPhoto)==null||ms.addEventListener("click",()=>{x&&De(),ve.isAlbumOpen()&&ve.closeAlbum(),Ze.closeDrawer(),ve.toggle()}),(Ha=V.btnAlbum)==null||Ha.addEventListener("click",()=>{x&&De(),ve.toggleAlbum()});function Jt(Y){var K,re,de;const j=typeof Y=="boolean"?Y:!((K=V.root)!=null&&K.classList.contains("ui-hidden"));return(re=V.root)==null||re.classList.toggle("ui-hidden",j),V.btnHideUi&&(V.btnHideUi.style.opacity=j?"0":"",V.btnHideUi.style.pointerEvents=j?"none":""),(de=A==null?void 0:A.setUiHidden)==null||de.call(A,j),j}(Wo=V.btnHideUi)==null||Wo.addEventListener("click",()=>{Jt()});const St=a.domElement;St.addEventListener("contextmenu",Y=>Y.preventDefault()),St.addEventListener("pointerdown",Y=>{Y.button===0?R.draggingLeft=!0:Y.button===2&&(R.draggingRight=!0),R.pointerDownX=Y.clientX,R.pointerDownY=Y.clientY,R.pointerMovedSq=0,R.lastPointerX=Y.clientX,R.lastPointerY=Y.clientY}),window.addEventListener("pointerup",Y=>{var K;const j=Y.button===0&&R.draggingLeft&&R.pointerMovedSq<25;if(Y.button===0?R.draggingLeft=!1:Y.button===2&&(R.draggingRight=!1),j&&Y.target===St&&!(M!=null&&M.isOpen())&&!E.active&&!ve.isActive()&&!x&&!ve.isAlbumOpen()){const re=v.getFlightTelemetry(),de=Number(re.atmoLimit)||1450;if(re.altitudeM>de*.65){const ge=St.getBoundingClientRect();if(ge.width>0&&ge.height>0){const ne=new Rt((Y.clientX-ge.left)/ge.width*2-1,-((Y.clientY-ge.top)/ge.height)*2+1);L.setFromCamera(ne,n);const ie=m.raycastPlanet(L);if(ie)Je(ie.point);else{const ue=P.raycastDistantBodies(L);if(ue){const ce=ue.body,be=Ae(ce.spec);D.add(ce.spec.seed);const fe=Math.round(ce.spec.planetRadius*1.65);v.engageInterplanetaryCruise(ce.scenePos,fe),S=null,(K=V.orbitReticle)==null||K.classList.add("hidden"),s(`锁定「${ce.spec.nameZh}」(${be.text}) · 脉冲飞往 ${(ue.distanceM/1e3).toFixed(1)} km`)}}}}}}),window.addEventListener("pointermove",Y=>{var ie,ue;const j=Y.clientX-R.lastPointerX,K=Y.clientY-R.lastPointerY;if(R.lastPointerX=Y.clientX,R.lastPointerY=Y.clientY,R.draggingLeft){R.lookDx+=j,R.lookDy+=K;const ce=Y.clientX-R.pointerDownX,be=Y.clientY-R.pointerDownY;R.pointerMovedSq=Math.max(R.pointerMovedSq,ce*ce+be*be)}R.draggingRight&&(R.panDx+=j,R.panDy+=K);const re=St.getBoundingClientRect(),de=Y.clientX>=re.left&&Y.clientX<=re.right&&Y.clientY>=re.top&&Y.clientY<=re.bottom;R.pointerOnCanvas=de,de&&re.width>0&&re.height>0&&R.pointerNdc.set((Y.clientX-re.left)/re.width*2-1,-((Y.clientY-re.top)/re.height)*2+1);const ge=v.getFlightTelemetry(),ne=Number(ge.atmoLimit)||1450;if(ge.altitudeM>ne*.65&&de&&!(M!=null&&M.isOpen())&&!E.active&&!ve.isActive()&&!x&&!ve.isAlbumOpen()){L.setFromCamera(R.pointerNdc,n);const ce=m.raycastPlanet(L);if(ce&&V.orbitReticle)w=ce.point,S=null,Xe(b,Y.clientX,Y.clientY,ce.distance??null,!0);else{const be=P.raycastDistantBodies(L);be&&V.orbitReticle?(w=null,S=be.body,Xe(be.body.spec,Y.clientX,Y.clientY,be.distanceM,!1)):(w=null,S=null,(ie=V.orbitReticle)==null||ie.classList.add("hidden"))}}else w=null,S=null,(ue=V.orbitReticle)==null||ue.classList.add("hidden")}),St.addEventListener("wheel",Y=>{Y.preventDefault(),R.wheelDelta+=Y.deltaY},{passive:!1}),window.addEventListener("keydown",Y=>{var re,de,ge,ne;if(Y.isComposing||Y.keyCode===229)return;const j=(re=document.activeElement)==null?void 0:re.tagName,K=j==="INPUT"||j==="TEXTAREA"||j==="SELECT";if(Y.code==="F2"&&!K&&T){Y.preventDefault(),M!=null&&M.isOpen()?(M.close(),A==null||A.enterSession({openDrawer:!0})):(ve.isActive()&&ve.exit(),x&&De(),A==null||A.toggleDrawer());return}if(!(M!=null&&M.isOpen())){if(Y.code==="Escape"){if(Ze.isDrawerOpen()){Ze.closeDrawer();return}if(ve.isActive()){ve.exit();return}if(x){De();return}if(ve.isAlbumOpen()){ve.closeAlbum();return}if(!K&&!(A!=null&&A.isSessionActive())){M==null||M.open({canDismiss:!0});return}}if(!K&&(R.keys[Y.code]=!0,!Y.repeat))switch(Y.code){case"KeyP":x&&De(),ve.isAlbumOpen()&&ve.closeAlbum(),Ze.closeDrawer(),ve.toggle();break;case"KeyV":x&&De(),ve.isAlbumOpen()&&ve.closeAlbum(),Ze.toggleDrawer();break;case"KeyH":Jt();break;case"KeyM":ve.isActive()||(x?De():mt());break;case"KeyB":x&&De(),ve.toggleAlbum();break;case"KeyT":at(ta());break;case"KeyI":v.toggleSwordSheathe(),(de=ve._syncHeroToggles)==null||de.call(ve);break;case"KeyG":v.toggleWings(),(ge=ve._syncHeroToggles)==null||ge.call(ve);break;case"KeyF":!ve.isActive()&&!E.active&&(v.toggleSurfMode(),Le(!0));break;case"KeyJ":if(!ve.isActive()&&!E.active){const ie=v.togglePulseDrive(),ue=v.getFlightTelemetry(),ce=Math.round(Number(ue.pulseMinAlt)||1150);!ie&&ue.altitudeM<=ce?s(`需升空至 ${ce.toLocaleString()}m 以上太空才可开启脉冲巡航 [J]`):s(ie?"曲速气泡开启 · 极速 110 km/s · 可飞往任意远方星体":"已退出曲速跃行"),Le(!0)}break;case"KeyE":if(!ve.isActive()&&!x&&!E.active){const ie=v.getFlightTelemetry();if(S&&ie.altitudeM>(Number(ie.atmoLimit)||1450)*.65){const ue=S,ce=Math.round(ue.spec.planetRadius*1.65);v.engageInterplanetaryCruise(ue.scenePos,ce),S=null,(ne=V.orbitReticle)==null||ne.classList.add("hidden"),s(`展开光翼 · 脉冲飞往「${ue.spec.nameZh}」(${ue.spec.biomeNameZh})`)}else ie.altitudeM>200&&Je(w)}break;case"KeyO":!ve.isActive()&&!x&&!E.active&&ct();break;case"Space":ve.isActive()&&(Y.preventDefault(),ve.capturePhoto());break}}}),window.addEventListener("keyup",Y=>{R.keys[Y.code]=!1}),window.addEventListener("resize",()=>{Ze.applyResolution()}),window.__COSMOS_DEBUG__={getMode:()=>{var Y;return E.active?"warp":((Y=v.avatarState)==null?void 0:Y.mode)||"space"},getSeed:()=>(b==null?void 0:b.seed)||"",getSimTime:()=>d.getSimTime(),isPhotoMode:()=>ve.isActive(),isTitleOpen:()=>!!(M!=null&&M.isOpen()),isPcgDebugActive:()=>!!(A!=null&&A.isSessionActive()),openPcgDebug:()=>(M==null||M.close(),A==null||A.enterSession({openDrawer:!0}),!0),spawnSkyMega:(Y,j=!0)=>(A==null||A.spawnSkyMegastructure(Y,j),window.__COSMOS_DEBUG__.getPlanetSpecSummary()),spawnSurfaceMega:(Y,j=!0)=>(A==null||A.spawnSurfaceMegastructure(Y,j),window.__COSMOS_DEBUG__.getPlanetSpecSummary()),frameCameraViewpoint:Y=>(_e(Y),!0),frameSurfaceCloseup:()=>(_e("surface_mega_closeup"),!0),frameExoticStar:()=>(_e("exotic_star_vista"),!0),hideUi:Y=>Jt(Y),getAvatarState:()=>({...v.avatarState||{}}),getFlightTelemetry:()=>({...v.getFlightTelemetry()}),getPlanetSpecSummary:()=>b?{seed:b.seed,nameZh:b.nameZh,biome:b.biome,biomeNameZh:b.biomeNameZh,planetRadius:b.planetRadius,sizeClassZh:b.sizeClassZh,hasPlanetaryRing:!!b.hasPlanetaryRing,hasSkyMega:!!b.skyMegastructure,hasSecondarySkyMega:!!b.secondarySkyMegastructure,hasSurfaceMega:!!b.surfaceMegastructure,atmosphere:{...b.atmosphere},terrain:{...b.terrain}}:null,getUniverseBodies:()=>P.getDebugBodiesSummary(),warpToSeedImmediate:Y=>(Ce(Y),window.__COSMOS_DEBUG__.getPlanetSpecSummary()),flyToNeighborBody:(Y=0,j=!1)=>{const K=P.getNeighborBodiesSorted();if(!K||K.length===0)return null;const re=K[Math.max(0,Math.min(K.length-1,Y))],de=re.body,ge=Math.round(de.spec.planetRadius*1.65);if(j){const ne=de.scenePos.clone().normalize(),ie=de.scenePos.clone().addScaledVector(ne,-(de.spec.planetRadius*2.1));v.group.position.copy(ie);const ue=P.checkHandoff(v.group.position);ue&&(v.shiftCoordinateOrigin(ue.shift),n.position.sub(ue.shift),z.smoothTarget.sub(ue.shift),z.lookTarget.sub(ue.shift),he(ue.body.spec,!0));const ce=v.group.position.clone().normalize(),be=new B(0,0,-1).addScaledVector(ce,ce.z).normalize();return le({position:v.group.position.clone(),up:ce,forward:be},-.35,10.5,68),{handedOff:!!ue,activeSeed:b==null?void 0:b.seed,activeName:b==null?void 0:b.nameZh,planetRadius:b==null?void 0:b.planetRadius,biome:b==null?void 0:b.biome}}return v.engageInterplanetaryCruise(de.scenePos,ge),{targetSeed:de.seed,targetName:de.spec.nameZh,distanceM:Math.round(re.distanceM)}},sampleNearbyPropPositions:(Y=260)=>m.getDebugNearbyPropsSummary(v.group.position,Y),moveLaterallyOnSurface:(Y=350,j=0,K=45)=>{const re=v.group.position.clone(),de=m.getSurfaceInfoAtWorldPos(re),ge=de.upNormal.clone().normalize(),ne=Math.abs(ge.y)<.9?new B(0,1,0):new B(1,0,0),ie=new B().crossVectors(ne,ge).normalize(),ue=new B().crossVectors(ge,ie).normalize(),ce=de.groundPoint.clone().addScaledVector(ie,Y).addScaledVector(ue,j),be=m.getSurfaceInfoAtWorldPos(ce),fe=be.upNormal.clone().normalize(),ye=be.groundPoint.clone().addScaledVector(fe,K),pe=new B(0,0,-1).addScaledVector(fe,fe.z).normalize();v.placeAtTransform(ye,fe,pe,"surf"),le({position:ye,up:fe,forward:pe},-.08,8.5,65);const ke=d.getShaderTimeSec();return d.getSunDirection(b,G),m.update(.016,n.position,G,ke,n),m._updateStreamedProps(ye,!0),{position:[ye.x,ye.y,ye.z],altitudeM:K}},getSunDirection:()=>{const Y=new B;return d.getSunDirection(b,Y),[Y.x,Y.y,Y.z]},teleportToGroundVista:(Y=75,j="surf")=>{var Ke,jt,rt,je;const K=Math.max(0,Number(Y)||0),re=Number((Ke=b==null?void 0:b.atmosphere)==null?void 0:Ke.height)||1450,de=j==="walk"?"walk":K>=re?"space":"surf",ge=!!(b!=null&&b.isRingworld||(jt=m.evaluator)!=null&&jt.isRingworld),ne=(b==null?void 0:b.planetRadius)||4200,ie=ge?new B(0,0,16):new B(0,ne,16),ue=m.getSurfaceInfoAtWorldPos(ie),ce=ue.upNormal.clone().normalize(),be=ue.groundPoint.clone().addScaledVector(ce,K),fe=new B(0,0,-1);fe.addScaledVector(ce,-fe.dot(ce)).normalize(),v.placeAtTransform(be,ce,fe,de),v.isGrounded=de==="walk"&&K<=.1,v._lastAltitude=K,de!=="walk"&&K>=re*.65&&(v.toggleWings(!0,!0),v._wingDeployAnim=1);const ye=de==="walk"?6.2:K<350?8.5:10.5,pe=de==="walk"||K<350?65:68,ke=te(de,K);z.userZoomAdjusted=!1,z.userLookAdjusted=!1,le({position:be,up:ce,forward:fe},ke,ye,pe);const Qe=d.getShaderTimeSec();return d.getSunDirection(b,G),m.update(.016,n.position,G,Qe,n),m._updateStreamedProps(be,!0),v.updateSeamlessMovement(.016,et,{keys:{}},n,ae,!1),Le(!0),{position:[be.x,be.y,be.z],altitudeM:v.getFlightTelemetry().altitudeM,mode:(rt=v.avatarState)==null?void 0:rt.mode,wingsDeployed:!!((je=v.avatarState)!=null&&je.wingsDeployed)}}};function qt(Y,j,K){const re=K.altitudeM,de=Number(K.atmoLimit)||1450,ge=re>=de&&!E.active;if(R.lookDx||R.lookDy||R.panDx||R.panDy){const pe=R.lookDx+R.panDx,ke=R.lookDy+R.panDy,Qe=ge?-1.32:-1.24,Ke=ge?1.32:.68;z.yaw-=pe*.0045,z.pitch=Q.clamp(z.pitch-ke*.0038,Qe,Ke),z.userLookAdjusted=!0,R.lookDx=0,R.lookDy=0,R.panDx=0,R.panDy=0}if(R.wheelDelta){const pe=K.mode==="walk"?3.8:5.5,ke=ge?90:65;z.dist=Q.clamp(z.dist+R.wheelDelta*.014,pe,ke),z.userZoomAdjusted=!0,z.dist<14&&(z.cinematicFov=null),R.wheelDelta=0}if(!z.userZoomAdjusted){const pe=K.mode==="walk"?6.2:re<350?8.5:10.5;z.dist=Q.lerp(z.dist,pe,1-Math.exp(-4*Y))}if(!z.userLookAdjusted&&re<350){const pe=te(K.mode,re);z.pitch=Q.lerp(z.pitch,pe,1-Math.exp(-2.8*Y))}const ne=1-Q.smoothstep(re,de,de*1.38);if(ne>.005&&K.localUp){const pe=ne*(1-Math.exp(-9*Y));W.copy(z.up).lerp(K.localUp,pe).normalize(),$.setFromUnitVectors(z.up,W),z.basisQuat.premultiply($).normalize(),z.up.copy(W)}!ge&&z.pitch>.68&&(z.pitch=Q.lerp(z.pitch,.68,1-Math.exp(-6*Y)));const ie=v.group.position,ue=1-Math.exp(-16*Y);z.smoothTarget.lerp(ie,ue),ee.set(z.pitch,z.yaw,0,"YXZ"),$.setFromEuler(ee),X.copy(z.basisQuat).multiply($);const ce=W.set(0,0,1).applyQuaternion(X).normalize(),be=z.dist>22?1.85+Math.min(4.2,(z.dist-22)*.16):K.mode==="walk"?1.42:1.32;z.lookTarget.copy(z.smoothTarget).addScaledVector(z.up,be),z.desiredPos.copy(z.lookTarget).addScaledVector(ce,z.dist),me(z.desiredPos,z.lookTarget,ce,z.dist,re),n.position.lerp(z.desiredPos,1-Math.exp(-20*Y)),(E.active||K.pulseActive||K.boostActive&&K.speedMs>30)&&(z.cinematicFov=null);let fe=z.cinematicFov??65;E.active?fe=88:K.pulseActive?fe=84:K.boostActive&&K.speedMs>25?fe=76:z.cinematicFov===null&&(K.mode==="walk"||re<350?fe=65:(K.mode==="surf"||K.mode==="space")&&(fe=68)),z.fov=Q.lerp(z.fov,fe,1-Math.exp(-5.5*Y)),Math.abs(n.fov-z.fov)>.02&&(n.fov=z.fov,n.updateProjectionMatrix());const ye=(K.reEntryIntensity||0)*.095+(E.active?.085:Math.max(0,(K.speedEffectNorm||0)-.35)*.055);if(ye>.002){const pe=O.set(1,0,0).applyQuaternion(X),ke=Z.set(0,1,0).applyQuaternion(X),Qe=Math.sin(j*43)*Math.cos(j*19)*ye,Ke=Math.cos(j*37)*Math.sin(j*23)*ye;n.position.addScaledVector(pe,Qe),n.position.addScaledVector(ke,Ke)}n.up.copy(z.up),n.lookAt(z.lookTarget)}let so=performance.now(),et=0;function Ut(Y){var ke,Qe,Ke,jt;requestAnimationFrame(Ut);const j=Math.min(.05,Math.max(.001,(Y-so)*.001));so=Y,et+=j,Ze.updateFps(j);const re=(d.getSimTime()%3600+3600)%3600;if(E.active)if(E.elapsed+=j,E.elapsed<E.crossoverAt){const rt=E.elapsed/E.crossoverAt;E.effect=Math.pow(Q.clamp(rt,0,1),1.25)}else if(E.swapped||(E.swapped=!0,Ce(E.nextSeed),v.setMode("warp")),E.elapsed>=E.duration)E.active=!1,E.effect=0,v.setMode("space");else{const rt=(E.elapsed-E.crossoverAt)/(E.duration-E.crossoverAt);E.effect=Math.max(0,1-Math.pow(Q.clamp(rt,0,1),.85))}else E.effect=0;if(ve.isActive())ve.update(j,R),v.updateSeamlessMovement(j,et,{keys:{}},n,ae,!1);else if(M!=null&&M.isOpen()){!R.draggingLeft&&!R.draggingRight&&(z.yaw+=j*.032),v.updateSeamlessMovement(j,et,{keys:{}},n,ae,!1);const rt=v.getFlightTelemetry();qt(j,et,rt)}else{if(v.setPulseApproachScale(P.getNearestApproachScale(v.group.position)),v.updateSeamlessMovement(j,et,R,n,ae,E.active),!E.active){const Ne=P.checkHandoff(v.group.position);Ne&&(v.shiftCoordinateOrigin(Ne.shift),n.position.sub(Ne.shift),z.smoothTarget.sub(Ne.shift),z.lookTarget.sub(Ne.shift),w=null,S=null,he(Ne.body.spec,!0),s(`已进入「${Ne.body.spec.nameZh}」引力圈 · ${Ne.body.spec.biomeNameZh}`))}const rt=v.getFlightTelemetry();qt(j,et,rt),Le(!1);const je=Number(rt.atmoLimit)||1450;if(rt.altitudeM>je*.75&&!E.active&&!x&&!ve.isAlbumOpen()&&!w&&!S&&Y-F>120){F=Y,L.setFromCamera(W.set(0,0,0),n);const Ne=m.raycastPlanet(L);if(Ne)Xe(b,window.innerWidth*.5,window.innerHeight*.44,Ne.distance??null,!0);else{const Ge=P.raycastDistantBodies(L,.052);if(Ge){if(O.copy(Ge.body.scenePos).project(n),O.z<1){const ot=(O.x*.5+.5)*window.innerWidth,Ct=(-O.y*.5+.5)*window.innerHeight;Xe(Ge.body.spec,ot,Ct,Ge.distanceM,!1)}}else(ke=V.orbitReticle)==null||ke.classList.add("hidden")}}}const de=v.getFlightTelemetry(),ge=E.active?1:de.speedEffectNorm||0,ne=E.active?1:de.pulseEffectNorm||0,ie=Number(de.atmoLimit)||1450,ue=Q.smoothstep(de.altitudeM||0,ie*.65,ie*1.45),ce={speedEffect:ve.isActive()?0:ge,pulseEffect:ve.isActive()?0:ne,warpEffect:ve.isActive()?0:E.effect};ve.isActive()||(ce.bloomStrength=Q.lerp(.22,.34,ue)),c.setPostParams(ce),d.getSunDirection(b,G);const be=f.getEclipseFactor(G,n.position),fe=d.getHazeMultiplier(),ye=c.updateEnvironment(j,n,G,fe,be,r,u,i);l.update(n,v.group.position,G,b),h.update(re,G,ye.starFade,n.position);const pe=((Qe=b==null?void 0:b.starConfig)==null?void 0:Qe.sunColor)??((Ke=b==null?void 0:b.palette)==null?void 0:Ke.sunColor)??16774370;P.update(j,re,G,pe,n.position),I.set(((jt=b==null?void 0:b.palette)==null?void 0:jt.skyHorizon)??7252688),f.update(re,G,I,fe,n.position),f.getRingOccluderData(N,H),m.setRingOccluder(N,H),c.setRingOccluder(N,H),U.sunColor=r.color,U.sunIntensity=r.intensity,U.skyColor=u.color,U.groundColor=u.groundColor,U.hemiIntensity=u.intensity,p.update(re,G,u.color,fe,U),m.update(j,n.position,G,re,n),c.render(i,n,re)}const Ht=y.get("debugAlt"),eo=y.get("debugPanel"),Fe=y.get("skipTitle");if(Ht!==null&&Ht!==""&&Number.isFinite(Number(Ht))){const Y=Math.max(0,Number(Ht)),j=y.get("debugMode")||(Y>(((To=b==null?void 0:b.atmosphere)==null?void 0:To.height)||1400)?"space":"surf"),K=y.get("debugPitch"),re=K!==null&&K!==""&&Number.isFinite(Number(K))?Number(K):null;if(window.__COSMOS_DEBUG__.teleportToGroundVista(Y,j),re!==null){z.pitch=Q.clamp(re,-1.2,.9),z.userLookAdjusted=!0;const de=v.getFlightTelemetry();qt(.016,0,de)}}else eo==="1"?A==null||A.enterSession({openDrawer:!0}):Fe!=="1"&&(_e("sky_mega_closeup"),z.yaw+=.16,qt(.016,0,v.getFlightTelemetry()),M==null||M.open({canDismiss:!1}));requestAnimationFrame(Ut)}Sh();
