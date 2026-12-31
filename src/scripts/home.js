// The home page picture: one set of points in raw WebGL 2 that rebuilds into a new shape for each section as you scroll,
// plus the controls beside it. Without WebGL or with reduced motion the text and controls still work.
// src/data/hospital-prices.json rows: map x, map y, then listed cash prices for a lower-back MRI, CT scan and colonoscopy.
import prices from '../data/hospital-prices.json';
const $=i=>document.getElementById(i),TAU=Math.PI*2,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const RE=[...$('roles').children];let ron=-1;
if(!calm)document.querySelectorAll('[data-to]').forEach(b=>{const n=+b.dataset.to,t0=performance.now(),f=t=>{const k=clamp((t-t0)/1300,0,1);b.textContent=b.dataset.a+Math.round(n*(1-(1-k)**3))+b.dataset.z;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)});
$('quick').onclick=()=>$('dlg').showModal();$('close').onclick=()=>$('dlg').close();
// ---- state shared by the page controls and the picture
const PB=[[0,1],[.43,1],[0,.43],[.14,.43],[0,.14]],PT0=PB.map(x=>[...x]);const S={sel:4,selA:4,inj:-99,filter:1,filterT:1,trace:-99,bud:.1,mu:.08,sg:.18,muT:.08,sgT:.18};
let now=0;
// real test-set curve: share of late orders caught at each review budget, 1% to 50%
const M=[.0559,.097,.1416,.1838,.2203,.2523,.2831,.3071,.3402,.3607,.3801,.4053,.4201,.4349,.4566,.476,.4977,.5068,.524,.54,.5548,.5662,.5799,.5925,.6039,.6153,.6313,.6416,.6518,.6655,.6804,.6895,.7021,.7123,.726,.7363,.7489,.7603,.766,.7751,.7785,.7865,.7957,.8002,.8037,.8116,.8162,.8265,.8333,.8436],
RN=[.0126,.0263,.032,.04,.0491,.0582,.0719,.0822,.0902,.1016,.113,.121,.1301,.1404,.1541,.1598,.1735,.1781,.1872,.1963,.2066,.2169,.2272,.2374,.2477,.2568,.2671,.274,.2854,.2957,.3025,.3094,.3219,.3311,.339,.3516,.363,.3721,.3767,.387,.3984,.4075,.4189,.4304,.4418,.4532,.4623,.4715,.4783,.4863],
LATE=new Set([0,3,10,14,22,26,34,39,45,49,51,52,63,66,67,72,76,87,88,140,144,145,154,172,182,198,231,233,255,258,307,308,318,342,357,379,381,390,413,430,448,462,486,493,509,517,559,571,577,591,611,654,757,793,816,850,885,973,1006,1045,1055,1057,1165,1225,1365]);
const erf=x=>{const t=1/(1+.3275911*Math.abs(x)),y=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);return x<0?-y:y};
const Q=z=>100*Math.exp((S.muT-S.sgT**2/2)*3+z*S.sgT*Math.sqrt(3));
function fin(){S.muT=$('mu').value/100;S.sgT=$('sg').value/100;$('mo').textContent=$('mu').value+'%';$('so').textContent=$('sg').value+'%';
 $('q1').textContent=Q(-1.2816).toFixed(0);$('q2').textContent=Q(0).toFixed(0);$('q3').textContent=Q(1.2816).toFixed(0);
 $('q4').textContent=Math.round(50*(1+erf((S.muT-S.sgT**2/2)*3/(S.sgT*Math.sqrt(3))/Math.SQRT2)))+'%'}
function ord(){const b=+$('bud').value;S.bud=b/100;$('bo').textContent=b+'%';$('rc').textContent=Math.round(M[b-1]*100)+'%';$('rr').textContent=Math.round(RN[b-1]*100)+'%';$('rv').textContent=(b/100*21333/(M[b-1]*876)).toFixed(1)}
function pl(){const a=+$('rv1').value,b=+$('cs').value,R=100*(1+a/100),C=57*(1+a/100)*(1+b/100),O=29*(1+b/100),G=R-C,E=G-O,sg=x=>(x<0?'\u2212':'+')+Math.abs(x);
 $('ro').textContent=sg(a)+'%';$('co').textContent=sg(b)+'%';$('eb').textContent=(E<0?'\u2212':'')+Math.abs(E).toFixed(1);$('mg').textContent=(E<0?'\u2212':'')+Math.abs(E/R*100).toFixed(0)+'%';const d=Math.round((E/14-1)*100);$('ch').textContent=sg(d)+'%';$('eb').className=$('ch').className=E>=14?'mint':'rose';if(!d)$('ch').className='';
 [[0,R],[G,R],[0,G],[E,G],[0,E]].forEach((x,i)=>{PT0[i][0]=x[0]/100;PT0[i][1]=x[1]/100})}
$('rv1').oninput=$('cs').oninput=pl;pl();$('mu').oninput=$('sg').oninput=fin;$('bud').oninput=ord;fin();ord();
S.fin=0;const PN=[...document.querySelectorAll('.pane')],FB=[...document.querySelectorAll('[data-fin]')];function tab(k){S.fin=k;PN.forEach((x,i)=>x.toggleAttribute('data-off',i!==k));FB.forEach((b,i)=>b.setAttribute('aria-pressed',i===k))}FB.forEach((b,i)=>b.onclick=()=>tab(i));tab(0);
const PS=[[449, 3830, 606], [513, 5349, 600], [866, 3671, 257]],PM=[1,0,0],PMT=[1,0,0];function prc(k){PMT.fill(0);PMT[k]=1;$('pa').textContent='$'+PS[k][0].toLocaleString('en-CA');$('pb').textContent='$'+PS[k][1].toLocaleString('en-CA');$('pc').textContent=PS[k][2];document.querySelectorAll('[data-pr]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pr===k))}document.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>prc(+b.dataset.pr));prc(0);
$('trace').onclick=()=>{S.trace=now};
$('filter').onclick=()=>{S.filterT=S.filterT?0:1;const on=!!S.filterT;$('filter').setAttribute('aria-pressed',on);$('filter').textContent='Bot filter: '+(on?'on':'off');$('pn').textContent=on?'1,521':'1,824';$('pn').className=on?'mint':'rose';$('pl').textContent=on?'real brand mentions':'mentions, bots included'};
// ---- the picture: one set of points, five shapes
const N=innerWidth>900?44000:28000,cv=$('gl'),g=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
const BR=[['Amazon',697,.3],['OpenAI',183,.04],['Netflix',156,.04],['Microsoft',127,.04],['Spotify',94,.04],['Uber',59,.04],['Tesla',56,.04],['Delta',50,.04]];
if(g){
const VS=`#version 300 es
precision highp float;
layout(location=0) in vec4 r;   // random numbers
layout(location=1) in vec4 f;   // forecast: time, walk, depth, highlight
layout(location=2) in vec4 o;   // orders: rank, late, height share, used
layout(location=3) in vec4 b;   // origin: x,y,z,kind   (0 cause 1 release 2 fix 3 missing 4 link)
layout(location=5) in vec4 hp;   // hospitals: x, z, outline?, height share
layout(location=6) in vec3 hv;   // price of each procedure
uniform vec3 pm;
layout(location=4) in vec2 l;   // stream: lane y, id
uniform float T,P,inj,flt,tr,bud,mu,sg,asp,dpr,H;uniform vec2 M,off,rot;uniform float sc;uniform vec3 clk;uniform vec2 pb[5];uniform float sel,lim,low,dim;   // lim: melt away on the left, low: melt away below a line, dim: step back behind text
out vec4 c;
const vec3 INK=vec3(.90,.92,.94),DIM=vec3(.40,.44,.50),MINT=vec3(.49,.88,.76),ROSE=vec3(1.,.50,.50),SUN=vec3(.94,.79,.53);
float h(float n){return fract(sin(n*127.1)*43758.5453);}
vec2 node(float k,float s){float n=k<.5?7.:k<1.5?9.:k<2.5?7.:3.;float i=floor(h(s*91.7+k*13.3)*n);return vec2(((i+.5)/n-.5)*(k>2.5?.9:1.35),sin(i*2.4+k*1.7)*.34);}
const vec4 BP[8]=vec4[8](vec4(-.50,.02,0.,.40),vec4(.15,.33,.05,.205),vec4(.10,-.29,.08,.19),vec4(.55,-.02,-.04,.17),vec4(.57,.47,-.02,.147),vec4(.50,-.50,.02,.117),vec4(.92,.24,.05,.113),vec4(.90,-.26,0.,.107));
void base(int i,out vec3 p,out vec3 col,out float a,out float z){
 z=1.;a=.8;
 if(i==5){                                       // two strands of one career
  if(r.w<.34){float k=floor(r.x*6.),on=1.-smoothstep(0.,.6,abs(k-sel)),R=.062+.05*on,u=r.z*6.283,w=r.y*2.-1.;float nx=-.98+k*.37;
   p=vec3(nx,-.42+(nx+1.)*.42,0.)+R*vec3(sqrt(1.-w*w)*cos(u),w,sqrt(1.-w*w)*sin(u));col=mix(k>4.5?MINT:SUN,vec3(1.),on*.35);a=mix(.75,1.,on);z=1.+.25*on;return;}
  float u=fract(r.x+T*.022*(.8+.4*r.y)),x=-1.12+2.3*u;bool tech=r.z<.48;float near=smoothstep(.15,.75,x),am=mix(.13,.2,near)*(.75+.5*fract(r.w*53.)),th=x*8.5-T*.35+(tech?3.1416:0.);
  p=vec3(x,-.42+(x+1.)*.42+am*sin(th),am*cos(th));p+=.035*vec3(0.,sin(r.y*50.),cos(r.w*70.));
  if(tech){p.y-=(1.-smoothstep(.0,.6,x))*.55;col=MINT;a=.7*smoothstep(.05,.45,x);}else{col=SUN;a=.62;}
  a*=smoothstep(0.,.05,u)*(1.-smoothstep(.95,1.,u));
 }else if(i==1){                                       // a bug's history
  p=b.xyz;float q=clamp((T-tr)*.42,0.,1.3)*2.3-1.2,on=smoothstep(-.03,.03,q-b.x),k=b.w;
  col=k<.5?SUN:k<1.5?INK:k<2.5?MINT:k<3.5?ROSE:DIM;float edge=exp(-pow((q-b.x)*9.,2.));
  a=k>3.5?mix(.18,.6,on):mix(.16,.9,on);p*=1.+.05*edge;col=mix(mix(DIM,col,on),vec3(1.),edge*.6);z=k>3.5?.8:1.;
  if(k>3.5){p+=.008*sin(T*1.5+r.xyz*40.);}
 }else if(i==2){                                       // one globe per brand, sized by real mentions; bots are the red cap
  int k=int(l.y+.5);vec4 g=BP[k];float bot=k==0?.30:.01,R=g.w*mix(1./sqrt(1.-bot),1.,flt),u=r.z*6.283;
  if(r.w<.13){                                         // the pulse: thin rings that widen and fade
   float n=floor(r.x*2.),t=fract(T*.11+n*.5+float(k)*.17);p=g.xyz+vec3(cos(u),sin(u),0.)*g.w*(1.05+.42*t);col=MINT;a=.55*(1.-t)*smoothstep(0.,.12,t);z=.72;
  }else{                                               // the globe, drawn in even rows
   float M=floor(11.+76.*g.w),w=(floor(r.y*M)+.5)/M*2.-1.,q=sqrt(1.-w*w),c=max(6.,floor(q*M*2.6)),v=(floor(r.x*c)+.5)/c*6.283+T*(.10+.05*h(float(k)))+w*.0;
   vec3 e=vec3(q*cos(v),w,q*sin(v));e.xy=mat2(.94,.34,-.34,.94)*e.xy;p=g.xyz+R*e;
   float lit=clamp(.42+.62*dot(e,vec3(-.42,.55,.72)),0.,1.);col=mix(vec3(.10,.30,.27),mix(MINT,vec3(.93,1.,.97),.5*lit*lit),lit);
   float cap=step(1.-2.*bot,w)*(1.-flt);col=mix(col,mix(vec3(.42,.12,.14),ROSE,lit)*1.1,cap);a=mix(.10,.95,smoothstep(-.25,.35,e.z));z=.92+.2*lit;}
 }else if(i==3){                                       // hospitals on a map
  if(hp.z>.5){p=vec3(hp.x,-.3,hp.y);col=DIM;a=.62;z=.8;}
  else{float v=dot(hv,pm),t=hp.w>.72?1.:hp.w/.72,q=clamp(v,0.,1.);p=vec3(hp.x+(r.x-.5)*.011,-.3+t*q*.8,hp.y+(r.y-.5)*.011);
   col=q<.3?mix(MINT,SUN,q/.3):mix(SUN,ROSE,clamp((q-.3)/.35,0.,1.));a=q<.004?0.:(t>.99?1.:.55);z=t>.99?1.35:.85;}
 }else if(i==4){                                       // ranked orders
  float k=o.x*1600.,w=mod(k,40.),d=floor(k/40.);bool pick=o.x<bud;
  float hh=.05+.62*pow(1.-o.x,2.6);p=vec3((w/39.-.5)*1.7,-.42+hh*o.z+(pick?.09:0.),(.5-d/39.)*1.7);
  col=pick?MINT:DIM;a=(pick?.75:.42);z=.9;
  if(o.y>.5){col=pick?vec3(1.):ROSE;a=1.;z=1.7;p.y=-.42+(hh+.12)*o.z+(pick?.09:0.);}
  if(o.w<.5)a=0.;
 }else if(i==6){                                       // profit and loss bridge
  int k=int(floor(r.x*5.));vec2 q=pb[k];float v=mix(q.x,q.y,r.y),s=fract(r.x*5.),e=r.z;vec2 xz=s<.25?vec2(e,0.):s<.5?vec2(e,1.):s<.75?vec2(0.,e):vec2(1.,e);
  if(r.w>.86){v=r.w>.93?q.x:q.y;xz=vec2(s,e);}
  p=vec3(-.98+float(k)*.42+xz.x*.28,v*1.12-.58,(xz.y-.5)*.34);col=k==0?INK:k==2?SUN:k==4?(q.y>=0.?MINT:ROSE):ROSE;a=.62;z=.95;
 }else{                                                // possible futures
  float t=f.x,v=exp((mu-sg*sg*.5)*3.*t+sg*1.732*f.y);p=vec3(-1.+2.*t,clamp((v-1.)*.62-.28,-.95,1.25),f.z);
  bool hi=f.w>.5;col=hi?INK:mix(ROSE,MINT,smoothstep(.97,1.03,v));a=hi?1.:.42;z=hi?1.7:.85;
 }}
uniform vec3 mp,mq;uniform vec4 mr;   // the opening picture: place and size; which two it is between; their tilts
void one(int s,vec2 t,out vec3 p,out vec3 col,out float a,out float z){
 base(s,p,col,a,z);a*=1.-smoothstep(.62,.80,abs(p.y));a*=1.-smoothstep(1.04,1.16,abs(p.x));
 if(s==4)p=p*.80+vec3(0.,.16,0.);if(s==3)p.y+=.08;
 float cy=cos(t.x),sy=sin(t.x),cx=cos(t.y),sx=sin(t.y);p=vec3(cy*p.x+sy*p.z,p.y,-sy*p.x+cy*p.z);p=vec3(p.x,cx*p.y-sx*p.z,sx*p.y+cx*p.z);}
void shape(int i,out vec3 p,out vec3 col,out float a,out float z){
 if(i!=0&&i!=8){base(i,p,col,a,z);return;}
 one(int(mq.x+.5),mr.xy,p,col,a,z);
 if(mq.z>.001){vec3 q,cb;float d,y;one(int(mq.y+.5),mr.zw,q,cb,d,y);float m=smoothstep(r.z*.45,.55+r.z*.45,mq.z);
  p=mix(p,q,m)+sin(m*3.1416)*.20*vec3(sin(r.x*40.+m*3.),cos(r.y*40.+m*2.),sin(r.w*40.));col=mix(col,cb,m);a=mix(a,d,m);z=mix(z,y,m);}
 float pw=3.4/(3.4-p.z);p=vec3(p.xy*pw*mp.z+mp.xy,0.);z*=.80;
}
void main(){
 int i=int(floor(P)),j=min(i+1,8);vec3 p,q,ca,cb;float a,d,z,y;shape(i,p,ca,a,z);float m=0.;
 if(fract(P)>.001){shape(j,q,cb,d,y);m=smoothstep(r.z*.4,.6+r.z*.4,fract(P));
  float s=sin(m*3.1416);p=mix(p,q,m)+s*.38*vec3(sin(r.x*40.+m*4.),cos(r.y*40.+m*3.),sin(r.w*40.));ca=mix(ca,cb,m);a=mix(a,d,m);z=mix(z,y,m);}
 float cy=cos(rot.x),sy=sin(rot.x),cx=cos(rot.y),sx=sin(rot.y);
 p=vec3(cy*p.x+sy*p.z,p.y,-sy*p.x+cy*p.z);p=vec3(p.x,cx*p.y-sx*p.z,sx*p.y+cx*p.z);
 float w=3.4/(3.4-p.z);vec2 s=vec2(p.x*sc*w/asp,p.y*sc*w)+off;
 vec2 e=(s-M)*vec2(asp,1.);float g=length(e),k=exp(-g*g*26.)*smoothstep(.4,1.,P);s+=normalize(e+1e-5)/vec2(asp,1.)*k*.06;
 vec2 e2=(s-clk.xy)*vec2(asp,1.);float g2=length(e2),wv=exp(-pow((g2-clk.z*1.5)*9.,2.))*exp(-clk.z*2.2);s+=normalize(e2+1e-5)/vec2(asp,1.)*wv*.13;
 gl_Position=vec4(s,0.,1.);gl_PointSize=max(1.,H*.0031*sqrt(sc/.7)*w*z*(1.+k*.9+wv));
 c=vec4(mix(ca,vec3(1.),k*.35+wv*.4),mix(1.,.05+.95*smoothstep(-.44,-.06,s.x+(h(r.z*63.)-.5)*.30),lim)*mix(1.,smoothstep(low-.30,low+.12,s.y+(h(r.z*63.)-.5)*.22),step(-1.5,low))*dim*min(1.,a*1.25)*mix(.65,1.15,smoothstep(.75,1.35,w)));
}`,FS=`#version 300 es
precision mediump float;in vec4 c;out vec4 x;void main(){float d=length(gl_PointCoord-.5);float a=c.a*(1.-smoothstep(.28,.5,d));if(a<.01)discard;x=vec4(c.rgb*a,a);}`;
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x};
const pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,VS));g.attachShader(pr,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(pr);g.useProgram(pr);
const U=n=>g.getUniformLocation(pr,n),u={};for(const n of['T','P','inj','flt','tr','bud','mu','sg','asp','dpr','H','M','off','rot','sc','clk'])u[n]=U(n);u.pb=U('pb[0]');u.sel=U('sel');u.lim=U('lim');u.pm=U('pm');for(const n of['low','dim'])u[n]=U(n);u.mp=U('mp');u.mq=U('mq');u.mr=U('mr');
let sd=7;const rnd=()=>{sd=sd*16807%2147483647;return sd/2147483647},gau=()=>Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(TAU*rnd());
const R=new Float32Array(N*4),F=new Float32Array(N*4),O=new Float32Array(N*4),B=new Float32Array(N*4),L=new Float32Array(N*2);
for(let i=0;i<N*4;i++)R[i]=rnd();
// forecast walks; the last points draw the 10th, 50th and 90th percentile lines
const PT=N>30000?300:200,ST=121;const SH=Math.floor(N/1600);let n=0;for(let k=0;k<PT;k++){let w=0;const z=(rnd()-.5)*1.3;for(let s=0;s<ST;s++){const v=w+gau()/Math.sqrt(ST),j=rnd();F.set([(s+j)/ST,w+(v-w)*j,z,0],n++*4);w=v}}
for(;n<N;n++){const t=rnd(),z=[-1.2816,0,1.2816][n%3];F.set([t,z*Math.sqrt(t),0,1],n*4)}
for(let i=0;i<N;i++){const k=i%1600,s=Math.floor(i/1600),used=s<SH;O.set([k/1600,LATE.has(k)?1:0,s/(SH-1),used?1:0],i*4)}
// bug history: cause, 22 releases on a helix, the fix, and one branch still missing it
const rel=[...Array(22)].map((_,i)=>{const t=i/21;return[-.62+t*1.02,Math.sin(t*TAU*1.6)*.3,Math.cos(t*TAU*1.6)*.3]}),CA=[-1,0,0],FX=[.78,.36,0],MS=[.86,-.42,.1];
const ball=(c,s)=>{const a=rnd()*TAU,z=rnd()*2-1,q=Math.sqrt(1-z*z);return[c[0]+s*q*Math.cos(a),c[1]+s*q*Math.sin(a),c[2]+s*z]};
const links=[[CA,rel[0]],...rel.slice(1).map((x,i)=>[rel[i],x]),[rel[21],FX],[rel[21],MS]];
for(let i=0;i<N;i++){const x=rnd();let p,k;if(x<.09){p=ball(CA,.1);k=0}else if(x<.6){p=ball(rel[Math.floor(rnd()*22)],.05);k=1}else if(x<.7){p=ball(FX,.1);k=2}else if(x<.8){p=ball(MS,.1);k=3}else{const[a,b]=links[Math.floor(rnd()*links.length)],t=rnd();p=a.map((v,j)=>v+(b[j]-v)*t);k=4}B.set([...p,k],i*4)}
const BW=BR.map(x=>x[1]+45),tot=BW.reduce((a,x)=>a+x,0),lane=i=>.62-i*.177;for(let i=0;i<N;i++){let x=rnd()*tot,k=0;while(x>BW[k]&&k<7)x-=BW[k++];L.set([lane(k),k],i*2)}
// Price Check: real hospitals and their listed cash prices (lower-back MRI, CT scan, colonoscopy)
const HO=prices.hospitals,US=prices.outline;
const HP=new Float32Array(N*4),HV=new Float32Array(N*3),sg0=[];let tl=0;for(const x of US)for(let i=0;i+3<x.length;i+=2){tl+=Math.hypot(x[i+2]-x[i],x[i+3]-x[i+1]);sg0.push([tl,x[i],x[i+1],x[i+2],x[i+3]])}
for(let i=0;i<N;i++){if(rnd()<.3){const d=rnd()*tl;let a=0,z=sg0.length-1;while(a<z){const m=a+z>>1;sg0[m][0]<d?a=m+1:z=m}const k=sg0[a],t=rnd();HP.set([(k[1]+(k[3]-k[1])*t)/100,(k[2]+(k[4]-k[2])*t)/100,1,0],i*4)}else{const h=HO[i%HO.length];HP.set([h[0]/100,h[1]/100,0,rnd()],i*4);HV.set([0,1,2].map(k=>Math.min(1,h[2+k]/PS[k][1]/1.9)),i*3)}}
[R,F,O,B,L,HP,HV].forEach((d,i)=>{g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);g.enableVertexAttribArray(i);g.vertexAttribPointer(i,i===4?2:i===6?3:4,g.FLOAT,false,0,0)});
g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.clearColor(.0235,.0275,.0314,1);
// labels that sit on the picture
const LB=[[5,'KPMG',[-.98,-.62,0]],[5,'Assembly',[-.63,.09,0]],[5,'Informa PLC',[.13,.33,0]],[5,'McGill',[.8,.78,0]],[5,'Finance',[-.95,-.12,0]],[5,'Technology',[.3,-.42,0]],[1,'Cause, 2019',[-1,.2,0]],[1,'22 releases',[-.1,.5,0]],[1,'Fix, 2026',[.78,.54,0]],[1,'Branch 3.8, still exposed',[.72,-.62,0]],...BR.map((b,i)=>[2,b[0],[[-.50,-.55],[.15,.05],[.10,-.56],[.55,-.27],[.57,.25],[.50,-.70],[.92,.05],[.90,-.45]][i].concat(0)]),[3,'California',[-.93,-.36,.12]],[3,'Texas',[-.06,-.36,.5]],[3,'New York',[.86,-.36,-.2]],[4,'Highest risk',[0,-.56,.95]],[4,'Lowest risk',[0,.42,-1]],...['Sales','Cost of sales','Gross profit','Running costs','Profit'].map((x,i)=>[6,x,[-.84+i*.42,0,0]]),[7,'Today',[-1,-.12,0]],[7,'good',[1.03,0,0]],[7,'middle',[1.03,0,0]],[7,'bad',[1.03,0,0]]];
$('labels').innerHTML=LB.map(x=>`<span>${x[1]}</span>`).join('');const LE=[...$('labels').children];LB.forEach((x,k)=>{const c={California:'place',Texas:'place','New York':'place'}[x[1]];if(c)LE[k].className=c});const NIL=0,qi=LB.length-3,bi=LB.length-9;
const UP=[0,0,.03,.03,.12,.1,.1,.08,0],BIG=[1,.96,.89,.97,.88,.93,.90,.93,1],WIDE=[1,1,1.05,1.07,.96,.98,.97,.90,1],ROT=[[0,0],[.18,.12],[.10,.05],[-.1,.82],[.62,.42],[.16,.06],[.34,.16],[.3,.12],[0,0]],secs=['top','origin','pulse','price','orders','career','pnl','pnl','about'].map($);
let W=0,HH=0,mx=9,my=9,tx=0,ty=0,rx=0,ry=0,ck=[9,9,-99],last=0,was=-1;const D=()=>Math.min(devicePixelRatio||1,2);
const size=()=>{W=innerWidth;HH=innerHeight;cv.width=W*D();cv.height=HH*D();g.viewport(0,0,cv.width,cv.height)};addEventListener('resize',size);size();
addEventListener('pointermove',e=>{mx=e.clientX/W*2-1;my=1-e.clientY/HH*2;tx=mx;ty=my});document.addEventListener('pointerleave',()=>{mx=my=9;tx=ty=0});
addEventListener('pointerdown',e=>{if(was<.25||e.target.closest('a,button,input,label,dialog,#about,#more'))return;ck=[e.clientX/W*2-1,1-e.clientY/HH*2,now];if(was<.5)S.inj=now});
let FT=0;const phase=()=>{const y=scrollY,a=W>900?.95:.66,b=W>900?.85:.60,at=i=>clamp((y-secs[i].offsetTop+HH*a)/(HH*b),0,1),e=FT*FT*(3-2*FT);if(at(8)>0)return 6+e+(2-e)*at(8);if(at(6)>0)return 5+(1+e)*at(6);for(let i=5;i>0;i--)if(at(i)>0)return i-1+at(i);return 0};
const SKILLS=$('skills'),MORE=$('more'),ABOUT=$('about'),k5=k=>k===0?1:k===5?.006:.006;
// the opening picture: one project at a time, in the order of SHOW; a dot under it picks one, the caption goes to it
const SHOW=[['price','Price Check','What 674 hospitals charge for the same care.',3,-.1,.80],['origin','Origin','An AI agent that traces a bug to every release it reached.',1,.16,.10],['pulse','Brand Pulse','359,699 live posts read in one evening, bots filtered out.',2,.10,.05],['orders','Late deliveries','36% of late orders caught by checking only 10%.',4,.55,.42],['pnl','Finance','A £30M business unit, with the books closed in 3 days.',6,.30,.14],['pnl','Forecasting','Budgets and forecasts made 15% more accurate.',7,.22,.08]],
 STAGE=$('stage'),CAP=$('cap'),DOTS=[...document.querySelectorAll('#dots button')],G={a:0,b:0,m:0,t:0,auto:!calm};
function show(k){if(k===G.b)return;if(G.m>.5||G.m===0)G.a=G.b;G.b=k;G.m=calm?1:.0001;G.t=0;caption()}
function caption(){const x=SHOW[G.b];CAP.href='#'+x[0];CAP.className=G.b>3?'g':'';CAP.innerHTML='<b>'+x[1]+'</b> '+x[2];CAP.animate&&!calm&&CAP.animate([{opacity:0},{opacity:1}],{duration:900,easing:'ease-out'});DOTS.forEach((d,i)=>d.setAttribute('aria-pressed',i===G.b))}
DOTS.forEach((d,i)=>d.onclick=()=>{G.auto=false;show(i)});caption();CAP.onclick=()=>{if(G.b>3)tab(G.b-4)};
function minis(P,want,wide,asp,dt){
 if(P<.4&&G.auto&&!STAGE.matches(':hover')&&(G.t+=dt)>5.5)show((G.b+1)%SHOW.length);
 if(G.m>0){G.m=Math.min(1,G.m+dt/2.2);if(G.m===1){G.a=G.b;G.m=0}}
 const b=STAGE.getBoundingClientRect(),h=Math.min(b.width*.40,b.height*.57),cx=b.left+b.width/2,cy=b.top+b.height/2,sw=calm?0:Math.sin(now*.35)*.12+(mx<2?(mx-(cx/W*2-1))*.22:0),A=SHOW[G.a],B=SHOW[G.b];
 g.uniform3f(u.mp,(cx/W*2-1)*asp,1-2*cy/HH,h/(HH/2));g.uniform3f(u.mq,A[3],B[3],G.m);g.uniform4f(u.mr,A[4]+sw,A[5],B[4]+sw,B[5]);STAGE.parentNode.style.opacity=clamp(1.15-P*2.4,0,1)}
const HEAD=document.querySelector('body>header'),H1=document.querySelector('h1');
const PAGE=()=>Math.min(W*.9,W<1700?1200:1360),COL=()=>PAGE()*.435,FIT=[1,0.9463,0.9687,1.036,0.8667,0.8815,1.007,0.8901,1],WX=[0,-0.051,0.004,-0.008,0.057,-0.009,-0.035,0.03,0],WY=[0,0.007,0,0.07,0.173,-0.043,0.036,0.019,0],NW=[1,2.076,2.006,1.901,2.264,2.223,1.946,2.214,1],NH=[1,0.9419,1.196,1.136,1.227,1.195,1.258,1.186,1],VX=[0,-0.1099,0.01123,-0.02064,0.1212,-0.0183,-0.0779,0.07743,0],VY=[0,0.01473,-0.005075,0.1386,0.3912,-0.0977,0.0743,-0.00911,0],UN=k=>Math.min(Math.min(W*.84,560)/NW[k],HH*.30/NH[k]);
function frame(ms){requestAnimationFrame(frame);const dt=Math.min(.05,(ms-last)/1000);last=ms;if(document.hidden)return;now+=dt;
 FT=calm?S.fin:clamp(FT+Math.sign(S.fin-FT)*Math.min(Math.abs(S.fin-FT),dt/1.1),0,1);const P=phase(),i=Math.min(Math.floor(P),8),q=P-i,wide=W>900,asp=W/HH,m=(a,b)=>a+(b-a)*q,A=ROT[i],Z=ROT[Math.min(i+1,8)];
 if((was<.5&&P>=.5)||(was>1.5&&P<=1.5))S.trace=now;was=P;
 const e=1-Math.exp(-dt*5);rx+=(tx-rx)*e;ry+=(ty-ry)*e;S.filter+=(S.filterT-S.filter)*e;S.mu+=(S.muT-S.mu)*e;S.sg+=(S.sgT-S.sg)*e;
 const sway=calm?0:Math.sin(now*.25)*.08,ro=[m(A[0],Z[0])*1+sway*Math.min(1,P*1.5)+rx*(P<1?.05+.11*P:.16),m(A[1],Z[1])-ry*(P<1?.03+.05*P:.08)],last8=i>=8,
  // size and place: the opening runs past both edges of the window; every other picture fills its side
  size1=k=>k===0||k===8?1:wide?Math.min(COL()*.98,HH*.72)/HH*FIT[k]:UN(k)*2/HH,
  px=k=>k===0||k===8?0:wide?(PAGE()-COL()-2*WX[k]*COL())/W:-2*VX[k]*UN(k)/W,py=k=>k===0||k===8?0:wide?(2*WY[k]*COL()-44)/HH:.52-76/HH+2*VY[k]*UN(k)/HH,
  n1=Math.min(i+1,8),sc=m(size1(i),size1(n1)),off=[m(px(i),px(n1)),m(py(i),py(n1))];
 if(P>4.3&&P<5.7){let bi=0,bd=1e9;RE.forEach((x,i)=>{const q=x.getBoundingClientRect(),d=Math.abs(q.top+q.height*.4-HH*(wide?.46:.62));if(d<bd){bd=d;bi=i}});if(bi!==ron){ron=bi;RE.forEach((x,i)=>x.toggleAttribute('data-on',i===bi));S.sel=+RE[bi].dataset.light}}
 const ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},topOf=el=>el.getBoundingClientRect().top/HH,first=k=>secs[k].querySelector('.tag,h2,h1');
 let want=1;if(!wide){want=k5(i)+(1-k5(i))*ss(.2,.52,topOf(first(i)));want=m(want,1)}
 {const c=Math.max(ss(.95,.45,topOf(MORE))*ss(.0,.5,MORE.getBoundingClientRect().bottom/HH),ss(1,.5,topOf(ABOUT)),ss(.85,.55,topOf(SKILLS))*ss(.08,.34,SKILLS.getBoundingClientRect().bottom/HH));want*=1-.94*c}
 g.uniform1f(u.dim,want);HEAD.classList.toggle('past',H1.getBoundingClientRect().bottom<40);g.uniform1f(u.low,wide?-2:m(i?-.02:-2,-.02));minis(P,want,wide,asp,dt);
 g.uniform1f(u.T,(calm?20:0)+now*(calm?.15:1));g.uniform1f(u.P,Math.min(P,8));S.selA+=(S.sel-S.selA)*e;g.uniform1f(u.sel,S.selA);PM.forEach((x,i)=>PM[i]+=(PMT[i]-x)*e);g.uniform3f(u.pm,...PM);g.uniform1f(u.lim,wide?clamp(P,0,1)*(1-clamp(P-7,0,1)):0);PB.forEach((x,i)=>{x[0]+=(PT0[i][0]-x[0])*e;x[1]+=(PT0[i][1]-x[1])*e});g.uniform2fv(u.pb,PB.flat());g.uniform1f(u.inj,(calm?20+S.inj*.15:S.inj));g.uniform1f(u.flt,S.filter);g.uniform1f(u.tr,calm?-99:S.trace);g.uniform1f(u.bud,S.bud);g.uniform1f(u.mu,S.mu);g.uniform1f(u.sg,S.sg);g.uniform1f(u.asp,asp);g.uniform1f(u.H,cv.height);g.uniform2f(u.M,mx,my);g.uniform2f(u.off,...off);g.uniform2f(u.rot,...ro);g.uniform1f(u.sc,sc);g.uniform3f(u.clk,ck[0],ck[1],now-ck[2]);
 g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.POINTS,0,N);
 [1.2816,0,-1.2816].forEach((z,k)=>{const v=Math.exp((S.mu-S.sg**2/2)*3+z*S.sg*1.732);LB[qi+k][2][1]=clamp((v-1)*.62-.28,-.95,1.25)});
 PB.forEach((x,i)=>{LB[bi+i][2][1]=Math.max(x[0],x[1])*1.12-.58+.1+(i===4?.07:0)+(W>900?0:(i%2)*.12)});
 const ho=Math.round(P),op=clamp(1-Math.abs(P-ho)*5,0,1)*(P>7.6?0:1);
 LB.forEach(([f,,v],k)=>{const el=LE[k];if(f!==ho||!op||(!wide&&f===4)){el.style.opacity=0;return}let[x,y,z]=v;const cy=Math.cos(ro[0]),sy=Math.sin(ro[0]),cx=Math.cos(ro[1]),sx=Math.sin(ro[1]);let X=cy*x+sy*z,Zz=-sy*x+cy*z;const Y=cx*y-sx*Zz;Zz=sx*y+cx*Zz;const w=3.4/(3.4-Zz),px=((X*sc*w/asp+off[0])+1)/2*W,py=(1-(Y*sc*w+off[1]))/2*HH,r=k>=qi;
  const lw=el.offsetWidth,L0=r?px+4:px-lw/2;el.style.opacity=op*want;el.style.transform=`translate(${clamp(L0,8,W-lw-8)}px,${py-8}px)`});
}requestAnimationFrame(frame)}
