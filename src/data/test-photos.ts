/**
 * 机场实测图：把站长一次真实测速的结果排版成汇总图，并附上原始测速截图。
 *
 * 规则：
 * - 每个数值都必须能在原始截图里找到；截图里没有的项目写「未测」，不要估算。
 * - 原始截图放 public/evidence/<id>/，发布前打码出口 IP、账号和订阅链接。
 * - 汇总图放 public/images/tests/，新的一条放在数组最前面。
 * - 测试时间确认后，再按 docs/test-record-template.md 导入 src/data/test-runs/，
 *   核验通过即计入「本站测试（已核验）」。
 */
export type TestPhotoMetric = { label: string; value: string };

/** 一张汇总图里包含多个节点时，每个节点一行（第一个节点同时写在顶层字段里） */
export type TestPhotoNode = {
  nodeRegion: string;
  /** 图上标注的测试时刻 */
  time: string | null;
  server: string | null;
  downloadMbps: number;
  uploadMbps: number;
  latencyMs: number;
  jitterMs: number | null;
  /** null = 图上写「未测出」 */
  packetLossPct: number | null;
  /** 该节点的其他数值，按图原样 */
  extra: TestPhotoMetric[];
};

export type TestPhoto = {
  id: string;
  brandSlug: string;
  /**
   * speed：测速（下载 / 上传 / 延迟）；latency：只有客户端延迟，没有测速数值。
   * 省略时为 speed。
   */
  kind?: "speed" | "latency";
  /** 测试日期 YYYY-MM-DD（北京时间） */
  date: string;
  /** 测试时刻；截图里没有、站长也没提供时为 null */
  time: string | null;
  /** 发布到网站的时间（带时区），用作 Sitemap lastmod */
  publishedAt: string;
  /** 汇总图 */
  src: string;
  width: number;
  height: number;
  nodeRegion: string;
  /** 测速工具 / 网页 */
  tool: string;
  server: string | null;
  /** latency 类没有测速数值时为 null */
  downloadMbps: number | null;
  uploadMbps: number | null;
  latencyMs: number | null;
  jitterMs: number | null;
  packetLossPct: number | null;
  /** 同一张图里的多个节点（含第一个节点） */
  nodes?: TestPhotoNode[];
  /** 其他截图上有的数值，按截图原样列出 */
  extra: TestPhotoMetric[];
  /** 原始测速截图（已打码）；为空表示原始截图未公开 */
  evidence: string[];
  /**
   * 是否计入「速度实测」统计（对应 src/data/test-runs/ 里的 verified 记录）。
   * evidence 为空而 verified 为 true 时，页面上写明“原始截图未公开，数值转录自汇总图”。
   * false：没有测速数值（如只有客户端延迟）或站长未确认，页面上标为参考，不计入统计。
   */
  verified: boolean;
  /** 汇总图是怎么来的（例如由 AI 根据站长截图排版）；没有特别说明时省略 */
  imageOrigin?: string;
  note: string;
};

export const TEST_PHOTOS: TestPhoto[] = [
  {
    id: "lingdongyun-sg-2026-11-30",
    brandSlug: "lingdongyun",
    date: "2026-11-30",
    time: "10:40",
    publishedAt: "2026-12-02T00:05:00+08:00",
    src: "/images/tests/lingdongyun-sg-2026-11-30.webp",
    width: 1448,
    height: 1086,
    nodeRegion: "新加坡",
    tool: "Cloudflare 测速（speed.cloudflare.com）",
    server: null,
    downloadMbps: 897.49,
    uploadMbps: 493.71,
    latencyMs: 23.05,
    jitterMs: 1.28,
    packetLossPct: null,
    extra: [
      { label: "套餐", value: "灵动云 穿云" },
      { label: "测试地点", value: "中国大陆 · 广东省广州市天河区" },
      { label: "出口", value: "新加坡（图上标注，出口 IP 未公开）" },
      {
        label: "客户端延迟（同图，各地区区间 / 最佳）",
        value:
          "新加坡 11–63 ms（最佳 11）· 香港 25–38 ms（最佳 25）· 台湾 50–52 ms（最佳 50）· 日本 49–56 ms（最佳 49）· 美国 98–109 ms（最佳 98）· 直连 11 ms · 自动选择 9 ms · 故障转移 9 ms",
      },
      {
        label: "网站连通性（17 个均可连接，图上只有连通标记，没有连接延迟）",
        value:
          "Google · YouTube · GitHub · Cloudflare · Claude · ChatGPT · WeChat · Spotify · TikTok · Twitch · Apple TV+ · Apple Music · YouTube Music · Gemini · Hugging Face · Meta AI · Perplexity",
      },
      { label: "运营商 / 宽带", value: "待验证（图上没有）" },
    ],
    evidence: [],
    verified: true,
    imageOrigin:
      "站长截图后由 AI 排版成汇总图；图上的「延迟（平均）」和「测试结论」文字是排版时生成的，本站只转录数值",
    note: "单次测试，站长确认数值来自客户端真实测速，本站对照汇总图核对，原始测速结果页截图未公开；与同日 01:08 的新加坡节点 104 Mbps 相差近 9 倍，站长说明是测试时段不同；连通性只表示能连上，不代表流媒体或账号地区解锁。",
  },
  {
    id: "lingdongyun-4nodes-2026-11-30",
    brandSlug: "lingdongyun",
    date: "2026-11-30",
    time: "01:08–01:15",
    publishedAt: "2026-12-02T00:05:00+08:00",
    src: "/images/tests/lingdongyun-4nodes-2026-11-30.webp",
    width: 1600,
    height: 1729,
    nodeRegion: "新加坡、日本、美国、香港",
    tool: "Cloudflare Speed Test（图上标注 90th percentile，IPv4）",
    server: "Singapore / Tokyo / Salt Lake City / Hong Kong",
    downloadMbps: 104,
    uploadMbps: 50.9,
    latencyMs: 23.2,
    jitterMs: 3.84,
    packetLossPct: 0,
    nodes: [
      {
        nodeRegion: "新加坡",
        time: "01:08:44",
        server: "Singapore",
        downloadMbps: 104,
        uploadMbps: 50.9,
        latencyMs: 23.2,
        jitterMs: 3.84,
        packetLossPct: 0,
        extra: [
          { label: "下载时 / 上传时延迟", value: "35.7 / 23.7 ms" },
          { label: "下载时 / 上传时抖动", value: "12.2 / 11.7 ms" },
          {
            label: "工具场景评分",
            value: "流媒体 4/5 · 游戏 4/5 · 视频通话 4/5",
          },
        ],
      },
      {
        nodeRegion: "日本",
        time: "01:10:56",
        server: "Tokyo",
        downloadMbps: 81.4,
        uploadMbps: 43.4,
        latencyMs: 96,
        jitterMs: 11.8,
        packetLossPct: 0,
        extra: [
          { label: "下载时 / 上传时延迟", value: "108 / 103 ms" },
          { label: "下载时 / 上传时抖动", value: "21.2 / 8.09 ms" },
          {
            label: "工具场景评分",
            value: "流媒体 4/5 · 游戏 3/5 · 视频通话 4/5",
          },
        ],
      },
      {
        nodeRegion: "美国",
        time: "01:13:24",
        server: "Salt Lake City",
        downloadMbps: 57.5,
        uploadMbps: 47.5,
        latencyMs: 203,
        jitterMs: 8.94,
        packetLossPct: 0,
        extra: [
          { label: "下载时 / 上传时延迟", value: "203 / 204 ms" },
          { label: "下载时 / 上传时抖动", value: "16.9 / 31.9 ms" },
          {
            label: "工具场景评分",
            value: "流媒体 4/5 · 游戏 1/5 · 视频通话 4/5",
          },
        ],
      },
      {
        nodeRegion: "香港",
        time: "01:15:25",
        server: "Hong Kong",
        downloadMbps: 94.7,
        uploadMbps: 50.4,
        latencyMs: 54.8,
        jitterMs: 6.58,
        packetLossPct: null,
        extra: [
          { label: "下载时 / 上传时延迟", value: "69.7 / 107 ms" },
          { label: "下载时 / 上传时抖动", value: "14.9 / 20.1 ms" },
          {
            label: "工具场景评分",
            value: "流媒体 3/5 · 游戏 1/5 · 视频通话 2/5",
          },
        ],
      },
    ],
    extra: [
      { label: "套餐", value: "灵动云 穿云" },
      { label: "测试地点", value: "中国大陆 · 广东省广州市天河区" },
      { label: "测试日期来源", value: "站长口述为 11-30 凌晨，图上只有时刻" },
      { label: "运营商 / 宽带", value: "待验证（图上没有）" },
    ],
    evidence: [],
    verified: true,
    imageOrigin:
      "站长对四个节点各测一次 Cloudflare Speed Test 并截图，由 AI 排版成一张汇总图；图上「综合最优」「亚太稳定」一类标签是排版时生成的，本站只转录数值",
    note: "四个节点各测一次（计 4 条速度实测），不是晚高峰数据；站长确认数值来自客户端真实测速，本站对照汇总图核对，原始测速结果页截图未公开；香港节点丢包率图上写「未测出」。",
  },
  {
    id: "lingdongyun-latency-2026-11-29",
    brandSlug: "lingdongyun",
    kind: "latency",
    date: "2026-11-29",
    time: null,
    publishedAt: "2026-12-02T00:05:00+08:00",
    src: "/images/tests/lingdongyun-latency-2026-11-29.webp",
    width: 1024,
    height: 768,
    nodeRegion: "新加坡、香港、台湾、日本、美国",
    tool: "灵动云官方客户端 · 节点延迟（客户端截图）",
    server: null,
    downloadMbps: null,
    uploadMbps: null,
    latencyMs: null,
    jitterMs: null,
    packetLossPct: null,
    extra: [
      { label: "套餐", value: "灵动云 穿云" },
      { label: "测试地点", value: "中国大陆 · 广东省广州市天河区" },
      {
        label: "节点数",
        value:
          "60 个（5 个地区；图上注明已去除重复截图、自动选择、故障转移和 DIRECT）",
      },
      {
        label: "新加坡 10 个节点",
        value:
          "新加坡1 11 · 新加坡2 11 · 新加坡3 11 · 新加坡4 10 · 新加坡5 11 · 新加坡6 11 · 新加坡7 11 · 新加坡8 12 · 新加坡9 11 · 新加坡10 18（ms）",
      },
      {
        label: "香港 20 个节点",
        value:
          "香港01 26 · 香港02 26 · 香港03 27 · 香港04 26 · 香港05 27 · 香港06 29 · 香港07 27 · 香港08 28 · 香港09 26 · 香港10 27 · 香港11 26 · 香港12 29 · 香港13 27 · 香港14 27 · 香港15 27 · 香港16 27 · 香港17 28 · 香港18 28 · 香港19 28 · 香港20 27（ms）",
      },
      {
        label: "台湾 10 个节点",
        value:
          "台湾1 34 · 台湾2 38 · 台湾3 35 · 台湾4 34 · 台湾5 39 · 台湾6 35 · 台湾7 37 · 台湾8 38 · 台湾9 37 · 台湾10 39（ms）",
      },
      {
        label: "日本 10 个节点",
        value:
          "日本1 51 · 日本2 46 · 日本3 48 · 日本4 47 · 日本5 51 · 日本6 52 · 日本7 49 · 日本8 47 · 日本9 46 · 日本10 51（ms）",
      },
      {
        label: "美国 10 个节点",
        value:
          "美国1 100 · 美国2 98 · 美国3 100 · 美国4 101 · 美国5 98 · 美国6 100 · 美国7 103 · 美国8 100 · 美国9 96 · 美国10 99（ms）",
      },
      { label: "运营商 / 宽带", value: "待验证（图上没有）" },
    ],
    evidence: [],
    verified: false,
    imageOrigin:
      "站长截取客户端节点列表后由 AI 排版成汇总图；图上的各地区平均值是排版时算出来的，本站只转录逐个节点的数值，不求平均",
    note: "客户端显示的延迟是到节点的往返延迟，不等于下载速度、长期可用率或真实跨境往返延迟；原始客户端截图未公开，这条不属于速度实测，也不属于节点在线状态核验，只作参考。",
  },
  {
    id: "lingdongyun-us-2026-10-23",
    brandSlug: "lingdongyun",
    date: "2026-10-23",
    time: "14:30 前",
    publishedAt: "2026-10-23T14:31:00+08:00",
    src: "/images/tests/lingdongyun-us-2026-10-23.webp",
    width: 1200,
    height: 2191,
    nodeRegion: "美国",
    tool: "IPCheck.ing 网速测试（代理开启状态）",
    server: "SLC（Salt Lake City，美国）",
    downloadMbps: 18.25,
    uploadMbps: 15.52,
    latencyMs: 203.95,
    jitterMs: 11.98,
    packetLossPct: null,
    extra: [
      { label: "测试地点", value: "中国大陆 · 广东省广州市天河区" },
      {
        label: "出口 IP 归属",
        value: "美国 犹他州德雷珀 · Komi LLC（AS401243），IP 已打码",
      },
      { label: "下载时延迟", value: "276.8 ms" },
      { label: "上传时延迟", value: "306.3 ms" },
      { label: "测试流量", value: "下载 50 MB · 上传 15 MB" },
      {
        label: "工具质量评分",
        value: "在线视频 差 · 在线游戏 差 · 视频会议 差",
      },
      {
        label: "网站连通性（15 个均可连接，较慢）",
        value:
          "Google 210 · YouTube 216 · Cloudflare 217 · Claude 213 · ChatGPT 207 · Spotify 215 · Twitch 211 · Disney+ 280 · HBO Max 239 · Apple TV+ 216 · Steam 236 · PlayStation 227 · Xbox 224 · Nintendo 219 · EA 225（ms）",
      },
    ],
    evidence: [
      "/evidence/lingdongyun-us-2026-10-23/speedtest.webp",
      "/evidence/lingdongyun-us-2026-10-23/connectivity.webp",
      "/evidence/lingdongyun-us-2026-10-23/ip-info.webp",
    ],
    verified: true,
    note: "单次测试，测速流量经由代理；网站连通性只表示能连上及连接延迟，不代表流媒体或账号地区解锁；质量评分由 IPCheck.ing 自动给出。",
  },
  {
    id: "lingdongyun-hk-2026-10-23",
    brandSlug: "lingdongyun",
    date: "2026-10-23",
    time: "14:22 前",
    publishedAt: "2026-10-23T14:27:00+08:00",
    src: "/images/tests/lingdongyun-hk-2026-10-23.webp",
    width: 1200,
    height: 2191,
    nodeRegion: "香港",
    tool: "IPCheck.ing 网速测试（代理开启状态）",
    server: "HKG（Hong Kong，中国香港）",
    downloadMbps: 24.1,
    uploadMbps: 12.96,
    latencyMs: 58.35,
    jitterMs: 12.07,
    packetLossPct: null,
    extra: [
      { label: "测试地点", value: "中国大陆 · 广东省广州市天河区" },
      {
        label: "出口 IP 归属",
        value: "中国香港 中西区 · Lshiy LLC（AS32167），IP 已打码",
      },
      { label: "下载时延迟", value: "130.9 ms" },
      { label: "上传时延迟", value: "625.75 ms" },
      { label: "测试流量", value: "下载 50 MB · 上传 15 MB" },
      {
        label: "工具质量评分",
        value: "在线视频 差 · 在线游戏 差 · 视频会议 差",
      },
      {
        label: "网站连通性（15 个均可连接）",
        value:
          "Google 52 · YouTube 53 · Cloudflare 66 · Claude 65 · ChatGPT 64 · Spotify 166 · Twitch 90 · Disney+ 74 · HBO Max 69 · Apple TV+ 91 · Steam 96 · PlayStation 68 · Xbox 71 · Nintendo 85 · EA 79（ms）",
      },
    ],
    evidence: [
      "/evidence/lingdongyun-hk-2026-10-23/speedtest.webp",
      "/evidence/lingdongyun-hk-2026-10-23/connectivity.webp",
      "/evidence/lingdongyun-hk-2026-10-23/ip-info.webp",
    ],
    verified: true,
    note: "单次测试，测速流量经由代理；网站连通性只表示能连上及连接延迟，不代表流媒体或账号地区解锁；质量评分由 IPCheck.ing 自动给出。",
  },
  {
    id: "lingdongyun-sg-2026-10-23",
    brandSlug: "lingdongyun",
    date: "2026-10-23",
    time: "14:19 前",
    publishedAt: "2026-10-23T14:21:00+08:00",
    src: "/images/tests/lingdongyun-sg-2026-10-23.webp",
    width: 1200,
    height: 2191,
    nodeRegion: "新加坡",
    tool: "IPCheck.ing 网速测试（代理开启状态）",
    server: "SIN（Singapore，新加坡）",
    downloadMbps: 18.14,
    uploadMbps: 13.93,
    latencyMs: 26.33,
    jitterMs: 9,
    packetLossPct: null,
    extra: [
      { label: "测试地点", value: "中国大陆 · 广东省广州市天河区" },
      {
        label: "出口 IP 归属",
        value:
          "新加坡 South West · SOUTHEAST ASIA TELECOM（AS9664），IP 已打码",
      },
      { label: "下载时延迟", value: "131.2 ms" },
      { label: "上传时延迟", value: "291.7 ms" },
      { label: "测试流量", value: "下载 50 MB · 上传 15 MB" },
      {
        label: "工具质量评分",
        value: "在线视频 较差 · 在线游戏 较差 · 视频会议 一般",
      },
      {
        label: "网站连通性（15 个均可连接）",
        value:
          "Google 22 · YouTube 27 · Cloudflare 216 · Claude 48 · ChatGPT 44 · Spotify 113 · Twitch 21 · Disney+ 54 · HBO Max 53 · Apple TV+ 26 · Steam 49 · PlayStation 35 · Xbox 47 · Nintendo 24 · EA 53（ms）",
      },
    ],
    evidence: [
      "/evidence/lingdongyun-sg-2026-10-23/speedtest.webp",
      "/evidence/lingdongyun-sg-2026-10-23/connectivity.webp",
      "/evidence/lingdongyun-sg-2026-10-23/ip-info.webp",
    ],
    verified: true,
    note: "单次测试，测速流量经由代理；网站连通性只表示能连上及连接延迟，不代表流媒体或账号地区解锁；质量评分由 IPCheck.ing 自动给出。",
  },
  {
    id: "lingdongyun-jp-2026-10-23",
    brandSlug: "lingdongyun",
    date: "2026-10-23",
    time: "14:14 前",
    publishedAt: "2026-10-23T14:16:00+08:00",
    src: "/images/tests/lingdongyun-jp-2026-10-23.webp",
    width: 1200,
    height: 2191,
    nodeRegion: "日本",
    tool: "IPCheck.ing 网速测试（代理开启状态）",
    server: "NRT（Tokyo，日本）",
    downloadMbps: 24.92,
    uploadMbps: 21.49,
    latencyMs: 100,
    jitterMs: 17.95,
    packetLossPct: null,
    extra: [
      { label: "测试地点", value: "中国大陆 · 广东省广州市天河区" },
      {
        label: "出口 IP 归属",
        value: "日本 千叶县船桥市 · Dodo K.K.（AS45691），IP 已打码",
      },
      { label: "下载时延迟", value: "175 ms" },
      { label: "上传时延迟", value: "751.45 ms" },
      { label: "测试流量", value: "下载 50 MB · 上传 15 MB" },
      {
        label: "工具质量评分",
        value: "在线视频 差 · 在线游戏 差 · 视频会议 差",
      },
      {
        label: "网站连通性（15 个均可连接）",
        value:
          "Google 92 · YouTube 93 · Cloudflare 113 · Claude 115 · ChatGPT 103 · Spotify 159 · Twitch 89 · Disney+ 101 · HBO Max 131 · Apple TV+ 88 · Steam 114 · PlayStation 102 · Xbox 116 · Nintendo 89 · EA 123（ms）",
      },
    ],
    evidence: [
      "/evidence/lingdongyun-jp-2026-10-23/speedtest.webp",
      "/evidence/lingdongyun-jp-2026-10-23/connectivity.webp",
      "/evidence/lingdongyun-jp-2026-10-23/ip-info.webp",
    ],
    verified: true,
    note: "单次测试，测速流量经由代理；网站连通性只表示能连上及连接延迟，不代表流媒体或账号地区解锁；质量评分由 IPCheck.ing 自动给出。",
  },
];

export const photosOf = (slug: string) =>
  TEST_PHOTOS.filter(p => p.brandSlug === slug);
