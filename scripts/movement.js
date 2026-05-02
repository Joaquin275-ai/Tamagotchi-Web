export class Movement {
  constructor(containerEl, spriteEl) {
    this.container = containerEl;
    this.sprite    = spriteEl;
    this.x = 50;
    this.y = 55;
    this.dx = 0;
    this.dy = 0;
    this.speed = 0.08;
    this.paused = false;
    this._pickTarget();
    this._loop();
  }
  _pickTarget() {
    this.targetX = 10 + Math.random() * 80;
    this.targetY = 35 + Math.random() * 40;
    this.waitTime = 1500 + Math.random() * 3000;
    this.waiting  = false;
  }
  _loop() {
    const step = () => {
      if (!this.paused) {
        this._move();
        this._applyPosition();
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  _move() {
    if (this.waiting) return;
    const dx = this.targetX - this.x;
    const dy = this.targetY - this.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 0.5) {
      this.waiting = true;
      this.sprite.classList.remove('flip');
      setTimeout(() => {
        this.waiting = false;
        this._pickTarget();
      }, this.waitTime);
      return;
    }
    const norm = dist > 0 ? 1 / dist : 0;
    this.x += dx * norm * this.speed;
    this.y += dy * norm * this.speed;
    if (dx < 0) {
      this.sprite.classList.add('flip');
    } else {
      this.sprite.classList.remove('flip');
    }
  }
  _applyPosition() {
    this.sprite.style.left = `${this.x}%`;
    this.sprite.style.top  = `${this.y}%`;
  }
  pause()  { this.paused = true;  }
  resume() { this.paused = false; }
  center() {
    this.x = 50;
    this.y = 55;
    this._applyPosition();
    this.pause();
    setTimeout(() => this.resume(), 2000);
  }
}
