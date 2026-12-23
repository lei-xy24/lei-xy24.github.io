/**
 * ============================================================================
 * 个人学术主页配置文件 (data.js)
 * ============================================================================
 * 使用说明：
 * 1. 你只需要修改本文件中的文字和链接，保存后刷新网页即可生效（无需编译打包）。
 * 2. 支持中英双语切换：任何字段既可以写成 { en: "English", zh: "中文" }，
 *    也可以直接写成普通字符串 "单语文本"（中英文模式下都会显示该字符串）。
 * 3. 头像替换：将你的照片放到 assets/avatar.jpg，并把下方 avatar 改为 "./assets/avatar.jpg"。
 * 4. 论文配图：可将论文架构图放到 assets/ 目录下，并在 publications 的 image 字段引用。
 * ============================================================================
 */

window.SITE_DATA = {
  settings: {
    // 默认语言: "en" (国际学术通用) 或 "zh" (中文优先)，页面右上角可随时一键切换
    defaultLang: "en",
    // 默认主题: "dark" (深色毛玻璃) | "light" (浅色毛玻璃) | "auto" (跟随系统)
    defaultTheme: "dark",
    // 论文作者列表中自动加粗高亮的你的名字（支持多个写法，如英文全名、缩写、中文名）
    highlightAuthors: ["Xinyu Lei", "Lei, Xinyu", "X. Lei", "雷新宇"],
    // 页脚最后更新时间
    lastUpdated: { en: "December 2026", zh: "2026 年 12 月" }
  },

  profile: {
    name: { en: "Xinyu Lei", zh: "雷新宇" },
    altName: { en: "雷新宇", zh: "Xinyu Lei" },
    role: {
      en: "Ph.D. Student in Cyberspace Security",
      zh: "网络空间安全 · 直博生"
    },
    institution: {
      en: "Institute for Advanced Study, Tsinghua University",
      zh: "清华大学高等研究院 (IASTU)"
    },
    institutionUrl: "https://www.ias.tsinghua.edu.cn/",
    office: {
      en: "Science Building, Tsinghua University, Beijing",
      zh: "清华大学科学馆（高等研究院）"
    },
    avatar: "./assets/avatar.jpg",
    statusBadge: null,
    // 用于展示（防爬虫格式）和点击一键复制的真实邮箱
    emailDisplay: "lei-xy24 [at] mails.tsinghua.edu.cn",
    emailRaw: "lei-xy24@mails.tsinghua.edu.cn",
    // PGP 公钥指纹（设为空字符串隐藏）
    pgpFingerprint: "",

    // 社交与学术主页链接
    links: [
      { label: "GitHub", icon: "github", url: "https://github.com/lei-xy24" }
    ],

    // 个人简介段落（支持嵌入 HTML 链接）
    bio: [
      {
        en: 'I am a Ph.D. student (since Fall 2024) in <strong>Cyberspace Security</strong> at the <a href="https://www.ias.tsinghua.edu.cn/" target="_blank" rel="noopener">Institute for Advanced Study, Tsinghua University (IASTU)</a>, advised by Prof. <a href="https://fififish.github.io/sisiduan/" target="_blank" rel="noopener">Sisi Duan</a>. Prior to joining Tsinghua, I received my B.Sc. degree in Information Security from the School of Cyber Science and Technology, <strong>Shandong University</strong> in 2024.',
        zh: '我是<a href="https://www.ias.tsinghua.edu.cn/" target="_blank" rel="noopener">清华大学高等研究院（IASTU）</a>2024 级<strong>网络空间安全</strong>专业直博生，导师为<a href="https://fififish.github.io/sisiduan/" target="_blank" rel="noopener">段斯斯（Sisi Duan）</a>教授。在此之前，我于 2020 至 2024 年就读于<strong>山东大学</strong>网络空间安全学院信息安全专业，获理学学士学位。'
      },
      {
        en: "My research interests lie in <strong>distributed systems</strong>, <strong>Byzantine fault-tolerant (BFT) consensus</strong>, and <strong>blockchain security</strong>. Specifically, I focus on designing efficient and resilient core primitives for asynchronous BFT protocols (such as information dispersal and broadcast mechanisms), as well as analyzing consensus security and incentive compatibility in real-world blockchain protocols.",
        zh: "我的研究兴趣集中于<strong>分布式系统</strong>、<strong>拜占庭容错（BFT）共识协议</strong>与<strong>区块链安全</strong>。具体而言，我关注异步网络环境下高性能容错共识底层原语（如信息分发与广播机制）的设计与优化，以及真实区块链共识协议的安全性、活性与激励相容性（如自私挖矿等策略性行为）分析。"
      }
    ],

    // 研究方向卡片（Bento 小卡片）
    interests: [
      {
        icon: "network",
        title: { en: "Byzantine Fault Tolerance", zh: "拜占庭容错共识 (BFT)" },
        desc: {
          en: "Asynchronous & partially synchronous BFT consensus protocol design and optimization",
          zh: "异步与部分同步网络下的 BFT 共识协议设计与性能优化"
        }
      },
      {
        icon: "layers",
        title: { en: "Distributed Fault-Tolerant Primitives", zh: "分布式容错底层原语" },
        desc: {
          en: "Asynchronous information dispersal, reliable broadcast & resilient communication",
          zh: "异步信息分发（Information Dispersal）、可靠广播与容错通信机制"
        }
      },
      {
        icon: "shield",
        title: { en: "Blockchain Consensus Security", zh: "区块链共识协议安全" },
        desc: {
          en: "Safety and liveness analysis of real-world PoS / NPoS blockchain protocols",
          zh: "面向真实公链（如 PoS / NPoS）共识机制的安全性与活性分析"
        }
      },
      {
        icon: "blocks",
        title: { en: "Incentive Compatibility", zh: "区块链激励与博弈安全" },
        desc: {
          en: "Selfish mining, hybrid predictability models & rational validator strategies",
          zh: "自私挖矿攻击、混合可预测性模型与验证者激励机制分析"
        }
      }
    ]
  },

  // 最新动态 (News)
  news: [
    {
      date: "2026.12",
      tag: { en: "Paper", zh: "论文" },
      tagType: "accent",
      content: {
        en: 'Our paper <em>"Asynchronous Pessimistic Information Dispersal and Its Applications in Asynchronous BFT"</em> has been accepted to <strong>NDSS 2027</strong>!',
        zh: '一作论文 <em>"Asynchronous Pessimistic Information Dispersal and Its Applications in Asynchronous BFT"</em> 被网络安全四大顶会 <strong>NDSS 2027</strong> 录用！'
      }
    },
    {
      date: "2026.01",
      tag: { en: "Paper", zh: "论文" },
      tagType: "accent",
      content: {
        en: 'Our paper <em>"Risk-free Selfish Mining in Hybrid Predictability Model. A Case Study on Polkadot\'s NPoS"</em> has been accepted to <strong>WWW 2026</strong>!',
        zh: '合作论文 <em>"Risk-free Selfish Mining in Hybrid Predictability Model. A Case Study on Polkadot\'s NPoS"</em> 被 <strong>ACM WWW 2026</strong> 录用！'
      }
    },
    {
      date: "2024.09",
      tag: { en: "Milestone", zh: "动态" },
      tagType: "subtle",
      content: {
        en: "Started my Ph.D. journey in Cyberspace Security at the <strong>Institute for Advanced Study, Tsinghua University (IASTU)</strong>.",
        zh: "正式入学<strong>清华大学高等研究院（IASTU）</strong>，开启网络空间安全直博阶段学习与科研。"
      }
    }
  ],

  // 学术论文列表 (Publications)
  // tag 用于顶部筛选标签；selected: true 会在「精选 Selected」视图中展示
  publications: [
    {
      id: "ndss27-apid",
      selected: true,
      type: "conference",
      tags: ["BFT & Distributed Systems"],
      venueShort: "NDSS '27",
      venueColor: "violet",
      title: "Asynchronous Pessimistic Information Dispersal and Its Applications in Asynchronous BFT",
      authors: ["Xinyu Lei", "Xiao Sui", "Xin Wang", "Sisi Duan"],
      venue: {
        en: "Network and Distributed System Security Symposium (NDSS 2027)",
        zh: "Network and Distributed System Security Symposium (NDSS 2027 · 网络安全四大顶会)"
      },
      status: { en: "To Appear", zh: "已录用 · 待发表" },
      award: null,
      summary: {
        en: "Introduces asynchronous pessimistic information dispersal (APID) to achieve high-efficiency, resilient data dissemination and optimize asynchronous BFT consensus protocols.",
        zh: "提出异步悲观信息分发（APID）原语，在异步拜占庭网络下实现高效鲁棒的数据分发，并用于优化异步 BFT 共识协议性能。"
      },
      image: "./assets/paper-ndss27-apid.svg",
      links: {},
      bibtex: `@inproceedings{lei2027asynchronous,
  title     = {Asynchronous Pessimistic Information Dispersal and Its Applications in Asynchronous BFT},
  author    = {Lei, Xinyu and Sui, Xiao and Wang, Xin and Duan, Sisi},
  booktitle = {Network and Distributed System Security Symposium (NDSS)},
  year      = {2027}
}`
    },
    {
      id: "www26-npos",
      selected: true,
      type: "conference",
      tags: ["Blockchain Security"],
      venueShort: "WWW '26",
      venueColor: "cyan",
      title: "Risk-free Selfish Mining in Hybrid Predictability Model. A Case Study on Polkadot's NPoS",
      authors: ["Mingfei Zhang", "Rujia Li", "Xinyu Lei", "Sisi Duan"],
      venue: {
        en: "ACM Web Conference (WWW 2026)",
        zh: "ACM Web Conference (WWW 2026 · CCF-A)"
      },
      status: null,
      award: null,
      summary: {
        en: "Formalizes the hybrid predictability model in Proof-of-Stake consensus and uncovers profitable, risk-free selfish mining strategies on Polkadot's NPoS protocol.",
        zh: "形式化刻画了权益证明共识中的混合可预测性模型，并揭示了 Polkadot NPoS 共识机制下零下行风险且严格获利的自私挖矿策略。"
      },
      image: "./assets/paper-www26-npos.svg",
      links: {
        paper: "https://dl.acm.org/doi/10.1145/3774904.3792560"
      },
      bibtex: `@inproceedings{zhang2026riskfree,
  title     = {Risk-free Selfish Mining in Hybrid Predictability Model. A Case Study on Polkadot's NPoS},
  author    = {Zhang, Mingfei and Li, Rujia and Lei, Xinyu and Duan, Sisi},
  booktitle = {Proceedings of the ACM Web Conference 2026 (WWW '26)},
  year      = {2026},
  doi       = {10.1145/3774904.3792560}
}`
    }
  ],

  // 教育背景 (Education)
  education: [
    {
      period: { en: "2024 – Present", zh: "2024 – 至今" },
      degree: {
        en: "Ph.D. Student in Cyberspace Security",
        zh: "网络空间安全 · 直博生"
      },
      school: {
        en: "Institute for Advanced Study, Tsinghua University (IASTU)",
        zh: "清华大学 高等研究院 (IASTU)"
      }
    },
    {
      period: { en: "2020 – 2024", zh: "2020 – 2024" },
      degree: {
        en: "B.Sc. in Information Security",
        zh: "信息安全 · 理学学士"
      },
      school: {
        en: "School of Cyber Science and Technology, Shandong University",
        zh: "山东大学 网络空间安全学院"
      }
    }
  ],

  // 荣誉奖项 (Honors & Awards)
  honors: [
    {
      year: "2026.10",
      title: {
        en: "Comprehensive Excellence Scholarship, Tsinghua University",
        zh: "清华大学综合奖学金"
      }
    },
    {
      year: "2026.07",
      title: {
        en: "Outstanding Student Leader (2025–2026), Tsinghua University",
        zh: "2025–2026 清华大学优秀学生干部"
      }
    },
    {
      year: "2025.10",
      title: {
        en: "Outstanding Student Leader (2024–2025), Tsinghua University",
        zh: "2024–2025 清华大学优秀学生干部"
      }
    }
  ]
};
