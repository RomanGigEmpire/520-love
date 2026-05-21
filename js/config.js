// ============================================
// 520浪漫网页 - 配置文件
// 田港 ❤️ 陈怡 网恋专属版
// ============================================

const CONFIG = {
    // 💑 情侣信息
    couple: {
        name1: "田港",
        name2: "陈怡",
        togetherSince: "2025-05-01", // 相识日期（20天前）
        isOnlineLove: true, // 标记为网恋
        daysTogether: 20 // 在一起的天数
    },

    // 📅 重要日期时间轴 - 网恋专属
    timeline: [
        {
            date: "2025-05-01",
            title: "我们在网上相遇了",
            description: "隔着屏幕，命运让我们相遇。虽然相隔千里，但心与心的距离却如此贴近。从那一刻起，我的世界因你而不同。",
            icon: "💫"
        },
        {
            date: "2025-05-05",
            title: "第一次语音通话",
            description: "听到你声音的那一刻，所有的距离都消失了。你的声音，是我听过最动听的旋律。",
            icon: "📞"
        },
        {
            date: "2025-05-10",
            title: "第一次视频",
            description: "终于看到了你的笑容，比我想象中还要美好。隔着屏幕，也能感受到你的温暖。",
            icon: "📱"
        },
        {
            date: "2025-05-15",
            title: "聊到深夜",
            description: "从星星聊到日出，从过去聊到未来。有说不完的话，道不尽的情。",
            icon: "🌙"
        },
        {
            date: "2025-05-20",
            title: "520告白日",
            description: "今天，我想大声告诉全世界：陈怡，我爱你！距离不能阻挡我对你的思念，期待见面的那一天。",
            icon: "💝"
        }
    ],

    // 📸 照片墙数据 - 网恋用插画代替
    photos: [
        {
            url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400",
            caption: "期待第一次牵手",
            date: "未来某天"
        },
        {
            url: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=400",
            caption: "想象一起看日落",
            date: "未来某天"
        },
        {
            url: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=400",
            caption: "期待第一次拥抱",
            date: "未来某天"
        },
        {
            url: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400",
            caption: "想象一起旅行",
            date: "未来某天"
        },
        {
            url: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=400",
            caption: "期待第一次见面",
            date: "倒计时中..."
        },
        {
            url: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=400",
            caption: "我们的未来",
            date: "即将开始"
        }
    ],

    // 💌 情书内容 - 网恋专属
    loveLetter: {
        title: "致陈怡",
        content: `亲爱的陈怡：

提笔写下这封信的时候，我的心中满是对你的思念。

还记得20天前我们在网上相遇吗？
隔着屏幕，命运让我们相识。
虽然相隔千里，不能牵手、不能拥抱，
但每一天的聊天、每一次语音、每一个视频，
都让我更加确定——你就是我一直在等待的那个人。

你的文字，温暖了我的心；
你的声音，是我每天的期待；
你的笑容，透过屏幕也能照亮我的世界。

网恋很难，但有你很值得。
520，我爱你。
这三个字，我想在见面时亲口对你说。

期待那一天的到来，
我会穿越山海，只为见你一面。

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
        url: "https://assets.mixkit.co/videos/preview/mixkit-pink-and-blue-ink-1192-large.mp4",
        fallbackUrl: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4",
        poster: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1920",
        opacity: 0.3
    },

    // 💬 留言板配置
    guestbook: {
        enabled: true,
        title: "爱的留言板",
        subtitle: "留下你的祝福，见证我们的网恋故事",
        placeholder: "写下你的祝福，为网恋加油...",
        maxLength: 200,
        presetMessages: [
            { name: "网友小明", message: "网恋也能修成正果！祝你们早日奔现！🎉", time: "2025-05-20 10:00" },
            { name: "闺蜜小红", message: "陈怡要幸福哦！田港要好好对她！期待你们见面！💕", time: "2025-05-20 11:30" },
            { name: "神秘人", message: "距离产生美，祝99！", time: "2025-05-20 12:00" }
        ]
    },

    // ⏰ 下一个纪念日
    nextAnniversary: {
        title: "第一次见面倒计时",
        date: "2025-06-20", // 假设一个月后见面
        description: "期待奔现的那一天 💕"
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
