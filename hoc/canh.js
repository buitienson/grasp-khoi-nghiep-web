// Cảnh giấy cắt nhiều lớp. Mọi số đo bằng cm: [món, x giữa, y từ sàn, z ra sau, rộng, cao (bỏ trống thì theo ảnh)]
const TL={quay:.421,tukinh:.562,tumat:2.138,bep:.75,ke:1.58,cuaso:.704,bandai:.4,banvuong:.89,gdo:1.34,gvang:1.34,gxanh:1.34,ghebang:.288,gao:1.05,thungrac:1.27,caycanh:1.21,treomuoi:.676,treochao:.753,noicom:.941,noicanh:.834,chao:1.34,bat:.97,dia:.71,ongdua:1.63,chai:.91,khaycom:.72,thot:.81,ro:.83,bangden:.787,den:1.535,dongho:1.03,quat:.983,tranh:.957,kegiavi:.709,maibat:.182,xedap:.657,cay:1.32,ghexoay:1.326,bangtrang:1.207,bangghim:.653,kesach:1.513,tuthap:.514,laptop:.68,sachbut:.57,cuaso2:.55};
const CB=(x,z,g,w=150)=>[[g[0],x-48,0,z+34,34],[g[1],x+44,0,z+38,34],['bandai',x,0,z,w,74],['ongdua',x-22,74,z-2,9],['chai',x+10,74,z-2,20],[g[2],x-62,0,z-30,34],[g[3],x+60,0,z-34,34]];
const PH={
 quan:{r:760,s:430,h:300,m:'quan',v:[
  ['cuaso',-262,112,428,150],['bangden',-112,176,428,92],['treomuoi',22,176,426,96],['treochao',140,166,426,104],['kegiavi',262,150,424,104],['dongho',352,214,428,36],['quat',345,120,424,44],
  ['tumat',-330,0,398,70],['gao',-258,0,392,48],['bep',40,0,396,124,86],['noicanh',12,84,388,40],['chao',74,84,388,30],['ke',188,0,398,108],['caycanh',338,0,392,70],
  ['quay',-6,0,290,300,96],['tukinh',-76,95,286,112],['noicom',34,95,286,42],['bat',74,95,284,24],['dia',104,95,284,28],['ro',134,95,280,30],
  ['den',-170,226,250,46],['den',10,226,250,46],['den',190,226,250,46],
  ...CB(-205,175,['gdo','gvang','gxanh','gdo']),...CB(215,190,['gvang','gxanh','gdo','gvang']),['thungrac',345,0,300,40],['tranh',-352,176,428,52],['caycanh',-352,0,230,66]]},
 phong:{r:760,s:430,h:300,m:'phong',v:[
  ['cuaso2',-215,104,428,210],['bangghim',18,122,428,150],['dongho',118,212,428,34],['kesach',214,0,398,126],['tuthap',-222,0,392,140],['sachbut',-250,72,386,44],['caycanh',-182,72,386,34],['caycanh',326,0,380,84],['bangtrang',-352,0,330,130],
  ['den',-110,222,240,48],['den',110,222,240,48],
  ['ghexoay',-86,0,232,58],['ghexoay',4,0,236,58],['ghexoay',94,0,232,58],['bandai',4,0,190,270,75],['laptop',-70,75,184,34],['sachbut',10,75,184,38],['laptop',88,75,184,34],['ghexoay',-176,0,190,58],['ghexoay',186,0,190,58]]}};
// góc máy: dời ngang x, tiến vào z; tr: món đặt trước mặt nhân vật
const GM={
 ban:{p:'quan',x:0,z:-10,tr:[['bandai',-250,0,-70,150,74],['ongdua',-222,74,-72,9],['gdo',262,0,-60,34]]},
 nhom:{p:'quan',x:150,z:30,tr:[['bandai',262,0,-74,150,74],['chai',232,74,-76,20],['gvang',-262,0,-60,34]]},
 goc:{p:'quan',x:-150,z:40,tr:[['caycanh',-262,0,-80,74]]},
 quay:{p:'quan',x:10,z:216,tr:[]},
 phong:{p:'phong',x:0,z:20,tr:[['ghexoay',-268,0,-66,58],['caycanh',270,0,-80,74]]},
 vao:{p:'quan',x:0,z:-150,ngoai:'Cơm trưa cô Hạnh'},'vao-binh':{p:'quan',x:0,z:-150,ngoai:'Cơm trưa chú Bình'}};
const MONCHU={bangden:'<div class="phan"><b>Cơm hôm nay</b><span>Thịt kho</span><span>Đậu sốt cà</span><span>Rau muống xào</span></div>'};
const mon=([n,x,y,z,w,h],gx,gz)=>{const zz=z-gz;return`<i class="mon${y>0?'':' san1'}" style="--x:${(x-gx).toFixed(1)};--y:${y};--z:${zz};--w:${w};--h:${h||+(w*TL[n]).toFixed(1)}"><img src="cg/${n}.webp" alt="">${MONCHU[n]||''}</i>`};
// ba bạn sinh viên nói chuyện với nhau thì ngồi quanh bàn
const NGOI=(c,A)=>A.length==3&&(c=='ban'||c=='phong')&&A.every(a=>['lan','huy','minh','ban'].includes(a));
const BANN={ban:[['bandai',0,0,42,168,72],['ongdua',-52,72,44,9],['bat',44,72,40,17],['chai',66,72,44,20]],phong:[['bandai',0,0,42,168,72],['sachbut',-54,72,46,32],['laptop',46,72,40,34]]};
function CANH(c,ng){const g=GM[c]||GM.ban,p=PH[g.p],D=p.s-g.z,V=p.v.filter(v=>v[3]-g.z>(g.ngoai?0:ng&&c=='phong'?230:24)).sort((a,b)=>b[3]-a[3]);
 const vo=`<b class="tuong" style="--w:${p.r};--h:${p.h};--x:${-g.x};--z:${D}"></b><b class="ben tr" style="--w:${D+260};--h:${p.h};--x:${-p.r/2-g.x};--z:${D}"></b><b class="ben ph" style="--w:${D+260};--h:${p.h};--x:${p.r/2-g.x};--z:${D}"></b><b class="nen2" style="--w:${p.r};--h:${D+260};--x:${-g.x};--z:${D}"></b><b class="tranN" style="--w:${p.r};--h:${D+260};--x:${-g.x};--z:${D};--t:${p.h}"></b>`;
 const nh=g.ngoai?`<b class="cot" style="--x:-262;--w:62;--h:330"></b><b class="cot" style="--x:262;--w:62;--h:330"></b><b class="xa" style="--w:640"></b><div class="bien">${g.ngoai}</div>${[['maibat',-113,172,-34,244],['maibat',113,172,-36,244],['caycanh',-222,0,-30,62],['xedap',206,0,-40,150],['gdo',-150,0,-20,34]].map(v=>mon(v,0,0)).join('')}`:'';
 const boc=(k,x)=>`<div class="cg ${k} m-${p.m}${ng?' gan':''}"><div class="tgi">${x}</div></div>`;
 return[boc('sau',vo+V.map(v=>mon(v,g.x,g.z)).join('')+nh)+'<div class="sang"></div>',g.tr?.length?boc('truoc',g.tr.map(v=>mon(v,0,0)).join('')):'',ng?BANN[c].map(v=>mon(v,0,0)).join(''):'']}
