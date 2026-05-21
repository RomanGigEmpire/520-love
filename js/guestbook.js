// ============================================
// 520浪漫网页 - 留言板模块
// ============================================

class Guestbook {
    constructor(config) {
        this.config = config.guestbook;
        this.messages = this.loadMessages();
        this.container = null;
        this.init();
    }
    
    init() {
        if (!this.config || !this.config.enabled) return;
        this.render();
        this.bindEvents();
        this.displayMessages();
    }
    
    render() {
        // 创建留言板容器
        const section = document.createElement('section');
        section.id = 'guestbook';
        section.className = 'section guestbook-section';
        section.innerHTML = `
            <h2 class="section-title">${this.config.title || '爱的留言板'}</h2>
            <p class="section-subtitle">${this.config.subtitle || '留下你的祝福，见证我们的爱情'}</p>
            
            <div class="guestbook-container">
                <div class="guestbook-form">
                    <div class="form-group">
                        <input type="text" id="guest-name" placeholder="你的名字" maxlength="20">
                    </div>
                    <div class="form-group">
                        <textarea id="guest-message" placeholder="${this.config.placeholder || '写下你的祝福...'}" maxlength="${this.config.maxLength || 200}"></textarea>
                        <div class="char-count"><span id="char-count">0</span>/${this.config.maxLength || 200}</div>
                    </div>
                    <button class="submit-btn" id="submit-message">
                        <span>💌</span> 发送祝福
                    </button>
                </div>
                
                <div class="guestbook-messages" id="messages-container">
                    <div class="messages-flow" id="messages-flow"></div>
                </div>
            </div>
        `;
        
        // 插入到照片墙之后、倒计时之前
        const gallerySection = document.getElementById('gallery');
        if (gallerySection) {
            gallerySection.after(section);
        } else {
            document.querySelector('main').appendChild(section);
        }
        
        this.container = section;
    }
    
    bindEvents() {
        const submitBtn = document.getElementById('submit-message');
        const nameInput = document.getElementById('guest-name');
        const messageInput = document.getElementById('guest-message');
        const charCount = document.getElementById('char-count');
        
        // 字数统计
        messageInput?.addEventListener('input', () => {
            charCount.textContent = messageInput.value.length;
        });
        
        // 提交留言
        submitBtn?.addEventListener('click', () => {
            this.submitMessage();
        });
        
        // 回车提交
        messageInput?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.submitMessage();
            }
        });
    }
    
    loadMessages() {
        // 从 localStorage 加载
        const saved = localStorage.getItem('520-guestbook-messages');
        let messages = saved ? JSON.parse(saved) : [];
        
        // 合并预设留言
        if (this.config.presetMessages && messages.length === 0) {
            messages = [...this.config.presetMessages];
        }
        
        return messages;
    }
    
    saveMessages() {
        localStorage.setItem('520-guestbook-messages', JSON.stringify(this.messages));
    }
    
    submitMessage() {
        const nameInput = document.getElementById('guest-name');
        const messageInput = document.getElementById('guest-message');
        
        const name = nameInput.value.trim() || '匿名';
        const message = messageInput.value.trim();
        
        if (!message) {
            this.showNotification('请写下你的祝福 ❤️', 'warning');
            return;
        }
        
        const newMessage = {
            name: name,
            message: message,
            time: new Date().toLocaleString('zh-CN', {
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
            })
        };
        
        this.messages.unshift(newMessage);
        this.saveMessages();
        
        // 添加新留言到显示
        this.addMessageBubble(newMessage, true);
        
        // 清空表单
        nameInput.value = '';
        messageInput.value = '';
        document.getElementById('char-count').textContent = '0';
        
        this.showNotification('祝福已发送！💕', 'success');
    }
    
    displayMessages() {
        const container = document.getElementById('messages-flow');
        if (!container) return;
        
        container.innerHTML = '';
        
        this.messages.forEach((msg, index) => {
            setTimeout(() => {
                this.addMessageBubble(msg);
            }, index * 100);
        });
    }
    
    addMessageBubble(msg, isNew = false) {
        const container = document.getElementById('messages-flow');
        if (!container) return;
        
        const bubble = document.createElement('div');
        bubble.className = `message-bubble ${isNew ? 'new' : ''}`;
        
        // 随机颜色
        const colors = ['#FF6B9D', '#9B59B6', '#E74C3C', '#3498DB', '#2ECC71', '#FFA500'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        bubble.innerHTML = `
            <div class="message-content" style="border-left-color: ${color}">
                <p class="message-text">${this.escapeHtml(msg.message)}</p>
                <div class="message-meta">
                    <span class="message-author">${this.escapeHtml(msg.name)}</span>
                    <span class="message-time">${msg.time}</span>
                </div>
            </div>
        `;
        
        if (isNew) {
            container.insertBefore(bubble, container.firstChild);
        } else {
            container.appendChild(bubble);
        }
        
        // 滚动到新消息
        if (isNew) {
            bubble.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    showNotification(text, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = text;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: ${type === 'success' ? 'linear-gradient(135deg, #2ECC71, #27AE60)' : type === 'warning' ? 'linear-gradient(135deg, #F39C12, #E67E22)' : 'linear-gradient(135deg, #FF6B9D, #9B59B6)'};
            color: white;
            padding: 15px 30px;
            border-radius: 50px;
            font-size: 16px;
            font-weight: 600;
            z-index: 10000;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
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
    module.exports = Guestbook;
}
