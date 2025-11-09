import { PageSection } from '../components/PageSection'

export function EventFlowPage() {
  return (
    <div className="page">
      <header className="page-header">
        <h1>イベント型ワークフロー</h1>
        <p>イベントの企画から参加者フォローアップまでの画面を横断的に確認できます。</p>
      </header>

      <PageSection
        title="主催者ロールの付与"
        description="主催者・共同主催者の権限を管理する単純なロール設定です。"
      >
        <form className="form-grid">
          <label>
            メンバー検索
            <input type="text" placeholder="名前 / DID / メールアドレス" />
          </label>
          <label>
            付与するロール
            <select defaultValue="organizer">
              <option value="organizer">主催者</option>
              <option value="co-organizer">共同主催者</option>
              <option value="support">サポート</option>
            </select>
          </label>
          <label className="full-width">
            メモ
            <textarea rows={2} placeholder="ロール付与の背景や期限などを入力" />
          </label>
          <div className="form-actions">
            <button type="button" className="primary">
              ロールを付与
            </button>
            <button type="button" className="secondary">
              権限一覧を表示
            </button>
          </div>
        </form>
      </PageSection>

      <PageSection
        title="イベント立ち上げツール"
        description="開催情報やトークン配布条件などをまとめて設定するための画面です。"
      >
        <form className="form-grid">
          <label>
            イベント名
            <input type="text" placeholder="例：Web3勉強会 #01" />
          </label>
          <label>
            タグ
            <input type="text" placeholder="例：テック, 勉強会, コミュニティ" />
          </label>
          <fieldset className="fieldset">
            <legend>開催日時（複数回）</legend>
            <label>
              1回目
              <input type="datetime-local" />
            </label>
            <label>
              2回目
              <input type="datetime-local" />
            </label>
            <button type="button" className="ghost-button">
              + 日程を追加
            </button>
          </fieldset>
          <fieldset className="fieldset">
            <legend>開催場所</legend>
            <label>
              開催形式
              <select defaultValue="offline">
                <option value="online">オンライン</option>
                <option value="offline">オフライン</option>
                <option value="hybrid">ハイブリッド</option>
              </select>
            </label>
            <label>
              会場 / URL
              <input type="text" placeholder="会場名またはオンラインURL" />
            </label>
            <button type="button">Google Meetを発行</button>
            <button type="button" className="secondary">
              地図情報をセット
            </button>
          </fieldset>
          <label className="full-width">
            AI広報文の指示
            <textarea rows={3} placeholder="ターゲット, 目的, トーンなどを記載" />
          </label>
          <div className="horizontal-actions">
            <button type="button">AIで広報文を生成</button>
            <button type="button" className="secondary">
              生成文を編集
            </button>
            <button type="button" className="ghost-button">
              QRコードを作成
            </button>
          </div>
          <label>
            募集人数
            <input type="number" min={1} placeholder="30" />
          </label>
          <label>
            募集締切
            <input type="date" />
          </label>
          <label>
            承認制
            <select defaultValue="manual">
              <option value="auto">自動承認</option>
              <option value="manual">手動承認</option>
            </select>
          </label>
          <fieldset className="fieldset">
            <legend>トークン設定</legend>
            <label>
              付与トークン
              <input type="number" min={0} placeholder="100" />
            </label>
            <label>
              付与タイミング
              <select defaultValue="after">
                <option value="after">イベント終了後に自動</option>
                <option value="manual">手動で付与</option>
                <option value="milestone">条件達成時</option>
              </select>
            </label>
            <label>
              必要トークン
              <input type="number" min={0} placeholder="50" />
            </label>
            <label>
              収集条件
              <textarea rows={2} placeholder="例：コミュニティメンバーのみ、紹介コード必須など" />
            </label>
          </fieldset>
          <fieldset className="fieldset">
            <legend>メッセージテンプレート</legend>
            <label>
              固定メッセージ
              <textarea rows={3} placeholder="参加ありがとうございます..." />
            </label>
            <button type="button">AIで生成</button>
          </fieldset>
          <label className="full-width">
            詳細設定
            <textarea
              rows={4}
              placeholder="懇親会の有無、備考、キャンセルポリシー、その他条件などを整理"
            />
          </label>
          <div className="form-actions">
            <button type="button" className="primary">
              下書きを保存
            </button>
            <button type="button" className="secondary">
              デフォルト設定として保存
            </button>
            <button type="button" className="ghost-button">
              設定をコピー
            </button>
          </div>
        </form>
      </PageSection>

      <PageSection
        title="掲載管理"
        description="イベントを主催者・コミュニティ・タグ単位で公開する設定です。"
      >
        <div className="card-list">
          <article className="list-card">
            <header>
              <h3>主催者ページ掲載</h3>
              <span className="status-badge in-progress">下書き</span>
            </header>
            <p>主催者プロフィール上にイベントを表示する設定を確認します。</p>
            <div className="horizontal-actions">
              <button type="button">掲載設定</button>
              <button type="button" className="secondary">
                プレビュー
              </button>
            </div>
          </article>
          <article className="list-card">
            <header>
              <h3>コミュニティ掲載</h3>
              <span className="status-badge success">公開中</span>
            </header>
            <p>特定コミュニティ内のみに表示する場合の表示条件を管理します。</p>
            <div className="horizontal-actions">
              <button type="button">アクセス条件</button>
              <button type="button" className="secondary">
                タグを編集
              </button>
            </div>
          </article>
        </div>
      </PageSection>

      <PageSection
        title="ユーザー登録画面"
        description="ユーザーがイベントを検索し、申込むまでの画面イメージです。"
      >
        <form className="search-panel">
          <input type="search" placeholder="キーワード検索（漢字・英字・カタカナ対応）" />
          <select defaultValue="all">
            <option value="all">すべてのカテゴリ</option>
            <option value="event">イベント</option>
            <option value="helpers">お手伝い</option>
            <option value="token">トークン利用</option>
          </select>
          <input type="date" />
          <select defaultValue="anywhere">
            <option value="anywhere">場所で絞り込む</option>
            <option value="online">オンライン</option>
            <option value="tokyo">東京</option>
            <option value="osaka">大阪</option>
          </select>
          <button type="button" className="primary">
            検索する
          </button>
        </form>

        <div className="card-list">
          <article className="list-card">
            <header>
              <h3>Web3勉強会 #01</h3>
              <span className="status-badge success">募集中</span>
            </header>
            <p>オンライン / 2025-12-01 19:00 / トークン必要: 50</p>
            <div className="horizontal-actions">
              <button type="button" className="primary">
                参加申請
              </button>
              <button type="button" className="secondary">
                お気に入り
              </button>
              <button type="button" className="ghost-button">
                シェア
              </button>
            </div>
          </article>
        </div>
      </PageSection>

      <PageSection
        title="参加者マイページ"
        description="申込後に確認できる予約状況やリマインド設定の画面です。"
      >
        <div className="card-list">
          <article className="list-card">
            <header>
              <h3>参加予定イベント</h3>
              <span className="status-badge in-progress">承認待ち</span>
            </header>
            <p>参加申請のステータス、送信された固定メッセージ、共有ボタンを確認できます。</p>
            <div className="horizontal-actions">
              <button type="button">詳細を開く</button>
              <button type="button" className="secondary">
                予約をキャンセル
              </button>
              <button type="button" className="ghost-button">
                シェアリンクをコピー
              </button>
            </div>
          </article>
          <article className="list-card">
            <header>
              <h3>通知設定</h3>
            </header>
            <form className="form-grid">
              <label>
                メール通知
                <input type="checkbox" defaultChecked />
              </label>
              <label>
                公式LINE通知
                <input type="checkbox" defaultChecked />
              </label>
              <label className="full-width">
                Remind送信タイミング
                <select defaultValue="one-day">
                  <option value="one-day">1日前</option>
                  <option value="three-hours">3時間前</option>
                  <option value="custom">カスタム</option>
                </select>
              </label>
            </form>
          </article>
        </div>
      </PageSection>

      <PageSection
        title="参加チェックとトークン付与"
        description="オンライン・オフライン双方での参加確認とトークン配布の導線です。"
      >
        <div className="card-list two-columns">
          <article className="list-card">
            <header>
              <h3>オンラインイベント</h3>
            </header>
            <ul>
              <li>会終了時に一括で付与</li>
              <li>合言葉入力で付与</li>
              <li>QRコード読み込みで付与</li>
            </ul>
            <div className="horizontal-actions">
              <button type="button" className="primary">
                合言葉を発行
              </button>
              <button type="button" className="secondary">
                QRコードを表示
              </button>
            </div>
          </article>
          <article className="list-card">
            <header>
              <h3>オフラインイベント</h3>
            </header>
            <ul>
              <li>入場時QRコードを読み取り</li>
              <li>主催者による承認後に付与</li>
              <li>写真報告があれば後から承認</li>
            </ul>
            <div className="horizontal-actions">
              <button type="button">QRスキャナーを開く</button>
              <button type="button" className="secondary">
                写真報告を確認
              </button>
            </div>
          </article>
        </div>
      </PageSection>

      <PageSection
        title="次への導線"
        description="アンケートやコミュニティ参加など、次アクションを促す画面です。"
      >
        <form className="form-grid">
          <label>
            アンケートURL
            <input type="url" placeholder="https://example.com/form" />
          </label>
          <label>
            アンケート回答報酬トークン
            <input type="number" min={0} placeholder="20" />
          </label>
          <label className="full-width">
            コミュニティ招待リンク
            <input type="url" placeholder="https://example.com/community" />
          </label>
          <label>
            招待報酬トークン
            <input type="number" min={0} placeholder="10" />
          </label>
          <div className="form-actions">
            <button type="button" className="primary">
              導線を保存
            </button>
            <button type="button" className="secondary">
              プレビューを送信
            </button>
          </div>
        </form>
      </PageSection>
    </div>
  )
}

