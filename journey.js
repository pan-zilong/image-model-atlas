'use strict';
const eras = [
 ['VAE','给图像一张隐形的地图','把一张脸压缩成一小组数字，再从数字还原出面孔。沿着潜空间移动，五官也会随之变化。'],
 ['GAN','两个网络，一场真假之争','生成器画，判别器挑错。在一轮轮较量中，机器开始学会把随机的噪声变成有轮廓的图像。'],
 ['Neural Style Transfer','借一幅画的笔触','保留照片里的街道和屋顶，换上另一幅画的色彩与笔触。内容和风格，可以分别提取再重新组合。'],
 ['pix2pix','让线稿长出颜色','从成对的线稿和照片中学习，模型能沿着你画下的边缘补出材质。画在哪里，开始由人来指定。'],
 ['CycleGAN','没有配对的两个世界','一组夏景，一组冬景，无需在同一地点拍两遍。让图像来回转换还能认得原貌，成了学习季节变化的线索。'],
 ['StyleGAN','从脸的轮廓到一缕发丝','让不同层接收不同的风格信号。借一张脸的朝向，再取另一张脸的发色，粗细不同的特征可以混搭。'],
 ['GauGAN / SPADE','用色块铺出一片山河','画一块天空，留一条河道。模型在生成的各个尺度上反复读取这张分区图，让风景沿着草图生长。'],
 ['DDPM','在噪声里找回图像','先把清晰的图像一步步淹没在噪声中，再教模型把过程倒过来。无数细微的修正，最终汇成一幅画。'],
 ['Latent Diffusion / LDM','把去噪搬进潜空间','先压缩图像，再在更小的空间中去噪，最后解码回像素。生成高分辨率图像的计算负担由此减轻。'],
 ['Stable Diffusion 1.5','画室落在个人电脑上','模型权重开放后，创作者可以在本地运行、微调和分享模型。一套底模，逐渐长出许多不同的画风。'],
 ['ControlNet','给想象画一副骨架','用文字描述气氛，用骨架指定动作，用深度图安排远近。构图终于有了比反复改提示词更直接的入口。'],
 ['FLUX.1 [dev]','画面开始读懂长句','镜头远近、物体的位置、招牌上的字，逐渐能在同一段描述里交代。开放权重也让社区接着探索控制与微调。'],
 ['Qwen-Image','让汉字走进画面','从街头店招到海报标题，模型开始兼顾汉字的笔画与排版。对中文设计师来说，文字也能参与第一轮构图。'],
 ['Nano Banana 3','一张图，可以拆开来改','把海报里的标题、人物和背景逐层取出，再补回遮挡的部分。生成图像也可以是下一轮排版的起点。']
];
let journeyTimer;
function pauseJourney(){
 clearInterval(journeyTimer);
 journeyTimer=null;
 $('play').classList.remove('playing');
 $('play').querySelector('span').textContent='播放';
}
function setupJourney(){
 const range=$('timeRange'), month=$('month'), scene=$('scene');
 const yearOf=r=>Number(r[0].slice(0,4)), monthOf=r=>r[0].slice(5,7);
 const first=2013, end=first+eras.length-1;
 let detail=false, year=end, position=eras.length-1, selected, visibleYear, frame, start;
 const recordCache=new Map();
 setupZoom();
 let feedback=false;
 $('lens').onclick=()=>{pauseJourney();feedback=!feedback;$('lens').setAttribute('aria-pressed',String(feedback));$('lens').textContent=feedback?'看历史意义':'看社区评价';recordCache.clear();renderList()};
 $('fastReview').onclick=()=>showModel(selected,$('fastReview'),true);
 const last=()=>detail?rows.length-1:eras.length-1;
 function renderList(){
   const all=rows.filter(r=>yearOf(r)===year).reverse();
   if(year!==visibleYear){
     month.replaceChildren(new Option('全年',''));
     for(const m of [...new Set(all.map(monthOf))].filter(Boolean))month.add(new Option(Number(m)+' 月',m));
     visibleYear=year;
   }
   if(detail && month.value && monthOf(selected)!==month.value)month.value='';
   const list=month.value?all.filter(r=>monthOf(r)===month.value):all;
   if(detail){list.splice(list.indexOf(selected),1);list.unshift(selected)}
   $('yearHeading').textContent=year+' 年 · 模型与技术';
   $('yearTotal').textContent=list.length+' 项';
   const frag=document.createDocumentFragment();
   for(const row of list){
     const [date,name,org,access,event,,meaning]=row;
     const active=detail&&row===selected;
     if(!active && recordCache.has(row)){frag.append(recordCache.get(row));continue}
     const b=el('button','record'+(active?' selected':''));
     if(!active)recordCache.set(row,b);
     const identity=el('span','identity');
     identity.append(el('strong','',name),el('small','',org+' · '+event));
     const t=el('span','record-date',date.length===7?Number(monthOf(row))+' 月':date.slice(5).replace('-','.')||String(year));
     if(active)t.append(el('small','','当前选择'));
     else if(essays[name])t.append(el('small','',essays[name].theme==='近期观察'?'近期观察':'重点导读'));
     b.append(t,thumbnail(row),identity,el('span','record-desc',feedback?reviews[name][0]+' · '+reviews[name][1]:meaning),el('span','access-dot '+(access.startsWith('开放')?'opened':''),access),el('span','read-record','详情'));
     b.onclick=()=>showModel(row,b,feedback);
     frag.append(b);
   }
   $('yearArchive').replaceChildren(frag);
 }
 function update(pos){
   const prevYear=year;
   position=Math.max(0,Math.min(last(),pos));
   year=detail?yearOf(rows[position]):first+position;
   const [ref,title,story]=eras[year-first];
   selected=detail?rows[position]:rows.find(r=>r[1]===ref);
   const date=detail?selected[0].replaceAll('-','.'):String(year);
   const message=detail?selected[1]:title;
   $('eraDate').textContent=date;
   $('eraTitle').textContent=message;
   $('eraText').textContent=detail?selected[6]:story;
   $('featuredModel').textContent=detail?'查看详情与参数':'代表模型 · '+ref;
   $('featuredModel').onclick=()=>showModel(selected,$('featuredModel'));
   $('previous').disabled=position===0;
   $('next').disabled=position===last();
   range.value=position;
   range.style.setProperty('--progress',100*position/last()+'%');
   range.setAttribute('aria-valuetext',date+' '+message);
   $('sliderOutput').textContent=date+' '+message;
   $('sliderTip').textContent=detail?'第 '+(position+1)+' / '+rows.length+' 项 · 按时间先后排列':'拖动时间轴，浏览每年的关键变化';
   for(const b of $('timeLabels').children)b.classList.toggle('current',Number(b.dataset.pos)===position);
   switchArt(selected);
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
     const copy=scene.querySelector('.journey-copy');
     copy.getAnimations().forEach(a=>a.cancel());
     copy.animate([{opacity:.52,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:340,easing:'ease-out'});
   }
   if(!detail||prevYear!==year||!visibleYear)renderList();
   else {cancelAnimationFrame(frame);frame=requestAnimationFrame(renderList)}
   clearTimeout(prefetch);
   prefetch=setTimeout(()=>{
     for(const k of [position-1,position+1]){
       if(k<0||k>last())continue;
       const r=detail?rows[k]:rows.find(r=>r[1]===eras[k][0]);
       const img=new Image();img.src=artwork[r[1]].file;
     }
   },500);
   if(position===last())pauseJourney();
 }
 function move(n){pauseJourney();update(n)}
 function setMode(isModel){
   pauseJourney();
   const n=isModel?rows.indexOf(selected):year-first;
   detail=isModel;
   scene.classList.toggle('per-model',detail);
   $('byYear').setAttribute('aria-pressed',String(!detail));
   $('byModel').setAttribute('aria-pressed',String(detail));
   $('previous').textContent=detail?'上一项':'上一年';
   $('next').textContent=detail?'下一项':'下一年';
   range.max=last();range.setAttribute('aria-label',detail?'按发布时间选择模型':'选择年份');
   const labels=$('timeLabels');
   labels.classList.toggle('dates',detail);labels.replaceChildren();
   const count=detail?6:eras.length-1;
   for(let i=0;i<=count;i++){
     const p=Math.round(i*last()/count);
     const b=el('button','',detail?rows[p][0].slice(0,7).replace('-','.'):String(first+i));
     b.dataset.pos=p;b.style.left=(100*p/last())+'%';
     b.onclick=()=>move(p);
     labels.append(b);
   }
   setTicks(count);
   update(n);
 }
 function setTicks(count){
   const ticks=$('notches');ticks.replaceChildren();
   for(let i=0;i<=count*10;i++)ticks.append(el('i',i%10===0?'major':i%5===0?'medium':''));
 }
 $('byYear').onclick=()=>setMode(false);
 $('byModel').onclick=()=>setMode(true);
 $('next').onclick=()=>move(position+1);
 $('previous').onclick=()=>move(position-1);
 $('play').onclick=()=>{
   if(journeyTimer)return pauseJourney();
   if(position===last())update(0);
   $('play').classList.add('playing');
   $('play').querySelector('span').textContent='暂停';
   journeyTimer=setInterval(()=>update(position+1),detail?5000:4500);
 };
 range.oninput=()=>move(Number(range.value));
 range.onpointerdown=pauseJourney;
 month.onchange=()=>{
   pauseJourney();
   if(detail&&month.value)update(rows.findIndex(r=>yearOf(r)===year&&monthOf(r)===month.value));
   else renderList();
 };
 scene.onpointerdown=e=>{
   if(e.target.closest('a,button:not(#enlarge)')||!e.isPrimary)return;
   swiped=false;
   start=[e.clientX,e.clientY];if(!e.target.closest('#enlarge'))scene.setPointerCapture(e.pointerId);
 };
 scene.onpointerup=e=>{
   if(!start)return;
   const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;
   if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4){swiped=true;move(position-Math.sign(dx))}
 };
 scene.onpointercancel=()=>{start=null};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseJourney()});

 setMode(false);
}
let artwork={},prefetch,swiped=false,revision=0,shown=null;
function thumbnail(row){
 const img=el('img','thumb');img.alt='';img.loading='lazy';img.decoding='async';img.src=artwork[row[1]].file;return img;
}
function detailArt(row){
 const block=el('div','detail-art'),art=artwork[row[1]];
 const img=thumbnail(row);img.loading='eager';img.alt=art.label;
 const link=el('a','',art.label+' · 图片出处');link.href=art.url;link.target='_blank';link.rel='noopener noreferrer';
 block.append(img,link);return block;
}
function setupZoom(){
 const dialog=$('photoZoom');
 $('enlarge').onclick=e=>{
   if(swiped&&e.detail){swiped=false;return}
   if(!shown)return;
   pauseJourney();
   const img=dialog.querySelector('img');img.src=shown.file;img.alt=shown.label;
   dialog.querySelector('p').textContent=shown.label;
   dialog.showModal();
 };
 $('zoomClose').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
}
async function switchArt(row){
 const ticket=++revision,art=artwork[row[1]],plate=document.querySelector('.plate');
 const img=$('archivePhoto'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 if(shown===art){plate.classList.add('lit');return}
 const fading=plate.classList.contains('lit');
 plate.classList.remove('lit');
 if(fading)plate.dataset.ready=String(performance.now()+(reduce?0:410));
 if(shown&&!reduce)await wait(85);
 if(ticket!==revision)return;
 const probe=new Image();probe.src=art.file;
 await Promise.all([probe.decode().catch(()=>{}), wait(Math.max(0,Number(plate.dataset.ready||0)-performance.now()))]);
 if(ticket!==revision)return;
 img.src=art.file;img.alt=art.label;plate.style.setProperty('--art','url('+art.file+')');
 $('photoName').textContent=art.label;
 $('photoSource').href=art.url;
 shown=art;
 await img.decode().catch(()=>{});
 if(ticket===revision)requestAnimationFrame(()=>{if(ticket===revision)plate.classList.add('lit')});
}
