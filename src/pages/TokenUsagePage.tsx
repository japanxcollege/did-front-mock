import { PageSection } from '../components/PageSection'

export function TokenUsagePage() {
  return (
    <div className="page">
      <header className="page-header">
        <h1>トークン利用メニュー</h1>
        <p>トークンの送付、交換、イベント利用に関するUIサンプルです。</p>
      </header>

      <PageSection
        title="トークン送信"
        description="ユーザー検索やQR/NFC読み込みによるトークン送付を想定した画面です。"
      >
        <form className="form-grid">
          <label>
            送信元ウォレット
            <input type="text" placeholder="0x1234..." />
          </label>
          <label>
            送信方法
            <select defaultValue="search">
              <option value="search">ユーザー検索</option>
              <option value="qr">QR読み込み</option>
              <option value="nfc">NFCタップ</option>
            </select>
          </label>
          <label className="full-width">
            送信先
            <input type="text" placeholder="ユーザー名 / DID / ウォレットアドレス" />
          </label>
          <label>
            トークン数
            <input type="number" min={0} placeholder="100" />
          </label>
          <label className="full-width">
            メモ
            <textarea rows={2} placeholder="送信理由やメモを入力" />
          </label>
          <div className="form-actions">
            <button type="button" className="primary">
              トークンを送信
            </button>
            <button type="button" className="secondary">
              QRを読み込む
            </button>
            <button type="button" className="ghost-button">
              NFCを使用
            </button>
          </div>
        </form>
      </PageSection>

      <PageSection
        title="トークン交換（NFT）"
        description="トークンとNFTの交換申請を行うための画面です。"
      >
        <form className="form-grid">
          <label>
            交換コレクション
            <input type="text" placeholder="NFTコレクション名" />
          </label>
          <label>
            必要トークン数
            <input type="number" min={0} placeholder="500" />
          </label>
          <label className="full-width">
            交換条件
            <textarea rows={3} placeholder="例：限定数、抽選制、先着制など" />
          </label>
          <label>
            配送方法
            <select defaultValue="airdrop">
              <option value="airdrop">ウォレットへエアドロップ</option>
              <option value="manual">手動送信</option>
            </select>
          </label>
          <div className="form-actions">
            <button type="button" className="primary">
              交換を申請
            </button>
            <button type="button" className="secondary">
              NFT詳細を確認
            </button>
          </div>
        </form>
      </PageSection>

      <PageSection
        title="イベントでの利用"
        description="イベント参加時のトークン利用や決済タイミングを管理する画面です。"
      >
        <form className="form-grid">
          <label>
            対象イベント
            <input type="text" placeholder="イベント名またはID" />
          </label>
          <label>
            利用タイミング
            <select defaultValue="deadline">
              <option value="reservation">予約時に引き落とし</option>
              <option value="deadline">特定期日で自動決済</option>
              <option value="onsite">当日会場で決済</option>
            </select>
          </label>
          <label className="full-width">
            決済ルール
            <textarea rows={3} placeholder="キャンセルポリシー、返金条件など" />
          </label>
          <label>
            QRコード
            <input type="text" placeholder="QRコードリンクまたはID" />
          </label>
          <div className="form-actions">
            <button type="button" className="primary">
              決済を設定
            </button>
            <button type="button" className="secondary">
              QRを表示
            </button>
          </div>
        </form>
      </PageSection>
    </div>
  )
}

