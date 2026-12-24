
/* =========================================================
   PRASAD.DEV — CINEMATIC NEURAL CONNECTOME ENGINE
   3D Emerald Sphere | Neural Hubs | HUD | Signal Trails
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  /* =======================================================
     01. MOBILE NAVIGATION
     ======================================================= */

  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("main-nav");

  if (menuToggle && navigation) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("active");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Open navigation" : "Close navigation"
      );

      navigation.classList.toggle("active", !isOpen);
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
      if (
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
  }

  
  /* =======================================================
     02. CINEMATIC TEXT + CONTENT REVEAL
     ======================================================= */

  const revealStyleId = "prasad-scroll-reveal-styles";

  if (!document.getElementById(revealStyleId)) {
    const revealStyle = document.createElement("style");
    revealStyle.id = revealStyleId;
    revealStyle.textContent = `
      .prasad-scroll-reveal {
        opacity: 0 !important;
        transform: translate3d(0, 28px, 0) !important;
        filter: blur(4px);
        transition:
          opacity 760ms cubic-bezier(.2,.7,.2,1),
          transform 760ms cubic-bezier(.2,.7,.2,1),
          filter 760ms cubic-bezier(.2,.7,.2,1);
        transition-delay: var(--prasad-reveal-delay, 0ms);
        will-change: opacity, transform, filter;
      }

      .prasad-scroll-reveal.prasad-is-visible {
        opacity: 1 !important;
        transform: translate3d(0, 0, 0) !important;
        filter: blur(0);
      }
      /* Premium hero entrance */
.hero-copy > .prasad-scroll-reveal {
  transition-duration: 1100ms, 1100ms, 1100ms;
  transition-delay: calc(
    var(--prasad-reveal-delay, 0ms) + 180ms
  );
}

.hero-copy > .prasad-scroll-reveal.prasad-is-visible {
  filter: blur(0);
}

      @media (prefers-reduced-motion: reduce) {
        .prasad-scroll-reveal,
        .prasad-scroll-reveal.prasad-is-visible {
          opacity: 1 !important;
          transform: none !important;
          filter: none !important;
          transition: none !important;
          will-change: auto !important;
        }
      }
    `;
    document.head.appendChild(revealStyle);
  }

  const revealSelector = [
    ".reveal",
    ".hero-copy > *",
    "main h1",
    "main h2",
    "main h3",
    "main p",
    "main li",
    ".project-card",
    ".skill-card",
    ".experience-card",
    ".education-card"
  ].join(",");

  const revealItems = [
    ...new Set(document.querySelectorAll(revealSelector))
  ];

  const revealOrderByParent = new Map();

  revealItems.forEach(item => {
    item.classList.add("prasad-scroll-reveal");

    const parent = item.parentElement;
    const order = revealOrderByParent.get(parent) || 0;

    item.style.setProperty(
      "--prasad-reveal-delay",
      `${(order % 5) * 85}ms`
    );

    revealOrderByParent.set(parent, order + 1);
  });

  const revealImmediately =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window);

  if (revealImmediately) {
    revealItems.forEach(item => {
      item.classList.add("prasad-is-visible");
    });
  } else {
    const revealObserver = new IntersectionObserver(
  (entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("prasad-is-visible");
    } else {
      entry.target.classList.remove("prasad-is-visible");
    }
  });
},
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealItems.forEach(item => {
      revealObserver.observe(item);
    });
  }


  /* =======================================================
     03. COPYRIGHT YEAR
     ======================================================= */

  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  /* =======================================================
     04. CINEMATIC 3D NEURAL CONNECTOME
     ======================================================= */

  const heroArt = document.querySelector(".hero-art");

  if (heroArt) {
    // Remove any previous canvas.
    heroArt.querySelectorAll(".neural-canvas").forEach(item => {
      item.remove();
    });

    // Hide the original orbit illustration.
    heroArt.querySelectorAll(
      ".orbit, .core, .orbit-label"
    ).forEach(item => {
      item.style.setProperty("display", "none", "important");
    });

    const canvas = document.createElement("canvas");

    canvas.className = "neural-canvas";
    canvas.setAttribute("aria-hidden", "true");

    heroArt.style.position = "relative";

    const canvasStyles = {
      display: "block",
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      zIndex: "20",
      pointerEvents: "none",
      margin: "0",
      padding: "0"
    };

    Object.entries(canvasStyles).forEach(([property, value]) => {
      canvas.style.setProperty(property, value, "important");
    });

    heroArt.prepend(canvas);

    const ctx = canvas.getContext("2d");

    if (ctx) {
      const CONFIG = {
        nodeCount: 260,
        hubCount: 6,
        neighbours: 5,
        signalCount: 48,
        ambientCount: 100,

        rotationSpeed: 0.00055,
        perspective: 760,
        sphereScale: 0.79
      };

      let width = 0;
      let height = 0;
      let centerX = 0;
      let centerY = 0;
      let radius = 0;
      let dpr = 1;

      let nodes = [];
      let edges = [];
      let signals = [];
      let ambient = [];
      let hubs = [];

      let animationId = null;
      let running = false;
      let previousTime = 0;

      let rotation = 0;
      let tilt = -0.12;

      let targetPointerX = 0;
      let targetPointerY = 0;
      let pointerX = 0;
      let pointerY = 0;

      const random = (min, max) => {
        return min + Math.random() * (max - min);
      };

      /* ---------------------------------------------------
         SPHERICAL NEURAL STRUCTURE
         --------------------------------------------------- */

      function createNetwork() {
        nodes = [];
        edges = [];
        signals = [];
        ambient = [];
        hubs = [];

        const goldenAngle =
          Math.PI * (3 - Math.sqrt(5));

        // Create six neural hub locations.
        for (let i = 0; i < CONFIG.hubCount; i++) {
          const y =
            1 - (i / (CONFIG.hubCount - 1)) * 2;

          const ring = Math.sqrt(1 - y * y);

          const angle =
            i * goldenAngle + random(-0.4, 0.4);

          hubs.push({
            x: Math.cos(angle) * ring * 0.78,
            y: y * 0.78,
            z: Math.sin(angle) * ring * 0.78,
            strength: random(0.7, 1),
            phase: random(0, Math.PI * 2),
            nodeIndices: [],
            projected: null
          });
        }

        // Create nodes on an irregular spherical surface.
        for (let i = 0; i < CONFIG.nodeCount; i++) {
          const y =
            1 - (i / (CONFIG.nodeCount - 1)) * 2;

          const ring = Math.sqrt(1 - y * y);
          const angle = i * goldenAngle;

          let x = Math.cos(angle) * ring;
          let z = Math.sin(angle) * ring;

          // Find the closest neural hub.
          const nearestHub = hubs.reduce(
            (best, hub) => {
              const distance =
                (x - hub.x) ** 2 +
                (y - hub.y) ** 2 +
                (z - hub.z) ** 2;

              return distance < best.distance
                ? { hub, distance }
                : best;
            },
            {
              hub: hubs[0],
              distance: Infinity
            }
          );

          // Subtle density variation.
          const attraction =
            Math.random() > 0.55 ? 0.08 : 0.015;

          x +=
            (nearestHub.hub.x - x) * attraction;

          z +=
            (nearestHub.hub.z - z) * attraction;

          const length = Math.hypot(x, y, z) || 1;

          x /= length;
          const normalizedY = y / length;
          z /= length;

          const surfaceDepth = random(0.78, 1.04);

          nodes.push({
            x: x * surfaceDepth,
            y: normalizedY * surfaceDepth,
            z: z * surfaceDepth,

            originalX: x * surfaceDepth,
            originalY: normalizedY * surfaceDepth,
            originalZ: z * surfaceDepth,

            vx: random(-0.0003, 0.0003),
            vy: random(-0.0003, 0.0003),
            vz: random(-0.0003, 0.0003),

            size: random(0.45, 1.35),
            brightness: random(0.25, 0.85),
            phase: random(0, Math.PI * 2),

            px: 0,
            py: 0,
            depth: 0,
            scale: 1
          });
        }

        /* -------------------------------------------------
           CREATE NEURAL FIBRES
           ------------------------------------------------- */

        const edgeMap = new Set();

        function addEdge(a, b) {
          if (a === b) return;

          const first = Math.min(a, b);
          const second = Math.max(a, b);

          const key = `${first}-${second}`;

          if (edgeMap.has(key)) return;

          edgeMap.add(key);

          edges.push({
            a: first,
            b: second,
            strength: random(0.25, 0.85),
            phase: random(0, Math.PI * 2)
          });
        }

        // Connect nearby neurons.
        for (let i = 0; i < nodes.length; i++) {
          const nearest = [];

          for (let j = 0; j < nodes.length; j++) {
            if (i === j) continue;

            const dx = nodes[i].x - nodes[j].x;
            const dy = nodes[i].y - nodes[j].y;
            const dz = nodes[i].z - nodes[j].z;

            const distance =
              dx * dx + dy * dy + dz * dz;

            nearest.push({
              index: j,
              distance
            });
          }

          nearest.sort((a, b) => {
            return a.distance - b.distance;
          });

          for (
            let k = 0;
            k < Math.min(CONFIG.neighbours, nearest.length);
            k++
          ) {
            if (nearest[k].distance < 0.15) {
              addEdge(i, nearest[k].index);
            }
          }
        }

        /* -------------------------------------------------
           CONNECT REAL NEURONS TO HUBS
           ------------------------------------------------- */

        hubs.forEach(hub => {
          const nearest = nodes
            .map((node, index) => ({
              index,
              distance:
                (node.x - hub.x) ** 2 +
                (node.y - hub.y) ** 2 +
                (node.z - hub.z) ** 2
            }))
            .sort((a, b) => {
              return a.distance - b.distance;
            })
            .slice(0, 14);

          hub.nodeIndices = nearest.map(item => item.index);
        });

        /* -------------------------------------------------
           ELECTRICAL SIGNALS
           ------------------------------------------------- */

        for (let i = 0; i < CONFIG.signalCount; i++) {
          signals.push({
            edge: Math.floor(Math.random() * edges.length),
            progress: Math.random(),
            speed: random(0.002, 0.0045),
            length: random(0.07, 0.18),
            intensity: random(0.45, 1)
          });
        }

        /* -------------------------------------------------
           AMBIENT PARTICLES
           ------------------------------------------------- */

        for (let i = 0; i < CONFIG.ambientCount; i++) {
          ambient.push({
            angle: random(0, Math.PI * 2),
            distance: random(0.88, 1.28),
            height: random(-0.95, 0.95),
            size: random(0.35, 1.2),
            alpha: random(0.12, 0.55),
            speed: random(-0.0002, 0.0002),
            phase: random(0, Math.PI * 2)
          });
        }
      }

      /* ---------------------------------------------------
         RESIZE CANVAS
         --------------------------------------------------- */

      function resizeCanvas() {
        const rect = heroArt.getBoundingClientRect();

        width = Math.max(1, rect.width);
        height = Math.max(1, rect.height);

        dpr = Math.min(
          window.devicePixelRatio || 1,
          2
        );

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        centerX = width / 2;
        centerY = height / 2;

        radius = Math.min(width, height) * 0.46;

        createNetwork();
        projectNodes();
        drawFrame(0, 0);
      }

      /* ---------------------------------------------------
         3D ROTATION AND PERSPECTIVE
         --------------------------------------------------- */

      function projectPoint(x, y, z) {
        const cosY = Math.cos(rotation);
        const sinY = Math.sin(rotation);

        const rotatedX =
          x * cosY - z * sinY;

        const rotatedZ =
          x * sinY + z * cosY;

        const cosX = Math.cos(tilt);
        const sinX = Math.sin(tilt);

        const rotatedY =
          y * cosX - rotatedZ * sinX;

        const finalZ =
          y * sinX + rotatedZ * cosX;

        const perspective =
          CONFIG.perspective /
          (CONFIG.perspective + finalZ * radius * 0.7);

        return {
          x:
            centerX +
            rotatedX * radius *
            CONFIG.sphereScale * perspective,

          y:
            centerY +
            rotatedY * radius *
            CONFIG.sphereScale * perspective,

          depth: finalZ,
          scale: perspective
        };
      }

      function projectNodes() {
        nodes.forEach(node => {
          const projected = projectPoint(
            node.x,
            node.y,
            node.z
          );

          node.px = projected.x;
          node.py = projected.y;
          node.depth = projected.depth;
          node.scale = projected.scale;
        });

        hubs.forEach(hub => {
          hub.projected = projectPoint(
            hub.x,
            hub.y,
            hub.z
          );
        });
      }

      /* ---------------------------------------------------
         NATURAL NODE MOVEMENT
         --------------------------------------------------- */

      function updateNodes(delta, time) {
        const step = Math.min(delta, 2);

        pointerX +=
          (targetPointerX - pointerX) * 0.025;

        pointerY +=
          (targetPointerY - pointerY) * 0.025;

        rotation += CONFIG.rotationSpeed * step;

        tilt = -0.12 + pointerY * 0.11;

        nodes.forEach(node => {
          const drift =
            Math.sin(
              time * 0.0004 + node.phase
            ) * 0.000025;

          node.x += (node.vx + drift) * step;
          node.y += node.vy * step;
          node.z += node.vz * step;

          node.x +=
            (node.originalX - node.x) * 0.0012;

          node.y +=
            (node.originalY - node.y) * 0.0012;

          node.z +=
            (node.originalZ - node.z) * 0.0012;
        });

        projectNodes();
      }

      /* ---------------------------------------------------
         ATMOSPHERIC BACKGROUND
         --------------------------------------------------- */

      function drawAtmosphere() {
        const glow = ctx.createRadialGradient(
          centerX - radius * 0.12,
          centerY - radius * 0.12,
          radius * 0.05,
          centerX,
          centerY,
          radius * 1.1
        );

        glow.addColorStop(
          0,
          "rgba(0,229,155,0.10)"
        );

        glow.addColorStop(
          0.45,
          "rgba(0,229,155,0.035)"
        );

        glow.addColorStop(
          1,
          "rgba(0,229,155,0)"
        );

        ctx.fillStyle = glow;

        ctx.fillRect(
          centerX - radius * 1.2,
          centerY - radius * 1.2,
          radius * 2.4,
          radius * 2.4
        );
      }

      /* ---------------------------------------------------
         HUD RINGS AND SEGMENTED MARKINGS
         --------------------------------------------------- */

      function drawHUD(time) {
        const outerRadius = radius * 0.99;
        const innerRadius = radius * 0.91;

        // Outer ring.
        ctx.beginPath();

        ctx.arc(
          centerX,
          centerY,
          outerRadius,
          0,
          Math.PI * 2
        );

        ctx.strokeStyle = "rgba(0,229,155,0.18)";
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Inner guide ring.
        ctx.beginPath();

        ctx.arc(
          centerX,
          centerY,
          innerRadius,
          0,
          Math.PI * 2
        );

        ctx.strokeStyle = "rgba(0,229,155,0.10)";
        ctx.lineWidth = 0.7;
        ctx.stroke();

        // Segmented circular markings.
        for (let i = 0; i < 100; i++) {
          const angle =
            (i / 100) * Math.PI * 2 +
            time * 0.000025;

          const major = i % 10 === 0;
          const medium = i % 5 === 0;

          const start = outerRadius;

          const end =
            start - (major ? 12 : medium ? 7 : 3);

          ctx.beginPath();

          ctx.moveTo(
            centerX + Math.cos(angle) * start,
            centerY + Math.sin(angle) * start
          );

          ctx.lineTo(
            centerX + Math.cos(angle) * end,
            centerY + Math.sin(angle) * end
          );

          ctx.strokeStyle = major
            ? "rgba(0,229,155,0.8)"
            : "rgba(0,229,155,0.28)";

          ctx.lineWidth = major ? 1.6 : 0.7;
          ctx.stroke();
        }

        // Moving HUD arcs.
        for (let i = 0; i < 4; i++) {
          const start =
            time * 0.00012 + i * Math.PI / 2;

          ctx.beginPath();

          ctx.arc(
            centerX,
            centerY,
            outerRadius + 5,
            start,
            start + 0.38
          );

          ctx.strokeStyle = "rgba(0,229,155,0.8)";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }

      /* ---------------------------------------------------
         AMBIENT PARTICLES
         --------------------------------------------------- */

      function drawAmbient(time, delta) {
        ambient.forEach(particle => {
          particle.angle += particle.speed * delta;

          const x =
            centerX +
            Math.cos(particle.angle) *
            radius * particle.distance;

          const y =
            centerY +
            Math.sin(particle.angle) *
            radius * particle.distance *
            particle.height;

          const flicker =
            0.7 +
            Math.sin(
              time * 0.001 + particle.phase
            ) * 0.3;

          ctx.beginPath();

          ctx.arc(
            x,
            y,
            particle.size,
            0,
            Math.PI * 2
          );

          ctx.fillStyle =
            `rgba(68,235,174,${particle.alpha * flicker})`;

          ctx.fill();
        });
      }

      /* ---------------------------------------------------
         NEURAL FIBRES
         --------------------------------------------------- */

      function drawFibres(time) {
        edges.forEach(edge => {
          const a = nodes[edge.a];
          const b = nodes[edge.b];

          const depth = (a.depth + b.depth) / 2;

          const visibility = Math.max(
            0.12,
            Math.min(1, 0.68 + depth * 0.55)
          );

          const pulse =
            0.88 +
            Math.sin(
              time * 0.0007 + edge.phase
            ) * 0.12;

          const opacity =
            edge.strength *
            visibility *
            pulse *
            0.36;

          if (opacity < 0.025) return;

          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(b.px, b.py);

          ctx.strokeStyle =
            `rgba(68,220,165,${opacity})`;

          ctx.lineWidth =
            0.35 + Math.max(0, depth) * 0.3;

          ctx.stroke();
        });
      }

      /* ---------------------------------------------------
         HUB CONNECTIONS
         --------------------------------------------------- */

      function drawHubConnections() {
        hubs.forEach(hub => {
          const p = hub.projected;

          hub.nodeIndices.forEach(index => {
            const node = nodes[index];

            const depth = (p.depth + node.depth) / 2;

            const opacity = Math.max(
              0.08,
              Math.min(0.45, 0.28 + depth * 0.16)
            );

            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(node.px, node.py);

            ctx.strokeStyle =
              `rgba(88,245,190,${opacity})`;

            ctx.lineWidth = 0.65;
            ctx.stroke();
          });
        });
      }

      /* ---------------------------------------------------
         ELECTRICAL SIGNAL TRAILS
         --------------------------------------------------- */

      function drawSignals(delta) {
        signals.forEach(signal => {
          const edge = edges[signal.edge];

          if (!edge) return;

          const a = nodes[edge.a];
          const b = nodes[edge.b];

          const progress = signal.progress;

          const x =
            a.px + (b.px - a.px) * progress;

          const y =
            a.py + (b.py - a.py) * progress;

          const tailProgress = Math.max(
            0,
            progress - signal.length
          );

          const tailX =
            a.px + (b.px - a.px) * tailProgress;

          const tailY =
            a.py + (b.py - a.py) * tailProgress;

          const gradient = ctx.createLinearGradient(
            tailX,
            tailY,
            x,
            y
          );

          gradient.addColorStop(
            0,
            "rgba(0,229,155,0)"
          );

          gradient.addColorStop(
            0.65,
            `rgba(0,229,155,${signal.intensity * 0.5})`
          );

          gradient.addColorStop(
            1,
            `rgba(220,255,240,${signal.intensity})`
          );

          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(x, y);

          ctx.strokeStyle = gradient;
          ctx.lineWidth = 1.15;
          ctx.stroke();

          signal.progress += signal.speed * delta;

          if (signal.progress >= 1) {
            signal.progress = 0;

            signal.edge = Math.floor(
              Math.random() * edges.length
            );
          }
        });
      }

      /* ---------------------------------------------------
         NEURON BODIES
         --------------------------------------------------- */

      function drawNeurons(time) {
        const sortedNodes = [...nodes].sort(
          (a, b) => a.depth - b.depth
        );

        sortedNodes.forEach(node => {
          const depth = Math.max(
            0.2,
            Math.min(1, 0.65 + node.depth * 0.5)
          );

          const size = node.size * node.scale;

          const activity =
            0.82 +
            Math.sin(
              time * 0.001 + node.phase
            ) * 0.18;

          const alpha =
            node.brightness * depth * activity;

          ctx.beginPath();

          ctx.arc(
            node.px,
            node.py,
            size,
            0,
            Math.PI * 2
          );

          ctx.fillStyle =
            `rgba(142,238,197,${alpha})`;

          ctx.fill();

          if (node.brightness > 0.72 && depth > 0.6) {
            ctx.beginPath();

            ctx.arc(
              node.px,
              node.py,
              size * 2.1,
              0,
              Math.PI * 2
            );

            ctx.fillStyle =
              `rgba(0,229,155,${alpha * 0.14})`;

            ctx.fill();
          }
        });
      }

      /* ---------------------------------------------------
         BRIGHT NEURAL HUBS
         --------------------------------------------------- */

      function drawHubs(time) {
        hubs.forEach(hub => {
          const p = hub.projected;

          if (p.depth < -0.8) return;

          const pulse =
            0.78 +
            Math.sin(
              time * 0.0015 + hub.phase
            ) * 0.22;

          const size = 3.1 * p.scale;

          const glow = ctx.createRadialGradient(
            p.x,
            p.y,
            0,
            p.x,
            p.y,
            27 * p.scale
          );

          glow.addColorStop(
            0,
            `rgba(224,255,240,${0.8 * pulse})`
          );

          glow.addColorStop(
            0.15,
            `rgba(0,255,170,${0.4 * pulse})`
          );

          glow.addColorStop(
            1,
            "rgba(0,229,155,0)"
          );

          ctx.beginPath();

          ctx.arc(
            p.x,
            p.y,
            27 * p.scale,
            0,
            Math.PI * 2
          );

          ctx.fillStyle = glow;
          ctx.fill();

          ctx.beginPath();

          ctx.arc(
            p.x,
            p.y,
            size,
            0,
            Math.PI * 2
          );

          ctx.fillStyle = "#d9fff0";
          ctx.fill();
        });
      }

      /* ---------------------------------------------------
         COMPLETE FRAME
         --------------------------------------------------- */

      function drawFrame(time, delta) {
        ctx.clearRect(0, 0, width, height);

        // Clip the neural structure to a circular viewport.
        ctx.save();

        ctx.beginPath();

        ctx.arc(
          centerX,
          centerY,
          radius,
          0,
          Math.PI * 2
        );

        ctx.clip();

        drawAtmosphere();
        drawAmbient(time, delta);
        drawFibres(time);
        drawHubConnections();
        drawSignals(delta);
        drawNeurons(time);
        drawHubs(time);

        ctx.restore();

        // Draw HUD around the sphere.
        drawHUD(time);
      }

      /* ---------------------------------------------------
         CONTINUOUS ANIMATION
         --------------------------------------------------- */

      function animate(time) {
        if (!running || document.hidden) {
          stopAnimation();
          return;
        }

        const delta = previousTime
          ? Math.min((time - previousTime) / 16.67, 2)
          : 1;

        previousTime = time;

        updateNodes(delta, time);
        drawFrame(time, delta);

        animationId = requestAnimationFrame(animate);
      }

      function startAnimation() {
        if (running || document.hidden) return;

        running = true;
        previousTime = 0;

        animationId = requestAnimationFrame(animate);

        console.info(
          "[PRASAD.DEV] Cinematic neural connectome active."
        );
      }

      function stopAnimation() {
        running = false;

        if (animationId !== null) {
          cancelAnimationFrame(animationId);
          animationId = null;
        }
      }

      /* ---------------------------------------------------
         MOUSE RESPONSE
         --------------------------------------------------- */

      heroArt.addEventListener("pointermove", event => {
        const rect = heroArt.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        targetPointerX =
          ((event.clientX - rect.left) / rect.width - 0.5) * 2;

        targetPointerY =
          ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      });

      heroArt.addEventListener("pointerleave", () => {
        targetPointerX = 0;
        targetPointerY = 0;
      });

      /* ---------------------------------------------------
         INITIALIZE
         --------------------------------------------------- */

      resizeCanvas();

      if ("ResizeObserver" in window) {
        const resizeObserver = new ResizeObserver(() => {
          resizeCanvas();
        });

        resizeObserver.observe(heroArt);
      } else {
        window.addEventListener("resize", resizeCanvas, {
          passive: true
        });
      }

      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          stopAnimation();
        } else {
          startAnimation();
        }
      });

      startAnimation();
    }
  }

  /* =======================================================
     05. CONTACT FORM
     ======================================================= */

  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async event => {
      event.preventDefault();

      const submitButton = contactForm.querySelector(
        'button[type="submit"]'
      );

      const originalHTML = submitButton
        ? submitButton.innerHTML
        : "";

      const endpoint = contactForm.getAttribute("action");

      formStatus.textContent = "";
      formStatus.classList.remove("error");

      if (
        !endpoint ||
        endpoint.includes("YOUR_FORM_ID") ||
        !endpoint.startsWith("https://formspree.io/")
      ) {
        formStatus.textContent =
          "Contact form setup is pending. Please email officialprasaddev@gmail.com for now.";

        formStatus.classList.add("error");
        return;
      }

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
      }

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: new FormData(contactForm),
          headers: {
            Accept: "application/json"
          }
        });

        let result = {};

        try {
          result = await response.json();
        } catch {
          result = {};
        }

        if (response.ok) {
          formStatus.textContent =
            "Your message has been sent successfully. Thank you for reaching out!";

          contactForm.reset();
        } else {
          formStatus.textContent =
            result.errors?.map(error => error.message).join(" ") ||
            "Unable to send your message. Please try again.";

          formStatus.classList.add("error");
        }
      } catch {
        formStatus.textContent =
          "Network error. Please check your connection or email me directly.";

        formStatus.classList.add("error");
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = originalHTML;
        }
      }
    });
  }

  /* =======================================================
     06. DEMO BUTTONS
     ======================================================= */

  document.querySelectorAll(".demo-test").forEach(button => {
    button.addEventListener("click", () => {
      const originalText = button.textContent;

      button.textContent = "200 OK \u2713";

      window.setTimeout(() => {
        button.textContent = originalText;
      }, 1400);
    });
  });

});
