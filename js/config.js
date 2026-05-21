// ============================================
// 520浪漫网页 - 配置文件
// 修改以下内容来自定义你的专属页面
// ============================================

const CONFIG = {
    // 💑 情侣信息
    couple: {
        name1: "小明",
        name2: "小红",
        togetherSince: "2024-01-01", // 在一起的起始日期
    },

    // 📅 重要日期时间轴
    timeline: [
        {
            date: "2024-01-01",
            title: "我们相遇了",
            description: "在那个阳光明媚的下午，命运让我们相遇。从那一刻起，我的世界因你而不同。",
            icon: "💫"
        },
        {
            date: "2024-02-14",
            title: "第一个情人节",
            description: "第一次一起度过情人节，你送我的那束玫瑰，至今仍在我心中绽放。",
            icon: "🌹"
        },
        {
            date: "2024-05-20",
            title: "520告白日",
            description: "今天，我想大声告诉全世界：我爱你，不止今天，而是每一天。",
            icon: "💝"
        }
    ],

    // 📸 照片墙数据
    photos: [
        {
            url: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=400",
            caption: "第一次约会",
            date: "2024-01-15"
        },
        {
            url: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=400",
            caption: "一起看日落",
            date: "2024-02-20"
        },
        {
            url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400",
            caption: "手牵手",
            date: "2024-03-08"
        },
        {
            url: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=400",
            caption: "甜蜜时光",
            date: "2024-04-01"
        },
        {
            url: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400",
            caption: "幸福瞬间",
            date: "2024-04-20"
        },
        {
            url: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=400",
            caption: "我们的故事",
            date: "2024-05-01"
        }
    ],

    // 💌 情书内容
    loveLetter: {
        title: "致最爱的你",
        content: `亲爱的：

提笔写下这封信的时候，我的心中满是对你的思念与感激。

还记得我们第一次相遇吗？那一刻，时间仿佛静止，
整个世界只剩下你灿烂的笑容。

从相识到相知，从相知到相爱，
每一个与你在一起的日子，都是我生命中最珍贵的礼物。

你的温柔，如春风拂面；
你的笑容，如阳光般温暖；
你的陪伴，让我的世界变得完整。

520，我爱你。
这三个字，我想对你说千千万万遍。

愿我们能一直手牵手，
走过春夏秋冬，
走过岁岁年年。

永远爱你的，
{ name1 }`
    },

    // 🎵 背景音乐
    music: {
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // 替换为你的音乐链接
        title: "我们的歌",
        artist: "专属BGM"
    },

    // ⏰ 下一个纪念日
    nextAnniversary: {
        title: "下一个纪念日",
        date: "2025-02-14", // 下一个重要日期
        description: "情人节"
    },

    // 🎨 主题配色（可选修改）
    colors: {
        rosePink: "#FF6B9D",
        champagne: "#FFD700",
        starPurple: "#9B59B6",
        loveRed: "#E74C3C",
        softPink: "#FFB6C1",
        gold: "#FFA500"
    },

    // 🌟 多语言"我爱你"
    loveInLanguages: [
        { lang: "中文", text: "我爱你" },
        { lang: "English", text: "I Love You" },
        { lang: "Français", text: "Je t'aime" },
        { lang: "Español", text: "Te amo" },
        { lang: "日本語", text: "愛してる" },
        { lang: "한국어", text: "사랑해" },
        { lang: "Deutsch", text: "Ich liebe dich" },
        { lang: "Italiano", text: "Ti amo" }
    ]
};

// 导出配置
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
