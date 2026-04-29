/* ============================================
   Particle System - Floating Neural Network
   ============================================ */

class ParticleSystem {
  constructor() {
    this.canvas = document.getElementById('particleCanvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: null, y: null, radius: 150 };
    this.particleCount = window.innerWidth < 768 ? 40 : 80;
    this.connectionDistance = 120;
    this.colors = ['#6c63ff', '#00d4ff', '#ff6b9d', '#a78bfa'];

    this.init();
    this.animate();
    this.addListeners();
  }

  init() {
    this.resize();
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push(this.createParticle());
    }
  }

  createParticle() {
    return {
      x: Math.random() * this.canvas.width,
      y: Math.random() * this.canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 2 + 1,
      color: this.colors[Math.floor(Math.random() * this.colors.length)],
      opacity: Math.random() * 0.5 + 0.2,
      pulseSpeed: Math.random() * 0.02 + 0.01,
      pulsePhase: Math.random() * Math.PI * 2
    };
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  addListeners() {
    window.addEventListener('resize', () => {
      this.resize();
      this.particleCount = window.innerWidth < 768 ? 40 : 80;
    });

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    window.addEventListener('mouseout', () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });
  }

  drawParticle(p, time) {
    const pulse = Math.sin(time * p.pulseSpeed + p.pulsePhase) * 0.3 + 0.7;
    this.ctx.beginPath();
    this.ctx.arc(p.x, p.y, p.size * pulse, 0, Math.PI * 2);
    this.ctx.fillStyle = p.color;
    this.ctx.globalAlpha = p.opacity * pulse;
    this.ctx.fill();
    this.ctx.globalAlpha = 1;
  }

  drawConnections() {
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.connectionDistance) {
          const opacity = (1 - distance / this.connectionDistance) * 0.15;
          this.ctx.beginPath();
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.strokeStyle = `rgba(108, 99, 255, ${opacity})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.stroke();
        }
      }
    }
  }

  updateParticle(p) {
    // Mouse interaction
    if (this.mouse.x !== null && this.mouse.y !== null) {
      const dx = this.mouse.x - p.x;
      const dy = this.mouse.y - p.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < this.mouse.radius) {
        const force = (this.mouse.radius - distance) / this.mouse.radius;
        p.vx -= (dx / distance) * force * 0.02;
        p.vy -= (dy / distance) * force * 0.02;
      }
    }

    p.x += p.vx;
    p.y += p.vy;

    // Damping
    p.vx *= 0.999;
    p.vy *= 0.999;

    // Boundaries
    if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;

    p.x = Math.max(0, Math.min(this.canvas.width, p.x));
    p.y = Math.max(0, Math.min(this.canvas.height, p.y));
  }

  animate() {
    const time = Date.now();
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.drawConnections();

    this.particles.forEach(p => {
      this.updateParticle(p);
      this.drawParticle(p, time);
    });

    requestAnimationFrame(() => this.animate());
  }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  new ParticleSystem();
});
