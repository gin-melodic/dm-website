export const baseUrl = "https://dreamnest.ginmel.ai";
export const supportEmail = "support@ginmel.ai";
export const copyright = "Copyright 2026 Joyou. All rights reserved.";

export type Locale = "en" | "zh-Hant" | "zh-Hans";
export type PageKind = "home" | "support" | "privacy";

export type Feature = {
  title: string;
  kicker: string;
  body: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type PolicySection = {
  title: string;
  body: string;
};

export type LocaleContent = {
  locale: Locale;
  pathPrefix: string;
  htmlLang: string;
  productName: string;
  subtitle: string;
  promoText: string;
  description: string;
  nav: {
    support: string;
    privacy: string;
    home: string;
  };
  cta: {
    support: string;
    privacy: string;
  };
  meta: Record<PageKind, {
    title: string;
    description: string;
  }>;
  marketing: {
    eyebrow: string;
    hero: string;
    featureHeading: string;
    featureLead: string;
    features: Feature[];
    preview: {
      label: string;
      title: string;
      emotion: string;
      symbols: string[];
      reflection: string;
    };
  };
  support: {
    title: string;
    lead: string;
    faqHeading: string;
    contactHeading: string;
    faqs: Faq[];
    contact: string;
  };
  privacy: {
    title: string;
    lead: string;
    sections: PolicySection[];
  };
};

export const content: Record<Locale, LocaleContent> = {
  en: {
    locale: "en",
    pathPrefix: "",
    htmlLang: "en",
    productName: "Dream Nest AI",
    subtitle: "Private AI dream journal",
    promoText: "Capture, interpret, and revisit your dreams in a private AI dream journal.",
    description:
      "Dream Nest helps you capture dreams before they fade, reflect on the emotions they leave behind, and receive structured AI-assisted interpretations. Record each dream in your own words, choose the feeling that shaped it, and build a private archive that reveals recurring images, themes, and emotional patterns over time.",
    nav: {
      support: "Support",
      privacy: "Privacy",
      home: "Home"
    },
    cta: {
      support: "Get support",
      privacy: "Read privacy policy"
    },
    meta: {
      home: {
        title: "Dream Nest AI | Private AI dream journal",
        description: "Capture, interpret, and revisit your dreams in a private AI dream journal."
      },
      support: {
        title: "Support | Dream Nest AI",
        description: "Account, privacy, and product support for Dream Nest AI."
      },
      privacy: {
        title: "Privacy Policy | Dream Nest AI",
        description: "Privacy policy for Dream Nest AI, a private AI dream journal."
      }
    },
    marketing: {
      eyebrow: "Private AI dream journal",
      hero:
        "Dream Nest helps you capture dreams before they fade, reflect on the emotions they leave behind, and receive structured AI-assisted interpretations. Build a private archive that reveals recurring images, themes, and emotional patterns over time.",
      featureHeading: "A calmer way to revisit the night.",
      featureLead:
        "The app is designed for quick morning capture and thoughtful review later, with enough structure to notice themes without turning reflection into noise.",
      features: [
        {
          title: "Record",
          kicker: "Keep the details before they dissolve.",
          body: "Save dreams in your own words, with emotional context attached from the start."
        },
        {
          title: "Reflect",
          kicker: "Turn fragments into readable meaning.",
          body: "AI-assisted interpretation helps organize symbols, tone, and possible themes."
        },
        {
          title: "Review",
          kicker: "See patterns across time.",
          body: "Return to a personal archive of images, emotions, and recurring motifs."
        }
      ],
      preview: {
        label: "Morning entry",
        title: "A quiet house by the sea",
        emotion: "Feeling: calm, curious",
        symbols: ["water", "lantern", "closed door"],
        reflection:
          "The dream centers on shelter, memory, and a threshold that feels ready to open."
      }
    },
    support: {
      title: "How can we help?",
      lead: "Use this page for account, privacy, and product questions about Dream Nest AI.",
      faqHeading: "FAQ",
      contactHeading: "Contact",
      faqs: [
        {
          question: "I cannot sign in.",
          answer:
            "Check that your email address is entered correctly, confirm any verification email, and try again on a stable network."
        },
        {
          question: "Where are my dreams?",
          answer:
            "Dreams are associated with your account and privacy settings. Make sure you are signed in with the same provider and email address you originally used."
        },
        {
          question: "How do AI interpretations work?",
          answer:
            "Dream Nest organizes the text you provide into structured reflections. Interpretations are for personal reflection and are not medical, psychological, legal, or financial advice."
        },
        {
          question: "Can I delete my data?",
          answer:
            "Yes. Contact support from the email address connected to your account and request account or data deletion."
        }
      ],
      contact:
        "Email support@ginmel.ai with your device model, app version, sign-in method, and a brief description of the issue."
    },
    privacy: {
      title: "Privacy Policy",
      lead: "Effective date: June 28, 2026. Dream Nest AI is built as a private place for dream journaling and reflection.",
      sections: [
        {
          title: "Information we collect",
          body:
            "We may collect account information such as email address or sign-in provider details, dream journal entries you choose to save, selected emotions, app language, privacy settings, and technical information needed to operate and secure the service."
        },
        {
          title: "How we use information",
          body:
            "We use information to provide core app features, maintain your account, sync your content when enabled, generate AI-assisted dream reflections, troubleshoot issues, improve reliability, and protect the service from abuse."
        },
        {
          title: "AI processing",
          body:
            "When you request an interpretation, the dream content you submit may be processed by AI systems to produce a structured reflection. These reflections are for personal insight only and should not be treated as professional advice."
        },
        {
          title: "Sharing",
          body:
            "We do not sell your personal information. We may share information with service providers that help us run the app, comply with legal obligations, enforce our terms, or protect users and the service."
        },
        {
          title: "Retention and deletion",
          body:
            "We keep information while your account is active or as needed to provide the service. You may request deletion of your account or associated data by contacting support."
        },
        {
          title: "Security",
          body:
            "We use reasonable technical and organizational measures to protect information. No online service can guarantee absolute security, so you should use a strong password and keep your sign-in credentials private."
        },
        {
          title: "Children",
          body:
            "Dream Nest AI is not directed to children under 13. If you believe a child has provided personal information, contact us so we can take appropriate action."
        },
        {
          title: "Contact",
          body: "For privacy questions or data requests, email support@ginmel.ai."
        }
      ]
    }
  },
  "zh-Hant": {
    locale: "zh-Hant",
    pathPrefix: "/zh-Hant",
    htmlLang: "zh-Hant",
    productName: "寵夢坊",
    subtitle: "私人 AI 夢境日誌",
    promoText: "記錄、解讀並回看你的夢境，建立私人 AI 夢境日誌。",
    description:
      "寵夢坊幫助你在夢境消散前記錄片段，整理醒來後留下的情緒，並取得結構化的 AI 輔助解讀。你可以用自己的語言寫下夢境、選擇主要感受，逐步建立私人夢境檔案，回看反覆出現的意象、主題與情緒脈絡。",
    nav: {
      support: "支援",
      privacy: "隱私",
      home: "首頁"
    },
    cta: {
      support: "取得支援",
      privacy: "閱讀隱私政策"
    },
    meta: {
      home: {
        title: "寵夢坊 | 私人 AI 夢境日誌",
        description: "記錄、解讀並回看你的夢境，建立私人 AI 夢境日誌。"
      },
      support: {
        title: "支援 | 寵夢坊",
        description: "寵夢坊帳號、隱私與產品功能支援。"
      },
      privacy: {
        title: "隱私政策 | 寵夢坊",
        description: "寵夢坊隱私政策。"
      }
    },
    marketing: {
      eyebrow: "私人 AI 夢境日誌",
      hero:
        "寵夢坊幫助你在夢境消散前記錄片段，整理醒來後留下的情緒，並取得結構化的 AI 輔助解讀。你可以用自己的語言寫下夢境、選擇主要感受，逐步建立私人夢境檔案，回看反覆出現的意象、主題與情緒脈絡。",
      featureHeading: "用更安靜的方式，回看夜裡留下的訊息。",
      featureLead:
        "寵夢坊適合醒來後快速記錄，也適合稍後細讀與整理；它提供足夠結構，讓你看見主題，而不讓反思變得吵雜。",
      features: [
        {
          title: "記錄",
          kicker: "在細節消散前留下它們。",
          body: "用自己的語言保存夢境，並同步記下醒來後最鮮明的感受。"
        },
        {
          title: "解讀",
          kicker: "把片段整理成可閱讀的線索。",
          body: "AI 輔助解讀會協助整理象徵、語氣與可能主題。"
        },
        {
          title: "回看",
          kicker: "看見跨越時間的模式。",
          body: "建立屬於你的意象、情緒與反覆母題檔案。"
        }
      ],
      preview: {
        label: "清晨記錄",
        title: "海邊一間安靜的屋子",
        emotion: "感受：平靜、好奇",
        symbols: ["水", "燈", "關上的門"],
        reflection: "這個夢圍繞著庇護、記憶，以及一個似乎準備打開的門檻。"
      }
    },
    support: {
      title: "我們可以怎樣幫你？",
      lead: "如果你對寵夢坊的帳號、隱私或產品功能有疑問，可以從這裡開始。",
      faqHeading: "常見問題",
      contactHeading: "聯絡",
      faqs: [
        {
          question: "無法登入。",
          answer: "請確認電子郵件輸入正確、已完成驗證信，並在網路穩定時再試一次。"
        },
        {
          question: "找不到我的夢境。",
          answer: "夢境會與你的帳號和隱私設定關聯。請確認使用原本的登入方式與電子郵件。"
        },
        {
          question: "AI 解讀如何運作？",
          answer:
            "寵夢坊會把你提供的夢境文字整理成結構化反思。解讀僅供個人回看，不是醫療、心理、法律或財務建議。"
        },
        {
          question: "可以刪除資料嗎？",
          answer: "可以。請使用帳號綁定的電子郵件聯絡支援，提出帳號或資料刪除請求。"
        }
      ],
      contact:
        "請寄信到 support@ginmel.ai，並附上裝置型號、app 版本、登入方式和問題簡述。"
    },
    privacy: {
      title: "隱私政策",
      lead: "生效日期：2026 年 6 月 28 日。寵夢坊是為夢境記錄與個人反思而設計的私密空間。",
      sections: [
        {
          title: "我們收集的資訊",
          body:
            "我們可能收集帳號資訊，例如電子郵件或登入服務提供者資料；你選擇保存的夢境日誌、情緒標記、app 語言、隱私設定，以及維持服務運作與安全所需的技術資訊。"
        },
        {
          title: "資訊用途",
          body:
            "我們使用資訊來提供核心功能、維護帳號、在啟用時同步內容、產生 AI 輔助夢境解讀、排查問題、改善可靠性，並保護服務免受濫用。"
        },
        {
          title: "AI 處理",
          body:
            "當你要求解讀時，你提交的夢境內容可能會由 AI 系統處理，以產生結構化反思。這些內容僅供個人參考，不應視為專業建議。"
        },
        {
          title: "分享",
          body:
            "我們不出售你的個人資訊。我們可能與協助營運 app 的服務提供者分享必要資訊，或在遵守法律義務、執行條款、保護使用者與服務時分享資訊。"
        },
        {
          title: "保留與刪除",
          body:
            "我們會在帳號有效期間或提供服務所需期間保留資訊。你可以聯絡支援，要求刪除帳號或相關資料。"
        },
        {
          title: "安全",
          body:
            "我們採取合理的技術與組織措施保護資訊。任何線上服務都無法保證絕對安全，請使用強密碼並妥善保管登入資料。"
        },
        {
          title: "兒童",
          body: "寵夢坊並非面向 13 歲以下兒童。如果你認為兒童提供了個人資訊，請聯絡我們以便採取適當措施。"
        },
        {
          title: "聯絡",
          body: "如有隱私問題或資料請求，請寄信至 support@ginmel.ai。"
        }
      ]
    }
  },
  "zh-Hans": {
    locale: "zh-Hans",
    pathPrefix: "/zh-Hans",
    htmlLang: "zh-Hans",
    productName: "宠梦坊",
    subtitle: "私人 AI 梦境日记",
    promoText: "记录、解读并回看你的梦境，建立私人 AI 梦境日记。",
    description:
      "宠梦坊帮助你在梦境消散前记录片段，整理醒来后留下的情绪，并获得结构化的 AI 辅助解读。你可以用自己的语言写下梦境、选择主要感受，逐步建立私人梦境档案，回看反复出现的意象、主题与情绪脉络。",
    nav: {
      support: "支持",
      privacy: "隐私",
      home: "首页"
    },
    cta: {
      support: "获取支持",
      privacy: "阅读隐私政策"
    },
    meta: {
      home: {
        title: "宠梦坊 | 私人 AI 梦境日记",
        description: "记录、解读并回看你的梦境，建立私人 AI 梦境日记。"
      },
      support: {
        title: "支持 | 宠梦坊",
        description: "宠梦坊账号、隐私与产品功能支持。"
      },
      privacy: {
        title: "隐私政策 | 宠梦坊",
        description: "宠梦坊隐私政策。"
      }
    },
    marketing: {
      eyebrow: "私人 AI 梦境日记",
      hero:
        "宠梦坊帮助你在梦境消散前记录片段，整理醒来后留下的情绪，并获得结构化的 AI 辅助解读。你可以用自己的语言写下梦境、选择主要感受，逐步建立私人梦境档案，回看反复出现的意象、主题与情绪脉络。",
      featureHeading: "用更安静的方式，回看夜里留下的信息。",
      featureLead:
        "宠梦坊适合醒来后快速记录，也适合稍后细读与整理；它提供足够结构，让你看见主题，而不让反思变得嘈杂。",
      features: [
        {
          title: "记录",
          kicker: "在细节消散前留下它们。",
          body: "用自己的语言保存梦境，并同步记下醒来后最鲜明的感受。"
        },
        {
          title: "解读",
          kicker: "把片段整理成可阅读的线索。",
          body: "AI 辅助解读会协助整理象征、语气与可能主题。"
        },
        {
          title: "回看",
          kicker: "看见跨越时间的模式。",
          body: "建立属于你的意象、情绪与反复母题档案。"
        }
      ],
      preview: {
        label: "清晨记录",
        title: "海边一间安静的屋子",
        emotion: "感受：平静、好奇",
        symbols: ["水", "灯", "关上的门"],
        reflection: "这个梦围绕着庇护、记忆，以及一个似乎准备打开的门槛。"
      }
    },
    support: {
      title: "我们可以怎样帮你？",
      lead: "如果你对宠梦坊的账号、隐私或产品功能有疑问，可以从这里开始。",
      faqHeading: "常见问题",
      contactHeading: "联系",
      faqs: [
        {
          question: "无法登录。",
          answer: "请确认电子邮件输入正确、已完成验证邮件，并在网络稳定时再试一次。"
        },
        {
          question: "找不到我的梦境。",
          answer: "梦境会与你的账号和隐私设置关联。请确认使用原本的登录方式与电子邮件。"
        },
        {
          question: "AI 解读如何运作？",
          answer:
            "宠梦坊会把你提供的梦境文字整理成结构化反思。解读仅供个人回看，不是医疗、心理、法律或财务建议。"
        },
        {
          question: "可以删除数据吗？",
          answer: "可以。请使用账号绑定的电子邮件联系支持，提出账号或数据删除请求。"
        }
      ],
      contact:
        "请发邮件到 support@ginmel.ai，并附上设备型号、app 版本、登录方式和问题简述。"
    },
    privacy: {
      title: "隐私政策",
      lead: "生效日期：2026 年 6 月 28 日。宠梦坊是为梦境记录与个人反思而设计的私密空间。",
      sections: [
        {
          title: "我们收集的信息",
          body:
            "我们可能收集账号信息，例如电子邮件或登录服务提供者资料；你选择保存的梦境日记、情绪标记、app 语言、隐私设置，以及维持服务运行与安全所需的技术信息。"
        },
        {
          title: "信息用途",
          body:
            "我们使用信息来提供核心功能、维护账号、在启用时同步内容、生成 AI 辅助梦境解读、排查问题、改善可靠性，并保护服务免受滥用。"
        },
        {
          title: "AI 处理",
          body:
            "当你要求解读时，你提交的梦境内容可能会由 AI 系统处理，以生成结构化反思。这些内容仅供个人参考，不应视为专业建议。"
        },
        {
          title: "共享",
          body:
            "我们不出售你的个人信息。我们可能与协助运营 app 的服务提供者共享必要信息，或在遵守法律义务、执行条款、保护用户与服务时共享信息。"
        },
        {
          title: "保留与删除",
          body:
            "我们会在账号有效期间或提供服务所需期间保留信息。你可以联系支持，要求删除账号或相关数据。"
        },
        {
          title: "安全",
          body:
            "我们采取合理的技术与组织措施保护信息。任何在线服务都无法保证绝对安全，请使用强密码并妥善保管登录资料。"
        },
        {
          title: "儿童",
          body: "宠梦坊并非面向 13 岁以下儿童。如果你认为儿童提供了个人信息，请联系我们以便采取适当措施。"
        },
        {
          title: "联系",
          body: "如有隐私问题或数据请求，请发送邮件至 support@ginmel.ai。"
        }
      ]
    }
  }
};

export const locales = Object.keys(content) as Locale[];

export function localPath(locale: Locale, page: PageKind = "home") {
  const prefix = content[locale].pathPrefix;
  if (page === "home") return prefix || "/";
  return `${prefix}/${page}`;
}

export function canonicalPath(locale: Locale, page: PageKind = "home") {
  return `${baseUrl}${localPath(locale, page)}`;
}
