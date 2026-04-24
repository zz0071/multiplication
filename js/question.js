/**
 * 題目生成器
 * 負責生成乘法題目和選項
 */

class QuestionGenerator {
    constructor() {
        this.usedQuestions = new Set();
    }

    /**
     * 生成一個乘法題目
     * @param {number} multiplier - 乘法表（1-9）
     * @param {number} questionsCount - 已生成的題目數
     * @returns {Object} 題目對象
     */
    generate(multiplier, questionsCount = 0) {
        // 生成乘數（1-9）
        const multiplicand = this.getRandomMultiplicand(multiplier, questionsCount);
        const answer = multiplier * multiplicand;

        // 生成選項（包含正確答案和3個干擾項）
        const options = this.generateOptions(answer, multiplier, multiplicand);

        return {
            num1: multiplier,
            num2: multiplicand,
            answer: answer,
            options: options,
            questionText: `${multiplier} × ${multiplicand} = ?`
        };
    }

    /**
     * 獲取隨機乘數（避免短期內重複）
     */
    getRandomMultiplicand(multiplier, questionsCount) {
        // 前9題確保覆蓋1-9
        if (questionsCount < 9) {
            const sequence = [1, 2, 3, 4, 5, 6, 7, 8, 9];
            this.shuffleArray(sequence);
            return sequence[questionsCount];
        }
        
        // 後續隨機
        return Math.floor(Math.random() * 9) + 1;
    }

    /**
     * 生成4個選項（1個正確 + 3個干擾）
     */
    generateOptions(correctAnswer, num1, num2) {
        const distractors = [];
        const usedNumbers = new Set([correctAnswer]);

        // 策略1: 相鄰答案 (±1, ±2)
        this.addDistractor(distractors, usedNumbers, correctAnswer - 1);
        this.addDistractor(distractors, usedNumbers, correctAnswer + 1);

        // 策略2: 相鄰乘法表結果
        if (distractors.length < 3 && num2 > 1) {
            this.addDistractor(distractors, usedNumbers, num1 * (num2 - 1));
        }
        if (distractors.length < 3 && num2 < 9) {
            this.addDistractor(distractors, usedNumbers, num1 * (num2 + 1));
        }

        // 策略3: 數字反轉或加法混淆
        if (distractors.length < 3) {
            this.addDistractor(distractors, usedNumbers, this.reverseNumber(correctAnswer));
        }
        if (distractors.length < 3) {
            this.addDistractor(distractors, usedNumbers, num1 + num2);
        }

        // 填充剩餘干擾項
        while (distractors.length < 3) {
            const offset = Math.floor(Math.random() * 10) - 5; // -5 到 +5
            const distractor = correctAnswer + offset;
            this.addDistractor(distractors, usedNumbers, distractor);
        }

        // 組合並打亂
        const allOptions = [correctAnswer, ...distractors.slice(0, 3)];
        this.shuffleArray(allOptions);

        return allOptions;
    }

    /**
     * 添加干擾項（確保有效且不重複）
     */
    addDistractor(distractors, usedNumbers, value) {
        if (value > 0 && value <= 81 && !usedNumbers.has(value)) {
            distractors.push(value);
            usedNumbers.add(value);
        }
    }

    /**
     * 數字反轉（例如 24 → 42）
     */
    reverseNumber(num) {
        return parseInt(num.toString().split('').reverse().join(''));
    }

    /**
     * 洗牌算法（Fisher-Yates）
     */
    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    /**
     * 重置已使用題目記錄
     */
    reset() {
        this.usedQuestions.clear();
    }
}

// 創建全域實例
const questionGenerator = new QuestionGenerator();
