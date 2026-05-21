// ============================================
// 520浪漫网页 - 配置文件
// 田港 ❤️ 陈怡 专属定制版
// ============================================

const CONFIG = {
    // 💑 情侣信息
    couple: {
        name1: "田港",
        name2: "陈怡",
        togetherSince: "2025-05-01", // 相识日期（20天前）
    },

    // 📅 重要日期时间轴
    timeline: [
        {
            date: "2025-05-01",
            title: "我们相遇了",
            description: "命运让我们相遇。在那个特别的时刻，我的世界因你而开始变得不同。",
            icon: "💫"
        },
        {
            date: "2025-05-10",
            title: "第一次约会",
            description: "第一次正式的约会，紧张又期待。你的笑容让我忘记了所有的忐忑。",
            icon: "🌹"
        },
        {
            date: "2025-05-20",
            title: "520告白日",
            description: "今天，我想大声告诉全世界：陈怡，我爱你！不止今天，而是每一天。",
            icon: "💝"
        }
    ],

    // 📸 照片墙数据
    photos: [
        {
            url: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=400",
            caption: "我们的第一张合影",
            date: "2025-05-01"
        },
        {
            url: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=400",
            caption: "一起看日落",
            date: "2025-05-05"
        },
        {
            url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400",
            caption: "手牵手",
            date: "2025-05-10"
        },
        {
            url: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=400",
            caption: "甜蜜时光",
            date: "2025-05-15"
        },
        {
            url: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400",
            caption: "幸福瞬间",
            date: "2025-05-18"
        },
        {
            url: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=400",
            caption: "520前夕",
            date: "2025-05-19"
        }
    ],

    // 💌 情书内容
    loveLetter: {
        title: "致陈怡",
        content: `亲爱的陈怡：

提笔写下这封信的时候，我的心中满是对你的思念与感激。

还记得20天前我们第一次相遇吗？
那一刻，时间仿佛静止，整个世界只剩下你灿烂的笑容。
虽然相识不久，但每一天都让我更加确定——
你就是我一直在等待的那个人。

你的温柔，如春风拂面；
你的笑容，如阳光般温暖；
你的陪伴，让我的世界变得完整。

520，我爱你。
这三个字，我想对你说千千万万遍。

20天只是一个开始，
愿我们能一直手牵手，
走过春夏秋冬，
走过岁岁年年。

永远爱你的，
田港`
    },

    // 🎵 背景音乐
    music: {
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        title: "我们的歌",
        artist: "专属BGM"
    },

    // 🎬 视频背景配置
    videoBackground: {
        enabled: true,
        // 使用浪漫的视频背景（花瓣/爱心/星空等）
        url: "https://assets.mixkit.co/videos/preview/mixkit-pink-and-blue-ink-1192-large.mp4",
        fallbackUrl: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4",
        poster: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1920",
        opacity: 0.3  // 视频透明度
    },

    // 💬 留言板配置
    guestbook: {
        enabled: true,
        title: "爱的留言板",
        subtitle: "留下你的祝福，见证我们的爱情",
        placeholder: "写下你的祝福...",
        maxLength: 200,
        // 预设一些祝福留言
        presetMessages: [
            { name: "好友小明", message: "祝你们永远幸福！🎉", time: "2025-05-20 10:00" },
            { name: "闺蜜小红", message: "陈怡要幸福哦！田港要好好对她！💕", time: "2025-05-20 11:30" },
            { name: "神秘人", message: "999999！", time: "2025-05-20 12:00" }
        ]
    },

    // ⏰ 下一个纪念日
    nextAnniversary: {
        title: "第一个月纪念日",
        date: "2025-06-01",
        description: "相识满月 🌙"
    },

    // 🎨 主题配色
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
