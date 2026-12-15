import type { LiveSession, Product, RadarMetric, ShippingAddress, TeamMember } from '../types';

export const IMAGES = {
  incense:
    'https://lh3.googleusercontent.com/aida/ALJJyrC0habywx8EE_schnMswZgLTV0c_KWiQ2aB3AE-MH8EoIbLbqvsTNZ4tJHKZDqpc5TqJksc4rNjA8w3iuS6uhEzr2jZ7tt7ECqFsE0BxVbscZCP0B0wnj9Zep6YsYv8MGcCEHBaLE9qM61IymuK83YlCAh8BpcKLW4yiNGbsoT0XGKiIwzlgwm_jF087NcvKlQ6XqXBdWmOwkL57unYQWYkxAzjT5ubL70txqg_4slwPwuFKwUwbQ',
  craft:
    'https://lh3.googleusercontent.com/aida/ALJJyrCYPPHvUMngq_xksMWm3BUFq1EfrmKqI-o_aYFqY7tHy8S_iJWSt2DZ4KofwcxZGteKMDRDaUZqTy8lijmu3uctPTxs9WgvmpFyo27mNGvQ4KgtzogsCPu3GRDPerVMAPdxcLCkUS0zA-extFlyOqly0ZZZP-HczPXes5po6tMyG-sT7SI3evornG58PdCeI7YaMCHcLh71T_VL9O-GPkbVlkvLP92BaeyDDa_KOdqBH6DRKdc',
  footbath:
    'https://lh3.googleusercontent.com/aida/ALJJyrBw9QMLWhsGchIWSak3Vlu3xXeVot6segl3BbfAeXbcESlPTwyuNdloAs3BqasHOXtM37quDBIygFZjRs-AKIdVh9VilBHqonI6t3oIAppxUVP00a4lHX-rpHDUbrx5yhQUumPMRAZGb40oESn4WpVTCYgOajsiLdP99AZU4gHAwxZOvzwsA2SFKo569OxrhNdLOP-Q8CH8B5jnSlSYfUy283dKF7b9H7qNpdQigwI7WRuoZJ6Unu4',
  tea:
    'https://lh3.googleusercontent.com/aida/ALJJyrDeRyLgRakR12XR-9VA-hKN-T7E8SRgkQe0GvecNwX43ybW4FLeOlThn2AxOVwMRQQkqWvsz3o-dGEEbzDeK8OS4t99B26TILlxa9-5FAqiA3GaHodQR66oKrveWXIFDf-3XFPqgdycbm-CgVI0ozZlDXx9QqyFVe7IF5tCNwpmnUOp9sqHpPSWYxe_Vb7kvCmC_y9xns3bAOuX9QAwmSBABUkWnLP46HDB5lfjaH-9DTWQ',
  honey:
    'https://lh3.googleusercontent.com/aida/ALJJyrAqyl9J4nz-eOyFbw5F2tXr791BvgFfHO3f-6RDWfzQ9mLmuyDVDol1rzuXmxBC1tBBRMCKvWjXPN3UhatzQUEezOROJQACvzvq6ThSbVVqxptZZhdNX1sEe4tqPgpopaEajrQMwcW6OmfWGwIRqiEKrg0z0EsAugKvO1ekKwpX7EnlNtHsCHubMvHblorKeh3ghU_t5kmnH7A483lbfFZ4XmPMsNjQKQoZB2h10oZ4ObVpWQ',
  saffron:
    'https://lh3.googleusercontent.com/aida/ALJJyrAAQxLuYIYtngokpd9zVqu61Ns7dtUfSfhLI1eYDtkRATDnqyR14nd0NfDRCTZAGqN_WdlZRuYaTuCGvpZRJX7_b-6p7kcy7HG3gjkF2SlWDdvbDCmB99B_Ce2zlsPF_r-4lWidjpLDRK6AbYfBQZcJUxRC7K2m5SAxMIfSnHhfyp2bv-7mzpqB238o_bEyhUgeMI78y6sJcERiJo4P6JgyyDCJ5l_Ns-usga_tbU1ebixpoCQa',
  emptyMountain:
    'https://lh3.googleusercontent.com/aida/ALJJyrCanymx3apdj-CSeSo2y8d9euR7q4i70sEWzMhfgeYJ_mkof1VsfUsEz8UCcu7GzTXAl0PiuaJR8yfth8hJHfHx_kScn7oVSzn0Ka9Ovgs53wBzTOxIpbpWaRDf1fsVQN_-kFZexMS22qTkaaWHsQp39w6GMLfI_t5IuyWXjtQNEFXorLrRhfmcxl3Y4hSeL32eqRgS_InTBu8WOWUkoosvBAhWWxYvXToOQuVm5eX3oRqZfyXe2lf_Ew',
  heroWellness:
    'https://lh3.googleusercontent.com/aida/ALJJyrC1avI-baSlDS7rvWusl3eLcwGBR-bBql9N50YdnEu7Jr63UVJvDic97pNLHjN9Yys3D_F6WCOiEX3a-vD0ywtBsjuayvzCUfe6OSXwCwL-OnAMl2aCPrRf7jHrqRRrDCECXIW4I5MgIDYprkTVNY5WvXkg1yi-fgHXHgLMX2aLyeSM4CYWeqmHKU33WwRDF40qHlOrIrVHLHVBJKVmHYqU7EjfbTa8prDork-VkC1mYzGphyweXIVjpQboaop-9v0',
};

export const PRODUCTS: Product[] = [
  {
    id: 'incense',
    name: '尼木古法柏木藏香',
    spec: '80g / 40支 · 助眠',
    price: 128,
    commission: 19.2,
    image: IMAGES.incense,
    tags: ['藏香', '尼木', '助眠', '柏木'],
    sales: 684,
    origin: '西藏拉萨 · 尼木县吞巴乡',
    description: '采雪域柏枝搭配三十余味天然草本，经水磨制香、阴干发酵，烟气清幽柔缓，适宜睡前安神静坐。',
    hasPoster: true,
    posterBadge: '节气助眠画报',
    posterHeadline: '山风入夜 · 尼木柏木',
    posterQuote: '“给忙碌的自己留半小时安静时光”',
    posterSub: '¥128 · 40支装',
    templateName: '尼木柏木藏香',
    templateTag: '助眠静心',
  },
  {
    id: 'craft',
    name: '手作铜炉藏香礼盒',
    spec: '礼盒装 · 雅赠佳选',
    price: 268,
    commission: 40.2,
    image: IMAGES.craft,
    tags: ['藏香', '礼盒', '送礼', '檀香'],
    sales: 312,
    origin: '西藏拉萨 · 八廓街手造坊',
    description: '紫铜锤纹熏炉配尼木柏木与老山檀双品线香，盒面压印雪山松纹，体面赠礼之选。',
  },
  {
    id: 'footbath',
    name: '高原艾草藏药足浴包',
    spec: '450g / 15袋 · 暖身',
    price: 98,
    commission: 14.7,
    image: IMAGES.footbath,
    tags: ['足浴', '艾草', '暖身', '藏药'],
    sales: 920,
    origin: '西藏林芝 · 米林藏药谷',
    description: '高山野生艾绒辅以红景天、藏红花与干姜粗碎封装，入水出汤迅速，驱散冬日足寒。',
    hasPoster: true,
    posterBadge: '冬日暖身画报',
    posterHeadline: '雪夜温足 · 高原艾草',
    posterQuote: '“一盆温水，散去一整天的寒意”',
    posterSub: '¥98 · 15袋装',
    templateName: '高原艾草足浴包',
    templateTag: '冬日暖身',
  },
  {
    id: 'tea',
    name: '高原陈年熟藏茶砖',
    spec: '350g / 砖 · 暖胃',
    price: 168,
    commission: 25.2,
    image: IMAGES.tea,
    tags: ['藏茶', '熟藏茶砖', '暖胃', '礼赠'],
    sales: 540,
    origin: '四川雅安 · 康藏古茶道',
    description: '严选高山老叶渥堆发酵后压制成砖，干仓陈化三年以上，汤色红亮醇厚，解腻暖胃。',
    hasPoster: true,
    posterBadge: '围炉煮茶画报',
    posterHeadline: '岁月陈香 · 熟藏茶砖',
    posterQuote: '“茶汤红浓醇厚，暖胃亦暖心”',
    posterSub: '¥168 · 350g/砖',
    templateName: '陈年熟藏茶砖',
    templateTag: '礼赠优选',
  },
  {
    id: 'honey',
    name: '林芝高山百花野蜜',
    spec: '500g / 瓶 · 润养',
    price: 158,
    commission: 23.7,
    image: IMAGES.honey,
    tags: ['野蜜', '林芝', '蜂蜜', '润养'],
    sales: 785,
    origin: '西藏林芝 · 鲁朗高山花海',
    description: '海拔三千米原始森林蜜源，自然封盖成熟，质地绵密清香，晨起温水冲泡温润养喉。',
  },
  {
    id: 'saffron',
    name: '那曲特级藏红花',
    spec: '5g / 礼罐 · 调养',
    price: 298,
    commission: 44.7,
    image: IMAGES.saffron,
    tags: ['藏红花', '那曲', '滋补', '山南', '礼罐'],
    sales: 418,
    origin: '西藏那曲 / 山南 · 净土种植基地',
    description: '严选头茬粗壮全红花柱头，零碎断枝，每次三至五根沸水泡饮，金汤浓郁回甘。',
    hasPoster: true,
    posterBadge: '典藏礼赠画报',
    posterHeadline: '高原珍萃 · 特级藏红花',
    posterQuote: '“一缕红丝入盏，四季温润相随”',
    posterSub: '¥298 · 5g礼罐',
    templateName: '山南特级藏红花',
    templateTag: '典藏礼盒',
  },
];

export const HOT_KEYWORDS = [
  { label: '尼木藏香', query: '藏香' },
  { label: '林芝野蜜', query: '野蜜' },
  { label: '熟藏茶砖', query: '藏茶' },
  { label: '艾草足浴', query: '足浴' },
  { label: '那曲藏红花', query: '藏红花' },
  { label: '全部风物', query: '' },
];

export const INITIAL_ADDRESSES: ShippingAddress[] = [
  {
    id: 'addr-1',
    recipient: '陈静怡',
    phone: '138****8492',
    detail: '上海市徐汇区建国西路 288 弄 12 号 302 室',
    isDefault: true,
    deliveryNote: '顺丰包邮直达',
  },
  {
    id: 'addr-2',
    recipient: '林晚（代收）',
    phone: '139****3310',
    detail: '北京市朝阳区亮马桥路 40 号院 3 号楼 501 室',
    isDefault: false,
    deliveryNote: '顺丰包邮直达',
  },
];

export const TEAM_PERIOD_DATA: Record<
  'dec' | 'nov',
  {
    periodLabel: string;
    membersCount: number;
    monthlyGmv: number;
    teamBonus: number;
    overallScore: number;
    percentileText: string;
    radar: RadarMetric[];
    members: TeamMember[];
  }
> = {
  dec: {
    periodLabel: '12月实时',
    membersCount: 24,
    monthlyGmv: 28460,
    teamBonus: 1423,
    overallScore: 84.4,
    percentileText: '高于 89% 同级团长',
    radar: [
      { label: '拉新活跃', score: 88 },
      { label: '直播引流', score: 91 },
      { label: '月度达标', score: 85 },
      { label: '礼赠分享', score: 76 },
      { label: '复购率', score: 82 },
    ],
    members: [
      {
        id: 'm1',
        initial: '林',
        name: '林晚',
        role: '直属团员',
        ordersCount: 18,
        metricDetail: '出单 18 笔 · 直播拉新 26 人',
        contribution: 386.0,
        isPrimary: true,
      },
      {
        id: 'm2',
        initial: '周',
        name: '周敏',
        role: '直属团员',
        ordersCount: 14,
        metricDetail: '出单 14 笔 · 礼赠分享 9 次',
        contribution: 294.5,
      },
      {
        id: 'm3',
        initial: '苏',
        name: '苏明远',
        role: '实习团长',
        ordersCount: 11,
        metricDetail: '出单 11 笔 · 直播拉新 15 人',
        contribution: 218.0,
      },
    ],
  },
  nov: {
    periodLabel: '11月归档',
    membersCount: 21,
    monthlyGmv: 24180,
    teamBonus: 1209,
    overallScore: 80.2,
    percentileText: '高于 84% 同级团长',
    radar: [
      { label: '拉新活跃', score: 82 },
      { label: '直播引流', score: 85 },
      { label: '月度达标', score: 80 },
      { label: '礼赠分享', score: 74 },
      { label: '复购率', score: 80 },
    ],
    members: [
      {
        id: 'm1',
        initial: '林',
        name: '林晚',
        role: '直属团员',
        ordersCount: 15,
        metricDetail: '出单 15 笔 · 直播拉新 21 人',
        contribution: 328.0,
        isPrimary: true,
      },
      {
        id: 'm2',
        initial: '周',
        name: '周敏',
        role: '直属团员',
        ordersCount: 12,
        metricDetail: '出单 12 笔 · 礼赠分享 8 次',
        contribution: 256.0,
      },
      {
        id: 'm3',
        initial: '苏',
        name: '苏明远',
        role: '实习团长',
        ordersCount: 9,
        metricDetail: '出单 9 笔 · 直播拉新 11 人',
        contribution: 174.5,
      },
    ],
  },
};

export const LIVE_SESSIONS: LiveSession[] = [
  {
    id: 'ls-1',
    date: '2026-12-08',
    title: '拉萨尼木古法藏香品鉴夜',
    invitedCount: 48,
    ordersCount: 19,
    revenue: 486.0,
    status: '已结算',
    commissionRate: '15%',
    topProduct: '尼木古法柏木藏香',
  },
  {
    id: 'ls-2',
    date: '2026-12-03',
    title: '冬日藏茶与艾草足浴调养专场',
    invitedCount: 52,
    ordersCount: 23,
    revenue: 612.0,
    status: '已结算',
    commissionRate: '15%',
    topProduct: '高原艾草藏药足浴包',
  },
  {
    id: 'ls-3',
    date: '2026-11-26',
    title: '山南藏红花与林芝野蜜礼赠专场',
    invitedCount: 28,
    ordersCount: 11,
    revenue: 264.0,
    status: '待结算',
    commissionRate: '15%',
    topProduct: '那曲特级藏红花',
  },
];
