var xe=e=>Math.round(e*60/1e3),Fe={hitstop:50,hitstopHeavy:110,hitstopFinish:260,buffer:120,coyote:90,staggerParry:800,gravity:900,maxAttackers:2,player:{hp:100,half:8,h:56,run:120,accelMs:80,jumpH:62,dashMs:220,dashInv:160,dashCd:600,dashPx:90,parryMs:120,parryRearm:250,guardCut:.7,hurtMs:170,mercyMs:340,knock:90,comboGap:350,atk:[{dmg:10,start:83,active:67,total:350,step:40},{dmg:10,start:83,active:67,total:350,step:40},{dmg:18,start:100,active:83,total:500,step:90,heavy:!0}],air:{dmg:12,start:83,active:100,total:330},reach:44},apart:40,quyDo:{hp:30,dmg:8,half:10,h:38,speed:72,range:90,lunge:90,tele:350,act:250,rec:900,cd:[250,900],souls:1},ngaQuy:{hp:55,dmg:12,half:14,h:60,speed:30,range:180,tele:500,act:100,rec:1200,cd:[400,1200],souls:2},quyDen:{hp:22,dmg:8,half:10,h:28,speed:60,range:26,alt:75,low:26,tele:450,act:100,rec:1e3,burn:1500,cd:[500,1300],souls:1},dauTrau:{hp:800,half:26,h:116,speed:55,souls:0,rage:1.15,roar:800,gap:[250,550],slam:{dmg:22,tele:600,act:100,rec:850,reach:70,wave:210},sweep:{dmg:16,tele:450,act:130,rec:750,reach:86},charge:{dmg:20,tele:700,speed:330,stun:1500,boxH:44}},xac:{apart:34,half:8,h:56,hpBase:400,hpPerTier:50,hpMax:700,hpNameless:350,walk:105,react:300,chainCap:35,open:720,openChain:850,minTele:350,beat:367,reach:46,slash:[12,12,11],counter:14,dash:15,jump:16,wave:14,hook:12,hat:12,shadow:12,ring:16,teleSlash:370,teleDash:370,teleJump:370,teleWave:500,teleHook:420,teleHat:420,teleRing:520,idle:[180,480],guardMs:750,special:.35,rage:1.15,habitMin:30,habitMix:.6},up:{burn:12,burnMs:3e3,wave:14,waveSpeed:240,waveRange:190,shadow:10,shadowMs:400,hookStagger:400,hook:15,hat:9,hatRange:140,hatSpeed:300,boom:20,boomR:60,boomLinger:1e3,lowHp:.3,rage:1.25,leech:2},soulHeal:8,soulNeed:10,healRoom:25,healCard:30,healEmpty:40,meetMs:3400},Dr=[{hall:1,no:1,w:800,waves:[["quyDo","quyDo"],["quyDo","quyDo"]],after:"pick"},{hall:1,no:2,w:900,b:[[260,410,48],[540,690,48]],waves:[["quyDo","quyDo","quyDo","quyDen"]],after:"pick"},{hall:1,no:3,w:800,waves:[["quyDo","quyDo","ngaQuy","ngaQuy"]],after:"heal"},{hall:1,no:4,w:560,corpse:"always",after:"inherit"},{hall:4,no:1,w:900,waves:[["quyDo","quyDo","quyDo","quyDen","quyDen"]],after:"pick"},{hall:4,no:2,w:1e3,b:[[190,420,48],[500,640,48],[700,870,48]],waves:[["quyDo","quyDo","quyDo","ngaQuy","ngaQuy","quyDen"]],after:"pick"},{hall:4,no:3,w:800,corpse:"ifOwn",waves:[["quyDo","quyDo","ngaQuy","ngaQuy","ngaQuy","quyDen","quyDen"]],after:"heal"},{hall:4,no:4,w:640,boss:!0,after:"win"}];var ri=["fire","shadow","hook","hat","boom","scarf"],Pi=["slash","dash","guard","jump"],Ms=()=>[[0,0,0,0],[0,0,0,0],[0,0,0,0]],ks=e=>e<50?0:e<=130?1:2,nl=e=>e.flat().reduce((t,a)=>t+a,0);function Ir(e){let t=e.rng=e.rng+1831565813|0;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}var Ua=(e,t)=>e.find(a=>a.id===t)?.tier??0;function xc(e,t){let a=t.filter(i=>!i.inh).length,o=t.filter(i=>i.tier<2).map(i=>({id:i.id,tier:2}));if(a<3)for(let i of ri)Ua(t,i)||o.push({id:i,tier:1});let r=[];for(;r.length<3&&o.length;)r.push(o.splice(Math.floor(Ir(e)*o.length),1)[0]);for(;r.length<3;)r.push({id:"heal",tier:0});return r}function _c(e,t){let a=e.find(o=>o.id===t.id);a?a.tier=2:e.push({id:t.id,tier:t.tier})}function yc(e,t){let a=e.find(o=>o.id===t.id);a?a.tier=2:e.push({id:t.id,tier:t.tier,inh:!0})}var bc=e=>e.nameless?Fe.xac.hpNameless:Math.min(Fe.xac.hpMax,Fe.xac.hpBase+Fe.xac.hpPerTier*e.ups.reduce((t,a)=>t+a.tier,0)),_n=e=>e.reduce((t,a)=>!t||a.tier>=t.tier?a:t,null)?.id??null;function gc(e){if(nl(e)<Fe.xac.habitMin)return null;let a=Pi.map((o,r)=>e[0][r]+e[1][r]+e[2][r]).map((o,r)=>r?o:o*.35);return Pi[a.indexOf(Math.max(...a))]}var pc=[[.5,.15,.25,.1],[.35,.35,.1,.2],[.05,.6,.05,.3]];function vc(e,t){let a=e[t].reduce((r,i)=>r+i,0);if(nl(e)<Fe.xac.habitMin||!a)return pc[t];let o=Fe.xac.habitMix;return pc[t].map((r,i)=>(1-o)*r+o*e[t][i]/a)}var yn=()=>({v:1,runs:0,corpses:{}}),ws=(e,t,a)=>Number.isFinite(e)?Math.max(t,Math.min(a,Math.floor(e))):t;function Td(e,t){if(!e||typeof e!="object"||!Array.isArray(e.ups))return null;let a=[];for(let r of e.ups)r&&ri.includes(r.id)&&!Ua(a,r.id)&&a.push({id:r.id,tier:ws(r.tier,1,2)});let o=Ms().map((r,i)=>r.map((n,l)=>ws(e.habits?.[i]?.[l],0,1e6)));return{hall:t,run:ws(e.run,1,1e6),ups:a,habits:o}}function wc(e){let t=yn();try{let a=JSON.parse(e);t.runs=ws(a.runs,0,1e6);for(let o of[1,4]){let r=Td(a.corpses?.[o],o);r&&(t.corpses[o]=r)}}catch{}return t}var ii=e=>wo(e.x-e.half,e.x+e.half,e.y-e.h,e.y),ra=(e,t,a)=>{e.state=t,e.t=e.tt=a},Bi=(e,t,a,o)=>{t.kind=a,t.hit=!1,ra(t,"tele",xe(o)),Et(e,"tele",{foe:t.type,kind:a,x:t.x})},ur=(e,t,a=e.player.x)=>{t.face=Math.sign(a-t.x)||t.face},ll=(e,t)=>{let a=t.x;return t.x=Math.max(t.half,Math.min(e.room.w-t.half,t.x)),a!==t.x};function bn(e){if(e.state!=="act")return null;let t=e.face,a=(o,r,i)=>wo(e.x-t*6,e.x+t*o,e.y-r,e.y-i);switch(e.kind){case"lunge":return a(18,34,2);case"slam":return a(Fe.dauTrau.slam.reach,60,0);case"sweep":return a(Fe.dauTrau.sweep.reach,90,0);case"charge":return wo(e.x-26,e.x+26,e.y-Fe.dauTrau.charge.boxH,e.y);case"slash":return e.beat<5?a(Fe.xac.reach,56,2):null;case"dash":return a(22,50,2);case"jump":return e.vy>-60?a(38,54,-12):null;case"hook":return a(160,42,24)}return null}function Ni(e,t,a,o={}){let r=bn(t);if(!r||t.hit||!gn(r,si(e.player)))return"miss";let i=hl(e,a,{src:t,x:t.x,...o});return i!=="miss"&&(t.hit=!0),i}function Mc(e,t){if(t.flash&&t.flash--,!(t.burn&&(t.burn--%xe(1e3)===0&&vn(e,t,Fe.up.burn/3,{quiet:!0}),t.hp<=0))){if(t.t>0&&t.t--,t.type==="quyDen")return Sd(e,t);if(["stagger","flinch"].includes(t.state)){hr(e,t),t.t||(ra(t,"idle",0),t.wait=xe(t.type==="xac"?150:200));return}({quyDo:Ad,ngaQuy:Rd,dauTrau:Fd,xac:Ed})[t.type](e,t),ll(e,t)}}var fl=e=>e.foes.filter(t=>t.state==="tele"||t.state==="act").length<Fe.maxAttackers,cl=(e,t,a)=>{ra(t,"idle",0),t.wait=xe(ni(e,...a.cd))},kc=(e,t)=>t!==e&&t.type!=="xac"&&t.type==="quyDen"==(e.type==="quyDen")&&Math.abs(t.x-e.x)<56;function ul(e,t){for(let a of e.foes)kc(t,a)&&(t.x+=(t.x>a.x||t.x===a.x&&t.id>a.id?24:-24)*aa)}function Ad(e,t){let a=Fe.quyDo,o=e.player,r=Math.abs(o.x-t.x);if(t.wait&&t.wait--,t.state==="idle"){ur(e,t);let i=Math.abs(o.y-t.y)<30;if(t.ground!==!1&&!i&&o.y<t.y&&o.ground&&r<70)t.vy=-350;else if(i&&r<=a.range&&!t.wait&&t.ground!==!1&&fl(e))return Bi(e,t,"lunge",a.tele);let n=i?t.wait?100:62:8,l=r>n&&e.foes.some(f=>kc(t,f)&&Math.abs(o.x-f.x)<r);Math.abs(r-n)>10&&!l&&(t.x+=Math.sign(r-n)*t.face*a.speed*(r<n?.5:1)*aa),ul(e,t),hr(e,t)}else if(t.state==="tele")hr(e,t),t.t||ra(t,"act",xe(a.act));else if(t.state==="act"){let i=e.player,n=(i.x-t.x)*t.face,l=i.state!=="dash"&&Math.abs(i.y-t.y)<20&&n>0?Math.max(0,n-24):1e9;if(t.x+=t.face*Math.min(l,a.lunge/xe(a.act)),hr(e,t),Ni(e,t,a.dmg)==="parry")return;t.t||ra(t,"rec",xe(a.rec))}else hr(e,t),t.t||cl(e,t,a)}function Rd(e,t){let a=Fe.ngaQuy,o=e.player,r=Math.abs(o.x-t.x);if(t.wait&&t.wait--,t.state==="idle"){if(ur(e,t),r<=a.range&&!t.wait&&fl(e))return Bi(e,t,"spit",a.tele);r>a.range*.85&&(t.x+=t.face*a.speed*aa),ul(e,t)}else if(t.state==="tele"){if(!t.t){ra(t,"act",xe(a.act));let i=t.x+t.face*16,n=t.y-52,l=.5+r/420,f=620,s=Math.max(-a.range,Math.min(a.range,o.x-i));No(e,{kind:"ball",own:"e",src:t,x:i,y:n,vx:s/l,vy:(o.y-26-n)/l-f*l/2,g:f,dmg:a.dmg}),Et(e,"spit",{x:i,y:n})}}else t.t||(t.state==="act"?ra(t,"rec",xe(a.rec)):cl(e,t,a))}function Sd(e,t){let a=Fe.quyDen,o=e.player,r=Math.abs(o.x-t.x);t.wait&&t.wait--;let i=t.state==="rec"||t.state==="stagger"?a.low:a.alt;if(t.y+=(-i+Math.sin((e.tick+t.id*40)/22)*3-t.y)*.08,t.state==="idle"){if(ur(e,t),r<a.range&&!t.wait&&fl(e))return Bi(e,t,"drop",a.tele);r>6&&(t.x+=t.face*a.speed*aa),ul(e,t)}else t.t||(t.state==="tele"?(ra(t,"act",xe(a.act)),No(e,{kind:"fire",own:"e",src:t,x:t.x,y:t.y,vy:40,dmg:a.dmg}),Et(e,"spit",{x:t.x,y:t.y})):t.state==="act"?ra(t,"rec",xe(a.rec)):cl(e,t,a));ll(e,t)}function sl(e,t){let a=Ir(e)*t.reduce((o,r)=>o+r,0);return t.findIndex(o=>(a-=o)<0)}function Fd(e,t){let a=Fe.dauTrau,o=e.player,r=Math.abs(o.x-t.x),i=t.rage?1/a.rage:1;if(t.wait&&t.wait--,!t.rage&&t.hp<=t.max/2&&["idle","rec"].includes(t.state)){t.rage=!0,t.kind="roar",ra(t,"roar",xe(a.roar)),Et(e,"roar",{x:t.x});return}if(t.state==="roar"){t.t||ra(t,"idle",0);return}if(t.state==="idle"){if(ur(e,t),r>60&&(t.x+=t.face*a.speed*aa/i),t.wait)return;let l=r<100?[.35,.5,.15]:[.4,0,.6],f=["slam","sweep","charge"],[s,c]=t.last;s&&s===c&&(l[f.indexOf(s)]=0);let u=f[sl(e,l)];return t.last=[c,u],t.again=u==="slam"&&t.rage,Bi(e,t,u,a[u].tele*i)}let n=a[t.kind];if(t.state==="tele"){if(t.t)return;ra(t,"act",t.kind==="charge"?999:xe(n.act)),t.kind==="slam"?(No(e,{kind:"wave",own:"e",src:t,x:t.x+t.face*50,y:0,vx:t.face*n.wave/i,dmg:n.dmg}),Et(e,"slam",{x:t.x+t.face*50})):Et(e,"swing",{n:2})}else if(t.state==="act"){if(Ni(e,t,n.dmg,{heavy:t.kind!=="sweep"}),t.state!=="act")return;if(t.kind==="charge")t.x+=t.face*n.speed*aa/i,ll(e,t)&&(ra(t,"stun",xe(n.stun)),Et(e,"slam",{x:t.x}));else if(!t.t){if(t.again)return t.again=!1,ur(e,t),Bi(e,t,"slam",n.tele*i);ra(t,"rec",xe(n.rec*i))}}else t.t||(ra(t,"idle",0),t.wait=xe(ni(e,...a.gap)*i))}function Ed(e,t){let a=Fe.xac,o=e.trail[0]??e.player,r=Math.abs(o.x-t.x),i=Ua(t.ups,"scarf")&&t.hp<t.max*Fe.up.lowHp?1/a.rage:1,n=(l,f)=>{t.str=0,t.n=0,Bi(e,t,l,Math.max(a.minTele,f*i))};if(t.wait&&t.wait--,t.state==="idle"){if(ur(e,t,o.x),Ua(t.ups,"boom")&&!t.boomed&&t.hp<=t.max/2)return t.boomed=!0,n("ring",a.teleRing);if(t.wait){Math.abs(r-90)>12&&(t.x+=Math.sign(r-90)*t.face*40*aa);return}let l=[];if(Ua(t.ups,"fire")&&r>50&&l.push(["wave",a.teleWave]),Ua(t.ups,"hook")&&r>60&&r<160&&l.push(["hook",a.teleHook]),Ua(t.ups,"hat")&&r>45&&r<150&&l.push(["hat",a.teleHat]),l.length&&Ir(e)<a.special)return n(...l[Math.floor(Ir(e)*l.length)]);let f=Pi[sl(e,vc(t.habits,ks(r)))];return t.used=(t.used??0)+1,f==="guard"?(t.countered=!1,t.kind="guard",ra(t,"guard",xe(a.guardMs))):f==="slash"?(t.kind="slash",ra(t,"walk",xe(1100))):n(f,f==="dash"?a.teleDash:a.teleJump)}if(t.state==="walk"){if(ur(e,t,o.x),r<=42)return t.strikes=1+sl(e,[.2,.3,.5]),n("slash",a.teleSlash);t.x+=t.face*a.walk*aa/i,t.t||(ra(t,"idle",0),t.wait=0);return}if(t.state==="guard"){if(ur(e,t,o.x),t.countered){t.countered=!1,t.strikes=1,n("slash",a.teleSlash),t.n=9;return}t.t||(ra(t,"idle",0),t.wait=xe(100));return}if(t.state==="tele"){if(t.t)return;if(ra(t,"act",999),t.beat=0,t.hit=!1,t.kind==="dash"){let l=Ua(t.ups,"shadow");for(let f=0;f<l;f++)No(e,{kind:"shadow",own:"e",src:t,x:t.x+f*t.face*60,y:0,face:t.face,dmg:a.shadow,delay:xe(a.minTele+80)});Et(e,"dash",{x:t.x,y:0,foe:!0})}else if(t.kind==="jump"){let l=660/Fe.gravity;t.vy=-330,t.vx=Math.max(-260,Math.min(260,(o.x-t.face*20-t.x)/l))}else t.kind==="wave"?No(e,{kind:"wave",own:"e",src:t,x:t.x+t.face*20,y:0,vx:t.face*200,life:xe(2200),dmg:a.wave}):t.kind==="hat"?dl(e,t,"e",a.hat,!0):t.kind==="ring"&&(No(e,{kind:"zone",own:"e",src:t,x:t.x,y:0,r:Fe.up.boomR,life:5,dmg:a.ring}),Et(e,"slam",{x:t.x}));["slash","hook","wave"].includes(t.kind)&&Et(e,"swing",{n:1})}if(t.state==="act"){let l=999-t.t;if(t.kind==="slash"){let f=t.n>=9?a.counter:a.slash[Math.min(t.n,2)];if(Ni(e,t,f),t.state!=="act")return;t.beat++;let s=Math.max(xe(a.minTele),xe(a.beat*i))+5;if(t.beat>=5&&t.strikes<=1)return ra(t,"rec",xe(a.openChain));t.beat>5&&t.beat<14&&(t.x+=t.face*1.6),t.beat===6&&(ur(e,t,o.x),Et(e,"tele",{foe:"xac",kind:"slash",x:t.x})),t.beat>=s&&(t.beat=0,t.n++,t.strikes--,t.hit=!1,Et(e,"swing",{n:Math.min(t.n,2)}))}else t.kind==="dash"?(t.x+=t.face*115/14,Ni(e,t,a.dash),t.state==="act"&&l>=14&&ra(t,"rec",xe(a.open))):t.kind==="jump"?(t.x+=t.vx*aa,hr(e,t),Ni(e,t,a.jump),t.state==="act"&&t.ground&&ra(t,"rec",xe(a.open))):t.kind==="hook"?(Ni(e,t,a.hook)==="hit"&&(e.player.x=t.x+t.face*40,e.player.vx=0),t.state==="act"&&l>=8&&ra(t,"rec",xe(a.open))):l>=10&&ra(t,"rec",xe(a.open));return}t.state==="rec"&&!t.t&&(ra(t,"idle",0),t.wait=xe(ni(e,...a.idle)*i))}var yt=Fe.player,Ia=Fe.up,aa=1/60,ni=(e,t,a)=>t+(a-t)*Ir(e),Et=(e,t,a)=>e.events.push({t,...a}),wo=(e,t,a,o)=>({x0:Math.min(e,t),x1:Math.max(e,t),y0:a,y1:o}),gn=(e,t)=>e.x0<t.x1&&e.x1>t.x0&&e.y0<t.y1&&e.y1>t.y0,si=e=>wo(e.x-yt.half,e.x+yt.half,e.y-yt.h,e.y);function Tc({seed:e=1,save:t=yn(),onSave:a=()=>{}}={}){return{seed:e,rng:e|0,save:t,onSave:a,tick:0,events:[],mode:"title",modeT:0}}function pl(e,t=0,a=[]){e.save.runs++,e.onSave(e.save),e.run=e.save.runs,e.ups=a,e.habits=Ms(),e.souls=0,e.runTicks=0,e.log=[],e.tut=e.run===1?0:4,e.prev={},e.buf={jump:0,attack:0,dash:0,guard:0},e.player={x:40,y:0,vx:0,vy:0,face:1,hp:yt.hp,ground:!0,coyote:0,state:"idle",st:0,combo:0,comboT:0,dashCd:0,dashInv:0,mercy:0,rearm:0,flash:0,swing:0},Ac(e,t)}function Ac(e,t){let a=Dr[t];e.roomNo=t,e.room=a,e.foes=[],e.shots=[],e.soulsFly=[],e.freeze=0,e.roomTicks=0,e.wave=0,e.clearT=0,e.open=!1,e.trail=[];let o=e.player;Object.assign(o,{x:40,y:0,vx:0,vy:0,face:1,state:"idle",st:0,combo:0,ground:!0}),e.after=a.after,e.corpse=null;let r=e.save.corpses[a.hall];if(a.corpse==="always"||a.corpse==="ifOwn"&&r){e.corpse=r??{nameless:!0,hall:a.hall,run:0,habits:Ms(),ups:[{id:ri[Math.floor(Ir(e)*ri.length)],tier:1}]},e.after="inherit";let i=ml(e,"xac",a.w*.68);i.hp=i.max=bc(e.corpse),i.ups=e.corpse.ups,i.habits=e.corpse.habits,Bo(e,"meet")}else a.boss?ml(e,"dauTrau",a.w*.75):Rc(e),Bo(e,"play");Et(e,"room",{room:t})}function Rc(e){let t=e.room.waves[e.wave++];t.forEach((a,o)=>{let r=e.wave===1?e.room.w*(.5+.45*(o+.5)/t.length):o%2?24:e.room.w-24;ml(e,a,r)})}function ml(e,t,a){let o=Fe[t],r={type:t,x:a,y:t==="quyDen"?-o.alt:0,vx:0,vy:0,face:-1,hp:o.hp??1,max:o.hp??1,half:o.half,h:o.h,state:"idle",t:0,tt:1,wait:xe(ni(e,400,1100)),flash:0,burn:0,hit:!1,kind:null,last:[],str:0,id:e.nextId=(e.nextId??0)+1};return e.foes.push(r),r}var Bo=(e,t)=>{e.mode=t,e.modeT=0};function Rs(e,t){if(e.tick++,e.modeT++,e.mode==="title")return;let a={};for(let r of["jump","attack","dash","guard"])a[r]=t[r]&&!e.prev[r],e.prev[r]=t[r];if(e.mode==="meet"){(e.modeT>=xe(Fe.meetMs)||e.modeT>12&&Object.values(a).some(Boolean))&&zd(e);return}if(e.mode!=="play"&&e.mode!=="dying")return;e.mode==="play"&&(e.runTicks++,e.roomTicks++);for(let r in e.buf)e.buf[r]=a[r]?xe(Fe.buffer)+1:e.freeze>0?e.buf[r]:Math.max(0,e.buf[r]-1);if(e.freeze>0){e.freeze--;return}let o=e.player;Id(e,o,t),e.trail.push({x:o.x,y:o.y}),e.trail.length>xe(Fe.xac.react)+1&&e.trail.shift();for(let r of[...e.foes])r.hp>0&&Mc(e,r);if(Ld(e,o),Nd(e),Pd(e),Bd(e),e.mode==="dying"){e.modeT>55&&Bo(e,"dead");return}e.foes.length||(e.room.waves&&!e.corpse&&e.wave<e.room.waves.length?++e.clearT>30&&(e.clearT=0,Rc(e)):!e.open&&++e.clearT===50&&Dd(e)),e.open&&o.x>e.room.w-14&&Ac(e,e.roomNo+1)}function Ld(e,t){let a=e.foes.filter(r=>["quyDo","ngaQuy"].includes(r.type)&&(r.state!=="act"||r.hit)),o=(r,i)=>{r.x=Math.max(r.half,Math.min(e.room.w-r.half,r.x+i))};for(let r of a){let i=r.x-t.x,n=Math.sign(i)||-r.face,l=Fe.apart-Math.abs(i);l>0&&t.state!=="dash"&&Math.abs(r.y-t.y)<20&&o(r,n*Math.min(t.state==="idle"&&t.vx*n>0?1:2,l));for(let f of a)f!==r&&Math.abs(f.y-r.y)<20&&Math.abs(f.x-r.x)<Fe.apart&&(Math.abs(i)>Math.abs(f.x-t.x)||f.x===r.x&&r.id>f.id)&&o(r,Math.sign(r.x-f.x)||n)}for(let r of e.foes){if(r.type!=="xac"||r.hp<=0||!t.ground||t.y!==r.y||t.state==="dash"||t.state==="dead"||r.state==="act"&&r.kind!=="slash")continue;let i=t.x-r.x,n=Fe.xac.apart-Math.abs(i),l=Math.sign(i)||r.face;if(n<=0)continue;let f=Math.min(n,3)/2,s=c=>Math.max(12,Math.min(e.room.w-12,c));t.x=s(t.x+l*f),r.x=s(r.x-l*f)}}function zd(e){let t=e.foes[0];t.wait=xe(500),e.prev={jump:!0,attack:!0,dash:!0,guard:!0},Bo(e,"play"),Et(e,"fight")}function Dd(e){for(e.log.push({room:e.roomNo,ticks:e.roomTicks,hp:e.player.hp});e.soulsFly.length;)e.soulsFly.pop(),Ec(e);if(e.after==="win"){Et(e,"win"),Bo(e,"win");return}if(e.after==="pick"){e.cards=xc(e,e.ups),Bo(e,"pick");return}if(e.after==="inherit"){if(e.corpse.ups.length){e.cards=e.corpse.ups.map(t=>({...t})),Bo(e,"inherit");return}As(e,Fe.healEmpty)}else As(e,Fe.healRoom);Sc(e)}function Sc(e){e.open=!0,Bo(e,"play"),e.prev={jump:!0,attack:!0,dash:!0,guard:!0},Et(e,"door")}function Ss(e,t){let a=e.cards?.[t];!a||e.mode!=="pick"&&e.mode!=="inherit"||(a.id==="heal"?As(e,Fe.healCard):e.mode==="pick"?_c(e.ups,a):yc(e.ups,a),Et(e,"pick",{id:a.id}),e.cards=null,Sc(e))}function As(e,t){let a=e.player;a.hp=Math.min(yt.hp,a.hp+t),Et(e,"heal",{n:t})}var Fs=(e,t)=>e.foes.reduce((a,o)=>o.hp>0&&(!a||Math.abs(o.x-t)<Math.abs(a.x-t))?o:a,null);function Ts(e,t){let a=Fs(e,e.player.x);a&&e.habits[ks(Math.abs(a.x-e.player.x))][Pi.indexOf(t)]++}var Fc=e=>e.player.hp<yt.hp*Ia.lowHp;function hr(e,t,a=Fe.gravity){let o=t.y;if(t.y+=t.vy*aa+.5*a*aa*aa,t.vy+=a*aa,t.ground=!1,t.vy>=0){for(let[r,i,n]of e.room.b??[])t.x>r-4&&t.x<i+4&&o<=-n+.01&&t.y>=-n&&(t.y=-n,t.vy=0,t.ground=!0);t.y>=0&&(t.y=0,t.vy=0,t.ground=!0)}}var Do=(e,t)=>{e.state=t,e.st=0};function Id(e,t,a){for(let u of["dashCd","dashInv","mercy","rearm","flash","coyote","comboT"])t[u]>0&&t[u]--;let o=e.buf;if(t.state==="dead"){t.vx*=.85,t.x+=t.vx*aa,hr(e,t);return}let r=Ua(e.ups,"scarf")&&Fc(e)?Ia.rage:1;t.st+=t.state==="atk"||t.state==="air"?r:1;let i=t.state==="atk"?yt.atk[t.combo]:t.state==="air"?yt.air:null,n=t.state==="atk"&&t.combo<2&&t.st>=xe(i.start+i.active);i&&t.st>=xe(i.total)&&(t.state==="atk"&&(t.combo=(t.combo+1)%3,t.comboT=t.combo?xe(yt.comboGap):0),Do(t,"idle")),t.state==="air"&&t.ground&&Do(t,"idle"),t.state==="dash"&&t.st>xe(yt.dashMs)&&(Do(t,"idle"),t.vx=t.face*yt.run),t.state==="hurt"&&t.st>=xe(yt.hurtMs)&&Do(t,"idle"),t.state==="guard"&&!a.guard&&t.st>xe(yt.parryMs)&&Do(t,"idle");let l=t.state==="idle",f=Math.abs(a.x)>.25?Math.sign(a.x):0;if(o.dash&&t.dashCd===0&&(l||n||t.state==="guard")){o.dash=0,Ts(e,"dash"),f&&(t.face=f),Do(t,"dash"),t.dashInv=xe(yt.dashInv)+1,t.dashCd=xe(yt.dashMs+yt.dashCd),t.combo=0;let u=Ua(e.ups,"shadow");for(let h=0;h<u;h++)No(e,{kind:"shadow",own:"p",x:t.x+h*t.face*yt.dashPx*.6,y:t.y,face:t.face,dmg:Ia.shadow,delay:xe(Ia.shadowMs)});Et(e,"dash",{x:t.x,y:t.y})}else if((o.guard||a.guard&&l)&&t.ground&&(l||n))o.guard&&Ts(e,"guard"),o.guard=0,Do(t,"guard"),t.parry=t.rearm?0:xe(yt.parryMs)+1,t.rearm=xe(yt.parryRearm),t.combo=0,Et(e,"guard");else if(o.jump&&l&&(t.ground||t.coyote))o.jump=0,Ts(e,"jump"),t.vy=-Math.sqrt(2*Fe.gravity*yt.jumpH),t.ground=!1,t.coyote=0,Et(e,"jump");else if(o.attack&&l){if(o.attack=0,Ts(e,"slash"),f&&(t.face=f),t.swing++,t.ground)t.comboT||(t.combo=0),Do(t,"atk"),t.vx=t.face*yt.atk[t.combo].step;else{Do(t,"air");let u=Ua(e.ups,"hat");u&&!e.shots.some(h=>h.kind==="hat"&&h.own==="p")&&dl(e,t,"p",Ia.hat,u>1)}t.waved=!1,Et(e,"swing",{n:t.state==="air"?3:t.combo})}let s=yt.run/xe(yt.accelMs);if(t.state==="dash")t.vx=t.face*yt.dashPx*60/xe(yt.dashMs),t.vy=0;else if(t.state==="idle"||t.state==="air"){let u=f*yt.run;t.vx+=Math.max(-s,Math.min(s,u-t.vx)),f&&t.state==="idle"&&(t.face=f)}else t.vx*=t.state==="hurt"?.92:.86;if(t.x=Math.max(yt.half+2,Math.min(e.room.w-(e.open?4:yt.half+2),t.x+t.vx*aa)),t.state!=="dash"){let u=t.ground;hr(e,t),u&&!t.ground&&t.vy>=0&&(t.coyote=xe(Fe.coyote)),!u&&t.ground&&Et(e,"land")}t.state==="guard"&&t.parry&&t.parry--;let c=t.state==="atk"?yt.atk[t.combo]:t.state==="air"?yt.air:null;if(c&&t.st>=xe(c.start)&&t.st<xe(c.start+c.active)){let u=wn(t);for(let h of[...e.foes])h.hp>0&&h.lastSwing!==t.swing&&gn(u,ii(h))&&(h.lastSwing=t.swing,vn(e,h,c.dmg,{slash:!0,heavy:c.heavy}));c.heavy&&!t.waved&&Ua(e.ups,"fire")>1&&(t.waved=!0,No(e,{kind:"wave",own:"p",x:t.x+t.face*20,y:t.y,vx:t.face*Ia.waveSpeed,life:xe(Ia.waveRange/Ia.waveSpeed*1e3),dmg:Ia.wave}))}}var wn=e=>wo(e.x-e.face*6,e.x+e.face*yt.reach,e.y-yt.h,e.y+(e.state==="air"?14:-2));function hl(e,t,a={}){let o=e.player,r=a.src;if(o.state==="dead"||e.mode!=="play"||o.dashInv||o.mercy)return"miss";if(r?.type==="xac"&&(t=Math.min(t,Fe.xac.chainCap-r.str)),o.state==="guard"){if(o.face=Math.sign((a.x??o.x+o.face)-o.x)||o.face,o.parry){e.freeze=xe(Fe.hitstop),o.rearm=0,Do(o,"idle");let l=Ua(e.ups,"hook");return r&&!a.shot&&!a.heavy&&(r.state="stagger",r.t=xe(Fe.staggerParry+(l?Ia.hookStagger:0)),r.vx=0,l&&r.type!=="dauTrau"&&(r.x=o.x+o.face*26)),Et(e,"parry",{x:o.x+o.face*18,y:o.y-34,hook:l}),l>1&&r&&!a.shot&&vn(e,r,Ia.hook,{quiet:!0}),"parry"}t>0&&(t=Math.max(1,Math.round(t*(1-yt.guardCut)))),Et(e,"block",{x:o.x+o.face*14,y:o.y-34})}if(t<=0)return"miss";o.hp-=t,r&&(r.str+=t),o.flash=8,o.mercy=xe(yt.mercyMs);let i=o.state==="guard",n=Math.sign(o.x-(a.x??o.x-o.face))||1;return o.vx=n*yt.knock*(i?.6:1),i||(Do(o,"hurt"),o.combo=0,e.freeze=xe(t>=16?Fe.hitstopHeavy:Fe.hitstop),Et(e,"hurt",{x:o.x,y:o.y-34,dmg:t})),o.hp<=0&&Cd(e,r),i?"guard":"hit"}function Cd(e,t){let a=e.player;a.hp=0,Do(a,"dead"),a.mercy=0,e.save.corpses[e.room.hall]={hall:e.room.hall,run:e.run,ups:e.ups.map(({id:o,tier:r})=>({id:o,tier:r})),habits:e.habits},e.onSave(e.save),e.killer=t?.type??null,e.freeze=xe(Fe.hitstopHeavy),Et(e,"die",{x:a.x,y:a.y}),Bo(e,"dying")}function vn(e,t,a,o={}){if(t.hp<=0)return;let r=e.player;if(t.state==="guard"&&!o.quiet&&Math.sign(r.x-t.x)===t.face&&(a=Math.round(a*(1-yt.guardCut)),t.countered=!0,Et(e,"clash",{x:t.x+t.face*12,y:t.y-34})),t.hp-=a,t.flash=5,o.slash&&(Ua(e.ups,"fire")&&(t.burn=xe(Ia.burnMs)),Ua(e.ups,"scarf")>1&&Fc(e)&&(r.hp=Math.min(yt.hp,r.hp+Ia.leech)),e.freeze=xe(o.heavy?Fe.hitstopHeavy:Fe.hitstop),e.tut===1&&(e.tut=2)),Et(e,"hit",{x:t.x,y:t.y-t.h*.55,dmg:a,heavy:o.heavy}),!(t.type==="xac"||t.type==="dauTrau")){let n=Math.sign(t.x-r.x)||1;o.slash&&(t.x=Math.max(t.half,Math.min(e.room.w-t.half,t.x+n*(o.heavy?14:4)))),(o.heavy||!["tele","act","stagger"].includes(t.state))&&t.state!=="stagger"&&(t.state="flinch",t.t=xe(o.heavy?330:200))}t.hp<=0&&Od(e,t)}function Od(e,t){t.hp=0,e.foes.splice(e.foes.indexOf(t),1);let a=t.type==="xac"||t.type==="dauTrau";Et(e,"kill",{type:t.type,x:t.x,y:t.y,h:t.h,half:t.half,big:a}),a&&(e.freeze=xe(Fe.hitstopFinish),e.shots=e.shots.filter(r=>r.own==="p"),t.type==="xac"&&!e.corpse.nameless&&(delete e.save.corpses[e.room.hall],e.onSave(e.save)));for(let r=0;r<(Fe[t.type].souls??0);r++)e.soulsFly.push({x:t.x,y:t.y-t.h/2,vx:ni(e,-90,90),vy:ni(e,-140,-40),t:0});let o=Ua(e.ups,"boom");o&&No(e,{kind:"zone",own:"p",x:t.x,y:t.y,r:Ia.boomR,dmg:Ia.boom,life:o>1?xe(Ia.boomLinger):4})}function Ec(e){++e.souls>=Fe.soulNeed&&(e.souls-=Fe.soulNeed,As(e,Fe.soulHeal)),Et(e,"soul")}function Pd(e){let t=e.player;e.soulsFly=e.soulsFly.filter(a=>{let o=t.x-a.x,r=t.y-30-a.y,i=Math.hypot(o,r)||1,n=Math.min(1,++a.t/45);return a.vx+=(o/i*420*n-a.vx)*.12,a.vy+=(r/i*420*n-a.vy)*.12,a.x+=a.vx*aa,a.y+=a.vy*aa,i<12&&a.t>15?(Ec(e),!1):!0})}function No(e,t){e.shots.push({t:0,vx:0,vy:0,life:600,hit:new Set,...t})}function dl(e,t,a,o,r){No(e,{kind:"hat",own:a,x:t.x+t.face*10,x0:t.x,y:t.y-34,vx:t.face*Ia.hatSpeed,dir:t.face,dmg:o,pierce:r,src:a==="e"?t:null,back:!1})}function li(e){switch(e.kind){case"ball":return wo(e.x-5,e.x+5,e.y-5,e.y+5);case"fire":return e.landed?wo(e.x-14,e.x+14,e.y-14,e.y):wo(e.x-5,e.x+5,e.y-8,e.y);case"wave":return wo(e.x-10,e.x+10,e.y-20,e.y);case"hat":return wo(e.x-11,e.x+11,e.y-5,e.y+5);case"zone":return wo(e.x-e.r,e.x+e.r,e.y-e.r-20,e.y+10);case"shadow":return e.t>=e.delay?wo(e.x-e.face*10,e.x+e.face*yt.reach,e.y-yt.h,e.y):null}}function Nd(e){let t=e.player;e.shots=e.shots.filter(a=>{if(a.t++,a.kind==="ball"){if(a.x+=a.vx*aa,a.y+=a.vy*aa+.5*a.g*aa*aa,a.vy+=a.g*aa,a.y>=0)return Et(e,"splat",{x:a.x,y:0}),!1}else if(a.kind==="fire"){if(!a.landed){let r=a.y;a.y+=a.vy*aa,a.vy+=500*aa;let i=(e.room.b??[]).find(([n,l,f])=>a.x>n&&a.x<l&&r<=-f&&a.y>=-f);(i||a.y>=0)&&(a.y=i?-i[2]:0,a.landed=!0,a.life=a.t+xe(Fe.quyDen.burn),Et(e,"splat",{x:a.x,y:a.y}))}}else if(a.kind==="hat"){let r=a.own==="p"?t:a.src;if(!a.back&&Math.abs(a.x-a.x0)>=Ia.hatRange&&(a.back=!0,a.hit.clear()),a.back&&(a.vx=Math.sign(r.x-a.x)*Ia.hatSpeed),a.x+=a.vx*aa,a.back&&Math.abs(a.x-r.x)<10)return!1}else if(a.kind==="shadow"){if(a.t===a.delay&&Et(e,"swing",{n:1}),a.t>=a.delay+5)return!1}else a.x+=a.vx*aa;if(a.t>a.life||a.x<-20||a.x>e.room.w+20)return!1;let o=li(a);if(!o)return!0;if(a.own==="p"){for(let r of[...e.foes])if(!(r.hp<=0||a.hit.has(r)||!gn(o,ii(r)))&&(a.hit.add(r),vn(e,r,a.dmg),a.kind==="hat"&&!a.pierce&&!a.back)){a.back=!0,a.hit.clear(),a.hit.add(r);break}}else if(!a.hit.has(t)&&gn(o,si(t))&&hl(e,a.dmg,{src:a.src,x:a.x,shot:!0})!=="miss"&&(a.hit.add(t),a.kind==="ball"))return!1;return!0})}function Bd(e){let t=e.habits,a=r=>t[0][r]+t[1][r]+t[2][r],o=Fs(e,e.player.x);e.tut===0&&(a(3)&&e.player.x>90||o&&Math.abs(o.x-e.player.x)<110)&&(e.tut=1),e.tut===2&&a(1)&&(e.tut=3),e.tut===3&&a(2)&&(e.tut=4)}var Lc={KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"jump",KeyW:"jump",ArrowUp:"jump",KeyJ:"attack",KeyK:"dash",ShiftLeft:"dash",KeyL:"guard",Enter:"ok",Escape:"pause",KeyP:"pause"},ba={touch:matchMedia("(pointer: coarse)").matches,held:new Set,stick:null,down:null},fi=new Map,oo=null;function Dc(e){oo=e,addEventListener("keydown",a=>{let o=Lc[a.code];!o||a.metaKey||a.ctrlKey||(a.preventDefault(),!a.repeat&&(ba.touch=!1,ba.held.add(o),oo.onGesture(),oo.onKey(o)))}),addEventListener("keyup",a=>ba.held.delete(Lc[a.code])),addEventListener("blur",()=>{ba.held.clear(),fi.clear(),ba.stick=ba.down=null}),addEventListener("contextmenu",a=>a.preventDefault()),addEventListener("pointerdown",a=>{let o=oo.toView(a.clientX,a.clientY),r={menu:null,btn:null};a.pointerType!=="mouse"&&(ba.touch=!0),fi.set(a.pointerId,r);let i=oo.menu(o);if(i){r.menu=i.find(s=>xl(s,o))?.id??"*",ba.down=r.menu;return}if(a.pointerType==="mouse"){r.btn=a.button===2?"guard":"attack";return}let n=oo.layout();if(o.x<n.half){r.stick=!0,ba.stick={ox:o.x,oy:o.y,x:0,y:0};return}let l=null,f=1.7;for(let s of n.buttons){let c=Math.hypot(o.x-s.x,o.y-s.y)/s.r;c<f&&(f=c,l=s.id)}r.btn=l}),addEventListener("pointermove",a=>{let o=fi.get(a.pointerId);if(o?.menu){let c=oo.toView(a.clientX,a.clientY);ba.down=oo.menu(c)?.some(u=>u.id===o.menu&&xl(u,c))?o.menu:null}if(!o?.stick||!ba.stick)return;let r=oo.toView(a.clientX,a.clientY),i=ba.stick,n=24,l=r.x-i.ox,f=r.y-i.oy,s=Math.hypot(l,f);s>n&&(i.ox+=l*(1-n/s),i.oy+=f*(1-n/s),l*=n/s,f*=n/s),i.x=l/n,i.y=f/n});let t=a=>{let o=fi.get(a.pointerId);if(fi.delete(a.pointerId),o?.stick&&(ba.stick=null),o?.menu&&(ba.down=null),a.type==="pointerup"){oo.onGesture();let r=oo.toView(a.clientX,a.clientY),i=o?.menu&&oo.menu(r);i&&(o.menu==="*"?oo.onMenu("*"):i.some(n=>n.id===o.menu&&xl(n,r))&&oo.onMenu(o.menu))}};addEventListener("pointerup",t),addEventListener("pointercancel",t)}var xl=(e,t)=>t.x>=e.x-4&&t.x<=e.x+e.w+4&&t.y>=e.y-4&&t.y<=e.y+e.h+4,Ic=()=>[...fi.values()].map(e=>e.btn).filter(Boolean),zc={};function Cc(){let e=ba.held,t={x:(e.has("right")?1:0)-(e.has("left")?1:0)};for(let r of["jump","attack","dash","guard"])t[r]=e.has(r);for(let r of fi.values())r.btn&&(t[r.btn]=!0);let a=ba.stick;a&&(Math.abs(a.x)>.3&&(t.x=Math.sign(a.x)),a.y<-.55&&(t.jump=!0));let o=navigator.getGamepads?.().find(r=>r?.connected&&r.mapping==="standard");if(o){let r=n=>o.buttons[n]?.pressed;Math.abs(o.axes[0])>.35&&(t.x=Math.sign(o.axes[0])),r(14)&&(t.x=-1),r(15)&&(t.x=1),t.jump||=r(0),t.attack||=r(2),t.dash||=r(1)||r(5),t.guard||=r(3)||r(4)||r(7);let i={left:r(14)||o.axes[0]<-.6,right:r(15)||o.axes[0]>.6,ok:r(0),pause:r(9)};for(let n in i)i[n]&&!zc[n]&&(ba.touch=!1,oo.onKey(n));zc=i}return t}var Tt=null,ci=null,dr=null,Ls=null,zs=!0;function Nc(){if(!Tt){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;Tt=new e,ci=Tt.createGain(),ci.gain.value=zs?.5:0;let t=Tt.createDynamicsCompressor();ci.connect(t),t.connect(Tt.destination),dr=Tt.createGain(),dr.gain.value=0,dr.connect(ci),Ls=Tt.createBuffer(1,Tt.sampleRate,Tt.sampleRate);let a=Ls.getChannelData(0);for(let o=0;o<a.length;o++)a[o]=Math.random()*2-1}Tt.state!=="running"&&Tt.resume()}function bl(e){zs=e,ci&&(ci.gain.value=e?.5:0)}function Bc(e,t,a){let o=Tt.currentTime;e.gain.setValueAtTime(t,o),e.gain.exponentialRampToValueAtTime(.001,o+a),e.connect(ci)}function Mo(e,t,a,o,r){let i=Tt.createOscillator(),n=Tt.createGain(),l=Tt.currentTime;i.type=e,i.frequency.setValueAtTime(t,l),i.frequency.exponentialRampToValueAtTime(a,l+o),Bc(n,r,o),i.connect(n),i.start(),i.stop(l+o)}function Uo(e,t,a,o){let r=Tt.createBufferSource(),i=Tt.createBiquadFilter(),n=Tt.createGain();r.buffer=Ls,i.type="bandpass",i.frequency.value=e,i.Q.value=t,Bc(n,o,a),r.connect(i).connect(n),r.start(0,Math.random()*.5),r.stop(Tt.currentTime+a)}var Mn=(e=.9)=>{Mo("sine",120,38,.35,e),Uo(180,1,.08,.4)},Or=(e,t=.3)=>Mo("triangle",e,e*.99,.5,t),Ud={swing:e=>Uo([1800,2100,1300,2300][e.n]??1800,1.5,.12,.35),hit:e=>{Uo(e.heavy?700:1100,.8,.1,.7),Mo("square",e.heavy?150:220,60,.09,.25)},clash:()=>{Mo("square",2100,1700,.08,.12),Uo(4e3,3,.1,.4)},block:()=>Uo(900,2,.12,.5),parry:()=>{Mo("triangle",1760,1750,.5,.4),Mo("sine",2640,2600,.6,.2),Uo(5e3,2,.08,.5)},dash:()=>Uo(700,.7,.18,.35),jump:()=>Mo("sine",220,380,.09,.15),hurt:()=>{Mo("sawtooth",200,70,.18,.35),Uo(500,1,.1,.5)},tele:e=>{let t={quyDo:330,ngaQuy:196,quyDen:494,dauTrau:98,xac:262}[e.foe];Mo("triangle",t,t*1.5,.22,.3)},spit:()=>Mo("sine",300,120,.15,.25),splat:()=>Uo(400,1,.12,.3),slam:()=>Mn(1),roar:()=>Mo("sawtooth",90,45,.7,.5),soul:()=>Or(880,.12),heal:()=>{Or(523),Or(784,.2)},pick:()=>{Or(392),Or(587)},ui:()=>{Uo(1500,3,.05,.45),Mo("triangle",300,200,.06,.25)},door:()=>Or(294,.3),fight:()=>Mn(),room:()=>Mn(.5),kill:e=>{Uo(600,.6,.25,.5),e.big&&(Pc(3),Mn(1),Or(147,.5))},die:()=>{Pc(2),Mn(1),Mo("sine",196,65,1.2,.4)},win:()=>[294,392,440,587].forEach(e=>Or(e,.25))};function gl(e){if(Tt&&zs)for(let t of e)Ud[t.t]?.(t)}var qd={0:[73.4,[0,3,5,7,10]],1:[73.4,[0,3,5,7,10]],4:[65.4,[0,2,5,7,9]]},Yo=0,_l=0,Uc=0,Es=[],yl=([e,t],a)=>e*2**(Math.floor(a/5)+t[(a%5+5)%5]/12);function kn(e,t,a,o,r,i=1){let n=Tt.createOscillator(),l=Tt.createGain();n.type=e,n.frequency.setValueAtTime(t*i,a),n.frequency.exponentialRampToValueAtTime(t,a+.07),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(r,a+.006),l.gain.exponentialRampToValueAtTime(8e-4,a+o),n.connect(l).connect(dr),n.start(a),n.stop(a+o)}var Gd=(e,t,a)=>{kn("triangle",e,t,1.1,a,Math.random()<.3?.944:1),kn("sine",e*2.003,t,.5,a*.4),kn("square",e,t,.06,a*.12)},Oc=(e,t)=>{let a=Tt.createOscillator(),o=Tt.createGain();a.frequency.setValueAtTime(105,e),a.frequency.exponentialRampToValueAtTime(40,e+.3),o.gain.setValueAtTime(t,e),o.gain.exponentialRampToValueAtTime(.001,e+.42),a.connect(o).connect(dr),a.start(e),a.stop(e+.45)},Xd=(e,t)=>{let a=Tt.createBufferSource(),o=Tt.createBiquadFilter(),r=Tt.createGain();a.buffer=Ls,o.type="highpass",o.frequency.value=3200,r.gain.setValueAtTime(t,e),r.gain.exponentialRampToValueAtTime(.001,e+.05),a.connect(o).connect(r).connect(dr),a.start(e,Math.random()*.5),a.stop(e+.06)};function vl(e,t){if(!Tt||Tt.state!=="running")return;let a=Tt.currentTime,o=e.foes?.some(l=>l.type==="xac"||l.type==="dauTrau"),r=t||!zs||a<Uc||["meet","dead","dying","win"].includes(e.mode)?0:e.mode==="title"||e.cards||e.open||!e.foes?.length?1:o?3:2;dr.gain.setTargetAtTime(r?.55:0,a,r?.4:.06),Yo<a-.3&&(Yo=a+.05);let i=r===3?.21:r===2?.24:.34,n=qd[e.room?.hall??0];for(;Yo<a+.15;Yo+=i,_l++){if(!r)continue;let l=_l%16;if(!Es.length||_l%32===0){let f=10+Math.floor(Math.random()*3);Es=Array.from({length:16},(s,c)=>(f=Math.max(8,Math.min(17,f+[-2,-1,-1,1,1,2][Math.floor(Math.random()*6)])),c%4===0||Math.random()<.42?f:null))}if(l===0&&kn("sine",yl(n,5),Yo,i*15,.16),Es[l]!==null&&(r>1||l%2===0)&&Gd(yl(n,Es[l]),Yo,r>1?.15:.2),r===1){l===0&&Oc(Yo,.4);continue}([0,3,6,10,12].includes(l)||r===3&&l%2===0)&&Oc(Yo,l%8===0?.85:.5),(l%4===2||r===3)&&Xd(Yo,l%4===2?.16:.07),r===3&&l%8===4&&kn("sawtooth",yl(n,5+(l>8?3:0)),Yo,i*3.5,.06)}}var Pc=e=>{Tt&&(Uc=Tt.currentTime+e,dr.gain.cancelScheduledValues(Tt.currentTime),dr.gain.setTargetAtTime(0,Tt.currentTime,.02))};document.addEventListener?.("visibilitychange",()=>{Tt&&(document.hidden?Tt.suspend():Tt.resume())});var Ha=256,di=200,jc=128,Hc=164,fo=new Uint8Array(Ha*di),Ui=new Float32Array(Ha*di),qi=new Float32Array(Ha*di),Is=Ha,Cs=0,Os=di,Ps=0,wl=16,Ka=(e,t)=>{let a=Math.imul(e|0,374761393)^Math.imul(t|0,668265263);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296},Ea=(e,t,a)=>e+(t-e)*a,Ds=Math.PI/180;function An(){fo.fill(0),Is=Ha,Cs=0,Os=di,Ps=0}function nt(e,t,a,o=0,r=0){if(e=Math.round(e)+jc,t=Math.round(t)+Hc,e<1||t<1||e>=Ha-1||t>=di-1)return;let i=t*Ha+e;fo[i]=a,Ui[i]=o,qi[i]=r,e<Is&&(Is=e),e>Cs&&(Cs=e),t<Os&&(Os=t),t>Ps&&(Ps=t)}function ce(e,t,a,o,r,i,n){let l=a-e,f=o-t,s=l*l+f*f||1,c=Math.max(r,i);for(let u=Math.floor(Math.min(t,o)-c);u<=Math.max(t,o)+c;u++)for(let h=Math.floor(Math.min(e,a)-c);h<=Math.max(e,a)+c;h++){let d=Math.max(0,Math.min(1,((h-e)*l+(u-t)*f)/s)),p=Ea(r,i,d),x=h-e-l*d,m=u-t-f*d;x*x+m*m<=p*p&&nt(h,u,n,x/p,m/p)}}function Nr(e,t,a=0,o=0){let r=1e9,i=-1e9;for(let n of e)r=Math.min(r,n[1]),i=Math.max(i,n[1]);for(let n=Math.ceil(r);n<=i;n++){let l=[];for(let f=0;f<e.length;f++){let s=e[f],c=e[(f+1)%e.length];s[1]<=n!=c[1]<=n&&l.push(s[0]+(n-s[1])/(c[1]-s[1])*(c[0]-s[0]))}l.sort((f,s)=>f-s);for(let f=0;f+1<l.length;f+=2)for(let s=Math.ceil(l[f]);s<=l[f+1];s++){let c=(s-l[f])/Math.max(1,l[f+1]-l[f])*2-1,u=a?Math.sin((c+1)*a+o+(n-r)*.03):0;nt(s,n,t,c*.75+u*.75,u<-.6?.8:-.15)}}}function Br(e,t,a,o,r=.4){for(let i=0;i<e.length-1;i++){let[n,l]=e[i],[f,s]=e[i+1],c=Math.ceil(Math.hypot(f-n,s-l)*1.5)+1,u=Math.hypot(f-n,s-l)||1,h=-(s-l)/u,d=(f-n)/u;for(let p=0;p<c;p++){let x=(i+p/c)/(e.length-1),m=Ea(t,a,x)*(1+Math.sin(x*7)*.12)*Math.min(1,(1.04-x)*3.2),_=w=>w%1*m*r*x,R=_(x*3.3+.4)*.5,g=_(x*4.6);for(let w=-m/2+R;w<=m/2-g;w+=.6)(x<.55||m<3||Math.abs(w+m*.1)>.5)&&nt(Ea(n,f,p/c)+h*w,Ea(l,s,p/c)+d*w,o,w/m*h*1.6,w/m*d*1.6+Math.sin(x*9)*.5)}}}function qc(e,t,a,o){let r=e.length-1,i=e.map((n,l)=>{let f=e[Math.max(0,l-1)],s=e[Math.min(r,l+1)],c=Math.hypot(s[0]-f[0],s[1]-f[1])||1;return[(s[0]-f[0])/c,(s[1]-f[1])/c]});t.forEach(([n,l,f,s],c)=>{for(let u=0;u<f;u+=.006){let h=u*r,d=Math.min(r-1,h|0),p=e[d],x=e[d+1],m=x[0]-p[0],_=x[1]-p[1],R=-Ea(i[d][1],i[d+1][1],h-d),g=Ea(i[d][0],i[d+1][0],h-d),w=u/f,M=n*u+Math.sin(u*7.5-a/13+s)*4*u,b=p[0]+m*(h-d)+R*M,D=p[1]+_*(h-d)+g*M,J=l*(.75+.4*Math.sin(u*9-a/13+s+1))*Math.min(1,(1-w)*3+.05),F=u*9+c*.37,C=Math.floor(F),T=(F-C)*(.5+Ka(C,c+50)*3)*Math.min(1,u*3),S=g<0?-1:1;for(let z=-J/2;z<=J/2+T;z+=.5)nt(b+R*z*S,D+g*z*S,o,0,(z>J*.3?.2:-.4)+Math.sin(u*16-a/13+s+z*.35)*.6)}})}function ui(e,t,a,o,r,i,n){let l=a-e,f=o-t,s=Math.max(.01,Math.min(r+i-.1,Math.hypot(l,f))),c=Math.acos(Math.max(-1,Math.min(1,(r*r+s*s-i*i)/(2*r*s)))),u=Math.atan2(f,l)+c*n;return[e+Math.cos(u)*r,t+Math.sin(u)*r]}var Aa=(e,t,a,o,r,i,n={})=>({hip:[e[0],e[1]*1.3],lean:t,fF:a,fB:o,hand:[r[0]*1.1,r[1]*1.15],blade:i,two:0,head:0,kneel:0,...n}),bt={stand:Aa([0,-25],4,[8,0],[-9,0],[6,17],30),rise:Aa([1,-27],14,[8,-9],[-6,-1],[-5,15],150),fall:Aa([0,-26],2,[7,-5],[-7,-10],[9,5],-35),dash:Aa([1,-18],58,[13,-6],[-17,-3],[-9,9],172,{head:-30}),guard:Aa([-1,-23],6,[10,0],[-9,0],[13,9],-88,{two:1}),hurt:Aa([-4,-23],-20,[6,0],[-9,0],[-3,15],120,{head:14}),kneel:Aa([-6,-13],24,[10,0],[-17,0],[17,-4],90,{two:1,head:4,kneel:1}),tired:Aa([-1,-21],30,[10,0],[-9,0],[12,13],44,{head:12}),a1w:Aa([-3,-23],-6,[8,0],[-10,0],[-7,-6],-128,{two:1}),a1h:Aa([0,-21],13,[14,0],[-13,0],[16,8],20,{two:1}),a2w:Aa([2,-21],20,[12,0],[-11,0],[3,17],118,{two:1}),a2h:Aa([3,-23],6,[14,0],[-12,0],[14,-8],-44,{two:1}),a3w:Aa([-4,-26],-14,[6,-3],[-11,0],[0,-14],-140,{two:1}),a3h:Aa([1,-19],22,[18,0],[-15,0],[14,13],34,{two:1}),airw:Aa([0,-27],-4,[7,-9],[-6,-5],[-4,-12],-130,{two:1}),airh:Aa([2,-25],26,[6,-3],[-10,-9],[15,13],62,{two:1}),coil:Aa([-3,-16],34,[11,0],[-14,0],[-8,12],168),leap:Aa([0,-26],12,[9,-8],[-9,-12],[4,-13],-120,{two:1}),thrust:Aa([5,-20],24,[16,0],[-13,0],[18,6],0),cast:Aa([-3,-23],-8,[8,0],[-10,0],[1,-14],-95,{two:1})},hi=(e,t,a)=>{let o={};for(let r in e)o[r]=Array.isArray(e[r])?[Ea(e[r][0],t[r][0],a),Ea(e[r][1],t[r][1],a)]:Ea(e[r],t[r],a);return o},Tn=e=>1-(1-Math.max(0,Math.min(1,e)))**3;function Wc(e){let t=Math.sin(e),a=Math.cos(e);return Aa([2,-25-Math.abs(a)*2.5],21,[t*14,-Math.max(0,a)*9],[-t*14,-Math.max(0,-a)*9],[-7-t*2,14],158+t*5,{head:-8})}var Gc=(e,t,a,o)=>{let r=["a1","a2","a3","air"][e],i=bt[r+"w"],n=bt[r+"h"],l=t<a?0:(t-a+2)/4,f=hi(i,n,Tn(l));return t>o*.72?hi(f,bt.stand,Tn((t/o-.72)/.28)*.7):f};function Ns(e,t){let a=Fe.player;return e.state==="dead"?[bt.kneel,.14]:e.state==="atk"?[Gc(e.combo,e.st,xe(a.atk[e.combo].start),xe(a.atk[e.combo].total)),.75]:e.state==="air"?[Gc(3,e.st,xe(a.air.start),xe(a.air.total)),.75]:e.state==="dash"?[bt.dash,.6]:e.state==="guard"?[bt.guard,.6]:e.state==="hurt"?[bt.hurt,.6]:e.ground?Math.abs(e.vx)>20?[Wc(t*.2),.5]:[{...bt.stand,hip:[0,-32+(Math.sin(t/28)>0?0:1)]},.22]:[e.vy<0?bt.rise:bt.fall,.25]}function Rn(e,t,a){if(t>=0)return t<.52?[bt.kneel,1]:t<.7?[hi(bt.kneel,bt.tired,Tn((t-.52)/.18)),.3]:[bt.stand,.12];let o=e.tt?1-e.t/e.tt:0;if(e.state==="tele")return[{slash:bt[["a1w","a2w","a3w"][e.n%3]],dash:bt.coil,jump:hi(bt.coil,bt.a3w,o),hook:bt.coil,hat:bt.cast,wave:bt.a3w,ring:bt.kneel}[e.kind]??bt.a1w,.25];if(e.state==="act"){if(e.kind==="slash"){let r=Math.min(e.n,2)%3;return e.beat<9?[bt[["a1h","a2h","a3h"][r]],.7]:[bt[["a2w","a3w","a3w"][r]],.2]}return[{dash:bt.thrust,jump:e.vy<0?bt.leap:bt.airh,hook:bt.thrust,hat:bt.thrust,wave:bt.a3h,ring:bt.kneel}[e.kind]??bt.thrust,.6]}return e.state==="guard"?[bt.guard,.4]:e.state==="stagger"||e.state==="flinch"?[bt.hurt,.5]:e.state==="rec"?[bt.tired,.2]:e.state==="walk"?[Wc(a*.18),.5]:[{...bt.stand,hip:[0,-32+(Math.sin(a/24)>0?0:1)]},.18]}var $c=[{n:9,l:6.2,g:.055},{n:7,l:4.8,g:.13},{n:5,l:6.4,g:.5}];function Gi(){return{cur:null,sword:null,face:1,runs:[],age:99,key:"",ch:$c.map(e=>Array.from({length:e.n},(t,a)=>({x:-a*e.l,y:0,ox:-a*e.l,oy:0}))),px:null,py:0}}var Vc=e=>{let t=e.lean*Ds;return[e.hip[0]+Math.sin(t)*21,e.hip[1]-Math.cos(t)*21]};function mr(e,t,a,o,[r,i],n,l){e.clock=n,e.cur=e.cur?hi(e.cur,r,i):r,(e.px===null||Math.abs(t-e.px)>60)&&(e.px=t,e.py=a),e.face=o;let f=Vc(e.cur),s=[[f[0]-3,f[1]-1],[f[0]-5,f[1]+8],[e.cur.hip[0]-6,e.cur.hip[1]+6]];e.ch.forEach((c,u)=>{let h=$c[u],d=t+s[u][0]*o,p=a+s[u][1];Math.abs(c[0].x-d)>90&&c.forEach((x,m)=>{x.x=x.ox=d-m*h.l*o,x.y=x.oy=p}),c[0].x=c[0].ox=d,c[0].y=c[0].oy=p;for(let x=1;x<c.length;x++){let m=c[x],_=(m.x-m.ox)*.86,R=(m.y-m.oy)*.86,g=Math.sin(n/21-x*.62+u*1.9)+.35*Math.sin(n/10-x*.9+u);m.ox=m.x,m.oy=m.y,m.x+=_-o*(u<2?.15+.05*g:.02),m.y+=R+h.g+(u<2?g*.095-.045:0),u<2&&(m.x+=(d-x*h.l*.95*o-m.x)*.06,m.y+=(p+x*(u?2.2:.7)-m.y)*.05)}for(let x=0;x<3;x++)for(let m=1;m<c.length;m++){let _=c[m-1],R=c[m],g=R.x-_.x,w=R.y-_.y,M=Math.hypot(g,w)||1,b=(M-h.l)/M;m===1?(R.x-=g*b,R.y-=w*b):(_.x+=g*b*.5,_.y+=w*b*.5,R.x-=g*b*.5,R.y-=w*b*.5),R.y>a-1&&(R.y=a-1)}}),e.px=t,e.py=a,e.age++,(l||e.age>=4)&&(e.age=0,e.dirty=!0)}function mi(e,t,a,o,r,i={}){An();let n=e.cur,l=e.face,f=n.hip,s=Vc(n),c=n.lean*Ds,u=A=>A.map(U=>[(U.x-t)*l,U.y-a]),[h,d,p]=e.ch.map(u),x=s[0]+n.hand[0],m=s[1]+3+n.hand[1],_=n.blade*Ds,R=Math.cos(_),g=Math.sin(_);qc([[s[0],s[1]+2],...d.slice(1)],[[4,4.4,1,3.4]],e.clock,2),qc([[s[0],s[1]],...h.slice(1)],[[15,4,.84,2.6],[-6,4.8,1,0]],e.clock,2);let w=(A,U,B)=>{let Y=n.kneel>.5&&U<0?[f[0]-1,-2]:ui(f[0]+U,f[1],A[0],A[1]-4,16,15.5,-1);ce(f[0]+U,f[1],Y[0],Y[1],3.9,3.2,B),ce(Y[0],Y[1],A[0],A[1]-3,3,2.2,B),ce(Ea(Y[0],A[0],.55),Ea(Y[1],A[1]-3,.55),A[0],A[1]-2,2.6,2.2,5),ce(A[0]-1,A[1]-1.5,A[0]+4,A[1]-1,1.8,1.4,5)};w(n.fB,-2,4),w(n.fF,2,4);let M=[s[0],s[1]+5];if(n.two>.5){let A=[x-R*5,m-g*5],U=ui(M[0]+3,M[1],A[0],A[1],10,10,1);ce(M[0]+3,M[1],U[0],U[1],3,2.6,7),ce(U[0],U[1],A[0],A[1],2.6,2,7)}let b=5,D=Math.cos(c),J=Math.sin(c),F=p.at(-1),C=p[2],T=Math.max(n.fF[0],n.fB[0],f[0]+5),S=Math.min(-5,f[1]+18-n.kneel*5),z=Math.min(F[0],f[0]-15),j=Math.min(Math.max(T*.6+4,f[0]+10),f[0]+15);Nr([[f[0]-5,f[1]-4],[f[0]+5,f[1]-4],[Ea(f[0]+5,j,.6),Ea(f[1],S,.5)],[j,S],[z,Math.min(n.kneel*5-7,Math.max(F[1],S-6))],[Math.min(C[0],f[0]-9),C[1]]],1,7.5,.6);for(let A=0;A<9;A++){let U=(A+.5)/9,B=Ea(z,j,U),Y=Ea(Math.min(n.kneel*5-7,Math.max(F[1],S-6)),S,U),q=2+Ka(A,31)*9;Nr([[B-2.6,Y-2],[B+2.6,Y-2],[B+(Ka(A,32)-.5)*3-1,Math.min(n.kneel*3-4,Y+q)]],1,0)}for(let A=0;A<3;A++){let U=[.18,.47,.8][A],B=Math.round(Ea(z,j,U)),Y=Math.round(Math.min(-3,S))-1;for(let q=0;q<4+Ka(A,33)*7;q++)nt(B+(q>>2),Y-q,0)}Nr([[f[0]-b*D,f[1]-b*J+1],[f[0]+b*D,f[1]+b*J+1],[s[0]+5.5*D+1,s[1]+7+5.5*J],[s[0]+3,s[1]],[s[0]-4,s[1]],[s[0]-6.5*D,s[1]+7-6.5*J]],1,3.6,2),ce(f[0]-4.5*D,f[1]-4-4.5*J,f[0]+4.5*D,f[1]-4+4.5*J,1.8,1.8,6),Br([[f[0]-2,f[1]-2],[f[0]-5+(C[0]-f[0])*.2,f[1]+6],[f[0]-6+(C[0]-f[0])*.35,f[1]+14]],3,2,6,.8);for(let A=0;A<12;A++)nt(Ea(s[0]+3,f[0]-1,A/12),Ea(s[1]+5,f[1]-6,A/12),9);let K=(n.lean*.45+n.head)*Ds,te=[s[0]+2+Math.sin(K)*6,s[1]-Math.cos(K)*6],Q=(A,U)=>[te[0]+A*Math.cos(K)-U*Math.sin(K),te[1]+A*Math.sin(K)+U*Math.cos(K)];ce(te[0],te[1],te[0],te[1]+1,4.2,3.8,5),ce(s[0]-4,s[1]+1,s[0]+4,s[1]+1.5,3,2.7,2),ce(s[0]-3,s[1]+4,s[0]+2,s[1]+6,2,1.4,2);for(let A=-9;A<=0;A+=.5){let U=1+((A+9)/9)**1.1*11.5;for(let B=-U;B<=U;B+=.5){if(i.torn&&(Ka(Math.round(B/2),41)>.72&&A>-1.8||Math.hypot(B+7,A+3.2)<1.2))continue;let Y=Q(B+.5,A-1.5);nt(Y[0],Y[1],3,B/U*.9+(Ka(Math.round(Math.atan2(B,A+11)*14),2)-.5)*.7,A>-1?.9:-.55)}}let le=Q(3,1.6),se=Q(5,1.6);if(nt(le[0],le[1],16),nt(se[0],se[1],16),i.torn){let A=Q(4,2.6);nt(A[0],A[1],16)}let re=(A,U)=>[x+R*A-g*U,m+g*A+R*U],k=38;if(!i.noBlade)for(let A=4;A<k;A+=.5){let U=A/k,B=U*U*-5,Y=U>.9?1:2.1;for(let q=0;q<=Y;q+=.5){let W=re(A,B+q);nt(W[0],W[1],q<1?18:17)}}for(let A=-6;A<4;A+=.5){let U=re(A,.3);nt(U[0],U[1],19),nt(U[0],U[1]+.8,19)}for(let A=-2.4;A<=2.6;A+=.5){let U=re(4,A);nt(U[0],U[1],19)}let N=ui(M[0]-1,M[1],x,m,11,11,1);ce(M[0]-1,M[1],N[0],N[1],2.9,2.6,8),ce(N[0],N[1],Ea(N[0],x,.75),Ea(N[1],m,.75),2.6,4.4,8),ce(x,m,x,m,1.9,1.9,5);let H=re(k,-5),$=re(24,-1.6);e.sword={x:t+x*l,y:a+m,tx:t+H[0]*l,ty:a+H[1],mx:t+$[0]*l,my:a+$[1]},Sn(e,o,r)}function Sn(e,t,a,o=0){let r=e.runs;r.length=0;let i=a[0],n=a[1],l=Math.round(i),f=Math.round(n);for(let s=Math.max(1,Os-1);s<=Math.min(di-2,Ps+1);s++){let c=0,u=-1,h=0,d=Math.min(Ha-1,Cs+2);for(let p=Math.max(1,Is-1);p<=d;p++){let x=-1,m=0;if(p<d){let _=s*Ha+p,R=fo[_];if(R){let g=t[R];if(R>=wl)x=g[0],m=g[1];else{m=g[4]??0;let w=fo[_+f*Ha+l]&&(o<2||fo[_+(f*Ha+l)*2]),M=Ui[_]*i+qi[_]*n+(o?(Ka(p>>1,s)-.5)*.24:0);x=w?M>.22?g[2]:M>-.34?g[1]:g[0]:g[3];let b=[fo[_-Ha],fo[_-1],fo[_+1],fo[_+Ha]];if(w&&(R===1||R===4||R===7)&&b.some(D=>D&&D!==R&&D<wl&&D!==6)&&(x=g[0]),o&&w&&Ui[_]*Ui[_]+qi[_]*qi[_]>.5){for(let D of[_+1,_-1,_+Ha,_-Ha])if(fo[D]===R&&Ui[_]*Ui[D]+qi[_]*qi[D]<.25){x=g[0];break}}}}else{let g=fo[_-1],w=fo[_+1],M=fo[_-Ha],b=fo[_+Ha],D=J=>J&&J<wl;(D(g)||D(w)||D(M)||D(b))&&!(g===2&&w===2||M===2&&b===2)&&(x=t[0])}}(x!==u||m!==h)&&(u>=0&&r.push(c-jc,s-Hc,p-c,u,h),c=p,u=x,h=m)}}}var Xc=e=>Math.max(e>>16,e>>8&255,e&255)/255,Hd=(e,t,a)=>[16,8,0].reduce((o,r)=>o<<8|Math.round((e>>r&255)*(1-a)+(t>>r&255)*a),0);function Zo(e,t,a,o,r,i,n=-1,l=0,f=0,s=!1,c=1){a=Math.round(a),o=Math.round(o);let u=-1;e.style({z:i,occ:n>=0&&!(l&&c<.7)?0:200,emis:0,outline:null,shade:"flat"});for(let h=0;h<t.length;h+=5){let d=t[h+2],p=o+t[h+1],x=n<0?t[h+4]:c<1?Math.max(Math.round(l*Xc(t[h+3])),t[h+4]):l;f&&p&1||s&&!x||(x!==u&&(e.style({emis:x}),u=x),e.rect(r>0?a+t[h]:a-t[h]-d+1,p,d,1,n<0?t[h+3]:c<1?Hd(t[h+3],n,c*Xc(t[h+3])):n))}}var Pr=e=>parseInt(e.slice(1),16),Wd=[1.13,1,.98],Ge=(e,t=[.42,.72,1,1.25])=>t.map(a=>{let o=[16,8,0].map((r,i)=>Math.min(255,Math.round((e>>r&255)*a*Wd[i])));return o[0]<<16|o[1]<<8|o[2]});function Xi(e){return{0:666154,1:Ge(Pr("#e2d8bf"),[.5,.82,1.08,1.2]),2:Ge(Pr("#35c9b4"),[.42,.74,1,1.35]),3:Ge(12759678,[.42,.72,1,1.18]),4:Ge(4018006),5:Ge(2366746),6:Ge(Pr("#2a9e90")),7:Ge(Pr("#a89f8a")),9:Ge(9076072),8:Ge(Pr("#e2d8bf"),[.54,.86,1.1,1.2]),16:[Pr("#a8fff0"),160],17:[e??12179676,e?170:26],18:[e?16769162:15924223,e?210:60],19:[3812386,0]}}function Bs(e,t){return{0:6165792,1:Ge(Pr("#705768"),[.5,.85,1.15,1.5]),2:Ge(e,[.36,.62,.84,1.1]),3:Ge(7622718,[.45,.8,1.1,1.45]),4:Ge(2892336),5:Ge(1906458),6:Ge(e,[.35,.55,.75,1]),7:Ge(4864580),9:Ge(3351596),8:Ge(8283256,[.5,.85,1.15,1.5]),16:[Pr("#ff4a2e"),200],17:[t??10129290,t?190:20],18:[t?Ge(t,[1,1,1,1.7])[3]:14209224,t?230:40],19:[2891800,0]}}var ro={fire:"#e8442e",shadow:"#5566c8",hook:"#9a5be0",hat:"#d9b23c",boom:"#7fbf4a",scarf:"#b9b6c4",heal:"#c94f5a"},$d={fire:[2754568,8002576],shadow:[268316,1002054],hook:[1050654,3809894],hat:[1708550,5915160],boom:[660488,2904608],scarf:[1315352,4867668],heal:[1967628,6953514]},Kc=e=>"#"+e.toString(16).padStart(6,"0"),Fn=112,En=84,Vd=(e,t,a)=>[16,8,0].reduce((o,r)=>o<<8|Math.round((e>>r&255)+((t>>r&255)-(e>>r&255))*a),0),Kd=(e,t,a,o,r)=>{for(let i=0;i<a;i++){let n=i/a,l=Math.sin(i/4+r)*3*n,f=o*(1-n)**.8;for(let s=-f;s<=f;s++)nt(e+l+s,t-i,Math.abs(s)<f*.45&&n<.6?18:17)}},Yd={fire(){for(let[e,t,a,o,r]of[[-22,20,34,5,1],[-9,14,44,6,2],[6,4,38,5,4],[18,-4,26,4,5],[-32,26,20,4,3]])Kd(e,t,a,o,r);for(let e=0;e<1;e+=.004){let t=18-e*56,a=-14+e*42-Math.sin(e*3)*5,o=e>.88?3.4*(1-e)*8:3.4;for(let r=-o;r<=o;r+=.5)nt(t+r*.55,a+r*.8,r>o*.3?19:r<-o*.5?16:18)}ce(18,-14,22,-17,6,6,6),ce(22,-17,38,-30,3,3,5);for(let e=0;e<5;e++)ce(24+e*3,-21-e*2.6,26+e*3,-17-e*2.6,.7,.7,6)},hook(){let e=t=>[Math.sin(t*5.6+.4)*25*(1-t*.25)+12,-34+t*44];for(let t=0;t<17;t++){let[a,o]=e(t/17),[r,i]=e((t+1)/17),n=Math.atan2(i-o,r-a);for(let l=0;l<6.3;l+=.15){let f=Math.cos(l)*4.4,s=Math.sin(l)*(t&1?2.6:1.1);ce(a+f*Math.cos(n)-s*Math.sin(n),o+f*Math.sin(n)+s*Math.cos(n),a+f*Math.cos(n)-s*Math.sin(n),o+f*Math.sin(n)+s*Math.cos(n),.8,.8,1)}}for(let t=-1.5;t<2.7;t+=.02){let a=4.6*(1-Math.max(0,t)/2.9);ce(20+Math.cos(t)*15,18+Math.sin(t)*14,20+Math.cos(t)*15,18+Math.sin(t)*14,a,a,4)}ce(6,9,13,6,2,3,1),ce(12,6,20,4,3.5,4,6)},hat(){for(let e=0;e<6.3;e+=.02){let t=e/6.3*3;nt(Math.cos(e)*40,14+Math.sin(e)*13,16),t>1&&nt(Math.cos(e)*40,15+Math.sin(e)*13,17)}for(let e=-24;e<=0;e+=.5){let t=1.5+((e+24)/24)**1.15*34;for(let a=-t;a<=t;a+=.5)nt(a,e+14+a*-.18,3,a/t*.9+(Ka(Math.round(Math.atan2(a,e+30)*18),2)-.5)*.8,e>-2?.9:-.5)}},boom(){for(let e=0;e<15;e++){let t=e/15*6.28,a=24+Ka(e,1)*16;for(let o=8;o<a;o+=.5){let r=3.4*(1-o/a);ce(Math.cos(t)*o,Math.sin(t)*o*.86,Math.cos(t)*o,Math.sin(t)*o*.86,r,r,17)}}ce(0,0,0,0,15,15,18),ce(0,-2,0,-2,9,9,16),ce(0,5,0,7,5,4.4,16);for(let e of[-1,1])ce(e*4,-2,e*4,-1,2.6,2.4,5);ce(0,3,0,4,1,1,5);for(let e of[-3,0,3])ce(e,8,e,11,.5,.5,5)},scarf(){for(let[e,t,a]of[[-20,0,15],[-2,2,17],[15,4,13]])Br(Array.from({length:9},(o,r)=>[34-r*9,e+Math.sin(r*.9+t)*8+r]),a,6,2,.9);ce(36,-22,38,18,8,7,2),ce(30,-4,42,-2,6,6,7)},heal(){ce(-9,-8,-9,-8,13,13,2),ce(9,-8,9,-8,13,13,2);for(let e=0;e<24;e++){let t=21*(1-e/24);ce(-t*.8,e-3,t*.8,e-3,1.5,1.5,2)}ce(-11,-12,-8,-14,3,2,16)}},Zd={0:656649,1:Ge(10513126),4:Ge(12032734),2:Ge(14210272),3:Ge(14068575),5:Ge(3811876),6:Ge(13145658),7:Ge(9867934),16:[16773296,0],17:[15753242,0],18:[16753210,0],19:[16769162,0]},Qd={heal:{2:Ge(13645898)},boom:{16:[16056280,0],17:[5212724,0],18:[10474588,0]},hat:{17:[11040042,0]}},Ml={};function Yc(e){if(Ml[e])return Ml[e];let t=document.createElement("canvas"),a=t.getContext("2d");t.width=Fn,t.height=En;let[o,r]=$d[e];for(let n=0;n<En;n++)for(let l=0;l<Fn;l+=2){let f=1-Math.hypot((l-Fn/2)/Fn,(n-En*.52)/En)*1.5+(Ka(l>>1,n>>1)-.5)*.16;a.fillStyle=Kc(Vd(o,r,Math.round(Math.max(0,Math.min(1,f))*5)/5)),a.fillRect(l,n,2,1)}let i=(n,l,f,s)=>{for(let c=0;c<n.length;c+=5)a.fillStyle=Kc(s??n[c+3]),a.fillRect(Math.round(l)+n[c],Math.round(f)+n[c+1],n[c+2],1)};if(e==="shadow"){let n=Gi();for(let l=0;l<90;l++)mr(n,0,0,1,[bt.a1h,1],l,!0);mi(n,0,0,Xi(),[.75,-.75]),a.globalAlpha=.45,i(n.runs,14,72,2067070),a.globalAlpha=.6,i(n.runs,44,75,2794901),a.globalAlpha=1,i(n.runs,78,80)}else{let n={runs:[]};An(),Yd[e](),Sn(n,{...Zd,...Qd[e]},[-.75,-.75]),i(n.runs,Fn/2,En/2)}return Ml[e]=t}var ji=[],pi=0;function Qc(e,t){for(let a of e){if(["hit","parry","clash","block","hurt"].includes(a.t)&&ji.push({...a,age:0}),a.t==="kill")for(let o=0;o<(a.big?60:24);o++)ji.push({t:"bit",x:a.x+(Math.random()-.5)*a.half*2,y:a.y-Math.random()*a.h,vx:(Math.random()-.5)*3,vy:-Math.random()*3,age:0,col:{quyDo:"#b8392f",ngaQuy:"#7d8a4a",quyDen:"#ff7a3a",dauTrau:"#6e4c49",xac:"#5b4654"}[a.type]});t||(pi=Math.max(pi,{hurt:4,slam:5,die:6}[a.t]??(a.t==="hit"&&a.heavy?3:a.t==="kill"&&a.big?8:0)))}}function Qo(e,t,a,o,r,i,n){e.fillStyle=n;let l=Math.max(1,Math.ceil(Math.hypot(o-t,r-a)));for(let f=0;f<=l;f++)e.fillRect(Math.round(t+(o-t)*f/l-i/2),Math.round(a+(r-a)*f/l-i/2),i,i)}var Be=(e,t,a,o,r,i)=>{e.fillStyle=i,e.fillRect(Math.round(t),Math.round(a),Math.round(o),Math.round(r))};function Us(e,t,a,o,r){let i=t.face,{lean:n=0,crouch:l=0,blade:f=50,reach:s=12,kneel:c=!1}=o,u=t.x,h=t.y,d=h-56+l,p=o.run?Math.sin(r/3.2)*9:5;c?Be(e,u-12,h-10,24,10,a.robe):(Qo(e,u-i*2,h-20,u-p,h-3,6,a.leg),Qo(e,u+i*2,h-20,u+p,h-3,6,a.leg));for(let R=0;R<18;R++)Be(e,u-i*(6+R*1.6)+n,d+14+Math.sin(r/7+R/3)*(R/6)-(o.run?0:-R*.5),3,5-R/6,a.scarf);e.fillStyle=a.robe;for(let R=0;R<30;R++){let g=12+R*.28;e.fillRect(Math.round(u-g/2+n*(1-R/30)),Math.round(d+12+R*(h-12-d-12)/30),Math.round(g),2)}Be(e,u-5+n,d+6,10,8,"#1a1418"),Be(e,u+i*2+n-1,d+8,3,2,a.eye);for(let R=0;R<8;R++)Be(e,u-2-R*1.6+n,d-1+R,4+R*3.2,1,a.hat);let x=u+i*s+n,m=d+26,_=f*Math.PI/180;Qo(e,u+n,d+18,x,m,5,a.robe),Qo(e,x,m,x+Math.cos(_)*i*32,m+Math.sin(_)*32,3,a.blade)}var kl={robe:"#e2d8bf",scarf:"#35c9b4",hat:"#d6ab5f",eye:"#a8fff0",leg:"#4a4640",blade:"#dff6ff"},Jc=(e,t)=>t?Object.fromEntries(Object.keys(e).map(a=>[a,"#ffffff"])):e;function Jd(e,t){let a=Math.min(1,e*3);return[{blade:-120+170*a,reach:8+8*a,lean:3},{blade:70-150*a,reach:14,lean:4},{blade:-150+210*a,reach:16,lean:7,crouch:5}][t]}function Zc(e,t){let a=Fe.player;return t.state==="dead"?{kneel:!0,crouch:Math.min(24,t.st),blade:88,reach:14}:t.state==="atk"?Jd(t.st/xe(a.atk[t.combo].total),t.combo):t.state==="air"?{blade:-100+190*Math.min(1,t.st/9),reach:14,lean:4}:t.state==="dash"?{lean:12,crouch:14,blade:172,reach:2,run:!0}:t.state==="guard"?{blade:-85,reach:14,crouch:3}:t.state==="hurt"?{lean:-7,crouch:4,blade:110}:{run:t.ground&&Math.abs(t.vx)>20,lean:t.vx*t.face>20?4:0,blade:t.ground?40:120,reach:t.ground?12:4}}function em(e,t){let a=t.tt?1-t.t/t.tt:0;if(e.mode==="meet"){let o=e.modeT/xe(Fe.meetMs);return{kneel:o<.6,crouch:o<.45?22:Math.max(0,22-(o-.45)*90),blade:o<.7?88:40,reach:14}}return t.state==="tele"?{slash:{blade:-60-90*a,reach:4,lean:-4},dash:{blade:175,reach:0,lean:8*a,crouch:12*a},jump:{crouch:14*a,blade:-110},hook:{blade:180,reach:-8,lean:-4},hat:{blade:120,reach:-6,lean:-5},wave:{blade:-90,reach:8,crouch:-2},ring:{crouch:10,blade:-90,reach:0}}[t.kind]:t.state==="act"?t.kind==="slash"?t.beat<8?{blade:40,reach:18,lean:6}:{blade:-60-(t.beat-8)*5,reach:6,lean:-2}:{blade:10,reach:16,lean:t.kind==="dash"?12:3,crouch:t.kind==="dash"?12:0}:t.state==="guard"?{blade:-85,reach:14,crouch:3}:t.state==="stagger"?{lean:-8,crouch:10,blade:110}:t.state==="rec"?{lean:3,crouch:8,blade:70}:{run:t.state==="walk",lean:t.state==="walk"?4:0}}function tm(e,t,a,o){let r=a.flash>2,i=a.face,n=a.tt?1-a.t/a.tt:0,l=a.state==="tele",f=a.state==="rec"||a.state==="stun",s=c=>r?"#ffffff":l&&(a.t>>2)%2?"#ffb070":c;if(a.type==="xac"){let c=_n(a.ups);Us(e,a,Jc({robe:"#5b4654",scarf:c?ro[c]:"#d5303a",hat:"#75563f",eye:"#ff4a2e",leg:"#2e2228",blade:c?ro[c]:"#c9b8b0"},r),em(t,a),o),a.state==="act"&&a.kind==="hook"&&Qo(e,a.x+i*14,a.y-33,a.x+i*160,a.y-33,3,ro.hook)}else if(a.type==="quyDo"){let c=l?8*n:a.state==="act"?-4:0;Be(e,a.x-10-i*c,a.y-30+c,20,24-c,s("#b8392f")),Be(e,a.x+i*6-6-i*c,a.y-38+c,13,12,s("#cc4a3a")),Be(e,a.x+i*4-i*c,a.y-43+c,3,6,"#3a2020"),Be(e,a.x+i*11-i*c,a.y-43+c,3,6,"#3a2020"),Be(e,a.x-8,a.y-6,5,6,"#7a2420"),Be(e,a.x+4,a.y-6,5,6,"#7a2420"),a.state==="act"&&Be(e,a.x+i*8-(i<0?12:0),a.y-24,12,5,"#ffd0b0")}else if(a.type==="ngaQuy"){let c=l?7*n:0;Be(e,a.x-12-c,a.y-34-c,24+c*2,26+c,s("#7d8a4a")),Qo(e,a.x+i*4,a.y-34,a.x+i*12,a.y-54,5,s("#8b9856")),Be(e,a.x+i*12-5,a.y-60,11,10,s("#8b9856")),Be(e,a.x-9,a.y-9,5,9,"#59632f"),Be(e,a.x+5,a.y-9,5,9,"#59632f")}else if(a.type==="quyDen")l&&Be(e,a.x-14,a.y-33,28,36,"rgba(255,190,90,.5)"),Be(e,a.x-9,a.y-28,18,24,s("#ff7a3a")),Be(e,a.x-11,a.y-31,22,4,"#3a2020"),Be(e,a.x-2,a.y-4,4,9,"#c23a28"),Be(e,a.x-5,a.y-20,3,3,"#3a1010"),Be(e,a.x+3,a.y-20,3,3,"#3a1010"),Be(e,a.x-5,a.y-12,11,3,"#3a1010");else{let c=a.kind==="charge"&&["tele","act","stun"].includes(a.state),u=c?44:0,h=l&&c?10*n:0,d=a.x-i*h;Be(e,d-26,a.y-84+u*.5,52,52-u*.3,s("#6e4c49")),Be(e,d-24,a.y-36,48,16,"#8c2230"),Be(e,d-22,a.y-22,14,22,s("#5a3d3b")),Be(e,d+8,a.y-22,14,22,s("#5a3d3b")),Be(e,d+i*16-13,a.y-108+u,26,26,s("#7d5855")),Be(e,d+i*16-22,a.y-114+u,8,7,"#e6dcc4"),Be(e,d+i*16+14,a.y-114+u,8,7,"#e6dcc4"),Be(e,d+i*24-2,a.y-98+u,4,3,"#ff4a2e");let p=40;if(a.kind==="slam"&&(p=l?40-160*n:a.state==="act"?60:50),a.kind==="sweep"&&(p=l?40+130*n:a.state==="act"?5:20),!c){let x=p*Math.PI/180,m=d+i*24,_=a.y-62;Qo(e,m,_,m+Math.cos(x)*i*40,_+Math.sin(x)*40,5,"#4a3a34"),Qo(e,m+Math.cos(x)*i*40,_+Math.sin(x)*40,m+Math.cos(x)*i*62,_+Math.sin(x)*62,15,s("#3a3034"))}}if(l&&(Be(e,a.x-2,a.y-a.h-22,4,9,"#ffcf5a"),Be(e,a.x-2,a.y-a.h-11,4,3,"#ffcf5a")),f||a.state==="stagger")for(let c=0;c<3;c++)Be(e,a.x+Math.cos(o/9+c*2.1)*12-1,a.y-a.h-8+Math.sin(o/9+c*2.1)*3,3,3,"#a8fff0");a.burn&&o%6<3&&Be(e,a.x-4+o%9,a.y-a.h*.6,3,5,"#ff9a3a"),!["xac","dauTrau"].includes(a.type)&&a.hp<a.max&&(Be(e,a.x-12,a.y-a.h-6,24,3,"#20141a"),Be(e,a.x-12,a.y-a.h-6,24*a.hp/a.max,3,"#ff6a4a"))}function eu(e,t,a,o,r){let{vw:i,vh:n}=a,l=t.room?.hall===4,f=Math.round(n*.76);if(Be(e,0,0,i,n,t.room?l?"#0f343a":"#2a1420":"#1a0a1c"),!t.room)return;let s=t.player,c=t.room.w,u=c<=i?(c-i)/2:Math.max(0,Math.min(c-i,a.cam??s.x-i/2));if(c>i){let m=Math.max(0,Math.min(c-i,s.x+s.face*30-i/2));u+=a.snap===t.roomTicks||t.roomTicks<2?m-u:(m-u)*.09}a.cam=u,pi>.3?pi*=.86:pi=0;let h=Math.round(u+(Math.random()-.5)*pi),d=Math.round((Math.random()-.5)*pi);for(let[m,_,R,g,w]of[[.25,90,14,130,l?"#14424a":"#371a28"],[.55,150,24,175,l?"#1a5058":"#4a2030"]])for(let M=-(u*m%_)-_;M<i+_;M+=_)Be(e,M+30,f-g,R,g,w);e.save(),e.translate(-h,f+d),Be(e,-200,0,c+400,120,l?"#233c40":"#4a2a30"),Be(e,-200,0,c+400,2,l?"#5c8a80":"#8f5a4a");for(let m=0;m<=c;m+=40)Be(e,m,4,1,60,"rgba(0,0,0,.25)");for(let[m,_,R]of t.room.b??[])Be(e,m,-R,_-m,9,l?"#4c6a68":"#6a4440"),Be(e,m,-R,_-m,2,"#a89a80"),Be(e,m+6,-R+9,6,R-9,"rgba(0,0,0,.3)"),Be(e,_-12,-R+9,6,R-9,"rgba(0,0,0,.3)");if(Be(e,-40,-160,40,160,"#120a10"),Be(e,c,-160,40,160,t.open?"#35c9b4":"#120a10"),t.open&&o%40<26)for(let m=0;m<3;m++)Qo(e,c-34+m*9,-46,c-28+m*9,-40,2,"#a8fff0"),Qo(e,c-28+m*9,-40,c-34+m*9,-34,2,"#a8fff0");for(let m of t.foes)tm(e,t,m,o);let p=s.hp<Fe.player.hp*.3;if(s.state==="dash")for(let m=1;m<4;m++)e.globalAlpha=.22,Us(e,{...s,x:s.x-s.face*m*13},Object.fromEntries(Object.keys(kl).map(_=>[_,"#35c9b4"])),Zc(t,s),o),e.globalAlpha=1;s.mercy&&s.state!=="dead"&&o%6<2||Us(e,s,Jc({...kl,blade:t.ups.some(m=>m.id==="fire")?"#ff9a3a":kl.blade},s.flash>3),Zc(t,s),o);let x=s.state==="atk"?Fe.player.atk[s.combo]:s.state==="air"?Fe.player.air:null;if(x&&s.st>=xe(x.start)-1&&s.st<xe(x.start+x.active)+3){e.fillStyle="#35c9b4";for(let m=-7;m<=7;m++){let _=m/7*1.25,R=40+(s.combo===2?6:0),g=5-Math.abs(m)*.6;e.fillRect(Math.round(s.x+s.face*(Math.cos(_)*R-(s.face<0?0:g))),Math.round(s.y-28+Math.sin(_)*26),Math.ceil(g)+1,5)}}for(let m of t.shots){let _=m.own==="p",R=_?"#35c9b4":"#ff6a2e";if(m.kind==="ball")Be(e,m.x-5,m.y-5,10,10,"#c4d24a");else if(m.kind==="fire")m.landed?[0,1,2].forEach(g=>Be(e,m.x-13+g*9,m.y-8-((o>>2)+g)%3*3,8,14,"#ff8a3a")):Be(e,m.x-4,m.y-8,8,8,"#ff8a3a");else if(m.kind==="wave")Be(e,m.x-8,m.y-12,16,12,_?"#ff9a3a":"#ff5a2e"),Be(e,m.x-3,m.y-20,7,20,R);else if(m.kind==="hat")Be(e,m.x-11,m.y-2,22,4,_?"#d6ab5f":ro.hat),Be(e,m.x-5,m.y-5,10,3,R);else if(m.kind==="zone"){e.globalAlpha=.45;for(let g=0;g<6.28;g+=.13)Be(e,m.x+Math.cos(g)*m.r-2,m.y-24+Math.sin(g)*m.r*.7-2,5,5,R);e.globalAlpha=1}else if(m.kind==="shadow"){e.globalAlpha=.25+.5*m.t/m.delay;let g=_?"#35c9b4":"#8a98ff";Us(e,m,{robe:g,scarf:g,hat:g,eye:"#fff",leg:g,blade:"#fff"},m.t>=m.delay?{blade:10,reach:16,lean:5}:{blade:-120,reach:4},o),e.globalAlpha=1}}for(let m of t.soulsFly)Be(e,m.x-2,m.y-2,4,4,"#a8fff0");for(let m=ji.length-1;m>=0;m--){let _=ji[m],R=++_.age;if(_.t==="bit"){_.x+=_.vx,_.y+=_.vy,_.vy+=.12,R>45?ji.splice(m,1):Be(e,_.x,_.y,3,3,_.col);continue}if(R>9){ji.splice(m,1);continue}let g=_.t==="parry"?10:_.heavy?8:5,w=R*(_.t==="parry"?5:3);for(let M=0;M<g;M++){let b=M/g*6.28+.3;Be(e,_.x+Math.cos(b)*w-1,_.y+Math.sin(b)*w-1,3,3,_.t==="hurt"?"#ff4a2e":_.t==="parry"?"#a8fff0":"#fff2c0")}}if(p&&s.state!=="dead"&&o%50<8&&Be(e,s.x-1,s.y-70,3,3,"#ff4a2e"),r.hit){let m=(_,R)=>{_&&(e.strokeStyle=R,e.lineWidth=1,e.strokeRect(Math.round(_.x0)+.5,Math.round(_.y0)+.5,Math.round(_.x1-_.x0),Math.round(_.y1-_.y0)))};m(si(s),s.dashInv?"#888":"#0f0"),x&&s.st>=xe(x.start)&&s.st<xe(x.start+x.active)&&m(wn(s),"#ff0");for(let _ of t.foes)m(ii(_),"#0af"),m(bn(_),"#f00");for(let _ of t.shots)m(li(_),_.own==="p"?"#ff0":"#f00")}e.restore()}function au(e){let t=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!t)throw new Error("WebGL2 is required but not available");let a=t.getExtension("EXT_color_buffer_float"),o=t.getExtension("EXT_color_buffer_half_float"),r=t.getExtension("OES_texture_float_linear"),i=t.getExtension("WEBGL_debug_renderer_info"),n={floatTargets:!!(a||o),floatLinear:!!r,maxTextureSize:t.getParameter(t.MAX_TEXTURE_SIZE),maxDrawBuffers:t.getParameter(t.MAX_DRAW_BUFFERS),renderer:String(i?t.getParameter(i.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER)),software:!1,timerExt:t.getExtension("EXT_disjoint_timer_query_webgl2")};return n.software=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(n.renderer),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.pixelStorei(t.PACK_ALIGNMENT,1),ou(t),{gl:t,caps:n}}var qs=new WeakMap;function ou(e){let t=qs.get(e);if(t)return t.bytes=0,t.sizes=new WeakMap,t.kinds.clear(),t;let a=t={bytes:0,sizes:new WeakMap,kinds:new Map};qs.set(e,a);let o=r=>{let i=e[r].bind(e);try{e[r]=n=>{if(n){let l=a.sizes.get(n);if(l){a.bytes-=l.b,a.sizes.delete(n);let f=a.kinds.get(l.k);f&&(f.n--,f.bytes-=l.b,f.n<=0&&a.kinds.delete(l.k))}}i(n)}}catch{}};return o("deleteTexture"),o("deleteRenderbuffer"),a}function am(e,t){switch(t){case e.RGBA16F:case e.RGBA16UI:case e.RGBA16I:return 8;case e.RGBA32F:return 16;case e.R8:return 1;case e.RG8:case e.R16F:return 2;case e.RGB8:return 3;default:return 4}}function ru(e,t,a,o){let r=qs.get(e)||ou(e);r.sizes.set(t,{b:a,k:o}),r.bytes+=a;let i=r.kinds.get(o);i?(i.n++,i.bytes+=a):r.kinds.set(o,{n:1,bytes:a})}function om(e,t){switch(t){case e.RGBA8:return"RGBA8";case e.RGBA16F:return"RGBA16F";case e.RGBA16UI:return"RGBA16UI";case e.RG8:return"RG8";case e.R8:return"R8";case e.RG16F:return"RG16F";case e.R16F:return"R16F";case e.RGBA32F:return"RGBA32F";case e.R11F_G11F_B10F:return"R11F_G11F_B10F";case e.RGB8:return"RGB8";default:return"0x"+t.toString(16)}}function iu(e){let t=qs.get(e);return t?t.bytes:0}var Lt=`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;function st(e,t,a,o="program"){let r=tu(e,e.VERTEX_SHADER,t,o+".vs"),i=tu(e,e.FRAGMENT_SHADER,a,o+".fs"),n=e.createProgram();if(e.attachShader(n,r),e.attachShader(n,i),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS)){let h=e.getProgramInfoLog(n);throw e.deleteProgram(n),new Error(`[gl] link failed for ${o}: ${h}`)}e.deleteShader(r),e.deleteShader(i);let l={},f={},s=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let h=0;h<s;h++){let d=e.getActiveUniform(n,h);if(!d)continue;let p=d.name.replace(/\[0\]$/,""),x=e.getUniformLocation(n,d.name);l[p]=x,f[p]=rm(e,d.type,d.size,x)}let c={},u=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let h=0;h<u;h++){let d=e.getActiveAttrib(n,h);d&&(c[d.name]=e.getAttribLocation(n,d.name))}return{program:n,loc:l,attr:c,use(){e.useProgram(n)},set(h){for(let d in h){let p=f[d];p&&p(h[d])}}}}var nu=new WeakMap;function su(e,t){nu.set(e,t||"")}function tu(e,t,a,o){let r=e.createShader(t),i=nu.get(e);if(i){let n=/^\s*#version[^\n]*\n/.exec(a);n&&(a=n[0]+i+(i.endsWith(`
`)?"":`
`)+a.slice(n[0].length))}if(e.shaderSource(r,a),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let n=e.getShaderInfoLog(r)||"",l=a.split(`
`).map((f,s)=>String(s+1).padStart(4)+": "+f).join(`
`);throw e.deleteShader(r),new Error(`[gl] compile failed for ${o}:
${n}
${l}`)}return r}function rm(e,t,a,o){let r=a>1;switch(t){case e.FLOAT:return r?i=>e.uniform1fv(o,i):i=>e.uniform1f(o,i);case e.FLOAT_VEC2:return i=>e.uniform2fv(o,i);case e.FLOAT_VEC3:return i=>e.uniform3fv(o,i);case e.FLOAT_VEC4:return i=>e.uniform4fv(o,i);case e.INT:case e.BOOL:return r?i=>e.uniform1iv(o,i):i=>e.uniform1i(o,i);case e.INT_VEC2:case e.BOOL_VEC2:return i=>e.uniform2iv(o,i);case e.INT_VEC3:case e.BOOL_VEC3:return i=>e.uniform3iv(o,i);case e.INT_VEC4:case e.BOOL_VEC4:return i=>e.uniform4iv(o,i);case e.FLOAT_MAT2:return i=>e.uniformMatrix2fv(o,!1,i);case e.FLOAT_MAT3:return i=>e.uniformMatrix3fv(o,!1,i);case e.FLOAT_MAT4:return i=>e.uniformMatrix4fv(o,!1,i);case e.SAMPLER_2D:case e.SAMPLER_3D:case e.SAMPLER_2D_ARRAY:case e.INT_SAMPLER_2D:case e.UNSIGNED_INT_SAMPLER_2D:{let i=t===e.SAMPLER_3D?e.TEXTURE_3D:t===e.SAMPLER_2D_ARRAY?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D;return n=>{if(typeof n=="number"){e.uniform1i(o,n);return}e.activeTexture(e.TEXTURE0+n.unit),e.bindTexture(n.target||i,n.tex),e.uniform1i(o,n.unit)}}default:return()=>{throw new Error("[gl] unsupported uniform type 0x"+t.toString(16))}}}function Wt(e,t){let a=e.createTexture(),o=t.depth?e.TEXTURE_3D:e.TEXTURE_2D,r=t.internalFormat??e.RGBA8,i=t.format??e.RGBA,n=t.type??e.UNSIGNED_BYTE,l=t.filter??e.NEAREST,f=t.wrap??e.CLAMP_TO_EDGE;return e.bindTexture(o,a),t.depth?(e.texImage3D(o,0,r,t.width,t.height,t.depth,0,i,n,t.data??null),e.texParameteri(o,e.TEXTURE_WRAP_R,f)):e.texImage2D(o,0,r,t.width,t.height,0,i,n,t.data??null),e.texParameteri(o,e.TEXTURE_MIN_FILTER,l),e.texParameteri(o,e.TEXTURE_MAG_FILTER,l),e.texParameteri(o,e.TEXTURE_WRAP_S,f),e.texParameteri(o,e.TEXTURE_WRAP_T,f),ru(e,a,t.width*t.height*(t.depth||1)*am(e,r),`${t.width}x${t.height}${t.depth?"x"+t.depth:""} ${om(e,r)}`),a}function We(e,t){let a=t.attachments??[{}],o=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,o);let r=a.map((f,s)=>{let c=Wt(e,{width:t.width,height:t.height,...f});return e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+s,e.TEXTURE_2D,c,0),c}),i=null;t.depth&&(i=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,i),i&&ru(e,i,t.width*t.height*4,`${t.width}x${t.height} depth`));let n=e.checkFramebufferStatus(e.FRAMEBUFFER);if(n!==e.FRAMEBUFFER_COMPLETE)throw new Error("[gl] framebuffer incomplete: 0x"+n.toString(16));e.bindFramebuffer(e.FRAMEBUFFER,null);let l=r.map((f,s)=>e.COLOR_ATTACHMENT0+s);return{fbo:o,tex:r,depth:i,width:t.width,height:t.height,bind(){e.bindFramebuffer(e.FRAMEBUFFER,o),e.viewport(0,0,t.width,t.height),e.drawBuffers(l)},dispose(){e.deleteFramebuffer(o),r.forEach(f=>e.deleteTexture(f)),i&&e.deleteRenderbuffer(i)}}}function wt(e){e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3)}function qo(e,t){return t.floatTargets?{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE}}function lu(e,t){let o=t.timerExt,r={},i=[],n=[],l=[],f=null;return{results:r,get pendingCount(){return n.length},get poolSize(){return i.length},begin(s){if(!o||f||n.length>=64)return;let c=i.length?i.pop():e.createQuery();if(!c)return;e.beginQuery(o.TIME_ELAPSED_EXT,c),f=c;let u=l.length?l.pop():{name:"",q:null};u.name=s,u.q=c,n.push(u)},end(){!o||!f||(e.endQuery(o.TIME_ELAPSED_EXT),f=null)},poll(){if(!o||n.length===0)return r;let s=e.getParameter(o.GPU_DISJOINT_EXT),c=0;for(let u=0;u<n.length;u++){let h=n[u],d=h.q;d!==f&&e.getQueryParameter(d,e.QUERY_RESULT_AVAILABLE)?(s||(r[h.name]=e.getQueryParameter(d,e.QUERY_RESULT)/1e6),i.push(d),h.q=null,l.push(h)):n[c++]=h}return n.length=c,r},dispose(){f&&(e.endQuery(o.TIME_ELAPSED_EXT),f=null);for(let s of n)s.q&&e.deleteQuery(s.q);for(let s of i)e.deleteQuery(s);n.length=0,i.length=0,l.length=0}}}var cu=2.2767857142857144,Ur=new Float32Array(256);Ur[0]=1;var xi=16,fu=new Map([[xi,0]]),Ln=1,uu=1,Gs=(e,t,a)=>{let o=e==null?t:+e;return Math.max(0,Math.min(a*xi,Math.round((o===o?o:t)*xi)))};function zn(e){if(typeof e=="number"){if(!(e>=0&&e<32))throw new RangeError(`materialId: id ${e} is outside 0..31`);return e|0}if(!e)return 0;let t=Gs(e.receive,1,2),a=Gs(e.gloss,0,1),o=Gs(e.transl,0,1),r=Gs(e.reflect,0,1),i=t+a*64+o*64*32+r*64*32*32+(e.unlit?2048*32*32:0),n=fu.get(i);if(n!==void 0)return n;if(Ln>=32)throw new RangeError("materialId: more than 32 distinct materials (light props are held in 1/16 steps: merge the ones that differ by less)");let l=Ln++,f=l*8;return Ur[f]=t/xi,Ur[f+1]=a/xi,Ur[f+2]=o/xi,Ur[f+3]=r/xi,Ur[f+4]=e.unlit?1:0,fu.set(i,l),uu++,l}var Xs=()=>Ln,Tl=()=>uu;function hu(){for(let e=1;e<Ln;e++)if(Ur[e*8+4]>.5)return!0;return!1}function Al(e=new Uint8Array(256)){for(let t=0;t<32;t++){let a=t*8,o=Ur,r=t<Ln;e[t*4]=Math.round((r?o[a]:1)*112),e[t*4+1]=Math.round(o[a+1]*255),e[t*4+2]=Math.round(o[a+2]*255),e[t*4+3]=Math.round(o[a+3]*255);let i=(32+t)*4;e[i]=o[a+4]>.5?255:0,e[i+1]=0,e[i+2]=0,e[i+3]=0}return e}var im=Object.freeze({NEAR:{z:.06,parallax:1.25},FORE:{z:.14,parallax:1.1},FRONT:{z:.3},HERO:{z:.36},ACTOR:{z:.38},SURFACE:{z:.42},PROP:{z:.46},WALL:{z:.56},BG1:{z:.68,parallax:.75},BG2:{z:.8,parallax:.5},BG3:{z:.92,parallax:.25},SKY:{z:1,parallax:.05}}),nm=["FRONT","HERO","ACTOR","SURFACE","WALL"],La=e=>Number.isInteger(e)?e.toFixed(1):String(e),du=.97,co=e=>Math.max(1,Math.min(255,Math.round(e*255))),sm=e=>e/255;function Rl(e=im,t={}){let a=[];for(let M of Object.keys(e)){let b=e[M];if(!b||typeof b.z!="number"||!(b.z>0&&b.z<=1))throw new Error(`depth band ${M}: z must be in (0, 1]`);a.push({name:M,z:b.z,parallax:typeof b.parallax=="number"?b.parallax:1})}for(let M of nm)if(!a.some(b=>b.name===M))throw new Error(`depth model needs a ${M} band`);a.sort((M,b)=>M.z-b.z);let o={},r={};for(let M of a)o[M.name]=M.z,r[M.name]=M.parallax;let i=o.WALL,n=o.FRONT,l=a.filter(M=>M.z>i&&M.parallax!==1&&M.z<.97),f=a.filter(M=>M.z>=.97),s=l.length?l[l.length-1].z:i,c=(M,b)=>(M+b)/2,u=t.bgStart??(l.length?c(i,l[0].z):c(i,1)),h=l.length>1?c(l[0].z,l[1].z):2,d=l.length>2?c(l[1].z,l[2].z):2,p=[];for(let M=0;M<a.length;M++){let b=a[M],D=a[M+1];if(!D){p.push([1/0,b.parallax]);break}D.parallax!==b.parallax&&p.push([c(b.z,D.z),b.parallax])}let x=M=>{for(let[b,D]of p)if(M<b)return D;return p[p.length-1][1]},m=La(p[p.length-1][1]);for(let M=p.length-2;M>=0;M--)m=`(z) < ${La(p[M][0])} ? ${La(p[M][1])} : ${m}`;let _={playMin:t.playMin??n-.05,playMax:t.playMax??i,behind:t.behind??i+.02,frameZ:t.frameZ??.18,fullFg:t.fullFg??n-.02,skyZ:t.skyZ??.97,airZ:t.airZ??.5,tol:t.tol??.045},R=Math.round(o.HERO*255),g=Math.round(o.ACTOR*255),w=[`#define Z_FRONT ${La(n)}`,`#define Z_WALL ${La(i)}`,`#define Z_FAR ${La(s)}`,`#define Z_SURFACE ${La(o.SURFACE)}`,`#define PLAY_Z_MIN ${La(_.playMin)}`,`#define PLAY_Z_MAX ${La(_.playMax)}`,`#define Z_BEHIND ${La(_.behind)}`,`#define Z_FRAME ${La(_.frameZ)}`,`#define Z_FULL_FG ${La(_.fullFg)}`,`#define Z_BG_START ${La(u)}`,`#define Z_BG_SPLIT1 ${La(h)}`,`#define Z_BG_SPLIT2 ${La(d)}`,`#define Z_AIR ${La(_.airZ)}`,`#define CLS_TOL ${La(_.tol)}`,`#define ZB_ACTOR_MIN ${La(R-1)}`,`#define ZB_ACTOR_MAX ${La(g+1)}`,`#define ZB_HERO_MAX ${La(R+1.5)}`,`#define PARALLAX_OF(z) (${m})`].join(`
`)+`
`;return Object.freeze({Z:Object.freeze(o),PARALLAX:Object.freeze(r),bands:Object.freeze(a),..._,bgStart:u,bgSplit1:h,bgSplit2:d,far:s,zToByte:co,byteToZ:sm,parallaxOf:x,glsl:w,parallaxGlsl:m})}var qa=Rl(),js=qa.Z,o_=qa.PARALLAX,r_=qa.playMin,i_=qa.playMax;var Ra=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision mediump sampler3D;
`,Hs=`
// depth defines: see depth.js (Z_FRONT, Z_WALL, PLAY_Z_MIN, PLAY_Z_MAX, \u2026)
`,Go=`
vec3 srgbToLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}
vec3 linearToSrgb(vec3 c) {
  c = max(c, vec3(0.0));
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Jo=`
const int BAYER4[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
float bayer4(ivec2 p) { return (float(BAYER4[(p.y & 3) * 4 + (p.x & 3)]) + 0.5) / 16.0; }
`,Ws=`
float hash21(ivec2 p) {
  uint h = (uint(p.x) * 0x27D4EB2Du) ^ (uint(p.y) * 0x165667B1u);
  h = (h ^ (h >> 15)) * 0x2C1B3C6Du;
  h = (h ^ (h >> 12)) * 0x297A2D39u;
  return float(h ^ (h >> 15)) / 4294967296.0;
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  f = f * f * (3.0 - 2.0 * f);
  ivec2 ip = ivec2(i);
  float a = hash21(ip), b = hash21(ip + ivec2(1, 0));
  float c = hash21(ip + ivec2(0, 1)), d = hash21(ip + ivec2(1, 1));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
`,$s=`
bool thinLine(vec2 p, vec2 a, vec2 b, bool firstIsB) {
  const float TIE = 1.0 / 1024.0;
  vec2 d = b - a;
  vec2 m = 0.5 * (a + b);
  bool xMajor = abs(d.x) >= abs(d.y);
  // "u" = major axis, "v" = minor axis
  float pu = xMajor ? p.x : p.y, pv = xMajor ? p.y : p.x;
  float au = xMajor ? a.x : a.y, av = xMajor ? a.y : a.x;
  float bu = xMajor ? b.x : b.y, bv = xMajor ? b.y : b.x;
  float du = bu - au, dv = bv - av;
  float mv = xMajor ? m.y : m.x;
  float lo = min(au, bu), hi = max(au, bu);
  if (ceil(lo - 0.5) + 0.5 > hi) return all(equal(floor(p), floor(m)));   // no pixel centre in range
  if (pu < lo || pu > hi) return false;
  float v = du != 0.0 ? av + (pu - au) * (dv / du) : av;
  float vr = floor(v + 0.5);                 // nearest pixel boundary
  float row = floor(v);
  if (abs(v - vr) < TIE) {                   // through a pixel corner: rows vr-1 and vr tie
    float toward = mv - v;
    if (abs(toward) < TIE) toward = (firstIsB ? bv : av) - v;
    if (abs(toward) < TIE) toward = 1.0;
    row = toward > 0.0 ? vr : vr - 1.0;
  }
  return row == floor(pv);
}
float distL1(vec2 p, vec2 a, vec2 b) {
  vec2 d = b - a, q = p - a;
  float best = min(abs(q.x) + abs(q.y), abs(q.x - d.x) + abs(q.y - d.y));
  if (d.x != 0.0) { vec2 e = q - d * clamp(q.x / d.x, 0.0, 1.0); best = min(best, abs(e.x) + abs(e.y)); }
  if (d.y != 0.0) { vec2 e = q - d * clamp(q.y / d.y, 0.0, 1.0); best = min(best, abs(e.x) + abs(e.y)); }
  return best;
}
bool thinChain(vec2 p, vec2 a, vec2 b) {
  // sampled slightly up-left so a segment exactly on a pixel boundary takes the pixel that starts there
  return distL1(p - vec2(1.0 / 256.0, 1.0 / 512.0), a, b) <= 0.5;
}
`,pr=`
#define MAX_CLS 8
uniform float u_clsZ[MAX_CLS];   // nominal z per class; world and unused slots hold -10
uniform int u_clsWorld;          // index of the world class
uniform int u_clsSky;            // index of the screen-anchored sky class, or -1
uniform int u_clsCount;
int scrollClass(float zb) {
  if (zb >= 254.5 && u_clsSky >= 0) return u_clsSky;
  float z = zb / 255.0;
  int best = u_clsWorld;
  float bd = CLS_TOL;
  for (int i = 0; i < MAX_CLS; i++) {
    if (i >= u_clsCount) break;
    float d = abs(z - u_clsZ[i]);
    if (d < bd) { bd = d; best = i; }
  }
  return best;
}
`,Vs=`
vec2 homeView(vec2 lp, vec2 par, vec2 range, out vec2 homeCam) {
  homeCam = clamp((lp - VIEW_HALF) / max(par, vec2(1.0e-3)), vec2(0.0), range);
  return lp - homeCam * par;
}
`;var Sl=0,mu=1,Ks=2,Ys=3,Zs=4,pu=5,Fl=6,El=7,xu=`
#define T_RECT 0
#define T_RECT_ROT 1
#define T_LINE 2
#define T_CAPSULE 3
#define T_CIRCLE 4
#define T_ELLIPSE 5
#define T_QUAD 6
#define T_TRI 7
`,_u=`#version 300 es
precision highp float;
precision highp int;
${xu}
layout(location = 0) in vec4 a_g0;
layout(location = 1) in vec4 a_g1;
layout(location = 2) in vec4 a_color;
layout(location = 3) in uvec4 a_style;
layout(location = 4) in vec4 a_outline;
layout(location = 5) in float a_param;
uniform vec2 u_origin;    // world px of buffer coordinate (0,0)  (= integer camera - pad)
uniform vec2 u_bufSize;
flat out vec4 v_g0;
flat out vec4 v_g1;
flat out vec4 v_color;
flat out ivec4 v_style;
flat out float v_mat;
flat out vec3 v_outline;
flat out float v_param;

void main() {
  int type = int(a_style.z & 15u);
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 s = c * 2.0 - 1.0;
  vec4 g0 = a_g0, g1 = a_g1;
  vec2 pos;
  const float PAD = 1.5;
  if (type == T_RECT) {
    g0 -= u_origin.xyxy;
    pos = mix(g0.xy - 0.5, g0.zw + 0.5, c);
  } else if (type == T_RECT_ROT || type == T_ELLIPSE) {
    g0.xy -= u_origin;
    vec2 ax = g1.xy, ay = vec2(-g1.y, g1.x);
    vec2 h = g0.zw + PAD;
    pos = g0.xy + ax * (h.x * s.x) + ay * (h.y * s.y);
  } else if (type == T_LINE || type == T_CAPSULE) {
    g0 -= u_origin.xyxy;
    vec2 a = g0.xy, b = g0.zw;
    vec2 d = b - a;
    float len = length(d);
    vec2 t = len > 1e-5 ? d / len : vec2(1.0, 0.0);
    vec2 n = vec2(-t.y, t.x);
    float r = (type == T_LINE ? 0.5 : max(g1.x, g1.y)) + PAD;
    pos = mix(a - t * r, b + t * r, c.x) + n * (r * s.y);
  } else if (type == T_CIRCLE) {
    g0.xy -= u_origin;
    pos = g0.xy + (g0.z + PAD) * s;
  } else {
    g0 -= u_origin.xyxy;
    g1 -= u_origin.xyxy;
    vec2 lo = min(min(g0.xy, g0.zw), min(g1.xy, g1.zw));
    vec2 hi = max(max(g0.xy, g0.zw), max(g1.xy, g1.zw));
    pos = mix(lo - PAD, hi + PAD, c);
  }
  v_g0 = g0;
  v_g1 = g1;
  v_color = a_color;
  v_style = ivec4(a_style);
  v_outline = a_outline.rgb;
  v_mat = a_outline.a > 0.99 ? 0.0 : a_outline.a;   // 255 = an outline without a material
  v_param = a_param;
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,yu=`${Ra}
${xu}
flat in vec4 v_g0;
flat in vec4 v_g1;
flat in vec4 v_color;
flat in ivec4 v_style;
flat in float v_mat;
flat in vec3 v_outline;
flat in float v_param;
layout(location = 0) out vec4 o_albedo;
layout(location = 1) out vec4 o_aux;
layout(location = 2) out vec4 o_mat;   // material id, ao (0 for dynamic primitives)

const vec2 BIAS = vec2(1.0 / 256.0, 1.0 / 512.0);
const float SLACK = 1.0 / 4096.0;
const float BEVEL_W = 2.0;
${$s}

// Exact signed distance to a tapered capsule (hull of two discs). g = unit gradient,
// rl = local radius (for the shading dome). Requires |b-a| > |ra-rb| (batch.js guarantees it).
float sdCapsule(vec2 p, vec2 a, vec2 b, float ra, float rb, out vec2 g, out float rl) {
  vec2 ab = b - a;
  float len = length(ab);
  vec2 t = ab / len;
  vec2 n = vec2(-t.y, t.x);
  vec2 q = p - a;
  float y = dot(q, t);
  float xs = dot(q, n);
  float x = abs(xs);
  float sx = xs < 0.0 ? -1.0 : 1.0;
  float s = (ra - rb) / len;
  float c = sqrt(max(0.0, 1.0 - s * s));
  float k = c * y - s * x;
  float d;
  vec2 gl;
  if (k < 0.0) {
    float l = length(vec2(x, y));
    d = l - ra;
    gl = l > 1e-5 ? vec2(x, y) / l : vec2(0.0);
    rl = ra;
  } else if (k > c * len) {
    vec2 e = vec2(x, y - len);
    float l = length(e);
    d = l - rb;
    gl = l > 1e-5 ? e / l : vec2(0.0);
    rl = rb;
  } else {
    d = c * x + s * y - ra;
    gl = vec2(c, s);
    rl = mix(ra, rb, clamp(k / max(c * len, 1e-5), 0.0, 1.0));
  }
  g = n * (gl.x * sx) + t * gl.y;
  return d;
}

float capsuleD(vec2 p) {
  vec2 g; float rl;
  return sdCapsule(p, v_g0.xy, v_g0.zw, v_g1.x, v_g1.y, g, rl);
}

float ellipseF(vec2 q, vec2 r) { vec2 k = q / r; return dot(k, k); }

void main() {
  vec2 p = gl_FragCoord.xy;       // buffer px centre (y down)
  vec2 pb = p + BIAS;
  int flags = v_style.z;
  int type = flags & 15;
  int shade = (flags >> 4) & 3;
  bool wantOutline = (flags & 64) != 0;
  bool assist = (flags & 128) != 0;
  int flags1 = v_style.w;

  float d = 0.0;        // signed distance (<= 0 inside), exact enough for the 1 px bands
  vec2 g = vec2(0.0);   // outward unit gradient
  float R = v_param;    // dome half-width
  bool edge = false;    // pixel has a 4-neighbour outside the shape

  if (type == T_RECT) {
    vec2 lo = v_g0.xy, hi = v_g0.zw;
    if (p.x < lo.x || p.y < lo.y || p.x >= hi.x || p.y >= hi.y) discard;
    vec2 dq = max(lo - p, p - hi);
    vec2 sg = vec2(p.x * 2.0 < lo.x + hi.x ? -1.0 : 1.0, p.y * 2.0 < lo.y + hi.y ? -1.0 : 1.0);
    if (dq.x > dq.y) { d = dq.x; g = vec2(sg.x, 0.0); } else { d = dq.y; g = vec2(0.0, sg.y); }
    edge = p.x - 1.0 < lo.x || p.y - 1.0 < lo.y || p.x + 1.0 >= hi.x || p.y + 1.0 >= hi.y;
  } else if (type == T_RECT_ROT) {
    vec2 ax = v_g1.xy, ay = vec2(-v_g1.y, v_g1.x);
    vec2 q = pb - v_g0.xy;
    vec2 ql = vec2(dot(q, ax), dot(q, ay));
    vec2 dq = abs(ql) - v_g0.zw;
    if (max(dq.x, dq.y) > SLACK) discard;
    if (dq.x > dq.y) { d = dq.x; g = ax * (ql.x < 0.0 ? -1.0 : 1.0); }
    else { d = dq.y; g = ay * (ql.y < 0.0 ? -1.0 : 1.0); }
    float m = max(abs(ax.x), abs(ax.y));
    edge = max(dq.x, dq.y) + m > SLACK;
  } else if (type == T_LINE) {
    if (!((flags1 & 16) != 0 ? thinChain(p, v_g0.xy, v_g0.zw) : thinLine(p, v_g0.xy, v_g0.zw, (flags1 & 32) != 0))) discard;
    wantOutline = false;
  } else if (type == T_CAPSULE) {
    float rl;
    d = sdCapsule(pb, v_g0.xy, v_g0.zw, v_g1.x, v_g1.y, g, rl);
    R = rl;
    if (d > SLACK) {
      if (!(assist && ((flags1 & 16) != 0 ? thinChain(p, v_g0.xy, v_g0.zw) : thinLine(p, v_g0.xy, v_g0.zw, false)))) discard;
      d = 0.0; g = vec2(0.0); edge = true;
    } else if (wantOutline) {
      edge = capsuleD(pb + vec2(1.0, 0.0)) > SLACK || capsuleD(pb - vec2(1.0, 0.0)) > SLACK
          || capsuleD(pb + vec2(0.0, 1.0)) > SLACK || capsuleD(pb - vec2(0.0, 1.0)) > SLACK;
    }
  } else if (type == T_CIRCLE) {
    vec2 q = p - v_g0.xy;
    float r = v_g0.z, r2 = r * r;
    float l2 = dot(q, q);
    if (l2 > r2) discard;
    float l = sqrt(l2);
    d = l - r;
    g = l > 1e-5 ? q / l : vec2(0.0);
    R = r;
    vec2 qa = abs(q) + 1.0;   // the farther of the two neighbours on each axis
    edge = qa.x * qa.x + q.y * q.y > r2 || q.x * q.x + qa.y * qa.y > r2;
  } else if (type == T_ELLIPSE) {
    vec2 ax = v_g1.xy, ay = vec2(-v_g1.y, v_g1.x);
    vec2 q = p - v_g0.xy;
    vec2 ql = vec2(dot(q, ax), dot(q, ay));
    vec2 r = v_g0.zw;
    float f = ellipseF(ql, r);
    if (f > 1.0) discard;
    float k1 = sqrt(f);
    vec2 gq = ql / (r * r);
    float k2 = length(gq);
    d = k2 > 1e-6 ? k1 * (k1 - 1.0) / k2 : -min(r.x, r.y);
    vec2 gl = k2 > 1e-6 ? gq / k2 : vec2(0.0);
    g = ax * gl.x + ay * gl.y;
    R = min(r.x, r.y);
    if (shade == 1) { d = (k1 - 1.0) * R; }   // dome from the implicit function: smooth on any aspect
    // neighbours along world x / y expressed in the ellipse frame
    vec2 ex = vec2(ax.x, ay.x), ey = vec2(ax.y, ay.y);
    edge = ellipseF(ql + ex, r) > 1.0 || ellipseF(ql - ex, r) > 1.0
        || ellipseF(ql + ey, r) > 1.0 || ellipseF(ql - ey, r) > 1.0;
  } else {
    // convex polygon: 3 or 4 half-planes; flags1 bits 0..3 mark edges that are real silhouette
    // edges (fan-internal edges do not outline or bevel)
    vec2 V[4] = vec2[4](v_g0.xy, v_g0.zw, v_g1.xy, v_g1.zw);
    int n = type == T_TRI ? 3 : 4;
    float dmax = -1e9, dext = -1e9, band = -1e9;
    for (int i = 0; i < 4; i++) {
      if (i >= n) break;
      vec2 va = V[i];
      vec2 vb = V[i + 1 == n ? 0 : i + 1];
      vec2 e = vb - va;
      float l = length(e);
      if (l < 1e-6) continue;
      vec2 nn = vec2(e.y, -e.x) / l;
      float di = dot(pb - va, nn);
      dmax = max(dmax, di);
      if (((flags1 >> i) & 1) != 0) {
        if (di > dext) { dext = di; g = nn; }
        band = max(band, di + max(abs(nn.x), abs(nn.y)));
      }
    }
    if (dmax > SLACK) discard;
    d = min(dext, 0.0);
    edge = band > SLACK;
  }

  vec3 col = v_color.rgb;
  float emis = float(v_style.y);
  if (wantOutline && edge) { col = v_outline; emis = 0.0; }

  vec2 nrm = vec2(0.0);
  if (shade == 1) nrm = g * clamp(1.0 + d / max(R, 0.5), 0.0, 1.0);
  else if (shade == 2) nrm = g * clamp(1.0 + d / min(max(R, 0.5), BEVEL_W), 0.0, 1.0);

  float z = float(v_style.x) / 255.0;
  o_albedo = vec4(col, v_color.a);
  o_aux = vec4(z, emis / 255.0, (nrm * 127.0 + 128.0) / 255.0);
  o_mat = vec4(v_mat, 0.0, 0.0, 0.0);
  gl_FragDepth = z;
}
`;var lm=co(js.ACTOR),e0=12,Dn=e0*4,Hi=64<<16,In=8388608,fm=16<<24,Ll=32<<24,qr=.75,bu=6,uo=(e,t)=>e>>16&255|e&65280|(e&255)<<16|t<<24,gu=e=>e===!0?255:e<0?0:e>255?255:e|0,cm=e=>{let t=e.z;return t!==void 0?co(t):-1},um=e=>{let t=e.emis;return t!==void 0?gu(t):-1},Wi=new Float64Array(2),Cn=0,ko=1,On=2,Qs=3,xr=4,To=5,_r=6,Js=7,yr=8,$i=9,Gr=10,hm=14,dm=e=>1+Math.round((e<0?0:e>255?255:e)*hm/255);var mm=1,pm=2,xm=4,_m=8,ym=16,bm=32,gm=64;var t0=class{constructor(t=4096){this._cap=t,this._defZB=lm,this._buf=new ArrayBuffer(t*Dn),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._scratch=new Float32Array(256),this._sx=new Float32Array(128),this._sy=new Float32Array(128),this._sw=new Float64Array(128),this._lb=new Float64Array(bu*64),this.hasEmissive=!1,this._uploaded=0,this._s=new Int32Array(12),this._s[xr]=-1,this._s[yr]=-1,this.resetStyle(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null}get defaultZ(){return this._defZB/255}set defaultZ(t){this._defZB=co(t)}resetStyle(){return this._s[Cn]=this._defZB,this._s[Js]=0,this._s[On]=0,this._s[Qs]=0,this._s[xr]=-1,this._s[yr]=-1,this._s[$i]=0,this._restyle(),this}style(t){let a=t._m;if(a!==void 0){let c=t;return a&mm&&(this._s[Cn]=c._zb),a&pm&&(this._s[Js]=c._occ),a&xm&&(this._s[On]=c._emis),a&_m&&(this._s[Qs]=c._shade),a&ym&&(this._s[xr]=c._outline),a&bm&&(this._s[yr]=c._egi),a&gm&&(this._s[$i]=c._mat),this._restyle(),this}let o=t,r=this._s,i=o.occ,n=o.shade,l=o.outline,f=o.emisGI;if("z"in o){let c=cm(o);c>=0&&(r[Cn]=c)}if(i!==void 0&&(r[Js]=gu(i)),"emis"in o){let c=um(o);c>=0&&(r[On]=c)}if(n!==void 0&&(r[Qs]=n==="round"?1:n==="bevel"?2:0),l!==void 0&&(r[xr]=l===null||l===!1||l<0?-1:l),f!==void 0)r[yr]=f===null||f===!1||f<0?-1:f>255?255:f|0;else{let c=o.noGI;c!==void 0&&(r[yr]=c?0:-1)}let s=o.mat;return s!==void 0&&(r[$i]=zn(s)),this._restyle(),this}styleZ(t,a){return this.style(t),this._s[Cn]=a|0,this._restyle(),this}_restyle(){this._s[ko]=this._s[yr]>=0?dm(this._s[yr]):this._s[Js],this._s[To]=(this._s[Cn]|this._s[On]<<8|this._s[Qs]<<20|(this._s[xr]>=0?Hi:0))>>>0,this._s[Gr]=this._s[$i]<<24,this._s[_r]=this._s[xr]>=0?uo(this._s[xr],this._s[$i]>0?this._s[$i]:255):this._s[Gr]}_next(){return this.count===this._cap&&this._grow(),(this._s[yr]<0?this._s[On]!==0:this._s[yr]>0)&&(this.hasEmissive=!0),this.count++*e0}_grow(){let t=this._cap*2,a=new ArrayBuffer(t*Dn);new Uint32Array(a).set(this._u),this._buf=a,this._f=new Float32Array(a),this._u=new Uint32Array(a),this._cap=t}hash(){let t=this._u,a=this.count*e0,o=2166136261^this.count,r=0;for(let i=0;i<a;i++){let n=t[i];o=Math.imul(o^n,16777619),r=r+Math.imul(n^i,2654435761)|0}return(o^r>>>7^Math.imul(r,2246822507))&1073741823}clear(){return this.count=0,this.hasEmissive=!1,this}rect(t,a,o,r,i,n=0){if(o<0&&(t+=o,o=-o),r<0&&(a+=r,r=-r),o===0||r===0)return this;let l=this._next(),f=this._f,s=this._u;return n===0?(f[l]=t,f[l+1]=a,f[l+2]=t+o,f[l+3]=a+r,f[l+4]=0,f[l+5]=0,f[l+6]=0,f[l+7]=0,s[l+9]=(this._s[To]|Sl<<16)>>>0):(f[l]=t+o*.5,f[l+1]=a+r*.5,f[l+2]=o*.5,f[l+3]=r*.5,f[l+4]=Math.cos(n),f[l+5]=Math.sin(n),f[l+6]=0,f[l+7]=0,s[l+9]=(this._s[To]|mu<<16)>>>0),s[l+8]=uo(i,this._s[ko]),s[l+10]=this._s[_r],f[l+11]=(o<r?o:r)*.5,this}pixel(t,a,o){let r=this._next(),i=this._f,n=this._u;return t=Math.floor(t),a=Math.floor(a),i[r]=t,i[r+1]=a,i[r+2]=t+1,i[r+3]=a+1,i[r+4]=0,i[r+5]=0,i[r+6]=0,i[r+7]=0,n[r+8]=uo(o,this._s[ko]),n[r+9]=(this._s[To]&~Hi|Sl<<16)>>>0,n[r+10]=this._s[Gr],i[r+11]=.5,this}line(t,a,o,r,i,n){if(!(i>=0&&i<=4096))throw new RangeError(`r.batch.line(x0, y0, x1, y1, width, color): width ${i} is not a px width (PixelBuf.line takes color, width; r.batch.line takes width, color)`);return i>=1.5?this.capsule(t,a,o,r,i*.5,i*.5,n):(this._thin(t,a,o,r,uo(n,this._s[ko]),this._s[To]),this)}_thin(t,a,o,r,i,n){let l=o-t,f=r-a,s=0;if(Math.abs(l)>=Math.abs(f)?l<0:f<0){let d=t;t=o,o=d,d=a,a=r,r=d,s=Ll}let c=this._next(),u=this._f,h=this._u;u[c]=t,u[c+1]=a,u[c+2]=o,u[c+3]=r,u[c+4]=0,u[c+5]=0,u[c+6]=0,u[c+7]=0,h[c+8]=i,h[c+9]=(n&~(Hi|In)|Ks<<16|s)>>>0,h[c+10]=this._s[Gr],u[c+11]=.5}capsule(t,a,o,r,i,n,l){return this._capsule(t,a,o,r,i,n,uo(l,this._s[ko]),this._s[To],this._s[_r],0,!0),this}_capsule(t,a,o,r,i,n,l,f,s,c,u){i<0&&(i=0),n<0&&(n=0);let h=i>n?i:n;if(h<qr){u&&this._thin(t,a,o,r,l,(f|c)>>>0);return}let d=o-t,p=r-a,x=i-n;if(d*d+p*p<=x*x+1e-6){i>=n?this._circle(t,a,i,l,f,s):this._circle(o,r,n,l,f,s);return}let m=this._next(),_=this._f,R=this._u;_[m]=t,_[m+1]=a,_[m+2]=o,_[m+3]=r,_[m+4]=i,_[m+5]=n,_[m+6]=0,_[m+7]=0,R[m+8]=l,R[m+9]=(f|Ys<<16|c|(u&&(i<qr||n<qr)?In:0))>>>0,R[m+10]=s,_[m+11]=h}circle(t,a,o,r){return o<qr?this.pixel(t,a,r):(this._circle(t,a,o,uo(r,this._s[ko]),this._s[To],this._s[_r]),this)}_circle(t,a,o,r,i,n){let l=this._next(),f=this._f,s=this._u;f[l]=t,f[l+1]=a,f[l+2]=o,f[l+3]=0,f[l+4]=0,f[l+5]=0,f[l+6]=0,f[l+7]=0,s[l+8]=r,s[l+9]=(i|Zs<<16)>>>0,s[l+10]=n,f[l+11]=o}ellipse(t,a,o,r,i,n){o<.5&&(o=.5),r<.5&&(r=.5);let l=this._next(),f=this._f,s=this._u;return f[l]=t,f[l+1]=a,f[l+2]=o,f[l+3]=r,f[l+4]=i?Math.cos(i):1,f[l+5]=i?Math.sin(i):0,f[l+6]=0,f[l+7]=0,s[l+8]=uo(n,this._s[ko]),s[l+9]=(this._s[To]|pu<<16)>>>0,s[l+10]=this._s[_r],f[l+11]=o<r?o:r,this}tri(t,a,o,r,i,n,l){let f=(o-t)*(n-a)-(i-t)*(r-a);if(f===0)return this;let s=o-t,c=r-a,u=i-o,h=n-r,d=t-i,p=a-n,x=Math.sqrt(s*s+c*c)+Math.sqrt(u*u+h*h)+Math.sqrt(d*d+p*p),m=uo(l,this._s[ko]);return Wi[1]=Math.abs(f)/x,f>0?this._poly3(t,a,o,r,i,n,m,7):this._poly3(t,a,i,n,o,r,m,7),this}quad(t,a,o,r,i,n,l,f,s){let c=t*r-o*a+(o*n-i*r)+(i*f-l*n)+(l*a-t*f);if(c===0)return this;let u=o-t,h=r-a,d=i-o,p=n-r,x=l-i,m=f-n,_=t-l,R=a-f,g=Math.sqrt(u*u+h*h)+Math.sqrt(d*d+p*p)+Math.sqrt(x*x+m*m)+Math.sqrt(_*_+R*R),w=uo(s,this._s[ko]);return Wi[1]=Math.abs(c)/g,c>0?this._poly4(t,a,o,r,i,n,l,f,w,15):this._poly4(t,a,l,f,i,n,o,r,w,15),this}_poly3(t,a,o,r,i,n,l,f){let s=this._next(),c=this._f,u=this._u;c[s]=t,c[s+1]=a,c[s+2]=o,c[s+3]=r,c[s+4]=i,c[s+5]=n,c[s+6]=i,c[s+7]=n,u[s+8]=l,u[s+9]=(this._s[To]|El<<16|f<<24)>>>0,u[s+10]=this._s[_r],c[s+11]=Wi[1]}_poly4(t,a,o,r,i,n,l,f,s,c){let u=this._next(),h=this._f,d=this._u;h[u]=t,h[u+1]=a,h[u+2]=o,h[u+3]=r,h[u+4]=i,h[u+5]=n,h[u+6]=l,h[u+7]=f,d[u+8]=s,d[u+9]=(this._s[To]|Fl<<16|c<<24)>>>0,d[u+10]=this._s[_r],h[u+11]=Wi[1]}_load(t){let a=t.length;if(a===0)return 0;if(ArrayBuffer.isView(t))return this._scratch.length<a&&(this._scratch=new Float32Array(a*2)),this._scratch.set(t),a>>1;let o=t[0];if(typeof o=="number")return this._scratch.length<a&&(this._scratch=new Float32Array(a*2)),this._scratch.set(t),a>>1;let r=a;this._scratch.length<r*2&&(this._scratch=new Float32Array(r*4));let i=this._scratch;if(o.length!==void 0)for(let n=0;n<r;n++){let l=t[n];i[n*2]=l[0],i[n*2+1]=l[1]}else for(let n=0;n<r;n++){let l=t[n];i[n*2]=l.x,i[n*2+1]=l.y}return r}poly(t,a){let o=this._load(t);if(o<3)return this;let r=this._scratch,i=0,n=0;for(let h=0,d=o-1;h<o;d=h++){i+=r[d*2]*r[h*2+1]-r[h*2]*r[d*2+1];let p=r[h*2]-r[d*2],x=r[h*2+1]-r[d*2+1];n+=Math.sqrt(p*p+x*x)}if(i===0)return this;let l=uo(a,this._s[ko]),f=Math.abs(i)/n;if(i<0)for(let h=0,d=o-1;h<d;h++,d--){let p=r[h*2];r[h*2]=r[d*2],r[d*2]=p,p=r[h*2+1],r[h*2+1]=r[d*2+1],r[d*2+1]=p}let s=this._s[To],c=this._s[_r],u=1;for(;u+2<o;){let h=6|(u===1?1:0)|(u+2===o-1?8:0),d=u*2,p=this._next(),x=this._f,m=this._u;x[p]=r[0],x[p+1]=r[1],x[p+2]=r[d],x[p+3]=r[d+1],x[p+4]=r[d+2],x[p+5]=r[d+3],x[p+6]=r[d+4],x[p+7]=r[d+5],m[p+8]=l,m[p+9]=(s|Fl<<16|h<<24)>>>0,m[p+10]=c,x[p+11]=f,u+=2}if(u+1<o){let h=u*2,d=this._next(),p=this._f,x=this._u;p[d]=r[0],p[d+1]=r[1],p[d+2]=r[h],p[d+3]=r[h+1],p[d+4]=r[h+2],p[d+5]=r[h+3],p[d+6]=r[h+2],p[d+7]=r[h+3],x[d+8]=l,x[d+9]=(s|El<<16|(6|(u===1?1:0))<<24)>>>0,x[d+10]=c,p[d+11]=f}return this}strip(t,a,o){let r=this._load(t);if(r<2)return this;this._sx.length<r&&(this._sx=new Float32Array(r*2),this._sy=new Float32Array(r*2));let i=this._scratch,n=this._sx,l=this._sy;for(let c=0;c<r;c++)n[c]=i[c*2],l[c]=i[c*2+1];if(typeof a=="number")return this.polyline(n,l,r,a,o);let f=typeof a=="function"?r:a.length;this._sw.length<(f>r?f:r)&&(this._sw=new Float64Array((f>r?f:r)*2));let s=this._sw;if(typeof a=="function"){let c=1/(r-1);s[0]=a(0);for(let u=1;u<r;u++)s[u]=a(u*c)}else s.set(a);return this.polyline(n,l,r,s,o)}polyline(t,a,o,r,i,n=0){if(o<2)return this;if(!ArrayBuffer.isView(t)||!ArrayBuffer.isView(a)){let u=t.length>a.length?t.length:a.length;this._sx.length<u&&(this._sx=new Float32Array(u*2),this._sy=new Float32Array(u*2)),this._sx.set(t),this._sy.set(a),t=this._sx,a=this._sy}if(typeof r!="number"&&!ArrayBuffer.isView(r)){let u=r.length;this._sw.length<u&&(this._sw=new Float64Array(u*2)),this._sw.set(r),r=this._sw}let l=uo(i,this._s[ko]),f=(this._s[To]&~Hi)>>>0,s=o>2?fm:0,c=typeof r=="number"?null:r;return Wi[0]=typeof r=="number"?r:0,this._s[xr]>=0?(this._chainXY(t,a,o,n,c,uo(this._s[xr],this._s[ko]),(f&-65281)>>>0,s,0,!0),this._chainXY(t,a,o,n,c,l,f,s,1,!1)):this._chainXY(t,a,o,n,c,l,f,s,0,!0),this}_chainXY(t,a,o,r,i,n,l,f,s,c){let u=((l|f)&~(Hi|In))>>>0,h=Wi[0]*.5-s,d=Math.max(0,i!==null?i[r]*.5-s:h);for(let p=0;p+1<o;p++){let x=r+p,m=Math.max(0,i!==null?i[x+1]*.5-s:h),_=t[x],R=a[x],g=t[x+1],w=a[x+1],M=d>m?d:m,b=g-_,D=w-R,J=d-m;if(M<qr){if(c){let F=0;if(Math.abs(b)>=Math.abs(D)?b<0:D<0){let z=_;_=g,g=z,z=R,R=w,w=z,F=Ll}let C=this._next(),T=this._f,S=this._u;T[C]=_,T[C+1]=R,T[C+2]=g,T[C+3]=w,T[C+4]=0,T[C+5]=0,T[C+6]=0,T[C+7]=0,S[C+8]=n,S[C+9]=(u|Ks<<16|F)>>>0,S[C+10]=this._s[Gr],T[C+11]=.5}}else if(b*b+D*D<=J*J+1e-6){let F=this._next(),C=this._f,T=this._u;C[F]=d>=m?_:g,C[F+1]=d>=m?R:w,C[F+2]=M,C[F+3]=0,C[F+4]=0,C[F+5]=0,C[F+6]=0,C[F+7]=0,T[F+8]=n,T[F+9]=(l|Zs<<16)>>>0,T[F+10]=this._s[Gr],C[F+11]=M}else{let F=this._next(),C=this._f,T=this._u;C[F]=_,C[F+1]=R,C[F+2]=g,C[F+3]=w,C[F+4]=d,C[F+5]=m,C[F+6]=0,C[F+7]=0,T[F+8]=n,T[F+9]=(l|Ys<<16|f|(c&&(d<qr||m<qr)?In:0))>>>0,T[F+10]=this._s[Gr],C[F+11]=M}d=m}}lines(t,a,o=-1,r=0){if(!ArrayBuffer.isView(t)){let u=t.length;this._lb.length<u&&(this._lb=new Float64Array(u*2)),this._lb.set(t),t=this._lb}let i=this._s[ko],n=this._s[To],l=this._s[_r],f=(n&~(Hi|In))>>>0,s=o>=0,c=s?uo(o|0,i):0;for(let u=0;u<a;u++){let h=(r+u)*bu,d=t[h],p=t[h+1],x=t[h+2],m=t[h+3],_=t[h+4]*.5,R=s?c:uo(t[h+5]|0,i),g=x-d,w=m-p;if(_<qr){let M=0;if(Math.abs(g)>=Math.abs(w)?g<0:w<0){let F=d;d=x,x=F,F=p,p=m,m=F,M=Ll}let b=this._next(),D=this._f,J=this._u;D[b]=d,D[b+1]=p,D[b+2]=x,D[b+3]=m,D[b+4]=0,D[b+5]=0,D[b+6]=0,D[b+7]=0,J[b+8]=R,J[b+9]=(f|Ks<<16|M)>>>0,J[b+10]=this._s[Gr],D[b+11]=.5}else if(g*g+w*w<=1e-6){let M=this._next(),b=this._f,D=this._u;b[M]=d,b[M+1]=p,b[M+2]=_,b[M+3]=0,b[M+4]=0,b[M+5]=0,b[M+6]=0,b[M+7]=0,D[M+8]=R,D[M+9]=(n|Zs<<16)>>>0,D[M+10]=l,b[M+11]=_}else{let M=this._next(),b=this._f,D=this._u;b[M]=d,b[M+1]=p,b[M+2]=x,b[M+3]=m,b[M+4]=_,b[M+5]=_,b[M+6]=0,b[M+7]=0,D[M+8]=R,D[M+9]=(n|Ys<<16)>>>0,D[M+10]=l,b[M+11]=_}}return this}init(t){this._gl=t,this._prog=st(t,_u,yu,"batch"),this._vao=t.createVertexArray(),this._vbo=t.createBuffer(),t.bindVertexArray(this._vao),t.bindBuffer(t.ARRAY_BUFFER,this._vbo);let a=(o,r,i,n,l,f=!1)=>{t.enableVertexAttribArray(o),f?t.vertexAttribIPointer(o,r,i,Dn,l):t.vertexAttribPointer(o,r,i,n,Dn,l),t.vertexAttribDivisor(o,1)};a(0,4,t.FLOAT,!1,0),a(1,4,t.FLOAT,!1,16),a(2,4,t.UNSIGNED_BYTE,!0,32),a(3,4,t.UNSIGNED_BYTE,!1,36,!0),a(4,4,t.UNSIGNED_BYTE,!0,40),a(5,1,t.FLOAT,!1,44),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null)}flush(t,a,o,r){let i=this._gl,n=this.count;return this.lastCount=n,!i||!this._prog||n===0?0:(i.bindVertexArray(this._vao),i.bindBuffer(i.ARRAY_BUFFER,this._vbo),i.bufferData(i.ARRAY_BUFFER,this._cap*Dn,i.STREAM_DRAW),i.bufferSubData(i.ARRAY_BUFFER,0,this._u,0,n*e0),i.useProgram(this._prog.program),i.uniform2f(this._prog.loc.u_origin,t,a),i.uniform2f(this._prog.loc.u_bufSize,o,r),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,n),i.bindVertexArray(null),this._uploaded=n,n)}redraw(t,a,o,r){let i=this._gl,n=this._uploaded<this.count?this._uploaded:this.count;return!i||!this._prog||n===0?0:(i.bindVertexArray(this._vao),i.useProgram(this._prog.program),i.uniform2f(this._prog.loc.u_origin,t,a),i.uniform2f(this._prog.loc.u_bufSize,o,r),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,n),i.bindVertexArray(null),n)}dispose(){let t=this._gl;t&&(this._prog&&t.deleteProgram(this._prog.program),this._vao&&t.deleteVertexArray(this._vao),this._vbo&&t.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}};var Vi=e=>{let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)};var wu=new Map,a0=new Map,o0=new WeakMap;var br=new Float64Array(3);function Mu(e,t,a){let o=Math.cbrt(.4122214708*e+.5363325363*t+.0514459929*a),r=Math.cbrt(.2119034982*e+.6806995451*t+.1073969566*a),i=Math.cbrt(.0883024619*e+.2817188376*t+.6299787005*a);br[0]=.2104542553*o+.793617785*r-.0040720468*i,br[1]=1.9779984951*o-2.428592205*r+.4505937099*i,br[2]=.0259040371*o+.7827717662*r-.808675766*i}function ku(e,t={}){let a=typeof performance<"u"?()=>performance.now():()=>0,o=t.size??64,r=t.maxDitherDist??.25,i=t.deadZone??.08,n=t.chromaWeight??4,l=Math.min(256,e.length);if(l<1)throw new Error("[palette] empty palette");let f=a(),s=new Uint8Array(256*4),c=new Float64Array(l*3);for(let z=0;z<l;z++){let j=e[z],K=j>>16&255,te=j>>8&255,Q=j&255;s[z*4]=K,s[z*4+1]=te,s[z*4+2]=Q,s[z*4+3]=255,Mu(Vi(K),Vi(te),Vi(Q)),c[z*3]=br[0],c[z*3+1]=br[1],c[z*3+2]=br[2]}let u=Array.from({length:l},(z,j)=>j).sort((z,j)=>c[z*3]-c[j*3]),h=new Float64Array(l),d=new Float64Array(l),p=new Float64Array(l),x=new Int32Array(l);for(let z=0;z<l;z++){let j=u[z];h[z]=c[j*3],d[z]=c[j*3+1],p[z]=c[j*3+2],x[z]=j}let m=new Int32Array(l+1),_=[],R=[];for(let z=0;z<l;z++){m[z]=_.length;for(let j=0;j<l;j++){if(j===z)continue;let K=c[z*3]-c[j*3],te=(c[z*3+1]-c[j*3+1])*n,Q=(c[z*3+2]-c[j*3+2])*n,le=K*K+te*te+Q*Q;if(le>1e-10&&le<=r*r){let se=c[j*3]-c[z*3],re=c[j*3+1]-c[z*3+1],k=c[j*3+2]-c[z*3+2];_.push(j),R.push(se,re,k,se*se+re*re+k*k)}}}m[l]=_.length;let g=Int32Array.from(_),w=Float64Array.from(R),M=new Float64Array(o);for(let z=0;z<o;z++){let j=(z+.5)/o;M[z]=j<=.04045?j/12.92:Math.pow((j+.055)/1.055,2.4)}let b=new Uint8Array(o*o*o*4),D={size:o,data:b,palette:s,count:l,buildMs:0},J=0,F=!1,C=a()-f;function T(z){let j=z*o*o*4,K=M[z];for(let te=0;te<o;te++){let Q=M[te],le=-1;for(let se=0;se<o;se++,j+=4){let re=M[se],k=Math.cbrt(.4122214708*re+.5363325363*Q+.0514459929*K),N=Math.cbrt(.2119034982*re+.6806995451*Q+.1073969566*K),H=Math.cbrt(.0883024619*re+.2817188376*Q+.6299787005*K),$=.2104542553*k+.793617785*N-.0040720468*H,A=1.9779984951*k-2.428592205*N+.4505937099*H,U=.0259040371*k+.7827717662*N-.808675766*H,B=0,Y=l;for(;B<Y;){let fe=B+Y>>1;h[fe]<$?B=fe+1:Y=fe}let q=B,W=B-1,ie=0,me=1/0;if(le>=0){let fe=c[le*3]-$,ke=A-c[le*3+1],Ie=U-c[le*3+2];me=(fe*fe+ke*ke+Ie*Ie)*(1+1e-12)+1e-300}for(;;){let fe=!1;if(q<l){let ke=h[q]-$;if(ke*ke<me){let Ie=A-d[q],Ne=U-p[q],Ye=ke*ke+Ie*Ie+Ne*Ne;Ye<me&&(me=Ye,ie=x[q]),q++,fe=!0}else q=l}if(W>=0){let ke=h[W]-$;if(ke*ke<me){let Ie=A-d[W],Ne=U-p[W],Ye=ke*ke+Ie*Ie+Ne*Ne;Ye<me&&(me=Ye,ie=x[W]),W--,fe=!0}else W=-1}if(!fe)break}le=ie;let De=ie,Le=0,Se=me,Te=c[ie*3],ee=c[ie*3+1],Ce=c[ie*3+2],Ee=$-Te,V=A-ee,ue=U-Ce;for(let fe=m[ie],ke=m[ie+1];fe<ke;fe++){let Ie=fe*4,Ne=w[Ie],Ye=w[Ie+1],ze=w[Ie+2],Xe=Ee*Ne+V*Ye+ue*ze;if(Xe<=0)continue;let rt=Xe/w[Ie+3];rt>.5&&(rt=.5);let Vt=Te+Ne*rt-$,da=ee+Ye*rt-A,lt=Ce+ze*rt-U,Ga=Vt*Vt+da*da+lt*lt;Ga<Se-1e-9&&(Se=Ga,De=g[fe],Le=rt)}Le<i&&(Le=0),b[j]=ie,b[j+1]=De,b[j+2]=Math.round(Le*510),b[j+3]=255}}}function S(){let z=j=>Math.min(o-1,j*o/255|0);for(let j=0;j<l;j++){let K=z(s[j*4]),te=z(s[j*4+1]),Q=z(s[j*4+2]);for(let se=-1;se<=1;se++)for(let re=-1;re<=1;re++)for(let k=-1;k<=1;k++){let N=K+k,H=te+re,$=Q+se;if(N<0||H<0||$<0||N>=o||H>=o||$>=o)continue;let A=(N+o*(H+o*$))*4;b[A]===j&&(b[A+2]=0)}let le=(K+o*(te+o*Q))*4;b[le]=j,b[le+1]=j,b[le+2]=0}}return{lut:D,get done(){return F},get progress(){return F?1:J/(o+1)},step(z=1/0){if(F)return!0;let j=a();do T(J++);while(J<o&&a()-j<z);return J>=o&&(S(),F=!0),C+=a()-j,D.buildMs=C,F}}}function vu(e,t={}){let a=ku(e,t);return a.step(1/0),a.lut}var Pn=new Map,vm=()=>new Promise(e=>{if(typeof MessageChannel<"u"){let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),e(void 0)},t.port2.postMessage(0)}else setTimeout(e,0)});function Tu(e,t={}){let a=typeof e=="string"?a0.get(e):o0.get(e);if(a)return Promise.resolve(a);let o=Pn.get(e);if(o)return o.promise;let r=typeof e=="string"?wu.get(e):e;if(!r)return Promise.resolve(null);let i=ku(r),n=t.sliceMs??4,l=(async()=>{for(;!i.done;){if(await vm(),Pn.get(e)!==f)return typeof e=="string"?Dl(e):i.lut;i.step(n)}return Au(e,i.lut),i.lut})(),f={builder:i,promise:l};return Pn.set(e,f),l}function Au(e,t){Pn.delete(e),typeof e=="string"?a0.set(e,t):o0.set(e,t)}function Dl(e){let t=Pn.get(e);if(t)return t.builder.step(1/0),Au(e,t.builder.lut),t.builder.lut;if(typeof e=="string"){let o=a0.get(e);if(!o){let r=wu.get(e);if(!r)return null;o=vu(r),a0.set(e,o)}return o}let a=o0.get(e);return a||(a=vu(e),o0.set(e,a)),a}function Ru(e){return Mu(Vi(e>>16&255),Vi(e>>8&255),Vi(e&255)),[br[0],br[1],br[2]]}function zl(e,t,a){let o=(e+.3963377774*t+.2158037573*a)**3,r=(e-.1055613458*t-.0638541728*a)**3,i=(e-.0894841775*t-1.291485548*a)**3,n=l=>{let f=l<=.0031308?l*12.92:1.055*Math.pow(Math.max(0,l),.4166666666666667)-.055;return Math.max(0,Math.min(255,Math.round(f*255)))};return n(4.0767416621*o-3.3077115913*r+.2309699292*i)<<16|n(-1.2684380046*o+2.6097574011*r-.3413193965*i)<<8|n(-.0041960863*o-.7034186147*r+1.707614701*i)}function $e(e,t,a={}){if(!e||!e.length)throw new Error("rampFrom: at least one anchor");let o=Math.max(1,t|0),r=e.map(Ru);if(r.length===1){let[l,f,s]=r[0],c=a.spread??.3,u=Math.max(.04,l-c),h=Math.min(.98,l+c),d=[];for(let p=0;p<o;p++){let x=o===1?.5:p/(o-1),m=u+(h-u)*x,_=1-Math.min(1,Math.abs(m-l)/Math.max(.001,c))*.6;d.push(zl(m,f*_,s*_))}return d}let i=[],n=r.length-1;for(let l=0;l<o;l++){let f=o===1?0:l/(o-1)*n,s=Math.min(n-1,Math.floor(f)),c=f-s,u=r[s],h=r[s+1];i.push(zl(u[0]+(h[0]-u[0])*c,u[1]+(h[1]-u[1])*c,u[2]+(h[2]-u[2])*c))}return i}function wm(e=16,t=.15,a=.96){let o=[];for(let r=0;r<e;r++)o.push(zl(t+(a-t)*(e===1?0:r/(e-1)),0,0));return o}function Ki(e){let t=Mm(e);if(t.count>256)throw new Error(t.message);return t.colors}function Mm(e,t={}){let a=[],o=new Set,r=[],i=m=>(m=m&16777215,o.has(m)?0:(o.add(m),a.push(m),1)),n=e&&e.names||[];(e&&e.ramps||[]).forEach((m,_)=>{let R=Array.isArray(m)?m:$e(m.anchors,m.steps,{spread:m.spread}),g=0;for(let w of R)g+=i(w);r.push({name:n[_]??`ramp ${_}`,size:R.length,adds:g})});let l=0;for(let m of e&&e.colors||[])l+=i(m);if(l&&r.push({name:"colors",size:(e&&e.colors||[]).length,adds:l}),e&&e.grey){l=0;for(let m of wm(e.grey))l+=i(m);r.push({name:"grey",size:e.grey,adds:l})}let f=t.twin??.012,s=a.map(Ru),c=0;for(let m=0;m<s.length;m++)for(let _=0;_<m;_++)if(Math.hypot(s[m][0]-s[_][0],s[m][1]-s[_][1],s[m][2]-s[_][2])<f){c++;break}let u=a.length,h=t.near??224,d=u<=256,p=[...r].sort((m,_)=>_.adds-m.adds).slice(0,5).map(m=>`${m.name} +${m.adds}`).join(", "),x=`palette: ${u} colours of 256 (${256-u} left)`;return u>h&&(x=(d?`palette: ${u} colours (near the cap: at most 256, ${256-u} left).`:`buildPalette: ${u} colours (at most 256: ${u-256} over).`)+` Biggest additions: ${p}. ${c} colours are near-twins of another (Oklab < ${f}). What to cut: fewer steps in mix / lit ramps (4\u20135 instead of 6\u20139); slice each ramp to the steps a plane really paints (body \xB1 2) before mixRamps / litRamp; mix ramps only for materials a light covers in BIG areas (props snap fine to their own ramps); one ramp per far plane, not per object; drop \`grey\` when the materials already hold neutrals.`),{count:u,left:256-u,colors:a,ramps:r,twins:c,ok:d,message:x}}var Xo=["low","med","high"];function Su(e){let t={on:!1,floor:0,ceil:2,win:120,downWins:2,n:0,slow:0,fast:0,slowWins:0,backoff:1,hold:0,probing:!1,skip:!0,verify:!1,changes:0,last:"",from:0,everFast:!1},a=new Float64Array(12),o=0,r=1,i=2,n=3,l=4,f=5,s=6,c=7,u=8,h=9,d=10,p=11;a[i]=1/0,a[f]=18.5,a[n]=18.5,a[s]=2e4,a[u]=2e3;function x(){t.n=0,t.slow=0,t.fast=0,a[r]=0,a[c]=0}function m(w,M){w>t.hold&&(t.hold=w);let b=M+750*w/45;b>a[h]&&(a[h]=b)}function _(w,M,b){e.apply(Xo[w],M),t.hold=0,a[h]=0,m(45,b),x(),t.slowWins=0,t.everFast=!1,t.changes++,t.last=M}function R(w,M,b=!1){let D=Xo.indexOf(e.tier());D<=t.floor||(t.probing&&(t.probing=!1,t.backoff=Math.min(16,t.backoff*2)),_(b?t.floor:D-1,"slow",w),t.verify=!0,t.from=D,a[p]=M)}function g(w,M){if(!t.verify||(t.verify=!1,M<=.85*a[p]))return!0;let b=Xo.indexOf(e.tier());return M>250&&(M=250),M<a[i]&&(a[i]=M),a[n]=Math.max(a[f],a[i]*1.3),b<t.ceil&&_(Math.min(t.ceil,Math.max(b+1,t.from)),"same",w),!1}return{get on(){return t.on},set(w,M=0){if(!w){t.on=!1,t.probing=!1;return}let b=typeof w=="object"?w:{},D=Xo.indexOf(b.floor??"low"),J=Xo.indexOf(b.ceil??"high");t.floor=D<0?0:D,t.ceil=Math.max(t.floor,J<0?2:J),a[f]=typeof b.slowMs=="number"&&b.slowMs>0?b.slowMs:18.5,a[s]=typeof b.upAfterMs=="number"&&b.upAfterMs>=0?b.upAfterMs:2e4,a[u]=typeof b.windowMs=="number"&&b.windowMs>0?b.windowMs:2e3,t.win=Math.max(3,(typeof b.windowFrames=="number"?b.windowFrames:120)|0),t.downWins=Math.max(1,(typeof b.downWindows=="number"?b.downWindows:2)|0),t.on||(x(),t.slowWins=0,t.backoff=1,t.probing=!1,t.skip=!0,t.verify=!1,t.everFast=!1,a[l]=0,a[i]=1/0,a[n]=a[f],a[d]=0,t.hold=0,a[h]=0,m(30,M)),t.on=!0},get floorIndex(){return t.floor},get ceilIndex(){return t.ceil},frame(w){if(!t.on)return;let M=w-a[o];if(a[o]=w,t.skip){t.skip=!1;return}if(!(M>0)||M>2e4)return;if(t.hold>0){if(w<a[h]){t.hold--;return}t.hold=0}if(t.n++,a[c]+=M,a[r]+=M>250?250:M,M>a[n]&&t.slow++,M<(a[i]<1/0?Math.max(66,a[i]*1.3):66)&&(t.fast++,t.everFast=!0),t.fast===0&&(t.n>=3&&a[c]>=1e3||t.n>=2&&a[c]>=3e3||!t.everFast&&M>=2e3)){let C=a[c]/t.n;a[d]=C,a[l]=0,x(),t.slowWins=0,g(w,C)&&R(w,C,!0);return}if(t.n<3||t.n<t.win&&a[c]<a[u])return;let b=a[r]/t.n,D=t.slow>t.n*.1,J=a[c],F=J/t.n;if(a[d]=F,Xo.indexOf(e.tier())<=t.floor&&b<a[i]&&(a[i]=b),a[n]=a[i]<1/0?Math.max(a[f],a[i]*1.3):a[f],x(),!!g(w,F)){if(!D){t.slowWins=0,a[l]+=J,t.probing&&a[l]>8e3&&(t.probing=!1,t.backoff=1);return}a[l]=0,!(++t.slowWins<t.downWins)&&(t.slowWins=0,R(w,F))}},newScene(w){if(x(),t.slowWins=0,t.verify=!1,t.hold=0,a[h]=0,m(45,w),!t.on)return;let M=Xo.indexOf(e.tier());M<t.ceil&&a[l]>=a[s]*t.backoff&&(a[l]=0,t.probing=!0,_(M+1,"probe",w))},hold(w,M){t.on&&m(w,M)},hidden(){t.skip=!0},info(w){return{tier:w,floor:Xo[t.floor],ceil:Xo[t.ceil],slowWindows:t.slowWins,probing:t.probing,changes:t.changes,last:t.last,thresholdMs:a[n],goodMs:a[l],avgMs:a[d],windowFrames:t.n,held:t.hold}}}}var Fu=`${Ra}
${Go}
uniform vec2 u_view;        // view size (px)
uniform vec3 u_top;
uniform vec3 u_bottom;
uniform vec3 u_glowColor;
uniform vec3 u_glow;        // centre x, y (home view px; x = far-layer px with u_glowFar), radius (px)
uniform ivec2 u_scroll;     // layer px = buffer px + u_scroll (the sky's scroll class)
uniform vec2 u_par;         // parallax of that class
uniform vec2 u_camRange;    // camera travel of the scene
uniform vec2 u_glowPar;     // parallax the glow centre scrolls with per axis (env.well; 0 = fixed in the view)
${Vs}
layout(location = 0) out vec4 o_albedo;
layout(location = 1) out vec4 o_aux;
layout(location = 2) out vec4 o_mat;
void main() {
  o_mat = vec4(0.0);
  vec2 lp = vec2(ivec2(gl_FragCoord.xy) + u_scroll), hc;
  vec2 v = homeView(lp, u_par, u_camRange, hc) + 0.5;     // home view px (pixel centre)
  float t = clamp(v.y / u_view.y, 0.0, 1.0);
  vec3 c = mix(u_top, u_bottom, t);
  // the glow where it is in the pixel's home view (a well on the far layer: a fixed place on that layer)
  vec2 gc = u_glow.xy - floor(hc * u_glowPar);
  float g = clamp(1.0 - length(v - gc) / max(u_glow.z, 1.0), 0.0, 1.0);
  c += u_glowColor * (g * g * (3.0 - 2.0 * g));
  o_albedo = vec4(linearToSrgb(clamp(c, 0.0, 1.0)), 0.0);
  o_aux = vec4(1.0, 0.0, 128.0 / 255.0, 128.0 / 255.0);
  gl_FragDepth = 1.0;
}
`,Eu=`#version 300 es
precision highp float;
uniform vec4 u_rect;        // x0, y0, x1, y1 in buffer px
uniform vec2 u_bufSize;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = mix(u_rect.xy, u_rect.zw, c);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,Lu=`${Ra}
uniform sampler2D u_albedo;
uniform sampler2D u_aux;
uniform sampler2D u_mat;    // RG8: material id, ao (bound only when u_hasMat = 1)
uniform int u_hasMat;
uniform ivec2 u_off;        // buffer px of the chunk's texel (0,0)
layout(location = 0) out vec4 o_albedo;
layout(location = 1) out vec4 o_aux;
layout(location = 2) out vec4 o_mat;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  vec4 aux = texelFetch(u_aux, t, 0);
  float zb = floor(aux.r * 255.0 + 0.5);
  if (zb < 0.5) discard;
  o_albedo = texelFetch(u_albedo, t, 0);
  o_aux = aux;
  o_mat = u_hasMat != 0 ? vec4(texelFetch(u_mat, t, 0).rg, 0.0, 0.0) : vec4(0.0);
  gl_FragDepth = zb / 255.0;
}
`;var Ot=8,Gt=128,Ca=1,zu=new Float32Array([0,0,0,0]),Du=new Float32Array([0,0,128/255,128/255]),Iu=new Float32Array([1]),km=new Float32Array([0,0,0,0]),Cu=e=>(e%4+4)%4,Tm=.8,Am=254;function Ou(e,t,a){let o=a.width,r=a.height,i=a.depth||qa,n=i.bgStart,l=Math.round(i.playMin*255),f={internalFormat:e.RG8,format:e.RG,type:e.UNSIGNED_BYTE},s=We(e,{width:o,height:r,depth:!0,attachments:[{},{},f]}),c=Wt(e,{width:1,height:1,...f,data:new Uint8Array(2)}),u=st(e,Lt,Fu,"sky"),h=st(e,Eu,Lu,"layer");e.useProgram(h.program),e.uniform1i(h.loc.u_albedo,0),e.uniform1i(h.loc.u_aux,1),e.uniform1i(h.loc.u_mat,2),e.uniform1i(h.loc.u_hasMat,0),e.uniform2f(h.loc.u_bufSize,o,r);let d=[],p=null,x=null,m=0,_=!1,R=new Set,g={count:1,world:0,sky:-1,epoch:0,far:-1,farPar:new Float32Array(2),camRange:new Float32Array(2),scroll:new Int32Array(Ot*2),par:new Float32Array(Ot*2),z:new Float32Array(Ot).fill(-10),frac:new Float64Array(Ot*2),anchor:new Int32Array(Ot*2),kind:new Uint8Array(Ot),px:new Float64Array(Ot),py:new Float64Array(Ot),lx:new Float64Array(Ot),ly:new Float64Array(Ot)},w=!1,M=new Float32Array(3),b=new Float32Array(6),D={layers:0,chunks:0,bytes:0,fullBytes:0,reused:0,created:0,uploads:0,rectUploads:0};function J(){for(let $ of d)for(let A of $.chunks)A.tex&&e.deleteTexture(A.tex),A.aux&&e.deleteTexture(A.aux),A.mat&&e.deleteTexture(A.mat);d=[]}function F($){let A=[{kind:0,z:i.Z.SURFACE,px:1,py:1,lx:0,ly:0}],U=!1,B=null;for(let Y of $){let q=Y.parallax?Y.parallax[0]:1,W=Y.parallax?Y.parallax[1]:1;q===1&&W===1||(Y.z>=i.skyZ&&(U=!0),Y.z>n&&(!B||Y.z>B.z)&&(B=Y),A.push({kind:1,z:Y.z,px:q,py:W,lx:Y.x||0,ly:Y.y||0}))}if(!U&&!B&&A.push({kind:2,z:1,px:0,py:0,lx:0,ly:0}),A.sort((Y,q)=>Y.z-q.z),A.length>Ot)for(w||(w=!0,console.warn(`[gbuffer] more than ${Ot-2} parallax layers: the farthest share the world scroll class`));A.length>Ot;){let Y=A.length-1;for(;Y>=0&&A[Y].kind!==1;)Y--;A.splice(Y,1)}g.count=A.length,g.sky=-1,g.far=-1,g.epoch++,g.z.fill(-10);for(let Y=0;Y<A.length;Y++){let q=A[Y];g.kind[Y]=q.kind,g.px[Y]=q.px,g.py[Y]=q.py,g.lx[Y]=q.lx,g.ly[Y]=q.ly,g.par[Y*2]=q.px,g.par[Y*2+1]=q.py,q.kind===0?g.world=Y:q.kind===2&&(g.sky=Y),q.kind===1&&(g.z[Y]=q.z,B&&q.z===B.z&&(g.far=Y))}g.far>=0&&!U&&(g.sky=g.far),g.farPar[0]=g.far>=0?g.px[g.far]:1,g.farPar[1]=g.far>=0?g.py[g.far]:1,g.camRange[0]=B&&g.farPar[0]>0?Math.max(0,Math.round((B.width-(o-2*Ca))/g.farPar[0])):0,g.camRange[1]=B&&g.farPar[1]>0?Math.max(0,Math.round((B.height-(r-2*Ca))/g.farPar[1])):0}function C($,A,U,B,Y,q){for(let W=B;W<q;W++){let ie=W*A;for(let me=U;me<Y;me++)if(($[ie+me]&255)!==0)return 1}return 0}function T($,A,U,B,Y,q){for(let W=B;W<q;W++){let ie=W*A;for(let me=U;me<Y;me++){let De=$[ie+me];if((De&65280)!==0){let Le=De&255;if(Le>=l&&Le<=Am)return!0}}}return!1}function S($,A){return($.byteOffset&3)===0?new Uint32Array($.buffer,$.byteOffset,A):null}function z($,A,U,B){let Y=[],q=new Map;for(let W=0;W<U;W++){let ie=new Map,me=0;for(;me<A;){if(!($[W*A+me]&1)){me++;continue}let De=me;for(;De<A&&$[W*A+De]&1&&De-me<B;)De++;let Le=me*4096+De,Se=q.get(Le);if(Se&&Se[3]<B)Se[3]++,ie.set(Le,Se);else{let Te=[me,W,De-me,1];Y.push(Te),ie.set(Le,Te)}me=De}q=ie}return Y}function j($,A,U){let B=$.src;if(!B)return;e.pixelStorei(e.UNPACK_ROW_LENGTH,$.w),e.pixelStorei(e.UNPACK_SKIP_PIXELS,A.cx),e.pixelStorei(e.UNPACK_SKIP_ROWS,A.cy);let Y=U?U.get(A.cw*8192+A.ch):null;if(Y&&Y.length){let W=Y.pop();A.tex=W[0],A.aux=W[1],e.bindTexture(e.TEXTURE_2D,A.tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,A.cw,A.ch,e.RGBA,e.UNSIGNED_BYTE,B.albedo),e.bindTexture(e.TEXTURE_2D,A.aux),e.texSubImage2D(e.TEXTURE_2D,0,0,0,A.cw,A.ch,e.RGBA,e.UNSIGNED_BYTE,B.aux),D.reused++}else A.tex=Wt(e,{width:A.cw,height:A.ch,data:B.albedo}),A.aux=Wt(e,{width:A.cw,height:A.ch,data:B.aux}),D.created++;let q=B.mat;q&&q.length>=$.w*$.h*2&&(e.pixelStorei(e.UNPACK_ALIGNMENT,1),A.mat?(e.bindTexture(e.TEXTURE_2D,A.mat),e.texSubImage2D(e.TEXTURE_2D,0,0,0,A.cw,A.ch,e.RG,e.UNSIGNED_BYTE,q)):A.mat=Wt(e,{width:A.cw,height:A.ch,...f,data:q}),e.pixelStorei(e.UNPACK_ALIGNMENT,4),_=!0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),D.uploads++}function K($){if(!(!p||p.has($.name)||!$.src)){for(let A of $.chunks)if(!A.tex)return;$.src=null}}function te($,A){let U=new Map;for(let q of d)for(let W of q.chunks){if(W.mat&&(e.deleteTexture(W.mat),W.mat=null),!W.tex||!W.aux)continue;let ie=W.cw*8192+W.ch,me=U.get(ie);me||U.set(ie,me=[]),me.push([W.tex,W.aux])}d=[],_=!1,p=A&&A.keep?new Set(A.keep):null;let B=Math.min(t.maxTextureSize,4096),Y=Math.max(1,Math.floor(B/Gt));D.reused=0,D.created=0,D.uploads=0,D.bytes=0,D.fullBytes=0,D.chunks=0;for(let q of $||[]){let W=q&&q.width|0,ie=q&&q.height|0;if(!(W>0&&ie>0)||!q.albedo||!q.aux||q.albedo.length<W*ie*4||q.aux.length<W*ie*4){A&&A.restore&&q&&q.albedo==null&&q.aux==null||console.warn(`[gbuffer] skipping malformed layer "${q&&q.name}"`);continue}let me=Math.ceil(W/Gt),De=Math.ceil(ie/Gt),Le=new Uint8Array(me*De),Se=S(q.aux,W*ie),Te=0;for(let Ee=0;Ee<De;Ee++)for(let V=0;V<me;V++){let ue=Se?C(Se,W,V*Gt,Ee*Gt,Math.min(W,V*Gt+Gt),Math.min(ie,Ee*Gt+Gt)):1;Le[Ee*me+V]=ue,ue&1&&Te++}let ee=[];if(Te>=Tm*me*De){for(let Ee=0;Ee<ie;Ee+=B)for(let V=0;V<W;V+=B)ee.push({tex:null,aux:null,cx:V,cy:Ee,cw:Math.min(B,W-V),ch:Math.min(B,ie-Ee)});for(let Ee=0;Ee<Le.length;Ee++)Le[Ee]|=4}else for(let[Ee,V,ue,fe]of z(Le,me,De,Y)){let ke=Ee*Gt,Ie=V*Gt;ee.push({tex:null,aux:null,cx:ke,cy:Ie,cw:Math.min(W,ke+ue*Gt)-ke,ch:Math.min(ie,Ie+fe*Gt)-Ie});for(let Ne=V;Ne<V+fe;Ne++)for(let Ye=Ee;Ye<Ee+ue;Ye++)Le[Ne*me+Ye]|=4}let Ce={name:q.name,z:q.z,px:q.parallax?q.parallax[0]:1,py:q.parallax?q.parallax[1]:1,x:q.x||0,y:q.y||0,w:W,h:ie,chunks:ee,src:q,cols:me,rows:De,cells:Le};for(let Ee of ee)D.bytes+=Ee.cw*Ee.ch*8,j(Ce,Ee,U);D.fullBytes+=W*ie*8,D.chunks+=ee.length,d.push(Ce)}for(let q of U.values())for(let W of q)e.deleteTexture(W[0]),e.deleteTexture(W[1]);for(let q of d)K(q);D.layers=d.length,d.sort((q,W)=>W.z-q.z),F($||[]),e.bindTexture(e.TEXTURE_2D,null)}function Q($,A,U,B,Y){let q=null;for(let Te=0;Te<d.length;Te++)if(d[Te].name===$){q=d[Te];break}if(!q){let Te="unknown "+$;return R.has(Te)||(R.add(Te),console.warn(`[gbuffer] updateLayerRect("${$}"): no such layer in the set given to setLayers (${d.length?d.map(ee=>ee.name).join(", "):"none"}) \u2014 nothing was drawn. A layer that is empty when the scene is baked is left out: bake with the layer's \`keep: true\` (or bakeScene's \`keepEmpty: true\`) to paint it later.`)),!1}let W=q.src;if(!W)return R.has($)||(R.add($),console.warn(`[gbuffer] updateLayerRect("${$}"): the layer's CPU arrays were released (setLayers keep list)`)),!1;let ie=Math.max(0,Math.floor(A)),me=Math.max(0,Math.floor(U)),De=Math.min(q.w,Math.ceil(A+B)),Le=Math.min(q.h,Math.ceil(U+Y));if(De<=ie||Le<=me)return!0;let Se=S(W.aux,q.w*q.h);for(let Te=Math.floor(me/Gt);Te<=Math.floor((Le-1)/Gt);Te++)for(let ee=Math.floor(ie/Gt);ee<=Math.floor((De-1)/Gt);ee++){let Ce=Te*q.cols+ee,Ee=q.cells[Ce]&4,V=ee*Gt,ue=Te*Gt,fe=Math.min(q.w,V+Gt)-V,ke=Math.min(q.h,ue+Gt)-ue,Ie=Se?C(Se,q.w,V,ue,V+fe,ue+ke):1;if(q.cells[Ce]=Ie|Ee,!Ee&&Ie&1){let Ne={tex:null,aux:null,cx:V,cy:ue,cw:fe,ch:ke};j(q,Ne,null),q.chunks.push(Ne),q.cells[Ce]|=4,D.chunks++,D.bytes+=fe*ke*8}}e.pixelStorei(e.UNPACK_ROW_LENGTH,q.w);for(let Te=0;Te<q.chunks.length;Te++){let ee=q.chunks[Te];if(!ee.tex||!ee.aux)continue;let Ce=Math.max(ie,ee.cx),Ee=Math.max(me,ee.cy),V=Math.min(De,ee.cx+ee.cw),ue=Math.min(Le,ee.cy+ee.ch);if(V<=Ce||ue<=Ee)continue;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ce),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ee),e.bindTexture(e.TEXTURE_2D,ee.tex),e.texSubImage2D(e.TEXTURE_2D,0,Ce-ee.cx,Ee-ee.cy,V-Ce,ue-Ee,e.RGBA,e.UNSIGNED_BYTE,W.albedo),e.bindTexture(e.TEXTURE_2D,ee.aux),e.texSubImage2D(e.TEXTURE_2D,0,Ce-ee.cx,Ee-ee.cy,V-Ce,ue-Ee,e.RGBA,e.UNSIGNED_BYTE,W.aux);let fe=W.mat;fe&&fe.length>=q.w*q.h*2&&(e.pixelStorei(e.UNPACK_ALIGNMENT,1),ee.mat?(e.bindTexture(e.TEXTURE_2D,ee.mat),e.texSubImage2D(e.TEXTURE_2D,0,Ce-ee.cx,Ee-ee.cy,V-Ce,ue-Ee,e.RG,e.UNSIGNED_BYTE,fe)):(e.pixelStorei(e.UNPACK_SKIP_PIXELS,ee.cx),e.pixelStorei(e.UNPACK_SKIP_ROWS,ee.cy),ee.mat=Wt(e,{width:ee.cw,height:ee.ch,...f,data:fe}),_=!0),e.pixelStorei(e.UNPACK_ALIGNMENT,4))}return e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.bindTexture(e.TEXTURE_2D,null),D.rectUploads++,!0}function le($,A=0){for(let U=0;U<d.length;U++){let B=d[U],Y=B.x-Math.floor($[0]*B.px)+Ca,q=B.y-Math.floor($[1]*B.py)+Ca,W=Math.max(0,Math.floor((-A-Y)/Gt)),ie=Math.min(B.cols-1,Math.floor((o+A-1-Y)/Gt)),me=Math.max(0,Math.floor((-A-q)/Gt)),De=Math.min(B.rows-1,Math.floor((r+A-1-q)/Gt));for(let Le=me;Le<=De;Le++)for(let Se=W;Se<=ie;Se++){let Te=Le*B.cols+Se,ee=B.cells[Te];if(ee&1){if(!(ee&8)){let Ce=B.src,Ee=Ce?S(Ce.aux,B.w*B.h):null,V=Ee?T(Ee,B.w,Se*Gt,Le*Gt,Math.min(B.w,Se*Gt+Gt),Math.min(B.h,Le*Gt+Gt)):!0;ee=B.cells[Te]=ee|8|(V?2:0)}if(ee&2)return!0}}}return!1}function se($){let A=2166136261;for(let U=0;U<d.length;U++){let B=d[U];A=Math.imul(A^Math.floor($[0]*B.px),16777619),A=Math.imul(A^Math.floor($[1]*B.py),16777619)}return A&1073741823}function re($){let A=$[0],U=$[1];for(let B=0;B<g.count;B++){if(g.kind[B]===2){g.frac[B*2]=0,g.frac[B*2+1]=0,g.anchor[B*2]=0,g.anchor[B*2+1]=0,g.scroll[B*2]=-Ca,g.scroll[B*2+1]=-Ca;continue}let q=A*g.px[B],W=U*g.py[B],ie=Math.floor(q),me=Math.floor(W);g.frac[B*2]=Math.round((q-ie)*4096)/4096,g.frac[B*2+1]=Math.round((W-me)*4096)/4096,g.scroll[B*2]=ie-g.lx[B]-Ca,g.scroll[B*2+1]=me-g.ly[B]-Ca,g.anchor[B*2]=Cu(g.scroll[B*2]),g.anchor[B*2+1]=Cu(g.scroll[B*2+1])}}function k($,A,U,B,Y){if(!d.length)return 0;let q=0;e.useProgram(h.program),e.uniform2f(h.loc.u_bufSize,U,B);for(let W=0;W<d.length;W++){let ie=d[W],me=ie.x-Math.floor($*ie.px)+Ca+Y,De=ie.y-Math.floor(A*ie.py)+Ca+Y;for(let Le=0;Le<ie.chunks.length;Le++){let Se=ie.chunks[Le];if(!Se.tex)continue;let Te=me+Se.cx,ee=De+Se.cy;Te>=U||ee>=B||Te+Se.cw<=0||ee+Se.ch<=0||(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,Se.tex),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,Se.aux),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,Se.mat||c),e.uniform1i(h.loc.u_hasMat,Se.mat?1:0),e.uniform4f(h.loc.u_rect,Te,ee,Te+Se.cw,ee+Se.ch),e.uniform2i(h.loc.u_off,Te,ee),e.drawArrays(e.TRIANGLE_STRIP,0,4),q++)}}return q}function N($,A){let U=$.camF[0],B=$.camF[1],Y=0;re($.camF),s.bind(),e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.clearBufferfv(e.COLOR,0,zu),e.clearBufferfv(e.COLOR,1,Du),e.clearBufferfv(e.COLOR,2,km),e.clearBufferfv(e.DEPTH,0,Iu),e.useProgram(u.program),e.uniform2f(u.loc.u_view,o-2*Ca,r-2*Ca),e.uniform3fv(u.loc.u_top,$.skyTop),e.uniform3fv(u.loc.u_bottom,$.skyBottom),e.uniform3fv(u.loc.u_glowColor,$.skyGlowColor),M[0]=$.skyGlow[0]*(o-2*Ca),M[1]=$.skyGlow[1]*(r-2*Ca),M[2]=$.skyGlow[2]*(r-2*Ca),e.uniform3fv(u.loc.u_glow,M);let q=g.sky>=0?g.sky:g.world;e.uniform2i(u.loc.u_scroll,g.scroll[q*2],g.scroll[q*2+1]);let W=g.kind[q]===2;return b[0]=W?1:g.px[q],b[1]=W?1:g.py[q],b[2]=W?0:g.camRange[0],b[3]=W?0:g.camRange[1],b[4]=$.skyGlowPar||0,b[5]=$.skyGlowParY||0,e.uniform2fv(u.loc.u_par,b,0,2),e.uniform2fv(u.loc.u_camRange,b,2,2),e.uniform2fv(u.loc.u_glowPar,b,4,2),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),Y++,Y+=k(U,B,o,r,0),A&&A.flush(Math.floor(U)-Ca,Math.floor(B)-Ca,o,r)>0&&Y++,e.disable(e.DEPTH_TEST),e.depthMask(!1),Y}function H($,A,U){(!x||m!==U)&&(x&&x.dispose(),x=We(e,{width:o+2*U,height:r+2*U,depth:!0,attachments:[{},{}]}),m=U);let B=$.camF[0],Y=$.camF[1],q=o+2*U,W=r+2*U;x.bind(),e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!0),e.clearBufferfv(e.COLOR,0,zu),e.clearBufferfv(e.COLOR,1,Du),e.clearBufferfv(e.DEPTH,0,Iu),e.bindVertexArray(null);let ie=k(B,Y,q,W,U);return A&&A.redraw(Math.floor(B)-Ca-U,Math.floor(Y)-Ca-U,q,W)>0&&ie++,e.disable(e.DEPTH_TEST),e.depthMask(!1),ie}return{target:s,get albedo(){return s.tex[0]},get aux(){return s.tex[1]},get mat(){return s.tex[2]},get hasMat(){return _},get wideTarget(){return x},classes:g,setLayers:te,get pending(){return 0},updateLayerRect:Q,emissiveInView:le,scrollHash:se,render:N,renderWide:H,freeWide(){x&&(x.dispose(),x=null,m=0)},stats:D,layerNames:()=>d.map($=>$.name),scrollClasses(){let $=[];for(let A of d){let U=A.px===1&&A.py===1,B=g.world;if(!U){for(let Y=0;Y<g.count;Y++)if(g.kind[Y]===1&&g.z[Y]===Math.fround(A.z)&&g.px[Y]===A.px&&g.py[Y]===A.py){B=Y;break}}$.push({name:A.name,z:A.z,px:A.px,py:A.py,x:A.x,y:A.y,w:A.w,h:A.h,cls:B,kind:U?"world":"layer"})}return g.sky>=0&&$.push({name:"sky",z:1,px:g.kind[g.sky]===2?0:g.px[g.sky],py:g.kind[g.sky]===2?0:g.py[g.sky],x:0,y:0,w:0,h:0,cls:g.sky,kind:"sky"}),$},describe:()=>d.map($=>({name:$.name,w:$.w,h:$.h,kept:!!$.src,chunks:$.chunks.map(A=>[A.cx,A.cy,A.cw,A.ch,A.tex?1:0])})),dispose(){J(),x&&x.dispose(),s.dispose(),e.deleteTexture(c),e.deleteProgram(u.program),e.deleteProgram(h.program)}}}var Pu=`${Ra}
${Go}
${Hs}
uniform sampler2D u_albedo;
uniform sampler2D u_aux;
uniform vec2 u_gain;     // x = emissive gain on the play plane, y = gain of background emitters
out vec4 o;
void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec4 alb = texelFetch(u_albedo, px, 0);
  vec4 aux = texelFetch(u_aux, px, 0);
  float zb = floor(aux.r * 255.0 + 0.5);
  float z = zb / 255.0;
  if (zb < 0.5 || zb > 254.5 || z < PLAY_Z_MIN) { o = vec4(0.0); return; }   // empty, sky, framing foreground
  // play range [FRONT-0.05, WALL]: full gain; behind it the gain falls to bgGain within 0.06 z
  float back = smoothstep(PLAY_Z_MAX + 0.005, PLAY_Z_MAX + 0.06, z);
  float emis = aux.g * 4.0;                                   // 255 \u2192 4\xD7 albedo radiance
  float ob = floor(alb.a * 255.0 + 0.5);
  bool own = ob > 0.5 && ob < 15.5;                           // batch.js emisGI: its own light level, no occlusion
  if (own) emis = emis > 0.0 ? (ob - 1.0) * (4.0 / 14.0) : 0.0;
  vec3 rad = srgbToLinear(alb.rgb) * (emis * mix(u_gain.x, u_gain.y, back));
  float occ = z <= PLAY_Z_MAX + 0.02 ? (own ? 0.0 : alb.a) : (emis > 0.0 ? -1.0 : 0.0);
  o = vec4(rad, occ);
}
`,Nu=`#version 300 es
precision highp float;
layout(location = 0) in vec4 a_light;   // x, y (buffer px), disc radius, 1 = soft (radiance falls off to the rim)
layout(location = 1) in vec3 a_rad;     // linear radiance
uniform vec2 u_bufSize;
flat out vec4 v_light;
flat out vec3 v_rad;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1)) * 2.0 - 1.0;
  vec2 pos = a_light.xy + c * (a_light.z + 1.0);
  v_light = a_light;
  v_rad = a_rad;
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,Bu=`${Ra}
flat in vec4 v_light;
flat in vec3 v_rad;
out vec4 o;
void main() {
  vec2 q = gl_FragCoord.xy - v_light.xy;
  float r2 = dot(q, q) / (v_light.z * v_light.z);
  if (r2 > 1.0) discard;
  // soft: radiance (1 \u2212 \u03C1\xB2)\xB2 \xD7 3 (the same flux as the flat disc): no rim where the fluence would step
  float w = v_light.w > 0.5 ? 3.0 * (1.0 - r2) * (1.0 - r2) : 1.0;
  o = vec4(v_rad * w, 0.0);
}
`;var r0=256,Nn=7;function i0(e,t,a){let o=a.width,r=a.height,i=We(e,{width:o,height:r,attachments:[{...qo(e,t),filter:e.NEAREST}]}),n=st(e,Lt,Pu,"extract");e.useProgram(n.program),e.uniform1i(n.loc.u_albedo,0),e.uniform1i(n.loc.u_aux,1);let l=st(e,Nu,Bu,"extract.light");e.useProgram(l.program),e.uniform2f(l.loc.u_bufSize,o,r);let f=new Float32Array(r0*Nn),s=[e.COLOR_ATTACHMENT0],c=0,u=e.createVertexArray(),h=e.createBuffer();return e.bindVertexArray(u),e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,f.byteLength,e.STREAM_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,Nn*4,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,Nn*4,16),e.vertexAttribDivisor(1,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),{target:i,get texture(){return i.tex[0]},render(d,p,x,m,_,R=0){if(c=0,i.bind(),e.disable(e.BLEND),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,d),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,p),e.uniform2fv(n.loc.u_gain,x.gain),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),_<=0)return 1;let g=0;for(let w=0;w<_&&g<r0;w++){let M=m[w];if(!(M.intensity>0)||!(M.radius>0))continue;let b=M.gi;if(b!==void 0&&!(b>0))continue;let D=!!M.soft,J=D?Math.min(32,Math.max(4,M.radius*.3)):Math.min(4,Math.max(1.5,M.radius*.04)),F=M.x+R,C=M.y+R,T=M.intensity*x.lightGain*M.radius/J*(b===void 0?1:b),S=Math.min(o-1-J,Math.max(J+1,F)),z=Math.min(r-1-J,Math.max(J+1,C));if(S!==F||z!==C){let K=1-Math.sqrt((S-F)*(S-F)+(z-C)*(z-C))/M.radius;if(K<=0)continue;T*=K*K,F=S,C=z}let j=g*Nn;f[j]=F,f[j+1]=C,f[j+2]=J,f[j+3]=D?1:0,f[j+4]=M.color[0]*T,f[j+5]=M.color[1]*T,f[j+6]=M.color[2]*T,g++}return c=g,g===0?1:(e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.colorMask(!0,!0,!0,!1),e.useProgram(l.program),e.bindVertexArray(u),e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferSubData(e.ARRAY_BUFFER,0,f,0,g*Nn),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,g),e.bindVertexArray(null),e.colorMask(!0,!0,!0,!0),e.disable(e.BLEND),2)},get lightsDrawn(){return c},copyFrom(d,p){e.bindFramebuffer(e.READ_FRAMEBUFFER,d.fbo),e.readBuffer(e.COLOR_ATTACHMENT0),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,i.fbo),e.drawBuffers(s),e.blitFramebuffer(p,p,p+o,p+r,0,0,o,r,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null)},dispose(){i.dispose(),e.deleteProgram(n.program),e.deleteProgram(l.program),e.deleteVertexArray(u),e.deleteBuffer(h)}}}var Ao=16,Xr=8,Uu=`${Ra}
#define MAX_POINTS ${Ao}
#define MAX_AREAS ${Xr}
#define PT_TAPS 72
${Go}
${Hs}
${Jo}
${Ws}
float parallaxOf(float z) { return PARALLAX_OF(z); }
${pr}
${Vs}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll (world px on the play plane)
uniform vec2 u_clsPar[MAX_CLS];       // per scroll class: parallax
uniform vec2 u_camRange;              // camera travel of the scene (px)
uniform vec2 u_farPar;                // parallax of the far layer (the frozen light's own space)
uniform vec4 u_frz;                   // frozen light: xy = 1 / atlas size (half-res texels), z = on
uniform vec4 u_frzBand[MAX_CLS];      // per scroll class: band y (texels), width, height, 1 = the class has a band
uniform int u_frzCls;                 // >= 0: every pixel reads THIS class's band at its position there (overlay mode)
uniform vec4 u_giFar;                 // rgb = constant GI behind the play plane, a = rigid background on
uniform sampler2D u_albedo;
uniform sampler2D u_aux;
uniform sampler2D u_sunTex;
uniform sampler2D u_giTex;
uniform sampler2D u_giDir;
uniform sampler2D u_shaftsTex;
uniform sampler2D u_scene;  // a = play-plane occluder (point-light visibility)
uniform vec2 u_invBuf;
uniform vec2 u_camera;      // integer world px of buffer pixel (1,1)
uniform float u_time;
uniform vec3 u_ambNear;
uniform vec3 u_ambFar;
uniform vec3 u_sunColor;    // colour \xD7 intensity
uniform vec3 u_ambNearF;    // ambient / sun colour for pixels BEHIND the play plane: dimmed by the scene's constant
uniform vec3 u_ambFarF;     //   darkness only (env.darkFar), never by env.dark, so the background does not re-tone
uniform vec3 u_sunColorF;   //   when the darkness of the place an actor stands in changes
uniform vec4 u_sun;         // toLight.x, toLight.y, wrap, face (share of the key a camera-facing px gets)
uniform vec4 u_gi;          // intensity, depthFalloff, normal strength, direction source (0 gradient, \xB11 texture)
uniform vec4 u_light;       // fgLight, emissiveGain, bands, skyGain
uniform vec3 u_fogNear;
uniform vec3 u_fogFar;
uniform vec4 u_fog;         // density, start, heightFalloff, mist
uniform vec4 u_fog2;        // height base y (world px), 1/height range, 1/mist scale, mist speed
uniform vec3 u_shaft;       // zNear, zFar, gain
uniform vec4 u_shaftCol;    // rgb = shaft colour \xD7 intensity \xD7 0.4 (what the pass multiplies its amount by), a = beam contrast
uniform vec4 u_shaftQ;      // x levels (0 = smooth, as rendered), y amount of the top level, z far-sun well lo, w far-sun well hi
uniform vec4 u_barA;        // env.shafts.bars: x count (0 = off), y width px (across the light), z pitch px, w widening per px travelled
uniform vec4 u_barB;        // xy = unit direction the light travels, zw = layer px where the middle of the group starts
uniform vec4 u_barC;        // x length px (0 = no end), y width variation (0..1), z seed, w ordered-dither edge px (0 = hard)
uniform vec4 u_barD;        // x = depth of the bars' plane (px behind it receive), y levels, z amount of the top level, w unused
uniform vec4 u_far;         // x farWell (0..1), y lit-clamp, z mist fps, w fog.form (share of the key's modelling kept through fog)
uniform vec4 u_warm;        // warm cap: x clamp, y shoulder knee (fraction of the clamp), zw r/g ratio range (z >= w: off)
uniform vec4 u_beamA;       // x 1/scale (0 = threshold the half-res beams instead), yzw = octave phases
uniform vec4 u_beamB;       // xy = toward the light (parallel) or origin px (radial), zw = lateral origin px
uniform vec4 u_beamC;       // x radial (0/1), y reference radius, z breathe amplitude, w breathe phase
uniform vec4 u_frame;       // rgb = colour to output for z < a (already grade-inverted), a = env.frame's z (0 = off)
uniform vec4 u_far2;        // x = 1: behind the play plane the occ byte is KEY SHADE (env.sun.farShadow), y = key share in
                            // full shade, z = ambient.form (the fill models normals: up-facing lighter), w = fog.hue
uniform vec4 u_misc;        // x = share of the shaft haze added over SKY px (env.shafts.sky), y = lights.penumbra, z = share of the shafts
                            // and area glow that lands on a px in full baked key shade (sun.farShadowAir; 1 = all), w = share of the
                            // haze taken off such a px (fog.keepShade; 0 = none)
uniform int u_ptCount;
uniform vec4 u_ptPos[MAX_POINTS];    // xy = buffer px, z = falloff length (px; < 0: a soft light, no core), w = cutoff (px)
uniform vec4 u_ptCol[MAX_POINTS];    // rgb = colour \xD7 intensity (\xD7 lights.tint), a = kind: > 0 point / glow, < 0 spark, 0 pool
uniform vec4 u_ptExt[MAX_POINTS];    // x = aspect (pool height / width), y = 1 soft (flat-topped bell, no core), zw unused
uniform vec3 u_ptT;         // falloff thresholds on u, descending
uniform vec3 u_ptV;         // value of each step \xD7 lights.k
uniform vec4 u_ptOpt;       // x shadowMin (least share passing other solids), y soakOwn px, z soakOther px, w free px
uniform vec2 u_ptN;         // x normal strength, y march stride px
uniform vec3 u_ptNear;      // extra tint of the surface term inside the first step (gone halfway to the second)
uniform vec4 u_ptQ;         // x levels (0 smooth, < 0 three hard steps), y fade end (fraction of the last threshold),
                            // z spark light on its carrier's pixels (0..1), w unused
uniform vec4 u_actor;       // rgb = least light an actor pixel receives (linear), a = on
uniform vec4 u_toe;         // rgb = the darkest a lit pixel gets (linear), a = on
uniform int u_areaCount;
uniform vec4 u_area[MAX_AREAS];      // xy = world px of the glow's base (centre), z = half width px, w = height px
uniform vec4 u_areaCol[MAX_AREAS];   // rgb = linear light added at the core level (colour \xD7 gain \xD7 level), a = onMaterial share
uniform vec4 u_areaK[MAX_AREAS];     // x = shape (0 column, 1 pool), y = share kept per background band further back,
                                     // z = wobble of a pool's edge, w unused
uniform vec3 u_areaLv;      // share of u_areaCol at the core / middle / outer level
uniform vec4 u_rim;         // xy = whole-px step toward the rim light, z = width px (1 \u2026 4), w = 1: the foreground takes it too (2: against the play plane as well)
uniform vec4 u_rimCol;      // rgb = rim colour \xD7 gain (linear), a = 1 when env.rim is on
uniform vec4 u_rimK;        // x = share of the neighbour's own emissive light, y = share of the area glow there, z = 0 (albedo \xD7 rim) or 1 + rim.solid (the line), w = luminance the rim stops under (0 = none)
uniform vec4 u_rimP;        // the rim as a LIT PLANE (rim.plane): xy = px wide on an edge facing the light along x / y, signed toward the
                            // light (0 = that axis takes none), z = least member thickness px (0 = off: the edge / line rim), w unused
uniform ivec4 u_rimExt;     // the play layers' extent in buffer px, inclusive (x0, y0, x1, y1): a neighbour outside it is never an open edge
uniform vec4 u_fogL[3];     // rgb = flat fog colour of bg1 / bg2 / bg3 (dimmed by the scene's darkness), a = 1 when set
uniform vec4 u_fogLK[3];    // x = 0 the one curve, 1 own density (y), 2 own fog share (y)
uniform sampler2D u_darkMap; // R8 darkness map of the scene: one texel per tile, world space; 1 = env.dark in full
uniform vec4 u_darkRect;    // xy = world px of the map's top-left corner, zw = 1 / the map's size in px
uniform vec4 u_dark;        // x = env.dark (what a map value of 1 stands for), y = darkAmbient, z = the sky scale the GI pass
                            // traced with (one per scene), w = 1 while a map is set (0: the uniforms are already dimmed)
uniform vec3 u_giSky;       // env.gi.sky \xD7 that sky scale: the most skylight a GI texel can hold
uniform vec4 u_ptDith;      // x = width of the world-anchored dither on a point light's smooth falloff (share of the value; 0 = off),
                            // y = flat levels of the spark's falloff (0 = smooth), z = dither between those levels
                            // (share of a level), w unused
uniform vec4 u_ptW;         // x = wobble of a point light's falloff (share of the value), y = wobble of the spark's,
                            // z = normal strength of pools (< 0: the point lights'), w = 1 / cell size of the wobble noise (px)
uniform vec4 u_poolQ;       // pools of plain lights: x = flat levels (0 = smooth), y = dither between levels, z = wobble, w unused
uniform vec4 u_skyA;        // rgb = sky top (linear), a = flat levels of the well (0 = off: the sky pass's gradient as written)
uniform vec4 u_skyB;        // rgb = sky bottom, a = dither between two levels (share of a level)
uniform vec4 u_skyG;        // rgb = glow colour, a = 1: u_skyRamp holds the colour of each level
uniform vec4 u_skyP;        // xy = glow centre (home view px), zw = 1 / radius x, y (px)
uniform vec4 u_skyQ;        // xy = parallax the glow centre scrolls with per axis, z = view height px, w unused
uniform vec3 u_skyRamp[4];  // linear colour of level 1 \u2026 4 (u_skyG.a = 1)
uniform vec4 u_toe2;        // x = how far the toe follows the albedo (0 = off), y = 1 / reference albedo luma, z = fog cut per unit
                            // of a background pixel's emissive (0 = off), w = lower limit of the albedo term (\u22121 \u2026 0)
uniform vec4 u_ambL[3];     // rgb = ambient of bg1 / bg2 / bg3 pixels (already dimmed by the scene's darkness), a = 1 when set
uniform sampler2D u_mat;    // gMat: r = material id, g = ao
uniform sampler2D u_matTab; // MAT_MAX \xD7 2: row 0 = receive \xD7 112 / 255, gloss, transl, reflect; row 1 = unlit
uniform vec4 u_matK;        // x = 1 while materials or ao are in use, y = occlusion.fill, z = occlusion.key, w = luminance the gloss stops under (0 = none)
uniform vec4 u_unlit;       // undo of the grade for an unlit px: x = 1 / contrast, yzw = 1 / (exposure \xD7 tint)
uniform int u_mode;
out vec4 o;
float g_gloss = 0.0;        // gloss of this px's material (the lamps add their highlight to g_spec)
vec3 g_spec = vec3(0.0);
// two flat levels of a highlight: the cosine between the px's normal and the half vector of view and light
float glossLevel(vec2 n, vec3 toL) {
  float sp = dot(vec3(n, sqrt(max(1.0 - dot(n, n), 0.0))), normalize(normalize(toL) + vec3(0.0, 0.0, 1.0)));
  return sp >= 0.985 ? 1.0 : sp >= 0.94 ? 0.5 : 0.0;
}
float g_poolK = 1.0;        // pools (lights with u_ptCol.a == 0) \xD7 the darkness of the receiving pixel (darkness map)
float g_dith = 0.5;         // world-anchored Bayer threshold of this pixel (falloff dither)
float g_wob = 0.0;          // world-anchored low-frequency noise of this pixel, \u22120.5 \u2026 0.5 (irregular falloff contours)
uniform float u_giRange;    // 0 = u_giTex holds linear fluence; > 0 = RGBA8 sqrt-encoded (rgb\xB7rgb\xB7range)

vec3 giFetch(vec2 uv) {
  vec3 g = textureLod(u_giTex, uv, 0.0).rgb;
  return u_giRange > 0.0 ? g * g * u_giRange : g;
}

vec3 bandLight(vec3 L, float n, float thr) {
  float l = max(max(L.r, L.g), L.b);
  if (l <= 1e-5) return L;
  float s = sqrt(l);                                        // band on a perceptual axis
  float q = max(floor(s * n + 0.5 + (thr - 0.5) * 0.6), 0.0) / n;
  return L * (q * q / l);
}

float vnoise1(float x) {
  float i = floor(x), u = x - i; u = u * u * (3.0 - 2.0 * u);
  return mix(hash21(ivec2(int(i), 77)), hash21(ivec2(int(i) + 1, 77)), u);
}
// Shaft light at this pixel; amt = raw amount (0 \u2026 ~1) for the far-sun term.
// Frozen (u_frz.z): the band of a scroll layer read at the layer position llp (px), beams measured there too;
// else the per-frame pass at the screen position.
vec3 shaftLight(vec2 uv, vec2 llp, vec4 band, out float amt) {
  vec4 sh;
  if (u_frz.z > 0.5) {
    if (band.w < 0.5) { amt = 0.0; return vec3(0.0); }
    vec2 t = clamp((llp + 1.5) * 0.5, vec2(0.5), band.yz - 0.5);
    sh = textureLod(u_shaftsTex, (t + vec2(0.0, band.x)) * u_frz.xy, 0.0);
  } else sh = textureLod(u_shaftsTex, uv, 0.0);
  amt = sh.a;
  if (u_barA.x > 0.5) {
    // env.shafts.bars: a few slanted bars in the px's OWN layer (rigid), in whole levels. sh.a is the transmittance
    // from this px toward the light (shafts.js): under a half, something stands in the bar here and it is cut.
    vec2 rel = llp + 0.5 - u_barB.zw;                       // layer px centre, from where the group starts
    float s = dot(rel, u_barB.xy);                          // px travelled along the light
    float a = dot(rel, vec2(u_barB.y, -u_barB.x)) + 0.5 * (u_barA.x - 1.0) * u_barA.z;   // px across it, bar 0 at 0
    float dth = u_barC.w > 0.0 ? (bayer4(ivec2(llp)) - 0.5) * u_barC.w : 0.0;
    float i = clamp(floor(a / u_barA.z + 0.5), 0.0, u_barA.x - 1.0);
    float hw = 0.5 * u_barA.y * (1.0 + u_barC.y * (hash21(ivec2(int(i) + 31, int(u_barC.z) + 113)) * 2.0 - 1.0)) + 0.5 * u_barA.w * max(s, 0.0);
    float lv = u_barD.y;
    if (u_barC.x > 0.0) lv = clamp(ceil(u_barD.y * (1.0 - (s + dth) / u_barC.x)), 0.0, u_barD.y);
    bool on = s + dth >= 0.0 && abs(a - i * u_barA.z) + dth < hw && sh.a >= 0.5;
    amt = on ? lv / u_barD.y : 0.0;
    return u_shaftCol.rgb * (amt * u_barD.z * u_shaft.z);
  }
  if (u_shaftQ.x < 0.5 || sh.a <= 1e-5) return sh.rgb * u_shaft.z;
  float q = min(floor(sh.a / u_shaftQ.y * u_shaftQ.x + 0.5), u_shaftQ.x + 1.0) * (u_shaftQ.y / u_shaftQ.x);
  float fb;
  if (u_beamA.x > 0.0) {
    // the pass's beam pattern (shafts.js stage 2) re-evaluated per full-res pixel and made binary
    vec2 p = u_frz.z > 0.5 ? llp + 1.5 : gl_FragCoord.xy;
    float a;
    if (u_beamC.x > 0.5) { vec2 rel = p - u_beamB.xy; a = atan(rel.x, rel.y) * u_beamC.y; }
    else a = dot(p - u_beamB.zw, vec2(-u_beamB.y, u_beamB.x));
    a *= u_beamA.x;
    float b = 0.46 * vnoise1(a + u_beamA.y) + 0.24 * vnoise1(a * 2.37 + u_beamA.z) + 0.30 * vnoise1(a * 0.41 + u_beamA.w);
    fb = 1.0 + u_shaftCol.a * (b >= 0.5 ? 1.0 : -1.0);
    if (u_beamC.z > 0.0) fb *= 1.0 + u_beamC.z * sin(u_beamC.w + 12.566 * vnoise1(a * 0.37 + 5.3));
  } else {
    float base = luma(u_shaftCol.rgb) * sh.a;
    float beam = base > 1e-6 ? luma(sh.rgb) / base : 1.0;   // 1 \xB1 contrast (+ motes) as rendered at half res
    fb = 1.0 + u_shaftCol.a * (beam >= 1.0 ? 1.0 : -1.0);
  }
  return u_shaftCol.rgb * (q * fb * u_shaft.z);
}

// Transmittance of the play-plane solids between this pixel and a light (see the header).
float pointVis(vec2 p, vec2 lp, float dist, bool solid) {
  float n = clamp(ceil(dist / u_ptN.y), 1.0, float(PT_TAPS));
  vec2 dv = (lp - p) / n;
  float s = dist / n, own = 0.0, other = 0.0;
  bool inOwn = solid;
  ivec2 hi = textureSize(u_scene, 0) - 1;
  for (int i = 0; i < PT_TAPS; i++) {
    if (float(i) >= n - 0.5) break;
    float c = texelFetch(u_scene, clamp(ivec2(p + dv * (float(i) + 0.75)), ivec2(0), hi), 0).a;
    if (inOwn) { if (c >= 0.5) own += s; else inOwn = false; }
    else if (c >= 0.5) { other += s; if (other > u_ptOpt.w + 4.0 * u_ptOpt.z) return exp(-own / u_ptOpt.y) * u_ptOpt.x; }
  }
  return exp(-own / u_ptOpt.y) * max(exp(-max(other - u_ptOpt.w, 0.0) / u_ptOpt.z), u_ptOpt.x);
}

// Falloff: u = e^(\u2212d/falloff)\xB7vis\xB7N \u2192 value (see the header).
float pointValue(float u) {
  if (u_ptQ.x < -0.5) return u >= u_ptT.x ? u_ptV.x : u >= u_ptT.y ? u_ptV.y : u >= u_ptT.z ? u_ptV.z : 0.0;
  float end = u_ptT.z * u_ptQ.y;
  float v = u >= u_ptT.x ? u_ptV.x
          : u >= u_ptT.y ? mix(u_ptV.y, u_ptV.x, (u - u_ptT.y) / (u_ptT.x - u_ptT.y))
          : u >= u_ptT.z ? mix(u_ptV.z, u_ptV.y, (u - u_ptT.z) / (u_ptT.y - u_ptT.z))
          : u_ptV.z * clamp((u - end) / max(u_ptT.z - end, 1.0e-4), 0.0, 1.0);
  if (u_ptQ.x > 0.5) v = floor(v / u_ptV.x * u_ptQ.x + 0.5) * (u_ptV.x / u_ptQ.x);
  return v;
}

// Surface light of all analytic lights (rgb). carrier: the pixel belongs to the HERO band (a spark barely lights the one
// who carries it).
vec3 pointLight(vec2 p, vec2 n, bool solid, bool carrier) {
  vec3 sum = vec3(0.0);
  float uMin = u_ptQ.x < -0.5 ? u_ptT.z : u_ptT.z * u_ptQ.y;
  for (int i = 0; i < MAX_POINTS; i++) {
    if (i >= u_ptCount) break;
    vec4 lp = u_ptPos[i], ex = u_ptExt[i];
    vec2 d = lp.xy - p;
    float dist = length(d);
    float de = length(vec2(d.x, d.y / ex.x));              // distance in the pool's own shape (aspect = height / width)
    if (de >= lp.w) continue;
    vec4 col = u_ptCol[i];
    float u;
    if (ex.y > 0.5) {
      // soft: NO CORE \u2014 the light of a lamp that stands a little IN FRONT of the surface (height h): flat on top,
      // peaks at the SECOND step, a long gentle tail, u' = T.y \xB7 (1 + (s / h)\xB2)^\u22121.5 with s = d / D, D = \u2212ln(T.z) \xB7
      // falloff (where the plain falloff reaches the third step) and h chosen so u' = T.z at s = 1. The light's own
      // position is no brighter than the plateau round it: a light can stand ON a wall or land on a floor
      float s = de / (-log(u_ptT.z) * lp.z);
      float h2 = 1.0 / (pow(u_ptT.z / u_ptT.y, -2.0 / 3.0) - 1.0);
      u = u_ptT.y * pow(1.0 + s * s / h2, -1.5);
    } else u = exp(-de / lp.z);
    if (u < uMin) continue;
    // form: point lights and sparks with lights.normal; pools with their own strength (rims that face the light are lit)
    float nk = col.a == 0.0 && u_ptW.z >= 0.0 ? u_ptW.z : u_ptN.x;
    float nr = max(0.5, min(nk, 0.75));
    float nn = dot(n, n) > 0.001 && dist > 1.0 ? clamp(1.0 + nk * dot(n, d / dist), 1.0 - nr, 1.0 + nr) : 1.0;
    u *= nn;
    if (u < uMin) continue;
    float vis = pointVis(p, lp.xy, dist, solid);
    if (u_misc.y > 0.0 && col.a > 0.0) {
      // penumbra: two more rays to the light's edges (\xB1 penumbra \xD7 distance, across the ray): the shadow of a solid
      // gets a half-tone band that widens with its distance from the receiver instead of a stepped hard wedge
      vec2 pr = vec2(-d.y, d.x) * u_misc.y;
      vis = (vis + pointVis(p, lp.xy + pr, length(d + pr), solid) + pointVis(p, lp.xy - pr, length(d - pr), solid)) * (1.0 / 3.0);
    }
    u *= vis;
    // gloss: the lamp's own colour where the surface mirrors it toward the viewer (never a spark on its carrier)
    if (g_gloss > 0.0 && !(col.a < 0.0 && carrier)) g_spec += col.rgb * (vis * glossLevel(n, vec3(d, max(abs(lp.z), 1.0))) * (col.a == 0.0 ? g_poolK : 1.0));
    float v = pointValue(u);
    if (col.a < 0.0 && carrier) v *= u_ptQ.z;
    if (col.a > 0.0) {
      // a point light: the smooth falloff is dithered in WORLD space \u2014 where the palette would draw a closed contour
      // arc on a bare surface it draws an ordered-dither seam that stays on the surface \u2014 and bent by the wobble
      v *= 1.0 + (g_dith - 0.5) * u_ptDith.x + g_wob * u_ptW.x;
    } else {
      // a spark MOVES: flat levels, so the moving pool changes pixels at two or three ring edges instead of along every
      // palette contour; the edges are bent by the world-fixed wobble and carry a narrow ordered seam. Pools of plain
      // lights STAND: their own levels / dither / wobble (lights.pool.*; levels 0 = smooth, the palette resolves the
      // falloff per material).
      bool pl = col.a == 0.0;
      float lvN = pl ? u_poolQ.x : u_ptDith.y;
      v *= 1.0 + g_wob * (pl ? u_poolQ.z : u_ptW.y);
      if (lvN > 0.5) v = floor(v / u_ptV.x * lvN + 0.5 + (g_dith - 0.5) * (pl ? u_poolQ.y : u_ptDith.z)) * (u_ptV.x / lvN);
      if (pl) v *= g_poolK;
    }
    // optional extra tint next to the light (lights.tintNear), plain light colour further out
    sum += col.rgb * mix(vec3(1.0), u_ptNear, smoothstep(0.5 * (u_ptT.y + u_ptT.x), u_ptT.x, u)) * v;
  }
  return sum;
}

// Area glow at the layer position lp of a pixel of scroll class cls (see the header): three flat levels per area, the
// brightest area per channel. mat = what the landed share (onMaterial) is multiplied by (the layer's albedo \xD7 4; 1 on
// sky px), band = background bands behind the back wall (0 wall, 1 \u2026 3 bg1 \u2026 bg3, 4 sky).
vec3 areaGlow(vec2 lp, int cls, vec3 mat, float band) {
  vec3 g = vec3(0.0);
  vec2 par = u_clsPar[cls];
  for (int i = 0; i < MAX_AREAS; i++) {
    if (i >= u_areaCount) break;
    vec4 pt = u_area[i], k = u_areaK[i];
    // the point's place on this layer: where it lines up with the play plane at the point's home camera
    vec2 hc = clamp(pt.xy - VIEW_HALF, vec2(0.0), u_camRange);
    vec2 d = lp + 0.5 - (pt.xy - hc * (vec2(1.0) - par));
    float lv;
    if (k.x > 0.5) {
      // a pool: three nested flat ellipses round the point (pt.zw = half width, half height); the edge is bent by a
      // noise of the pixel's own layer position, so the levels are patches of light and not clean discs
      float e = length(d / pt.zw);
      if (e >= 1.5) continue;
      // (the noise is offset by the point's own place, never by its index in the list: an area keeps its edge when
      // others are added, dropped or reordered, and two identical areas are one)
      // (k.w: the noise cell of a frame that is not 640 \xD7 360-class, 1 / px; 0 = the 9 px cell)
      if (k.z > 0.0) e *= 1.0 + k.z * ((k.w > 0.0 ? vnoise(lp * k.w + pt.xy * vec2(0.37, 0.61)) : vnoise(lp * (1.0 / 9.0) + pt.xy * vec2(0.37, 0.61))) - 0.5);
      lv = e < 0.40 ? u_areaLv.x : e < 0.72 ? u_areaLv.y : e < 1.0 ? u_areaLv.z : 0.0;
    } else {
      float ax = abs(d.x) / pt.z, up = -d.y / pt.w;        // up: 0 at the base, 1 at the top of the glow
      if (up < -0.1 || up >= 1.0 || ax >= 1.0) continue;
      up = max(up, 0.0);
      // three nested tapering columns, each one flat
      lv = ax < 0.40 * pow(max(1.0 - up / 0.42, 0.0), 0.6) ? u_areaLv.x
         : ax < 0.72 * pow(max(1.0 - up / 0.72, 0.0), 0.6) ? u_areaLv.y
         : ax < pow(1.0 - up, 0.6) ? u_areaLv.z : 0.0;
    }
    vec4 col = u_areaCol[i];
    vec3 c = col.rgb * lv;
    if (k.y != 1.0 && band > 0.5) c *= pow(k.y, band);     // weaker on every band further back
    if (col.a > 0.0) c *= mix(vec3(1.0), mat, col.a);      // the share that lands on the layer's material
    g = max(g, c);
  }
  return g;
}

// Background bands behind the back wall, for the per-area falloff: 0 wall, 1 \u2026 3 bg1 \u2026 bg3, 4 sky.
float areaBand(float z, float zb) {
  return zb > 254.5 ? 4.0 : z <= Z_BG_START ? 0.0 : z < Z_BG_SPLIT1 ? 1.0 : z < Z_BG_SPLIT2 ? 2.0 : 3.0;
}

// is buffer px q beyond the play layers' own extent (the world's end)? What shows there is not behind an edge.
bool rimBeyond(ivec2 q) { return q.x < u_rimExt.x || q.y < u_rimExt.y || q.x > u_rimExt.z || q.y > u_rimExt.w; }

// ---- the rim as a LIT PLANE (rim.plane; see the header)
#define RIM_T 24
// is buffer px q OPEN to a rim receiver: a background layer or the sky (fgAll: anything behind the foreground)?
bool rimOpen(ivec2 q, ivec2 hi, bool fgAll, out vec4 na) {
  na = texelFetch(u_aux, clamp(q, ivec2(0), hi), 0);
  if (rimBeyond(q)) return false;                           // past the end of the world: not an edge
  float nzb = floor(na.r * 255.0 + 0.5), nz = nzb / 255.0;
  return nzb > 0.5 && (fgAll ? nz >= PLAY_Z_MIN : nz > Z_BEHIND);
}
// One px axis: s = the whole-px step toward the light along it, w = px the rim is wide there, T = least thickness.
// true = px is within w px of an open px that way AND its mass is \u2265 T px into the mass and \u2265 T px along the edge, on
// the px's own row and on the row T px in.
bool rimAxis(ivec2 px, ivec2 s, int w, int T, ivec2 hi, bool fgAll, out ivec2 q, out vec4 na) {
  int k = 0;
  for (int i = 1; i <= 4; i++) {
    if (i > w) break;
    if (rimOpen(px + s * i, hi, fgAll, na)) { k = i; break; }
  }
  if (k == 0) return false;
  q = clamp(px + s * k, ivec2(0), hi);
  vec4 t;
  // The thickness is counted INSIDE the world: a px beyond the play layers' extent is neither open nor mass, so it
  // ends a run and adds nothing to it (a member that only touches the world's end is as thin as it shows)
  for (int j = 1; j <= RIM_T; j++) {                         // into the mass (away from the light)
    if (j > T - k) break;
    if (rimBeyond(px - s * j) || rimOpen(px - s * j, hi, fgAll, t)) return false;
  }
  // along the edge: the member's width on the px's own row AND on the row T px into the mass. A thin member standing
  // under a thin one (a strand or a post under a bar, a comb of strands) is deep on its own column and long on the
  // bar's row, yet narrow on the far row: neither is a mass
  ivec2 p = abs(s.yx);
  for (int r = 0; r < 2; r++) {
    ivec2 o = r == 0 ? px : px - s * max(T - k, 0);
    int run = 1;
    for (int j = 1; j < RIM_T; j++) { if (run >= T || rimBeyond(o + p * j) || rimOpen(o + p * j, hi, fgAll, t)) break; run++; }
    for (int j = 1; j < RIM_T; j++) { if (run >= T || rimBeyond(o - p * j) || rimOpen(o - p * j, hi, fgAll, t)) break; run++; }
    if (run < T) return false;
  }
  return true;
}
// Rim colour is gated once by the callers of rimLight (u_rimCol.a > 0.5). Do not repeat that compare inside these
// two functions: on ANGLE D3D11 it makes FXC recurse until the GPU process overflows its stack, so composite fails
// to link (issue #3).
vec3 rimPlane(ivec2 px, float z) {
  if (z > Z_BEHIND || (u_rim.w < 0.5 && z < PLAY_Z_MIN)) return vec3(0.0);
  ivec2 hi = textureSize(u_aux, 0) - 1, q;
  bool fgAll = u_rim.w > 1.5 && z < PLAY_Z_MIN;
  int T = int(u_rimP.z + 0.5), wx = int(abs(u_rimP.x) + 0.5), wy = int(abs(u_rimP.y) + 0.5);
  vec4 na;
  bool hit = wy > 0 && rimAxis(px, ivec2(0, u_rimP.y > 0.0 ? 1 : -1), wy, T, hi, fgAll, q, na);
  if (!hit) hit = wx > 0 && rimAxis(px, ivec2(u_rimP.x > 0.0 ? 1 : -1, 0), wx, T, hi, fgAll, q, na);
  if (!hit) return vec3(0.0);
  float nzb = floor(na.r * 255.0 + 0.5), nz = nzb / 255.0;
  vec3 r = u_rimCol.rgb;
  if (nz <= Z_BEHIND) return r;
  if (u_rimK.x > 0.0 && na.g > 0.0) r += srgbToLinear(texelFetch(u_albedo, q, 0).rgb) * (na.g * 4.0 * u_light.y * u_rimK.x);
  if (u_rimK.y > 0.0 && u_areaCount > 0) {
    int nc = scrollClass(nzb);
    r += areaGlow(vec2(q + u_clsScroll[nc]), nc, vec3(1.0), areaBand(nz, nzb)) * u_rimK.y;
  }
  return r;
}


// Rim light of a play-plane or foreground px (env.rim; see the header): its colour when a neighbour toward the light
// is behind the play plane, plus what bleeds through from that neighbour. \xD7 the receiver's albedo by the caller.
vec3 rimLight(ivec2 px, float z) {
  if (u_rimP.z > 0.5) return rimPlane(px, z);              // rim.plane: the lit plane instead of the edge
  if (z > Z_BEHIND || (u_rim.w < 0.5 && z < PLAY_Z_MIN)) return vec3(0.0);
  ivec2 st = ivec2(u_rim.xy), hi = textureSize(u_aux, 0) - 1;
  if (rimBeyond(px)) return vec3(0.0);                     // a px that is itself past the world's end has no edge
  // the world ends at the play layers' extent: a neighbour past it is read at the nearest px inside, so the face the
  // world's end cuts meets only its own mass (no rim) and an edge that runs up to the end keeps its rim to the last px
  ivec2 lo = max(ivec2(0), u_rimExt.xy), up = min(hi, u_rimExt.zw);
  // rim.fg 'all': a foreground px stands against whatever is behind the foreground (the play plane too)
  bool fgAll = u_rim.w > 1.5 && z < PLAY_Z_MIN;
  for (int k = 1; k <= 4; k++) {
    if (float(k) > u_rim.z + 0.5) break;
    ivec2 q = clamp(px + st * k, lo, up);
    vec4 na = texelFetch(u_aux, q, 0);
    float nzb = floor(na.r * 255.0 + 0.5), nz = nzb / 255.0;
    if (nzb < 0.5 || (fgAll ? nz < PLAY_Z_MIN : nz <= Z_BEHIND)) continue;   // still the play plane / foreground: look one px further
    vec3 r = u_rimCol.rgb;
    if (nz <= Z_BEHIND) return r;                          // (fg 'all') a play-plane neighbour: the rim colour, no bleed
    if (u_rimK.x > 0.0 && na.g > 0.0) r += srgbToLinear(texelFetch(u_albedo, q, 0).rgb) * (na.g * 4.0 * u_light.y * u_rimK.x);
    if (u_rimK.y > 0.0 && u_areaCount > 0) {
      int nc = scrollClass(nzb);
      r += areaGlow(vec2(q + u_clsScroll[nc]), nc, vec3(1.0), areaBand(nz, nzb)) * u_rimK.y;
    }
    return r;
  }
  return vec3(0.0);
}

// The rim on its receiver: c + rim \xD7 albedo, of which the share rim.solid is the light's own colour whatever the
// albedo; then held under the bloom threshold (u_rimK.w > 0), unless the px was over it before the rim.
vec3 rimAdd(vec3 c, vec3 albedo, vec3 r) {
  vec3 v = c + r * mix(albedo, vec3(1.0), max(u_rimK.z - 1.0, 0.0));
  if (u_rimK.w > 0.0) {
    float cap = max(u_rimK.w, luma(c)), m = luma(v);
    if (m > cap) v *= cap / m;
  }
  return v;
}

void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec2 uv = gl_FragCoord.xy * u_invBuf;
  vec4 alb = texelFetch(u_albedo, px, 0);
  vec4 aux = texelFetch(u_aux, px, 0);
  float zb = floor(aux.r * 255.0 + 0.5);
  vec3 albedo = srgbToLinear(alb.rgb);
  // the pixel's own layer, its home view and the far-layer position its frozen light comes from
  int cls = scrollClass(zb);
  vec2 lp = vec2(px + u_clsScroll[cls]), homeCam;
  vec2 hv = homeView(lp, u_clsPar[cls], u_camRange, homeCam);
  // frozen light: read in the pixel's own layer (rigid on every layer), or \u2014 overlay mode \u2014 in one layer's
  // space for every pixel
  int lc = u_frzCls >= 0 ? u_frzCls : cls;
  float shAmt;
  vec3 shafts = shaftLight(uv, vec2(px + u_clsScroll[lc]), u_frzBand[lc], shAmt);
  bool rigid = u_giFar.a > 0.5;

  if (zb > 254.5) {                                         // sky: unlit backdrop + air light
    vec3 air = shafts * u_misc.x;                           // env.shafts.sky: the haze over a painted sky (1 = all of it)
    if (u_areaCount > 0) air += areaGlow(lp, cls, vec3(1.0), 4.0);
    vec3 skyC = albedo;
    if (u_skyA.a > 0.5) {
      // the well in flat levels: the sky pass's own expression at the pixel's home view, elliptical, resolved to
      // u_skyA.a levels whose edges are an ordered dither in the sky's own layer
      vec2 v = hv + 0.5;
      vec2 gc = u_skyP.xy - floor(homeCam * u_skyQ.xy);
      vec3 base = mix(u_skyA.rgb, u_skyB.rgb, clamp(v.y / u_skyQ.z, 0.0, 1.0));
      // only the sky pass's OWN px: what it wrote here is this gradient + its round glow (gbuffer.glsl.js SKY_FS). A px
      // that holds anything else was painted on the sky layer or drawn there by a kit, and keeps its albedo
      float g0 = clamp(1.0 - length(v - gc) * u_skyP.z, 0.0, 1.0);
      vec3 own = linearToSrgb(clamp(base + u_skyG.rgb * (g0 * g0 * (3.0 - 2.0 * g0)), 0.0, 1.0));
      vec3 dv = abs(own - alb.rgb);
      if (max(max(dv.r, dv.g), dv.b) < 2.5 / 255.0) {
        float g = clamp(1.0 - length((v - gc) * u_skyP.zw), 0.0, 1.0);
        g = g * g * (3.0 - 2.0 * g);
        float lv = clamp(floor(g * u_skyA.a + 0.5 + (bayer4(ivec2(lp)) - 0.5) * u_skyB.a), 0.0, u_skyA.a);
        skyC = lv < 0.5 ? base : u_skyG.a > 0.5 ? u_skyRamp[int(min(lv, 4.0)) - 1] : base + u_skyG.rgb * (lv / u_skyA.a);
      }
    }
    vec3 c = skyC * u_light.w + air;
    o = vec4(u_mode == 1 ? vec3(0.0) : u_mode == 2 ? vec3(1.0) : u_mode == 3 ? air : c, 0.0);
    return;
  }
  if (zb < 0.5) { o = vec4(0.0, 0.0, 0.0, 0.0); return; }

  float z = zb / 255.0;
  // the px's material row and baked occlusion (id 0, ao 0 = plain shading)
  vec4 mrow = vec4(1.0, 0.0, 0.0, 0.0);
  float mao = 0.0;
  bool munlit = false;
  if (u_matK.x > 0.5) {
    vec2 mb = texelFetch(u_mat, px, 0).rg;
    int mid = int(mb.r * 255.0 + 0.5);
    mao = mb.g;
    if (mid > 0) {
      mrow = texelFetch(u_matTab, ivec2(mid, 0), 0);
      mrow.x *= ${cu.toFixed(7)};
      munlit = texelFetch(u_matTab, ivec2(mid, 1), 0).r > 0.5;
    }
  }
  // (an unlit material wins over the framing band: its own tone, not the band's)
  if (u_frame.a > 0.0 && z < u_frame.a) if (!munlit) {      // framing band: one fixed tone (env.frame, nearer than its z)
    vec3 fc = u_frame.rgb, fr = vec3(0.0);
    if (u_rimCol.a > 0.5) { fr = rimLight(px, z); fc = rimAdd(fc, albedo, fr); }   // env.rim: the edge of the flat band that faces the light
    // a rim-LINE px is never dithered, on the flat frame as on the play plane (alpha 1 = the grade leaves it alone)
    o = vec4(u_mode != 0 ? vec3(0.0) : fc, u_rimK.z > 0.5 && max(max(fr.r, fr.g), fr.b) > 0.0 ? 1.0 : 0.0);
    return;
  }
  vec2 n = (aux.ba * 255.0 - 128.0) / 127.0;
  float nl = dot(n, n);
  vec2 world = u_camera + gl_FragCoord.xy - 1.5;            // integer world px
  bool behind = z > Z_BEHIND;                               // background layers
  // darkness of the PLACE: play plane and foreground only, read at the pixel's world position
  float dk = 0.0;
  if (u_dark.w > 0.5 && !behind) {
    dk = u_dark.x * textureLod(u_darkMap, (world + 0.5 - u_darkRect.xy) * u_darkRect.zw, 0.0).r;
    g_poolK = smoothstep(0.05, 0.30, dk);
  }
  g_dith = bayer4(ivec2(world));

  // ---- light
  float fgW = mix(u_light.x, 1.0, smoothstep(Z_FRAME, Z_FULL_FG, z));
  vec3 L = mix(behind ? u_ambNearF : u_ambNear, behind ? u_ambFarF : u_ambFar, clamp((z - Z_FRONT) / (Z_FAR - Z_FRONT), 0.0, 1.0));
  int li = z < Z_BG_SPLIT1 ? 0 : z < Z_BG_SPLIT2 ? 1 : 2;   // background band of a px beyond Z_BG_START (bg1 \u2026 bg3)
  if (behind) {                                             // a far layer's own ambient (env.ambient.bg1 \u2026 bg3)
    if (z > Z_BG_START && u_ambL[li].a > 0.5) L = u_ambL[li].rgb;
  }
  L *= 1.0 - u_dark.y * dk;                                 // the fill keeps a floor in the dark (darkAmbient)
  // ambient.form: the fill comes from the sky, so a facet that faces up gets more of it and one that faces down less \u2014
  // the form a mass keeps where no key reaches it (in shade, behind the play plane where the GI is one constant)
  if (u_far2.z > 0.0 && nl > 0.001) L *= max(1.0 - u_far2.z * n.y, 0.0);
  // baked contact / crevice occlusion dims the fill, and the key less (env.occlusion)
  float aoKey = 1.0;
  if (mao > 0.0) { L *= 1.0 - mao * u_matK.y; aoKey = 1.0 - mao * u_matK.z; }
  vec3 Lfill = L;

  float sunVis = textureLod(u_sunTex, uv, 0.0).r;
  if (behind && u_far.x > 0.0) sunVis *= mix(1.0, smoothstep(u_shaftQ.z, u_shaftQ.w, shAmt), u_far.x);
  // key shade baked into a background layer (paint/surface.js castKeyShade / paintKeyShade write the occ byte there):
  // a function of the layer's own px, so rigid
  if (behind && u_far2.x > 0.5) sunVis *= mix(1.0, u_far2.y, alb.a);
  // how deep this px sits in that baked shade, for what is added after the key (haze, shafts, pools); an emitter's
  // occ byte is its GI level, never shade
  float shade = behind && u_far2.x > 0.5 && aux.g <= 0.0 ? alb.a : 0.0;
  // sun.face < 1: a camera-facing px gets that share of the key, a facet tilted toward the light more, one rolling away
  // less (its face share \xD7 nz) \u2014 high suns light tops and ledges, faces stay in half light (face 1 = 1 + wrap\xB7N\xB7L)
  float face = u_sun.w < 0.999 ? mix(1.0, sqrt(max(1.0 - nl, 0.0)), 1.0 - u_sun.w) * u_sun.w : 1.0;
  float sunN = clamp(face + u_sun.z * dot(n, u_sun.xy), 0.0, 2.0);
  vec3 sunK = (behind ? u_sunColorF : u_sunColor) * (sunVis * fgW * (1.0 - dk) * aoKey);
  L += sunK * sunN;
  vec3 sunMod = sunK * (sunN - u_sun.w);                   // the key's MODELLING: lit facets +, shaded facets \u2212 (fog.form)

  bool giConst = rigid && behind;                           // constant skylight behind the play plane
  vec3 gi = giConst ? u_giFar.rgb / max(u_gi.x, 1.0e-4) : giFetch(uv);
  // darkness map: the GI was traced with ONE sky scale for the scene; give this pixel the skylight of its own place
  if (u_dark.w > 0.5 && !giConst) gi += min(gi, u_giSky) * ((1.0 - dk) / max(u_dark.z, 1.0e-3) - 1.0);
  float giD = z <= Z_WALL ? 1.0 : exp(-(z - Z_WALL) * u_gi.y * 3.0);
  float giN = 1.0;
  if (!giConst && nl > 0.001 && u_gi.z > 0.0) {
    vec2 dir; float conf;
    if (u_gi.w != 0.0) {
      dir = textureLod(u_giDir, uv, 0.0).rg * u_gi.w;       // toward the dominant light
      float dl = length(dir);
      conf = clamp(dl * 4.0, 0.0, 1.0);
      dir = dl > 1e-5 ? dir / dl : vec2(0.0);
    } else {
      vec2 e = 2.0 * u_invBuf;
      float gx = luma(giFetch(uv + vec2(e.x, 0.0))) - luma(giFetch(uv - vec2(e.x, 0.0)));
      float gy = luma(giFetch(uv + vec2(0.0, e.y))) - luma(giFetch(uv - vec2(0.0, e.y)));
      dir = vec2(gx, gy);
      float gl = length(dir);
      conf = clamp(gl / (luma(gi) * 0.2 + 1e-4), 0.0, 1.0);   // relative change over 4 px
      dir = gl > 1e-7 ? dir / gl : vec2(0.0);
    }
    giN = clamp(1.0 + u_gi.z * conf * dot(n, dir), 0.0, 2.0);
  }
  L += gi * (u_gi.x * giD * giN * fgW);

  // actors keep a least light: the tones of a character survive in a dark scene
  bool actor = zb >= ZB_ACTOR_MIN && zb <= ZB_ACTOR_MAX;
  if (u_actor.a > 0.5 && actor) L = max(L, u_actor.rgb);

  // ---- analytic point lights: surface term on the play plane and the foreground (never behind it: it would slide)
  vec3 ptL = vec3(0.0);
  if (u_ptCount > 0 && !behind) {
    if (u_ptW.x > 0.0 || u_ptW.y > 0.0) {
      vec2 wq = world * u_ptW.w;
      g_wob = 0.62 * vnoise(wq) + 0.38 * vnoise(wq * 2.3 + 31.7) - 0.5;
    }
    bool solid = z >= PLAY_Z_MIN - 0.004 && alb.a >= 0.5;
    g_gloss = mrow.y;
    ptL = pointLight(gl_FragCoord.xy, n, solid, actor && zb < ZB_HERO_MAX) * (fgW * aoKey);
    g_spec *= fgW * aoKey;
  }
  // receive: the share of the key, the bounce and the lamps a material takes on top of its fill
  if (mrow.x != 1.0) { L = Lfill + (L - Lfill) * mrow.x; ptL *= mrow.x; }

  // TH\u1EACP \u0110I\u1EC6N: gom b\u1EADc SAU khi c\u1ED9ng \u0111\xE8n \u0111i\u1EC3m (b\u1EA3n g\u1ED1c gom tr\u01B0\u1EDBc, n\xEAn v\xF9ng s\xE1ng c\u1EE7a \u0111\xE8n l\u1ED3ng kh\xF4ng ra b\u1EADc)
  bool who = abs(z - 0.37) < 0.013;                        // ng\u01B0\u1EDDi ch\u01A1i z .36, x\xE1c z .38: \u0111\xE8n nh\u1EA1t s\u1EAFc \u0111\u1EC3 gi\u1EEF m\xE0u \xE1o, b\u1EADc s\xE1ng kh\xF4ng l\u1ED1m \u0111\u1ED1m
  if (who) ptL = mix(ptL, vec3(luma(ptL)), 0.6) * (z > 0.37 ? 0.6 : 1.0);
  if (u_light.z > 0.5) { L = bandLight(L + ptL, u_light.z, who ? 0.5 : bayer4(ivec2(lp))); ptL = vec3(0.0); }

  // Non-emissive light stays under litClamp; with env.warmCap, warm light (r/g in the ratio range) stops at the warm
  // clamp through a shoulder (identity below the knee), so what it lights keeps its material and form
  vec3 lit = albedo * (L + ptL);
  float m = max(max(lit.r, lit.g), lit.b);
  float warm = u_warm.z < u_warm.w ? smoothstep(u_warm.z, u_warm.w, lit.r / max(lit.g, 1e-4)) : 0.0;
  float cap = mix(u_far.y, min(u_far.y, u_warm.x), warm);
  float knee = cap * mix(1.0, u_warm.y, warm);
  if (m > knee) lit *= (cap - knee > 1.0e-4 ? knee + (cap - knee) * (1.0 - exp(-(m - knee) / (cap - knee))) : cap) / m;
  // toe: nothing lit sinks under env.toe (see the header)
  if (u_toe.a > 0.5) {
    float tl = max(max(u_toe.r, u_toe.g), u_toe.b), ml = max(max(lit.r, lit.g), lit.b);
    // u_toe.a = 1: soft maximum (the darks all land ON the toe). u_toe.a = 1 + K (K \u2265 1.5): the lift fades as
    // e^(\u2212l / (K\xB7toe)) \u2014 slope 1 \u2212 1/K at black, so tones darker than the toe keep most of their separation.
    // toeAlbedo: the lift is scaled by the albedo, its shape is not
    float tk = u_toe2.x > 0.0 ? 1.0 + u_toe2.x * clamp(luma(albedo) * u_toe2.y - 1.0, u_toe2.w, 1.0) : 1.0;
    lit += u_toe.rgb * (tk * (u_toe.a > 1.5 ? exp(-ml / ((u_toe.a - 1.0) * max(tl, 1.0e-5))) : (sqrt(ml * ml + tl * tl) - ml) / max(tl, 1.0e-5)));
  }
  lit += albedo * (aux.g * 4.0 * u_light.y);
  // transl: light through the px (the key its front does not get; the area glow of its own layer position)
  if (mrow.z > 0.0) {
    vec3 thr = sunK * clamp(1.0 - sunN, 0.0, 1.0);
    if (u_areaCount > 0) thr += areaGlow(lp, cls, vec3(1.0), areaBand(z, zb));
    lit += albedo * thr * mrow.z;
  }
  // gloss: the light's own colour in flat levels, under the bloom threshold
  if (mrow.y > 0.0) {
    vec3 sp = g_spec + sunK * glossLevel(n, vec3(u_sun.xy, 1.0));
    if (max(max(sp.r, sp.g), sp.b) > 0.0) {
      vec3 v = lit + sp * mrow.y;
      if (u_matK.w > 0.0) { float cp = max(u_matK.w, luma(lit)), mv = luma(v); if (mv > cp) v *= cp / mv; }
      lit = v;
    }
  }
  // env.rim: light from behind on the silhouette edge that faces it (play plane and foreground only)
  vec3 rimL = vec3(0.0);
  if (u_rimCol.a > 0.5 && !behind && !munlit) { rimL = rimLight(px, z); lit = rimAdd(lit, albedo, rimL); }
  // unlit: the albedo is the final tone (the grade undone); nothing above reaches it
  if (munlit) lit = srgbToLinear(clamp((alb.rgb - 0.5) * u_unlit.x + 0.5, 0.0, 1.0)) * u_unlit.yzw;
  // the line is never dithered (a seam between two palette entries would dot it)
  bool rimLine = u_rimK.z > 0.5 && max(max(rimL.r, rimL.g), rimL.b) > 0.0;

  // ---- depth fog (never on the play plane)
  float d = clamp((z - u_fog.y) / max(1.0 - u_fog.y, 1e-3), 0.0, 1.0);
  float f = behind ? 1.0 - exp(-2.0 * u_fog.x * d * d) : 0.0;
  // a background band's own fog (env.fog.layers): its density on the same curve, or its share outright
  bool fogBand = behind && z > Z_BG_START;
  if (fogBand && u_fogLK[li].x > 0.5) f = u_fogLK[li].x > 1.5 ? u_fogLK[li].y : 1.0 - exp(-2.0 * u_fogLK[li].y * d * d);
  // height: at the pixel's home world y when rigid (the world row it sits behind when it crosses the centre)
  if (u_fog.z != 0.0) f *= exp(-u_fog.z * max((u_fog2.x - (rigid ? hv.y + homeCam.y : world.y)) * u_fog2.y, 0.0));
  if (u_fog.w > 0.0 && f > 0.0) {
    // the pixel's own layer space: mist bands move with the layer they fog, not with the play plane
    vec2 wp = rigid ? floor(lp * 0.5) : floor(((gl_FragCoord.xy - 1.5) + floor(u_camera * parallaxOf(z))) * 0.5);   // 2\xD72 layer blocks
    // rigid background: the mist does not drift (a drifting quantised field re-forms its bands)
    float t = rigid ? 0.0 : (u_far.z > 0.0 ? floor(u_time * u_far.z) / u_far.z : u_time) * u_fog2.w;
    float mn = 0.65 * vnoise(wp * (2.0 * u_fog2.z) + vec2(t, t * 0.31) * u_fog2.z)
             + 0.35 * vnoise(wp * (5.4 * u_fog2.z) - vec2(t * 1.7, t * 0.2) * u_fog2.z + 17.0);
    mn = floor(mn * 6.0 + 0.5) / 6.0;                       // quantised \u2192 flat pixel-art bands
    f = clamp(f * (1.0 + u_fog.w * (mn * 2.0 - 1.0) * 2.0), 0.0, 1.0);
  }
  if (u_toe2.z > 0.0 && behind) f *= 1.0 - clamp(aux.g * 4.0 * u_toe2.z, 0.0, 1.0);   // a far emitter's own glow reaches through the haze
  // fog.keepShade: a px in baked key shade takes less of the haze (the dark end of a far plane survives a day haze)
  if (u_misc.w > 0.0 && shade > 0.0) f *= 1.0 - u_misc.w * shade;
  vec3 fogCol = mix(u_fogNear, u_fogFar, d);
  if (fogBand && u_fogL[li].a > 0.5) fogCol = u_fogL[li].rgb;
  // fog.hue: the haze takes on the material's own hue (its luma unchanged), so a warm far mass in bright daylight stays
  // warm and lighter instead of going to the fog's grey
  if (u_far2.w > 0.0 && f > 0.0) fogCol *= mix(vec3(1.0), clamp(albedo / max(luma(albedo), 1.0e-3), vec3(0.0), vec3(2.5)), u_far2.w);
  vec3 c = mix(lit, fogCol, f);
  // fog.form: the fog veils the body but keeps this share of the key's modelling (lit ledges, shaded flanks) \u2014 a
  // function of the pixel's own normal and depth, so it stays rigid
  if (u_far.w > 0.0 && f > 0.0 && !munlit) c = max(c + albedo * sunMod * (f * u_far.w), vec3(0.0));

  // ---- shafts live between zNear..zFar: the play plane occludes them, far layers are washed
  float shW = smoothstep(u_shaft.x, u_shaft.y, z);
  if (u_barA.x > 0.5) shW = z > u_barD.x ? 1.0 : 0.0;       // bars: one plane; what is behind it receives the whole level
  vec3 air = shafts * shW;
  if (u_areaCount > 0 && z >= Z_AIR) air += areaGlow(lp, cls, min(albedo * 4.0, vec3(2.0)), areaBand(z, zb));
  // sun.farShadowAir: shafts and sun pools do not undo a baked shade
  if (u_misc.z < 1.0 && shade > 0.0) air *= mix(1.0, u_misc.z, shade);
  c += air;
  // t\u1ED1i g\xF3c nh\u1EB9 (Th\u1EADp \u0110i\u1EC7n): gom 4 b\u1EADc Bayer tr\u01B0\u1EDBc khi \xE9p b\u1EA3ng m\xE0u
  vec2 vq = gl_FragCoord.xy / vec2(textureSize(u_scene, 0)) * 2.0 - 1.0;
  c *= 1.0 - 0.45 * floor(clamp((dot(vq, vq) - 0.8) / 1.2, 0.0, 1.0) * 4.0 + bayer4(ivec2(gl_FragCoord.xy))) / 4.0;

  if (u_mode == 1) c = fogCol * f;
  else if (u_mode == 2) c = L + ptL + rimL;
  else if (u_mode == 3) c = air;
  // a = 1 where a point light lights the surface: the grade pass does not dither there
  o = vec4(c, rimLine || max(max(ptL.r, ptL.g), ptL.b) > 0.02 ? 1.0 : 0.0);
  if (munlit) o.a = 2.0;                                    // a fixed tone: the grade adds no bloom and no dither
}
`;var n0=Object.freeze({normal:0,fog:1,light:2,haze:3}),qu=12,Rm=96,Sm=48,jo=64,Fm=9,Bn=48,Em=e=>e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4),Lm=e=>e<=0?0:e<=.0031308?e*12.92:1.055*Math.pow(e,1/2.4)-.055,C_=Object.freeze({plain:0,point:1,spark:2,glow:3}),zm=["plain","point","spark","glow"],Gu=.25,Dm=-8192;function Xu(e,t,a){let o=a.width,r=a.height,i={...qo(e,t),filter:e.NEAREST},n=We(e,{width:o,height:r,attachments:[i]}),l=We(e,{width:o,height:r,attachments:[i]}),f=st(e,Lt,Uu,"composite"),s=f.loc;e.useProgram(f.program),e.uniform1i(s.u_albedo,0),e.uniform1i(s.u_aux,1),e.uniform1i(s.u_sunTex,2),e.uniform1i(s.u_giTex,3),e.uniform1i(s.u_shaftsTex,4),e.uniform1i(s.u_giDir,5),e.uniform1i(s.u_scene,6),e.uniform1i(s.u_darkMap,7),e.uniform1i(s.u_mat,8),e.uniform1i(s.u_matTab,9);let c=new Uint8Array(256),u=new Float32Array(4),h=new Float32Array(4),d=Wt(e,{width:32,height:2,data:Al(c)}),p=Tl(),x=()=>{let ve=Tl();ve!==p&&(p=ve,e.bindTexture(e.TEXTURE_2D,d),e.texSubImage2D(e.TEXTURE_2D,0,0,0,32,2,e.RGBA,e.UNSIGNED_BYTE,Al(c)))};e.uniform2f(s.u_invBuf,1/o,1/r);let m=new Float32Array(4),_=new Float32Array(4),R=new Float32Array(4),g=new Float32Array(Ao*4),w=new Float32Array(Ao*4),M=new Float32Array(Ao*4),b=new Float32Array(Ao),D=new Float32Array(jo),J=new Float32Array(jo),F=new Float32Array(jo*4),C=new Float32Array(jo*4),T=new Float32Array(jo*4),S=new Float32Array(Bn),z=new Float32Array(Bn),j=new Float32Array(Bn),K=new Int32Array(Bn).fill(-1e9),te=0,Q=NaN,le=null,se=!0;function re(ve,P,Mt,gt){let tt=-1,kt=0,xt=-1,wa=576;for(let et=0;et<Bn;et++){if(te-K[et]>30){tt<0&&(tt=et);continue}let fa=S[et]-ve,ht=z[et]-P,Ma=fa*fa+ht*ht;if(Ma<4)return K[et]!==te&&(j[et]=Math.min(1,j[et]+Mt),K[et]=te,S[et]=ve,z[et]=P),j[et];K[et]!==te&&Ma<wa&&(wa=Ma,xt=et),K[et]<K[kt]&&(kt=et)}if(gt)return-1;if(xt>=0)return j[xt]=Math.min(1,j[xt]+Mt),K[xt]=te,S[xt]=ve,z[xt]=P,j[xt];if(tt<0&&K[kt]===te)return 1;let ta=tt>=0?tt:kt;return S[ta]=ve,z[ta]=P,j[ta]=se||Mt>=1?1:Math.min(1,Mt),K[ta]=te,j[ta]}let k={candidates:0,used:0,budget:qu,slots:Ao,dropped:0,droppedIdx:new Int16Array(jo),overCap:0},N=new Int16Array(jo),H=new Float32Array(jo),$=new Set,A=new Float32Array(jo),U=0,B=ve=>ve.name||`${zm[ve.kind]||"plain"} at view ${Math.round(ve.x-1)},${Math.round(ve.y-1)}`;function Y(ve,P,Mt,gt){if($.size>96)return;let tt=[],kt=0;for(let xt=0;xt<2;xt++)for(let wa=0;wa<P;wa++){let ta=ve[k.droppedIdx[wa]];if(!ta.name!=(xt===1))continue;let et=B(ta);$.has(et)||($.add(et),kt++,tt.length<4&&tt.push(`"${et}" ${Math.round(A[wa]*100)} %`))}kt!==0&&console.warn(`[renderer] light budget: ${Mt} analytic lights reach the view and ${gt} are shown in full (env.lights.budget; important lights first, then nearest the view centre). Faded out: ${tt.join(", ")}${kt>tt.length?`, +${kt-tt.length} more`:""}. Mark the light that must stay { important: true }, merge small lights (a string of lamps = a few lights), drop fills, or raise env.lights.budget (max ${Ao}). stats.lightBudget lists them.`)}let q=new Float32Array(3),W=new Float32Array(4),ie=new Int32Array(Ot*2),me=new Float32Array(Ot).fill(-10),De=new Float32Array(Ot*2).fill(1),Le=new Float32Array(2),Se=new Float32Array([1,1]),Te={internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,filter:e.LINEAR},ee=Wt(e,{width:1,height:1,data:new Uint8Array([255]),...Te}),Ce=null,Ee=0,V=0,ue=-1,fe=new Float32Array(4),ke=new Float32Array(4),Ie={tex:ee,u:fe,rect:ke};function Ne(ve){let P=ve.darkMap;return!P||!P.on||!P.data||!(P.cols>0&&P.rows>0)||P.data.length<P.cols*P.rows?!1:(P.version===ue&&Ce||(e.activeTexture(e.TEXTURE7),e.pixelStorei(e.UNPACK_ALIGNMENT,1),!Ce||P.cols!==Ee||P.rows!==V?(Ce&&e.deleteTexture(Ce),Ce=Wt(e,{width:P.cols,height:P.rows,data:P.data,...Te}),Ee=P.cols,V=P.rows):(e.bindTexture(e.TEXTURE_2D,Ce),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Ee,V,e.RED,e.UNSIGNED_BYTE,P.data)),e.pixelStorei(e.UNPACK_ALIGNMENT,4),ue=P.version),!0)}let Ye=new Float32Array(4),ze=new Float32Array(4),Xe=new Float32Array(4),rt=new Float32Array(4),Vt=new Float32Array(4),da=new Float32Array(12),lt=da,Ga=da.subarray(0,4),Za=da.subarray(4,8),la=da.subarray(8,12);function Nt(ve){let P=ve.ctx,Mt=P&&P.lights,gt=ve.pt;if(!Mt||!P.scene||gt[0]<=0)return 0;let tt=gt[1],kt=gt[2],xt=ve.ptBreath[0],wa=ve.ptBreath[1],ta=ve.camI[0],et=ve.camI[1],fa=ve.pool,ht=ve.ptTint,Ma=gt[3]>=1?Math.min(Ao,gt[3]):qu,dt=ve.time[0],Qe=dt>Q?(dt-Q)*60:dt===Q?0:1e6,Xt=ve.ptArrive>=0?ve.ptArrive:Fm,Xa=Xt>0?Qe/Xt:1;P.env!==le&&(le=P.env,se=!0,K.fill(-1e9)),te++,Q=dt;for(let Ut=0;Ut<Mt.length;Ut++){let Ae=Mt[Ut];Ae.kind===1&&Ae.intensity>0&&Ae.radius>0&&re(Ae.x+ta,Ae.y+et,Xa,!0)}P.pointRampFrame=P.frame;let ca=0,ia=0;for(let Ut=0;Ut<Mt.length;Ut++){let Ae=Mt[Ut];if(!(Ae.intensity>0)||!(Ae.radius>0)||Ae.kind!==1&&Ae.kind!==2&&Ae.kind!==3&&!(fa[0]>0&&Ae.intensity>=fa[2]&&Ae.radius>=24))continue;let ua=Ae.intensity,L=Ae.radius,ae=1;if(Ae.kind===1){let ot=re(Ae.x+ta,Ae.y+et,Xa,!1),ma=ot*ot*(3-2*ot);Ae.ramp=ma,ua*=ma,xt>0&&(ua*=1+xt*Math.sin(wa+(Ae.x+ta)*.731+(Ae.y+et)*.377))}if(Ae.kind===2){let ot=ve.spark;if(ua=ot[0]*Math.min(1.6,Math.max(Ae.intensity,ot[2]*Math.min(1,Ae.intensity*10))),!(ua>.004))continue;L=Ae.radius*ot[1],ae=-1}else if(Ae.kind===3){if(ua=Ae.intensity*ve.glowL[0],L=Ae.radius*ve.glowL[1],ae=.001,!(ua>.004))continue}else if(Ae.kind!==1&&(ua=fa[0]*Math.min(1.5,Ae.intensity),L=Ae.radius*fa[1],ae=0,!(ua>.004)))continue;let oe=L*kt;if(Ae.x<-oe||Ae.y<-oe||Ae.x>o+oe||Ae.y>r+oe)continue;if(ca>=jo){ia++;continue}let we=Ae.x-o*.5,be=Ae.y-r*.5;D[ca]=Math.sqrt(we*we+be*be)-L+(Ae.kind===2?-4096:Ae.kind===1?0:Ae.kind===3?2048:4096)+(Ae.important?Dm:0),N[ca]=Ut;let Pe=Math.min(Ae.x+oe,o+oe-Ae.x),Oe=Math.min(Ae.y+oe,r+oe-Ae.y);H[ca]=Math.min(1,Math.min(Pe,Oe)/Math.max(Sm,oe*.5)),J[ca]=H[ca]*(Ae.kind===1?Math.min(1,Ae.intensity*2):1);let _t=ca*4,jt=ve.ptColor[3]>.5&&(Ae.kind===1||Ae.kind===2||Ae.kind!==3&&!(fa[3]>.5))?ve.ptColor:Ae.color;F[_t]=Ae.x,F[_t+1]=Ae.y,F[_t+2]=Math.max(1,L*tt),F[_t+3]=oe;let Dt=Ae.aspect;T[_t]=Dt>0?Dt:1,T[_t+1]=Ae.soft?1:0,T[_t+2]=0,T[_t+3]=0,C[_t]=jt[0]*ua*ht[0],C[_t+1]=jt[1]*ua*ht[1],C[_t+2]=jt[2]*ua*ht[2],C[_t+3]=ae,ca++}let so=ca>Ma,_o=0,Qa=0;for(let Ut=0;Ut<ca;Ut++){let Ae=1,ua=D[Ut];if(so){let we=0;for(let be=0;be<ca;be++){if(be===Ut)continue;let Pe=(ua-D[be])*(1/Rm)+.5;Pe>0&&(we+=J[be]*(Pe<1?Pe:1))}if(Ae=Ma-we,Ae<Gu&&H[Ut]>=1&&(A[Qa]=Math.max(0,Ae),k.droppedIdx[Qa++]=N[Ut]),!(Ae>.004))continue;Ae>1&&(Ae=1)}let L=_o<Ao?_o:Ao-1;if(_o>=Ao&&ua>=b[L]){so&&Ae<Gu||(A[Qa]=0,k.droppedIdx[Qa++]=N[Ut]);continue}for(;L>0&&b[L-1]>ua;){b[L]=b[L-1];for(let we=0;we<4;we++)g[L*4+we]=g[(L-1)*4+we],w[L*4+we]=w[(L-1)*4+we],M[L*4+we]=M[(L-1)*4+we];L--}b[L]=ua;let ae=L*4,oe=Ut*4;g[ae]=F[oe],g[ae+1]=F[oe+1],g[ae+2]=F[oe+2],g[ae+3]=F[oe+3],w[ae]=C[oe]*Ae,w[ae+1]=C[oe+1]*Ae,w[ae+2]=C[oe+2]*Ae,w[ae+3]=C[oe+3],M[ae]=T[oe],M[ae+1]=T[oe+1],M[ae+2]=T[oe+2],M[ae+3]=T[oe+3],_o<Ao&&_o++}se=!1,k.candidates=ca,k.used=_o,k.dropped=Qa,k.overCap=ia;let Ja=0;for(let Ut=0;Ut<Qa;Ut++){let Ae=Mt[k.droppedIdx[Ut]];Ja=Math.imul(Ja^k.droppedIdx[Ut]+1,16777619),Ja=Math.imul(Ja^Math.round(Ae.x),16777619),Ja=Math.imul(Ja^Math.round(Ae.y),16777619)}return Qa>0&&Ja!==U&&Y(Mt,Qa,ca,Ma),U=Ja,ia>0&&!$.has("#over")&&($.add("#over"),console.warn(`[renderer] light budget: more than ${jo} analytic lights reach the view; ${ia} were ignored this frame. Merge small lights (a string of lamps = a few lights, not one each).`)),_o}return{target:n,scratch:l,pointStats:k,get texture(){return n.tex[0]},get dark(){return Ie.tex=fe[3]>.5&&Ce?Ce:ee,Ie},get materials(){return e.activeTexture(e.TEXTURE9),x(),e.activeTexture(e.TEXTURE0),d},render(ve,P,Mt=0,gt=n){gt.bind(),e.disable(e.BLEND),e.useProgram(f.program);let tt=Nt(P);e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,ve.gAlbedo),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,ve.gAux),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,ve.sun),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,ve.gi),e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,ve.shafts),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,ve.giDir||ve.gi),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D,tt>0?P.ctx.scene:ve.gAlbedo);let kt=P.darkU[3]>.5&&Ne(P);e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,kt&&Ce?Ce:ee);let xt=ve.gMat;e.activeTexture(e.TEXTURE8),e.bindTexture(e.TEXTURE_2D,xt||ee),e.activeTexture(e.TEXTURE9),x(),e.bindTexture(e.TEXTURE_2D,d);let wa=P.matK;u[0]=xt&&ve.matOn?1:0,u[1]=wa?wa[1]:.6,u[2]=wa?wa[2]:.3,u[3]=wa?wa[3]:0,e.uniform4fv(s.u_matK,u);{let Qe=P.grade,Xt=P.tint,Xa=Math.max(.001,Qe[0]);h[0]=1/Math.max(.001,Qe[1]),h[1]=1/(Xa*Math.max(.001,Xt[0])),h[2]=1/(Xa*Math.max(.001,Xt[1])),h[3]=1/(Xa*Math.max(.001,Xt[2])),e.uniform4fv(s.u_unlit,h)}if(kt){let Qe=P.darkMap,Xt=Qe.tile>0?Qe.tile:8;fe[0]=P.darkU[0],fe[1]=P.darkU[1],fe[2]=P.darkU[2],fe[3]=1,ke[0]=Qe.x,ke[1]=Qe.y,ke[2]=1/(Qe.cols*Xt),ke[3]=1/(Qe.rows*Xt),e.uniform4fv(s.u_darkRect,ke),e.uniform3fv(s.u_giSky,P.giSkyL)}else fe[0]=0,fe[1]=0,fe[2]=1,fe[3]=0;e.uniform4fv(s.u_dark,fe),e.uniform4fv(s.u_ptDith,P.ptDith),e.uniform4fv(s.u_ptW,P.ptW),e.uniform4fv(s.u_poolQ,P.poolQ),e.uniform4fv(s.u_toe2,P.toe2),e.uniform4fv(s.u_ambL,P.ambL),e.uniform4fv(s.u_warm,P.warm);let ta=P.skyLv;if(ta[0]>.5){let Qe=o-2,Xt=r-2,Xa=(ta[2]>0?ta[2]:P.skyGlow[2])*Xt;Ye[0]=P.skyTop[0],Ye[1]=P.skyTop[1],Ye[2]=P.skyTop[2],Ye[3]=ta[0],ze[0]=P.skyBottom[0],ze[1]=P.skyBottom[1],ze[2]=P.skyBottom[2],ze[3]=ta[1],Xe[0]=P.skyGlowColor[0],Xe[1]=P.skyGlowColor[1],Xe[2]=P.skyGlowColor[2],Xe[3]=ta[3],rt[0]=P.skyGlow[0]*Qe,rt[1]=P.skyGlow[1]*Xt,rt[2]=1/Math.max(1,P.skyGlow[2]*Xt),rt[3]=1/Math.max(1,Xa),Vt[0]=P.skyGlowPar||0,Vt[1]=P.skyGlowParY||0,Vt[2]=Xt,Vt[3]=0,e.uniform4fv(s.u_skyB,ze),e.uniform4fv(s.u_skyG,Xe),e.uniform4fv(s.u_skyP,rt),e.uniform4fv(s.u_skyQ,Vt),ta[3]>.5&&e.uniform3fv(s.u_skyRamp,P.skyRamp)}else Ye[3]=0;e.uniform4fv(s.u_skyA,Ye),e.uniform2f(s.u_camera,P.camI[0],P.camI[1]);let et=P.cls;et?(e.uniform1fv(s.u_clsZ,et.z),e.uniform1i(s.u_clsWorld,et.world),e.uniform1i(s.u_clsSky,et.sky),e.uniform1i(s.u_clsCount,et.count),e.uniform2iv(s.u_clsScroll,et.scroll),e.uniform2fv(s.u_clsPar,et.par),e.uniform2fv(s.u_camRange,et.camRange),e.uniform2fv(s.u_farPar,et.farPar)):(e.uniform1fv(s.u_clsZ,me),e.uniform1i(s.u_clsWorld,0),e.uniform1i(s.u_clsSky,-1),e.uniform1i(s.u_clsCount,1),ie[0]=P.camI[0]-1,ie[1]=P.camI[1]-1,e.uniform2iv(s.u_clsScroll,ie),e.uniform2fv(s.u_clsPar,De),e.uniform2fv(s.u_camRange,Le),e.uniform2fv(s.u_farPar,Se));let fa=!!ve.frozen&&!!et&&P.frz[2]>.5;W[0]=fa?P.frz[0]:0,W[1]=fa?P.frz[1]:0,W[2]=fa?1:0,W[3]=0,e.uniform4fv(s.u_frz,W),fa&&e.uniform4fv(s.u_frzBand,P.frzBand),e.uniform1i(s.u_frzCls,fa&&P.frzOverlay&&et.far>=0?et.far:-1),e.uniform4fv(s.u_giFar,P.giFar),e.uniform3fv(s.u_ambNear,kt?P.ambNear0:P.ambNear),e.uniform3fv(s.u_ambFar,kt?P.ambFar0:P.ambFar),e.uniform3fv(s.u_sunColor,kt?P.sunColor0:P.sunColor),e.uniform3fv(s.u_ambNearF,P.farAmbNear),e.uniform3fv(s.u_ambFarF,P.farAmbFar),e.uniform3fv(s.u_sunColorF,P.farSun),e.uniform4fv(s.u_sun,P.sun),m[0]=P.gi[0],m[1]=P.gi[1],m[2]=P.gi[2],m[3]=ve.giDir?P.gi[3]:0,e.uniform4fv(s.u_gi,m),e.uniform4fv(s.u_light,P.light),e.uniform3fv(s.u_fogNear,P.fogNear),e.uniform3fv(s.u_fogFar,P.fogFar),e.uniform4fv(s.u_fog,P.fog),_[0]=P.fog2[0]===P.fog2[0]?P.fog2[0]:P.camI[1]+(r-2),_[1]=P.fog2[1],_[2]=P.fog2[2],_[3]=P.fog2[3],e.uniform4fv(s.u_fog2,_),e.uniform3fv(s.u_shaft,P.shaft),e.uniform4fv(s.u_shaftCol,P.shaftCol),e.uniform4fv(s.u_shaftQ,P.shaftQ),P.barA[0]>.5&&(e.uniform4fv(s.u_barB,P.barB),e.uniform4fv(s.u_barC,P.barC),e.uniform4fv(s.u_barD,P.barD)),e.uniform4fv(s.u_barA,P.barA),e.uniform4fv(s.u_far,P.far),e.uniform4fv(s.u_far2,P.far2),e.uniform4fv(s.u_misc,P.misc);let ht=fa?P.frzBeam:P.ctx&&P.ctx.shaftBeam;ht&&ht[0]>.5?(lt[0]=ht[1],lt[1]=ht[2],lt[2]=ht[3],lt[3]=ht[4],lt[4]=ht[5],lt[5]=ht[6],lt[6]=ht[7],lt[7]=ht[8],lt[8]=ht[9],lt[9]=ht[10],lt[10]=ht[11],lt[11]=ht[12]):lt[0]=0,e.uniform4fv(s.u_beamA,Ga),e.uniform4fv(s.u_beamB,Za),e.uniform4fv(s.u_beamC,la);let Ma=P.frame;if(Ma[3]>0){let Qe=P.grade,Xt=P.tint,Xa=Math.max(.001,Qe[1]),ca=Math.max(.001,Qe[0]);for(let ia=0;ia<3;ia++){let so=(Lm(Ma[ia])-.5)/Xa+.5;R[ia]=Em(Math.min(1,Math.max(0,so)))/(ca*Math.max(.001,Xt[ia]))}R[3]=Ma[3]}else R[3]=0;e.uniform4fv(s.u_frame,R),e.uniform1i(s.u_ptCount,tt),e.uniform4fv(s.u_actor,P.actor),e.uniform4fv(s.u_toe,P.toe);let dt=Math.min(Xr,P.areaCount|0);if(e.uniform1i(s.u_areaCount,dt),dt>0&&(e.uniform4fv(s.u_area,P.area),e.uniform4fv(s.u_areaCol,P.areaCol),e.uniform4fv(s.u_areaK,P.areaK),e.uniform3fv(s.u_areaLv,P.areaLv)),e.uniform4fv(s.u_rimCol,P.rimCol),P.rimCol[3]>.5){e.uniform4fv(s.u_rim,P.rim),e.uniform4fv(s.u_rimK,P.rimK),e.uniform4fv(s.u_rimP,P.rimP);let Qe=P.playExt;e.uniform4i(s.u_rimExt,Qe[0]-P.camI[0]+1,Qe[1]-P.camI[1]+1,Qe[2]-P.camI[0]+1,Qe[3]-P.camI[1]+1)}if(e.uniform4fv(s.u_fogL,P.fogL),e.uniform4fv(s.u_fogLK,P.fogLK),tt>0){e.uniform4fv(s.u_ptPos,g),e.uniform4fv(s.u_ptCol,w),e.uniform4fv(s.u_ptExt,M),e.uniform3fv(s.u_ptT,P.ptT);let Qe=P.ptV,Xt=P.pt[0];q[0]=Qe[0]*Xt,q[1]=Qe[1]*Xt,q[2]=Qe[2]*Xt,e.uniform3fv(s.u_ptV,q),e.uniform4fv(s.u_ptOpt,P.ptOpt),e.uniform4fv(s.u_ptQ,P.ptQ),e.uniform3fv(s.u_ptNear,P.ptNear),e.uniform2fv(s.u_ptN,P.ptN)}return e.uniform1f(s.u_giRange,ve.giRange|0),e.uniform1i(s.u_mode,Mt),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(e.TEXTURE8),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),gt.tex[0]},dispose(){n.dispose(),l.dispose(),Ce&&e.deleteTexture(Ce),e.deleteTexture(ee),e.deleteTexture(d),e.deleteProgram(f.program)}}}var ju=`
float sfbm(vec2 p) { return vnoise(p) * 0.55 + vnoise(p * 2.0 + 17.3) * 0.3 + vnoise(p * 4.0 + 41.7) * 0.15; }
// tr\u1EA3 v\u1EC1 \u0111\u1ED9 m\u1EA1nh 0..1; d\u01B0\u1EDBi 0,2 l\xE0 tr\u1ED1ng, r\u1ED3i t\u1EDBi t\u1ED1i / ch\xEDnh / n\xF3ng. \xC2m = l\u1ED7 \u0111en.
float study(vec2 q, vec2 h) {
  int kind = int(v_g2.x); float k = v_g2.y, sd = v_g2.z, t = v_g4.w; vec2 u = q / h;
  float r = length(u), a = atan(u.y, u.x), gr = max(length(u / h) / max(r, 1e-3), 1e-4); // gr: r \u0111\u1ED5i bao nhi\xEAu m\u1ED7i pixel
  if (kind == 0) { // TR\u1EACN \u0110\u1ED2: ba v\xE0nh, t\xE1m qu\u1EBB quay, sao t\xE1m c\xE1nh; s\xE1ng d\u1EA7n theo v\xF2ng r\u1ED3i r\xE3
    float turn = a / 6.2832 + 0.5, born = clamp(k * 4.0, 0.0, 1.0), die = smoothstep(0.7, 1.0, k), v = 0.0;
    if (r > 1.0 || turn > born) return 0.0;
    float d = min(min(abs(r - 0.96), abs(r - 0.6)), abs(r - 0.54)) / gr;
    if (d < 0.65) v = 0.6;
    float s = (a + t * 0.12) / 0.7854, id = floor(s), th = fract(s) - 0.5; int bits = int(mod(id, 8.0));
    for (int i = 0; i < 3; i++) { bool broken = ((bits >> i) & 1) == 0; if (abs(r - 0.69 - 0.085 * float(i)) / gr < 0.7 && abs(th) < 0.3 && !(broken && abs(th) < 0.09)) v = 0.95; }
    float e = mod(a - t * 0.2 + 0.7854, 0.7854) - 0.3927, e2 = mod(a - t * 0.2 + 0.3927, 1.5708) - 0.7854;
    float sq1 = 0.36 / max(cos(e2), 0.1), sq2 = 0.36 / max(cos(mod(e2 + 1.5708, 1.5708) - 0.7854), 0.1);
    if (min(abs(r - sq1), abs(r - sq2)) / gr < 0.7) v = max(v, 0.6);
    if (abs(turn - born) < 0.03 && born < 1.0 && v > 0.0) v = 1.0;
    if (v < 0.2 && r < 0.96) v = 0.34 * step(0.86, vnoise(vec2(a * 6.0, r * 9.0 - t * 0.5))) * step(r, 0.52);
    return hash21(ivec2(floor(q)) + int(sd)) < die ? 0.0 : v;
  }
  if (kind == 1) { // CH\u1EA4N \u0110\u1EA4T: v\xE0nh r\xE1ch lan ra, \u0111\u1EA5t b\u1EAFn th\xE0nh c\u1ED9t, v\u1EBFt n\u1EE9t \u1EDF l\u1EA1i
    float R = 1.0 - pow(1.0 - k, 3.0), v = 0.0; vec2 g = vec2(u.x, q.y / (h.x * 0.2)); float rg = length(g), ag = atan(g.y, g.x);
    float n = vnoise(vec2(ag * 5.0 + sd, k * 3.0)), w = 0.16 * (1.0 - k) * (0.4 + n);
    if (abs(rg - R * (0.86 + 0.14 * n)) < w) v = 1.0 - k * 0.6;
    float s = ag / 6.2832 * 9.0 + sd, id = floor(s), bend = (vnoise(vec2(rg * 7.0, id * 5.0)) - 0.5) * 0.5, reach = (0.45 + 0.5 * hash21(ivec2(int(id), 7))) * min(1.0, k * 5.0);
    if (q.y > -h.x * 0.2 && rg < reach && abs(fract(s) - 0.5 + bend) * rg * h.x * 0.45 < 0.8 * (1.0 - rg / reach) + 0.35) v = max(v, (1.0 - k) * (1.15 - rg));
    float col = floor(q.x / 2.0), hc = hash21(ivec2(int(col), int(sd))), rim = 1.0 - clamp(abs(abs(u.x) - R * 0.8) / 0.3, 0.0, 1.0), up = h.y * (0.15 + hc * hc) * rim * sin(3.1416 * min(1.0, k * 1.15)) * (1.0 - R * 0.3);
    if (q.y < 0.0 && -q.y < up) v = max(v, 0.85 - 0.6 * (-q.y / up) - k * 0.3);
    return v;
  }
  if (kind == 2) { // B\xD9NG S\xC1NG: v\xE0nh m\u1EA3nh v\xE0 m\u1EA3nh v\u1EE1 h\xECnh n\xEAm
    float R = 1.0 - pow(1.0 - k, 4.0), v = 0.0;
    float brk = vnoise(vec2(a * 3.0 + sd, k * 4.0)); if (abs(r - R * (0.74 + 0.1 * brk)) / gr < 3.2 * (1.0 - k) * brk + 0.2 && brk > k * 0.7) v = 0.95 - k * 0.6;
    float s = a / 6.2832 * 13.0 + sd, id = floor(s), h1 = hash21(ivec2(int(id), int(sd))), h2 = hash21(ivec2(int(id) + 77, int(sd)));
    float r0 = R * (0.25 + 0.4 * h1), r1 = r0 + (0.3 + 0.45 * h2) * (1.0 - k * k), m = (r - r0) / max(r1 - r0, 1e-3);
    if (h1 > 0.3 && m > 0.0 && m < 1.0 && abs(fract(s) - 0.5) * r * h.x * 0.48 < 2.7 * sin(3.1416 * sqrt(m)) * (1.0 - k)) v = max(v, 1.0 - m * 0.5 - k * 0.4);
    return v;
  }
  if (kind == 3) { // H\u1ED2N L\u1EECA: kh\u1ED1i nhi\u1EC5u t\u1EF1 u\u1ED1n, ch\xE1y th\u1EE7ng t\u1EEB trong ra
    vec2 w = u * 2.4 + vec2(sd, t * 0.22); float n = sfbm(w + 1.6 * vec2(sfbm(w + 3.1), sfbm(w - 7.7)));
    float g = min(1.0, 0.45 + k * 4.0), rr = r / g, body = 1.0 - rr + (n - 0.5) * 1.1, hole = smoothstep(0.12, 1.0, k) * 1.5;
    float v = min(body * 1.5, (rr + n * 0.8 - hole) * 1.7);
    return clamp(v, 0.0, 1.0) * step(rr, 1.0);
  }
  if (kind == 4) { // D\xD2NG CH\xC9M: t\u01A1 ch\u1EA3y theo g\xF3c qu\xE9t, \u0111\u1EA7u n\xF3ng \u0111u\xF4i ngu\u1ED9i. g4 = g\xF3c \u0111\u1EA7u, g\xF3c cu\u1ED1i, b\xE1n k\xEDnh
    float an = atan(q.y, q.x * v_g2.w), s = (an - v_g4.x) / (v_g4.y - v_g4.x), d = v_g4.z - length(q), tail = 0.1 + 0.9 * k * k;
    if (s < tail || s > 1.0) return 0.0;
    float m = (s - tail) / max(1.0 - tail, 0.05), wide = 1.0 - m; // wide: xa m\u0169i \u0111ao th\xEC t\u01A1 t\u1EA3n ra
    float f = sfbm(vec2(s * 7.0 - t * 0.5 + sd, d * 0.16)), dd = d + (f - 0.5) * 15.0 * wide, v = 0.0;
    float strand = abs(fract(dd / 5.5 + 0.5 * f) - 0.5) * 5.5, span = 4.0 + 11.0 * wide;
    if (dd > -span * 0.6 && dd < 7.0 + span * 0.8 && strand < 0.55 + 0.9 * m) v = (0.3 + 0.6 * m) * (1.15 - k) * step(0.34, f + 0.25 * m);
    return v;
  }
  if (kind == 5) { // C\u1ED4NG: xo\xE1y ng\u1ECDc quanh l\xF2ng t\u1ED1i, vi\u1EC1n ch\xE1y l\u1EDFm ch\u1EDFm
    float n = vnoise(vec2(a * 2.5 + sd, t * 0.25)), edge = (0.8 + 0.2 * n) * k; if (r > edge) return 0.0;
    float rr = r / max(edge, 1e-3); if (rr > 0.86) return rr > 0.93 ? 0.6 : 1.0;
    float sw = fract((a + 3.2 * log(rr + 0.08)) / 6.2832 * 3.0 - t * 0.045 + 0.25 * vnoise(u * 5.0 + 9.0));
    float v = (1.0 - abs(sw * 2.0 - 1.0)) * smoothstep(0.12, 0.8, rr) * 0.95;
    return v < 0.24 ? -1.0 : v;
  }
  if (kind == 6) { // C\u1ED8T S\xC1NG: l\xF5i th\u1EB3ng v\xE0 hai d\u1EA3i xo\u1EAFn b\u1ED1c l\xEAn. \u0110\xE1y \u1EDF m\xE9p d\u01B0\u1EDBi
    float y = (h.y - q.y) / (2.0 * h.y), w = h.x * sin(3.1416 * sqrt(k)), rise = min(1.0, k * 3.5), v = 0.0; if (y > rise) return 0.0;
    float n = vnoise(vec2(q.x * 0.6 + sd, q.y * 0.045 + t * 0.35));
    if (abs(q.x) < w * 0.32 * (1.0 - 0.5 * y) * (0.55 + 0.7 * n)) v = 1.0 - y * 0.55;
    for (int i = 0; i < 2; i++) { float ph = q.y * 0.085 + t * 0.42 + 3.1416 * float(i); if (abs(q.x - sin(ph) * w * 0.8) < 1.0 + 1.6 * abs(cos(ph)) && !(cos(ph) < 0.0 && v > 0.0)) v = max(v, 0.75 - 0.35 * y); }
    return v * step(vnoise(q * 0.35 + sd + vec2(0.0, t * 0.5)), 1.35 - y * 0.6 - k * 0.5);
  }
  if (kind == 8) { // H\u1ED2N QU\xC1I NH\u1ECE: \u0111\u1EA7u c\xF3 m\u1EAFt mi\u1EC7ng, \u0111u\xF4i kh\xF3i; bay v\u01B0\u1EE3t l\xEAn tr\xEAn v\u1EC7t ch\xE9m r\u1ED3i tan. C\xF3 m\u1EB7t v\xE0 nh\u1EA1t m\xE0u n\xEAn kh\xF4ng l\u1EABn v\u1EDBi m\xE1u, v\u1EDBi l\u1EEDa
    vec2 p = q - vec2(sin(k * 7.0 + sd) * 3.0, mix(h.y - 22.0, 12.0 - h.y, 1.0 - (1.0 - k) * (1.0 - k)));
    float R = 7.0, tl = p.y / mix(16.0, 38.0, min(1.0, k * 2.5)); if (tl > 1.0 || p.y < -R) return 0.0;
    if (tl > 0.0) p.x -= sin(p.y * 0.22 - t * 0.5 + sd) * 5.0 * tl;
    float d = abs(p.x) / (p.y < 0.0 ? sqrt(R * R - p.y * p.y) : R * pow(1.0 - tl, 0.7));
    if (d > 1.0 || vnoise(q * 0.3 + vec2(sd, t * 0.4)) < k * 2.0 - 1.1) return 0.0;
    if (length(vec2(abs(p.x) - 2.9, p.y + 0.5) / vec2(1.5, 2.2)) < 1.0 || length((p - vec2(0.0, 4.3)) / vec2(1.3, 1.8)) < 1.0) return -1.0;
    return 0.95 - 0.5 * d * d - 0.5 * max(tl, 0.0) - 0.012 * (p.x + p.y);
  }
  // L\xC0N H\u1ED2N: ba s\u1EE3i kh\xF3i u\u1ED1n, b\u1ED1c l\xEAn r\u1ED3i \u0111\u1EE9t t\u1EEB d\u01B0\u1EDBi. Kh\xF4ng t\xF4 k\xEDn: kh\u1ED1i \u0111\u1EB7c c\u1EA1nh qu\xE1i c\xF2n s\u1ED1ng tr\xF4ng nh\u01B0 m\xE1u, nh\u01B0 l\u1EEDa
  float y = (h.y - q.y) / (2.0 * h.y), low = max(0.0, k - 0.24), top = min(1.0, 0.4 + k * 1.6), v = 0.0; if (y < low) return 0.0;
  float thick = max(0.6, min(h.x * 0.18, 5.0) * (1.0 - 0.6 * y) * (1.0 - 0.5 * k) * smoothstep(0.0, 0.15, y - low));
  for (int i = 0; i < 3; i++) {
    float f = float(i), e = top - 0.17 * f, c = sin(y * 6.5 - t * 0.35 + sd + f * 2.1) * (0.12 + 0.4 * y) + (f - 1.0) * 0.4 * (1.0 - y), d = abs(q.x - c * h.x) / thick;
    if (y < e && d < 1.0) v = max(v, 1.05 - 0.4 * d - 0.45 * y / e - 0.35 * k);
  }
  return v * step(k * 1.1 - 0.35, vnoise(q * 0.3 + vec2(sd, t * 0.4)));
}
vec3 hexc(float f) { int c = int(f + 0.5); return vec3(float((c >> 16) & 255), float((c >> 8) & 255), float(c & 255)) / 255.0; }
`;var Hu=0,s0=1,Cl=2,Ol=3,Un=4,Wu=5,$u=6,Vu=7,Pl=9,Ku=8,Yu=10,Zu=11,Qu=12,Ju=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec4 a_g0;
layout(location = 1) in vec4 a_g1;       // x: line radius, y: gain
layout(location = 2) in vec4 a_color;    // sRGB rgb + alpha
layout(location = 3) in uvec4 a_flags;   // type, blend (0 alpha, 1 add), lit (bit 0) + on material (bit 1), z byte (0 = no depth test)
layout(location = 4) in vec4 a_g2;
layout(location = 5) in vec4 a_g3;
layout(location = 6) in vec4 a_g4;
layout(location = 7) in vec4 a_g5;
uniform vec2 u_origin;
uniform vec2 u_bufSize;
flat out vec4 v_g0;
flat out vec4 v_g1;
flat out vec4 v_g2;
flat out vec4 v_g3;
flat out vec4 v_g4;
flat out vec4 v_g5;
flat out vec4 v_color;
flat out ivec4 v_flags;
void main() {
  int type = int(a_flags.x);
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 s = c * 2.0 - 1.0;
  vec4 g0 = a_g0;
  vec2 pos;
  if (type == 1 || type == 10 || type == 11 || type == 12) {
    g0 -= u_origin.xyxy;
    pos = mix(g0.xy - 0.5, g0.zw + 0.5, c);
  } else if (type == 2) {
    g0 -= u_origin.xyxy;
    vec2 d = g0.zw - g0.xy;
    float len = length(d);
    vec2 t = len > 1e-5 ? d / len : vec2(1.0, 0.0);
    vec2 n = vec2(-t.y, t.x);
    float r = max(a_g1.x, 0.5) + 1.5;
    pos = mix(g0.xy - t * r, g0.zw + t * r, c.x) + n * (r * s.y);
  } else if (type == 4) {
    g0 -= u_origin.xyxy;
    vec2 cc = a_g1.zw - u_origin;
    pos = gl_VertexID == 0 ? g0.xy : gl_VertexID == 1 ? g0.zw : cc;
  } else if (type == 5) {
    g0.xy -= u_origin;
    pos = g0.xy + (g0.z * vec2(1.0, max(a_g1.z, 1e-3)) + 1.0) * s;
  } else if (type == 6 || type == 7 || type == 13) {
    g0.xy -= u_origin;
    pos = g0.xy + (g0.zw + 1.0) * s;
  } else if (type == 9) {
    g0 -= u_origin.xyxy;
    float R = max(a_g4.x, a_g4.y) + abs(a_g4.z) + 1.0;
    pos = mix(min(g0.xy, g0.zw) - R, max(g0.xy, g0.zw) + R, c);
  } else if (type == 8) {
    g0.xy -= u_origin;
    float hw = g0.w + a_g2.y * 1.3 + 1.0;
    int sd = int(a_g1.x + 0.5);                          // the way it runs: 0 down, 1 right, 2 up, 3 left
    if (sd == 1) pos = vec2(mix(g0.x - 1.0, g0.x + g0.z + 1.0, c.x), g0.y + hw * s.y);
    else if (sd == 2) pos = vec2(g0.x + hw * s.x, mix(g0.y - g0.z - 1.0, g0.y + 1.0, c.y));
    else if (sd == 3) pos = vec2(mix(g0.x - g0.z - 1.0, g0.x + 1.0, c.x), g0.y + hw * s.y);
    else pos = vec2(g0.x + hw * s.x, mix(g0.y - 1.0, g0.y + g0.z + 1.0, c.y));
  } else {
    g0.xy -= u_origin;
    pos = g0.xy + (g0.z + 1.0) * s;
  }
  v_g0 = g0;
  v_g1 = a_g1;
  v_g2 = a_g2;
  v_g3 = a_g3;
  v_g4 = a_g4;
  v_g5 = a_g5;
  v_color = a_color;
  v_flags = ivec4(a_flags);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,eh=`${Ra}
${Go}
${$s}
${Jo}
${Ws}
flat in vec4 v_g0;
flat in vec4 v_g1;
flat in vec4 v_g2;
flat in vec4 v_g3;
flat in vec4 v_g4;
flat in vec4 v_g5;
flat in vec4 v_color;
flat in ivec4 v_flags;
uniform sampler2D u_aux;
uniform sampler2D u_mat;      // gMat: r = material id
uniform sampler2D u_matTab;   // the material table (a = reflect)
uniform sampler2D u_sun;
uniform sampler2D u_giTex;
uniform vec2 u_invBuf;
uniform vec3 u_ambient;
uniform vec3 u_sunColor;
uniform vec4 u_gi;          // x = GI intensity
uniform float u_giRange;    // > 0: u_giTex is RGBA8 sqrt-encoded (rgb\xB7rgb\xB7range)
uniform sampler2D u_darkMap; // the composite's darkness map (world space; see composite.glsl.js DARKNESS)
uniform vec4 u_darkRect;    // xy = world px of the map's top-left, zw = 1 / map size in px
uniform vec4 u_dark;        // x = env.dark, y = darkAmbient, w = 1 when a map is on
uniform vec2 u_origin;      // world px of buffer px (0, 0) (shared with the vertex shader)
uniform vec2 u_camF;        // the frame's float camera (layer anchoring: floor(camF \xB7 parallax), as the G-buffer does)
uniform sampler2D u_scene;  // the frame before this pass (blend 'mix', shimmer); a 1\xD71 stand-in when nothing reads it
out vec4 o;

// linear rgb \u2194 Oklab (blend 'mix'). The matrices are Bj\xF6rn Ottosson's Oklab (published as public domain / MIT).
vec3 toOklab(vec3 c) {
  c = max(c, vec3(0.0));
  float l = 0.4122214708 * c.r + 0.5363325363 * c.g + 0.0514459929 * c.b;
  float m = 0.2119034982 * c.r + 0.6806995451 * c.g + 0.1073969566 * c.b;
  float s = 0.0883024619 * c.r + 0.2817188376 * c.g + 0.6299787005 * c.b;
  l = pow(l, 1.0 / 3.0); m = pow(m, 1.0 / 3.0); s = pow(s, 1.0 / 3.0);
  return vec3(0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
              1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
              0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s);
}
vec3 fromOklab(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  return max(vec3(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
                  -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
                  -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s), vec3(0.0));
}
${ju}
// caustic: F2 \u2212 F1 and F3 \u2212 F1 of a cellular field whose feature points circle (radius 0.3 cell) with phase; causticAt
// samples it at layer px lp (warped by a coarse noise so the net is organic)
vec2 causticF(vec2 u, float phase, int seed) {
  vec2 i = floor(u);
  float f1 = 9.0, f2 = 9.0, f3 = 9.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 c = ivec2(i) + ivec2(x, y);
    float h1 = hash21(c + ivec2(seed * 31, 0)), h2 = hash21(c + ivec2(0, seed * 31 + 7919));
    float ang = 6.2831853 * (phase + h1);
    vec2 q = vec2(c) + 0.5 + 0.22 * vec2(h1 - 0.5, h2 - 0.5) + 0.3 * vec2(cos(ang), sin(ang + 6.2831853 * h2));
    float d = length(q - u);
    if (d < f1) { f3 = f2; f2 = f1; f1 = d; } else if (d < f2) { f3 = f2; f2 = d; } else if (d < f3) f3 = d;
  }
  return vec2(f2 - f1, f3 - f1);
}

// value noise whose lattice repeats every w cells in x and y (w = 0: no repeat) \u2014 a drift of w cells is seamless
float vnoiseW(vec2 p, float w) {
  vec2 i = floor(p), f = p - i, j = i + 1.0;
  f = f * f * (3.0 - 2.0 * f);
  if (w > 0.5) { i -= w * floor(i / w); j -= w * floor(j / w); }   // float mod: defined for negative cells too
  ivec2 i0 = ivec2(i), i1 = ivec2(j);
  float a = hash21(i0), b = hash21(ivec2(i1.x, i0.y)), c = hash21(ivec2(i0.x, i1.y)), d = hash21(i1);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 causticAt(vec2 lp, vec2 cell, float phase, int seed) {
  vec2 u = lp / cell;
  u += (vec2(vnoiseW(lp / (cell * 2.7), 0.0), vnoiseW(lp / (cell * 2.7) + 19.7, 0.0)) - 0.5) * 0.7;
  return causticF(u, phase, seed);
}
// world px of buffer px \u2192 the px of a layer with parallax par (the layer's own position: rigid under camera moves)
vec2 layerPx(vec2 p, float par) {
  vec2 w = u_origin + floor(p);
  return w - (u_origin + 1.0) + floor(u_camF * par);
}
// veil shape: 1 inside \u2026 0 outside, edge (share of the radius) wide; fade = thinning along a plume (0 elsewhere)
float veilShape(vec2 p, out float along) {
  along = 0.0;
  float e;
  if (v_flags.x == 9) {
    vec2 a = v_g0.xy, ax = v_g0.zw - a;
    float l2 = max(dot(ax, ax), 1e-4), len = sqrt(l2);
    vec2 q = p - a, nrm = vec2(-ax.y, ax.x) / len;
    float s = dot(q, ax) / l2, sc = clamp(s, 0.0, 1.0);
    float r = max(mix(v_g4.x, v_g4.y, sc), 0.5);
    float dp = abs(dot(q, nrm) - v_g4.z * sc * sc) / r;
    float da = s < 0.0 ? -s * len / max(v_g4.x, 0.5) : s > 1.0 ? (s - 1.0) * len / max(v_g4.y, 0.5) : 0.0;
    e = (1.0 - length(vec2(dp, da))) / max(v_g3.x, 1e-3);
    along = sc * v_g4.w;
  } else {
    if (v_flags.x == 7) {
      // box: a rim of the same thickness on every side (edge \xD7 the smaller half size), so a long bank fades only at
      // its ends, not across its whole length
      vec2 d = v_g0.zw - abs(p - v_g0.xy);
      e = min(d.x, d.y) / max(v_g3.x * min(v_g0.z, v_g0.w), 1e-3);
    } else {
      vec2 q = (p - v_g0.xy) / max(v_g0.zw, vec2(1e-3));
      e = (1.0 - length(q)) / max(v_g3.x, 1e-3);
    }
  }
  return clamp(e, 0.0, 1.0);
}
// veil density at buffer px p / layer px lp \u2014 0..1
float veilDensity(vec2 p, vec2 lp) {
  float along;
  float sh = veilShape(p, along);
  if (sh <= 0.0) return 0.0;
  vec2 u = lp + v_g1.zw;
  float w = floor(v_g2.z / 16.0);
  if (v_g5.w != 0.0) { float cs = cos(v_g5.w), sn = sin(v_g5.w); u = vec2(cs * u.x - sn * u.y, sn * u.x + cs * u.y); w = 0.0; }
  u /= max(v_g2.xy, vec2(1.0));
  float n = vnoiseW(u, w) * 0.55 + vnoiseW(u * 2.0 + 17.3, w * 2.0) * 0.3 + vnoiseW(u * 4.0 + 41.7, w * 4.0) * 0.15;
  n = smoothstep(0.22, 0.78, n);                     // full contrast: the noise really carves
  float g = v_g2.w;
  // grain 0: the shape alone; 1: noise carves holes in the body and breaks the rim
  float dn = clamp(sh * (1.0 + 0.5 * g) - g * (1.0 - n) * 0.9 - along, 0.0, 1.0);
  // core: a solid body inside the rim (full where sh = 1); its border (sh \u2248 0.4\u20130.85) wobbles with the noise, never a
  // ruled inset line
  if (v_g5.y > 0.0) dn = max(dn, v_g5.y * clamp((sh - 0.62 + 0.45 * (n - 0.5)) / 0.12, 0.0, 1.0) * (1.0 - along));
  return dn;
}

void main() {
  vec2 p = gl_FragCoord.xy;
  int type = v_flags.x;
  float a = v_color.a;
  float shadeMul = 1.0;
  if (type == 10) {
    // SHIMMER: whole-px sideways shift of the frame, rows anchored to the layer
    if (p.x < v_g0.x || p.y < v_g0.y || p.x >= v_g0.z || p.y >= v_g0.w) discard;
    vec2 lp = layerPx(p, v_g2.w);
    float rowH = max(v_g2.x, 1.0);
    int row = int(floor(lp.y / rowH)), sd = int(v_g1.w);
    float h0 = hash21(ivec2(row, sd + 3));
    float seg = v_g2.y > 0.5 ? floor((lp.x + h0 * v_g2.y) / v_g2.y) : 0.0;
    float h1 = hash21(ivec2(row, int(seg) * 13 + sd)), h2 = hash21(ivec2(int(seg) * 7 + sd, row + 911));
    float w = 0.65 * sin(6.2831853 * (v_g1.z + h1)) + 0.35 * sin(6.2831853 * (2.0 * v_g1.z + h2));
    vec2 hs = (v_g0.zw - v_g0.xy) * 0.5;
    vec2 dd = hs - abs(p - (v_g0.xy + hs));
    float rim = clamp(min(dd.x, dd.y) / max(v_g2.z * min(hs.x, hs.y), 1e-3), 0.0, 1.0);
    float dx = floor(v_g1.x * rim * w + 0.5);
    if (abs(dx) < 0.5) discard;
    ivec2 px = ivec2(p), src = px + ivec2(int(dx), 0);
    ivec2 bs = textureSize(u_scene, 0);
    if (src.x < 0 || src.x >= bs.x) discard;
    if (v_flags.w > 0) {
      float zb = floor(texelFetch(u_aux, px, 0).r * 255.0 + 0.5), zs = floor(texelFetch(u_aux, src, 0).r * 255.0 + 0.5);
      if ((zb > 0.5 && zb < float(v_flags.w) - 0.5) || (zs > 0.5 && zs < float(v_flags.w) - 0.5)) discard;
    }
    o = vec4(texelFetch(u_scene, src, 0).rgb, 1.0);
    return;
  }
  vec3 mirrorC = vec3(1.0), tone = v_color.rgb;
  if (type == 13) {
    vec2 sq = floor(p) + 0.5 - floor(v_g0.xy); // c\u1EA3 hi\u1EC7u \u1EE9ng d\xEDnh v\xE0o l\u01B0\u1EDBi \u0111i\u1EC3m \u1EA3nh
    if (any(greaterThan(abs(sq), v_g0.zw))) discard;
    float v = study(sq, v_g0.zw) + (bayer4(ivec2(sq + 512.0)) - 0.5) * 0.12;
    if (v < -0.5) tone = vec3(0.03, 0.02, 0.05); else if (v < 0.2) discard; else tone = v < 0.45 ? hexc(v_g3.x) : v < 0.82 ? v_color.rgb : hexc(v_g3.y);
  }
  if (type == 12) {
    // MIRROR: the frame above the waterline, flipped into the band below it, broken into rows
    if (p.x < v_g0.x || p.y < v_g0.y || p.x >= v_g0.z || p.y >= v_g0.w) discard;
    // q = (along the line, across it): the line runs along x (axis y) or along y (axis x)
    bool ax = v_g3.z > 0.5;
    vec2 q = ax ? p.yx : p.xy;
    vec2 lo = ax ? v_g0.yx : v_g0.xy, hi2 = ax ? v_g0.wz : v_g0.zw;
    float wl = floor(v_g1.x + 0.5) - (ax ? u_origin.x : u_origin.y);   // the mirror line in buffer rows (columns)
    // the rect lies past the line (below a floor line, right of a pane's edge) or wholly before it: it shows the other
    // side. A rect that STRADDLES the line counts as past it (its rows before the line draw nothing)
    bool past = hi2.y > wl;
    float d = past ? floor(q.y) - wl : wl - 1.0 - floor(q.y);
    if (d < 0.0) discard;
    float rowH = max(v_g2.x, 1.0), row = floor(d / rowH);
    float t = clamp(d / max(v_g4.z > 0.5 ? v_g4.z : past ? hi2.y - max(lo.y, wl) : min(hi2.y, wl) - lo.y, 1.0), 0.0, 1.0);
    ivec2 key = ivec2(int(row) + int(floor(v_g1.z)) * 7919, int(v_g1.w) + 5003);
    float h1 = hash21(key), h2 = hash21(key + ivec2(0, 9187));
    if (h1 < v_g2.z * t) discard;                                      // dropped rows show the surface as it is
    float dx = floor((h2 * 2.0 - 1.0) * v_g2.y * (0.3 + 0.7 * t) + 0.5) + v_g3.w;
    float al = floor(q.x) + dx;
    if (v_g4.y > 1.5) { float sm = max(floor(v_g4.y * t + 0.5), 1.0); al = floor(al / sm) * sm + floor(sm * 0.5); }
    float off = floor(d * max(v_g2.w, 0.05));
    float ac = past ? wl - 1.0 - off : wl + off;
    ivec2 src = ax ? ivec2(int(ac), int(al)) : ivec2(int(al), int(ac));
    a *= 1.0 - clamp(v_g4.x, 0.0, 1.0) * t;
    ivec2 bs = textureSize(u_scene, 0);
    if (src.x < 0 || src.y < 0 || src.x >= bs.x || src.y >= bs.y) discard;
    float zs = floor(texelFetch(u_aux, src, 0).r * 255.0 + 0.5);
    if (zs < 0.5) discard;                                             // nothing there to reflect
    if (v_g3.x > 0.5 || v_g3.y > 0.5) { if (zs < v_g3.x - 0.5 || zs > v_g3.y + 0.5) discard; }
    mirrorC = texelFetch(u_scene, src, 0).rgb;
  } else if (type == 0) {
    float d = length(p - v_g0.xy) / max(v_g0.z, 1e-3);
    if (d >= 1.0) discard;
    a *= pow(1.0 - d, v_g0.w);
  } else if (type == 1) {
    if (p.x < v_g0.x || p.y < v_g0.y || p.x >= v_g0.z || p.y >= v_g0.w) discard;
  } else if (type == 2) {
    if (v_g1.x <= 0.0) {
      if (!thinLine(p, v_g0.xy, v_g0.zw, false)) discard;
    } else {
      vec2 pb = p + vec2(1.0 / 256.0, 1.0 / 512.0);
      vec2 ab = v_g0.zw - v_g0.xy, q = pb - v_g0.xy;
      float h = clamp(dot(q, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
      vec2 e = q - ab * h;
      if (dot(e, e) > v_g1.x * v_g1.x) discard;
    }
  } else if (type == 5) {
    vec2 q = p - v_g0.xy;
    q.y /= max(v_g1.z, 1e-3);
    float d2 = dot(q, q), ri = max(v_g0.z - v_g0.w, 0.0);
    if (d2 > v_g0.z * v_g0.z || (ri > 0.0 && d2 <= ri * ri)) discard;
  } else if (type == 3) {
    vec2 q = p - v_g0.xy;
    if (dot(q, q) > v_g0.z * v_g0.z) discard;
  } else if (type == 6 || type == 7 || type == 9) {
    vec2 lp = layerPx(p, v_g3.y);
    float levels = max(mod(v_g2.z, 16.0), 1.0);
    float dn = veilDensity(p, lp);
    float th = bayer4(ivec2(lp)) - 0.5;
    float lv = clamp(floor(dn * levels + 0.5 + th * v_g3.w), 0.0, levels);
    if (lv < 0.5) discard;
    a *= lv / levels;
    if (v_g3.z != 0.0) {
      // lit side: the density falls toward the light \u2192 this px is on the edge that faces it
      vec2 L = vec2(cos(v_g1.x), sin(v_g1.x)) * max(2.0, min(v_g2.x, v_g2.y) * 0.35);
      float g = dn - veilDensity(p + L, lp + L);
      float side = clamp(floor(g * 4.0 + 0.5 + th * 0.6), -1.0, 1.0);
      shadeMul = 1.0 + v_g3.z * side;
    }
  } else if (type == 8) {
    float rowH = max(v_g2.w, 1.0);
    int sd = int(v_g1.x + 0.5);                          // 0 down, 1 right, 2 up, 3 left
    bool sideways = sd == 1 || sd == 3;
    float y = sd == 0 ? p.y - v_g0.y : sd == 2 ? v_g0.y - p.y : sd == 1 ? p.x - v_g0.x : v_g0.x - p.x;
    if (y < 0.0 || y >= v_g0.z) discard;
    float row = floor(y / rowH), t = (row * rowH) / max(v_g0.z, 1.0);   // 0 at the root \u2026 1 at the tip
    ivec2 key = ivec2(int(row) + int(v_g1.w) * 7919, int(v_g1.z));
    float h1 = hash21(key), h2 = hash21(key + ivec2(0, 9187));
    if (h1 < v_g2.x * t) discard;                                     // breaks: more of them toward the tip
    float hw = max(0.5, v_g0.w * (1.0 - v_g2.z * t) * (0.6 + 0.8 * h2));
    float cx = (sideways ? v_g0.y : v_g0.x) + (h2 - 0.5) * 2.0 * v_g2.y * (0.3 + t);
    if (abs(floor(sideways ? p.y : p.x) + 0.5 - cx) > hw) discard;
    a *= 1.0 - 0.6 * t;
  } else if (type == 11) {
    // CAUSTIC: net lines + knots, broken by grain, thinned (dithered) by the rim and the top \u2192 bottom fade
    if (p.x < v_g0.x || p.y < v_g0.y || p.x >= v_g0.z || p.y >= v_g0.w) discard;
    vec2 lp = layerPx(p, v_g3.z), cell = max(v_g2.xy, vec2(2.0));
    int sd = int(v_g1.w);
    // the field at this px and one px right / down: distance to a border in PX = value / gradient (any cell aspect)
    vec2 F = causticAt(lp, cell, v_g1.z, sd);
    vec2 Fx = causticAt(lp + vec2(1.0, 0.0), cell, v_g1.z, sd) - F, Fy = causticAt(lp + vec2(0.0, 1.0), cell, v_g1.z, sd) - F;
    float dl = F.x / max(length(vec2(Fx.x, Fy.x)), 1e-4), dk = F.y / max(length(vec2(Fx.y, Fy.y)), 1e-4);
    float wl = v_g1.x * 0.5;
    bool knot = dk < wl * 2.2;
    if (dl >= wl && !knot) discard;
    if (!knot && vnoiseW(lp / (cell * 1.3) + vec2(float(sd) * 3.1, 5.0), 0.0) < v_g2.z) discard;
    vec2 hs = (v_g0.zw - v_g0.xy) * 0.5;
    vec2 dd = hs - abs(p - (v_g0.xy + hs));
    float rim = clamp(min(dd.x, dd.y) / max(v_g2.w * min(hs.x, hs.y), 1e-3), 0.0, 1.0);
    float ty = clamp((p.y - v_g0.y) / max(v_g0.w - v_g0.y, 1.0), 0.0, 1.0);
    float keep = rim * mix(v_g3.x, v_g3.y, ty);
    if (keep < 0.999 && keep <= vnoiseW(lp / (cell * 0.6) + 31.7, 0.0)) discard;   // whole stretches drop out
    a *= knot ? 1.0 : 0.55;
  }
  ivec2 px = ivec2(p);
  if (v_flags.w > 0 || v_g5.x > 0.5) {
    float zb = floor(texelFetch(u_aux, px, 0).r * 255.0 + 0.5);
    // hidden behind anything nearer in the G-buffer
    if (v_flags.w > 0 && zb > 0.5 && zb < float(v_flags.w) - 0.5) discard;
    // receiver band: only on px of that depth band (empty px never match)
    if (v_g5.x > 0.5) {
      float zn = floor(v_g5.x / 256.0), zf = v_g5.x - zn * 256.0;
      if (zb < 0.5 || zb < zn - 0.5 || zb > zf + 0.5) discard;
    }
  }
  if ((v_flags.z & 2) != 0) {
    // on material: only where the px's material reflects, by its reflect share
    int mid = int(texelFetch(u_mat, px, 0).r * 255.0 + 0.5);
    float rf = mid > 0 ? texelFetch(u_matTab, ivec2(mid, 0), 0).a : 0.0;
    if (rf <= 0.0) discard;
    a *= rf;
  }
  vec3 c = srgbToLinear(tone) * v_g1.y * shadeMul * mirrorC;
  if ((v_flags.z & 1) != 0) {
    vec2 uv = p * u_invBuf;
    vec3 gi = textureLod(u_giTex, uv, 0.0).rgb;
    if (u_giRange > 0.0) gi = gi * gi * u_giRange;
    // the darkness of the PLACE dims the fill (darkAmbient share) and the key, as on the play plane
    float dk = u_dark.w > 0.5 ? u_dark.x * textureLod(u_darkMap, (u_origin + p - u_darkRect.xy) * u_darkRect.zw, 0.0).r : 0.0;
    c *= u_ambient * (1.0 - u_dark.y * dk) + u_sunColor * textureLod(u_sun, uv, 0.0).r * (1.0 - dk) + gi * u_gi.x;
  }
  if (v_flags.y == 2) {
    // 'mix': the hue-safe air mix over the frame copy (paint/air.js mixAir: the same numbers)
    vec3 B = toOklab(texelFetch(u_scene, px, 0).rgb), V = toOklab(c);
    float t = clamp(a, 0.0, 1.0), cb = length(B.yz), cv = length(V.yz);
    float cosd = cb > 0.02 && cv > 0.02 ? dot(B.yz, V.yz) / (cb * cv) : 1.0;
    float k = clamp(0.5 - cosd, 0.0, 1.0);
    vec2 ab = mix(mix(B.yz, V.yz, t), V.yz * (0.35 + 0.65 * t), k);
    o = vec4(fromOklab(vec3(mix(B.x, V.x, t), ab)), 1.0);
    return;
  }
  o = vec4(c * a, v_flags.y != 0 ? 0.0 : a * (1.0 - v_g5.z));
}
`;var Im=6,qn=26;var Ho=qn*4,th=(e,t)=>{let a=t<=0?0:t>=1?255:t*255+.5|0;return(e>>16&255|e&65280|(e&255)<<16|a<<24)>>>0},l0=class{constructor(t=2048){this._cap=t,this._buf=new ArrayBuffer(t*Ho),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this.skipAir=!1,this._vs=new Float32Array(13),this._ss=new Float32Array(5),this._hs=new Float32Array(5),this._cs=new Float32Array(10),this._ms=new Float32Array(12),this._readsScene=!1,this._sceneCopy=null,this._dummy=null,this._resetVeil(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._bufW=0,this._bufH=0}resetStyle(){return this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this._resetVeil(),this}_resetVeil(){let t=this._vs;t[0]=24,t[1]=24,t[2]=3,t[3]=.6,t[4]=.5,t[5]=1,t[6]=0,t[7]=.25,t[8]=Math.atan2(-1,-1),t[9]=0,t[10]=0,t[11]=0,t[12]=0;let a=this._ss;a[0]=.6,a[1]=1,a[2]=.6,a[3]=1,a[4]=0;let o=this._hs;o[0]=1,o[1]=32,o[2]=.3,o[3]=1,o[4]=0;let r=this._cs;r[0]=22,r[1]=22,r[2]=1,r[3]=.3,r[4]=.25,r[5]=1,r[6]=1,r[7]=1,r[8]=0,r[9]=0;let i=this._ms;i[0]=1,i[1]=1,i[2]=.35,i[3]=1,i[4]=0,i[5]=0,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=0,i[11]=0}mirrorStyle(t){let a=this._ms;if(t.row!==void 0&&(a[0]=Math.max(1,Math.round(t.row))),t.jitter!==void 0&&(a[1]=Math.max(0,t.jitter)),t.gap!==void 0&&(a[2]=Math.max(0,Math.min(1,t.gap))),t.stretch!==void 0&&(a[3]=Math.max(.05,t.stretch)),t.src!==void 0){let o=t.src;o&&o.length>=2?(a[4]=Math.max(1,co(Math.min(o[0],o[1]))),a[5]=Math.max(1,co(Math.max(o[0],o[1])))):(a[4]=0,a[5]=0)}return t.seed!==void 0&&(a[6]=t.seed|0),t.axis!==void 0&&(a[7]=t.axis==="x"?1:0),t.dx!==void 0&&(a[8]=Math.round(t.dx)),t.fade!==void 0&&(a[9]=Math.max(0,Math.min(1,t.fade))),t.smear!==void 0&&(a[10]=Math.max(0,Math.round(t.smear))),t.depth!==void 0&&(a[11]=Math.max(0,t.depth)),this}mirror(t,a,o,r,i,n=16777215,l=1,f=0){if(!(o>0)||!(r>0)||!(l>0))return this;let s=this._ms,c=this._put(Qu,t,a,t+o,a+r,i,n,l,Math.floor(f),s[6]);if(c<0)return this;let u=this._f;return u[c+10]=s[0],u[c+11]=s[1],u[c+12]=s[2],u[c+13]=s[3],u[c+14]=s[4],u[c+15]=s[5],u[c+16]=s[7],u[c+17]=s[8],u[c+18]=s[9],u[c+19]=s[10],u[c+20]=s[11],this._readsScene=!0,this}shimmerStyle(t){let a=this._hs;return t.row!==void 0&&(a[0]=Math.max(1,Math.round(t.row))),t.cell!==void 0&&(a[1]=Math.max(0,t.cell)),t.edge!==void 0&&(a[2]=Math.max(0,t.edge)),t.parallax!==void 0&&(a[3]=t.parallax),t.seed!==void 0&&(a[4]=t.seed|0),this}causticStyle(t){let a=this._cs;return t.cell!==void 0&&(typeof t.cell=="number"?(a[0]=t.cell,a[1]=t.cell):(a[0]=t.cell[0],a[1]=t.cell[1])),t.width!==void 0&&(a[2]=Math.max(.5,t.width)),t.grain!==void 0&&(a[3]=t.grain),t.edge!==void 0&&(a[4]=t.edge),t.fade!==void 0&&(a[5]=t.fade[0],a[6]=t.fade[1]),t.parallax!==void 0&&(a[7]=t.parallax),t.seed!==void 0&&(a[8]=t.seed|0),this}shimmer(t,a,o,r,i=1,n=0){if(!(o>0)||!(r>0)||!(i>=.5)||this.skipAir)return this;let l=this._put(Yu,t,a,t+o,a+r,i,0,1,n,this._hs[4]);if(l<0)return this;let f=this._f,s=this._hs;return f[l+10]=s[0],f[l+11]=s[1],f[l+12]=s[2],f[l+13]=s[3],this._readsScene=!0,this}caustic(t,a,o,r,i,n=1,l=0){if(!(o>0)||!(r>0)||!(n>0))return this;let f=this._cs,s=this._put(Zu,t,a,t+o,a+r,f[2],i,n,l,f[8]);if(s<0)return this;let c=this._f;return c[s+10]=f[0],c[s+11]=f[1],c[s+12]=f[3],c[s+13]=f[4],c[s+14]=f[5],c[s+15]=f[6],c[s+16]=f[7],this}veilStyle(t){let a=this._vs;return t.cell!==void 0&&(typeof t.cell=="number"?(a[0]=t.cell,a[1]=t.cell):(a[0]=t.cell[0],a[1]=t.cell[1])),t.levels!==void 0&&(a[2]=Math.max(1,Math.min(15,Math.round(t.levels)))),t.grain!==void 0&&(a[3]=t.grain),t.edge!==void 0&&(a[4]=t.edge),t.parallax!==void 0&&(a[5]=t.parallax),t.shade!==void 0&&(a[6]=t.shade),t.dither!==void 0&&(a[7]=t.dither),t.light!==void 0&&(a[8]=Math.atan2(t.light[1],t.light[0])),t.wrap!==void 0&&(a[9]=Math.max(0,Math.round(t.wrap))),t.seed!==void 0&&(a[10]=t.seed|0),t.core!==void 0&&(a[11]=Math.max(0,Math.min(1,t.core))),t.turn!==void 0&&(a[12]=t.turn==="axis"?NaN:+t.turn||0),this}streakStyle(t){let a=this._ss;return t.gap!==void 0&&(a[0]=t.gap),t.jitter!==void 0&&(a[1]=t.jitter),t.taper!==void 0&&(a[2]=t.taper),t.row!==void 0&&(a[3]=Math.max(1,Math.round(t.row))),t.dir!==void 0&&(a[4]=t.dir==="right"?1:t.dir==="up"?2:t.dir==="left"?3:0),this}style(t){if(t.air!==void 0&&(this._air=!!t.air),t.on!==void 0){let o=t.on;this._on=o&&o.length>=2?Math.max(1,co(Math.min(o[0],o[1])))*256+Math.max(1,co(Math.max(o[0],o[1]))):0}t.absorb!==void 0&&(this._clear=1-Math.max(0,Math.min(1,t.absorb)));let a=this._flags;return t.blend!==void 0&&(a=a&-65281|(t.blend==="add"?256:t.blend==="mix"?512:0)),t.lit!==void 0&&(a=a&-65537|(t.lit?65536:0)),t.onMat!==void 0&&(a=a&-131073|(t.onMat?131072:0)),t.z!==void 0&&(a=a&16777215|(t.z>0?co(t.z):0)<<24),t.gain!==void 0&&(this._gain=t.gain),this._flags=a>>>0,this}clear(){return this.count=0,this._readsScene=!1,this}_next(){if(this.count===this._cap){let t=this._cap*2,a=new ArrayBuffer(t*Ho);new Uint32Array(a).set(this._u),this._buf=a,this._f=new Float32Array(a),this._u=new Uint32Array(a),this._cap=t}return this.count++*qn}_put(t,a,o,r,i,n,l,f,s=0,c=0){if(this._air&&this.skipAir)return-1;let u=this._next(),h=this._f,d=this._u;h[u]=a,h[u+1]=o,h[u+2]=r,h[u+3]=i,h[u+4]=n,h[u+5]=this._gain,h[u+6]=s,h[u+7]=c,d[u+8]=th(l,f),d[u+9]=(this._flags|t)>>>0;for(let p=10;p<qn;p++)h[u+p]=0;return h[u+22]=this._on,h[u+24]=this._clear,(this._flags&65280)===512&&(this._readsScene=!0),u}veil(t,a,o,r,i,n=1,l=0,f=0){return this._veil($u,t,a,o,r,i,n,l,f)}veilRect(t,a,o,r,i,n=1,l=0,f=0){return this._veil(Vu,t+o/2,a+r/2,o/2,r/2,i,n,l,f)}plume(t,a,o,r,i,n,l,f=1,s=0,c=0,u=0,h=0){if(!(f>0)||!(i>0||n>0))return this;let d=this._veilRec(Pl,t,a,o,r,l,f,u,h);if(d>=0){let p=this._f;p[d+18]=i,p[d+19]=n,p[d+20]=s,p[d+21]=c,p[d+25]!==p[d+25]&&(p[d+25]=Math.atan2(o-t,r-a))}return this}_veilRec(t,a,o,r,i,n,l,f,s){let c=this._vs,u=this._put(t,a,o,r,i,c[8],n,l,f,s+c[10]*997);if(u<0)return u;let h=this._f;return h[u+10]=c[0],h[u+11]=c[1],h[u+12]=c[2]+16*c[9],h[u+13]=c[3],h[u+14]=c[4],h[u+15]=c[5],h[u+16]=c[6],h[u+17]=c[7],h[u+23]=c[11],h[u+25]=c[12]!==c[12]&&t!==Pl?0:c[12],u}_veil(t,a,o,r,i,n,l,f,s){return!(l>0)||!(r>0)||!(i>0)?this:(this._veilRec(t,a,o,r,i,n,l,f,s),this)}streak(t,a,o,r,i,n=1,l=0,f=0){if(!(n>0)||!(o>0)||!(r>0))return this;let s=this._put(Ku,t,a,o,r,this._ss[4],i,n,l|0,Math.floor(f));if(s<0)return this;let c=this._f,u=this._ss;return c[s+10]=u[0],c[s+11]=u[1],c[s+12]=u[2],c[s+13]=u[3],this}study(t,a,o,r,i,n,l,f=1){let s=this._put(13,a,o,r,i,0,n,f);if(s<0)return this;let c=this._f;return c[s+10]=t,c[s+11]=l.k,c[s+12]=l.seed,c[s+13]=l.face??1,c[s+14]=l.dark,c[s+15]=l.hot,c[s+18]=l.a??0,c[s+19]=l.b??0,c[s+20]=l.c??0,c[s+21]=l.t,this}tri(t,a,o,r,i,n,l,f=1){return f>0&&this._put(Un,t,a,o,r,0,l,f,i,n),this}quad(t,a,o,r,i,n,l,f,s,c=1){return c<=0?this:(this._put(Un,t,a,o,r,0,s,c,i,n),this._put(Un,t,a,i,n,0,s,c,l,f),this)}poly(t,a,o=1,r=t.length>>1){if(o<=0||r<3)return this;let i=t[0],n=t[1];for(let l=1;l+1<r;l++)this._put(Un,i,n,t[l*2],t[l*2+1],0,a,o,t[l*2+2],t[l*2+3]);return this}band(t,a,o,r,i,n,l,f=1){let s=o-t,c=r-a,u=Math.sqrt(s*s+c*c);if(f<=0||u<1e-6)return this;let h=-c/u,d=s/u,p=i*.5,x=n*.5;return this.quad(t+h*p,a+d*p,o+h*x,r+d*x,o-h*x,r-d*x,t-h*p,a-d*p,l,f)}ring(t,a,o,r,i,n=1,l=1){return n>0&&o>0&&r>0&&this._put(Wu,t,a,o,r,0,i,n,l>0?l:1,0),this}star(t,a,o,r,i=1,n=1){if(!(i>0))return this;let l=Math.floor(t),f=Math.floor(a),s=n>=2?2:1,c=Math.max(0,Math.round(o));if(this.rect(l,f,s,s,r,i),c<1)return this;let u=Math.ceil(c/2),h=c-u;if(this.rect(l-u,f,u,s,r,i).rect(l+s,f,u,s,r,i),this.rect(l,f-u,s,u,r,i).rect(l,f+s,s,u,r,i),h>0){let d=i*.5;this.rect(l-c,f,h,s,r,d).rect(l+s+u,f,h,s,r,d),this.rect(l,f-c,s,h,r,d).rect(l,f+s+u,s,h,r,d)}return this}ellipse(t,a,o,r,i,n=1){return o>0&&r>0?this.ring(t,a,o,o,i,n,r/o):this}glow(t,a,o,r,i=1,n=2){return o>0&&i>0&&this._put(Hu,t,a,o,n,0,r,i),this}rect(t,a,o,r,i,n=1){return o<0&&(t+=o,o=-o),r<0&&(a+=r,r=-r),o>0&&r>0&&n>0&&this._put(s0,t,a,t+o,a+r,0,i,n),this}line(t,a,o,r,i,n,l=1){if(l<=0)return this;if(i<1.5){let f=o-t,s=r-a;if(Math.abs(f)>=Math.abs(s)?f<0:s<0){let c=t;t=o,o=c,c=a,a=r,r=c}this._put(Cl,t,a,o,r,0,n,l)}else this._put(Cl,t,a,o,r,i*.5,n,l);return this}circle(t,a,o,r,i=1){return i<=0?this:o<.75?this.point(t,a,1,r,i):(this._put(Ol,t,a,o,0,0,r,i),this)}point(t,a,o,r,i=1){if(i<=0)return this;let n=o<1?1:Math.round(o),l=Math.floor(t-(n-1)*.5),f=Math.floor(a-(n-1)*.5);return this._put(s0,l,f,l+n,f+n,0,r,i),this}pixel(t,a,o,r=1){return this.point(t,a,1,o,r)}points(t,a){if(this._air&&this.skipAir)return this;let o=this._flags,r=this._gain;for(let i=0,n=0;i<a;i++,n+=Im){let l=t[n+4];if(!(l>0))continue;let f=this._next(),s=this._f,c=this._u,u=t[n+2],h=s0;if(t[n+5]>=.5&&u*.5>=.75)h=Ol,s[f]=t[n],s[f+1]=t[n+1],s[f+2]=u*.5,s[f+3]=0;else{let d=t[n+5]>=.5||u<1?1:Math.round(u),p=(d-1)*.5,x=Math.floor(t[n]-p),m=Math.floor(t[n+1]-p);s[f]=x,s[f+1]=m,s[f+2]=x+d,s[f+3]=m+d}s[f+4]=0,s[f+5]=r,s[f+6]=0,s[f+7]=0,c[f+8]=th(t[n+3]|0,l),c[f+9]=(o|h)>>>0;for(let d=10;d<qn;d++)s[f+d]=0;s[f+22]=this._on,s[f+24]=this._clear,(o&65280)===512&&(this._readsScene=!0)}return this}init(t,a){this._gl=t,this._bufW=a.width,this._bufH=a.height;let o=this._prog=st(t,Ju,eh,"fx");t.useProgram(o.program),t.uniform1i(o.loc.u_aux,0),t.uniform1i(o.loc.u_sun,1),t.uniform1i(o.loc.u_giTex,2),t.uniform1i(o.loc.u_darkMap,3),t.uniform1i(o.loc.u_scene,4),t.uniform1i(o.loc.u_mat,5),t.uniform1i(o.loc.u_matTab,6),this._dummy=Wt(t,{width:1,height:1,data:new Uint8Array(4)}),t.uniform2f(o.loc.u_bufSize,a.width,a.height),t.uniform2f(o.loc.u_invBuf,1/a.width,1/a.height),this._vao=t.createVertexArray(),this._vbo=t.createBuffer(),t.bindVertexArray(this._vao),t.bindBuffer(t.ARRAY_BUFFER,this._vbo),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,Ho,0),t.vertexAttribDivisor(0,1),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,Ho,16),t.vertexAttribDivisor(1,1),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,4,t.UNSIGNED_BYTE,!0,Ho,32),t.vertexAttribDivisor(2,1),t.enableVertexAttribArray(3),t.vertexAttribIPointer(3,4,t.UNSIGNED_BYTE,Ho,36),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,4,t.FLOAT,!1,Ho,40),t.vertexAttribDivisor(4,1),t.enableVertexAttribArray(5),t.vertexAttribPointer(5,4,t.FLOAT,!1,Ho,56),t.vertexAttribDivisor(5,1),t.enableVertexAttribArray(6),t.vertexAttribPointer(6,4,t.FLOAT,!1,Ho,72),t.vertexAttribDivisor(6,1),t.enableVertexAttribArray(7),t.vertexAttribPointer(7,4,t.FLOAT,!1,Ho,88),t.vertexAttribDivisor(7,1),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null)}flush(t,a,o){let r=this._gl,i=this.count,n=this._prog;if(this.lastCount=i,!r||!n||i===0)return 0;let l=this._readsScene?this._copyScene(r,t):null;t.bind(),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),r.colorMask(!0,!0,!0,!1),r.useProgram(n.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,a.gAux),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,a.sun),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,a.gi),r.uniform2f(n.loc.u_origin,o.camI[0]-1,o.camI[1]-1),r.uniform2f(n.loc.u_camF,o.camF[0],o.camF[1]),r.uniform3fv(n.loc.u_ambient,o.ambNear),r.uniform3fv(n.loc.u_sunColor,o.sunColor),r.uniform4fv(n.loc.u_gi,o.gi),r.uniform1f(n.loc.u_giRange,a.giRange|0);let f=a.dark;return f&&f.tex?(r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,f.tex),r.uniform4fv(n.loc.u_dark,f.u),r.uniform4fv(n.loc.u_darkRect,f.rect)):r.uniform4f(n.loc.u_dark,0,0,1,0),r.activeTexture(r.TEXTURE4),r.bindTexture(r.TEXTURE_2D,l||this._dummy),r.activeTexture(r.TEXTURE5),r.bindTexture(r.TEXTURE_2D,a.gMat||this._dummy),r.activeTexture(r.TEXTURE6),r.bindTexture(r.TEXTURE_2D,a.matTab||this._dummy),r.activeTexture(r.TEXTURE0),r.bindVertexArray(this._vao),r.bindBuffer(r.ARRAY_BUFFER,this._vbo),r.bufferData(r.ARRAY_BUFFER,this._cap*Ho,r.STREAM_DRAW),r.bufferSubData(r.ARRAY_BUFFER,0,this._u,0,i*qn),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,i),r.bindVertexArray(null),r.colorMask(!0,!0,!0,!0),r.disable(r.BLEND),i}_copyScene(t,a){let o=this._sceneCopy;if(!o||o.width!==a.width||o.height!==a.height){o&&o.dispose(),t.bindFramebuffer(t.FRAMEBUFFER,a.fbo);let r=t.getFramebufferAttachmentParameter(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE),i=t.getFramebufferAttachmentParameter(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.FRAMEBUFFER_ATTACHMENT_RED_SIZE),n=r===t.FLOAT?i>16?{internalFormat:t.RGBA32F,format:t.RGBA,type:t.FLOAT}:{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}:{internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE};o=this._sceneCopy=We(t,{width:a.width,height:a.height,attachments:[n]})}return t.bindFramebuffer(t.READ_FRAMEBUFFER,a.fbo),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,o.fbo),t.blitFramebuffer(0,0,a.width,a.height,0,0,a.width,a.height,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,null),o.tex[0]}dispose(){let t=this._gl;t&&(this._sceneCopy&&(this._sceneCopy.dispose(),this._sceneCopy=null),this._dummy&&(t.deleteTexture(this._dummy),this._dummy=null),this._prog&&t.deleteProgram(this._prog.program),this._vao&&t.deleteVertexArray(this._vao),this._vbo&&t.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}};var ah=`${Ra}
${Go}
${Jo}
${pr}
uniform sampler2D u_hdr;
uniform sampler2D u_bloom;
uniform sampler2D u_aux;
uniform sampler2D u_albedo;  // material colour (sRGB) for the landed share of the bloom
uniform vec4 u_land;         // x = landed share of the bloom on surfaces, y = gain on albedo, z = cap (\xD7 plain add)
uniform sampler3D u_lutA;
uniform sampler3D u_lutB;
uniform sampler2D u_palA;
uniform sampler2D u_palB;
uniform vec2 u_invBuf;
uniform vec4 u_grade[2];     // [0] exposure, contrast, saturation, dither \xB7 [1] env.dof: focus z, range, strength (0 = off), 1 / range
uniform vec3 u_tint;
uniform vec4 u_opts;         // shoulder, palette mix, snap (0/1/2 = off / A / A+B), bloom gain
uniform vec4 u_post;         // bloom quantum (0 = smooth), dither behind the play plane, framing band z (0 = none), hdr.a flags point light (0/1)
uniform ivec2 u_clsAnchor[MAX_CLS];
out vec4 o;

vec3 snap(sampler3D lut, sampler2D pal, vec3 s, float thr, float width) {
  int n = textureSize(lut, 0).x;
  vec4 e = texelFetch(lut, min(ivec3(s * float(n)), ivec3(n - 1)), 0);
  int i1 = int(e.r * 255.0 + 0.5), i2 = int(e.g * 255.0 + 0.5);
  float t = e.b * 0.5;                                    // 0 .. 0.5
  float p = width > 0.0 ? max(0.0, 0.5 - (0.5 - t) / width) : 0.0;
  return texelFetch(pal, ivec2(p > thr ? i2 : i1, 0), 0).rgb;
}

// env.dof: how far out of focus a px of depth byte zb is, 0 \u2026 1 (0 behind the play plane, on sky and empty px).
float dofW(float zb) {
  if (zb < 0.5 || zb > Z_BEHIND * 255.0) return 0.0;
  return clamp((abs(zb / 255.0 - u_grade[1].x) - u_grade[1].y) * u_grade[1].w, 0.0, 1.0);
}

void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec2 uv = gl_FragCoord.xy * u_invBuf;
  float zb = floor(texelFetch(u_aux, px, 0).r * 255.0 + 0.5);
  bool frame = u_post.z > 0.0 && zb > 0.5 && zb < u_post.z * 255.0;
  vec3 bloom = textureLod(u_bloom, uv, 0.0).rgb * u_opts.w;
  if (u_post.x > 0.0) {                                   // two flat levels: \u2265 \xBD quant \u2192 quant, \u2265 1\xBD quant \u2192 2 quant
    float bl = max(max(bloom.r, bloom.g), bloom.b);
    bloom *= bl > 1e-5 ? min(floor(bl / u_post.x + 0.5), 2.0) * u_post.x / bl : 0.0;
  }
  vec4 hdr = texelFetch(u_hdr, px, 0);                    // a = 1: lit by a point light (composite) \u2192 no dither
  if (u_post.w > 0.5 && hdr.a > 1.5) frame = true;        // a = 2: an UNLIT material px (fixed tone): no bloom, no dither
  if (u_grade[1].z > 0.0) {                               // env.dof (see the header)
    float w = dofW(zb);
    if (w > 0.0) {
      int c0 = scrollClass(zb);
      ivec2 hi = textureSize(u_hdr, 0) - 1;
      vec3 sum = hdr.rgb;
      float n = 1.0;
      for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
        if (i == 0 && j == 0) continue;
        ivec2 q = clamp(px + ivec2(i, j), ivec2(0), hi);
        float qz = floor(texelFetch(u_aux, q, 0).r * 255.0 + 0.5);
        if (dofW(qz) <= 0.0 || scrollClass(qz) != c0) continue;
        sum += texelFetch(u_hdr, q, 0).rgb; n += 1.0;
      }
      hdr.rgb = mix(hdr.rgb, sum / n, w * u_grade[1].z);
    }
  }
  if (u_land.x > 0.0 && zb > 0.5 && zb < 254.5) {
    vec4 ax = texelFetch(u_aux, px, 0);
    if (ax.g < 0.002) {                                   // a lit surface (not an emitter): the glow lands on its material
      vec3 alb = srgbToLinear(texelFetch(u_albedo, px, 0).rgb);
      bloom = mix(bloom, min(bloom * alb * u_land.y, bloom * u_land.z), u_land.x);
    }
  }
  vec3 c = hdr.rgb + (frame ? vec3(0.0) : bloom);
  c = max(c * u_grade[0].x * u_tint, vec3(0.0));
  float sh = u_opts.x;
  if (sh < 0.999) c = mix(c, sh + (1.0 - sh) * (1.0 - exp(-(c - sh) / (1.0 - sh))), step(vec3(sh), c));
  vec3 s = linearToSrgb(min(c, vec3(1.0)));
  s = (s - 0.5) * u_grade[0].y + 0.5;
  s = mix(vec3(luma(s)), s, u_grade[0].z);
  s = clamp(s, 0.0, 1.0);

  int cls = scrollClass(zb);
  if (u_opts.z > 0.5) {
    float thr = bayer4(px + u_clsAnchor[cls]);
    float width = frame || (u_post.w > 0.5 && hdr.a > 0.5) ? 0.0 : zb > Z_BEHIND * 255.0 ? u_post.y : u_grade[0].w;
    vec3 a = snap(u_lutA, u_palA, s, thr, width);
    if (u_opts.z > 1.5) a = mix(a, snap(u_lutB, u_palB, s, thr, width), u_opts.y);
    s = a;
  }
  o = vec4(s, float(cls) / 255.0);
}
`,Nl=Object.freeze({albedo:1,depth:2,normal:3,emissive:4,occluder:5,scene:6,sun:7,gi:8,shafts:9,linear:10,lightHatch:11,lightStops:12,shadow:13,material:14,occlusion:15}),oh=9,rh=3,ih=`${Ra}
${Go}
${pr}
uniform sampler2D u_albedo;
uniform sampler2D u_aux;
uniform sampler2D u_tex;     // the texture being inspected (scene / sun / gi / shafts / linear)
uniform vec2 u_invBuf;
uniform int u_view;
uniform float u_gain;
uniform vec4 u_lview;        // lightStops view: x unused, y = stops black \u2192 white, z = log2 of the light shown white
out vec4 o;
vec3 tone(vec3 c) { return linearToSrgb(c / (1.0 + c)); }   // Reinhard, so HDR values stay readable
void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec2 uv = gl_FragCoord.xy * u_invBuf;
  vec4 alb = texelFetch(u_albedo, px, 0);
  vec4 aux = texelFetch(u_aux, px, 0);
  float zb = floor(aux.r * 255.0 + 0.5);
  vec4 t = textureLod(u_tex, uv, 0.0);
  vec3 c;
  if (u_view == 1) c = alb.rgb;
  else if (u_view == 2) c = zb < 0.5 ? vec3(0.4, 0.0, 0.4) : vec3(1.0 - aux.r);                 // near = white
  else if (u_view == 3) c = vec3(aux.b, aux.a, 0.5);                                            // flat = grey
  else if (u_view == 4) c = alb.rgb * min(aux.g * 4.0, 1.0) + vec3(aux.g > 0.0 ? 0.0 : 0.02);
  else if (u_view == 5) c = mix(alb.rgb * 0.2, vec3(1.0), alb.a);                               // occluders white
  else if (u_view == 6) c = mix(tone(t.rgb * u_gain), vec3(0.10, 0.16, 0.36), t.a * 0.7);       // occluders blue
  else if (u_view == 7) c = vec3(t.r);                                                          // sun visibility (shadow \xD7 cookie)
  else if (u_view == 13) c = vec3(t.g);                                                         // the shadow term alone
  else if (u_view == 14) {
    float id = floor(t.r * 255.0 + 0.5);
    c = zb < 0.5 ? vec3(0.0) : id < 0.5 ? vec3(0.12) : 0.55 + 0.45 * cos(6.2831853 * (id * 0.381966 + vec3(0.0, 0.33, 0.67)));
  }
  else if (u_view == 15) c = zb < 0.5 ? vec3(0.4, 0.0, 0.4) : vec3(1.0 - t.g);
  else if (u_view == 8) c = tone(t.rgb * u_gain);
  else if (u_view == 9) c = tone(t.rgb * u_gain);
  else if (u_view == 11) {
    // the light view: light \xD7 u_gain (the renderer passes 0.5: light 2 = white); ABOVE white a diagonal hatch whose
    // density is the stop: 1 line in 4 for light 2\u20134, 2 in 4 for 4\u20138, 3 in 4 for 8 and more. A pool brighter than 2
    // shows its shape as hatch bands instead of a flat white floor.
    vec3 x = max(t.rgb * u_gain, vec3(0.0));
    c = linearToSrgb(min(x, vec3(1.0)));
    float m = max(max(x.r, x.g), x.b);
    if (m >= 1.0) {
      float k = min(floor(log2(m)), 2.0);
      if (float((px.x + px.y) & 3) <= k) c *= 0.72;
    }
  }
  else if (u_view == 12) {
    // 'lightstops': light in STOPS, never clips. Every doubling is one equal step of grey (u_lview.y stops from black to
    // white, white at light 2^u_lview.z), hue kept: light 1 \u2248 0.67, 2 \u2248 0.78, 4 \u2248 0.89, 8 = white, 1/8 \u2248 0.33.
    vec3 x = max(t.rgb, vec3(0.0));
    float m = max(max(x.r, x.g), x.b);
    float v = clamp((log2(max(luma(x), 1.0e-6)) - u_lview.z) / u_lview.y + 1.0, 0.0, 1.0);
    c = m > 1.0e-6 ? v * linearToSrgb(x / m) : vec3(0.0);     // the hue as the eye reads it (sRGB), value in stops
  }
  else c = linearToSrgb(clamp(t.rgb * u_gain, 0.0, 1.0));
  o = vec4(c, float(scrollClass(zb)) / 255.0);
}
`;var Bl=64,Cm=`${Ra}
${Jo}
uniform sampler2D u_prev;
uniform ivec2 u_scroll[8];
uniform vec4 u_plane[8];     // x = turn of the order (0 \u2026 63), y = window start, z = 1 / window length
uniform vec2 u_lc;           // level 0 \u2026 1, cell size in px
out vec4 o;
const int SPREAD_B2[4] = int[4](0, 2, 3, 1);
void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec4 a = texelFetch(u_prev, px, 0);
  int cls = min(int(a.a * 255.0 + 0.5), 7);
  ivec2 q = ivec2(floor((vec2(px + u_scroll[cls]) + 0.5) / u_lc.y));
  int i = BAYER4[(q.y & 3) * 4 + (q.x & 3)] * 4 + SPREAD_B2[((q.y >> 2) & 1) * 2 + ((q.x >> 2) & 1)];
  i = (i + int(u_plane[cls].x)) & 63;
  float lv = clamp((u_lc.x - u_plane[cls].y) * u_plane[cls].z, 0.0, 1.0);
  if ((float(i) + 0.5) / 64.0 < lv) discard;              // crossed: the current environment's px stays
  o = a;
}`;function nh(e,t,a){let o=a.width,r=a.height,i=We(e,{width:o,height:r,attachments:[{filter:e.LINEAR}]}),n=We(e,{width:o,height:r,attachments:[{filter:e.LINEAR}]}),l=st(e,Lt,ah,"grade"),f=l.loc;e.useProgram(l.program),e.uniform1i(f.u_hdr,0),e.uniform1i(f.u_bloom,1),e.uniform1i(f.u_aux,2),e.uniform1i(f.u_palA,3),e.uniform1i(f.u_palB,4),e.uniform1i(f.u_lutA,5),e.uniform1i(f.u_lutB,6),e.uniform1i(f.u_albedo,7),e.uniform2f(f.u_invBuf,1/o,1/r);let s=st(e,Lt,ih,"debugview"),c=s.loc;e.useProgram(s.program),e.uniform1i(c.u_albedo,0),e.uniform1i(c.u_aux,1),e.uniform1i(c.u_tex,2),e.uniform2f(c.u_invBuf,1/o,1/r);let u=Wt(e,{width:1,height:1,depth:1,data:new Uint8Array([0,0,0,255])}),h=Wt(e,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),d=null,p=null,x=new Float32Array(2),m=new Float32Array(4),_=new Float32Array(1),R=new Float32Array(4),g=new Float32Array(4),w=new Float32Array(4),M=new Map,b=new Set;function D(F){if(F==null)return null;let C=M.get(F);if(C!==void 0)return C;let T=Dl(F);if(!T)return b.has(F)||(b.add(F),console.warn(`[lut] palette "${String(F)}" is not registered \u2014 passing colours through`)),null;let S=T.size,z={lut:Wt(e,{width:S,height:S,depth:S,data:T.data}),pal:Wt(e,{width:256,height:1,data:T.palette}),size:S,buildMs:T.buildMs};return M.set(F,z),e.bindTexture(e.TEXTURE_3D,null),e.bindTexture(e.TEXTURE_2D,null),z}function J(F,C){e.uniform1fv(F.u_clsZ,C.z),e.uniform1i(F.u_clsWorld,C.world),e.uniform1i(F.u_clsSky,C.sky),e.uniform1i(F.u_clsCount,C.count)}return{target:i,scratch:n,get texture(){return i.tex[0]},resolve:D,render(F,C,T,S,z,j,K=i,te=null){let Q=j?D(S.palette):null,le=Q&&S.opts[1]>0?D(S.paletteB):null;K.bind(),e.disable(e.BLEND),e.useProgram(l.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,F),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,C),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,T),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Q?Q.pal:h),e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,le?le.pal:h),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_3D,Q?Q.lut:u),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_3D,le?le.lut:u),e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,te||h),g[0]=te&&S.land?S.land[0]:0,g[1]=S.land?S.land[1]:0,g[2]=S.land?S.land[2]:0,e.uniform4fv(f.u_land,g),e.uniform4fv(f.u_grade,S.grade),e.uniform3fv(f.u_tint,S.tint),m[0]=S.opts[0],m[1]=S.opts[1],m[2]=Q?le?2:1:0,m[3]=S.opts[3],e.uniform4fv(f.u_opts,m);let se=S.post;return R[0]=se?se[0]:0,R[1]=se?se[1]:S.grade[3],R[2]=S.frame?S.frame[3]:0,S.ctx&&S.ctx.bloomQuantized&&(R[0]=0),R[3]=S.ptQ?1:0,e.uniform4fv(f.u_post,R),e.uniform2iv(f.u_clsAnchor,z.anchor),J(f,z),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_3D,null),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_3D,null),K.tex[0]},renderDebug(F,C,T,S,z,j=1,K=i){return K.bind(),e.disable(e.BLEND),e.useProgram(s.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,C),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,T),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,S),e.uniform1i(c.u_view,Nl[F]||Nl.linear),_[0]=j,e.uniform1fv(c.u_gain,_),w[0]=1,w[1]=oh,w[2]=rh,e.uniform4fv(c.u_lview,w),J(c,z),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),K.tex[0]},get spreadReady(){return!!d},spreadHold(){d||(d=We(e,{width:o,height:r,attachments:[{filter:e.NEAREST}]}),p=st(e,Lt,Cm,"spread"),e.useProgram(p.program),e.uniform1i(p.loc.u_prev,0)),e.bindFramebuffer(e.READ_FRAMEBUFFER,i.fbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,d.fbo),e.disable(e.SCISSOR_TEST),e.blitFramebuffer(0,0,o,r,0,0,o,r,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null)},spreadKeep(F,C,T,S){d&&(i.bind(),e.disable(e.BLEND),e.useProgram(p.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,d.tex[0]),e.uniform2iv(p.loc.u_scroll,T),e.uniform4fv(p.loc.u_plane,S),x[0]=F,x[1]=C,e.uniform2fv(p.loc.u_lc,x),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3))},dispose(){i.dispose(),n.dispose(),d&&(d.dispose(),e.deleteProgram(p.program),d=null,p=null),e.deleteProgram(l.program),e.deleteProgram(s.program),e.deleteTexture(u),e.deleteTexture(h);for(let F of M.values())F&&(e.deleteTexture(F.lut),e.deleteTexture(F.pal));M.clear()}}}var f0=new Map;function Om(e,t,a){e=Math.max(1,Math.round(+e||0)),t=Math.max(1,Math.round(+t||0));let o=a!==void 0&&a>0?+a:Math.min(e,t)/360,r=`${e}x${t}@${o}`,i=f0.get(r);if(i)return i;let n=e*t/230400;return i=Object.freeze({w:e,h:t,k:o,area:n,px:(l,f=1)=>l===0?0:Math.sign(l)*Math.max(f,Math.round(Math.abs(l)*o)),len:l=>l*o,count:(l,f=1)=>Math.max(f,Math.round(l*n)),fx:l=>Math.round(l*e),fy:l=>Math.round(l*t)}),f0.size>64&&f0.clear(),f0.set(r,i),i}var c0=Om(640,360),sh=new Int32Array(3);function gr(e,t){return!(e>0)||!(t>0)?(sh[1]||sh[0]++,c0.k):e===c0.w&&t===c0.h?c0.k:Math.min(e,t)/360}var Pm=Object.freeze([["palette","null","registered palette name or a STABLE colour array; null = no snap","24\u201396 colours as hue ramps"],["paletteB / paletteMix","null / 0","second palette and cross-fade 0..1",""],["grade.exposure","1","multiplies the lit image before the shoulder","0.8\u20131.2"],["grade.contrast","1","contrast about 0.5 (sRGB)","0.9\u20131.1"],["grade.saturation","1","0 = grey","0.75\u20131.1"],["grade.tint","[1,1,1]","multiplies the image (keep ~neutral: tint shifts every material)",""],["grade.shoulder","0.6","identity below, soft roll-off to 1 above","0.5\u20130.8"],["grade.dither","0.03","width of the dithered seam between two palette entries (0 hard, 1 full ordered gradient); wide dither reads as a checker at 1\xD7. Past 0.06 with a palette set the renderer says so once (ditherNotice)","0\u20130.06"],["grade.ditherFar","0","the same behind the play plane [bg]","0"],["grade.bands","0","> 0: light quantised to that many perceptual bands before shading","0"],["sky.top / sky.bottom","[.03,.03,.03] / [.05,.05,.05]","sky gradient (unlit; \xD7 sky.gain) [bg]",""],["sky.gain","1","sky brightness [bg]","0.5\u20131.5"],["sky.glow {x,y,radius,color}",".5, .1, .6, black","glow blob (x, y view fractions; radius of the view height) [bg]","radius 0.45\u20130.6"],["sky.glow {levels,dither,radiusY,ramp}","3 when sky.glow is given, else 0; 0.2, = radius, \u2013","the glow as 1\u20134 FLAT levels, layer-anchored dither, ellipse, colour per level [bg]. levels > 0 REBUILDS the gradient px the sky pass wrote (z 1.0) from these numbers; a px whose albedo is not that gradient (a painted sky layer, a kit drawn on the sky plane) keeps it, so a sky you painted whole needs no sky.glow block (or levels 0)","levels 3, dither 0.2"],["well {x, y?, parallax}","\u2013, \u2013, 0.25","anchor the glow / shaft source in FAR-LAYER px (y for scenes that scroll vertically) [bg]",""],["ambient.near / ambient.far","[.3,.3,.3] / [.4,.4,.4]","fill at z = FRONT \u2192 at the last background band","near 0.05\u20130.3, far 0.1\u20130.45"],["ambient.bg1 / bg2 / bg3","\u2013","a background band's own constant ambient [bg]",""],["ambient.ceiling","\u2013 (silent)","true, or the share of the key the fill must stay under (0.5): ONE console line per scene when ambient.near is past it \u2014 the key = the sun + the strongest light of the frame; past half of it lit and shaded sides sit under a stop apart (flat light). stats.ambientCeiling holds fill / key for every env, asked or not","true while lighting a scene"],["ambient.form","0","the fill comes from the sky: a facet facing up gets (1 + form) of it, one facing down (1 \u2212 form). The form a mass keeps where no key reaches (in shade, and behind the play plane where the GI is one constant) [rigid]","0.4\u20130.7 with relief normals"],["fgLight","0.1","share of key / GI the framing foreground (z < frameZ) gets","0\u20130.2"],["sun.enabled","true","key light on",""],["sun.dir","[0.35, 0.94]","direction the light TRAVELS (x right, y down)","mostly down"],["sun.color / sun.intensity","white / 1 (0.6 without a sun block)","key light","intensity 0\u20131.6"],["sun.wrap","0.6","normal wrap of the key (face + wrap\xB7N\xB7L)","0.3\u20130.9; relief 0.9\u20131"],["sun.face","1","share of the key a CAMERA-FACING px gets (flat normal); a facet tilted away gets face \xD7 nz. < 1 = tops, ledges and lit flanks carry the key, faces sit in half light (high suns). FIGURES TAKE IT TOO: a flat-drawn mover is all camera-facing px, so every px of it gets exactly face \xD7 the key (one tone per colour, never a split) and it sits in the same half light as the walls round it. A figure whose ramp was picked for the full key reads a step dark under face < 1: lift it with env.actorLight, or pass keyLight({ face: 1 })","noon 0.35\u20130.5; 1 elsewhere"],["sun.shadowLength / softness / bias / slack / maxDist","90 / .5 / .012 / .75 / 48","depth-offset shadows (shadowLength and maxDist are px that scale with the frame)",""],["sun.casterMin / casterClamp / farFade / shadowStrength",".24 / Z.HERO / [WALL+.015, bgStart] / 1","who casts; receivers fade before the background",""],["sun.cast {dist, floor, floorFar, near, spread, soak, topDist}","160, .2, .55, [40,88], .06, [2.5,6], = dist","play-plane cast shadow (umbra floor, steps by distance; spread = the half-tone band at a shadow's edge, 2 \xD7 spread \xD7 distance px wide and drawn from where that is a whole px: within 0.5 / spread px of its caster a shadow is crisp, so a short one is all umbra; spread 0 = crisp at any distance)","floor 0.18\u20130.25, floorFar ~0.55"],["sun.cookie {scale, contrast, speed, coverage, softness, wind, fps, far}","140, 0 (off), 0, .55, .5, [1,.25], 12, 0","dappled light patches (contrast > 0 turns them on; speed > 0 makes the scene boil)","contrast \u2264 0.3, speed 0"],["sun.cookie {kind, aspect, farAspect}","'dapple', 1.5, 3","kind 'cloud' = CLOUD SHADOW, the key that is SEEN to move: a few large masses (scale px wide, scale / aspect tall) in two flat levels (umbra + a half-tone band `softness` wide) that TRANSLATE by whole px (wind \xD7 speed), so a shadow slides and nothing boils. Evaluated at the px's own layer position: with `far` > 0 the planes behind show it too (each at its own scale and speed \xD7 its parallax, squashed by farAspect: shadows lying on a sea, a plain), moving in time only, never with the camera [bg, rigid]. The dapple (default) is leaf light: it morphs, and at contrast < 0.3 its drift changes a few px in a hundred. stats.key.cloud says which","contrast 0.3\u20130.45, scale 200\u2013300, speed 4\u201310, far 0.5\u20130.8"],["sun.cast {casterDist, self}","48, true","FORM CASTERS: a play-plane solid painted with occ OCC_CAST (176; gfx/pixelbuf.js) keeps its own light \u2014 the key never shades it with its own body \u2014 and throws its shadow at most casterDist px: nothing more than casterDist px from a form caster is shaded by it, on the ground or on another form caster. casterDist is ONE length for every form caster of the frame, the CAP: under it each caster throws as far as its own body runs along the light (the casterThrow row), so a low prop's shadow is as long as the prop is tall and only a mass taller than the cap reaches it. keyLight() writes the cap from the elevation (48 up to 45\xB0, 28 at 60\xB0, 13 at 75\xB0, never under 12; its `caster` option sets it outright). A thing whose shadow must be longer than the cap, or lie apart from its body, leaves the per-frame cast: a thin thing held off the ground (a rail, a bar on posts) is painted occ 0 with contact shade (paint/rimbake.js bakeOcclusion), a standing mass gets its own baked cast (bakeCast with its `length` and `perByte`). For a mass with its own normals over what it shades (a hull, an envelope, a tank, a boulder); ground and ledges stay occ 255. self false = every solid is a form caster. A low sun with occ 255 masses otherwise puts each mass and everything `dist` px behind it in umbra","casterDist 12\u201364"],["sun.cast.casterThrow","1 (0 with a casterDist of your own)","px of shadow a FORM CASTER throws per px of its OWN BODY along the light, up to casterDist. The cast reads a silhouette, so the body behind the face that looks at a receiver stands for the caster's height: a bar 2 px thick throws 2 px \xD7 casterThrow, a prop 9 px tall 9 px \xD7 casterThrow, a tall mass the whole casterDist, and a rounded body a rounded shadow. An upright throws from its FOOT by the body straight above it: a pole 2 px thick under a side key throws a line as long as it is tall \xD7 casterThrow from its foot (beside its length only its thickness \xD7 casterThrow). keyLight() writes cot(elevation), 0.25 \u2026 3 (1.28 at 38\xB0, 1 at 45\xB0, 0.58 at 60\xB0; its `throw` option sets it outright). A COVER is exempt: an awning, a porch roof, a roof over an open side painted occ OCC_COVER (192; gfx/pixelbuf.js) shades everything within casterDist px down-light of it however thin it is. 0 = no such limit for any form caster, and that is what an env gets that sets casterDist itself and no casterThrow (the length it names is thrown by every form caster). Not applied with self false","0.25\u20133; 0 for the plain sweep"],["sun.cast.actorDist","\u2013 (no cap of its own)","px a MOVER throws its shadow: every px the frame drew that is not the play layer's own (a figure, a carried prop, a Batch platform). Caps the depth-offset shadow (a figure onto the wall behind it) and the cast march (a Batch solid) alike; the scene's own relief keeps shadowLength / maxDist / cast.dist. keyLight() sets it (24 px \xD7 the frame unit, less under a high key), so a low key that runs the scene's shadows long leaves a figure a short one. Needs the play layer's caster map (the renderer builds it for every scene)","12\u201332 \xD7 the frame unit"],["sun.farShadowAir","1","share of the shafts and area pools (env.areas) that still lands on a background px in FULL baked key shade (needs sun.farShadow). They are added after the key, so at 1 they lift a baked shade back to the plane's mid value [bg, rigid]","0.2\u20130.5"],["fog.keepShade","0","share of the haze taken off a background px in FULL baked key shade (needs sun.farShadow; mark door voids, deep undersides, the lee of a mass with paintKeyShade / castKeyShade): the darks of a far plane survive a daylight haze [bg, rigid]","0.4\u20130.7"],["rim {plane, minThick}","false, 10","the rim as a LIT PLANE (plane: true \u2014 ask for this one): an edge that faces the light along x is round(width \xD7 |dir.x|) px wide, one that faces it along y round(width \xD7 |dir.y|) (width default 2 here: 2 px where the edge faces the key squarely, 1 where it grazes it), and only a mass at least minThick px thick, into the mass and along the edge, takes it: posts, poles, crate lips, ropes, nets and grass keep their own colour. The foreground takes none unless fg is given (true / 'all'). solid defaults to 0.3; undithered and under the bloom threshold like the line. stats.key.rim = 3","width 2, minThick 8\u201314, gain 1\u20132.5"],["sun.farWell / farWellRange","0 / [.05,.35]","farWell > 0 WITH env.shafts: background layers get the key only where the frozen shaft haze amount passes farWellRange (the well). 0 = the key reaches every far layer. Without a shafts block the gate is off (a warning says so); a well with no visible haze = shafts.intensity 0 [bg]","0; 1 with a well"],["sun.farShadow","\u2013 (off)","key share left in a baked KEY SHADE behind the play plane: on background layers the occ byte becomes how deep a px sits in the key's shadow (paint/surface.js castKeyShade, paintKeyShade). The px keeps its relief and the fill, so the shaded part stays a form [bg, rigid]","0.1\u20130.25"],["litClamp","0.7","the brightest channel a non-emissive px reaches (the colour is scaled down whole, hue kept): keeps lit surfaces under the hot palette entries. White under a warm SUN needs 1\u20131.1, or it stops at a light grey and snaps to whatever pale entry is nearest; white under a warm LAMP is the lamp case (at 1\u20131.1 its pool sits near white and takes the ramp's own top steps)","0.42\u20130.7 lamps (on white 0.6\u20130.8); 1\u20131.1 sunlit white"],["warmCap {clamp, knee, ratio}","off (clamp .45, knee .6, ratio [1.15,1.6])","light whose r/g is in ratio stops at clamp through a shoulder",""],["emissiveGain","0.5","self-brightness of emissive pixels (albedo \xD7 emis \xD7 4 \xD7 gain)","0.25\u20131"],["gi.intensity","1","scale of the bounce / emitter light","0.6\u20131.4"],["gi.emissiveGain","1","how strongly emissive pixels light the scene","1\u20133 (small emitters need more)"],["gi.bgGain","0.3","emitters on background layers, relative",""],["gi.lightGain","0.35","addLight() disc gain",""],["gi.sky / gi.skyBelow","[0,0,0] / 1","skylight radiance and its share from below (world-space sky map)","outdoors 0.1\u20130.25; closed 0"],["gi.far","0.55","constant GI behind the play plane = sky \xD7 far [bg]",""],["gi.depthFalloff / normal / dirSign","2 / .7 / 1","GI behind the wall, normal response, direction sign",""],["gi.absorption / bounce / solidDepth / emitMin / opaqueAt / emitterOpacity / bgOpacity",".008 / 1 / 4 / .02 / .5 / .1 / 0","transport details (passes/gi.js)","solidDepth 6\u201312 in caves"],["gi.cadence / cadenceFrom / lowPool / edgeFade","2 / 0 / 1 / 0","perf knobs",""],["fog {near, far, density, start}","[.21]\xD73, [.52]\xD73, .825 (0 without a block), .46","depth fog behind the play plane only; the defaults give 24 / 48 / 70 % at z .68 / .80 / .92 [bg]","bg1 ~20\u201325 %, bg2 ~45 %, bg3 ~75 %"],["fog.hue","0","share of the material's own hue the fog colour takes on (its luma unchanged): a warm far mass in bright daylight stays warm and lighter instead of going to the fog's grey-blue [bg, rigid]","0.4\u20130.6 high-key daylight"],["fog.form","0","share of the key's MODELLING (lit facets brighter, shaded facets darker than a flat face) kept through the depth fog: the fog veils the body, the form stays [bg, rigid]","0.4\u20130.7 with relief normals behind"],["fog {heightFalloff, baseY, heightRange, mist, mistScale, mistSpeed, mistFps, emissiveCut}","0, view bottom, view height, 0, 90, 6, 10, 0","height fog, quantised mist (no drift when rigid), far emitters cut through [bg]","mist \u2264 0.05"],["shafts.enabled / mode / dir / origin","true when env.shafts is given, else off / auto / sun.dir / \u2013","god rays (parallel or radial); FROZEN per scene in scrolling scenes [bg]","parallel"],["shafts.color / intensity / gain","[1,1,1] / .75 / 1","haze colour and strength [bg]","intensity 0.3\u20131"],["shafts.sky","1","share of the haze added over SKY px (z 255). Over a painted sky the haze draws its own discs and arcs round the source: 0\u20130.2 keeps it on the far layers only [bg]","0\u20130.2 over a painted sky"],["shafts.decay / density / zNear / zFar / zFrame",".985 / 1.5 / .5 / .95 / .2","march reach and the volume's depth range [bg]","decay 0.96\u20130.99"],["shafts.occlusion / midOcclusion / softness / sourceDepth / farGain / glowWeight / skyLum",".4 / .15 / .4 / 20 / .9 / 1 / 0","volume definition [bg]",""],["shafts.source {x, y, radius, radiusY, power} / sources[\u22642]","sky.glow","bright source region; radiusY \u226B radius + power 2 = flat-topped column [bg]",""],["shafts.streak {scale|count, contrast, speed, parallax, sway, breathe}","{36, .26, 0, .1, 0, 0}","beam structure (frozen at t = 0 when rigid) [bg]","contrast \u2264 0.3"],["shafts.levels / levelTop","3 / .9","haze resolved to flat levels with binary beam edges at full res [bg]","levels 3"],["shafts.bars {x, y, count, width, pitch, vary, widen, length, edge, seed, dir, z}","\u2013 (off) / {view middle, 0, 3, 14, width \xD7 2.5, .3, 0, 0 (no end), 0 (hard), 0, shafts.dir or sun.dir, zNear}","the shafts as a few slanted BARS of light instead of a haze (an object, or true for the defaults): the middle of the group starts at layer px (x, y) and travels along dir; width and pitch are px ACROSS the light; widen = px of width gained per px travelled; length > 0 steps the level down to nothing over that many px; edge = px of ordered-dither edge. Whole levels (shafts.levels up to levelTop \xD7 intensity \xD7 0.4 \xD7 color), drawn in each layer's own px; what is behind z receives, the play plane in front of zNear cuts them along the light (occlusion .7, midOcclusion 0, softness 0 by default here) and takes none. Palette tones: airRamps. View: haze [bg, rigid]","count 2\u20134, intensity 0.3\u20130.8"],["shafts.peak / peakNear / peakRange","1 / 1 / [.45,.95]","frozen-light resolve: mean vs brightest moment per layer pixel [bg]",""],["shafts.noise / motes / fps / anchor / overlay","0 / 0 / 12 / world / \u2013","dust variation along the beams, mote sparkle, beam animation steps per second (0 = continuous), what the half-res grid is locked to ('world' | 'screen'). overlay: 'far' breaks the rigid rule on purpose: only for seeing a rigid check fail [bg]",""],["bloom.enabled / threshold / knee / intensity","true / .95 / .5 / 1.6","glow source and strength","threshold 0.9\u20131.2, intensity 1\u20133"],["bloom.radius / halo / tight / emissive / sky / max / gain","10 / .1 / 1.4 / .8 / .1 / 6 / 1",'shape of the glow (a wide halo on small emitters draws a flat "soap bubble")',"radius 10, halo 0.1"],["bloom.quant / hyst / half / dither / ditherFar",".05 / .2 / 0 / 0 / 0","glow as flat levels with hysteresis (no flicker between palette steps)","quant 0.05"],["bloom.land / landGain / landMax",".85 / 4 / 1.5","share of the glow that lands on a surface as light on its material (\xD7 albedo \xD7 landGain, \u2264 landMax \xD7 the plain add): bricks round a lamp brighten in their own hue, joints stay dark. Sky, emitters: plain add. 0 = a flat veil (grey / violet discs over dark walls)","land .85; 0 only for a lens-glare look"],["bloom.glow {gain, radius, window, threshold, knee, points, step, stepDither}","{1.8, 8, 10, .02, .04, true, 0, 0}","a light's presence in the air: wide smooth halo round 'point' lights' emitters","gain \u2264 2, radius 6\u201310"],["lights.enabled / k","true / 3","analytic surface term of addLight kinds point / spark / glow / pools","k 2\u20134"],["lights.falloff / cutoff / steps",".55 / 2 / [[.635,1.1],[.32,.42],[.15,.15]]","u = e^(\u2212d / (falloff\xB7radius)) \u2192 value through steps; cut at cutoff\xB7radius",""],["lights.levels / fade","0 / .4","flat levels of the falloff (0 smooth, \u22121 three hard steps); fade end. Flat levels on a standing light = hard concentric discs","levels 0"],["lights.color / tint / tintNear","own / [1,1,1] / [1,1,1]","one colour for every point / spark light; multiplier; extra tint near the light",""],["lights.soak / shadow / free / normal / stride","28 / 6 / 3 / .3 / 2","occlusion march: soak = px a light fades over INSIDE the solid it touches; shadow = px over which it fades through OTHER solids (bigger = lighter shadows); free = px passed for free; normal = how much a surface facing the light gains (bumps, bevels, tilted blocks)","speckle: shadow 2, soak 40; figures by a lamp: shadow 12\u201316"],["lights.penumbra","0","soft occluder shadows: two more rays to the light's edges (\xB1 penumbra \xD7 distance) \u2014 the shadow of an occ 255 solid gets a half-tone band that widens away from it instead of a stepped hard wedge (3\xD7 the march cost of point / glow lights)","0.15\u20130.25 by shelves, beams, props"],["lights.shadowMin","0","least share of a point light that gets through other solids: the floor of every occluder shadow (an occ 255 figure by a lamp throws a readable shadow, not a black cone)","0.25\u20130.45"],["lights.dither / wobble / wobbleScale",".02 / .4 / 9","world-anchored dither seam and noise that bends the falloff contours (0 / 0 = the palette draws contour RINGS round every light). A dither past 0.02 stipples every lamp pool with single px: with a palette set the renderer says so once (ditherNotice); break rings with wobble and with ramps that hold the lamp-lit tones instead","dither \u2264 0.02, wobble 0.1\u20130.4"],["lights.breath / breathPeriod / arrive / budget",".02 / 4.2 / 9 / 12","slow swell of point lights; ticks to come on; lights shown in full (past it the furthest from the view centre fade: addLight({ important: true }) keeps one, the renderer names the faded ones once)","breath \u2264 0.03"],["loop","0 (off)","seamless-loop length in seconds: every time-driven period (lights.breathPeriod, shafts.streak.swayPeriod / breathePeriod) snaps to a divisor of it and every drift (fog.mistSpeed, sun.cookie.speed, shafts.streak.speed, shaft noise) stops. Time-driven fields otherwise: breath 4.2 s, sway 24 s, breathe 6.5 s","the clip length (films / GIF loops)"],["lights.spark {k, reach, lit, self, levels, dither, wobble}","{.5, 1.5, .12, .2, 3, .1, .35}","small carried light; weak on the HERO band (its carrier)","levels 3"],["lights.glow {k, reach}","{1, .6}","kind 'glow': own colour, lit scenes too",""],["lights.pool {enabled, k, reach, min, own, normal, levels, dither, wobble}","{true, 2.2, 1.8, .2, true, .55, 0, 0, = lights.wobble}","'plain' lights as pools of light in a dark scene","k 2\u20132.5"],["dark / darkGain","0 / 1","darkness of the play plane + foreground (\xD7 setDarkMap map)","0\u20130.95"],["darkAmbient","0.6","share of the fill that dims with darkness (rest = floor that keeps form)","0.6\u20130.85"],["darkFar / darkFarGain / darkFarRate","= dark / 1 / 3.5","constant darkness behind the play plane, eased per second [bg]",""],["toe","\u2013","[r,g,b] darkest lit tone (soft max) or [r,g,b,K] fading lift","K 5"],["toeAlbedo","\u2013","[gain, refLuma, low]: toe follows albedo (dark keeps form)","[0.3, 0.014, 0]"],["actorLight","\u2013","least light an actor-band pixel (HERO \u2026 ACTOR) receives","open-shade level"],["frame","\u2013","[r,g,b] or {color, z}: EVERY px nearer than z (default .18: NEAR and FORE) outputs this one flat colour \u2014 no light, bloom, dither or detail. A near layer that must show lit detail goes past z (or set z lower)","the palette's darkest ink; z .1\u2013.18"],["areas / areaGlow {color, gain, levels, spread, height}","\u2013 / {[.2,.2,.2], 1, [1,.55,.25], 1, 110}","columns of glow rising from world points, in each layer's own px [bg]",""],["areas[] {x, y, w, h, color, gain, shape, falloff, onMaterial, level}","\u2264 8; color / gain = areaGlow's, column, 1, 0, 1","one SPILL of light onto everything behind the play plane, placed in each layer's own px at the point's home camera (rigid: keep x, y fixed, e.g. a lamp's pivot, never its swinging bob). shape 'column' rises from (x, y); 'pool' is an ellipse w \xD7 h round it. gain multiplies areaGlow.gain; falloff = share kept per background band further back (wall 1, bg1 f, bg2 f\xB2, bg3 f\xB3, sky f\u2074); onMaterial = share that lands \xD7 the layer's albedo (sky px: plain); level 0..1 is held to 8 steps (a lamp that kindles) [bg]","pool w 80\u2013160; falloff 0.6\u20130.8; onMaterial 0.5\u20131"],["areaGlow.wobble","0.25","how far a layer-anchored noise bends the edge of a 'pool' spill (0 = clean ellipses) [bg, rigid]","0.15\u20130.3"],["rim {dir, width, color, gain, emissive, glow, fg}","\u2013 (off); sun.dir, 1, sun.color, 1, 0, 0, true","light from BEHIND on silhouette edges: a play-plane or foreground px whose neighbour toward the light (dir = the way the light TRAVELS, snapped to 8 ways; 1\u20134 px) is a background layer or the sky adds albedo \xD7 color \xD7 gain. emissive / glow: + that share of the neighbour's own emissive light / of the area glow there (light bleeding through). fg false = play plane only. With env.frame the flat band takes the rim too. Receivers are never behind the play plane","gain 0.4\u20131.5, width 1; glow \u2264 1"],["rim {line, solid, bloom}","false, 0.5, false","the rim as ONE UNBROKEN LINE (line: true; also on when solid or bloom is given; off by default: an env with only rim {width, color, gain} gets the plain albedo \xD7 color \xD7 gain rim): the share `solid` of it is the light's own colour whatever the albedo under it (an ink outline or a flat black frame px takes it too; albedo alone leaves a dotted edge), a rim px is never dithered by the grade, and it stops just under bloom.threshold, so gain is free of the bloom (bloom true = let it glow; a blooming rim slides its halo over the planes behind). Without line = albedo \xD7 color \xD7 gain only, dithered: a dotted edge wherever the edge px is dark. fg 'all' = a foreground px takes the rim against the play plane too (rope coils, caps of a fore frame in front of a lit deck), not only against the background. A rim for the planes BEHIND the play plane is baked: paint/rimbake.js bakeRim","solid 0.4\u20130.8; gain 1\u20133"],["fog.layers {bg1, bg2, bg3: {density, amount, color}}","\u2013 (the one fog curve)","a background band's own fog: density = fog.density for that band, or amount = its fog share 0..1 outright; color = one flat fog colour for it (else fog.near \u2192 fog.far). One haze step per plane [bg, rigid]","amount .2 / .45 / .7"],["occlusion {fill, key}","0.6, 0.3","how far a px's baked ao byte (paint/rimbake.js bakeOcclusion: contact and crevice darkening from the forms, on any plane) dims the fill and the key (and lamps). 0, 0 = the ao byte is ignored [rigid: a constant of the layer's own px]","fill 0.4\u20130.8, key 0.2\u20130.4"],["dof {focus, range, strength}","\u2013 (off); the middle of the play band, its half depth + .02, 0.6","depth of field on the play band and foreground ONLY: a px mixes toward the mean of its 3 \xD7 3 neighbours of the same scroll layer by strength \xD7 how far its z lies outside focus \xB1 range (full at 2 \xD7 range). Only out-of-focus px of the same layer are tapped: silhouettes stay crisp; background softness is baked into the layers, never blurred here","strength 0.4\u20130.8"]]);function Gn(e,t){let a=e&&e.loop>0?+e.loop:0;return a>0&&t>0?a/Math.max(1,Math.round(a/t)):t}var wr=(e,t)=>e&&e.loop>0?0:t;var vr=Object.freeze({lights:.02,grade:.06});function lh(e){if(!e||!e.palette)return"";let t=e.lights?+e.lights.dither:NaN,a=e.grade?+e.grade.dither:NaN,o=[];return t>vr.lights&&o.push(`lights.dither ${t} is over ${vr.lights}`),a>vr.grade&&o.push(`grade.dither ${a} is over ${vr.grade}`),o.length?`dither: ${o.join(" and ")} with a palette set: the seam between two palette entries becomes a stipple of single px across every lit surface. Keep lights.dither \u2264 ${vr.lights} and grade.dither \u2264 ${vr.grade}; steps round a lamp are cured by ramps that hold the lamp-lit tones and by lights.wobble 0.1\u20130.4, not by a wider dither.`:""}var fh=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec4 a_rect;     // x, y, w, h (view px, integers)
layout(location = 1) in vec4 a_src;      // atlas x, y, bitmap scale (0 = solid rect), unused
layout(location = 2) in vec4 a_clip;     // x0, y0, x1, y1
layout(location = 3) in vec4 a_color;    // sRGB rgb + alpha
uniform vec2 u_viewSize;
flat out vec4 v_rect;
flat out vec4 v_src;
flat out vec4 v_clip;
flat out vec4 v_color;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = a_rect.xy + a_rect.zw * c;
  v_rect = a_rect;
  v_src = a_src;
  v_clip = a_clip;
  v_color = a_color;
  gl_Position = vec4(pos / u_viewSize * 2.0 - 1.0, 0.0, 1.0);
}
`,ch=`${Ra}
flat in vec4 v_rect;
flat in vec4 v_src;
flat in vec4 v_clip;
flat in vec4 v_color;
uniform sampler2D u_atlas;   // R8, texel > 0 = set
out vec4 o;
void main() {
  vec2 p = gl_FragCoord.xy;
  if (p.x < v_clip.x || p.y < v_clip.y || p.x >= v_clip.z || p.y >= v_clip.w) discard;
  if (v_src.z > 0.0) {
    ivec2 t = ivec2(floor((p - v_rect.xy) / v_src.z)) + ivec2(v_src.xy);
    if (texelFetch(u_atlas, t, 0).r < 0.5) discard;
  }
  o = vec4(v_color.rgb * v_color.a, v_color.a);
}
`;var Ul=13,_i=Ul*4,jr=1024,u0=class{constructor(t,a,o=1024){this.width=t,this.height=a,this._cap=o,this._buf=new ArrayBuffer(o*_i),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._cx0=0,this._cy0=0,this._cx1=t,this._cy1=a,this._atlasH=256,this._atlas=new Uint8Array(jr*this._atlasH),this._entries=new WeakMap,this._shelfX=0,this._shelfY=0,this._shelfH=0,this._dirty=!0,this._warnedFull=!1,this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._texH=0,this.target=null}clear(){return this.count=0,this.unclip(),this}_next(){if(this.count===this._cap){let t=this._cap*2,a=new ArrayBuffer(t*_i);new Uint32Array(a).set(this._u),this._buf=a,this._f=new Float32Array(a),this._u=new Uint32Array(a),this._cap=t}return this.count++*Ul}_put(t,a,o,r,i,n,l,f,s){let c=this._next(),u=this._f;u[c]=t,u[c+1]=a,u[c+2]=o,u[c+3]=r,u[c+4]=i,u[c+5]=n,u[c+6]=l,u[c+7]=0,u[c+8]=this._cx0,u[c+9]=this._cy0,u[c+10]=this._cx1,u[c+11]=this._cy1;let h=s<=0?0:s>=1?255:s*255+.5|0;this._u[c+12]=(f>>16&255|f&65280|(f&255)<<16|h<<24)>>>0}rect(t,a,o,r,i,n=1){o<0&&(t+=o,o=-o),r<0&&(a+=r,r=-r);let l=Math.round(t),f=Math.round(a),s=Math.round(t+o),c=Math.round(a+r);return s>l&&c>f&&n>0&&this._put(l,f,s-l,c-f,0,0,0,i,n),this}px(t,a,o,r=1){return r>0&&this._put(Math.round(t),Math.round(a),1,1,0,0,0,o,r),this}bitmap(t,a,o,r,i,n,l=1,f=1){if(!t||l<=0||a<=0||o<=0)return this;let s=this._entries.get(t);if((!s||s.w!==a||s.h!==o)&&(s=this._add(t,a,o),!s))return this;let c=f<1?1:Math.round(f);return this._put(Math.round(r),Math.round(i),a*c,o*c,s.x,s.y,c,n,l),this}clip(t,a,o,r){return this._cx0=Math.round(t),this._cy0=Math.round(a),this._cx1=Math.round(t+o),this._cy1=Math.round(a+r),this}unclip(){return this._cx0=0,this._cy0=0,this._cx1=this.width,this._cy1=this.height,this}invalidate(t){let a=this._entries.get(t);return a&&this._copy(t,a),this}_add(t,a,o){if(a>jr||t.length<a*o)return console.warn("[ui] bitmap too large or shorter than w*h \u2014 skipped"),null;for(this._shelfX+a>jr&&(this._shelfY+=this._shelfH,this._shelfX=0,this._shelfH=0);this._shelfY+o>this._atlasH;){if(this._atlasH>=4096)return this._warnedFull||(this._warnedFull=!0,console.warn("[ui] bitmap atlas is full")),null;let i=new Uint8Array(jr*this._atlasH*2);i.set(this._atlas),this._atlas=i,this._atlasH*=2,this._dirty=!0}let r={x:this._shelfX,y:this._shelfY,w:a,h:o};return this._shelfX+=a,o>this._shelfH&&(this._shelfH=o),this._entries.set(t,r),this._copy(t,r),r}_copy(t,a){let o=this._atlas;for(let i=0;i<a.h;i++){let n=(a.y+i)*jr+a.x;for(let l=0;l<a.w;l++)o[n+l]=t[i*a.w+l]?255:0}let r=this._gl;r&&this._tex&&!this._dirty&&(r.bindTexture(r.TEXTURE_2D,this._tex),r.pixelStorei(r.UNPACK_ROW_LENGTH,jr),r.pixelStorei(r.UNPACK_SKIP_PIXELS,a.x),r.pixelStorei(r.UNPACK_SKIP_ROWS,a.y),r.texSubImage2D(r.TEXTURE_2D,0,a.x,a.y,a.w,a.h,r.RED,r.UNSIGNED_BYTE,o),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.bindTexture(r.TEXTURE_2D,null))}init(t){this._gl=t,this.target=We(t,{width:this.width,height:this.height,attachments:[{filter:t.LINEAR}]});let a=this._prog=st(t,fh,ch,"ui");t.useProgram(a.program),t.uniform1i(a.loc.u_atlas,0),t.uniform2f(a.loc.u_viewSize,this.width,this.height),this._vao=t.createVertexArray(),this._vbo=t.createBuffer(),t.bindVertexArray(this._vao),t.bindBuffer(t.ARRAY_BUFFER,this._vbo),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,_i,0),t.vertexAttribDivisor(0,1),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,_i,16),t.vertexAttribDivisor(1,1),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,4,t.FLOAT,!1,_i,32),t.vertexAttribDivisor(2,1),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.UNSIGNED_BYTE,!0,_i,48),t.vertexAttribDivisor(3,1),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),this._tex=null,this._texH=0,this._dirty=!0}_uploadAtlas(){let t=this._gl;this._tex&&this._texH!==this._atlasH&&(t.deleteTexture(this._tex),this._tex=null),this._tex?(t.bindTexture(t.TEXTURE_2D,this._tex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,jr,this._atlasH,t.RED,t.UNSIGNED_BYTE,this._atlas)):(this._tex=Wt(t,{width:jr,height:this._atlasH,internalFormat:t.R8,format:t.RED,data:this._atlas}),this._texH=this._atlasH),this._dirty=!1}flush(){let t=this._gl,a=this._prog,o=this.target,r=this.count;return this.lastCount=r,!t||!a||!o||(o.bind(),t.disable(t.BLEND),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),r===0)?0:(this._dirty&&this._uploadAtlas(),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.useProgram(a.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this._tex),t.bindVertexArray(this._vao),t.bindBuffer(t.ARRAY_BUFFER,this._vbo),t.bufferData(t.ARRAY_BUFFER,this._cap*_i,t.STREAM_DRAW),t.bufferSubData(t.ARRAY_BUFFER,0,this._u,0,r*Ul),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,r),t.bindVertexArray(null),t.disable(t.BLEND),r)}dispose(){let t=this._gl;t&&(this.target&&this.target.dispose(),this._prog&&t.deleteProgram(this._prog.program),this._vao&&t.deleteVertexArray(this._vao),this._vbo&&t.deleteBuffer(this._vbo),this._tex&&t.deleteTexture(this._tex),this.target=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._gl=null)}};var Nm=`${Ra}
#define MAX_CLS ${Ot}
uniform sampler2D u_final;     // BUF, RGBA8, LINEAR; a = scroll class / 255
uniform sampler2D u_ui;        // VIEW, RGBA8 premultiplied, LINEAR
uniform vec4 u_view;           // x, y of the view's top-left (device px, y down), scale, flip height (0 = no flip)
uniform vec2 u_bufSize;
uniform vec2 u_viewSize;
uniform vec2 u_frac[MAX_CLS];
uniform vec2 u_shake;          // displacement of the world image, view px
uniform vec3 u_zoom;           // punch-in: xy = view px of the window's top-left, z = whole factor (1 = off)
uniform int u_clsCount;
uniform int u_clsWorld;
out vec4 o;

vec2 sharp(vec2 t, float s) {
  vec2 seam = floor(t + 0.5);
  return seam + clamp((t - seam) * s, -0.5, 0.5);
}

void main() {
  vec2 fc = gl_FragCoord.xy;
  if (u_view.w > 0.0) fc.y = u_view.w - fc.y;
  vec2 v = (fc - u_view.xy) / u_view.z;            // continuous view px, (0,0) = top-left
  // Where the world image is sampled. Device pixels the shake pulls in from outside the view show
  // what the view's outermost device pixel shows (the edge repeats; the pad row is not used for
  // this: at a scene boundary it lies outside the baked layers).
  float zs = u_view.z * u_zoom.z;                  // device px per px of the world image
  vec2 edge = vec2(0.5 / zs);
  vec2 vw = clamp(u_zoom.xy + (v - u_shake) / u_zoom.z, edge, u_viewSize - edge);
  ivec2 hi = ivec2(u_bufSize) - 1;
  // nearest class whose own shifted sample really is of that class
  vec2 hitTs = vec2(0.0), weakTs = vec2(0.0), worldTs = vec2(0.0);
  bool found = false, weak = false;
  for (int i = 0; i < MAX_CLS; i++) {
    if (i >= u_clsCount) break;
    vec2 ts = sharp(vw + u_frac[i], zs);
    int c = int(texelFetch(u_final, clamp(ivec2(floor(ts)) + 1, ivec2(0), hi), 0).a * 255.0 + 0.5);
    if (i == u_clsWorld) worldTs = ts;
    if (c == i) { hitTs = ts; found = true; break; }
    if (c > i) { weakTs = ts; weak = true; }              // class i is absent here: something farther shows
  }
  // Disocclusion (a farther layer's own sample is hidden behind a nearer one in the buffer):
  // show what lies beside the occluder's edge in the occluder's own frame \u2014 the sample of the
  // FARTHEST class that still saw through to something farther \u2014 instead of smearing the occluder.
  vec2 ts = found ? hitTs : weak ? weakTs : worldTs;
  vec3 col = textureLod(u_final, (ts + 1.0) / u_bufSize, 0.0).rgb;
  vec4 ui = textureLod(u_ui, sharp(v, u_view.z) / u_viewSize, 0.0);
  o = vec4(col * (1.0 - ui.a) + ui.rgb, 1.0);
}
`;function uh(e,t,a){let o=st(e,Lt,Nm,"present"),r=o.loc;e.useProgram(o.program),e.uniform1i(r.u_final,0),e.uniform1i(r.u_ui,1),e.uniform2f(r.u_bufSize,a.width,a.height),e.uniform2f(r.u_viewSize,t.width,t.height);let i=Wt(e,{width:1,height:1,data:new Uint8Array([0,0,0,0])}),n=new Float32Array(Ot*2),l=new Float32Array(Ot*2),f=new Float32Array(4),s=new Float32Array(2),c=new Float32Array([0,0,1]),u={scale:1,x:0,y:0,w:t.width,h:t.height,canvasW:0,canvasH:0,integer:!0};function h(d,p,x,m,_,R,g,w,M,b){e.disable(e.BLEND),e.useProgram(o.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,d),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,p||i),f[0]=_,f[1]=R,f[2]=g,f[3]=w,e.uniform4fv(r.u_view,f),e.uniform2fv(r.u_frac,m),s[0]=M,s[1]=b,e.uniform2fv(r.u_shake,s),e.uniform3fv(r.u_zoom,c),e.uniform1i(r.u_clsCount,x.count),e.uniform1i(r.u_clsWorld,x.world),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3)}return{layout:u,zoom:c,setZoom(d,p=t.width/2,x=t.height/2){let m=Math.min(8,Math.max(1,Math.round(+d||1))),_=t.width/m,R=t.height/m;c[2]=m,c[0]=m>1?Math.min(Math.floor(t.width-_),Math.max(0,Math.round(p-_/2))):0,c[1]=m>1?Math.min(Math.floor(t.height-R),Math.max(0,Math.round(x-R/2))):0},render(d,p,x,m,_,R,g,w,M){let b=R>0?R:Math.floor(Math.min(m/t.width,_/t.height));b<1&&(b=Math.min(m/t.width,_/t.height));let D=Number.isInteger(b),J=Math.round(t.width*b),F=Math.round(t.height*b),C=Math.floor((m-J)/2),T=Math.floor((_-F)/2);u.scale=b,u.x=C,u.y=T,u.w=J,u.h=F,u.canvasW=m,u.canvasH=_,u.integer=D;let S=b*c[2];for(let K=0;K<x.count*2;K++){let te=w?x.frac[K]:0;n[K]=D?Math.round(te*S)/S:te}e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,m,_),e.disable(e.SCISSOR_TEST),e.clearBufferfv(e.COLOR,0,g),e.enable(e.SCISSOR_TEST),e.scissor(Math.max(0,C),Math.max(0,_-T-F),J,F);let z=M?M[0]:0,j=M?M[1]:0;D&&(z=Math.round(z*b)/b,j=Math.round(j*b)/b),h(d,p,x,n,C,T,b,_,z,j),e.disable(e.SCISSOR_TEST)},compose(d,p,x,m){m.bind(),h(d,p,x,l,0,0,1,0,0,0)},dispose(){e.deleteProgram(o.program),e.deleteTexture(i)}}}var Mr=176,hh=192,h0=class{constructor(t,a){this.w=t|0,this.h=a|0,this.albedo=new Uint8Array(this.w*this.h*4),this.aux=new Uint8Array(this.w*this.h*4),this.zb=co(js.SURFACE),this.occ=0,this.emis=0,this.nx=128,this.ny=128,this.ztest=!0,this.mat=null,this.matId=0,this.ao=0,this.rejected=0,this.view=null}brush(t){return t.z!==void 0&&(this.zb=t.z>=du?255:co(t.z)),t.occ!==void 0&&(this.occ=t.occ&255),t.emis!==void 0&&(this.emis=t.emis&255),t.nx!==void 0&&(this.nx=Math.round(t.nx*127+128)),t.ny!==void 0&&(this.ny=Math.round(t.ny*127+128)),t.ztest!==void 0&&(this.ztest=t.ztest),t.mat!==void 0&&(this.matId=zn(t.mat)),t.ao!==void 0&&(this.ao=t.ao<0?0:t.ao>255?255:t.ao|0),(this.matId!==0||this.ao!==0)&&!this.mat&&(this.mat=new Uint8Array(this.w*this.h*2)),this}needMat(){return this.mat||(this.mat=new Uint8Array(this.w*this.h*2))}inside(t,a){return t>=0&&a>=0&&t<this.w&&a<this.h}has(t,a){return t>=0&&a>=0&&t<this.w&&a<this.h&&this.aux[(a*this.w+t)*4]!==0}zAt(t,a){return t>=0&&a>=0&&t<this.w&&a<this.h?this.aux[(a*this.w+t)*4]:0}colorAt(t,a){if(!this.inside(t,a))return 0;let o=(a*this.w+t)*4;return this.albedo[o]<<16|this.albedo[o+1]<<8|this.albedo[o+2]}isEdge(t,a,o,r){return this.has(t,a)&&!this.has(t+o,a+r)}matAt(t,a){return this.mat&&t>=0&&a>=0&&t<this.w&&a<this.h?this.mat[(a*this.w+t)*2]:0}aoAt(t,a){return this.mat&&t>=0&&a>=0&&t<this.w&&a<this.h?this.mat[(a*this.w+t)*2+1]:0}clearAbove(t,a,o=8){let r=0;for(;r<o&&!this.has(t,a-1-r);)r++;return r}put(t,a,o){if(t|=0,a|=0,t<0||a<0||t>=this.w||a>=this.h)return;let r=(a*this.w+t)*4,i=this.aux[r];if(this.ztest&&i!==0&&i<this.zb){this.rejected++;return}let n=this.albedo,l=this.aux;n[r]=o>>16&255,n[r+1]=o>>8&255,n[r+2]=o&255,n[r+3]=this.occ,l[r]=this.zb,l[r+1]=this.emis,l[r+2]=this.nx,l[r+3]=this.ny;let f=this.mat;f!==null&&(f[r>>1]=this.matId,f[(r>>1)+1]=this.ao)}tint(t,a,o){if(!this.has(t,a))return;let r=(a*this.w+t)*4;this.albedo[r]=o>>16&255,this.albedo[r+1]=o>>8&255,this.albedo[r+2]=o&255}setEmis(t,a,o){this.has(t,a)&&(this.aux[(a*this.w+t)*4+1]=o&255)}setNormal(t,a,o,r){if(!this.has(t,a))return;let i=(a*this.w+t)*4;this.aux[i+2]=Math.round(o*127+128),this.aux[i+3]=Math.round(r*127+128)}setMat(t,a,o){if(!this.has(t,a))return;let r=zn(o);r===0&&!this.mat||(this.needMat()[(a*this.w+t)*2]=r)}setAo(t,a,o,r=!1){if(!this.has(t,a))return;let i=o<0?0:o>255?255:o|0;if(i===0&&!this.mat)return;let n=this.needMat(),l=(a*this.w+t)*2+1;n[l]=r&&n[l]>i?n[l]:i}erase(t,a){if(!this.inside(t,a))return;let o=(a*this.w+t)*4;this.albedo[o]=this.albedo[o+1]=this.albedo[o+2]=this.albedo[o+3]=0,this.aux[o]=this.aux[o+1]=0,this.aux[o+2]=this.aux[o+3]=128,this.mat&&(this.mat[o>>1]=0,this.mat[(o>>1)+1]=0)}clear(){return this.albedo.fill(0),this.aux.fill(0),this.mat&&this.mat.fill(0),this}rect(t,a,o,r,i){t|=0,a|=0,o|=0,r|=0;let n=Math.max(0,t),l=Math.max(0,a),f=Math.min(this.w,t+o),s=Math.min(this.h,a+r);for(let c=l;c<s;c++)for(let u=n;u<f;u++)this.put(u,c,i);return this}hline(t,a,o,r){if(a<t){let i=t;t=a,a=i}for(let i=t|0;i<=(a|0);i++)this.put(i,o,r);return this}vline(t,a,o,r){if(o<a){let i=a;a=o,o=i}for(let i=a|0;i<=(o|0);i++)this.put(t,i,r);return this}line(t,a,o,r,i,n=1){if(!(n>=0&&n<=1024))throw new RangeError(`PixelBuf.line(x0, y0, x1, y1, color, width): width ${n} is not a px width (r.batch.line takes width, color; PixelBuf.line takes color, width)`);if(!Number.isFinite(t+a+o+r))throw new RangeError(`PixelBuf.line: endpoint not a finite number (${t}, ${a}) \u2192 (${o}, ${r})`);if(n>1.5)return this.capsule(t,a,o,r,n/2,n/2,i);t=Math.round(t),a=Math.round(a),o=Math.round(o),r=Math.round(r);let l=Math.abs(o-t),f=-Math.abs(r-a),s=t<o?1:-1,c=a<r?1:-1,u=l+f;for(;this.put(t,a,i),!(t===o&&a===r);){let h=2*u;h>=f&&(u+=f,t+=s),h<=l&&(u+=l,a+=c)}return this}disc(t,a,o,r){return this.ellipse(t,a,o,o,r)}ellipse(t,a,o,r,i){if(o<=0||r<=0)return this;if(!(o<=4096&&r<=4096))throw new RangeError(`PixelBuf.ellipse: radius ${Math.max(o,r)} (a colour passed as a size?)`);let n=Math.max(0,Math.floor(t-o)),l=Math.min(this.w-1,Math.ceil(t+o)),f=Math.max(0,Math.floor(a-r)),s=Math.min(this.h-1,Math.ceil(a+r));for(let c=f;c<=s;c++)for(let u=n;u<=l;u++){let h=(u+.5-t)/o,d=(c+.5-a)/r;h*h+d*d<=1&&this.put(u,c,i)}return this}ellipseRot(t,a,o,r,i,n){if(o<=0||r<=0)return this;let l=Math.cos(i),f=Math.sin(i);if(!(o<=4096&&r<=4096))throw new RangeError(`PixelBuf.ellipseRot: radius ${Math.max(o,r)} (a colour passed as a size?)`);let s=Math.sqrt(o*o*l*l+r*r*f*f),c=Math.sqrt(o*o*f*f+r*r*l*l),u=Math.max(0,Math.floor(a-c)),h=Math.min(this.h-1,Math.ceil(a+c)),d=Math.max(0,Math.floor(t-s)),p=Math.min(this.w-1,Math.ceil(t+s));for(let x=u;x<=h;x++)for(let m=d;m<=p;m++){let _=m+.5-t,R=x+.5-a,g=(_*l+R*f)/o,w=(-_*f+R*l)/r;g*g+w*w<=1&&this.put(m,x,n)}return this}paintRotated(t,a,o,r,i,n){let l=Math.cos(o),f=Math.sin(o),s=Math.abs(r*l)+Math.abs(i*f),c=Math.abs(r*f)+Math.abs(i*l),u=Math.max(0,Math.floor(t-s)),h=Math.min(this.w-1,Math.ceil(t+s)),d=Math.max(0,Math.floor(a-c)),p=Math.min(this.h-1,Math.ceil(a+c));for(let x=d;x<=p;x++)for(let m=u;m<=h;m++){let _=m+.5-t,R=x+.5-a,g=_*l+R*f,w=-_*f+R*l;if(g<-r||g>r||w<-i||w>i)continue;let M=n(g,w,m,x);M>=0&&this.put(m,x,M)}return this}capsule(t,a,o,r,i,n,l){let f=Math.max(i,n);if(!(f<=4096))throw new RangeError(`PixelBuf.capsule: radius ${f} (a colour passed as a size?)`);let s=Math.max(0,Math.floor(Math.min(t,o)-f)),c=Math.min(this.w-1,Math.ceil(Math.max(t,o)+f)),u=Math.max(0,Math.floor(Math.min(a,r)-f)),h=Math.min(this.h-1,Math.ceil(Math.max(a,r)+f)),d=o-t,p=r-a,x=d*d+p*p||1e-6;for(let m=u;m<=h;m++)for(let _=s;_<=c;_++){let R=_+.5-t,g=m+.5-a,w=(R*d+g*p)/x;w=w<0?0:w>1?1:w;let M=R-d*w,b=g-p*w,D=i+(n-i)*w;M*M+b*b<=D*D&&this.put(_,m,l)}return this}poly(t,a){let o=t.length;if(o<3)return this;let r=1/0,i=-1/0;for(let s of t)s[1]<r&&(r=s[1]),s[1]>i&&(i=s[1]);let n=Math.max(0,Math.floor(r)),l=Math.min(this.h-1,Math.ceil(i)),f=[];for(let s=n;s<=l;s++){let c=s+.5;f.length=0;for(let u=0,h=o-1;u<o;h=u++){let d=t[u][1],p=t[h][1];(d<=c&&p>c||p<=c&&d>c)&&f.push(t[u][0]+(c-d)/(p-d)*(t[h][0]-t[u][0]))}f.sort((u,h)=>u-h);for(let u=0;u+1<f.length;u+=2){let h=Math.ceil(f[u]-.5),d=Math.floor(f[u+1]-.5);for(let p=h;p<=d;p++)this.put(p,s,a)}}return this}tri(t,a,o,r,i,n,l){return this.poly([[t,a],[o,r],[i,n]],l)}strip(t,a,o){let r=t.length;for(let i=0;i+1<r;i++){let n=i/(r-1),l=(i+1)/(r-1),f=typeof a=="function"?a(n):a,s=typeof a=="function"?a(l):a,c=typeof o=="function"?o(n,t[i][0],t[i][1]):o;f<=1.5&&s<=1.5?this.line(t[i][0],t[i][1],t[i+1][0],t[i+1][1],c,1):this.capsule(t[i][0],t[i][1],t[i+1][0],t[i+1][1],f/2,s/2,c)}return this}paintRect(t,a,o,r,i){let n=Math.max(0,t|0),l=Math.max(0,a|0),f=Math.min(this.w,t+o|0),s=Math.min(this.h,a+r|0);for(let c=l;c<s;c++)for(let u=n;u<f;u++){let h=i(u,c);h>=0&&this.put(u,c,h)}return this}recolorRect(t,a,o,r,i){let n=Math.max(0,t|0),l=Math.max(0,a|0),f=Math.min(this.w,t+o|0),s=Math.min(this.h,a+r|0),c=this.albedo,u=this.aux,h=this.w;for(let d=l;d<s;d++)for(let p=n;p<f;p++){let x=(d*h+p)*4;if(u[x]===0)continue;let m=i(p,d,c[x]<<16|c[x+1]<<8|c[x+2]);m>=0&&(c[x]=m>>16&255,c[x+1]=m>>8&255,c[x+2]=m&255)}return this}computeNormals(t,a,o,r,i=2,n=10){let l=Math.max(0,t|0),f=Math.max(0,a|0),s=Math.min(this.w,t+o|0),c=Math.min(this.h,a+r|0),u=this.aux,h=this.w,d=this.h;for(let p=f;p<c;p++)for(let x=l;x<s;x++){let m=(p*h+x)*4,_=u[m];if(_===0)continue;let R=0,g=0;for(let M=-i;M<=i;M++)for(let b=-i;b<=i;b++){if(b===0&&M===0)continue;let D=x+b,J=p+M,F=!0;if(D>=0&&J>=0&&D<h&&J<d){let C=u[(J*h+D)*4];F=C===0||C>_+n}if(F){let C=1/Math.hypot(b,M);R+=b*C*C,g+=M*C*C}}let w=Math.hypot(R,g);if(w>1e-4){let M=Math.min(1,w/i)/w;u[m+2]=Math.round(R*M*127+128),u[m+3]=Math.round(g*M*127+128)}}return this}blit(t,a,o,r={}){let i=!!r.flipX,n=r.zShift|0,l=t.mat,f=l?this.needMat():this.mat;for(let s=0;s<t.h;s++){let c=s+o;if(!(c<0||c>=this.h))for(let u=0;u<t.w;u++){let h=(i?t.w-1-u:u)+a;if(h<0||h>=this.w)continue;let d=(s*t.w+u)*4,p=t.aux[d];if(p===0)continue;let x=Math.max(1,Math.min(255,p+n)),m=(c*this.w+h)*4,_=this.aux[m];_!==0&&_<x||(this.albedo[m]=t.albedo[d],this.albedo[m+1]=t.albedo[d+1],this.albedo[m+2]=t.albedo[d+2],this.albedo[m+3]=t.albedo[d+3],this.aux[m]=x,this.aux[m+1]=t.aux[d+1],this.aux[m+2]=i?256-t.aux[d+2]:t.aux[d+2],this.aux[m+3]=t.aux[d+3],f&&(f[m>>1]=l?l[d>>1]:0,f[(m>>1)+1]=l?l[(d>>1)+1]:0))}}return this}toLayer(t,a,o=[1,1],r=0,i=0){let n={name:t,z:a,parallax:o,x:r,y:i,width:this.w,height:this.h,albedo:this.albedo,aux:this.aux};return this.mat&&(n.mat=this.mat),n}};var ql={high:16,med:12,low:8},Bm=e=>Math.min(16,Math.max(4,Math.round(8*e))),_h=24,Xn=16,dh=1,jl=e=>Math.round(e.Z.SURFACE*255)+1,wy=jl(qa),ho=e=>Number.isInteger(e)?e.toFixed(1):String(e),Um=(Mr-24)/255,Hl=(Mr+24)/255,Hr=64,jn=8,qm=e=>Math.min(48,Math.max(6,Math.round(24*e)));function mh(e,t,a,o,r,i,n,l,f,s){if(o=Math.max(0,o|0),r=Math.max(0,r|0),i=Math.min(t,i|0),n=Math.min(a,n|0),i<=o||n<=r)return 0;let c=Mr-24,u=Mr+24,h=0;for(let d=r;d<n;d++)for(let p=o,x=(d*t+o)*2+1;p<i;p++,x+=2)e[x]<128&&(e[x]=0);for(let d=0;d<2;d++){let p=d===0,x=p?r:o,m=p?n:i,_=Math.max(0,(p?o:r)-l-1),R=Math.min(p?t:a,(p?i:n)+l+1),g=p?o:r,w=p?i:n,M=p?2:2*t;for(let b=x;b<m;b++){let D=-1,J=0;for(let F=_,C=p?(b*t+_)*2:(_*t+b)*2;F<R;F++,C+=M){let T=e[C+1];if(T<128)continue;let S=e[C],z=T>=c&&T<=u&&S>=f&&S<=s;if(z&&D>=0&&F-D>1&&F-D-1<=l)for(let j=Math.max(D+1,g),K=C-(F-j)*M;j<F&&j<w;j++,K+=M){let te=e[K];e[K+1]!==Hr&&Math.abs(te-S)<=jn&&Math.abs(te-J)<=jn&&(e[K+1]=Hr,h++)}z?(D=F,J=S):D=-1}}}return h}var ph=72,kr=new Int32Array(4096);function xh(e,t,a,o,r,i,n,l,f,s){o=Math.max(0,o|0),r=Math.max(0,r|0),i=Math.min(t,i|0),n=Math.min(a,n|0);let c=t,u=a,h=0,d=0,p=t,x=a,m=0,_=0,R=0,g=Mr-24,w=Mr+24,M=2*jn,b=o>0?o:-1,D=r>0?r:-1,J=i<t?i-1:-1,F=n<a?n-1:-1;for(let C=r;C<n;C++)for(let T=o,S=(C*t+o)*2;T<i;T++,S+=2){let z=e[S+1],j=e[S];if(z>=128||(z&2)!==0||j<l||j>f)continue;let K=T>0&&e[S-1]<128&&(e[S-1]&2)!==0||C>0&&e[S-2*t+1]<128&&(e[S-2*t+1]&2)!==0;if(K&&z!==ph&&T!==b&&T!==J&&C!==D&&C!==F){e[S+1]=z|2,T<p&&(p=T),C<x&&(x=C),T>=m&&(m=T+1),C>=_&&(_=C+1);continue}let te=0,Q=0,le=K,se=j,re=j;for(kr[Q++]=S>>1,e[S+1]=z|1;te<Q;){let k=kr[te++],N=k%t,H=(k-N)/t;for(let $=0;$<4;$++){let A=$===0?N-1:$===1?N+1:N,U=$===2?H-1:$===3?H+1:H;if(A<0||U<0||A>=t||U>=a){le=!0;continue}let B=U*t+A,Y=B*2,q=e[Y+1],W=e[Y];if(W<l||W>f||(q>=128?q<g||q>w:(q&2)!==0)){le=!0;continue}if(q<128){if((q&1)!==0||le&&q===0)continue;if(Q>=kr.length){let ie=new Int32Array(kr.length*2);ie.set(kr),kr=ie}kr[Q++]=B,e[Y+1]=q|1}W<se?se=W:W>re&&(re=W),re-se>M&&(le=!0)}}if(!le){let k=-1;for(let N=0;N<Q;N++){let H=kr[N];(e[H*2+1]&252)!==Hr&&(k<0||H<k)&&(k=H)}le=k<0||re-e[k*2]>jn||e[k*2]-se>jn,le||(R+=Q)}for(let k=0;k<Q;k++){let N=kr[k],H=N*2+1,$=e[H]&252,A=$===Hr?Hr:le?0:ph,U=N%t,B=(N-U)/t;e[H]=A|2,U<p&&(p=U),B<x&&(x=B),U>=m&&(m=U+1),B>=_&&(_=B+1),A!==$&&(U<c&&(c=U),B<u&&(u=B),U>=h&&(h=U+1),B>=d&&(d=B+1))}}for(let C=x;C<_;C++)for(let T=p,S=(C*t+p)*2+1;T<m;T++,S+=2){let z=e[S];z<128&&(z&2)!==0&&(e[S]=z&252)}return s&&(s[0]=c,s[1]=u,s[2]=h,s[3]=d),R}var Gm=(Mr+hh)/2/255,Gl=[.95,.688,.627,.579,.537,.497,.458,.416,.369,.308,.06];function Xm(e){let t=Math.min(1,Math.max(0,e))*10,a=Math.min(9,Math.floor(t));return Gl[a]+(Gl[a+1]-Gl[a])*(t-a)}var Xl=e=>`(${e} > ${ho((Hr-24)/255)} && ${e} < ${ho((Hr+24)/255)})`,jm=`
float parallaxOf(float z) { return PARALLAX_OF(z); }`,Hm=e=>`z >= ${ho(e.playMin-.004)} && z <= ${ho(e.playMax+.02)}`,Wm=(e,t)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_map;     // world px: r = z byte, g = occluder opacity (${Hr} / 255: a slot)
uniform vec2 u_toLight;
out vec4 o_color;
// x = what casts at q (a solid's opacity; a slot as a form caster), y = what is there (a solid's opacity, the slot mark, 0)
vec2 castAt(ivec2 q) {
  vec2 t = texelFetch(u_map, q, 0).rg;
  float z = t.r;
  if (t.g >= 0.5) { float a = (${e}) ? t.g : 0.0; return vec2(a, a); }
  return ${Xl("t.g")} ? vec2(${ho(Mr/255)}, t.g) : vec2(0.0);
}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), hi = textureSize(u_map, 0) - 1;
  vec2 own = castAt(ip);
  float m = own.x;
  for (int j = 1; j < ${t}; j++) {
    if (m > ${ho(Hl)}) break;
    m = max(m, castAt(clamp(ip + ivec2(floor(u_toLight * float(j) + 0.5)), ivec2(0), hi)).x);
  }
  o_color = vec4(m, own.y, 0.0, 1.0);
}`,$m=(e,t)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_gAlbedo;  // a = occluder opacity
uniform sampler2D u_gAux;     // r = z byte
uniform sampler2D u_mapOcc;   // world px: g = the scene's own solid
uniform ivec4 u_mapRect;      // xy: map texel = buffer px + xy, zw = map size - 1 (z < 0: no caster map)
uniform vec2 u_toLight;
out vec4 o_color;
float solidAt(ivec2 q, ivec2 hi) {
  if (u_mapRect.z >= 0) { if (q.x < 0 || q.y < 0 || q.x > hi.x || q.y > hi.y) return 0.0; }
  else q = clamp(q, ivec2(0), hi);
  float z = texelFetch(u_gAux, q, 0).r, a = texelFetch(u_gAlbedo, q, 0).a;
  if (!(${e} && a >= 0.5)) return 0.0;
  if (u_mapRect.z >= 0 && texelFetch(u_mapOcc, clamp(q + u_mapRect.xy, ivec2(0), u_mapRect.zw), 0).g > 0.5) return 0.0;
  return a;
}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), hi = textureSize(u_gAux, 0) - 1;
  float own = solidAt(ip, hi), m = own;
  for (int j = 1; j < ${t}; j++) {
    if (m > ${ho(Hl)}) break;
    m = max(m, solidAt(ip + ivec2(floor(u_toLight * float(j) + 0.5)), hi));
  }
  o_color = vec4(m, own, 0.0, 1.0);
}`,Vm=(e,t,a,o)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define STEPS ${e}
#define NEAR ${e>=12?8:4}
uniform sampler2D u_gAux;     // r = z byte, g = emissive, ba = normal
uniform sampler2D u_occ;      // the FRAME's play-plane solids, dilated (r = within ${o} px toward the light, g = here)
uniform sampler2D u_map;      // WORLD px, the scene's play layer: r = z byte, g = occluder opacity
uniform sampler2D u_mapOcc;   // WORLD px, the scene's solids dilated like u_occ (g under 0.5: 0, or the mark of a slot in a form caster)
uniform ivec4 u_mapRect;      // xy: map texel = buffer px + xy, zw = map size - 1 (z < 0: no caster map)
uniform vec2  u_camera;       // integer world px of buffer pixel (1,1)
uniform vec2  u_toLight;      // unit vector receiver -> light (screen space, y down)
uniform vec4  u_shadow;       // x shadowLength, y bias, z slack, w softness
uniform vec4  u_range;        // x maxDist, y casterMin, z fadeZ0, w fadeZ1
uniform float u_strength;     // shadow strength
uniform float u_clampZ;       // casters nearer than this cast as if they were at this depth
uniform vec4  u_cookie;       // x 1/scale, y contrast, z threshold, w edge softness
uniform vec4  u_drift;        // xy = drift of octave A, zw = drift of octave B (noise units)
uniform vec4  u_cast;         // x march px (0 = off), y floor, z spread (tan), w cookie strength on far layers
uniform vec2  u_soak;         // px of own body above a solid receiver: x = still lit, y = still half tone
uniform vec3  u_castFar;      // x umbra floor far from the caster, y / z = caster distances (px) of the two steps toward it
uniform float u_castTop;      // px marched from the lit top of a slab (<= u_cast.x)
uniform vec2  u_form;         // x = px a form caster (occ OCC_CAST) throws its shadow, y = 1: every solid is one (cast.self false)
uniform float u_formRun;      // px of shadow a form caster throws per px of its own body along the light (0 = no such limit)
uniform float u_actor;        // px a mover (a frame px that is not the play layer's own) throws its shadow (1e4 = no cap)
uniform vec4  u_cloud;        // x = 1: the cookie is CLOUD SHADOW, y = aspect on the play plane, z = on the planes behind, w = half-tone band (noise units)
out vec4 o_color;

${jm}
${pr}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll
uniform vec2  u_clsPar[MAX_CLS];      // per scroll class: parallax
// a solid of the masks that keeps its own light (the OCC_CAST band of occluder opacity, or every solid)
bool isForm(float v) { return v > 0.5 && (u_form.y > 0.5 || (v > ${ho(Um)} && v < ${ho(Hl)})); }
// the BODY of a form caster: its solid px, and the marks painted on it (the mask's slots: no solids, yet part of it)
bool isBody(float v) { return isForm(v) || ${Xl("v")}; }

uint hashu(ivec2 p) {
  uint h = (uint(p.x) * 0x27d4eb2du) ^ (uint(p.y) * 0x165667b1u);
  h ^= h >> 15; h *= 0x2c1b3c6du; h ^= h >> 12; h *= 0x297a2d39u; h ^= h >> 15;
  return h;
}
float h21(ivec2 p) { return float(hashu(p) >> 8) * (1.0 / 16777216.0); }
float vnoise(vec2 p) {
  ivec2 i = ivec2(floor(p)); vec2 u = fract(p); u = u * u * (3.0 - 2.0 * u);
  return mix(mix(h21(i), h21(i + ivec2(1, 0)), u.x), mix(h21(i + ivec2(0, 1)), h21(i + ivec2(1, 1)), u.x), u.y);
}
float cellF1(vec2 p) {            // distance to the nearest feature point, in cell units
  ivec2 i = ivec2(floor(p)); vec2 u = fract(p); float d = 8.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 c = i + ivec2(x, y);
    vec2 o = vec2(float(x), float(y)) + vec2(h21(c), h21(c + ivec2(7919, 104729))) - u;
    d = min(d, dot(o, o));
  }
  return sqrt(d);
}

float cookie(vec2 cp) {
  vec2 q = cp * u_cookie.x;
  // domain warp \u2192 irregular patches; cell flecks break their rims into leaf-gap dapples
  vec2 wv = vec2(vnoise(q * 1.9 + u_drift.zw + 13.1), vnoise(q * 1.9 - u_drift.zw + 71.9)) - 0.5;
  float n = 0.58 * vnoise(q + wv * 0.9 + u_drift.xy) + 0.28 * vnoise(q * 2.3 - wv * 0.7 + u_drift.zw)
          + 0.14 * vnoise(q * 5.3 + u_drift.xy * 2.1);
  float cell = cellF1(q * 6.5 + wv * 2.5 + u_drift.zw * 2.3);
  float m = n + (0.38 - cell) * 0.20;
  float c = smoothstep(u_cookie.z - u_cookie.w, u_cookie.z + u_cookie.w, m);
  return 1.0 - u_cookie.y * (1.0 - c);
}

// CLOUD SHADOW at the layer position lp of a px (see the header): large masses in two flat levels, translated by
// whole px. behind: a plane behind the play plane shows the field at its own scale and speed (\xD7 its parallax).
float cloudCookie(vec2 lp, vec2 par, bool behind, int c) {
  float pk = behind ? clamp(par.x, 0.2, 1.0) : 1.0;
  vec2 p = lp - floor(u_drift.xy * pk);
  vec2 q = vec2(p.x, p.y * (behind ? u_cloud.z : u_cloud.y)) * (u_cookie.x / pk) + float(c) * vec2(7.31, 3.17);
  float n = 0.60 * vnoise(q) + 0.27 * vnoise(q * 2.07 + 17.3) + 0.13 * vnoise(q * 4.3 + 41.7);
  float lv = n >= u_cookie.z + u_cloud.w ? 1.0 : n >= u_cookie.z - u_cloud.w ? 0.5 : 0.0;
  return 1.0 - u_cookie.y * (1.0 - lv);
}

// One caster of the depth-offset shadow: depth zo at t px toward the light \u2192 0..1 (far-end ramp included).
float occl(float zo, float z, float t, bool solid) {
  float gap = z - max(zo, u_clampZ);                       // front decoration casts like an actor would
  if (zo < u_range.y || gap <= u_shadow.y) return 0.0;     // framing fg / empty / not nearer
  // dressing that sits ON a slab (tufts, lips at FRONT depth) shades the slab's hidden top, not its face
  if (solid && zo < u_clampZ - 0.002) return 0.0;
  float reach = gap * u_shadow.x;                          // this occluder's shadow length
  // far-end ramp: at least 4 px wide when soft, so the half-tone band below is \u2265 2 px
  float w = u_shadow.w > 0.0 ? max(4.0, u_shadow.w * (2.0 + 0.6 * reach)) : 1.0e-3;
  return clamp((reach + u_shadow.z - t) / w, 0.0, 1.0);
}

// Depth-offset shadow, 0 = lit \u2026 1 = shadowed, resolved to {0, 0.5, 1} (no dither).
float shadowTerm(ivec2 ip, float z, ivec2 size, bool solid) {
  float len = u_shadow.x;
  float maxT = min((z - u_range.y) * len + u_shadow.z, u_range.x);
  if (maxT < 1.0) return 0.0;
  bool hasMap = u_mapRect.z >= 0;
  float sh = 0.0;
  for (int i = 0; i < STEPS; i++) {
    // every pixel of the first NEAR px, then spreading out to maxT
    float k = float(i - NEAR + 1) / float(STEPS - NEAR);
    float t = i < NEAR ? float(i + 1) : float(NEAR) + (maxT - float(NEAR)) * k * sqrt(k);
    if (t > maxT) break;
    ivec2 q = ip + ivec2(floor(u_toLight * t + 0.5));
    if (hasMap) {
      // the scene's own casters, at the tap's world position (the same at every camera) \u2026
      float zm = texelFetch(u_map, clamp(q + u_mapRect.xy, ivec2(0), u_mapRect.zw), 0).r;
      sh = max(sh, occl(zm, z, t, solid));
      // \u2026 and whatever the frame drew there (actors, moving props); nothing outside the buffer. A px that is not the
      // play layer's own is a MOVER: it shades no farther than u_actor px
      if (q.x >= 0 && q.y >= 0 && q.x < size.x && q.y < size.y) {
        float zf = texelFetch(u_gAux, q, 0).r;
        if (t <= u_actor || abs(zf - zm) < 0.002) sh = max(sh, occl(zf, z, t, solid));
      }
    } else sh = max(sh, occl(texelFetch(u_gAux, clamp(q, ivec2(0), size - 1), 0).r, z, t, solid));   // z byte / 255 = z; 0 = empty
  }
  return sh < 0.25 ? 0.0 : sh < 0.75 ? 0.5 : 1.0;
}

// Play-plane solids at buffer px q: x = any solid within ${o} px toward the light, y = solid here. The scene's
// own from the world mask (exists outside the view too), the frame's from u_occ (inside the buffer only).
vec2 occAt(ivec2 q, ivec2 hi) {
  if (u_mapRect.z < 0) return texelFetch(u_occ, clamp(q, ivec2(0), hi), 0).rg;
  vec2 o = texelFetch(u_mapOcc, clamp(q + u_mapRect.xy, ivec2(0), u_mapRect.zw), 0).rg;
  if (q.x >= 0 && q.y >= 0 && q.x <= hi.x && q.y <= hi.y) o = max(o, texelFetch(u_occ, q, 0).rg);
  return o;
}
// The same for a CASTER d px from its receiver: with a caster map the frame's own solids (u_occ: the movers) count
// only within u_actor px.
float casterAt(ivec2 q, ivec2 hi, float d) {
  if (u_mapRect.z < 0) return texelFetch(u_occ, clamp(q, ivec2(0), hi), 0).r;
  float o = texelFetch(u_mapOcc, clamp(q + u_mapRect.xy, ivec2(0), u_mapRect.zw), 0).r;
  if (d <= u_actor && q.x >= 0 && q.y >= 0 && q.x <= hi.x && q.y <= hi.y) o = max(o, texelFetch(u_occ, q, 0).r);
  return o;
}

// The exact px from a march sample to the caster its dilated value saw (0 \u2026 ${o-1}; a solid, or a slot of a form
// caster): the march steps ${o} px at a time, so without it the distance to a caster would depend on where in a
// stride the receiver sits.
float aheadTo(ivec2 q, ivec2 hi) {
  for (int j = 0; j < ${o}; j++) { float v = occAt(q + ivec2(floor(u_toLight * float(j) + 0.5)), hi).y; if (v > 0.5 || ${Xl("v")}) return float(j); }
  return float(${o-1});
}

// Does the FORM CASTER a march sample saw at q (dilated: its face is aheadTo px on) shade a receiver t px from q?
// Only within u_form.x px of its face, and (unless it is a cover) only as far as its own body runs along the light \xD7
// u_formRun: the body must go on for (distance / u_formRun) px behind that face, or, where the face is the body's
// foot, straight above it. Looked at px by px up to ${Xn} px, in ${Xn} even
// steps past that (a slot narrower than a step does not end a long body).
bool formHit(ivec2 q, ivec2 hi, float t) {
  float a = aheadTo(q, hi), d = t + a;
  if (d > u_form.x) return false;
  if (u_formRun <= 0.0 || u_form.y > 0.5) return true;
  if (occAt(q + ivec2(floor(u_toLight * a + 0.5)), hi).y > ${ho(Gm)}) return true;   // a cover: the plain sweep
  float need = d / u_formRun;
  if (need <= 1.0) return true;
  float st = max(1.0, ceil(need / ${ho(Xn)}));
  bool along = true;
  for (int j = 1; j <= ${Xn}; j++) {
    float r = float(j) * st;
    if (r >= need) break;
    if (!isBody(occAt(q + ivec2(floor(u_toLight * (a + r) + 0.5)), hi).y)) { along = false; break; }
  }
  if (along) return true;
  // AN UPRIGHT. The ray came in at the body's FOOT (no body 2 px under the face): what stands for the caster's height
  // is the body straight above the foot, whatever the light's side angle. A pole 2 px thick under a side key has
  // 2 px of body along the light and its whole height above its foot.
  ivec2 face = q + ivec2(floor(u_toLight * a + 0.5));
  if (isBody(occAt(face + ivec2(0, 1), hi).y) && isBody(occAt(face + ivec2(0, 2), hi).y)) return false;
  for (int j = 1; j <= ${Xn}; j++) {
    float r = float(j) * st;
    if (r >= need) break;
    if (!isBody(occAt(face - ivec2(0, int(r)), hi).y)) return false;
  }
  return true;
}

// Play-plane cast shadow \u2192 sun visibility in {floor, half tone, 1}. here = the solid under this px (its opacity; 0 =
// none; the slot mark on a px painted over a form caster): on a FORM CASTER \u2014 its own face, a mark on it, or an
// actor standing in front of it \u2014 the march first leaves that body.
float castTerm(ivec2 ip, ivec2 size, bool solid, float here) {
  ivec2 hi = size - 1;
  float fl = u_cast.y, half_ = 0.5 * (1.0 + fl);
  float lvl = 1.0, start = 1.0, spread = u_cast.z, reach = u_cast.x, base = 0.0;
  bool form = isBody(here);
  if (form) {
    if (solid) spread = 0.0;                               // (its own face: one ray, like a slab's)
  } else if (solid) {
    // the face of a slab: how much of its own body lies between this pixel and the light?
    float run = float(${Math.max(o,8)} + 1);                 // (soak is whole px at any frame size: at least 8 px looked at)
    for (int k = 1; k <= ${Math.max(o,8)}; k++) {
      if (occAt(ip + ivec2(floor(u_toLight * float(k) + 0.5)), hi).y < 0.5) { run = float(k); break; }
    }
    if (run > u_soak.y + 0.5) return fl;
    lvl = run <= u_soak.x + 0.5 ? 1.0 : half_;
    start = run; spread = 0.0;
    if (lvl > 0.99) reach = min(reach, u_castTop);
  }
  vec2 p0 = vec2(ip) + 0.5, perp = vec2(-u_toLight.y, u_toLight.x);
  float ta = 1.0e4, tb = 1.0e4;                            // px to the first caster on each ray
  bool own = form;                                         // still inside the form caster this px belongs to
  for (int i = 0; i < ${_h}; i++) {
    float t = start + float(i * ${o});
    vec2 c = p0 + u_toLight * t;
    if (own) {
      if (isBody(occAt(ivec2(floor(c)), hi).y)) continue;  // its own body (a mark painted on it too): not its shadow
      own = false; base = t - 1.0;                         // left it here: the cast distance counts from this point
      // \u2026 at the exact px, not the sample: a form caster's reach is a hard length, and measured from a sample it
      // would end one stride sooner or later from column to column (a comb along the shadow's far end)
      for (int k = 1; k < ${o}; k++) {
        float tk = t - float(k);
        if (tk < start || isBody(occAt(ivec2(floor(p0 + u_toLight * tk)), hi).y)) break;
        base = tk - 1.0;
      }
    }
    if (t - base > reach) break;
    // the fan's half width at this distance (the caster a sample sees lies up to a stride on: half a stride is
    // added). While it is under half a px at the sample itself the two rays are ONE: a penumbra narrower than a px
    // cannot be drawn, and two rays a fraction of a px apart land in different px on every second column, which
    // rings a short shadow with a flat half-tone px. So a shadow is crisp near its caster and soft from where the
    // band is a whole px wide (0.5 / spread px from the receiver: 8 px at the default spread)
    bool fan = spread * (t - base) >= 0.5;
    vec2 lat = fan ? perp * (spread * (t - base + float(${o/2}))) : vec2(0.0);
    // (a form caster shades no farther than u_form.x px and than its own body allows, a mover no farther than
    // u_actor px: all counted from the RECEIVER, t, not from where the ray left the receiver's own body, or one thin
    // caster above a tall form caster would shade the whole column of it; past that the ray goes on to the next caster)
    if (ta > 9.0e3) { ivec2 q = ivec2(floor(c + lat)); float o = casterAt(q, hi, t); if (o > 0.5 && (!isForm(o) || formHit(q, hi, t))) ta = t; }
${t>1?`    if (!fan) tb = ta;
    else {
      if (tb > 9.0e3) { ivec2 q = ivec2(floor(c - lat)); float o = casterAt(q, hi, t); if (o > 0.5 && (!isForm(o) || formHit(q, hi, t))) tb = t; }
      // a form caster thinner than the fan stands BETWEEN the two rays (a pole, a rail): a ray down the middle finds
      // it, within the reach of a form caster only. One ray of three: its shadow goes on as a half tone, in one piece
      if (min(ta, tb) > 9.0e3 && t <= u_form.x + float(${o})) { ivec2 q = ivec2(floor(c)); float o = casterAt(q, hi, t); if (isForm(o) && formHit(q, hi, t)) ta = t; }
    }
    if (max(ta, tb) < 9.0e3) break;`:`    tb = ta;
    if (ta < 9.0e3) break;`}
  }
  float blk = (ta < 9.0e3 ? 1.0 : 0.0) + (tb < 9.0e3 ? 1.0 : 0.0);
  if (blk < 0.5) return lvl;
  // The umbra lightens with the distance to its caster, in flat steps: black-ish right under a
  // ledge, softer a storey below it \u2014 skylight wraps round what is far above. cast.floorFar = cast.floor: one floor.
  float th = (blk > 1.5 ? max(ta, tb) : min(ta, tb)) - (form ? base : start);
  float fd = th < u_castFar.y ? fl : th < u_castFar.z ? 0.5 * (fl + u_castFar.x) : u_castFar.x;
  return min(lvl, blk > 1.5 ? fd : 0.5 * (1.0 + fd));
}

void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy);
  ivec2 size = textureSize(u_gAux, 0);
  float z = texelFetch(u_gAux, ip, 0).r;
  if (z < 0.002 || z > 0.985) { o_color = vec4(1.0); return; }    // empty or sky: fully lit

  float far = smoothstep(u_range.z, u_range.w, z);                  // 0 play plane \u2026 1 background layers
  float strength = u_strength * (1.0 - far);
  bool castOn = u_cast.x > 0.5 && z >= u_range.y && z <= ${ho(a.Z.WALL+.04)};      // wall relief included
  // a slab's own face: a solid the frame drew, or the scene's solid when this pixel IS the scene's pixel (an actor
  // standing in front of a solid is a free receiver)
  bool solid = castOn && texelFetch(u_occ, ip, 0).g > 0.5;
  if (castOn && !solid && u_mapRect.z >= 0) {
    ivec2 rq = clamp(ip + u_mapRect.xy, ivec2(0), u_mapRect.zw);
    float rz = texelFetch(u_map, rq, 0).r;
    // (an object-owned solid is stamped with its own z byte: whatever the frame drew there is that object's face)
    solid = texelFetch(u_mapOcc, rq, 0).g > 0.5 && (abs(rz - z) < 0.003 || abs(rz * 255.0 - ${ho(jl(a))}) < 0.5);
  }
  float sh = strength > 0.001 ? shadowTerm(ip, z, size, solid) * strength : 0.0;
  float lit = 1.0 - sh;
  if (castOn) lit = min(lit, castTerm(ip, size, solid, occAt(ip, size - 1).y));

  // cookie in the pixel's own layer space, displaced along the light by depth; off on the far layers
  float ckAmt = mix(1.0, u_cast.w, far);
  float ck = 1.0;
  if (u_cookie.y * ckAmt > 0.001) {
    if (u_cloud.x > 0.5) {
      // cloud shadow: at the px's own layer position (the layer's integer scroll), so it is rigid on every plane
      int c = scrollClass(floor(z * 255.0 + 0.5));
      ck = mix(1.0, cloudCookie(vec2(ip + u_clsScroll[c]), u_clsPar[c], z > Z_BEHIND, c), ckAmt);
    } else {
      vec2 lp = (gl_FragCoord.xy - 1.5) + floor(u_camera * parallaxOf(z));
      vec2 cp = lp + u_toLight * (z - ${ho(a.Z.SURFACE)}) * u_shadow.x;
      ck = mix(1.0, cookie(cp), ckAmt);
    }
  }
  o_color = vec4(lit * ck, lit, ck, 1.0);
}`;function yh(e,t,a){let o=gr(a.viewWidth||a.width-2,a.viewHeight||a.height-2),r=a.depth||qa,i=Hm(r),n=jl(r),l=Bm(o),f=qm(o),s=Math.ceil((r.playMin-.004)*255),c=Math.floor((r.playMax+.02)*255),u=r.bgStart-.02,h=r.bgStart+.01,d=[r.Z.WALL+.015,r.bgStart],p=We(e,{width:a.width,height:a.height,attachments:[{filter:e.NEAREST}]}),x=We(e,{width:a.width,height:a.height,attachments:[{internalFormat:e.RG8,format:e.RG,type:e.UNSIGNED_BYTE,filter:e.NEAREST}]}),m=st(e,Lt,$m(i,l),"sun.dilate"),_=st(e,Lt,Wm(i,l),"sun.mapDilate"),R={},g="high",w={internalFormat:e.RG8,format:e.RG,type:e.UNSIGNED_BYTE,filter:e.NEAREST},M=Math.min(t&&t.maxTextureSize||4096,8192),b=null,D=null,J=0,F=0,C=0,T=0,S=!1,z=NaN,j=NaN,K=16,te=new Int32Array(K*4),Q=0,le=new Int32Array([0,0,-1,-1]),se=new Int32Array(4),re=Wt(e,{width:1,height:1,data:new Uint8Array([0,0]),...w}),k={u_gAlbedo:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_mapOcc:{tex:re,unit:2},u_mapRect:le,u_toLight:new Float32Array(2)},N={u_map:{tex:null,unit:0},u_toLight:k.u_toLight},H={u_gAux:{tex:null,unit:0},u_occ:{tex:x.tex[0],unit:1},u_map:{tex:re,unit:2},u_mapOcc:{tex:re,unit:3},u_mapRect:le,u_camera:new Float32Array(2),u_toLight:k.u_toLight,u_shadow:new Float32Array(4),u_range:new Float32Array(4),u_strength:1,u_clampZ:r.Z.HERO,u_cookie:new Float32Array(4),u_drift:new Float32Array(4),u_cast:new Float32Array(4),u_soak:new Float32Array(2),u_castFar:new Float32Array(3),u_castTop:192,u_form:new Float32Array(2),u_formRun:dh,u_actor:1e4,u_cloud:new Float32Array(4),u_clsScroll:new Int32Array(Ot*2),u_clsPar:new Float32Array(Ot*2).fill(1),u_clsZ:new Float32Array(Ot).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},$=new Float32Array(Ot).fill(-10),A=new Float32Array(Ot*2).fill(1),U=new Int32Array(Ot*2),B=Y=>{let q=Y in ql?Y:"high";return R[q]||(R[q]=st(e,Lt,Vm(ql[q],q==="low"?1:2,r,l),"sun."+q))};return B(g),{render(Y){let q=Y.env||{},W=q.sun||{},ie=W.cookie||{},me=W.cast||Km;if(e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.STENCIL_TEST),e.colorMask(!0,!0,!0,!0),W.enabled===!1||!Y.gAux)return p.bind(),e.clearColor(1,1,1,1),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),p.tex[0];let De=W.dir||Qm,Le=+De[0]||0,Se=+De[1]||0,Te=Math.hypot(Le,Se);Te<1e-6?(Le=0,Se=1):(Le/=Te,Se/=Te),H.u_toLight[0]=-Le,H.u_toLight[1]=-Se;let ee=Y.camera;H.u_camera[0]=ee?Math.floor(ee.x):0,H.u_camera[1]=ee?Math.floor(ee.y):0;let Ce=Pt(W.shadowLength,90*o),Ee=W.farFade||d;H.u_shadow[0]=Ce,H.u_shadow[1]=Pt(W.bias,.012),H.u_shadow[2]=Pt(W.slack,.75),H.u_shadow[3]=Math.max(0,Pt(W.softness,.5)),H.u_range[0]=Pt(W.maxDist,48*o),H.u_range[1]=Pt(W.casterMin,.24),H.u_range[2]=Math.min(Pt(Ee[0],d[0]),u),H.u_range[3]=Math.min(Math.max(Pt(Ee[1],d[1]),H.u_range[2]+.001),h),H.u_clampZ=Pt(W.casterClamp,r.Z.HERO),H.u_strength=Ce>0?Math.min(1,Math.max(0,Pt(W.shadowStrength,1))):0;let V=me.enabled!==!1&&!!Y.gAlbedo,ue=me.soak||Ym;H.u_cast[0]=V?Math.min(_h*l,Math.max(0,Pt(me.dist,160*o))):0,H.u_cast[1]=Math.min(1,Math.max(0,Pt(me.floor,.2))),H.u_cast[2]=Math.max(0,Pt(me.spread,.06)),H.u_cast[3]=Math.min(1,Math.max(0,Pt(ie.far,0))),H.u_soak[0]=Math.max(0,Pt(ue[0],2.5)),H.u_soak[1]=Math.max(H.u_soak[0],Pt(ue[1],6));let fe=me.near||Zm;H.u_castFar[0]=Math.min(1,Math.max(H.u_cast[1],Pt(me.floorFar,.55))),H.u_castFar[1]=Math.max(0,Pt(fe[0],40*o)),H.u_castFar[2]=Math.max(H.u_castFar[1],Pt(fe[1],88*o)),H.u_castTop=Math.max(0,Math.min(H.u_cast[0],Pt(me.topDist,H.u_cast[0]))),H.u_form[0]=Math.max(0,Math.min(H.u_cast[0],Pt(me.casterDist,48*o))),H.u_form[1]=me.self===!1?1:0,H.u_formRun=Math.max(0,Pt(me.casterThrow,typeof me.casterDist=="number"?0:dh)),H.u_actor=Math.max(0,Pt(me.actorDist,1e4));let ke=Math.max(4,Pt(ie.scale,140*o)),Ie=Math.min(.98,Math.max(.02,Pt(ie.coverage,.55))),Ne=Pt(ie.fps,12),Ye=+Y.time||0,ze=Ne>0?Math.floor(Ye*Ne)/Ne:Ye,Xe=ie.wind||Jm,rt=Math.hypot(Xe[0],Xe[1])||1,Vt=wr(q,Pt(ie.speed,0))*ze/ke;H.u_cookie[0]=1/ke,H.u_cookie[1]=Math.min(1,Math.max(0,Pt(ie.contrast,0))),H.u_cookie[2]=.5+(.5-Ie)*.55,H.u_cookie[3]=.004+.03*Math.max(0,Pt(ie.softness,.5)),H.u_drift[0]=-(Xe[0]/rt)*Vt,H.u_drift[1]=-(Xe[1]/rt)*Vt,H.u_drift[2]=Xe[1]/rt*Vt*.6+11.3,H.u_drift[3]=-(Xe[0]/rt)*Vt*.45+4.7;let da=ie.kind==="cloud";if(H.u_cloud[0]=da?1:0,da){let la=wr(q,Pt(ie.speed,0))*Ye;H.u_cookie[2]=Xm(Ie),H.u_cloud[1]=Math.min(8,Math.max(.25,Pt(ie.aspect,1.5))),H.u_cloud[2]=Math.min(8,Math.max(.25,Pt(ie.farAspect,3))),H.u_cloud[3]=.03*Math.max(0,Pt(ie.softness,.5)),H.u_drift[0]=Xe[0]/rt*la,H.u_drift[1]=Xe[1]/rt*la;let Nt=Y.cls;Nt?(H.u_clsScroll=Nt.scroll,H.u_clsPar=Nt.par,H.u_clsZ=Nt.z,H.u_clsWorld=Nt.world,H.u_clsSky=Nt.sky,H.u_clsCount=Nt.count):(U[0]=H.u_camera[0]-1,U[1]=H.u_camera[1]-1,H.u_clsScroll=U,H.u_clsPar=A,H.u_clsZ=$,H.u_clsWorld=0,H.u_clsSky=-1,H.u_clsCount=1)}let lt=!!b&&!!D;if(lt&&D&&(S||z!==H.u_toLight[0]||j!==H.u_toLight[1]))S=!1,Q=0,z=H.u_toLight[0],j=H.u_toLight[1],N.u_map.tex=b,D.bind(),_.use(),_.set(N),wt(e);else if(lt&&D&&Q>0){N.u_map.tex=b,D.bind(),_.use(),_.set(N),e.enable(e.SCISSOR_TEST);for(let la=0;la<Q;la++){let Nt=Math.max(0,te[la*4]-l),ve=Math.max(0,te[la*4+1]-l),P=Math.min(J,te[la*4]+te[la*4+2]+l),Mt=Math.min(F,te[la*4+1]+te[la*4+3]+l);P<=Nt||Mt<=ve||(e.scissor(Nt,ve,P-Nt,Mt-ve),wt(e))}e.disable(e.SCISSOR_TEST),Q=0}le[0]=H.u_camera[0]-1-C,le[1]=H.u_camera[1]-1-T,le[2]=lt?J-1:-1,le[3]=lt?F-1:-1;let Ga=lt&&D?D.tex[0]:re;H.u_cast[0]>.5&&(k.u_gAlbedo.tex=Y.gAlbedo,k.u_gAux.tex=Y.gAux,k.u_mapOcc.tex=Ga,x.bind(),m.use(),m.set(k),wt(e)),H.u_gAux.tex=Y.gAux,H.u_map.tex=lt?b:re,H.u_mapOcc.tex=Ga,p.bind();let Za=B(Y.quality||g);return Za.use(),Za.set(H),wt(e),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),p.tex[0]},setCasterMap(Y,q=0,W=0,ie=0,me=0){return!Y||!(q>0&&W>0)||q>M||W>M||Y.length<q*W*2?(b&&e.deleteTexture(b),D&&D.dispose(),b=null,D=null,J=F=0,!1):(mh(Y,q,W,0,0,q,W,f,s,c),xh(Y,q,W,0,0,q,W,s,c),e.pixelStorei(e.UNPACK_ALIGNMENT,1),!b||!D||q!==J||W!==F?(b&&e.deleteTexture(b),D&&D.dispose(),b=Wt(e,{width:q,height:W,data:Y,...w}),D=We(e,{width:q,height:W,attachments:[w]}),J=q,F=W):(e.bindTexture(e.TEXTURE_2D,b),e.texSubImage2D(e.TEXTURE_2D,0,0,0,q,W,e.RG,e.UNSIGNED_BYTE,Y)),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),C=ie|0,T=me|0,S=!0,!0)},updateCasterMap(Y,q,W,ie,me,De){if(!b||!D||q!==J||!Y||Y.length<J*F*2)return!1;if(Math.min(J,(W|0)+(me|0))<=Math.max(0,W|0)||Math.min(F,(ie|0)+(De|0))<=Math.max(0,ie|0))return!0;let Le=Math.max(0,(W|0)-f),Se=Math.max(0,(ie|0)-f),Te=Math.min(J,(W|0)+(me|0)+f),ee=Math.min(F,(ie|0)+(De|0)+f);return mh(Y,J,F,Le,Se,Te,ee,f,s,c),xh(Y,J,F,Le,Se,Te,ee,s,c,se),se[2]>se[0]&&se[3]>se[1]&&(Le=Math.min(Le,se[0]),Se=Math.min(Se,se[1]),Te=Math.max(Te,se[2]),ee=Math.max(ee,se[3])),e.bindTexture(e.TEXTURE_2D,b),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.UNPACK_ROW_LENGTH,J),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Le),e.pixelStorei(e.UNPACK_SKIP_ROWS,Se),e.texSubImage2D(e.TEXTURE_2D,0,Le,Se,Te-Le,ee-Se,e.RG,e.UNSIGNED_BYTE,Y),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.bindTexture(e.TEXTURE_2D,null),Q>=K?S=!0:(te[Q*4]=Le,te[Q*4+1]=Se,te[Q*4+2]=Te-Le,te[Q*4+3]=ee-Se,Q++),!0},objZByte:n,get hasCasterMap(){return!!b},setQuality(Y){g=Y in ql?Y:"high",B(g)},get occluderTexture(){return x.tex[0]},dispose(){p.dispose(),x.dispose(),b&&e.deleteTexture(b),D&&D.dispose(),e.deleteTexture(re),e.deleteProgram(m.program),e.deleteProgram(_.program);for(let Y in R)e.deleteProgram(R[Y].program)}}}var Km=Object.freeze({}),Ym=[2.5,6],Zm=[40,88],Qm=[.35,.94],Jm=[1,.25],Pt=(e,t)=>typeof e=="number"&&Number.isFinite(e)?e:t;function bh(e){return`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp usampler2D;
const float DMAX = ${63.75.toFixed(2)};
const float TAU = 6.283185307179586;
${e?`
vec3 enc(vec3 v) { return v; }
vec3 dec(vec3 v) { return v; }
vec3 encOut(vec3 v) { return v; }
vec3 decOut(vec3 v) { return v; }
float encTaps(float n) { return n; }
const float ALPHA_MIN = 0.003;
`:`
vec3 enc(vec3 v) { return sqrt(clamp(v * (1.0 / ${64 .toFixed(1)}), 0.0, 1.0)); }
vec3 dec(vec3 v) { return v * v * ${64 .toFixed(1)}; }
vec3 encOut(vec3 v) { return sqrt(clamp(v * (1.0 / ${16 .toFixed(1)}), 0.0, 1.0)); }
vec3 decOut(vec3 v) { return v * v * ${16 .toFixed(1)}; }
float encTaps(float n) { return n / 255.0; }
const float ALPHA_MIN = 0.006;
`}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`}var gh=`
uniform sampler2D u_skyMap;
uniform vec4 u_skyCol;        // rgb = env.gi.sky x scale (linear radiance); a > 0.5: the map is in use
uniform ivec2 u_skyOff;       // buffer px -> map texel
// add the baked sky light to a pixel's fluence Fo and to its first moment M (luminance-weighted direction)
void addSky(inout vec3 Fo, inout vec2 M) {
  if (u_skyCol.a < 0.5) return;
  ivec2 q = clamp(ivec2(gl_FragCoord.xy) + u_skyOff, ivec2(0), textureSize(u_skyMap, 0) - 1);
  vec4 sm = texelFetch(u_skyMap, q, 0);
  vec3 S = u_skyCol.rgb * (sm.r * sm.r);
  Fo += S;
  M += (sm.gb * 255.0 - 128.0) * (luma(S) / 127.0);
}
`,vh=`
uniform sampler2D u_scene;     // rgb = linear emitted radiance, a = occluder opacity (< 0: emit-only background emitter)
uniform sampler2D u_albedo;    // gAlbedo (sRGB) for the bounce, or a 1x1 grey
uniform sampler2D u_prev;      // last frame's output fluence (buffer size)
uniform ivec2 u_size;          // scene size (buffer + 2 \xB7 guard)
uniform ivec2 u_prevShift;     // integer camera delta since last frame - guard
uniform ivec2 u_prevSize;      // size of u_prev
uniform ivec2 u_albOff;        // scene px -> u_albedo texel
uniform float u_bounce;        // env.gi.bounce (1 = physically plausible), 0 = off
uniform float u_sceneScale;
uniform float u_emitMin;       // emission below this (max channel) is ignored
uniform float u_opq;           // 1 / radiance at which an emitter pixel becomes opaque
uniform float u_edgeFade;      // 1 / width (px) of the band along the scene edge in which emission fades in (0 = off)
layout(location = 0) out vec4 o_surf;
layout(location = 1) out vec4 o_vol;

// premultiplied emission + emission opacity of one non-solid pixel; z = 1 when it is an
// emit-only (background) emitter
// Emission fades in over the outermost px of the scene (the far side of the guard band): an emitter that scrolls
// into the scene then raises the far light over several frames of camera travel instead of in one.
float edgeGain(ivec2 q) {
  if (u_edgeFade <= 0.0) return 1.0;
  vec2 d = min(vec2(q) + 0.5, vec2(u_size - q) - 0.5);
  return clamp(min(d.x, d.y) * u_edgeFade, 0.0, 1.0);
}

vec4 medium(vec4 s, ivec2 q, out float bg) {
  vec3 e = max(s.rgb, 0.0) * (u_sceneScale * edgeGain(q));
  float l = max(e.r, max(e.g, e.b));
  float a = l < u_emitMin ? 0.0 : clamp(l * u_opq, 0.0, 1.0);
#ifdef COV
  // half-resolution scene (HALF_DOWN): rgb = the radiance of the emitting part of the 2x2 block, |a| = 0.05 +
  // 0.4 x the share of the block it covers, sign = emit-only. Opacity x coverage is the block's mean medium.
  a *= clamp((abs(s.a) - 0.05) * 2.5, 0.0, 1.0);
  a = 1.0 - (1.0 - a) * (1.0 - a);          // a ray crosses 2 px of it per cell
  bg = s.a < -0.01 ? a : 0.0;
#else
  bg = s.a < -0.25 ? a : 0.0;
#endif
  return vec4(e * a, a);
}

void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec4 c = texelFetch(u_scene, p, 0);
  if (c.a >= 0.5) {
    vec3 e = max(c.rgb, 0.0) * (u_sceneScale * edgeGain(p));
    if (u_bounce > 0.0) {
      ivec2 q = p + u_prevShift;
      if (q.x >= 0 && q.y >= 0 && q.x < u_prevSize.x && q.y < u_prevSize.y) {
        vec3 alb = texelFetch(u_albedo, clamp(p + u_albOff, ivec2(0), textureSize(u_albedo, 0) - 1), 0).rgb;
        alb = alb * alb * (0.305 + 0.695 * alb);          // cheap sRGB \u2192 linear
        // Flatland Lambert: radiance = albedo \xB7 irradiance / 2, irradiance = 2 \xB7 (fluence that
        // arrives from the open side). The fluence next to a wall already contains the wall's
        // own radiance in half of its directions; solving that out gives the factor below and
        // keeps the feedback loop stable for any albedo \u2264 1.
        vec3 k = alb * u_bounce;
        e += 2.0 * k / (1.0 + k) * max(decOut(texelFetch(u_prev, q, 0).rgb) - 0.5 * e, 0.0);
      }
    }
    o_surf = vec4(enc(e), 1.0);
    o_vol = vec4(0.0);
    return;
  }
  // free pixel: normalised 3x3 binomial of the medium (solid neighbours neither give nor take)
  float bg;
  vec4 acc = medium(c, p, bg) * 4.0;
  float nb = bg * 4.0;           // emit-only share of the opacity
  float n = 4.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      if (i == 0 && j == 0) continue;
      float w = (i == 0 || j == 0) ? 2.0 : 1.0;
      ivec2 q = p + ivec2(i, j);
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) { n += w; continue; }
      vec4 s = texelFetch(u_scene, q, 0);
      if (s.a < 0.5) { acc += w * medium(s, q, bg); nb += w * bg; n += w; }
    }
  }
  acc /= n;
  o_surf = vec4(0.0);
  // a pixel whose medium is purely emit-only is stored with a negative opacity
  o_vol = vec4(enc(acc.rgb), nb >= acc.a * n * 0.999 ? -acc.a : acc.a);
}
`,wh=`
uniform sampler2D u_vol;
uniform sampler2D u_surf;
uniform ivec2 u_size;
out vec4 o_vol;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  if (texelFetch(u_surf, p, 0).a >= 0.5) { o_vol = vec4(0.0); return; }
  vec4 c = texelFetch(u_vol, p, 0);
  vec4 acc = vec4(dec(c.rgb), abs(c.a)) * 4.0;
  float ab = max(c.a, 0.0) * 4.0;      // absorbing share (a < 0 = emit-only)
  float n = 4.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      if (i == 0 && j == 0) continue;
      float w = (i == 0 || j == 0) ? 2.0 : 1.0;
      ivec2 q = p + ivec2(i, j) * 2;
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) { n += w; continue; }
      if (texelFetch(u_surf, p + ivec2(i, j), 0).a >= 0.5) continue;
      if (texelFetch(u_surf, q, 0).a >= 0.5) continue;
      vec4 s = texelFetch(u_vol, q, 0);
      acc += w * vec4(dec(s.rgb), abs(s.a));
      ab += w * max(s.a, 0.0);
      n += w;
    }
  }
  acc /= n;
  o_vol = vec4(enc(acc.rgb), ab > 0.0 ? acc.a : -acc.a);
}
`,Mh=`
uniform sampler2D u_surf;
uniform sampler2D u_vol;
out uvec4 o_seed;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  bool solid = texelFetch(u_surf, p, 0).a >= 0.5;
  bool emit = abs(texelFetch(u_vol, p, 0).a) > ALPHA_MIN;
  o_seed = uvec4(solid ? 0x80u : 0u, 0u, emit ? 64u : 0u, 64u);
}
`,kh=`
uniform sampler2D u_scene;
uniform ivec2 u_size;      // full buffer size
uniform ivec2 u_par;       // world parity of the buffer origin (keeps the coarse grid world-fixed)
uniform ivec2 u_guard;     // buffer px -> scene texel
out uvec4 o_seed;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy) * 2 - u_par;
  float a = 0.0;
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      ivec2 q = b + ivec2(i, j);
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) continue;
      a = max(a, texelFetch(u_scene, q + u_guard, 0).a);
    }
  }
  o_seed = uvec4(a >= 0.5 ? 0x80u : 0u, 0u, 0u, 0u);
}
`,Th=`
uniform sampler2D u_scene;
uniform sampler2D u_albedo;
uniform ivec2 u_size;      // full buffer size
uniform ivec2 u_par;       // world parity of the buffer origin (the 2 px cells are world-fixed)
uniform float u_sceneScale;
uniform float u_emitMin;
uniform float u_opq;
layout(location = 0) out vec4 o_scene;
layout(location = 1) out vec4 o_alb;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy) * 2 - u_par;
  ivec2 amax = textureSize(u_albedo, 0) - 1;
  vec3 es = vec3(0.0), as = vec3(0.0), af = vec3(0.0), ea = vec3(0.0);
  float ns = 0.0, nf = 0.0, sa = 0.0, sbg = 0.0;
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      ivec2 q = b + ivec2(i, j);
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) continue;
      vec4 s = texelFetch(u_scene, q, 0);
      vec3 al = texelFetch(u_albedo, min(q, amax), 0).rgb;
      vec3 e = max(s.rgb, 0.0);
      if (s.a >= 0.5) { es += e; as += al; ns += 1.0; continue; }
      af += al; nf += 1.0;
      float l = max(e.r, max(e.g, e.b)) * u_sceneScale;
      float a = l < u_emitMin ? 0.0 : clamp(l * u_opq, 0.0, 1.0);
      ea += e * a; sa += a;
      if (s.a < -0.25) sbg += a;
    }
  }
  if (ns > 0.0) {
    o_scene = vec4(es / ns, 1.0);
    o_alb = vec4(as / ns, 1.0);
  } else if (sa > 0.0) {
    vec3 e = ea / sa;                                            // radiance of the emitting part
    float a1 = clamp(max(e.r, max(e.g, e.b)) * u_sceneScale * u_opq, 1e-3, 1.0);
    float cov = clamp(sa * 0.25 / a1, 0.0, 1.0);
    o_scene = vec4(e, (sbg >= sa * 0.999 ? -1.0 : 1.0) * (0.05 + 0.4 * cov));
    o_alb = vec4(af / max(nf, 1.0), 0.0);
  } else {
    o_scene = vec4(0.0);
    o_alb = vec4(nf > 0.0 ? af / nf : vec3(0.5), 0.0);
  }
}
`,Ah=`
uniform sampler2D u_c0;       // half-res fluence, LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;    // half-res direction, LINEAR
layout(location = 1) out vec4 o_dir;
#endif
uniform vec2 u_par;
uniform vec2 u_c0Inv;         // 1 / half-res size
${gh}
layout(location = 0) out vec4 o_fluence;
void main() {
  vec2 uv = (gl_FragCoord.xy + u_par) * 0.5 * u_c0Inv;
  vec4 c = textureLod(u_c0, uv, 0.0);
  vec2 d = vec2(0.0);
#ifdef DIR
  d = textureLod(u_c0dir, uv, 0.0).rg;
#endif
  if (u_skyCol.a > 0.5) {
    vec3 Fo = decOut(c.rgb);
    vec2 M = d * luma(Fo);
    addSky(Fo, M);
    c.rgb = encOut(Fo);
    d = M / (luma(Fo) + 1e-5);
    float l = length(d);
    if (l > 1.0) d /= l;
  }
  o_fluence = vec4(c.rgb, 1.0);
#ifdef DIR
  o_dir = vec4(d, 0.0, 1.0);
#endif
}
`,Rh=`
uniform sampler2D u_scene;
uniform ivec2 u_size;      // full buffer size
uniform ivec2 u_par;
uniform ivec2 u_guard;
uniform vec2 u_fcOff;      // texel offset of cell (0,0) in the padded texture
uniform float u_sceneScale;
uniform float u_emitMin;
out vec4 o_emit;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy - u_fcOff) * 2 - u_par;
  vec3 e = vec3(0.0);
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      ivec2 q = b + ivec2(i, j);
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) continue;
      vec3 c = max(texelFetch(u_scene, q + u_guard, 0).rgb, 0.0) * u_sceneScale;
      if (max(c.r, max(c.g, c.b)) >= u_emitMin) e += c;
    }
  }
  o_emit = vec4(enc(e * 0.25), 1.0);
}
`,Sh=`
uniform usampler2D u_seeds;
uniform ivec2 u_fsize;     // size of the seed texture
uniform int u_step;
out uvec4 o_seed;
const int NONE = 1 << 20;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  uint flag = texelFetch(u_seeds, p, 0).r & 0x80u;
  ivec2 bestA = ivec2(NONE);          // offsets from p
  ivec2 bestB = ivec2(NONE);
  int dA = 0x3FFFFFFF;
  int dB = 0x3FFFFFFF;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      ivec2 o = ivec2(i, j) * u_step;
      ivec2 q = p + o;
      if (q.x < 0 || q.y < 0 || q.x >= u_fsize.x || q.y >= u_fsize.y) continue;
      uvec4 v = texelFetch(u_seeds, q, 0);
      ivec2 ca = ivec2(NONE);
      if ((v.r & 0x80u) != flag) ca = o;              // q itself is of the opposite solidity
      else if ((v.r & 0x7Fu) != 0u) ca = o + ivec2(int(v.r & 0x7Fu), int(v.g)) - 64;
      if (abs(ca.x) <= 63 && abs(ca.y) <= 63) {
        int d = ca.x * ca.x + ca.y * ca.y;
        if (d < dA) { dA = d; bestA = ca; }
      }
      if (v.b != 0u) {
        ivec2 cb = o + ivec2(int(v.b), int(v.a)) - 64;
        if (abs(cb.x) <= 63 && abs(cb.y) <= 63) {
          int d = cb.x * cb.x + cb.y * cb.y;
          if (d < dB) { dB = d; bestB = cb; }
        }
      }
    }
  }
  bool hasA = dA < 0x3FFFFFFF, hasB = dB < 0x3FFFFFFF;
  o_seed = uvec4(flag | (hasA ? uint(bestA.x + 64) : 0u), hasA ? uint(bestA.y + 64) : 0u,
                 hasB ? uint(bestB.x + 64) : 0u, hasB ? uint(bestB.y + 64) : 0u);
}
`,Fh=`
uniform usampler2D u_seeds;
uniform float u_reach;     // distance the flood is guaranteed to have covered (unreached = this far)
out vec4 o_field;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  uvec4 v = texelFetch(u_seeds, p, 0);
  bool hasA = (v.r & 0x7Fu) != 0u;
  vec2 a = vec2(float(v.r & 0x7Fu), float(v.g)) - 64.0;        // offset to the nearest pixel of the other solidity
  float dE = v.b == 0u ? u_reach : min(length(vec2(float(v.b), float(v.a)) - 64.0), u_reach);
  if ((v.r & 0x80u) != 0u) {
    vec2 off = hasA ? a : vec2(-128.0);
    o_field = vec4(dE / DMAX, 0.0, (off + 128.0) / 255.0);
  } else {
    float dS = hasA ? min(length(a), u_reach) : u_reach;
    o_field = vec4(dE / DMAX, dS / DMAX, 128.0 / 255.0, 128.0 / 255.0);
  }
}
`,Wl=`
uniform sampler2D u_field;
uniform vec2 u_size;
uniform vec2 u_invSize;
bool probePos(ivec2 pi, float s, vec2 poff, float maxReloc, out vec2 X, out vec2 dd) {
  vec2 xn = (vec2(pi) + 0.5) * s + poff;
  ivec2 px = clamp(ivec2(floor(xn)), ivec2(0), ivec2(u_size) - 1);
  vec4 f = texelFetch(u_field, px, 0);
  X = vec2(px) + 0.5;
  dd = f.rg * DMAX;
  if (f.g > 0.0) return true;
  if (f.b + f.a == 0.0) return false;
  vec2 off = floor(f.ba * 255.0 + 0.5) - 128.0;
  if (dot(off, off) > maxReloc * maxReloc) return false;
  px += ivec2(off);
  X = vec2(px) + 0.5;
  dd = texelFetch(u_field, px, 0).rg * DMAX;
  return true;
}
`,Eh=`
${Wl}
uniform float u_s;         // this cascade: probe spacing, lattice offset, relocation reach
uniform vec2 u_poff;
uniform float u_maxReloc;
uniform ivec2 u_NUi;       // probes per axis, upper cascade
uniform float u_sU;
uniform vec2 u_poffU;
uniform float u_maxRelocU;
uniform float u_visTest;
out vec4 o_link;

bool visible(vec2 a, vec2 b) {
  vec2 dv = b - a;
  float len = length(dv);
  if (len < 0.75) return true;
  vec2 dir = dv / len;
  float t = 0.0;
  for (int i = 0; i < 20; i++) {
    float d = textureLod(u_field, (a + dir * t) * u_invSize, 0.0).g * DMAX;
    if (d < 0.75) return false;
    t += max(d - 0.5, 1.0);
    if (t >= len) return true;
  }
  return false;
}

void main() {
  ivec2 pi = ivec2(gl_FragCoord.xy);
  vec2 X, dd;
  if (!probePos(pi, u_s, u_poff, u_maxReloc, X, dd)) { o_link = vec4(0.0); return; }
  vec2 u = (X - u_poffU) / u_sU - 0.5;
  vec2 fl = floor(u);
  vec2 f = u - fl;
  ivec2 i0 = ivec2(fl);
  float w[4];
  for (int k = 0; k < 4; k++) {
    ivec2 o = ivec2(k & 1, k >> 1);
    ivec2 ip = i0 + o;
    float bw = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y);
    w[k] = 0.0;
    if (bw <= 0.0 || ip.x < 0 || ip.y < 0 || ip.x >= u_NUi.x || ip.y >= u_NUi.y) continue;
    vec2 P, d2;
    if (!probePos(ip, u_sU, u_poffU, u_maxRelocU, P, d2)) continue;
    if (u_visTest > 0.5 && !visible(X, P)) continue;
    w[k] = bw;
  }
  float r0 = w[0] + w[1];
  float r1 = w[2] + w[3];
  float tot = r0 + r1;
  o_link = vec4(r0 > 0.0 ? w[1] / r0 : 0.0, r1 > 0.0 ? w[3] / r1 : 0.0,
                tot > 0.0 ? r1 / tot : 0.0, tot > 0.0 ? 1.0 : 0.5);
}
`,Lh=`
${Wl}
uniform sampler2D u_vol;
uniform sampler2D u_surf;
uniform ivec2 u_N;           // probes per axis
uniform ivec2 u_fcOff;       // texel offset of probe (0,0): cascade 0 sits in a padded texture
uniform int u_T;             // direction tiles per axis (2^c)
uniform float u_s;           // probe spacing (px)
uniform vec2 u_poff;         // lattice offset (world anchoring)
uniform float u_maxReloc;
uniform float u_t0;          // interval start
uniform float u_t1;          // interval end incl. overlap (1e9 on the top cascade)
uniform vec2 u_winA;         // (start, 1/width) of the fade-in ramp  (hand-over from cascade c-1)
uniform vec2 u_winB;         // (start, 1/width) of the fade-out ramp (hand-over to cascade c+1)
uniform float u_angStep;     // TAU / rays
uniform float u_minStep;
uniform float u_hit;         // 0.5 + minStep/4: a 1 px wall is then thicker than any step across it
uniform int u_maxSteps;
uniform vec3 u_sky;
uniform float u_skyBelow;
uniform float u_sigma;       // absorption per px (distance falloff)
uniform vec2 u_absorb;       // absorbing fraction of an emitter pixel: x = play plane, y = emit-only
#ifndef TOP
uniform sampler2D u_upper;
#ifdef UDIR
uniform sampler2D u_upperDir; // first angular moment per stored direction of the upper cascade
#endif
uniform sampler2D u_link;
uniform vec2 u_NU;           // probes per axis of the upper cascade
uniform int u_TU;            // its tiles per axis
uniform vec2 u_invTexU;
uniform float u_sU;
uniform vec2 u_poffU;
uniform float u_maxRelocU;
uniform float u_tB;          // nominal end of this interval = start of the upper one
uniform vec2 u_upShift;      // probe-index offset into the upper cascade's texture when that one was
                             // rendered on an earlier frame with another lattice base (cadence)
#endif
layout(location = 0) out vec4 o_rad;
#ifdef DIR
layout(location = 1) out vec4 o_dir;
#endif

const int MEDIUM_STEPS = 64;
float g_taps;
vec2 g_P[4];                 // lattice positions of the 4 parent probes
float g_pw[4];               // their normalised merge weights (all 0: nobody above)

float ramp(float t, vec2 w) {
  float x = clamp((t - w.x) * w.y, 0.0, 1.0);
  return x * x * (3.0 - 2.0 * x);
}

// Share of the emissive medium at p that the parent cascade will deliver to this probe: each
// parent fades in with ITS distance to p, so the hand-over sums to exactly one.
float fadeOut(vec2 p) {
#if defined(TOP) || defined(BFIX)
  return 0.0;
#else
  float u = 0.0;
  for (int i = 0; i < 4; i++) u += g_pw[i] * ramp(distance(p, g_P[i]), u_winB);
  return u;
#endif
}

vec3 sky(vec2 dir) { return u_sky * mix(u_skyBelow, 1.0, clamp(0.5 - dir.y, 0.0, 1.0)); }

// March O + dir\xB7[tStart, tMax]. Solids terminate the ray (surface radiance, T = 0); the emissive
// medium emits/absorbs with the interval windows; leaving the buffer returns the sky (T = 0).
// tBase = distance of O from the probe (windows and absorption are measured from the probe).
vec4 march(vec2 O, vec2 dir, float tStart, float tMax, float tBase) {
  vec2 tb = (mix(vec2(0.0), u_size, step(vec2(0.0), dir)) - O) / dir;
  float tExit = min(tb.x, tb.y);
  float tEnd = min(tMax, tExit);
  float t = tStart;
  vec3 LA = vec3(0.0), LB = vec3(0.0);
  float TA = 1.0, TB = 1.0;          // transmittance for everything behind (absorption only)
  float EA = 1.0, EB = 1.0;          // self-occlusion INSIDE the emitter the ray is crossing (its emission
                                     // saturates at its radiance); reset when the ray leaves it
  bool done = t >= tEnd;
  if (!done) {
    // u_maxSteps bounds the steps through EMPTY space (a ray that needs more is skimming a wall).
    // Steps inside an emitter are 1 px by construction and do not count: a ray may cross a
    // 30 px sign and go on (up to MEDIUM_STEPS such steps), instead of dying inside it.
    int budget = u_maxSteps;
    for (int i = 0; i < u_maxSteps + MEDIUM_STEPS; i++) {
      vec2 p = O + dir * t;
      vec2 d = textureLod(u_field, p * u_invSize, 0.0).rg * DMAX;
      g_taps += 1.0;
      if (d.y < u_hit) {
        vec4 s = textureLod(u_surf, (p + dir * 0.75) * u_invSize, 0.0);
        g_taps += 1.0;
        return vec4(LA + dec(s.rgb / max(s.a, 0.25)) * (TA * exp(-u_sigma * (t + tBase))), 0.0);
      }
      float st = max(min(d.x - 1.0, d.y - 0.5), u_minStep);
      bool inside = false;
      if (d.x < 2.0) {
        st = min(st, 1.0);
        if (d.x < 1.25) {
          vec4 v = textureLod(u_vol, p * u_invSize, 0.0);
          g_taps += 1.0;
          float va = abs(v.a);
          if (va > 0.001) {
            inside = true;
            // An emitter pixel EMITS like a surface of opacity va (a ray through one emitter
            // saturates at its radiance) but ABSORBS light from behind \u2014 other emitters
            // included \u2014 only with the fraction u_absorb.x (play plane) / u_absorb.y (emit-only
            // background emitters, v.a < 0).
            float tt = t + tBase;
            vec3 S = dec(v.rgb) * (exp(-u_sigma * tt) / va);
            float a = min(va * min(st, tEnd - t), 1.0);    // the last step is clipped to the interval
            float f = v.a > 0.0 ? u_absorb.x : u_absorb.y;
            float wA = ramp(tt, u_winA);
            float aA = a * wA;
            float aB = aA * (1.0 - fadeOut(p));
            float kA = 1.0 - aA * f, kB = 1.0 - aB * f;
            LA += S * (TA * EA * aA); TA *= kA; EA *= (1.0 - aA) / max(kA, 1e-4);
            LB += S * (TB * EB * aB); TB *= kB; EB *= (1.0 - aB) / max(kB, 1e-4);
            if (TB < 0.01) return vec4(LB, 0.0);
          }
        }
      }
      t += st;
      if (t >= tEnd) { done = true; break; }
      if (!inside) {
        EA = 1.0; EB = 1.0;
        if (--budget <= 0) break;
      }
    }
    if (!done) return vec4(LA, 0.0);        // out of steps (skimming a wall): treat as blocked
  }
  if (tExit <= tMax) return vec4(LA + sky(dir) * TA, 0.0);
  return vec4(LB, TB);
}

void main() {
  ivec2 fc = ivec2(gl_FragCoord.xy) - u_fcOff;
  ivec2 tile = fc / u_N;
  ivec2 pi = fc - tile * u_N;
  int bin = tile.y * u_T + tile.x;
  vec2 X, dd;
  g_taps = 1.0;
  if (!probePos(pi, u_s, u_poff, u_maxReloc, X, dd)) {
#ifdef C0
    o_rad = vec4(0.0);
#else
    o_rad = vec4(0.0, 0.0, 0.0, encTaps(g_taps));
#endif
#ifdef DIR
    o_dir = vec4(0.0, 0.0, g_taps, 0.0);
#endif
    return;
  }
  float safe = min(dd.x - 1.0, dd.y - 0.5);    // radius around the probe known to be empty

#ifndef TOP
  vec4 lk = texelFetch(u_link, pi, 0);
  g_taps += 1.0;
  bool hasUp = lk.a > 0.75;
  vec2 ui = floor((X - u_poffU) / u_sU - 0.5);
  float hu = hasUp ? 1.0 : 0.0;
  g_pw[0] = hu * (1.0 - lk.b) * (1.0 - lk.r); g_pw[1] = hu * (1.0 - lk.b) * lk.r;
  g_pw[2] = hu * lk.b * (1.0 - lk.g);         g_pw[3] = hu * lk.b * lk.g;
  for (int k = 0; k < 4; k++) g_P[k] = (ui + vec2(float(k & 1), float(k >> 1)) + 0.5) * u_sU + u_poffU;
#ifdef BFIX
  for (int k = 0; k < 4; k++) {
    if (g_pw[k] > 0.0) {
      vec2 d2;
      probePos(ivec2(ui) + ivec2(k & 1, k >> 1), u_sU, u_poffU, u_maxRelocU, g_P[k], d2);
      g_taps += 1.0;
    }
  }
#else
  vec2 tapA = clamp(ui + vec2(lk.r, 0.0) + 0.5 + u_upShift, vec2(0.5), u_NU - 0.5);
  vec2 tapB = clamp(ui + vec2(lk.g, 1.0) + 0.5 + u_upShift, vec2(0.5), u_NU - 0.5);
#endif
#endif

  vec3 sum = vec3(0.0);
  vec2 dsum = vec2(0.0);
  for (int k = 0; k < 4; k++) {
    int r = bin * 4 + k;
    float ang = (float(r) + 0.5) * u_angStep;
    vec2 dir = vec2(cos(ang), sin(ang));
    vec3 rad;
    vec2 mom;                                   // luminance-weighted direction of this ray's light
#ifdef TOP
    rad = march(X, dir, max(u_t0, safe), u_t1, 0.0).rgb;
    mom = dir * luma(rad);
#else
    vec2 org = vec2(float(r % u_TU), float(r / u_TU)) * u_NU;
#ifdef BFIX
    if (hasUp) {
      rad = vec3(0.0);
      mom = vec2(0.0);
      vec2 a = X + dir * u_t0;
      for (int j = 0; j < 4; j++) {
        if (g_pw[j] <= 0.0) continue;
        vec2 seg = g_P[j] + dir * u_tB - a;
        float len = max(length(seg), 1e-3);
        vec4 m = march(a, seg / len, max(0.0, safe - u_t0), len, u_t0);
        vec2 mm = dir * luma(m.rgb);
        if (m.a > 0.0) {
          vec2 tuv = (org + clamp(ui + vec2(float(j & 1), float(j >> 1)) + u_upShift, vec2(0.0), u_NU - 1.0) + 0.5) * u_invTexU;
          vec3 up = m.a * dec(textureLod(u_upper, tuv, 0.0).rgb);
          g_taps += 1.0;
#ifdef UDIR
          mm += m.a * textureLod(u_upperDir, tuv, 0.0).rg;
          g_taps += 1.0;
#else
          mm += dir * luma(up);
#endif
          m.rgb += up;
        }
        rad += m.rgb * g_pw[j];
        mom += mm * g_pw[j];
      }
    } else {
      rad = march(X, dir, max(u_t0, safe), u_t1, 0.0).rgb;
      mom = dir * luma(rad);
    }
#else
    vec4 m = march(X, dir, max(u_t0, safe), u_t1, 0.0);
    mom = dir * luma(m.rgb);
    if (m.a > 0.0 && hasUp) {
      vec3 up = m.a * dec(mix(textureLod(u_upper, (org + tapA) * u_invTexU, 0.0).rgb,
                              textureLod(u_upper, (org + tapB) * u_invTexU, 0.0).rgb, lk.b));
      g_taps += 2.0;
#ifdef UDIR
      mom += m.a * mix(textureLod(u_upperDir, (org + tapA) * u_invTexU, 0.0).rg,
                       textureLod(u_upperDir, (org + tapB) * u_invTexU, 0.0).rg, lk.b);
      g_taps += 2.0;
#else
      mom += dir * luma(up);
#endif
      m.rgb += up;
    }
    rad = m.rgb;
#endif
#endif
    sum += rad;
    dsum += mom;
  }
#ifdef C0
  o_rad = vec4(enc(sum * 0.25), 1.0);          // a = valid probe (mip chain \u2192 fill of solid pixels)
#else
  o_rad = vec4(enc(sum * 0.25), encTaps(g_taps));
#endif
#ifdef DIR
  o_dir = vec4(dsum * 0.25, g_taps, 1.0);
#endif
}
`,zh=`
${Wl}
uniform sampler2D u_c0;      // LINEAR_MIPMAP_LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;   // LINEAR_MIPMAP_LINEAR
layout(location = 1) out vec4 o_dir;
#endif
uniform float u_solidDepth;
uniform float u_s;
uniform vec2 u_poff;
uniform float u_maxReloc;
uniform ivec2 u_N;
uniform ivec2 u_c0Off;       // texel of probe (0,0) in the padded cascade-0 texture (keeps its
uniform vec2 u_c0Inv;        // mip chain aligned to the world: no crawl in the fill when panning)
uniform vec2 u_guard;        // output (buffer) px -> scene px
${gh}
layout(location = 0) out vec4 o_fluence;

void fetchProbe(vec2 pos, out vec3 F, out vec2 V) {
#ifdef HALF
  vec2 u = (pos - u_poff) / u_s - 0.5;
  vec2 fl = floor(u);
  vec2 f = u - fl;
  vec3 accF = vec3(0.0); vec2 accV = vec2(0.0); float wsum = 0.0;
  vec3 anyF = vec3(0.0); vec2 anyV = vec2(0.0); float anyW = 0.0;
  for (int k = 0; k < 4; k++) {
    ivec2 o = ivec2(k & 1, k >> 1);
    ivec2 ip = ivec2(fl) + o;
    float bw = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y);
    if (ip.x < 0 || ip.y < 0 || ip.x >= u_N.x || ip.y >= u_N.y) continue;
    vec2 P, dd;
    if (!probePos(ip, u_s, u_poff, u_maxReloc, P, dd)) continue;
    vec3 c = dec(texelFetch(u_c0, ip + u_c0Off, 0).rgb);
    vec2 v = vec2(0.0);
#ifdef DIR
    v = texelFetch(u_c0dir, ip + u_c0Off, 0).rg;
#endif
    float aw = bw + 1e-4;
    anyF += c * aw; anyV += v * aw; anyW += aw;
    if (textureLod(u_field, mix(pos, P, 0.333) * u_invSize, 0.0).g * DMAX < 0.75) continue;   // wall between
    if (textureLod(u_field, mix(pos, P, 0.667) * u_invSize, 0.0).g * DMAX < 0.75) continue;
    accF += c * bw; accV += v * bw; wsum += bw;
  }
  if (wsum > 1e-4) { F = accF / wsum; V = accV / wsum; }
  else if (anyW > 0.0) { F = anyF / anyW; V = anyV / anyW; }
  else { F = vec3(0.0); V = vec2(0.0); }
#else
  ivec2 ip = ivec2(pos - u_guard) + u_c0Off;
  F = dec(texelFetch(u_c0, ip, 0).rgb);
  V = vec2(0.0);
#ifdef DIR
  V = texelFetch(u_c0dir, ip, 0).rg;
#endif
#endif
}

void main() {
  vec2 fc = gl_FragCoord.xy + u_guard;                               // scene px
  ivec2 px = ivec2(fc);
  vec4 f = texelFetch(u_field, px, 0);
  vec3 F = vec3(0.0); vec2 V = vec2(0.0);
  float att = 1.0;
  if (f.g > 0.0) {
    fetchProbe(fc, F, V);
  } else if (f.b + f.a > 0.0) {
    float depth = length(floor(f.ba * 255.0 + 0.5) - 128.0);        // px to the nearest free pixel
    att = exp(-max(depth - 1.0, 0.0) / u_solidDepth);
    if (att > 0.003) {
      vec2 uv = ((fc - u_poff) / u_s + vec2(u_c0Off)) * u_c0Inv;   // this pixel in cascade-0 texture space
      // lod = log2(3\xB7depth): the coarser of the two blended levels then always reaches a free
      // pixel. Capped at 32 px blocks: that is how far the mip chain is aligned to the world.
      float cap = 5.0 - log2(u_s);
      float lod = log2(3.0 * depth / u_s);
      vec4 c = textureLod(u_c0, uv, min(lod, cap));
      if (c.a > 1e-4) {
        F = dec(c.rgb / c.a);
#ifdef DIR
        V = textureLod(u_c0dir, uv, min(lod, cap)).rg / c.a;
#endif
        if (lod > cap) att *= min(c.a * 8.0, 1.0);  // deeper than the cap: fade out with coverage
      }
    }
  }
  // what the cascades found (attenuated inside solids) plus the scene's baked sky light; the direction is the
  // luminance-weighted mean of both (without the map this is V / luma(F))
  vec3 Fo = F * att;
  vec2 M = V * att;
  addSky(Fo, M);
  o_fluence = vec4(encOut(Fo), 1.0);
#ifdef DIR
  M /= luma(Fo) + 1e-5 * max(att, 1e-3);
  float l = length(M);
  o_dir = vec4(l > 1.0 ? M / l : M, 0.0, 1.0);
#endif
}
`,Yi=32,Dh=`
uniform sampler2D u_fieldL;   // half-res field (g = distance to solid in cells / DMAX)
uniform vec2 u_par;
uniform vec2 u_invLow;
uniform int u_n;
uniform vec4 u_lpos[${Yi}];     // x, y (buffer px), radius, intensity \xB7 lightGain
uniform vec3 u_lcol[${Yi}];
uniform vec3 u_sky;
uniform float u_sigma;
uniform float u_shadows;
uniform sampler2D u_emit;     // half-res emission (LOW_EMIT), LINEAR_MIPMAP_LINEAR, same padded layout as this target
uniform vec2 u_emitInv;
uniform float u_pool;         // gain of the emissive glow pool (0 = off)
layout(location = 0) out vec4 o_rad;        // rgb = enc(fluence), a = 1 valid cell
#ifdef DIR
layout(location = 1) out vec4 o_dir;
#endif

uniform vec2 u_fcOff;         // texel offset of cell (0,0) in the padded light texture
uniform vec2 u_size;

float solidDist(vec2 pos) { return textureLod(u_fieldL, (pos + u_par) * 0.5 * u_invLow, 0.0).g * (DMAX * 2.0); }

void main() {
  vec2 fc = gl_FragCoord.xy - u_fcOff;
  vec2 pos = fc * 2.0 - u_par;                    // cell centre in buffer px
  float ds = texelFetch(u_fieldL, ivec2(fc), 0).g * (DMAX * 2.0);
  if (ds == 0.0 || pos.x < 0.0 || pos.y < 0.0 || pos.x > u_size.x || pos.y > u_size.y) {
    o_rad = vec4(0.0);
#ifdef DIR
    o_dir = vec4(0.0);
#endif
    return;
  }
  vec3 F = u_sky * (0.6 * (0.35 + 0.65 * smoothstep(0.0, 28.0, ds)));   // crude openness
  vec2 V = vec2(0.0);
  if (u_pool > 0.0) {
    // Emissive pixels (glowing caps, light fittings, signs): no cascades here, so their light is the emission blurred over
    // 4 / 8 / 16 / 32 px blocks. A small emitter of radiance R and width w gives a block of size b the mean
    // R\xB7w\xB2/b\xB2; weights proportional to b make the sum fall off as 1/d like the 2D light of the cascade tiers
    // (R\xB7w / (2\u03C0\xB7d) for w of 2-3 px). Unshadowed: a pool, not a light.
    vec2 uv = gl_FragCoord.xy * u_emitInv;
    vec3 pool = dec(textureLod(u_emit, uv, 1.0).rgb) * 0.127 + dec(textureLod(u_emit, uv, 2.0).rgb) * 0.25
              + dec(textureLod(u_emit, uv, 3.0).rgb) * 0.51 + dec(textureLod(u_emit, uv, 4.0).rgb) * 1.0;
    F += pool * u_pool;
  }
  for (int i = 0; i < u_n; i++) {
    vec4 L = u_lpos[i];
    vec2 dv = L.xy - pos;
    float d = length(dv);
    float reach = L.z * 4.0;
    if (d >= reach) continue;
    float a = clamp(L.z * 0.04, 1.5, 4.0);                      // the disc extract.js splats
    float fall = L.w * L.z / (3.14159265 * max(d, a)) * exp(-u_sigma * d);
    fall *= smoothstep(reach, reach * 0.5, d);
    float sh = 1.0;
    vec2 dir = dv / max(d, 1e-3);
    if (u_shadows > 0.5 && d > 6.0) {
      // sphere-traced soft shadow (closest-approach estimate, light radius 3 px); the last
      // 3 px before the light are not tested so that lights resting on the ground still shine
      float t = 1.0, ph = 1e9, k = d / 3.0;
      bool reached = false;
      for (int j = 0; j < 24; j++) {
        float h = solidDist(pos + dir * t) - 1.5;
        if (h <= 0.0) { sh = 0.0; reached = true; break; }
        float y = h * h / (2.0 * ph);
        // closest approach between this sample and the previous one; when the nearest surface
        // is the one the ray is leaving (y ~ h) fall back to the plain h / t estimate
        if (y < 0.9 * h && y < t - 0.5) sh = min(sh, k * sqrt(h * h - y * y) / (t - y));
        else sh = min(sh, k * h / t);
        ph = h;
        t += max(h, 2.0);
        if (t >= d - 3.0) { reached = true; break; }
      }
      if (!reached) sh = 0.0;
      sh = clamp(sh, 0.0, 1.0);
      sh = sh * sh * (3.0 - 2.0 * sh);
    }
    vec3 c = u_lcol[i] * (fall * sh);
    F += c;
    V += dir * luma(c);
  }
  o_rad = vec4(enc(F), 1.0);
#ifdef DIR
  o_dir = vec4(V, 0.0, 1.0);
#endif
}
`,Ih=`
uniform sampler2D u_scene;
uniform sampler2D u_fieldL;
uniform sampler2D u_c0;       // half-res light (rgb\xB7valid, valid), LINEAR_MIPMAP_LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;
layout(location = 1) out vec4 o_dir;
#endif
uniform vec2 u_par;
uniform vec2 u_c0Off;         // texel offset of cell (0,0) in the padded light texture
uniform vec2 u_c0Inv;
uniform float u_solidDepth;
uniform ivec2 u_guard;        // buffer px -> scene texel
layout(location = 0) out vec4 o_fluence;
void main() {
  vec2 cu = (gl_FragCoord.xy + u_par) * 0.5;      // this pixel in half-res cell coordinates
  vec2 uv = (cu + u_c0Off) * u_c0Inv;
  float lod = 0.0, att = 1.0;
  if (texelFetch(u_scene, ivec2(gl_FragCoord.xy) + u_guard, 0).a >= 0.5) {
    vec4 f = texelFetch(u_fieldL, ivec2(cu), 0);
    float depth = f.b + f.a == 0.0 ? 1e3 : max(length(floor(f.ba * 255.0 + 0.5) - 128.0) * 2.0 - 1.0, 1.0);
    att = exp(-(depth - 1.0) / u_solidDepth);
    lod = log2(1.5 * depth);
  }
  vec3 F = vec3(0.0); vec2 V = vec2(0.0);
  if (att > 0.003) {
    vec4 c = textureLod(u_c0, uv, min(lod, 4.0));
    if (c.a < 0.05 && lod < 1.0) { lod = 1.5; c = textureLod(u_c0, uv, lod); }   // free pixel in a blocked cell
    if (c.a > 1e-4) {
      F = dec(c.rgb / c.a);
#ifdef DIR
      V = textureLod(u_c0dir, uv, min(lod, 4.0)).rg / c.a;
#endif
      if (lod > 4.0) att *= min(c.a * 8.0, 1.0);
    }
  } else {
    att = 0.0;
  }
  o_fluence = vec4(encOut(F * att), 1.0);
#ifdef DIR
  V /= luma(F) + 1e-5;
  float l = length(V);
  o_dir = vec4(l > 1.0 ? V / l : V, 0.0, 1.0);
#endif
}
`;var $t={u_scene:0,u_albedo:1,u_prev:2,u_surf:3,u_vol:4,u_seeds:5,u_field:6,u_upper:7,u_link:8,u_c0:9,u_c0dir:10,u_fieldL:11,u_upperDir:12,u_emit:13,u_skyMap:14},Ch={high:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:3,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]},med:{half:!0,guard:!1,sub:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:2,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]}}},io=32,Oh=[1,32,16,8,4,2,1],o2=[1,16,8,4,2,1],r2=[1,8,4,2,1],i2=12,n2=.25,s2=3,Ph=1,l2=0,f2=6,d0=300,Nh=Object.freeze({}),yi=new Float32Array(4),mo=(e,t)=>(e%t+t)%t;function $l(e,t,a,o={}){let r=Math.max(16,a.width|0),i=Math.max(16,a.height|0),n=!!t.floatTargets,l={...qo(e,t),filter:e.LINEAR},f={internalFormat:e.RGBA8UI,format:e.RGBA_INTEGER,type:e.UNSIGNED_BYTE},s=bh(n),c=n?`#define DIR
`:"",u=o.cellPx===2?2:1,h=u===2?`#define COV
`:"",d=0,p=r,x=i,m=1,_={};function R(L,ae,oe="",we="scene"){let be=_[L];if(be)return be;be=st(e,Lt,s+oe+ae,"gi."+L),be.use();for(let Pe in $t)be.loc[Pe]!=null&&e.uniform1i(be.loc[Pe],$t[Pe]);return be.sizeInt=/uniform ivec2 u_size/.test(ae),be.space=we,be.sizeEpoch=0,_[L]=be,be}function g(L){if(L.use(),L.sizeEpoch===m)return;L.sizeEpoch=m;let ae=L.space==="buf"?r:p,oe=L.space==="buf"?i:x;L.loc.u_size!=null&&(L.sizeInt?e.uniform2i(L.loc.u_size,ae,oe):e.uniform2f(L.loc.u_size,ae,oe)),L.loc.u_invSize!=null&&e.uniform2f(L.loc.u_invSize,1/ae,1/oe)}function w(L,ae){e.activeTexture(e.TEXTURE0+L),e.bindTexture(e.TEXTURE_2D,ae)}let M={internalFormat:e.RG16F,format:e.RG,type:e.HALF_FLOAT,filter:e.LINEAR},b=We(e,{width:r,height:i,attachments:n?[l,M]:[l]}),D=Wt(e,{width:1,height:1,data:new Uint8Array([128,128,128,255])}),J=Math.ceil(r/2)+1,F=Math.ceil(i/2)+1,C=null,T=null,S=null,z=R("prep",vh,h),j=R("seed",Mh),K=R("jfa",Sh),te=R("dist",Fh);function Q(){return C||(C={prep:We(e,{width:p,height:x,attachments:[l,l]}),vol2:null,jfa:[We(e,{width:p,height:x,attachments:[f]}),We(e,{width:p,height:x,attachments:[f]})],field:We(e,{width:p,height:x,attachments:[{filter:e.LINEAR}]})},la++,lt="",dt.live.includes("shared")||dt.live.push("shared"),C)}function le(){C&&(C.prep.dispose(),C.vol2&&C.vol2.dispose(),C.jfa[0].dispose(),C.jfa[1].dispose(),C.field.dispose(),C=null,lt="")}let se={},re={},k={};function N(L){return k[L]||(k[L]=re[L]||{...Ch[L],...o.tiers&&o.tiers[L]})}function H(L){return se[L]||$(L)}function $(L){let ae=N(L),oe=Re=>ae.sp&&ae.sp[Re]>0?ae.sp[Re]|0:ae.s0*(1<<Re),we=ae.altFrom!=null?Math.max(1,ae.altFrom|0):99,be=String(ae.fix),Pe=be==="bilinear"?0:/^bilinear:\d+$/.test(be)?+be.slice(9):99,Oe=/^bilinear<\d+$/.test(be)?+be.slice(9):0,_t=Re=>Re>=Pe||Re<Oe,jt=Re=>ae.L0*(Math.pow(4,Re+1)-1)/3,Dt=Re=>ae.overlap*oe(Re+1),ot=[];for(let Re=0;Re<ae.n;Re++){let Ue=oe(Re),Rt=1<<Re,Jt=Re===ae.n-1,vt=Ue===1?r:Math.ceil(r/Ue)+1,It=Ue===1?i:Math.ceil(i/Ue)+1,pa=Re<=1&&n,$a=Re===0&&n&&ae.n>1,mt=_t(Re)&&!Jt,qt=Re>0&&_t(Re-1),ka="casc"+(Jt?"T":"")+(pa?"D":"")+($a?"U":"")+(mt?"B":"");ot.push({c:Re,s:Ue,T:Rt,nx:vt,ny:It,top:Jt,tw:vt*Rt,th:It*Rt,shift:Ue===1?0:-.5,maxReloc:Ue===1?0:.75*Ue,t0:Re===0?0:jt(Re-1),tB:jt(Re),t1:Jt?1e9:jt(Re)+Dt(Re),bfix:mt,winA:Re===0||qt?[-1e6,1]:[jt(Re-1),1/Dt(Re-1)],winB:Jt||mt?[1e9,1]:[jt(Re),1/Dt(Re)],angStep:Math.PI*2/Math.pow(4,Re+1),rays:Math.pow(4,Re+1),minStep:ae.minStep[Math.min(Re,ae.minStep.length-1)],maxSteps:ae.maxSteps[Math.min(Re,ae.maxSteps.length-1)],prog:R(ka+(Re===0?"0":""),Lh,(Jt?`#define TOP
`:"")+(Re===0?`#define C0
`:"")+(pa?`#define DIR
`:"")+($a?`#define UDIR
`:"")+(mt?`#define BFIX
`:"")),pad:Re===0?io/Ue:0,target:We(e,{width:vt*Rt+(Re===0?io/Ue:0),height:It*Rt+(Re===0?io/Ue:0),attachments:pa?[l,Re===0?l:M]:[l]}),link:Jt?null:We(e,{width:vt,height:It,attachments:[{}]}),lx:0,ly:0,valid:!1,linkEpoch:0,per:Math.max(1,(ae.per&&ae.per[Re])|0||(Re>=we?2:1)),ph:ae.ph&&ae.ph[Re]!=null?ae.ph[Re]|0:Re&1,perM:ae.perMove?Math.max(1,ae.perMove[Re]|0):0,phM:ae.phMove&&ae.phMove[Re]!=null?ae.phMove[Re]|0:Re&1,U:null})}for(let Re=0;Re<ae.n;Re++){let Ue=ot[Re],Rt=Re+1<ae.n?ot[Re+1]:null;Ue.U=new Float32Array([Ue.t0,Ue.t1,Ue.winA[0],Ue.winA[1],Ue.winB[0],Ue.winB[1],Ue.angStep,Ue.minStep,.5+.25*Ue.minStep,Ue.tB,Rt?1/Rt.tw:0,Rt?1/Rt.th:0,Ue.maxReloc,Ue.s])}for(let Re of ot[0].target.tex)e.bindTexture(e.TEXTURE_2D,Re),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAX_LEVEL,Math.round(Math.log2(io/ot[0].s))),e.generateMipmap(e.TEXTURE_2D);let ma=ot[0].s!==1,Bt={name:L,def:ae,casc:ot,altFrom:we,moveAt:ae.perMove?Math.max(0,+ae.moveAt||0):0,jfa:ae.reach===31?o2:Oh,reach:ae.reach===31?31.75:63.75,visTest:ae.visTest!=null?!!ae.visTest:!0,pLink:R("link",Eh),pWide:ae.wide?R("volwide",wh):null,pFinal:R("final"+(ma?"H":""),zh,c+(ma?`#define HALF
`:"")),lastUsed:Xe};return se[L]=Bt,dt.live.includes(L)||dt.live.push(L),Bt}function A(L){let ae=se[L];if(ae){for(let oe of ae.casc)oe.target.dispose(),oe.link&&oe.link.dispose();delete se[L],lt===L&&(lt="")}}let U=null,B=0;function Y(){if(U)return U;let L=We(e,{width:J,height:F,attachments:[{...qo(e,t),filter:e.NEAREST},{}]}),ae=$l(e,t,{width:J,height:F},{cellPx:2,quality:"high",tiers:{high:N("med").sub||{}}});return R("halfDown",Th,"","buf"),R("halfUp",Ah,c,"buf"),U={down:L,pass:ae,ctx:{gl:e,caps:t,scene:null,gAlbedo:null,env:null,time:0,camera:{x:0,y:0},quality:"high",timer:null,lights:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,skyScale:1,guard:0,sceneWide:null,gAlbedoWide:null}},dt.live.includes("half")||dt.live.push("half"),U}function q(){U&&(U.down.dispose(),U.pass.dispose(),U=null)}let W=L=>L==="med"&&N("med").half===!0;function ie(L,ae,oe,we,be,Pe){let Oe=Y();B=Xe;let _t=mo(we,2),jt=mo(be,2),Dt=_.halfDown;Oe.down.bind(),g(Dt),w($t.u_scene,ae),w($t.u_albedo,L.gAlbedo||D),e.uniform2i(Dt.loc.u_par,_t,jt),e.uniform1f(Dt.loc.u_sceneScale,oe.sceneScale!=null?+oe.sceneScale:1),e.uniform1f(Dt.loc.u_emitMin,oe.emitMin!=null?+oe.emitMin:.02),e.uniform1f(Dt.loc.u_opq,1/Math.max(.001,oe.opaqueAt!=null?+oe.opaqueAt:.5)),wt(e);let ot=Oe.ctx;ot.scene=Oe.down.tex[0],ot.gAlbedo=Oe.down.tex[1],ot.env=L.env,ot.time=L.time,ot.camera.x=Math.floor(we/2)+1,ot.camera.y=Math.floor(be/2)+1,ot.fieldStatic=L.fieldStatic===!0,ot.sceneStatic=L.sceneStatic===!0,ot.giFull=L.giFull===!0,ot.skyScale=typeof L.skyScale=="number"?L.skyScale:1;let ma=!Pe&&me(L);ot.skyOff=!!ma;let Bt,Re;if(Pe){let Jt=Oe.pass.bakeSky(ot);Bt=Jt?Jt.tex:null,Re=Jt?Jt.dir:null}else Bt=Oe.pass.render(ot),Re=Oe.pass.directionTex;let Ue=_.halfUp;if(e.disable(e.BLEND),(Pe?S:b).bind(),g(Ue),w($t.u_c0,Bt),n&&w($t.u_c0dir,Re),e.uniform2f(Ue.loc.u_par,_t,jt),e.uniform2f(Ue.loc.u_c0Inv,1/J,1/F),Le(Ue,ma,L,oe,we,be),wt(e),Pe)return;let Rt=Oe.pass.debug.stats;dt.traced=Rt.traced,dt.fieldSkipped=Rt.fieldSkipped,dt.jumped=Rt.jumped,lt=""}function me(L){let ae=L.skyMap;return n&&ae&&ae.tex&&ae.w>0&&ae.h>0?ae:null}let De=new Float32Array(4);function Le(L,ae,oe,we,be,Pe){if(L.loc.u_skyCol==null)return;let Oe=we.sky,_t=typeof oe.skyScale=="number"?oe.skyScale:1;De[0]=ae&&Oe?(+Oe[0]||0)*_t:0,De[1]=ae&&Oe?(+Oe[1]||0)*_t:0,De[2]=ae&&Oe?(+Oe[2]||0)*_t:0,De[3]=ae?1:0,e.uniform4fv(L.loc.u_skyCol,De),w($t.u_skyMap,ae?ae.tex:D),e.uniform2i(L.loc.u_skyOff,ae?be-(ae.x|0):0,ae?Pe-(ae.y|0):0)}function Se(){if(T)return T;T={jfa:[We(e,{width:J,height:F,attachments:[f]}),We(e,{width:J,height:F,attachments:[f]})],field:We(e,{width:J,height:F,attachments:[{filter:e.LINEAR}]}),light:We(e,{width:J+io/2,height:F+io/2,attachments:n?[l,l]:[l]}),emit:We(e,{width:J+io/2,height:F+io/2,attachments:[l]})};for(let L of[...T.light.tex,T.emit.tex[0]])e.bindTexture(e.TEXTURE_2D,L),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAX_LEVEL,Math.round(Math.log2(io/2))),e.generateMipmap(e.TEXTURE_2D);return R("lowSeed",kh,"","buf"),R("lowEmit",Rh,"","buf"),R("lowLight",Dh,c,"buf"),R("lowFinal",Ih,c,"buf"),dt.live.includes("low")||dt.live.push("low"),T}function Te(){T&&(T.jfa[0].dispose(),T.jfa[1].dispose(),T.field.dispose(),T.light.dispose(),T.emit.dispose(),T=null)}let ee=o.quality==="med"||o.quality==="low"?o.quality:"high",Ce=0,Ee=0,V=0,ue=!1,fe=new Float64Array(3),ke=0,Ie=1,Ne=2;fe[ke]=NaN,fe[Ie]=NaN;let Ye=0,ze=!1,Xe=0,rt=!1,Vt=0,da=0,lt="",Ga=0,Za=0,la=0,Nt=0,ve="",P=0,Mt=0,gt=!1,tt=new Float32Array(2),kt=new Float32Array(4),xt=new Float32Array(8),wa=12,ta=13,et=new Float32Array(Yi*4),fa=new Float32Array(Yi*3),ht=new Float32Array(3),Ma=new Uint8Array(16),dt={fieldSkipped:!1,lights:0,jumped:!1,skipped:"none",traced:0,live:[],moving:!1,skyMap:!1},Qe={prep:!1,field:!1,link:!1,casc:!1,final:!1,mask:0};function Xt(L){let ae=L.sky;fe[Ne]=(L.bounce!=null?+L.bounce:1)*1.37+(L.sceneScale!=null?+L.sceneScale:1)*2.11+(L.emitMin!=null?+L.emitMin:.02)*31.7+(L.opaqueAt!=null?+L.opaqueAt:.5)*5.3+(L.skyBelow!=null?+L.skyBelow:1)*7.9+(L.absorption!=null?+L.absorption:.008)*113.1+(L.solidDepth!=null?+L.solidDepth:4)*.61+(L.emitterOpacity!=null?+L.emitterOpacity:.1)*17.3+(L.bgOpacity!=null?+L.bgOpacity:0)*23.9+(L.lightGain!=null?+L.lightGain:.35)*3.3+(L.edgeFade!=null?+L.edgeFade*.0731:0)+(L.lowPool!=null?+L.lowPool*.0519:0)+(L.lowShadows===!1?.77:0)+(L.cadence!=null?+L.cadence:2)*.013+(L.cadenceFrom!=null?+L.cadenceFrom:0)*.0171+(ae?(+ae[0]||0)*41.3+(+ae[1]||0)*57.1+(+ae[2]||0)*71.9:0)}function Xa(){dt.live.length=0;for(let L in se)dt.live.push(L);U&&dt.live.push("half"),T&&dt.live.push("low"),C&&dt.live.push("shared")}function ca(){for(let L in se)(L!==ee||W(ee))&&Xe-se[L].lastUsed>d0&&A(L);T&&ee!=="low"&&Xe-P>d0&&Te(),U&&!W(ee)&&Xe-B>d0&&q(),C&&(ee==="low"||W(ee))&&Xe-Mt>d0&&le(),Xa()}function ia(L){L!==d&&(d=L,p=r+2*L,x=i+2*L,m++,le(),so())}function so(){rt=!1,Nt=0,fe[Ie]=NaN,lt="",Ee=0,V=0,fe[ke]=NaN,Ye=0;for(let L in se)for(let ae of se[L].casc)ae.valid=!1;U&&U.pass.resetHistory()}function _o(L,ae,oe,we){K.use(),e.uniform2i(K.loc.u_fsize,ae,oe);let be=0;for(let Pe=0;Pe<we.length;Pe++)L[1-be].bind(),w($t.u_seeds,L[be].tex[0]),e.uniform1i(K.loc.u_step,we[Pe]),wt(e),be=1-be;return L[be].tex[0]}function Qa(L,ae,oe,we){e.uniform2i(L.loc.u_N,ae.nx,ae.ny),e.uniform1fv(L.loc.u_s,ae.U,ta,1),tt[0]=ae.shift-mo(oe,ae.s)+d,tt[1]=ae.shift-mo(we,ae.s)+d,e.uniform2fv(L.loc.u_poff,tt),e.uniform1fv(L.loc.u_maxReloc,ae.U,wa,1)}function Ja(L,ae,oe,we){e.uniform1fv(L.loc.u_sU,ae.U,ta,1),tt[0]=ae.shift-mo(oe,ae.s)+d,tt[1]=ae.shift-mo(we,ae.s)+d,e.uniform2fv(L.loc.u_poffU,tt),e.uniform1fv(L.loc.u_maxRelocU,ae.U,wa,1)}function Ut(L,ae,oe,we,be,Pe,Oe,_t,jt,Dt){let ot=we.casc,ma=ot.length,Bt=Q();we.pWide&&!Bt.vol2&&(Bt.vol2=We(e,{width:p,height:x,attachments:[l]}));let Re=rt&&!Dt?Math.max(0,oe.bounce!=null?+oe.bounce:1):0,Ue=Dt?null:me(L),Rt=!Dt&&(!!Ue||L.skyOff===!0);if(dt.skyMap=!!Ue,we.lastUsed=Xe,Mt=Xe,be&&be.begin("gi.prep"),!Qe.prep){Bt.prep.bind(),g(z),w($t.u_scene,ae);let he=d>0&&L.gAlbedoWide?L.gAlbedoWide:null;w($t.u_albedo,he||L.gAlbedo||D),w($t.u_prev,b.tex[0]),e.uniform2i(z.loc.u_prevShift,Pe-Vt-d,Oe-da-d),e.uniform2i(z.loc.u_prevSize,r,i),e.uniform2i(z.loc.u_albOff,he?0:-d,he?0:-d);let it=we.def.legacy?0:Math.min(d,oe.edgeFade!=null?Math.max(0,+oe.edgeFade):l2);xt[0]=Re,xt[1]=oe.sceneScale!=null?+oe.sceneScale:1,xt[2]=oe.emitMin!=null?+oe.emitMin:.02,xt[3]=1/Math.max(.001,oe.opaqueAt!=null?+oe.opaqueAt:.5),xt[4]=it>0?1/it:0,e.uniform1fv(z.loc.u_bounce,xt,0,1),e.uniform1fv(z.loc.u_sceneScale,xt,1,1),e.uniform1fv(z.loc.u_emitMin,xt,2,1),e.uniform1fv(z.loc.u_opq,xt,3,1),e.uniform1fv(z.loc.u_edgeFade,xt,4,1),wt(e)}let Jt=Bt.prep.tex[1];w($t.u_surf,Bt.prep.tex[0]),w($t.u_vol,Jt),we.pWide&&(Qe.prep||(Bt.vol2.bind(),g(we.pWide),wt(e)),Jt=Bt.vol2.tex[0],w($t.u_vol,Jt)),be&&be.end();let vt=!Dt&&(jt||L.fieldStatic===!0)&&lt===we.name&&Ga===Pe&&Za===Oe;if(dt.fieldSkipped=vt,!vt&&!Qe.field){be&&be.begin("gi.field"),Bt.jfa[0].bind(),j.use(),wt(e);let he=_o(Bt.jfa,p,x,we.jfa);Bt.field.bind(),te.use(),w($t.u_seeds,he),xt[5]=we.reach,e.uniform1fv(te.loc.u_reach,xt,5,1),wt(e),be&&be.end(),lt=we.name,Ga=Pe,Za=Oe,la++}w($t.u_field,Bt.field.tex[0]);let It=oe.cadence!=null?oe.cadence|0:2,pa=oe.cadenceFrom!=null?Math.max(1,oe.cadenceFrom|0):-1,$a=we.def.legacy?Ce:Ee+V,mt=!Dt&&(ze||Ye>0)&&we.moveAt>0;dt.moving=mt;let qt=0;for(let he=0;he<ma;he++){let it=ot[he],St=pa>=0?he>=pa?2:1:mt&&it.perM>0?it.perM:it.per,na=mt&&it.perM>0?it.phM:it.ph;Ma[he]=Dt||_t||It<2||!it.valid||St<2||($a+na)%St===0?1:0,Ma[he]&&!(Qe.casc||Qe.mask&1<<he)&&(qt|=1<<he)}if(Dt||(dt.traced=qt),!Qe.link){be&&be.begin("gi.link");let he=we.pLink,it=!1;for(let St=0;St<ma-1;St++){let na=ot[St],bo=ot[St+1];!Ma[St]||na.linkEpoch===la||(it||(g(he),it=!0),na.link.bind(),e.uniform1f(he.loc.u_visTest,we.visTest||!na.bfix?1:0),Qa(he,na,Pe,Oe),e.uniform2i(he.loc.u_NUi,bo.nx,bo.ny),Ja(he,bo,Pe,Oe),wt(e),na.linkEpoch=la)}be&&be.end()}be&&be.begin("gi.casc");let ka=oe.sky,yo=typeof L.skyScale=="number"?L.skyScale:1;ht[0]=ka?(+ka[0]||0)*yo:0,ht[1]=ka?(+ka[1]||0)*yo:0,ht[2]=ka?(+ka[2]||0)*yo:0,Dt?(ht[0]=1,ht[1]=1,ht[2]=1):Rt&&(ht[0]=0,ht[1]=0,ht[2]=0);let eo=oe.skyBelow!=null?+oe.skyBelow:1,Ta=(oe.absorption!=null?Math.max(0,+oe.absorption||0):.008)*u,nr=oe.emitterOpacity!=null?Math.min(1,Math.max(0,+oe.emitterOpacity||0)):.1,Vo=oe.bgOpacity!=null?Math.min(1,Math.max(0,+oe.bgOpacity||0)):0;kt[0]=eo,kt[1]=Ta,kt[2]=nr,kt[3]=Vo;for(let he=ma-1;he>=0;he--){if(!(qt&1<<he))continue;let it=ot[he],St=it.prog;if(it.target.bind(),g(St),Qa(St,it,Pe,Oe),he===0){let na=mo(Math.floor(Pe/it.s),it.pad),bo=mo(Math.floor(Oe/it.s),it.pad);e.clearBufferfv(e.COLOR,0,yi),n&&e.clearBufferfv(e.COLOR,1,yi),e.viewport(na,bo,it.nx,it.ny),e.uniform2i(St.loc.u_fcOff,na,bo)}else e.uniform2i(St.loc.u_fcOff,0,0);if(e.uniform1i(St.loc.u_T,it.T),e.uniform1fv(St.loc.u_t0,it.U,0,1),e.uniform1fv(St.loc.u_t1,it.U,1,1),e.uniform2fv(St.loc.u_winA,it.U,2,2),e.uniform2fv(St.loc.u_winB,it.U,4,2),e.uniform1fv(St.loc.u_angStep,it.U,6,1),e.uniform1fv(St.loc.u_minStep,it.U,7,1),e.uniform1fv(St.loc.u_hit,it.U,8,1),e.uniform1i(St.loc.u_maxSteps,it.maxSteps),e.uniform3fv(St.loc.u_sky,ht),e.uniform1fv(St.loc.u_skyBelow,kt,0,1),e.uniform1fv(St.loc.u_sigma,kt,1,1),e.uniform2fv(St.loc.u_absorb,kt,2,2),!it.top){let na=ot[he+1];w($t.u_upper,na.target.tex[0]),he===0&&n&&w($t.u_upperDir,na.target.tex[1]),w($t.u_link,it.link.tex[0]),e.uniform2f(St.loc.u_NU,na.nx,na.ny),e.uniform1i(St.loc.u_TU,na.T),e.uniform2fv(St.loc.u_invTexU,it.U,10,2),Ja(St,na,Pe,Oe),e.uniform1fv(St.loc.u_tB,it.U,9,1),e.uniform2f(St.loc.u_upShift,na.valid?Math.floor(Pe/na.s)-na.lx:0,na.valid?Math.floor(Oe/na.s)-na.ly:0)}wt(e),it.lx=Math.floor(Pe/it.s),it.ly=Math.floor(Oe/it.s),it.valid=!0}be&&be.end(),be&&be.begin("gi.final");let Na=ot[0],ea=we.pFinal;if((Dt?S:b).bind(),g(ea),w($t.u_c0,Na.target.tex[0]),Qe.final||e.generateMipmap(e.TEXTURE_2D),n&&(w($t.u_c0dir,Na.target.tex[1]),Qe.final||e.generateMipmap(e.TEXTURE_2D)),Qa(ea,Na,Pe,Oe),e.uniform2i(ea.loc.u_c0Off,mo(Math.floor(Pe/Na.s),Na.pad),mo(Math.floor(Oe/Na.s),Na.pad)),tt[0]=1/(Na.nx+Na.pad),tt[1]=1/(Na.ny+Na.pad),e.uniform2fv(ea.loc.u_c0Inv,tt),e.uniform2f(ea.loc.u_guard,d,d),xt[6]=Math.max(.05,(oe.solidDepth!=null?+oe.solidDepth:4)/u),e.uniform1fv(ea.loc.u_solidDepth,xt,6,1),Le(ea,Ue,L,oe,Pe,Oe),Qe.final||wt(e),be&&be.end(),Dt){for(let he=0;he<ma;he++)ot[he].valid=!1;lt=""}}function Ae(L,ae,oe,we,be,Pe){let Oe=Se();P=Xe;let _t=mo(be,2),jt=mo(Pe,2);we&&we.begin("gi.field");let Dt=_.lowSeed;Oe.jfa[0].bind(),g(Dt),w($t.u_scene,ae),e.uniform2i(Dt.loc.u_par,_t,jt),e.uniform2i(Dt.loc.u_guard,d,d),wt(e);let ot=_o(Oe.jfa,J,F,r2);Oe.field.bind(),te.use(),w($t.u_seeds,ot),e.uniform1f(te.loc.u_reach,15),wt(e),we&&we.end(),we&&we.begin("gi.final");let ma=L.lights,Bt=ma?Math.min(typeof L.lightCount=="number"?L.lightCount:ma.length,ma.length):0,Re=oe.lightGain!=null?+oe.lightGain:.35,Ue=0;for(let qt=0;qt<Bt&&Ue<Yi;qt++){let ka=ma[qt];if(!ka||!(ka.intensity>0)||!(ka.radius>0))continue;let yo=ka.gi??1;if(!(yo>0))continue;let eo=ka.color;et[Ue*4]=ka.x,et[Ue*4+1]=ka.y,et[Ue*4+2]=ka.radius,et[Ue*4+3]=ka.intensity*Re*yo,fa[Ue*3]=eo?eo[0]:1,fa[Ue*3+1]=eo?eo[1]:1,fa[Ue*3+2]=eo?eo[2]:1,Ue++}dt.lights=Ue;let Rt=_.lowLight,Jt=mo(Math.floor(be/2),io/2),vt=mo(Math.floor(Pe/2),io/2),It=oe.lowPool!=null?Math.max(0,+oe.lowPool||0):Ph;if(It>0){let qt=_.lowEmit;Oe.emit.bind(),e.clearBufferfv(e.COLOR,0,yi),e.viewport(Jt,vt,J,F),g(qt),w($t.u_scene,ae),e.uniform2i(qt.loc.u_par,_t,jt),e.uniform2i(qt.loc.u_guard,d,d),e.uniform2f(qt.loc.u_fcOff,Jt,vt),e.uniform1f(qt.loc.u_sceneScale,oe.sceneScale!=null?+oe.sceneScale:1),e.uniform1f(qt.loc.u_emitMin,oe.emitMin!=null?+oe.emitMin:.02),wt(e),w($t.u_emit,Oe.emit.tex[0]),e.generateMipmap(e.TEXTURE_2D)}else w($t.u_emit,Oe.emit.tex[0]);Oe.light.bind(),e.clearBufferfv(e.COLOR,0,yi),n&&e.clearBufferfv(e.COLOR,1,yi),e.viewport(Jt,vt,J,F),g(Rt),e.uniform2f(Rt.loc.u_fcOff,Jt,vt),w($t.u_fieldL,Oe.field.tex[0]),e.uniform2f(Rt.loc.u_par,_t,jt),e.uniform2f(Rt.loc.u_invLow,1/J,1/F),e.uniform1i(Rt.loc.u_n,Ue),e.uniform4fv(Rt.loc.u_lpos,et),e.uniform3fv(Rt.loc.u_lcol,fa);let pa=oe.sky,$a=typeof L.skyScale=="number"?L.skyScale:1;ht[0]=pa?(+pa[0]||0)*$a:0,ht[1]=pa?(+pa[1]||0)*$a:0,ht[2]=pa?(+pa[2]||0)*$a:0,e.uniform3fv(Rt.loc.u_sky,ht),e.uniform1f(Rt.loc.u_sigma,oe.absorption!=null?Math.max(0,+oe.absorption||0):.008),e.uniform1f(Rt.loc.u_shadows,oe.lowShadows===!1?0:1),e.uniform2f(Rt.loc.u_emitInv,1/(J+io/2),1/(F+io/2)),e.uniform1f(Rt.loc.u_pool,It),wt(e);let mt=_.lowFinal;b.bind(),g(mt),w($t.u_scene,ae),w($t.u_c0,Oe.light.tex[0]),e.generateMipmap(e.TEXTURE_2D),n&&(w($t.u_c0dir,Oe.light.tex[1]),e.generateMipmap(e.TEXTURE_2D)),e.uniform2f(mt.loc.u_par,_t,jt),e.uniform2f(mt.loc.u_c0Off,Jt,vt),e.uniform2f(mt.loc.u_c0Inv,1/(J+io/2),1/(F+io/2)),e.uniform2i(mt.loc.u_guard,d,d),e.uniform1f(mt.loc.u_solidDepth,Math.max(.05,oe.solidDepth!=null?+oe.solidDepth:4)),wt(e),we&&we.end(),lt="",dt.traced=0,dt.fieldSkipped=!1}let ua={directionTex:n?b.tex[1]:null,encoding:n?{type:"linear",range:1}:{type:"sqrt",range:16},profile:!1,render(L){if(!L||!L.scene)return b.tex[0];let ae=L.quality;ae!==ee&&(ae==="high"||ae==="med"||ae==="low")&&(ee=ae);let oe=L.env&&L.env.gi||Nh,we=L.camera,be=(we?Math.floor(+we.x||0):0)-1,Pe=(we?Math.floor(+we.y||0):0)-1,Oe=ua.profile&&L.timer?L.timer:null,_t=L.sceneWide&&L.guard>0&&ua.wantsGuard(ee)?L.guard|0:0;_t!==d&&ia(_t),Xe++,ee==="low"?P=Xe:W(ee)?B=Xe:(Mt=Xe,se[ee]&&(se[ee].lastUsed=Xe)),(Xe&63)===0&&ca();let jt=_t>0?L.sceneWide:L.scene,Dt=typeof L.skyScale=="number"?L.skyScale:1,ot=ee==="low"?null:me(L);Xt(oe);let ma=fe[Ne]+Dt*.917+(ot?.0613+(ot.rev|0)%4096*37e-5:0)+(L.skyOff===!0?.0291:0),Bt=oe.sky;if(L.sceneEmpty===!0&&!(Dt>0&&Bt&&(Bt[0]>0||Bt[1]>0||Bt[2]>0))){gt||(b.bind(),e.colorMask(!0,!0,!0,!0),e.clearBufferfv(e.COLOR,0,yi),n&&e.clearBufferfv(e.COLOR,1,yi),gt=!0);for(let vt in se)for(let It of se[vt].casc)It.valid=!1;return rt=!0,Vt=be,da=Pe,Nt=0,lt="",dt.skipped="empty",dt.traced=0,dt.fieldSkipped=!0,b.tex[0]}gt=!1;let Re=typeof L.time=="number"?L.time:NaN,Ue=Re-fe[ke];if(ue=rt&&(Ue<0||Ue>n2),fe[ke]=Re,ue){rt=!1,Ee=0,V=0;for(let vt in se)for(let It of se[vt].casc)It.valid=!1}let Rt=L.sceneStatic===!0&&rt&&be===Vt&&Pe===da&&ma===fe[Ie]&&ee===ve;if(Rt&&L.giFull!==!0){if(Nt>=i2)return dt.skipped="static",b.tex[0];Nt++}else Nt=0;fe[Ie]=ma,ve=ee,dt.skipped="none",ue||(Ue===0?V++:(Ee++,V=0));let Jt=ee==="low"||W(ee)?0:H(ee).moveAt;if(Jt>0&&rt&&!ue&&Math.max(Math.abs(be-Vt),Math.abs(Pe-da))>=Jt?Ye=f2:Ye>0&&Ye--,e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.DITHER),e.colorMask(!0,!0,!0,!0),Ce++,ee==="low")Ae(L,jt,oe,Oe,be,Pe);else if(W(ee))ie(L,jt,oe,be,Pe,!1);else{let vt=H(ee);if(Ut(L,jt,oe,vt,Oe,be,Pe,Rt||L.giFull===!0||ue,!1,!1),ue&&!vt.def.legacy)for(let It=1;It<s2;It++)rt=!0,Vt=be,da=Pe,Ut(L,jt,oe,vt,Oe,be,Pe,!0,!0,!1)}return dt.jumped=ue,rt=!0,Vt=be,da=Pe,e.activeTexture(e.TEXTURE0),b.tex[0]},bakeSky(L){if(!L)return S&&(S.dispose(),S=null),U&&U.pass.bakeSky(null),null;let ae=L.quality==="med"||L.quality==="low"||L.quality==="high"?L.quality:ee;if(!n||!L.scene||ae==="low")return null;let oe=L.env&&L.env.gi||Nh,we=L.camera,be=(we?Math.floor(+we.x||0):0)-1,Pe=(we?Math.floor(+we.y||0):0)-1,Oe=L.sceneWide&&L.guard>0&&ua.wantsGuard(ae)?L.guard|0:0;return Oe!==d&&ia(Oe),S||(S=We(e,{width:r,height:i,attachments:[l,M]})),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.DITHER),e.colorMask(!0,!0,!0,!0),W(ae)?ie(L,Oe>0?L.sceneWide:L.scene,oe,be,Pe,!0):Ut(L,Oe>0?L.sceneWide:L.scene,oe,H(ae),null,be,Pe,!0,!1,!0),e.activeTexture(e.TEXTURE0),{tex:S.tex[0],dir:S.tex[1]}},lowPool(){return Ph>0},wantsGuard(L){return(L==="high"||L==="med")&&N(L).guard!==!1},setQuality(L){L!=="high"&&L!=="med"&&L!=="low"||(ee=L,L==="low"?(Se(),P=Xe):W(L)?(Y(),B=Xe):(H(L).lastUsed=Xe,Q(),Mt=Xe),Xa())},resetHistory:so,dispose(){for(let L in _)e.deleteProgram(_[L].program);for(let L in se)A(L);Te(),q(),le(),b.dispose(),S&&(S.dispose(),S=null),e.deleteTexture(D)},debug:{width:r,height:i,isFloat:n,stats:dt,skip:Qe,get quality(){return ee},get guard(){return d},get frame(){return Ce},get tier(){return ee==="low"?null:W(ee)?Y().pass.debug.tier:H(ee)},get half(){return U?U.pass:null},get low(){return T},out:b,get targets(){let L=Q();return{prep:L.prep,vol2:L.vol2,jfa:L.jfa,field:L.field,out:b}},freeIdle:ca,expire(){for(let L in se)se[L].lastUsed=-1e9;P=-1e9,Mt=-1e9,B=-1e9,ca()},jfaSteps:Oh,useLegacy(L){ze!==!!L&&(ze=!!L,so())},get legacy(){return ze},get moveHold(){return Ye},defineTier(L,ae){ae?re[L]={...Ch[L],...ae}:delete re[L],delete k[L],A(L),L==="med"&&q(),so()},taps(){if(W(ee))return U?U.pass.debug.taps():[];let L=ee==="low"?null:se[ee];if(!L||!n)return[];let ae=e.createFramebuffer(),oe=[];e.bindFramebuffer(e.FRAMEBUFFER,ae);for(let we of L.casc){let be=we.target.width,Pe=we.target.height,Oe=new Float32Array(be*Pe*4);e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,we.target.tex[we.c===0?1:0],0),e.readBuffer(e.COLOR_ATTACHMENT0),e.readPixels(0,0,be,Pe,e.RGBA,e.FLOAT,Oe);let _t=0;for(let jt=we.c===0?2:3;jt<Oe.length;jt+=4)_t+=Oe[jt];oe.push(Math.round(_t))}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(ae),oe}}};return ua}var Bh=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,c2=`${Bh}
uniform sampler2D u_tex;      // bakeSky fluence (r = openness), buffer size
uniform sampler2D u_dir;      // bakeSky direction (rg)
uniform ivec2 u_org;          // map texel of view px (0, 0)
uniform vec2 u_view;          // view size in px
uniform vec2 u_ramp;          // 1 / ramp width per axis (px)
uniform int u_pad;            // buffer px of view px 0
out vec4 o;
void main() {
  ivec2 v = ivec2(gl_FragCoord.xy) - u_org;
  vec2 c = vec2(v) + 0.5;
  vec2 e = min(c, u_view - c) * u_ramp;                       // 0 at the edge of the view, 1 inside the ramp
  float w = clamp(e.x, 0.0, 1.0) * clamp(e.y, 0.0, 1.0);
  float op = max(texelFetch(u_tex, v + u_pad, 0).r, 0.0);
  vec2 d = texelFetch(u_dir, v + u_pad, 0).rg;
  o = vec4(op, op * d.x, op * d.y, 1.0) * w;
}
`,u2=`${Bh}
uniform sampler2D u_acc;
out vec4 o;
void main() {
  vec4 a = texelFetch(u_acc, ivec2(gl_FragCoord.xy), 0);
  if (a.a <= 1.0e-6) { o = vec4(0.0, 128.0 / 255.0, 128.0 / 255.0, 0.0); return; }
  float op = a.r / a.a;
  vec2 d = a.r > 1.0e-7 ? a.gb / a.r : vec2(0.0);
  float l = length(d);
  if (l > 1.0) d /= l;
  o = vec4(sqrt(clamp(op, 0.0, 1.0)), (d * 127.0 + 128.0) / 255.0, 1.0);
}
`;function Uh(e,t,a,o={}){let r=o.pad??1,i=a.width-2*r,n=a.height-2*r,l=!!t.floatTargets,f=Math.min(t.maxTextureSize,8192),s=null,c=null,u=null,h=null,d=new Int32Array(4),p=new Float32Array(2),x=new Float32Array(4),m={tex:null,x:0,y:0,w:0,h:0,rev:0},_=!1;function R(){s||(s=st(e,Lt,c2,"sky.add"),s.use(),e.uniform1i(s.loc.u_tex,0),e.uniform1i(s.loc.u_dir,1),c=st(e,Lt,u2,"sky.resolve"),c.use(),e.uniform1i(c.loc.u_acc,0))}return{ok:l,get map(){return m.tex?m:null},get building(){return _},get bytes(){return(u?u.width*u.height*4:0)+(h?h.width*h.height*8:0)},begin(g,w,M,b,D,J){if(!l||!(M>0&&b>0)||M>f||b>f)return!1;R();let F=!!u&&u.width===M&&u.height===b&&m.x===g&&m.y===w;if(!(!!D&&F&&!!m.tex))u&&(u.width!==M||u.height!==b)&&(u.dispose(),u=null),u||(u=We(e,{width:M,height:b,attachments:[{}]})),J&&F||(m.tex=null),m.x=g,m.y=w,m.w=M,m.h=b,d[0]=0,d[1]=0,d[2]=M,d[3]=b;else{let T=D,S=Math.max(0,Math.floor(T[0])),z=Math.max(0,Math.floor(T[1]));d[0]=S,d[1]=z,d[2]=Math.max(0,Math.min(M,Math.ceil(T[0]+T[2]))-S),d[3]=Math.max(0,Math.min(b,Math.ceil(T[1]+T[3]))-z)}return h&&(h.width!==M||h.height!==b)&&(h.dispose(),h=null),h||(h=We(e,{width:M,height:b,attachments:[{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}]})),h.bind(),e.disable(e.BLEND),e.enable(e.SCISSOR_TEST),e.scissor(d[0],d[1],d[2],d[3]),e.clearBufferfv(e.COLOR,0,x),e.disable(e.SCISSOR_TEST),_=!0,!0},add(g,w,M,b,D,J){if(!_||!h||!s)return;let F=M-m.x,C=b-m.y,T=Math.max(d[0],F),S=Math.max(d[1],C),z=Math.min(d[0]+d[2],F+i),j=Math.min(d[1]+d[3],C+n);z<=T||j<=S||(h.bind(),e.enable(e.SCISSOR_TEST),e.scissor(T,S,z-T,j-S),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),s.use(),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,w),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,g),e.uniform2i(s.loc.u_org,F,C),p[0]=i,p[1]=n,e.uniform2fv(s.loc.u_view,p),p[0]=1/Math.max(1,D),p[1]=1/Math.max(1,J),e.uniform2fv(s.loc.u_ramp,p),e.uniform1i(s.loc.u_pad,r),wt(e),e.disable(e.BLEND),e.disable(e.SCISSOR_TEST))},finish(){if(!_||!h||!u||!c){_=!1;return}u.bind(),e.disable(e.BLEND),e.enable(e.SCISSOR_TEST),e.scissor(d[0],d[1],d[2],d[3]),c.use(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,h.tex[0]),wt(e),e.disable(e.SCISSOR_TEST),h.dispose(),h=null,_=!1,m.tex=u.tex[0],m.rev=m.rev+1|0},cancel(){h&&(h.dispose(),h=null),_=!1},release(){h&&(h.dispose(),h=null),u&&(u.dispose(),u=null),m.tex=null,m.w=0,m.h=0,_=!1},dispose(){h&&h.dispose(),u&&u.dispose(),h=null,u=null,m.tex=null,_=!1,s&&e.deleteProgram(s.program),c&&e.deleteProgram(c.program),s=null,c=null}}}var Zi={high:512,med:216,low:125},m0=1,h2=.4,d2=`
uint hashu(ivec2 p) {
  uint h = (uint(p.x) * 0x27d4eb2du) ^ (uint(p.y) * 0x165667b1u);
  h ^= h >> 15; h *= 0x2c1b3c6du; h ^= h >> 12; h *= 0x297a2d39u; h ^= h >> 15;
  return h;
}
float h21(ivec2 p) { return float(hashu(p) >> 8) * (1.0 / 16777216.0); }
float vnoise1(float x) {
  float i = floor(x), u = x - i; u = u * u * (3.0 - 2.0 * u);
  return mix(h21(ivec2(int(i), 77)), h21(ivec2(int(i) + 1, 77)), u);
}
float vnoise2(vec2 p) {
  ivec2 i = ivec2(floor(p)); vec2 u = fract(p); u = u * u * (3.0 - 2.0 * u);
  return mix(mix(h21(i), h21(i + ivec2(1, 0)), u.x), mix(h21(i + ivec2(0, 1)), h21(i + ivec2(1, 1)), u.x), u.y);
}`,m2=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_gAux;
uniform sampler2D u_gAlbedo;
uniform ivec2 u_anchor;      // world-anchoring offset (0/1 per axis)
uniform vec4  u_z;           // x zNear, y zFar, z zFrame, w farGain
uniform vec4  u_glow;        // xy centre (buffer px), z 1/radius x (px), w glow weight
uniform vec4  u_glowB;       // x 1/radius y (px), y weight of source 2 (0 = none), zw centre of source 2 (buffer px)
uniform vec2  u_glowC;       // source 2: 1/radius x, 1/radius y
uniform vec4  u_glowD;       // source 3 (a third sky gap): x weight (0 = none), yz centre (buffer px)
uniform vec2  u_glowE;       // source 3: 1/radius x, 1/radius y
uniform float u_glowPow;     // exponent on d\xB2: 1 = gaussian, 2 = flat-topped with steeper sides
uniform vec4  u_k;           // x kOcc, y kSky, z skyLum, w 1/KMAX
uniform float u_midOcc;      // extinction scale of layers inside the volume
out vec4 o_color;
void main() {
  ivec2 size = textureSize(u_gAux, 0);
  ivec2 base = ivec2(gl_FragCoord.xy) * 2 - u_anchor;
  float S = 0.0, K = 0.0;
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    ivec2 p = clamp(base + ivec2(i, j), ivec2(0), size - 1);
    float z = texelFetch(u_gAux, p, 0).r;
    if (z < 0.002) z = 1.0;                                   // empty = sky
    vec2 d = (vec2(p) + 0.5 - u_glow.xy) * vec2(u_glow.z, u_glowB.x);
    float gs = exp(-pow(dot(d, d), u_glowPow));
    if (u_glowB.y > 0.0) { vec2 d2 = (vec2(p) + 0.5 - u_glowB.zw) * u_glowC; gs = min(gs + u_glowB.y * exp(-dot(d2, d2)), 1.0); }
    if (u_glowD.x > 0.0) { vec2 d3 = (vec2(p) + 0.5 - u_glowD.yz) * u_glowE; gs = min(gs + u_glowD.x * exp(-dot(d3, d3)), 1.0); }
    float g = mix(1.0, gs, u_glow.w);
    if (u_k.z > 0.0) {
      vec3 a = texelFetch(u_gAlbedo, p, 0).rgb;
      g *= mix(1.0, dot(a * a, vec3(0.2126, 0.7152, 0.0722)), u_k.z);
    }
    if (z >= u_z.y) { S += g; K += u_k.y; }
    else if (z > u_z.x) {
      float r = (z - u_z.x) / (u_z.y - u_z.x);
      S += g * u_z.w * r * r; K += u_k.x * u_midOcc * (1.0 - r) * (1.0 - r);
    } else if (z >= u_z.z) { K += u_k.x; }
  }
  o_color = vec4(S * 0.25, sqrt(K * 0.25 * u_k.w), 0.0, 1.0);
}`,p2=(e,t)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define TAPS ${e}
uniform sampler2D u_src;      // mask (stage 0) or (L, T) of the previous stage
uniform vec2  u_srcTexel;     // 1 / size of the anchored half-res textures
uniform vec2  u_anchor;       // world-anchoring offset of those textures (buffer px)
uniform vec2  u_fragOff;      // buffer px = gl_FragCoord.xy * 2 + u_fragOff
uniform vec3  u_light;        // radial: xy = origin (buffer px), z = 1 \xB7 parallel: xy = unit vector toward the light, z = 0
uniform vec4  u_march;        // x step (px), y decay per tap, z emission per tap (stage 0), w KMAX
uniform float u_soft;         // penumbra: cone width per px of distance (stages 1, 2 read mips)
${t===2?`
uniform vec3  u_color;        // colour \xD7 intensity
uniform vec4  u_streak;       // x 1/scale, y contrast, z dust amount, w motes amount
uniform vec4  u_phase;        // xyz = beam octave phases, w = dust phase
uniform vec4  u_ref;          // x reference radius (px), yz = lateral origin of the beam pattern (px), w time (s)
uniform vec2  u_breathe;      // x amplitude, y phase (2\u03C0 t / period)
uniform vec2  u_camera;
uniform float u_bars;         // 1 = env.shafts.bars: output the transmittance toward the light, no beam structure
${d2}`:""}
out vec4 o_color;
void main() {
  vec2 bufPx = gl_FragCoord.xy * 2.0 + u_fragOff;
  vec2 toL; float maxT;
  if (u_light.z > 0.5) { vec2 d = u_light.xy - bufPx; maxT = length(d); toL = d / max(maxT, 1.0e-3); }
  else { toL = u_light.xy; maxT = 1.0e9; }
  float L = 0.0, T = 1.0, w = 1.0;
  for (int j = 0; j < TAPS; j++) {
    float t = (float(j)${t===0?" + 0.5":""}) * u_march.x;
    if (t > maxT) break;
${t===0?`
    vec4 s = textureLod(u_src, (bufPx + toL * t + u_anchor) * 0.5 * u_srcTexel, 0.0);`:`
    // cone: segments farther from the pixel are read from a wider footprint (mip) \u2192 penumbrae widen with distance
    float lod = j == 0 ? 0.0 : log2(max(u_soft * (t + 0.5 * u_march.x), 1.0));
    vec4 s = textureLod(u_src, (bufPx + toL * t + u_anchor) * 0.5 * u_srcTexel, lod);`}
${t===0?`
    L += T * w * s.r * u_march.z;
    T *= exp(-s.g * s.g * u_march.w * u_march.x);`:`
    L += T * w * s.r;
    T *= s.g;`}
    w *= u_march.y;
  }
${t===2?`
  // ---- beam structure: 1D noise of the lateral coordinate (constant along each ray)
  float a, r;
  if (u_light.z > 0.5) { vec2 rel = bufPx - u_light.xy; r = length(rel); a = atan(rel.x, rel.y) * u_ref.x; }
  else { vec2 rel = bufPx - u_ref.yz; a = dot(rel, vec2(-toL.y, toL.x)); r = 400.0 - dot(rel, toL); }
  a *= u_streak.x;
  float b = 0.46 * vnoise1(a + u_phase.x) + 0.24 * vnoise1(a * 2.37 + u_phase.y) + 0.30 * vnoise1(a * 0.41 + u_phase.z);
  float beam = smoothstep(0.30, 0.70, b);
  float f = 1.0 + u_streak.y * (beam * 2.0 - 1.0);
  // per-beam breathing: same slow period everywhere, phase varies smoothly across the beams
  if (u_breathe.x > 0.0) f *= 1.0 + u_breathe.x * sin(u_breathe.y + 12.566 * vnoise1(a * 0.37 + 5.3));
  // ---- dust density: very low frequency, sliding slowly down the beams
  f *= 1.0 + u_streak.z * (vnoise2(vec2(a * 0.7 + 9.0, r * 0.009 - u_phase.w)) - 0.5) * 1.6;
  // ---- motes: sparse soft specks that twinkle inside the light
  float m = 0.0;
  if (u_streak.w > 0.0) {
    vec2 mp = (bufPx + u_camera * 0.6 + vec2(sin(u_ref.w * 0.23) * 3.0, -u_ref.w * 1.6)) / 11.0;
    ivec2 ci = ivec2(floor(mp)); float hs = h21(ci);
    if (hs < 0.28) {
      vec2 c = 0.2 + 0.6 * vec2(h21(ci + ivec2(13, 57)), h21(ci + ivec2(91, 7)));
      float tw = 0.5 + 0.5 * sin(u_ref.w * (0.7 + hs * 7.0) + hs * 140.0);
      m = smoothstep(1.7, 0.4, length(fract(mp) - c) * 11.0) * tw * tw * tw * u_streak.w * 3.0;
    }
  }
  if (u_bars > 0.5) { L = T; f = 1.0; m = 0.0; }
  o_color = vec4(u_color * max(L * (f + m), 0.0), L);`:`
  o_color = vec4(L, T, 0.0, 1.0);`}
}`;function qh(e,t,a){let o=a.width,r=a.height,i=gr(a.viewWidth||a.width-2,a.viewHeight||a.height-2),n=Math.ceil(o/2),l=Math.ceil(r/2),f=n+1,s=l+1,c=qo(e,t),u={filter:e.LINEAR},h=We(e,{width:f,height:s,attachments:[u]}),d=We(e,{width:f,height:s,attachments:[{...c,...u}]}),p=We(e,{width:f,height:s,attachments:[{...c,...u}]});for(let K of[d,p])e.bindTexture(e.TEXTURE_2D,K.tex[0]),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.generateMipmap(e.TEXTURE_2D);e.bindTexture(e.TEXTURE_2D,null);let x=We(e,{width:n,height:l,attachments:[{...c,...u}]}),m=st(e,Lt,m2,"shafts.mask"),_={},R=K=>_[K]||(_[K]=[0,1,2].map(te=>st(e,Lt,p2(K,te),`shafts.march${te}.${K}`))),g="high",w=K=>Math.max(3,Math.min(12,Math.round(Math.cbrt(K))));R(w(Zi.high));let M={u_gAux:{tex:null,unit:0},u_gAlbedo:{tex:null,unit:1},u_anchor:new Int32Array(2),u_z:new Float32Array(4),u_glow:new Float32Array(4),u_k:new Float32Array(4),u_midOcc:.15,u_glowB:new Float32Array(4),u_glowC:new Float32Array(2),u_glowD:new Float32Array(4),u_glowE:new Float32Array(2),u_glowPow:1},b={u_src:{tex:null,unit:0},u_srcTexel:new Float32Array([1/f,1/s]),u_anchor:new Float32Array(2),u_fragOff:new Float32Array(2),u_light:new Float32Array(3),u_march:new Float32Array(4),u_soft:0,u_color:new Float32Array(3),u_streak:new Float32Array(4),u_phase:new Float32Array(4),u_ref:new Float32Array(4),u_camera:new Float32Array(2),u_breathe:new Float32Array(2),u_bars:0},D=new Float32Array(13),J=null,F=null,C=null,T=null,S=null,z=null,j=[];return{render(K){let te=K.env||{},Q=te.shafts||{},le=Q.streak||{};e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.STENCIL_TEST),e.colorMask(!0,!0,!0,!0);let se=at(Q.intensity,.75);if(Q.enabled===!1||Q.enabled===void 0&&!te.shafts||se<=0||!K.gAux)return D[0]=0,K.shaftBeam=D,x.bind(),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),x.tex[0];let re=K.camera,k=re?Math.floor(re.x):0,N=re?Math.floor(re.y):0,H=Q.anchor==="screen",$=H?0:k+1&1,A=H?0:N+1&1,U=+K.time||0,B=at(Q.fps,12),Y=B>0?Math.floor(U*B)/B:U,q=at(Q.zNear,.5),W=Math.max(at(Q.zFar,.95),q+.01),ie=!!Q.bars,me=Math.min(1,Math.max(0,at(Q.occlusion,ie?.7:.4))),De=me*me*m0,Le=ie?0:Math.min(m0,1/Math.max(1,at(Q.sourceDepth,20*i))),Se=Q.source||te.sky&&te.sky.glow||null,Te=te.well&&typeof te.well.x=="number"?te.well:null,ee=Te?at(Te.parallax,.25):0,Ce=K.cameraF?+K.cameraF.x||0:k,Ee=Te?Math.floor(Ce*ee):0,V=K.cameraF?+K.cameraF.y||0:N,ue=Te&&typeof Te.y=="number"?Te.y-Math.floor(V*ee)+1:0;M.u_gAux.tex=K.gAux,M.u_gAlbedo.tex=K.gAlbedo||K.gAux,M.u_anchor[0]=$,M.u_anchor[1]=A,M.u_z[0]=q,M.u_z[1]=W,M.u_z[2]=at(Q.zFrame,.2),M.u_z[3]=Math.max(0,at(Q.farGain,.9));let fe=Se?at(Se.radius,.6):.6;M.u_glow[0]=Te?Te.x-Ee+1:(Se?at(Se.x,.5):.5)*o,M.u_glow[1]=ue+(Se?at(Se.y,0):0)*r,M.u_glow[2]=1/Math.max(1,fe*r),M.u_glow[3]=Se||Te?Math.min(1,Math.max(0,at(Q.glowWeight,1))):0,M.u_glowB[0]=1/Math.max(1,(Se?at(Se.radiusY,fe):fe)*r),M.u_glowPow=Math.min(4,Math.max(.5,Se?at(Se.power,1):1));let ke=Q.sources&&Q.sources.length?Q.sources[0]:null;if(ke&&M.u_glow[3]>0){let P=at(ke.radius,.3);M.u_glowB[1]=Math.max(0,at(ke.weight,.5)),M.u_glowB[2]=typeof ke.worldX=="number"?ke.worldX-Math.floor(Ce*(ee||.25))+1:at(ke.x,.5)*o,M.u_glowB[3]=typeof ke.worldY=="number"?ke.worldY-Math.floor(V*(ee||.25))+1:at(ke.y,0)*r,M.u_glowC[0]=1/Math.max(1,P*r),M.u_glowC[1]=1/Math.max(1,at(ke.radiusY,P)*r)}else M.u_glowB[1]=0;let Ie=Q.sources&&Q.sources.length>1?Q.sources[1]:null;if(Ie&&M.u_glow[3]>0){let P=at(Ie.radius,.3);M.u_glowD[0]=Math.max(0,at(Ie.weight,.5)),M.u_glowD[1]=typeof Ie.worldX=="number"?Ie.worldX-Math.floor(Ce*(ee||.25))+1:at(Ie.x,.5)*o,M.u_glowD[2]=typeof Ie.worldY=="number"?Ie.worldY-Math.floor(V*(ee||.25))+1:at(Ie.y,0)*r,M.u_glowE[0]=1/Math.max(1,P*r),M.u_glowE[1]=1/Math.max(1,at(Ie.radiusY,P)*r)}else M.u_glowD[0]=0;M.u_k[0]=De,M.u_k[1]=Le,M.u_k[2]=K.gAlbedo?Math.max(0,at(Q.skyLum,0)):0,M.u_k[3]=1/m0,M.u_midOcc=Math.max(0,at(Q.midOcclusion,ie?0:.15)),h.bind(),m.use(),m.set(M),wt(e);let Ne=w(at(Q.samples,Zi[K.quality]||Zi[g]||Zi.high)),Ye=R(Ne),Xe=Math.max(8,at(Q.density,1.5)*r)/(Ne*Ne*Ne),rt=Math.log(Math.min(1,Math.max(.5,at(Q.decay,.985))))*32/r,Vt=ie?!1:Q.mode?Q.mode==="radial":!!Q.origin;if(Vt){let P=Q.origin||g2;b.u_light[0]=at(P[0],.5)*o,b.u_light[1]=at(P[1],-.35)*r,b.u_light[2]=1}else{let P=Q.dir||te.sun&&te.sun.dir||v2,Mt=+P[0]||0,gt=+P[1]||0,tt=Math.hypot(Mt,gt);tt<1e-6?(Mt=0,gt=1):(Mt/=tt,gt/=tt),b.u_light[0]=-Mt,b.u_light[1]=-gt,b.u_light[2]=0}b.u_anchor[0]=$,b.u_anchor[1]=A;let da=Q.color||w2,lt=se*h2;b.u_color[0]=at(da[0],1)*lt,b.u_color[1]=at(da[1],1)*lt,b.u_color[2]=at(da[2],1)*lt;let Ga=Math.max(3,le.count>0?o/le.count:at(le.scale,36*i));b.u_streak[0]=1/Ga,b.u_streak[1]=Math.min(1,Math.max(0,at(le.contrast,.26))),b.u_streak[2]=Math.max(0,at(Q.noise,0)),b.u_streak[3]=Math.max(0,at(Q.motes,0));let Za=wr(te,at(le.speed,0))*Y/Ga+(Te?0:k*at(le.parallax,.1)/Ga),la=at(le.sway,0)>0?at(le.sway,0)*Math.sin(6.2831853*U/Math.max(1,Gn(te,at(le.swayPeriod,24))))/Ga:0;b.u_phase[0]=Za+la+3.7,b.u_phase[1]=-Za*1.7+la*2.37+31.7,b.u_phase[2]=Za*.45+la*.41+7.3,b.u_phase[3]=wr(te,Y*.06),b.u_ref[0]=Vt?Math.max(60,Math.hypot(b.u_light[0]-o/2,b.u_light[1]-r/2)):1,b.u_ref[1]=Te?M.u_glow[0]:o/2,b.u_ref[2]=r/2,b.u_ref[3]=U,b.u_breathe[0]=Math.max(0,at(le.breathe,0)),b.u_breathe[1]=6.2831853*U/Math.max(.5,Gn(te,at(le.breathePeriod,6.5))),D[0]=1,D[1]=b.u_streak[0],D[2]=b.u_phase[0],D[3]=b.u_phase[1],D[4]=b.u_phase[2],D[5]=b.u_light[0],D[6]=b.u_light[1],D[7]=b.u_ref[1],D[8]=b.u_ref[2],D[9]=b.u_light[2],D[10]=b.u_ref[0],D[11]=b.u_breathe[0],D[12]=b.u_breathe[1],K.shaftBeam=D,b.u_camera[0]=k,b.u_camera[1]=N;let Nt=Math.max(0,at(Q.softness,ie?0:.4));b.u_soft=Nt,b.u_bars=ie?1:0;let ve=Xe;for(let P=0;P<3;P++){let Mt=P===0?d:P===1?p:x;b.u_src.tex=P===0?h.tex[0]:P===1?d.tex[0]:p.tex[0],b.u_fragOff[0]=P===2?0:-$,b.u_fragOff[1]=P===2?0:-A,b.u_march[0]=ve,b.u_march[1]=Math.exp(rt*ve),b.u_march[2]=1-Math.exp(-Le*Xe),b.u_march[3]=m0,Mt.bind(),Ye[P].use(),Ye[P].set(b),wt(e),P<2&&Nt>0&&(e.bindTexture(e.TEXTURE_2D,Mt.tex[0]),e.generateMipmap(e.TEXTURE_2D)),ve*=Ne}return e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),x.tex[0]},outWidth:n,outHeight:l,canFreeze:!!t.floatTargets,freezeBegin(K){let te=1,Q=0,le=[];for(let se of K)le.push(Q),te=Math.max(te,se.w),Q+=se.h+b2;return Q=Math.max(1,Q),(!J||J.width!==te||J.height!==Q)&&(J&&J.dispose(),J=We(e,{width:te,height:Q,attachments:[{...c,...u}]})),(!F||F.width!==te||F.height!==Q)&&(F&&F.dispose(),F=We(e,{width:te,height:Q,attachments:[{...c},{...c}]})),(!C||C.width!==te||C.height!==Q)&&(C&&C.dispose(),C=We(e,{width:te,height:Q,attachments:[{...c}]})),S||(S=st(e,Lt,x2,"shafts.freezeAdd"),T=st(e,Lt,_2,"shafts.freezeMax"),z=st(e,Lt,y2,"shafts.freezeEnd")),j=K.map((se,re)=>({y:le[re],w:se.w,h:se.h})),e.disable(e.SCISSOR_TEST),e.disable(e.BLEND),e.clearColor(0,0,0,0),F.bind(),e.clear(e.COLOR_BUFFER_BIT),C.bind(),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),le},freezeAdd(K,te,Q){let le=j[K];!F||!S||!le||(F.bind(),e.enable(e.SCISSOR_TEST),e.scissor(0,le.y,le.w,le.h),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.useProgram(S.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,x.tex[0]),e.uniform1i(S.loc.u_src,0),e.uniform2i(S.loc.u_off,te,le.y+Q),wt(e),C&&T&&(C.bind(),e.scissor(0,le.y,le.w,le.h),e.blendEquation(e.MAX),e.useProgram(T.program),e.uniform1i(T.loc.u_src,0),e.uniform2i(T.loc.u_off,te,le.y+Q),wt(e),e.blendEquation(e.FUNC_ADD)),e.disable(e.BLEND),e.disable(e.SCISSOR_TEST),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null))},freezeEnd(K,te=.15,Q=.6){if(!(!F||!J||!z||!C)){J.bind(),e.disable(e.BLEND),e.disable(e.SCISSOR_TEST),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(z.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,F.tex[0]),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,F.tex[1]),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,C.tex[0]),e.uniform1i(z.loc.u_sum,0),e.uniform1i(z.loc.u_cnt,1),e.uniform1i(z.loc.u_max,2),e.uniform2f(z.loc.u_range,te,Math.max(Q,te+.001)),e.enable(e.SCISSOR_TEST);for(let le=0;le<j.length;le++){let se=j[le];e.scissor(0,se.y,se.w,se.h),e.uniform1f(z.loc.u_peak,K?Math.min(1,Math.max(0,+K[le]||0)):0),wt(e)}e.disable(e.SCISSOR_TEST),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null)}},freezeRelease(){F&&(F.dispose(),F=null),C&&(C.dispose(),C=null),j=[]},get frozenTexture(){return J?J.tex[0]:null},get frozenWidth(){return J?J.width:0},get frozenHeight(){return J?J.height:0},setQuality(K){g=K in Zi?K:"high",R(w(Zi[g]))},get maskTexture(){return h.tex[0]},dispose(){h.dispose(),d.dispose(),p.dispose(),x.dispose(),J&&(J.dispose(),J=null),F&&(F.dispose(),F=null),C&&(C.dispose(),C=null),T&&e.deleteProgram(T.program),S&&e.deleteProgram(S.program),z&&e.deleteProgram(z.program),e.deleteProgram(m.program);for(let K in _)for(let te of _[K])e.deleteProgram(te.program)}}}var x2=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;         // atlas texel of the render's texel (0, 0)
layout(location = 0) out vec4 o_sum;
layout(location = 1) out vec4 o_cnt;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_sum = texelFetch(u_src, t, 0);
  o_cnt = vec4(1.0);
}`,_2=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_color = texelFetch(u_src, t, 0);
}`,y2=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_sum;
uniform sampler2D u_cnt;
uniform sampler2D u_max;
uniform float u_peak;
uniform vec2 u_range;        // share of its cameras a layer pixel must be lit in: below x it keeps the mean, above y the peak
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy);
  float n = texelFetch(u_cnt, t, 0).r;
  vec4 mean = n > 0.5 ? texelFetch(u_sum, t, 0) / n : vec4(0.0);
  vec4 mx = max(texelFetch(u_max, t, 0), mean);
  // mean / max = how steadily this layer pixel is lit over the cameras that show it: a pixel lit at most of them
  // takes its brightest moment, one the light only brushes past keeps the low average (the union stays narrow)
  float r = mx.a > 1.0e-5 ? mean.a / mx.a : 0.0;
  o_color = mix(mean, mx, u_peak * smoothstep(u_range.x, u_range.y, r));
}`,b2=2,g2=[.5,-.35],v2=[.35,.94],w2=[1,1,1],at=(e,t)=>typeof e=="number"&&Number.isFinite(e)?e:t;var bi=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`,M2=bi+`
uniform sampler2D u_hdr;
uniform sampler2D u_gAux;
uniform ivec2 u_anchor;      // world-anchoring offset 0..7
uniform vec4  u_p;           // x threshold, y 1/knee, z emissive weight, w sky weight
uniform float u_max;
out vec4 o_color;
void main() {
  ivec2 size = textureSize(u_gAux, 0);
  ivec2 base = ivec2(gl_FragCoord.xy) * 2 - u_anchor;
  vec3 acc = vec3(0.0);
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    ivec2 p = base + ivec2(i, j);
    if (p.x < 0 || p.y < 0 || p.x >= size.x || p.y >= size.y) continue;
    vec3 c = textureLod(u_hdr, (vec2(p) + 0.5) / vec2(size), 0.0).rgb;
    vec2 ze = texelFetch(u_gAux, p, 0).rg;
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    float k = clamp((lum - u_p.x) * u_p.y, 0.0, 1.0);
    float w = max(k * k * (3.0 - 2.0 * k), clamp(ze.g * u_p.z, 0.0, 1.0));
    if (ze.r > 0.985 || ze.r < 0.002) w *= u_p.w;
    // TH\u1EACP \u0110I\u1EC6N: tia l\u1EEDa, d\u1EA5u b\xE1o (z .30\u2013.33), \u0111ao, l\u1EEDa tr\xEAn \u0111ao v\xE0 v\u1EC7t ch\xE9m (.35\u2013.39) kh\xF4ng t\u1ECFa qu\u1EA7ng (h\u1ED3n bay z .32 th\xEC v\u1EABn t\u1ECFa): tr\u1EAFng c\u1ED9ng l\xEAn n\u1EC1n xanh ra \u0111\u0129a x\xE1m
    if ((ze.r > 0.29 && ze.r < 0.335 && abs(ze.r - 0.3216) > 0.002) || (ze.r > 0.345 && ze.r < 0.395)) w = 0.0;
    acc += min(max(c, vec3(0.0)), vec3(u_max)) * w;
  }
  o_color = vec4(acc * 0.25, 1.0);
}`,k2=bi+`
uniform sampler2D u_src;
uniform vec2 u_srcTexel;
out vec4 o_color;
void main() {
  vec2 uv = gl_FragCoord.xy * 2.0 * u_srcTexel;
  vec3 c = textureLod(u_src, uv, 0.0).rgb * 4.0;
  c += textureLod(u_src, uv + vec2(-1.0, -1.0) * u_srcTexel, 0.0).rgb;
  c += textureLod(u_src, uv + vec2( 1.0, -1.0) * u_srcTexel, 0.0).rgb;
  c += textureLod(u_src, uv + vec2(-1.0,  1.0) * u_srcTexel, 0.0).rgb;
  c += textureLod(u_src, uv + vec2( 1.0,  1.0) * u_srcTexel, 0.0).rgb;
  o_color = vec4(c * 0.125, 1.0);
}`,T2=bi+`
uniform sampler2D u_src;     // L2
uniform vec2 u_srcTexel;
uniform float u_spread;      // kernel scale (1 = \u03C3 \u2248 2.8 source texels \u2248 11 px)
out vec4 o_color;
const float WGT[5] = float[5](1.0, 0.775, 0.361, 0.101, 0.017);   // exp(-k\xB2 \xB7 0.255)
void main() {
  vec2 uv = gl_FragCoord.xy * 2.0 * u_srcTexel, d = u_srcTexel * 2.0 * u_spread;
  vec3 c = vec3(0.0); float ws = 0.0;
  for (int j = -4; j <= 4; j++) for (int i = -4; i <= 4; i++) {
    float w = WGT[abs(i)] * WGT[abs(j)];
    c += textureLod(u_src, uv + vec2(float(i), float(j)) * d, 0.0).rgb * w; ws += w;
  }
  o_color = vec4(c / ws, 1.0);
}`,A2=bi+`
uniform sampler2D u_l1;
uniform sampler2D u_l2;
uniform sampler2D u_l3;
uniform vec2 u_t1;           // texel sizes of the three levels
uniform vec2 u_t2;
uniform vec2 u_t3;
uniform vec3 u_w;            // weights: tight L1, tight L2, halo L3 (intensity folded in)
out vec4 o_color;
vec3 tap4(sampler2D s, vec2 uv, vec2 h) {   // 4 bilinear taps at \xB1half a texel = 3\xD73 tent
  return 0.25 * (textureLod(s, uv + vec2(-h.x, -h.y), 0.0).rgb + textureLod(s, uv + vec2(h.x, -h.y), 0.0).rgb
               + textureLod(s, uv + vec2(-h.x, h.y), 0.0).rgb + textureLod(s, uv + vec2(h.x, h.y), 0.0).rgb);
}
void main() {
  vec2 uv = gl_FragCoord.xy * u_t1;
  vec3 c = tap4(u_l1, uv, u_t1 * 0.5) * u_w.x + tap4(u_l2, uv, u_t2 * 0.5) * u_w.y + tap4(u_l3, uv, u_t3 * 0.5) * u_w.z;
  o_color = vec4(c, 1.0);
}`,Vl=6,R2=bi+`#define GLOW_LIGHTS ${Vl}

uniform sampler2D u_src;     // L2
uniform vec2 u_srcTexel;
uniform float u_spread;
uniform vec2 u_thr;          // soft threshold on the luminance of L2: x = start, y = 1 / width
uniform vec4 u_vsize;        // xy = virtual full-res size (px), zw = anchoring offset (buffer px = uv \xB7 size \u2212 anchor)
uniform int u_winN;          // > 0: only the source inside a window round one of these lights; 0 = everywhere
uniform vec4 u_win[GLOW_LIGHTS];   // xy = buffer px of a point light, z = window radius px, w = weight
out vec4 o_color;
const float WGT[5] = float[5](1.0, 0.775, 0.361, 0.101, 0.017);
void main() {
  vec2 uv = gl_FragCoord.xy * u_srcTexel, d = u_srcTexel * u_spread;   // same resolution as L2: a blur, not a downsample
  vec3 c = vec3(0.0); float ws = 0.0;
  for (int j = -4; j <= 4; j++) for (int i = -4; i <= 4; i++) {
    float w = WGT[abs(i)] * WGT[abs(j)];
    vec2 tuv = uv + vec2(float(i), float(j)) * d;
    vec3 t = textureLod(u_src, tuv, 0.0).rgb;
    float k = clamp((dot(t, vec3(0.2126, 0.7152, 0.0722)) - u_thr.x) * u_thr.y, 0.0, 1.0);
    k = k * k * (3.0 - 2.0 * k);
    if (u_winN > 0) {
      vec2 p = tuv * u_vsize.xy - u_vsize.zw;
      float m = 0.0;
      for (int q = 0; q < GLOW_LIGHTS; q++) {
        if (q >= u_winN) break;
        m = max(m, u_win[q].w * (1.0 - smoothstep(0.6 * u_win[q].z, u_win[q].z, distance(p, u_win[q].xy))));
      }
      k *= m;
    }
    c += t * (k * w); ws += w;
  }
  o_color = vec4(c / ws, 1.0);
}`,Gh=`
uniform sampler2D u_glow;    // wide glow, quarter res (world-anchored like the pyramid)
uniform vec4 u_glowP;        // xy = 1 / virtual full-res size, z = gain (0 = off)
uniform vec2 u_glowAnchor;
vec3 glowAt() {
  if (u_glowP.z <= 0.0) return vec3(0.0);
  vec2 uv = (gl_FragCoord.xy + u_glowAnchor) * u_glowP.xy, h = u_glowP.xy * 2.0;
  return 0.25 * u_glowP.z * (textureLod(u_glow, uv + vec2(-h.x, -h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, -h.y), 0.0).rgb
                           + textureLod(u_glow, uv + vec2(-h.x, h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, h.y), 0.0).rgb);
}`,S2=bi+`
uniform sampler2D u_src;
uniform vec2 u_srcTexel;
uniform vec2 u_anchor;
uniform float u_addGlow;     // 1: no quantise pass follows \u2014 the smooth glow is added here
${Gh}
out vec4 o_color;
void main() {
  vec3 c = textureLod(u_src, (gl_FragCoord.xy + u_anchor) * 0.5 * u_srcTexel, 0.0).rgb;
  if (u_addGlow > 0.5) c += glowAt();
  o_color = vec4(c, 1.0);
}`,F2=bi+`
${Jo}
${pr}
uniform sampler2D u_src;     // smooth glow, BUF size
uniform sampler2D u_prev;    // r = level chosen last frame (0, 1, 2 \u2192 0, 85, 170 / 255)
uniform sampler2D u_gAux;    // r = z byte: which layer the pixel belongs to
uniform ivec2 u_clsAnchor[MAX_CLS];   // per scroll class: dither anchor (the grade pass's)
uniform ivec2 u_shift;       // previous buffer px = this px + shift (camera travel); x > 9000: no history
uniform vec3 u_q;            // x quantum (linear), y hysteresis (share of a level), z = 1: a half level below the first
uniform vec4 u_dw;           // dither width of a level edge (share of a level): x behind the play plane, y on it;
                             // z = step of the smooth glow behind the play plane (linear; 0 = smooth); w = z byte above which a pixel is behind
uniform float u_gsd;         // dither between two steps of the point lights' glow (0 = flat steps, 1 = a full ordered gradient)
${Gh}
layout(location = 0) out vec4 o_color;
layout(location = 1) out vec4 o_level;
// states 0..3 = levels 0, \xBD (only with u_q.z), 1, 2 quanta; a state holds x in [LO, HI)
const float LVL[4] = float[4](0.0, 0.5, 1.0, 2.0);
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), size = textureSize(u_src, 0);
  vec3 b = texelFetch(u_src, ip, 0).rgb;
  float bl = max(max(b.r, b.g), b.b), x = bl / u_q.x;
  // the pixel's own layer: its Bayer threshold moves the level edges (a dithered seam on the layer, not a ring)
  float zb = floor(texelFetch(u_gAux, ip, 0).r * 255.0 + 0.5);
  bool far = zb > u_dw.w;
  float thr = bayer4(ip + u_clsAnchor[scrollClass(zb)]);
  x += (thr - 0.5) * (far ? u_dw.x : u_dw.y);
  bool hf = u_q.z > 0.5;
  float t0 = hf ? 0.25 : 0.5, t1 = hf ? 0.75 : 0.5;         // without the half level state 1 is empty
  int st = x < t0 ? 0 : x < t1 ? 1 : x < 1.5 ? 2 : 3;
  ivec2 pp = ip + u_shift;
  if (u_shift.x < 9000 && pp.x >= 0 && pp.y >= 0 && pp.x < size.x && pp.y < size.y) {
    int prev = int(floor(texelFetch(u_prev, pp, 0).r * 3.0 + 0.5));
    if (prev != 1 || hf) {
      // the remembered state holds while x stays within its range widened by the hysteresis
      float lo = prev == 0 ? -1.0 : prev == 1 ? t0 : prev == 2 ? t1 : 1.5;
      float hi = prev == 0 ? t0 : prev == 1 ? t1 : prev == 2 ? 1.5 : 1.0e9;
      float mlo = u_q.y * (prev == 3 ? 1.0 : hf ? 0.5 : 1.0), mhi = u_q.y * (prev == 2 ? 1.0 : hf ? 0.5 : 1.0);
      if (x >= lo - mlo && x < hi + mhi) st = prev;
    }
  }
  float lvl = LVL[st];
  vec3 gw = glowAt();
  if (far && u_dw.z > 0.0) {                                 // the lights' glow over a far layer: ordered steps, layer-anchored
    float gm = max(max(gw.r, gw.g), gw.b);
    gw *= gm > 1.0e-5 ? floor(gm / u_dw.z + 0.5 + (thr - 0.5) * u_gsd) * u_dw.z / gm : 0.0;
  }
  o_color = vec4((bl > 1.0e-5 ? b * (lvl * u_q.x / bl) : vec3(0.0)) + gw, 1.0);
  o_level = vec4(float(st) / 3.0, 0.0, 0.0, 1.0);
}`,E2=3.5;function Xh(e,t,a){let o=a.depth||qa,r=a.width,i=a.height,n=gr(a.viewWidth||a.width-2,a.viewHeight||a.height-2),l=Math.min(1,n),f=Math.ceil((r+8)/8)*8,s=Math.ceil((i+8)/8)*8,c=[{...qo(e,t),filter:e.LINEAR}];if(t.floatTargets)try{let B=[{internalFormat:e.R11F_G11F_B10F,format:e.RGB,type:e.UNSIGNED_INT_10F_11F_11F_REV,filter:e.LINEAR}];We(e,{width:4,height:4,attachments:B}).dispose(),c=B}catch{}let u=(B,Y)=>We(e,{width:B,height:Y,attachments:c}),h=u(f/2,s/2),d=u(f/4,s/4),p=u(f/8,s/8),x=u(f/2,s/2),m=u(r,i),_=u(f/4,s/4),R=new Float32Array([2/f,2/s]),g=new Float32Array([4/f,4/s]),w=new Float32Array([8/f,8/s]),M=st(e,Lt,M2,"bloom.extract"),b=st(e,Lt,k2,"bloom.down"),D=st(e,Lt,T2,"bloom.downblur"),J=st(e,Lt,A2,"bloom.combine"),F=st(e,Lt,S2,"bloom.resolve"),C=st(e,Lt,R2,"bloom.glow"),T=new Float32Array([1/f,1/s,0,0]),S=new Float32Array(2),z={u_src:{tex:null,unit:0},u_srcTexel:null,u_spread:1,u_thr:new Float32Array(2),u_vsize:new Float32Array([f,s,0,0]),u_winN:0,u_win:new Float32Array(Vl*4)},j=st(e,Lt,F2,"bloom.quant"),K={internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,filter:e.NEAREST},te=null;try{te=[We(e,{width:r,height:i,attachments:[c[0],K]}),We(e,{width:r,height:i,attachments:[c[0],K]})]}catch{te=null}let Q=0,le=NaN,se=NaN,re={u_src:{tex:m.tex[0],unit:0},u_prev:{tex:null,unit:1},u_shift:new Int32Array(2),u_q:new Float32Array(3),u_glow:{tex:_.tex[0],unit:2},u_glowP:T,u_glowAnchor:S,u_gAux:{tex:null,unit:3},u_dw:new Float32Array(4),u_gsd:0,u_clsAnchor:new Int32Array(Ot*2),u_clsZ:new Float32Array(Ot).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},k=Math.round(o.behind*255)+.5,N={u_hdr:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_anchor:new Int32Array(2),u_p:new Float32Array(4),u_max:6},H={u_src:{tex:null,unit:0},u_srcTexel:R,u_spread:1,u_anchor:new Float32Array(2)},$={u_src:H.u_src,u_srcTexel:R,u_anchor:H.u_anchor,u_addGlow:0,u_glow:{tex:_.tex[0],unit:2},u_glowP:T,u_glowAnchor:S},A={u_l1:{tex:h.tex[0],unit:0},u_l2:{tex:d.tex[0],unit:1},u_l3:{tex:p.tex[0],unit:2},u_t1:R,u_t2:g,u_t3:w,u_w:new Float32Array(3)},U=()=>(m.bind(),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),m.tex[0]);return{render(B,Y){let q=B.env||{},W=q.bloom||{};e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.STENCIL_TEST),e.colorMask(!0,!0,!0,!0);let ie=Sa(W.intensity,1.6);if(W.enabled===!1||ie<=0||!Y||!B.gAux)return U();let me=B.camera,De=me?Math.floor(me.x):0,Le=me?Math.floor(me.y):0,Se=((De-1)%8+8)%8,Te=((Le-1)%8+8)%8;N.u_hdr.tex=Y,N.u_gAux.tex=B.gAux,N.u_anchor[0]=Se,N.u_anchor[1]=Te,N.u_p[0]=Sa(W.threshold,.95),N.u_p[1]=1/Math.max(.001,Sa(W.knee,.5)),N.u_p[2]=Math.max(0,Sa(W.emissive,.8)),N.u_p[3]=Math.max(0,Sa(W.sky,.1)),N.u_max=Math.max(.1,Sa(W.max,6)),h.bind(),M.use(),M.set(N),wt(e),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null);let ee=Math.max(0,Sa(W.halo,.1));H.u_src.tex=h.tex[0],H.u_srcTexel=R,d.bind(),b.use(),b.set(H),wt(e),H.u_src.tex=d.tex[0],H.u_srcTexel=g,H.u_spread=Math.min(40,Math.max(8*l,Sa(W.radius,10*n)))/22,p.bind(),D.use(),D.set(H),wt(e);let Ce=W.glow||L2,Ee=Math.max(0,Sa(Ce.gain,1.8))*ie;if(T[2]=Ee,S[0]=Se,S[1]=Te,Ee>0){z.u_src.tex=d.tex[0],z.u_srcTexel=g,z.u_spread=Math.min(40,Math.max(6*l,Sa(Ce.radius,8*n)))/11.2,z.u_thr[0]=Math.max(0,Sa(Ce.threshold,.02)),z.u_thr[1]=1/Math.max(.001,Sa(Ce.knee,.04)),z.u_vsize[2]=Se,z.u_vsize[3]=Te;let fe=0,ke=Ce.points===!1?null:B.lights,Ie=Math.max(4,Sa(Ce.window,10*n)),Ne=B.pointRampFrame===B.frame;if(ke)for(let Ye=0;Ye<ke.length&&fe<Vl;Ye++){let ze=ke[Ye];if(ze.kind!==1||ze.soft||!(ze.intensity>0)||ze.x<-48||ze.y<-48||ze.x>r+48||ze.y>i+48)continue;let Xe=fe*4,rt=Math.min(2.5,Math.max(.5,ze.radius/96));z.u_win[Xe]=ze.x,z.u_win[Xe+1]=ze.y,z.u_win[Xe+2]=Ie*rt,z.u_win[Xe+3]=Math.min(1,ze.intensity)*(Ne&&typeof ze.ramp=="number"?ze.ramp:1),fe++}z.u_winN=fe,ke&&fe===0?T[2]=0:(_.bind(),C.use(),C.set(z),wt(e))}let V=Math.max(0,Sa(W.tight,1.4));A.u_w[0]=ie*V*.6,A.u_w[1]=ie*V*.9,A.u_w[2]=ie*ee*E2,x.bind(),J.use(),J.set(A),wt(e),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null);let ue=Math.max(0,Sa(W.quant,.05));if(H.u_src.tex=x.tex[0],H.u_srcTexel=R,H.u_anchor[0]=Se,H.u_anchor[1]=Te,$.u_addGlow=ue>0&&te?0:1,m.bind(),F.use(),F.set($),wt(e),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),B.bloomQuantized=!1,ue>0&&te){let fe=te[Q],ke=te[1-Q],Ie=De-le,Ne=Le-se,Ye=!(Math.abs(Ie)<=64&&Math.abs(Ne)<=64);re.u_prev.tex=ke.tex[1],re.u_shift[0]=Ye?1e4:Ie,re.u_shift[1]=Ye?0:Ne,re.u_q[0]=ue,re.u_q[1]=Math.min(.45,Math.max(0,Sa(W.hyst,.2))),re.u_q[2]=Sa(W.half,0)>0?1:0;let ze=B.cls;return re.u_gAux.tex=B.gAux,re.u_dw[0]=ze?Math.min(1,Math.max(0,Sa(W.ditherFar,0))):0,re.u_dw[1]=ze?Math.min(1,Math.max(0,Sa(W.dither,0))):0,re.u_dw[2]=ze&&T[2]>0?Math.max(0,Sa(Ce.step,0)):0,re.u_dw[3]=k,re.u_gsd=Math.min(1,Math.max(0,Sa(Ce.stepDither,0))),ze&&(re.u_clsAnchor=ze.anchor,re.u_clsZ=ze.z,re.u_clsWorld=ze.world,re.u_clsSky=ze.sky,re.u_clsCount=ze.count),fe.bind(),j.use(),j.set(re),wt(e),le=De,se=Le,Q=1-Q,B.bloomQuantized=!0,e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),fe.tex[0]}return e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),m.tex[0]},resetHistory(){le=NaN,se=NaN},dispose(){for(let B of[h,d,p,_,x,m])B.dispose();if(te)for(let B of te)B.dispose();for(let B of[M,b,D,J,F,j,C])e.deleteProgram(B.program)}}}var L2=Object.freeze({}),Sa=(e,t)=>typeof e=="number"&&Number.isFinite(e)?e:t;var gi=1,Wr=1<<29,z2=640,D2=360,I2=48,C2=Object.freeze(["final","prelut","albedo","depth","normal","emissive","occluder","scene","sun","gi","shafts","fog","light","lightstops","hdr","bloom","haze","material","occlusion","shadow"]),ib=Object.freeze(["sun","gi","shafts","bloom"]),O2={sun:yh,gi:$l,shafts:qh,bloom:Xh},P2={sun:!0,gi:!1,shafts:!1,bloom:!1};var O=(e,t)=>typeof e=="number"&&e===e?e:t,Oa=(e,t,a,o,r)=>{t&&t.length>=3?(e[0]=t[0],e[1]=t[1],e[2]=t[2]):(e[0]=a,e[1]=o,e[2]=r)},Ze=Object.freeze({}),N2=23,B2=.5,U2=Object.freeze([.2,.2,.2]),q2=Object.freeze([1,1,1]),G2=.5,Kl=Object.freeze({width:2,minThick:10,solid:.3}),Hn=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],jh=!1;function X2(){let e=t=>new Float32Array(t);return{camF:new Float64Array(2),camI:new Int32Array(2),time:e(1),skyTop:e(3),skyBottom:e(3),skyGlowColor:e(3),skyGlow:e(3),ambNear:e(3),ambFar:e(3),sunColor:e(3),sun:e(4),gi:e(4),light:e(4),fogNear:e(3),fogFar:e(3),fog:e(4),fog2:e(4),shaft:e(3),gain:e(2),lightGain:.35,grade:e(8),tint:e(3),opts:e(4),palette:null,paletteB:null,dark:0,darkFar:0,darkNow:0,darkT:0,darkEnv:null,farAmbNear:e(3),farAmbFar:e(3),farSun:e(3),frame:e(4),shaftCol:e(4),shaftQ:e(4),barA:e(4),barB:e(4),barC:e(4),barD:e(4),far:e(4),far2:e(4),misc:e(4),matK:e(4),warm:e(4),pt:e(4),ptT:e(3),ptV:e(3),ptOpt:e(4),ptN:e(2),ptTint:e(3),ptColor:e(4),ptNear:e(3),ptQ:e(4),spark:e(4),pool:e(4),ptDith:e(4),ptBreath:e(2),glowL:e(2),ptW:e(4),poolQ:e(4),ptArrive:-1,actor:e(4),toe:e(4),area:e(4*Xr),areaCount:0,areaCol:e(4*Xr),areaK:e(4*Xr),areaLv:e(3),rim:e(4),rimCol:e(4),rimK:e(4),rimP:e(4),playExt:Int32Array.of(-Wr,-Wr,Wr,Wr),fogL:e(12),fogLK:e(12),post:e(4),land:e(4),cls:null,skyGlowPar:0,skyGlowParY:0,giFar:e(4),frz:e(4),frzBand:e(4*Ot),frzOverlay:!1,frzBeam:e(13),frzTex:null,ctx:null,darkMap:{on:!1,cols:0,rows:0,data:null,x:0,y:0,tile:8,mean:1,version:0},darkU:e(4),giSkyL:e(3),ambNear0:e(3),ambFar0:e(3),sunColor0:e(3),skyLv:e(4),skyRamp:e(12),toe2:e(4),ambL:e(12)}}var Hh=[.635,.32,.15],Wh=[1.1,.42,.15],j2=.55,H2=.85,W2=4;function Yl(e,t,a,o,r){let i=gr(o,r),n=e.sky||Ze,l=n.glow||Ze;Oa(t.skyTop,n.top,.03,.03,.03),Oa(t.skyBottom,n.bottom,.05,.05,.05),Oa(t.skyGlowColor,l.color,0,0,0),t.skyGlow[0]=O(l.x,.5),t.skyGlow[1]=O(l.y,.1),t.skyGlow[2]=O(l.radius,.6);let f=e.ambient||Ze;Oa(t.ambNear,f.near,.3,.3,.3),Oa(t.ambFar,f.far,.4,.4,.4);let s=e.sun||Ze,c=s.enabled===!1?0:O(s.intensity,e.sun?1:.6);Oa(t.sunColor,s.color,1,1,1),t.sunColor[0]*=c,t.sunColor[1]*=c,t.sunColor[2]*=c;let u=.35,h=.94;s.dir&&s.dir.length>=2&&(u=+s.dir[0]||0,h=+s.dir[1]||0);let d=Math.sqrt(u*u+h*h);d<1e-6?(u=0,h=1):(u/=d,h/=d),t.sun[0]=-u,t.sun[1]=-h,t.sun[2]=O(s.wrap,.6),t.sun[3]=Math.min(1,Math.max(0,O(s.face,1)));let p=e.gi||Ze;t.gi[0]=O(p.intensity,1),t.gi[1]=O(p.depthFalloff,2),t.gi[2]=O(p.normal,.7),t.gi[3]=O(p.dirSign,1),t.gain[0]=O(p.emissiveGain,1),t.gain[1]=O(p.bgGain,.3)*t.gain[0],t.lightGain=O(p.lightGain,.35);let x=e.grade||Ze;t.light[0]=O(e.fgLight,.1),t.light[1]=O(e.emissiveGain,.5),t.light[2]=O(x.bands,0),t.light[3]=O(n.gain,1);let m=e.fog||Ze;Oa(t.fogNear,m.near,.21,.21,.21),Oa(t.fogFar,m.far,.52,.52,.52),t.fog[0]=e.fog?O(m.density,.825):0,t.fog[1]=O(m.start,.46),t.fog[2]=O(m.heightFalloff,0),t.fog[3]=O(m.mist,0),t.fog2[0]=O(m.baseY,NaN),t.fog2[1]=1/Math.max(1,O(m.heightRange,r)),t.fog2[2]=1/Math.max(4,O(m.mistScale,90*i)),t.fog2[3]=wr(e,O(m.mistSpeed,6*i));let _=e.shafts||Ze;t.shaft[0]=O(_.zNear,.5),t.shaft[1]=Math.max(O(_.zFar,.95),t.shaft[0]+.01),t.shaft[2]=_.enabled===!1||_.enabled===void 0&&!e.shafts?0:O(_.gain,1),t.frzOverlay=_.overlay==="far";let R=e.bloom||Ze;t.grade[0]=O(x.exposure,1),t.grade[1]=O(x.contrast,1),t.grade[2]=O(x.saturation,1),t.grade[3]=Math.min(1,Math.max(0,O(x.dither,.03)));let g=e.dof;if(g&&typeof g=="object"&&g.enabled!==!1){let V=Math.max(.005,O(g.range,(qa.playMax-qa.playMin)*.5+.02));t.grade[4]=O(g.focus,(qa.playMin+qa.playMax)*.5),t.grade[5]=V,t.grade[6]=Math.min(1,Math.max(0,O(g.strength,.6))),t.grade[7]=1/V}else t.grade[4]=0,t.grade[5]=0,t.grade[6]=0,t.grade[7]=0;Oa(t.tint,x.tint,1,1,1),t.palette=e.palette??null,t.paletteB=e.paletteB??null,t.opts[0]=Math.min(1,Math.max(0,O(x.shoulder,.6))),t.opts[1]=t.paletteB!==null?Math.min(1,Math.max(0,O(e.paletteMix,0))):0,t.opts[2]=0,t.opts[3]=R.enabled===!1?0:O(R.gain,1),a&&(t.ctx=a,a.cls=t.cls);let w=e.well;if(t.skyGlowPar=0,t.skyGlowParY=0,w&&typeof w.x=="number"){let V=O(w.parallax,.25);t.cls&&t.cls.far>=0?(t.skyGlow[0]=w.x/o,t.skyGlowPar=V,typeof w.y=="number"&&(t.skyGlow[1]+=w.y/r,t.skyGlowParY=V)):(t.skyGlow[0]=(w.x-Math.floor(t.camF[0]*V))/o,typeof w.y=="number"&&(t.skyGlow[1]=(w.y-Math.floor(t.camF[1]*V))/r))}let M=t.darkMap,b=!!(M&&M.on&&M.data),D=Math.min(1,Math.max(0,O(e.dark,0)*Math.max(0,O(e.darkGain,1)))),J=b?D*M.mean:D,F=1-J;t.dark=D;let C=D;if(typeof e.darkFar=="number"){let V=Math.min(1,Math.max(0,e.darkFar*Math.max(0,O(e.darkFarGain,1)))),ue=t.time[0],fe=ue-t.darkT;t.darkEnv!==e||!(fe>=0)||fe>1?t.darkNow=V:fe>0&&(t.darkNow+=(V-t.darkNow)*(1-Math.exp(-fe*Math.max(0,O(e.darkFarRate,3.5)))),Math.abs(V-t.darkNow)<.002&&(t.darkNow=V)),t.darkT=ue,t.darkEnv=e,C=Math.round(t.darkNow*500)/500}t.darkFar=C;let T=1-C,S=Math.min(1,Math.max(0,O(e.darkAmbient,.6))),z=1-S*J;a&&(a.skyScale=F),t.darkU[0]=D,t.darkU[1]=S,t.darkU[2]=F,t.darkU[3]=b?1:0,Oa(t.giSkyL,p.sky,0,0,0),t.giSkyL[0]*=F,t.giSkyL[1]*=F,t.giSkyL[2]*=F;for(let V=0;V<3;V++)t.ambNear0[V]=t.ambNear[V],t.ambFar0[V]=t.ambFar[V],t.sunColor0[V]=t.sunColor[V],t.farAmbNear[V]=t.ambNear[V]*T,t.farAmbFar[V]=t.ambFar[V]*T,t.farSun[V]=t.sunColor[V]*T,t.ambNear[V]*=z,t.ambFar[V]*=z,t.sunColor[V]*=F,t.fogNear[V]*=T,t.fogFar[V]*=T;t.shaft[2]*=T,t.light[3]*=T;let j=Math.max(0,O(p.far,j2))*T*t.gi[0];Oa(t.giFar,p.sky,0,0,0),t.giFar[0]*=j,t.giFar[1]*=j,t.giFar[2]*=j,t.giFar[3]=t.cls&&t.cls.far>=0?1:0;let K=e.frame&&(e.frame.length>=3?e.frame:e.frame.color);K&&K.length>=3?(Oa(t.frame,K,0,0,0),t.frame[3]=Math.min(.5,Math.max(.01,O(e.frame.length>=3?void 0:e.frame.z,t.frameZ0??qa.frameZ)))):t.frame[3]=0;let te=_.streak||Ze,Q=O(_.intensity,.75)*.4;Oa(t.shaftCol,_.color,1,1,1),t.shaftCol[0]*=Q,t.shaftCol[1]*=Q,t.shaftCol[2]*=Q,t.shaftCol[3]=Math.min(1,Math.max(0,O(te.contrast,.26)));let le=s.farWellRange||Ze;t.shaftQ[0]=Math.max(0,Math.round(O(_.levels,3))),t.shaftQ[1]=Math.max(.001,O(_.levelTop,.9)),t.shaftQ[2]=O(le[0],.05),t.shaftQ[3]=Math.max(O(le[1],.35),t.shaftQ[2]+.001);let se=_.bars&&t.shaft[2]>0&&Q>0?typeof _.bars=="object"?_.bars:Ze:null;if(se){let V=se.dir||_.dir||s.dir,ue=.35,fe=.94;V&&V.length>=2&&(ue=+V[0]||0,fe=+V[1]||0);let ke=Math.sqrt(ue*ue+fe*fe);ke<1e-6?(ue=0,fe=1):(ue/=ke,fe/=ke);let Ie=Math.max(1,O(se.width,14*i));t.barA[0]=Math.min(16,Math.max(1,Math.round(O(se.count,3)))),t.barA[1]=Ie,t.barA[2]=Math.max(Ie+1,O(se.pitch,Ie*2.5)),t.barA[3]=Math.max(0,O(se.widen,0)),t.barB[0]=ue,t.barB[1]=fe,t.barB[2]=O(se.x,o*.5)+1,t.barB[3]=O(se.y,0)+1,t.barC[0]=Math.max(0,O(se.length,0)),t.barC[1]=Math.min(.9,Math.max(0,O(se.vary,.3))),t.barC[2]=Math.round(O(se.seed,0))&1023,t.barC[3]=Math.min(16,Math.max(0,O(se.edge,0))),t.barD[0]=O(se.z,t.shaft[0]),t.barD[1]=Math.max(1,t.shaftQ[0]),t.barD[2]=t.shaftQ[1],t.barD[3]=0}else t.barA[0]=0;let re=!!(e.shafts&&typeof e.shafts=="object"&&e.shafts.enabled!==!1);t.far[0]=re?Math.min(1,Math.max(0,O(s.farWell,0))):0,!re&&O(s.farWell,0)>0&&!jh&&(jh=!0,console.warn("[renderer] env.sun.farWell needs env.shafts (the well is the shaft haze): ignored, the far layers take the key everywhere. Light far planes without visible haze: shafts.intensity 0; shade part of a band: sun.farShadow + castKeyShade / paintKeyShade.")),t.far[1]=Math.max(.05,O(e.litClamp,.7)),t.far[2]=Math.max(0,O(m.mistFps,10)),t.far[3]=Math.min(1,Math.max(0,O(m.form,0)));let k=s.farShadow;t.far2[0]=k==null||k===!1?0:1,t.far2[1]=Math.min(1,Math.max(0,typeof k=="number"?k:.15)),t.far2[2]=Math.min(1,Math.max(0,O((e.ambient||Ze).form,0))),t.far2[3]=Math.min(1,Math.max(0,O(m.hue,0))),t.misc[0]=Math.max(0,O(_.sky,1)),t.misc[1]=Math.min(.5,Math.max(0,O((e.lights||Ze).penumbra,0))),t.misc[2]=Math.min(1,Math.max(0,O(s.farShadowAir,1))),t.misc[3]=Math.min(1,Math.max(0,O(m.keepShade,0)));let N=e.occlusion||Ze,H=e.bloom||Ze;t.matK[1]=Math.min(1,Math.max(0,O(N.fill,.6))),t.matK[2]=Math.min(1,Math.max(0,O(N.key,.3))),t.matK[3]=H.enabled!==!1?Math.max(.05,O(H.threshold,.95))*.98:0;let $=e.warmCap;if($&&typeof $=="object"){let V=$.ratio||Ze;t.warm[0]=Math.max(.05,O($.clamp,.45)),t.warm[1]=Math.min(1,Math.max(.1,O($.knee,.6))),t.warm[2]=O(V[0],1.15),t.warm[3]=O(V[1],1.6)}else t.warm[0]=1,t.warm[1]=1,t.warm[2]=0,t.warm[3]=0;let A=e.lights||Ze,U=A.steps||Ze;t.pt[0]=A.enabled===!1?0:Math.max(0,O(A.k,3)),t.pt[1]=Math.max(.01,O(A.falloff,.55)),t.pt[2]=Math.max(.1,O(A.cutoff,2)),t.pt[3]=Math.min(16,Math.max(0,Math.round(O(A.budget,0))));for(let V=0;V<3;V++){let ue=U[V];t.ptT[V]=ue?O(ue[0],Hh[V]):Hh[V],t.ptV[V]=ue?O(ue[1],Wh[V]):Wh[V]}t.ptOpt[0]=Math.min(1,Math.max(0,O(A.shadowMin,0))),t.ptOpt[1]=Math.max(.5,O(A.soak,28*i)),t.ptOpt[2]=Math.max(.25,O(A.shadow,6*i)),t.ptOpt[3]=Math.max(0,O(A.free,3*i)),t.ptN[0]=O(A.normal,.3),t.ptN[1]=Math.max(1,O(A.stride,2)),Oa(t.ptTint,A.tint,1,1,1),A.color&&A.color.length>=3?(Oa(t.ptColor,A.color,1,1,1),t.ptColor[3]=1):t.ptColor[3]=0,Oa(t.ptNear,A.tintNear,1,1,1);let B=A.spark||Ze;if(t.ptQ[0]=Math.round(O(A.levels,0)),t.ptQ[1]=Math.min(.95,Math.max(.05,O(A.fade,.4))),t.ptQ[2]=Math.min(1,Math.max(0,O(B.self,.2))),t.ptQ[3]=0,t.spark[0]=t.pt[0]>0&&B.enabled!==!1?Math.max(0,O(B.k,.5)):0,t.spark[1]=Math.max(.2,O(B.reach,1.5)),t.spark[2]=Math.min(1,Math.max(0,O(B.lit,.12))),t.spark[3]=0,e.actorLight&&e.actorLight.length>=3?(Oa(t.actor,e.actorLight,0,0,0),t.actor[3]=1):t.actor[3]=0,e.toe&&e.toe.length>=3){let V=O(e.toe[3],0);Oa(t.toe,e.toe,0,0,0),t.toe[3]=V>0?1+Math.max(1.5,V):1}else t.toe[3]=0;let Y=A.pool||Ze,q=Math.min(1,Math.max(0,(D-.05)/.25));t.pool[0]=t.pt[0]>0&&Y.enabled!==!1?Math.max(0,O(Y.k,2.2))*(b?q>0?1:0:q*q*(3-2*q)):0,t.pool[1]=Math.max(.2,O(Y.reach,1.8)),t.pool[2]=Math.max(0,O(Y.min,.2)),t.pool[3]=Y.own===!1?0:1,t.ptDith[0]=Math.min(1,Math.max(0,O(A.dither,.02))),t.ptDith[1]=Math.max(0,Math.round(O(B.levels,3))),t.ptDith[2]=Math.min(1,Math.max(0,O(B.dither,.1))),t.ptDith[3]=0;let W=A.glow||Ze;t.glowL[0]=t.pt[0]>0?Math.max(0,O(W.k,1)):0,t.glowL[1]=Math.max(.1,O(W.reach,.6)),t.ptW[0]=Math.min(1,Math.max(0,O(A.wobble,.4))),t.ptW[1]=Math.min(1,Math.max(0,O(B.wobble,.35))),t.ptW[2]=Math.min(2,O(Y.normal,.55)),t.ptW[3]=1/Math.max(2,O(A.wobbleScale,9*i)),t.poolQ[0]=Math.max(0,Math.round(O(Y.levels,0))),t.poolQ[1]=Math.min(1,Math.max(0,O(Y.dither,0))),t.poolQ[2]=Math.min(1,Math.max(0,O(Y.wobble,t.ptW[0]))),t.poolQ[3]=0,t.ptArrive=O(A.arrive,-1),t.ptBreath[0]=Math.min(.1,Math.max(0,O(A.breath,.02))),t.ptBreath[1]=t.ptBreath[0]>0?6.2831853*Math.floor(t.time[0]*10)/(10*Math.max(.5,Gn(e,O(A.breathPeriod,4.2)))):0;let ie=l.ramp;if(t.skyLv[0]=t.cls&&t.cls.far>=0?Math.min(4,Math.max(0,Math.round(O(l.levels,n.glow?3:0)))):0,t.skyLv[1]=Math.min(1,Math.max(0,O(l.dither,.2))),t.skyLv[2]=Math.max(0,O(l.radiusY,0)),t.skyLv[3]=ie&&ie.length>=t.skyLv[0]&&t.skyLv[0]>0?1:0,t.skyLv[3]>0)for(let V=0;V<4&&V<ie.length;V++){let ue=ie[V]||Ze;t.skyRamp[V*3]=O(ue[0],0),t.skyRamp[V*3+1]=O(ue[1],0),t.skyRamp[V*3+2]=O(ue[2],0)}let me=e.toeAlbedo;t.toe2[0]=me&&me.length>=2?Math.min(.9,Math.max(0,O(me[0],0))):0,t.toe2[1]=me&&me.length>=2?1/Math.max(1e-4,O(me[1],.05)):0,t.toe2[2]=Math.max(0,O(m.emissiveCut,0)),t.toe2[3]=me?Math.min(0,Math.max(-1,O(me[2],-1))):-1;for(let V=0;V<3;V++){let ue=V===0?f.bg1:V===1?f.bg2:f.bg3,fe=V*4;ue&&ue.length>=3?(t.ambL[fe]=O(ue[0],0)*T,t.ambL[fe+1]=O(ue[1],0)*T,t.ambL[fe+2]=O(ue[2],0)*T,t.ambL[fe+3]=1):t.ambL[fe+3]=0}let De=e.areaGlow||Ze,Le=De.enabled===!1?null:e.areas,Se=Math.max(0,O(De.gain,1)),Te=0;if(Le&&Le.length&&Se>0){let V=De.color&&De.color.length>=3?De.color:U2,ue=O(De.spread,1),fe=Math.min(1,Math.max(0,O(De.wobble,.25)));for(let Ie=0;Ie<Le.length&&Te<Xr;Ie++){let Ne=Le[Ie];if(!Ne||typeof Ne.x!="number"||typeof Ne.y!="number")continue;let Ye=typeof Ne.level=="number"?Math.round(Math.min(1,Math.max(0,Ne.level))*8)/8:1;if(!(Ye>0))continue;let ze=Te*4,Xe=(Ne.shape??De.shape)==="pool";t.area[ze]=Ne.x,t.area[ze+1]=Ne.y,Xe?(t.area[ze+2]=Math.max(4,O(Ne.w,80*i)*.5*ue),t.area[ze+3]=Math.max(4,O(Ne.h,O(Ne.w,80*i))*.5)):(t.area[ze+2]=Math.max(4,O(Ne.w,40*i)*.5*ue),t.area[ze+3]=Math.max(8,O(Ne.h,O(De.height,110*i))));let rt=Ne.color&&Ne.color.length>=3?Ne.color:V,Vt=Se*T*Math.max(0,O(Ne.gain,1))*Ye;t.areaCol[ze]=rt[0],t.areaCol[ze+1]=rt[1],t.areaCol[ze+2]=rt[2],t.areaCol[ze]*=Vt,t.areaCol[ze+1]*=Vt,t.areaCol[ze+2]*=Vt,t.areaCol[ze+3]=Math.min(1,Math.max(0,O(Ne.onMaterial,O(De.onMaterial,0)))),t.areaK[ze]=Xe?1:0,t.areaK[ze+1]=Math.min(1,Math.max(0,O(Ne.falloff,O(De.falloff,1)))),t.areaK[ze+2]=Xe?fe:0,t.areaK[ze+3]=i===1?0:1/(9*i),Te++}let ke=De.levels||Ze;t.areaLv[0]=O(ke[0],1),t.areaLv[1]=O(ke[1],.55),t.areaLv[2]=O(ke[2],.25)}t.areaCount=Te;let ee=e.rim,Ce=ee&&typeof ee=="object"&&ee.enabled!==!1?Math.max(0,O(ee.gain,1)):0;if(Ce>0||ee&&(O(ee.emissive,0)>0||O(ee.glow,0)>0)&&ee.enabled!==!1){let V=u,ue=h;ee.dir&&ee.dir.length>=2&&(+ee.dir[0]||+ee.dir[1])&&(V=+ee.dir[0]||0,ue=+ee.dir[1]||0);let fe=Math.max(Math.abs(V),Math.abs(ue),1e-6);t.rim[0]=0-Math.round(V/fe),t.rim[1]=0-Math.round(ue/fe),t.rim[2]=Math.min(4,Math.max(1,Math.round(O(ee.width,1)))),t.rim[3]=ee.fg===!1?0:ee.fg==="all"?2:1;let ke=ee.plane===!0;if(ke){let Ye=Math.hypot(V,ue)||1,ze=Math.min(4,Math.max(1,O(ee.width,Kl.width))),Xe=Math.round(ze*Math.abs(V)/Ye),rt=Math.round(ze*Math.abs(ue)/Ye);t.rimP[0]=V>0?0-Xe:Xe,t.rimP[1]=ue>0?0-rt:rt,t.rimP[2]=Math.min(24,Math.max(1,Math.round(O(ee.minThick,Kl.minThick*i)))),t.rimP[3]=0,t.rim[3]=ee.fg===!0?1:ee.fg==="all"?2:0}else t.rimP[0]=0,t.rimP[1]=0,t.rimP[2]=0,t.rimP[3]=0;let Ie=ee.color&&ee.color.length>=3?ee.color:s.color&&s.color.length>=3?s.color:q2;t.rimCol[0]=Ie[0]*Ce*T,t.rimCol[1]=Ie[1]*Ce*T,t.rimCol[2]=Ie[2]*Ce*T,t.rimCol[3]=1,t.rimK[0]=Math.max(0,O(ee.emissive,0)),t.rimK[1]=Math.max(0,O(ee.glow,0));let Ne=ke||ee.line===!0||ee.line!==!1&&(ee.solid!==void 0||ee.bloom!==void 0);t.rimK[2]=Ne?1+Math.min(1,Math.max(0,O(ee.solid,ke?Kl.solid:G2))):0,t.rimK[3]=Ne&&ee.bloom!==!0&&R.enabled!==!1?Math.max(.05,O(R.threshold,.95))*.98:0}else t.rimCol[0]=0,t.rimCol[1]=0,t.rimCol[2]=0,t.rimCol[3]=0,t.rimK[0]=0,t.rimK[1]=0,t.rimK[2]=0,t.rimK[3]=0,t.rimP[2]=0;let Ee=m.layers||Ze;for(let V=0;V<3;V++){let ue=V===0?Ee.bg1:V===1?Ee.bg2:Ee.bg3,fe=V*4,ke=ue&&ue.color;ke&&ke.length>=3?(t.fogL[fe]=O(ke[0],0)*T,t.fogL[fe+1]=O(ke[1],0)*T,t.fogL[fe+2]=O(ke[2],0)*T,t.fogL[fe+3]=1):t.fogL[fe+3]=0,ue&&typeof ue.amount=="number"?(t.fogLK[fe]=2,t.fogLK[fe+1]=Math.min(1,Math.max(0,ue.amount))):ue&&typeof ue.density=="number"?(t.fogLK[fe]=1,t.fogLK[fe+1]=Math.max(0,ue.density)):(t.fogLK[fe]=0,t.fogLK[fe+1]=0)}t.post[0]=Math.max(0,O(R.quant,.05)),t.post[1]=Math.min(1,Math.max(0,O(x.ditherFar,0))),t.land[0]=Math.min(1,Math.max(0,O(R.land,H2))),t.land[1]=Math.max(0,O(R.landGain,W2)),t.land[2]=Math.max(0,O(R.landMax,1.5))}function $h(e,t={}){let a=Math.max(16,Math.round(t.width??z2)),o=Math.max(16,Math.round(t.height??D2)),r=a+2*gi,i=o+2*gi,n=t.depth,l=n?typeof n.glsl=="string"&&n.Z?n:Rl(n):qa,f=Object.freeze({width:r,height:i,depth:l,viewWidth:a,viewHeight:o,pad:gi}),s=y=>Number.isInteger(y)?y.toFixed(1):String(y),c=`${l.glsl}#define VIEW_W ${s(a)}
#define VIEW_H ${s(o)}
#define VIEW_HALF vec2(${s(a/2)}, ${s(o/2)})
`,u=t.letterbox??[.027,.031,.039],h=new Float32Array([u[0],u[1],u[2],1]),d=t.autoResize!==!1,p=t.subpixel!==!1,x=!!t.debugGL,m=t.nopasses,_=m===!0||m==="1"||m==="true"||m==="all",R=new Set(Array.isArray(m)?m.map(String):typeof m=="string"&&!_?m.split(",").map(y=>y.trim()):[]),g=y=>!(_||R.has(y)),w,M,b=new t0;b.defaultZ=l.Z.ACTOR;let D=new l0,J=new u0(a,o),F,C,T,S,z,j,K,te,Q=null,le=t.passes||{},se=y=>({name:y,factory:le[y]===!1||le[y]===null?null:le[y]||O2[y],pass:null,failed:!1,white:P2[y]}),re={sun:se("sun"),gi:se("gi"),shafts:se("shafts"),bloom:se("bloom")},k=X2();k.frameZ0=l.frameZ;let N=Ze,H=[],$=t.quality??"high",A=new Float64Array(4),U=0,B=1,Y=2,q=3,W=!1,ie=!1,me=!1,De=t.profile!==!1,Le=performance.now(),Se=t.scale??0,Te=0,ee=0,Ce=new Float32Array(2),Ee=Math.max(0,Math.min(128,(t.guard??I2)|0)),V=null,ue=new Set,fe,ke=[],Ie=[],Ne=Math.round((l.playMax+.02)*255),Ye=new Set,ze={layer:null,zb:0};function Xe(y,v){let E=256,I=-1;for(let X=0;X<Ie.length;X++){let Z=Ie[X],Me=Math.floor(y-Z.x),de=Math.floor(v-Z.y);if(Me<0||de<0||Me>=Z.width||de>=Z.height)continue;let G=(de*Z.width+Me)*4,ne=Z.aux[G];ne===0||ne>Ne||ne>=E||(E=ne,I=Z.albedo[G+3],ze.layer=Z,ze.zb=ne)}return I}let rt=0;function Vt(){let y=0,v=0,E=-1;if(Ie.length===0){He.lightsInSolid=0;return}for(let I=0;I<ea;I++){let X=nr[I];!(X.intensity>0)||!(X.radius>0)||Xe(X.x,X.y)<128||(y++,E<0&&(E=I),v=Math.imul(v^I+1,16777619),v=Math.imul(v^Math.round(X.x),16777619),v=Math.imul(v^Math.round(X.y),16777619))}He.lightsInSolid=y,y>0&&v!==rt&&Ye.size<64&&da(E),rt=v}function da(y){let v=[],E=0;for(let I=y;I<ea;I++){let X=nr[I];if(!(X.intensity>0)||!(X.radius>0))continue;let Z=Xe(X.x,X.y);if(Z<128)continue;let Me=X.name||`${X.kind}@${Math.round(X.x)},${Math.round(X.y)}`;Ye.has(Me)||(Ye.add(Me),E++,v.length<4&&v.push(`${X.name?`"${X.name}"`:`#${I}`} (${["plain","point","spark","glow"][X.kind]||"plain"} at ${Math.round(X.x)},${Math.round(X.y)}: layer "${ze.layer.name}", occ ${Z}, z ${(ze.zb/255).toFixed(2)})`))}E!==0&&console.warn(`[renderer] ${E} light(s) sit INSIDE a play-plane occluder: ${v.join(", ")}${E>v.length?`, +${E-v.length} more`:""}. Blocked in every direction, such a light shows a hard star-shaped core and leaves the wall round it dark. Back walls, panels and fixtures behind the actors take occ 0 \u2014 brush({ z: Z.WALL, occ: 0 }) before painting them (a parallax-1 layer starts at occ 255) \u2014 or move the light out of the solid (stats.lightsInSolid counts them).`)}let lt=!1;function Ga(){if(lt||!N.palette)return;let y=N.lights,v=N.grade;if(!(y&&y.dither>vr.lights||v&&v.dither>vr.grade))return;lt=!0;let E=lh(N);E&&console.warn(`[renderer] ${E}`)}let Za=!1;function la(){let y=N.ambient?N.ambient.ceiling:void 0,v=typeof y=="number"&&y>0?y:B2,E=0;for(let Z=0;Z<ea;Z++){let Me=nr[Z];if(!(Me.intensity>0)||!(Me.radius>0))continue;let de=Hn(Me.color)*Me.intensity;de>E&&(E=de)}let I=Hn(k.ambNear),X=Hn(k.sunColor)+E;if(!(X>1e-4)||!(I>v*X*1.02)){He.ambientCeiling=0;return}He.ambientCeiling=Math.round(I/X*100)/100,!(Za||!y)&&(Za=!0,console.warn(`[renderer] ambient ceiling: env.ambient.near (luma ${I.toFixed(3)}) is ${Math.round(100*I/X)} % of the key (sun + the strongest light, luma ${X.toFixed(3)}); past ${Math.round(v*100)} % the lit and the shaded side sit under one stop apart and the scene reads flat. Lower ambient.near (0.05\u20130.3 of the key) or raise the key; shade keeps its form through ambient.form and the toe, not through more fill (stats.ambientCeiling).`))}let Nt=1,ve=1,P=new Float64Array(4),Mt=new Uint32Array(P.buffer),gt=-1,tt=-1,kt=!1,xt=!1,wa=new Uint8Array(4),ta=t.shaftMarch===!0,et=!0,fa=null,ht=-1,Ma=!1,dt=8,Qe=!1,Xt=null,Xa=null,ca=1,ia=0,so=null,_o,Qa=-1,Ja=2,Ut=!1,Ae=!1,ua=0,L=!1,ae=new Float32Array(32),oe={gi:se("gi"),bloom:se("bloom")},we=null,be=null,Pe=-1,Oe=-1,_t=new Set,jt=()=>Xt!==null&&ca<1&&Xt!==N&&(Ht.debugView==="final"||Ht.debugView==="prelut");function Dt(){if(oe.gi.pass&&re.gi.pass){let y=re.gi.pass;re.gi.pass=oe.gi.pass,oe.gi.pass=y}if(oe.bloom.pass&&re.bloom.pass){let y=re.bloom.pass;re.bloom.pass=oe.bloom.pass,oe.bloom.pass=y}}function ot(){let y=so||Ze,v=ae,E=F.classes;_o=so,Qa=E.epoch,Ja=Math.min(16,Math.max(1,Math.round(O(y.cell,2))));for(let ne=0;ne<8;ne++)v[ne*4]=ne*N2&63,v[ne*4+1]=0,v[ne*4+2]=1,v[ne*4+3]=0;let I=y.phase,X=y.window;if(!I&&!X)return;let Z=(ne,qe)=>{let Ft=Math.min(.98,Math.max(0,O(qe&&qe[0],0))),ut=Math.min(1,Math.max(Ft+1/Bl,O(qe&&qe[1],1)));v[ne*4+1]=Ft,v[ne*4+2]=1/(ut-Ft)},Me=ne=>Math.round((ne-Math.floor(ne))*Bl)&63;if(typeof I=="number")for(let ne=0;ne<8;ne++)v[ne*4]=v[ne*4]+Me(I)&63;if(Array.isArray(X))for(let ne=0;ne<8;ne++)Z(ne,X);let de=F.scrollClasses(),G=new Set;for(let ne of de)G.add(ne.name),I&&typeof I=="object"&&typeof I[ne.name]=="number"&&(v[ne.cls*4]=Me(I[ne.name])),X&&!Array.isArray(X)&&X[ne.name]&&Z(ne.cls,X[ne.name]);for(let ne of[I,X])if(!(!ne||typeof ne!="object"||Array.isArray(ne)))for(let qe in ne)G.has(qe)||_t.has(qe)||(_t.add(qe),console.warn(`[renderer] setEnvironmentSpread: no layer named "${qe}" (layers: ${de.map(Ft=>Ft.name).join(", ")}) \u2014 its phase / window is ignored.`))}function ma(){Ut||(Ut=!0,sr(oe.gi),sr(oe.bloom)),re.gi.pass&&!oe.gi.pass&&!oe.gi.failed&&sr(oe.gi,!0),re.bloom.pass&&!oe.bloom.pass&&!oe.bloom.failed&&sr(oe.bloom,!0),(so!==_o||F.classes.epoch!==Qa)&&ot()}let Bt=null,Re=t.skyMap!==!1,Ue=-1,Rt="",Jt=NaN,vt=0,It=0,pa=!1,$a=!1,mt=new Int32Array(10),qt=new Int32Array(5),ka=0,yo=new Int32Array(4),eo=Xo,Ta=Su({tier:()=>$,apply:(y,v)=>Uf(y,v)}),nr=[],Vo=[],Na=[],ea=0,he={gAlbedo:null,gAux:null,gMat:null,matOn:!1,matTab:null,sun:null,gi:null,giDir:null,shafts:null,giRange:0},it=null,St=-1;function na(y){if(it===y&&St===Xs()||(it=y,St=Xs(),!hu()))return;let v=y&&y.grade||Ze,E=[];O(v.saturation,1)!==1&&E.push(`grade.saturation ${v.saturation} shifts it (set 1, or paint the tone you want after the desaturation)`),O(v.shoulder,.6)<.999&&O(v.exposure,1)>1.5&&E.push(`grade.exposure ${v.exposure} pushes it into the shoulder`),M.floatTargets||E.push("no float render targets: bloom may still land on it"),y&&y.palette&&O(v.dither,.03)>.2&&E.push("a wide grade.dither does not touch it, but a tone that is not a palette entry snaps to the nearest one"),E.length&&console.warn(`[renderer] an unlit material's fixed tone is not exact under this env: ${E.join("; ")}.`)}let bo,ti,ge={gl:null,caps:null,width:r,height:i,viewWidth:a,viewHeight:o,pad:gi,gAlbedo:null,gAux:null,scene:null,env:Ze,time:0,dt:0,frame:0,camera:{x:0,y:0},cameraF:{x:0,y:0},quality:$,timer:null,lights:Na,sunTex:null,giTex:null,shaftsTex:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,guard:0,sceneWide:null,gAlbedoWide:null,skyMap:null},lo={gbuffer:0,extract:0,sun:0,gi:0,shafts:0,composite:0,fx:0,bloom:0,lut:0,ui:0,present:0,total:0},He={frame:0,drawCalls:0,instances:0,batchInstances:0,fxInstances:0,uiInstances:0,lights:0,submitMs:lo,passMs:lo,gpuMs:null,giSkipped:"none",calibration:null,glErrors:0,contextLost:!1,scale:1,lutBuildMs:0,spread:{on:!1,level:1,cell:2,frames:0},lightFreezes:0,lightFreezeCams:0,castBuilds:0,castRects:0,lightFreezeMs:0,restoreMs:[0,0],skyMap:{bakes:0,partial:0,views:0,done:0,ready:!1,tier:"",bytes:0},autoTier:"",gpuBytes:0,passesOff:[],points:0,pointCandidates:0,lightBudget:null,lightsInSolid:0,ambientCeiling:0,key:{sun:0,shadows:0,cast:0,cookie:0,drift:0,shafts:0,rim:0,farShadow:0,cloud:0,cookieFar:0}};function cd(){let y=He.key,v=N.sun||Ze,E=v.cookie||Ze,I=v.cast||Ze,X=N.shafts,Z=v.enabled!==!1&&Hn(k.sunColor)>1e-4;y.sun=Z?Math.round(Hn(k.sunColor)*1e3)/1e3:0,y.shadows=Z&&O(v.shadowLength,90)>0?Math.min(1,Math.max(0,O(v.shadowStrength,1))):0,y.cast=Z&&I.enabled!==!1&&O(I.dist,160)>0?1:0,y.cookie=Z?Math.min(1,Math.max(0,O(E.contrast,0))):0,y.drift=y.cookie>0?Math.abs(wr(N,O(E.speed,0))):0,y.cloud=y.cookie>0&&E.kind==="cloud"?1:0,y.cookieFar=y.cookie>0?Math.min(1,Math.max(0,O(E.far,0))):0,y.shafts=X&&typeof X=="object"&&X.enabled!==!1?Math.max(0,O(X.intensity,.75)):0,y.rim=k.rimCol[3]>.5?k.rimP[2]>.5?3:k.rimK[2]>.5?2:1:0,y.farShadow=k.far2[0]}let Pf=new Set,Nf=new Set;function sr(y,v=!1){if(y.pass=null,y.failed=!1,!(!v&&!g(y.name)||!y.factory)){try{if(y.pass=y.factory(w,M,f),!y.pass||typeof y.pass.render!="function")throw new Error("factory did not return a pass");typeof y.pass.setQuality=="function"&&y.pass.setQuality($)}catch(E){y.pass=null,y.failed=!0,console.warn(`[renderer] ${y.name} pass could not be created \u2014 using a neutral texture.`,E)}So()}}function N0(){He.passesOff.length=0;for(let y of["sun","gi","shafts","bloom"])(!re[y].pass||re[y].failed||ue.has(y))&&He.passesOff.push(y)}function Bf(){let y=re.gi.pass;y&&!re.gi.failed&&typeof y.resetHistory=="function"&&y.resetHistory();let v=re.bloom.pass;v&&!re.bloom.failed&&typeof v.resetHistory=="function"&&v.resetHistory(),gt=-1,tt=-1;let E=oe.gi.pass,I=oe.bloom.pass;E&&typeof E.resetHistory=="function"&&E.resetHistory(),I&&typeof I.resetHistory=="function"&&I.resetHistory(),Pe=-1,Oe=-1}function ln(){w.bindFramebuffer(w.FRAMEBUFFER,null),w.readPixels(0,0,1,1,w.RGBA,w.UNSIGNED_BYTE,wa)}function fn(y){Ht._frame(),Ht._frame(),ln();let v=performance.now();for(let I=0;I<y;I++)Ht._frame();ln();let E=performance.now();return ln(),(E-v-(performance.now()-E))/y}function zi(y){$=y,ge.quality=y;for(let I of["sun","gi","shafts","bloom"]){let X=re[I];if(X.pass&&!X.failed&&typeof X.pass.setQuality=="function")try{X.pass.setQuality(y)}catch(Z){console.warn(`[renderer] ${I}.setQuality failed`,Z)}}for(let I of["gi","bloom"]){let X=oe[I];if(X.pass&&typeof X.pass.setQuality=="function")try{X.pass.setQuality(y)}catch{}}let v=re.gi.pass;!(y!=="low"&&v&&!re.gi.failed&&(typeof v.wantsGuard!="function"||v.wantsGuard(y)))&&!ie&&F&&(F.freeWide(),V&&(V.dispose(),V=null)),gt=-1,tt=-1,Qe=!1}function Uf(y,v){if(zi(y),He.autoTier=y,typeof Ht.onAutoQuality=="function")try{Ht.onAutoQuality(y,v)}catch(E){console.warn("[renderer] onAutoQuality threw",E)}}function ud(){!Ta.on||kt||Ta.frame(performance.now())}function B0(y){Ta.on&&Ta.hold(y,performance.now())}function hd(){Ta.on&&Ta.newScene(performance.now())}function qf(){if(Ma)return!0;if(Fr!==-1&&N===fa&&ve===ht&&(He.frame&15)!==0)return!1;fa=N,ht=ve;let y=Qf();return y===Fr?!1:(Fr=y,!0)}function Gf(){let y=De?performance.now():0,v=_d(dt)===!0;if(Ma=v,!v){let E=re.shafts.pass;if(E&&!re.shafts.failed&&typeof E.freezeRelease=="function")try{E.freezeRelease()}catch{}}De&&(He.lightFreezeMs=performance.now()-y),B0(8),Qe=!1}let Xf=96,dd=1,md=24,zx=96;function U0(){let y=null;for(let v=0;v<H.length;v++){let E=H[v],I=E&&E.parallax;E&&(!I||I[0]===1&&I[1]===1)&&(!y||E.name==="play")&&(y=E)}return y&&(y.width|0)>0&&(y.height|0)>0?y:null}function jf(){let y=N.gi||Ze;return Math.round((O(y.skyBelow,1)*7.9+O(y.solidDepth,4)*.61+O(y.sceneScale,1)*2.11+Ee*.0131)*1e3)|0}function Hf(y,v,E,I){let X=mt[2],Z=mt[3],Me=0,de=0,G=X,ne=Z;E>0&&I>0&&(Me=Math.max(0,Math.floor(y)),de=Math.max(0,Math.floor(v)),G=Math.min(X,Math.ceil(y+E)),ne=Math.min(Z,Math.ceil(v+I))),qt[4]&&(Me=Math.min(Me,qt[0]),de=Math.min(de,qt[1]),G=Math.max(G,qt[2]),ne=Math.max(ne,qt[3])),qt[0]=Me,qt[1]=de,qt[2]=G,qt[3]=ne,qt[4]=1,ka=He.frame}function Wf(y,v=!1){let E=re.gi.pass,I=Bt,X=Re&&!!I&&I.ok&&!!E&&!re.gi.failed&&!ue.has("gi")&&typeof E.bakeSky=="function";if(!X||$==="low"||F.pending>0){if(!X&&I&&(I.map||I.building))I.cancel(),I.release(),Ue=-1,It=0,vt=0,pa=!1;else if(I&&I.building&&$==="low"&&(I.cancel(),Ue=-1,vt=It,pa=!1,$a=!1,E&&typeof E.bakeSky=="function"))try{E.bakeSky(null)}catch{}ge.skyMap=null,He.skyMap.ready=!1;return}let Z=I,Me=(N.gi||Ze).sky;if(!Z.building&&!(Me&&(Me[0]>0||Me[1]>0||Me[2]>0))){ge.skyMap=null,He.skyMap.ready=!1;return}if(Ue!==ve||It>0&&vt>=It&&(Jt!==jf()||eo.indexOf($)>eo.indexOf(Rt))){let de=Ue!==ve;Ue=ve,qt[4]=0;let G=U0();if(Z.cancel(),It=0,vt=0,pa=!1,$a=!1,!G||!Z.begin(G.x|0,G.y|0,G.width|0,G.height|0,null,!de))Z.release();else{let ne=G.width|0,qe=G.height|0,Ft=Math.max(0,ne-a),ut=Math.max(0,qe-o),sa=Ft>0?Math.ceil(Ft/(a-Xf))+1:1,xa=ut>0?Math.ceil(ut/(o-Xf))+1:1;mt[0]=G.x|0,mt[1]=G.y|0,mt[2]=ne,mt[3]=qe,mt[4]=sa,mt[5]=xa,mt[6]=sa>1?Math.max(1,Math.round(a-Ft/(sa-1))):1,mt[7]=xa>1?Math.max(1,Math.round(o-ut/(xa-1))):1,It=sa*xa,pa=de,Rt=$,Jt=jf(),He.skyMap.bakes++,He.skyMap.views=It,He.skyMap.tier=$}}else qt[4]&&It>0&&vt>=It&&(y||He.frame-ka>=md)&&(qt[4]=0,Z.begin(mt[0],mt[1],mt[2],mt[3],null,!0)&&(vt=0,$a=!1,Rt=$,He.skyMap.partial++));if(vt<It&&Z.building&&(y||!v)){let de=mt[4],G=mt[5],ne=Math.max(0,mt[2]-a),qe=Math.max(0,mt[3]-o),Ft=typeof E.wantsGuard!="function"||E.wantsGuard($)?Ee:0,ut=k.camF[0],sa=k.camF[1],xa=k.camI[0],Da=k.camI[1],Kt=k.gain[0],Ke=k.gain[1];k.gain[0]=0,k.gain[1]=0;let Ct=y?It:dd,je=!0;try{for(;vt<It&&Ct>0;){let zo=vt%de,zr=vt/de|0,Va=mt[0]+(de>1?Math.round(zo*ne/(de-1)):0),go=mt[1]+(G>1?Math.round(zr*qe/(G-1)):0);if(vt++,$a){let ja=Va-mt[0],vo=go-mt[1];if(ja>=yo[0]+yo[2]||ja+a<=yo[0]||vo>=yo[1]+yo[3]||vo+o<=yo[1])continue}if(Ct--,k.camF[0]=Va,k.camF[1]=go,k.camI[0]=Va,k.camI[1]=go,F.render(k,null),Ft>0){F.renderWide(k,null,Ft);let ja=F.wideTarget;(!V||V.target.width!==r+2*Ft)&&(V&&V.dispose(),V=i0(w,M,{width:r+2*Ft,height:i+2*Ft})),V.render(ja.tex[0],ja.tex[1],k,Vo,0,Ft),C.copyFrom(V.target,Ft),ge.sceneWide=V.texture,ge.gAlbedoWide=ja.tex[0],ge.guard=Ft}else C.render(F.albedo,F.aux,k,Vo,0),ge.sceneWide=null,ge.gAlbedoWide=null,ge.guard=0;ge.gAlbedo=F.albedo,ge.gAux=F.aux,ge.scene=C.texture,ge.env=N,ge.camera.x=Va,ge.camera.y=go,ge.cameraF.x=Va,ge.cameraF.y=go,ge.quality=$;let ya=E.bakeSky(ge);if(!ya){je=!1;break}Z.add(ya.tex,ya.dir,Va,go,mt[6],mt[7]),He.skyMap.done=vt}}catch(zo){je=!1,console.warn("[renderer] sky map bake failed \u2014 the GI pass traces the sky per frame.",zo)}if(k.gain[0]=Kt,k.gain[1]=Ke,k.camF[0]=ut,k.camF[1]=sa,k.camI[0]=xa,k.camI[1]=Da,ge.camera.x=xa,ge.camera.y=Da,ge.cameraF.x=ut,ge.cameraF.y=sa,So(),!je)Z.cancel(),pa&&Z.release(),vt=It,pa=!1,$a=!1,Re=!1;else if(vt>=It){Z.finish(),pa=!1,$a=!1;try{E.bakeSky(null)}catch{}}gt=-1,tt=-1,B0(4),Qe=!1}ge.skyMap=Z.map,He.skyMap.ready=!!ge.skyMap,He.skyMap.bytes=Z.bytes}function $f(){let y=au(e);w=y.gl,M=y.caps,ge.gl=w,ge.caps=M,su(w,c),K=Wt(w,{width:1,height:1,data:new Uint8Array([255,255,255,255])}),te=Wt(w,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),F=Ou(w,M,f),C=i0(w,M,f),V=null,Bt=null;try{Bt=Uh(w,M,f,{pad:gi})}catch(E){console.warn("[renderer] sky map unavailable \u2014 the GI pass traces the sky per frame.",E)}Ue=-1,It=0,vt=0,pa=!1,$a=!1,qt[4]=0,ge.skyMap=null,T=Xu(w,M,f),S=nh(w,M,f),z=uh(w,{width:a,height:o},f),j=null,b.init(w),D.init(w,f),J.init(w),sr(re.sun),sr(re.gi),sr(re.shafts),sr(re.bloom),oe.gi.pass=null,oe.gi.failed=!1,oe.bloom.pass=null,oe.bloom.failed=!1,Ut=!1,we=null,be=null,Pe=-1,Oe=-1,N0(),Q=t.gpuTiming&&M.timerExt?lu(w,M):null,He.gpuMs=Q?Q.results:null;let v=typeof Ht.onContextRestored=="function";F.setLayers(H,v?{...fe||Ze,restore:!0}:fe),k.cls=F.classes,Fr=-1,ve++,k.frz[2]=0,k.frzTex=null,Nt++,gt=-1,tt=-1,he.gAlbedo=F.albedo,he.gAux=F.aux,he.gMat=F.mat,he.sun=K,he.gi=te,he.giDir=null,he.shafts=te,bo=te,ti=T.texture,me=!1,So()}function So(){w.disable(w.BLEND),w.disable(w.DEPTH_TEST),w.disable(w.SCISSOR_TEST),w.disable(w.CULL_FACE),w.disable(w.STENCIL_TEST),w.depthMask(!1),w.colorMask(!0,!0,!0,!0),w.bindVertexArray(null),w.activeTexture(w.TEXTURE0)}let Fr=-1,Vf=96,pd=1,xd=1,Kf=[.45,.95],Yf=new Float64Array(1),Zf=new Uint32Array(Yf.buffer),Ve=(y,v)=>(Yf[0]=typeof v=="number"?v:v===!1?-1:v==null?-2:1,Math.imul(Math.imul(y^Zf[0],16777619)^Zf[1],16777619));function Qf(){let y=N.shafts||Ze,v=y.source||N.sky&&N.sky.glow||Ze,E=y.streak||Ze,I=N.well||Ze,X=y.sources&&y.sources[0]||Ze,Z=y.dir||N.sun&&N.sun.dir||Ze,Me=y.origin||Ze,de=y.color||Ze;if(y.enabled===!1||!N.shafts||!(O(y.intensity,.75)>0))return(795548981^ve)>>>0;let G=2166136261^ve;G=Ve(G,y.enabled),G=Ve(G,y.intensity),G=Ve(G,y.decay),G=Ve(G,y.density),G=Ve(G,y.zNear),G=Ve(G,y.zFar),G=Ve(G,y.zFrame),G=Ve(G,y.occlusion),G=Ve(G,y.midOcclusion),G=Ve(G,y.softness),G=Ve(G,y.sourceDepth),G=Ve(G,y.farGain),G=Ve(G,y.glowWeight),G=Ve(G,y.skyLum),G=Ve(G,y.noise),G=Ve(G,y.mode==="radial"?1:0),G=Ve(G,v.x),G=Ve(G,v.y),G=Ve(G,v.radius),G=Ve(G,v.radiusY),G=Ve(G,v.power),G=Ve(G,X.worldX),G=Ve(G,X.x),G=Ve(G,X.y),G=Ve(G,X.radius),G=Ve(G,X.radiusY),G=Ve(G,X.weight),G=Ve(G,I.x),G=Ve(G,I.y),G=Ve(G,I.parallax),G=Ve(G,X.worldY),G=Ve(G,Z[0]),G=Ve(G,Z[1]),G=Ve(G,Me[0]),G=Ve(G,Me[1]),G=Ve(G,de[0]),G=Ve(G,de[1]),G=Ve(G,de[2]),G=Ve(G,E.scale),G=Ve(G,E.count),G=Ve(G,E.contrast),G=Ve(G,y.bars?1:0),G=Ve(G,y.peak),G=Ve(G,y.peakNear),G=Ve(G,(y.peakRange||Ze)[0]),G=Ve(G,(y.peakRange||Ze)[1]);let ne=y.sources&&y.sources[1]||Ze;return G=Ve(G,ne.worldX),G=Ve(G,ne.worldY),G=Ve(G,ne.x),G=Ve(G,ne.y),G=Ve(G,ne.radius),G=Ve(G,ne.radiusY),G=Ve(G,ne.weight),G>>>0}let lr=null,ds=!1,q0=-1,Jf=-1,ec=-1,ms=0,tc=-1,ac=(y,v)=>{let E=[];for(let I=0;I<y;I+=v)E.push(I);return E.push(y),E},Di=(y,v)=>Math.round(y*v)>>1;function _d(y){let v=F.classes,E=re.shafts,I=E.pass,X=ms>0&&tc===ve;if(ms>0&&ms--,ds||(ec=ve),lr&&(lr.epoch!==ve||lr.pass!==I)&&(lr=null,Fr=Qf(),fa=N,ht=ve),!I||E.failed||ue.has("shafts")||v.far<0||!I.canFreeze||!(v.farPar[0]>0)||!(v.farPar[1]>0)){lr=null,q0=ve,k.frz[2]=0,k.frzTex=null,k.frzBand.fill(0);return}let Z=lr;if(!Z){let ya=v.farPar[0],ja=v.farPar[1],vo=I.outWidth,Ba=I.outHeight,fr=Math.max(1,Math.round(2/ya)),cr=Math.max(1,Math.round(2/ja)),gs=Math.floor(v.camRange[0]/fr),vs=Math.floor(v.camRange[1]/cr),dc=gs>0&&vs>0,Md=Math.max(1,Math.ceil((gs+1)/(dc?16:Vf))),kd=Math.max(1,Math.ceil((vs+1)/(dc?10:Vf))),mc=[];for(let Oi=0;Oi<v.count;Oi++)(Oi===v.world||v.kind[Oi]===1&&v.z[Oi]>l.bgStart-.02)&&mc.push(Oi);Z={epoch:ve,pass:I,ow:vo,oh:Ba,bx:fr,by:cr,lx:ac(gs,Md),ly:ac(vs,kd),ids:mc,camX1:gs*fr,camY1:vs*cr,ys:[],at:0,slices:0,tier:$},Jf!==ve&&(k.frz[2]=0,k.frzTex=null,k.frzBand.fill(0))}let{ow:Me,oh:de,bx:G,by:ne,lx:qe,ly:Ft,ids:ut,camX1:sa,camY1:xa}=Z,Da=qe.length*Ft.length,Ke=!(y>0)||ds||xt||kt||!X||ia!==0?Da:Math.min(Da,Z.at+(y|0)),Ct=k.camF[0],je=k.camF[1],zo=k.camI[0],zr=k.camI[1],Va=!0,go=!1;try{for(lr||(Z.ys=I.freezeBegin(ut.map(ya=>({w:Me+Di(sa,v.px[ya]),h:de+Di(xa,v.py[ya])}))),lr=Z);Z.at<Ke&&Va;Z.at++){let ya=Z.at%qe.length,ja=Z.at/qe.length|0,vo=qe[ya]*G,Ba=Ft[ja]*ne;if(k.camF[0]=vo,k.camF[1]=Ba,k.camI[0]=vo,k.camI[1]=Ba,F.render(k,null),ge.gAlbedo=F.albedo,ge.gAux=F.aux,ge.env=N,ge.time=0,ge.dt=0,ge.camera.x=vo,ge.camera.y=Ba,ge.cameraF.x=vo,ge.cameraF.y=Ba,ge.quality=Z.tier,!(I.render(ge)instanceof WebGLTexture)){Va=!1;break}for(let cr=0;cr<ut.length;cr++)I.freezeAdd(cr,Di(vo,v.px[ut[cr]]),Di(Ba,v.py[ut[cr]]));Z.at===0&&ge.shaftBeam&&k.frzBeam.set(ge.shaftBeam)}if(Z.slices++,Va&&Z.at>=Da){let ya=N.shafts||Ze,ja=[];for(let Ba=0;Ba<ut.length;Ba++)ja.push(ut[Ba]===v.far?O(ya.peak,pd):O(ya.peakNear,xd));let vo=ya.peakRange||Ze;I.freezeEnd(ja,O(vo[0],Kf[0]),O(vo[1],Kf[1])),k.frzBand.fill(0);for(let Ba=0;Ba<ut.length;Ba++){let fr=ut[Ba]*4;k.frzBand[fr]=Z.ys[Ba],k.frzBand[fr+1]=Me+Di(sa,v.px[ut[Ba]]),k.frzBand[fr+2]=de+Di(xa,v.py[ut[Ba]]),k.frzBand[fr+3]=1}go=!0}}catch(ya){Va=!1,console.warn("[renderer] light freeze failed \u2014 the shafts pass runs per frame.",ya)}if(k.camF[0]=Ct,k.camF[1]=je,k.camI[0]=zo,k.camI[1]=zr,ge.quality=$,So(),Va&&!go)return!0;if(lr=null,q0=ve,!Va||!I.frozenTexture){k.frz[2]=0,k.frzTex=null,k.frzBand.fill(0);return}k.frzTex=I.frozenTexture,k.frz[0]=1/I.frozenWidth,k.frz[1]=1/I.frozenHeight,k.frz[2]=1,Jf=ve,He.lightFreezes++,He.lightFreezeCams=Da}let G0=-1,Er=null,Ko=0,ps=0,ai=0,oi=0,oc=-1,X0=0,xs=!1,to=[],cn=[],_s=[],Ii=!1,un=new Set,rc=12,hn=64,Fo=new Int32Array(rc*4),Oo=0,ao=new Int32Array(hn*4),Ci=new Int32Array(hn*4),dn=new Int32Array(hn*4),Lr=new Float32Array(hn*4),j0=0;function ic(){mn=j0;for(let y=0;y<mn;y++){let v=y*4,E=Math.floor(Lr[v]-ai),I=Math.floor(Lr[v+1]-oi);ao[v]=E,ao[v+1]=I,ao[v+2]=Math.ceil(Lr[v]+Lr[v+2]-ai)-E,ao[v+3]=Math.ceil(Lr[v+1]+Lr[v+3]-oi)-I}}let mn=0,H0=0,nc=[""];function yd(){let y=fe?fe.casters:null;return typeof y=="string"&&y!==""&&y!=="all"?(nc[0]=y,nc):y==="all"||y===!0?"all":Array.isArray(y)?y:null}let W0=y=>{let v=y&&y.parallax,E=y?y.width|0:0,I=y?y.height|0:0;return!!y&&(!v||v[0]===1&&v[1]===1)&&E>0&&I>0&&!!y.albedo&&!!y.aux&&y.albedo.length>=E*I*4&&y.aux.length>=E*I*4};function bd(y){y.length=0;let v=yd();if(!v){let E=U0();return E&&W0(E)&&y.push(E),!1}for(let E=0;E<H.length;E++){let I=H[E];if(!I||v!=="all"&&v.indexOf(I.name)<0)continue;if(!W0(I)){if(v!=="all"&&!un.has(I.name)){un.add(I.name);let Z=I.parallax,Me=Z&&(Z[0]!==1||Z[1]!==1);console.warn(`[renderer] setLayers casters: layer '${I.name}' is left out of the shadow mask: ${Me?`its parallax is [${Z[0]}, ${Z[1]}], and only a parallax-1 layer shares the play plane's px`:"its pixel arrays are not there (released, or empty)"}.`)}continue}let X=y.length;for(;X>0&&(+y[X-1].z||0)<(+I.z||0);)X--;y.splice(X,0,I)}if(v!=="all")for(let E=0;E<v.length;E++){let I=v[E],X=!1;for(let Z=0;Z<H.length&&!X;Z++)X=!!H[Z]&&H[Z].name===I;!X&&!un.has(I)&&(un.add(I),console.warn(`[renderer] setLayers casters: no layer is named '${I}' (the set has: ${H.map(Z=>Z&&Z.name).join(", ")}).`))}return!0}function gd(y,v,E,I,X){if(X0++,Oo<0)return;let Z=null;for(let ne=0;ne<to.length&&!Z;ne++)(to[ne].name||"")===y&&(Z=to[ne]);if(!Z)return;if(Oo>=rc){Oo=-1;return}let Me=Oo*4,de=Ii?(Z.x|0)-ai:0,G=Ii?(Z.y|0)-oi:0;Fo[Me]=(v|0)+de,Fo[Me+1]=(E|0)+G,Fo[Me+2]=I|0,Fo[Me+3]=X|0,Oo++}function $0(y,v,E,I){let X=Er,Z=Math.max(0,y),Me=Math.max(0,v),de=Math.min(Ko,y+E),G=Math.min(ps,v+I);if(!(de<=Z||G<=Me)){if(!Ii){let ne=to[0].albedo,qe=to[0].aux;for(let Ft=Me;Ft<G;Ft++)for(let ut=Z,sa=(Ft*Ko+Z)*4,xa=(Ft*Ko+Z)*2;ut<de;ut++,sa+=4,xa+=2)X[xa]=qe[sa],X[xa+1]=ne[sa+3];return}for(let ne=Me;ne<G;ne++)X.fill(0,(ne*Ko+Z)*2,(ne*Ko+de)*2);for(let ne=0;ne<to.length;ne++){let qe=to[ne],Ft=qe.albedo,ut=qe.aux,sa=qe.width|0,xa=qe.height|0,Da=(qe.x|0)-ai,Kt=(qe.y|0)-oi,Ke=Math.max(Z,Da),Ct=Math.max(Me,Kt),je=Math.min(de,Da+sa),zo=Math.min(G,Kt+xa);for(let zr=Ct;zr<zo;zr++)for(let Va=Ke,go=((zr-Kt)*sa+(Ke-Da))*4,ya=(zr*Ko+Ke)*2;Va<je;Va++,go+=4,ya+=2){let ja=ut[go];ja>0&&(X[ya]===0||ja<=X[ya])&&(X[ya]=ja,X[ya+1]=Ft[go+3])}}}}function sc(y){let v=Er;for(let E=0;E<mn;E++){let I=E*4,X=Math.max(0,ao[I]),Z=Math.max(0,ao[I+1]),Me=Math.min(Ko,ao[I]+ao[I+2]),de=Math.min(ps,ao[I+1]+ao[I+3]);for(let G=Z;G<de;G++)for(let ne=X,qe=(G*Ko+X)*2;ne<Me;ne++,qe+=2)v[qe]=y,v[qe+1]=255}Ci.set(ao),H0=mn}function vd(){let y=re.sun,v=y.pass;if(!v||y.failed||typeof v.setCasterMap!="function")return;let E=bd(_s),I=_s,X=0,Z=0,Me=0,de=0;for(let Ke=0;Ke<I.length;Ke++){let Ct=I[Ke],je=E?Ct.x|0:Ct.x||0,zo=E?Ct.y|0:Ct.y||0;(Ke===0||je<X)&&(X=je),(Ke===0||zo<Z)&&(Z=zo),(Ke===0||je+(Ct.width|0)>Me)&&(Me=je+(Ct.width|0)),(Ke===0||zo+(Ct.height|0)>de)&&(de=zo+(Ct.height|0))}let G=I.length?E?Me-X:I[0].width|0:0,ne=I.length?E?de-Z:I[0].height|0:0,qe=Nt-oc,Ft=X0,ut=xs;if(oc=Nt,X0=0,xs=!1,!I.length||!(G>0&&ne>0)){v.setCasterMap(null),to.length=0,cn.length=0,Oo=0,H0=0,_s.length=0;return}let sa=G*ne,xa=typeof v.objZByte=="number"?v.objZByte:108,Da=E===Ii&&I.length===to.length&&Ko===G&&ps===ne&&(!E||ai===X&&oi===Z);for(let Ke=0;Ke<I.length&&Da;Ke++)Da=I[Ke].albedo===cn[Ke];let Kt=Da&&!!Er&&Oo>=0&&qe===Ft&&typeof v.updateCasterMap=="function"&&v.hasCasterMap;try{to.length=0,cn.length=0;for(let Ke=0;Ke<I.length;Ke++)to.push(I[Ke]),cn.push(I[Ke].albedo);if(!Kt)(!Er||Er.length<sa*2)&&(Er=new Uint8Array(sa*2)),Ko=G,ps=ne,ai=X,oi=Z,Ii=E,$0(0,0,G,ne),ic(),sc(xa),v.setCasterMap(Er,G,ne,ai,oi);else{let Ke=Er;for(let je=0;je<Oo;je++)$0(Fo[je*4],Fo[je*4+1],Fo[je*4+2],Fo[je*4+3]);let Ct=ut?H0:0;for(let je=0;je<Ct;je++)$0(Ci[je*4],Ci[je*4+1],Ci[je*4+2],Ci[je*4+3]);dn.set(Ci),ut&&ic(),sc(xa);for(let je=0;je<Oo;je++)v.updateCasterMap(Ke,G,Fo[je*4],Fo[je*4+1],Fo[je*4+2],Fo[je*4+3]);for(let je=0;je<Ct;je++)v.updateCasterMap(Ke,G,dn[je*4],dn[je*4+1],dn[je*4+2],dn[je*4+3]);if(ut)for(let je=0;je<mn;je++)v.updateCasterMap(Ke,G,ao[je*4],ao[je*4+1],ao[je*4+2],ao[je*4+3]);He.castRects+=Oo}}catch(Ke){console.warn("[renderer] world-space shadow mask failed \u2014 the sun pass marches the screen.",Ke);try{v.setCasterMap(null)}catch{}to.length=0,cn.length=0}Kt||He.castBuilds++,Oo=0,_s.length=0,So()}let V0=["gbuffer","extract","sun","gi","shafts","composite","fx","bloom","lut","ui","present"],K0=0,Y0=1,Z0=2,Q0=3,J0=4,el=5,tl=6,al=7,ys=8,ol=9,rl=10,Eo=new Float64Array(V0.length),pn=!1,il=16;function Po(y){Q&&Q.begin(V0[y]),pn&&(A[Y]=performance.now())}function Lo(y){if(pn&&(Eo[y]=performance.now()-A[Y]),Q&&Q.end(),x){let v=w.getError();v!==w.NO_ERROR&&v!==w.CONTEXT_LOST_WEBGL&&(He.glErrors++,Pf.has(y)||(Pf.add(y),console.error(`[renderer] GL error 0x${v.toString(16)} after pass "${V0[y]}"`)))}}function bs(y,v){let E=y.white?K:te;if(!y.pass||y.failed||ue.has(y.name))return E;let I=E;try{let X=v?y.pass.render(ge,v):y.pass.render(ge);if(!(X instanceof WebGLTexture))throw new Error("render() did not return a WebGLTexture");I=X}catch(X){y.failed=!0,N0(),console.warn(`[renderer] ${y.name} pass failed \u2014 disabled, using a neutral texture.`,X)}return So(),I}let xn=null;if(d&&typeof ResizeObserver<"u"){xn=new ResizeObserver(y=>{let v=y[y.length-1],E=v.devicePixelContentBoxSize;if(E&&E[0])Te=E[0].inlineSize,ee=E[0].blockSize;else{let I=window.devicePixelRatio||1,X=v.contentBoxSize&&v.contentBoxSize[0];Te=Math.round((X?X.inlineSize:v.contentRect.width)*I),ee=Math.round((X?X.blockSize:v.contentRect.height)*I)}});try{xn.observe(e,{box:"device-pixel-content-box"})}catch{xn.observe(e)}}function wd(){if(!d)return;let y=Te,v=ee;if(!(y>0&&v>0)){let E=typeof window<"u"&&window.devicePixelRatio||1;y=Math.round((e.clientWidth||0)*E),v=Math.round((e.clientHeight||0)*E)}y>0&&v>0&&(e.width!==y||e.height!==v)&&(e.width=y,e.height=v)}let lc=y=>{y.preventDefault(),ie=!0,He.contextLost=!0,W=!1},fc=()=>{try{let y=performance.now();$f(),ie=!1,He.contextLost=!1;let v=performance.now();typeof Ht.onContextRestored=="function"&&Ht.onContextRestored(),He.restoreMs[0]=v-y,He.restoreMs[1]=performance.now()-v}catch(y){console.error("[renderer] could not rebuild GL resources after context restore",y)}};e.addEventListener("webglcontextlost",lc),e.addEventListener("webglcontextrestored",fc);function cc(y,v){let E=F.classes;switch(y){case"final":return S.render(ti,bo,he.gAux,k,E,!0,v,he.gAlbedo);case"prelut":return S.render(ti,bo,he.gAux,k,E,!1,v,he.gAlbedo);case"albedo":case"depth":case"normal":case"emissive":case"occluder":return S.renderDebug(y,he.gAlbedo,he.gAux,he.gAlbedo,E,1,v);case"scene":return S.renderDebug("scene",he.gAlbedo,he.gAux,C.texture,E,1,v);case"sun":return S.renderDebug("sun",he.gAlbedo,he.gAux,he.sun,E,1,v);case"shadow":return S.renderDebug("shadow",he.gAlbedo,he.gAux,he.sun,E,1,v);case"material":case"occlusion":return S.renderDebug(y,he.gAlbedo,he.gAux,he.gMat,E,1,v);case"gi":return S.renderDebug("gi",he.gAlbedo,he.gAux,he.gi,E,2,v);case"shafts":return S.renderDebug("shafts",he.gAlbedo,he.gAux,he.shafts,E,2,v);case"bloom":return S.renderDebug("linear",he.gAlbedo,he.gAux,bo,E,1,v);case"hdr":return S.renderDebug("linear",he.gAlbedo,he.gAux,ti,E,1,v);case"fog":case"light":case"lightstops":case"haze":{let I=T.render(he,k,y==="fog"?n0.fog:y==="haze"?n0.haze:n0.light,T.scratch);return y==="light"?S.renderDebug("lightHatch",he.gAlbedo,he.gAux,I,E,.5,v):y==="lightstops"?S.renderDebug("lightStops",he.gAlbedo,he.gAux,I,E,1,v):S.renderDebug("linear",he.gAlbedo,he.gAux,I,E,y==="haze"?2:1,v)}default:return Nf.has(y)||(Nf.add(y),console.warn(`[renderer] unknown debugView "${y}" \u2014 showing final`)),S.render(ti,bo,he.gAux,k,E,!0,v,he.gAlbedo)}}let uc=y=>y==="final"||y==="prelut"||!C2.includes(y),hc=null,Ht={canvas:e,get gl(){return w},get caps(){return M},width:a,height:o,bufWidth:r,bufHeight:i,depth:l,batch:b,fx:D,ui:J,debugView:"final",stats:He,ctx:ge,camera:{x:0,y:0},time:0,get quality(){return $},get layout(){return z.layout},setEnvironment(y){N=y||Ze},get environment(){return N},setEnvironmentSpread(y,v=1,E){Xt=y||null,ca=y&&v!==null&&v<1?Math.max(0,+v):1,E!==void 0&&(so=E)},frameLights(){let y=["pool","point","spark","glow"],v=[];for(let E=0;E<ea;E++){let I=nr[E];v.push({name:I.name,x:I.x,y:I.y,radius:I.radius,kind:y[I.kind]||"pool",intensity:I.intensity,color:[I.color[0],I.color[1],I.color[2]]})}return v},setLayers(y,v){H=y||[],fe=v,un.clear(),Ie.length=0,Ye.clear(),rt=0,Za=!1;let E=k.playExt;E[0]=E[1]=Wr,E[2]=E[3]=-Wr;for(let Z of H){let Me=Z&&Z.parallax,de=Z?Z.width|0:0,G=Z?Z.height|0:0;if(!Z||Me&&(Me[0]!==1||Me[1]!==1)||de<=0||G<=0)continue;let ne=Z.x|0,qe=Z.y|0;ne<E[0]&&(E[0]=ne),qe<E[1]&&(E[1]=qe),ne+de-1>E[2]&&(E[2]=ne+de-1),qe+G-1>E[3]&&(E[3]=qe+G-1)}E[2]<E[0]&&(E[0]=E[1]=-Wr,E[2]=E[3]=Wr);for(let Z of H)!Z||!Z.aux||!Z.albedo||!Z.parallax||Z.parallax[0]!==1||Z.parallax[1]!==1||v&&v.keep&&v.keep.indexOf(Z.name)<0||Ie.push(Z);let I=v&&v.keep?v.keep:null,X=H.length!==ke.length;for(let Z=0;Z<H.length&&!X;Z++){let Me=H[Z],de=ke[Z];(!Me||Me!==de&&Me.albedo!==de)&&(X=!0)}ke.length=0;for(let Z=0;Z<H.length;Z++){let Me=H[Z];ke.push(Me?!I||I.indexOf(Me.name)>=0?Me.albedo:Me:null)}ie||F.setLayers(H,v),Nt++,X&&(ve++,k.darkEnv=null),X?(Bf(),hd()):Hf(0,0,0,0),Qe=!1},get layersPending(){return ie?0:F.pending},get layerStats(){return F.stats},updateLayerRect(y,v,E,I,X){if(ie)return!1;gd(y,v,E,I,X);let Z=U0();return Z&&Z.name===y&&Hf(v,E,I,X),Nt++,F.updateLayerRect(y,v,E,I,X)},setScreenShake(y,v){Ce[0]=+y||0,Ce[1]=+v||0},setZoom(y,v,E){z.setZoom(y,v,E)},get zoom(){return z.zoom},setDarkMap(y,v,E,I){let X=k.darkMap;if(y|=0,v|=0,!E||!(y>0&&v>0)||E.length<y*v)return Ht.clearDarkMap(),!1;let Z=y*v,Me=0;for(let de=0;de<Z;de++)Me+=E[de];return X.cols=y,X.rows=v,X.data=E,X.x=I?O(I.x,0):0,X.y=I?O(I.y,0):0,X.tile=I?Math.max(1,O(I.tile,8)):8,X.mean=Me/(255*Z),X.on=!0,X.version++,Qe=!1,!0},clearDarkMap(){let y=k.darkMap;!y.on&&!y.data||(y.on=!1,y.data=null,y.mean=1,y.version++,Qe=!1)},get darkMap(){return k.darkMap.on?k.darkMap:null},setCasterRects(y,v){let E=y?Math.max(0,Math.min(hn,Math.min(v===void 0?1/0:v|0,y.length/4|0))):0,I=E===j0;for(let X=0;X<E*4&&I;X++)Lr[X]!==Math.fround(+y[X])&&(I=!1);if(I)return E;for(let X=0;X<E*4;X++)Lr[X]=+y[X];return j0=E,xs=!0,Qe=!1,E},onContextRestored:null,begin(y,v){k.camF[0]=+y.x||0,k.camF[1]=+y.y||0,k.camI[0]=Math.floor(k.camF[0]),k.camI[1]=Math.floor(k.camF[1]),A[B]=A[U],A[U]=v!==void 0?v:(performance.now()-Le)/1e3,k.time[0]=A[U],Ht.camera.x=k.camF[0],Ht.camera.y=k.camF[1],Ht.time=A[U],ge.camera.x=k.camI[0],ge.camera.y=k.camI[1],ge.cameraF.x=k.camF[0],ge.cameraF.y=k.camF[1],ge.time=A[U],ge.dt=A[U]-A[B],b.clear().resetStyle(),D.clear().resetStyle(),J.clear(),ea=0,W=!0},addLight(y){if(ea>=r0)return;let v=nr[ea];v||(v=nr[ea]={x:0,y:0,color:new Float32Array(3),intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""},Vo[ea]={x:0,y:0,color:v.color,intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""}),v.important=!!y.important,v.name=typeof y.name=="string"?y.name:"",v.x=y.x,v.y=y.y,v.intensity=O(y.intensity,1),v.radius=O(y.radius,64*gr(a,o)),v.soft=!!y.soft,v.aspect=Math.min(8,Math.max(.125,O(y.aspect,1))),v.gi=Math.min(4,Math.max(0,O(y.gi,1)));let E=y.kind;v.kind=E==="point"||E===1?1:E==="spark"||E===2?2:E==="glow"||E===3?3:0,Oa(v.color,y.color,1,1,1),ea++},end(){if(!W||ie||w.isContextLost()){W=!1;return}W=!1,Qe=!1,Ht._frame(),ud()},_frame(){let y=He.spread;if(!jt()){Ut&&(we=N,Ae=!1,y.on=!1,y.level=1),Ht._frameCore();return}ma();let v=N,E=He.lightFreezes;we===Xt&&be!==Xt&&(Dt(),be=we,we=null),(!Ae||gt===-1)&&(Pe=-1,Oe=-1);let I=gt,X=tt;Dt(),N=Xt,Xa=v,ia=1,gt=Pe,tt=Oe;try{Ht._frameCore()}finally{Pe=gt,Oe=tt,gt=I,tt=X,Dt(),N=v,Xa=null,ia=2}try{Ht._frameCore()}finally{ia=0}be=Xt,we=v,Ae=!0,y.on=!0,y.level=ca,y.cell=Ja,y.frames++,B0(2),He.lightFreezes-E>=2?++ua>=2&&!L&&(L=!0,console.warn(`[renderer] setEnvironmentSpread: the two environments differ in the frozen background light (env.shafts, env.well or the shape of sky.glow), so it is rebuilt twice per frame while the spread runs (${He.lightFreezeCams} cameras each time). Keep those fields equal across a spread, or change them on a stop of their own with no spread.`)):ua=0},_frameCore(){ia!==2&&(pn=De&&(il<=1||He.frame%il===0),pn&&(A[q]=performance.now()));let y=k.camI[0],v=k.camI[1];wd(),Yl(N,k,ge,a,o),So();let E=0,I=!1;F.pending===0?(qf()&&(Gf(),I=!0),G0!==Nt&&(I=!0),(G0!==Nt||xs)&&(G0=Nt,vd())):(k.frz[2]=0,Fr=-1),ia!==1&&Wf(xt||kt,I),Po(K0),E+=F.render(k,b),Lo(K0);for(let Kt=0;Kt<ea;Kt++){let Ke=nr[Kt],Ct=Vo[Kt];Ct.x=Ke.x-y+gi,Ct.y=Ke.y-v+gi,Ct.intensity=Ke.intensity,Ct.radius=Ke.radius,Ct.kind=Ke.kind,Ct.soft=Ke.soft,Ct.aspect=Ke.aspect,Ct.gi=Ke.gi,Ct.important=Ke.important,Ct.name=Ke.name}for(Vt(),la(),Ga(),cd(),Na.length>ea&&(Na.length=ea);Na.length<ea;)Na.push(Vo[Na.length]);Po(Y0);let X=!!re.gi.pass&&!re.gi.failed&&!ue.has("gi"),Z=X&&$!=="low"&&(typeof re.gi.pass.wantsGuard!="function"||re.gi.pass.wantsGuard($))?Ee:0,Me=0;if(Z>0){E+=F.renderWide(k,b,Z);let Kt=F.wideTarget;(!V||V.target.width!==r+2*Z)&&(V&&V.dispose(),V=i0(w,M,{width:r+2*Z,height:i+2*Z})),E+=V.render(Kt.tex[0],Kt.tex[1],k,Vo,ea,Z),C.copyFrom(V.target,Z),Me=V.lightsDrawn,ge.sceneWide=V.texture,ge.gAlbedoWide=Kt.tex[0],ge.guard=Z}else{let Kt=$==="low"&&X&&typeof re.gi.pass.lowPool=="function"&&re.gi.pass.lowPool();E+=C.render(he.gAlbedo,he.gAux,k,Vo,Kt?0:ea),Me=Kt?ea:C.lightsDrawn,ge.sceneWide=null,ge.gAlbedoWide=null,ge.guard=0}Lo(Y0);let de=2166136261,G=2166136261;de=Math.imul(de^y,16777619),de=Math.imul(de^v,16777619),de=Math.imul(de^Nt,16777619),de=Math.imul(de^Z,16777619),de=Math.imul(de^F.scrollHash(k.camF),16777619),de=Math.imul(de^b.hash(),16777619),P[0]=k.gain[0],P[1]=k.gain[1],P[2]=k.lightGain,P[3]=ea;for(let Kt=0;Kt<8;Kt++)de=Math.imul(de^Mt[Kt],16777619);for(let Kt=0;Kt<ea;Kt++){let Ke=Vo[Kt];P[0]=Ke.x,P[1]=Ke.y,P[2]=Ke.radius,P[3]=Ke.intensity>0?1:0;for(let je=0;je<8;je++)de=Math.imul(de^Mt[je],16777619);let Ct=Ke.intensity*(Ke.gi??1)*(Ke.soft?-1:1);P[0]=Ke.color[0]*Ct,P[1]=Ke.color[1]*Ct,P[2]=Ke.color[2]*Ct;for(let je=0;je<6;je++)G=Math.imul(G^Mt[je],16777619)}de&=1073741823,G&=1073741823,ge.fieldStatic=!kt&&de===gt,ge.sceneStatic=ge.fieldStatic&&G===tt,gt=de,tt=G,ge.sceneEmpty=!kt&&Me===0&&!b.hasEmissive&&!F.emissiveInView(k.camF,Z),ge.giFull=xt,ge.gAlbedo=he.gAlbedo,ge.gAux=he.gAux,ge.scene=C.texture,ge.env=N,ge.time=A[U],ge.dt=A[U]-A[B],ge.frame=He.frame,ge.camera.x=y,ge.camera.y=v,ge.cameraF.x=k.camF[0],ge.cameraF.y=k.camF[1],ge.quality=$,Po(Z0),he.sun=bs(re.sun),Lo(Z0),ge.sunTex=he.sun,Po(Q0),he.gi=bs(re.gi),Lo(Q0),ge.giTex=he.gi;let ne=re.gi.pass&&!re.gi.failed?re.gi.pass.directionTex:null;he.giDir=ne instanceof WebGLTexture?ne:null;let qe=re.gi.pass&&!re.gi.failed&&he.gi!==te?re.gi.pass.encoding:null;he.giRange=qe&&qe.type==="sqrt"?qe.range|0:0,Po(J0);let Ft=k.frz[2]>.5&&!!k.frzTex&&!ue.has("shafts"),ut=re.shafts.pass,sa=ta||F.classes.far<0||!ut||!ut.canFreeze;he.shafts=Ft?k.frzTex:sa?bs(re.shafts):te,he.frozen=Ft,Lo(J0),ge.shaftsTex=he.shafts,Po(el),he.matOn=F.hasMat||Xs()>1,he.matOn&&ia!==1&&na(N),ia===1&&(ge.env=Xa),ti=T.render(he,k),ia===1&&(ge.env=N),E++,Lo(el),Po(tl),he.dark=T.dark,he.matTab=he.matOn?T.materials:null,D.flush(T.target,he,k)>0&&E++,Lo(tl),Po(al),bo=$==="low"&&!et?te:bs(re.bloom,ti),Lo(al),Po(ys);let xa=cc(Ht.debugView,S.target);if(E++,ia===1){S.spreadHold(),Lo(ys),So();return}ia===2&&(S.spreadKeep(ca,Ja,F.classes.scroll,ae),E++,So()),Lo(ys),Po(ol),J.flush()>0&&E++,Lo(ol),Po(rl),z.render(xa,uc(Ht.debugView)?J.target.tex[0]:null,F.classes,w.drawingBufferWidth,w.drawingBufferHeight,Se,h,p,Ce),E++,Lo(rl);let Da=re.gi.pass;He.giSkipped=Da&&!re.gi.failed&&!ue.has("gi")&&Da.debug?Da.debug.stats.skipped:"none",Q&&Q.poll(),me=!0,He.frame++,He.drawCalls=E,He.batchInstances=b.lastCount,He.fxInstances=D.lastCount,He.uiInstances=J.lastCount,He.instances=b.lastCount+D.lastCount+J.lastCount,He.lights=ea,He.points=T.pointStats.used,He.pointCandidates=T.pointStats.candidates,He.lightBudget=T.pointStats,He.gpuBytes=iu(w),He.scale=z.layout.scale,pn&&(lo.gbuffer=Eo[K0],lo.extract=Eo[Y0],lo.sun=Eo[Z0],lo.gi=Eo[Q0],lo.shafts=Eo[J0],lo.composite=Eo[el],lo.fx=Eo[tl],lo.bloom=Eo[al],lo.lut=Eo[ys],lo.ui=Eo[ol],lo.present=Eo[rl],lo.total=performance.now()-A[q])},capture(y){let v=new Uint8Array(a*o*4);if(ie||!me)return{width:a,height:o,data:v};let E=y??Ht.debugView;So();let I=E===Ht.debugView?S.texture:cc(E,S.scratch);return j||(j=We(w,{width:a,height:o,attachments:[{}]})),z.compose(I,uc(E)?J.target.tex[0]:null,F.classes,j),w.readPixels(0,0,a,o,w.RGBA,w.UNSIGNED_BYTE,v),w.bindFramebuffer(w.FRAMEBUFFER,null),{width:a,height:o,data:v}},captureDataURL(y,v=1){return Ht.captureSettle&&!Qe&&!ie&&me&&!w.isContextLost()&&Ht.settle(),$2(Ht.capture(y),v,hc||(hc=document.createElement("canvas")))},setQuality(y){Ta.set(!1),zi(y)},setAutoQuality(y){if(!y){Ta.set(!1);return}Ta.set(y,performance.now());let v=eo.indexOf($);M&&M.software&&v>Ta.floorIndex?Uf(eo[Ta.floorIndex],"software"):v<Ta.floorIndex?zi(eo[Ta.floorIndex]):v>Ta.ceilIndex&&zi(eo[Ta.ceilIndex]),He.autoTier=$},get autoQuality(){return Ta.on?Ta.info($):null},noteHidden(){Ta.hidden()},onAutoQuality:null,captureSettle:!0,get shaftMarch(){return ta},set shaftMarch(y){ta=!!y,Fr=-1},get lowBloom(){return et},set lowBloom(y){et=!!y},get skyPending(){return pa&&vt<It},finishSky(){return ie||!F||w.isContextLost()||F.pending>0?!1:(Yl(N,k,ge,a,o),Wf(!0),!!ge.skyMap)},get skyMapEnabled(){return Re},set skyMapEnabled(y){Re=!!y,Ue=-1,gt=-1,tt=-1,Qe=!1},get scrollClasses(){return ie||!F?[]:F.scrollClasses()},get casterLayers(){let y=[],v=[];for(let X=0;X<to.length;X++)y.push(to[X].name||"");let E=Math.ceil((l.playMin-.004)*255),I=Math.floor((l.playMax+.02)*255);for(let X=0;X<H.length;X++){let Z=H[X];if(!W0(Z)||to.indexOf(Z)>=0)continue;let Me=Z.albedo,de=Z.aux,G=(Z.width|0)*(Z.height|0)*4;for(let ne=0;ne<G;ne+=4)if(Me[ne+3]>=128&&de[ne]>=E&&de[ne]<=I){v.push(Z.name||"");break}}return{mask:y,merged:Ii&&y.length>0,left:v}},get lightPending(){return ms=3,tc=ve,Ma||!ie&&!!F&&(F.pending>0||q0!==ve)},finishLight(){if(ie||!F||w.isContextLost()||F.pending>0||ec!==ve)return!1;if(Yl(N,k,ge,a,o),So(),Ma||qf()){ds=!0;try{Gf()}finally{ds=!1}So()}return!Ma},get freezeQuality(){return $},setPassEnabled(y,v){let E=re[y];if(!E)return!1;let I=!!E.pass&&!E.failed&&!ue.has(y);return v?(ue.delete(y),!E.pass&&!E.failed&&!ie&&sr(E,!0)):ue.add(y),(!!E.pass&&!E.failed&&!ue.has(y))===I||(gt=-1,tt=-1,Qe=!1,y==="shafts"&&(Fr=-1,k.frz[2]=0),y==="gi"&&(Ue=-1),N0()),!0},passEnabled(y){let v=re[y];return!!v&&!!v.pass&&!v.failed&&!ue.has(y)},passObject(y){let v=re[y];return v&&v.pass&&!v.failed?v.pass:null},bench(y){let v=Math.max(2,(y&&y.frames||40)&-2),E=Math.max(1,y&&y.rounds||3),I=["gi","sun","shafts","bloom"],X={frames:v,rounds:E,quality:$,guard:Ee,total:0,base:0,gi:0,sun:0,shafts:0,bloom:0};if(ie||w.isContextLost())return X;let Z=I.map(ne=>ue.has(ne)),Me=()=>{I.forEach((ne,qe)=>{Z[qe]?ue.add(ne):ue.delete(ne)})},de=new Float64Array(I.length+2).fill(1/0);kt=!0;try{for(let ne=0;ne<E;ne++){Me(),de[0]=Math.min(de[0],fn(v));for(let qe=0;qe<I.length;qe++)Me(),ue.add(I[qe]),de[1+qe]=Math.min(de[1+qe],fn(v));for(let qe of I)ue.add(qe);de[I.length+1]=Math.min(de[I.length+1],fn(v))}}finally{Me(),kt=!1,gt=-1,tt=-1}let G=ne=>Math.round(ne*1e3)/1e3;return X.total=G(de[0]),X.base=G(de[I.length+1]),X.gi=G(de[0]-de[1]),X.sun=G(de[0]-de[2]),X.shafts=G(de[0]-de[3]),X.bloom=G(de[0]-de[4]),X},async calibrate(y){let v=y&&y.budgetMs||8,E=Math.max(2,(y&&y.frames||24)&-2),I=y&&y.gapMs!=null?Math.max(0,+y.gapMs||0):60,X=y&&y.tiers||["high","med","low"],Z=$,Me={budgetMs:v,pick:Z};if(ie||w.isContextLost()||!X.length)return Z;let de=X[X.length-1],G=!!(M&&M.software)&&!(y&&y.measure===!0);G&&(Me.software=!0),kt=!0;try{for(let qe of G?[]:X){zi(qe),Ht._frame(),ln();let Ft=performance.now();Ht._frame(),ln();let ut=performance.now()-Ft;if(ut<v*6&&(ut=fn(4)),ut<v*4){ut=1/0;for(let sa=0;sa<3&&(ut=Math.min(ut,fn(E)),!(ut<v*.6||ie||w.isContextLost()));sa++)kt=!1,await new Promise(xa=>setTimeout(xa,I)),kt=!0}if(Me[qe]=Math.round(ut*100)/100,ut<v){de=qe;break}if(ie||w.isContextLost())break}}finally{kt=!1,gt=-1,tt=-1}Me.pick=de,He.calibration=Me;let ne=!(y&&y.apply===!1);return zi(ne?de:Z),ne&&y&&y.auto?Ht.setAutoQuality({floor:X[X.length-1],ceil:X[0]}):ne&&Ta.set(!1),de},settle(y=8,v=!0){if(ie||w.isContextLost())return 0;v&&Bf(),xt=!0;try{for(let E=0;E<y;E++)Ht._frame()}finally{xt=!1}return Qe=y>=8&&v,y},setGuardBand(y){Ee=Math.max(0,Math.min(128,y|0)),Ee===0&&!ie&&(F.freeWide(),V&&(V.dispose(),V=null)),gt=-1,tt=-1},get guardBand(){return Ee},setProfile(y,v){De=!!y,v!==void 0&&(il=Math.max(1,v|0))},setScale(y){Se=y>0?y:0},preloadPalette(y,v){let E=()=>{if(ie)return;let I=S.resolve(y);I&&(He.lutBuildMs=I.buildMs)};if(v&&v.async)return Tu(y,v).then(E);E()},clientToView(y,v){let E=e.getBoundingClientRect(),I=z.layout,X=E.width>0?e.width/E.width:1,Z=E.height>0?e.height/E.height:1;return{x:((y-E.left)*X-I.x)/I.scale,y:((v-E.top)*Z-I.y)/I.scale}},get contextLost(){return ie},dispose(){if(e.removeEventListener("webglcontextlost",lc),e.removeEventListener("webglcontextrestored",fc),xn&&xn.disconnect(),!ie){for(let y of["sun","gi","shafts","bloom"]){let v=re[y];if(v.pass&&typeof v.pass.dispose=="function")try{v.pass.dispose()}catch{}}for(let y of["gi","bloom"]){let v=oe[y];if(v.pass&&typeof v.pass.dispose=="function")try{v.pass.dispose()}catch{}}b.dispose(),D.dispose(),J.dispose(),F.dispose(),C.dispose(),T.dispose(),S.dispose(),z.dispose(),V&&V.dispose(),Bt&&(Bt.dispose(),Bt=null),Q&&typeof Q.dispose=="function"&&Q.dispose(),j&&j.dispose(),w.deleteTexture(K),w.deleteTexture(te)}}};return $f(),Ht}function $2(e,t=1,a){let o=a||document.createElement("canvas"),r=Math.max(1,Math.round(t));if(o.width=e.width,o.height=e.height,o.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(e.data.buffer,e.data.byteOffset,e.data.length),e.width,e.height),0,0),r===1)return o.toDataURL("image/png");let n=document.createElement("canvas");n.width=e.width*r,n.height=e.height*r;let l=n.getContext("2d");return l.imageSmoothingEnabled=!1,l.drawImage(o,0,0,n.width,n.height),n.toDataURL("image/png")}var Co=-250,Qi=350,Yh=[{name:"sky",z:1,p:.03},{name:"moon",z:.95,p:.06},{name:"gate",z:.88,p:.16},{name:"far",z:.78,p:.3},{name:"mid",z:.68,p:.5},{name:"near",z:.56,p:.78},{name:"play",z:.42,p:1},{name:"fore",z:.14,p:1.3}],zt=Object.fromEntries(Yh.map(e=>[e.name,e.p])),Jl=215,Wa=(e,t)=>Math.round(e+Jl*t),tr=$e([791832,2372922,4610653,7636874,11122352],7),Wn=$e([1709331,3680031,5914672,8347721],6),ha=$e([727056,1915426,3824686,6783039],6),no=$e([857882,2307130,4018517,6453114,9413023],7),_0=$e([662556,1390138,2380623,3962213],5),Ar=$e([3815984,8223334,12894116,15393996],5),wi=$e([4865070,9271900,13219212],4),Ji=$e([2886160,7215650,11021360,13977151],5),$n=[$e([1841174,4143152,7234130,10654584,13812896,15985360],11),$e([5915942,10123071,14068575,15914388],7),$e([3814700,8024156,11773836,14866623,16315104],8),$e([1575181,4394775,8330276,12135729,15226442],9),[12196118,13706522],$e([4853512,11020812,15753242,16753210,16769162,16776160],11),$e([467231,1002054,2067070,3525044,9434594,14876666],11),$e([1051666,2760745,4666945,7033184,9861760],8),$e([1907216,3620894,6122035,9280080,12633212],7),$e([1708048,3810852,7228489,10122344,13215372],7),$e([1839664,4861312,10116064,14202623],5),$e([1317436,3556762,5596872,11187967],5),$e([3812360,14266940],3),$e([1849872,8372042,13956512],4),[12170948,16777215]],V2=Ki({ramps:[$e([198669,331028,531236,996410,2054742,3964781,8238488,13889472],26),$e([462611,1451306,3097672,5532266,9149846,12964031],14),$e([463117,1189146,2572585,4875830,8359756],9),$e([1313290,3348239,6500376,10245158,13994562,16106618],13),$e([1318686,3351578,6500119,10110488],8),...$n]}),_e=(e,t,a=0)=>{let o=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(a|0,974634777);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},Vh=e=>e*e*(3-2*e);function ga(e,t,a=0){let o=Math.floor(e),r=Math.floor(t),i=Vh(e-o),n=Vh(t-r),l=_e(o,r,a),f=_e(o+1,r,a),s=_e(o,r+1,a),c=_e(o+1,r+1,a);return l+(f-l)*i+(s-l)*n+(l-f-s+c)*i*n}var ft=(e,t,a=0)=>ga(e,t,a)*.6+ga(e*2.1,t*2.1,a+7)*.27+ga(e*4.3,t*4.3,a+13)*.13,va=(e,t,a)=>Math.max(t,Math.min(a,e)),ye=(e,t)=>e[va(Math.round(t*(e.length-1)),0,e.length-1)],Io,pe=(e,t,a,o=0,r=0,i=0,n=0)=>{Io.nx=Math.round(o*127+128),Io.ny=Math.round(r*127+128),Io.emis=i,Io.occ=n,Io.put(Math.round(e),Math.round(t)-Co,a)};function vi(e,t,a,o,r={}){let{detail:i=1,seed:n=e,grip:l=a*4.5,base:f=8,moss:s=.5,rust:c=.5,occ:u=0}=r,h=-t,d=Math.max(3,a*.24),p=h+d+l,x=Math.tan(o*Math.PI/180),m=Math.cos(o*Math.PI/180);for(let g=f;g>=-p;g--){let w=-g,M=e+w*x,b=w<h?"blade":w<h+d?"guard":"grip",D=(b==="blade"?a*(.44+.06*va(w/h,0,1)):b==="guard"?a*(.86-.1*Math.abs((w-h)/d-.5)):a*.25)/m;for(let J=Math.floor(M-D);J<=M+D;J++){let F=(J+.5-M)/D;if(Math.abs(F)>1)continue;let C=ft(J/(a*.35+4),g/(a*.7+6),n),T=_e(J>>1,g>>1,n);if(b==="blade"){if(Math.abs(F)>1-2.4/D*(ga(g/5,n,3)>.62?1:0))continue;let S=.12,z=F<S?-1:1,j=Math.abs(F)>1-3/D,K=tr,te=.42+z*.09+(C-.5)*.4+(T-.5)*.1*i;if(ft(J/7,g/15,n+40)>.8-c*.24&&(K=Wn,te=.12+C*.55),j&&i&&(te+=.24),Math.abs(F-S)*D<.8&&(te-=.25),i>1&&w>h-a*1.7&&w<h-a*.08){let se=(h-w)/a,re=Math.abs(F-.05),k=Math.abs(re*1.25+Math.abs(se-.85)*.95-.75),N=Math.abs(Math.hypot(re*1.1,(se-.5)*1.6)-.33),H=Math.abs(Math.hypot((re-.42)*1.2,(se-1.05)*1.6)-.2),$=Math.min(k,N,H)*D;$<.9?(te=.88,K=tr):$<2&&(te-=.26)}let Q=va(1-w/(h*.45),0,1),le=va(1-(h-w)/(a*(.35+ga(J/3,1,n)*1.1)),0,1);i&&ft(J/5,g/8,n+9)<s*(.22+Q*.5+(le>0?.5:0))&&(K=ha,te=.3+T*.5),pe(J,g,ye(K,te),z*.5+(T-.5)*.24,(C-.5)*.5,0,u)}else if(b==="guard"){let S=(w-h)/d,z=tr,j=.36+C*.35+(S>.8?.2:0);C>.6&&(z=Wn,j=C*.8),i&&ft(J/5,g/4,n+5)<s*(.35+S*.7)&&(z=ha,j=.35+T*.55),pe(J,g,ye(z,j),F*.4,.5-S*1.2,0,u)}else{let S=(w*1+F*D*.8)/Math.max(3,a*.17)%1,z=w-h-d<a*.22,j=z?.55:.16+S*.3+C*.2;pe(J,g,ye(C>.66?Wn:tr,j),F*.75,z?-.3:(S-.5)*.7,0,u)}}}let _=e+p*x,R=a*.3;if(i<2)for(let g=-R-1;g<=R+1;g++)for(let w=-R-1;w<=R+1;w++){let M=Math.hypot(w,g);M<=R&&M>=R*.38&&pe(_+w,-p-R*.7+g,ye(tr,.4-g/R*.15),w/R*.7,g/R*.7)}if(i>1)for(let g=0;g<a*1.5;g++){let w=e+h*x-a*.84+g*1.12,M=3+_e(g,3,n)**2*a*.75;if(!(_e(g,8,n)>s*1.15))for(let b=0;b<M;b++)pe(w+(_e(g,b>>2,n)>.6?1:0),-h+b,ye(ha,.75-b/M*.5),0,-.4)}}function Zl(e,t,a,o,r=_0,i=.5){for(let n=0;n<Io.w;n++){let l=t*(.25+.95*ft(n/a,.5,o))+ga(n/3.2,2,o)*4+_e(n,1,o)*2;for(let f=Math.round(e-l);f<e+22;f++){let s=(f-(e-l))/t,c=ga(n/3.1,f/2.7,o+2),u=ft(n/11,f/9,o+4);s<.12&&c<.42||pe(n,f,ye(r,i+(c-.5)*.65+(u-.5)*.8-s*.32),(u-.5)*1.5,-.55+s*.5+(c-.5)*.7)}}}var Zh=(e,t,a,o)=>[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a+Math.sin(Math.PI*a)*o];function er(e,t,a,o=.35,r=1){let i=Math.ceil(Math.hypot(t[0]-e[0],t[1]-e[1]+a*1.3)/(2.5*r));for(let n=0;n<=i;n++){let[l,f]=Zh(e,t,n/i,a),s=ye(tr,o+(n%2?0:.15));if(r>1)for(let[c,u]of n%2?[[0,0],[1,0],[0,1],[1,1]]:[[-1,0],[2,0],[0,-1],[1,-1],[0,2],[1,2],[-1,1],[2,1]])pe(l+c,f+u,s,c*.3,u*.3);else pe(l,f,s,0,-.3),n%2&&pe(l+1,f,s,0,-.3)}}function K2(e,t,a,o=.4){for(let r=0;r<7*a;r++){let i=(1+(r/7/a)**1.5*2.6+(r>5.4*a?.8:0))*a;for(let n=-i;n<=i;n++)pe(e+n,t+r,ye(tr,o+.2-Math.abs(n/i)*.25),n/i*.8,-.2)}pe(e,t+7*a,tr[1])}function y0(e,t,a,o,r,i){for(let n=0;n<o;n++)for(let l=0;l<a;l++){let f=l===0||l===a-1;if(n>o*.7&&_e(l,n>>1,i)<(n/o-.7)*3)continue;let s=!f&&r===wi&&a>3&&_e(l,n>>1,i+1)>.55&&n>2&&n<o-4;pe(e+l+Math.round(Math.sin(n/9+i)*.8),t+n,ye(r,s?.05:.75-n/o*.35-(f?.15:0)),(l/a-.5)*.6,0)}}function Y2(e,t,a){let o=l=>Math.round(l*a),r=[264461,463640,662819,1059118,2380623,5015672],i=(l,f,s,c)=>{for(let u=-f;u<=f;u++){let h=Math.abs(u/f),d=l-s*(1-h)**1.7-c*h**5,p=l+4-c*h**4*.9;for(let x=Math.round(d);x<=p;x++)pe(e+u,x,r[x<d+1.2?u>-f*.3?5:4:x>p-1.5?0:(u+400)%6===0?1:2],u/f*.4,-.7)}},n=(l,f,s,c,u)=>{for(let h=0;h<c;h++)for(let d=0;d<s;d++)pe(e+l+d,f+h,r[d===s-1&&s>3?4:u],.2,0)};for(let l of[-30,-13,9,26])n(o(l),t-o(62),o(5),o(68),1);n(o(-33),t-o(60),o(67),o(6),2),n(o(-31),t-o(48),o(63),o(3),1),n(o(-33),t-o(71),o(67),o(4),1);for(let l=-28;l<28;l+=5)n(o(l),t-o(54),2,o(6),1);i(t-o(73),o(44),o(15),o(10)),n(o(-17),t-o(97),o(34),o(12),2);for(let l of[-12,-4,4,11])n(o(l),t-o(95),3,o(8),0);i(t-o(98),o(27),o(17),o(8)),n(-1,t-o(123),3,o(9),2);for(let l of[-22,-4,5,18])y0(e+o(l),t-o(44),3,14+(l&7),Ji,l)}function Z2(e){let t=Wa($r.sx,zt.moon);for(let a=Co;a<Co+Qi;a++)for(let o=0;o<e;o++){let r=va((a+250)/250,0,1),i=ft(o/74,a/13,5)+ft(o/21,a/6,8)*.35,n=.32+r*.36+(i>.72?-.16:i>.62?-.07:0)+.36*Math.exp(-(((o-t)/105)**2)-((a-$r.y-30)/85)**2),l=(_e(o&3,a&3,1)-.5)*.05;pe(o,a,ye(ef,va(n+l,0,1)))}}var ef=$e([198669,331028,531236,996410,1723211,2910816],13),$r={sx:379,y:-172,r:25};function Q2(){let e=Wa($r.sx,zt.moon),t=$r.r,a=$e([8238488,11851944,14480068],5);for(let o=-t;o<=t;o++)for(let r=-t;r<=t;r++)if(Math.hypot(r,o)<=t+.3){let i=ft(r/8+9,o/8+4,3),n=(r+o&1)*.06;pe(e+r,$r.y+o,ye(a,va(.95-(i>.55?.35:0)-(Math.hypot(r+6,o-4)>t-3?.25:0)+n,0,1)),0,0,105)}for(let[o,r,i,n,l]of[[-58,5,62,4,1],[-4,-14,52,3.5,2],[-30,19,58,4,3]])for(let f=0;f<i;f++){let s=n*Math.sin(Math.PI*f/i)*(.4+ga(f/7,1,l));for(let c=-s;c<s*.6;c++)pe(e+o+f,$r.y+r+c,ef[c<-s+1.5?7:5])}}function J2(e,t,a,o){for(let r=0;r<a;r++){let i=e+(_e(r,1,o)-.5)*a*5,n=5+_e(r,2,o)*17,l=2+_e(r,3,o)*3;for(let s=0;s<n;s++)pe(i+Math.sin(s/6+r)*1.2,t-s,Ar[1]);let f=i+Math.sin(n/6+r)*1.2;for(let s=-l;s<=l;s++){let c=Math.round((1-(s/l)**2)*l*.55);for(let u=-c;u<=0;u++)pe(f+s,t-n+u,ye(Ar,.7-(u===0?.35:0)),s/l*.4,-.7)}}}function Tr(e,t,a,o,r,i,n,l=.4){for(let f=e;f<t;f++){if(_e(f,1,n)>r*(.4+ga(f/19,3,n)))continue;let s=o*(.35+_e(f,2,n)),c=(_e(f,3,n)-.5)*1.1;for(let u=0;u<s;u++)pe(f+c*u*(u/s),a-u,ye(i,l+u/s*.35),c*.5,-.5)}}var Qh=[],Ql=(e,t)=>{for(let[a,o]of Qh){let r=(e-(a+o)/2)/((o-a)/2),i=(t-16)/9;if(r*r*.9+i*i+(ga(e/26,t/5,60)-.5)*.9<.92)return!0}return!1},ep={reflect:1,receive:.12};function tp(e){for(let t=-7;t<28;t++)for(let a=0;a<e;a++){let o=1+(t+7)/24,r=a/(32*o)+t*.6/30,i=Math.log2(1+(t+9)/9)*2,n=9,l=9,f=0,s=Math.floor(r),c=Math.floor(i);for(let p=-1;p<2;p++)for(let x=-1;x<2;x++){let m=s+x+.15+_e(s+x,c+p,71)*.7,_=c+p+.2+_e(s+x,c+p,72)*.6,R=Math.hypot((r-m)*.95,i-_);R<n?(l=n,n=R,f=_e(s+x,c+p,73)):R<l&&(l=R)}let u=l-n,h=ft(a/6,t/2.6,74);if(Ql(a,t)){let p=!Ql(a,t-1)||!Ql(a,t+1);Io.brush({mat:ep}),pe(a,t,ef[p?1:4],0,-.4),Io.brush({mat:0});continue}if(u<.09){pe(a,t,h>.55?ha[1]:no[0],0,.3);continue}let d=u<.2&&i-Math.floor(i)<.5;h+(t<1?.12:0)>.71?pe(a,t,ye(ha,.25+h*.45),0,-.6):pe(a,t,ye(no,.24+f*.24+(h-.5)*.2+(d?.2:0)),(f-.5)*.5,-.75)}for(let t=28;t<100;t++)for(let a=0;a<e;a++){let o=ft(a/7,t/4,80);if(t<41){let r=Math.floor(a/27+_e(t>34?1:0,0,81)*.6),i=Math.abs(a/27+(t>34?_e(1,0,81):_e(0,0,81))*.6-r)<.05||t===34;pe(a,t,t<30?ye(o>.5?ha:no,.3+o*.35):ye(no,i?0:.14+_e(r,t>34?1:0,82)*.12+o*.2),i?0:(o-.5)*.6,t<30?-.8:.2)}else pe(a,t,ye(no,.02+o*.2-(t-41)*.004),(o-.5)*.8,-.3)}for(let t=0;t<e;t++){let a=1+_e(t,1,83)**3*17;if(ga(t/15,0,84)>.42&&_e(t,2,83)>.35)for(let o=0;o<a;o++)pe(t+(o>>3),28+o,ye(ha,.65-o/a*.45),0,-.3)}}function p0(e,t,a=1){for(let o=-6;o<=5;o++)for(let r=-6;r<=6;r++){if((r/6.4)**2+(o/(o>0?6:6.2))**2>1||o>2&&r*a<-2)continue;let i=Math.hypot(r*a-2.5,o-.5)<1.7||Math.hypot(r*a+1.8,o-.5)<1.3,n=o>3&&r&1;pe(e+r,t+o,i||n?Ar[0]:ye(Ar,.62-o*.05),r/7,o/7)}}function Kh(e,t){for(let a=0;a<7;a++)for(let o=0;o<3.1;o+=.08)pe(e+a*5+Math.cos(o)*3*.6+o*1.5,t-Math.sin(o)*(11-Math.abs(a-3)),ye(Ar,.3+Math.sin(o)*.35),.2,-.5);for(let a=-4;a<44;a++)pe(e+a,t+1+(a&3?0:1),Ar[2])}function x0(e,t,a,o){for(let r=0;r<a;r++)for(let i=0;i<2;i++)pe(e+r,t+r*o+i,Ar[2-i],0,-.5);for(let[r,i]of[[-1,-1],[-1,2],[0,-2],[a,-1+a*o],[a,2+a*o]])pe(e+r,t+i,Ar[2]),pe(e+r+1,t+i,Ar[2])}var ap=331028;function op(e){let t=(o,r)=>pe(o,r,ap),a=(o,r,i,n,l)=>{for(let f=0;f<i;f++)for(let s=-n/2;s<n/2;s++)(f<i-4||_e(s,1,o)>.4)&&t(o+s+f*l,r-f)};for(let o=0;o<e;o++){let r=8+ft(o/60,1,90)*22;for(let i=78-r;i<100;i++)t(o,i)}for(let o=0;o<e;o++){if(_e(o,1,91)>.62)continue;let r=10+_e(o,2,91)*46*(.35+ga(o/40,5,91)),i=(_e(o,3,91)-.5)*1.3;for(let n=0;n<r;n++)t(o+i*n*(n/r),68-n),n<r*.5&&t(o+1+i*n*(n/r),68-n)}for(let[o,r,i,n]of[[8,78,7,.05],[-38,60,6,-.2],[455,86,6,-.32],[497,60,8,.12],[690,74,7,.2],[-150,70,7,.1]]){let l=Wa(o,zt.fore);a(l,80,r,i,n),a(l+r*.62*n-9,80-r*.62,4,20,0)}for(let o of[-30,300,560]){let r=Wa(o,zt.fore);for(let i=0;i<2;i++)for(let n=0;n<24;n++){let l=r+n*4.4-20*i,f=-214+(i?0:6)+Math.sin(n/24*3.14)*(22+i*14)+n*(i?-.6:-1);for(let s=0;s<14;s++){let c=s/14*6.28;t(l+Math.cos(c)*3,f+Math.sin(c)*(n&1?1.6:2.6)),t(l+Math.cos(c)*2.4,f+Math.sin(c)*(n&1?1:2))}}}}var rp=[[-116,-150],[99,-166],[427,-150],[566,-158]].map(([e,t],a)=>({x:Wa(e,zt.near),y:t,len:16,ph:a*1.9})),ip=[[47,-166,"paper",26],[39,-158,"red",44],[28,-170,"bell",14],[142,-148,"bell",12],[189,-148,"bell",10],[130,-140,"paper",20],[188,-132,"paper",26],[196,-132,"paper",34],[414,-150,"paper",30],[440,-148,"bell",9],[441,-138,"red",22],[448,-132,"paper",24],[-140,-140,"red",36],[-70,-150,"paper",28],[585,-140,"paper",26],[620,-146,"red",40]].map(([e,t,a,o],r)=>({x:Wa(e,zt.near),y:t,kind:a,len:o,ph:r*.83}));function Vn(e,t){return Yh.map(a=>()=>{let o=Math.ceil(604+Math.max(0,e-480)*a.p);Io=new h0(o,Qi),Io.brush({z:a.z,occ:0,ztest:!1}),t(a.name,o,i=>Wa(i,a.p),a.p);let r=Io.toLayer(a.name,a.z,[a.p,1]);return r.x=0,r.y=Co,r})}var en=e=>Io.brush({mat:e}),np=[[-170,-160,37,5,.6],[-78,-148,33,-6,.5],[54,-184,35,8,.62],[154,-158,38,5,.6],[474,-158,41,-5,.7],[606,-176,37,6,.6],[700,-152,35,-4,.6]],sp=[[-130,-130,17,5,.4],[-60,-112,14,-7,.5],[22,-100,13,4,.3],[120,-108,12,-9,.4],[210,-142,16,-3,.35],[258,-132,17,4,.4],[293,-120,19,1,.3],[327,-70,11,3,.5],[414,-86,13,-12,.4],[380,-56,10,9,.5],[500,-126,17,6,.4],[560,-98,14,-6,.5],[640,-134,17,3,.4],[700,-110,14,-8,.4]],lp=[[-130,-132],[-60,-114],[22,-102],[204,-144],[266,-134],[294,-122],[396,-90],[512,-128],[640,-136],[710,-112]];function Jh(e,t,a,o,r,i,n,l,f,s){let c=[];for(let u=0,h=-Jl*f-30;h<604+(l-480)*f-Jl*f+40;u++,h+=t*(.75+_e(u,1,e)*.5))s&&Math.abs(h-s[0])<s[1]||c.push([Math.round(h),Math.round(a+(o-a)*_e(u,2,e)),Math.round(r+(i-r)*_e(u,3,e)),Math.round((_e(u,4,e)-.5)*2*n),.35+_e(u,5,e)*.35]);return c}var fp={1:{moon:150,gate:null,giant:330,puddles:[[60,260],[360,520],[640,860]]},2:{moon:300,gate:200,puddles:[[40,180],[430,500],[650,700],[880,980]]},3:{moon:379,gate:335,puddles:[[92,300],[402,690]]},4:{moon:300,gate:315,fallen:!0,puddles:[[70,250],[330,560]]}};function e1(e){let t=fp[e.no],a=e.no===3,o=a?np:Jh(e.no*31,e.boss?190:150,-150,-188,33,42,7,e.w,zt.near,e.boss?[300,130]:null);$r.sx=t.moon,Qh=t.puddles;let r=a?rp:o.filter((n,l)=>e.boss||l%2===0).map(([n,l,f,s],c)=>({x:Wa(n,zt.near)+Math.round(f*.95)+Math.round(-l*Math.tan(s*Math.PI/180)),y:l+6,len:14+(c&1)*6,ph:c*1.9})),i=a?ip:o.flatMap(([n,l,f,s],c)=>{let u=Wa(n,zt.near)+Math.round(-l*Math.tan(s*Math.PI/180));return[[-f*.8,"paper",24+c*7%12],[-f*.62,c%3?"bell":"red",c%3?11:38],...c%2?[[f*.6,"red",30],[f*.78,"paper",22]]:[]].map(([h,d,p],x)=>({x:Math.round(u+h),y:l+5,kind:d,len:p,ph:c*1.3+x*.83}))});return{key:"rung"+e.no,P:zt,palette:V2,moon:{...$r},lanterns:r,hangs:i,layers:cp(e,t,o)}}function cp(e,t,a){let o=e.no===3,r=o?sp:Jh(e.no*17+3,62,-70,-142,10,19,10,e.w,zt.mid),i=o?lp:r.filter((n,l)=>l%2===0).map(([n,l])=>[n,l-2]);return Vn(e.w,(n,l,f)=>{if(n==="sky"&&Z2(l),n==="moon"&&Q2(),n==="gate"){for(let s=0;s<16;s++)vi(-20+s*47+_e(s,1,1)*20,-60-_e(s,2,1)*66,5+_e(s,3,1)*4,(_e(s,4,1)-.5)*9,{detail:0,seed:s+200,base:10,grip:26});t.giant&&vi(f(t.giant),-176,46,4,{detail:1,seed:77,base:10,moss:.4,rust:.4}),t.gate&&Y2(f(t.gate),-40,1.24),Zl(-34,26,36,11,_0,.45)}if(n==="far"){for(let s=0;s<l/46;s++)Math.abs(-10+s*46-f(t.gate??t.giant))>58&&vi(-10+s*46+_e(s,1,2)*22,-66-_e(s,2,2)*62,7+_e(s,3,2)*5,(_e(s,4,2)-.5)*15,{detail:0,seed:s+300,base:10,grip:36});for(let s=0;s<l/88;s++)er([s*88-20,-110+_e(s,1,5)*24],[s*88+68,-106+_e(s+1,1,5)*24],16,.3);Zl(-18,34,30,12,_0,.3)}if(n==="mid"){for(let[c,u,h,d,p]of r)vi(f(c),u,h,d,{detail:1,seed:c+900,rust:p,moss:.62,base:12,grip:h*4.2});let s=i.map(([c,u])=>[f(c),u]);for(let c=1;c<s.length;c++){er(s[c-1],s[c],22+c%3*7,.45,1);for(let u of[.3,.52,.74]){let[h,d]=Zh(s[c-1],s[c],u,22+c%3*7);u===.52?K2(h,d+1,1,.5):y0(h,d+1,4,13+_e(c,u*100,3)*12,_e(c,u*90,4)>.6?Ji:wi,c*7+u*10)}}t.fallen&&up(f(-10),-92,f(450),-22,34,501),Zl(-6,25,24,13,_0,.22),Tr(0,l,-10,14,.4,ha,14,.35)}if(n==="near"){for(let[s,c,u,h,d]of a)vi(f(s),c,u,h,{detail:2,seed:s+500,rust:d,moss:.55,base:10,occ:255});if(o)er([f(79),-184],[f(150),-168],34,.5,1),er([f(-60),-150],[f(56),-190],40,.5,1),er([f(200),-158],[f(280),-128],34,.5,1),er([f(420),-150],[f(300),-122],40,.5,1),er([f(500),-160],[f(600),-170],36,.5,1);else for(let s=1;s<a.length;s++)er([f(a[s-1][0]+24),a[s-1][1]],[f(a[s][0]-24),a[s][1]],36,.5,1);for(let s of o?[-150,-78,14,62,156,198,330,476,604,690]:a.flatMap(([c],u)=>u%2?[c]:[c,c+48])){let c=f(s),u=13+_e(s,1,9)*12;for(let h=-u*1.6;h<=u*1.6;h++){let d=u*(1-(h/u/1.6)**2)*(.6+ga(h/5,s,4)*.7);for(let p=-d;p<8;p++){let x=ft((c+h)/5,p/4,31),m=p/d;pe(c+h,-5+p,ye(x>.47?ha:no,.5+(x-.5)*.9-(m+1)*.2),h/u*.5,-.6+(x-.5))}}J2(c+(_e(s,5,9)-.5)*30,-9,5+(s+200)%4,s+40)}Tr(0,l,-4,15,.75,ha,17,.3)}if(n==="play"){tp(l),Tr(0,l,-5,9,.35,ha,21,.3);for(let[s,c,u]of e.b??[])hp(s,c,u);for(let s of e.boss?[30,610]:e.b?[30,460,670,960]:[118,372,742])vi(s,-26,11,s%2?14:-9,{detail:1,seed:s,base:2,grip:0});for(let[s,c]of[[206,57],[560,54]])Kh(s,c);p0(160,50),p0(655,52,-1),p0(318,59,-1),l>1250&&(p0(880,52),Kh(790,56)),x0(262,55,16,-.2),x0(480,58,20,.12),x0(690,57,14,-.3),x0(90,58,18,.1),Tr(0,l,62,16,.5,ha,22,-.05),Tr(0,l,45,7,.16,ha,23,.1)}n==="fore"&&op(l)})}function up(e,t,a,o,r,i){let n=Math.hypot(a-e,o-t),l=(a-e)/n,f=(o-t)/n;for(let s=Math.min(t,o)-r;s<6;s++)for(let c=Math.floor(e-r);c<a+r;c++){let u=(c-e)*l+(s-t)*f,h=-(c-e)*f+(s-t)*l;if(u<0||u>n)continue;let d=u<n*.2?"grip":u<n*.26?"guard":"blade",p=d==="grip"?r*.3:d==="guard"?r*.95:r*.52*Math.min(1,(n-u)/40+.25);if(Math.abs(h)>p)continue;let x=h/p,m=ft(u/9,h/7,i),_=_e(c>>1,s>>1,i),R=m>.62?Wn:tr,g=.34-x*.2+(m-.5)*.4+(Math.abs(x)>.86?.14:0);d==="grip"&&(g=.2+(u*.13+x*.5)%1*.3),d==="blade"&&Math.abs(x)<.06&&(g-=.18),x<-.5&&ft(u/6,1,i+9)<.56&&(R=ha,g=.35+_*.45),d==="guard"&&Math.abs(Math.hypot(x*1.2,(u/n-.23)*22)-.6)<.12&&(g=.8),pe(c,s,ye(R,g),.2,x*.8-.2)}}function hp(e,t,a){for(let o of[e+22,(e+t)/2,t-24])vi(o,-a+8,13,o%2?4:-5,{detail:1,seed:o,base:3,grip:0,moss:.7});for(let o=e-3;o<t+4;o++){let r=o-e+ga(o/3,1,e)*5,i=t-o+ga(o/3,2,t)*8;if(!(r<2||i<2)){for(let n=0;n<13;n++){let l=ft(o/7,n/4,e),f=n<2?.86:n===6?.2:(n<6?.5:.32)+(l-.5)*.4,s=l>.6&&n>1?Wn:tr;n<3&&ga(o/9,3,e)>.6&&(s=ha),!(n>11&&_e(o,1,e)>.5)&&pe(o,-a+n,ye(s,f),0,n<6?-.7:.5)}if(_e(o,4,e)>.72)for(let n=0;n<3+_e(o,5,e)*11;n++)pe(o,-a+12+n,ye(ha,.6-n*.03),0,-.3)}}}var Kr=$e([1574926,3280406,5642265,8267810,11027758],7),Rr=$e([853513,2034962,3807772,6041126],6),za=$e([1970184,4401682,7228446,10253360,13673554],7),Vr=$e([1182480,2365472,3811888,5718858,8021092],7),af=$e([656650,1181199,2362136,4330274,6955048],9),dp=$e([1706514,3281690,5382175,7747112,9982004],9),g0=$e([1313298,2496032,3941680,5913154,8279632],9),mp=Ki({ramps:[$e([656649,1181199,2492952,4854304,8004134,9384486,12605498],24),$e([985614,2497056,4403770,6705240,9928828,13482404],13),$e([1707016,3939600,7223834,11040042,14263361,16111754],13),$e([1837578,4856336,9057302,13130274],8),$e([793116,1520694,2905426],5),$e([1313298,3412510,5381158,8279632],9),...$n]}),Pa=(e,t,a,o,r,i,n={})=>{for(let l=0;l<o;l++)for(let f=0;f<a;f++)pe(e+f,t+l,ye(r,i+(_e(e+f>>1,t+l>>1,3)-.5)*.12+(l===0?.15:0)-(l===o-1?.12:0)),((f+.5)/a-.5)*(n.round??.4),n.ny??0,n.emis??0,n.occ??0)};function tf(e,t,a={}){let{detail:o=1,dragon:r=!0,occ:i=0,base:n=6,seed:l=e,dim:f=0}=a,s=Math.round(t*1.12),c=-Co;for(let u=n;u>-c;u--){let h=-u,d=h<s,p=h/s,x=d?t*(.5+.24*(1-p)+(p<.16||p>.42&&p<.54||p>.86?.07:0)):t*.5;for(let m=Math.ceil(e-x);m<=e+x;m++){let _=(m-e)/x,R=ft(m/4,u/17,l),g=_*.95;if(d){let J=p<.14||p>.88||p>.44&&p<.52,F=(Math.asin(va(_,-1,1))/Math.PI+.5)*5,C=p<.48?.3:.7,T=Math.hypot(F%1-.5,(p-C)*2.6),S=Math.abs(T-.34)<.09||T<.1;pe(m,u,ye(Vr,(J?.72:S?.8:T<.43?.18:.42)+(R-.5)*.28-f),g,J?-.45:0,0,i);continue}let w=Kr,M=.46+(R-.5)*.4-(ft(m/3,u/5,l+4)>.72?.25:0),b=0;if(h-s<t*.16||h>196&&h<196+t*.14)w=za,M=.5+(m+u&3?0:.25);else if(r&&h<205){let J=Math.asin(va(_,-1,1))/Math.PI,F=t*1.75,C=(h+J*F*.9+l*7+Math.sin(h/13+l)*4)%F/F,T=.27+.07*Math.sin(h/19+l);if(C<T){let S=C/T,z=Math.hypot((m+(Math.floor(u/4)&1)*2&3)-1.5,(u&3)-1);w=za,M=S<.1||S>.92?.06:.36+(z>1.6?-.24:.12)+(S>.74?.4:0)+(R-.5)*.5,b=(S-.5)*1.1}else o>1&&C<T+.1&&Math.sin(h*.9+_*3)>(C-T)*14?(w=za,M=.62-(C-T)*3):C>.93&&(w=Rr,M=.02)}pe(m,u,ye(w,M-f),g,b,0,i)}}}function pp(e,t,a,o,r,i=58){for(let n=-4;n<a+4;n++)for(let l=-5;l<o+5;l++)pe(e+n,t+Math.round(n*r)+l,Rr[n<-2||l<-3?3:1]);for(let n=0;n<o;n++)for(let l=0;l<a;l++){let f=t+Math.round(l*r),s=l%6===0||n%7===0||l===a-1,c=.9-Math.abs(n/o-.6)*1.2+(ft((e+l)/8,n/14,5)-.5)*.4;pe(e+l,f+n,s?Rr[2]:ye([8006676,11028508,13660202,15769672],c),0,0,s?0:Math.round(i*va(c,.3,1)))}}function b0(e,t,a=1,o=0){let r=i=>Math.round(i*a);Pa(e-r(9),t-r(5),r(18),r(5),Vr,.6-o,{round:1}),Pa(e-r(6),t-r(31),r(12),r(26),Vr,.62-o,{round:1.5});for(let i of[12,22])Pa(e-r(7),t-r(i),r(14),2,Vr,.95-o,{round:1.2});Pa(e-r(8),t-r(34),r(16),r(3),Vr,.7-o,{round:1});for(let i=0;i<r(11);i++){let n=r(5.5+(i/r(11))**1.6*6);for(let l=-n;l<=n;l++)pe(e+l,t-r(34)-i,ye(za,.4-o+(i>r(9)?.4:i===r(4)?.3:0)-Math.abs(l/n)*.18),l/n*.95,-.2)}}function xp(e,t,a,o,r=1){let i=c=>Math.round(c*a),n=i(98),l=236,f=t-o*4,s=c=>c>f-20?r:1;for(let c=t-l;c<t;c++)for(let u=-n;u<=n;u++){let h=1-Math.hypot(u/n,(c-f+i(42))/i(120));pe(e+u,c,ye(dp,(.12+va(h,0,1)*.82+(ft((e+u)/26,c/9,41)-.5)*.22)*s(c)),0,0,Math.round((6+va(h,0,1)*22)*s(c)))}for(let[c,u,h]of[[34,5,0],[49,7,3],[70,10,8]])for(let d of[-1,1])for(let p=t-l;p<f+h+4;p++)for(let x=-u/2;x<u/2;x++){let m=(x+.5)/u*2,_=p>f+h-u;pe(e+d*i(c)+x,p,ye(_?g0:af,(_?.5:.62)-(c-34)*.008+(m*d<-.4?.26:0)),m*.8,0)}for(let c=0;c<o;c++){let u=i(94)-Math.round(c/o*i(48)),h=t-c*4;for(let d=-u;d<=u;d++)for(let p=0;p<4;p++)pe(e+d,h-p,ye(g0,(p===3?.62:p===2?.34:.14)+c/o*.2-Math.abs(d/u)*.12+(_e(e+d>>2,c,8)-.5)*.1),0,p>1?-.7:.1)}for(let c of[-1,1])for(let u=0;u<i(140);u++){let h=u/i(140),d=i(44)*(.34+.66*Math.cos(Math.min(1.35,h*1.7))**1.4);for(let p=0;p<d;p++){let x=Math.sin(p/3.1+u/30);h>.9&&_e(p>>1,3,5)<(h-.9)*9||pe(e+c*(n-p),t-l+26+u,ye(p>d-3?za:Ji,(p>d-3,.3+x*.2-h*.08)),c*x*.6,0)}}for(let c=-n;c<n;c++){let u=24+Math.abs(Math.sin(c/n*7.8))*i(16);for(let h=0;h<u;h++)pe(e+c,t-l+12+h,ye(h>u-3?za:Ji,h>u-3?.5:.3+Math.sin(c/3+h/9)*.14),0,.2)}return f}function _p(e,t,a){let o=r=>Math.round(r*a);Pa(e-o(26),t-o(6),o(52),o(6),g0,.6),Pa(e-o(20),t-o(22),o(40),o(16),Rr,.5),Pa(e-o(22),t-o(25),o(44),o(3),za,.62),Pa(e-o(17),t-o(62),o(34),o(38),Rr,.35),Pa(e-o(12),t-o(57),o(24),o(30),Kr,.34);for(let r=0;r<o(22);r++)for(let i=-o(9);i<=o(9);i++){let n=Math.hypot(i,r-o(11))/o(9);(Math.abs(n-.8)<.13||Math.abs(n-.35)<.13)&&pe(e+i,t-o(54)+r,ye(za,.45),0,-.2)}for(let r of[-1,1]){Pa(e+r*o(21)-2,t-o(38),5,o(16),za,.45),Pa(e+r*o(17)-1,t-o(66),3,o(42),za,.5);for(let i=0;i<o(9);i++)Pa(e+r*(o(17)+i),t-o(66)-Math.round((i/o(9))**2*o(8)),2,3,za,.7)}for(let r=-o(18);r<=o(18);r++){let i=Math.abs(r/o(18)),n=o(13)*(1-i)**1.3;for(let l=0;l<n+3;l++)pe(e+r,t-o(62)-Math.round(n)+l,ye(l<2?za:Rr,l<2?.8:.4),0,-.5)}}function yp(e,t,a){Pa(e-a-12,t-a*2-28,6,a*2+28,Kr,.4,{round:1}),Pa(e+a+6,t-a*2-28,6,a*2+28,Kr,.4,{round:1}),Pa(e-a-20,t-a*2-34,a*2+40,7,Rr,.75),Pa(e-a-20,t-a*2-36,a*2+40,2,za,.5);for(let o=-a;o<=a;o++)for(let r=-a;r<=a;r++){let i=Math.hypot(r,o)/a;if(i>1)continue;let n=Math.atan2(o,r),l=i>.86,f=Math.abs((Math.hypot(r,o)/a*2.2-n/6.283*2+9)%1-.5)<.13&&i<.72&&i>.12;pe(e+r,t-a-14+o,l?ye(Kr,Math.round(n*a/4)&1?.75:.4):ye(f?za:wi,f?.5:.62+(ft(r/7,o/7,3)-.5)*.4),l?r/a:0,l?o/a:0)}}function bp(e,t,a){for(let o=-240;o<t-a;o++)pe(e+(o>>2&1),o,za[1]);for(let o=0;o<a;o++){let r=o/a,i=a*(.2+.2*r**.5+.09*r**6);for(let n=-i;n<=i;n++){let l=n/i,f=Math.abs(r*5%1-.5)>.44,s=!f&&r>.12&&r<.5&&Math.abs((l*6+6)%1-.5)<.24&&Math.abs(r*14%1-.5)<.24;pe(e+n,t-a+o,ye(za,.46+(f?.34:0)+(s?.36:0)-(n/i>.5?.2:0)+(ft(n/6,o/6,8)-.5)*.3),l*.95,-.1)}}}function gp(e,t,a,o,r){for(let i=0;i<o;i++)for(let n=0;n<a;n++){if(i>o*.68&&_e(n>>1,1,r)*.32+.68<i/o)continue;let l=Math.sin(n/4+i/30+r),f=n<2||n>a-3,s=Math.hypot(n-a/2,i-o*.34),c=Math.abs(s-a*.3)<1.3||s<a*.18&&(n+i&3)===0;pe(e+n,t+i,c||f?ye(za,.25+l*.1):ye(Ji,.42+l*.2+(ft((e+n)/5,i/9,r)-.5)*.3),l*.5,0)}}var vp={reflect:1,receive:.55,gloss:.5},wp={reflect:1,receive:.3},Mp={receive:.08},t1=60;function kp(e){for(let t=-7;t<100;t++)for(let a=0;a<e;a++){let o=1+(t+7)/24,r=d=>Math.floor(Math.log2(1+d/8)*3),i=r(t+8),n=r(t+9)!==i,l=(a+(i&1)*25)/(50*o),f=Math.floor(l),s=n||l-f<.022,c=_e(f,i,71),u=ft(a/11,t/4,74),h=va((t-40)/34,0,1);en(t>t1?Mp:s?0:t>28?wp:vp),pe(a,t,ye(Vr,s?.03:(.27+c*.18+(u-.5)*.2+(r(t+7)!==i?.1:0))*(1-h*.7)),(c-.5)*.2,-.8)}en(0)}function Tp(e,t,a){for(let o=e;o<t;o++)for(let r=0;r<12;r++)pe(o,-a+r,r<2?ye(za,.62):r<4?ye(Kr,.35):r>10?ye(Rr,.2):ye(Kr,.12+((o-e)%26<2?-.25:0)+(ft(o/5,r,e)-.5)*.2),0,r<3?-.8:.2);for(let o=e+14;o<t;o+=Math.round((t-e-34)/3))Pa(o,-a+12,7,a-13,Kr,.1,{round:1.3}),Pa(o-2,-5,11,5,Vr,.5),Pa(o-5,-a+12,17,4,za,.08)}function Ap(e){let t=(a,o)=>pe(a,o,656649);for(let a=0;a<e;a++){let o=6+ft(a/50,1,90)*9;for(let r=82-o;r<100;r++)t(a,r)}for(let a=0,o=-20;o<e;a++,o+=58+_e(a,1,9)*44){if(a%5===3){for(let f=0;f<46;f++){let s=f/46,c=s<.1?31:s<.24?24:27*Math.sin(1.1+s*1.5);for(let u=-c;u<=c;u++)t(o+27+u,34+f)}for(let f of[-1,1])for(let s=0;s<6.3;s+=.04)for(let c=0;c<4;c++)t(o+27+f*28+Math.cos(s)*(5+c),32+Math.sin(s)*(7+c));for(let f of[-9,-2,6])for(let s=0;s<26+f;s++)t(o+27+f,34-s);o+=40;continue}let r=34+_e(a,2,9)*26,i=7+(a&1)*3,n=[0,3,5,5,3,1,3,4,3];for(let l=0;l<r;l++){let f=n[l]??0,s=l<9?f-2:(r-l)%15<3?2:0;for(let c=-s;c<i+s;c++)t(o+c,84-r+l)}for(let l=0;l<70;l++){let f=84-r*.66+Math.sin(l/70*3.14)*15;for(let s=0;s<12;s++){let c=s/12*6.28;if(l%7===0)for(let u of[2,3])t(o+i+l+Math.cos(c)*(u+1.4),f+Math.sin(c)*u)}}}}var Rp={1:{mark:"throne",at:330,k:1,tk:.8,steps:13,win:[30,130,470,580]},2:{mark:"drum",at:250,k:.9,steps:5,win:[50,385,490,640]},3:{mark:"bell",at:210,k:.95,steps:4,win:[30,350,460,600]},4:{mark:"throne",at:262,k:1.2,tk:1.12,steps:15,win:[60,450,560]}};function a1(e){let t=Rp[e.no],a=[],o=[],r=e.corpse?0:70,i=(u,h)=>Wa(u,h)-r*h,n=(u,h,d)=>Math.abs(i(u,h)-i(t.at,zt.gate))>d;for(let u=0,h=-200+e.no*23;Wa(h,zt.near)<604+(e.w-480)*zt.near+40;u++,h+=205+_e(u,1,e.no)*50)n(h,zt.near,84)&&a.push(h);for(let u=0,h=-110+e.no*31;Wa(h,zt.mid)<604+(e.w-480)*zt.mid+30;u++,h+=104+_e(u,2,e.no)*34)n(h,zt.mid,70)&&o.push(h);let l=[],f=Vn(e.w,(u,h,d)=>{if(u==="sky")for(let p=Co;p<Co+Qi;p++)for(let x=0;x<h;x++){let m=va((p+250)/250,0,1);pe(x,p,ye(af,.02+m*.42+(ft(x/40,p/22,5)-.5)*.16))}if(u==="gate"){for(let m=Co;m<10;m++)for(let _=0;_<h;_++){let R=_%58<3||Math.abs(m+62)<2||Math.abs(m+206)<3;pe(_,m,ye(af,.2+(R?.16:0)+va((m+250)/250,0,1)*.16+(ft(_/9,m/12,6)-.5)*.16),R?.3:0,0)}let p=d(t.at);for(let m of t.win){let _=m<t.at?.3:-.3;for(let R of[0,36])pp(d(m)+R,-190+(_>0?R*.3:(36-R)*.3+8),26,112,_)}let x=xp(p,-14,t.k,t.steps,t.mark==="bell"?.35:1);t.mark==="throne"?_p(p,x,t.tk):t.mark==="drum"?yp(p,x+10,42):bp(p,x-18,104);for(let[m,_]of[[82,0],[62,1]])for(let R of[-1,1]){let g=p+R*Math.round(m*t.k),w=-14-Math.round(_*t.steps*1.9);b0(g,w,.5,.05),l.push([g,w-23,zt.gate])}}if(u==="far"){let p=d(t.at),x=98*t.k+6;for(let m=0;m<h;m++)if(Math.abs(m-p)>x)for(let _=-13;_<0;_++)pe(m,_,ye(g0,_===-13?.62:_%4===0?.12:.26+(_e(m>>3,_>>2,6)-.5)*.1),0,_===-13?-.7:0);for(let m=0,_=10;_<h;m++,_+=58+_e(m,1,4)*24)Math.abs(_-p)>x&&tf(Math.round(_),14,{detail:0,base:-4,seed:m,dim:.16});for(let m=0;m<h;m++)for(let _=-250;_<-204;_++){let R=(m+(_>-218?8:0))%24<13;pe(m,_,ye(_>-208?za:Rr,_>-208?.24:R?.5:.18),0,_>-208?.4:R?.3:0)}for(let m=0,_=38;_<h;m++,_+=84)Math.abs(_-p)>x+4&&(b0(_,-10,.72,.1),l.push([_,-43,zt.far]))}if(u==="mid"){for(let x of o)tf(d(x),20,{detail:1,base:6,seed:x+400,dim:.1});let p=d(t.at);for(let x=1;x<o.length;x++){let m=d(o[x-1]),_=d(o[x]),R=Math.round((m+_)/2);if(er([m+9,-186],[_-9,-182],20,.3,1),_-m>150){for(let g of[m+24,_-24])b0(g,0,1.12),l.push([g,-50,zt.mid]);continue}x%2?gp(R-17,-232,34,112+x%3*14,x):y0(R-3,-178,6,30,wi,x),b0(R,0,1.12),l.push([R,-50,zt.mid])}}if(u==="near"){for(let p of a)tf(d(p),38,{detail:2,base:8,seed:p+700,occ:255});for(let p of a)for(let x=0;x<26;x++){let m=2+_e(x,p,6)*5,_=d(p)+(_e(x,p,7)-.5)*120,R=1-_e(x,p,8)*5;for(let g=-m;g<m*.5;g++)for(let w=-m;w<m;w++)Math.hypot(w,g*1.4)<m*(.7+_e(w,g,x)*.4)&&pe(_+w,R+g,ye(Vr,.45-g/m*.2),w/m*.7,-.5)}}if(u==="play"){kp(h);for(let[p,x,m]of e.b??[])Tp(p,x,m)}u==="fore"&&Ap(h)}),s=[],c=[];return a.forEach((u,h)=>{let d=Wa(u,zt.near);s.push({x:d+58,y:-214+h%3*12,len:34+h%2*16,ph:h*1.7}),c.push({x:d+34,y:-206,kind:"paper",len:34,ph:h},{x:d-40,y:-210,kind:"red",len:46,ph:h*1.4},{x:d-52,y:-200,kind:"paper",len:26,ph:h*.6})}),{key:"dien1-"+e.no,P:zt,palette:mp,moon:null,lanterns:s,hangs:c,candles:l,windows:t.win.map(u=>Wa(u,zt.gate)+28),layers:f,gloss:t1-10,env:Sp,air:Fp}}var Sp={ambient:{near:[.15,.1,.115],far:[.12,.07,.08],form:.6,bg1:[.15,.085,.09],bg2:[.15,.08,.085],bg3:[.17,.085,.085]},sun:{dir:[-.62,.78],color:[1,.5,.3],intensity:.5,face:.42,wrap:.95,shadowLength:60,cast:{floor:.35}},fog:{near:[.035,.011,.014],far:[.085,.024,.022],density:.7,start:.5,layers:{bg1:{amount:.1,color:[.035,.011,.014]},bg2:{amount:.24,color:[.05,.015,.016]},bg3:{amount:.24,color:[.075,.022,.02]}}},toe:[.005,.0025,.0045,5],gi:{intensity:.8,sky:[.04,.02,.022],far:.5,emissiveGain:1.2},frame:{color:[.003,.0015,.0027],z:.18},actorLight:[.41,.38,.38]},Fp={veil:[5124656,3942440],veilA:.26,shaft:12083246,mirror:14206136,bit:[12159562,8014378]};var Mi=$e([656914,1706524,3805222,7215660,11023407],14),tn=$e([1574926,3280406,5642265,8267810,11027758],7),ar=$e([2758152,6964248,11040042,14263361,16111754],7),v0=$e([790032,1844002,3292214,5267534],6),o1=[11020812,14174234,15757354,16753210,16765040],Ep=Ki({ramps:[$e([459792,656914,1706524,3805222,7215660,11023407,14180410],26),$e([985616,2497060,4403772,6705240,9928828,13482404],13),$e([921102,1975328,3620910,6187582],7),$e([1707016,3939600,7223834,11040042,14263361,16111754],12),$e([1837578,4856336,9057302,13130274],7),...$n]}),ki=(e,t,a,o,r,i,n=.4,l=0)=>{for(let f=0;f<o;f++)for(let s=0;s<a;s++)pe(e+s,t+f,ye(r,i+(_e(e+s>>1,t+f>>1,3)-.5)*.12+(f===0?.15:0)),((s+.5)/a-.5)*n,0,l)};function Lp(e,t,a,o,r,i,n=3){for(let l=0;l<n;l++){let f=a*(1-l*.2),s=Math.max(4,a*.62),c=Math.round(t-l*(s+2));for(let u=-Math.round(f*.62);u<=f*.62;u++)for(let h=0;h<s;h++){let d=i&&h>s*.35&&h<s*.8&&(u+60)%4<2&&_e(u>>2,l+h*0,e)>.35;pe(e+u,c-h,d?15757354:ye(o,r-.06),u/f*.6,0,d?70:0)}for(let u=-Math.round(f*1.15);u<=f*1.15;u++){let h=Math.abs(u)/(f*1.15),d=c-s-2.6*h**3;for(let p=0;p<1.5+(1-h)*2.2;p++)pe(e+u,d-p,ye(o,r+(p>(1-h)*2.2?.2:.04)),0,-.4)}}for(let l=0;l<5;l++)pe(e,t-n*(Math.max(4,a*.62)+2)-3-l,ye(o,r+.1))}function of(e,t,a,o,r,i,n,l=-999){let f=[];for(let s=0,c=-10;c<e+30;s++,c+=n*(.65+_e(s,1,o)*.8)){let u=a*(Math.abs(c-l)<58?.4:.45+_e(s,2,o)*.6),h=n*(.34+_e(s,3,o)*.3),d=Math.round(c);f.push([d,t-u,h]);for(let p=Math.round(t-u);p<t+30;p++){let x=(p-t+u)/u,m=(ga(p/9,s,o)-.5)*h*.5,_=h*Math.min(1,.45+Math.sqrt(Math.max(0,x))*1.15)+m+x*h*.35;for(let R=-Math.round(_);R<=_;R++){let g=R/_,w=ga((d+R)/3,p/22,o+3),M=ga((d+R)/13,p/5,o+5)>.76,b=M&&_e(d+R,p>>1,7)>.35;pe(d+R,p,ye(Mi,r+x*.24+(b?-.13:(w-.5)*.24+(g>.35?.05:g<-.6?-.06:0))+(x<.03?.08:0)),va(g*.8+(w-.5)*.9,-1,1),b?-.5:0)}}if(_e(s,4,o)>.66){let p=d+Math.round(h*.5);for(let x=Math.round(t-u*.72);x<t;x++)for(let m=0;m<3;m++)ga(m*3+s,x/6,o)>.26&&pe(p+m,x,ye(Mi,r+.34-(m===1?0:.1)),0,0,5)}}f.forEach(([s,c,u],h)=>{if(_e(h,6,o)>.22&&Lp(s,Math.round(c)+3,Math.min(u*.9,i*(.8+_e(h,7,o)*.6)),Mi,r-.03,!0,2+h%3),h&&_e(h,8,o)>.5){let[d,p]=f[h-1],x=Math.max(p,c)+22,m=s-d;for(let _=0;_<m;_++){let R=x+Math.sin(_/m*3.14)*6;pe(d+_,R,ye(Mi,r+.12)),_%4===0?pe(d+_,R-2,ye(Mi,r+.06)):pe(d+_,R-3,ye(Mi,r+.1))}}})}function r1(e,t,a){for(let o=-a;o<a;o++)for(let r=0;r<11;r++){let i=(o+400+(r>5?6:0))%12,n=i<7-Math.abs(r%6-2)*.8;pe(e+o,t+r,ye(n&&r%6===0?ar:tn,n?r%6===0?.55:.62:.06),n?(i-3)/5:0,n?.2:0)}}function l1(e,t,a,o){for(let r=0;r<4.4;r+=.06){let i=o*(1-r/6.5);for(let n=0;n<2.4;n+=.6)pe(e+a*(Math.sin(r)*(i+n)),t-o+Math.cos(r)*(i+n),ye(ar,n>1.5?.55:.3),0,-.3)}}function i1(e,t,a,o,r,i){for(let n=-a;n<=a;n++){let l=Math.abs(n/a),f=t-o*(1-l)**1.35-r*l**5,s=t+6-r*l**4*.95,c=(n*(1-.12*(1-l))+400)%5/5;for(let u=Math.round(f);u<=s;u++){let h=u>s-2,d=u>s-6&&!h,p=ft((e+n)/9,u/5,i)>.56;pe(e+n,u,h?ye(ar,.2+(c>.4?.25:0)):d?ye(v0,c>.25&&c<.85?.95:.1):p?ye(ha,.2+c*.4+(_e(n,u,3)-.5)*.25):ye(v0,u<f+3?.9:.12+(c>.2&&c<.7?.42:0)+(_e(n>>1,u>>2,4)-.5)*.18),n/a*.4+(c-.5)*.9,-.6)}if(_e(e+n,1,i)>.55)for(let u=0,h=2+_e(n,2,i)**2*17;u<h;u++)pe(e+n+Math.round(Math.sin(u/4+n)*.6),s+u,ye(ha,.62-u*.03),0,-.2)}for(let n of[-1,1])l1(e+n*(a-1),t-r+1,-n,5)}function n1(e,t,a,o,r){for(let i=a;i<o;i++){let n=o-i,l=n<t*1.25,f=l&&(n>t*1.12||n>t*.55&&n<t*.68),s=!l&&(n<t*1.6||i<a+5),c=t/2+(l?3+(f||n<t*.55?1.5:0):s?1:0);for(let u=-c;u<c;u++){let h=(u+.5)/c,d=(n+Math.asin(va(h,-1,1))*t*.55+r)%(t*2.1)/(t*2.1),p=ft((e+u)/3,i/3,4),x=(e+u+(i>>1)&3)>1?.2:0;pe(e+u,i,l?ye(no,(f?.66:.4)+(p-.5)*.5):s?ye(ar,.35+((e+u+i)%5<2?.3:0)):d<.27+.08*Math.sin(n/9+r)?ye(ar,d<.05||d>.29?.04:.28+x+(d>.2?.25:0)):ye(tn,.48+(ft((e+u)/3,i/12,r)-.5)*.36),h*.95,f?-.4:0,0,255)}}}function s1(e,t,a){ki(e-23,t-7,46,11,no,.5),ki(e-19,t-19,38,12,no,.3),ki(e-22,t-22,44,4,no,.62);for(let r=-16;r<=16;r++)if(Math.abs((r+32)%8-4)<1.4)for(let i=0;i<5;i++)pe(e+r,t-16+i,no[6],0,-.2);let o=(r,i,n,l,f)=>{for(let s=-Math.ceil(l);s<=l;s++)for(let c=-Math.ceil(n);c<=n;c++)if((c/n)**2+(s/l)**2<=1){let u=e+a*(r+c),h=t-22+i+s,d=ft(u/5,h/4,8)>.78;pe(u,h,ye(d?ha:no,d?.35:f+(_e(u>>1,h>>1,5)-.5)*.2-((c/n)**2+(s/l)**2>.74?.26:0)),a*(c/n)*.9,s/l*.9)}};for(let r=0;r<4;r++)o(-14-(r&1)*2,-8-r*5,3.6,4,.5);o(-6,-9,10,9,.46),o(3,-17,8.5,13,.5),o(-7,-3,8,4,.55),o(7,-8,3.4,9,.6),o(9,-1.6,5,2.4,.66),o(1,-7,3,8,.4);for(let r=0;r<9;r++){let i=1.4+r*.5;o(5+Math.cos(i)*10,-33-Math.sin(i)*9.5+2,3.8,3.8,.42+(r&1)*.12)}o(7,-33,8.6,8,.58),o(14,-30,5,3.4,.7),o(13,-25.4,4,2,.52),o(10,-37.5,4.4,1.8,.76),o(3,-41,2.4,3,.5);for(let[r,i]of[[11,-35],[12,-35],[12,-27.4],[13,-27.4],[14,-27.4],[15,-27.4],[16,-27.4],[18,-31]])pe(e+a*r,t-22+i,1182738);for(let r of[-20,-15,16,21]){let i=3+(r&1);for(let n=0;n<i;n++)pe(e+r,t-22-n,wi[2]);pe(e+r,t-22-i,16753210,0,0,120),pe(e+r,t-23-i,16769162,0,0,140)}}function f1(e){let t=Math.round(e*.7),a=Vn(480,(n,l)=>{if(n==="sky")for(let f=Co;f<Co+Qi;f++)for(let s=0;s<l;s++){let c=va((f+250)/250,0,1),u=ft(s/60,f/12,5);pe(s,f,ye(Mi,.16+c*.6+(u>.6?-.09:0)+.24*Math.exp(-(((s-t-60)/120)**2)-((f+150)/70)**2)))}if(n==="moon"){let s=t+66;for(let c=-27;c<=27;c++)for(let u=-27;u<=27;u++)if(Math.hypot(u,c)<=27+.3){let h=ft(u/8+9,c/8+4,3);pe(s+u,-190+c,ye([13130274,15239738,16101472],.9-(h>.55?.5:0)-c/27*.3),0,0,80)}}if(n==="gate"&&of(l,-14,190,21,.54,11,44,t+70),n==="far"&&of(l,-8,128,44,.34,13,62),n==="mid"&&(of(l,4,66,63,.14,12,50),Tr(0,l,-4,12,.4,ha,14,.1)),n==="near"){let f=(s,c,u,h,d)=>{let p=Math.abs(s-u),x=-c;if(x>h)return p<.8&&x<h+8;let m=x%17,_=d*(1-x/h*.5);return p<_*.62||m<5&&p<_*(1.3-m*.14)+(m<2&&p>_?.6:0)};for(let s=-124;s<2;s++)for(let c=-37;c<=37;c++){let u=va((s+124)/126,0,1),h=.34+u*.6+(ft(c/6,s/16,9)-.5)*.34-Math.abs(c/37)*.16,d=f(c,s,-13,88,7)||f(c,s,9,98,6)||f(c,s,29,70,6),p=f(c,s,20,62,9)||f(c,s,-28,56,9)||f(c,s,0,42,7),x=ft((c+60)/5,s/13,33)*46-8>-s;pe(t+c,s,x?ye(o1,.72+(ft(c/3,s/6,34)-.4)*.7):p?2756106:d?9057302:ye(o1,h),0,0,x?112:p?6:d?26:92)}for(let s of[-1,1])for(let c=-88;c<2;c++)for(let u=0;u<62;u++)(u%31<2||c<-84)&&pe(t+s*(76+u),c,ye(tn,.3),0,0);for(let s of[-1,1]){ki(t+s*108-40,-100,80,9,tn,.5);for(let c=-40;c<40;c++)for(let u=0;u<7;u++)pe(t+s*108+c,-91+u,ye(ar,u===0||u===6?.6:Math.hypot((c+80)%10-5,u-3)<2.4?.5:.08),0,0);r1(t+s*108,-111,42),i1(t+s*108,-114,56,26,17,8+s)}for(let s of[-140,-76,76,140])n1(t+s,Math.abs(s)>100?14:13,Math.abs(s)>100?-98:-140,4,s+300);for(let s of[-49,49])n1(t+s,20,-146,4,s+200);ki(t-84,-152,168,12,tn,.45);for(let s=-84;s<84;s++)for(let c=0;c<5;c++)pe(t+s,-140+c,ye(ar,c===0||c===4?.62:(s+84)%8<4?.4:.1));r1(t,-162,82),ki(t-45,-147,90,29,ar,.42);for(let s=-43;s<43;s++)for(let c of[-145,-120])pe(t+s,c,ye(ar,s&2?.9:.2));ki(t-40,-142,80,19,v0,.04),i1(t,-165,94,34,20,5);for(let s=-209;s<-184;s++)for(let c=30+Math.max(0,s+202)*1.5,u=-Math.round(c);u<=c;u++)s>=-204-(u/30)**4*5&&pe(t+u,s,ye(s<-201?ar:v0,s<-201?.45:.4+((u+60)%6<3?.3:0)),0,-.5);for(let s of[-1,1])l1(t+s*31,-203,-s,6);s1(t-108,4,1),s1(t+108,4,-1),Tr(0,t-150,0,13,.6,ha,17,.2),Tr(t+150,l,0,13,.6,ha,18,.2)}if(n==="play"){for(let f=-4;f<100;f++)for(let s=0;s<l;s++){let c=Math.floor(Math.log2(1+(f+6)/8)*3),u=Math.floor(Math.log2(1+(f+7)/8)*3)!==c,h=1+(f+4)/26,d=(s+(c&1)*20)/(38*h),p=Math.floor(d),x=u||d-p<.04,m=ft(s/8,f/3,74),_=!x&&f<54&&ft(s/40,f/9,91)>.38;en(_?{reflect:1,receive:.4,gloss:f<28?.5:0}:0),pe(s,f,x?no[0]:m>.68?ye(ha,.25):ye(no,.3-va((f-20)/50,0,1)*.2+_e(p,c,71)*.18+(m-.5)*.2),0,-.8)}en(0)}if(n==="fore"){let f=(s,c)=>pe(s,c,525584);for(let s=0;s<l;s++){let c=8+ft(s/60,1,90)*18;for(let u=82-c;u<100;u++)f(s,u);if(_e(s,1,91)<.6){let u=10+_e(s,2,91)*40*(.3+ga(s/40,5,91)),h=(_e(s,3,91)-.5)*1.3;for(let d=0;d<u;d++)f(s+h*d*(d/u),72-d)}}for(let[s,c]of[[8,96],[96,58],[l-170,56],[l-48,92]])for(let u=0;u<c;u++){let h=u>c-5?c-u:u%24<4?9:7.5;for(let d=-h;d<h;d++)f(s+8+d+(_e(s,u>>3,3)-.5)*1.4,84-u)}for(let[s,c,u]of[[16,104,26],[l-162,l-40,34]])for(let h=s;h<c;h++){let d=u-24+Math.sin((h-s)/(c-s)*3.14)*26+(h-s)/(c-s)*10;if(h%6===0)for(let p=0;p<6.3;p+=.3)for(let x of[2,3])f(h+Math.cos(p)*(x+1.2),d+Math.sin(p)*x)}}}),o=(n,l,f)=>({x:t+n,y:l,len:f,ph:n}),r=[o(-166,-116,10),o(166,-116,10)],i=[-154,-128,154].map((n,l)=>({x:t+n,y:-108,kind:l&1?"red":"paper",len:40,ph:l}));return{key:"cong"+e,P:zt,palette:Ep,moon:null,lanterns:r,hangs:i,layers:a,gloss:44,door:t,plaque:[t,-132],env:zp,air:{veil:[5907508,4857904],veilA:.42,shaft:14180410,mirror:14206136,bit:[14725200,11040042]}}}var zp={ambient:{near:[.17,.1,.12],far:[.15,.08,.1],form:.55,bg1:[.2,.12,.15],bg2:[.24,.13,.16],bg3:[.28,.14,.17]},sun:{dir:[.5,.86],color:[1,.66,.5],intensity:.62,face:.42,wrap:.95,shadowLength:60,cast:{floor:.35}},fog:{near:[.03,.008,.016],far:[.1,.022,.03],density:.8,start:.5,layers:{bg1:{amount:.24,color:[.05,.012,.022]},bg2:{amount:.42,color:[.075,.017,.026]},bg3:{amount:.42,color:[.1,.022,.028]}}},toe:[.005,.0028,.005,5],gi:{intensity:.8,sky:[.04,.016,.02],far:.5,emissiveGain:1.2},frame:{color:[.0025,.0014,.0045],z:.18},actorLight:[.4,.36,.35]};var Dp=(e,t,a)=>[e[0]+Math.cos(t)*a,e[1]+Math.sin(t)*a],an=(e,t,a,o,r,i,n,l=.12)=>{let f=Math.atan2(o,a);for(let s=0;s<r;s++)ce(e,t,e,t,i*(1-s/r)+.3,.3,n),e+=Math.cos(f),t+=Math.sin(f),f+=l},on=(e,t,a,o,r,i,n)=>{let l=ui(e[0],e[1],t[0],t[1],a,o,n);return ce(e[0],e[1],l[0],l[1],r*1.15,r*.8,i),ce(l[0],l[1],t[0],t[1],r*.95,r*.6,i),l},Kn=(e,t,a,o=3,r=5)=>{for(let i=0;i<o;i++){let n=a+(i-(o-1)/2)*.5;for(let l=0;l<r;l+=.5){let f=Dp(e,n+l*.07,1.5+l);nt(f[0],f[1],t,0,-.5)}}},Ip={idle:{hip:[-5,-16],s:[6,-28],hd:[13,-31],h1:[17,-11],h2:[13,-15],f1:[6,0],f2:[-10,0],jaw:0},tele:{hip:[-9,-12],s:[-2,-24],hd:[4,-29],h1:[0,-40],h2:[8,-38],f1:[4,0],f2:[-14,0],jaw:1},act:{hip:[0,-17],s:[13,-25],hd:[21,-27],h1:[28,-15],h2:[25,-22],f1:[15,-2],f2:[-14,-4],jaw:1},rec:{hip:[-4,-13],s:[7,-20],hd:[14,-19],h1:[15,-2],h2:[9,-3],f1:[6,0],f2:[-10,0],jaw:.5},hurt:{hip:[-3,-16],s:[-5,-29],hd:[-4,-36],h1:[6,-30],h2:[2,-34],f1:[7,0],f2:[-7,0],jaw:1}},Cp={idle:{hip:[-4,-23],s:[-3,-43],hd:[15,-61],h1:[19,-17],h2:[13,-14],f1:[5,0],f2:[-9,0],jaw:1,belly:10.5},tele:{hip:[-4,-21],s:[-6,-42],hd:[2,-65],h1:[-14,-18],h2:[16,-30],f1:[6,0],f2:[-9,0],jaw:.1,belly:15},act:{hip:[-1,-22],s:[5,-40],hd:[25,-55],h1:[-8,-26],h2:[-4,-24],f1:[8,0],f2:[-9,0],jaw:1.4,belly:9},rec:{hip:[-3,-20],s:[3,-37],hd:[19,-46],h1:[14,-8],h2:[7,-11],f1:[6,0],f2:[-8,0],jaw:.8,belly:9.5},hurt:{hip:[0,-22],s:[-7,-41],hd:[-10,-56],h1:[4,-40],h2:[-2,-42],f1:[6,0],f2:[-6,0],jaw:1.2,belly:11}},Ti={idle:{hip:[-4,-53],s:[2,-85],hd:[27,-92],hand:[30,-44],club:38,h2:[-24,-48],f1:[23,0],f2:[-27,0],tilt:8,two:0,el:1},slamT:{hip:[-6,-51],s:[-8,-83],hd:[27,-85],hand:[-10,-126],club:-156,h2:[3,-120],f1:[25,0],f2:[-30,0],tilt:2,two:1,el:-1},slamA:{hip:[3,-46],s:[18,-74],hd:[42,-74],hand:[42,-40],club:42,h2:[36,-44],f1:[30,0],f2:[-28,0],tilt:24,two:1,el:1},sweepT:{hip:[-6,-50],s:[-6,-80],hd:[21,-86],hand:[-34,-54],club:176,h2:[-22,-58],f1:[27,0],f2:[-27,0],tilt:6,two:1,el:1},sweepA:{hip:[4,-49],s:[14,-79],hd:[39,-84],hand:[46,-50],club:6,h2:[40,-53],f1:[32,0],f2:[-28,0],tilt:10,two:1,el:1},chargeT:{hip:[-12,-50],s:[12,-67],hd:[42,-57],hand:[-18,-42],club:160,h2:[16,-30],f1:[18,0],f2:[-32,0],tilt:40,two:0,el:1},rec:{hip:[-4,-49],s:[12,-75],hd:[37,-71],hand:[34,-32],club:34,h2:[14,-38],f1:[26,0],f2:[-26,0],tilt:28,two:0,el:1},hurt:{hip:[-6,-48],s:[-16,-76],hd:[5,-88],hand:[22,-38],club:58,h2:[-36,-48],f1:[25,0],f2:[-26,0],tilt:-24,two:0,el:1},roar:{hip:[-4,-53],s:[-4,-86],hd:[21,-104],hand:[44,-90],club:-62,h2:[-46,-82],f1:[28,0],f2:[-30,0],tilt:-36,two:0,el:1}},rf=(e,t,a,o)=>{let r=Math.sin(t),i=Math.cos(t);return{...e,hip:[e.hip[0],e.hip[1]-Math.abs(i)*o*.3],f1:[e.f1[0]*.3+r*a,-Math.max(0,i)*o],f2:[e.f2[0]*.3-r*a,-Math.max(0,-i)*o]}};function Op(e,t,a){let o=["stagger","flinch","stun"].includes(e.state)?"hurt":e.state,r=t*.16+e.id*1.7;if(e.type==="dauTrau"){if(o==="roar")return[Ti.roar,.2];if(o==="tele"){let l=Ti[e.kind+"T"];return[e.kind==="charge"?{...l,f2:[-26+(t>>3&1)*9,0]}:l,.14]}return o==="act"?e.kind==="charge"?[rf(Ti.chargeT,t*.34,30,15),.6]:[Ti[e.kind+"A"],.6]:o==="rec"||o==="hurt"?[Ti[o],.13]:a?[rf(Ti.idle,t*.1,19,9),.3]:[{...Ti.idle,s:[2,-85+Math.sin(t/22)*1.4],hd:[27,-92+Math.sin(t/22-.5)*1.6]},.12]}let i=e.type==="quyDo"?Ip:Cp,n=i[o]??i.idle;return o==="idle"&&a?[rf(n,r*(e.type==="quyDo"?1.5:.8),e.type==="quyDo"?11:8,5),.5]:[o==="idle"?{...n,s:[n.s[0],n.s[1]+Math.sin(r*.5)]}:n,o==="act"?.55:.2]}function Pp(e,t,a){let o=Math.sin(t/9+a)*4,r=[e.hip[0]-4,e.hip[1]-1];for(let f=0;f<26;f++){let s=f/26,c=e.hip[0]-4-f*.85,u=e.hip[1]-1+Math.sin(s*5.4)*5-s*s*(17+o);ce(r[0],r[1],c,u,1.9-s,1.8-s,7),r=[c,u]}ce(r[0]+1,r[1]+1,r[0]-2,r[1]-4,2.2,.4,5);let i=(f,s)=>{let c=on(e.hip,[f[0]-2,f[1]-3],10,10,4.2,s,-1);ce(e.hip[0],e.hip[1]+1,e.hip[0]+(c[0]-e.hip[0])*.6,e.hip[1]+(c[1]-e.hip[1])*.6,4.8,3.8,s),ce(f[0]-3,f[1]-1.5,f[0]+5,f[1]-1,1.9,1.3,s),Kn([f[0]+4,f[1]-1.5],9,.05,2,3)};i(e.f2,7),on([e.s[0]+2,e.s[1]+1],e.h2,12,12,2.9,7,1),Kn(e.h2,9,.9,3,6);for(let f=0;f<6;f++){let s=f/5,c=e.hip[0]+(e.s[0]-e.hip[0])*s-4+s*2,u=e.hip[1]+(e.s[1]-e.hip[1])*s-4-Math.sin(s*3.1)*2.5;ce(c,u,c-3,u-4-(f&1)*1.5,1.7,.3,5)}ce(e.hip[0],e.hip[1],e.s[0],e.s[1],5,7,1),ce(e.s[0]-4,e.s[1]-2,e.s[0]+1,e.s[1]-1,5.4,4.6,1);for(let f=0;f<3;f++){let s=.35+f*.2,c=e.hip[0]+(e.s[0]-e.hip[0])*s,u=e.hip[1]+(e.s[1]-e.hip[1])*s;for(let h=0;h<4;h++)nt(c+1+h*.9,u+1+h,7)}i(e.f1,4),Nr([[e.hip[0]-5,e.hip[1]-2],[e.hip[0]+5,e.hip[1]-1],[e.hip[0]+6,e.hip[1]+7],[e.hip[0]+1,e.hip[1]+11],[e.hip[0]-3,e.hip[1]+6],[e.hip[0]-7,e.hip[1]+9]],6,4);let n=[e.hd[0]+1,e.hd[1]],l=e.jaw;ce(e.s[0],e.s[1]-2,n[0]-2,n[1],4.6,4.4,1),an(n[0]+3,n[1]-4,.3,-1,13,2.2,3,-.13),ce(n[0]+2,n[1]+4,n[0]+7,n[1]+5+l*2,3,2.4+l,5),ce(n[0]+0,n[1]+5+l*2,n[0]+7,n[1]+7+l*3,2.4,1.5,8),ce(n[0]-1,n[1],n[0]+5,n[1]+1,6,3.8,8),ce(n[0]+4,n[1]+1.5,n[0]+9,n[1]+2,2.8,1.8,8);for(let f of[4,6.5,9])for(let s=0;s<2+l*1.5;s++)nt(n[0]+f,n[1]+4+s,9);for(let f of[5,7.5])nt(n[0]+f,n[1]+5+l*2.6,9);an(n[0]-3,n[1]-4,-.5,-1,16,2.7,3,.12),ce(n[0]-4,n[1]+1,n[0]-11,n[1]-3,2,.4,8),ce(n[0]+1,n[1]-3.4,n[0]+7,n[1]-.8,1,.7,7);for(let[f,s]of[[3,-1],[4,-1],[4,0],[5,0],[6,0]])nt(n[0]+f,n[1]+s,16);on([e.s[0]-1,e.s[1]],e.h1,13,12,3.2,8,1),ce(e.s[0]-2,e.s[1]-1,e.s[0]+1,e.s[1]+2,4.6,3.6,8),ce(e.h1[0],e.h1[1],e.h1[0],e.h1[1],2.4,2.4,8),Kn(e.h1,9,.7,4,7)}function Np(e,t,a){let o=Math.sin(t/14+a);for(let u=0;u<4;u++)Br([[e.s[0]-3,e.s[1]+4+u*4],[e.s[0]-11-u,e.s[1]+14+u*5],[e.hip[0]-14-u*2+o,e.hip[1]+2+u*3],[e.hip[0]-21+u*2+o*2,e.hip[1]+9+u*3]],4.6,2,6,1);let r=(u,h)=>{on([e.hip[0],e.hip[1]+2],[u[0]-1,u[1]-3],12,11,3.3,h,-1),ce(u[0]-2,u[1]-1.5,u[0]+6,u[1]-1,1.9,1.2,h)};r(e.f2,7),on([e.s[0]+3,e.s[1]+2],e.h2,15,15,2.2,7,1),Kn(e.h2,9,1.2,4,5),ce(e.hip[0],e.hip[1],e.s[0],e.s[1],5,6,1),ce(e.s[0]-4,e.s[1],e.s[0]+3,e.s[1]+3,5.4,5.6,1);let i=e.belly+2.4,n=e.hip[1]-5,l=e.hip[0]+7;ce(l,n,l+.6,n+2,i,i*.98,4),ce(l+i*.6,n+3,l+i*.6,n+3.4,1.1,1.1,5);for(let u=0;u<7;u++){let h=Ka(u,3)*6.3,d=Math.sqrt(Ka(u,4))*i*.75;nt(l+Math.cos(h)*d,n+Math.sin(h)*d,7),nt(l+Math.cos(h)*d+1,n+Math.sin(h)*d,7)}for(let u=0;u<4;u++)ce(e.s[0]-1+u*.4,e.s[1]+3+u*2.8,e.s[0]+6+u,e.s[1]+5+u*2.6,.7,.6,7);for(let u=0;u<8;u++){let h=e.hip[0]-8+u*2.6,d=8+Ka(u,a+3)*10+o*1.2;Nr([[h-2,e.hip[1]+3],[h+2,e.hip[1]+3],[h-.8,e.hip[1]+d]],6,0)}r(e.f1,8);let f=[e.s[0]+1,e.s[1]-2],s=e.hd,c=e.jaw;for(let u=1;u<=10;u++){let h=u/10,d=f[0],p=f[1],x=e.s[0]+1+(s[0]-e.s[0]-4)*h,m=e.s[1]-2+(s[1]-e.s[1]+5)*h+Math.sin(h*3.14)*3;ce(d,p,x,m,2.9-h*.5,2.8-h*.5,8),u%3===0&&(nt(x-1,m,7),nt(x,m+1,7)),f=[x,m]}an(s[0]+1,s[1]-6,.5,-1,11,1.7,3,.17);for(let u=0;u<5;u++)an(s[0]-5+u*.6,s[1]-3+u,-1,-.3+u*.25,6+u%2*4,.7,5,-.1);if(ce(s[0]+3,s[1]+3,s[0]+3.5,s[1]+5+c*6,2.8,2.3,5),ce(s[0]-1,s[1]+3,s[0]+1,s[1]+7+c*6,1.7,1.7,8),ce(s[0]+1,s[1]+7+c*6,s[0]+6,s[1]+7+c*6,2,1.3,8),ce(s[0]-2,s[1]-3,s[0]+3,s[1]-1,6,4.4,8),ce(s[0]+3,s[1]+.5,s[0]+7,s[1]+1.5,2.6,1.5,8),c>.3){for(let u of[3,5,7])nt(s[0]+u,s[1]+4,9),nt(s[0]+u,s[1]+5,9);for(let u of[2.5,5])nt(s[0]+u,s[1]+5+c*6,9)}an(s[0]-3,s[1]-7,-.6,-1,14,2,3,.15),ce(s[0]+2,s[1]-2,s[0]+4,s[1]-1.6,2.4,2,5);for(let[u,h]of[[3,-2],[4,-2],[3,-1],[4,-1]])nt(s[0]+u,s[1]+h,16);if(c>.6)for(let[u,h]of[[4,5],[6,3]])for(let d=0;d<h;d++)nt(s[0]+u,s[1]+9+c*6+d,9);on([e.s[0]-1,e.s[1]+2],e.h1,16,15,2.7,8,1),ce(e.s[0]-2,e.s[1]+1,e.s[0],e.s[1]+3,3.8,3.2,8),ce(e.h1[0],e.h1[1],e.h1[0],e.h1[1],2,2,8),Kn(e.h1,9,1,4,6)}function Bp(e,t){let a=e.state==="tele",o=e.state==="rec"||e.state==="stagger",r=Math.sin(t/17+e.id)*1.5;for(let[n,l]of[[0,13],[-8,8],[8,9]])Br([[n,-4],[n+r*.4,l*.45],[n+r,l]],n?2:3.4,n?1.2:2,2,.8);for(let n=-27;n<=-5;n++){let l=(n+27)/22,f=7.5+Math.sin(l*Math.PI)*2.6;for(let s=-f;s<=f;s++){let c=Math.round(s),u=Math.abs(c)===4||Math.abs(c)>=f-.8,h=Math.hypot(s/9,(n+14)/11);nt(c,n,u?20:h<.9?o?23:17:22)}}let i=1;for(let n of[-1,1])for(let l=0;l<4;l++)for(let f=0;f<=l*.7;f++)nt(i+n*(2+l),-20+f-l*.4,21);for(let n of[-1,1])ce(1+n*1.5,-19.5,1+n*7,-24.5,1,.8,10);if(o)for(let n=-3;n<=5;n++)nt(n,-11,21);else for(let n=-5;n<=6;n++){let l=Math.abs((n+12)%4-2);for(let f=-13+(l>1?1:0);f<=-9+l*.6+(a?2:0)-Math.abs(n)*.3;f++)nt(n,f,21)}ce(-9,-28,9,-28,1.6,1.6,10),ce(-5,-31,5,-31,1.8,1.8,10),ce(0,-34,0,-38,1.6,.7,10);for(let n of[-1,1])ce(n*9,-28,n*14,-32,1.6,.5,10),ce(n*12,-29,n*12,-20,.5,.5,10),Br([[n*12,-20],[n*12+r*.6,-13],[n*12+r*1.4,-6]],3,1.4,2,.8);if(ce(-7,-4,7,-4,1.4,1.4,10),!o)for(let n of[-1,1])for(let l=0;l<3;l++){let f=4+((t>>2)+l*3+(n>0?2:0))%5+(a?4:0),s=n*(10+l*1.4);for(let c=0;c<f;c++)nt(s+Math.sin(c/2+t/5+l)*1.2,-9-l*7-c,c<f/2?18:19)}}function Up(e,t,a){let o=e.club*Math.PI/180,r=(T,S)=>[e.hand[0]+Math.cos(o)*T-Math.sin(o)*S,e.hand[1]+Math.sin(o)*T+Math.cos(o)*S],i=Math.sin(t/12)*3,n=(T,S,z,j,K)=>ce(T[0],T[1],S[0],S[1],z,j,K),l=()=>{n(r(-17,0),r(14,0),2.6,3,12),n(r(-17,0),r(-17,0),3.8,3.8,6);for(let T=-12;T<14;T+=4)n(r(T,-2.4),r(T+1.5,2.4),.6,.6,5);n(r(16,0),r(50,0),6,12.5,10);for(let[T,S]of[[14,6.5],[51,12.5]])n(r(T,-S),r(T,S),1.6,1.6,6);for(let T=0;T<5;T++)for(let S=-2;S<=2;S++){let z=20+T*6.6+(S&1?3:0),j=6+(z-16)*.19;z>49||(Math.abs(S)===2?n(r(z,S*j*.5),r(z+1,Math.sign(S)*(j+5)),1.7,.4,11):n(r(z,S*j*.52),r(z,S*j*.52),1.5,1.5,11))}},f=(T,S)=>{let z=[e.hip[0]+(S===4?6:-6),e.hip[1]+5],j=[T[0]-4,T[1]-9],K=ui(z[0],z[1],j[0],j[1],24,23,-1),te=[z[0]+(K[0]-z[0])*.55,z[1]+(K[1]-z[1])*.55];ce(z[0],z[1],K[0],K[1],13,9,S),ce(te[0]-5,te[1]+1,K[0]-3,K[1],8,6,S),ce(te[0]+3,te[1]-2,K[0]+1,K[1]-1,9.5,7,S),ce(K[0]-1,K[1]+2,j[0],j[1],9,6,S),ce(K[0]-4,K[1]+5,j[0]-3,j[1]-4,6.5,4,S),ce(K[0]+2,K[1],K[0]+3,K[1]+1,5,4.4,S);for(let Q of[-2,2.5])ce(j[0]-6,j[1]+Q-1,j[0]+6,j[1]+Q,1.5,1.5,6);ce(T[0]-7,T[1]-4,T[0]+5,T[1]-3.4,5,4,S);for(let Q of[3,8])ce(T[0]+Q,T[1]-3,T[0]+Q+2,T[1]-2.4,3.2,2.6,5)},s=(T,S)=>{let z=Math.hypot(S[0]-T[0],S[1]-T[1])||1,j=[(S[0]-T[0])/z,(S[1]-T[1])/z];for(let K of[7,10.5,14])ce(T[0]+j[0]*K-j[1]*5.6,T[1]+j[1]*K+j[0]*5.6,T[0]+j[0]*K+j[1]*5.6,T[1]+j[1]*K-j[0]*5.6,1.3,1.3,6)},c=(T,S,z,j=1)=>{let K=ui(T[0],T[1],S[0],S[1],25,25,j),te=(Q,le)=>[T[0]+(K[0]-T[0])*Q-(K[1]-T[1])/25*le,T[1]+(K[1]-T[1])*Q+(K[0]-T[0])/25*le];n(T,K,9.5,7,z),n(te(.4,2.5),te(.8,2),8,6,z),n(te(.35,-4),te(.75,-3),6.6,5,z),n(T,te(.3,0),12,10,z),n(K,S,8.4,5.4,z),s(S,K),ce(S[0]-1,S[1],S[0]+1,S[1],5.8,5.8,z);for(let Q=-1;Q<=1;Q++){let le=r(Q*3.4,3.6);z===8&&ce(le[0],le[1],le[0],le[1],1.8,1.8,z)}return K},u=e.s[0],h=e.s[1],d=e.hip[0],p=e.hip[1];for(let T=0;T<5;T++)Br([[u-6,h-8+T*4],[u-24,h-4+T*9+i],[u-40-T*2,h+8+T*12-i],[u-54+T*3,h+8+T*15+i],[u-68+T*6,h+18+T*15-i]],11,3,2,1);e.two<.5&&c([u-10,h+5],e.h2,7),f(e.f2,7),e.two>.5&&c([u+13,h+4],e.h2,7),ce(d,p-2,u,h+6,13.5,20,1),ce(u-9,h-3,u+7,h-4,14,13,1);let x=(T,S)=>[d+(u-d)*T+S,p+(h-p)*T];for(let T=0;T<4;T++){let S=x(.3+T*.13,-8-T*1.6),z=x(.24+T*.13,-2);n(S,z,3.6,2.2,1)}for(let T of[.14,.33,.52])for(let S of[1,8.5]){let z=x(T,S+T*3);ce(z[0],z[1],z[0]+.6,z[1]-.8,4.2,4,1)}let m=x(.84,0);ce(m[0]+13,m[1]-1,m[0]+8,m[1]+1,9,8.6,1),ce(m[0]-5,m[1]+1,m[0]-10,m[1],9.4,8.6,1),f(e.f1,4),Nr([[d-15,p-4],[d+15,p-4],[d+16,p+11],[d-18,p+11]],2,6);for(let T=0;T<11;T++){let S=d-17+T*3.4,z=(T>3&&T<8?26:11)+Ka(T,5)*10,j=Math.min(-3,p+9+z);Nr([[S-2.6,p+7],[S+2.8,p+7],[S+1+i*.4+(T-5)*.5,j]],2,3,T)}ce(d-14,p-5,d+14,p-5,3.8,3.8,6),ce(d-14,p-5,d+14,p-5,1.2,1.2,5),ce(d+6,p-4,d+6,p-4,7.4,7.4,6),ce(d+6,p-4,d+6,p-4,5,5,5),ce(d+6,p-4,d+6,p-4,3.2,3.2,6);let _=e.hand[1]<h,R=()=>{l(),c([u-5,h+3],e.hand,8,e.el<0?-1:1),ce(u-9,h-1,u-3,h+1,12.5,11,8)};_&&R();let g=e.hd,w=e.tilt*Math.PI/180,M=1.28,b=(T,S)=>[g[0]+(T*Math.cos(w)-S*Math.sin(w))*M,g[1]+(T*Math.sin(w)+S*Math.cos(w))*M],D=(T,S,z,j,K,te,Q)=>n(b(T,S),b(z,j),K*M,te*M,Q);ce(u+4,h-4,g[0]-6,g[1]+3,14,12,1);for(let T=0;T<6;T++){let S=Math.atan2(g[1]-h,g[0]-u)+.7+T*.32,z=u+4,j=h-6;an(z-6+T*3,j-9+T*.6,Math.cos(S-2.4),Math.sin(S-2.4),9,2.6,5,-.1)}for(let T=0;T<8;T++){let S=u+T*2.6,z=h+9-Math.abs(T-3.5)*1.6;ce(S,z,S,z,1.6,1.6,6)}ce(u+9,h+13,u+9,h+15,2.8,2.2,6);let J=(T,S,z,j,K,te)=>{let Q=b(T,S),le=w+z,[se,re]=Q;for(let k=0;k<j;k++){let N=k/j;ce(se,re,se,re,K*(1-N**1.5)+.4,.4,N<.16?5:9),se+=Math.cos(le),re+=Math.sin(le),le+=te*(.35+N*1.3)}};J(4,-7,-.18,31,5,-.062),D(-5,-1,-15,1,3.4,1,3),D(-13,1,-7,0,1.2,1.6,5),D(7,9,14,11.5+(a?3:1),4.2,3.6,3),a&&D(9,9.5,16,10,1.8,1.4,5),D(0,0,6,3,10,8,3),D(6,4,14,7,7,6,3),D(15,7,16,8,5.4,5,5),D(-2,-6,6,-5,6,4.6,5),D(5,-4,10,-.5,2.2,1.5,3),J(-4,-7,Math.PI+.12,34,5.8,.06);for(let[T,S]of[[6,0],[7,0],[8,1],[7,1],[6,1],[9,1]]){let z=b(T,S);nt(z[0],z[1],16),nt(z[0]+1,z[1],16)}let F=b(18,6),C=b(19,12);ce(F[0],F[1],F[0],F[1],1.3,1.3,7);for(let T=0;T<6.3;T+=.3)nt(C[0]+Math.cos(T)*3,C[1]+Math.sin(T)*3,6);_||R()}var w0=[3410448,11546666,15227436,16751176,60],qp=[2754572,8135200,11024930,13654572,60],M0={quyDo:{0:1575181,1:w0,4:w0,7:qp,8:w0,5:Ge(2890270),3:Ge(7230536,[.5,.85,1.2,1.6]),6:Ge(6176822),9:Ge(14206106),16:[16765040,200]},ngaQuy:{0:1119244,1:Ge(7506518),4:Ge(9216876,[.45,.75,1,1.25]),7:Ge(5005376),8:Ge(8164448,[.45,.76,1.02,1.35]),5:Ge(2367514),3:Ge(6181952,[.5,.85,1.2,1.6]),6:Ge(5916214),9:Ge(12107912),16:[16756800,200]},quyDen:{0:1575181,2:w0,10:Ge(4403244),22:[16742970,110],17:[10116064,130],23:[8014008,90],18:[14202623,120],19:[10116064,110],20:[8330276,20],21:[16051455,220]},dauTrau:{0:1051148,1:Ge(8806490,[.4,.74,1.05,1.8]),4:Ge(8542804,[.4,.74,1.05,1.8]),7:Ge(4994612),8:Ge(9332318,[.42,.76,1.05,1.8]),3:Ge(7096898,[.42,.78,1.1,1.7]),2:Ge(10496054,[.4,.72,1,1.3]),5:Ge(2892324),6:Ge(11040042,[.4,.75,1.1,1.45]),9:Ge(13812896,[.5,.8,1.05,1.2]),10:Ge(4866108,[.45,.8,1.1,1.6]),12:Ge(9067060,[.5,.85,1.15,1.4]),11:Ge(10654584),16:[16730670,220]}};function c1(e,t,a,o,r){e.px!==void 0&&Math.abs(t.x-e.px)>.15*o?e.walk=8:e.walk>0&&(e.walk-=o),e.px=t.x,e.age=(e.age??99)+o,e.runs??=[],e.face=t.face;let n=["tele","act","stagger","flinch","roar"].includes(t.state);if(t.type!=="quyDen"){let[l,f]=Op(t,a,e.walk>0);e.cur=e.cur&&e.cur.hip?hi(e.cur,l,Tn(1-(1-f)**o)*.5+f*.5):l}e.runs.length&&e.age<(n?2:4)||(e.age=0,An(),t.type==="quyDo"?Pp(e.cur,a,t.id):t.type==="ngaQuy"?Np(e.cur,a,t.id):t.type==="dauTrau"?Up(e.cur,a,t.rage):Bp(t,a),Sn(e,t.type==="dauTrau"&&t.state==="tele"&&t.kind!=="charge"?Xp:t.rage?jp:t.type==="quyDo"?e.moonlit?Gp[e.tone%3]:t.state==="rec"&&e.tone%3===0?h1:u1[e.tone%3]:M0[t.type],r(),t.type==="dauTrau"?2:t.type==="quyDen"?0:1))}var Yn=(e,t)=>({...M0.quyDo,1:e,4:e,8:e,7:t}),u1=[Yn([2229256,11014160,12062728,15753242,90],[1704712,5507080,11014160,12062728,90]),Yn([3410448,12072975,15621136,16753210,60],[2754572,8661520,11552786,14187050,60]),Yn([3805702,12079119,16093742,16764778,60],[2756102,8667151,12084766,14717498,60])],h1=Yn([6294540,11539472,12062728,15753242,100],[4851720,10489872,11538440,12062728,100]),Gp=[h1,Yn([4985356,12072975,15621136,16753210,72],[3935754,9448976,11815442,14187050,72]),u1[2]],Xp={...M0.dauTrau,16:[16765040,255],10:Ge(13124634,[.6,.85,1.1,1.5]),11:Ge(16756816,[.8,1,1,1])},jp={...M0.dauTrau,16:[16765040,255],2:Ge(13120058,[.45,.75,1,1.35])};var nf=160,sf=14,Hp=xe(170);function d1(e){if(e.state==="act")return nf;let t=e.state==="rec"?(e.tt-e.t)/Hp:1;return t<1?Math.round(sf+(nf-sf)*(1-t*t)):0}var Wp={o:[1839664,0],m:[10116064,90],h:[14202623,150]},$p=[" oooooo ","ohhhhhho","oho  omo","omo  omo","omo  omo","ommmmmmo"," oooooo "],Vp=["oooooo","hhhhhh","mmmmmm","oooooo"],Kp=(()=>{let e=new Map,t=(l,f,s)=>e.set(`${l},${f}`,s),a=(l,f,s)=>l.forEach((c,u)=>[...c].forEach((h,d)=>h!==" "&&t(f+d,s+u,h)));for(let l=-26,f=0;l>-nf-12;f++)f&1?(l-=4,a(Vp,l-1,-2)):(l-=8,a($p,l,-3));let o=new Map,r=(l,f,s)=>{for(let c=Math.floor(f-s);c<=f+s;c++)for(let u=Math.floor(l-s);u<=l+s;u++)Math.hypot(u-l,c-f)<=s&&o.set(`${u},${c}`,c<f?"h":"m")};for(let l=-26;l<=-10;l++)r(l,0,1.6);for(let l=-90;l<=135;l+=5)r(-10+Math.cos(l*Math.PI/180)*7,7+Math.sin(l*Math.PI/180)*7,2.4-1.7*Math.max(0,l/135));for(let l=0;l<=1;l+=.1)r(-14-l*5,-1-l*6,1.7-l*1.2);for(let l of o.keys()){let[f,s]=l.split(",").map(Number);for(let[c,u]of[[1,0],[-1,0],[0,1],[0,-1]])o.has(`${f+c},${s+u}`)||t(f+c,s+u,"o")}for(let[l,f]of o)e.set(l,f);let i=[],n=[...e].map(([l,f])=>[...l.split(",").map(Number),f]).sort((l,f)=>l[1]-f[1]||l[0]-f[0]);for(let[l,f,s]of n){let c=i.at(-1);c&&c[1]===f&&c[3]===s&&c[0]+c[2]===l?c[2]++:i.push([l,f,1,s])}return i})();function m1(e){let t=[];for(let[a,o,r,i]of Kp){let n=Math.max(sf,e+a),l=e+a+r;l>n&&t.push(n,o,l-n,...Wp[i])}return t}var nn=[1002054,3525044,14876666],rn=[8004116,15753242,16769162],y1=[3809894,10116064,14731519],ex=[2304604,5596872,12635391],cf=[1849908,5216902,13170146],x1=(e,t,a)=>[16,8,0].reduce((o,r)=>o<<8|Math.round((e>>r&255)*(1-a)+(t>>r&255)*a),0),b1=e=>{let t=parseInt(e.slice(1),16);return[x1(t,656649,.6),t,x1(t,16774880,.7)]},tx={quyDo:[4865096,10259608,15391960],ngaQuy:[3951136,9083472,14213274],quyDen:[4860560,10121440,13150456],xac:y1,dauTrau:rn},Ai=[],po=(e,t,a,o,r,i,n,l={})=>{Ai.push({kind:e,x:t,y:a,hx:o,hy:r,life:i,col:n,age:0,seed:Math.floor(Math.random()*900),z:.4,...l}),Ai.length>24&&Ai.shift()};function g1(e,t){for(let a of e)if(a.t==="room")Ai=[];else if(a.t==="parry")po(2,a.x,a.y,a.hook?58:46,a.hook?58:46,20,a.hook?y1:nn,{z:.34});else if(a.t==="hit"&&a.heavy)po(2,a.x,a.y,26,26,11,[9062938,16753210,16773824],{z:.34});else if(a.t==="slam")po(1,a.x,0,92,40,40,rn);else if(a.t==="roar")po(2,a.x,-50,120,90,34,rn);else if(a.t==="kill"){let o=tx[a.type]??cf;a.big?(po(7,a.x,a.y-74,54,76,90,o),po(0,a.x,4,84,20,110,o,{z:.41})):po(8,a.x,a.y-40,22,42,58,o,{age:-6})}else if(a.t==="dash")po(7,a.x,a.y-20,20,22,26,a.foe?ex:cf);else if(a.t==="heal")po(6,t.x,t.y-60,20,60,46,nn,{on:t});else if(a.t==="pick"&&ro[a.id]){let o=b1(ro[a.id]);po(6,t.x,t.y-70,26,70,60,o,{on:t}),po(0,t.x,4,56,14,80,o,{z:.41})}else a.t==="die"&&(po(7,a.x,a.y-66,44,68,100,cf),po(0,a.x,4,70,17,130,rn,{z:.41}))}var Zn=(e,t,a,o,r,i,n,l)=>e.study(t,Math.round(a),Math.round(o),r,i,n[1],{dark:n[0],hot:n[2],seed:0,...l}),Qn=(e,t)=>e.style({blend:"alpha",lit:!1,z:t,gain:1});function v1(e,t,a){let o=t>>2;Ai=Ai.filter(r=>(r.age+=a)<r.life);for(let r of Ai){if(r.age<0)continue;let i=r.on?r.on.x:r.x;Qn(e,r.z),Zn(e,r.kind,i,r.y,r.hx,r.hy,r.col,{k:r.age/r.life,seed:r.seed,t:o})}}var w1=(e,t,a,o,r)=>{Qn(e,.41),Zn(e,0,t,4,88,21,a?b1(a):rn,{k:o,t:r>>2})},M1=(e,t,a,o)=>{Qn(e,.41),Zn(e,5,t,-36,24,40,nn,{k:a,t:o>>2})},k1=(e,t,a,o,r,i,n)=>{Qn(e,.4),Zn(e,3,t,a-22,o,o*.75,i?nn:[2904608,8372042,15794128],{k:r,t:n>>2})},T1=(e,t,a,o)=>po(3,e,t-22,a,a*.75,30,o?nn:[2904608,8372042,15794128]),A1=(e,t,a,o,r,i,n,l,f,s,c)=>{Qn(e,.395),Zn(e,4,t,a,r+14,r+14,f||s?rn:nn,{k:l,face:o,a:i*Math.PI/180,b:n*Math.PI/180,c:r,t:c,seed:i&7})};var Yt=null,or=null,wf=(e,t)=>e?(e.hall===4?"rung":"dien1-")+e.no:"cong"+t,C1=(e,t)=>e?e.hall===4?e1(e):a1(e):f1(t),O1=e=>{let t=e.layers.findIndex(a=>typeof a=="function");return t>=0&&(e.layers[t]=e.layers[t]()),t>=0},ax=e=>{for(;O1(e););return e},R1=e=>parseInt(e.slice(1),16),yf=e=>[16,8,0].map(t=>{let a=(e>>t&255)/255;return a<=.04045?a/12.92:((a+.055)/1.055)**2.4}),P1=[-.62,.78],uf={grade:{bands:6,dither:.02,exposure:1.12,contrast:1.04,shoulder:.7},ambient:{near:[.12,.16,.18],far:[.09,.14,.155],form:.55,bg1:[.085,.125,.14],bg2:[.07,.11,.12],bg3:[.05,.08,.09]},sun:{dir:P1,color:[.72,1,.93],intensity:1.05,face:.42,wrap:.95,shadowLength:60,cast:{floor:.35}},fog:{near:[.006,.03,.036],far:[.013,.062,.064],density:.8,start:.5,layers:{bg1:{amount:.2,color:[.006,.026,.032]},bg2:{amount:.5,color:[.006,.027,.033]},bg3:{amount:.4,color:[.006,.028,.033]}}},toe:[.0022,.0055,.0075,5],toeAlbedo:[0,1,1],gi:{intensity:.8,sky:[.02,.05,.055],far:.5,emissiveGain:1.2},bloom:{threshold:.8,intensity:1.5,radius:10,halo:.1,emissive:.9,glow:{gain:1.1}},lights:{k:3,shadow:9,shadowMin:.18,penumbra:.2,normal:.55,wobble:.3,dither:0,breath:.03},litClamp:.8,emissiveGain:.5,fgLight:0,frame:{color:yf(331028),z:.18},actorLight:[.3,.34,.34],areas:[],areaGlow:{color:[.4,.13,.03],levels:[1,.5,.2]}},N1={veil:[662046,529946],veilA:.9,shaft:8238488,mirror:13423308,bit:[10654584,7234130]},Fa=null,hf="",bf={cam:0,gy:0},Sr=new Map,Si=[],Yr=[],T0=0,Ri=0,Fi=-1,S0=0,F0=()=>Fa?.stats,oa={quality:null,view:"final",probe:null,get r(){return Fa}},es=null,R0=!1,B1=()=>es&&Fi<es.until?es:es=null,gf=[],S1=new WeakSet,Jn=0;function U1(e,t,a){R0=a,gf.push(...e);for(let o of e){if(["hit","parry","clash","block","hurt"].includes(o.t)){let r=o.t==="parry"?22:o.heavy?16:9,i=o.t==="hurt"?15226442:o.t==="parry"?9434594:16769162;for(let n=0;n<r;n++){let l=Math.random()*6.28,f=1+Math.random()*(o.t==="parry"?4:3);Si.push({k:"spark",x:o.x,y:o.y,vx:Math.cos(l)*f,vy:Math.sin(l)*f-.8,life:10+Math.random()*14,age:0,c:i})}Si.push({k:"flash",x:o.x,y:o.y,vx:0,vy:0,life:7,age:0,c:i,r:o.t==="parry"?120:75})}if(o.t==="kill"&&o.big&&!a){let r=Sr.get("p"),i=[...Sr].reverse().find(([n,l])=>n[0]===(o.type==="xac"?"x":"m")&&l.runs?.length)?.[1];es={until:Fi+9,cam:bf.cam,gy:bf.gy,list:[i&&{runs:[...i.runs],x:Math.round(o.x),y:Math.round(o.y),face:i.face},r&&{runs:[...r.runs],x:Math.round(r.px),y:Math.round(r.py),face:r.face}].filter(Boolean)}}if(o.t==="kill"){let r={quyDo:[12073263,8004640],ngaQuy:[8227402,5858095],quyDen:[16742970,16760944],xac:[5981780,13971514,9861760],dauTrau:[8017488,10496054,4994612,14263361]}[o.type]??[7228489];for(let i=0;i<(o.big?260:110);i++)Si.push({k:"bit",x:o.x+(Math.random()-.5)*o.half*2.4,y:o.y-Math.random()*o.h,vx:(Math.random()-.4)*1.1,vy:-.2-Math.random()*1.2,life:30+Math.random()*45,age:0,c:r[i%r.length],wait:Math.random()*10})}o.t==="room"&&(Sr.clear(),Si.length=0),t||(Ri=Math.max(Ri,{hurt:4,slam:5,die:6}[o.t]??(o.t==="hit"&&o.heavy?3:o.t==="kill"&&o.big?8:0)))}}function ox(e,t,a){let o=`${t.vw}x${t.vh}x${t.n}`,r=o!==hf;r&&(Fa?.dispose(),Fa=$h(e,{width:t.vw,height:t.vh,scale:t.n,autoResize:!0,quality:oa.quality==="eco"?"low":oa.quality??"low",guard:0,letterbox:[.02,.05,.08]}),Fa.onContextRestored=()=>{hf=""},Fa.setAutoQuality(oa.quality?!1:{floor:"low",ceil:"high"}),hf=o);let i=wf(a,t.vw);(r||Yt?.key!==i)&&(Yt?.key!==i&&(Yt=ax(or?.key===i?or:C1(a,t.vw)),or=null,Yr.length=0,Sr.clear()),q1(),Fa.setLayers(Yt.layers),(oa.eco||oa.quality==="eco")&&G1())}var q1=()=>Fa.setEnvironment({...uf,...Yt.env,palette:Yt.palette,lights:{...uf.lights,penumbra:oa.eco?0:uf.lights.penumbra}});function rs(e,t){let a=wf(e,t.vw);return Yt?.key===a?1:or?.key===a?or.layers.filter(o=>typeof o!="function").length/or.layers.length:0}function Mf(e,t){let a=wf(e,t.vw);return Yt?.key===a?1:(or?.key!==a&&(or=C1(e,t.vw),Fa?.preloadPalette(or.palette)),O1(or),rs(e,t))}function G1(){oa.eco=!0,q1(),Fa.setPassEnabled("gi",!1)}var df=0,F1=0,E1=0;function rx(){let e=performance.now(),t=e-E1;E1=e,!(oa.eco||oa.quality||Fa.quality!=="low"||t>250)&&(t>20&&df++,++F1>=150&&(df>75&&G1(),df=F1=0))}var ts=.7,mf=18,ix=.6;function vf(e,t,a){if(R0||(t>(e.fv??0)&&(e.fl=mf+2),e.fv=t,!(e.fl>0)))return 0;let o=e.fl>mf?ts:ix*e.fl/mf;return e.fl-=a,o}function L1(e,t,a,o,r,i,n,l,f,s){if(!t)return;let c=(t.tx-a)*r,u=t.ty-o,h=Math.atan2(u,c)*180/Math.PI;i>0&&h>40&&(h=-30),i<0&&h<-60&&(h=20),X1(e,a,o,r,Math.hypot(c,u)+.5,i,h,n,l,f,s)}var sn=e=>(Sr.has(e)||Sr.set(e,Gi()),Sr.get(e)),Zr=[];function pf(e,t,a,o){let r=Yt.env?.sun.dir??P1,i=-r[0],n=-r[1],l=.5;for(let f of Zr){if(f.own===o)continue;let s=f.x-e,c=f.y-t,u=Math.hypot(s,c),h=f.i*Math.max(0,1-u/f.r)*1.6;h>l&&u>6&&(l=h,i=s/u,n=c/u)}return[Math.round(i*1.4)*a*.75,Math.round(n*1.4)*.75]}var Ya=(e,t,a,o,r,i="point",n=null,l=1)=>{Zr.push({x:e,y:t,i:o,r,own:n,color:a}),Zr.length<=24&&Fa.addLight({x:e,y:t,color:a,intensity:o,radius:r,kind:i,soft:i==="point",gi:l})},nx=e=>{let t=Math.max(...e)||1;return e.reduce((a,o)=>a<<8|Math.round(240*Math.sqrt(o/t)),0)},as=[1,.36,.1],A0=[.25,1,.85],os=[1,.42,.13],sx=[.5,.2,1],xf=[[0,2],[1,3],[2,3],[3,3],[4,3],[5,3],[6,3],[7,2],[8,2],[9,2],[10,1],[13,2],[14,3],[15,3],[16,2]];function lx(e,t,a,o=null){let r=a.filter(s=>s.type==="quyDen"),i=(s,c)=>!r.some(u=>Math.abs(s-u.x)<21&&c+18>u.y-40&&c<u.y-1);if(i(e,t))return[e,t];let n=r.flatMap(s=>[Math.round(s.y)-1,Math.round(s.y)-58]).filter(s=>s>=t-12&&s<=t+10&&i(e,s)).sort((s,c)=>Math.abs(s-t)-Math.abs(c-t))[0];if(n!==void 0)return[e,n];let l=s=>Math.abs(s-e)+(o!==null&&Math.abs(s-o)<Math.abs(e-o)&&Math.abs(s-o)<38?16:0);return[r.flatMap(s=>[Math.round(s.x)-22,Math.round(s.x)+22]).filter(s=>i(s,t)).sort((s,c)=>l(s)-l(c))[0]??e,t]}function fx(e,t,a,o){e.style({z:.301,occ:0,emis:0,outline:null,shade:"flat"});for(let[r,i]of xf)for(let n=-o;n<=o;n++){let l=i+o-(Math.abs(n)===o?1:0);e.rect(t-l,a+r+n,l*2,1,1575181)}e.style({z:.3,emis:110});for(let[r,i]of xf)e.rect(t-i,a+r,i*2,1,12135729);e.style({z:.299,emis:130});for(let[r,i]of xf)i>1&&r!==0&&r!==13&&r!==16&&e.rect(t-i+1,a+r,i*2-2,1,16777215)}function X1(e,t,a,o,r,i,n,l,f,s,c){if(A1(Fa.fx,t,a,o,r,i,n,l,s===16753210,c,Fi),l>.75)return;let u=.25+.75*l*l,h=new Set;for(let d=u;d<=1;d+=.008){let p=(i+(n-i)*d)*Math.PI/180,x=(d-u)/Math.max(.05,1-u),m=13*Math.sin(Math.min(1,x*1.08)*2.6)*(1-l*.9);for(let _=0;_<m;_++){let R=Math.round(t+Math.cos(p)*(r-_)*o),g=Math.round(a+Math.sin(p)*(r-_)),w=R*4096+g;h.has(w)||(h.add(w),!(_>m*.6&&R+g&1)&&e.style({z:_<(c?5:2)?.33:.39,occ:0,emis:_<2?170:90,outline:null}).pixel(R,g,_<2?f:s))}}}function z1(e,t,a,o=.385){let r=a>>2;for(let i=0;i<13;i++){let n=(i+.5)/13,l=Math.round(t.x+(t.tx-t.x)*n),f=Math.round(t.y+(t.ty-t.y)*n),s=Math.round((3+6*n)*(.45+.55*Math.abs(Math.sin(r*1.7+i*2.4))));for(let c=0;c<s;c++){let u=c<s*.4?3:c<s*.75?2:1,h=Math.round(Math.sin(r*.9+i+c/2)*c/4);e.style({z:o,occ:0,emis:190-c*12,outline:null,shade:"flat"}).rect(l+h-1,f-c,u,1,c<s*.25?16769162:c<s*.6?16753210:15753242)}}}function cx(e,t,a,o){let r=t.x+a*(1-zt.near),i=Math.sin(o/47+t.ph)*.09+Math.sin(o/19+t.ph)*.025,n=.94+.06*Math.sin(o/5+t.ph*7)*Math.sin(o/13+t.ph),l=d=>Math.round(r+Math.sin(i)*d),f=d=>Math.round(t.y+d),s=(d,p,x,m,_)=>{e.style({z:.52,occ:0,emis:_,outline:null}),e.rect(l(d)-(p>>1),f(d),p,x,m)};for(let d=0;d<t.len;d+=2)s(d,d%4?1:2,2,2372922,0);let c=t.len;s(c-2,5,2,3810328,0),s(c,13,2,4860956,0),s(c+2,9,1,2889744,0);for(let d=0;d<18;d++){let p=11+(d>1&&d<16?2:0)+(d>4&&d<13?2:0),x=d%4===3;s(c+3+d,p,1,x?11026458:15753242,x?70:105),x||(s(c+3+d,p-6,1,16753210,125),d>3&&d<14&&s(c+3+d,3,1,16769162,140))}s(c+21,11,2,4860956,0),s(c+23,3,3,11021360,20);for(let d=-2;d<=2;d++)for(let p=0;p<19-Math.abs(d)*3;p+=3)e.style({z:.52,occ:0,emis:8}),e.rect(l(c+26+p)+d+Math.round(Math.sin(o/21+p/6+t.ph)*p/12),f(c+26+p),1,3,d&1?8330276:12135729);let u=l(c+12),h=f(c+12);u>a-160&&u<a+S0+160&&Ya(u,h,os,2.6*n,165)}function ux(e,[t,a,o],r,i,n){let l=Math.round(t+r*(1-o));if(l<r-20||l>r+S0+20)return;let f=o>.4,s=f?.67:o>.2?.77:.85,c=f?11:o>.2?7:5,u=f?11:o>.2?8:5,h=x=>e.style({z:s,occ:0,emis:x,outline:null,shade:"flat"}),d=i>>2;for(let x=0;x<c;x++){let m=1-Math.abs((x+.5)/c*2-1),_=Math.max(1,Math.round(u*m*(.65+.5*Math.abs(Math.sin(d*.9+x*1.9+t)))));h(95).rect(l-(c>>1)+x,a-_,1,_,15753242),_>3&&h(125).rect(l-(c>>1)+x,a-Math.ceil(_*.55),1,Math.ceil(_*.55),_>u*.75?16769162:16753210)}let p=.7+.08*Math.sin(i/7+t);if(f&&n?Ya(l,a-6,os,p+.25,100):f&&Zr.push({x:l,y:a-6,i:p,r:72,own:null,color:os}),o>.2)for(let x=0;x<12;x++){let m=(i/110+x/12+t*.37)%1,_=f?2:1;e.style({z:s,occ:0,emis:0}).rect(l+Math.round(Math.sin(m*8+t)*7*m),a-u-Math.round(m*(f?46:28)),m>.7?1:_,_,m<.55?6705240:4403770)}}function hx(e,t,a,o){let r=t.x+a*(1-zt.near);if(r<a-20||r>a+S0+20)return;let i=Math.sin(o/41+t.ph)+.5*Math.sin(o/17+t.ph*2);if(e.style({z:.53,occ:0,emis:0,outline:null,shade:"flat"}),t.kind==="bell"){for(let c=0;c<t.len;c+=2)e.rect(Math.round(r+i*c*.05),t.y+c,1,2,4610653);let s=Math.round(r+i*t.len*.05);for(let c=0;c<12;c++){let u=Math.round(1.5+(c/12)**1.6*4+(c>9?1:0));e.rect(s-u,t.y+t.len+c,u*2+1,1,c>9?7628890:5919558),e.pixel(s+u-1,t.y+t.len+c,10654584)}e.rect(s-1,t.y+t.len+12,2,2,2372922);return}let n=t.kind==="red",l=n?7:6,f=n?[7215650,11021360]:[9271900,13219212];for(let s=0;s<t.len;s++){let c=Math.round(i*(s/t.len)**1.5*3.2+Math.sin(o/15-s/5+t.ph)*(s/t.len)*1.3),u=s>t.len*.72;for(let h=0;h<l;h+=u?2:l)u&&(h*7+t.x)%5/5<(s/t.len-.72)*3||e.rect(r+c+h,t.y+s,u?2:l,1,(s+t.x)%7<2?f[0]:f[1]);!n&&s>3&&s<t.len-8&&(s*5+t.x)%4&&e.rect(r+c+2,t.y+s,1+(s+t.x&1),1,3348239)}}var _f=2,dx=.35;function D1(e,t,a,o){let r=new Map;for(let i=0;i<e.length;i+=5){let n=e[i+2],l=o>0?t+e[i]:t-e[i]-n+1,f=a+e[i+1],s=r.get(f)??[],c=s[s.length-1];c&&(c[1]===l||c[0]===l+n)?(c[0]=Math.min(c[0],l),c[1]=Math.max(c[1],l+n)):s.push([l,l+n]),r.set(f,s)}return r}function mx(e,t,a){e.style({z:.38,occ:0,emis:0,outline:null,shade:"flat"});for(let[o,r]of t)for(let i=-_f;i<=_f;i++)for(let[n,l]of a.get(o+i)??[])for(let[f,s]of r){let c=_f-Math.abs(i)+(i?1:0),u=Math.max(f,n-c),h=Math.min(s,l+c);u<h&&e.rect(u,o,h-u,1,1575181)}}function px(e,t,a,o,r){let i=sn("m"+t.id),n=Math.round(t.x),l=Math.round(t.y),f=t.type==="dauTrau",s=p=>["tele","act"].includes(p.state),c=!f&&s(t);if(!f&&t.state==="tele"){e.style({emisGI:0});for(let[p,x]of[[-1,0],[1,0],[0,-1],[0,1]])Zo(e,i.runs,n+p,l+x,t.face,.357,16756800,105);e.style({emisGI:null})}let u=c?[]:r.filter(p=>p!==t&&p.type===t.type&&(p.id>t.id||s(p))&&Math.abs(p.y-t.y)<30&&Math.abs(p.x-t.x)<90),h=Math.max(0,...u.map(p=>Math.min(1,(52-Math.abs(p.x-t.x))/16))),d=vf(i,t.flash,o);if(Zo(e,i.runs,n,l,t.face,f?.385:c?.357:.38,d?15985360:h?1575181:-1,40*d/ts,0,!1,d||h*dx),u.length){let p=D1(i.runs,n,l,t.face);for(let x of u)mx(e,p,D1(sn("m"+x.id).runs,Math.round(x.x),Math.round(x.y),x.face))}if(t.type==="quyDen"&&Ya(n,l-14,sx,t.state==="tele"?1.6:t.state==="rec"?.5:1,85,"point","m"),t.burn)for(let p=0;p<4;p++){let x=4+((a>>2)+p*5)%6;e.style({z:.375,occ:0,emis:130,outline:null,shade:"flat"}).rect(n+(p-1.5)*t.half*.55,l-t.h*(.3+.17*p)-x,2,x,p&1?16753210:15753242)}}var xx={player:{x:0,y:0,vx:0,vy:0,face:1,state:"idle",st:0,ground:!0,hp:100},foes:[],shots:[],soulsFly:[],ups:[],mode:"title",roomTicks:0,modeT:0};function j1(e,t,a,o,r){ox(e,a,t.room),rx(),t.room||(t=xx,t.room=null,t.player.x=Math.round(a.vw*.28));let i=t.player,n=t.room?.w??a.vw,{vw:l,vh:f}=a,s=Math.round(f*.76),c=o!==Fi,u=Fi<0?1:Math.min(4,o-Fi);S0=l,Fi=o;let h=t.foes.find(k=>k.type==="xac"),d=h??t.foes.find(k=>k.type==="dauTrau"),p=l/2,x=t.mode==="meet"&&h?h.x-l*.66:d?i.x+Math.max(-l*.3,Math.min(l*.3,(d.x-i.x)/2))-p:i.x+i.face*30-p;x=Math.max(0,Math.min(n-l,x)),a.cam=a.cam===null||a.cam===void 0||t.roomTicks<2&&t.modeT<2?x:a.cam+(x-a.cam)*(1-.92**u);let m=r.cam??Math.round(a.cam);c&&(Ri=Ri>.3?Ri*.86**u:0),Fa.setScreenShake(Math.round((Math.random()-.5)*Ri),Math.round((Math.random()-.5)*Ri)),Fa.debugView=oa.view,bf={cam:m,gy:s},Zr=[],Fa.begin({x:m,y:-s},o/60);let _=Fa.batch,R=Fa.fx;if(g1(gf,i),gf.length=0,v1(R,o,c?u:0),Jn=t.open?Math.min(1,Jn+(c?u:0)/40):0,Jn&&(M1(R,n-34,Jn,o),Zr.push({x:n-34,y:-36,i:Jn,r:1,own:null,color:A0})),t.mode==="meet"&&h){let k=_n(t.corpse?.ups??[]);w1(R,h.x,k&&ro[k],t.modeT/xe(Fe.meetMs),o)}for(let k of Yt.lanterns)cx(_,k,m,o);for(let k of Yt.hangs)hx(_,k,m,o);let g=0;for(let k of Yt.candles??[])ux(_,k,m,o,k[2]>.4&&g++%2===0);if(Yt.door)for(let k of[-1,1])Ya(Yt.door+k*90,-56,os,1.15,78);if(Yt.door)for(let k of[-26,-9,9,26])Zr.push({x:Yt.door+k,y:-40,i:1.5,r:1,own:null,color:[1,.5,.18]});Yt.door&&Ya(Yt.door,-34,[1,.52,.24],1.9+.15*Math.sin(o/9),280);let w=h?i.x-h.x:99,M=i.state!=="dash"&&Math.abs(w)<50?Math.sign(w)*5*Math.min(1,(50-Math.abs(w))/14):0;for(let k=0;k<u&&c;k++)T0+=(M-T0)*.25;let b=i.x+T0,D=h?h.x-T0:0,J=h&&["tele","act"].includes(h.state),F=_n(t.corpse?.ups??[]),C=t.ups.some(k=>k.id==="fire"),T=i.hp<Fe.player.hp*.3;if(h){let k=F?R1(ro[F]):null,N=sn("x"+h.id),H=t.mode==="meet"?t.modeT/xe(Fe.meetMs):-1,$=["act","tele","stagger"].includes(h.state);if(F==="fire"){let U=N.sword;U&&Ya(U.mx,U.my,as,1.9+.15*Math.sin(o/4),105,"point","x")}else N.sword&&Ya(N.sword.mx,N.sword.my,k?yf(k).map(U=>U*1.6+.03):[.9,.2,.1],k?1:.35,80,"point","x");for(let U=0;U<u&&c;U++)mr(N,D,h.y,h.face,Rn(h,H,o),o,$);if(N.dirty||!N.runs.length){N.cur||mr(N,D,h.y,h.face,Rn(h,H,o),o,!0);let U=Bs(F?R1(ro[F]):13971514,k);H>=0&&H<.3&&(U[16]=[1906458,0]),mi(N,D,h.y,U,pf(h.x,h.y-30,h.face,"x"),{torn:!0}),N.dirty=!1}let A=vf(N,h.flash,u);if(Zo(_,N.runs,D,h.y,N.face,F==="fire"?.38:.375,A?15985360:-1,40*A/ts,0,!1,A),F==="fire"&&N.sword&&z1(_,N.sword,o,J?.35:.385),J&&Zo(_,N.runs,D,h.y,N.face,.352,-1,0,0,!0),F==="fire"&&N.sword&&c&&o%2===0){let U=N.sword,B=Math.random();Yr.push({x:U.x+(U.tx-U.x)*B,y:U.y+(U.ty-U.y)*B,vx:(Math.random()-.5)*.4,vy:-.3-Math.random()*.6,life:16+Math.random()*22,age:0,fire:1})}if(h.state==="act"&&h.kind==="slash"&&h.beat<8&&L1(_,N.sword,D+h.face*4,h.y-34,h.face,h.n%2?80:-110,h.beat/8,15753242,12135729,!0),h.kind==="hook"){let U=d1(h);U&&Zo(_,m1(U),Math.round(h.x),Math.round(h.y)-33,h.face,.34)}}for(let k of t.foes)if(k!==h){let N=sn("m"+k.id);N.tone??=t.foes.filter(H=>H.type===k.type&&H.id<k.id).length,(c&&u||!N.runs?.length)&&(N.moonlit=!!Yt.moon,c1(N,k,o,c?u:0,()=>pf(k.x,k.y-k.h*.6,k.face,"m")))}for(let k of t.foes)k!==h&&px(_,k,o,c?u:0,t.foes);let S=sn("p"),z=Ns(i,o),j=["atk","air","dash","hurt","guard"].includes(i.state);for(let k=0;k<u&&c;k++)mr(S,b,i.y,i.face,z,o,j);if((S.dirty||!S.runs.length)&&(S.cur||mr(S,b,i.y,i.face,z,o,!0),mi(S,b,i.y,Xi(C?16751162:null),pf(i.x,i.y-30,i.face,"p")),S.dirty=!1),i.state==="dash")for(let k=1;k<4;k++)Zo(_,S.runs,b-i.face*k*14,i.y,S.face,.39+k*.004,[3525044,2067070,1002054][k-1],60-k*14,1);let K=i.mercy&&i.state!=="dead"&&!R0&&o%6<2;if(h&&Math.abs(h.x-i.x)<48)for(let[k,N]of[[-1,0],[1,0],[0,-1]])Zo(_,S.runs,b+k,i.y+N,S.face,.37,331028);let te=vf(S,i.flash,u)===ts;Zo(_,S.runs,b,i.y,S.face,.36,te?16777215:K?3525044:-1,te?40:25,0,!1,te?ts:.65),S.sword&&C&&i.state!=="dash"&&z1(_,S.sword,o),S.sword&&C&&Ya(S.sword.mx,S.sword.my,as,1.1,80,"point","p");let Q=Fe.player,le=i.state==="atk"?i.combo:i.state==="air"?3:-1,se=le<0?null:le<3?Q.atk[le]:Q.air;if(se){let k=(i.st-xe(se.start)+1)/(xe(se.active)+5);k>0&&k<=1&&(L1(_,S.sword,b+i.face*3,i.y-34,i.face,le===1?82:le===2?-125:-105,k,C?16776160:14876666,C?16753210:3525044),Ya(i.x+i.face*30,i.y-28,C?as:A0,.9*(1-k),85,"point","p"))}_x(_,t,o);for(let k of t.soulsFly)_.style({z:.32,occ:0,emis:230,outline:null}).rect(k.x-2,k.y-2,4,4,11075568),_.style({emis:90}).rect(k.x-1,k.y+2,2,5,3525044),Ya(k.x,k.y,A0,.5,45,"point","s");let re=[];for(let k of t.foes){let N=k!==h&&k.type!=="dauTrau",H=N&&k.type!=="quyDen"?sn("m"+k.id).cur?.hd:null;if(k.state==="tele"||k.state==="act"&&k.kind==="slash"&&k.beat>5){let $=Math.round(k.x+(H?H[0]*k.face:0)),A=Math.round(H?k.y+H[1]-43:k.type==="quyDen"?k.y-60:k.y-k.h-35),[U,B]=lx($,A,t.foes,b);fx(_,U,B,["atk","air"].includes(i.state)?2:1)}if(["rec","stun","stagger"].includes(k.state))for(let $=0;$<3;$++)_.style({z:.3,occ:0,emis:200,outline:null,shade:"flat"}).rect(k.x+Math.cos(o/9+$*2.1)*12-1,k.y-k.h-8+Math.sin(o/9+$*2.1)*3,2,2,11075568);if(N&&k.hp<k.max){let $=Math.round(k.x)-12,A=Math.round(k.y)+(k.type==="quyDen"?16:4);for(;re.some(U=>Math.abs(U[0]-$)<27&&Math.abs(U[1]-A)<7);)A+=7;re.push([$,A]),_.style({z:.3,occ:0,emis:40,outline:null,shade:"flat"}).rect($-1,A-1,26,6,9928828).style({z:.2995,emis:0}).rect($,A,24,4,1575181).style({z:.299,emis:80}).rect($,A,Math.max(1,Math.round(24*k.hp/k.max)),4,15753242)}}if(t.open){_.style({z:.34,occ:0,emis:150,outline:null,shade:"flat"});for(let k=0;k<3;k++)if((o>>4)%3===k)for(let N=0;N<7;N++)_.rect(n-40+k*9+N,-44+N,2,1,3525044),_.rect(n-40+k*9+N,-31-N,2,1,3525044)}oa.probe&&Ya(m+oa.probe.x,oa.probe.y-s,os,1.2,130),yx(R,m,l,o,c);for(let k=Si.length-1;k>=0;k--){let N=Si[k];if(N.wait>0){N.wait--,_.style({z:.35,occ:0,emis:40,outline:null,shade:"flat"}).pixel(N.x,N.y,N.c);continue}if(c&&(N.age+=u),N.age>N.life){Si.splice(k,1);continue}if(N.k==="flash"){if(R0)continue;Ya(N.x,N.y,yf(N.c),1.6*(1-N.age/N.life),N.r,"point","f",0),R.style({blend:"add",lit:!1,z:0,gain:1.4}).star(Math.round(N.x),Math.round(N.y),Math.round(13*(1-N.age/N.life)),N.c,.9,1);continue}c&&(N.x+=N.vx*u,N.y+=N.vy*u,N.k==="spark"?(N.vy+=.16*u,N.y>0&&(N.y=0,N.vy*=-.4)):(N.vx+=.015,N.vy-=.012)),_.style({z:.31,occ:0,emis:N.k==="spark"?230:40+N.age,outline:null,shade:"flat"}),N.k==="spark"?_.line(N.x,N.y,N.x-N.vx*1.6,N.y-N.vy*1.6,1,N.c):_.rect(N.x,N.y,N.age<N.life*.6?2:1,N.age<N.life*.6?2:1,N.c)}r.hit&&bx(R,t,i,se),Fa.end()}function _x(e,t,a){for(let o of t.shots){let r=o.own==="p",i=Math.round(o.x),n=Math.round(o.y),l=s=>e.style({z:.34,occ:0,emis:s,outline:null,shade:"flat"}),f=(s,c,u,h)=>{for(let d=0;d<u;d++){let p=Math.max(1,Math.round(h*(1-d/u)+Math.sin(a/3+d/2+s)*1.3)),x=Math.round(Math.sin(a/5+d/4+s)*d/6);l(110).rect(s+x-(p>>1),c-d,p,1,d<u*.55?15753242:11020812),p>2&&d<u*.6&&l(130).rect(s+x-(p>>1)+1,c-d,p-2,1,d>1&&p>4&&d<u*.35?16769162:16753210)}};if(o.kind==="ball")l(120).circle(i+.5,n+.5,5,9280080),l(200).circle(i-.5,n-.5,2,12633212),Ya(i,n,[.6,.9,.2],.5,50,"point","b");else if(o.kind==="fire"){if(o.landed)for(let[s,c,u,h]of[[-13,1,5,3],[-8,0,11,5],[-3,2,8,4],[2,0,15,6],[8,2,9,4],[13,1,6,3]])f(i+s,n+c,u+3*Math.sin(a/5+s),h);else f(i,n,12,7);Ya(i,n-6,as,1,75,"point","b")}else if(o.kind==="wave"){for(let s=0;s<6;s++)f(i-Math.sign(o.vx)*s*4+4,n,26-s*4,8-s*.8);Ya(i,n-10,as,1.4,95,"point","b")}else if(o.kind==="hat"){let s=a>>1&3;l(40).rect(i-11,n-1,22,2,14068575).rect(i-6+s,n-4,12,3,11041082),l(170).rect(i-11+s*6,n+1,5,1,r?3525044:14266940)}else if(o.kind==="zone")o.life>10?k1(Fa.fx,o.x,o.y,o.r,(o.t/o.life)**1.5,r,a):S1.has(o)||(S1.add(o),T1(o.x,o.y,o.r,r)),Ya(i,n-20,r?A0:[.4,1,.2],1,o.r*1.6,"point","b");else if(o.kind==="shadow"){let s=Sr.get(r?"p":[...Sr.keys()].find(c=>c[0]==="x"));s&&Zo(e,s.runs,o.x,o.y,o.face,.385,r?2067070:5596872,40+90*Math.min(o.t,o.delay)/o.delay,o.t<o.delay?1:0),o.t>=o.delay-2&&X1(e,o.x,o.y-28,o.face,44,-90,62,Math.min(1,(o.t-o.delay+4)/9),14876666,r?3525044:5596872)}}}function yx(e,t,a,o,r){let i=Yt.moon,n=Yt.air??N1,l=i?Wa(i.sx,zt.moon)+t*(1-zt.moon):0,f=Fa.stats.autoTier!=="low"||oa.quality;if(e.style({blend:"add",lit:!1,z:.6,gain:1,air:!0}),i)for(let[c,u,h,d]of[[-34,7,34,.05],[-8,11,46,.075],[22,6,30,.05],[50,9,40,.06],[84,5,28,.045]])e.band(l+c*.45,i.y+16,l+c*2.1-118,-8,u,h,n.shaft,d*1.3*(.9+.1*Math.sin(o/90+c)));for(let c of Yt.windows??[]){let u=c+t*(1-zt.gate);if(!(u<t-60||u>t+a+160))for(let h=0;h<10;h++)for(let[d,p,x]of[[0,40,.3],[-3,28,.36],[-6,14,.4]]){let m=h/10,_=(h+1)/10;e.band(u+d-104*m,-140+132*m,u+d-104*_,-140+132*_,p*(1+m*.5),p*(1+_*.5),n.shaft,x*.13*Math.min(1,.35+h*.33)*(1-h/10.5)*(.92+.08*Math.sin(o/70+c+d)))}}e.veilStyle({levels:3,cell:[46,11],grain:.75,edge:.6,dither:.3,parallax:.6}),e.style({blend:"alpha",lit:!1,z:.6,air:!0}),e.veilRect(t-10,-58,a+20,56,n.veil[0],n.veilA,o*.11,0),oa.eco||(e.veilStyle({parallax:.8,cell:[38,8],seed:4}),e.style({z:.5}),e.veilRect(t-10,-30,a+20,32,n.veil[1],n.veilA*.72,-o*.17,0)),e.style({blend:"alpha",lit:!1,z:0,onMat:!0,air:!1}),e.mirrorStyle({row:1,jitter:1.2,gap:.08,stretch:2.1,src:null});let s=Yt.gloss??20;e.mirror(t,8,a,20,6,n.mirror,.85,o/14),s>20&&e.mirror(t,28,a,s-20,-36,n.mirror,.3,o/14),e.streakStyle({gap:.45,jitter:1.5,taper:.3,row:1}),e.style({blend:"add"}),e.streakStyle({gap:.75,jitter:3}),i&&e.streak(l,7,18,9,6266246,.5,3,o/16),e.streakStyle({gap:.34,jitter:1.8});for(let c of Zr)c.y<-8&&c.i>.4&&e.streak(c.x,7,Yt.gloss?Yt.gloss*Math.min(1,.45+c.i*.3):20,Yt.gloss?5:7,nx(c.color),Math.min(.8,.5*c.i),4,o/12);if(e.style({onMat:!1}),!r)return I1(e,t);if(Yr.length<(f?90:60)&&o%3===0){let c=Math.random()<.3,u=Yt.lanterns[o/3%Yt.lanterns.length|0];Yr.push(c?{x:u.x+t*(1-zt.near)+(Math.random()-.5)*8,y:u.y+34,vx:(Math.random()-.5)*.3,vy:.1+Math.random()*.25,life:110,age:0,fire:1}:{x:t+Math.random()*(a+120),y:-215,vx:-.35-Math.random()*.4,vy:.28+Math.random()*.35,life:640,age:0,ph:Math.random()*6})}for(let c=Yr.length-1;c>=0;c--){let u=Yr[c];if(++u.age>u.life||u.y>20){Yr.splice(c,1);continue}u.x+=u.vx+(u.fire?Math.sin(u.age/9)*.15:Math.sin(u.age/31+u.ph)*.5),u.y+=u.vy}I1(e,t)}function I1(e,t){for(let a of Yr){if(a.fire){e.style({blend:"add",lit:!1,z:.37,gain:1.5,air:!0}).pixel(a.x,a.y,a.age<a.life*.4?16769162:15753242,1-a.age/a.life*.7);continue}let o=Math.sin(a.age/13+a.ph);e.style({blend:"alpha",lit:!1,z:.47,gain:1,air:!0}).rect(Math.round(a.x),Math.round(a.y),Math.abs(o)>.5?3:2,Math.abs(o)>.25?2:1,(Yt.air??N1).bit[o>0?0:1],.85)}}function bx(e,t,a,o){e.style({blend:"alpha",lit:!1,z:0,gain:1});let r=(i,n)=>{if(!i)return;let l=i.x1-i.x0,f=i.y1-i.y0;e.rect(i.x0,i.y0,l,1,n,1),e.rect(i.x0,i.y1,l,1,n,1),e.rect(i.x0,i.y0,1,f,n,1),e.rect(i.x1,i.y0,1,f,n,1)};r(si(a),a.dashInv?8947848:8372042),o&&a.st>=xe(o.start)&&a.st<xe(o.start+o.active)&&r(wn(a),16769162);for(let i of t.foes)r(ii(i),5596872),r(bn(i),15226442);for(let i of t.shots)r(li(i),i.own==="p"?16769162:15226442)}var is=(e,t)=>a=>t(a%e),Qr=(e,t,a)=>is(a+24,o=>o<a?{state:e,combo:t,st:o,ground:e!=="air",vx:0,vy:0}:{state:"idle",st:0,ground:!0,vx:0}),kf=Fe.player.atk.map(e=>xe(e.total)),H1=[["\u0111\u1EE9ng",()=>({state:"idle",ground:!0,vx:0})],["ch\u1EA1y",()=>({state:"idle",ground:!0,vx:120})],["nh\u1EA3y, r\u01A1i",is(60,e=>({state:"idle",ground:!1,vx:0,vy:e-30}))],["l\u01B0\u1EDBt",Qr("dash",0,xe(Fe.player.dashMs))],["ch\xE9m 1",Qr("atk",0,kf[0])],["ch\xE9m 2",Qr("atk",1,kf[1])],["ch\xE9m 3",Qr("atk",2,kf[2])],["ch\xE9m tr\xEAn kh\xF4ng",Qr("air",0,xe(Fe.player.air.total))],["\u0111\u1EE1",Qr("guard",0,50)],["tr\xFAng \u0111\xF2n",Qr("hurt",0,xe(Fe.player.hurtMs))],["ch\u1EBFt qu\u1EF3",Qr("dead",0,90)],["x\xE1c th\u1EE9c d\u1EADy",is(260,e=>({meet:Math.min(1,e/204)}))],["x\xE1c b\xE1o ch\xE9m",is(70,e=>({state:e<24?"tele":e<32?"act":"rec",kind:"slash",n:0,beat:e-24,t:24-e,tt:24}))],["x\xE1c lao",is(80,e=>({state:e<22?"tele":e<36?"act":"rec",kind:"dash",t:1,tt:1}))]],gx=H1.map(Gi);function W1(e,t,a){e.fillStyle="#2b2430",e.fillRect(0,0,t.vw,t.vh),e.font="8px sans-serif",e.textAlign="center",H1.forEach(([o,r],i)=>{let n=r(a),l=i>10,f=48+i%5*96,s=80+Math.floor(i/5)*88,c=gx[i],u=l?Rn(n,n.meet??-1,a):Ns(n,a);mr(c,f,s,1,u,a,n.state&&!["idle","dead","rec"].includes(n.state)),c.dirty&&(mi(c,f,s,l?Bs(13971514,16751162):Xi(),[.75,-.75],{torn:l}),c.dirty=!1),e.fillStyle="#4a4050",e.fillRect(f-40,s,80,1);for(let h=0;h<c.runs.length;h+=5)e.fillStyle="#"+c.runs[h+3].toString(16).padStart(6,"0"),e.fillRect(f+c.runs[h],s+c.runs[h+1],c.runs[h+2],1);e.fillStyle="#e2d8bf",e.fillText(o,f,s+11)})}var E0={vi:{title:"TH\u1EACP \u0110I\u1EC6N",sub:"X\xC1C C\u0168",play:"Ch\u01A1i",loading:"\u0110ang m\u1EDF c\u1EEDa \u0111i\u1EC7n",retry:"Ch\u01A1i l\u1EA1i",again:"L\u01B0\u1EE3t m\u1EDBi",home:"V\u1EC1 c\u1ED5ng",resume:"Ti\u1EBFp t\u1EE5c",lang:"English",sound:["Ti\u1EBFng: t\u1EAFt","Ti\u1EBFng: b\u1EADt"],shake:["Rung: b\u1EADt","Rung: t\u1EAFt"],flash:["Nh\xE1y: b\u1EADt","Nh\xE1y: t\u1EAFt"],pause:"T\u1EA1m d\u1EEBng",rotate:"Xoay ngang m\xE1y \u0111\u1EC3 ch\u01A1i",waiting:"X\xE1c c\u1EE7a b\u1EA1n \u0111ang ch\u1EDD \u1EDF \u0110i\u1EC7n {0}",waiting2:"Hai x\xE1c c\u1EE7a b\u1EA1n \u0111ang ch\u1EDD \u1EDF \u0110i\u1EC7n 1 v\xE0 \u0110i\u1EC7n 4",hall:"\u0110I\u1EC6N {0}",run:"L\u01AF\u1EE2T {0}",corpse:"X\xC1C C\u0168",nameless:"X\xC1C V\xD4 DANH",dauTrau:"\u0110\u1EA6U TR\xC2U",runOf:"L\u01B0\u1EE3t {0}",noUp:"Tay kh\xF4ng",skip:"B\u1EA5m \u0111\u1EC3 b\u1ECF qua",pick:"CH\u1ECCN 1 TRONG 3",inherit:"TH\u1EEAA K\u1EBE M\u1ED8T M\xD3N",tier:"B\u1EADc {0}",dead:"X\xE1c b\u1EA1n \u1EDF l\u1EA1i",deadSub:"L\u01B0\u1EE3t {0} \xB7 ch\u1EDD \u1EDF \u0110i\u1EC7n {1}",holds:"N\xF3 gi\u1EEF:",holdsNone:"N\xF3 kh\xF4ng gi\u1EEF g\xEC",win:"Qua R\u1EEBng \u0110ao",winSub:"L\u01B0\u1EE3t {0} \xB7 {1}",go:"\u0110i ti\u1EBFp \u2192",habit:{slash:"N\xF3 ch\xE9m kh\xF4ng ng\u1EEBng, gi\u1ED1ng b\u1EA1n.",dash:"N\xF3 hay l\u01B0\u1EDBt, gi\u1ED1ng b\u1EA1n.",guard:"N\xF3 hay \u0111\u1EE1, gi\u1ED1ng b\u1EA1n.",jump:"N\xF3 hay nh\u1EA3y, gi\u1ED1ng b\u1EA1n."},habitNone:"N\xF3 v\u1EABn nh\u1EDB \u0111\u01B0\u1EDDng b\u1EA1n \u0111i.",habitNameless:"K\u1EBB \u0111i tr\u01B0\u1EDBc b\u1EA1n, kh\xF4ng ai nh\u1EDB t\xEAn.",tut:{touch:["K\xE9o c\u1EA7n \u0111\u1EC3 ch\u1EA1y, \u0111\u1EA9y l\xEAn \u0111\u1EC3 nh\u1EA3y","B\u1EA5m \u0111ao \u0111\u1EC3 ch\xE9m","\u0110\u1ECBch g\u1ED3ng ng\u01B0\u1EDDi: b\u1EA5m \xBB \u0111\u1EC3 l\u01B0\u1EDBt xuy\xEAn qua","Gi\u1EEF khi\xEAn \u0111\u1EC3 \u0111\u1EE1, b\u1EA5m s\xE1t l\xFAc tr\xFAng \u0111\u1EC3 \u0111\u1ECBch kh\u1EF1ng"],keys:["A D \u0111\u1EC3 ch\u1EA1y, Space \u0111\u1EC3 nh\u1EA3y","J \u0111\u1EC3 ch\xE9m","\u0110\u1ECBch g\u1ED3ng ng\u01B0\u1EDDi: K \u0111\u1EC3 l\u01B0\u1EDBt xuy\xEAn qua","Gi\u1EEF L \u0111\u1EC3 \u0111\u1EE1, b\u1EA5m s\xE1t l\xFAc tr\xFAng \u0111\u1EC3 \u0111\u1ECBch kh\u1EF1ng"]},up:{fire:"\u0110ao L\u1EEDa",shadow:"B\xF3ng K\xE9p",hook:"X\xEDch H\u1ED3n",hat:"N\xF3n Bay",boom:"H\u1ED3n N\u1ED5",scarf:"Kh\u0103n Tang",heal:"H\u1ED3i 30 m\xE1u"},desc:{fire:["Ch\xE9m g\xE2y b\u1ECFng 12 m\xE1u trong 3 gi\xE2y","Ch\xE9m 3 ph\xF3ng s\xF3ng l\u1EEDa s\xE1t s\xE0n"],shadow:["L\u01B0\u1EDBt \u0111\u1EC3 l\u1EA1i b\xF3ng, b\xF3ng ch\xE9m 10","L\u01B0\u1EDBt \u0111\u1EC3 l\u1EA1i hai b\xF3ng"],hook:["\u0110\u1EE1 chu\u1EA9n k\xE9o \u0111\u1ECBch l\u1EA1i, kh\u1EF1ng l\xE2u h\u01A1n","\u0110\u1EE1 chu\u1EA9n g\xE2y th\xEAm 15 s\xE1t th\u01B0\u01A1ng"],hat:["Ch\xE9m tr\xEAn kh\xF4ng n\xE9m n\xF3n \u0111i r\u1ED3i v\u1EC1","N\xF3n xuy\xEAn m\u1ECDi \u0111\u1ECBch"],boom:["Qu\xE1i ch\u1EBFt n\u1ED5 20 s\xE1t th\u01B0\u01A1ng","V\u1EE5 n\u1ED5 k\xE9o d\xE0i th\xEAm 1 gi\xE2y"],scarf:["D\u01B0\u1EDBi 30% m\xE1u: \u0111\xE1nh nhanh h\u01A1n 25%","D\u01B0\u1EDBi 30% m\xE1u: \u0111\xF2n tr\xFAng h\u1ED3i 2 m\xE1u"],heal:["H\u1ED3i ngay"]}},en:{title:"TH\u1EACP \u0110I\u1EC6N",sub:"OLD CORPSE",play:"Play",loading:"Opening the hall",retry:"Play again",again:"New run",home:"To the gate",resume:"Resume",lang:"Ti\u1EBFng Vi\u1EC7t",sound:["Sound: off","Sound: on"],shake:["Shake: on","Shake: off"],flash:["Flashes: on","Flashes: off"],pause:"Paused",rotate:"Turn your phone sideways to play",waiting:"Your corpse is waiting in Hall {0}",waiting2:"Your corpses are waiting in Halls 1 and 4",hall:"HALL {0}",run:"RUN {0}",corpse:"OLD CORPSE",nameless:"NAMELESS CORPSE",dauTrau:"OX HEAD",runOf:"Run {0}",noUp:"Empty-handed",skip:"Press to skip",pick:"CHOOSE 1 OF 3",inherit:"INHERIT ONE",tier:"Tier {0}",dead:"Your corpse stays",deadSub:"Run {0} \xB7 waiting in Hall {1}",holds:"It holds:",holdsNone:"It holds nothing",win:"Through the Forest of Blades",winSub:"Run {0} \xB7 {1}",go:"Go on \u2192",habit:{slash:"It never stops slashing, like you.",dash:"It loves to dash, like you.",guard:"It loves to guard, like you.",jump:"It loves to jump, like you."},habitNone:"It still remembers your path.",habitNameless:"One who came before. No one recalls the name.",tut:{touch:["Drag the stick to run, push up to jump","Tap the blade to slash","Enemy winding up: tap \xBB to dash through","Hold the shield to guard, tap late to stagger"],keys:["A D to run, Space to jump","J to slash","Enemy winding up: K to dash through","Hold L to guard, tap late to stagger"]},up:{fire:"Fire Blade",shadow:"Twin Shade",hook:"Soul Chain",hat:"Flying Hat",boom:"Soul Burst",scarf:"Mourning Scarf",heal:"Heal 30"},desc:{fire:["Slashes burn for 12 over 3 seconds","Third slash sends a wave of fire"],shadow:["Dash leaves a shade that slashes for 10","Dash leaves two shades"],hook:["Perfect guard pulls the foe in, longer stagger","Perfect guard deals 15 more"],hat:["Air slash throws your hat out and back","The hat pierces every foe"],boom:["Slain foes burst for 20","The burst lingers for 1 second"],scarf:["Below 30% health: attack 25% faster","Below 30% health: hits heal 2"],heal:["Right away"]}}},rr=(e,...t)=>e.replace(/\{(\d)\}/g,(a,o)=>t[o]);var Qt={lang:"vi",focus:0,buttons:[],down:null},Jr="#d9a441",ei="#e2d8bf",Tf="#9a8f86",pt,Je=(e,t,a,o,r)=>{pt.fillStyle=r,pt.fillRect(Math.round(e*2),Math.round(t*2),Math.round(a*2),Math.round(o*2))},Rf=(e,t,a,o,r,i=1)=>{Je(e,t,a,i,r),Je(e,t+o-i,a,i,r),Je(e,t,i,o,r),Je(e+a-i,t,i,o,r)};function Zt(e,t,a,o,r=ei,i="center"){e=e.replaceAll(" ","  "),pt.font=`${o*2}px Dela`,pt.textAlign=i,pt.textBaseline="middle",pt.lineJoin="round",pt.lineWidth=4,pt.strokeStyle="rgba(10,5,10,.85)",pt.strokeText(e,t*2,a*2),pt.fillStyle=r,pt.fillText(e,t*2,a*2)}function vx(e,t,a,o,r,i){pt.font=`${o*2}px Dela`;let n=[""];for(let l of e.split(" ")){let f=n.at(-1)?n.at(-1)+" "+l:l;pt.measureText(f.replaceAll(" ","  ")).width>r*2&&n.at(-1)?n.push(l):n[n.length-1]=f}n.forEach((l,f)=>Zt(l,t,a+f*o*1.45,o,i))}function Y1(e,t,a,o,r,i="#160c14"){let n=r?["#ffd98a","#e0a040","#7a4a18"]:["#b8924a","#7e6032","#3a2a18"];Je(e-1,t-1,a+2,o+2,"#0a0509"),Je(e,t,a,o,n[1]),Je(e,t,a,1,n[0]),Je(e,t,1,o,n[0]),Je(e,t+o-1,a,1,n[2]),Je(e+a-1,t,1,o,n[2]),Je(e+3,t+3,a-6,o-6,"#0a0509"),Je(e+4,t+4,a-8,o-8,i);for(let[l,f]of[[e,t],[e+a-7,t],[e,t+o-7],[e+a-7,t+o-7]])Je(l,f,7,7,n[2]),Je(l+1,f+1,5,5,n[1]),Je(l+2,f+2,2,2,n[0])}function Sf(e,t,a,o,r,i=1){let n=Yc(e),l=o/i,f=r/i;pt.imageSmoothingEnabled=i<1,pt.drawImage(n,(112-l)/2,(84-f)/2,l,f,Math.round(t*2),Math.round(a*2),Math.round(o*2),Math.round(r*2)),pt.imageSmoothingEnabled=!1}function wx(e,t,a,o,r,i,n){let l=Qt.down===e,f=l||Qt.focus===n;Qt.buttons.push({id:e,x:a,y:o,w:r,h:i}),l&&(Je(a-3,o-1,r+6,i+4,"rgba(255,170,70,.35)"),a+=2,o+=2,r-=4,i-=3),Qt.buttons.at(-1).h>28?Y1(a,o,r,i,f,l?"#b8482a":f?"#5a1a22":"#1c0f18"):(Je(a,o,r,i,l?"#b8482a":f?"#4a1a28":"rgba(20,10,18,.85)"),Rf(a,o,r,i,f?Jr:"#6a5a4a")),Zt(t,a+r/2,o+i/2,Qt.buttons.at(-1).h>28?13:Qt.buttons.at(-1).w<104?8:10,l?"#ffffff":f?"#fff2c0":ei)}var Wo=(e,t,a,o=104,r=26,i=10,n=0)=>{let l=e.length*(o+i)-i;e.forEach(([f,s],c)=>wx(f,s,t-l/2+c*(o+i),a,o,r,n+c))};function $1(e,t,a,o,r,i){Je(e-1,t-1,a+2,o+2,"#0a0509"),Je(e,t,a,o,"#8a6a34"),Je(e,t,a,1,"#d9a441"),Je(e+1,t+1,a-2,o-2,"#1c0a10");let n=Math.max(0,(a-2)*r);Je(e+1,t+1,n,o-2,i),Je(e+1,t+1,n,1,"rgba(255,255,255,.35)"),Je(e+1,t+o-2,n,1,"rgba(0,0,0,.3)");for(let l of[e-3,e+a-2])Je(l,t-2,5,o+4,"#0a0509"),Je(l+1,t-1,3,o+2,"#b8863a"),Je(l+2,t+o/2-1,1,2,"#ffe0a0")}var Af=(e,t)=>e.up[t.id]+(t.tier>1?" II":"");function Ff(e){let t=e.vw-e.inR,a=e.vh-e.inB;return{half:e.vw*.45,stick:{x:e.inL+56,y:a-50},buttons:[{id:"attack",x:t-36,y:a-29,r:25},{id:"dash",x:t-88,y:a-26,r:18},{id:"guard",x:t-134,y:a-26,r:18}]}}var V1={};function Mx(e,t,a,o){let r=performance.now();for(let f of o)V1[f]=r;let i=Ff(e),n=t??{ox:i.stick.x,oy:i.stick.y,x:0,y:0},l=(f,s,c,u,h)=>{pt.beginPath(),pt.arc(f*2,s*2,c*2,0,7),pt.fillStyle=h?"rgba(53,201,180,.6)":`rgba(12,8,12,${u})`,pt.fill(),pt.strokeStyle=h?"#e2fffa":"rgba(226,216,191,.6)",pt.lineWidth=h?4:2,pt.stroke()};l(n.ox,n.oy,28,.4),l(n.ox+n.x*20,n.oy+n.y*20,12,.6,t),Zt("\u25B2",n.ox,n.oy-21,6,"rgba(226,216,191,.7)");for(let f of i.buttons){let s=r-(V1[f.id]??-1e9)<110;l(f.x,f.y,s?f.r*.9:f.r,.5,s),pt.strokeStyle=s?"#ffffff":f.id==="dash"&&a?"#6a625a":ei,pt.lineWidth=5,pt.beginPath();let c=f.x*2,u=f.y*2;if(f.id==="attack")pt.moveTo(c-24,u+22),pt.quadraticCurveTo(c+14,u+8,c+24,u-24);else if(f.id==="dash")for(let h of[-8,6])pt.moveTo(c+h-6,u-12),pt.lineTo(c+h+6,u),pt.lineTo(c+h-6,u+12);else pt.moveTo(c-12,u-12),pt.lineTo(c+12,u-12),pt.lineTo(c+12,u+2),pt.lineTo(c,u+15),pt.lineTo(c-12,u+2),pt.closePath();pt.stroke()}}function kx(e,t,a){let o=e.player,r=t.inL+8,i=t.top+8;$1(r,i,116,9,o.hp/Fe.player.hp,o.hp<30?"#ff4a2e":"#d0384a"),Je(r+3,i+14,2,3,"#35c9b4"),Je(r+2,i+16,5,6,"#35c9b4"),Je(r+3,i+18,3,3,"#e2fffa"),Zt(`${e.souls}/${Fe.soulNeed}`,r+12,i+19,8,"#a8fff0","left"),e.ups.forEach((f,s)=>{let c=r+42+s*15;Sf(f.id,c,i+13,12,12,.17),Rf(c,i+13,12,12,f.inh?"#fff2c0":ro[f.id]),f.tier>1&&Zt("II",c+6,i+19,6,"#fff")});let n=t.vw-t.inR-8;Zt(`${rr(a.hall,e.room.hall)} \xB7 ${e.room.no}/4`,n-22,i+5,8,ei,"right"),Zt(rr(a.run,e.run),n-22,i+17,8,Tf,"right"),Qt.pauseBtn={id:"pause",x:n-16,y:i-1,w:16,h:18},Qt.down==="pause"&&Je(n-16,i-1,16,18,"#b8482a"),Je(n-12,i+3,3,10,ei),Je(n-6,i+3,3,10,ei);let l=e.foes.find(f=>f.type==="xac"||f.type==="dauTrau");if(l&&e.mode!=="meet"){let f=t.vw/2+4,s=Math.min(190,t.vw*.36);Zt(l.type==="dauTrau"?a.dauTrau:e.corpse.nameless?a.nameless:a.corpse,f,i+3,9),$1(f-s/2,i+11,s,7,l.hp/l.max,"#e8742e"),e.corpse&&Zt((e.corpse.nameless?"":rr(a.runOf,e.corpse.run)+" \xB7 ")+(e.corpse.ups.map(c=>Af(a,c)).join(", ")||a.noUp),f,i+26,7,Jr)}}function Tx(e,t,a){let o=e.mode==="inherit",r=e.cards.length,i=t.vh/2,n=Math.min(128,(t.vw-t.inL-t.inR-30)/r-10),l=146;Je(0,0,t.vw,t.vh,"rgba(8,4,10,.66)"),Zt(o?a.inherit:a.pick,t.vw/2,i-82,15,Jr),e.cards.forEach((f,s)=>{let c=t.vw/2+(s-r/2)*(n+10)+5,u=i-l/2+10,h=Qt.down==="card"+s,d=u+(h?3:0),p=h||Qt.focus===s;if(Qt.buttons.push({id:"card"+s,x:c,y:u,w:n,h:l}),p)for(let x=0;x<4;x++)Je(c-3-x,d-3-x,n+6+x*2,l+6+x*2,`rgba(255,140,50,${h?.3:.1})`);Y1(c,d,n,l,p),Sf(f.id,c+5,d+5,n-10,76,1),Je(c+5,d+81,n-10,2,p?"#e0a040":"#7e6032"),f.tier>1&&(Je(c+n-23,d+9,14,12,"rgba(10,5,9,.75)"),Zt("II",c+n-16,d+15,9,"#ffe08a")),Zt(a.up[f.id],c+n/2,d+93,Math.min(11,n/9),p?"#ffe9b0":ei),vx(a.desc[f.id][Math.max(0,f.tier-1)],c+n/2,d+109,7.5,n-14,p?"#f0e2cc":"#c0b2a4"),h&&Je(c,d,n,l,"rgba(255,190,110,.2)")})}var K1=(e,t)=>[["lang",t.lang],["sound",t.sound[+e.opts.sound]],["shake",t.shake[+!!e.opts.calm]],["flash",t.flash[+!!e.opts.dim]]];function Z1(e,t){pt=e;let{w:a,V:o}=t,r=E0[Qt.lang],i=o.vw/2,n=o.vh/2;if(pt.clearRect(0,0,o.vw*2,o.vh*2),Qt.buttons=[],Qt.pauseBtn=null,Qt.down=t.down,a.mode==="title"){let f=o.inL+(o.vw-o.inL)*.3,s=Math.round(o.vw*.7),c=Math.round(o.vh*.76);Zt(r.title,s,c-132,8.5,Jr),Zt(r.title,f,38,32,Jr),Zt(r.sub,f,66,15,ei);let u=Object.keys(a.save.corpses);u.length&&(Je(f-122,77,244,14,"rgba(10,5,12,.7)"),Zt(u.length>1?r.waiting2:rr(r.waiting,u[0]),f,84,8,"#ffb08a")),Wo([["play",r.play]],f,95,130,32),Wo(K1(t,r),i,o.vh-o.inB-28,102,22,6,1),t.dev&&Wo([1,2,3,4,5,6,7,8].map(h=>["room"+(h-1),String(h)]),i,o.vh-o.inB-54,28,20,6,5);return}let l=B1();if(l){Je(0,0,o.vw,o.vh,"#c22a1c"),Je(0,l.gy-60,o.vw,60,"#a01c16"),Je(0,l.gy,o.vw,o.vh-l.gy,"#0a0509");for(let{runs:f,x:s,y:c,face:u}of l.list)for(let h=0;h<f.length;h+=5)Je(s-l.cam+(u>0?f[h]:-f[h]-f[h+2]+1),c+l.gy+f[h+1],f[h+2],1,"#0a0509");return}if(kx(a,o,r),a.mode==="play"&&t.touch&&!t.paused&&Mx(o,t.stick,a.player.dashCd,t.held),a.mode==="play"&&a.tut<4&&!t.paused){let f=o.top+62;Zt(r.tut[t.touch?"touch":"keys"][a.tut],i,f,10,"#a8fff0")}if(a.mode==="play"&&a.open&&a.player.x<a.room.w-160&&Zt(r.go,o.vw-o.inR-60,n-10,10,"#a8fff0"),a.mode==="meet"){if(Je(0,0,o.vw,30,"#000"),Je(0,o.vh-30,o.vw,30,"#000"),a.modeT>xe(1500)){let f=a.corpse,s=f.nameless?r.nameless:r.corpse;Zt(s,i,n-72,20,"#ff6a4a"),Zt((f.nameless?"":rr(r.runOf,f.run)+" \xB7 ")+(f.ups.map(c=>Af(r,c)).join(" \xB7 ")||r.noUp),i,n-50,10,Jr)}if(a.modeT>xe(2e3)){let f=gc(a.corpse.habits);Zt(a.corpse.nameless?r.habitNameless:f?r.habit[f]:r.habitNone,i,n-32,9)}Zt(r.skip,i,o.vh-14,7,Tf)}if((a.mode==="pick"||a.mode==="inherit")&&Tx(a,o,r),a.mode==="dead"){Je(0,0,o.vw,o.vh,"rgba(8,4,10,.6)"),Zt(r.dead,i,n-66,24,"#ff6a4a"),Zt(rr(r.deadSub,a.run,a.room.hall),i,n-40,9,Tf);let f=a.ups.length;Zt(f?r.holds:r.holdsNone,i,n-20,9),a.ups.forEach((s,c)=>{let u=Math.min(100,(o.vw-40)/f),h=i+(c-f/2)*u;Je(h+3,n-9,u-6,18,"#1a0e18"),Sf(s.id,h+3,n-9,18,18,.24),Rf(h+3,n-9,u-6,18,ro[s.id]),Zt(Af(r,s),h+9+u/2,n,Math.min(7.5,(u-30)/10.5))}),Wo([["retry",r.retry]],i,n+24,150,34),Wo([["home",r.home]],i,n+66,90,20,10,1)}if(a.mode==="win"){Je(0,0,o.vw,o.vh,"rgba(8,4,10,.6)");let f=Math.round(a.runTicks/60);Zt(r.win,i,n-50,22,Jr),Zt(rr(r.winSub,a.run,`${Math.floor(f/60)}:${String(f%60).padStart(2,"0")}`),i,n-22,10),Wo([["retry",r.again]],i,n+10,150,34),Wo([["home",r.home]],i,n+54,90,20,10,1)}if(t.paused){Qt.buttons=[],Je(0,0,o.vw,o.vh,"rgba(8,4,10,.75)"),Zt(r.pause,i,n-60,20,Jr),Wo([["resume",r.resume]],i,n-36,150,32);let f=K1(t,r);Wo(f.slice(0,2),i,n+8,120,22,10,1),Wo(f.slice(2),i,n+36,120,22,10,3),Wo([["home",r.home]],i,n+68,120,22,10,5)}}function Q1(e,t,a=.7,o=Math.random){let r={x:0,jump:!1,attack:!1,dash:!1,guard:!1},i=e.player;if(e.mode!=="play")return r;if(e.open)return r.x=1,r;if(t.hold>0)return t.hold--,{...r,[t.key]:!0,x:t.x??0};let n=(h,d=3,p=0)=>(t.key=h,t.hold=d,t.x=p,{...r,[h]:!0,x:p});t.seen??=new Map;let l=h=>(t.seen.has(h)||t.seen.set(h,o()<a),t.seen.get(h));for(let h of e.shots){if(h.own!=="e"||!li(h))continue;let d=Math.abs(h.x-i.x);if(h.kind==="wave"&&d<62&&Math.sign(i.x-h.x)===Math.sign(h.vx)&&i.ground&&l(h))return n("jump");if((h.kind==="ball"||h.kind==="hat")&&d<34&&Math.abs(h.y-i.y+30)<45&&l(h))return n("guard",10);h.kind==="fire"&&d<22&&i.ground&&l(h)&&(r.x=Math.sign(i.x-h.x)||1)}for(let h of e.foes){let d=Math.abs(h.x-i.x),p=h.type==="xac"&&h.kind==="slash"&&h.state==="act"&&h.beat>21;if(!(h.state==="tele"&&h.t<=5)&&!p&&!(h.kind==="charge"&&h.state==="act"&&d<95))continue;let x={lunge:105,slam:85,sweep:100,charge:95,slash:64,dash:140,jump:150,hook:165,ring:80}[h.kind]??0;if(!(d>x||!l(`${h.id}:${h.kind}:${e.tick>>4}`)))return["charge","hook"].includes(h.kind)&&i.ground?n("jump"):["slam","ring"].includes(h.kind)&&!i.dashCd?n("dash",3,Math.sign(h.x-i.x)):i.dashCd||o()<.55?n("guard",9):n("dash",3,Math.sign(h.x-i.x))}let f=Fs(e,i.x);if(!f)return{...r,x:Math.sign(e.room.w/2-i.x)};let s=f.x-i.x,c=Math.abs(s),u=i.y-f.y;return c>34?r.x||=Math.sign(s):Math.sign(s)!==i.face&&c>3&&(r.x=Math.sign(s)),c<90&&u>30&&i.ground&&i.state==="idle"&&o()<.08?n("jump",3,Math.sign(s)):(c<48&&u<60&&u>-20&&o()<.35&&(r.attack=!0),(f.type==="xac"||f.type==="dauTrau")&&!(["rec","stagger","stun","roar"].includes(f.state)&&f.t>12)&&(["tele","act","guard"].includes(f.state)||i.combo===2||i.combo===1&&i.state==="atk")&&o()<.5+a/2&&(r.attack=!1),t.pause>0?(t.pause--,r.attack=!1,r.x=0):o()<.012&&(t.pause=25),r)}var C0={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{localStorage.setItem(e,t)}catch{}}},_a=new URLSearchParams(location.search),Li=["dev","room","corpse","bot","seed","ups","view","q","pose","lamp"].some(e=>_a.has(e)),rd=e=>(e??"").split(",").map(t=>({id:t.replace(/\d/,""),tier:+(t.match(/\d/)?.[0]??1)})).filter(t=>ri.includes(t.id)),id=Li?yn():wc(C0.get("thapdien.save"));if(_a.has("corpse"))for(let e of[1,4])id.corpses[e]={hall:e,run:1,ups:rd(_a.get("corpse")),habits:[[20,9,4,2],[8,22,3,5],[2,25,1,9]]};var At=Tc({seed:_a.has("seed")?+_a.get("seed"):Math.random()*2**31|0,save:id,onSave:e=>{Li||C0.set("thapdien.save",JSON.stringify(e))}}),xo={sound:!0,lang:null,...(()=>{try{return JSON.parse(C0.get("thapdien.opts"))??{}}catch{return{}}})()};Qt.lang=xo.lang??(navigator.language?.startsWith("vi")||!navigator.language?"vi":"en");bl(xo.sound);var L0=()=>C0.set("thapdien.opts",JSON.stringify(xo)),z0=document.getElementById("world"),D0=document.getElementById("lit"),fs=document.getElementById("ui"),J1=z0.getContext("2d",{alpha:!1}),ns=fs.getContext("2d"),ct={vw:480,vh:270,cam:null},hs=!1,zf="",nd=()=>{let e=getComputedStyle(document.documentElement);return[..."lrtb"].map(t=>e.getPropertyValue("--s"+t).trim()||"0").join(" ")};setInterval(()=>{nd()!==zf&&O0()},500);function O0(){let e=devicePixelRatio||1,t=innerWidth,a=innerHeight,o=Math.round(t*e),r=Math.round(a*e);hs=a>t*1.05,document.body.classList.toggle("portrait",hs);let i=Math.max(1,Math.min(Math.round(r/270),Math.floor(o/480)));ct.vw=Math.min(600,Math.ceil(o/i)),ct.vh=Math.min(320,Math.ceil(r/i)),ct.n=i,z0.width=ct.vw,z0.height=ct.vh,fs.width=ct.vw*2,fs.height=ct.vh*2;let n=i/e,l=Math.floor((o-ct.vw*i)/2)/e,f=Math.floor((r-ct.vh*i)/2)/e;for(let u of[z0,D0,fs])Object.assign(u.style,{width:ct.vw*n+"px",height:ct.vh*n+"px",left:Math.max(0,l)+"px",top:Math.max(0,f)+"px"});zf=nd();let s=zf.split(" ").map(u=>parseFloat(u)||0),c=u=>s["lrtb".indexOf(u)];ct.inL=Math.max(4,(c("l")-Math.max(0,l))/n),ct.inR=Math.max(4,(c("r")-Math.max(0,l))/n),ct.inB=Math.max(4,(c("b")-Math.max(0,f))/n),ct.top=Math.max(0,(c("t")-Math.max(0,f))/n),ct.k=n,ct.left=Math.max(0,l),ct.topPx=Math.max(0,f)}addEventListener("resize",O0);addEventListener("orientationchange",O0);O0();var $o=!1,cs=0,ls=0,ed="",Ax={pick:24,inherit:24,dead:14,win:30},P0=(e=0)=>{pl(At,e,rd(_a.get("ups"))),ct.cam=null},us=document.getElementById("load"),If=us.querySelector("i"),ir={room:null,wait:0};function sd(e){let t=E0[Qt.lang];us.querySelector("b").textContent=e?rr(t.hall,e.hall):t.title,us.querySelector("span").textContent=t.loading,us.className="on",If.style.transform=`scaleX(${.9*rs(e,ct)})`}var ld=()=>{If.style.transform="scaleX(1)",us.className=""};function td(e){if(!Of()||rs(Dr[e],ct)===1)return P0(e);ir={room:Dr[e],n:e,wait:2},sd(Dr[e])}function Rx(e){if(ir.wait-- >0)return!0;let t=1;try{do t=Mf(ir.room,ct);while(t<1&&performance.now()-e<10)}catch(a){Cf=!0,console.error(a)}return If.style.transform=`scaleX(${.9*t})`,t<1?!0:(ir.room&&P0(ir.n),ir=null,!1)}var Sx=90,Ei=null;function ad(e){if(!(hs||cs>0||ir||Ei)){if(e==="*"){At.mode==="meet"&&(Df=!0);return}gl([{t:"ui"}]),e==="play"&&Ex(),e==="pause"?$o=!0:Ei={id:e,t:performance.now()}}}function Fx(e){e==="play"||e==="retry"?td(+(_a.get("room")??1)-1):e==="home"?($o=!1,Bo(At,"title"),At.room=null):e==="resume"?$o=!1:e==="lang"?(Qt.lang=xo.lang=Qt.lang==="vi"?"en":"vi",L0()):e==="sound"?(xo.sound=!xo.sound,bl(xo.sound),L0()):e==="shake"?(xo.calm=!xo.calm,L0()):e==="flash"?(xo.dim=!xo.dim,L0()):e.startsWith("room")?td(+e.slice(4)):e.startsWith("card")&&Ss(At,+e.slice(4))}var Df=!1,od=()=>$o||["title","pick","inherit","dead","win","meet"].includes(At.mode);Dc({toView:(e,t)=>({x:(e-ct.left)/ct.k,y:(t-ct.topPx)/ct.k}),layout:()=>Ff(ct),menu:e=>{if(od())return Qt.buttons;let t=Qt.pauseBtn;return t&&e.x>t.x-6&&e.x<t.x+t.w+8&&e.y<t.y+t.h+6?[t]:null},onMenu:ad,onGesture:Nc,onKey:e=>{if(e==="pause"){At.mode==="play"&&($o=!$o);return}if(!od()||At.mode==="meet")return;let t=Qt.buttons.length;(e==="left"||e==="right")&&(Qt.focus=(Qt.focus+(e==="right"?1:t-1))%t),["attack","ok","jump"].includes(e)&&t&&ad(Qt.buttons[Math.min(Qt.focus,t-1)].id)}});function Ex(){!ba.touch||document.fullscreenElement||document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{})}document.addEventListener("visibilitychange",()=>{document.hidden&&At.mode==="play"&&($o=!0)});(_a.has("hit")||Li)&&addEventListener("keydown",e=>{e.code==="KeyH"&&(I0=!I0)});var I0=_a.has("hit"),Ef=_a.has("bot")?{m:{},skill:+(_a.get("bot")||.85)}:null,ss=performance.now(),Lf=0;function Lx(){if(hs)return;cs>0&&cs--;let e=$o?"paused":At.mode;e!==ed&&(ed=e,cs=Ax[e]??0,Qt.focus=0);let t=Cc();$o||(ls++,Ef&&(At.mode==="title"||At.mode==="dead"||At.mode==="win"?At.modeT++>60&&P0(+(_a.get("room")??1)-1):At.cards&&At.modeT>60&&Ss(At,Math.floor(Math.random()*At.cards.length)),Object.assign(t,Q1(At,Ef.m,Ef.skill))),Df&&(t.attack=!0,Df=!1),Rs(At,t))}var Ro={n:0,t:0,v:0,ms:[],p95:0,sum:[]},Cf=!1,Of=()=>!_a.has("grey")&&!Cf;_a.has("pose")||!Of()?(ir=null,ld()):sd(null);_a.has("view")&&(oa.view=_a.get("view"));_a.has("q")&&(oa.quality=_a.get("q"));Li&&addEventListener("keydown",e=>{if(e.code==="KeyV"){let t=["final","albedo","normal","emissive","light","depth","prelut"];oa.view=t[(t.indexOf(oa.view)+1)%t.length]}});_a.has("lamp")&&addEventListener("pointermove",e=>{oa.probe={x:(e.clientX-ct.left)/ct.k,y:(e.clientY-ct.topPx)/ct.k}});_a.has("nohud")&&(fs.style.display="none");function fd(e){if(requestAnimationFrame(fd),_a.has("pose"))return ls++,W1(J1,ct,ls);if(Ei&&performance.now()-Ei.t>=Sx){let{id:r}=Ei;Ei=null,Fx(r)}let t=ir;if(ir&&Rx(e)){ss=e,vl(At,!1);return}for(Li&&Ro.ms.push(e-ss),Lf+=Math.min(100,e-ss),ss=e;Lf>=1e3/60-.5;)Lx(),Lf-=1e3/60;let a=Of()&&!F0()?.contextLost;if(gl(At.events),vl(At,$o||hs),(a?U1:Qc)(At.events,xo.calm,xo.dim),At.events.length=0,a!==D0.classList.contains("on")&&D0.classList.toggle("on",a),a)try{j1(D0,At,ct,ls,{hit:I0,cam:_a.has("cam")?+_a.get("cam"):null})}catch(r){Cf=!0,console.error(r)}else eu(J1,At,ct,ls,{hit:I0});t&&(ld(),ss=performance.now());let o=At.room&&(At.cards||At.open)?Dr[At.roomNo+1]:At.mode==="dead"||!At.room?Dr[0]:null;if(a&&o&&At.modeT>20&&rs(o,ct)<1&&Mf(o,ct),Z1(ns,{w:At,V:ct,paused:$o,touch:ba.touch,stick:ba.stick,held:Ic(),down:Ei?.id??(cs>0?null:ba.down),opts:xo,dev:Li}),Li){e-Ro.t>1e3&&(Ro.v=Math.round(Ro.ms.length*1e3/(e-Ro.t)),Ro.ms.sort((i,n)=>i-n),Ro.p95=Ro.ms[Math.floor(Ro.ms.length*.95)]??0,Ro.ms=[],Ro.t=e);let r=a?F0():null;ns.fillStyle="#fff",ns.textAlign="left",ns.font="16px monospace",ns.fillText(`${Ro.v} fps  p95 ${Ro.p95.toFixed(1)} ms  ${ct.vw}x${ct.vh} x${ct.n}${r?`  ${oa.r.autoQuality?"auto ":""}${oa.eco?"tiet kiem":oa.r.quality}  ${r.lights} den  ${oa.view}`:`  KHOI XAM${F0()?.contextLost?" (mat WebGL)":""}`}  ${oa.r?.caps?.renderer??""}`,20,ct.vh*2-12)}}window.game={w:At,V:ct,lit:oa,begin:P0,step:(e,t={})=>{for(let a=0;a<e;a++)Rs(At,t)}};document.fonts.load("20px Dela","L\u01B0\u1EDBt \u0111\u1EC3 l\u1EA1i b\xF3ng").finally(()=>requestAnimationFrame(fd));"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").catch(()=>{});
