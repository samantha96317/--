/**
 * 占卜結果資料庫
 * 您可以在此處自由修改、新增或刪除占卜結果。
 * 每個結果包含：
 * - title: 運勢類型名稱（如：大吉、中吉等）
 * - description: 簡短的整體結果說明
 * - work: 工作運勢分析
 * - study: 學業運勢分析
 * - love: 愛情運勢分析
 * - money: 金錢運勢分析
 * - quote: 一句有趣或鼓勵性的結語
 */
const fortunesData = [
    {
        title: "✨ 滿天星辰 (大吉)",
        description: "宇宙的能量完全匯聚在你的身上，所有阻礙都將化為推動你前進的力量。",
        work: "長期的努力即將開花結果，有望獲得重要的晉升或意外的合作機會。",
        study: "思緒如泉水般湧現，學習效率極佳，面對考試或新知識都能輕鬆駕馭。",
        love: "魅力無法擋，單身者將邂逅理想對象；有伴侶者感情將升溫至新的階段。",
        money: "財神眷顧，無論是正財還是偏財都有不錯的收穫，適合進行小額理財。",
        quote: "「當你真心渴望某樣東西時，整個宇宙都會聯合起來幫助你。」"
    },
    {
        title: "🌅 晨曦初露 (中吉)",
        description: "黑暗的時刻已經過去，前方正迎來溫暖的曙光，新的開始即將展開。",
        work: "過去的陰霾一掃而空，新的項目或任務將帶來意想不到的成就感。",
        study: "找到適合自己的學習節奏，只要按部就班，就能取得令人滿意的成績。",
        love: "感情回溫，或許會有個溫馨的小約會，讓彼此的心更加靠近。",
        money: "財務狀況逐漸好轉，過去的回報開始顯現，宜穩健守成。",
        quote: "「每一個平凡的早晨，都是一次重生的機會。」"
    },
    {
        title: "🌿 微風輕拂 (小吉)",
        description: "平靜而舒適的狀態，雖然沒有驚天動地的好運，但處處充滿微小確幸。",
        work: "日常業務平穩進行，同事間的互助會讓你感到無比溫心。",
        study: "沒有太大的壓力，適合涉獵一些課外讀物或培養新的興趣。",
        love: "平淡見真情，一個會心的微笑或一杯熱茶，都能感受到愛。",
        money: "收支平衡，偶爾可以稍微犒賞自己一下，享受生活。",
        quote: "「最美的風景，往往在最安靜的角落裡。」"
    },
    {
        title: "🌊 乘風破浪 (吉)",
        description: "運勢充滿動能，會面臨一些挑戰，但只要勇敢迎上，就能乘勢而起。",
        work: "任務繁重且具挑戰性，但這是展現實力的絕佳舞台。",
        study: "遇到瓶頸時不要退縮，勇敢發問或換個角度思考，必能迎刃而解。",
        love: "兩人可能會為了共同的目標一起努力，革命情感讓關係更堅固。",
        money: "有機會透過額外的努力獲得獎金，多勞多得。",
        quote: "「平靜的海面，造就不了優秀的水手。」"
    },
    {
        title: "☁️ 雲遮半月 (平)",
        description: "局勢暫時不明朗，現在不是做出重大決定的好時機，宜靜觀其變。",
        work: "計畫可能會遇到突發狀況而延宕，保持彈性是過關的鑰匙。",
        study: "注意力較難集中，建議將大目標拆分成小步驟慢慢完成。",
        love: "溝通容易產生誤會，多點耐心聆聽對方的真實想法。",
        money: "財運平平，避免大筆投資或衝動消費，看緊錢包為上。",
        quote: "「耐心等待，雲霧總有散去的一天。」"
    },
    {
        title: "☔ 濛濛細雨 (小凶)",
        description: "會遇到一些惱人的小麻煩，心情容易感到焦躁，需要更多的放鬆。",
        work: "細節容易出錯，提交報告或確認信件前務必多檢查兩遍。",
        study: "感到疲倦缺乏動力，不要勉強自己，適當的休息更重要。",
        love: "對方可能比較忙碌而忽略了你，給彼此多一點個人空間。",
        money: "可能會有些意料之外的小破財，像是修理物品等。",
        quote: "「雨後不一定有彩虹，但空氣一定會變得更清晰。」"
    },
    {
        title: "🌪️ 逆風飛翔 (凶)",
        description: "逆境之中考驗著你的智慧與毅力，每一次跌倒都是為了更華麗的起身。",
        work: "職場上可能會遇到強大的阻力或不合理的要求，請保持理智。",
        study: "進度大幅落後，你需要重新調整學習策略，不要死記硬背。",
        love: "容易因為小事發生爭執，先冷靜下來，不要在氣頭上說出傷人的話。",
        money: "財務壓力較大，必須嚴格控管支出，謝絕不必要的交際應酬。",
        quote: "「風箏能飛得高，是因為逆風，而不是順風。」"
    },
    {
        title: "🌙 月影婆娑 (神秘)",
        description: "直覺異常敏銳的時刻，傾聽內心的聲音，它會指引你正確的方向。",
        work: "靈感爆發，非常適合從事創意、設計或策劃相關的工作任務。",
        study: "對偏門或冷門的知識充滿興趣，這可能會成為你未來的獨特優勢。",
        love: "充滿神秘吸引力，但要小心陷入曖昧不明的關係中。",
        money: "有機會發現別人沒注意到的商機，相信自己的判斷。",
        quote: "「眼睛看不見的，要用心去感受。」"
    },
    {
        title: "🔥 鳳凰涅槃 (轉機)",
        description: "結束即是開始，放下過去的執念，你將迎來令人驚豔的蛻變。",
        work: "可能面臨職務調動或轉職的抉擇，勇敢踏出舒適圈吧。",
        study: "徹底改變學習方法，雖然一開始很痛苦，但效果會非常顯著。",
        love: "果斷結束一段消耗你的關係，或者從長期的冷戰中破冰和解。",
        money: "財務狀況需要一次徹底的重整，清空不良資產，重新出發。",
        quote: "「不破不立，最深的谷底也是攀升的起點。」"
    },
    {
        title: "🌸 春暖花開 (奇遇)",
        description: "命中注定的巧合將在今天發生，保持開放的心，迎接意想不到的驚喜。",
        work: "一個小小的交談可能促成一筆大生意或極佳的合作機會。",
        study: "在圖書館或書店閒逛時，可能會發現一本改變你思維的奇書。",
        love: "轉角遇到愛，留意那些平時不會注意到的陌生人或新朋友。",
        money: "可能會收到一份意外的禮物，或中個小獎，充滿幸運滋味。",
        quote: "「生活就像一盒巧克力，你永遠不知道下一顆是什麼口味。」"
    }
];

// 取得DOM元素
const welcomeScreen = document.getElementById('welcome-screen');
const resultScreen = document.getElementById('result-screen');
const drawBtn = document.getElementById('draw-btn');
const retryBtn = document.getElementById('retry-btn');
const canvas = document.getElementById('stars-canvas');
const ctx = canvas.getContext('2d');

// 結果顯示區元素
const resultTitle = document.getElementById('result-title');
const resultDesc = document.getElementById('result-desc');
const descWork = document.getElementById('desc-work');
const descStudy = document.getElementById('desc-study');
const descLove = document.getElementById('desc-love');
const descMoney = document.getElementById('desc-money');
const resultQuote = document.getElementById('result-quote');

// 畫布特效：閃爍的星星
let stars = [];
function initStars() {
    stars = [];
    for (let i = 0; i < 50; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2 + 0.5,
            alpha: Math.random(),
            speed: Math.random() * 0.05 + 0.01
        });
    }
}

function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 畫一個神秘的圓
    ctx.beginPath();
    ctx.arc(100, 100, 80, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(129, 140, 248, 0.5)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(100, 100, 70, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(129, 140, 248, 0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // 畫星星
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(251, 191, 36, ${star.alpha})`;
        ctx.fill();

        // 更新透明度產生閃爍效果
        star.alpha += star.speed;
        if (star.alpha > 1 || star.alpha < 0) {
            star.speed = -star.speed;
        }
    });

    requestAnimationFrame(drawStars);
}

// 初始化畫布
initStars();
drawStars();

// 抽籤按鈕事件
drawBtn.addEventListener('click', () => {
    // 增加按鈕動畫
    drawBtn.classList.add('drawing-animation');
    
    // 禁用按鈕避免重複點擊
    drawBtn.disabled = true;
    drawBtn.textContent = "感應中...";

    setTimeout(() => {
        // 隨機抽選結果
        const randomIndex = Math.floor(Math.random() * fortunesData.length);
        const result = fortunesData[randomIndex];

        // 填入資料
        resultTitle.textContent = result.title;
        resultDesc.textContent = result.description;
        descWork.textContent = result.work;
        descStudy.textContent = result.study;
        descLove.textContent = result.love;
        descMoney.textContent = result.money;
        resultQuote.textContent = result.quote;

        // 切換畫面
        welcomeScreen.classList.remove('active');
        welcomeScreen.classList.add('hidden');
        
        resultScreen.classList.remove('hidden');
        resultScreen.classList.add('active');

        // 恢復按鈕狀態
        drawBtn.classList.remove('drawing-animation');
        drawBtn.disabled = false;
        drawBtn.textContent = "抽取命運之牌 🔮";
        
        // 滾動到頂部
        window.scrollTo(0, 0);
    }, 1500); // 模擬占卜等待時間
});

// 再占卜一次按鈕事件
retryBtn.addEventListener('click', () => {
    // 切換畫面
    resultScreen.classList.remove('active');
    resultScreen.classList.add('hidden');
    
    welcomeScreen.classList.remove('hidden');
    welcomeScreen.classList.add('active');
    
    // 滾動到頂部
    window.scrollTo(0, 0);
});
