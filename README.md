# TikTok Live Chat Reader

接收 TikTok 直播間的即時事件：留言、成員進場、禮物等。

## 安裝

```bash
npm install
```

## 使用方式

### 命令列

```bash
# 預設使用 t7vomg9
npm start

# 指定直播間用戶
npm start -- t7vomg9
```

### 作為模組匯入

```javascript
import { TikTokLiveReader } from './index.js';

const reader = new TikTokLiveReader('t7vomg9');

// 自定義事件處理
reader.onChat = (nickname, message) => {
  console.log(`💬 [${nickname}]: ${message}`);
};

reader.onGift = (nickname, giftName, count) => {
  console.log(`🎁 [${nickname}] 送 ${giftName} x${count}`);
};

reader.onMember = (nickname) => {
  console.log(`👋 [${nickname}] 進來了`);
};

await reader.connect();
```

## 支援事件

| 事件 | 回調參數 | 說明 |
|------|----------|------|
| `onChat` | nickname, message | 收到留言 |
| `onGift` | nickname, giftName, count | 收到禮物 |
| `onMember` | nickname | 成員進場 |
| `onStreamEnd` | reason | 直播結束 |
| `onDisconnect` | - | 連線中斷 |

## 授權

MIT License