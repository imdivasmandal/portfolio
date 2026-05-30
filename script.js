    // CURSOR
    const cursor = document.getElementById('cursor');
    const cursorRing = document.getElementById('cursor-ring');
    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx - 6 + 'px';
      cursor.style.top = my - 6 + 'px';
    });

    function animateRing() {
      rx += (mx - rx - 19) * 0.12;
      ry += (my - ry - 19) * 0.12;
      cursorRing.style.left = rx + 'px';
      cursorRing.style.top = ry + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll('a, button, .skill-tag, .nav-cta').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(2)';
        cursorRing.style.transform = 'scale(1.5)';
        cursorRing.style.borderColor = 'rgba(0,229,255,0.8)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursorRing.style.transform = 'scale(1)';
        cursorRing.style.borderColor = 'rgba(0,229,255,0.5)';
      });
    });

    // SCROLL ANIMATIONS
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, entry.target.dataset.delay || 0);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.exp-item, .skill-card, .project-card, .edu-card, .cert-item').forEach((el, i) => {
      el.dataset.delay = (i % 4) * 80;
      observer.observe(el);
    });

    // MOBILE MENU
    function toggleMenu() {
      document.getElementById('mobileMenu').classList.toggle('open');
    }

    // ACTIVE NAV LINK
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 80) current = s.getAttribute('id');
      });
      navLinks.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + current ? 'var(--cyan)' : '';
      });
    });

    // Touch: hide custom cursor on touch devices
    window.addEventListener('touchstart', () => {
      cursor.style.display = 'none';
      cursorRing.style.display = 'none';
      document.body.style.cursor = 'auto';
    }, { once: true });
