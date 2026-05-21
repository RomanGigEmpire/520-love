// ============================================
// 520浪漫网页 - 视频背景模块
// ============================================

class VideoBackground {
    constructor(config) {
        this.config = config.videoBackground;
        this.video = null;
        this.init();
    }
    
    init() {
        if (!this.config || !this.config.enabled) return;
        this.createVideoElement();
        this.bindEvents();
    }
    
    createVideoElement() {
        // 创建视频容器
        const videoContainer = document.createElement('div');
        videoContainer.className = 'video-background';
        videoContainer.innerHTML = `
            <video 
                id="bg-video"
                autoplay 
                muted 
                loop 
                playsinline
                poster="${this.config.poster || ''}"
                style="opacity: ${this.config.opacity || 0.3}"
            >
                <source src="${this.config.url}" type="video/mp4">
                ${this.config.fallbackUrl ? `<source src="${this.config.fallbackUrl}" type="video/mp4">` : ''}
            </video>
            <div class="video-overlay"></div>
        `;
        
        // 插入到 body 最前面
        document.body.insertBefore(videoContainer, document.body.firstChild);
        
        this.video = document.getElementById('bg-video');
        
        // 处理视频加载失败
        this.video.addEventListener('error', () => {
            console.log('Video failed to load, using fallback');
            videoContainer.style.display = 'none';
        });
    }
    
    bindEvents() {
        if (!this.video) return;
        
        // 页面可见性变化时暂停/播放
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.video.pause();
            } else {
                this.video.play().catch(() => {});
            }
        });
        
        // 用户首次交互后尝试播放（某些浏览器需要）
        const playOnInteraction = () => {
            this.video.play().catch(() => {});
            document.removeEventListener('click', playOnInteraction);
            document.removeEventListener('touchstart', playOnInteraction);
        };
        
        document.addEventListener('click', playOnInteraction);
        document.addEventListener('touchstart', playOnInteraction);
    }
    
    // 切换视频播放/暂停
    toggle() {
        if (!this.video) return;
        
        if (this.video.paused) {
            this.video.play();
        } else {
            this.video.pause();
        }
    }
    
    // 设置透明度
    setOpacity(value) {
        if (this.video) {
            this.video.style.opacity = value;
        }
    }
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = VideoBackground;
}
