// ============================================
// 520浪漫网页 - 惊喜彩蛋模块
// ============================================

class Surprise {
    constructor(config, particleSystem) {
        this.config = config;
        this.particleSystem = particleSystem;
        this.btn = document.getElementById('surprise-btn');
        this.surprises = [
            () => this.balloonSurprise(),
            () => this.loveRainSurprise(),
            () => this.messageSurprise(),
            () => this.fireworkSurprise(),
            () => this.confettiSurprise()
        ];
        this.init();
    }
    
    init() {
        if (!this.btn) return;
        this.bindEvents();
    }
    
    bindEvents() {
        this.btn.addEventListener('click', () => {
            this.triggerRandomSurprise();
        });
    }
    
    triggerRandomSurprise() {
        const randomIndex = Math.floor(Math.random() * this.surprises.length);
        this.surprises[randomIndex]();
        
        // 按钮动画
        this.btn.style.transform = 'scale(0.9)';
        setTimeout(() => {
            this.btn.style.transform = '';
        }, 150);
    }
    
    // 惊喜1：气球升起
    balloonSurprise() {
        const colors = ['#FF6B9D', '#FFD700', '#9B59B6', '#E74C3C', '#3498DB', '#2ECC71'];
        const messages = ['我爱你', '520', '❤️', '💕', '永远爱你', '你是我的唯一'];
        
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const balloon = document.createElement('div');
                const isMessage = Math.random() > 0.5;
                
                if (isMessage) {
                    balloon.textContent = messages[Math.floor(Math.random() * messages.length)];
                    balloon.style.cssText = `
                        position: fixed;
                        font-size: 24px;
                        font-weight: bold;
                        color: ${colors[Math.floor(Math.random() * colors.length)]};
                        left: ${Math.random() * 90 + 5}vw;
                        bottom: -100px;
                        z-index: 9999;
                        pointer-events: none;
                        text-shadow: 0 2px 10px rgba(0,0,0,0.2);
                    `;
                } else {
                    balloon.textContent = '🎈';
                    balloon.style.cssText = `
                        position: fixed;
                        font-size: ${Math.random() * 30 + 40}px;
                        left: ${Math.random() * 90 + 5}vw;
                        bottom: -100px;
                        z-index: 9999;
                        pointer-events: none;
                        filter: drop-shadow(0 4px 8px rgba(0,0,0,0.2));
                    `;
                }
                
                document.body.appendChild(balloon);
                
                const duration = Math.random() * 4 + 6;
                const sway = Math.random() * 100 - 50;
                
                balloon.animate([
                    { transform: 'translateX(0) translateY(0) rotate(0deg)' },
                    { transform: `translateX(${sway}px) translateY(-120vh) rotate(${Math.random() * 20 - 10}deg)` }
                ], {
                    duration: duration * 1000,
                    easing: 'ease-out'
                }).onfinish = () => balloon.remove();
            }, i * 200);
        }
        
        this.showNotification('🎈 爱意升空！');
    }
    
    // 惊喜2：爱心雨
    loveRainSurprise() {
        const emojis = ['❤️', '💖', '💕', '💗', '💓', '💝', '💘', '💞'];
        
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const love = document.createElement('div');
                love.textContent = emojis[Math.floor(Math.random() * emojis.length)];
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
                    { transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`, opacity: 0.3 }
                ], {
                    duration: Math.random() * 3 + 3,
                    easing: 'linear'
                }).onfinish = () => love.remove();
            }, i * 80);
        }
        
        this.showNotification('💕 爱心雨来袭！');
    }
    
    // 惊喜3：告白消息
    messageSurprise() {
        const messages = [
            { text: '你是我生命中最美的遇见', color: '#FF6B9D' },
            { text: '每一天都因你而精彩', color: '#9B59B6' },
            { text: '愿与你共度余生', color: '#E74C3C' },
            { text: '爱你，不止520', color: '#FFD700' },
            { text: '你是我的唯一', color: '#FF6B9D' }
        ];
        
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        messages.forEach((msg, i) => {
            setTimeout(() => {
                const el = document.createElement('div');
                el.textContent = msg.text;
                el.style.cssText = `
                    position: fixed;
                    font-size: 28px;
                    font-weight: bold;
                    color: ${msg.color};
                    text-shadow: 0 2px 20px ${msg.color}80;
                    left: 50%;
                    top: 50%;
                    transform: translate(-50%, -50%);
                    z-index: 9999;
                    pointer-events: none;
                    white-space: nowrap;
                `;
                document.body.appendChild(el);
                
                el.animate([
                    { transform: 'translate(-50%, -50%) scale(0)', opacity: 0 },
                    { transform: 'translate(-50%, -50%) scale(1.2)', opacity: 1, offset: 0.3 },
                    { transform: `translate(-50%, -50%) scale(1) translateY(-${100 + i * 50}px)`, opacity: 0 }
                ], {
                    duration: 2500,
                    easing: 'ease-out'
                }).onfinish = () => el.remove();
            }, i * 400);
        });
        
        this.showNotification('💌 甜蜜告白！');
    }
    
    // 惊喜4：烟花盛宴
    fireworkSurprise() {
        const colors = ['#FF6B9D', '#FFD700', '#9B59B6', '#E74C3C', '#3498DB', '#2ECC71', '#FFA500'];
        
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const x = Math.random() * window.innerWidth * 0.8 + window.innerWidth * 0.1;
                const y = Math.random() * window.innerHeight * 0.5 + window.innerHeight * 0.1;
                this.createFirework(x, y, colors);
            }, i * 300);
        }
        
        this.showNotification('🎆 烟花绽放！');
    }
    
    createFirework(x, y, colors) {
        const particleCount = 40;
        
        for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 / particleCount) * i;
            const velocity = Math.random() * 6 + 4;
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 6px;
                height: 6px;
                background: ${color};
                border-radius: 50%;
                left: ${x}px;
                top: ${y}px;
                z-index: 9998;
                pointer-events: none;
                box-shadow: 0 0 10px ${color};
            `;
            document.body.appendChild(particle);
            
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${vx * 30}px, ${vy * 30 + 100}px) scale(0)`, opacity: 0 }
            ], {
                duration: 1500,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => particle.remove();
        }
        
        // 心形烟花
        this.createHeartFirework(x, y, colors);
    }
    
    createHeartFirework(x, y, colors) {
        const scale = 4;
        const points = 40;
        
        for (let i = 0; i < points; i++) {
            const t = (Math.PI * 2 / points) * i;
            const hx = 16 * Math.pow(Math.sin(t), 3) * scale;
            const hy = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) * scale;
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 8px;
                height: 8px;
                background: ${color};
                border-radius: 50%;
                left: ${x}px;
                top: ${y}px;
                z-index: 9998;
                pointer-events: none;
                box-shadow: 0 0 15px ${color};
            `;
            document.body.appendChild(particle);
            
            particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${hx}px, ${hy}px) scale(0.5)`, opacity: 0.5 }
            ], {
                duration: 2000,
                easing: 'ease-out'
            }).onfinish = () => particle.remove();
        }
    }
    
    // 惊喜5：彩纸飘落
    confettiSurprise() {
        const colors = ['#FF6B9D', '#FFD700', '#9B59B6', '#E74C3C', '#3498DB', '#2ECC71'];
        
        for (let i = 0; i < 100; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.cssText = `
                    position: fixed;
                    width: ${Math.random() * 10 + 5}px;
                    height: ${Math.random() * 10 + 5}px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    left: ${Math.random() * 100}vw;
                    top: -20px;
                    z-index: 9999;
                    pointer-events: none;
                    border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                `;
                document.body.appendChild(confetti);
                
                const rotation = Math.random() * 720 - 360;
                const duration = Math.random() * 3 + 3;
                
                confetti.animate([
                    { 
                        transform: `translateY(0) rotate(0deg)`,
                        opacity: 1 
                    },
                    { 
                        transform: `translateY(${window.innerHeight + 50}px) rotate(${rotation}deg)`,
                        opacity: 0.3 
                    }
                ], {
                    duration: duration * 1000,
                    easing: 'linear'
                }).onfinish = () => confetti.remove();
            }, i * 30);
        }
        
        this.showNotification('🎉 庆祝时刻！');
    }
    
    showNotification(text) {
        const notification = document.createElement('div');
        notification.textContent = text;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #FF6B9D, #9B59B6);
            color: white;
            padding: 15px 30px;
            border-radius: 50px;
            font-size: 16px;
            font-weight: 600;
            z-index: 10000;
            box-shadow: 0 10px 30px rgba(255, 107, 157, 0.4);
            animation: fadeInUp 0.5s ease;
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transition = 'opacity 0.3s';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Surprise;
}
