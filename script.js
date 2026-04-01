// ==========================================
// 【占卜結果資料庫】
// 集中管理，方便修改主題與內容，總共 10 種不同運勢
// ==========================================
const fortuneDatabase = [
    {
        name: "🌟 大吉 (Great Blessing)",
        work: "事業運爆棚！你的提案將大受歡迎，加薪升職指日可待。",
        study: "考神附體！學習效率極高，過目不忘，逢考必過。",
        love: "桃花朵朵開！命中注定的人即將出現，或者感情將迅速升溫。",
        money: "財神爺眷顧！投資回報豐厚，甚至會有意外之財降臨。",
        closing: "今天你是宇宙的寵兒，放心大膽地去實現夢想吧！🚀"
    },
    {
        name: "✨ 中吉 (Middle Blessing)",
        work: "工作順利，之前卡關的專案終於有了重大突破，合作愉快。",
        study: "努力都有回報，只要保持現在的節奏，成績必定持續進步。",
        love: "感情穩定發展，今天非常適合安排一場溫馨浪漫的約會。",
        money: "正財運不錯，雖然沒有橫財，但收入穩定增長，財務健康。",
        closing: "好運常伴左右，帶著微笑迎接充實而美好的一天！😊"
    },
    {
        name: "🍀 小吉 (Small Blessing)",
        work: "表現中規中矩，雖然平淡但勝在安穩無風波，是個好日子。",
        study: "稍微有些分心，但只要靜下心來，今天的進度還是能順利完成。",
        love: "平淡見真情，一個小小的舉動就能讓對方感到無比溫暖。",
        money: "收支平衡，偶爾買個小禮物或好吃的甜點犒賞自己也是可以的。",
        closing: "知足常樂，小小的幸運也是生活中的迷人小確幸！☕"
    },
    {
        name: "🔮 吉 (Blessing)",
        work: "會遇到熱心的同事或前輩幫忙，團隊合作異常順暢。",
        study: "遇到不懂的問題勇敢發問，今天會有貴人為你解答迷津。",
        love: "單身者有機會認識新朋友，敞開心胸去盡情交流吧。",
        money: "有小小的進帳，適合進行保守穩健型的理財規劃。",
        closing: "順其自然，放輕鬆，一切都會往好的方向發展！🌈"
    },
    {
        name: "🍃 末吉 (Ending Blessing)",
        work: "可能會遇到一些小挑戰，但耐心處理就能化險為夷，學到經驗。",
        study: "需要多花點時間溫習舊知識，基礎打穩未來才能走得更遠。",
        love: "雙方容易因為小事拌嘴，多一點包容、換位思考與溝通就好。",
        money: "注意控制衝動消費的慾望，看緊你的錢包，避免不必要開銷。",
        closing: "好事多磨，保持耐心與毅力就能看見雨後的彩虹！⛅"
    },
    {
        name: "⚖️ 平 (Neutral)",
        work: "例行公事為主，按部就班完成你的任務即可，無功無過。",
        study: "表現平平，沒有特別突出但也沒退步，繼續保持穩定的步調。",
        love: "沒有太多波瀾的一天，花點時間好好獨處過好自己的生活也很棒。",
        money: "沒有意外之財，也不會有破財風險，安穩平靜的一天。",
        closing: "平凡也是一種幸福，享受這無風無浪的安寧時光吧！😌"
    },
    {
        name: "☁️ 凶 (Bad Fortune)",
        work: "容易犯粗心的錯誤，重要文件送出前請務必再三檢查確認。",
        study: "精神不濟，思緒容易飄到九霄雲外，建議先休息一下再戰。",
        love: "容易產生誤會，今天請避免做重大的感情決定，多聽少說。",
        money: "有破財的風險，出門在外請務必保管好個人的重要物品。",
        closing: "運勢低迷只是一時的，深呼吸，睡一覺明天會更好！💪"
    },
    {
        name: "⛈️ 大凶 (Great Bad Fortune)",
        work: "計畫趕不上變化，各種突發狀況考驗你的心臟與應變能力。",
        study: "完全讀不進去，與其死磕不如去睡個好覺重新洗牌開始。",
        love: "爭執一觸即發，最好保持適當距離讓彼此都有空間冷靜一下。",
        money: "荷包大失血！千萬別在今天進行任何投資決策或大筆花費。",
        closing: "觸底就會反彈！今天就當作是給自己放個消極假，韜光養晦吧！🛌"
    },
    {
        name: "💫 奇蹟 (Miracle)",
        work: "原本死胡同的案子突然出現大轉機，上司與客戶對你刮目相看！",
        study: "靈感大爆發，之前百思不得其解的難題瞬間豁然開朗。",
        love: "意想不到的浪漫邂逅正在發酵，就像偶像劇般的情節在你身上上演。",
        money: "財運奇佳，買張彩券或許會有意想不到的超級驚喜！",
        closing: "不可思議的事情即將發生，請張開雙臂熱情迎接奇蹟！🌟"
    },
    {
        name: "🎭 神秘 (Mystery)",
        work: "不要太早亮出底牌，保持神秘感能讓你在談判或專案中佔據絕對優勢。",
        study: "嘗試換一種全新的學習環境或方法，可能會有意想不到的巨大收穫。",
        love: "你那難以捉摸的氣質今天特別吸引人，讓人忍不住想一探究竟。",
        money: "隱藏的財富機會就在你身邊，需要你用心且敏銳地去發掘。",
        closing: "未知的領域充滿無限可能，盡情享受這份神秘的驚喜旅程吧！🎭"
    }
];

// ==========================================
// 取得 DOM 元素
// ==========================================
const startScreen = document.getElementById('start-screen');
const loadingScreen = document.getElementById('loading-screen');
const resultScreen = document.getElementById('result-screen');
const drawBtn = document.getElementById('draw-btn');
const retryBtn = document.getElementById('retry-btn');

// 結果欄位 DOM
const typeEl = document.getElementById('fortune-type');
const workEl = document.getElementById('fortune-work');
const studyEl = document.getElementById('fortune-study');
const loveEl = document.getElementById('fortune-love');
const moneyEl = document.getElementById('fortune-money');
const closingEl = document.getElementById('fortune-closing');

// ==========================================
// 占卜流程邏輯
// ==========================================
function startFortuneTelling() {
    // 隱藏開始畫面，顯示載入畫面
    startScreen.classList.remove('active');
    loadingScreen.classList.add('active');
    
    // 模擬星球運轉/連結宇宙能量的時間 (2秒)
    setTimeout(() => {
        showResult();
    }, 2000);
}

function showResult() {
    // 隨機抽取結果
    const randomIndex = Math.floor(Math.random() * fortuneDatabase.length);
    const result = fortuneDatabase[randomIndex];
    
    // 寫入結果資料至畫面
    typeEl.textContent = result.name;
    workEl.textContent = result.work;
    studyEl.textContent = result.study;
    loveEl.textContent = result.love;
    moneyEl.textContent = result.money;
    closingEl.textContent = result.closing;
    
    // 根據運勢動態改變標題顏色以增加趣味 (大吉亮眼，凶稍暗等)
    if(result.name.includes("大吉") || result.name.includes("奇蹟")){
        typeEl.style.color = "#ff3366";
        typeEl.style.textShadow = "0 0 20px rgba(255, 51, 102, 0.6)";
    } else if (result.name.includes("凶")) {
        typeEl.style.color = "#a0a0a0";
        typeEl.style.textShadow = "0 0 10px rgba(160, 160, 160, 0.5)";
    } else {
        typeEl.style.color = "var(--gold)"; // 預設金色
        typeEl.style.textShadow = "0 0 15px rgba(255, 215, 0, 0.6)";
    }

    // 切換畫面
    loadingScreen.classList.remove('active');
    resultScreen.classList.add('active');
}

function resetFortune() {
    // 隱藏結果畫面，顯示開始畫面，實現"再占卜一次"
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
}

// 綁定事件
drawBtn.addEventListener('click', startFortuneTelling);
// 支援鍵盤觸發 (針對 accessibility Focus 操作)
drawBtn.addEventListener('keypress', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
        startFortuneTelling();
    }
});
retryBtn.addEventListener('click', resetFortune);


// ==========================================
// 背景星空特效 (使用 Canvas)
// 增加神秘與宇宙感，不需外部圖片資源
// ==========================================
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let stars = [];

function initCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    stars = [];
    
    // 產生 150 顆隨機星星
    for (let i = 0; i < 150; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.5,
            vx: Math.floor(Math.random() * 50) - 25,
            vy: Math.floor(Math.random() * 50) - 25
        });
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    
    ctx.globalCompositeOperation = "lighter";
    
    for (let i = 0; i < stars.length; i++) {
        let s = stars[i];
        
        ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, 2 * Math.PI);
        ctx.fill();
        
        // 移動星星
        s.x += s.vx / 100;
        s.y += s.vy / 100;
        
        // 邊界反彈，讓星星持續留在畫面上
        if (s.x < 0 || s.x > width) s.vx = -s.vx;
        if (s.y < 0 || s.y > height) s.vy = -s.vy;
    }
    
    requestAnimationFrame(animate);
}

// 監聽視窗調整大小，自動重繪 Canvas
window.addEventListener('resize', initCanvas);

// 初始化執行
initCanvas();
animate();
