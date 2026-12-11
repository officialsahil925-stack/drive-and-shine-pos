var PRESETS={
  auto:{name:'DRIVE & SHINE',sub:'CAR & BIKE DETAILING STUDIO',addr:'Balitikuri, Near HP Petrol Pump, Howrah | Ph: 6292070697',logo:'car',col:'#d4af37',itemLbl:'Vehicle Model / Reg No.',split:'1',soc:'@driveandshine.studio'},
  salon:{name:'LUXE SALON & SPA',sub:'HAIR • SKIN • GROOMING STUDIO',addr:'Howrah | Ph: 9800000000',logo:'salon',col:'#d4af37',itemLbl:'Stylist / Service Note',split:'0',soc:'@luxesalon'},
  gym:{name:'IRON PULSE FITNESS',sub:'STRENGTH & TRANSFORMATION CLUB',addr:'Howrah | Ph: 9800000000',logo:'gym',col:'#10b981',itemLbl:'Plan Duration / Batch',split:'0',soc:'@ironpulse'},
  clinic:{name:'CAREPLUS CLINIC',sub:'CONSULTATION & DIAGNOSTICS',addr:'Howrah | Ph: 9800000000',logo:'clinic',col:'#3b82f6',itemLbl:'Patient Age / Ref',split:'0',soc:'@careplus'},
  store:{name:'ROYAL TRADERS',sub:'PREMIUM RETAIL & BILLING',addr:'Howrah | Ph: 9800000000',logo:'store',col:'#ef4444',itemLbl:'Item / Order Ref',split:'0',soc:'@royaltraders'}
};
var DEFAULTS=[{"n":"Glass Clean / Water-Spot - Car","r":299,"pw":0,"ch":30,"mt":20,"lb":50},{"n":"Bike Express Gloss Polish - Bike","r":399,"pw":80,"ch":50,"mt":20,"lb":80},{"n":"Bike Full Rubbing & Polish - Bike","r":599,"pw":80,"ch":90,"mt":40,"lb":130},{"n":"Bike 9H Ceramic Coating - Bike","r":2499,"pw":80,"ch":500,"mt":120,"lb":350},{"n":"Headlight Restoration (Pair) - Hatchback","r":799,"pw":0,"ch":70,"mt":50,"lb":150},{"n":"Headlight Restoration (Pair) - Sedan","r":899,"pw":0,"ch":70,"mt":50,"lb":150},{"n":"Headlight Restoration (Pair) - SUV","r":999,"pw":0,"ch":80,"mt":60,"lb":180},{"n":"Deep Interior Vacuum & Spa - Hatchback","r":1099,"pw":0,"ch":110,"mt":60,"lb":200},{"n":"Deep Interior Vacuum & Spa - Sedan","r":1299,"pw":0,"ch":130,"mt":70,"lb":250},{"n":"Deep Interior Vacuum & Spa - SUV","r":1599,"pw":0,"ch":160,"mt":80,"lb":300},{"n":"Express Gloss Polish - Hatchback","r":1299,"pw":250,"ch":120,"mt":80,"lb":200},{"n":"Express Gloss Polish - Sedan","r":1599,"pw":250,"ch":140,"mt":90,"lb":250},{"n":"Express Gloss Polish - SUV","r":1899,"pw":250,"ch":170,"mt":100,"lb":300},{"n":"Machine Rubbing & Swirl Removal - Hatchback","r":2199,"pw":250,"ch":220,"mt":130,"lb":350},{"n":"Machine Rubbing & Swirl Removal - Sedan","r":2599,"pw":250,"ch":260,"mt":150,"lb":400},{"n":"Machine Rubbing & Swirl Removal - SUV","r":3199,"pw":250,"ch":320,"mt":180,"lb":500},{"n":"Full Combo (Rubbing + Polish + Interior) - Hatchback","r":2999,"pw":250,"ch":330,"mt":170,"lb":500},{"n":"Full Combo (Rubbing + Polish + Interior) - Sedan","r":3599,"pw":250,"ch":380,"mt":200,"lb":600},{"n":"Full Combo (Rubbing + Polish + Interior) - SUV","r":4399,"pw":250,"ch":450,"mt":250,"lb":750},{"n":"Teflon / Paint Sealant - Hatchback","r":3499,"pw":250,"ch":400,"mt":180,"lb":550},{"n":"Teflon / Paint Sealant - Sedan","r":4199,"pw":250,"ch":460,"mt":210,"lb":650},{"n":"Teflon / Paint Sealant - SUV","r":4999,"pw":250,"ch":550,"mt":250,"lb":750},{"n":"9H Ceramic Coating (1-2 Yr) - Hatchback","r":8999,"pw":250,"ch":1800,"mt":450,"lb":1200},{"n":"9H Ceramic Coating (1-2 Yr) - Sedan","r":10499,"pw":250,"ch":2100,"mt":500,"lb":1400},{"n":"9H Ceramic Coating (1-2 Yr) - SUV","r":12999,"pw":250,"ch":2500,"mt":550,"lb":1600},{"n":"Graphene Coating (3-5 Yr) - Hatchback","r":12999,"pw":250,"ch":2400,"mt":500,"lb":1500},{"n":"Graphene Coating (3-5 Yr) - Sedan","r":14999,"pw":250,"ch":2800,"mt":550,"lb":1700},{"n":"Graphene Coating (3-5 Yr) - SUV","r":17999,"pw":250,"ch":3400,"mt":650,"lb":2000},{"n":"TPU PPF Paint Protection - Partial / Full","r":25000,"pw":250,"ch":9000,"mt":800,"lb":3000}];
var pkgMap={},pkgList=[],shownPkgs=[],curSeg='All',curRoute='home';
var brand=Object.assign({pin:'2060',locked:'0',bkHold:'',bkName:'',bkAcc:'',bkIfsc:''},PRESETS.auto);
var cfg={upiId:'',reviewUrl:'',reportEmail:'',sheetUrl:'',autoReport:false};
var dashData=null,jobFilter='all',partyKeys=[],partyMap={},lastInv='',lastPng='',lastInvNo='DS-BILL',lastPhone='',photos={before:'',after:''},assets={logo:'',qr:''},defPrompt=null;

function $(id){return document.getElementById(id);}
function lsGet(k){try{return localStorage.getItem(k)||'';}catch(e){return '';}}
function lsSet(k,v){try{localStorage.setItem(k,v);return true;}catch(e){return false;}}
function lsDel(k){try{localStorage.removeItem(k);}catch(e){}}
function lsJson(k){try{var v=lsGet(k);return v?JSON.parse(v):null;}catch(e){return null;}}
function fmt(n){return '₹'+Number(n||0).toLocaleString('en-IN');}
function esc(s){var d=document.createElement('div');d.textContent=String(s||'');return d.innerHTML;}
function cleanPhone(p){var d=String(p||'').replace(/\D/g,'');return d.length>=10?d.slice(-10):'';}
function waDirectUrl(ph,txt){var c=cleanPhone(ph);return (c?('https://api.whatsapp.com/send?phone=91'+c+'&text='):'https://api.whatsapp.com/send?text=')+encodeURIComponent(txt);}
function toast(m){var t=$('toast');t.innerText=m;t.style.display='block';setTimeout(function(){t.style.display='none';},3000);}
function tog(id){var e=$(id);e.style.display=(e.style.display==='block')?'none':'block';}
function hidePayModal(){$('payModal').style.display='none';}
function closePayModal(e){if(e&&e.target===$('payModal'))hidePayModal();}

function go(rt){
  curRoute=rt;
  document.querySelectorAll('.route').forEach(function(el){el.classList.remove('act');});
  document.querySelectorAll('.nb').forEach(function(el){el.classList.remove('act');});
  var sec=$('rt-'+rt);if(sec)sec.classList.add('act');
  var nb=$('nav-'+rt);if(nb)nb.classList.add('act');
  if(location.hash.indexOf('#cfg=')!==0&&location.hash!=='#/'+rt){try{history.replaceState(null,'','#/'+rt);}catch(e){}}
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',function(){var r=(location.hash||'').replace('#/','');if($('rt-'+r))go(r);});
if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').catch(function(){});}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();defPrompt=e;$('instBtn').style.display='inline-block';});
function doInstall(){if(!defPrompt)return;defPrompt.prompt();defPrompt.userChoice.then(function(){defPrompt=null;$('instBtn').style.display='none';});}

function getGasUrl(){return lsGet('DS_GAS_URL').trim();}
function apiCall(action,payload){
  var u=getGasUrl();
  if(!u)return Promise.reject(new Error('Apps Script URL missing'));
  if(u.indexOf('/exec')===-1)return Promise.reject(new Error('URL /exec par end hona chahiye'));
  return fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:action,payload:payload||{}}),redirect:'follow'})
    .then(function(r){return r.text();})
    .then(function(txt){
      if(!txt)throw new Error('Empty response from Apps Script');
      if(txt.trim().charAt(0)==='<')throw new Error('Apps Script HTML error — Deploy > Anyone check karo');
      var data=JSON.parse(txt);
      if(data&&data.ok===false)throw new Error(data.error||'Server error');
      return data;
    });
}

function logoSvg(type,col){
  if(type==='salon')return '<svg width="42" height="32" viewBox="0 0 40 32" fill="none"><circle cx="10" cy="10" r="5" stroke="'+col+'" stroke-width="2.5"/><circle cx="10" cy="22" r="5" stroke="'+col+'" stroke-width="2.5"/><path d="M14 12 L34 24 M14 20 L34 8" stroke="'+col+'" stroke-width="2.5" stroke-linecap="round"/></svg>';
  if(type==='gym')return '<svg width="46" height="32" viewBox="0 0 44 28" fill="none"><rect x="4" y="6" width="5" height="16" rx="2" fill="'+col+'"/><rect x="35" y="6" width="5" height="16" rx="2" fill="'+col+'"/><path d="M9 14 H35" stroke="'+col+'" stroke-width="3.5"/></svg>';
  if(type==='clinic')return '<svg width="36" height="32" viewBox="0 0 32 32" fill="none"><rect x="13" y="4" width="6" height="24" rx="2" fill="'+col+'"/><rect x="4" y="13" width="24" height="6" rx="2" fill="'+col+'"/></svg>';
  if(type==='store')return '<svg width="38" height="32" viewBox="0 0 36 30" fill="none"><path d="M4 11 L8 4 H28 L32 11 Z" fill="'+col+'"/><rect x="6" y="12" width="24" height="14" stroke="'+col+'" stroke-width="2.5"/></svg>';
  return '<svg width="68" height="34" viewBox="0 0 180 72" fill="none"><path d="M10 48 C30 28, 64 12, 108 12 C136 12, 156 22, 172 38 L160 42 C145 28, 125 20, 102 20 C68 20, 42 32, 22 49 Z" fill="'+col+'"/><path d="M58 28 C80 19, 112 19, 134 29 L120 33 C102 26, 80 26, 62 33 Z" fill="#f7e39c"/><path d="M18 53 L162 53" stroke="'+col+'" stroke-width="3.5" stroke-linecap="round"/><path d="M42 59 L138 59" stroke="#f7e39c" stroke-width="2" stroke-linecap="round"/></svg>';
}

function loadAssets(){
  assets.logo=lsGet('DS_LOGO_IMG');assets.qr=lsGet('DS_QR_IMG');
  $('logoTh').src=assets.logo||'';$('logoTh').style.display=assets.logo?'block':'none';$('clrLogo').style.display=assets.logo?'inline-block':'none';
  $('qrTh').src=assets.qr||'';$('qrTh').style.display=assets.qr?'block':'none';$('clrQr').style.display=assets.qr?'inline-block':'none';
}
function upAsset(inp,kind){
  var f=inp.files&&inp.files[0];if(!f)return;
  var rd=new FileReader();
  rd.onload=function(ev){
    var im=new Image();
    im.onload=function(){
      var max=kind==='logo'?240:280,w=im.width,h=im.height;
      if(w>max||h>max){if(w>h){h=Math.round(h*max/w);w=max;}else{w=Math.round(w*max/h);h=max;}}
      var c=document.createElement('canvas');c.width=w;c.height=h;
      var cx=c.getContext('2d');
      if(kind==='qr'){cx.fillStyle='#fff';cx.fillRect(0,0,w,h);}
      cx.drawImage(im,0,0,w,h);
      var data=kind==='qr'?c.toDataURL('image/jpeg',0.85):c.toDataURL('image/png');
      assets[kind]=data;
      if(!lsSet(kind==='logo'?'DS_LOGO_IMG':'DS_QR_IMG',data))toast('Phone storage full — chhoti photo select karein');
      else{loadAssets();applyBrand(false);toast((kind==='logo'?'Brand Logo':'Official QR')+' saved on phone!');}
    };im.src=ev.target.result;
  };rd.readAsDataURL(f);
}
function clrAsset(kind){assets[kind]='';lsDel(kind==='logo'?'DS_LOGO_IMG':'DS_QR_IMG');loadAssets();applyBrand(false);toast('Removed!');}

function fillStudioInputs(){
  $('bName').value=brand.name||'';$('bSub').value=brand.sub||'';$('bAddr').value=brand.addr||'';
  $('bLogo').value=brand.logo||'car';$('bCol').value=brand.col||'#d4af37';
  $('bItemLbl').value=brand.itemLbl||'Vehicle Model / Reg No.';$('bSplit').value=brand.split||'1';
  $('bSoc').value=brand.soc||'';$('bPin').value=brand.pin||'2060';
  $('bkHold').value=brand.bkHold||'';$('bkName').value=brand.bkName||'';$('bkAcc').value=brand.bkAcc||'';$('bkIfsc').value=brand.bkIfsc||'';
  $('sGas').value=getGasUrl();$('sUpi').value=cfg.upiId||'';$('sRev').value=cfg.reviewUrl||'';
  $('sEmail').value=cfg.reportEmail||'';$('sUrl').value=cfg.sheetUrl||'';
  $('trigBtn').innerText=cfg.autoReport?'Auto Report: ON':'9:30 PM Auto Report';
}

function applyClientModeUI(){
  var locked=brand.locked==='1';
  $('adminAllControls').style.display=locked?'none':'block';
  $('clientLockedView').style.display=locked?'block':'none';
  $('billMenuBtn').style.display=locked?'none':'inline-block';
  $('modeTitle').innerText=locked?'Client Shop Mode (Admin Locked)':'Master Admin Mode (Unlocked)';
  $('modeSub').innerText=locked?'Sabhi settings Admin PIN se protected hain.':'Client ke phone par lock karne par woh khud Logo, QR, Bank ya Rates change nahi kar payega.';
  $('lockBtn').innerText=locked?'Admin Unlock':'Lock For Client';
  $('roleBadge').innerText=locked?'Client Locked':'Master Mode';
  if(locked){
    var rows=[['Shop Name',brand.name],['Location',brand.addr],['UPI ID',cfg.upiId||'Not Set'],['Bank A/C',brand.bkAcc?(brand.bkName+' • '+brand.bkAcc+' ('+brand.bkIfsc+')'):'Not Set'],['Official QR',assets.qr?'Active & Verified':'Not Uploaded'],['Review Link',cfg.reviewUrl?'Connected':'Not Set']];
    $('lockedSummary').innerHTML=rows.map(function(r){return '<div class="lock-row"><span style="color:var(--mut)">'+esc(r[0])+'</span><b style="color:#fff">'+esc(r[1])+'</b></div>';}).join('');
  }
}
function toggleClientLock(){
  if(brand.locked==='1'){$('modeSub').innerHTML='Enter Master PIN: <input id="pinTry" type="password" maxlength="6" style="width:105px;display:inline-block;padding:5px 8px;margin:0 4px"> <button type="button" class="smb" onclick="verifyPin()">Unlock</button>';return;}
  brand.pin=$('bPin').value.trim()||brand.pin||'2060';brand.locked='1';lsSet('DS_BRAND',JSON.stringify(brand));applyClientModeUI();toast('Locked for Client! PIN: '+brand.pin);
}
function verifyPin(){var v=($('pinTry')?$('pinTry').value.trim():'');if(v===(brand.pin||'2060')){brand.locked='0';lsSet('DS_BRAND',JSON.stringify(brand));applyClientModeUI();toast('Master Admin Unlocked!');}else toast('Wrong PIN!');}

function copyClientLink(){
  var pack={g:getGasUrl(),b:{name:$('bName').value.trim(),sub:$('bSub').value.trim(),addr:$('bAddr').value.trim(),logo:$('bLogo').value,col:$('bCol').value,itemLbl:$('bItemLbl').value.trim(),split:$('bSplit').value,soc:$('bSoc').value.trim(),bkHold:$('bkHold').value.trim(),bkName:$('bkName').value.trim(),bkAcc:$('bkAcc').value.trim(),bkIfsc:$('bkIfsc').value.trim(),locked:'1',pin:$('bPin').value.trim()||'2060'},u:$('sUpi').value.trim(),r:$('sRev').value.trim()};
  var url=location.origin+location.pathname+'#cfg='+encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(pack)))));
  if(navigator.clipboard)navigator.clipboard.writeText(url).catch(function(){});
  window.open(waDirectUrl('','Aapka Custom Digital Billing & Google Review App update/ready hai! Is link ko Chrome me khol kar Install App dabao:\n'+url),'_blank');
  toast('Remote Client Push Link copied!');
}
function checkHashCfg(){
  if(location.hash.indexOf('#cfg=')!==0)return;
  try{
    var obj=JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(location.hash.slice(5))))));
    if(obj.g)lsSet('DS_GAS_URL',obj.g);
    if(obj.b){brand=Object.assign({},brand,obj.b);lsSet('DS_BRAND',JSON.stringify(brand));}
    if(obj.u||obj.r){if(obj.u)cfg.upiId=obj.u;if(obj.r)cfg.reviewUrl=obj.r;lsSet('DS_CFG',JSON.stringify(cfg));}
    history.replaceState(null,'',location.pathname);toast('Remote Admin Update Applied!');
  }catch(e){}
}

function applyBrand(syncInputs){
  document.documentElement.style.setProperty('--ac',brand.col||'#d4af37');
  $('hdrLogo').innerHTML=assets.logo?('<img src="'+assets.logo+'" alt="Brand Logo">'):logoSvg(brand.logo||'car',brand.col||'#d4af37');
  var nm=(brand.name||'DRIVE & SHINE').toUpperCase();
  $('hdrTitle').innerHTML=nm.indexOf('&')>-1?nm.replace('&','<span class="ac">&amp;</span>'):esc(nm);
  $('hdrSub').innerText=(brand.addr||'Balitikuri, Howrah').split('|')[0].trim()+' • Flagship OS';
  $('heroMotto').innerText=(brand.sub||'CLEANER • SHINIER • LONGER').toUpperCase();
  $('heroLoc').innerText=(brand.addr||'Balitikuri, Near HP Petrol Pump, Howrah').split('|')[0].trim();
  $('lblVeh').innerText=(brand.itemLbl||'Vehicle Model / Reg No.')+' *';
  $('hProfLbl').innerText=brand.split==='0'?'Aaj Billed Profit':'Aaj Billed Profit (50%)';
  if(syncInputs!==false)fillStudioInputs();
  applyClientModeUI();
}
function applyPreset(k){if(!PRESETS[k])return;brand=Object.assign({},brand,PRESETS[k]);lsSet('DS_BRAND',JSON.stringify(brand));applyBrand(true);toast('Preset loaded: '+brand.name+' — Save dabayein');}
function shareBrandCard(){
  var txt='*'+(brand.name||'DRIVE & SHINE')+'* — '+(brand.sub||'CAR & BIKE DETAILING STUDIO')+'\nLocation: '+(brand.addr||'Balitikuri, Near HP Petrol Pump, Howrah | Ph: 6292070697')+'\nServices: Machine Polishing, Rubbing, Interior Spa, Headlight Restoration, Ceramic & PPF'+(brand.soc?'\nInstagram: '+brand.soc:'')+(cfg.reviewUrl?'\nGoogle Maps & Reviews: '+cfg.reviewUrl:'');
  window.open(waDirectUrl('',txt),'_blank');
}

function setSeg(seg){curSeg=seg;['All','Bike','Hatchback','Sedan'].forEach(function(k){$('sg-'+k).className='seg'+(k===seg?' on':'');});renderSvcCards();}
function renderSvcCards(){
  var box=$('svcCards');if(!box)return;
  shownPkgs=pkgList.filter(function(it){if(curSeg==='All')return true;if(curSeg==='Sedan')return it.n.indexOf('Sedan')>-1||it.n.indexOf('SUV')>-1;return it.n.indexOf(curSeg)>-1;}).slice(0,14);
  var curVal=$('pkg').value;
  box.innerHTML=shownPkgs.map(function(it,idx){var parts=it.n.split(' - '),on=(curVal===it.n)?' on':'';return '<div class="scard'+on+'" onclick="pickCardIdx('+idx+')"><div class="scard-t">'+esc(parts[0])+'<div class="sub" style="margin-top:2px">'+esc(parts[1]||'')+'</div></div><div class="scard-p">'+fmt(it.r)+'</div></div>';}).join('');
}
function pickCardIdx(idx){var it=shownPkgs[idx];if(!it)return;$('pkg').value=it.n;onPkgChange();}
function buildMenu(list){
  pkgList=list;var p=$('pkg'),a=$('addon'),cp=p.value,ca=a.value;pkgMap={};
  p.innerHTML='<option value="CUSTOM">-- Custom Service / Apna Rate Daalo --</option>';a.innerHTML='<option value="None">None (₹0)</option>';
  list.forEach(function(it){if(!it||!it.n)return;pkgMap[it.n]=it;p.add(new Option(it.n+' — '+fmt(it.r),it.n));a.add(new Option(it.n+' (+'+fmt(it.r)+')',it.n));});
  if(cp&&(cp==='CUSTOM'||pkgMap[cp]))p.value=cp;if(ca&&(ca==='None'||pkgMap[ca]))a.value=ca;
  renderSvcCards();
}
function syncCosts(){var p1=pkgMap[$('pkg').value]||null,p2=pkgMap[$('addon').value]||null,pwYes=$('preWash').value==='Yes';$('pwCost').value=pwYes?(p1?p1.pw:250):0;$('chemCost').value=(p1?p1.ch:0)+(p2?p2.ch:0);$('maintCost').value=(p1?p1.mt:0)+(p2?p2.mt:0);$('labCost').value=(p1?p1.lb:0)+(p2?p2.lb:0);calc();}
function onPkgChange(){var p1=pkgMap[$('pkg').value]||null;if(p1)$('customRate').value=p1.r;syncCosts();renderSvcCards();}
function onAddonChange(){var p2=pkgMap[$('addon').value]||null;$('addonRate').value=p2?p2.r:0;syncCosts();}
function syncPreWash(){var p1=pkgMap[$('pkg').value]||null;$('pwCost').value=($('preWash').value==='Yes')?(p1?p1.pw:250):0;calc();}
function onPayStatus(){$('paidRow').style.display=($('paymentStatus').value==='Advance / Partial')?'block':'none';calc();}
function calc(){
  var r1=Number($('customRate').value)||0,r2=Number($('addonRate').value)||0,disc=Number($('discount').value)||0,sub=r1+r2,fin=Math.max(0,sub-disc),st=$('paymentStatus').value;
  var paid=st==='Full Paid'?fin:(st==='Pending'?0:Math.min(fin,Math.max(0,Number($('amtPaid').value)||0))),due=Math.max(0,fin-paid);
  var cost=(Number($('pwCost').value)||0)+(Number($('chemCost').value)||0)+(Number($('maintCost').value)||0)+(Number($('labCost').value)||0)+(Number($('extraExpense').value)||0),prof=fin-cost;
  $('subShow').innerText=fmt(sub);$('discShow').innerText='-'+fmt(disc);$('finShow').innerText=fmt(fin);$('costShow').innerText='Est. Cost: '+fmt(cost);
  $('profShow').innerText=brand.split==='0'?('Net Profit: '+fmt(prof)):('Profit: '+fmt(prof)+' (50%: '+fmt(Math.round(prof/2))+')');
  var ds=$('dueShow');if(st!=='Full Paid'){ds.style.display='flex';ds.innerHTML='<span>Paid Today: '+fmt(paid)+'</span><span>Due: '+fmt(due)+'</span>';}else ds.style.display='none';
  return {r1:r1,r2:r2,sub:sub,disc:disc,fin:fin,paid:paid,due:due,cost:cost,prof:prof};
}
function prepImg(inp,key){
  var f=inp.files&&inp.files[0],stEl=$(key==='before'?'stBefore':'stAfter');if(!f){photos[key]='';stEl.innerText='None';return;}
  var rd=new FileReader();rd.onerror=function(){photos[key]='';stEl.innerText='Skipped';};
  rd.onload=function(ev){var im=new Image();im.onerror=function(){photos[key]='';stEl.innerText='Skipped';};im.onload=function(){var max=900,w=im.width,h=im.height;if(w>max||h>max){if(w>h){h=Math.round(h*max/w);w=max;}else{w=Math.round(w*max/h);h=max;}}var c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);photos[key]=c.toDataURL('image/jpeg',0.72);stEl.innerText='Ready (~'+Math.round(photos[key].length*0.75/1024)+'KB)';};im.src=ev.target.result;};rd.readAsDataURL(f);
}

function drawCoupe(x,ac){
  x.fillStyle=ac;x.beginPath();x.moveTo(175,104);x.bezierCurveTo(235,64,320,38,425,38);x.bezierCurveTo(492,38,542,58,586,86);x.lineTo(562,94);x.bezierCurveTo(522,70,478,56,416,56);x.bezierCurveTo(332,56,260,78,204,108);x.closePath();x.fill();
  x.fillStyle='#f8e5a0';x.beginPath();x.moveTo(294,72);x.bezierCurveTo(350,54,424,54,480,74);x.lineTo(452,82);x.bezierCurveTo(406,69,350,69,308,82);x.closePath();x.fill();
  x.strokeStyle=ac;x.lineWidth=4.5;x.beginPath();x.moveTo(212,116);x.lineTo(548,116);x.stroke();
}
function drawHeaderEmblem(x,ac,cb){
  if(assets.logo){var im=new Image();im.onload=function(){var maxW=260,maxH=108,w=im.width,h=im.height,sc=Math.min(maxW/w,maxH/h);w=Math.round(w*sc);h=Math.round(h*sc);x.save();x.fillStyle='#13120e';x.strokeStyle=ac;x.lineWidth=1.5;x.fillRect(380-Math.round(w/2)-12,34,w+24,112);x.strokeRect(380-Math.round(w/2)-12,34,w+24,112);x.drawImage(im,380-Math.round(w/2),36+Math.round((108-h)/2),w,h);x.restore();if(cb)cb();};im.onerror=function(){drawCoupe(x,ac);if(cb)cb();};im.src=assets.logo;return;}
  drawCoupe(x,ac);if(cb)cb();
}
function nextCareDate(dtStr){try{var p=dtStr.split('-'),d=new Date(Number(p[0]),Number(p[1])-1,Number(p[2]));d.setDate(d.getDate()+45);return d.toISOString().slice(0,10);}catch(e){return '+45 Days';}}
function makePng(d,res,b){
  var c=$('invCanvas'),x=c.getContext('2d'),ac=brand.col||'#d4af37';
  x.fillStyle='#09090c';x.fillRect(0,0,760,1220);x.strokeStyle=ac;x.lineWidth=4;x.strokeRect(20,20,720,1180);x.strokeStyle='#2f2a1b';x.lineWidth=1.5;x.strokeRect(30,30,700,1160);
  var nm=(brand.name||'DRIVE & SHINE').toUpperCase();x.font='900 44px system-ui,sans-serif';x.textAlign='center';
  if(nm==='DRIVE & SHINE'){x.fillStyle='#fff';x.fillText('DRIVE',266,192);x.fillStyle=ac;x.fillText('&',368,192);x.fillStyle='#fff';x.fillText('SHINE',472,192);}else{x.fillStyle=ac;x.fillText(nm,380,192);}
  x.fillStyle='#d8d8e4';x.font='700 15px system-ui,sans-serif';x.fillText((brand.sub||'CAR & BIKE DETAILING STUDIO').toUpperCase(),380,218);
  x.fillStyle='#9a9aa8';x.font='14px system-ui,sans-serif';x.fillText(brand.addr||'Balitikuri, Near HP Petrol Pump, Howrah  |  Ph: 6292070697',380,243);
  x.fillStyle='#17171f';x.fillRect(46,260,668,46);x.strokeStyle='#30303c';x.lineWidth=1.5;x.strokeRect(46,260,668,46);
  x.textAlign='left';x.fillStyle=ac;x.font='bold 18px system-ui,sans-serif';x.fillText('INVOICE & GLOSS CERT # '+res.invNo,62,289);x.textAlign='right';x.fillStyle='#e2e2ec';x.font='600 17px system-ui,sans-serif';x.fillText('Date: '+res.date,698,289);
  var y=346,rows=[['BILL TO',d.name+(d.phone?' ('+d.phone+')':'')],[(brand.itemLbl||'VEHICLE').split(' ')[0].toUpperCase(),d.vehicle],['SERVICE',d.pkg]];if(d.addon&&d.addon!=='None')rows.push(['ADD-ON',d.addon]);
  rows.forEach(function(rw){x.textAlign='left';x.fillStyle='#9a9aa8';x.font='700 15px system-ui,sans-serif';x.fillText(rw[0],55,y);x.fillStyle='#fff';x.font='bold 19px system-ui,sans-serif';x.fillText(String(rw[1]).slice(0,42),185,y);y+=42;});
  y+=8;x.fillStyle='#14141b';x.fillRect(46,y,668,215);x.strokeStyle=ac;x.lineWidth=1.8;x.strokeRect(46,y,668,215);
  var py=y+40;function ln(l,v,col,sz){x.textAlign='left';x.fillStyle=col;x.font=sz;x.fillText(l,72,py);x.textAlign='right';x.fillText(v,688,py);py+=38;}
  ln('Subtotal',fmt(b.sub),'#cfcfd8','18px system-ui,sans-serif');ln('Discount','-'+fmt(b.disc),'#cfcfd8','18px system-ui,sans-serif');ln('GRAND TOTAL',fmt(res.fin),ac,'900 26px system-ui,sans-serif');ln('Paid ('+(d.paymentMode||'UPI')+')',fmt(res.paid),'#6ee7a8','bold 19px system-ui,sans-serif');
  if(res.due>0)ln('BALANCE DUE',fmt(res.due),'#fbbf24','bold 20px system-ui,sans-serif');
  var sy=y+254;x.fillStyle=res.due===0?'#14532d':'#78350f';x.fillRect(230,sy-28,300,42);x.textAlign='center';x.fillStyle=res.due===0?'#86efac':'#fde68a';x.font='bold 20px system-ui,sans-serif';x.fillText(res.due===0?'STATUS: FULL PAID':'BALANCE DUE: '+fmt(res.due),380,sy);
  var qy=sy+34,hasBank=brand.bkAcc&&brand.bkIfsc;
  function finishPng(){
    x.fillStyle='#14130d';x.fillRect(46,1095,668,38);x.strokeStyle='#3d3316';x.lineWidth=1;x.strokeRect(46,1095,668,38);
    x.textAlign='center';x.fillStyle=ac;x.font='bold 14px system-ui,sans-serif';x.fillText('NEXT GLOSS MAINTENANCE DUE: '+nextCareDate(res.date)+'  •  SHOWROOM VERIFIED',380,1119);
    x.fillStyle='#a0a0ae';x.font='14px system-ui,sans-serif';x.fillText((brand.soc||'@driveandshine.studio')+'  •  Thank you for choosing '+(brand.name||'Drive & Shine')+'!',380,1164);
    lastPng=c.toDataURL('image/png');lastInvNo=res.invNo;var pv=$('pngPrev');pv.src=lastPng;pv.style.display='block';
  }
  function drawPaymentZone(cb2){
    if(assets.qr){
      var qi=new Image();
      qi.onload=function(){
        x.fillStyle='#fff';x.fillRect(54,qy-4,152,152);x.drawImage(qi,60,qy+2,140,140);
        var rx=226,ry=qy+28;x.textAlign='left';x.fillStyle=ac;x.font='bold 16px system-ui,sans-serif';x.fillText('SCAN OFFICIAL QR OR TRANSFER',rx,ry);ry+=26;
        if(cfg.upiId){x.fillStyle='#fff';x.font='600 15px system-ui,sans-serif';x.fillText('UPI ID: '+cfg.upiId,rx,ry);ry+=24;}
        if(brand.bkHold){x.fillStyle='#d0d0dc';x.font='14px system-ui,sans-serif';x.fillText('A/C Name: '+brand.bkHold,rx,ry);ry+=21;}
        if(brand.bkName){x.fillStyle='#d0d0dc';x.font='14px system-ui,sans-serif';x.fillText('Bank: '+brand.bkName,rx,ry);ry+=21;}
        if(brand.bkAcc){x.fillStyle='#fff';x.font='600 14px system-ui,sans-serif';x.fillText('A/C No: '+brand.bkAcc,rx,ry);ry+=21;}
        if(brand.bkIfsc){x.fillStyle='#fff';x.font='600 14px system-ui,sans-serif';x.fillText('IFSC: '+brand.bkIfsc,rx,ry);}
        cb2();
      };qi.onerror=function(){cb2();};qi.src=assets.qr;return;
    }
    if(cfg.upiId||hasBank){
      var cy=qy+32;x.textAlign='center';x.fillStyle=ac;x.font='bold 17px system-ui,sans-serif';x.fillText('PAYMENT & BANK TRANSFER DETAILS',380,cy);cy+=28;
      if(cfg.upiId){x.fillStyle='#fff';x.font='bold 17px system-ui,sans-serif';x.fillText('UPI ID: '+cfg.upiId,380,cy);cy+=26;}
      if(brand.bkHold||brand.bkName){x.fillStyle='#d0d0dc';x.font='15px system-ui,sans-serif';x.fillText([brand.bkHold,brand.bkName].filter(Boolean).join('  •  '),380,cy);cy+=24;}
      if(brand.bkAcc||brand.bkIfsc){x.fillStyle='#fff';x.font='600 15px system-ui,sans-serif';x.fillText((brand.bkAcc?'A/C: '+brand.bkAcc:'')+(brand.bkIfsc?'   |   IFSC: '+brand.bkIfsc:''),380,cy);}
    }
    cb2();
  }
  drawHeaderEmblem(x,ac,function(){drawPaymentZone(finishPng);});
}

function bankTextBlock(){var lines=[];if(cfg.upiId)lines.push('UPI ID: '+cfg.upiId);if(brand.bkHold)lines.push('A/C Name: '+brand.bkHold);if(brand.bkName)lines.push('Bank: '+brand.bkName);if(brand.bkAcc)lines.push('A/C No: '+brand.bkAcc);if(brand.bkIfsc)lines.push('IFSC: '+brand.bkIfsc);return lines.length?('\n--- PAYMENT DETAILS ---\n'+lines.join('\n')):'';}
function buildWaText(d,invNo,dt,fin,paid,due){return '*'+(brand.name||'DRIVE & SHINE')+' — SHOWROOM GLOSS CERTIFICATE*\n'+(brand.addr||'Balitikuri, Howrah | Ph: 6292070697')+'\n--------------------------------\nInvoice: '+invNo+'  |  Date: '+dt+'\nCustomer: '+d.name+'\n'+(brand.itemLbl||'Vehicle').split(' ')[0]+': '+d.vehicle+'\nService: '+d.pkg+'\nNext Gloss Care Due: '+nextCareDate(dt)+'\n--------------------------------\n*Final Bill: '+fmt(fin)+'*\nPaid: '+fmt(paid)+(due>0?'\n*Balance Due: '+fmt(due)+'*':'')+bankTextBlock()+'\n--------------------------------'+(brand.soc?'\nInstagram: '+brand.soc:'')+(cfg.reviewUrl?'\nRate us on Google: '+cfg.reviewUrl:'')+'\nThank you for visiting '+(brand.name||'Drive & Shine')+'!';}

function directWaWithClip(){
  var target=waDirectUrl(lastPhone,lastInv);
  if(lastPng&&navigator.clipboard&&window.ClipboardItem){
    fetch(lastPng).then(function(r){return r.blob();}).then(function(bl){return navigator.clipboard.write([new ClipboardItem({'image/png':bl})]);})
      .then(function(){toast('Logo Bill copied! Chat me paste karein');window.open(target,'_blank');})
      .catch(function(){window.open(target,'_blank');});
  }else{window.open(target,'_blank');}
}
function openPayModal(){
  $('pmTitle').innerText=(brand.name||'DRIVE & SHINE').toUpperCase()+' — PAYMENT';$('pmSub').innerText=(brand.addr||'Balitikuri, Howrah').split('|')[0].trim();var qa=$('pmQrArea');qa.innerHTML='';
  if(assets.qr){qa.style.display='inline-block';qa.innerHTML='<img src="'+assets.qr+'" style="width:195px;height:195px;object-fit:contain;display:block" alt="Official Payment QR">';}
  else{qa.style.display='none';}
  var det=[];if(cfg.upiId)det.push('<b>UPI ID:</b> '+esc(cfg.upiId));if(brand.bkHold)det.push('<b>A/C Holder:</b> '+esc(brand.bkHold));if(brand.bkName)det.push('<b>Bank:</b> '+esc(brand.bkName));if(brand.bkAcc)det.push('<b>Account No:</b> '+esc(brand.bkAcc));if(brand.bkIfsc)det.push('<b>IFSC Code:</b> '+esc(brand.bkIfsc));
  $('pmDetails').innerHTML=det.length?det.join('<br>'):'Studio tab me apna Official QR photo, UPI ID ya Bank Details save karein.';$('payModal').style.display='flex';
}
function copyPayText(){var txt=bankTextBlock().trim()||('UPI ID: '+(cfg.upiId||'Not set'));if(navigator.clipboard)navigator.clipboard.writeText(txt).catch(function(){});toast('UPI & Bank Details copied!');}
function sharePayDetails(){var txt='*'+(brand.name||'DRIVE & SHINE')+' — PAYMENT DETAILS*'+bankTextBlock();if(assets.qr){fetch(assets.qr).then(function(r){return r.blob();}).then(function(bl){var f=new File([bl],'Official-Payment-QR.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))return navigator.share({files:[f],title:'Official Payment QR',text:txt});throw new Error('fb');}).catch(function(){window.open(waDirectUrl('',txt),'_blank');});}else{window.open(waDirectUrl('',txt),'_blank');}}
function shareLogoBill(){if(!lastPng)return;fetch(lastPng).then(function(r){return r.blob();}).then(function(bl){var f=new File([bl],lastInvNo+'.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))return navigator.share({files:[f],title:lastInvNo+' Certificate',text:lastInv});throw new Error('fb');}).catch(function(){dlPng();window.open(waDirectUrl(lastPhone,lastInv),'_blank');});}
function dlPng(){if(!lastPng)return;var a=document.createElement('a');a.href=lastPng;a.download=lastInvNo+'.png';document.body.appendChild(a);a.click();document.body.removeChild(a);if(navigator.clipboard)navigator.clipboard.writeText(lastInv).catch(function(){});toast('Certificate PNG saved & Bill Text copied!');}

function reopenBill(idx){
  if(!dashData||!dashData.jobs||!dashData.jobs[idx])return;
  var j=dashData.jobs[idx],nm=j.cust.split(' (')[0],d={name:nm,phone:j.phone,vehicle:j.veh,pkg:j.pkg,addon:'None',paymentMode:'UPI'},res={invNo:j.inv,date:j.date,fin:j.bill,paid:j.paid,due:j.due},b={sub:j.bill,disc:0};
  lastPhone=cleanPhone(j.phone);lastInv=buildWaText(d,j.inv,j.date,j.bill,j.paid,j.due);
  $('waDirectBtn').innerText=lastPhone?('1. Direct Chat: '+nm+' ('+lastPhone+')'):'1. Open WhatsApp (Select Contact)';
  $('okMsg').innerText='Loaded '+j.inv+' ('+nm+') — Ready to share!';
  makePng(d,res,b);$('doneBox').style.display='block';go('bill');
  setTimeout(function(){$('doneBox').scrollIntoView({behavior:'smooth'});},120);
}
function setFilter(f){jobFilter=f;['all','due','lab'].forEach(function(k){$('f-'+k).className='chip'+(k===f?' on':'');});renderJobs();}
function txCardHtml(j,idx){
  var nm=j.cust.split(' (')[0],dm='Namaste '+nm+' ji, '+(brand.name||'Drive & Shine')+' se reminder: aapke '+j.veh+' ('+j.inv+') ka balance '+fmt(j.due)+' pending hai.'+bankTextBlock();
  var rm='Namaste '+nm+' ji! '+(brand.name||'Drive & Shine')+' par visit karne ke liye shukriya. Aapka '+j.veh+' kaisa laga?'+(cfg.reviewUrl?' Google Review: '+cfg.reviewUrl:'')+(brand.soc?' Follow: '+brand.soc:'');
  var stBdg=j.due>0?'<span class="bdg b-due">DUE '+fmt(j.due)+'</span>':'<span class="bdg b-paid">PAID</span>';
  var b1='<button type="button" class="abtn" style="background:#262632;color:var(--ac)" onclick="reopenBill('+idx+')">Logo Bill</button>';
  var b2=j.due>0?'<button type="button" class="abtn b-paid" onclick="actJob('+j.row+',\'CLEAR_DUE\')">Clear Due</button>':((j.labPaid!=='Paid'&&j.labCost>0)?'<button type="button" class="abtn b-lab" onclick="actJob('+j.row+',\'PAY_LABOUR\')">Pay Lab ₹'+j.labCost+'</button>':'<a class="abtn" style="background:#25D366;color:#061a0d" target="_blank" href="'+waDirectUrl(j.phone,rm)+'">Review WA</a>');
  var b3=j.due>0?'<a class="abtn b-due" target="_blank" href="'+waDirectUrl(j.phone,dm)+'">Due WA</a>':'<a class="abtn" style="background:#1c2d23;color:#86efac" target="_blank" href="'+waDirectUrl(j.phone,rm)+'">Share WA</a>';
  return '<div class="tx"><div class="txh"><span>'+esc(j.inv)+' • '+esc(nm)+'</span><span>'+stBdg+' <b style="color:var(--ac);margin-left:4px">'+fmt(j.bill)+'</b></span></div><div class="sub">'+esc(j.date)+' • '+esc(j.veh)+' • '+esc(j.pkg)+'</div><div class="sub">Paid: '+fmt(j.paid)+' ('+esc(j.recBy)+') | Labour: '+esc(j.labPaid)+(j.labPaid!=='Paid'&&j.labCost>0?' (₹'+j.labCost+')':'')+'</div><div class="acts">'+b1+b2+b3+'</div></div>';
}
function renderJobs(){
  var jl=$('jobList');if(!dashData||!dashData.jobs)return;
  var q=($('jSearch').value||'').toLowerCase().trim(),out=[];
  dashData.jobs.forEach(function(j,idx){if(jobFilter==='due'&&!(j.due>0))return;if(jobFilter==='lab'&&!(j.labPaid!=='Paid'&&j.labCost>0))return;if(q&&(j.inv+' '+j.cust+' '+j.veh+' '+j.pkg).toLowerCase().indexOf(q)===-1)return;out.push(txCardHtml(j,idx));});
  jl.innerHTML=out.length?out.join(''):'<div class="sub">Koi matching bill nahi mila.</div>';
}
function renderParties(){
  var pl=$('partyList');if(!dashData||!dashData.jobs)return;
  var q=($('pSearch').value||'').toLowerCase().trim();partyKeys=Object.keys(partyMap);$('pCnt').innerText=partyKeys.length+' Parties';
  var out=[];
  partyKeys.forEach(function(k,idx){var p=partyMap[k];if(q&&(p.name+' '+p.phone+' '+p.veh).toLowerCase().indexOf(q)===-1)return;var rm='Namaste '+p.name+' ji! '+(brand.name||'Drive & Shine')+' par visit karne ke liye shukriya.'+(cfg.reviewUrl?' Google Review: '+cfg.reviewUrl:'');out.push('<div class="tx"><div class="txh"><span>'+esc(p.name)+(p.phone?' ('+esc(p.phone)+')':'')+'</span><span style="color:var(--ac)">'+fmt(p.spent)+'</span></div><div class="sub">'+esc(p.veh)+' • '+p.visits+' Visit(s) • Due: <b style="color:'+(p.due>0?'#fbbf24':'#6ee7a8')+'">'+fmt(p.due)+'</b></div><div class="acts" style="grid-template-columns:1fr 1fr"><button type="button" class="abtn" style="background:var(--ac);color:#111" onclick="billPartyIdx('+idx+')">+ New Bill</button><a class="abtn" style="background:#25D366;color:#061a0d" target="_blank" href="'+waDirectUrl(p.phone,rm)+'">Review WA</a></div></div>');});
  pl.innerHTML=out.length?out.join(''):'<div class="sub">Abhi koi party record nahi hai.</div>';
}
function billPartyIdx(idx){var p=partyMap[partyKeys[idx]];if(!p)return;$('name').value=p.name;$('phone').value=p.phone;$('vehicle').value=p.veh;go('bill');}

function renderDash(d){
  if(!d||!d.sum)return;dashData=d;lsSet('DS_DASH_CACHE',JSON.stringify(d));
  var s=d.sum;$('hDue').innerText=fmt(s.dues);$('hLab').innerText=fmt(s.labDue);$('hCol').innerText=fmt(s.collected);
  $('hProf').innerText=brand.split==='0'?fmt(s.profit):(fmt(s.profit)+' ('+fmt(Math.round(s.profit/2))+')');
  $('hSplit').innerText=fmt(s.cashbox)+' / '+fmt(s.sahil)+' / '+fmt(s.partner);$('hExp').innerText=fmt(s.expToday);
  partyMap={};var dl=$('partyDL');dl.innerHTML='';
  d.jobs.forEach(function(j){var nm=j.cust.split(' (')[0],key=(j.phone||nm).toLowerCase();if(!partyMap[key])partyMap[key]={name:nm,phone:j.phone,veh:j.veh,visits:0,spent:0,due:0};partyMap[key].visits++;partyMap[key].spent+=j.bill;partyMap[key].due+=j.due;if(j.veh)partyMap[key].veh=j.veh;});
  Object.keys(partyMap).forEach(function(k){var o=document.createElement('option');o.value=partyMap[k].name;dl.appendChild(o);});
  $('homeTx').innerHTML=d.jobs.length?d.jobs.slice(0,4).map(function(j,i){return txCardHtml(j,i);}).join(''):'<div class="sub">Abhi koi invoice nahi hai — "+ Sale" dabakar pehla bill banao.</div>';
  renderJobs();renderParties();
  var el=$('expList');el.innerHTML=!d.exps.length?'<div class="sub">Abhi koi expense nahi.</div>':d.exps.map(function(e){return '<div class="tx"><div class="txh"><span>'+esc(e.cat)+' — '+esc(e.desc)+'</span><span style="color:#93c5fd">'+fmt(e.amt)+'</span></div><div class="sub">'+esc(e.date)+' • '+esc(e.by)+' • '+esc(e.st)+'</div></div>';}).join('');
}

function showCfgStatus(msg,isOk){
  var b=$('cfgStatus');b.className='status-bar '+(isOk?'sb-ok':'sb-warn');b.innerText=msg;b.style.display='block';
}
function applyInit(res,forceInputs){
  var cp=$('connPill');
  if(res&&res.settings){
    cfg=Object.assign({},cfg,res.settings);
    lsSet('DS_CFG',JSON.stringify(cfg));
    if(cfg.brand){brand=Object.assign({},brand,cfg.brand);lsSet('DS_BRAND',JSON.stringify(brand));}
    applyBrand(forceInputs||(curRoute!=='studio'));
  }
  if(res&&res.connected){
    $('apiBox').style.display='none';cp.className='pill ok';cp.innerText='Live • Connected';
    if(res.packages&&res.packages.length>0){var m={};DEFAULTS.forEach(function(it){m[it.n]=it;});res.packages.forEach(function(it){m[it.n]=it;});var merged=Object.keys(m).map(function(k){return m[k];});lsSet('DS_PKGS_CACHE',JSON.stringify(merged));buildMenu(merged);}
    if(res.dash)renderDash(res.dash);
  }else{cp.className='pill err';cp.innerText='Setup Needed';$('apiBox').style.display='block';}
}

function boot(){
  var sb=lsJson('DS_BRAND');if(sb)brand=Object.assign({},brand,sb);
  var sc=lsJson('DS_CFG');if(sc)cfg=Object.assign({},cfg,sc);
  checkHashCfg();loadAssets();applyBrand(true);
  var cachedPkgs=lsJson('DS_PKGS_CACHE');buildMenu((cachedPkgs&&cachedPkgs.length)?cachedPkgs:DEFAULTS);syncPreWash();
  var cd=lsJson('DS_DASH_CACHE');if(cd)renderDash(cd);
  var r=(location.hash||'').replace('#/','');if($('rt-'+r))go(r);
  var u=getGasUrl();$('sGas').value=u;
  if(!u){$('connPill').className='pill err';$('connPill').innerText='Paste URL';$('apiBox').style.display='block';return;}
  apiCall('init').then(function(res){applyInit(res,false);}).catch(function(e){$('connPill').className='pill err';$('connPill').innerText='Offline Mode';$('apiBox').style.display='block';});
}

function saveGasUrl(){var u=$('gasIn').value.trim();if(!u||u.indexOf('http')!==0){toast('Valid Apps Script URL daalo');return;}lsSet('DS_GAS_URL',u);$('sGas').value=u;$('connPill').innerText='Connecting...';boot();}
function testBackend(){
  var gu=$('sGas').value.trim();if(gu)lsSet('DS_GAS_URL',gu);
  showCfgStatus('Testing Google Sheet connection...',true);
  apiCall('init').then(function(r){applyInit(r,false);showCfgStatus('Connected to Sheet: '+(r.title||'OK'),true);toast('Sheet Connected!');})
    .catch(function(e){showCfgStatus('Sheet Error: '+e.message,false);toast(e.message);});
}
function refreshDash(){toast('Syncing...');apiCall('dash').then(function(r){if(r.dash)renderDash(r.dash);toast('Synced!');}).catch(function(e){toast(e.message);});}
function actJob(row,op){toast('Updating...');apiCall('updateJob',{row:row,op:op}).then(function(r){if(r.dash)renderDash(r.dash);toast('Updated!');}).catch(function(e){toast(e.message);});}

function saveCfg(){
  var btn=$('cfgSaveBtn');btn.disabled=true;btn.innerText='Saving...';
  var gu=$('sGas').value.trim();if(gu)lsSet('DS_GAS_URL',gu);
  var nb={
    name:$('bName').value.trim()||'DRIVE & SHINE',sub:$('bSub').value.trim(),addr:$('bAddr').value.trim(),
    logo:$('bLogo').value,col:$('bCol').value,itemLbl:$('bItemLbl').value.trim()||'Vehicle Model / Reg No.',
    split:$('bSplit').value,soc:$('bSoc').value.trim(),pin:$('bPin').value.trim()||brand.pin||'2060',
    locked:brand.locked||'0',bkHold:$('bkHold').value.trim(),bkName:$('bkName').value.trim(),
    bkAcc:$('bkAcc').value.trim(),bkIfsc:$('bkIfsc').value.trim()
  };
  var nc={
    upiId:$('sUpi').value.trim(),reviewUrl:$('sRev').value.trim(),
    reportEmail:$('sEmail').value.trim(),sheetUrl:$('sUrl').value.trim(),autoReport:!!cfg.autoReport
  };
  brand=nb;cfg=Object.assign({},cfg,nc);
  lsSet('DS_BRAND',JSON.stringify(brand));
  lsSet('DS_CFG',JSON.stringify(cfg));
  applyBrand(true);
  apiCall('saveSettings',{upiId:nc.upiId,reviewUrl:nc.reviewUrl,reportEmail:nc.reportEmail,sheetUrl:nc.sheetUrl,brand:nb})
    .then(function(r){
      applyInit(r,true);btn.disabled=false;btn.innerText='Save Brand & Payment Settings';
      showCfgStatus('Saved on Phone + Synced to Google Sheet!',true);toast('Settings Saved!');
    })
    .catch(function(e){
      btn.disabled=false;btn.innerText='Save Brand & Payment Settings';
      showCfgStatus('Phone par save ho gaya! (Google Sheet sync pending: '+e.message+')',false);
      toast('Saved on Phone!');
    });
}
function toggleTrig(){apiCall('toggleReport',{enable:!cfg.autoReport}).then(function(r){cfg.autoReport=r.autoReport;lsSet('DS_CFG',JSON.stringify(cfg));$('trigBtn').innerText=cfg.autoReport?'Auto Report: ON':'9:30 PM Auto Report';toast(cfg.autoReport?'9:30 PM Auto Report ON!':'Auto Report OFF');}).catch(function(e){toast(e.message);});}
function testEmail(){toast('Sending email...');apiCall('sendReport').then(function(r){toast('Report sent to '+r.sentTo);}).catch(function(e){toast(e.message);});}
function saveMenuPkg(){
  var p={n:$('mName').value.trim(),r:Number($('mRate').value)||0,pw:Number($('mPw').value)||0,ch:Number($('mCh').value)||0,mt:Number($('mMt').value)||0,lb:Number($('mLb').value)||0};
  if(!p.n||p.r<=0){toast('Service name aur rate daalo');return;}
  var btn=$('pkgSaveBtn');btn.disabled=true;btn.innerText='Saving...';
  pkgMap[p.n]=p;var nextList=Object.keys(pkgMap).map(function(k){return pkgMap[k];});
  lsSet('DS_PKGS_CACHE',JSON.stringify(nextList));buildMenu(nextList);$('pkg').value=p.n;onPkgChange();
  apiCall('upsertPkg',p).then(function(){btn.disabled=false;btn.innerText='Save Service to Sheet';toast('Menu + Sheet me save ho gaya!');})
    .catch(function(e){btn.disabled=false;btn.innerText='Save Service to Sheet';toast('Phone menu me saved (Sheet: '+e.message+')');});
}

$('name').addEventListener('change',function(){var k=this.value.toLowerCase().trim();if(partyMap[k]){if(!$('phone').value)$('phone').value=partyMap[k].phone;if(!$('vehicle').value)$('vehicle').value=partyMap[k].veh;}});
$('pkg').addEventListener('change',onPkgChange);$('addon').addEventListener('change',onAddonChange);$('preWash').addEventListener('change',syncPreWash);$('paymentStatus').addEventListener('change',onPayStatus);
document.querySelectorAll('.num').forEach(function(el){el.addEventListener('focus',function(){if(this.value==='0')this.value='';});el.addEventListener('blur',function(){if(this.value==='')this.value='0';calc();});el.addEventListener('input',calc);el.addEventListener('change',calc);});

$('jobForm').addEventListener('submit',function(e){
  e.preventDefault();var b=calc();if(b.sub<=0){toast('Pehle upar se service select karo ya Rate daalo');return;}
  var btn=$('saveBtn');btn.disabled=true;btn.innerText='Saving Invoice...';
  var cn=$('customSvc').value.trim(),sp=$('pkg').value,addonVal=$('addon').value,finalPkg=cn?cn:(sp==='CUSTOM'?'Custom Service':sp),phClean=cleanPhone($('phone').value);
  var d={name:$('name').value.trim(),phone:phClean,vehicle:$('vehicle').value.trim(),pkg:finalPkg,addon:addonVal,preWash:$('preWash').value,subTotal:b.sub,discount:b.disc,amtPaid:b.paid,pwCost:Number($('pwCost').value)||0,chemCost:Number($('chemCost').value)||0,maintCost:Number($('maintCost').value)||0,labCost:Number($('labCost').value)||0,extraExpense:Number($('extraExpense').value)||0,paymentMode:$('paymentMode').value,paymentStatus:$('paymentStatus').value,receivedBy:$('receivedBy').value,labourPaid:$('labourPaid').value,leadSource:$('leadSource').value,notes:$('notes').value.trim(),photoBefore:photos.before,photoAfter:photos.after};
  apiCall('saveJob',d).then(function(res){
    lastPhone=phClean;lastInv=buildWaText(d,res.invNo,res.date,res.fin,res.paid,res.due);
    $('waDirectBtn').innerText=phClean?('1. Direct Chat: '+d.name+' ('+phClean+')'):'1. Open WhatsApp (Select Contact)';
    $('okMsg').innerText=res.invNo+' saved! Bill: '+fmt(res.fin)+' | Paid: '+fmt(res.paid)+(res.due>0?' | Due: '+fmt(res.due):'');
    makePng(d,res,b);if(res.dash)renderDash(res.dash);$('doneBox').style.display='block';btn.disabled=false;btn.innerText='Save & Issue Showroom Certificate Bill';toast('Certificate '+res.invNo+' Ready!');
  }).catch(function(err){toast('Error: '+err.message);btn.disabled=false;btn.innerText='Save & Issue Showroom Certificate Bill';});
});
$('expForm').addEventListener('submit',function(e){
  e.preventDefault();var amt=Number($('eAmt').value)||0;if(amt<=0){toast('Amount 0 se zyada daalo');return;}
  var btn=$('expBtn');btn.disabled=true;btn.innerText='Saving...';
  apiCall('addExpense',{cat:$('eCat').value,desc:$('eDesc').value.trim(),amt:amt,by:$('eBy').value,st:$('eSt').value,notes:$('eNotes').value.trim()}).then(function(r){
    $('expForm').reset();if(r.dash)renderDash(r.dash);btn.disabled=false;btn.innerText='Save Expense';toast('Expense Saved!');
  }).catch(function(err){toast(err.message);btn.disabled=false;btn.innerText='Save Expense';});
});
function resetForm(){$('jobForm').reset();photos={before:'',after:''};$('stBefore').innerText='None';$('stAfter').innerText='None';$('doneBox').style.display='none';$('pngPrev').style.display='none';onPayStatus();syncPreWash();}
boot();
