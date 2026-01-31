/* VIỆT SỬ SỐ – Nâng cấp UI/UX */

const USER_KEY = "viet-suso-users-v1";
const AUTH_KEY = "viet-suso-auth-v1";
const MEM_KEY = "viet-suso-memories-v3";

/* --- UTILS --- */
function lsGet(k){ try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }
function lsSet(k,v){ localStorage.setItem(k, JSON.stringify(v)); }
async function sha256Hex(str) {
  const enc = new TextEncoder();
  const data = enc.encode(str);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash)).map(b=>b.toString(16).padStart(2,"0")).join("");
}

/* --- AUTH CORE --- */
async function loginUser(uInput, pass) {
  const users = lsGet(USER_KEY) || [];
  const hash = await sha256Hex(pass);
  const u = users.find(x => (x.username===uInput || x.email===uInput) && x.passHash===hash);
  if(!u) throw new Error("Thông tin đăng nhập không đúng.");
  lsSet(AUTH_KEY, { username: u.username });
  return u.username;
}
async function registerUser(username, email, pass) {
  const users = lsGet(USER_KEY) || [];
  if(users.some(u=>u.username===username)) throw new Error("Tên này đã có người dùng.");
  const hash = await sha256Hex(pass);
  users.push({username, email, passHash: hash});
  lsSet(USER_KEY, users);
}
function getCurrentUser(){ const a=lsGet(AUTH_KEY); return a?a.username:null; }
function logout(){ localStorage.removeItem(AUTH_KEY); window.location.reload(); }

/* --- DATA & RENDER --- */

const sampleData = [
  {
    id: 0,
    title: "Lớp Học Mùa Đông Năm 86",
    author: "Thầy giáo già",
    text: "Những ngày mưa phùn gió bấc năm ấy, lớp học của chúng tôi nằm nép mình bên gốc đa già, mái ngói rêu phong thỉnh thoảng lại dột vài giọt nước lạnh buốt xuống mặt bàn gỗ sờn. Thời ấy, giấy viết là loại giấy đen, nhám và dễ rách, mực tím pha loãng trong những chiếc lọ thủy tinh bé xíu. Mỗi lần ngòi bút tre chấm vào lọ là một lần nín thở, sợ mực nhòe ra trang vở quý giá. \n\nTôi nhớ như in hình ảnh thầy giáo với chiếc áo bông sờn vai, tay cầm thước kẻ gỗ, giọng thầy trầm ấm vang lên giữa tiếng mưa rơi tí tách: 'Các em gắng học, chữ nghĩa là cơm gạo sau này'. Cả lớp im phăng phắc, chỉ còn tiếng sột soạt của ngòi bút trên giấy. Bụng đứa nào cũng réo vì đói, vì bữa sáng chỉ là củ khoai lang luộc vội hay bát cơm độn sắn. \n\nNhưng lạ thay, ánh mắt của lũ trò nhỏ ngày ấy sáng lắm, sáng hơn cả những ngọn đèn dầu tù mù trong đêm học bài. Chúng tôi chia nhau từng mẩu phấn, chuyền tay nhau cuốn sách giáo khoa cũ nát đã mất bìa. Cái lạnh của mùa đông bao cấp dường như tan biến khi thầy kể về những vùng đất xa xôi, về những ước mơ vượt ra khỏi lũy tre làng. Giờ đây, khi nhìn lại những trang vở ố vàng màu thời gian, tôi mới thấm thía rằng đó là những năm tháng đẹp đẽ nhất, nơi sự thiếu thốn vật chất lại được lấp đầy bằng tình người và khát vọng tri thức cháy bỏng.",
    image: "anh1.jpg",
    comments: [
      "Nguyễn An: Đọc mà rưng rưng, nhớ thời đi học quá.",
      "Minh Hạnh: Hồi đó khổ mà vui, tình thầy trò thiêng liêng lắm."
    ]
  },
  {
    id: 1,
    title: "Mùi Khói Lam Chiều",
    author: "Người con xa xứ",
    text: "Mỗi lần thấy ai đốt đồng, mùi khói khen khét cay nồng xộc vào mũi lại kéo tôi trôi tuột về miền ký ức của những buổi chiều quê yên ả. Đó là khoảng thời gian sau mùa gặt, khi những cánh đồng trơ gốc rạ trải dài tít tắp đến tận chân trời. Lũ trẻ con chúng tôi chân đất đầu trần, hò nhau thả những cánh diều giấy dán bằng cơm nguội lên bầu trời lộng gió. \n\nTiếng sáo diều vi vu hòa lẫn với tiếng trâu bò gọi nhau về chuồng tạo nên một bản giao hưởng mộc mạc của làng quê. Nhưng ám ảnh nhất vẫn là hình ảnh mẹ tôi lúi húi trong gian bếp chật chội, nhen nhóm từng bó rơm khô để nấu bữa cơm chiều. Làn khói lam mỏng manh len lỏi qua mái tranh, bay lên hòa vào ráng chiều đỏ rực, vẽ nên một bức tranh thủy mặc buồn man mác. \n\nBữa cơm ngày ấy đạm bạc lắm, chỉ có bát canh cua đồng nấu với rau đay, vài quả cà pháo muối giòn tan và nồi cá kho mặn chát. Vậy mà sao ngon đến lạ lùng. Có lẽ vị ngon ấy được nêm nếm bởi mùi mồ hôi của cha, mùi khói bếp của mẹ và mùi của sự đoàn tụ. Giờ sống giữa phố thị đèn hoa rực rỡ, ăn bao món ngon vật lạ, tôi vẫn thèm được một lần cay mắt vì khói bếp nhà mình, thèm được nghe tiếng mẹ gọi: 'Về ăn cơm con ơi!' khi bóng tối bắt đầu buông xuống.",
    image: "anh2.jpg",
    comments: [
      "Hùng Cường: Viết hay quá, như thấy mình trong đó.",
      "Lan Chi: Nhớ món canh cua mẹ nấu..."
    ]
  }
];
function getMems(){ return lsGet(MEM_KEY) || sampleData; }

/* Render Library Cards */
function renderLibrary(){
  const list = getMems();
  const grid = document.getElementById("memory-list");
  grid.innerHTML = "";
  list.forEach(m => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <img src="${m.image||'anh1.jpg'}" loading="lazy">
      <div class="card-content">
        <h3>${escapeHtml(m.title)}</h3>
        <p>Người kể: ${escapeHtml(m.author)}</p>
      </div>
    `;
    div.onclick = () => openBook(m.id);
    grid.appendChild(div);
  });
}

/* --- 3D BOOK ENGINE (IMPROVED) --- */
const stack = document.getElementById("book-stack");

function buildBook(mem){
  stack.innerHTML = "";
  // Tách text thông minh hơn
  const words = mem.text.split(" ");
  const pagesContent = [];
  let chunk = "";
  
  // Logic chia trang đơn giản (khoảng 50 từ/trang để demo hiệu ứng lật nhiều)
  words.forEach(w => {
    if((chunk + w).length > 250) { pagesContent.push(chunk); chunk = w + " "; }
    else chunk += w + " ";
  });
  if(chunk) pagesContent.push(chunk);

  // Tạo mảng cấu trúc trang: [Cover, ...TextPages, BackCover]
  // Mỗi tờ giấy (Paper) có 2 mặt (Front/Back). 
  // Để tạo sách mở đôi: Mặt sau của tờ 1 là trang trái, Mặt trước của tờ 2 là trang phải.
  
  const totalPapers = Math.max(pagesContent.length + 2, 3); // Ít nhất 3 tờ để đẹp
  
  for(let i=0; i<totalPapers; i++){
    const paper = document.createElement("div");
    paper.className = "paper";
    paper.style.zIndex = totalPapers - i; // Tờ đầu tiên ở trên cùng
    
    // Mặt trước (Front)
    const front = document.createElement("div");
    front.className = "page-face page-front";
    
    // Mặt sau (Back)
    const back = document.createElement("div");
    back.className = "page-face page-back";

    // Nội dung
    if(i === 0) {
      // Bìa Sách
      front.innerHTML = `<div style="text-align:center; border:3px double var(--accent-gold); height:100%; padding:20px; display:flex; flex-direction:column; justify-content:center;">
        <h2 style="font-size:2rem; color:var(--accent-red)">${mem.title}</h2>
        <p style="margin-top:20px">Ký ức của: <strong>${mem.author}</strong></p>
        ${mem.image ? `<img src="${mem.image}" style="max-height:200px; object-fit:contain; border:none; box-shadow:none;">` : ''}
      </div>`;
      back.innerHTML = `<p class="muted" style="text-align:center; margin-top:50%">Mở đầu câu chuyện...</p>`;
    } else if (i <= pagesContent.length) {
      // Trang nội dung
      const txt = pagesContent[i-1] || "";
      // Tạo Drop Cap cho trang đầu tiên của nội dung
      const styledText = (i===1) ? `<span class="drop-cap">${txt.charAt(0)}</span>${txt.slice(1)}` : txt;
      
      front.innerHTML = `<h3>Trang ${i}</h3><p>${styledText}</p>`;
      // Mặt sau để trắng hoặc trang trí nhẹ
      back.innerHTML = `<div style="position:absolute; bottom:20px; left:20px; opacity:0.3">${mem.title}</div>`;
    } else {
      // Trang cuối
      front.innerHTML = `<div style="display:flex; align-items:center; justify-content:center; height:100%"><h3>Hết.</h3></div>`;
      back.innerHTML = ``;
    }

    paper.appendChild(front);
    paper.appendChild(back);
    stack.appendChild(paper);
  }
  
  // Reset state
  renderCommentsFor(mem.id);
}

/* Flip Logic */
function flipNext(){
  const papers = Array.from(document.querySelectorAll(".paper"));
  // Tìm tờ chưa lật có z-index cao nhất
  const toFlip = papers.find(p => !p.classList.contains("flipped"));
  if(toFlip) {
    playSound();
    toFlip.classList.add("flipped");
    toFlip.style.zIndex = papers.filter(p=>p.classList.contains("flipped")).length + 1; // Đẩy z-index lên để không bị che
  }
}
function flipPrev(){
  const papers = Array.from(document.querySelectorAll(".paper"));
  // Tìm tờ đã lật cuối cùng
  const flipped = papers.filter(p => p.classList.contains("flipped"));
  const toRestore = flipped[flipped.length - 1];
  if(toRestore) {
    playSound();
    toRestore.classList.remove("flipped");
    toRestore.style.zIndex = papers.length - papers.indexOf(toRestore); // Restore z-index
  }
}
function playSound(){ const a=document.getElementById("pageSound"); if(a){a.currentTime=0; a.play().catch(()=>{});} }

document.getElementById("next").onclick = flipNext;
document.getElementById("prev").onclick = flipPrev;

/* --- UI HELPERS --- */
function openBook(id){
  const mem = getMems().find(m=>m.id===id);
  if(!mem) return;
  currentMemId = id;
  buildBook(mem);
  document.getElementById("book-modal").classList.remove("hidden");
}
document.getElementById("modal-close").onclick = () => document.getElementById("book-modal").classList.add("hidden");

/* --- COMMENTS & AUTH UI --- */
let currentMemId = null;
function renderCommentsFor(id){
  const mem = getMems().find(m=>m.id===id);
  const list = document.getElementById("comments-list");
  list.innerHTML = (mem.comments||[]).map(c=>`<div style="margin-bottom:8px; border-bottom:1px dashed #ccc; padding-bottom:4px;"><strong>${c.split(':')[0]}</strong>: ${c.split(':')[1]}</div>`).join("") || "<p>Chưa có bình luận.</p>";
}
document.getElementById("comment-send").onclick = () => {
  const user = getCurrentUser();
  if(!user) return showAuth();
  const txt = document.getElementById("comment-input").value;
  if(!txt) return;
  const mems = getMems();
  const m = mems.find(x=>x.id===currentMemId);
  if(m) {
    if(!m.comments) m.comments=[];
    m.comments.push(`${user}: ${txt}`);
    lsSet(MEM_KEY, mems);
    renderCommentsFor(currentMemId);
    document.getElementById("comment-input").value="";
  }
};

/* Auth Modal Logic */
const authModal = document.getElementById("auth-modal");
const showAuth = () => authModal.classList.remove("hidden");
document.getElementById("auth-close").onclick = () => authModal.classList.add("hidden");
document.getElementById("go-register").onclick = (e) => { e.preventDefault(); document.getElementById("login-form").classList.add("hidden"); document.getElementById("register-form").classList.remove("hidden"); document.getElementById("auth-title").innerText="Đăng Ký"; };
document.getElementById("go-login").onclick = (e) => { e.preventDefault(); document.getElementById("register-form").classList.add("hidden"); document.getElementById("login-form").classList.remove("hidden"); document.getElementById("auth-title").innerText="Đăng Nhập"; };

/* Form handling (Login/Register/Contribute) - Same logic as before but linked to new UI IDs */
// ... (Giữ nguyên logic xử lý sự kiện submit form như code cũ của bạn, chỉ cần map đúng ID)

/* Init */
function init(){
  renderLibrary();
  const u = getCurrentUser();
  const area = document.getElementById("auth-area");
  if(u) area.innerHTML = `<span>Chào, ${u}</span> <button class="btn text-only" onclick="logout()">Thoát</button>`;
  else area.innerHTML = `<button class="btn outline" onclick="showAuth()">Đăng nhập</button>`;
  
  if(!u) document.getElementById("contrib-form").classList.add("hidden");
  else { document.getElementById("contrib-form").classList.remove("hidden"); document.getElementById("auth-required-text").style.display="none"; }
}

/* Escape HTML */
function escapeHtml(str){ return str.replace(/[&<>"']/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }

window.onload = init;