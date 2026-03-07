// ==========================================
// ※注意：以下はポートフォリオのデモ用簡易実装です。
// 実務のアプリケーションでは、フロントエンド（JavaScript）にパスワードを持たせず、
// 必ずバックエンド（サーバー側）でハッシュ化（暗号化）して安全に認証を行います。
// ==========================================

export const authUsers = [
  {
    email: "manager@example.com",
    password: "Pass1234",
    displayName: "千葉 管理者",
    role: "管理者"
  },
  {
    email: "pm@example.com",
    password: "Pass1234",
    displayName: "千葉 PM",
    role: "プロジェクト責任者"
  }
];

export const SESSION_KEY = "engineer-skill-app-session";
export const ENGINEERS_STORAGE_KEY = "engineer-skill-app-engineers";

export const initialEngineers = [
  {
    id: 1,
    name: "佐藤 健",
    team: "AIソリューション",
    currentStatus: "2月末で現案件完了",
    availableFrom: "2026-03",
    aiExperienceYears: 6,
    skills: [
      { name: "Python", level: 5 },
      { name: "Java", level: 4 },
      { name: "TypeScript", level: 3 }
    ],
    certifications: ["AWS Solutions Architect - Associate", "G検定"],
    projectHistory: [
      {
        client: "製造業A社",
        system: "需要予測AI基盤",
        role: "テックリード",
        period: "2024/04 - 2026/02",
        summary: "需要予測モデルの刷新とMLOpsパイプラインの構築。"
      },
      {
        client: "物流B社",
        system: "配送最適化システム",
        role: "機械学習エンジニア",
        period: "2022/01 - 2024/03",
        summary: "配送ルート最適化アルゴリズムを導入しコストを削減。"
      }
    ]
  },
  {
    id: 2,
    name: "高橋 美咲",
    team: "クラウド開発",
    currentStatus: "稼働中（来月から調整可）",
    availableFrom: "2026-03",
    aiExperienceYears: 4,
    skills: [
      { name: "Python", level: 4 },
      { name: "Go", level: 3 },
      { name: "JavaScript", level: 4 }
    ],
    certifications: ["応用情報技術者", "AWS DevOps Engineer"],
    projectHistory: [
      {
        client: "金融C社",
        system: "不正検知API",
        role: "バックエンドエンジニア",
        period: "2023/05 - 2026/02",
        summary: "リアルタイム不正検知APIの設計・運用を担当。"
      }
    ]
  },
  {
    id: 3,
    name: "中村 翔",
    team: "エンタープライズ開発",
    currentStatus: "長期案件参画中",
    availableFrom: "2026-06",
    aiExperienceYears: 2,
    skills: [
      { name: "Java", level: 5 },
      { name: "Kotlin", level: 4 },
      { name: "SQL", level: 5 }
    ],
    certifications: ["PMP", "Oracle Master Silver"],
    projectHistory: [
      {
        client: "小売D社",
        system: "基幹システム再構築",
        role: "アプリケーションアーキテクト",
        period: "2024/07 - 2026/05",
        summary: "受発注基幹システムの再構築を推進。"
      }
    ]
  },
  {
    id: 4,
    name: "山田 彩",
    team: "AIソリューション",
    currentStatus: "即日参画可能",
    availableFrom: "2026-02",
    aiExperienceYears: 8,
    skills: [
      { name: "Python", level: 5 },
      { name: "R", level: 4 },
      { name: "SQL", level: 4 }
    ],
    certifications: ["E資格", "データベーススペシャリスト"],
    projectHistory: [
      {
        client: "医療E社",
        system: "画像診断支援AI",
        role: "データサイエンティスト",
        period: "2022/10 - 2026/01",
        summary: "画像分類モデルの精度向上と実運用移行を担当。"
      },
      {
        client: "保険F社",
        system: "解約予測モデル",
        role: "MLエンジニア",
        period: "2021/01 - 2022/09",
        summary: "解約予測モデルにより施策対象抽出を高度化。"
      }
    ]
  },
  {
    id: 5,
    name: "伊藤 亮",
    team: "モバイル開発",
    currentStatus: "来々月から参画可能",
    availableFrom: "2026-04",
    aiExperienceYears: 3,
    skills: [
      { name: "Swift", level: 5 },
      { name: "Kotlin", level: 4 },
      { name: "Python", level: 3 }
    ],
    certifications: ["基本情報技術者", "Google Associate Android Developer"],
    projectHistory: [
      {
        client: "通信G社",
        system: "顧客向けスーパーアプリ",
        role: "モバイルリード",
        period: "2024/03 - 2026/03",
        summary: "iOS/Android共通アーキテクチャを設計。"
      }
    ]
  },
  {
    id: 6,
    name: "木村 恵",
    team: "AIソリューション",
    currentStatus: "3月中旬以降で参画可能",
    availableFrom: "2026-03",
    aiExperienceYears: 5,
    skills: [
      { name: "Python", level: 4 },
      { name: "TypeScript", level: 5 },
      { name: "JavaScript", level: 5 }
    ],
    certifications: ["情報処理安全確保支援士", "Azure AI Engineer Associate"],
    projectHistory: [
      {
        client: "WebサービスH社",
        system: "レコメンド基盤",
        role: "フルスタックエンジニア",
        period: "2023/01 - 2026/02",
        summary: "推論APIと管理画面を統合した推薦基盤を構築。"
      }
    ]
  }
];


