
(() => {
  const list = document.getElementById('reviewList');
  if (!list) return;
  const storageKey = 'jbr-reviews-JBR-00128';
  const seedReviews = [
    {name:'Nadia Putri',rating:5,comment:'Desain rumahnya bagus dan tata ruangnya terasa lega. Area sekitar juga cukup strategis untuk aktivitas sehari-hari.',date:'12 Oktober 2025'},
    {name:'Fajar Ramadhan',rating:5,comment:'Foto dan deskripsi membantu memberi gambaran awal. Saya suka pencahayaan alami di area ruang keluarga.',date:'8 Oktober 2025'},
    {name:'Maya Lestari',rating:5,comment:'Lingkungannya terlihat nyaman dan fasilitas rumah cukup lengkap untuk keluarga.',date:'2 Oktober 2025'},
    {name:'Andi Pratama',rating:4,comment:'Tampilan properti menarik. Ingin memastikan kembali detail akses jalan dan kondisi bangunan saat survei langsung.',date:'27 September 2025'}
  ];
  let reviews;
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    reviews = Array.isArray(saved) ? saved : seedReviews;
  } catch { reviews = seedReviews; }
  let selectedRating = 0;
  const $ = id => document.getElementById(id);
  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const stars = rating => '★★★★★'.slice(0, rating) + '☆☆☆☆☆'.slice(0, 5-rating);
  const persist = () => { try { localStorage.setItem(storageKey, JSON.stringify(reviews)); } catch {} };
  function render() {
    const filter = $('reviewFilter').value;
    const visible = reviews.filter(item => filter === 'all' || item.rating === Number(filter));
    const total = reviews.length;
    const average = total ? reviews.reduce((sum,item)=>sum+item.rating,0)/total : 0;
    $('averageRating').textContent = total ? average.toFixed(1) : '—';
    $('summaryStars').textContent = total ? stars(Math.round(average)) : '☆☆☆☆☆';
    $('summaryStars').setAttribute('aria-label', total ? `Rating ${average.toFixed(1)} dari 5` : 'Belum ada rating');
    $('ratingCount').textContent = `Berdasarkan ${total} ulasan`;
    $('visibleReviewCount').textContent = visible.length;
    document.querySelectorAll('.rating-row').forEach(row => {
      const count = reviews.filter(item=>item.rating===Number(row.dataset.rating)).length;
      row.querySelector('.rating-track i').style.width = total ? `${count/total*100}%` : '0%';
      row.querySelector('small').textContent = count;
    });
    list.innerHTML = visible.length ? visible.map(item => `
      <article class="review-item">
        <div class="review-item-head"><div class="review-avatar">${escapeHTML(item.name.trim().split(/\s+/).slice(0,2).map(part=>part[0]).join('').toUpperCase())}</div>
          <div class="review-person"><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.date || 'Baru saja')}</small></div>
          <div class="review-item-rating" aria-label="${item.rating} dari 5 bintang">${stars(item.rating)}</div>
        </div><p>${escapeHTML(item.comment)}</p>
      </article>`).join('') : '<div class="review-empty">Belum ada ulasan untuk filter ini. Jadilah yang pertama berbagi pengalaman.</div>';
  }
  function setRating(value) {
    selectedRating = value;
    $('reviewRating').value = String(value);
    document.querySelectorAll('.star-picker button').forEach(button => {
      const active = Number(button.dataset.star) <= value;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', Number(button.dataset.star) === value ? 'true' : 'false');
    });
  }
  document.querySelectorAll('.star-picker button').forEach(button => button.addEventListener('click',()=>setRating(Number(button.dataset.star))));
  $('reviewFilter').addEventListener('change',render);
  $('reviewComment').addEventListener('input',event=>$('reviewCharCount').textContent=`${event.target.value.length}/600 karakter`);
  $('reviewForm').addEventListener('submit',event=>{
    event.preventDefault();
    const name=$('reviewName').value.trim(), comment=$('reviewComment').value.trim();
    if (!name || !comment || selectedRating < 1) {
      alert('Lengkapi nama, rating bintang, dan ulasan sebelum mengirim.');
      return;
    }
    reviews.unshift({name,rating:selectedRating,comment,date:new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'long',year:'numeric'}).format(new Date())});
    persist(); $('reviewForm').reset(); setRating(0); $('reviewCharCount').textContent='0/600 karakter'; $('reviewFilter').value='all'; render();
    const toast=$('toast');
    if (toast) { toast.textContent='Terima kasih! Ulasanmu berhasil ditambahkan di perangkat ini.'; toast.classList.add('show'); setTimeout(()=>toast.classList.remove('show'),3200); }
    $('reviewList').scrollIntoView({behavior:'smooth',block:'start'});
  });
  render();
})();
