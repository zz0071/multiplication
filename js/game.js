/**
 * 乘法大冒險 - 核心遊戲邏輯
 * 管理遊戲狀態、畫面切換、邏輯控制
 */

class Game {
    constructor() {
        // 遊戲狀態
        this.currentLevel = null;
        this.currentQuestionIndex = 0;
        this.totalQuestions = 10;
        this.score = 0;
        this.correctCount = 0;
        this.currentQuestion = null;
        this.gameData = null;

        // 徽章定義
        this.badges = {
            beginner: { name: '🎓 新手上路', condition: 'completedLevels', value: 1, icon: '🎓' },
            streak10: { name: '🔥 連勝高手', condition: 'streak', value: 10, icon: '🔥' },
            speedster: { name: '⚡ 閃電快手', condition: 'fastAnswer', value: 5, icon: '⚡' },
            persistent: { name: '📚 勤學苦練', condition: 'totalQuestions', value: 200, icon: '📚' },
            master: { name: '🏆 乘法大師', condition: 'completedAll', value: 81, icon: '🏆' },
            perfectionist: { name: '💯 完美主義', condition: 'perfectRuns', value: 10, icon: '💯' }
        };

        // 鼓勵語句
        this.encouragements = {
            correct: ['太棒了！', '答對了！', '你真聰明！', '真厲害！', '繼續加油！', '完美！'],
            wrong: ['沒關係，再試試！', '下次一定可以！', '加油！', '繼續努力！']
        };

        // 初始化
        this.init();
    }

    /**
     * 初始化遊戲
     */
    init() {
        // 載入存檔
        this.gameData = storageManager.load();

        // 顯示開始畫面
        this.showStartScreen();
    }

    /**
     * 畫面切換邏輯
     */
    showScreen(screenId) {
        const screens = document.querySelectorAll('.screen');
        screens.forEach(screen => screen.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');
    }

    showStartScreen() {
        this.showScreen('startScreen');
    }

    showModeSelection() {
        this.showScreen('modeScreen');
    }

    showLevelSelection() {
        this.renderLevelGrid();
        this.updateStarDisplay();
        this.showScreen('levelScreen');
    }

    showProgress() {
        this.renderProgressScreen();
        this.showScreen('progressScreen');
    }

    /**
     * 渲染關卡選擇網格
     */
    renderLevelGrid() {
        const levelGrid = document.getElementById('levelGrid');
        levelGrid.innerHTML = '';

        for (let i = 1; i <= 9; i++) {
            const card = document.createElement('div');
            card.className = 'level-card';

            // 檢查完成狀態
            const completed = this.isLevelCompleted(i);
            if (completed) {
                card.classList.add('completed');
            }

            // 內容
            card.innerHTML = `
                <div class="level-number">${i}</div>
                <div class="level-title">${i} 的乘法表</div>
                <div class="level-stars">${this.getLevelStars(i)}</div>
            `;

            // 點擊事件
            card.addEventListener('click', () => this.startLevel(i));

            levelGrid.appendChild(card);
        }
    }

    /**
     * 檢查關卡是否完成
     */
    isLevelCompleted(level) {
        for (let i = 1; i <= 9; i++) {
            const key = `${level}x${i}`;
            if (this.gameData.player.progress[key]) {
                return true;
            }
        }
        return false;
    }

    /**
     * 獲取關卡星級顯示
     */
    getLevelStars(level) {
        let goldCount = 0;
        let silverCount = 0;
        let bronzeCount = 0;

        for (let i = 1; i <= 9; i++) {
            const key = `${level}x${i}`;
            const progress = this.gameData.player.progress[key];
            if (progress) {
                if (progress.medal === 'gold') goldCount++;
                else if (progress.medal === 'silver') silverCount++;
                else if (progress.medal === 'bronze') bronzeCount++;
            }
        }

        if (goldCount >= 7) return '⭐⭐⭐';
        if (goldCount >= 4 || silverCount >= 5) return '⭐⭐';
        if (goldCount >= 1 || silverCount >= 2 || bronzeCount >= 3) return '⭐';
        return '';
    }

    /**
     * 更新星星顯示
     */
    updateStarDisplay() {
        const totalStars = this.gameData.player.totalStars;
        document.getElementById('totalStars').textContent = totalStars;
    }

    /**
     * 開始關卡
     */
    startLevel(level) {
        this.currentLevel = level;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.correctCount = 0;
        questionGenerator.reset();

        // 顯示遊戲畫面
        this.showScreen('gameScreen');
        document.getElementById('currentLevelDisplay').textContent = `${level} 的乘法表`;

        // 生成第一題
        this.nextQuestion();
    }

    /**
     * 生成下一題
     */
    nextQuestion() {
        if (this.currentQuestionIndex >= this.totalQuestions) {
            this.showResults();
            return;
        }

        this.currentQuestionIndex++;
        this.currentQuestion = questionGenerator.generate(this.currentLevel, this.currentQuestionIndex - 1);

        // 更新UI
        this.updateGameUI();
        this.renderQuestion();
    }

    /**
     * 更新遊戲UI
     */
    updateGameUI() {
        // 進度條
        const progress = (this.currentQuestionIndex / this.totalQuestions) * 100;
        document.getElementById('progressBar').style.width = `${progress}%`;

        // 題數計數器
        document.getElementById('questionCounter').textContent = 
            `${this.currentQuestionIndex}/${this.totalQuestions}`;

        // 分數
        document.getElementById('currentScore').textContent = this.score;

        // 清除回饋
        document.getElementById('feedback').textContent = '';
        document.getElementById('feedback').className = 'feedback';
    }

    /**
     * 渲染題目
     */
    renderQuestion() {
        // 題目文字
        document.getElementById('questionText').textContent = this.currentQuestion.questionText;

        // 選項按鈕
        const answerGrid = document.getElementById('answerGrid');
        answerGrid.innerHTML = '';

        this.currentQuestion.options.forEach(option => {
            const btn = document.createElement('button');
            btn.className = 'answer-btn';
            btn.textContent = option;
            btn.addEventListener('click', () => this.checkAnswer(option, btn));
            answerGrid.appendChild(btn);
        });
    }

    /**
     * 檢查答案
     */
    checkAnswer(userAnswer, btnElement) {
        const isCorrect = userAnswer === this.currentQuestion.answer;

        // 禁用所有按鈕
        const allBtns = document.querySelectorAll('.answer-btn');
        allBtns.forEach(btn => btn.disabled = true);

        // 顯示回饋
        const feedback = document.getElementById('feedback');

        if (isCorrect) {
            // 答對
            btnElement.classList.add('correct');
            this.score++;
            this.correctCount++;
            
            feedback.className = 'feedback correct';
            feedback.textContent = this.getRandomEncouragement('correct');

            // 粒子效果
            this.createParticles('⭐');

            // 1秒後下一題
            setTimeout(() => this.nextQuestion(), 1000);

        } else {
            // 答錯
            btnElement.classList.add('wrong');
            
            feedback.className = 'feedback wrong';
            feedback.textContent = `正確答案是 ${this.currentQuestion.answer}！${this.getRandomEncouragement('wrong')}`;

            // 高亮正確答案
            allBtns.forEach(btn => {
                if (parseInt(btn.textContent) === this.currentQuestion.answer) {
                    btn.classList.add('correct');
                }
            });

            // 2秒後下一題
            setTimeout(() => this.nextQuestion(), 2000);
        }

        // 更新統計
        this.gameData.player.totalQuestions++;
        if (isCorrect) {
            this.gameData.player.totalCorrect++;
        }
    }

    /**
     * 獲取隨機鼓勵語句
     */
    getRandomEncouragement(type) {
        const messages = this.encouragements[type];
        return messages[Math.floor(Math.random() * messages.length)];
    }

    /**
     * 創建粒子效果
     */
    createParticles(emoji) {
        const particlesContainer = document.getElementById('particles');
        
        for (let i = 0; i < 10; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.textContent = emoji;
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 50 + '%';
            particlesContainer.appendChild(particle);

            // 2秒後移除
            setTimeout(() => particle.remove(), 2000);
        }
    }

    /**
     * 顯示結果畫面
     */
    showResults() {
        const accuracy = Math.round((this.correctCount / this.totalQuestions) * 100);
        const medal = this.getMedal(this.correctCount);
        const starsEarned = this.calculateStars(this.correctCount, medal);

        // 更新結果UI
        document.getElementById('correctCount').textContent = this.correctCount;
        document.getElementById('accuracyRate').textContent = `${accuracy}%`;
        document.getElementById('starsEarned').textContent = `+${starsEarned}`;
        
        // 獎牌顯示
        const medalDisplay = document.getElementById('medalDisplay');
        if (medal === 'gold') {
            medalDisplay.textContent = '🏆';
            document.getElementById('resultTitle').textContent = '完美通關！';
        } else if (medal === 'silver') {
            medalDisplay.textContent = '🥈';
            document.getElementById('resultTitle').textContent = '表現優異！';
        } else if (medal === 'bronze') {
            medalDisplay.textContent = '🥉';
            document.getElementById('resultTitle').textContent = '繼續加油！';
        } else {
            medalDisplay.textContent = '📝';
            document.getElementById('resultTitle').textContent = '再接再厲！';
        }

        // 保存進度
        this.saveProgress(medal, starsEarned);

        // 檢查新徽章
        this.checkNewBadges();

        // 顯示結果畫面
        this.showScreen('resultScreen');
    }

    /**
     * 獲取獎牌等級
     */
    getMedal(correctCount) {
        if (correctCount === 10) return 'gold';
        if (correctCount >= 8) return 'silver';
        if (correctCount >= 6) return 'bronze';
        return 'none';
    }

    /**
     * 計算獲得的星星數
     */
    calculateStars(correctCount, medal) {
        let stars = correctCount;
        if (medal === 'gold') {
            stars *= 2; // 完美通關雙倍獎勵
        }
        return stars;
    }

    /**
     * 保存遊戲進度
     */
    saveProgress(medal, starsEarned) {
        // 更新總星星數
        this.gameData.player.totalStars += starsEarned;

        // 記錄關卡進度（每個乘法組合）
        for (let i = 1; i <= 9; i++) {
            const key = `${this.currentLevel}x${i}`;
            const existing = this.gameData.player.progress[key];

            // 只保存最好成績
            if (!existing || this.compareMedals(medal, existing.medal) > 0) {
                this.gameData.player.progress[key] = {
                    medal: medal,
                    stars: Math.ceil(starsEarned / 9),
                    attempts: (existing?.attempts || 0) + 1,
                    lastPlayed: new Date().toISOString()
                };
            }
        }

        // 保存到 localStorage
        this.gameData.lastPlayed = new Date().toISOString();
        storageManager.save(this.gameData);
    }

    /**
     * 比較獎牌等級
     */
    compareMedals(medal1, medal2) {
        const order = { gold: 3, silver: 2, bronze: 1, none: 0 };
        return order[medal1] - order[medal2];
    }

    /**
     * 檢查是否解鎖新徽章
     */
    checkNewBadges() {
        const newBadges = [];
        const player = this.gameData.player;

        // 新手上路
        if (!player.badges.includes('beginner')) {
            const completedLevelsCount = new Set(
                Object.keys(player.progress).filter(k => player.progress[k].medal !== 'none')
            ).size;
            if (completedLevelsCount >= 1) {
                player.badges.push('beginner');
                newBadges.push(this.badges.beginner);
            }
        }

        // 勤學苦練
        if (!player.badges.includes('persistent') && player.totalQuestions >= 200) {
            player.badges.push('persistent');
            newBadges.push(this.badges.persistent);
        }

        // 乘法大師
        if (!player.badges.includes('master')) {
            const goldCount = Object.values(player.progress).filter(p => p.medal === 'gold').length;
            if (goldCount >= 81) {
                player.badges.push('master');
                newBadges.push(this.badges.master);
            }
        }

        // 顯示新徽章
        this.displayNewBadges(newBadges);

        // 保存徽章進度
        storageManager.save(this.gameData);
    }

    /**
     * 顯示新徽章通知
     */
    displayNewBadges(newBadges) {
        const container = document.getElementById('newBadges');
        container.innerHTML = '';

        if (newBadges.length > 0) {
            newBadges.forEach(badge => {
                const notification = document.createElement('div');
                notification.className = 'badge-notification';
                notification.textContent = `🎉 解鎖新徽章：${badge.name}`;
                container.appendChild(notification);
            });

            // 粒子效果
            this.createParticles('🎖️');
        }
    }

    /**
     * 重新挑戰關卡
     */
    retryLevel() {
        this.startLevel(this.currentLevel);
    }

    /**
     * 離開遊戲
     */
    quitGame() {
        const confirmed = confirm('確定要離開嗎？當前進度不會保存。');
        if (confirmed) {
            this.showLevelSelection();
        }
    }

    /**
     * 渲染進度畫面
     */
    renderProgressScreen() {
        const player = this.gameData.player;

        // 統計數據
        document.getElementById('progressTotalStars').textContent = player.totalStars;
        
        const completedCount = Object.keys(player.progress).length;
        document.getElementById('progressCompleted').textContent = `${completedCount}/81`;
        
        const accuracy = player.totalQuestions > 0 
            ? Math.round((player.totalCorrect / player.totalQuestions) * 100)
            : 0;
        document.getElementById('progressAccuracy').textContent = `${accuracy}%`;

        // 徽章網格
        this.renderBadgesGrid();

        // 乘法表網格
        this.renderMultiplicationTable();
    }

    /**
     * 渲染徽章網格
     */
    renderBadgesGrid() {
        const badgesGrid = document.getElementById('badgesGrid');
        badgesGrid.innerHTML = '';

        Object.entries(this.badges).forEach(([key, badge]) => {
            const card = document.createElement('div');
            card.className = 'badge-card';
            
            const isUnlocked = this.gameData.player.badges.includes(key);
            if (isUnlocked) {
                card.classList.add('unlocked');
            } else {
                card.classList.add('locked');
            }

            card.innerHTML = `
                <div class="badge-icon">${badge.icon}</div>
                <div class="badge-name">${badge.name.split(' ')[1]}</div>
            `;

            badgesGrid.appendChild(card);
        });
    }

    /**
     * 渲染乘法表進度網格
     */
    renderMultiplicationTable() {
        const tableGrid = document.getElementById('tableGrid');
        tableGrid.innerHTML = '';

        // 表頭
        const headerCell = document.createElement('div');
        headerCell.className = 'table-cell header';
        headerCell.textContent = '×';
        tableGrid.appendChild(headerCell);

        for (let i = 1; i <= 9; i++) {
            const cell = document.createElement('div');
            cell.className = 'table-cell header';
            cell.textContent = i;
            tableGrid.appendChild(cell);
        }

        // 數據行
        for (let i = 1; i <= 9; i++) {
            // 行標題
            const rowHeader = document.createElement('div');
            rowHeader.className = 'table-cell header';
            rowHeader.textContent = i;
            tableGrid.appendChild(rowHeader);

            // 數據格
            for (let j = 1; j <= 9; j++) {
                const key = `${i}x${j}`;
                const progress = this.gameData.player.progress[key];
                
                const cell = document.createElement('div');
                cell.className = 'table-cell';

                if (progress) {
                    if (progress.medal === 'gold') {
                        cell.classList.add('completed-gold');
                        cell.textContent = '⭐';
                    } else if (progress.medal === 'silver') {
                        cell.classList.add('completed-silver');
                        cell.textContent = '✓';
                    } else if (progress.medal === 'bronze') {
                        cell.classList.add('completed-bronze');
                        cell.textContent = '✓';
                    }
                } else {
                    cell.textContent = '-';
                }

                tableGrid.appendChild(cell);
            }
        }
    }
}

// 遊戲啟動
let game;
window.addEventListener('DOMContentLoaded', () => {
    game = new Game();
});

// 鍵盤支持（1234鍵選擇答案）
document.addEventListener('keydown', (e) => {
    if (e.key >= '1' && e.key <= '4') {
        const buttons = document.querySelectorAll('.answer-btn');
        const index = parseInt(e.key) - 1;
        if (buttons[index] && !buttons[index].disabled) {
            buttons[index].click();
        }
    }
});
