(function(){
if(document.getElementById('kfBtn'))return;
var st=document.createElement('style');
st.textContent=".kf-btn{position:fixed;right:14px;top:50%;z-index:9999;width:62px;height:62px;border-radius:50%;background:linear-gradient(135deg,#2AABEE,#2980f0);color:#fff;border:none;box-shadow:0 8px 24px rgba(41,128,240,.5),0 0 0 4px rgba(42,171,238,.12);cursor:pointer;font-family:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;transform:translateY(-50%);animation:kf-float 3s ease-in-out infinite}\n.kf-btn::after{content:\"\";position:absolute;inset:0;border-radius:50%;border:2px solid rgba(42,171,238,.55);animation:kf-pulse 2.2s ease-out infinite;pointer-events:none}\n@keyframes kf-pulse{0%{transform:scale(1);opacity:.7}100%{transform:scale(1.65);opacity:0}}\n@keyframes kf-float{0%,100%{transform:translateY(-50%)}50%{transform:translateY(calc(-50% - 7px))}}\n.kf-btn .kf-label{font-size:11px;font-weight:700;line-height:1;color:#fff}\n.kf-dot{position:absolute;top:3px;right:3px;width:12px;height:12px;border-radius:50%;background:#22c55e;border:2px solid #fff}\n.kf-panel{position:fixed;right:12px;top:50%;bottom:auto;transform:translateY(-50%);z-index:9999;width:min(360px,calc(100vw - 24px));height:min(520px,80vh);background:#fff;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.28);display:none;flex-direction:column;overflow:hidden;font-family:inherit}\n.kf-panel.open{display:flex}\n.kf-head{background:linear-gradient(135deg,#2AABEE,#2980f0);color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px}\n.kf-head .kf-title{font-size:16px;font-weight:700;line-height:1.2}\n.kf-head .kf-sub{font-size:12px;opacity:.9;line-height:1.3}\n.kf-head .kf-x{order:-1;flex-shrink:0;width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.25);border:none;color:#fff;font-size:22px;cursor:pointer;line-height:1;display:flex;align-items:center;justify-content:center;padding:0}\n.kf-body{flex:1;overflow-y:auto;padding:12px;background:#f4f7fc;display:flex;flex-direction:column;gap:8px}\n.kf-msg{max-width:85%;padding:9px 12px;border-radius:14px;font-size:14px;line-height:1.55;word-break:break-word}\n.kf-msg.bot{background:#fff;color:#1f2937;border:1px solid #e5e7eb;align-self:flex-start;border-bottom-left-radius:4px}\n.kf-msg.user{background:#2980f0;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}\n.kf-msg a{color:#1d69d8;text-decoration:underline}.kf-msg a:visited{color:#1d69d8}\n.kf-msg.user a{color:#fff}\n.kf-typing{color:#6b7280;font-size:13px;padding:2px 4px}\n.kf-chips{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px;background:#fff;border-top:1px solid #eef2f7}\n.kf-chip{border:1px solid #2980f0;color:#2980f0;background:#fff;border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer;font-family:inherit}\n.kf-input{display:flex;gap:8px;padding:10px 12px;background:#fff;border-top:1px solid #eef2f7}\n.kf-input input{flex:1;border:1px solid #d1d5db;border-radius:999px;padding:9px 14px;font-size:14px;outline:none;font-family:inherit}\n.kf-input input:focus{border-color:#2980f0}\n.kf-input button{border:none;background:#2980f0;color:#fff;border-radius:999px;padding:9px 16px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit}.kf-wrap{position:fixed;right:10px;top:50%;transform:translateY(-50%);z-index:70;display:flex;flex-direction:column;align-items:center;gap:4px}.kf-label{font-size:11px;font-weight:700;color:#e6a817;background:rgba(255,255,255,.94);padding:2px 7px;border-radius:10px;box-shadow:0 2px 8px rgba(0,0,0,.18);white-space:nowrap;text-shadow:0 0 6px rgba(255,215,0,.8);animation:kfglow 1.6s ease-in-out infinite}@keyframes kfglow{0%,100%{text-shadow:0 0 4px rgba(255,215,0,.55)}50%{text-shadow:0 0 12px rgba(255,215,0,1),0 0 4px rgba(255,180,0,.9)}}.kf-btn{overflow:hidden;position:relative;top:auto;right:auto;width:62px;height:62px;border-radius:50%;background:linear-gradient(135deg,#1a7cff,#0057d9);color:#fff;border:none;cursor:pointer;z-index:70;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;box-shadow:0 4px 16px rgba(0,87,217,.4);font-size:12px;animation:kfpulse 2s infinite;transform:none}.kf-btn img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block}.kf-btn .kf-dot{position:absolute;top:5px;right:7px;width:12px;height:12px;border-radius:50%;background:#22c55e;border:2px solid #fff}.kf-btn::after{display:none}@keyframes kfpulse{0%{box-shadow:0 4px 16px rgba(0,87,217,.4),0 0 0 0 rgba(26,124,255,.35)}70%{box-shadow:0 4px 16px rgba(0,87,217,.4),0 0 0 12px rgba(26,124,255,0)}100%{box-shadow:0 4px 16px rgba(0,87,217,.4),0 0 0 0 rgba(26,124,255,0)}}";
document.head.appendChild(st);
document.body.insertAdjacentHTML('beforeend',"\n<div class=\"kf-wrap\"><button class=\"kf-btn\" id=\"kfBtn\" aria-label=\"在线客服\"><span class=\"kf-dot\"></span><img src=\"/assets/kf-avatar.jpg\" alt=\"在线客服\"></button><div class=\"kf-label\">在线客服</div></div>\n<div class=\"kf-panel\" id=\"kfPanel\">\n<div class=\"kf-head\">\n<div><div class=\"kf-title\">\u5728\u7ebf\u5ba2\u670d</div><div class=\"kf-sub\">\u81ea\u52a8\u56de\u590d \u00b7 \u7b54\u4e0d\u4e0a\u6765\u8f6c\u4eba\u5de5</div></div>\n<button class=\"kf-x\" id=\"kfClose\" aria-label=\"\u5173\u95ed\">\u00d7</button>\n</div>\n<div class=\"kf-body\" id=\"kfBody\"></div>\n<div class=\"kf-chips\" id=\"kfChips\"></div>\n<div class=\"kf-input\">\n<input id=\"kfText\" type=\"text\" placeholder=\"\u8f93\u5165\u95ee\u9898\uff0c\u6bd4\u5982\uff1a\u61c2\u4f60\u4e0b\u8f7d\" autocomplete=\"off\">\n<button id=\"kfSend\">\u53d1\u9001</button>\n</div>\n</div>\n");
(function(){
var SHOP='https://shop.yzdj66.com/shop/BG4W1A97';
var FAKA_BTN='<a data-track="faka" href="'+SHOP+'" target="_blank" style="display:inline-block;background:linear-gradient(135deg,#ff7a18,#ff3d00);color:#fff;font-weight:700;padding:8px 18px;border-radius:999px;text-decoration:none;">👉 购买卡密（自动发货）</a><br>售后 Telegram @ccyy997';
var ORDER='https://shop.yzdj66.com/shop/BG4W1A97';
function appMsg(name, dl, code, extra){
var s=name+'下载地址：<br><a href="'+dl+'" target="_blank">'+dl+'</a>';
if(code){ s+='<br>注册邀请码：'+code+'（复制这个填进去）';}
if(extra){ s+='<br>'+extra;}
s+='<br><br>'+FAKA_BTN;
return s;
}
var APPS=[
{k:['懂你','dongni'], m:function(){return appMsg('懂你','https://dn1.live/?promo_code=226226','226226','苹果安卓都能装');}},
{k:['鲍鱼','baoyu','鲍鱼盒子'], m:function(){return appMsg('鲍鱼','https://13y99.com/#/?&uid=50187039','50187039','');}},
{k:['污贼','乌贼','wuzei'], m:function(){return appMsg('污贼','https://wuzei.app/#/?code=180000','180000','备用地址：<a href="https://www.wz25.xyz/#/?code=180000" target="_blank">wz25.xyz</a>');}},
{k:['橙果','chengguo'], m:function(){return appMsg('橙果TV','https://wwbao.lanzn.com/b01bjfrpmh','226226','里面有安卓和苹果两个安装包；在线看剧不用装：<a href="https://cgsp5.com" target="_blank">cgsp5.com</a>');}},
{k:['小红帽','xiaohongmao'], m:function(){return appMsg('小红帽','https://xhma.club/96085681','','这个不用邀请码');}},
{k:['多彩','duocai'], m:function(){return appMsg('多彩','https://d34yu6bc8ra1ek.cloudfront.net?parent_icode=923961419','','这个不用邀请码');}}
];
function reply(q){
q=(q||'').toLowerCase();
if(/人工|真人|客服|转人工|找人/.test(q)) return '我去叫人工客服，你稍等一下，他一会就回你。也可以直接点这里转人工：<a href="https://t.me/ccyy997" target="_blank">@ccyy997</a>';
for(var i=0;i<APPS.length;i++){ for(var j=0;j<APPS[i].k.length;j++){ if(q.indexOf(APPS[i].k[j].toLowerCase())>=0) return APPS[i].m();}}
if(/下载|安装包|怎么下|在哪下/.test(q)) return '你要下载哪个应用？直接说名字就行：懂你、鲍鱼、污贼、橙果、小红帽、多彩。';
if(/买卡|卡密|购买|充值|多少钱|价格|月卡|季卡|年卡|怎么买/.test(q)) return FAKA_BTN+'<br>月卡、季卡、年卡都有，请联系客服购买，客服会发卡给你。';
if(/查单|订单|查订单|找不到卡|付了款|没收到|付款/.test(q)) return '查单取卡点这里：<a data-track="order" href="'+ORDER+'" target="_blank" style="color:#1d69d8">订单查询</a>，用下单时留的联系方式就能查到卡密。找不到再找客服 @ccyy997。';
if(/安装|怎么装|打不开|闪退|进不去|安装失败/.test(q)) return '先点下载地址把安装包装好，打开注册填邀请码。安卓装不上，先在手机设置里允许安装未知应用；苹果按提示装描述文件。还不行就说一声，我转人工。';
if(/邀请码|邀请|码/.test(q)) return '注册时填的邀请码：懂你 226226，鲍鱼 50187039，污贼 180000，橙果 226226。多彩和小红帽不用邀请码。';
if(/续费|到期|续期|过期/.test(q)) return '没有单独的续期卡，到期了再买一张月卡就行。<br><br>'+FAKA_BTN;
if(/你好|在吗|^hi$|hello|在不在/.test(q)) return '你好，我是盒子客服。想下载哪个应用，直接说名字就行；买卡、查单也可以问我。';
return '这个问题我答不上来，我转给人工客服，你稍等一下。也可以直接点这里转人工：<a href="https://t.me/ccyy997" target="_blank">@ccyy997</a>';
}
var body=document.getElementById('kfBody');
var panel=document.getElementById('kfPanel');
var input=document.getElementById('kfText');
var chipsBox=document.getElementById('kfChips');
/* 点击记数：面板里的发卡/下载链接点一下，发一个记数到咱们自己服务器 */
(function(){
var SITE=(location.hostname||'').replace(/^www\./,'').split('.')[0];
function beacon(ev){try{var u='https://www.box226.com/t.gif?e='+encodeURIComponent(ev)+'&s='+SITE;if(window.fetch){fetch(u,{keepalive:true,mode:'no-cors',credentials:'omit'})}else{new Image().src=u}}catch(e){}}
function evFor(href,a){
if(!href) return '';
if(a&&a.getAttribute&&a.getAttribute('data-track')==='faka') return 'faka';
if(a&&a.getAttribute&&a.getAttribute('data-track')==='order') return 'order';
if(href.indexOf('dn1.live')>=0) return 'dongni';
if(href.indexOf('13y99.com')>=0) return 'baoyu';
if(href.indexOf('114.26.167.234:3306')>=0||href.indexOf('114.26.167.234')>=0||href.indexOf('wz25.xyz')>=0) return 'wuzei';
if(href.indexOf('lanzn.com')>=0) return 'chengguo';
if(href.indexOf('cgsp5.com')>=0) return 'chengguo-watch';
if(href.indexOf('xhma.club')>=0) return 'xiaohongmao';
if(href.indexOf('cloudfront.net')>=0) return 'duocai';
return '';
}
panel.addEventListener('click',function(e){
var a=e.target&&e.target.closest?e.target.closest('a'):null;
if(!a) return;
var ev=evFor(a.href||'',a);
if(ev) beacon(ev);
});
})();
var opened=false;
var RELAY='https://dongnilive1.com/kf';
var SID='s'+Math.random().toString(36).slice(2,12);
var lastPoll=0, pollTimer=null; var escalated=false;
function linkify(t){
t=t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');
return t.replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank">$1</a>');
}
function relayPost(path, data, ok, fail){
try{
var c=new AbortController(); var to=setTimeout(function(){c.abort();}, 6000);
fetch(RELAY+path, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data), signal:c.signal})
.then(function(r){ clearTimeout(to); return r.json(); })
.then(function(j){ if(j && !j.error) ok(j); else fail(); })
.catch(function(){ clearTimeout(to); fail(); });
}catch(e){ fail(); }
}
function startPoll(){
if(pollTimer) return;
pollTimer=setInterval(function(){
if(!panel.classList.contains('open')) return;
fetch(RELAY+'/poll?session='+SID+'&after='+lastPoll)
.then(function(r){ return r.json(); })
.then(function(j){
(j.messages||[]).forEach(function(m){ lastPoll=Math.max(lastPoll, m.id); addMsg(linkify(m.text),'bot'); });
}).catch(function(){});
}, 4000);
}
function addMsg(html, who){
var d=document.createElement('div');
d.className='kf-msg '+who; d.innerHTML=html;
body.appendChild(d); body.scrollTop=body.scrollHeight;
}
function botSay(html){
var t=document.createElement('div');
t.className='kf-typing'; t.textContent='对方正在输入...';
body.appendChild(t); body.scrollTop=body.scrollHeight;
setTimeout(function(){ body.removeChild(t); addMsg(html,'bot');}, 600);
}
function send(text, isChip){
text=(text||'').trim(); if(!text) return;
addMsg(text.replace(/</g,'&lt;'),'user');
input.value='';
startPoll();
relayPost('/message', {session:SID, text:text, chip:!!isChip},
function(j){ if(j.escalated) escalated=true; if(j.reply) botSay(j.reply); },
function(){ if(!escalated||isChip) botSay(reply(text)); });
}
var CHIPS=['懂你下载','鲍鱼下载','污贼下载','橙果TV下载','买卡密','查订单','转人工'];
CHIPS.forEach(function(c){
var b=document.createElement('button');
b.className='kf-chip'; b.textContent=c;
b.onclick=function(){ send(c, true);};
chipsBox.appendChild(b);
});
document.getElementById('kfBtn').onclick=function(){
panel.classList.toggle('open');
if(panel.classList.contains('open') &&!opened){
opened=true;
botSay('你好，我是盒子客服。想下载哪个应用，直接说名字就行；买卡、查单也可以问我。');
}
};
document.getElementById('kfClose').onclick=function(){ panel.classList.remove('open');};
document.getElementById('kfSend').onclick=function(){ send(input.value);};
input.addEventListener('keydown', function(e){ if(e.key==='Enter') send(input.value);});
if(location.hash==='#kf'||/[?&]kf=1/.test(location.search)){document.getElementById('kfBtn').click();}
})();
})();
