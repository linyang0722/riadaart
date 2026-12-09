/* RIADA — bilingual toggle + data-rendered sections (design studios, honor wall) */

var lang = 'en';

/* ---- Design studios: 21 disciplines, each its own section ---- */
var cats = [
["Animation","动漫设计","A","Character, story and motion — from storyboard to a finished animated short.","角色、故事与动态——从分镜脚本到一部完整的动画短片。","Delivers: character sheets · storyboard · animatic · finished short","交付：角色设定 · 分镜脚本 · 动态预演 · 动画成片"],
["AI Design","AI 设计","AI","AI-assisted concept development and image workflows, directed by artists from brief to final art.","由艺术家主导的 AI 概念开发与图像工作流——从简报到最终成品。","Delivers: concept boards · AI image sets · style guide · final art files","交付：概念板 · AI图组 · 风格规范 · 成品文件"],
["Film Design","电影设计","F","Visual design for film: concept art, worlds and cinematic storytelling.","电影视觉设计：概念美术、影像世界与电影化叙事。","Delivers: concept art · world / set visuals · key frames · pitch deck","交付：概念美术 · 场景视觉 · 关键帧 · 提案册"],
["Short Video","短视频设计","V","Short-form video with a designer's eye — concept, shoot and edit under one direction.","以设计师的眼光做短视频——创意、拍摄与剪辑一体完成。","Delivers: script & shot list · filmed footage · edited film · cover & captions","交付：脚本分镜 · 实拍素材 · 剪辑成片 · 封面文案"],
["Social Media","社交媒体设计","S","A complete visual identity for social platforms — templates, covers and campaign art.","社交平台的整体视觉形象——模板、封面与 campaign 视觉。","Delivers: account visual kit · post templates · campaign images · short covers","交付：账号视觉包 · 帖子模板 · 活动配图 · 短视频封面"],
["Brand & VI","品牌设计（VI）","B","Logos and visual identity systems for institutions, schools and brands.","为机构、学校与品牌设计标志与视觉识别系统。","Delivers: logo · VI manual · stationery & signage · brand guidelines","交付：标志设计 · VI手册 · 办公与导视 · 品牌规范"],
["Fashion","服装设计","Fa","Garment design and collection development, taught and practiced studio-style.","服装设计与系列开发——工作室式的教学与实践。","Delivers: collection sketches · tech flats · fabric & colour plan · sample direction","交付：系列设计图 · 工艺款式图 · 面料配色 · 样衣指导"],
["Interior","室内设计","In","Interior spaces shaped by material, light and the way people actually live in them.","由材质、光线与真实生活方式塑造的室内空间。","Delivers: layout plan · material board · 3D views · furnishing list","交付：平面布局 · 材质板 · 效果图 · 家具清单"],
["Architecture","建筑设计","Ar","Architectural concepts carried from research and site to a finished presentation.","从研究与场地出发、走到完整表达的建筑设计概念。","Delivers: concept model · plans & elevations · renderings · presentation boards","交付：概念模型 · 平立面图 · 效果图 · 汇报展板"],
["Sculpture","雕塑设计","Sc","Sculpture in clay, wood, metal and new media.","泥、木、金属与新媒介的雕塑创作。","Delivers: maquette · material study · finished sculpture · installation","交付：小稿模型 · 材质实验 · 雕塑成品 · 现场安装"],
["Printmaking","版画设计","P","Relief, intaglio and screen printing — the printed image, made by hand.","凸版、凹版与丝网印刷——手工印制的图像。","Delivers: plate / screen originals · edition prints · framed works","交付：版材原作 · 限量印制 · 装裱成品"],
["Territory Painting","版图画设计","T","Chengju Li's original method: personal history and world geography woven into one large-scale painting.","李成举原创方法：把个人历史与世界版图织进一幅大幅绘画。","Delivers: research map · layered composition · large-scale finished painting","交付：调研版图 · 分层构图 · 大幅成品画作"],
["Mural & Wall","壁画 / 墙面设计","M","Murals and wall works designed for public and private spaces.","为公共与私人空间设计的壁画与墙面作品。","Delivers: wall design mock-up · colour plan · on-site painting","交付：墙面设计稿 · 配色方案 · 现场绘制"],
["Portrait","肖像设计","Po","Commissioned portraiture — painted and drawn, from life and from story.","定制肖像——绘画与素描，源于真人与真实故事。","Delivers: sitting / photo study · sketch · finished portrait, framed","交付：写生与照片研究 · 素描稿 · 肖像成品（含装裱）"],
["Monumental Sculpture","大型雕塑设计","Mo","Large-scale sculpture for campuses, plazas and public art programs.","为校园、广场与公共艺术项目创作的大型雕塑。","Delivers: site proposal · scale model · fabrication plan · installed work","交付：场地提案 · 比例模型 · 制作方案 · 落成作品"],
["Jewelry","珠宝设计","J","Jewelry carried from first sketch to finished piece.","从第一张草图到成品的珠宝设计。","Delivers: design sketches · stone & metal plan · finished piece in case","交付：设计手稿 · 宝石金属方案 · 成品珠宝（礼盒）"],
["Web Design","网站设计","W","Websites designed like galleries — clean, fast and bilingual.","像画廊一样的网站——干净、快速、中英双语。","Delivers: sitemap · page designs · live bilingual website · handover guide","交付：站点结构 · 页面设计 · 上线双语网站 · 交接说明"],
["UI / UX","UI / UX 设计","U","Interfaces and experiences designed around real users.","围绕真实用户设计的界面与体验。","Delivers: user flow · wireframes · UI kit · clickable prototype","交付：用户流程 · 线框图 · UI组件库 · 可点击原型"],
["Product","产品设计","Pr","Products carried from user research to working prototype.","从用户研究走到可运行原型的产品设计。","Delivers: research summary · sketches & CMF · 3D model · working prototype","交付：用户调研 · 草图与CMF · 3D模型 · 可用原型"],
["Packaging","包装设计","Pa","Packaging that carries the brand all the way onto the shelf.","把品牌一路带上货架的包装设计。","Delivers: dieline design · pack artwork · mock-ups · print-ready files","交付：刀版设计 · 包装画面 · 实物打样图 · 印刷文件"],
["Image Styling","形象设计","Im","Personal and institutional image design — how a person or a school presents itself to the world.","个人与机构的形象设计——一个人、一所学校如何向世界呈现自己。","Delivers: image audit · style plan · photo direction · presentation kit","交付：形象诊断 · 风格方案 · 拍摄指导 · 展示物料包"]
];

/* ---- Honor wall: the academy's graduates (photos: UNAA Art Honor Wall) ---- */
var honor = [
["assets/honor/jolin-wang.jpg","Jolin Wang","2026","RISD · Parsons · Pratt · SVA","罗德岛设计学院 · 帕森斯 · 普瑞特 · SVA","王同学"],
["assets/honor/grace-chen.jpg","Grace Chen","2026","Cornell · Carnegie Mellon","康奈尔大学 · 卡耐基梅隆大学","陈同学"],
["assets/honor/oscar-liu.jpg","Oscar Liu","2026","NYU · Case Western Reserve University (full scholarship)","纽约大学 · 凯斯西储大学（全额奖学金）","刘同学"],
["assets/honor/wanying-yu.jpg","Wanying Yu","2026","SAIC · Moore","芝加哥艺术学院 · 摩尔","于同学"],
["assets/honor/jiahan-he.jpg","Jiahan He","2026","LaGuardia High School of Music & Art","拉瓜迪亚艺术高中","何同学"],
["assets/honor/yucheng-long.jpg","Yucheng Long","2026","LaGuardia High School of Music & Art","拉瓜迪亚艺术高中","龙同学"],
["assets/honor/luoruilian-yu.jpg","Luoruilian Yu","2025","Pratt · MICA · SVA · SCAD · SAIC","普瑞特 · 马里兰艺术学院 · SVA · SCAD · SAIC","于同学"],
["assets/honor/ruoyu-gu.jpg","Ruoyu Gu","2025","Parsons · University of Michigan, Art History","帕森斯 · 密歇根大学艺术史专业","顾同学"]
];

/* ---- Designers Alliance: graduate designers from top US art schools — full-head avatar + name + school / major only, no works ---- */
var ally = [
["assets/designers/haokun.jpg","Haokun","Rhode Island School of Design (RISD) · MFA","罗德岛设计学院 (RISD) · MFA","Haokun"],
["assets/designers/hanzong.jpg","Hanzong","Parsons School of Design · MFA, Photography","帕森斯设计学院 · 摄影 MFA","Hanzong"],
["assets/designers/sammi.jpg","Sammi","Parsons School of Design · Graphic Design","帕森斯设计学院 · 平面设计","Sammi"],
["assets/designers/baihe.jpg","Baihe","Parsons School of Design · Fashion Design","帕森斯设计学院 · 服装设计","Baihe"],
["assets/designers/betty.jpg","Betty","Fashion Institute of Technology (FIT) · Illustration","纽约时装学院 (FIT) · 插画","Betty"],
["assets/designers/jinjing.jpg","Jinjing","School of Visual Arts (SVA)","纽约视觉艺术学院 (SVA)","Jinjing"],
["assets/designers/yuchen.jpg","Yuchen","School of Visual Arts (SVA) · Illustration","纽约视觉艺术学院 (SVA) · 插画","Yuchen"],
["assets/designers/shengyu-li.jpg","Shengyu Li","New York Film Academy (NYFA) · Filmmaking","纽约电影学院 (NYFA) · 电影","李晟煜"]
];

function pad(n){return (n<10?'0':'')+n}

function renderCats(){
  document.getElementById('dgrid').innerHTML = cats.map(function(c,i){
    return '<div class="dcard"><div class="no">STUDIO '+pad(i+1)+' / 21</div>'+
      '<div class="mono">'+c[2]+'</div>'+
      '<h4>'+(lang=='en'?c[0]:c[1])+'<span>'+(lang=='en'?c[1]:c[0])+'</span></h4>'+
      '<p>'+(lang=='en'?c[3]:c[4])+'</p>'+(c[5]?'<p class="deliv">'+(lang=='en'?c[5]:c[6])+'</p>':'')+'<div class="rule"></div></div>';
  }).join('');
}

function renderHonor(){
  var html = honor.map(function(h){
    return '<div class="honor-card"><img src="'+h[0]+'" alt="'+h[1]+'">'+
      '<div class="hc"><div class="yr">'+h[2]+'</div><h4>'+(lang=='en'?h[1]:h[5])+'</h4>'+
      '<p>'+(lang=='en'?h[3]:h[4])+'</p></div></div>';
  }).join('');
  document.getElementById('honorgrid').innerHTML = html;
  document.getElementById('allygrid').innerHTML = ally.map(function(a){
    return '<div class="ally-card"><div class="avatar"><img src="'+a[0]+'" alt="'+a[1]+'"></div>'+
      '<h4>'+(lang=='en'?a[1]:a[4])+'</h4><p>'+(lang=='en'?a[2]:a[3])+'</p></div>';
  }).join('');
}

function setLang(l){
  lang = l;
  document.querySelectorAll('.t').forEach(function(e){ e.innerHTML = e.dataset[l]; });
  document.getElementById('ben').className = l=='en' ? 'on' : '';
  document.getElementById('bcn').className = l=='cn' ? 'on' : '';
  document.documentElement.lang = l=='en' ? 'en' : 'zh-CN';
  renderCats(); renderHonor();
}

renderCats(); renderHonor();
