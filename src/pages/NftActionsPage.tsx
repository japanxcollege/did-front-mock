import { PageSection } from '../components/PageSection'

export function NftActionsPage() {
  return (
    <div className="page">
      <header className="page-header">
        <h1>NFT保有者向けアクション</h1>
        <p>NFTホルダー限定のアクセス制御や通知オプションの画面をまとめています。</p>
      </header>

      <PageSection
        title="アクセス権限管理"
        description="NFT保有量や種類によるアクセスコントロールを設定します。"
      >
        <form className="form-grid">
          <label>
            対象コレクション
            <input type="text" placeholder="コレクション名またはコントラクトアドレス" />
          </label>
          <label>
            必要保有数
            <input type="number" min={1} placeholder="1" />
          </label>
          <label className="full-width">
            権限種別
            <select defaultValue="ticket">
              <option value="ticket">オフライン参加チケット</option>
              <option value="stream">オンラインURLアクセス</option>
              <option value="article">限定記事閲覧</option>
              <option value="vote">投票</option>
            </select>
          </label>
          <label className="full-width">
            制限メモ
            <textarea rows={3} placeholder="例：有効期限、特定ユーティリティの説明など" />
          </label>
          <div className="form-actions">
            <button type="button" className="primary">
              権限を設定
            </button>
            <button type="button" className="secondary">
              プレビューを開く
            </button>
          </div>
        </form>
      </PageSection>

      <PageSection
        title="チケット読み込み"
        description="会場受付でNFTを確認し、入場処理を行うための画面です。"
      >
        <div className="card-list">
          <article className="list-card">
            <header>
              <h3>オフラインイベント入場</h3>
            </header>
            <p>受付端末でウォレットアドレスまたはQRコードを読み込み、保有NFTを検証します。</p>
            <div className="horizontal-actions">
              <button type="button" className="primary">
                ウォレットを接続
              </button>
              <button type="button" className="secondary">
                QRを読み込む
              </button>
            </div>
          </article>
          <article className="list-card">
            <header>
              <h3>オンラインアクセス</h3>
            </header>
            <p>保有NFTに応じた専用URLや記事を表示します。</p>
            <div className="horizontal-actions">
              <button type="button">URLを表示</button>
              <button type="button" className="secondary">
                記事を見る
              </button>
            </div>
          </article>
        </div>
      </PageSection>

      <PageSection
        title="プッシュ通知設定"
        description="NFTホルダー向けにプッシュ配信を行うための設定画面です。"
      >
        <form className="form-grid">
          <label>
            通知タイトル
            <input type="text" placeholder="次回イベントのお知らせ" />
          </label>
          <label className="full-width">
            通知本文
            <textarea rows={3} placeholder="プッシュ通知の本文を入力" />
          </label>
          <label>
            対象ロール
            <select defaultValue="all">
              <option value="all">全NFTホルダー</option>
              <option value="vip">VIPホルダー</option>
              <option value="trial">トライアルホルダー</option>
            </select>
          </label>
          <label>
            配信タイミング
            <input type="datetime-local" />
          </label>
          <div className="form-actions">
            <button type="button" className="primary">
              配信を予約
            </button>
            <button type="button" className="secondary">
              テスト通知を送る
            </button>
          </div>
        </form>
      </PageSection>
    </div>
  )
}

