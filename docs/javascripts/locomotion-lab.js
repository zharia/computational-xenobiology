(() => {
  "use strict";

  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

  function initLab() {
    const root = document.getElementById("cx-locomotion-lab");
    if (!root || root.dataset.initialised) return;
    root.dataset.initialised = "true";

    const $ = (id) => root.querySelector("#" + id);
    const read = (id) => Number($(id).value);
    const output = (id, value) => { const node = $(id); if (node) node.textContent = value; };
    const canvas = (id) => {
      const element = $(id);
      return element ? { element, ctx: element.getContext("2d") } : null;
    };
    const colors = {
      ink: "#182a35",
      blue: "#4d829d",
      copper: "#c28b70",
      pale: "#dce8ed",
      muted: "#718087"
    };
    const walk = canvas("cx-lab-walk");
    const squirmer = canvas("cx-lab-squirmer");
    const granular = canvas("cx-lab-granular");
    if (!walk?.ctx || !squirmer?.ctx || !granular?.ctx) return;

    let running = !motionPreference.matches;
    let phase = 0;
    let last = 0;
    let raf = 0;

    function line(ctx, points, color = colors.ink, width = 2) {
      ctx.beginPath();
      points.forEach((point, index) => {
        if (index) ctx.lineTo(point[0], point[1]);
        else ctx.moveTo(point[0], point[1]);
      });
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    }

    function clear(ctx) {
      ctx.clearRect(0, 0, 720, 260);
      ctx.fillStyle = "#f8f6ef";
      ctx.fillRect(0, 0, 720, 260);
    }

    function drawWalk(time) {
      const ctx = walk.ctx;
      const frequency = read("cx-walk-frequency");
      const offset = read("cx-walk-phase") * Math.PI / 180;
      clear(ctx);
      line(ctx, [[40, 220], [680, 220]], "#aeb9b5", 2);
      const cx = 360;
      const hipY = 92;
      ctx.beginPath();
      ctx.arc(cx, hipY, 22, 0, Math.PI * 2);
      ctx.fillStyle = colors.blue;
      ctx.fill();
      line(ctx, [[cx, hipY + 20], [cx, hipY + 76]], colors.ink, 8);

      for (let index = 0; index < 2; index++) {
        const angle = 2 * Math.PI * frequency * time + index * offset;
        const swing = Math.sin(angle);
        const lift = Math.max(0, Math.cos(angle)) * 27;
        const hipX = cx + (index ? 10 : -10);
        const kneeX = hipX + swing * 31;
        const kneeY = 158 - lift * 0.25;
        const footX = hipX + swing * 54;
        const footY = 218 - lift;
        const color = index ? colors.copper : colors.blue;
        line(ctx, [[hipX, hipY + 76], [kneeX, kneeY], [footX, footY]], color, 8);
        ctx.beginPath();
        ctx.arc(footX, footY, 6, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
      ctx.fillStyle = colors.muted;
      ctx.font = "12px system-ui";
      ctx.fillText("Schematic · no contact dynamics", 22, 28);
      output("cx-walk-readout", "Phase offset " + read("cx-walk-phase") + "° · " + frequency.toFixed(1) + " Hz · kinematic only");
    }

    function drawSquirmer() {
      const ctx = squirmer.ctx;
      const b1 = read("cx-squirmer-b1");
      const beta = read("cx-squirmer-beta");
      const b2 = b1 * beta;
      clear(ctx);
      const cx = 360;
      const cy = 132;
      const radius = 48;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = colors.pale;
      ctx.fill();
      ctx.strokeStyle = colors.ink;
      ctx.lineWidth = 2;
      ctx.stroke();

      const speed = 2 * b1 / 3;
      const direction = Math.sign(speed) || 1;
      line(ctx, [[cx - direction * 100, cy - 83], [cx + direction * 100, cy - 83]], colors.muted, 1);
      for (let index = 0; index < 24; index++) {
        const theta = 2 * Math.PI * index / 24;
        const x = cx + radius * Math.cos(theta);
        const y = cy + radius * Math.sin(theta);
        const tangentX = -Math.sin(theta);
        const tangentY = Math.cos(theta);
        const slip = b1 * Math.sin(theta) + b2 * Math.sin(theta) * Math.cos(theta);
        const magnitude = Math.min(34, Math.abs(slip) * 13);
        const sign = Math.sign(slip);
        line(ctx, [[x, y], [x + tangentX * magnitude * sign, y + tangentY * magnitude * sign]], colors.copper, 2);
      }
      line(ctx, [[cx, cy], [cx + direction * speed * 65, cy]], colors.blue, 4);
      ctx.fillStyle = colors.ink;
      ctx.font = "13px system-ui";
      ctx.fillText("Prescribed tangential surface slip", 22, 28);
      ctx.fillStyle = colors.blue;
      ctx.fillText("Swimming direction", 520, 28);
      const kind = Math.abs(beta) < 0.05 ? "neutral stresslet" : beta < 0 ? "pusher-like" : "puller-like";
      output("cx-squirmer-readout", "U = 2B₁/3 = " + speed.toFixed(3) + " (normalised) · " + kind + " · B₂ = " + b2.toFixed(2));
    }

    function granularVelocity(amplitude, ratio) {
      const samples = 400;
      const waveNumber = 2 * Math.PI;
      const ds = 1 / samples;
      let forceAtZero = 0;
      let dragCoefficient = 0;
      for (let index = 0; index < samples; index++) {
        const s = (index + 0.5) * ds;
        const slope = amplitude * waveNumber * Math.cos(waveNumber * s);
        const transverseVelocity = -amplitude * waveNumber * Math.cos(waveNumber * s);
        const norm = Math.hypot(1, slope);
        const tangentX = 1 / norm;
        const tangentY = slope / norm;
        const normalX = -tangentY;
        const normalY = tangentX;
        const tangentVelocity = transverseVelocity * tangentY;
        const normalVelocity = transverseVelocity * normalY;
        const forceX = -tangentVelocity * tangentX - ratio * normalVelocity * normalX;
        forceAtZero += forceX * ds;
        dragCoefficient += (tangentX * tangentX + ratio * normalX * normalX) * ds;
      }
      return -forceAtZero / Math.max(dragCoefficient, 1e-9);
    }

    function drawGranular(time) {
      const ctx = granular.ctx;
      const amplitude = read("cx-granular-amplitude");
      const ratio = read("cx-granular-ratio");
      clear(ctx);
      for (let row = 0; row < 8; row++) {
        for (let column = 0; column < 22; column++) {
          const x = 28 + column * 31 + (row % 2) * 14;
          const y = 34 + row * 27;
          ctx.beginPath();
          ctx.arc(x, y, 2 + ((column * row) % 3), 0, Math.PI * 2);
          ctx.fillStyle = "#b8b4a8";
          ctx.fill();
        }
      }
      const points = [];
      for (let index = 0; index <= 160; index++) {
        const s = index / 160;
        points.push([90 + s * 540, 130 + Math.sin(2 * Math.PI * s - time * 2) * amplitude * 220]);
      }
      line(ctx, points, colors.copper, 5);
      ctx.fillStyle = colors.ink;
      ctx.font = "13px system-ui";
      ctx.fillText("Travelling body wave · schematic granular bed", 22, 20);
      const velocity = granularVelocity(amplitude, ratio);
      output("cx-granular-readout", "Reduced-order force-balance proxy = " + velocity.toFixed(3) + " (dimensionless; illustrative only).");
    }

    function updateLabels() {
      output("cx-walk-frequency-value", read("cx-walk-frequency").toFixed(1) + " Hz");
      output("cx-walk-phase-value", read("cx-walk-phase") + "°");
      output("cx-squirmer-b1-value", read("cx-squirmer-b1").toFixed(1));
      output("cx-squirmer-beta-value", read("cx-squirmer-beta").toFixed(1));
      output("cx-granular-amplitude-value", read("cx-granular-amplitude").toFixed(2));
      output("cx-granular-ratio-value", read("cx-granular-ratio").toFixed(1));
      drawWalk(phase);
      drawSquirmer();
      drawGranular(phase);
    }

    function frame(timestamp) {
      if (!running) {
        raf = 0;
        return;
      }
      const delta = Math.min(0.05, (timestamp - last) / 1000 || 0);
      last = timestamp;
      phase += delta;
      drawWalk(phase);
      drawGranular(phase);
      raf = window.requestAnimationFrame(frame);
    }

    function startAnimation() {
      if (running && !raf) raf = window.requestAnimationFrame(frame);
    }

    root.querySelectorAll('input[type="range"]').forEach((element) => {
      element.addEventListener("input", updateLabels);
    });

    const walkToggle = root.querySelector('[data-cx-action="walk-toggle"]');
    if (walkToggle) {
      walkToggle.addEventListener("click", (event) => {
        running = !running;
        event.currentTarget.textContent = running ? "Pause" : "Resume";
        startAnimation();
      });
    }

    root.querySelector('[data-cx-action="walk-reset"]')?.addEventListener("click", () => {
      $("cx-walk-frequency").value = 1.5;
      $("cx-walk-phase").value = 180;
      phase = 0;
      updateLabels();
    });
    root.querySelector('[data-cx-action="squirmer-reset"]')?.addEventListener("click", () => {
      $("cx-squirmer-b1").value = 1;
      $("cx-squirmer-beta").value = 0;
      updateLabels();
    });
    root.querySelector('[data-cx-action="granular-reset"]')?.addEventListener("click", () => {
      $("cx-granular-amplitude").value = 0.2;
      $("cx-granular-ratio").value = 2;
      updateLabels();
    });

    updateLabels();
    if (walkToggle) walkToggle.textContent = running ? "Pause" : "Resume";
    startAnimation();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLab, { once: true });
  } else {
    initLab();
  }
  if (typeof document$ !== "undefined" && document$ && typeof document$.subscribe === "function") {
    document$.subscribe(initLab);
  }
})();