export type WorkProjectDetail = {
  slug: string;
  tag: string;
  categories?: string[];
  year: string;
  /** Placeholder publish date (YYYY-MM-DD), shown on the Work cards. */
  date: string;
  title: string;
  subtitle?: string;
  description: string;
  role: string;
  deliverables: string[];
  client: string;
  narrative: string[];
  gallery: string[];
  galleryColumns?: number;
  hidden?: boolean;
  /** Omit the standalone year line under the intro (the tag line above already shows it). */
  hideYearInBody?: boolean;
};

const allWorkProjects: WorkProjectDetail[] = [
  {
    slug: "northeastern-choice-branding",
    tag: "Branding",
    categories: ["Branding", "Packaging"],
    year: "2023",
    date: "2023-09-12",
    title: "发现东北｜健康滋补品牌及包装设计",
    description: "自主创立的农产品品牌，统筹品牌与包装设计、产品文案与详情页、实拍、印刷制作及物流发货。",
    role: "品牌创始人 / 品牌与包装设计师",
    deliverables: ["品牌标志与视觉系统", "系列产品包装", "产品详情页与宣传视觉"],
    client: "发现东北 Northeastern Choice（自主品牌）",
    narrative: [
      "「发现东北」是我自主创立并运营的农产品品牌，也是一次从品牌想法到产品交付的完整创业实践。我以创始人和设计师的双重身份参与其中，围绕东北农产品与健康滋补产品，设定品牌定位、整体风格与视觉表达，让品牌识别、产品信息和消费者接触到的内容形成统一的体验。",
      "在品牌与产品设计阶段，我完成了 Logo、品牌视觉与系列外包装设计，将品牌风格延展至不同产品和规格。在此基础上，我梳理产品特点与信息层级，撰写宣传文案，并完成产品详情页的内容策划、文案撰写与视觉设计，让产品的来源、特色、规格和使用方式得到清晰呈现。",
      "为让视觉方案真正落到产品实拍中，我直接对接摄影公司与拍摄团队，沟通品牌调性、拍摄方向和画面需求，协调产品实拍，并将拍摄素材用于包装展示、宣传内容与详情页，保持各个触点的风格一致。",
      "在生产落地阶段，我对接印刷厂，跟进包装制作，协调设计文件与印刷生产之间的衔接。同时确认 SKU、产品规格及对应信息，整理产品资料包，让包装、详情页和实际发货所使用的产品信息相互对应。",
      "除了品牌与设计，我也负责对接物流、安排产品发货，将工作推进到实际交付。这个项目让我从创业者的角度理解设计：既要建立有辨识度的品牌形象，也要把拍摄、文案、包装制作、产品资料与履约环节逐一衔接，让品牌最终成为能够被看见、被购买并送到消费者手中的产品。",
    ],
    gallery: Array.from({ length: 16 }, (_, index) => `${String(index + 1).padStart(2, "0")}.jpg`),
  },

  {
    slug: "yuanhuan-intelligent",
    tag: "Branding",
    year: "2026",
    date: "2026-03-18",
    title: "MetaCircle 品牌视觉设计",
    description: "为企业数字化分析平台 MetaCircle 构建品牌形象与视觉系统。",
    role: "品牌设计师",
    deliverables: ["品牌 LOGO 与 VI", "品牌视觉系统", "品牌应用物料"],
    client: "MetaCircle",
    narrative: [
      "MetaCircle 是一个面向企业的数字化分析平台，提供经营诊断与质量管控服务，需要一套能承载「智能」与「循环」双重气质的品牌形象。围绕品牌名的核心意象，我以虚线菱形围合成环的图形作为核心标识——菱形代表数据切片，环形代表持续运转的分析闭环，简洁的几何语言让品牌在科技感之外多一份精密与秩序感。",
      "主色选用深紫渐变搭配亮紫点缀，传递专业与前瞻感；标识与品牌图形延展至官网、社交主页、办公文具、水杯与灯箱标识等全场景应用，构建了一套统一且具延展性的品牌视觉系统。",
    ],
    gallery: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"],
  },
  {
    slug: "zhipu-brand-upgrade",
    tag: "Branding",
    year: "2025-2026",
    date: "2026-01-09",
    title: "智谱品牌定位及视觉升级",
    description: "主导品牌升级全流程，从提案到落地。",
    role: "品牌设计师",
    deliverables: ["多方案创意提报", "品牌全新 logo", "品牌全新 VI", "全新主品牌网站"],
    client: "智谱",
    narrative: [
      "随着企业规模的扩大，原有品牌形象已难以承载新的业务格局与国际化表达。此次为智谱进行品牌形象升级，从品牌战略与受众洞察出发，提炼「基座模型、学术、安全」的核心气质，完成多轮创意方案提报，并在反复对齐中推动共识落地了全新 logo 与完整 VI。",
    ],
    gallery: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "7-2.mp4", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14-1.jpg", "14-2.jpg", "14-3.jpg", "15.jpg", "16.jpg", "17.jpg", "18.jpg", "19.jpg"],
  },
  {
    slug: "zhipu-agent-openday",
    tag: "Marketing",
    year: "2025",
    date: "2025-11-20",
    title: "Agent Openday",
    description: "智谱 Agent Openday 活动视觉与现场设计。",
    role: "品牌设计负责人",
    deliverables: ["活动主 KV", "重要嘉宾演讲 PPT", "核心延展物料", "舞台搭建与会场物料指导"],
    client: "智谱",
    narrative: [
      "Agent OpenDay 是智谱发布 AutoGLM、GLM-PC、首次提出 GLM-OS 概念的发布会，核心命题是「人机交互范式的转变」——一个抽象的技术叙事，需要被现场数百位嘉宾和镜头直观感知。",
      "视觉上，承袭了品牌标志性的科技蓝黑底色，在其上引入更具呼吸感的渐变光效：深色的稳定代表既有的技术秩序，现场大平流动的光效则指向 Agent 带来的新交互形态。在这一视觉语言下，我完成了大会主视觉、核心延展物料与重要嘉宾演讲 PPT 的设计，并指导实习生与供应商团队，将其延展至舞台大屏、会场导视等全场景。从演示内容到物理空间，整场发布会保持了统一的视觉秩序。",
    ],
    gallery: ["品牌作品集260722-41.jpg", "品牌作品集260722-42.jpg"],
  },
  {
    slug: "zhipu-foundation-model",
    hidden: true,
    tag: "Marketing",
    year: "2026",
    date: "2026-02-11",
    title: "智谱基座模型发布视觉与 Benchmark",
    description: "基座模型发布视觉与 Benchmark 图表规范。",
    role: "品牌设计师",
    deliverables: ["品牌设计基因", "品牌 VI 手册"],
    client: "智谱",
    narrative: [
      "基座模型是智谱技术叙事的核心，其发布视觉直接定义外界对品牌的第一印象，而 Benchmark 作为每次发布中被引用、截图、传播最多的素材。25-26 年我围绕高频发布场景建立了三项基础规范：KV 版式规范、整体风格设定以及 Benchmark 图表规范，统一 blog 与传播物料中的数据呈现样式。",
      "技术严谨、可信的面貌对外输出，高频发布下的视觉产出也有章可循。",
    ],
    gallery: ["2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg"],
  },
  {
    slug: "4paradigm-branding",
    tag: "Branding",
    year: "2021",
    date: "2021-06-15",
    title: "第四范式品牌全案设计",
    description: "构建第四范式品牌视觉识别体系。",
    role: "品牌设计负责人",
    deliverables: ["模型发布主 KV", "模型榜单设计规范", "模型发布营销物料"],
    client: "第四范式",
    narrative: [
      "在 2019 年，作为 To B 的快速增长的 AI 企业，第四范式的品牌要解决一个问题：技术能力强，但对内对外的视觉表达要统一标准，以沉淀品牌资产和价值。我从内部推行品牌基因定位法，通过系统的品牌分析工具确立品牌核心气质，在此基础上建立完整的 VI 手册与一系列设计标准，形成对内对外一致的品牌规范，并对规范进行宣贯。",
      "该品牌体系获得市场与专业双重认可：VI 获 K-Design Award 2022，包装获德国 iF 设计奖、当代好设计奖、亚洲设计奖。",
    ],
    gallery: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "21.jpg", "22.jpg"],
  },
  {
    slug: "4paradigm-marketing",
    tag: "Marketing",
    year: "2023",
    date: "2023-09-21",
    title: "第四范式营销设计与雇主品牌",
    description: "覆盖第四范式品牌触点的营销视觉与雇主品牌插画体系。",
    role: "品牌设计师",
    deliverables: ["发布会主视觉及物料延展", "雇主品牌插画规范与延展", "日常营销海报", "公司手册"],
    client: "第四范式",
    narrative: [
      "To B 企业的品牌对外露出有限，每一次出现都更显珍贵。围绕第四范式「AI for Everyone」的品牌主张，我们同时搭建了营销设计与雇主品牌两套视觉体系：营销端覆盖发布会主视觉、线下品宣、日常营销海报与公司手册等触点；雇主品牌端沉淀出统一的商业插画风格与插画库，让招聘与企业传播拥有清晰、有辨识度的表达。",
      "统一的插画风格、品牌色调与质感语言贯穿所有物料，让每一次对外露出都在强化同一个品牌印象，而非重新开始，实现更持续、更有效的品牌传播。",
    ],
    gallery: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg"],
  },
  {
    slug: "4paradigm-product-delivery",
    tag: "Marketing",
    year: "2020",
    date: "2020-03-05",
    title: "第四范式产品宣传与交付设计",
    description: "算力一体机｜AI 加速卡｜慢病管理一体机｜智能机器人｜行业解决方案",
    role: "品牌设计负责人",
    deliverables: ["手册", "单页", "白皮书", "说明书", "硬件外观视觉"],
    hideYearInBody: true,
    client: "第四范式",
    narrative: [
      "第四范式产品线覆盖硬件、平台、应用三类，对外宣传与交付资料快速增长，却缺少统一体系。作为品牌设计负责人，我对全品牌物料做了整体规划，分为企业形象、产品/方案宣传、说明资料与专项物料四大类，明确各类定位与设计标准。",
      "在此基础上建立彩页模板与规范，统一色彩、字体与版式网格，按硬件、平台、应用三类区分版式与主色；公司手册、白皮书、说明书与交付手册都在同一套视觉语言下延展。同时完成算力一体机与 AI 加速卡的外观视觉设计，让物料与产品实物保持一致的品牌印象。",
    ],
    gallery: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg", "15.jpg"],
  },
  {
    slug: "4paradigm-culture-ip",
    tag: "Culture&IP",
    year: "2023",
    date: "2023-04-12",
    title: "第四范式文化 IP 设计",
    description: "用企业形象 IP 承载企业文化，与员工建立情感连接。",
    role: "品牌设计师",
    deliverables: ["IP 形象", "IP 规范"],
    client: "第四范式",
    narrative: [
      "需求 — 企业文化落地需要一个核心载体，能与员工进行情感化沟通，进而引起员工的情感共鸣。",
      "目标 — 让每一位员工在轻松愉快的工作环境下，对公司文化有认同感，增强公司向心力与凝聚力，同时又能体现企业的个性。",
      "解决方案 — 推出企业形象 IP。形象 IP 具有强生命力，可做更丰富的延伸内容，将企业文化故事化，增强企业文化的渗透力。除此之外，IP 作为标志性的载体，与员工建立情感联系的同时，也保持了企业文化的一致性与连贯性。",
    ],
    gallery: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "9.jpg", "10.jpg", "笔记本1.jpg", "笔记本2.jpg"],
  },
  {
    slug: "4paradigm-heiwa-ip",
    tag: "Culture&IP",
    year: "2021",
    date: "2021-11-03",
    title: "文创周边 | 黑娃IP设计",
    description: "围绕「AI For Everyone」理念设计的品牌吉祥物 IP 形象。",
    role: "IP 设计师",
    deliverables: ["IP 形象方案"],
    client: "第四范式",
    narrative: [
      "「黑娃」是围绕第四范式「AI For Everyone」理念设计的品牌 IP 形象——圆润的深灰色身形、灵动的三角耳朵与呆萌的表情，用轻松亲和的视觉语言软化技术品牌的距离感。设计上延续品牌一贯的科技气质（深色基调、克制的线条），同时通过大耳朵、圆眼睛等萌系造型元素，让 IP 更容易被员工与用户记住和喜爱。",
      "在基础形象之外，我延展出一套情绪化表情包（皱眉、认真思考等日常状态），并将 IP 落地到毛毯、背包徽章、毛线帽别针等周边物料上，让「黑娃」真正走进办公与生活场景，成为品牌与人之间更有温度的连接点。",
    ],
    gallery: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"],
  },
  {
    slug: "4paradigm-culture-system",
    tag: "Culture&IP",
    year: "2022",
    date: "2022-05-26",
    title: "第四范式企业文化视觉系统",
    description: "将第四范式愿景与使命转译为视觉语言的文化符号系统。",
    role: "品牌设计师",
    deliverables: ["企业愿景 / 使命宣言视觉", "文化符号系统", "文化衫等周边延展"],
    client: "第四范式",
    narrative: [
      "围绕第四范式「AI for Everyone」的企业愿景与使命宣言，设计了一套可延展的文化符号系统，用几何图形语言呼应「范式」的技术气质。",
      "符号系统从愿景海报延展至文化衫等周边物料，让抽象的企业文化以视觉化、可触达的方式渗透进日常工作场景。",
    ],
    gallery: [
      "第四范式企业文化设计方案-10.jpg",
      "第四范式企业文化设计方案-12.jpg",
      "第四范式企业文化设计方案-14.jpg",
      "第四范式企业文化设计方案-16.jpg",
      "第四范式企业文化设计方案-17.jpg",
      "第四范式企业文化设计方案-18.jpg",
      "第四范式企业文化设计方案-19.jpg",
      "第四范式企业文化设计方案-20.jpg",
      "第四范式企业文化设计方案-23.jpg",
      "第四范式企业文化设计方案-24.jpg",
      "第四范式企业文化设计方案-25.jpg",
      "第四范式企业文化设计方案-26.jpg",
      "第四范式企业文化设计方案-27.jpg",
      "第四范式企业文化设计方案-28.jpg",
    ],
  },
  {
    slug: "4paradigm-onboarding-gifts",
    tag: "Culture&IP",
    year: "2024",
    date: "2024-03-07",
    title: "文创周边 | 入职礼",
    description: "为入职与司龄纪念设计的礼盒与徽章体系。",
    role: "品牌设计师",
    deliverables: ["入职欢迎礼盒设计", "司龄徽章系统", "文创周边设计"],
    client: "第四范式",
    narrative: [
      "为新人入职与员工司龄纪念设计了一套礼盒与徽章体系，从「Welcome」欢迎徽章到 0/1/2/4 年司龄徽章，用轻松有趣的视觉语言传递公司对员工的认可与陪伴。",
      "礼盒包装延续品牌视觉语言，让每一次拆礼盒都成为一次品牌体验的延伸。",
    ],
    gallery: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.gif", "06.jpg", "7.jpg"],
  },
  {
    slug: "4paradigm-store-gifts",
    hidden: true,
    tag: "Culture&IP",
    year: "2023",
    date: "2023-12-14",
    title: "文创周边 | 企业商店礼品",
    description: "为第四范式内部文创商店设计的笔记本与袜子。",
    role: "品牌设计师",
    deliverables: ["文创笔记本设计", "文创袜子设计"],
    client: "第四范式",
    narrative: [
      "围绕第四范式的品牌 IP 与色彩语言，为企业商店设计了一系列日常办公文创——深蓝、深灰配色的压纹笔记本，将行走的 IP 形象低调地烫印在封面上，兼具实用性与品牌辨识度。",
      "同步设计了一组撞色文创袜子，用紫、绿、黄等品牌延展色搭配重复排列的 IP 小图标，让严肃的科技品牌也多了一份轻松活泼，成为员工日常可穿戴的品牌周边。",
    ],
    gallery: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg"],
  },
  {
    slug: "4paradigm-mahjong",
    tag: "Culture&IP",
    year: "2024",
    date: "2024-08-22",
    title: "文创周边 | 麻将设计",
    description: "定制麻将，让品牌系统成为可玩的文化礼品。",
    role: "品牌设计师",
    deliverables: ["麻将牌面设计", "定制礼盒与配件", "品牌符号延展"],
    client: "第四范式",
    narrative: [
      "把品牌视觉语言延展到一副定制麻将上——将第四范式的「4」标志、品牌色与符号系统融入筒、条、字牌的牌面设计，让品牌以一种可把玩、有温度的方式融入日常。",
      "配套定制礼盒与骰子、筹码等配件，整套呈现统一的品牌质感，成为兼具收藏价值与传播力的文化周边。",
    ],
    gallery: ["3.jpg", "4.jpg", "5.jpg", "6.jpg"],
    galleryColumns: 2,
  },
  {
    slug: "tetellus-branding",
    tag: "Branding",
    year: "2018",
    date: "2018-10-09",
    title: "品牌设计 | Tetellus 谛造",
    description: "为智能科技公司构建完整品牌形象。",
    role: "品牌设计师",
    deliverables: ["品牌 LOGO 与 VI", "品牌视觉系统", "品牌应用物料"],
    client: "Tetellus 谛造",
    narrative: [
      "围绕「触手可及的科技，谛造智能星球」的品牌理念，为 Tetellus 谛造打造完整的品牌形象——从 LOGO、品牌色到几何视觉语言，构建一套兼具科技感与亲和力的视觉识别系统。",
      "以深蓝为主色、红蓝渐变为点缀，配合星球、轨道等几何符号，将「让科技触手可及」的品牌主张转化为可延展至各类应用场景的视觉资产。",
    ],
    gallery: [
      "1.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg",
      "12.jpg", "13.jpg", "14.jpg", "15.jpg", "16.jpg", "17.jpg", "18.jpg", "19.jpg", "20.jpg", "21.jpg",
      "22.jpg", "23.jpg", "24.jpg", "25.jpg", "26.jpg", "27.jpg", "28.jpg", "29.jpg", "30.jpg", "31.jpg",
    ],
  },
  {
    slug: "product-packaging-design",
    tag: "Packaging",
    categories: ["Packaging", "Branding"],
    hidden: true,
    year: "2023",
    date: "2023-09-12",
    title: "合集｜产品包装设计",
    description: "覆盖香氛、茶饮、谷物膳食与鲜面等多个生活方式品牌的包装设计合集。",
    role: "包装设计师",
    deliverables: ["包装结构与视觉设计", "礼盒与外包装设计", "系列化产品视觉延展"],
    client: "Florid / ëmonster / 谙味 / 汤面日记 / 中国电信定制",
    narrative: [
      "从花草茶、香薰蜡烛到谷物膳食、鸡汤鲜面与节庆礼盒，我为多个品牌完成了从包装结构到视觉表达的完整设计，覆盖健康、香氛与生活方式等多个品类。",
      "每个项目都围绕品牌调性与产品卖点展开：用色彩与图形传递产品的功能与情绪价值，在保证陈列与生产可行性的同时，塑造具有辨识度的货架形象。",
    ],
    gallery: [
      "01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg",
      "09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg", "15.jpg",
    ],
  },
  {
    slug: "meizhibao-branding",
    tag: "Branding",
    categories: ["Branding", "Packaging"],
    year: "2023",
    date: "2023-07-09",
    title: "美植葆日化美妆品牌与产品包装设计",
    description: "建立日化美妆品牌形象，并完成条形盒产品的包装结构与视觉方案。",
    role: "品牌与包装设计师",
    deliverables: ["品牌 LOGO 与 VI", "品牌应用物料", "产品包装结构与视觉设计"],
    client: "美植葆 MEIZHIBAO",
    narrative: [
      "美植葆（MEIZHIBAO）定位于毛发养护与植发护理，需要在专业与亲和之间建立品牌形象。字标采用纤细现代的中英文组合，以克制的黑灰色保持专业感，再以荧光绿渐变的流动波纹作为核心图形，象征发丝的生长与生命力，让品牌在同类产品中拥有鲜明的识别。",
      "包装延续品牌图形，采用细长的条形盒结构，搭配银灰色内盒与软木内托，兼顾开启时的仪式感与产品保护；品牌图形同步延展至名片、帆布袋与户外灯箱等应用物料，形成统一的品牌视觉系统。",
    ],
    gallery: [
      "01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg",
      "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg",
    ],
  },
  {
    slug: "emonster-branding",
    tag: "Branding",
    categories: ["Branding", "Packaging"],
    year: "2022",
    date: "2022-09-19",
    title: "Emonster 香薰品牌及包装设计",
    description: "从 0 到 1 打造香薰品牌，并完成首批四款香薰系列的包装设计。",
    role: "品牌与包装设计师",
    deliverables: ["品牌 LOGO 与 VI", "品牌应用物料", "数字端视觉", "香薰系列包装设计"],
    client: "Emonster",
    narrative: [
      "ëmonster 是一个从 0 到 1 起步的香薰品牌，以「Everything will gonna be fine」为品牌态度。字标采用圆润饱满的字形，ë 上的两点如同一双眼睛，让品牌带有一点俏皮的情绪感；这一表情也被延展为陶瓷香薰杯上的浮雕图案，成为产品的记忆点。",
      "首批香薰系列以流动的波纹肌理作为包装图形，Echo of Youth、Love Love Love、Inner Peace、Beyond Dark 四款香型分别对应绿、粉、黄、灰四种主色，搭配黑色缎带与同色系杯盖，让系列在统一之中各具情绪。",
    ],
    gallery: [
      "01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg",
      "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg",
    ],
  },
];

export const workProjects = allWorkProjects.filter((project) => !project.hidden);

export function getWorkProject(slug: string) {
  return workProjects.find((project) => project.slug === slug);
}

// Cards with no detail page yet — the work grid shows only their cover and
// title, and clicking one shows a "筹备中" toast instead of navigating.
export type ComingSoonProject = {
  slug: string;
  tag: string;
  title: string;
  description: string;
};

export const comingSoonProjects: ComingSoonProject[] = [];
