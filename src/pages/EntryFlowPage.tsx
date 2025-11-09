import { PageSection } from '../components/PageSection'

export function EntryFlowPage() {
  return (
    <div className="page">
      <header className="page-header">
        <h1>エントリー導線</h1>
        <p>LINE公式アカウントからDID発行後のプロフィール設定までをシミュレーションできます。</p>
      </header>

      <PageSection
        title="LINE認証のセットアップ"
        description="公式アカウント連携とLINEログインに必要な情報を確認する画面です。"
      >
        <form className="form-grid">
          <label>
            チャネルID
            <input type="text" placeholder="1234567890" />
          </label>
          <label>
            チャネルシークレット
            <input type="password" placeholder="••••••••" />
          </label>
          <label className="full-width">
            Webhook URL
            <input type="url" placeholder="https://example.com/line/webhook" />
          </label>
          <div className="form-actions">
            <button type="button">LINEでログインをテスト</button>
            <button type="button" className="secondary">
              Webhook疎通チェック
            </button>
          </div>
        </form>
      </PageSection>

      <PageSection
        title="電話番号・SMS認証"
        description="SMSでの二段階認証を想定した入力フォームです。"
      >
        <form className="form-grid">
          <label className="full-width">
            電話番号
            <input type="tel" placeholder="+81-90-1234-5678" />
          </label>
          <div className="form-actions">
            <button type="button">認証コードを送信</button>
          </div>
          <label>
            認証コード
            <input type="text" placeholder="123456" maxLength={6} />
          </label>
          <div className="form-actions">
            <button type="button" className="primary">
              コードを確認
            </button>
          </div>
        </form>
      </PageSection>

      <PageSection
        title="アカウント開設・DID付与"
        description="SMS認証後に自動生成されるDIDと初期設定を確認します。"
      >
        <form className="form-grid">
          <label>
            自動生成DID
            <input type="text" placeholder="did:example:0000-1111-2222-3333" />
          </label>
          <label>
            DIDメタデータ
            <textarea rows={3} placeholder="キーの紐付け、発行者、タイムスタンプなど" />
          </label>
          <div className="form-actions">
            <button type="button">DIDを確定</button>
            <button type="button" className="secondary">
              DID証明書をプレビュー
            </button>
          </div>
        </form>
      </PageSection>

      <PageSection
        title="アカウント設定"
        description="プロフィール情報や公開範囲の設定をまとめるフォームです。"
      >
        <form className="form-grid">
          <label>
            表示名
            <input type="text" placeholder="山田 太郎" />
          </label>
          <label>
            プロフィール写真
            <input type="file" accept="image/*" />
          </label>
          <label className="full-width">
            自己紹介
            <textarea rows={3} placeholder="キーワードや役割、興味分野などを自由に入力" />
          </label>
          <label>
            SNSリンク
            <input type="url" placeholder="https://twitter.com/username" />
          </label>
          <label>
            メールアドレス
            <input type="email" placeholder="user@example.com" />
          </label>
          <label>
            交換範囲
            <select defaultValue="public">
              <option value="public">全体公開</option>
              <option value="community">コミュニティ内</option>
              <option value="private">承認制</option>
            </select>
          </label>
          <fieldset className="full-width fieldset">
            <legend>連携SNS</legend>
            <label>
              <input type="checkbox" /> X（旧Twitter）
            </label>
            <label>
              <input type="checkbox" /> Instagram
            </label>
            <label>
              <input type="checkbox" /> LinkedIn
            </label>
          </fieldset>
          <div className="form-actions">
            <button type="button" className="primary">
              設定を保存
            </button>
            <button type="button" className="secondary">
              プレビューを見る
            </button>
          </div>
        </form>
      </PageSection>

      <PageSection
        title="自分の記事管理"
        description="本人または代理ライターによる記事作成の依頼管理を想定した画面です。"
      >
        <div className="card-list">
          <article className="list-card">
            <header>
              <h3>新規記事を依頼</h3>
              <span className="status-badge pending">未依頼</span>
            </header>
            <p>プロフィール記事を作成し、公開承認フローに回します。</p>
            <div className="horizontal-actions">
              <button type="button" className="primary">
                依頼を送信
              </button>
              <button type="button" className="secondary">
                テンプレートを確認
              </button>
            </div>
          </article>
          <article className="list-card">
            <header>
              <h3>ライター割り当て</h3>
              <span className="status-badge in-progress">下書き中</span>
            </header>
            <p>候補ライターを選択し、入稿スケジュールを確認します。</p>
            <div className="horizontal-actions">
              <button type="button">ライターを選択</button>
              <button type="button" className="secondary">
                チャットを開く
              </button>
            </div>
          </article>
        </div>
      </PageSection>
    </div>
  )
}

