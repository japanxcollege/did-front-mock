import { PageSection } from '../components/PageSection'

export function RoleFlowPage() {
  return (
    <div className="page">
      <header className="page-header">
        <h1>ロール型ワークフロー</h1>
        <p>ロール案件の募集から承認、トークン付与までを整理した画面です。</p>
      </header>

      <PageSection
        title="主催者ロール管理"
        description="主催者・共同主催者ロールの付与や失効をまとめて操作します。"
      >
        <form className="form-grid">
          <label>
            ロール対象者
            <input type="text" placeholder="名前 / DID / メールアドレス" />
          </label>
          <label>
            役割
            <select defaultValue="organizer">
              <option value="organizer">主催者</option>
              <option value="co-organizer">共同主催者</option>
              <option value="lead">リード</option>
            </select>
          </label>
          <label className="full-width">
            期間
            <input type="text" placeholder="例：2025/01/01 - 2025/03/31" />
          </label>
          <div className="form-actions">
            <button type="button" className="primary">
              付与する
            </button>
            <button type="button" className="secondary">
              共同主催者を招待
            </button>
          </div>
        </form>
      </PageSection>

      <PageSection
        title="ロール募集の作成"
        description="オンライン／オフライン案件向けの募集要項テンプレートを設定します。"
      >
        <form className="form-grid">
          <label>
            ロール名
            <input type="text" placeholder="例：イベント運営サポート" />
          </label>
          <label>
            募集期間
            <input type="text" placeholder="例：募集開始・締切日を記載" />
          </label>
          <fieldset className="fieldset">
            <legend>活動場所</legend>
            <label>
              形式
              <select defaultValue="online">
                <option value="online">オンライン</option>
                <option value="offline">オフライン</option>
                <option value="hybrid">ハイブリッド</option>
              </select>
            </label>
            <label>
              拠点 / URL
              <input type="text" placeholder="オンラインURLまたは場所" />
            </label>
            <button type="button">Google Meetを発行</button>
            <button type="button" className="secondary">
              地図を設定
            </button>
          </fieldset>
          <label className="full-width">
            AI広報文の指示
            <textarea rows={3} placeholder="想定ターゲット、役割の目的など" />
          </label>
          <div className="horizontal-actions">
            <button type="button">AIで広報文生成</button>
            <button type="button" className="secondary">
              URLを発行
            </button>
            <button type="button" className="ghost-button">
              QRコード生成
            </button>
          </div>
          <fieldset className="fieldset">
            <legend>トークン設定</legend>
            <label>
              付与トークン
              <input type="number" min={0} placeholder="150" />
            </label>
            <label>
              付与タイミング
              <select defaultValue="milestone">
                <option value="after">完了後</option>
                <option value="milestone">成果物承認後</option>
                <option value="manual">手動付与</option>
              </select>
            </label>
          </fieldset>
          <fieldset className="fieldset">
            <legend>固定メッセージ</legend>
            <label>
              メッセージ内容
              <textarea rows={3} placeholder="参加ありがとうございます..." />
            </label>
            <button type="button">AIで提案</button>
          </fieldset>
          <label className="full-width">
            その他条件
            <textarea rows={3} placeholder="例：契約条件、提出物、コミュニケーション手段など" />
          </label>
          <div className="form-actions">
            <button type="button" className="primary">
              下書きを保存
            </button>
            <button type="button" className="secondary">
              コピーを作成
            </button>
            <button type="button" className="ghost-button">
              デフォルトとして保存
            </button>
          </div>
        </form>
      </PageSection>

      <PageSection
        title="掲載設定"
        description="主催者・コミュニティ・タグ単位でロール募集を掲載するための設定です。"
      >
        <div className="card-list">
          <article className="list-card">
            <header>
              <h3>主催者ページ</h3>
              <span className="status-badge success">公開中</span>
            </header>
            <p>主催者プロフィールにロール募集を表示する設定。</p>
            <div className="horizontal-actions">
              <button type="button">掲載を編集</button>
              <button type="button" className="secondary">
                プレビュー
              </button>
            </div>
          </article>
          <article className="list-card">
            <header>
              <h3>コミュニティ掲載</h3>
              <span className="status-badge in-progress">承認待ち</span>
            </header>
            <p>コミュニティ管理者の承認後に公開されます。</p>
            <div className="horizontal-actions">
              <button type="button">承認依頼を送る</button>
              <button type="button" className="secondary">
                タグ設定
              </button>
            </div>
          </article>
        </div>
      </PageSection>

      <PageSection
        title="ユーザー登録画面"
        description="立候補者が検索やソートでロールを探すためのUIです。"
      >
        <form className="search-panel">
          <input type="search" placeholder="役割を検索（漢字・英字・カタカナ対応）" />
          <select defaultValue="all">
            <option value="all">すべてのロール</option>
            <option value="online">オンライン</option>
            <option value="onsite">オフライン</option>
          </select>
          <input type="date" />
          <select defaultValue="community">
            <option value="community">コミュニティで絞り込み</option>
            <option value="tag">タグで絞り込み</option>
          </select>
          <button type="button" className="primary">
            検索する
          </button>
        </form>

        <div className="card-list">
          <article className="list-card">
            <header>
              <h3>イベント運営サポート</h3>
              <span className="status-badge success">募集中</span>
            </header>
            <p>オンラインMTG / 週1回 / トークン付与：150</p>
            <div className="horizontal-actions">
              <button type="button" className="primary">
                立候補する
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
        title="立候補後のマイページ"
        description="承認フロー、リマインド、共有を行う画面です。"
      >
        <div className="card-list">
          <article className="list-card">
            <header>
              <h3>立候補状況</h3>
              <span className="status-badge in-progress">面談調整中</span>
            </header>
            <p>承認が下りるまでのステータスと主催者との連絡事項をまとめます。</p>
            <div className="horizontal-actions">
              <button type="button">詳細を開く</button>
              <button type="button" className="secondary">
                キャンセル
              </button>
              <button type="button" className="ghost-button">
                シェアリンク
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
                ミーティング調整リンク
                <input type="url" placeholder="https://cal.example.com/meeting" />
              </label>
            </form>
          </article>
        </div>
      </PageSection>

      <PageSection
        title="成果物の提出・承認"
        description="成果物をアップロードして承認し、トークン付与へ進みます。"
      >
        <form className="form-grid">
          <label className="full-width">
            成果物アップロード
            <input type="file" multiple />
          </label>
          <label className="full-width">
            成果物メモ
            <textarea rows={3} placeholder="提出物の概要、補足説明など" />
          </label>
          <div className="form-actions">
            <button type="button" className="primary">
              提出する
            </button>
            <button type="button" className="secondary">
              主催者に通知
            </button>
          </div>
        </form>

        <div className="card-list">
          <article className="list-card">
            <header>
              <h3>承認ステータス</h3>
              <span className="status-badge pending">レビュー中</span>
            </header>
            <p>主催者がチェックし、承認後にトークンとVCが付与されます。</p>
            <div className="horizontal-actions">
              <button type="button">承認する</button>
              <button type="button" className="secondary">
                差し戻し
              </button>
            </div>
          </article>
        </div>
      </PageSection>

      <PageSection
        title="次のアクション導線"
        description="アンケートやコミュニティ参加など、継続的な関係構築の導線です。"
      >
        <form className="form-grid">
          <label>
            アンケートURL
            <input type="url" placeholder="https://example.com/role-survey" />
          </label>
          <label>
            アンケート回答報酬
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

