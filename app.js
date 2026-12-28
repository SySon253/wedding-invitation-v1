const WEDDING_CONFIG = {
  couple: {
    groomName: 'Ngô Anh Quân',
    brideName: 'Hồ Thị Vân Anh',
    displayDate: '17.01.2027',
    targetIsoDate: '2027-01-17T10:30:00+07:00',
  },
  musicUrl: './beautiful-in-white.mp3',
  images: {
    heroCover: './assets/cover-1.jpg',
    groomPortrait: './assets/groom-2.jpg',
    bridePortrait: './assets/bride-3.jpg',
    eventCeremony: './assets/event-ceremony.jpg',
    footerBg: './assets/footer-final.jpg',
    qrGroom: './assets/qr-groom.jpg',
    qrBride: './assets/qr-bride.jpg',
    album: [
      './assets/album-1.jpg',
      './assets/album-2.jpg',
      './assets/album-3.jpg',
      './assets/album-4.jpg',
      './assets/album-5.jpg',
      './assets/album-6.jpg',
      './assets/album-7.jpg',
      './assets/album-8.jpg',
      './assets/album-9.jpg',
      './assets/album-10.jpg',
      './assets/album-11.jpg',
      './assets/album-12.jpg',
    ],
  },
  bios: {
    groom:
      'Chàng trai có vẻ ngoài lạnh lùng, ít nói nhưng thật ra ấm áp và luôn suy nghĩ cho người khác, luôn cố gắng làm tốt nhất có thể. Với em, anh là tri kỉ, là bạn đời và là đích đến của hạnh phúc.',
    bride:
      'Cô gái cá tính, với nụ cười tỏa nắng và trái tim luôn tràn đầy yêu thương thấu hiểu. Cảm ơn em đã đến, đồng hành và biến những ngày bình thường của anh trở nên rực rỡ nhất.',
  },
  loveStory: [
    {
      date: 'Tháng 09/2017',
      title: 'Ngày xửa ngày xưa',
      image: './assets/story-0917.jpg',
      description:
        'Chúng mình là những người con xa quê, gặp gỡ và quen nhau dưới mái Trường đại học Y Hà Nội.',
    },
    {
      date: 'Tháng 11/2017',
      title: 'Tin nhắn đầu tiên',
      image: './assets/story-1117.jpg',
      description:
        'Kì thi tại HMU khó hơn em tưởng, vậy nên tin nhắn đầu tiên là hỏi xem qua môn không và tiện thể em xin tài liệu.',
    },
    {
      date: 'Tháng 12/2023',
      title: 'Cuộc gặp gỡ định mệnh',
      image: './assets/story-1223.jpg',
      description:
        'Cám ơn Hội trường 120 năm, giúp anh hiểu ra rằng 6 năm qua thực ra tình cảm giành cho em đã trên tình bạn từ lúc nào không hay. Thật may mắn vì anh đã kịp tỏ tình ngay trước lúc chuẩn bị đi trên những con đường riêng.',
    },
    {
      date: 'Tháng 11/2026',
      title: 'Lời cầu hôn bất ngờ',
      image: './assets/anhcauh.jpg',
      description:
        'Không gian, ánh đèn, nến và hoa, tất cả đều màu hồng. Cảm ơn anh vì đã xuất hiện vào một ngày mà em mệt mỏi, và đồng hành cùng em tiếp quãng đường về sau.',
    },
  ],
  event: {
    name: 'LỄ CƯỚI',
    time: '10:30, Chủ Nhật, ngày 17 tháng 01, 2027',
    venue: 'Gia đình nhà trai',
    address: 'Xóm Xuân Tháp, Xã Quảng Châu, Nghệ An',
    mapUrl:
      "https://www.google.com/maps/place/19%C2%B002'40.2%22N+105%C2%B033'59.8%22E/@19.0445263,105.5661072,298m/data=!3m1!1e3!4m4!3m3!8m2!3d19.044485!4d105.566615!5m1!1e1?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  },
  openingMessage:
    'Sự hiện diện của Quý khách là niềm vinh hạnh lớn nhất của gia đình chúng tôi trong ngày trọng đại này. Nếu vì điều kiện ở xa chưa thể tham dự, Quý khách có thể gửi lời chúc phúc hoặc tình cảm qua thông tin bên dưới.',
  bankAccounts: {
    groom: {
      person: 'Ngô Anh Quân',
      bank: 'TPBank',
      accountNumber: '6681 5021 999',
      accountHolder: 'HO THI VAN ANH',
    },
    bride: {
      person: 'Hồ Thị Vân Anh',
      bank: 'MBBank',
      accountNumber: '0859289418',
      accountHolder: 'HO THI VAN ANH',
    },
  },
  wishSuggestions: [
    'Chúc hai bạn trăm năm hạnh phúc, luôn yêu thương và đồng hành cùng nhau trên mọi chặng đường!',
    'Chúc mừng hạnh phúc Quân & Vân Anh! Mong hai bạn sớm có tin vui và mãi giữ nụ cười rạng rỡ như hôm nay.',
    'Chúc cô dâu chú rể có một cuộc sống hôn nhân viên mãn, ấm áp và ngập tràn tiếng cười!',
    'Happy Wedding! Chúc hai bạn mãi mãi hạnh phúc bên gia đình nhỏ của mình nhé!',
    'Từ bạn học dưới mái trường Y đến bạn đời bên nhau trọn kiếp — chúc hai bạn mãi giữ trọn tình yêu đẹp này!',
    'Chúc Quân và Vân Anh luôn thấu hiểu, nhường nhịn và cùng nhau viết tiếp những chương thật rực rỡ của cuộc đời.',
    'Mừng ngày trọng đại! Chúc gia đình nhỏ của hai bạn luôn bình an, sung túc và tràn đầy yêu thương.',
    'Chúc hai bạn đầu bạc răng long, tay nắm chặt tay đi qua mọi nắng mưa của cuộc sống!',
    'Thật ngưỡng mộ câu chuyện tình yêu của hai bạn. Chúc cô dâu chú rể trăm năm hòa hợp, vạn sự như ý!',
    'Chúc mừng hai bạn chính thức về chung một nhà! Mong mỗi ngày trôi qua đều là một ngày thật ngọt ngào.',
    'Gửi ngàn lời chúc tốt đẹp nhất tới Quân & Vân Anh. Chúc hai bạn mãi hạnh phúc và sớm đón thiên thần nhỏ!',
    'Hôn nhân là hành trình tuyệt vời nhất khi có người tri kỷ bên cạnh. Chúc hai bạn mãi mãi hạnh phúc!',
    'Chúc cô dâu luôn xinh đẹp rạng ngời, chú rể mãi vững chãi ấm áp, cùng nhau xây dựng tổ ấm thật viên mãn!',
    'Chúc mừng hạnh phúc đôi uyên ương! Mong tình yêu của hai bạn ngày càng sâu đậm và bền chặt theo năm tháng.',
  ],
};

const WISHES_STORAGE_KEY = 'wedding_wishes_quan_vananh_2027';

// Storage adapter: swap these two functions when connecting Firebase/Supabase
function loadWishes() {
  try {
    const raw = localStorage.getItem(WISHES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveWish(wish) {
  const wishes = loadWishes();
  wishes.unshift(wish);
  localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(wishes));
  return wishes;
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateContent();
  initWelcomeAndMusic();
  initNavigation();
  initCountdown();
  renderJanuary2027Calendar();
  initLightbox();
  initAlbumToggle();
  initAutoScroll();
  initGiftModal();
  initGuestbook();
  initScrollReveal();
});

function hydrateContent() {
  const { couple, images, bios, loveStory, event, openingMessage, bankAccounts } = WEDDING_CONFIG;
  const fullNames = `${couple.groomName} ♥ ${couple.brideName}`;

  const welcomeNamesEl = document.getElementById('welcome-names');
  welcomeNamesEl.innerHTML = '';
  [couple.groomName, '♥', couple.brideName].forEach((line) => {
    const span = document.createElement('span');
    span.className = 'hero-name-line';
    span.textContent = line;
    welcomeNamesEl.appendChild(span);
  });
  document.getElementById('welcome-date').textContent = couple.displayDate;
  const heroNamesEl = document.getElementById('hero-names');
  heroNamesEl.innerHTML = '';
  [couple.groomName, '♥', couple.brideName].forEach((line) => {
    const span = document.createElement('span');
    span.className = 'hero-name-line';
    span.textContent = line;
    heroNamesEl.appendChild(span);
  });
  document.getElementById('hero-date').textContent = couple.displayDate;
  document.getElementById('hero-image').src = images.heroCover;

  const guestParam = new URLSearchParams(window.location.search).get('guest');
  if (guestParam && guestParam.trim()) {
    document.getElementById('welcome-guest').textContent = `Trân trọng kính mời: ${guestParam.trim()}`;
  }

  document.getElementById('groom-photo').src = images.groomPortrait;
  document.getElementById('groom-name').textContent = couple.groomName;
  document.getElementById('groom-bio').textContent = bios.groom;

  document.getElementById('bride-photo').src = images.bridePortrait;
  document.getElementById('bride-name').textContent = couple.brideName;
  document.getElementById('bride-bio').textContent = bios.bride;

  const storyGrid = document.getElementById('story-grid');
  storyGrid.innerHTML = loveStory
    .map(
      (item) => `
      <article class="story-card reveal">
        <div class="story-photo-wrap">
          <img src="${item.image}" alt="${item.title}" loading="lazy" class="story-photo" />
        </div>
        <div class="story-body">
          <span class="story-date">${item.date}</span>
          <h3 class="story-title">${item.title}</h3>
          <p class="story-text">${item.description}</p>
        </div>
      </article>
    `
    )
    .join('');

  document.getElementById('event-photo').src = images.eventCeremony;
  document.getElementById('event-name').textContent = event.name;
  document.getElementById('event-time').textContent = event.time;
  document.getElementById('event-venue').textContent = event.venue;
  document.getElementById('event-address').textContent = event.address;
  document.getElementById('event-map-btn').href = event.mapUrl;

  const albumGrid = document.getElementById('album-grid');
  albumGrid.innerHTML = images.album
    .map(
      (src, index) => `
      <button type="button" class="album-item reveal${index >= 6 ? ' album-item--extra' : ''}" data-album-index="${index}" aria-label="Xem ảnh cưới ${index + 1}"${index >= 6 ? ` style="animation-delay: ${(index - 6) * 0.1}s"` : ''}>
        <img src="${src}" alt="Ảnh cưới ${index + 1}" loading="lazy" />
      </button>
    `
    )
    .join('');

  document.getElementById('opening-message').textContent = openingMessage;

  document.getElementById('qr-groom-person').textContent = bankAccounts.groom.person;
  document.getElementById('qr-groom-img').src = images.qrGroom;
  document.getElementById('qr-groom-bank').textContent = bankAccounts.groom.bank;
  document.getElementById('qr-groom-account').textContent = bankAccounts.groom.accountNumber;
  document.getElementById('qr-groom-holder').textContent = bankAccounts.groom.accountHolder;

  document.getElementById('qr-bride-person').textContent = bankAccounts.bride.person;
  document.getElementById('qr-bride-img').src = images.qrBride;
  document.getElementById('qr-bride-bank').textContent = bankAccounts.bride.bank;
  document.getElementById('qr-bride-account').textContent = bankAccounts.bride.accountNumber;
  document.getElementById('qr-bride-holder').textContent = bankAccounts.bride.accountHolder;

  document.getElementById('footer-image').src = images.footerBg;
  document.getElementById('footer-names').textContent = fullNames;
  document.getElementById('footer-date').textContent = couple.displayDate;
}

function initWelcomeAndMusic() {
  const overlay = document.getElementById('welcome-overlay');
  const openBtn = document.getElementById('open-invitation-btn');
  const audio = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-toggle-btn');

  audio.src = WEDDING_CONFIG.musicUrl;

  const updateMusicUi = (playing) => {
    musicBtn.classList.toggle('is-playing', playing);
    musicBtn.setAttribute('aria-pressed', String(playing));
  };

  const tryPlayMusic = () => {
    audio
      .play()
      .then(() => updateMusicUi(true))
      .catch(() => updateMusicUi(false));
  };

  openBtn.addEventListener('click', () => {
    overlay.classList.add('is-hidden');
    tryPlayMusic();
  });

  musicBtn.addEventListener('click', () => {
    if (audio.paused) {
      tryPlayMusic();
    } else {
      audio.pause();
      updateMusicUi(false);
    }
  });
}

function initNavigation() {
  const menuBtn = document.getElementById('menu-toggle-btn');
  const drawer = document.getElementById('nav-drawer');
  const closeBtn = document.getElementById('nav-close-btn');
  const links = drawer.querySelectorAll('.nav-link');

  const setOpen = (isOpen) => {
    drawer.hidden = !isOpen;
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  };

  menuBtn.addEventListener('click', () => setOpen(drawer.hidden));
  closeBtn.addEventListener('click', () => setOpen(false));
  links.forEach((link) => link.addEventListener('click', () => setOpen(false)));
}

function initCountdown() {
  const targetTime = new Date(WEDDING_CONFIG.couple.targetIsoDate).getTime();
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');

  const pad = (n) => String(n).padStart(2, '0');

  const update = () => {
    const diff = targetTime - Date.now();
    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  };

  update();
  setInterval(update, 1000);
}

function renderJanuary2027Calendar() {
  const container = document.getElementById('calendar-days');
  // Jan 1, 2027 is Friday -> Mon=0, Tue=1, Wed=2, Thu=3, Fri=4 (4 leading empty cells)
  const leadingEmpty = 4;
  const totalDays = 31;
  const highlightDay = 17;

  const cells = [];
  for (let i = 0; i < leadingEmpty; i += 1) {
    cells.push('<span class="calendar-day" aria-hidden="true"></span>');
  }
  for (let day = 1; day <= totalDays; day += 1) {
    const cls = day === highlightDay ? 'calendar-day is-highlight' : 'calendar-day';
    cells.push(`<span class="${cls}">${day}</span>`);
  }
  container.innerHTML = cells.join('');
}

function initLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const img = document.getElementById('lightbox-img');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const backdrop = modal.querySelector('[data-close="lightbox"]');
  const photos = WEDDING_CONFIG.images.album;
  let currentIndex = 0;

  const show = (index) => {
    currentIndex = (index + photos.length) % photos.length;
    img.src = photos[currentIndex];
    modal.hidden = false;
    document.body.classList.add('modal-open');
  };

  const close = () => {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
  };

  document.getElementById('album-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-album-index]');
    if (!btn) return;
    show(Number(btn.dataset.albumIndex));
  });

  prevBtn.addEventListener('click', () => show(currentIndex - 1));
  nextBtn.addEventListener('click', () => show(currentIndex + 1));
  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(currentIndex - 1);
    if (e.key === 'ArrowRight') show(currentIndex + 1);
  });
}

function initAlbumToggle() {
  const albumGrid = document.getElementById('album-grid');
  const toggleBtn = document.getElementById('album-toggle-btn');
  if (!albumGrid || !toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = albumGrid.classList.toggle('is-expanded');
    toggleBtn.classList.toggle('is-expanded', isExpanded);
    toggleBtn.setAttribute('aria-expanded', String(isExpanded));
    toggleBtn.setAttribute('aria-label', isExpanded ? 'Thu gọn album ảnh' : 'Xem thêm ảnh cưới');

    if (isExpanded) {
      albumGrid.querySelectorAll('.album-item--extra').forEach((item) => {
        item.classList.add('is-visible');
        const img = item.querySelector('img');
        if (img) img.classList.add('is-visible');
      });
    }
  });
}

function initAutoScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const IDLE_DELAY_MS = 2500;
  const SCROLL_SPEED_PX_PER_SEC = 85;

  let idleTimer = null;
  let rafId = null;
  let lastTime = 0;
  let currentY = 0;
  let isAutoScrolling = false;

  const isAtBottom = () =>
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;

  const canAutoScroll = () => {
    const welcome = document.getElementById('welcome-overlay');
    const welcomeVisible = welcome && !welcome.classList.contains('is-hidden');
    return !welcomeVisible && !document.body.classList.contains('modal-open') && !isAtBottom();
  };

  const stopAutoScroll = () => {
    if (!isAutoScrolling) return;
    isAutoScrolling = false;
    document.documentElement.style.scrollBehavior = '';
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const step = (now) => {
    if (!isAutoScrolling) return;
    if (!canAutoScroll()) {
      stopAutoScroll();
      return;
    }

    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0;
    lastTime = now;
    currentY += SCROLL_SPEED_PX_PER_SEC * dt;
    window.scrollTo(0, currentY);

    if (isAtBottom()) {
      stopAutoScroll();
      return;
    }
    rafId = requestAnimationFrame(step);
  };

  const startAutoScroll = () => {
    if (isAutoScrolling || !canAutoScroll()) return;
    isAutoScrolling = true;
    currentY = window.scrollY;
    lastTime = 0;
    document.documentElement.style.scrollBehavior = 'auto';
    rafId = requestAnimationFrame(step);
  };

  const resetIdleTimer = () => {
    stopAutoScroll();
    clearTimeout(idleTimer);
    idleTimer = setTimeout(startAutoScroll, IDLE_DELAY_MS);
  };

  ['wheel', 'touchstart', 'touchmove', 'mousedown'].forEach((evt) => {
    window.addEventListener(evt, resetIdleTimer, { passive: true });
  });
  ['keydown', 'input', 'focusin'].forEach((evt) => {
    window.addEventListener(evt, resetIdleTimer);
  });

  resetIdleTimer();
}

function initGiftModal() {
  const modal = document.getElementById('gift-modal');
  const openBtn = document.getElementById('open-gift-modal-btn');
  const closeBtn = document.getElementById('gift-modal-close');
  const backdrop = modal.querySelector('[data-close="gift"]');

  const open = () => {
    modal.hidden = false;
    document.body.classList.add('modal-open');
  };

  const close = () => {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
  };

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);

  modal.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const target = btn.dataset.copyTarget;
      const accountNumber = WEDDING_CONFIG.bankAccounts[target].accountNumber.replace(/\s+/g, '');
      try {
        await navigator.clipboard.writeText(accountNumber);
        const original = btn.textContent;
        btn.textContent = 'Đã sao chép!';
        setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      } catch {
        btn.textContent = accountNumber;
      }
    });
  });
}

function initGuestbook() {
  const form = document.getElementById('guestbook-form');
  const nameInput = document.getElementById('guest-name');
  const wishInput = document.getElementById('guest-wish');
  const suggestBtn = document.getElementById('suggest-wish-btn');
  const feedback = document.getElementById('form-feedback');
  const listEl = document.getElementById('wishes-list');

  const renderWishes = (wishes) => {
    if (!wishes.length) {
      listEl.hidden = true;
      listEl.innerHTML = '';
      return;
    }
    listEl.hidden = false;
    listEl.innerHTML = wishes
      .map(
        (w) => `
        <article class="wish-card">
          <div class="wish-header">
            <span class="wish-author">${escapeHtml(w.name)}</span>
          </div>
          <p class="wish-text">${escapeHtml(w.message)}</p>
        </article>
      `
      )
      .join('');
  };

  renderWishes(loadWishes());

  let suggestIndex = Math.floor(Math.random() * WEDDING_CONFIG.wishSuggestions.length);
  suggestBtn.addEventListener('click', () => {
    const pool = WEDDING_CONFIG.wishSuggestions;
    wishInput.value = pool[suggestIndex % pool.length];
    suggestIndex = (suggestIndex + 1) % pool.length;
    wishInput.focus();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const message = wishInput.value.trim();

    if (!name || !message) {
      feedback.textContent = 'Vui lòng nhập đầy đủ tên và lời chúc của bạn.';
      feedback.classList.add('is-error');
      return;
    }

    const now = new Date();
    const createdAt = now.toLocaleString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const updated = saveWish({ name, message, createdAt });
    renderWishes(updated);
    form.reset();
    feedback.classList.remove('is-error');
    feedback.textContent = 'Cảm ơn bạn đã gửi lời chúc phúc tới Quân & Vân Anh!';
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  const images = document.querySelectorAll('main img');

  images.forEach((img) => img.classList.add('img-reveal'));

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    images.forEach((img) => img.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      let imgBatchIndex = 0;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target.classList.contains('img-reveal')) {
            const delay = Math.min(imgBatchIndex * 0.12, 0.48);
            entry.target.style.setProperty('--reveal-delay', `${delay}s`);
            imgBatchIndex += 1;
          }
          entry.target.classList.add('is-visible');
        } else {
          if (entry.target.classList.contains('img-reveal')) {
            entry.target.style.setProperty('--reveal-delay', '0s');
          }
          entry.target.classList.remove('is-visible');
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
  images.forEach((img) => observer.observe(img));
}
