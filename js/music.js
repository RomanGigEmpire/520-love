// ============================================
// 520浪漫网页 - 音乐播放器模块
// ============================================

class MusicPlayer {
    constructor(config) {
        this.config = config;
        this.audio = null;
        this.isPlaying = false;
        this.toggleBtn = document.getElementById('music-toggle');
        this.visualizer = document.getElementById('music-visualizer');
        
        this.init();
    }
    
    init() {
        if (!this.config.music || !this.config.music.url) {
            console.log('No music configured');
            return;
        }
        
        this.createAudio();
        this.bindEvents();
        this.createVisualizer();
    }
    
    createAudio() {
        this.audio = new Audio(this.config.music.url);
        this.audio.loop = true;
        this.audio.volume = 0.5;
        
        // 预加载
        this.audio.load();
    }
    
    createVisualizer() {
        if (!this.visualizer) return;
        
        // 创建音波条
        for (let i = 0; i < 5; i++) {
            const bar = document.createElement('div');
            bar.className = 'visualizer-bar';
            bar.style.animationPlayState = 'paused';
            this.visualizer.appendChild(bar);
        }
    }
    
    bindEvents() {
        if (!this.toggleBtn) return;
        
        this.toggleBtn.addEventListener('click', () => {
            this.toggle();
        });
        
        // 页面可见性变化时处理
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && this.isPlaying) {
                this.audio.pause();
            } else if (!document.hidden && this.isPlaying) {
                this.audio.play().catch(() => {});
            }
        });
    }
    
    toggle() {
        if (!this.audio) return;
        
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }
    
    play() {
        this.audio.play().then(() => {
            this.isPlaying = true;
            this.updateUI();
        }).catch(err => {
            console.log('Audio play failed:', err);
            // 显示提示
            this.showTooltip('点击页面任意处开启音乐');
        });
    }
    
    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.updateUI();
    }
    
    updateUI() {
        if (!this.toggleBtn) return;
        
        if (this.isPlaying) {
            this.toggleBtn.innerHTML = '❤️';
            this.toggleBtn.classList.add('playing');
            this.visualizer?.classList.add('active');
            
            // 启动音波动画
            document.querySelectorAll('.visualizer-bar').forEach(bar => {
                bar.style.animationPlayState = 'running';
            });
        } else {
            this.toggleBtn.innerHTML = '🎵';
            this.toggleBtn.classList.remove('playing');
            this.visualizer?.classList.remove('active');
            
            // 暂停音波动画
            document.querySelectorAll('.visualizer-bar').forEach(bar => {
                bar.style.animationPlayState = 'paused';
            });
        }
    }
    
    showTooltip(message) {
        const tooltip = document.createElement('div');
        tooltip.textContent = message;
        tooltip.style.cssText = `
            position: fixed;
            bottom: 100px;
            right: 20px;
            background: rgba(0,0,0,0.8);
            color: white;
            padding: 10px 20px;
            border-radius: 20px;
            font-size: 14px;
            z-index: 10000;
            animation: fadeInUp 0.3s ease;
        `;
        document.body.appendChild(tooltip);
        
        setTimeout(() => {
            tooltip.style.opacity = '0';
            tooltip.style.transition = 'opacity 0.3s';
            setTimeout(() => tooltip.remove(), 300);
        }, 3000);
    }
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MusicPlayer;
}
