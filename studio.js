'use strict';
let reviews;
function reviewBlock(row){
 const box=el('section','voices'),[kind,body,url]=reviews[row[1]];
 const h=el('h3','','社区评价');h.append(el('span','voiceTag',kind));
 box.append(h,el('p','',body));
 if(url)box.append(refLink('读原文 · '+new URL(url).hostname.replace(/^www\./,''),url));
 box.append(el('small','',kind==='系列反馈'?'本条讨论相关版本，不能直接推断当前版本的表现。':kind==='研究评述'?'研究结论受数据集、任务和实验条件限制。':'所引观点仅代表该来源，未按投票数排名。'));
 return box;
}
function initStudio(){
 for(const id of ['wave','braid']){
  const surface=$(id);
  new ResizeObserver(()=>filament(surface)).observe(surface);
 }
 const rooms=['社区编年','模型谱系','社区地图','人物志','开放与争议','海报实验'];
 function open(i){
  [...$('rooms').children].forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
  $('exhibit').replaceChildren();$('workshop').hidden=i!==5;
  if(i===1)network();
  else if(i!==5)stories(archives[i]);
 }
 rooms.forEach((title,i)=>{const b=el('button','',title);b.onclick=()=>open(i);$('rooms').append(b)});
 open(0);
}
function filament(c){
 const w=c.clientWidth,h=c.clientHeight;
 if(!w||!h)return;
 const ctx=c.getContext('2d'),d=Math.min(2,devicePixelRatio||1);
 c.width=w*d;c.height=h*d;ctx.scale(d,d);
 const {sin,cos,PI}=Math;
 ctx.globalCompositeOperation='lighter';
 if(c.id==='braid'){
   ctx.translate(w*.55,h*.5);const r=Math.min(w*.35,h*.41);
   for(let i=0;i<130;i++){
    const v=i/130;ctx.beginPath();
    for(let j=0;j<=540;j++){
     const t=j*PI/270,s=2*t+v*6.283;
     const rad=r*(.78+.30*cos(3*t+v*4)+.07*sin(7*t+s));
     ctx.lineTo(rad*cos(2*t)+r*.18*cos(s+t),rad*sin(2*t)*.79+r*.21*sin(s-t));
    }
    ctx.lineWidth=.8;ctx.strokeStyle='hsla('+(175+v*94)+',97%,63%,.33)';ctx.stroke();
   }
 }else{
   for(let i=0;i<105;i++){
    ctx.beginPath();let v=i/104;
    for(let j=0;j<=620;j++){
     let x=j/620;
     let y=.53+.29*sin(x*7.6-1.96+v*1.48)+.17*cos(x*15+v*4.2)+.07*sin(12*x+v*3);
     ctx.lineTo(x*w,y*h);
    }
    ctx.lineWidth=.83;ctx.strokeStyle='hsla('+(183+v*82)+',96%,62%,.42)';ctx.stroke();
   }
 }
}
const leak='https://www.reddit.com/r/NovelAi/comments/xydjc6';
const comfy='https://github.com/Comfy-Org/ComfyUI';
const kohya='https://github.com/kohya-ss/sd-scripts';
const cn='https://github.com/lllyasviel/ControlNet';
const webui='https://github.com/AUTOMATIC1111/stable-diffusion-webui';
const archives={
 0:[
 ['2022.08','权重走出实验室','一张图要怎样传给陌生人？','Stable Diffusion 公开权重之后，创作者可以带走生成工具本身。提示词之外，种子、采样器、版本号也开始随作品一起流传。','想在今天复现一张早期作品，先找当时的检查点。换了底模，同一串数字也会长成另一幅画。',43],
 ['2022.10','泄露与授权','同一个十月，两种公开方式','NovelAI 在十月推出图像生成服务。随后团队披露，代码仓库遭到未授权访问。互联网上能找到一份文件，和作者主动授予使用权，是两个不同的事实。','把事件公告和当月公开的 SD 1.5 模型卡并排读。前者记录了一次安全事件，后者列明了模型的发布条件。',47,leak],
 ['2023.01','微调的传播','一份风格可以有多轻？','LoRA 将权重的变化写成低秩矩阵。创作者只需分享增量文件，接收者再把它加载到匹配的底模上。风格与角色开始以小文件的形式流通。','下载时记录底模、触发词和建议强度。将 SD 1.5 的适配器直接接到 SDXL 上，层的尺寸通常对不上。',59],
 ['2023.02','空间控制','线稿重新回到画面之前','ControlNet 把边缘、骨架、深度等条件引入扩散过程。创作者能把一张动作图连同提示词交给另一位画师，让相似的姿态出现在不同画风里。','比较两份工作流时，先分清用于提取骨架的预处理器和读取骨架的控制模型。',60,cn],
 ['2023.07','底模换代','更大的画布，也带来迁移成本','SDXL 普及了约百万像素的多画幅创作。新底模发布以后，训练脚本、适配器和教程都要跟进。许多熟悉的操作仍然有用，但旧的权重未必兼容。','沿着模型谱系查看 SDXL 的两个去向。一支追求快速预览，一支深入插画领域。',73],
 ['2024.09','社区接力','一张插画背后的三代权重','Illustrious XL 的模型卡写明，它从 Kohaku XL Beta 5 接着训练。再往上追，可以看到 SDXL。一个团队的终点，成了另一支团队的起点。','读模型卡时分别记录基础架构、直接上游和训练数据。三者承担不同的角色。',112],
 ['2025.08','中文创作','从写出一个字，到改对一个字','Qwen-Image 把中文文字渲染带到可下载的模型里。随后发布的编辑版本沿用底模，把任务推进到局部换字和保持版式。','用同一张招贴试三次。只换标题，再换字体，最后换背景。逐次检查没有要求改变的部分。',155],
 ['2026.10','社区扩展','一周之后，工具又多了一件','MOSS-Image 发布后，社区作者 chinoll 提供了一份图像编辑 LoRA 和配套工作流。把底模和适配器分开记录，才能看清谁带来了哪一种能力。','在 ComfyUI 里核对底模版本、LoRA 加载位置和参考图数量，再决定怎样复现实验。',240]
 ],
 2:[
 ['代码','GitHub','从一条报错追到一次修复','在仓库里看 README 和发布记录，随后搜索 Issues。一个节点突然失效时，其他人留下的最小复现步骤往往比换一整套工作流更有用。','检索时带上节点名、错误末行和版本号。',60,'https://github.com/Comfy-Org/ComfyUI/issues'],
 ['模型','Hugging Face','先看模型卡，再看文件','模型卡交代底模、任务、许可证和已知限制。Files 里能看权重，Community 里则能找到用户的复现问题。','对照仓库的提交历史，确认讨论针对的是哪个版本。',112,'https://huggingface.co/models?pipeline_tag=text-to-image'],
 ['作品','Civitai','从一张作品回到生成参数','从样图进入模型页，查清 checkpoint、LoRA 和触发词。作者可能只公开部分参数，也可能在出图后继续修图。','先确认所选版本，再看评论和不同用户的样张。',68,'https://civitai.com/'],
 ['工作流','ComfyUI','沿连线逆向阅读','从保存图像往回走，找到解码、采样、条件和模型加载。嵌入工作流的原始 PNG 能把节点图一起带走，社交平台转存的图片可能丢失这些信息。','先原样跑通，再只改一个参数。把版本差异写进实验记录。',240,'https://github.com/Comfy-Org/workflows'],
 ['讨论','Reddit','把不同意见放回实验条件','在 r/StableDiffusion 里找对照图和评论。有人关心显存，有人关心手指，有人只在乎速度。三种评价有时来自同一张图。','核对分辨率、步数、采样器和精度，再比较时间。',107,'https://www.reddit.com/r/StableDiffusion/'],
 ['标签','Danbooru','标签也是集体劳动','人物、服装、姿态和画面要素被逐项标注，让研究者能按语义组织图像。Illustrious XL 模型卡记录了对这类标注数据的使用。','标签的可用性、图片来源和画师授权需要分别核对。',112,'https://huggingface.co/OnomaAIResearch/Illustrious-xl-early-release-v0'],
 ['中文','LiblibAI','寻找中文的复现路径','模型页、作品和在线工作流常常一起出现。把演示图带回本地前，先核对平台专用节点和缺失的模型。','同名模型也要核对版本和文件指纹。',73,'https://www.liblib.art/'],
 ['教程','哔哩哔哩','视频里看操作，评论里找勘误','从完整演示中找连线顺序和作者的对照实验。旧教程下的置顶评论有时记录了节点更名和新版本替代方案。','把教程日期与 GitHub 发布记录放在一起读。',59,'https://search.bilibili.com/all?keyword=ComfyUI']
 ],
 3:[
 ['界面','AUTOMATIC1111','把命令变成可见的控件','Stable Diffusion WebUI 把采样、局部重绘、批量生成和扩展放进浏览器。一个参数有了固定的位置，也有了可以被截图、标记和传授的名字。','从项目功能清单观察一次生成需要哪些条件。',48,webui],
 ['节点','comfyanonymous','把创作过程画成一张图','ComfyUI 的发起者让模型、条件、采样器和解码各自成为节点。连线把依赖关系摆在画布上，也让旁人可以插入自己的处理步骤。','从保存节点向上追踪一次图像的来路。',240,comfy],
 ['训练','kohya-ss','让训练经验能够重跑','sd-scripts 把数据集、训练设置和保存方式落实为脚本与参数。分享一份训练配置，其他人才有机会检查画风来自哪些选择。','查看同一仓库中面向不同底模的训练入口。',59,kohya],
 ['控制','lllyasviel','把草图交给扩散模型','这个账号参与的 ControlNet 研究让结构条件进入生成过程。项目公开的示例与权重为社区开发不同控制方式提供了起点。','对照 Canny 和深度示例，观察哪些结构得以保留。',60,cn],
 ['微调','Lykon','把审美倾向留在权重里','DreamShaper 是社区模型作者持续维护不同版本的例子。底模提供生成能力，微调和版本选择影响默认的光影、材质与人物表现。','将同一段提示交给基础模型和 DreamShaper，比较无需额外描述就出现的差异。',68,'https://huggingface.co/Lykon'],
 ['适配','chinoll','让别人接着改图','作者把基于 MOSS 的编辑适配器连同参考工作流公开。一个小文件的价值，也取决于别人能否知道它该接在哪里。','检查参考图输入、底模和示例提示怎样配合。',240]
 ],
 4:[
 ['授权','泄露与分享','能下载，意味着能再发布吗？','NovelAI 的事件让这个问题变得具体。技术传播的事实可以记录，未经许可流出的文件也不会自动获得开源许可证。','读事件当事方的公告，区分公开发布、未授权传播与事后推测。',47,leak],
 ['数据','画师与标签','谁完成了一张图的标注？','画师创作图像，社区整理标签，训练者选择数据。标注让数据更容易检索，却不能代替创作者对作品用途的表达。','模型卡能告诉你作者披露了什么。缺少说明的部分应保留为未知。',112],
 ['许可','开放与商用','同一家族，能用同一份条款吗？','FLUX.1 的不同版本采用不同的交付方式与许可。权重能否部署、能否再分发和生成结果如何使用，是三件要分别检查的事。','分别阅读 dev 与 schnell 的模型卡，记录许可证名称和适用对象。',107,'https://huggingface.co/black-forest-labs/FLUX.1-dev'],
 ['成本','免费与收费','社区免费分享，云端为什么收费？','作者可能无偿分享权重，平台仍承担显卡、带宽、维护和存储成本。判断服务是否尊重作者，还要看来源标注、收费项目和授权范围。','先问清费用对应算力、会员服务还是文件本身，再核对作者条款。',109,'https://huggingface.co/black-forest-labs/FLUX.1-schnell'],
 ['门槛','谁能参与','训练越来越贵，个人还能做什么？','从头训练、训练 LoRA、写一个节点、记录失败样张，所需的算力相差很大。复现实验和提交勘误也会影响下一位使用者。','做一次可公开的对照实验，随图附上版本、配置和失败条件。',59,kohya]
 ]
};
function stories(items){
 const shell=el('div','stories'),list=el('div','storyMenu'),article=el('article','report');
 const pick=i=>{
  const [tag,name,title,text,tip,index,source]=items[i],row=rows[index];
  [...list.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  const media=detailArt(row),read=el('button','crossref','查看 '+row[1]);
  read.onclick=()=>showModel(row,read);
  article.replaceChildren(el('div','eyeline',tag+'　 /　'+name),el('h2','',title),el('p','',text),media,el('p','fieldTip',tip),refLink('阅读原始资料',source||row[7]),read);
 };
 items.forEach(([tag,name],i)=>{const b=el('button');b.append(el('small','',tag),el('strong','',name));b.onclick=()=>{pick(i);b.scrollIntoView({block:'nearest',inline:'nearest'})};list.append(b)});
 shell.append(list,article);$('exhibit').append(shell);pick(0);
}
function network(){
 const links=[
 ['SD 1.5',48,0,0,-1,'底模','共享的权重让画风微调和结构控制能够分别演进。'],
 ['DreamShaper',68,1,0,0,'微调','这里展示的是 SD 1.5 分支。换用社区检查点，会改变画面的默认质感。'],
 ['ControlNet',60,1,1,0,'适配','以适配 SD 1.5 的控制模型为例，它接收结构条件，加载时还需要匹配的底模。'],
 ['SDXL 1.0',73,0,2,-1,'底模','插画微调和快速生成从同一个起点分开走。'],
 ['Kohaku XL β5',112,1,2,3,'微调','Illustrious 的作者将 Kohaku XL Beta 5 列为直接上游。这里用一条线概括 Kohaku 系列的 SDXL 路线。'],
 ['Illustrious XL',112,2,2,4,'微调','OnomaAI 在 Kohaku XL Beta 5 上继续训练。模型卡同时记录了标注数据的来源。'],
 ['SDXL Turbo',87,1,3,3,'蒸馏','蒸馏把多步生成压缩到很少的采样步骤，适合快速比较草案。'],
 ['Qwen-Image',152,0,4,-1,'底模','中文文字生成能力为后续的文字修改提供了基础。'],
 ['Qwen-Image-Edit',155,1,4,7,'微调','沿用 Qwen-Image 的底模继续训练，任务从生成一张图延伸到按指令修改它。'],
 ['MOSS Base',237,0,5,-1,'底模','同一套基础权重可以继续训练，也可以加载小型适配器。'],
 ['MOSS SFT',238,1,5,9,'微调','监督微调形成独立的检查点，适合和 Base 做相同提示词的对照。'],
 ['编辑 LoRA',240,2,5,10,'适配','chinoll 发布的编辑适配器可配合 Base 或 SFT。它依赖底模，不能单独生成图像。']
 ];
 const root=$('exhibit'),buttons=el('div','maptools'),frame=el('div','viewport'),area=el('div','surface'),note=el('div','mapnote');
 const palette={'适配':'#ffac72','微调':'#65e6ff','蒸馏':'#b09bff','底模':'#fff'};
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('width','820');svg.setAttribute('height','508');area.append(svg);
 function wire(a,b,type,detour=false){
  const x=216+links[a][2]*280,y=48+links[a][3]*82,u=44+links[b][2]*280,v=48+links[b][3]*82;
  const path=document.createElementNS(svg.namespaceURI,'path');
  path.setAttribute('d',detour?'M216 458 C320 385 490 385 604 458':'M'+x+' '+y+' C'+(x+60)+' '+y+' '+(u-60)+' '+v+' '+u+' '+v);
  path.setAttribute('stroke',palette[type]);path.setAttribute('fill','none');path.setAttribute('stroke-width','2');
  if(type==='适配')path.setAttribute('stroke-dasharray','6 5');svg.append(path);
 }
 wire(9,11,'适配',true);
 links.forEach(([name,idx,x,y,parent,type,desc],i)=>{
   if(parent>=0)wire(parent,i,type);
   const b=el('button','node',name);
   b.style.left=(44+280*x)+'px';b.style.top=(24+82*y)+'px';b.style.setProperty('--hue',palette[type]);
   b.onclick=()=>{
    for(const n of area.querySelectorAll('button'))n.setAttribute('aria-pressed',String(n===b));
    const read=el('button','crossref',i===4?'查看下游记录':'打开节点档案');
    read.onclick=()=>showModel(rows[idx],read);
    note.replaceChildren(el('strong','',name+'　/　'+type),el('p','',desc),read,refLink('核对来源',rows[idx][7]));
   };
   area.append(b);
 });
 const view=el('div','mapview');view.append(area);frame.append(view);
 let scale=1;
 function zoom(n){
   scale=Math.max(.45,Math.min(n,2));area.style.transform='scale('+scale+')';
   view.style.width=820*scale+'px';view.style.height=508*scale+'px';
 }
 for(const [text,action] of [['缩小',()=>zoom(scale-.16)],['适应窗口',()=>zoom(frame.clientWidth/820)],['放大',()=>zoom(scale+.16)]]){
  const b=el('button','',text);b.onclick=action;buttons.append(b);
 }
 let drag;
 frame.onpointerdown=e=>{if(e.pointerType==='touch'||e.target.closest('button'))return;drag=[e.clientX+frame.scrollLeft,e.clientY+frame.scrollTop];frame.setPointerCapture(e.pointerId)};
 frame.onpointermove=e=>{if(drag){frame.scrollLeft=drag[0]-e.clientX;frame.scrollTop=drag[1]-e.clientY}};
 frame.onpointercancel=frame.onpointerup=()=>drag=null;
 const legend=el('div','legend');
 for(const t of ['微调','蒸馏','适配']){const x=el('span','',t==='适配'?'┄ 外挂适配':'━ '+t);x.style.color=palette[t];legend.append(x)}
 buttons.prepend(legend);
 root.append(el('h2','','从底模到分支'),el('p','intro','从左往右读。拖动画布、缩放或点选节点查看关系。图中仅收录能追溯上游的部分分支。'),buttons,frame,note);
 zoom(Math.max(.83,Math.min(1.22,frame.clientWidth/820)));
 area.querySelectorAll('button')[5].click();
}
