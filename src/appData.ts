export const appProjects = [
  {
    id: "QA-2041",
    title: "コーポレートサイト制作",
    client: "NORTHBASE Design",
    owner: "佐藤",
    status: "提案中",
    amount: "¥1,080,000",
    due: "2026/06/18",
    progress: 68,
    type: "Web制作"
  },
  {
    id: "QA-2038",
    title: "採用LPデザイン",
    client: "Folio Works",
    owner: "田中",
    status: "承認待ち",
    amount: "¥480,000",
    due: "2026/06/12",
    progress: 82,
    type: "LP"
  },
  {
    id: "QA-2033",
    title: "ECサイト改善提案",
    client: "Midorima Office",
    owner: "山本",
    status: "見積作成",
    amount: "¥760,000",
    due: "2026/06/25",
    progress: 42,
    type: "改善提案"
  },
  {
    id: "QA-2029",
    title: "月額保守サポート",
    client: "Bluearch Inc.",
    owner: "佐藤",
    status: "請求済み",
    amount: "¥220,000",
    due: "2026/06/30",
    progress: 100,
    type: "保守"
  }
];

export const estimateItems = [
  ["要件定義・設計", "画面構成、導線設計、仕様整理", 1, "式", "¥180,000"],
  ["UIデザイン", "トップ、下層、フォーム、レスポンシブ設計", 1, "式", "¥320,000"],
  ["フロントエンド実装", "Astro構築、CMS接続想定、表示調整", 1, "式", "¥460,000"],
  ["CMS初期設定", "投稿タイプ、権限、基本フィールド設定", 1, "式", "¥120,000"]
];

export const proposalBlocks = [
  "現状課題",
  "提案方針",
  "制作範囲",
  "スケジュール",
  "運用サポート",
  "次のステップ"
];
