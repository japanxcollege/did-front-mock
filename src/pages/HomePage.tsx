import { InfoCard } from '../components/InfoCard'

const sections = [
  {
    title: 'エントリー導線',
    description:
      'LINE認証からプロフィール設定、自分の記事まで、初回オンボーディングに必要な画面遷移をまとめています。',
    to: '/entry',
  },
  {
    title: 'イベント型ワークフロー',
    description:
      'イベントの立ち上げから掲載、参加者対応、トークンの付与までの一連フローを確認できます。',
    to: '/events',
  },
  {
    title: 'ロール型ワークフロー',
    description:
      '主催者ロールの付与やロール募集、承認オペレーションを管理するための画面です。',
    to: '/roles',
  },
  {
    title: 'NFT保有者向けアクション',
    description: 'NFTホルダー限定のアクセス権管理やプッシュ通知設定を管理します。',
    to: '/nft-actions',
  },
  {
    title: 'トークン利用メニュー',
    description: 'トークンの送付、交換、イベントでの利用チャネルをまとめています。',
    to: '/token-usage',
  },
]

export function HomePage() {
  return (
    <div className="page">
      <header className="page-header">
        <h1>DIDモック ダッシュボード</h1>
        <p>
          プロトタイプ用の画面遷移まとめです。各カードから詳細なフォーム画面に移動し、ボタンや入力項目の配置を確認できます。
        </p>
      </header>

      <div className="grid-columns">
        {sections.map((section) => (
          <InfoCard key={section.to} {...section} />
        ))}
      </div>
    </div>
  )
}

