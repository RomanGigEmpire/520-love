// ============================================
// 520浪漫网页 - 时光轴模块
// ============================================

class Timeline {
    constructor(config) {
        this.config = config;
        this.container = document.getElementById('timeline-container');
        this.init();
    }
    
    init() {
        if (!this.container) return;
        this.render();
        this.observeVisibility();
    }
    
    render() {
        const timeline = this.config.timeline || [];
        
        timeline.forEach((item, index) => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.innerHTML = `
                <div class="timeline-icon">${item.icon || '💕'}</div>
                <div class="timeline-content">
                    <div class="timeline-date">${this.formatDate(item.date)}</div>
                    <h3 class="timeline-title">${item.title}</h3>
                    <p class="timeline-desc">${item.description}</p>
                </div>
            `;
            this.container.appendChild(timelineItem);
        });
        
        // 添加"未来"节点
        const futureItem = document.createElement('div');
        futureItem.className = 'timeline-item';
        futureItem.innerHTML = `
            <div class="timeline-icon">💍</div>
            <div class="timeline-content">
                <div class="timeline-date">未来</div>
                <h3 class="timeline-title">我们的故事继续...</h3>
                <p class="timeline-desc">每一个明天，都因为有你而充满期待。让我们一起书写更多美好的回忆。</p>
            </div>
        `;
        this.container.appendChild(futureItem);
    }
    
    formatDate(dateStr) {
        const date = new Date(dateStr);
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate();
        const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
        const weekday = weekdays[date.getDay()];
        return `${year}年${month}月${day}日 ${weekday}`;
    }
    
    observeVisibility() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        });
        
        document.querySelectorAll('.timeline-item').forEach(item => {
            observer.observe(item);
        });
    }
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Timeline;
}
