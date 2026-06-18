export const siteContent = {
  company: {
    name: 'ネクストテック',
    nameEn: 'NextTech',
    tagline: '確実に動く、ビジネスを前進させるデジタル開発',
    description: 'ネクストテックは、日本の中小企業に特化したウェブ・アプリ開発パートナーです。技術的な複雑さを排除し、納期と成果にコミットします。',
  },

  hero: {
    badge: '開発実績 120+ プロジェクト',
    headline: {
      line1: '確実に動く、',
      line2: 'ビジネスを前進させる',
      line3: 'デジタル開発',
    },
    subtext: 'ネクストテックは、日本の中小企業に特化したウェブ・アプリ開発パートナーです。技術的な複雑さを排除し、納期と成果にコミットします。',
    metrics: [
      { value: '120+', label: '開発実績' },
      { value: '98%', label: '顧客満足度' },
      { value: '平均4週間', label: '納品スピード' },
    ],
    cta: {
      primary: '無料相談を予約',
      secondary: '実績を見る',
    },
  },

  portfolio: {
    overline: '実績紹介',
    heading: '開発実績',
    subtext: '確実に成果を出してきたプロジェクトの一部をご紹介します',
    projects: [
      {
        title: '飲食店予約管理システム',
        client: '東京都内レストランチェーン',
        description: '複数店舗の予約を一元管理できるWebアプリケーション。リアルタイム在庫管理と自動確認メール機能により、予約業務の効率が3倍に向上しました。',
        results: [
          '予約処理時間を70%削減',
          '顧客満足度スコア15%向上',
          'ノーショー率を40%削減',
        ],
        technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
      },
      {
        title: 'ECサイトリニューアル',
        client: '健康食品メーカー',
        description: 'レガシーシステムから最新技術スタックへの完全移行。モバイルファーストのデザインとパフォーマンス最適化により、売上が大幅に改善されました。',
        results: [
          'モバイル売上が2.5倍に増加',
          'ページ読込速度を60%改善',
          'カート放棄率を35%削減',
        ],
        technologies: ['Next.js', 'Stripe', 'Shopify', 'Vercel'],
      },
      {
        title: '社内業務管理ダッシュボード',
        client: '製造業（従業員150名）',
        description: '複数のExcelファイルで管理していた業務データを統合。リアルタイムダッシュボードにより、経営判断のスピードと精度が向上しました。',
        results: [
          '月次レポート作成時間を80%削減',
          'データ入力ミスをゼロ化',
          '部門間連携の効率が2倍に',
        ],
        technologies: ['TypeScript', 'Express', 'MySQL', 'Docker'],
      },
    ],
  },

  services: {
    overline: 'サービス',
    heading: '提供サービス',
    subtext: '企画から運用まで、ビジネスの成長を支える包括的な開発サービスを提供します',
    offerings: [
      {
        title: 'Webアプリケーション開発',
        description: 'React、Next.jsを用いた高速で使いやすいWebアプリケーションを開発。レスポンシブデザインで全デバイスに対応し、SEO最適化も標準装備。',
        features: [
          'フルスタック開発（フロント・バック）',
          'モダンな技術スタック',
          'レスポンシブデザイン',
          'SEO最適化',
        ],
        icon: 'Monitor',
      },
      {
        title: 'モバイルアプリ開発',
        description: 'iOS・Android対応のネイティブアプリ、またはReact Nativeを使ったクロスプラットフォームアプリを開発。App Store・Google Playへの申請サポートも対応。',
        features: [
          'iOS・Android両対応',
          'ネイティブ／クロスプラットフォーム',
          'ストア申請サポート',
          'プッシュ通知機能',
        ],
        icon: 'Smartphone',
      },
      {
        title: 'ECサイト構築',
        description: 'Shopify、WooCommerceなどのプラットフォームを活用した高機能ECサイトを構築。決済システム統合から在庫管理まで、売れる仕組みを実装。',
        features: [
          'プラットフォーム選定・構築',
          '決済システム統合',
          '在庫・受注管理',
          'マーケティングツール連携',
        ],
        icon: 'ShoppingCart',
      },
      {
        title: '既存システムの改善・保守',
        description: '動作が遅い、使いづらい既存システムの改善やメンテナンスを提供。技術負債の解消からパフォーマンス改善まで、長期的な運用をサポート。',
        features: [
          'パフォーマンス改善',
          'セキュリティ強化',
          '技術負債の解消',
          '定期メンテナンス',
        ],
        icon: 'Settings',
      },
    ],
  },

  process: {
    overline: '開発プロセス',
    heading: '5ステップで実現',
    subtext: '初回相談から納品まで、明確なプロセスで進行します。各段階で進捗を共有し、安心して開発を進められます。',
    steps: [
      {
        number: '01',
        title: 'ヒアリング・要件定義',
        description: 'ビジネス課題や目標を詳しくお伺いし、最適なソリューションを提案します。予算と納期についても明確にします。',
        duration: '1〜2週間',
      },
      {
        number: '02',
        title: 'デザイン・設計',
        description: 'ワイヤーフレームとUIデザインを作成し、システム設計を行います。この段階で全体像を明確にし、承認を得ます。',
        duration: '1〜2週間',
      },
      {
        number: '03',
        title: '開発・実装',
        description: 'アジャイル手法で開発を進めます。週次ミーティングで進捗を共有し、必要に応じて軌道修正を行います。',
        duration: '4〜8週間',
      },
      {
        number: '04',
        title: 'テスト・品質保証',
        description: '機能テスト、パフォーマンステスト、セキュリティテストを実施。バグを徹底的に修正し、品質を保証します。',
        duration: '1〜2週間',
      },
      {
        number: '05',
        title: 'リリース・運用サポート',
        description: '本番環境へのデプロイと初期運用をサポート。リリース後も3ヶ月間の無償保守を提供します。',
        duration: '継続的',
      },
    ],
  },

  pricing: {
    overline: '料金プラン',
    heading: '明確な価格設定',
    subtext: '隠れた費用は一切ありません。プロジェクトの規模に応じた3つのプランをご用意しています。',
    plans: [
      {
        name: 'スタート',
        price: '¥800,000〜',
        description: '小規模サイトやMVP開発に最適',
        features: [
          '最大10ページのWebサイト',
          'レスポンシブデザイン',
          '基本的なSEO対応',
          'お問い合わせフォーム',
          '3ヶ月間の無償保守',
          'ソースコード納品',
        ],
        recommended: false,
      },
      {
        name: 'ビジネス',
        price: '¥2,000,000〜',
        description: '本格的なWebアプリケーション開発',
        features: [
          'カスタムWebアプリケーション',
          'データベース設計・構築',
          'ユーザー認証システム',
          '管理画面（CMS）',
          '外部API連携',
          '6ヶ月間の無償保守',
          'ソースコード納品',
          '技術ドキュメント',
        ],
        recommended: true,
      },
      {
        name: 'エンタープライズ',
        price: '¥5,000,000〜',
        description: '大規模システムや複雑な要件に対応',
        features: [
          '大規模Webアプリケーション',
          'モバイルアプリ開発',
          '高度なセキュリティ対策',
          'スケーラブルなインフラ設計',
          '複数の外部システム連携',
          '12ヶ月間の無償保守',
          '専任プロジェクトマネージャー',
          '技術ドキュメント＋運用マニュアル',
          '優先サポート',
        ],
        recommended: false,
      },
    ],
    note: '※価格は税別です。詳細な見積もりは無料相談にてご提示いたします。',
  },

  contact: {
    overline: 'お問い合わせ',
    heading: 'まずは無料相談から',
    subtext: 'プロジェクトのご相談、お見積もり依頼など、お気軽にお問い合わせください。48時間以内に返信いたします。',
    methods: [
      {
        title: 'オンライン相談予約',
        description: 'Google Meetで30分間の無料相談。画面共有しながら具体的なご提案が可能です。',
        cta: '相談を予約',
        icon: 'Calendar',
      },
      {
        title: 'WhatsAppで相談',
        description: 'チャットで気軽にご相談。営業時間内であれば即座に対応いたします。',
        cta: 'WhatsAppで相談',
        icon: 'MessageCircle',
      },
      {
        title: 'メールで問い合わせ',
        description: '詳しい資料やプロジェクト概要をお送りください。48時間以内に返信いたします。',
        cta: 'メールを送る',
        icon: 'Mail',
      },
    ],
    info: {
      email: 'hello@nexttech.jp',
      phone: '03-1234-5678',
      hours: '平日 10:00-19:00（土日祝休み）',
      address: '東京都渋谷区道玄坂1-2-3',
    },
  },

  footer: {
    tagline: '確実に動く、ビジネスを前進させるデジタル開発',
    copyright: '© 2024 NextTech. All rights reserved.',
    links: {
      services: {
        title: 'サービス',
        items: [
          { label: 'Webアプリ開発', href: '#services' },
          { label: 'モバイルアプリ開発', href: '#services' },
          { label: 'ECサイト構築', href: '#services' },
          { label: 'システム改善・保守', href: '#services' },
        ],
      },
      company: {
        title: '会社情報',
        items: [
          { label: '開発実績', href: '#portfolio' },
          { label: '開発プロセス', href: '#process' },
          { label: '料金プラン', href: '#pricing' },
          { label: 'お問い合わせ', href: '#contact' },
        ],
      },
    },
  },
} as const;

export type SiteContent = typeof siteContent;
