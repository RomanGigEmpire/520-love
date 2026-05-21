// ============================================
// 520浪漫网页 - 主程序入口
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // 初始化视频背景
    const videoBg = new VideoBackground(CONFIG);
    
    // 初始化粒子系统
    const particleSystem = new ParticleSystem();
    
    // 初始化其他模块
    const timeline = new Timeline(CONFIG);
    const musicPlayer = new MusicPlayer(CONFIG);
    const gallery = new Gallery(CONFIG);
    const guestbook = new Guestbook(CONFIG);
    const surprise = new Surprise(CONFIG, particleSystem);
    
    // 初始化主程序
    const app = new LoveApp(CONFIG, particleSystem);
    app.init();
});

class LoveApp {
    constructor(config, particleSystem) {
        this.config = config;
        this.particleSystem = particleSystem;
        this.introScreen = document.getElementById('intro-screen');
        this.mainContent = document.getElementById('main-content');
        this.hasEntered = false;
    }
    
    init() {
        this.bindIntroEvents();
        this.initCountdown();
        this.initTypewriter();
        this.initScrollEffects();
        this.updateCoupleDisplay();
    }
    
    // 开场动画交互
    bindIntroEvents() {
        // 点击、按键或触摸进入
        const enterHandler = () => {
            if (this.hasEntered) return;
            this.hasEntered = true;
            this.enterMainContent();
        };
        
        this.introScreen.addEventListener('click', enterHandler);
        document.addEventListener('keydown', enterHandler);
        this.introScreen.addEventListener('touchstart', enterHandler);
    }
    
    enterMainContent() {
        // 停止开场动画
        this.particleSystem.stopIntro();
        
        // 隐藏开场屏幕
        this.introScreen.classList.add('hidden');
        
        // 显示主内容
        setTimeout(() => {
            this.mainContent.classList.add('visible');
            document.body.style.overflow = 'auto';
            
            // 尝试播放音乐
            const musicToggle = document.getElementById('music-toggle');
            if (musicToggle) {
                musicToggle.click();
            }
        }, 500);
    }
    
    // 更新情侣显示
    updateCoupleDisplay() {
        const name1 = this.config.couple?.name1 || '小明';
        const name2 = this.config.couple?.name2 || '小红';
        
        // 更新标题
        const heroTitle = document.querySelector('.hero h1');
        if (heroTitle) {
            heroTitle.textContent = `${name1} ❤️ ${name2}`;
        }
        
        // 更新名字显示
        const namesHeart = document.querySelector('.names-heart');
        if (namesHeart) {
            namesHeart.innerHTML = `${name1} <span class="heart">❤️</span> ${name2}`;
        }
        
        // 更新logo
        const logo = document.querySelector('.logo');
        if (logo) {
            logo.textContent = `${name1} & ${name2}`;
        }
        
        // 更新情书落款
        const letterContent = document.querySelector('.letter-content');
        if (letterContent && this.config.loveLetter) {
            let content = this.config.loveLetter.content;
            content = content.replace('{ name1 }', name1);
            content = content.replace('{ name2 }', name2);
            this.typewriterText = content;
        }
        
        // 计算在一起的天数
        this.updateTogetherDays();
    }
    
    updateTogetherDays() {
        // 优先使用配置中的天数（适用于网恋等特殊情况）
        const configDays = this.config.couple?.daysTogether;
        if (configDays) {
            const dateDisplay = document.querySelector('.date-display');
            if (dateDisplay) {
                dateDisplay.textContent = `我们在一起 ${configDays} 天啦 💕`;
            }
            return;
        }
        
        // 否则自动计算
        const togetherSince = this.config.couple?.togetherSince;
        if (!togetherSince) return;
        
        const start = new Date(togetherSince);
        const now = new Date();
        const days = Math.floor((now - start) / (1000 * 60 * 60 * 24));
        
        const dateDisplay = document.querySelector('.date-display');
        if (dateDisplay) {
            dateDisplay.textContent = `我们在一起 ${days} 天啦 💕`;
        }
    }
    
    // 打字机效果
    initTypewriter() {
        const letterContent = document.querySelector('.letter-content');
        if (!letterContent || !this.typewriterText) return;
        
        let charIndex = 0;
        letterContent.innerHTML = '<span class="typing-cursor"></span>';
        
        const typeNextChar = () => {
            if (charIndex < this.typewriterText.length) {
                const char = this.typewriterText[charIndex];
                letterContent.insertBefore(
                    document.createTextNode(char),
                    letterContent.lastElementChild
                );
                charIndex++;
                
                // 随机打字速度，模拟真实打字
                const delay = Math.random() * 50 + 30;
                setTimeout(typeNextChar, delay);
            } else {
                // 打字完成，移除光标
                setTimeout(() => {
                    const cursor = letterContent.querySelector('.typing-cursor');
                    if (cursor) cursor.remove();
                }, 1000);
            }
        };
        
        // 使用 Intersection Observer 在可见时开始打字
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && charIndex === 0) {
                    setTimeout(typeNextChar, 500);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(letterContent);
    }
    
    // 倒计时
    initCountdown() {
        const container = document.getElementById('countdown-container');
        if (!container) return;
        
        const nextDate = this.config.nextAnniversary?.date;
        if (!nextDate) return;
        
        const target = new Date(nextDate + 'T00:00:00');
        
        const updateTimer = () => {
            const now = new Date();
            const diff = target - now;
            
            if (diff <= 0) {
                container.innerHTML = '<div class="countdown-item"><span class="countdown-number">🎉</span><span class="countdown-label">纪念日到了！</span></div>';
                return;
            }
            
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);
            
            container.innerHTML = `
                <div class="countdown-item">
                    <span class="countdown-number">${days}</span>
                    <span class="countdown-label">天</span>
                </div>
                <div class="countdown-item">
                    <span class="countdown-number">${hours.toString().padStart(2, '0')}</span>
                    <span class="countdown-label">时</span>
                </div>
                <div class="countdown-item">
                    <span class="countdown-number">${minutes.toString().padStart(2, '0')}</span>
                    <span class="countdown-label">分</span>
                </div>
                <div class="countdown-item">
                    <span class="countdown-number">${seconds.toString().padStart(2, '0')}</span>
                    <span class="countdown-label">秒</span>
                </div>
            `;
        };
        
        updateTimer();
        setInterval(updateTimer, 1000);
        
        // 更新标题和描述
        const title = document.querySelector('.countdown-title');
        const desc = document.querySelector('.countdown-desc');
        if (title) title.textContent = this.config.nextAnniversary.title || '下一个纪念日';
        if (desc) desc.textContent = this.config.nextAnniversary.description || '';
    }
    
    // 滚动效果
    initScrollEffects() {
        // 导航栏滚动效果
        const navbar = document.querySelector('.navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar?.classList.add('scrolled');
            } else {
                navbar?.classList.remove('scrolled');
            }
        });
        
        // 平滑滚动到锚点
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        
        // 通用淡入效果
        const fadeElements = document.querySelectorAll('.section');
        const fadeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });
        
        fadeElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            fadeObserver.observe(el);
        });
    }
}

// 生成海报功能
function generatePoster() {
    const name1 = CONFIG.couple?.name1 || '小明';
    const name2 = CONFIG.couple?.name2 || '小红';
    
    // 创建 canvas
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    
    // 渐变背景
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#FF6B9D');
    gradient.addColorStop(0.5, '#9B59B6');
    gradient.addColorStop(1, '#1a1a2e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 绘制装饰性爱心
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    for (let i = 0; i < 20; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const size = Math.random() * 50 + 20;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // 标题
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 80px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('520 告白日', canvas.width / 2, 200);
    
    // 名字
    ctx.font = 'bold 120px "Segoe UI", sans-serif';
    ctx.fillText(`${name1} ❤️ ${name2}`, canvas.width / 2, 500);
    
    // 在一起天数
    const togetherSince = CONFIG.couple?.togetherSince;
    if (togetherSince) {
        const start = new Date(togetherSince);
        const now = new Date();
        const days = Math.floor((now - start) / (1000 * 60 * 60 * 24));
        
        ctx.font = '60px "Segoe UI", sans-serif';
        ctx.fillText(`我们在一起 ${days} 天`, canvas.width / 2, 700);
    }
    
    // 分隔线
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(200, 800);
    ctx.lineTo(880, 800);
    ctx.stroke();
    
    // 告白文字
    ctx.font = '50px "Segoe UI", sans-serif';
    ctx.fillText('我爱你', canvas.width / 2, 950);
    ctx.font = '40px "Segoe UI", sans-serif';
    ctx.fillText('I Love You', canvas.width / 2, 1020);
    ctx.fillText('Je t\'aime', canvas.width / 2, 1080);
    
    // 日期
    const date = new Date().toLocaleDateString('zh-CN');
    ctx.font = '40px "Segoe UI", sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillText(date, canvas.width / 2, 1700);
    
    // 底部文字
    ctx.font = '35px "Segoe UI", sans-serif';
    ctx.fillText('愿我们的爱情永远甜蜜', canvas.width / 2, 1800);
    
    // 下载图片
    const link = document.createElement('a');
    link.download = `520-${name1}-${name2}.png`;
    link.href = canvas.toDataURL();
    link.click();
    
    // 显示提示
    showToast('海报已生成并下载！');
}

// 显示提示
function showToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 15px 30px;
        border-radius: 30px;
        font-size: 16px;
        z-index: 10000;
        animation: fadeInUp 0.3s ease;
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}
