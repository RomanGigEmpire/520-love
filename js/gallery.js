// ============================================
// 520浪漫网页 - 照片墙模块
// ============================================

class Gallery {
    constructor(config) {
        this.config = config;
        this.container = document.getElementById('gallery-container');
        this.lightbox = null;
        this.init();
    }
    
    init() {
        if (!this.container) return;
        this.render();
        this.createLightbox();
        this.bindEvents();
    }
    
    render() {
        const photos = this.config.photos || [];
        
        photos.forEach((photo, index) => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            item.dataset.index = index;
            item.innerHTML = `
                <img src="${photo.url}" alt="${photo.caption}" loading="lazy">
                <div class="gallery-like" data-liked="false"></div>
                <div class="gallery-overlay">
                    <div class="gallery-caption">${photo.caption}</div>
                    <div class="gallery-date">${photo.date}</div>
                </div>
            `;
            this.container.appendChild(item);
        });
    }
    
    createLightbox() {
        this.lightbox = document.createElement('div');
        this.lightbox.className = 'lightbox';
        this.lightbox.innerHTML = `
            <span class="lightbox-close">&times;</span>
            <img src="" alt="">
        `;
        document.body.appendChild(this.lightbox);
        
        // 关闭事件
        this.lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
            this.closeLightbox();
        });
        
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) {
                this.closeLightbox();
            }
        });
    }
    
    bindEvents() {
        // 图片点击放大
        this.container.addEventListener('click', (e) => {
            const item = e.target.closest('.gallery-item');
            if (item && !e.target.closest('.gallery-like')) {
                const index = item.dataset.index;
                const photo = this.config.photos[index];
                this.openLightbox(photo.url);
            }
        });
        
        // 点赞功能
        this.container.addEventListener('click', (e) => {
            const likeBtn = e.target.closest('.gallery-like');
            if (likeBtn) {
                this.toggleLike(likeBtn);
            }
        });
        
        // 键盘事件
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeLightbox();
            }
        });
    }
    
    toggleLike(btn) {
        const isLiked = btn.dataset.liked === 'true';
        btn.dataset.liked = !isLiked;
        btn.classList.toggle('liked', !isLiked);
        
        // 创建爱心飘动效果
        if (!isLiked) {
            this.createFloatingHeart(btn);
        }
    }
    
    createFloatingHeart(element) {
        const rect = element.getBoundingClientRect();
        const heart = document.createElement('div');
        heart.textContent = '❤️';
        heart.style.cssText = `
            position: fixed;
            font-size: 24px;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top}px;
            pointer-events: none;
            z-index: 10000;
        `;
        document.body.appendChild(heart);
        
        heart.animate([
            { transform: 'translate(-50%, 0) scale(1)', opacity: 1 },
            { transform: 'translate(-50%, -100px) scale(1.5)', opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        }).onfinish = () => heart.remove();
    }
    
    openLightbox(src) {
        const img = this.lightbox.querySelector('img');
        img.src = src;
        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    closeLightbox() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Gallery;
}
