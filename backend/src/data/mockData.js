const image = (photoId, width = 1200) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&q=80&w=${width}`;

const movies = [
  {
    id: 'neon-chronicles',
    title: '霓虹纪事',
    originalTitle: 'Neon Chronicles',
    category: '科幻 / 黑色电影',
    year: 2024,
    durationMinutes: 142,
    rating: 9.8,
    posterUrl: image('1542204172-3f1a675070be', 600),
    backdropUrl: image('1542204172-3f1a675070be', 2000),
    tagline: '一场深入后数字化巨型都市集体潜意识的超饱和探索。',
    synopsis: '数据流与命运在霓虹都市中交织，主角试图从被算法改写的记忆里找回真实身份。',
    tags: ['赛博朋克', '非线性叙事', '高对比摄影'],
    visualFingerprint: {
      dominantColor: '#00D8FF',
      averageBrightness: 64.2,
      saturation: 88,
      frameSamples: Array.from({ length: 45 }, (_, index) => ({
        frame: index * 100,
        intensity: Math.round(15 + Math.sin(index * 0.2) * 20 + ((index * 37) % 65)),
        palette: index < 12 ? 'cyan' : index < 24 ? 'indigo' : index < 36 ? 'brand' : 'orange',
      })),
    },
    cast: [
      {
        name: 'Elias Thorne',
        role: '饰 档案管理员 (The Archivist)',
        imageUrl: image('1542206107-b72222222222', 400),
      },
      {
        name: 'Clara Vance',
        role: '饰 记忆回声 (Memory Echo)',
        imageUrl: image('1544005313-94ddf0286df2', 400),
      },
      {
        name: 'Julian Moir',
        role: '饰 建筑师 (The Architect)',
        imageUrl: image('1547425260-76bcadfb4f2c', 400),
      },
    ],
  },
  {
    id: '1',
    title: '硅基之梦',
    category: '赛博朋克 / 纪录',
    year: 2023,
    rating: 9.1,
    posterUrl: image('1540206276207-3af23c080be', 600),
  },
  {
    id: '2',
    title: '虚空之门',
    category: '悬疑 / 剧情',
    year: 2022,
    rating: 8.7,
    posterUrl: image('1517604931442-7e0c8ed2963c', 600),
  },
  {
    id: '3',
    title: '浮动记忆',
    category: '实验电影',
    year: 2021,
    rating: 8.9,
    posterUrl: image('1536440136628-849c177e76a1', 600),
  },
  {
    id: '4',
    title: '轨迹坠落',
    category: '动作 / 科幻',
    year: 2024,
    rating: 8.5,
    posterUrl: image('1478720568477-152d9b164e26', 600),
  },
];

const discovery = {
  hero: movies[0],
  trendingMovies: movies.slice(1),
  recommendations: [
    {
      id: 'analog-signal',
      title: '模拟信号',
      matchLabel: '高度匹配',
      description: '一部设定在重建的 1980 年代伦敦的关于监视与怀旧的错综复杂之网。',
      imageUrl: image('1542204172-3f1a675070be', 1200),
    },
    {
      id: 'concrete-silence',
      title: '混凝土沉默',
      matchLabel: '结构化匹配',
      description: '一段对城市孤立与野兽派建筑的无对白探索。',
      imageUrl: image('1517604931442-7e0c8ed2963c', 1200),
    },
  ],
  personalityTraits: [
    { label: '分析型', score: 92 },
    { label: '抽象型', score: 78 },
  ],
};

const collections = [
  { id: 'cyberpunk-classics', title: '赛博朋克经典', count: 42, color: 'cyan' },
  { id: 'nonlinear-stories', title: '非线性叙事', count: 18, color: 'indigo' },
  { id: 'minimal-visualism', title: '极简视觉主义', count: 24, color: 'brand' },
  { id: 'deep-noir', title: '深度黑色电影', count: 31, color: 'slate' },
];

const relationshipGraph = {
  nodes: [
    { id: 'C. Nolan', group: 1, type: 'Director' },
    { id: 'Greta Gerwig', group: 1, type: 'Director' },
    { id: 'M. Scorsese', group: 1, type: 'Director' },
    { id: 'Cillian Murphy', group: 2, type: 'Actor' },
    { id: 'Ryan Gosling', group: 2, type: 'Actor' },
    { id: 'Robert De Niro', group: 2, type: 'Actor' },
    { id: 'Hans Zimmer', group: 3, type: 'Composer' },
    { id: 'Ludwig Goransson', group: 3, type: 'Composer' },
  ],
  links: [
    { source: 'C. Nolan', target: 'Cillian Murphy', value: 10 },
    { source: 'C. Nolan', target: 'Hans Zimmer', value: 8 },
    { source: 'C. Nolan', target: 'Ludwig Goransson', value: 5 },
    { source: 'Greta Gerwig', target: 'Ryan Gosling', value: 7 },
    { source: 'M. Scorsese', target: 'Robert De Niro', value: 12 },
    { source: 'Hans Zimmer', target: 'Robert De Niro', value: 2 },
  ],
  partnerPairs: [
    { pair: ['Nolan', 'Murphy'], score: 9.8, label: '6 个共研大项目' },
    { pair: ['Gerwig', 'Ronan'], score: 9.2, label: '3 个共研大项目' },
    { pair: ['Scorsese', 'De Niro'], score: 10.0, label: '10 个共研大项目' },
  ],
};

const museum = {
  stats: {
    watchEfficiency: 94.2,
    archivedWorks: 1482,
    watchHours: 1248.5,
    favoriteEra: '1970-1985',
  },
  heatmap: Array.from({ length: 50 }, (_, index) => (index * 7) % 5),
  featuredArchive: {
    title: '霓虹地平线',
    rating: 9.2,
    category: '科幻',
    imageUrl: image('1478720568477-152d9b164e26', 1200),
    description: '对新东京庞大巨型结合中数字意识的探索。采用高频率渐形式拍摄。',
  },
  ongoingResearch: {
    title: '色彩偏好研究',
    description: '自动分析您最近观看的 50 部作品的色彩一致性。',
    bars: [0.4, 0.7, 0.3, 0.5, 0.6, 0.4, 0.8],
  },
  trackedWork: {
    title: '沙丘：救世主',
    releaseWindow: '2026 第四季度',
    progress: 33,
  },
};

const personality = {
  title: '浪漫现实主义造梦者',
  code: 'CP-8821-LAB',
  tags: ['INTJ-Film', 'Noir Adaptive'],
  soulDirector: '王家卫',
  avatarUrl: image('1542204172-3f1a675070be', 200),
  description:
    '你的电影视觉风格被浓郁的渴望、有节奏的忧郁以及在错失的联系中发现的美所定义。你透过 35mm 镜头和强烈的焦外虚化观察世界。',
  visualProfile: [52, 68, 43, 75, 62, 83, 57, 71],
};

module.exports = {
  movies,
  discovery,
  collections,
  relationshipGraph,
  museum,
  personality,
};
