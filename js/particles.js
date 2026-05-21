// ============================================
// 520浪漫网页 - 粒子效果系统
// 包含：开场爱心粒子、花瓣雨、烟花、星空
// ============================================

class ParticleSystem {
    constructor() {
        this.introCanvas = document.getElementById('intro-canvas');
        this.petalsCanvas = document.getElementById('petals-canvas');
        this.starsCanvas = document.getElementById('stars-canvas');
        
        this.introCtx = this.introCanvas?.getContext('2d');
        this.petalsCtx = this.petalsCanvas?.getContext('2d');
        this.starsCtx = this.starsCanvas?.getContext('2d');
        
        this.particles = [];
        this.petals = [];
        this.stars = [];
        this.fireworks = [];
        
        this.animationId = null;
        this.isIntroActive = true;
        
        this.init();
    }
    
    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
        
        // 初始化开场粒子
        if (this.introCanvas) {
            this.initIntroParticles();
            this.animateIntro();
        }
        
        // 初始化花瓣
        if (this.petalsCanvas) {
            this.initPetals();
            this.animatePetals();
        }
        
        // 初始化星空
        if (this.starsCanvas) {
            this.initStars();
            this.animateStars();
        }
        
        // 点击烟花效果
        document.addEventListener('click', (e) => {
            if (!this.isIntroActive) {
                this.createFirework(e.clientX, e.clientY);
            }
        });
    }
    
    resize() {
        if (this.introCanvas) {
            this.introCanvas.width = window.innerWidth;
            this.introCanvas.height = window.innerHeight;
        }
        if (this.petalsCanvas) {
            this.petalsCanvas.width = window.innerWidth;
            this.petalsCanvas.height = window.innerHeight;
        }
        if (this.starsCanvas) {
            this.starsCanvas.width = window.innerWidth;
            this.starsCanvas.height = window.innerHeight;
        }
    }
    
    // ========== 开场爱心粒子 ==========
    initIntroParticles() {
        const particleCount = 100;
        const centerX = this.introCanvas.width / 2;
        const centerY = this.introCanvas.height / 2;
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.introCanvas.width,
                y: Math.random() * this.introCanvas.height,
                targetX: centerX,
                targetY: centerY,
                size: Math.random() * 5 + 2,
                speed: Math.random() * 2 + 1,
                color: this.getRandomColor(),
                angle: Math.random() * Math.PI * 2,
                heartOffset: Math.random() * Math.PI * 2
            });
        }
    }
    
    getRandomColor() {
        const colors = ['#FF6B9D', '#FFD700', '#9B59B6', '#E74C3C', '#FFB6C1', '#FFA500'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    getHeartPosition(t, scale = 1) {
        // 爱心曲线方程
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
        return {
            x: x * scale + this.introCanvas.width / 2,
            y: y * scale + this.introCanvas.height / 2 - 50
        };
    }
    
    animateIntro() {
        if (!this.isIntroActive) return;
        
        this.introCtx.clearRect(0, 0, this.introCanvas.width, this.introCanvas.height);
        
        const time = Date.now() * 0.001;
        
        this.particles.forEach((p, i) => {
            // 计算爱心轨迹目标位置
            const heartPos = this.getHeartPosition(p.heartOffset + time * 0.5, 8);
            
            // 向目标移动
            const dx = heartPos.x - p.x;
            const dy = heartPos.y - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist > 5) {
                p.x += (dx / dist) * p.speed;
                p.y += (dy / dist) * p.speed;
            }
            
            // 绘制爱心粒子
            this.drawHeart(this.introCtx, p.x, p.y, p.size, p.color);
        });
        
        this.animationId = requestAnimationFrame(() => this.animateIntro());
    }
    
    drawHeart(ctx, x, y, size, color) {
        ctx.save();
        ctx.translate(x, y);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, -size);
        ctx.bezierCurveTo(size, -size, size, size/2, 0, size);
        ctx.bezierCurveTo(-size, size/2, -size, -size, 0, -size);
        ctx.fill();
        ctx.restore();
    }
    
    stopIntro() {
        this.isIntroActive = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }
    
    // ========== 花瓣雨 ==========
    initPetals() {
        const petalCount = 30;
        for (let i = 0; i < petalCount; i++) {
            this.petals.push(this.createPetal());
        }
    }
    
    createPetal() {
        const shapes = ['🌸', '🌺', '🌹', '💕', '💖', '💗'];
        return {
            x: Math.random() * this.petalsCanvas.width,
            y: Math.random() * this.petalsCanvas.height - this.petalsCanvas.height,
            size: Math.random() * 20 + 15,
            speed: Math.random() * 1 + 0.5,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 2,
            shape: shapes[Math.floor(Math.random() * shapes.length)],
            opacity: Math.random() * 0.5 + 0.3,
            sway: Math.random() * 2,
            swaySpeed: Math.random() * 0.02 + 0.01
        };
    }
    
    animatePetals() {
        this.petalsCtx.clearRect(0, 0, this.petalsCanvas.width, this.petalsCanvas.height);
        
        const time = Date.now() * 0.001;
        
        this.petals.forEach(p => {
            // 更新位置
            p.y += p.speed;
            p.rotation += p.rotationSpeed;
            p.x += Math.sin(time * p.swaySpeed + p.sway) * 0.5;
            
            // 重置超出屏幕的花瓣
            if (p.y > this.petalsCanvas.height + 50) {
                Object.assign(p, this.createPetal());
                p.y = -50;
            }
            
            // 绘制花瓣
            this.petalsCtx.save();
            this.petalsCtx.globalAlpha = p.opacity;
            this.petalsCtx.translate(p.x, p.y);
            this.petalsCtx.rotate(p.rotation * Math.PI / 180);
            this.petalsCtx.font = `${p.size}px Arial`;
            this.petalsCtx.textAlign = 'center';
            this.petalsCtx.textBaseline = 'middle';
            this.petalsCtx.fillText(p.shape, 0, 0);
            this.petalsCtx.restore();
        });
        
        requestAnimationFrame(() => this.animatePetals());
    }
    
    // ========== 星空背景 ==========
    initStars() {
        const starCount = 150;
        for (let i = 0; i < starCount; i++) {
            this.stars.push({
                x: Math.random() * this.starsCanvas.width,
                y: Math.random() * this.starsCanvas.height,
                size: Math.random() * 2 + 0.5,
                opacity: Math.random(),
                twinkleSpeed: Math.random() * 0.02 + 0.01,
                color: Math.random() > 0.8 ? '#FF6B9D' : '#FFFFFF'
            });
        }
    }
    
    animateStars() {
        this.starsCtx.clearRect(0, 0, this.starsCanvas.width, this.starsCanvas.height);
        
        this.stars.forEach(star => {
            // 闪烁效果
            star.opacity += star.twinkleSpeed;
            if (star.opacity > 1 || star.opacity < 0.2) {
                star.twinkleSpeed = -star.twinkleSpeed;
            }
            
            // 绘制星星
            this.starsCtx.save();
            this.starsCtx.globalAlpha = star.opacity;
            this.starsCtx.fillStyle = star.color;
            this.starsCtx.beginPath();
            this.starsCtx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            this.starsCtx.fill();
            
            // 星光十字效果
            if (star.size > 1.5) {
                this.starsCtx.strokeStyle = star.color;
                this.starsCtx.lineWidth = 0.5;
                this.starsCtx.beginPath();
                this.starsCtx.moveTo(star.x - star.size * 2, star.y);
                this.starsCtx.lineTo(star.x + star.size * 2, star.y);
                this.starsCtx.moveTo(star.x, star.y - star.size * 2);
                this.starsCtx.lineTo(star.x, star.y + star.size * 2);
                this.starsCtx.stroke();
            }
            
            this.starsCtx.restore();
        });
        
        requestAnimationFrame(() => this.animateStars());
    }
    
    // ========== 烟花效果 ==========
    createFirework(x, y) {
        const particleCount = 30;
        const colors = ['#FF6B9D', '#FFD700', '#9B59B6', '#E74C3C', '#FFB6C1', '#FFA500', '#00CED1'];
        
        for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 / particleCount) * i;
            const velocity = Math.random() * 5 + 3;
            
            this.fireworks.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity,
                life: 1,
                decay: Math.random() * 0.02 + 0.01,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 4 + 2,
                canvas: 'petals'
            });
        }
        
        // 添加心形烟花
        this.createHeartFirework(x, y);
    }
    
    createHeartFirework(x, y) {
        const scale = 3;
        const points = 30;
        const colors = ['#FF6B9D', '#E74C3C', '#FFB6C1'];
        
        for (let i = 0; i < points; i++) {
            const t = (Math.PI * 2 / points) * i;
            const hx = 16 * Math.pow(Math.sin(t), 3) * scale;
            const hy = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) * scale;
            
            this.fireworks.push({
                x: x,
                y: y,
                vx: hx * 0.1,
                vy: hy * 0.1,
                life: 1.5,
                decay: 0.015,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: 5,
                canvas: 'petals',
                isHeart: true
            });
        }
    }
    
    animateFireworks() {
        for (let i = this.fireworks.length - 1; i >= 0; i--) {
            const p = this.fireworks[i];
            
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // 重力
            p.life -= p.decay;
            
            if (p.life <= 0) {
                this.fireworks.splice(i, 1);
                continue;
            }
            
            // 绘制烟花粒子
            this.petalsCtx.save();
            this.petalsCtx.globalAlpha = p.life;
            this.petalsCtx.fillStyle = p.color;
            this.petalsCtx.shadowBlur = 10;
            this.petalsCtx.shadowColor = p.color;
            this.petalsCtx.beginPath();
            this.petalsCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.petalsCtx.fill();
            this.petalsCtx.restore();
        }
        
        if (this.fireworks.length > 0) {
            requestAnimationFrame(() => this.animateFireworks());
        }
    }
    
    // 惊喜效果 - 气球升起
    createBalloons() {
        const colors = ['#FF6B9D', '#FFD700', '#9B59B6', '#E74C3C', '#3498DB', '#2ECC71'];
        const balloonCount = 20;
        
        for (let i = 0; i < balloonCount; i++) {
            setTimeout(() => {
                const balloon = document.createElement('div');
                balloon.innerHTML = '🎈';
                balloon.style.cssText = `
                    position: fixed;
                    font-size: ${Math.random() * 30 + 30}px;
                    left: ${Math.random() * 100}vw;
                    bottom: -100px;
                    z-index: 9999;
                    pointer-events: none;
                    filter: drop-shadow(0 4px 8px rgba(0,0,0,0.2));
                `;
                document.body.appendChild(balloon);
                
                // 动画
                const duration = Math.random() * 5 + 5;
                const sway = Math.random() * 100 - 50;
                balloon.animate([
                    { transform: 'translateX(0) translateY(0) rotate(0deg)' },
                    { transform: `translateX(${sway}px) translateY(-120vh) rotate(${Math.random() * 30 - 15}deg)` }
                ], {
                    duration: duration * 1000,
                    easing: 'ease-out'
                }).onfinish = () => balloon.remove();
            }, i * 200);
        }
    }
    
    // 惊喜效果 - 满屏爱心
    createLoveRain() {
        const loveEmojis = ['❤️', '💖', '💕', '💗', '💓', '💝'];
        const count = 50;
        
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const love = document.createElement('div');
                love.textContent = loveEmojis[Math.floor(Math.random() * loveEmojis.length)];
                love.style.cssText = `
                    position: fixed;
                    font-size: ${Math.random() * 20 + 20}px;
                    left: ${Math.random() * 100}vw;
                    top: -50px;
                    z-index: 9999;
                    pointer-events: none;
                `;
                document.body.appendChild(love);
                
                love.animate([
                    { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                    { transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
                ], {
                    duration: Math.random() * 3 + 3,
                    easing: 'linear'
                }).onfinish = () => love.remove();
            }, i * 100);
        }
    }
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ParticleSystem;
}
