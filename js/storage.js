/**
 * 本地存儲管理器
 * 負責保存和讀取玩家進度數據
 */

class StorageManager {
    constructor() {
        this.storageKey = 'multiplicationAdventure';
        this.defaultData = this.getDefaultData();
    }

    /**
     * 獲取預設數據結構
     */
    getDefaultData() {
        return {
            player: {
                totalStars: 0,
                totalQuestions: 0,
                totalCorrect: 0,
                completedLevels: [],
                badges: [],
                highScores: {
                    speed: 0,
                    accuracy: 0
                },
                progress: {} // 格式: "3x7": {medal: "gold", stars: 20, attempts: 3}
            },
            settings: {
                soundEnabled: true,
                fontSize: 'medium'
            },
            lastPlayed: null
        };
    }

    /**
     * 保存數據到 localStorage
     */
    save(data) {
        try {
            const jsonData = JSON.stringify(data);
            localStorage.setItem(this.storageKey, jsonData);
            return true;
        } catch (error) {
            console.error('儲存失敗:', error);
            return false;
        }
    }

    /**
     * 從 localStorage 讀取數據
     */
    load() {
        try {
            const jsonData = localStorage.getItem(this.storageKey);
            if (!jsonData) {
                return this.defaultData;
            }
            const data = JSON.parse(jsonData);
            // 合併預設值（防止結構變更）
            return this.mergeWithDefaults(data);
        } catch (error) {
            console.error('讀取失敗:', error);
            return this.defaultData;
        }
    }

    /**
     * 合併已保存數據與預設數據
     */
    mergeWithDefaults(savedData) {
        return {
            player: {
                ...this.defaultData.player,
                ...savedData.player,
                progress: savedData.player?.progress || {}
            },
            settings: {
                ...this.defaultData.settings,
                ...savedData.settings
            },
            lastPlayed: savedData.lastPlayed || null
        };
    }

    /**
     * 重置所有數據
     */
    reset() {
        const confirmed = confirm('確定要重置所有進度嗎？此操作無法復原！');
        if (confirmed) {
            localStorage.removeItem(this.storageKey);
            return this.defaultData;
        }
        return null;
    }

    /**
     * 檢查 localStorage 是否可用
     */
    isAvailable() {
        try {
            const testKey = '__storage_test__';
            localStorage.setItem(testKey, 'test');
            localStorage.removeItem(testKey);
            return true;
        } catch (error) {
            console.warn('localStorage 不可用，將使用記憶體存儲');
            return false;
        }
    }
}

// 創建全域實例
const storageManager = new StorageManager();
