const header = document.querySelector("[data-header]");
const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
const languageToggle = document.querySelector("[data-language-toggle]");
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const i18n = {
  en: {
    "nav.about": "About",
    "nav.research": "Research",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.contact": "Contact",
    "hero.eyebrow": "Data Science Student | University of Arizona",
    "hero.copy": "I build statistical and machine learning workflows that turn messy datasets into interpretable models, reproducible analysis, and practical decisions.",
    "hero.projectsButton": "View Projects",
    "metric.dataScience.title": "Data Science",
    "metric.dataScience.copy": "Statistics, modeling, and applied analytics",
    "metric.statLearning.title": "Statistical Learning",
    "metric.statLearning.copy": "Inference, regularization, and model comparison",
    "metric.machineLearning.title": "Machine Learning",
    "metric.machineLearning.copy": "Classification, prediction, and evaluation",
    "metric.timeSeries.title": "Time Series",
    "metric.timeSeries.copy": "Market, climate, and temporal data analysis",
    "about.eyebrow": "Profile",
    "about.heading": "Data-driven, research-minded, product-curious.",
    "about.copy1": "I am a Statistics and Data Science student at the University of Arizona with interests in predictive modeling, climate analytics, financial data, and machine learning methods that remain interpretable under real-world constraints. My work sits at the intersection of rigorous statistical thinking, reproducible workflows, and applied modeling.",
    "about.copy2": "My current projects include financial news sentiment modeling for the S&P 500, bank marketing classification, and high-dimensional climate prediction with Sparse Group Lasso. I enjoy designing careful preprocessing pipelines, testing modeling assumptions, and translating technical results into clear analytical stories.",
    "focus.machineLearning": "Machine learning",
    "focus.timeSeries": "Time series",
    "focus.bayesian": "Bayesian statistics",
    "focus.nonparametric": "Nonparametric statistics",
    "focus.financial": "Financial analytics",
    "focus.climate": "Climate modeling",
    "research.eyebrow": "Research Interests",
    "research.heading": "Two AI transparency questions I want to study more deeply.",
    "research.xai.title": "Explainable AI",
    "research.xai.copy": "I want to study how black-box models can give reliable, human-readable reasons for their predictions. Work such as LIME, SHAP, and Integrated Gradients motivates questions about local explanations, feature attribution, trust, and when explanation methods are faithful enough for real decisions.",
    "research.mech.title": "Mechanistic Interpretability",
    "research.mech.copy": "I am interested in opening neural networks at the circuit level: how transformers form induction heads, represent features in superposition, and how sparse autoencoders can recover more monosemantic features. This direction connects model behavior to internal mechanisms rather than only input-output explanations.",
    "toolkit.eyebrow": "Coursework & Toolkit",
    "toolkit.heading": "Advanced statistical thinking with practical coding skills.",
    "toolkit.coursework.title": "Advanced Coursework",
    "toolkit.coursework.copy": "Machine Learning, Time Series Analysis, Bayesian Statistics, Nonparametric Statistics, Regression Analysis, Statistical Inference, and Data Mining.",
    "toolkit.programming.title": "Programming",
    "toolkit.programming.copy": "Python, R, SQL, Pandas, NumPy, scikit-learn, xgboost, Jupyter, R Markdown, Git, and reproducible analytical reporting.",
    "toolkit.applied.title": "Applied Data Science",
    "toolkit.applied.copy": "Data cleaning, leakage control, cross-validation, threshold tuning, high-dimensional modeling, visualization, and clear research communication.",
    "course.machineLearning": "Machine Learning",
    "course.timeSeries": "Time Series Analysis",
    "course.bayesian": "Bayesian Statistics",
    "course.nonparametric": "Nonparametric Statistics",
    "course.regression": "Regression Analysis",
    "course.inference": "Statistical Inference",
    "course.dataMining": "Data Mining",
    "course.computational": "Computational Statistics",
    "projects.eyebrow": "Selected Work",
    "projects.heading": "Three projects that show my applied modeling range.",
    "projects.more": "More on GitHub",
    "project.viewRepo": "View Repository",
    "project.sp500.kicker": "Financial NLP",
    "project.sp500.title": "Does Financial News Sentiment Move the S&P 500?",
    "project.sp500.copy": "DATA 498D capstone project testing whether financial news headline sentiment helps predict next-day S&P 500 movement under different market regimes.",
    "project.sp500.bullet1": "Compared dictionary sentiment, VADER, FinBERT, and topic features.",
    "project.sp500.bullet2": "Modeled direction with Logistic Regression and XGBoost.",
    "project.sp500.bullet3": "Evaluated out-of-sample predictions with backtesting and regime analysis.",
    "project.sp500.tag1": "Financial NLP",
    "project.sp500.tag2": "Time Series",
    "project.bank.kicker": "Classification",
    "project.bank.title": "Bank Marketing Term Deposit Prediction",
    "project.bank.copy": "Built a realistic pre-call prediction workflow for the UCI Bank Marketing dataset, focused on whether a client will subscribe to a term deposit.",
    "project.bank.bullet1": "Removed call duration to avoid target leakage.",
    "project.bank.bullet2": "Compared Logistic Regression, LASSO, Naive Bayes, Random Forest, XGBoost, and PCA-based models.",
    "project.bank.bullet3": "Used cross-validated threshold tuning for imbalanced classification.",
    "project.bank.tag1": "Classification",
    "project.bank.tag3": "Model Evaluation",
    "project.climate.kicker": "Climate Analytics",
    "project.climate.title": "Climate Prediction via Sparse Group Lasso",
    "project.climate.copy": "Used Sparse Group Lasso for ultra-high-dimensional climate prediction, selecting important Pacific grid cells for Shanghai monthly temperature modeling.",
    "project.climate.bullet1": "Processed 935 monthly samples with 1,295 climate predictors.",
    "project.climate.bullet2": "Grouped five climate variables within each spatial grid cell.",
    "project.climate.bullet3": "Compared SGL with Ridge, XGBoost, and LightGBM for accuracy and interpretability.",
    "project.climate.tag2": "Climate Data",
    "experience.eyebrow": "Background",
    "experience.heading": "Education and experience shaped by applied research.",
    "experience.education.label": "Education",
    "experience.education.title": "University of Arizona & Capital University of Economics and Business",
    "experience.education.degree": "Statistics / Data Science",
    "experience.education.copy": "Coursework and project work focused on machine learning, time series, Bayesian statistics, nonparametric statistics, high-dimensional modeling, and analytical communication.",
    "experience.iflytek.label": "Research Experience",
    "experience.iflytek.title": "Assistant Research Algorithm Engineer | iFLYTEK",
    "experience.iflytek.copy": "Worked on data acquisition and AI application prototypes, including a Traditional Chinese Medicine Q&A dataset and an LLM-powered presentation generation tool.",
    "experience.pkuse.label": "Algorithm Engineering",
    "experience.pkuse.title": "Algorithm Engineer | Peking University Software Engineering Co., Ltd.",
    "experience.pkuse.copy": "Focused on collecting and structuring multi-source vulnerability data, then cleaning, integrating, and improving the quality of large-scale vulnerability datasets.",
    "location.beijing": "Beijing, China",
    "contact.eyebrow": "Contact",
    "contact.heading": "Open to internships, research collaborations, and applied ML projects.",
    "contact.location.label": "Location",
    "contact.focus.label": "Focus",
    "contact.focus.copy": "Machine Learning | Statistics | Time Series",
    "footer.portfolio": "Data Science Portfolio",
  },
  zh: {
    "nav.about": "关于",
    "nav.research": "研究",
    "nav.projects": "项目",
    "nav.experience": "经历",
    "nav.contact": "联系",
    "hero.eyebrow": "数据科学学生 | 亚利桑那大学",
    "hero.copy": "我构建统计与机器学习工作流，将复杂杂乱的数据转化为可解释模型、可复现分析和可执行的决策依据。",
    "hero.projectsButton": "查看项目",
    "metric.dataScience.title": "数据科学",
    "metric.dataScience.copy": "统计建模与应用分析",
    "metric.statLearning.title": "统计学习",
    "metric.statLearning.copy": "推断、正则化与模型比较",
    "metric.machineLearning.title": "机器学习",
    "metric.machineLearning.copy": "分类、预测与模型评估",
    "metric.timeSeries.title": "时间序列",
    "metric.timeSeries.copy": "市场、气候与时序数据分析",
    "about.eyebrow": "个人简介",
    "about.heading": "以数据驱动，关注研究，也重视实际产品问题。",
    "about.copy1": "我是亚利桑那大学统计与数据科学方向的学生，关注预测建模、气候分析、金融数据，以及在真实约束下仍保持可解释性的机器学习方法。我的工作结合严谨的统计思维、可复现流程和应用建模。",
    "about.copy2": "我目前的项目包括 S&P 500 金融新闻情绪建模、银行营销分类，以及使用 Sparse Group Lasso 进行高维气候预测。我喜欢设计细致的数据预处理流程、检验建模假设，并把技术结果转化为清晰的分析叙事。",
    "focus.machineLearning": "机器学习",
    "focus.timeSeries": "时间序列",
    "focus.bayesian": "贝叶斯统计",
    "focus.nonparametric": "非参数统计",
    "focus.financial": "金融分析",
    "focus.climate": "气候建模",
    "research.eyebrow": "研究兴趣",
    "research.heading": "我想深入研究的两个 AI 透明性问题。",
    "research.xai.title": "可解释人工智能",
    "research.xai.copy": "我希望研究黑箱模型如何为预测提供可靠、可被人理解的理由。LIME、SHAP 和 Integrated Gradients 等工作启发我关注局部解释、特征归因、模型信任，以及解释方法在真实决策中何时足够忠实。",
    "research.mech.title": "机制可解释性",
    "research.mech.copy": "我对从电路层面打开神经网络很感兴趣：例如 transformer 如何形成 induction heads，如何在 superposition 中表征特征，以及 sparse autoencoders 如何恢复更单语义的特征。这一方向试图把模型行为和内部机制连接起来，而不只是解释输入与输出。",
    "toolkit.eyebrow": "课程与工具",
    "toolkit.heading": "以高级统计思维结合实用编程能力。",
    "toolkit.coursework.title": "高级课程",
    "toolkit.coursework.copy": "机器学习、时间序列分析、贝叶斯统计、非参数统计、回归分析、统计推断与数据挖掘。",
    "toolkit.programming.title": "编程工具",
    "toolkit.programming.copy": "Python、R、SQL、Pandas、NumPy、scikit-learn、xgboost、Jupyter、R Markdown、Git，以及可复现的数据分析报告。",
    "toolkit.applied.title": "应用数据科学",
    "toolkit.applied.copy": "数据清洗、泄漏控制、交叉验证、阈值调优、高维建模、可视化和清晰的研究沟通。",
    "course.machineLearning": "机器学习",
    "course.timeSeries": "时间序列分析",
    "course.bayesian": "贝叶斯统计",
    "course.nonparametric": "非参数统计",
    "course.regression": "回归分析",
    "course.inference": "统计推断",
    "course.dataMining": "数据挖掘",
    "course.computational": "计算统计",
    "projects.eyebrow": "代表项目",
    "projects.heading": "三个项目展示我的应用建模能力。",
    "projects.more": "查看更多 GitHub 项目",
    "project.viewRepo": "查看仓库",
    "project.sp500.kicker": "金融 NLP",
    "project.sp500.title": "金融新闻情绪会影响 S&P 500 吗？",
    "project.sp500.copy": "DATA 498D capstone 项目，检验金融新闻标题情绪是否能在不同市场状态下帮助预测次日 S&P 500 走势。",
    "project.sp500.bullet1": "比较词典情绪、VADER、FinBERT 与主题特征。",
    "project.sp500.bullet2": "使用 Logistic Regression 和 XGBoost 建模涨跌方向。",
    "project.sp500.bullet3": "通过回测和市场状态分析评估样本外预测表现。",
    "project.sp500.tag1": "金融 NLP",
    "project.sp500.tag2": "时间序列",
    "project.bank.kicker": "分类建模",
    "project.bank.title": "银行营销定期存款预测",
    "project.bank.copy": "基于 UCI Bank Marketing 数据集构建贴近真实呼叫前场景的预测流程，判断客户是否会认购定期存款。",
    "project.bank.bullet1": "移除通话时长以避免目标泄漏。",
    "project.bank.bullet2": "比较 Logistic Regression、LASSO、Naive Bayes、Random Forest、XGBoost 与 PCA 模型。",
    "project.bank.bullet3": "使用交叉验证阈值调优处理类别不平衡问题。",
    "project.bank.tag1": "分类",
    "project.bank.tag3": "模型评估",
    "project.climate.kicker": "气候分析",
    "project.climate.title": "基于 Sparse Group Lasso 的气候预测",
    "project.climate.copy": "使用 Sparse Group Lasso 处理超高维气候预测问题，为上海月度气温建模筛选关键太平洋网格特征。",
    "project.climate.bullet1": "处理 935 个月度样本和 1,295 个气候预测变量。",
    "project.climate.bullet2": "在每个空间网格内对五类气候变量分组建模。",
    "project.climate.bullet3": "将 SGL 与 Ridge、XGBoost、LightGBM 比较，兼顾准确性与可解释性。",
    "project.climate.tag2": "气候数据",
    "experience.eyebrow": "背景",
    "experience.heading": "由应用研究塑造的教育与实践经历。",
    "experience.education.label": "教育经历",
    "experience.education.title": "亚利桑那大学 & 首都经济贸易大学",
    "experience.education.degree": "统计学 / 数据科学",
    "experience.education.copy": "课程和项目聚焦机器学习、时间序列、贝叶斯统计、非参数统计、高维建模和分析表达。",
    "experience.iflytek.label": "研究经历",
    "experience.iflytek.title": "助理研究算法工程师 | iFLYTEK",
    "experience.iflytek.copy": "参与数据采集与 AI 应用原型开发，包括中医问答数据集和基于 LLM 的演示文稿生成工具。",
    "experience.pkuse.label": "算法工程",
    "experience.pkuse.title": "算法工程师 | 北京大学软件工程股份有限公司",
    "experience.pkuse.copy": "主要进行多源漏洞数据的收集与结构化处理，并参与大规模漏洞数据的清洗、融合与质量提升。",
    "location.beijing": "北京，中国",
    "contact.eyebrow": "联系",
    "contact.heading": "欢迎交流实习机会、研究合作和应用机器学习项目。",
    "contact.location.label": "地点",
    "contact.focus.label": "方向",
    "contact.focus.copy": "机器学习 | 统计学 | 时间序列",
    "footer.portfolio": "数据科学作品集",
  },
};

const languageMeta = {
  en: {
    buttonLabel: "中文",
    ariaLabel: "Switch to Chinese",
    htmlLang: "en",
  },
  zh: {
    buttonLabel: "EN",
    ariaLabel: "Switch to English",
    htmlLang: "zh-CN",
  },
};

let currentLanguage = "en";

const setLanguage = (language) => {
  const dictionary = i18n[language] ?? i18n.en;
  const meta = languageMeta[language] ?? languageMeta.en;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });

  document.documentElement.lang = meta.htmlLang;
  currentLanguage = language;

  if (languageToggle) {
    languageToggle.textContent = meta.buttonLabel;
    languageToggle.setAttribute("aria-label", meta.ariaLabel);
    languageToggle.setAttribute("aria-pressed", String(language === "zh"));
  }
};

const updateHeader = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 16);
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-42% 0px -52% 0px" }
);

sections.forEach((section) => observer.observe(section));

languageToggle?.addEventListener("click", () => {
  const scrollPosition = window.scrollY;
  setLanguage(currentLanguage === "en" ? "zh" : "en");
  window.scrollTo({ top: scrollPosition, behavior: "instant" });
});

setLanguage("en");
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
