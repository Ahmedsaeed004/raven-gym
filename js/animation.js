/**
 * animation.js — Raven Intro Sequence
 * A raven silhouette drawn with bezier paths,
 * swoops in from top-right, hovers center,
 * then scatters into gold particles before revealing the logo.
 */

(function () {
  const canvas = document.getElementById('raven-canvas');
  const ctx = canvas.getContext('2d');
  const intro = document.getElementById('raven-intro');
  const logo  = document.getElementById('intro-logo');

  let W, H, raf;
  let phase = 'fly';   // fly | hover | scatter | done
  let t = 0;
  const GOLD = '#C9A96E';
  const GOLD2 = '#E8C98A';

  // ── Particles pool ──
  const particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // ── Raven path drawing (stylised silhouette) ──
  function drawRaven(cx, cy, scale, alpha, wingAngle) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    // wing flap offset
    const flap = Math.sin(wingAngle) * 18;

    ctx.fillStyle = GOLD;
    ctx.shadowColor = 'rgba(201,169,110,0.5)';
    ctx.shadowBlur = 20;

    // Body
    ctx.beginPath();
    ctx.ellipse(0, 0, 28, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.beginPath();
    ctx.ellipse(26, -8, 11, 9, -0.4, 0, Math.PI * 2);
    ctx.fill();

    // Beak
    ctx.beginPath();
    ctx.moveTo(34, -8);
    ctx.lineTo(52, -6);
    ctx.lineTo(34, -2);
    ctx.closePath();
    ctx.fill();

    // Eye
    ctx.fillStyle = '#080808';
    ctx.beginPath();
    ctx.arc(30, -10, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = GOLD;

    // Left wing (top)
    ctx.beginPath();
    ctx.moveTo(-5, -4);
    ctx.bezierCurveTo(-30, -40 - flap, -70, -50 - flap, -85, -30 - flap);
    ctx.bezierCurveTo(-70, -10 - flap * 0.3, -40, 4, -5, 8);
    ctx.closePath();
    ctx.fill();

    // Right wing (bottom)
    ctx.beginPath();
    ctx.moveTo(-5, 4);
    ctx.bezierCurveTo(-30, 40 - flap * 0.5, -65, 50 - flap * 0.5, -80, 30 - flap * 0.5);
    ctx.bezierCurveTo(-65, 10, -35, -2, -5, -4);
    ctx.closePath();
    ctx.fill();

    // Tail
    ctx.beginPath();
    ctx.moveTo(-28, 0);
    ctx.bezierCurveTo(-55, 10, -75, 20, -70, 40);
    ctx.bezierCurveTo(-60, 18, -45, 14, -28, 10);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // ── Spawn particles when raven scatters ──
  function spawnParticles(cx, cy) {
    for (let i = 0; i < 120; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 5;
      particles.push({
        x: cx + (Math.random() - 0.5) * 60,
        y: cy + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 1.5 + Math.random() * 3,
        alpha: 0.9 + Math.random() * 0.1,
        decay: 0.012 + Math.random() * 0.018,
        color: Math.random() > 0.5 ? GOLD : GOLD2,
      });
    }
  }

  // ── Ease functions ──
  function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }
  function easeInOutSine(x) { return -(Math.cos(Math.PI * x) - 1) / 2; }

  // Fly path: start outside top-right, arc to center
  const startX = () => W * 1.2;
  const startY = () => -100;
  const endX   = () => W * 0.5;
  const endY   = () => H * 0.42;

  const FLY_DURATION   = 120;  // frames
  const HOVER_DURATION = 80;
  const SCATTER_DURATION = 40;

  let flyT = 0;
  let hoverT = 0;
  let scatterT = 0;
  let ravenX, ravenY, ravenAlpha = 0, ravenScale = 1;
  let wingT = 0;
  let scattered = false;

  function tick() {
    ctx.clearRect(0, 0, W, H);

    // Subtle background radial
    const grad = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, Math.max(W,H)*0.6);
    grad.addColorStop(0, 'rgba(201,169,110,0.04)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    wingT += 0.18;

    if (phase === 'fly') {
      flyT++;
      const p = Math.min(flyT / FLY_DURATION, 1);
      const ep = easeOutCubic(p);
      ravenX = startX() + (endX() - startX()) * ep;
      ravenY = startY() + (endY() - startY()) * ep - Math.sin(p * Math.PI) * 80;
      ravenAlpha = Math.min(p * 3, 1);
      ravenScale = 0.6 + ep * 0.6;
      drawRaven(ravenX, ravenY, ravenScale, ravenAlpha, wingT);

      if (flyT >= FLY_DURATION) {
        phase = 'hover';
        logo.classList.add('show');
      }

    } else if (phase === 'hover') {
      hoverT++;
      const hover = Math.sin(hoverT * 0.05) * 6;
      ravenY = endY() + hover;
      wingT += 0.04; // slow flap
      drawRaven(ravenX, ravenY, ravenScale, 1, wingT * 0.5);

      if (hoverT >= HOVER_DURATION) {
        phase = 'scatter';
        spawnParticles(ravenX, ravenY);
      }

    } else if (phase === 'scatter') {
      scatterT++;
      const p = scatterT / SCATTER_DURATION;
      // raven fades out fast
      drawRaven(ravenX, ravenY, ravenScale, Math.max(1 - p * 3, 0), wingT);

      // update + draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vy += 0.08;
        pt.alpha -= pt.decay;
        if (pt.alpha <= 0) { particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = pt.alpha;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (scatterT >= SCATTER_DURATION && !scattered) {
        scattered = true;
        // trigger exit after short delay
        setTimeout(exitIntro, 600);
      } else if (scattered) {
        // keep drawing remaining particles
        for (let i = particles.length - 1; i >= 0; i--) {
          const pt = particles[i];
          if (pt.alpha <= 0) particles.splice(i, 1);
        }
      }

    } else if (phase === 'particles-only') {
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx; pt.y += pt.vy; pt.vy += 0.08;
        pt.alpha -= pt.decay;
        if (pt.alpha <= 0) { particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = pt.alpha;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    if (phase !== 'done') raf = requestAnimationFrame(tick);
  }

  function exitIntro() {
    phase = 'done';
    cancelAnimationFrame(raf);
    intro.classList.add('exit');
    const main = document.getElementById('main-site');
    main.style.opacity = '1';
    setTimeout(() => {
      intro.style.display = 'none';
    }, 900);
  }

  // Skip on click / tap
  intro.addEventListener('click', () => {
    if (phase !== 'done') exitIntro();
  });

  // Auto-skip after 5 seconds max
  setTimeout(() => {
    if (phase !== 'done') exitIntro();
  }, 5000);

  // Start
  raf = requestAnimationFrame(tick);
})();
