// Phiếu kết quả khóa học: đọc tiến độ, phiếu thực hành đã lưu trên trình duyệt, lập hồ sơ PDF và soạn email gửi trung tâm.
const $=i=>document.getElementById(i),DC='contact@grasp.edu.vn';
let L;const doc=()=>L=JSON.parse(localStorage.getItem('grasp-hoc')||'{}'),luu=()=>localStorage.setItem('grasp-hoc',JSON.stringify(L));doc();
{const e=document.documentElement.style;['--blue','--ink','--sun','--soft','--pop'].forEach((k,i)=>e.setProperty(k,MAU[12][i]))}
const PHAN=[['Vấn đề',[2,3,4]],['Thử nghiệm',[5,6]],['Mô hình',[7,8,9]],['Dòng tiền',[10]],['Bài trình bày',[12]]],CAN=[2,3,4,5,6,7,8,9,10],BUOI=TEN.map((_,i)=>i+1);
const es=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),xong=n=>!!L[`l${n}kt`],diem=n=>L['d'+n]?`${L['d'+n]}/5 câu`:'Đạt',o=(n,i)=>(L['p'+n]?.[i]||'').trim(),da=n=>PH[n].filter((_,i)=>o(n,i)).length;
function thieu(){const r=[],hv=L.hv||{},b=BUOI.filter(n=>!xong(n)),p=CAN.filter(n=>!da(n));if(b.length)r.push(`Chưa hoàn thành buổi ${b.join(', ')}`);if(p.length)r.push(`Phiếu buổi ${p.join(', ')} chưa có nội dung`);if(!(hv.ten||'').trim())r.push('Chưa ghi họ và tên');if(!/^\S+@\S+\.\S+$/.test((hv.email||'').trim()))r.push('Chưa ghi đúng email nhận chứng chỉ');return r}
function kiem(){const t=thieu();$('thieu').innerHTML=t.length?`<b>Còn thiếu</b><ul>${t.map(x=>`<li>${x}</li>`).join('')}</ul>`:'';for(const b of['bIn','bThu','bChep'])$(b).disabled=!!t.length}
function ve(){const n=BUOI.filter(xong).length;$('tong').textContent=`Đã hoàn thành ${n}/12 buổi.`;
 $('ds12').innerHTML=TEN.map((t,i)=>`<li><i>${i+1}</i><span>${t}</span>${xong(i+1)?`<em>${diem(i+1)}</em>`:`<a href="bai.html?b=${i+1}">Vào học</a>`}</li>`).join('');
 const mo=new Set([...document.querySelectorAll('#hs details[open]')].map(x=>x.dataset.n));
 $('hs').innerHTML=PHAN.map(([t,b])=>`<h3>${t}</h3>`+b.map(n=>`<details data-n="${n}"${mo.has(n+'')?' open':''}><summary><b>Buổi ${n}. ${TEN[n-1]}</b><span></span></summary><div class="phieu">${PH[n].map((x,i)=>`<label>${x[0]}<small>${x[1]}</small><textarea rows="${x[2]}" data-n="${n}" data-i="${i}">${es(L['p'+n]?.[i])}</textarea></label>`).join('')}</div></details>`).join('')).join('');dem();
 for(const e of $('hv').elements)e.value=L.hv?.[e.name]||'';kiem()}
function dem(){for(const d of document.querySelectorAll('#hs details')){const n=+d.dataset.n,k=da(n),s=d.querySelector('summary span');s.textContent=k?`${k}/${PH[n].length} ô`:'Chưa có';s.className=k?'':'chua'}}
const thu=()=>{const v=L.hv,d=[`Họ và tên: ${v.ten.trim()}`,`Email nhận chứng chỉ: ${v.email.trim()}`];if(v.truong?.trim())d.push(`Trường, nơi làm việc: ${v.truong.trim()}`);if(v.video?.trim())d.push(`Video ba phút: ${v.video.trim()}`);
 return{s:`Nhận chứng chỉ khóa khởi nghiệp cơ bản: ${v.ten.trim()}`,b:['Kính gửi Trung tâm,','','Tôi đã học xong khóa khởi nghiệp cơ bản và gửi hồ sơ để nhận chứng chỉ.','',...d,'','Kết quả bài kiểm tra:',...BUOI.map(n=>`Buổi ${n}: ${diem(n)}`),'','Hồ sơ dự án: tệp PDF đính kèm.','','Trân trọng,',v.ten.trim()].join('\n')}};
function lapIn(){const v=L.hv||{},dong=(a,b)=>`<tr><th>${a}</th><td>${es(b)}</td></tr>`;
 $('in').innerHTML=`<h1>Hồ sơ khóa khởi nghiệp cơ bản</h1><p>Trung tâm công nghiệp văn hoá và Giáo dục sáng tạo GRASP</p><h2>Người học</h2><table>${dong('Họ và tên',v.ten)}${dong('Email',v.email)}${v.truong?dong('Trường, nơi làm việc',v.truong):''}${v.video?dong('Video ba phút',v.video):''}${dong('Ngày lập hồ sơ',new Date().toLocaleDateString('vi-VN'))}</table><h2>Kết quả 12 buổi</h2><table class="kqb"><tr><th>Buổi</th><th>Tên buổi</th><th>Bài kiểm tra</th></tr>${TEN.map((t,i)=>`<tr><td>${i+1}</td><td>${t}</td><td>${xong(i+1)?diem(i+1):'Chưa xong'}</td></tr>`).join('')}</table>`+PHAN.map(([t,b])=>`<h2>${t}</h2>`+b.filter(da).map(n=>`<h3>Phiếu buổi ${n}. ${TEN[n-1]}</h3><table>${PH[n].map((x,i)=>o(n,i)?dong(x[0],o(n,i)):'').join('')}</table>`).join('')).join('')}
const bao=s=>{$('tbKq').textContent=s};
ve();$('hs').oninput=e=>{const{n,i}=e.target.dataset;if(n){(L['p'+n]??={})[i]=e.target.value;luu();dem();kiem()}};
$('hv').oninput=e=>{(L.hv??={})[e.target.name]=e.target.value;luu();kiem()};$('hv').onsubmit=e=>e.preventDefault();
addEventListener('beforeprint',lapIn);const ten0=document.title;addEventListener('afterprint',()=>document.title=ten0);
$('bIn').onclick=()=>{document.title=`Ho so khoi nghiep - ${L.hv.ten.trim()}`;lapIn();print()};
$('bThu').onclick=()=>{const t=thu();location.href=`mailto:${DC}?subject=${encodeURIComponent(t.s)}&body=${encodeURIComponent(t.b.replace(/\n/g,'\r\n'))}`;bao('Nếu ứng dụng thư không mở, bấm Chép nội dung rồi dán vào thư mới.')};
$('bChep').onclick=async()=>{const t=thu();try{await navigator.clipboard.writeText(`${t.s}\n\n${t.b}`);bao('Đã chép. Dòng đầu là tiêu đề thư.')}catch{bao('Trình duyệt chưa cho chép. Bạn bấm Soạn email.')}};
addEventListener('storage',e=>{if(e.key=='grasp-hoc'){doc();ve()}});addEventListener('pageshow',e=>{if(e.persisted){doc();ve()}});window.SANSANG=1;
