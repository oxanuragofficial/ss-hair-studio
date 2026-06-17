/* ============================================================
   DATA — Services, Team, Gallery, Reviews
   ============================================================ */

// Services Data
const servicesData = [
  {
    cat: 'men',
    name: 'Hair Cut',
    desc: 'Classic haircut with precision detailing and a neat finish. Perfect for everyday style.',
    price: '₹149',
    dur: '30 min',
    icon: '✂️',
    label: 'Hair Cut'
  },
  {
    cat: 'men',
    name: 'Premium Hair Cut',
    desc: 'Advanced styling with layered cutting techniques, finished with a hot towel and product.',
    price: '₹249',
    dur: '40 min',
    icon: '💇',
    label: 'Premium Hair Cut'
  },
  {
    cat: 'men',
    name: 'Skin Fade',
    desc: 'Clean, sharp skin fade with precise blending — a signature style for the modern man.',
    price: '₹299',
    dur: '35 min',
    icon: '🌀',
    label: 'Skin Fade'
  },
  {
    cat: 'men',
    name: 'Beard Styling',
    desc: 'Shape-up, line work and precision trimming to give your beard a sharp, defined look.',
    price: '₹99',
    dur: '20 min',
    icon: '🪒',
    label: 'Beard Styling'
  },
  {
    cat: 'unisex',
    name: 'Hair Wash',
    desc: 'Deep cleansing with premium shampoo and conditioner, leaving your hair fresh and revitalized.',
    price: '₹99',
    dur: '15 min',
    icon: '🧴',
    label: 'Hair Wash'
  },
  {
    cat: 'unisex',
    name: 'Hair Spa',
    desc: 'Nourishing hair spa treatment with deep conditioning and scalp massage for healthy, shiny hair.',
    price: '₹599',
    dur: '60 min',
    icon: '💆',
    label: 'Hair Spa'
  },
  {
    cat: 'unisex',
    name: 'Hair Colour',
    desc: 'Global colour, highlights and root touch-ups using professional products for vibrant results.',
    price: '₹699',
    dur: '60 min',
    icon: '🎨',
    label: 'Hair Colour'
  },
  {
    cat: 'women',
    name: 'Facial',
    desc: 'Rejuvenating facial with deep cleansing, exfoliation and moisturizing for glowing skin.',
    price: '₹399',
    dur: '45 min',
    icon: '🧖',
    label: 'Facial'
  },
  {
    cat: 'women',
    name: 'Cleanup',
    desc: 'Thorough skin cleanup with steam, extraction and mask application for a fresh, radiant look.',
    price: '₹299',
    dur: '40 min',
    icon: '✨',
    label: 'Cleanup'
  },
  {
    cat: 'unisex',
    name: 'Keratin Treatment',
    desc: 'Smooth and straighten your hair with our professional keratin treatment for frizz-free, shiny locks.',
    price: '₹2,999',
    dur: '90 min',
    icon: '💁',
    label: 'Keratin Treatment'
  },
  {
    cat: 'unisex',
    name: 'Smoothening',
    desc: 'Hair smoothening treatment that tames frizz and adds a beautiful, silky finish to your hair.',
    price: '₹2,499',
    dur: '90 min',
    icon: '🌀',
    label: 'Smoothening'
  },
  {
    cat: 'unisex',
    name: 'Hair Botox',
    desc: 'Advanced hair botox treatment for deep repair, intense hydration and a youthful bounce.',
    price: '₹3,499',
    dur: '90 min',
    icon: '💫',
    label: 'Hair Botox'
  }
];

// Team Data
const teamData = [
  {
    name: 'Prashant Saindane',
    role: 'Creative Hair Artist',
    bio: 'Precision cuts, fades and transformations — with a reputation for delivering exactly what you ask for.',
    icon: '✂'
  },
  {
    name: 'Senior Stylist',
    role: 'Stylist & Colourist',
    bio: 'Expert in colour treatments and modern styling that leave hair vibrant and healthy.',
    icon: '🌟'
  },
  {
    name: 'Skin & Hair Therapist',
    role: 'Certified Therapist',
    bio: 'Facial, cleanup and hair spa treatments for a complete rejuvenation experience.',
    icon: '💆'
  },
  {
    name: 'Treatment Specialist',
    role: 'Keratin & Botox Expert',
    bio: 'Keratin, smoothening and hair botox treatments for smooth, healthy and manageable hair.',
    icon: '💁'
  }
];

// Gallery Data
const galleryData = [
  { cat: 'salon', label: 'Salon Interior', icon: '🏠' },
  { cat: 'salon', label: 'Seating Area', icon: '🏠' },
  { cat: 'work', label: 'Fresh Cut', icon: '✂️' },
  { cat: 'work', label: 'Beard Styling', icon: '🪒' },
  { cat: 'work', label: 'Hair Colour', icon: '🎨' },
  { cat: 'work', label: 'Skin Fade', icon: '🌀' }
];

// Reviews Data
const reviewsData = [
  {
    stars: '★★★★★',
    text: '"Had a great experience here. The haircut was done with excellent precision, especially the fade and top styling, which came out clean and well-balanced."',
    name: 'Krishna Shankar',
    sub: 'Google Review · 5 months ago'
  },
  {
    stars: '★★★★★',
    text: '"Had a great experience at this men\'s salon. The artist was very skilled, friendly, and took the time to understand my style. The ambience is relaxing."',
    name: 'Deep Patel',
    sub: 'Google Review · 4 months ago'
  },
  {
    stars: '★★★★★',
    text: '"Found my new regular spot at SS The Unisex Hair Studio. Extremely clean and well-maintained shop. The barber really knows his stuff."',
    name: 'Utsav Parmar',
    sub: 'Google Review · 4 months ago'
  },
  {
    stars: '★★★★★',
    text: '"I had an amazing experience! The stylist really listened to what I wanted and delivered exactly that — if not better. The cut is clean and easy to style."',
    name: 'Vigenesh Karunakaran Doddi',
    sub: 'Google Review · 2 months ago'
  },
  {
    stars: '★★★★★',
    text: '"Many times I\'ve find best hair dresser but finally my requirement are full fill. His wonderful guy his nature and knowledge about hair is awesome."',
    name: 'Ketan Patel',
    sub: 'Google Review · 2 months ago'
  },
  {
    stars: '★★★★★',
    text: '"Clean fade with precise detailing and a neat finish. Really impressed with the professionalism and quality of work."',
    name: 'Naveen Manikanta Metta',
    sub: 'Google Review · 1 month ago'
  }
];


/* ============================================================
   RENDER FUNCTIONS
   ============================================================ */

// Render Service Cards
function renderServices() {
  const grid = document.getElementById('svc-grid');
  if (!grid) return;
  
  grid.innerHTML = servicesData.map((svc, index) => `
    <div class="svc-card" data-cat="${svc.cat}">
      <div class="svc-photo">
        <div class="ph-fallback">
          <span class="ico">${svc.icon}</span>
          <span class="lbl">${svc.label}</span>
        </div>
      </div>
      <div class="svc-card-body">
        <div class="svc-name">${svc.name}</div>
        <p class="svc-desc">${svc.desc}</p>
      </div>
      <div class="svc-footer">
        <div>
          <div class="svc-price">${svc.price}</div>
          <div class="svc-dur">${svc.dur}</div>
        </div>
        <button class="svc-book-btn" data-svc="${svc.name}">Book this</button>
      </div>
    </div>
  `).join('');

  // Attach book button events
  document.querySelectorAll('.svc-book-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const svc = this.dataset.svc;
      const sel = document.getElementById('b-service');
      if (sel) {
        const opt = Array.from(sel.options).find(o => o.value === svc || o.text.includes(svc.replace(/&amp;/g,'&')));
        if (opt) sel.value = opt.value;
      }
      scrollToBook();
    });
  });
}

// Render Team Cards
function renderTeam() {
  const grid = document.getElementById('team-grid');
  if (!grid) return;
  
  grid.innerHTML = teamData.map(member => `
    <div class="team-card">
      <div class="team-photo">
        <span class="ph-fallback">${member.icon}</span>
      </div>
      <div class="team-info">
        <div class="team-name">${member.name}</div>
        <div class="team-role">${member.role}</div>
        <p class="team-bio">${member.bio}</p>
      </div>
    </div>
  `).join('');
}

// Render Gallery
function renderGallery() {
  const grid = document.getElementById('gal-grid');
  if (!grid) return;
  
  grid.innerHTML = galleryData.map(item => `
    <div class="gal-item" data-gcat="${item.cat}">
      <div class="ph-fallback">
        <span class="ico">${item.icon}</span>
        <span class="lbl">${item.label}</span>
      </div>
      <div class="gal-cap">${item.label}</div>
    </div>
  `).join('');
}

// Render Reviews
function renderReviews() {
  const track = document.getElementById('reviews-track');
  if (!track) return;
  
  track.innerHTML = reviewsData.map(rev => `
    <div class="rev-card">
      <div class="rev-stars">${rev.stars}</div>
      <p class="rev-text">${rev.text}</p>
      <div class="rev-name">${rev.name}</div>
      <div class="rev-sub">${rev.sub}</div>
    </div>
  `).join('');
}


/* ============================================================
   INTERACTIVE FUNCTIONS
   ============================================================ */

// Service Tabs
function initServiceTabs() {
  document.querySelectorAll('.svc-tab').forEach(tab => {
    tab.addEventListener('click', function() {
      document.querySelectorAll('.svc-tab').forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      const cat = this.dataset.cat;
      document.querySelectorAll('.svc-card').forEach(card => {
        card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
      });
    });
  });
}

// Gallery Tabs
function initGalleryTabs() {
  document.querySelectorAll('.gal-tab').forEach(tab => {
    tab.addEventListener('click', function() {
      document.querySelectorAll('.gal-tab').forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      const cat = this.dataset.gcat;
      document.querySelectorAll('.gal-item').forEach(item => {
        item.style.display = (cat === 'all' || item.dataset.gcat === cat) ? '' : 'none';
      });
    });
  });
}

// Scroll to Booking
function scrollToBook() {
  const booking = document.getElementById('booking');
  if (booking) booking.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Booking Form -> WhatsApp
function sendBooking(e) {
  e.preventDefault();
  const name = document.getElementById('b-name').value.trim();
  const phone = document.getElementById('b-phone').value.trim();
  const service = document.getElementById('b-service').value;
  const time = document.getElementById('b-time').value.trim();
  const notes = document.getElementById('b-notes').value.trim();

  if (!name || !phone) {
    alert('Please enter your name and phone number.');
    return;
  }

  let msg = `✦ *Appointment Request — SS The Unisex Hair Studio* ✦\n\n`;
  msg += `*Name:* ${name}\n`;
  msg += `*Phone:* ${phone}\n`;
  msg += `*Service:* ${service}\n`;
  if (time) msg += `*Preferred date & time:* ${time}\n`;
  if (notes) msg += `*Notes:* ${notes}\n`;
  msg += `\nPlease confirm my slot. Thank you! 🙏`;

  window.open('https://wa.me/917972312132?text=' + encodeURIComponent(msg), '_blank');
}


/* ============================================================
   NAVIGATION & UI HELPERS
   ============================================================ */

// Hamburger Menu
function initHamburger() {
  const ham = document.getElementById('ham');
  const drawer = document.getElementById('drawer');
  const overlay = document.getElementById('overlay');

  if (!ham || !drawer || !overlay) return;

  ham.addEventListener('click', function() {
    this.classList.toggle('open');
    drawer.classList.toggle('open');
    overlay.classList.toggle('open');
    document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
  });

  window.closeDrawer = function() {
    ham.classList.remove('open');
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  // Close drawer on overlay click
  overlay.addEventListener('click', window.closeDrawer);
}

// Nav Scroll Effect
function initNavScroll() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
}

// Scroll Reveal
function initScrollReveal() {
  const revEls = document.querySelectorAll('.reveal:not(.in)');
  const ro = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        ro.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  revEls.forEach(el => ro.observe(el));
}

// Year in Footer
function setYear() {
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
}


/* ============================================================
   LOADER
   ============================================================ */
function initLoader() {
  window.addEventListener('load', () => {
    setTimeout(() => {
      const loader = document.getElementById('loader');
      const site = document.getElementById('site');
      if (loader) loader.classList.add('hidden');
      if (site) site.classList.add('visible');
    }, 2000);
  });
}


/* ============================================================
   INITIALIZATION
   ============================================================ */
document.addEventListener('DOMContentLoaded', function() {
  // Render content
  renderServices();
  renderTeam();
  renderGallery();
  renderReviews();
  
  // Setup interactions
  initServiceTabs();
  initGalleryTabs();
  initHamburger();
  initNavScroll();
  initScrollReveal();
  setYear();
  initLoader();
  
  // Expose functions globally for inline onclick
  window.scrollToBook = scrollToBook;
  window.sendBooking = sendBooking;
  
  // Attach form submit
  const form = document.getElementById('bform');
  if (form) form.addEventListener('submit', sendBooking);
});