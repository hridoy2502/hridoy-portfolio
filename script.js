/* =========================================================
   Md Hridoy Hossain Portfolio — Interactions & Physics
   ========================================================= */

(() => {
  // 1. Interactive Hanging Lanyard Pendulum & 3D Tilt Physics
  const rig = document.getElementById('lanyardRig');
  const card = document.getElementById('idCard');
  const sheen = document.getElementById('idCardSheen');

  if (rig && card) {
    let angle = -4;       // initial gentle swing angle (deg)
    let velocity = 0.28;  // angular velocity
    let targetAngle = 0;
    let isDragging = false;
    let dragStartX = 0;
    let tiltX = 0;
    let tiltY = 0;
    let time = 0;

    const stiffness = 0.055;
    const damping = 0.92;

    function animate() {
      time += 0.018;
      if (!isDragging) {
        // Gentle ambient breeze when idle
        const breeze = Math.sin(time) * 1.4;
        const force = (targetAngle + breeze - angle) * stiffness;
        velocity = (velocity + force) * damping;
        angle += velocity;
      }

      rig.style.transform = `rotate(${angle.toFixed(2)}deg)`;
      card.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;

      requestAnimationFrame(animate);
    }

    // Mouse hover 3D tilt + light sheen
    card.addEventListener('mousemove', (e) => {
      if (isDragging) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      tiltY = (x - 0.5) * 16;
      tiltX = (0.5 - y) * 14;
      targetAngle = (0.5 - x) * 6;

      if (sheen) {
        sheen.style.background = `radial-gradient(circle at ${(x * 100).toFixed(0)}% ${(y * 100).toFixed(0)}%, rgba(255,255,255,0.72), transparent 62%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      if (isDragging) return;
      tiltX = 0;
      tiltY = 0;
      targetAngle = 0;
    });

    // Pointer drag to swing the lanyard physically
    rig.addEventListener('pointerdown', (e) => {
      isDragging = true;
      dragStartX = e.clientX;
      rig.setPointerCapture(e.pointerId);
    });

    rig.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      const nextAngle = Math.max(-28, Math.min(28, -dx * 0.14));
      velocity = (nextAngle - angle) * 0.5;
      angle = nextAngle;
      tiltY = Math.max(-18, Math.min(18, dx * 0.08));
    });

    const releaseDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      targetAngle = 0;
      tiltX = 0;
      tiltY = 0;
    };

    rig.addEventListener('pointerup', releaseDrag);
    rig.addEventListener('pointercancel', releaseDrag);

    animate();
  }

  // 2. Work Category Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.work-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      workCards.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden', !match);
      });
    });
  });

  // 3. Copy Email Button
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 1800);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // 4. Inquiry Form -> Pre-filled Mailto
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const service = document.getElementById('service').value;
      const message = document.getElementById('message').value.trim();

      const subject = encodeURIComponent(`[Portfolio Inquiry] ${service} — ${name}`);
      const body = encodeURIComponent(`Hi Md Hridoy Hossain,\n\nName: ${name}\nInterested in: ${service}\n\n${message}\n`);
      window.location.href = `mailto:mdhridoyhossain616@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // 5. Mobile Menu Toggle
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 6. Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
})();
