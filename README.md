# 🎮 乘法大冒險 - Multiplication Adventure

一款專為 8 歲兒童設計的九九乘法學習網頁遊戲，通過遊戲化的方式讓孩子在玩樂中掌握乘法表！

## ✨ 遊戲特色

- 🎯 **無壓力學習** - 沒有時間限制，專注於正向鼓勵
- 🏆 **獎勵系統** - 收集星星、解鎖徽章，激發學習動機
- 📊 **進度追蹤** - 視覺化的學習進度，看見自己的成長
- 🎨 **精美介面** - 色彩豐富、動畫流暢，吸引兒童注意力
- 💾 **自動存檔** - 使用 LocalStorage 自動保存進度
- 📱 **響應式設計** - 支援電腦、平板、手機

## 🚀 部署到 GitHub Pages

### 方法一：直接上傳（推薦給新手）

1. **創建 GitHub 帳號**
   - 前往 https://github.com 註冊帳號

2. **創建新倉庫**
   - 點擊右上角 `+` → `New repository`
   - 倉庫名稱：`multiplication-game`（可自訂）
   - 設定為 `Public`（公開）
   - 勾選 `Add a README file`
   - 點擊 `Create repository`

3. **上傳遊戲文件**
   - 進入剛創建的倉庫
   - 點擊 `Add file` → `Upload files`
   - 將以下文件拖曳上傳：
     ```
     index.html
     css/style.css
     js/game.js
     js/question.js
     js/storage.js
     ```
   - 點擊 `Commit changes`

4. **啟用 GitHub Pages**
   - 在倉庫頁面點擊 `Settings`（設定）
   - 左側選單找到 `Pages`
   - Source 選擇 `Deploy from a branch`
   - Branch 選擇 `main` 分支，資料夾選擇 `/root`
   - 點擊 `Save`

5. **訪問你的遊戲**
   - 等待 1-2 分鐘後，刷新頁面
   - 會看到一個網址：`https://你的用戶名.github.io/multiplication-game/`
   - 點擊即可遊玩！

### 方法二：使用 Git 命令（進階用戶）

```bash
# 1. 克隆或初始化倉庫
git clone https://github.com/你的用戶名/multiplication-game.git
cd multiplication-game

# 2. 複製遊戲文件到倉庫資料夾

# 3. 提交並推送
git add .
git commit -m "初始化乘法大冒險遊戲"
git push origin main

# 4. 在 GitHub 設定中啟用 Pages（同上方法一步驟4）
```

## 📁 文件結構

```
multiplication-adventure/
├── index.html              # 主頁面
├── css/
│   └── style.css          # 所有樣式
├── js/
│   ├── game.js            # 核心遊戲邏輯
│   ├── question.js        # 題目生成器
│   └── storage.js         # 本地存儲管理
└── README.md              # 說明文件
```

## 🎮 遊戲玩法

### 學習模式
1. 選擇你想練習的乘法表（1-9）
2. 回答 10 道題目
3. 每答對一題獲得星星 ⭐
4. 完成後查看成績和獎牌

### 獎牌系統
- 🏆 **金牌**：10 題全對（獲得雙倍星星）
- 🥈 **銀牌**：答對 8-9 題
- 🥉 **銅牌**：答對 6-7 題

### 徽章收集
- 🎓 **新手上路** - 完成第1個關卡
- 🔥 **連勝高手** - 連續答對10題
- ⚡ **閃電快手** - 5秒內答對1題
- 📚 **勤學苦練** - 完成200道題目
- 🏆 **乘法大師** - 完成全部81個乘法組合
- 💯 **完美主義** - 獲得10次滿分

## 🛠️ 自訂調整

### 修改題目數量
編輯 `js/game.js` 第 8 行：
```javascript
this.totalQuestions = 10;  // 改成你想要的數字（如 5、15）
```

### 修改獎牌標準
編輯 `js/game.js` 的 `getMedal` 函數：
```javascript
getMedal(correctCount) {
    if (correctCount === 10) return 'gold';    // 金牌標準
    if (correctCount >= 8) return 'silver';    // 銀牌標準
    if (correctCount >= 6) return 'bronze';    // 銅牌標準
    return 'none';
}
```

### 修改顏色主題
編輯 `css/style.css` 的 `:root` 區塊：
```css
:root {
    --primary-color: #4A90E2;      /* 主色調 */
    --secondary-color: #F39C12;    /* 次要色（星星顏色）*/
    --success-color: #2ECC71;      /* 成功色（答對時）*/
    /* ... */
}
```

## 🌐 瀏覽器支援

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📊 技術特點

- 純前端實現，無需後端服務器
- 使用 Vanilla JavaScript（無需框架）
- CSS3 動畫與過渡效果
- LocalStorage 數據持久化
- 響應式設計（RWD）
- 無障礙支援（鍵盤操作）

## 🎯 教育目標

1. **知識掌握** - 熟記 1-9 的乘法表
2. **速度提升** - 提高心算速度
3. **自信建立** - 通過正向回饋建立學習信心
4. **自主學習** - 培養自主練習的習慣

## 🐛 已知問題

- Safari 瀏覽器的隱私模式可能無法保存進度（LocalStorage 限制）
- 部分舊版手機瀏覽器動畫效果可能不流暢

## 📝 更新日誌

### v1.0.0 (2026-04-24)
- ✨ 初始版本發布
- 🎮 學習模式完成
- 🏆 獎牌與徽章系統
- 📊 進度追蹤功能
- 💾 本地存儲支援

## 👨‍💻 開發者資訊

此遊戲由 **GameDesigner Agent** 設計開發，遵循以下設計原則：

- **玩家第一** - 所有設計以兒童體驗為中心
- **正向強化** - 無懲罰機制，專注於鼓勵
- **漸進式難度** - 從簡單到困難的平滑曲線
- **即時回饋** - 每個行為都有立即的反應

## 📄 授權

MIT License - 可自由使用、修改和分發

## 🙏 鳴謝

- 設計靈感來自 Khan Academy Kids 和 Prodigy Math
- 圖標使用 Unicode Emoji（無版權問題）
- 感謝所有測試遊戲的小朋友們！

## 📞 聯繫與回饋

如有問題或建議，歡迎在 GitHub 上提交 Issue！

---

**祝小朋友們學習愉快！🎉**
