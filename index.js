import pkg from 'tiktok-live-connector';
const { TikTokLiveConnection } = pkg;

/**
 * TikTok Live Chat Reader
 * 接收 TikTok 直播間的即時留言、成員進場、禮物等事件
 */

class TikTokLiveReader {
  constructor(uniqueId, options = {}) {
    this.uniqueId = uniqueId;
    this.connection = new TikTokLiveConnection(uniqueId, options);
    this.isConnected = false;

    this._setupEventHandlers();
  }

  _setupEventHandlers() {
    // 留言事件
    this.connection.on('chat', (data) => {
      const nickname = data.user?.nickname || data.uniqueId || '匿名';
      this.onChat?.(nickname, data.comment, data);
    });

    // 禮物事件
    this.connection.on('gift', (data) => {
      const nickname = data.user?.nickname || data.uniqueId || '匿名';
      this.onGift?.(nickname, data.giftName, data.repeatCount, data);
    });

    // 成員進場事件
    this.connection.on('member', (data) => {
      const nickname = data.user?.nickname || data.uniqueId || '匿名';
      this.onMember?.(nickname, data);
    });

    // 直播結束事件
    this.connection.on('streamEnd', (reason) => {
      this.isConnected = false;
      this.onStreamEnd?.(reason);
    });

    // 連線中斷事件
    this.connection.on('disconnect', () => {
      this.isConnected = false;
      this.onDisconnect?.();
    });
  }

  /**
   * 連接到直播間
   */
  async connect() {
    try {
      await this.connection.connect();
      this.isConnected = true;
      console.log(`✅ 已連接到 TikTok 直播間: @${this.uniqueId}`);
      return true;
    } catch (error) {
      console.error('❌ 連接失敗:', error.message);
      return false;
    }
  }

  /**
   * 中斷連線
   */
  disconnect() {
    this.connection.disconnect();
    this.isConnected = false;
  }

  // 事件回調（可自行覆寫）
  onChat(nickname, message, rawData) {
    console.log(`💬 [${nickname}]: ${message}`);
  }

  onGift(nickname, giftName, count, rawData) {
    console.log(`🎁 [${nickname}] 送禮物: ${giftName} x${count}`);
  }

  onMember(nickname, rawData) {
    console.log(`👋 [${nickname}] 進入了直播間`);
  }

  onStreamEnd(reason) {
    console.log(`📴 直播結束: ${reason || '未知原因'}`);
  }

  onDisconnect() {
    console.log('⚠️ 連線中斷');
  }
}

// 主程式入口
async function main() {
  const username = process.argv[2] || 't7vomg9';

  console.log(`\n📺 TikTok Live Chat Reader`);
  console.log(`   連接用戶: @${username}`);
  console.log(`   按 Ctrl+C 結束\n`);

  const reader = new TikTokLiveReader(username);

  // 自定義事件處理
  reader.onChat = (nickname, message) => {
    console.log(`💬 [${nickname}]: ${message}`);
  };

  reader.onGift = (nickname, giftName, count) => {
    console.log(`🎁 [${nickname}] 送禮物: ${giftName} x${count}`);
  };

  reader.onMember = (nickname) => {
    console.log(`👋 [${nickname}] 進入了直播間`);
  };

  reader.onStreamEnd = (reason) => {
    console.log(`📴 直播結束`);
    process.exit(0);
  };

  await reader.connect();
}

// 匯出模組
export { TikTokLiveReader, TikTokLiveConnection };
export default TikTokLiveReader;

// 如果直接執行此檔案
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}