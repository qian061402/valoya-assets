/* 瓦洛亚 · 记忆核对 0.2.1 | GitHub 模块 | 只读原型。只读取当前聊天，不请求模型、不写入或注入。
   依赖酒馆助手。兼容依据见 Anima scripts/worldbook_api.js、summary_logic.js 和柏宝书 PUBLIC_API.md。
   只查保存结构、覆盖范围和本次聊天首次核对后的变化，不证明摘要语义正确。 */
// 用法：把本文件放进 valoya-assets 仓库 main 分支根目录。在酒馆助手的角色脚本内写入下面一行。
// import 'https://cdn.jsdelivr.net/gh/qian061402/valoya-assets@main/valoya-memory-check.js';
(() => {
'use strict';
const W=window.parent, D=W.document, key='__valoyaMemoryCheckV01', label='记忆核对';
if(typeof eventOn!=='function'||typeof getButtonEvent!=='function'){
  throw new Error('请把 import 语句放在酒馆助手的脚本编辑器里。')
}
if(typeof appendInexistentScriptButtons==='function'){
  appendInexistentScriptButtons([{name:label,visible:true}]);
}else if(typeof updateScriptButtonsWith==='function'){
  updateScriptButtonsWith(list=>list.some(b=>b.name===label)?list:[...list,{name:label,visible:true}]);
}else if(typeof getScriptButtons!=='function'||!getScriptButtons().some(b=>b.name===label)){
  throw new Error('请更新酒馆助手，或在此脚本中添加“记忆核对”按钮。')
}
if(typeof W[key]==='function')W[key]();
const ctx=()=>W.SillyTavern?.getContext?.();
const helper=()=>W.TavernHelper ?? window.TavernHelper;
const binding=()=>typeof getChatWorldbookName==='function' ? getChatWorldbookName('current') :
  helper()?.getChatWorldbookName?.('current');
const readBook=n=>typeof getWorldbook==='function' ? getWorldbook(n) : helper().getWorldbook(n);
function session(){
  const c=ctx();
  if(!c?.chat?.length || c.groupId!=null && c.groupId!=='') throw Error('请先打开单人聊天。');
  const id=c.chatId||c.getCurrentChatId?.(), who=c.characters?.[c.characterId];
  if(!id || !(who?.name==='诸神长眠之时'||who?.data?.extensions?.valoya_art))
    throw Error('仅在《诸神长眠之时》的聊天里读取。');
  const first=String(c.chat[0]?.mes||'').trim();
  if(!first||/^【(?:瓦洛亚地图|待填\d+)】/.test(first))throw Error('请先选定开场。');
  const book=binding()||'';
  const rows=c.chat;
  let confirmed=-1;
  for(let j=rows.length-1;j>0;j--){const m=rows[j];if(m?.is_user&&!m.is_system&&rowText(m)){confirmed=j-1;break}}
  return {book,id,rows,confirmed,scope:JSON.stringify([who.avatar||who.name,id,book,signature(rowText(rows[0]))])};
}
function rowText(m){
  // 不取其他 swipe 和推理字段。只比较已选正文，不因 Anima 附加的楼层宏而误报。
  return String(m.mes??'').replace(/\{\{ANIMA_STATUS::\d+\}\}/gi,'').trim();
}
// 内存中只留比对标记，不保存整段正文。两个校验值用于检测文本变动，不证明语义一致。
function signature(text){
  let x=2166136261,y=5381;
  for(let j=0;j<text.length;j++){
    const unit=text.charCodeAt(j);x=Math.imul(x^unit,16777619);y=(Math.imul(y,33)^unit);
  }
  return text.length+':'+x+':'+y;
}
function span(s,a,b){
  return signature(JSON.stringify(s.rows.slice(a,b+1).map(m=>[!!m.is_user,m.swipe_id??0,rowText(m)])));
}
function readSlices(entries,s){
  const result=[],seen=new Map(); let count=0,disabled=0,unread=0;
  for(const e of entries){
    if(!/^chapter_\d+$/i.test(e?.name??''))continue;
    if(e.extra?.createdBy!=='anima_summary'||!Array.isArray(e.extra.history)){unread++;continue}
    count++; if(e.enabled===false)disabled++;
    const bodies=new Map();
    for(const m of String(e.content||'').matchAll(/<(\d+(?:_\d+)?)>([\s\S]*?)<\/\1>/g))
      bodies.set(m[1],bodies.has(m[1]) ? null : m[2].trim());
    for(const h of e.extra.history){
      const uid=String(h?.unique_id??h?.index??''), source=h?.source_file||e.extra.source_file;
      const a=h?.range_start,b=h?.range_end, txt=bodies.get(uid);
      const r={uid,a,b,chapter:e.name,source,txt,reason:'',pending:false};
      if(!h?.source_file || source!==s.id)r.reason='来源缺失或属于其他聊天';
      else if(!txt)r.reason='切片缺失、重复或格式不明';
      else if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a<0||b<a||b>=s.rows.length)r.reason='楼层范围待核';
      else if(b===0)r.reason='手动补记或仅含开场';
      else if(b>s.confirmed){r.pending=true;r.reason='仍可重选，尚无后续玩家发言'}
      const k=JSON.stringify([source,uid]);r.k=k;
      if(seen.has(k)){const prev=seen.get(k);prev.reason=r.reason='切片编号重复';prev.pending=r.pending=false}
      seen.set(k,r); result.push(r);
    }
  }
  return {count,disabled,unread,result};
}
function bbs(s){
  const api=W.STBaiBaiBook;
  if(!api?.getSnapshot)return '未检测到可用的只读接口';
  if(s.confirmed<1)return '等待下一条玩家发言';
  try{
    const p=api.getSnapshot({floor:s.confirmed,at:'after'});
    if(p?.apiVersion!==1||p.chat?.id!==s.id||p.point?.upToExclusive!==s.confirmed+1)return '版本、聊天或楼层不匹配，已跳过';
    const f=p.coverage?.missingAiFloors;
    return '截至 '+s.confirmed+' 楼，'+(p.coverage?.complete===true?'覆盖完整':f?.length?'缺少 '+f.length+' 楼摘要':'覆盖情况待核')+'。未合并至 Anima。';
  }catch{return '接口暂时不可用'}
}
let host,box,out,last=null,version=0,timer;
const removers=[];
function reset(){last=null;close()}
function close(){
  version++;clearTimeout(timer);
  host?.remove();host=box=out=undefined;
}
function add(p,t,txt,cl){
  const el=D.createElement(t);if(txt!=null)el.textContent=txt;
  if(cl)el.className=cl;p.append(el);return el;
}
function change(){
  if(!host)return;
  version++;out.replaceChildren();add(out,'p','聊天或总结有变化，请重新核对。');
}
function notify(n){
  if(!host)return;
  try{if(n&&n!==session().book)return}catch{close();return}
  clearTimeout(timer);timer=setTimeout(change,150);
}
function render(s,data,other){
  out.replaceChildren();
  const {result,count,disabled,unread}=data;
  if(last&&last.scope!==s.scope)last=null;
  const now=new Map(last?.items),spans=new Map(),seen=new Set(); let fresh=0,edits=0,missing=0;
  for(const r of result){
    if(r.reason && !r.pending)continue;
    const range=[r.a,r.b].join('-');
    if(!spans.has(range))spans.set(range,span(s,r.a,r.b));
    const text=spans.get(range),prev=last?.items.get(r.k),txt=signature(r.txt);
    const suspect=!!prev && prev.txt===txt && (prev.suspect||prev.text!==text||prev.range!==range);
    if(suspect)r.reason='原楼已变，摘要未变';
    const ok=!r.reason;
    if(last && ok){
      if(!prev||prev.pending||prev.absent)fresh++;
      else if(prev.txt!==txt||prev.range!==range)edits++;
    }
    seen.add(r.k);
    now.set(r.k,{text,range,txt,suspect,pending:r.pending,absent:false,ok});
  }
  // 楼层刚被删除时，留住旧标记，以免新回复复用楼号时误判旧摘要。
  if(last)for(const [k,prev] of last.items)if(!seen.has(k)){
    if(!prev.absent)missing++;
    now.set(k,{...prev,absent:true});
  }
  const ok=result.filter(r=>!r.reason),bad=result.filter(r=>r.reason);
  add(out,'p',s.confirmed>=1?'你上次发言前的剧情到第 '+s.confirmed+' 楼。':'还没有可核对的回复。');
  add(out,'h3','Anima');
  add(out,'p',s.book?count+' 个章节，其中 '+disabled+' 个已关闭。':'当前聊天未绑定世界书。');
  if(unread)add(out,'p',unread+' 个同名条目无法确认来源或格式，已跳过。','warn');
  add(out,'strong',ok.length+' 段可定位　'+bad.length+' 段待核');
  if(last)add(out,'p','本次核对，新增 '+fresh+'，改写 '+edits+'，移出 '+missing+'。');
  if(bad.length){
    const reasons=new Map();for(const r of bad)reasons.set(r.reason,1+(reasons.get(r.reason)||0));
    for(const [why,n] of reasons)add(out,'p',why+' × '+n,'warn');
  }
  if(ok.length){
    const detail=add(out,'details');add(detail,'summary','查看最近三段的编号和楼层');
    for(const r of ok.sort((x,y)=>y.b-x.b||y.a-x.a||y.uid.localeCompare(x.uid,'en',{numeric:true})).slice(0,3))
      add(detail,'p',r.chapter+' · #'+r.uid+'　'+r.a+'–'+r.b+' 楼');
  }
  add(out,'h3','柏宝书');add(out,'p',other);
  add(out,'p','关面板后保留本次比对标记。切聊天或刷新后重置。首次核对无法判断此前的改动。','note');
  last={scope:s.scope,items:now};
}
async function inspect(){
  const ticket=++version;clearTimeout(timer);
  out.replaceChildren();add(out,'p','正在读取当前聊天…');
  try{
    const start=session();
    if(last?.scope!==start.scope)last=null;
    let entries=[];
    try{if(start.book)entries=await readBook(start.book)}
    catch{entries=null}
    if(!host||ticket!==version)return;
    const s=session();
    if(s.scope!==start.scope){reset();return}
    if(!Array.isArray(entries)){
      out.replaceChildren();
      add(out,'p','Anima 聊天世界书读取失败。','warn');
      add(out,'h3','柏宝书');add(out,'p',bbs(s));return;
    }
    const data=readSlices(entries,s);
    render(s,data,bbs(s));
  }catch(e){
    if(!host||ticket!==version)return;
    out.replaceChildren();
    add(out,'p',/^(请先|仅在)/.test(e?.message||'')?e.message:'读取失败，请检查酒馆助手和聊天世界书绑定。','warn');
  }
}
function open(){
  if(host){close();return}
  host=add(D.body,'div');host.id='valoya-memory-readonly';
  const root=host.attachShadow({mode:'open'});
  add(root,'style',`
    :host{all:initial}*{box-sizing:border-box}
    .back{position:fixed;inset:0;z-index:2147483600;display:grid;place-items:center;padding:16px;background:#060509aa;color:#eee6dc;font:15px/1.65 system-ui,sans-serif}
    section{max-height:82vh;max-height:82dvh;overflow:auto;overscroll-behavior:contain;background:#171619;width:min(100%,410px);padding:18px;border:1px solid #ab9167;border-radius:9px;box-shadow:0 10px 60px #0008}
    header{display:flex;align-items:center;justify-content:space-between}
    h2,h3{font:500 20px/1.4 serif;color:#efd5a6;margin:0}
    h3{margin:16px 0 5px;padding-top:11px;border-top:1px solid #4d443b;font-size:17px}
    p,details{margin:7px 0;overflow-wrap:anywhere}summary,button{cursor:pointer;color:#eaca93}
    button{border:1px solid #9b8665;background:#211e1d;padding:8px 12px;border-radius:5px;font:inherit}
    .check{background:#e4c89d;color:#191617;width:100%;margin-top:10px}
    .warn{color:#ffba99}.note{font-size:13px;color:#bdb6b0}
  `);
  box=add(root,'div',null,'back');const main=add(box,'section');
  main.setAttribute('role','dialog');main.setAttribute('aria-label',label);
  const h=add(main,'header');add(h,'h2','瓦洛亚 · 记忆核对');
  const done=add(h,'button','关闭');done.onclick=close;
  add(main,'p','只读检测　·　不发送消息，不调用模型','note');
  out=add(main,'div');out.setAttribute('aria-live','polite');
  add(main,'button','重新核对','check').onclick=inspect;
  box.onclick=e=>{if(e.target===box)close()};
  box.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();close()}};
  done.focus();inspect();
}
function stop(){
  reset();
  window.removeEventListener?.('pagehide',stop);
  for(const fn of removers.splice(0))try{fn()}catch{}
  if(W[key]===stop)delete W[key];
}
W[key]=stop;
function listen(ev,fn){if(!ev)return;const sub=eventOn(ev,fn);removers.push(()=>typeof sub==='function'?sub():sub?.stop?.())}
listen(getButtonEvent(label),open);
const events=typeof tavern_events==='undefined'?{}:tavern_events;
listen(events.CHAT_CHANGED,reset);
for(const k of ['MESSAGE_SENT','MESSAGE_RECEIVED','MESSAGE_SWIPED','MESSAGE_SWIPE_DELETED','MESSAGE_EDITED','MESSAGE_UPDATED','MESSAGE_DELETED'])listen(events[k],change);
listen(events.WORLDINFO_UPDATED,notify);
function summary(){notify()}
D.addEventListener('anima_summary_written',summary);
W.addEventListener('st-baibai-book:changed',summary);
removers.push(()=>D.removeEventListener('anima_summary_written',summary),()=>W.removeEventListener('st-baibai-book:changed',summary));
window.addEventListener('pagehide',stop,{once:true});
})();
