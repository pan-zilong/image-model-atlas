'use strict';
const $=id=>document.getElementById(id);
const el=(type,cls,txt)=>{const n=document.createElement(type);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n;};
const modelState={year:'',family:'',limit:20};
let rows=[], lastFocus, params={}, essays={}, chapterRows=[], currentChapter=0;
const families=['全部模型','Qwen-Image','MOSS-Image','Stable Diffusion','FLUX','Midjourney','Niji','SenseNova','Nano Banana','Ideogram','Ming-Image'];
const familiesMatch=(r,f)=>!f||r[1].toLowerCase().replaceAll('-', ' ').includes(f.toLowerCase().replaceAll('-', ' '))||(f==='Stable Diffusion'&&/^SDXL|^SD 3/.test(r[1]));
function filtered(){
 const term=$('query').value.trim().toLowerCase(),access=$('access').value;
 const arr=rows.filter(r=>(!$('direct').checked||reviews[r[1]]?.[0]==='版本反馈')&&(!$('highlights').checked||essays[r[1]])&&(!$('numbers').checked||params[r[1]].status==='已核实数值')&&(!modelState.year||r[0].startsWith(modelState.year))&&familiesMatch(r,modelState.family)&&(!access||(access==='open'?r[3].startsWith('开放权重'):access===r[3]))&&(!term||[...r.slice(0,7),reviews[r[1]]?.[1],params[r[1]].value,params[r[1]].scope,essays[r[1]]?.title||''].join(' ').toLowerCase().includes(term)));
 return $('order').value==='desc'?arr.reverse():arr;
}
function draw(){
 const arr=filtered(),list=$('list');list.replaceChildren();$('count').textContent=arr.length+' / '+rows.length+' 条节点';let yr='';
 for(const row of arr.slice(0,modelState.limit)){
  if(yr!==row[0].slice(0,4)){yr=row[0].slice(0,4);list.append(el('div','yearhead',yr))}
  const btn=el('button','card'),entry=el('div','entry'),meta=el('div','meta');
  meta.append(el('span','tag '+(row[3].startsWith('开放')?'open':''),row[3]),el('span','',row[2]));
  if(essays[row[1]]){btn.classList.add('landmark');meta.prepend(el('span','pin',essays[row[1]].theme==='近期观察'?'◆ 近期观察':'◆ 里程碑'))} const p=params[row[1]];meta.append(el('span','mini-spec',p.value));meta.append(el('span','voiceTag',reviews[row[1]][0]));entry.append(el('strong','',row[1]),meta);btn.append(el('time','date',row[0].replaceAll('-','.')),entry,el('span','arrow','详情'));
  btn.onclick=()=>showModel(row,btn);list.append(btn);
 }
 if(!arr.length){const d=el('div','empty'),reset=el('button','','重置筛选');d.append(el('p','','没有匹配的节点。'),reset);reset.onclick=()=>{$('query').value='';$('access').value='';modelState.family='';modelState.year='';$('highlights').checked=false;$('numbers').checked=false;$('direct').checked=false;refresh()};list.append(d)}
 $('more').hidden=arr.length<=modelState.limit;
 for(const n of document.querySelectorAll('[data-filter]')){const val=modelState[n.dataset.filter]===n.dataset.value;n.classList.toggle('active',val);n.setAttribute('aria-pressed',String(val))}
}
function refresh(){modelState.limit=20;draw()}
function filterButton(label,type,value){
 const b=el('button',type==='year'?'yearbutton':'chip',label);b.dataset.filter=type;b.dataset.value=value;b.onclick=()=>{modelState[type]=value;refresh()};return b;
}
function showModel(row,btn,voice=false){
 lastFocus=btn;const [date,name,org,access,event,capability,meaning,...sources]=row;
 const root=$('inside');root.replaceChildren();const title=el('h2','',name);title.id='modalTitle';
 const p=params[name];root.append(el('div','kicker',date.replaceAll('-','.')+'  /  '+event),title,el('div','meta',org+'　·　'+access),el('h3','','能力方向'),el('p','',capability),el('h3','','历史意义'),el('p','',meaning)); root.insertBefore(detailArt(row),root.querySelector('h3')); root.insertBefore(reviewBlock(row),root.querySelector('h3')); const spec=el('section','specbox');spec.append(el('h3','','参数规模 · '+p.status),el('strong','',p.value),el('p','',p.scope),el('small','','B = 十亿，M = 百万。模型参数、推理步数和显存是三个不同指标。'),refLink('查看规格出处',p.source));root.append(spec);if(essays[name]){const m=essays[name],box=el('section','model-essay');box.append(el('div','pin','◆ '+(m.theme==='近期观察'?'近期观察':'重点导读')),el('h3','',m.title),el('p','',m.story),el('p','',m.practice));root.append(box)}root.append(el('h3','','发布与研究出处'));
 for(const u of sources){if(!/^https:\/\//.test(u))continue;const a=el('a','',new URL(u).hostname.replace(/^www\./,''));a.href=u;a.target='_blank';a.rel='noopener noreferrer';root.append(a)}
 pauseJourney();
 $('details').showModal();$('details').scrollTop=voice?root.querySelector('.voices').offsetTop-48:0;$('close').focus({preventScroll:true});
}
$('close').onclick=()=>$('details').close();$('details').onclick=e=>{if(e.target===$('details')){const b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)e.target.close()}};$('details').onclose=()=>lastFocus?.focus();
function route(scroll){
 const section=location.hash.slice(1);
 const pages=['timeline','archive','guide','milestones','community'];
 const name=pages.includes(section)?section:'timeline';
 for(const id of pages) $(id).hidden=id!==name;
 $('archiveHero').hidden=name!=='archive';
 for(const link of document.querySelectorAll('[data-view]')){
   link.classList.toggle('active',link.dataset.view===name);
   if(link.dataset.view===name) link.setAttribute('aria-current','page');
   else link.removeAttribute('aria-current');
 }
 if(name!=='timeline') pauseJourney();
 if(scroll) window.scrollTo({top:0,behavior:'instant'});
}
window.addEventListener('hashchange',()=>route(true));
$('direct').onchange=refresh;$('highlights').onchange=refresh;$('numbers').onchange=refresh;$('query').oninput=refresh;$('access').onchange=refresh;$('order').onchange=refresh;$('more').onclick=()=>{modelState.limit+=30;draw()};
async function init(){
 const res=await fetch('archive.json');if(!res.ok)throw Error('data');const data=await res.json();reviews=data.reviews;rows=data.rows;artwork=data.artwork;params=data.parameters;essays=data.milestones;chapterRows=rows.filter(r=>essays[r[1]]);setupChapters();setupCommunity();initStudio();
 const totals=Object.values(params).reduce((counts,s)=>{counts[s.status]=(counts[s.status]||0)+1;return counts},{});
 $('coverage').textContent=rows.length+' 个节点中，'+totals['已核实数值']+' 个给出可核实数值，'+totals['底模参考']+' 个给出上游底模参考，'+totals['方法或工作流']+' 个随实现变化。其余 '+(totals['公开数值待查']+totals['待核实'])+' 个暂缺可确认的版本数值。';
 const years=[...new Set(rows.map(r=>r[0].slice(0,4)))].reverse();
 for(const y of ['',...years]){const b=filterButton(y||'全部年份','year',y);b.append(el('span','',y?rows.filter(r=>r[0].startsWith(y)).length:rows.length));$('years').append(b)}
 for(const [i,f] of families.entries())$('chips').append(filterButton(f,'family',i?f:''));
 for(const [i,r] of data.guide.entries()){const d=el('details');d.open=i===0;d.append(el('summary','',r[0]),el('p','',r[1]),el('p','',r[2]));$('guidelist').append(d)}
 $('heroCount').textContent=rows.length;setupJourney();draw();route(true);
}
window.addEventListener('DOMContentLoaded',()=>{
 init().catch(error=>{
  console.error(error);
  $('list').textContent='数据加载失败，请刷新页面重试。';
  $('eraText').textContent='数据加载失败，请刷新页面重试。';
 });
});
// An original parametric wire surface, drawn at the current viewport resolution.
const canvas=$('orb'),context=canvas.getContext('2d');let drift=0;
function renderSurface(){
 const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 const ratio=Math.min(2,window.devicePixelRatio||1);canvas.width=w*ratio;canvas.height=h*ratio;context.scale(ratio,ratio);context.clearRect(0,0,w,h);
 const cx=w*.51,cy=h*.49,s=Math.min(w*.294,h*.388),tau=Math.PI*2;
 context.strokeStyle='#39353e';context.lineWidth=.6;context.setLineDash([2,5]);
 context.beginPath();context.moveTo(w*.04,cy);context.lineTo(w*.95,cy);context.moveTo(cx,h*.06);context.lineTo(cx,h*.92);context.stroke();context.setLineDash([]);
 function pt(i,j){
  const u=i*tau/96,v=j*tau/32;
  const t=.43+.075*Math.cos(3*u+.4),r=1+.13*Math.sin(2*u+.3)+t*Math.cos(v);
  const x=r*Math.cos(u),y=r*Math.sin(u),z=t*Math.sin(v)+.22*Math.cos(2*u-.4);
  const a=.21+drift,b=1.00,c=-.48,xx=x*Math.cos(a)-y*Math.sin(a),yy=x*Math.sin(a)+y*Math.cos(a);
  const py=yy*Math.cos(b)-z*Math.sin(b),pz=yy*Math.sin(b)+z*Math.cos(b);
  return [cx+s*(xx*Math.cos(c)-py*Math.sin(c)),cy+s*(xx*Math.sin(c)+py*Math.cos(c)),pz];
 }
 const grid=Array.from({length:97},(_,i)=>Array.from({length:33},(_,j)=>pt(i,j))),faces=[];
 for(let i=0;i<96;i++)for(let j=0;j<32;j++){const p=[grid[i][j],grid[i+1][j],grid[i+1][j+1],grid[i][j+1]];faces.push({p,z:p.reduce((a,b)=>a+b[2],0)/4,i,j})}
 faces.sort((a,b)=>a.z-b.z);
 for(const {p,z,i,j} of faces){const k=(z+1.5)/3;context.beginPath();context.moveTo(p[0][0],p[0][1]);for(let n=1;n<4;n++)context.lineTo(p[n][0],p[n][1]);context.closePath();context.fillStyle='rgb('+Math.floor(26+26*k)+','+Math.floor(23+14*k)+','+Math.floor(39+32*k)+')';context.fill();context.strokeStyle='rgba(199,171,255,'+(.22+.66*k)+')';context.lineWidth=.67;context.stroke()}
}
new ResizeObserver(renderSurface).observe(canvas);
let queued=false;canvas.onpointermove=e=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;drift=((e.clientX-canvas.getBoundingClientRect().left)/canvas.clientWidth-.5)*.45;if(!queued){queued=true;requestAnimationFrame(()=>{renderSurface();queued=false})}};

function refLink(label,url){
 const a=el('a','source-link',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
}
function setupChapters(){
 chapterRows.forEach((row,index)=>{
  const b=el('button','toc');b.append(el('time','',row[0].slice(0,4)),el('span','',row[1]));
  b.onclick=()=>readChapter(index);$('chapterList').append(b);
  const option=el('option','',row[0].slice(0,4)+' · '+row[1]);option.value=index;$('chapterSelect').append(option);
 });
 $('chapterSelect').onchange=e=>readChapter(Number(e.target.value));readChapter(0);
}
function readChapter(index){
 const row=chapterRows[index],m=essays[row[1]],panel=$('reading'),p=params[row[1]];
 currentChapter=index;$('chapterSelect').value=index;
 [...$('chapterList').children].forEach((b,j)=>{b.setAttribute('aria-pressed',String(j===index))});
 const bar=el('div','reading-meta');bar.append(el('strong','folio',String(index+1).padStart(2,'0')+' / '+chapterRows.length),el('span','',m.theme));
 const h=el('h3','story-title',m.title),by=el('p','byline',row[0].replaceAll('-','.')+'　·　'+row[1]);
 const note=el('div','observation');note.append(el('h4','','从创作者的桌面看'),el('p','',m.practice));
 const param=el('div','spec-inline');param.append(el('small','','参数规模'),el('b','',p.value),el('span','',p.scope),refLink('参数出处',p.source));
 const nav=el('div','read-nav'),prev=el('button','','上一篇'),next=el('button','','下一篇');
 prev.disabled=index===0;next.disabled=index===chapterRows.length-1;
 function step(j,which){readChapter(j);if(matchMedia('(max-width:720px)').matches){$('reading').scrollIntoView({block:'start'});$('reading').setAttribute('tabindex','-1');$('reading').focus({preventScroll:true})}else{const controls=$('reading').querySelectorAll('.read-nav button');controls[controls[which].disabled?1-which:which].focus({preventScroll:true})}}
 prev.onclick=()=>step(index-1,0);next.onclick=()=>step(index+1,1);nav.append(prev,refLink('读原始资料',row[7]),next);
 const more=el('button','crossref','查看社区评价');more.onclick=()=>showModel(row,more,true);panel.replaceChildren(bar,by,h,el('p','story-body',m.story),note,param,more,nav);
}
const communitySteps=[
 {name:'发布底模',head:'先有一套能在本地运行的权重',body:'研究团队训练通用底模，把权重、模型卡与使用条件发布出来。以 SD 1.5 为例，下载后可以离线推理，也可以在许可范围内接着训练。此时你已经能用文字要求一张自行车海报。',what:'交到下一位手里的是模型权重、版本和许可证。',link:'https://huggingface.co/stable-diffusion-v1-5/stable-diffusion-v1-5',label:'SD 1.5 模型卡',model:'Stable Diffusion 1.5'},
 {name:'微调画风',head:'有人把自己的视觉经验写进权重',body:'如果要做一组风格一致的赛事海报，可以换用社区微调的 checkpoint，也可以加载与底模匹配的 LoRA。前者改变整套工作权重，后者用较小的增量记录某些特征，强度还能在推理时调整。',what:'下一位创作者需要知道用哪一代底模、配哪份权重，以及作者如何描述适用范围。',link:'https://huggingface.co/blog/lora',label:'读扩散模型的 LoRA 实例',model:'LoRA 在 SD 中的应用'},
 {name:'约束构图',head:'把倾斜的车架画给模型看',body:'创作者先画好车轮位置和车架斜线，用兼容的 ControlNet 读取边缘图，再把控制信号送给底模。固定这张草图，就能看出换颜色、换材质时，哪些构图关系仍被保留。',what:'此时流通的是控制模型和约束图；只拿到一条提示词，还原不了这张构图。',link:'https://arxiv.org/abs/2302.05543',label:'读 ControlNet 原论文',model:'ControlNet'},
 {name:'分享工作流',head:'把做法也交出去',body:'在 ComfyUI 中，把底模、LoRA、边缘控制、采样器和 VAE 连成节点，保存工作流。另一位设计师加载同一流程，补齐指定模型与自定义节点，再换一张草图。复现中发现的版本差异，还能通过模型卡讨论或仓库 issue 反馈给维护者。',what:'GitHub 常承载代码、问题和修复记录；Hugging Face 常承载权重与模型卡；ComfyUI 负责把这些组件在本地接起来。',link:'https://comfyanonymous.github.io/ComfyUI_examples/controlnet/',label:'查看可加载的控制工作流',model:'Stable Diffusion 1.5'}
];
function setupCommunity(){
 communitySteps.forEach((s,i)=>{const b=el('button','path-step',s.name);b.onclick=()=>readCommunity(i);$('pathbar').append(b)});readCommunity(0);
}
function readCommunity(i){
 const item=communitySteps[i],panel=$('communityStory');
 [...$('pathbar').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 const poster=el('canvas','poster');poster.width=540;poster.height=340;poster.setAttribute('aria-hidden','true');
 const fig=el('div','specimen');fig.append(poster,el('small','','海报构图示意 · '+item.name));
 const copy=el('div','community-copy');copy.append(el('h3','story-title',item.head),el('p','',item.body),el('p','handoff',item.what),refLink(item.label,item.link));
 const related=el('button','crossref','打开相关时间轴节点');related.onclick=()=>showModel(rows.find(r=>r[1]===item.model),related);copy.append(related);
 panel.replaceChildren(fig,copy);drawPoster(poster,i);
}
function drawPoster(canvas,stage){
 const c=canvas.getContext('2d');if(!c)return;
 const ink='#211e2b',paper='#e0d9cd',red=stage?'#a3453c':'#797482';c.fillStyle=paper;c.fillRect(0,0,540,340);
 c.save();c.beginPath();c.rect(18,18,504,304);c.clip();
 c.strokeStyle='#c9c2b6';c.lineWidth=1;
 for(let x=18;x<525;x+=31){c.beginPath();c.moveTo(x,18);c.lineTo(x,322);c.stroke()}
 for(let y=18;y<323;y+=31){c.beginPath();c.moveTo(18,y);c.lineTo(522,y);c.stroke()}
 if(stage>=1){c.fillStyle=red;c.beginPath();c.moveTo(-10,310);c.lineTo(515,120);c.lineTo(550,168);c.lineTo(-10,325);c.fill()}
 const wheel=(x,y,r)=>{c.strokeStyle=ink;c.lineWidth=7;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.stroke();c.lineWidth=1.4;for(let i=0;i<22;i++){const a=i*Math.PI/11;c.beginPath();c.moveTo(x,y);c.lineTo(x+r*Math.cos(a),y+r*Math.sin(a));c.stroke()}};
 wheel(225,211,58);wheel(406,235,68);c.strokeStyle=ink;c.lineWidth=7;c.lineJoin='round';c.lineCap='round';
 for(const points of [[[225,211],[265,142],[300,217],[225,211]],[[265,142],[362,150],[300,217]],[[406,235],[361,141],[352,122],[373,117]],[[265,142],[254,121],[242,120],[269,121]]]){c.beginPath();points.forEach(([x,y],n)=>n?c.lineTo(x,y):c.moveTo(x,y));c.stroke()}
 if(stage>=2){c.strokeStyle='#726390';c.setLineDash([5,4]);c.lineWidth=2;c.strokeRect(32,30,157,76);c.strokeRect(160,108,322,199);c.setLineDash([])}
 c.fillStyle=ink;c.textAlign='left';c.font='bold 32px sans-serif';c.fillText('公路竞速',36,69);c.font='12px monospace';c.fillText('ROAD RACE',38,92);
 if(stage===3){c.fillStyle=ink;c.fillRect(30,270,111,37);c.fillStyle=paper;c.font='bold 13px monospace';c.fillText('RACE  /  01',42,293)}
 c.restore();
}
