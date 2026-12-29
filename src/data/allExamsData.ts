export interface BilingualItem {
  number: string;
  en: string;
  hi: string;
}

export interface ExamPaperSection {
  id: string;
  titleEn: string;
  titleHi: string;
  badge: string;
  descriptionEn?: string;
  descriptionHi?: string;
  topics: BilingualItem[];
}

export interface ExamTableRow {
  paper: string;
  subjectEn: string;
  subjectHi: string;
  marks: string;
  note?: string;
  isTotal?: boolean;
}

export interface GenericExamPageData {
  path: string;
  mainGroup: 'UPSC' | 'State PSC' | 'SSC & More';
  subGroup: string;
  stageLabel: string;
  titleEn: string;
  titleHi: string;
  seoTitle: string;
  seoDescription: string;
  metaSummary: string;
  highlights: { en: string; hi: string }[];
  patternTable?: {
    titleEn: string;
    titleHi: string;
    rows: ExamTableRow[];
  };
  sections: ExamPaperSection[];
  siblingLink?: {
    label: string;
    path: string;
  };
}

export const ALL_EXAM_PAGES: Record<string, GenericExamPageData> = {
  // ───────────────── UPSC EPFO ─────────────────
  '/upsc/epfo/eo-ao': {
    path: '/upsc/epfo/eo-ao',
    mainGroup: 'UPSC',
    subGroup: 'EPFO',
    stageLabel: 'EO / AO',
    titleEn: 'UPSC EPFO EO / AO Syllabus',
    titleHi: 'यूपीएससी ईपीएफओ — प्रवर्तन अधिकारी / लेखा अधिकारी पाठ्यक्रम',
    seoTitle: 'UPSC EPFO EO/AO Syllabus & Exam Pattern | UPSC ZONE AI',
    seoDescription:
      'Complete UPSC EPFO Enforcement Officer / Accounts Officer (EO/AO) syllabus in Hindi and English with 300-mark Recruitment Test pattern and interview weightage.',
    metaSummary: '120 MCQs · 300 Marks · 2 Hours · 1/3 Negative Marking',
    highlights: [
      {
        en: 'Two-stage selection: Recruitment Test (RT, 300 marks, 75% weightage) followed by Interview (100 marks, 25% weightage).',
        hi: 'दो चरणों में चयन: भर्ती परीक्षा (300 अंक, 75% वेटेज) तथा साक्षात्कार (100 अंक, 25% वेटेज)।',
      },
      {
        en: '120 objective questions in 2 hours (2.5 marks each) with 1/3 negative marking (~0.83 deducted per wrong answer).',
        hi: '2 घंटे में 120 वस्तुनिष्ठ प्रश्न (प्रत्येक 2.5 अंक), गलत उत्तर पर 1/3 नेगेटिव मार्किंग।',
      },
    ],
    sections: [
      {
        id: 'epfo-eo-core',
        titleEn: 'Recruitment Test Syllabus (Common Core)',
        titleHi: 'भर्ती परीक्षा पाठ्यक्रम',
        badge: '300 Marks · Bilingual (except English)',
        topics: [
          {
            number: '1',
            en: 'General English — grammar, vocabulary, comprehension, synonyms/antonyms, and sentence usage.',
            hi: 'सामान्य अंग्रेज़ी — व्याकरण, शब्दावली, बोधगम्यता एवं वाक्य प्रयोग।',
          },
          {
            number: '2',
            en: 'Indian Freedom Struggle — modern history, national movements, leaders, and major milestones.',
            hi: 'भारतीय स्वतंत्रता संग्राम — आधुनिक इतिहास, राष्ट्रीय आंदोलन व प्रमुख व्यक्तित्व।',
          },
          {
            number: '3',
            en: 'Current Events and Developmental Issues — national/international news and government policies.',
            hi: 'सामयिक घटनाएँ और विकासात्मक मुद्दे — राष्ट्रीय/अंतर्राष्ट्रीय घटनाएँ एवं सरकारी नीतियाँ।',
          },
          {
            number: '4',
            en: 'Indian Polity and Economy — Constitution, political system, planning, growth, and fiscal trends.',
            hi: 'भारतीय राजव्यवस्था और अर्थव्यवस्था — संविधान, शासन प्रणाली एवं आर्थिक विकास।',
          },
          {
            number: '5',
            en: 'General Accounting Principles — journal, ledger, trial balance, financial statements, and accounting concepts.',
            hi: 'सामान्य लेखांकन सिद्धांत — जर्नल, खाता-बही, तलपट एवं वित्तीय विवरण।',
          },
          {
            number: '6',
            en: 'Industrial Relations and Labour Laws — labour codes, trade unions, industrial disputes, and labour acts.',
            hi: 'औद्योगिक संबंध और श्रम कानून — श्रम संहिताएँ, ट्रेड यूनियन व औद्योगिक विवाद अधिनियम।',
          },
          {
            number: '7',
            en: 'General Science and Knowledge of Computer Applications — everyday science, hardware, software, and internet basics.',
            hi: 'सामान्य विज्ञान एवं कंप्यूटर अनुप्रयोगों का ज्ञान।',
          },
          {
            number: '8',
            en: 'General Mental Ability and Quantitative Aptitude — reasoning, arithmetic, and data interpretation.',
            hi: 'सामान्य मानसिक योग्यता और मात्रात्मक अभिरुचि।',
          },
          {
            number: '9',
            en: 'Social Security in India — EPFO schemes, pensions, insurance, and social welfare legislation.',
            hi: 'भारत में सामाजिक सुरक्षा — ईपीएफओ योजनाएँ, पेंशन एवं सामाजिक सुरक्षा अधिनियम।',
          },
        ],
      },
    ],
    siblingLink: { label: 'View EPFO APFC Syllabus', path: '/upsc/epfo/apfc' },
  },

  '/upsc/epfo/apfc': {
    path: '/upsc/epfo/apfc',
    mainGroup: 'UPSC',
    subGroup: 'EPFO',
    stageLabel: 'APFC',
    titleEn: 'UPSC EPFO APFC Syllabus',
    titleHi: 'यूपीएससी ईपीएफओ — सहायक भविष्य निधि आयुक्त (APFC) पाठ्यक्रम',
    seoTitle: 'UPSC EPFO APFC Syllabus & Exam Pattern | UPSC ZONE AI',
    seoDescription:
      'Complete UPSC EPFO Assistant Provident Fund Commissioner (APFC) syllabus in Hindi and English including Auditing, Insurance, Statistics, and Labour Laws.',
    metaSummary: '120 MCQs · 300 Marks · 75:25 RT & Interview Weightage',
    highlights: [
      {
        en: 'Recruitment Test carries 300 marks (120 MCQs, 2 hours, 1/3 negative marking), weighted 75% alongside 25% Interview.',
        hi: 'भर्ती परीक्षा 300 अंकों की (120 प्रश्न, 2 घंटे, 1/3 नेगेटिव मार्किंग); अंतिम मेरिट में 75% लिखित व 25% साक्षात्कार वेटेज।',
      },
      {
        en: 'Covers all EO/AO core subjects plus advanced topics in Indian Culture, Population/Globalization, Auditing, Insurance, and Statistics.',
        hi: 'EO/AO के विषयों के साथ भारतीय संस्कृति, जनसंख्या/भूमंडलीकरण, ऑडिटिंग, बीमा एवं सांख्यिकी भी शामिल हैं।',
      },
    ],
    sections: [
      {
        id: 'epfo-apfc-syllabus',
        titleEn: 'APFC Recruitment Test Topics',
        titleHi: 'एपीएफसी भर्ती परीक्षा विषय',
        badge: '300 Marks · 120 Qs',
        topics: [
          {
            number: '1',
            en: 'General English — evaluating understanding and workman-like use of words.',
            hi: 'सामान्य अंग्रेज़ी — भाषा समझ एवं सटीक शब्द प्रयोग।',
          },
          {
            number: '2',
            en: 'Indian Culture, Heritage and Freedom Movements — art, architecture, literature, and modern struggle.',
            hi: 'भारतीय संस्कृति, विरासत और स्वतंत्रता आंदोलन।',
          },
          {
            number: '3',
            en: 'Current Events, Population, Development and Globalization.',
            hi: 'सामयिक घटनाएँ, जनसंख्या, विकास एवं भूमंडलीकरण।',
          },
          {
            number: '4',
            en: 'Governance, Constitution of India, and Present Trends in Indian Economy.',
            hi: 'शासन, भारतीय संविधान और भारतीय अर्थव्यवस्था की वर्तमान प्रवृत्तियाँ।',
          },
          {
            number: '5',
            en: 'Accounting and Auditing — financial accounting principles, corporate governance, and audit fundamentals.',
            hi: 'लेखांकन और अंकेक्षण (Auditing)।',
          },
          {
            number: '6',
            en: 'Industrial Relations, Labour Laws, and Insurance basics.',
            hi: 'औद्योगिक संबंध, श्रम कानून एवं बीमा के मूल सिद्धांत।',
          },
          {
            number: '7',
            en: 'Basic Knowledge of Computer Applications & General Science.',
            hi: 'कंप्यूटर अनुप्रयोगों का मूलभूत ज्ञान एवं सामान्य विज्ञान।',
          },
          {
            number: '8',
            en: 'Elementary Mathematics, Statistics, and General Mental Ability.',
            hi: 'प्रारंभिक गणित, सांख्यिकी (Statistics) एवं सामान्य मानसिक योग्यता।',
          },
          {
            number: '9',
            en: 'Social Security in India — statutory bodies, pension frameworks, and welfare provisions.',
            hi: 'भारत में सामाजिक सुरक्षा एवं कल्याणकारी योजनाएँ।',
          },
        ],
      },
    ],
    siblingLink: { label: 'View EPFO EO / AO Syllabus', path: '/upsc/epfo/eo-ao' },
  },

  // ───────────────── UPSC CDS ─────────────────
  '/upsc/cds/written': {
    path: '/upsc/cds/written',
    mainGroup: 'UPSC',
    subGroup: 'CDS',
    stageLabel: 'Written Exam',
    titleEn: 'UPSC CDS Written Exam Syllabus',
    titleHi: 'यूपीएससी सीडीएस — लिखित परीक्षा पाठ्यक्रम',
    seoTitle: 'UPSC CDS Written Syllabus (English, GK, Maths) | UPSC ZONE AI',
    seoDescription:
      'Complete UPSC CDS written syllabus for IMA, INA, AFA (300 marks) and OTA (200 marks) covering English, General Knowledge, and Elementary Mathematics.',
    metaSummary: 'IMA/INA/AFA: 300 Marks · OTA: 200 Marks · 1/3 Negative Marking',
    highlights: [
      {
        en: 'IMA, INA, and AFA candidates appear for 3 papers (300 marks total). OTA candidates take English and GK only (200 marks total).',
        hi: 'IMA, INA एवं AFA के लिए 3 प्रश्नपत्र (कुल 300 अंक) तथा OTA के लिए केवल अंग्रेज़ी व सामान्य ज्ञान (कुल 200 अंक)।',
      },
      {
        en: 'Duration is 2 hours per paper. Negative marking of 1/3 applies to every incorrect response.',
        hi: 'प्रत्येक प्रश्नपत्र 2 घंटे का होता है तथा गलत उत्तर पर 1/3 नेगेटिव मार्किंग होती है।',
      },
    ],
    patternTable: {
      titleEn: 'CDS Written Exam Pattern',
      titleHi: 'सीडीएस लिखित परीक्षा प्रारूप',
      rows: [
        { paper: 'Paper 1', subjectEn: 'English (All Academies)', subjectHi: 'अंग्रेज़ी (सभी अकादमियाँ)', marks: '100 (120 Qs)' },
        { paper: 'Paper 2', subjectEn: 'General Knowledge (All Academies)', subjectHi: 'सामान्य ज्ञान (सभी अकादमियाँ)', marks: '100 (120 Qs)' },
        { paper: 'Paper 3', subjectEn: 'Elementary Mathematics (IMA/INA/AFA only)', subjectHi: 'प्रारंभिक गणित (केवल IMA/INA/AFA)', marks: '100 (100 Qs)' },
        { paper: 'Total', subjectEn: 'IMA, INA, AFA Written / OTA Written', subjectHi: 'लिखित कुल योग', marks: '300 / 200', isTotal: true },
      ],
    },
    sections: [
      {
        id: 'cds-eng',
        titleEn: 'Paper 1: English',
        titleHi: 'प्रश्नपत्र-1: अंग्रेज़ी',
        badge: '100 Marks · 120 Qs',
        topics: [
          {
            number: '1',
            en: 'Spotting Errors, Grammar, Usage, and Sentence Improvement.',
            hi: 'त्रुटि पहचान, व्याकरण, उपयोग एवं वाक्य सुधार।',
          },
          {
            number: '2',
            en: 'Synonyms, Antonyms, Idioms & Phrases, and Cloze Test.',
            hi: 'समानार्थी, विलोम, मुहावरे एवं क्लोज़ टेस्ट।',
          },
          {
            number: '3',
            en: 'Ordering of Words in a Sentence, Ordering of Sentences (Para Jumbles), and Reading Comprehension.',
            hi: 'वाक्य क्रमबद्धता एवं बोधगम्यता (Comprehension)।',
          },
        ],
      },
      {
        id: 'cds-gk',
        titleEn: 'Paper 2: General Knowledge',
        titleHi: 'प्रश्नपत्र-2: सामान्य ज्ञान',
        badge: '100 Marks · 120 Qs',
        topics: [
          {
            number: '1',
            en: 'Current Affairs — national, international events, defence updates, awards, and sports.',
            hi: 'समसामयिकी — राष्ट्रीय, अंतर्राष्ट्रीय, रक्षा, पुरस्कार व खेल।',
          },
          {
            number: '2',
            en: 'Indian History (Ancient, Medieval, Modern) and Freedom Struggle.',
            hi: 'भारत का इतिहास (प्राचीन, मध्यकालीन, आधुनिक) एवं स्वतंत्रता आंदोलन।',
          },
          {
            number: '3',
            en: 'Geography of India and the World — physical, social, and economic aspects.',
            hi: 'भारत एवं विश्व का भूगोल।',
          },
          {
            number: '4',
            en: 'Indian Polity, Constitution, Economy, and Everyday General Science (Physics, Chemistry, Biology).',
            hi: 'भारतीय राजव्यवस्था, संविधान, अर्थव्यवस्था एवं दैनिक विज्ञान।',
          },
        ],
      },
      {
        id: 'cds-maths',
        titleEn: 'Paper 3: Elementary Mathematics (IMA, INA & AFA)',
        titleHi: 'प्रश्नपत्र-3: प्रारंभिक गणित (IMA, INA एवं AFA)',
        badge: '100 Marks · 100 Qs',
        topics: [
          { number: '1', en: 'Arithmetic — number system, HCF/LCM, percentage, ratio, profit & loss, SI/CI, time-work-distance.', hi: 'अंकगणित — संख्या प्रणाली, प्रतिशत, अनुपात, लाभ-हानि, ब्याज, समय-दूरी।' },
          { number: '2', en: 'Algebra — basic operations, polynomials, linear & quadratic equations, set theory, logarithms.', hi: 'बीजगणित — बहुपद, रैखिक एवं द्विघात समीकरण, लघुगणक।' },
          { number: '3', en: 'Trigonometry — ratios, identities, and heights & distances.', hi: 'त्रिकोणमिति — सर्वसमिकाएँ एवं ऊँचाई-दूरी।' },
          { number: '4', en: 'Geometry & Mensuration — lines, angles, triangles, circles, areas, surface areas & volumes.', hi: 'ज्यामिति एवं क्षेत्रमिति।' },
          { number: '5', en: 'Statistics — data tabulation, bar/pie charts, histograms, mean, median, and mode.', hi: 'सांख्यिकी — आँकड़े, चार्ट, माध्य, माध्यिका व बहुलक।' },
        ],
      },
    ],
    siblingLink: { label: 'View CDS SSB Interview Pattern', path: '/upsc/cds/ssb' },
  },

  '/upsc/cds/ssb': {
    path: '/upsc/cds/ssb',
    mainGroup: 'UPSC',
    subGroup: 'CDS',
    stageLabel: 'SSB Interview',
    titleEn: 'UPSC CDS SSB Interview Process',
    titleHi: 'यूपीएससी सीडीएस — एसएसबी (SSB) साक्षात्कार प्रक्रिया',
    seoTitle: 'UPSC CDS SSB Interview 5-Day Process & Marks | UPSC ZONE AI',
    seoDescription:
      'Complete 5-day UPSC CDS SSB Interview process covering Stage 1 Screening (OIR, PP&DT) and Stage 2 Psychology, GTO Tasks, Personal Interview, and Conference.',
    metaSummary: 'IMA/INA/AFA: 300 Marks · OTA: 200 Marks · 5 Days',
    highlights: [
      {
        en: 'Final merit combines Written + SSB Interview: 600 marks for IMA/INA/AFA (300 + 300) and 400 marks for OTA (200 + 200).',
        hi: 'अंतिम मेरिट: IMA/INA/AFA के लिए 600 अंक (300+300) तथा OTA के लिए 400 अंक (200+200)।',
      },
    ],
    sections: [
      {
        id: 'cds-ssb-stages',
        titleEn: '5-Day Two-Stage SSB Selection',
        titleHi: 'पाँच दिवसीय दो-चरणीय एसएसबी चयन',
        badge: 'Stage I & Stage II',
        topics: [
          {
            number: '1',
            en: 'Stage 1 (Day 1 Screening) — Officer Intelligence Rating (OIR) tests and Picture Perception & Description Test (PP&DT).',
            hi: 'चरण-1 (स्क्रीनिंग) — ओआईआर (OIR) परीक्षण एवं पीपी एंड डीटी (PP&DT)।',
          },
          {
            number: '2',
            en: 'Psychological Tests — TAT (Thematic Apperception Test), WAT (Word Association Test), SRT (Situation Reaction Test), and Self-Description (SD).',
            hi: 'मनोवैज्ञानिक परीक्षण — TAT, WAT, SRT एवं स्व-विवरण (SD)।',
          },
          {
            number: '3',
            en: 'GTO Tasks — Group Discussion, Group Planning Exercise, Progressive/Half/Final Group Tasks, Snake Race, Individual Obstacles, and Command Task.',
            hi: 'जीटीओ (GTO) कार्य — समूह चर्चा, समूह योजना, पीजीटी, कमांड टास्क एवं व्यक्तिगत बाधाएँ।',
          },
          {
            number: '4',
            en: 'Personal Interview & Conference — One-on-one evaluation of Officer Like Qualities (OLQs), followed by collective board conference.',
            hi: 'व्यक्तिगत साक्षात्कार एवं अंतिम कॉन्फ्रेंस — अधिकारी सदृश गुणों (OLQs) का मूल्यांकन।',
          },
        ],
      },
    ],
    siblingLink: { label: 'View CDS Written Exam Syllabus', path: '/upsc/cds/written' },
  },

  // ───────────────── UPSC NDA ─────────────────
  '/upsc/nda/mathematics': {
    path: '/upsc/nda/mathematics',
    mainGroup: 'UPSC',
    subGroup: 'NDA',
    stageLabel: 'Mathematics (Paper 1)',
    titleEn: 'UPSC NDA Mathematics Syllabus',
    titleHi: 'यूपीएससी एनडीए — गणित पाठ्यक्रम (प्रश्नपत्र-1)',
    seoTitle: 'UPSC NDA Mathematics Syllabus & Pattern (300 Marks) | UPSC ZONE AI',
    seoDescription:
      'Complete UPSC NDA Paper 1 Mathematics syllabus (Class 11–12 level): 120 MCQs, 300 marks, 2.5 hours, and negative marking details.',
    metaSummary: '120 MCQs · 300 Marks · 2.5 Hours · +2.5 / −0.83',
    highlights: [
      {
        en: 'Class 11–12 level objective test carrying 300 marks (120 questions × 2.5 marks). Negative marking: −0.83 (1/3) per wrong answer.',
        hi: 'कक्षा 11–12 स्तर के 120 वस्तुनिष्ठ प्रश्न (प्रत्येक 2.5 अंक), कुल 300 अंक। गलत उत्तर पर −0.83 नेगेटिव मार्किंग।',
      },
      {
        en: 'Combined NDA Selection: Mathematics (300) + GAT (600) = 900 Written + 900 SSB Interview = 1800 Total Marks.',
        hi: 'कुल चयन प्रक्रिया: गणित (300) + GAT (600) = 900 लिखित + 900 एसएसबी = कुल 1800 अंक।',
      },
    ],
    sections: [
      {
        id: 'nda-maths',
        titleEn: 'Paper 1: Mathematics Units',
        titleHi: 'प्रश्नपत्र-1: गणित विषय',
        badge: '300 Marks · 120 Qs',
        topics: [
          { number: '1', en: 'Algebra — sets, Venn diagrams, complex numbers, quadratic equations, AP/GP/HP, permutations & combinations, binomial theorem, logarithms.', hi: 'बीजगणित — समुच्चय, सम्मिश्र संख्याएँ, द्विघात समीकरण, श्रेणी, क्रमचय-संचय एवं लघुगणक।' },
          { number: '2', en: 'Matrices and Determinants — operations, inverse, and solving linear equations.', hi: 'आव्यूह (Matrices) और सारणिक (Determinants)।' },
          { number: '3', en: 'Trigonometry — ratios, identities, inverse functions, properties of triangles, heights & distances.', hi: 'त्रिकोणमिति — सर्वसमिकाएँ, प्रतिलोम फलन एवं ऊँचाई-दूरी।' },
          { number: '4', en: 'Analytical Geometry (2D & 3D) — straight lines, circles, conic sections, direction cosines, planes & lines in space.', hi: 'विश्लेषणात्मक ज्यामिति (2D एवं 3D)।' },
          { number: '5', en: 'Differential Calculus — functions, limits, continuity, differentiability, maxima/minima, tangents & normals.', hi: 'अवकल गणित — सीमा, सांतत्य, अवकलज एवं अनुप्रयोग।' },
          { number: '6', en: 'Integral Calculus & Differential Equations — substitution, parts, definite integrals, area, first-order equations.', hi: 'समाकल गणित एवं अवकल समीकरण।' },
          { number: '7', en: 'Vector Algebra — magnitude, dot & cross products, geometric applications.', hi: 'सदिश बीजगणित (Vector Algebra)।' },
          { number: '8', en: 'Statistics and Probability — distributions, mean, median, mode, variance, standard deviation, and probability axioms.', hi: 'सांख्यिकी एवं प्रायिकता (Probability)।' },
        ],
      },
    ],
    siblingLink: { label: 'View NDA GAT Syllabus', path: '/upsc/nda/gat' },
  },

  '/upsc/nda/gat': {
    path: '/upsc/nda/gat',
    mainGroup: 'UPSC',
    subGroup: 'NDA',
    stageLabel: 'GAT (Paper 2)',
    titleEn: 'UPSC NDA General Ability Test (GAT) Syllabus',
    titleHi: 'यूपीएससी एनडीए — सामान्य योग्यता परीक्षा (GAT) पाठ्यक्रम',
    seoTitle: 'UPSC NDA GAT Syllabus (600 Marks) – English & GK | UPSC ZONE AI',
    seoDescription:
      'Complete UPSC NDA Paper 2 General Ability Test (GAT) syllabus: English (200 marks) and General Knowledge (400 marks) plus SSB Interview overview.',
    metaSummary: '150 MCQs · 600 Marks · 2.5 Hours · +4 / −1.33',
    highlights: [
      {
        en: 'Divided into Part A English (200 marks) and Part B General Knowledge (400 marks). Negative marking: −1.33 (1/3) per wrong answer.',
        hi: 'दो भाग: भाग-A अंग्रेज़ी (200 अंक) तथा भाग-B सामान्य ज्ञान (400 अंक)। गलत उत्तर पर −1.33 नेगेटिव मार्किंग।',
      },
    ],
    patternTable: {
      titleEn: 'GAT Subject-Wise Marks Breakdown',
      titleHi: 'GAT विषयवार अंक वितरण',
      rows: [
        { paper: 'Part A', subjectEn: 'English', subjectHi: 'अंग्रेज़ी', marks: '200' },
        { paper: 'Part B', subjectEn: 'Physics (~100), Chemistry (~60), General Science (~40)', subjectHi: 'भौतिकी, रसायन एवं सामान्य विज्ञान', marks: '200' },
        { paper: 'Part B', subjectEn: 'History & Freedom Movement (~80), Geography (~80), Current Events (~40)', subjectHi: 'इतिहास, भूगोल एवं समसामयिकी', marks: '200' },
        { paper: 'Total', subjectEn: 'Written GAT Total (+ 300 Maths + 900 SSB = 1800)', subjectHi: 'GAT कुल योग', marks: '600', isTotal: true },
      ],
    },
    sections: [
      {
        id: 'nda-gat-sections',
        titleEn: 'Paper 2: GAT Core Topics',
        titleHi: 'प्रश्नपत्र-2: GAT मुख्य विषय',
        badge: '600 Marks · 150 Qs',
        topics: [
          { number: '1', en: 'English (200 marks) — grammar, usage, vocabulary, comprehension, spotting errors, and sentence cohesion.', hi: 'अंग्रेज़ी — व्याकरण, शब्दावली, बोधगम्यता एवं त्रुटि सुधार।' },
          { number: '2', en: 'Physics (~100 marks) — mechanics, motion, heat, thermodynamics, optics, electricity, and magnetism.', hi: 'भौतिक विज्ञान — यांत्रिकी, ऊष्मा, प्रकाशिकी, विद्युत एवं चुंबकत्व।' },
          { number: '3', en: 'Chemistry (~60 marks) — physical/chemical changes, elements, compounds, acids/bases/salts, carbon & basic metallurgy.', hi: 'रसायन विज्ञान — तत्व, यौगिक, अम्ल-क्षार-लवण एवं रासायनिक परिवर्तन।' },
          { number: '4', en: 'General Science (~40 marks) — living vs non-living, cell basics, human body, food, nutrition, and diseases.', hi: 'सामान्य विज्ञान — जीव विज्ञान, मानव शरीर एवं पोषण।' },
          { number: '5', en: 'History & Freedom Movement (~80 marks) — Indian civilization, medieval & modern history, national movement, and world revolutions.', hi: 'इतिहास एवं स्वतंत्रता आंदोलन।' },
          { number: '6', en: 'Geography (~80 marks) — earth, atmosphere, ocean currents, Indian physical & economic geography.', hi: 'भूगोल — पृथ्वी, जलवायु, भारत का भौतिक व आर्थिक भूगोल।' },
          { number: '7', en: 'Current Events (~40 marks) — national/international developments, defence, science, sports, and prominent personalities.', hi: 'समसामयिक घटनाएँ।' },
        ],
      },
    ],
    siblingLink: { label: 'View NDA Mathematics Syllabus', path: '/upsc/nda/mathematics' },
  },

  // ───────────────── UPPSC (UPPCS) ─────────────────
  '/state-psc/uppsc/prelims': {
    path: '/state-psc/uppsc/prelims',
    mainGroup: 'State PSC',
    subGroup: 'UPPSC',
    stageLabel: 'Prelims',
    titleEn: 'UPPSC (UPPCS) Prelims Syllabus',
    titleHi: 'यूपीपीएससी (UPPCS) प्रारंभिक परीक्षा पाठ्यक्रम',
    seoTitle: 'UPPSC PCS Prelims Syllabus (GS & CSAT) – Hindi & English | UPSC ZONE AI',
    seoDescription:
      'Complete UPPSC UPPCS Prelims syllabus for Paper 1 General Studies (150 Qs, 200 marks) and Paper 2 CSAT (100 Qs, 200 marks, 33% qualifying) with UP Special focus.',
    metaSummary: 'GS: 150 Qs (200 Marks) · CSAT: 100 Qs (200 Marks, 33%)',
    highlights: [
      {
        en: 'Both papers are 200 marks (2 hours each) with 1/3 negative marking. Merit for Mains shortlisting is decided by Paper 1 (GS) only.',
        hi: 'दोनों प्रश्नपत्र 200-200 अंकों के (2 घंटे प्रत्येक), 1/3 नेगेटिव मार्किंग। मेरिट केवल सामान्य अध्ययन प्रश्नपत्र-1 से बनती है।',
      },
      {
        en: 'Paper 2 (CSAT) is qualifying — minimum 33% required.',
        hi: 'प्रश्नपत्र-2 (सीसैट) केवल क्वालिफाइंग है — न्यूनतम 33% अंक अनिवार्य।',
      },
    ],
    sections: [
      {
        id: 'uppsc-pre-gs',
        titleEn: 'Paper 1: General Studies',
        titleHi: 'प्रश्नपत्र-1: सामान्य अध्ययन',
        badge: '200 Marks · 150 Qs',
        topics: [
          { number: '1', en: 'Current events of national and international importance (including Uttar Pradesh).', hi: 'राष्ट्रीय और अंतर्राष्ट्रीय महत्व की सामयिक घटनाएँ (उत्तर प्रदेश सहित)।' },
          { number: '2', en: 'History of India and Indian National Movement.', hi: 'भारत का इतिहास एवं भारतीय राष्ट्रीय आंदोलन।' },
          { number: '3', en: 'Indian and World Geography — Physical, Social, Economic Geography of India, World & UP.', hi: 'भारत एवं विश्व का भूगोल — प्राकृतिक, सामाजिक व आर्थिक भूगोल।' },
          { number: '4', en: 'Indian Polity and Governance — Constitution, Political System, Panchayati Raj, Public Policy, Rights Issues.', hi: 'भारतीय राजनीति और शासन — संविधान, पंचायती राज, लोकनीति एवं अधिकार।' },
          { number: '5', en: 'Economic and Social Development — sustainable development, poverty, inclusion, demographics, social initiatives.', hi: 'आर्थिक और सामाजिक विकास — सतत् विकास, गरीबी, समावेशन एवं जनसांख्यिकी।' },
          { number: '6', en: 'General issues on Environmental Ecology, Biodiversity, and Climate Change.', hi: 'पर्यावरण, पारिस्थितिकी, जैव-विविधता एवं जलवायु परिवर्तन।' },
          { number: '7', en: 'General Science.', hi: 'सामान्य विज्ञान।' },
        ],
      },
      {
        id: 'uppsc-pre-csat',
        titleEn: 'Paper 2: CSAT (Qualifying — 33%)',
        titleHi: 'प्रश्नपत्र-2: सीसैट (क्वालिफाइंग — 33%)',
        badge: '200 Marks · 100 Qs',
        topics: [
          { number: '1', en: 'Comprehension, Interpersonal & Communication Skills, Logical Reasoning & Analytical Ability.', hi: 'बोधगम्यता, अंतर-वैयक्तिक व संचार कौशल एवं तार्किक/विश्लेषणात्मक क्षमता।' },
          { number: '2', en: 'Decision-making, Problem-solving, and General Mental Ability.', hi: 'निर्णयन क्षमता, समस्या समाधान एवं सामान्य मानसिक योग्यता।' },
          { number: '3', en: 'Elementary Mathematics (Class X level), General English, and General Hindi (Class X level).', hi: 'प्रारंभिक गणित, सामान्य अंग्रेज़ी एवं सामान्य हिंदी (हाईस्कूल स्तर)।' },
        ],
      },
    ],
    siblingLink: { label: 'View UPPSC Mains Syllabus (GS 1–6)', path: '/state-psc/uppsc/mains' },
  },

  '/state-psc/uppsc/mains': {
    path: '/state-psc/uppsc/mains',
    mainGroup: 'State PSC',
    subGroup: 'UPPSC',
    stageLabel: 'Mains',
    titleEn: 'UPPSC (UPPCS) Mains Syllabus',
    titleHi: 'यूपीपीएससी (UPPCS) मुख्य परीक्षा पाठ्यक्रम',
    seoTitle: 'UPPSC PCS Mains Syllabus (GS 1–6 UP Special) | UPSC ZONE AI',
    seoDescription:
      'Updated UPPSC Mains syllabus and exam pattern: 8 compulsory descriptive papers totaling 1500 marks (including GS 5 & GS 6 UP Special) + 100 Interview = 1600 Total.',
    metaSummary: '8 Papers · 1500 Written + 100 Interview = 1600 Marks',
    highlights: [
      {
        en: 'Optional subject has been removed and replaced by two compulsory Uttar Pradesh Special papers: GS Paper 5 and GS Paper 6 (200 marks each).',
        hi: 'वैकल्पिक विषय हटाकर उत्तर प्रदेश विशेष के दो अनिवार्य प्रश्नपत्र (GS-5 एवं GS-6, प्रत्येक 200 अंक) शामिल किए गए हैं।',
      },
    ],
    patternTable: {
      titleEn: 'UPPSC Mains Structure (1600 Total)',
      titleHi: 'यूपीपीएससी मुख्य परीक्षा संरचना (कुल 1600 अंक)',
      rows: [
        { paper: 'Paper 1', subjectEn: 'General Hindi', subjectHi: 'सामान्य हिंदी', marks: '150' },
        { paper: 'Paper 2', subjectEn: 'Essay', subjectHi: 'निबंध', marks: '150' },
        { paper: 'Paper 3 (GS-1)', subjectEn: 'History, Art & Culture, Society, Geography', subjectHi: 'इतिहास, संस्कृति, समाज व भूगोल', marks: '200' },
        { paper: 'Paper 4 (GS-2)', subjectEn: 'Constitution, Polity, Governance, Social Justice & IR', subjectHi: 'संविधान, राजव्यवस्था, शासन, सामाजिक न्याय व IR', marks: '200' },
        { paper: 'Paper 5 (GS-3)', subjectEn: 'Economy, Agriculture, S&T, Environment, Disaster & Security', subjectHi: 'अर्थव्यवस्था, कृषि, विज्ञान, पर्यावरण व सुरक्षा', marks: '200' },
        { paper: 'Paper 6 (GS-4)', subjectEn: 'Ethics, Integrity and Aptitude', subjectHi: 'नीतिशास्त्र, सत्यनिष्ठा एवं अभिरुचि', marks: '200' },
        { paper: 'Paper 7 (GS-5)', subjectEn: 'Uttar Pradesh Special: History, Culture, Polity & Governance', subjectHi: 'उ.प्र. विशेष: इतिहास, संस्कृति, राजव्यवस्था एवं शासन', marks: '200' },
        { paper: 'Paper 8 (GS-6)', subjectEn: 'Uttar Pradesh Special: Economy, Geography, Industry & Environment', subjectHi: 'उ.प्र. विशेष: अर्थव्यवस्था, भूगोल, उद्योग एवं पर्यावरण', marks: '200' },
        { paper: 'Interview', subjectEn: 'Personality Test', subjectHi: 'साक्षात्कार (व्यक्तित्व परीक्षण)', marks: '100' },
        { paper: 'Total', subjectEn: 'Grand Total Merit Marks', subjectHi: 'कुल योग', marks: '1600', isTotal: true },
      ],
    },
    sections: [
      {
        id: 'uppsc-up-special',
        titleEn: 'UP Special Papers Highlight (GS-5 & GS-6)',
        titleHi: 'उत्तर प्रदेश विशेष प्रश्नपत्र (GS-5 एवं GS-6)',
        badge: '400 Marks Total',
        topics: [
          {
            number: 'GS-5',
            en: 'History, heritage, architecture, folk culture, freedom struggle, polity, administration, land reforms, local governance, and social issues of Uttar Pradesh.',
            hi: 'उत्तर प्रदेश का इतिहास, विरासत, कला-संस्कृति, स्वतंत्रता आंदोलन, राजव्यवस्था, प्रशासन, भूमि सुधार एवं सामाजिक मुद्दे।',
          },
          {
            number: 'GS-6',
            en: 'Economic development, state budget, industrial policies, agriculture, river systems, forests, wildlife, infrastructure, tourism, environment, and welfare schemes of Uttar Pradesh.',
            hi: 'उत्तर प्रदेश का आर्थिक विकास, बजट, औद्योगिक नीति, कृषि, नदियाँ, वन-पर्यावरण, अवसंरचना एवं कल्याणकारी योजनाएँ।',
          },
        ],
      },
    ],
    siblingLink: { label: 'View UPPSC Prelims Syllabus', path: '/state-psc/uppsc/prelims' },
  },

  // ───────────────── UKPSC ─────────────────
  '/state-psc/ukpsc/prelims': {
    path: '/state-psc/ukpsc/prelims',
    mainGroup: 'State PSC',
    subGroup: 'UKPSC',
    stageLabel: 'Prelims',
    titleEn: 'UKPSC Upper PCS Prelims Syllabus',
    titleHi: 'यूकेपीएससी (UKPSC) प्रारंभिक परीक्षा पाठ्यक्रम',
    seoTitle: 'UKPSC PCS Prelims Syllabus & Pattern (300 Marks) | UPSC ZONE AI',
    seoDescription:
      'Complete UKPSC Upper PCS Prelims syllabus covering Paper 1 GS (150 marks, 150 Qs) and Paper 2 CSAT (150 marks, 100 Qs, 33% qualifying) with Uttarakhand GK.',
    metaSummary: 'GS: 150 Marks (150 Qs) · CSAT: 150 Marks (100 Qs, 33%)',
    highlights: [
      {
        en: 'Paper 1 (GS, 150 marks) determines the Mains cut-off. Paper 2 (Aptitude/CSAT, 150 marks) is qualifying with 33% minimum.',
        hi: 'प्रश्नपत्र-1 (सामान्य अध्ययन, 150 अंक) से कट-ऑफ तय होता है। प्रश्नपत्र-2 (सीसैट, 150 अंक) में 33% अंक अनिवार्य (क्वालिफाइंग) हैं।',
      },
    ],
    sections: [
      {
        id: 'ukpsc-pre-gs',
        titleEn: 'Paper 1: General Studies (with Uttarakhand Special)',
        titleHi: 'प्रश्नपत्र-1: सामान्य अध्ययन (उत्तराखंड विशेष सहित)',
        badge: '150 Marks · 150 Qs',
        topics: [
          { number: '1', en: 'Indian History, Culture and National Movement (including History of Uttarakhand — Katyuri, Chand, Parmar, statehood movement).', hi: 'भारत का इतिहास, संस्कृति एवं उत्तराखंड का इतिहास।' },
          { number: '2', en: 'Indian and World Geography — plus Physical, Forest, River, and Demographic Geography of Uttarakhand.', hi: 'भारत, विश्व एवं उत्तराखंड का भूगोल।' },
          { number: '3', en: 'Indian Polity, Constitution, Panchayati Raj, Public Policy, and State Administration.', hi: 'भारतीय राजव्यवस्था, संविधान एवं राज्य प्रशासन।' },
          { number: '4', en: 'Economic and Social Development — national & Uttarakhand state economy, tourism, hydro-power, and schemes.', hi: 'आर्थिक और सामाजिक विकास (उत्तराखंड की अर्थव्यवस्था व योजनाएँ)।' },
          { number: '5', en: 'General Science, Technology, Environment, Biodiversity, and Current National/International Events.', hi: 'सामान्य विज्ञान, पर्यावरण एवं सामयिक घटनाएँ।' },
        ],
      },
      {
        id: 'ukpsc-pre-csat',
        titleEn: 'Paper 2: General Aptitude Test (CSAT)',
        titleHi: 'प्रश्नपत्र-2: सामान्य अभिवृत्ति परीक्षा (CSAT)',
        badge: '150 Marks · Qualifying 33%',
        topics: [
          { number: '1', en: 'Aptitude — comprehension, logical reasoning, analytical ability, decision-making, and data interpretation.', hi: 'बोधगम्यता, तार्किक व विश्लेषणात्मक क्षमता, निर्णयन एवं आँकड़ों का निर्वचन।' },
          { number: '2', en: 'Quantitative ability, verbal communication, Hindi & English comprehension passages.', hi: 'मात्रात्मक योग्यता, संवाद कौशल एवं हिंदी-अंग्रेज़ी बोधगम्यता।' },
        ],
      },
    ],
    siblingLink: { label: 'View UKPSC Mains Syllabus (GS 1–6)', path: '/state-psc/ukpsc/mains' },
  },

  '/state-psc/ukpsc/mains': {
    path: '/state-psc/ukpsc/mains',
    mainGroup: 'State PSC',
    subGroup: 'UKPSC',
    stageLabel: 'Mains',
    titleEn: 'UKPSC Upper PCS Mains Syllabus',
    titleHi: 'यूकेपीएससी (UKPSC) मुख्य परीक्षा पाठ्यक्रम',
    seoTitle: 'UKPSC PCS Mains Syllabus (GS 5 & 6 Uttarakhand Special) | UPSC ZONE AI',
    seoDescription:
      'Updated UKPSC Upper PCS Mains exam pattern: 8 descriptive papers totaling 1500 marks (including GS 5 & GS 6 Uttarakhand Special) + 150 Interview = 1650 Total.',
    metaSummary: '8 Papers · 1500 Written + 150 Interview = 1650 Marks',
    highlights: [
      {
        en: 'Minimum 35% marks required in General Hindi (Paper 1) for other Mains papers to be evaluated.',
        hi: 'सामान्य हिंदी (प्रश्नपत्र-1) में न्यूनतम 35% अंक अनिवार्य हैं, तभी अन्य प्रश्नपत्रों का मूल्यांकन होता है।',
      },
      {
        en: 'Updated pattern includes two dedicated Uttarakhand Special papers: GS Paper 5 and GS Paper 6 (200 marks each).',
        hi: 'नवीनतम पाठ्यक्रम में उत्तराखंड विशेष के दो प्रश्नपत्र (GS-5 एवं GS-6, प्रत्येक 200 अंक) शामिल हैं।',
      },
    ],
    patternTable: {
      titleEn: 'UKPSC Mains Pattern (1650 Total)',
      titleHi: 'यूकेपीएससी मुख्य परीक्षा प्रारूप (कुल 1650 अंक)',
      rows: [
        { paper: 'Paper 1', subjectEn: 'General Hindi (min. 35% qualifying)', subjectHi: 'सामान्य हिंदी (न्यूनतम 35%)', marks: '150' },
        { paper: 'Paper 2', subjectEn: 'Essay', subjectHi: 'निबंध', marks: '150' },
        { paper: 'Paper 3 (GS-1)', subjectEn: 'Indian Heritage, Culture, History, World Geography & Society', subjectHi: 'भारतीय विरासत, इतिहास, भूगोल एवं समाज', marks: '200' },
        { paper: 'Paper 4 (GS-2)', subjectEn: 'Governance, Constitution, Polity, Social Justice & IR', subjectHi: 'शासन, संविधान, राजव्यवस्था, सामाजिक न्याय व IR', marks: '200' },
        { paper: 'Paper 5 (GS-3)', subjectEn: 'Technology, Economy, Biodiversity, Environment & Disaster Mgmt', subjectHi: 'प्रौद्योगिकी, अर्थव्यवस्था, पर्यावरण एवं आपदा प्रबंधन', marks: '200' },
        { paper: 'Paper 6 (GS-4)', subjectEn: 'Ethics, Integrity and Aptitude', subjectHi: 'नीतिशास्त्र, सत्यनिष्ठा एवं अभिरुचि', marks: '200' },
        { paper: 'Paper 7 (GS-5)', subjectEn: 'Uttarakhand: History, Culture, Polity & Administration', subjectHi: 'उत्तराखंड विशेष: इतिहास, संस्कृति, राजव्यवस्था व प्रशासन', marks: '200' },
        { paper: 'Paper 8 (GS-6)', subjectEn: 'Uttarakhand: Geography, Economy, Disasters & Human Resources', subjectHi: 'उत्तराखंड विशेष: भूगोल, अर्थव्यवस्था, आपदाएँ व मानव संसाधन', marks: '200' },
        { paper: 'Interview', subjectEn: 'Personality Test', subjectHi: 'व्यक्तित्व परीक्षण', marks: '150' },
        { paper: 'Total', subjectEn: 'Grand Total Merit Marks', subjectHi: 'कुल योग', marks: '1650', isTotal: true },
      ],
    },
    sections: [
      {
        id: 'ukpsc-uk-special',
        titleEn: 'Uttarakhand Special Focus (GS-5 & GS-6)',
        titleHi: 'उत्तराखंड विशेष विषय (GS-5 एवं GS-6)',
        badge: '400 Marks Total',
        topics: [
          {
            number: 'GS-5',
            en: 'Ancient/medieval dynasties (Katyuri, Chand, Parmar), statehood/Chipko movements, tribes, folk culture, festivals, governance, Panchayati Raj, and local administration.',
            hi: 'उत्तराखंड का इतिहास, राज्य आंदोलन, चिपको आंदोलन, जनजातियाँ, लोक संस्कृति, राजव्यवस्था एवं स्थानीय शासन।',
          },
          {
            number: 'GS-6',
            en: 'Himalayan geography, rivers, national parks/biospheres, agriculture, horticulture, tourism, hydro-power, earthquakes/landslides/flash floods, and migration trends.',
            hi: 'हिमालयी भूगोल, नदियाँ, राष्ट्रीय उद्यान, कृषि-बागवानी, पर्यटन, जलविद्युत, आपदा प्रबंधन एवं पलायन मुद्दे।',
          },
        ],
      },
    ],
    siblingLink: { label: 'View UKPSC Prelims Syllabus', path: '/state-psc/ukpsc/prelims' },
  },

  // ───────────────── MPPSC ─────────────────
  '/state-psc/mppsc/prelims': {
    path: '/state-psc/mppsc/prelims',
    mainGroup: 'State PSC',
    subGroup: 'MPPSC',
    stageLabel: 'Prelims',
    titleEn: 'MPPSC State Service Prelims Syllabus',
    titleHi: 'एमपीपीएससी (MPPSC) प्रारंभिक परीक्षा पाठ्यक्रम',
    seoTitle: 'MPPSC Prelims Syllabus & Pattern (GS & CSAT) | UPSC ZONE AI',
    seoDescription:
      'Complete MPPSC State Service Prelims syllabus for Paper 1 General Studies (100 Qs) and Paper 2 General Aptitude Test (100 Qs) with MP Special topics.',
    metaSummary: '2 Papers · 100 Qs Each · 2 Hours Each',
    highlights: [
      {
        en: 'Objective screening stage comprising Paper 1 (General Studies) and Paper 2 (General Aptitude Test / CSAT). Marks are not counted toward final merit.',
        hi: 'वस्तुनिष्ठ स्क्रीनिंग चरण: प्रश्नपत्र-1 (सामान्य अध्ययन) एवं प्रश्नपत्र-2 (सामान्य अभिरुचि परीक्षण)। अंक अंतिम मेरिट में नहीं जुड़ते।',
      },
    ],
    sections: [
      {
        id: 'mppsc-pre-gs',
        titleEn: 'Paper 1: General Studies',
        titleHi: 'प्रश्नपत्र-1: सामान्य अध्ययन',
        badge: '100 Questions · 2 Hours',
        topics: [
          { number: '1', en: 'History, Culture, and Literature of Madhya Pradesh.', hi: 'मध्य प्रदेश का इतिहास, संस्कृति एवं साहित्य।' },
          { number: '2', en: 'History of India and National Movement.', hi: 'भारत का इतिहास।' },
          { number: '3', en: 'Geography of Madhya Pradesh, India, and the World.', hi: 'मध्य प्रदेश, भारत एवं विश्व का भूगोल।' },
          { number: '4', en: 'Constitution, Polity, and Economy of India & Madhya Pradesh.', hi: 'भारत एवं मध्य प्रदेश की संवैधानिक व्यवस्था और अर्थव्यवस्था।' },
          { number: '5', en: 'Science, Environment, Health, and Information & Communication Technology (ICT).', hi: 'विज्ञान, पर्यावरण एवं सूचना व संचार प्रौद्योगिकी।' },
          { number: '6', en: 'Current International, National, and MP Events; Tribes of Madhya Pradesh (heritage, culture & welfare).', hi: 'समसामयिक घटनाएँ एवं मध्य प्रदेश की जनजातियाँ व विरासत।' },
        ],
      },
      {
        id: 'mppsc-pre-csat',
        titleEn: 'Paper 2: General Aptitude Test (CSAT)',
        titleHi: 'प्रश्नपत्र-2: सामान्य अभिरुचि परीक्षण (CSAT)',
        badge: '100 Questions · 2 Hours',
        topics: [
          { number: '1', en: 'Comprehension and Hindi Language Comprehension Skill (Class X level).', hi: 'बोधगम्यता एवं हिंदी भाषा में बोधगम्यता कौशल।' },
          { number: '2', en: 'Interpersonal skills, communication, logical reasoning, decision-making, and general mental ability.', hi: 'अंतर-वैयक्तिक व संचार कौशल, तार्किक क्षमता, निर्णयन एवं मानसिक योग्यता।' },
          { number: '3', en: 'Basic numeracy and data interpretation (Class X level).', hi: 'आधारभूत संख्ययन एवं आँकड़ों का निर्वचन (दसवीं स्तर)।' },
        ],
      },
    ],
    siblingLink: { label: 'View MPPSC Mains Syllabus', path: '/state-psc/mppsc/mains' },
  },

  '/state-psc/mppsc/mains': {
    path: '/state-psc/mppsc/mains',
    mainGroup: 'State PSC',
    subGroup: 'MPPSC',
    stageLabel: 'Mains',
    titleEn: 'MPPSC State Service Mains Syllabus',
    titleHi: 'एमपीपीएससी (MPPSC) मुख्य परीक्षा पाठ्यक्रम',
    seoTitle: 'MPPSC Mains Syllabus & Marks Table (1685 Total) | UPSC ZONE AI',
    seoDescription:
      'Complete MPPSC Mains syllabus with 6 compulsory papers (1500 marks total) plus 185-mark Interview = 1685 Total Merit Marks.',
    metaSummary: '6 Papers · 1500 Written + 185 Interview = 1685 Marks',
    highlights: [
      {
        en: 'Descriptive written exam consisting of 6 compulsory papers totaling 1500 marks. Final merit = 1500 Mains + 185 Interview = 1685 marks.',
        hi: '6 अनिवार्य वर्णनात्मक प्रश्नपत्र (कुल 1500 अंक)। अंतिम मेरिट = 1500 मुख्य परीक्षा + 185 साक्षात्कार = 1685 अंक।',
      },
    ],
    patternTable: {
      titleEn: 'MPPSC Mains Structure (1685 Total)',
      titleHi: 'एमपीपीएससी मुख्य परीक्षा प्रारूप (कुल 1685 अंक)',
      rows: [
        { paper: 'Paper 1 (GS-1)', subjectEn: 'History & Geography (Part A & B)', subjectHi: 'इतिहास एवं भूगोल (खंड अ व ब)', marks: '300' },
        { paper: 'Paper 2 (GS-2)', subjectEn: 'Polity, Constitution, Governance & Sociology', subjectHi: 'राजव्यवस्था, संविधान, शासन व समाजशास्त्र', marks: '300' },
        { paper: 'Paper 3 (GS-3)', subjectEn: 'Economy, Science & Technology, Public Health', subjectHi: 'अर्थव्यवस्था, विज्ञान-प्रौद्योगिकी व जनस्वास्थ्य', marks: '300' },
        { paper: 'Paper 4 (GS-4)', subjectEn: 'Philosophy, Ethics, Psychology & Public Administration', subjectHi: 'दर्शनशास्त्र, नीतिशास्त्र, मनोविज्ञान व लोक प्रशासन', marks: '300' },
        { paper: 'Paper 5', subjectEn: 'General Hindi & Grammar', subjectHi: 'सामान्य हिंदी एवं व्याकरण', marks: '200' },
        { paper: 'Paper 6', subjectEn: 'Hindi Essay and Draft Writing', subjectHi: 'हिंदी निबंध एवं प्रारूप लेखन', marks: '100' },
        { paper: 'Interview', subjectEn: 'Personality Test', subjectHi: 'साक्षात्कार', marks: '185' },
        { paper: 'Total', subjectEn: 'Grand Total Merit Marks', subjectHi: 'कुल योग', marks: '1685', isTotal: true },
      ],
    },
    sections: [],
    siblingLink: { label: 'View MPPSC Prelims Syllabus', path: '/state-psc/mppsc/prelims' },
  },

  // ───────────────── BPSC ─────────────────
  '/state-psc/bpsc/prelims': {
    path: '/state-psc/bpsc/prelims',
    mainGroup: 'State PSC',
    subGroup: 'BPSC',
    stageLabel: 'Prelims',
    titleEn: 'BPSC CCE Prelims Syllabus',
    titleHi: 'बीपीएससी (BPSC) प्रारंभिक परीक्षा पाठ्यक्रम',
    seoTitle: 'BPSC Prelims Syllabus & Pattern (150 Marks) | UPSC ZONE AI',
    seoDescription:
      'Complete BPSC Combined Competitive Exam Prelims syllabus: 150 marks, 2 hours, 1/3 negative marking, Option E rule, and Bihar Special topics.',
    metaSummary: '1 Paper · 150 Marks · 2 Hours · 1/3 Negative Marking',
    highlights: [
      {
        en: 'Single objective paper (150 marks, 2 hours) with 1/3 negative marking. Qualifying/screening only; marks are not counted for final merit.',
        hi: 'एकल वस्तुनिष्ठ प्रश्नपत्र (150 अंक, 2 घंटे) जिसमें 1/3 नेगेटिव मार्किंग लागू है। अंक अंतिम मेरिट में नहीं जुड़ते।',
      },
      {
        en: 'OMR features 5 options (A–E); Option E is used for “Not Attempted” to avoid penalty.',
        hi: 'OMR शीट में 5 विकल्प (A–E) होते हैं; अनुत्तरित प्रश्न के लिए विकल्प E भरना होता है।',
      },
    ],
    sections: [
      {
        id: 'bpsc-pre',
        titleEn: 'General Studies Syllabus (including Bihar Special)',
        titleHi: 'सामान्य अध्ययन पाठ्यक्रम (बिहार विशेष सहित)',
        badge: '150 Marks · 150 Qs',
        topics: [
          { number: '1', en: 'General Science — everyday physics, chemistry, and biology.', hi: 'सामान्य विज्ञान।' },
          { number: '2', en: 'Events of national and international importance (including Bihar current affairs).', hi: 'राष्ट्रीय और अंतर्राष्ट्रीय महत्व की सामयिक घटनाएँ।' },
          { number: '3', en: 'History of India and salient features of the History of Bihar (including 1857 & Champaran Satyagraha).', hi: 'भारत का इतिहास एवं बिहार के इतिहास की प्रमुख विशेषताएँ।' },
          { number: '4', en: 'Geography of India and Bihar — river systems, agriculture, climate, and natural resources.', hi: 'भारत एवं बिहार का भूगोल (नदियाँ, कृषि एवं संसाधन)।' },
          { number: '5', en: 'Indian Polity, Economy, and changes in the economy of Bihar post-independence.', hi: 'भारतीय राजव्यवस्था, अर्थव्यवस्था एवं स्वतंत्रता के बाद बिहार की अर्थव्यवस्था।' },
          { number: '6', en: 'Indian National Movement and role played by Bihar in it.', hi: 'भारतीय राष्ट्रीय आंदोलन और उसमें बिहार का योगदान।' },
          { number: '7', en: 'General Mental Ability & basic quantitative reasoning.', hi: 'सामान्य मानसिक योग्यता।' },
        ],
      },
    ],
    siblingLink: { label: 'View BPSC Mains Syllabus', path: '/state-psc/bpsc/mains' },
  },

  '/state-psc/bpsc/mains': {
    path: '/state-psc/bpsc/mains',
    mainGroup: 'State PSC',
    subGroup: 'BPSC',
    stageLabel: 'Mains',
    titleEn: 'BPSC CCE Mains Syllabus',
    titleHi: 'बीपीएससी (BPSC) मुख्य परीक्षा पाठ्यक्रम',
    seoTitle: 'BPSC Mains Syllabus & Marks Table (1020 Total) | UPSC ZONE AI',
    seoDescription:
      'Updated BPSC CCE Mains exam pattern: GS-1 (300), GS-2 (300), Essay (300) = 900 merit marks + Hindi (100) & Optional MCQ (100) qualifying + 120 Interview = 1020 Total.',
    metaSummary: '900 Written Merit + 120 Interview = 1020 Marks',
    highlights: [
      {
        en: 'General Hindi (100 marks, 30% qualifying) and Optional Subject (100 marks MCQ, qualifying) are excluded from the final merit list.',
        hi: 'सामान्य हिंदी (100 अंक, न्यूनतम 30%) और वैकल्पिक विषय (100 अंक MCQ) केवल क्वालिफाइंग हैं; मेरिट में नहीं जुड़ते।',
      },
    ],
    patternTable: {
      titleEn: 'BPSC Mains Pattern (1020 Final Merit)',
      titleHi: 'बीपीएससी मुख्य परीक्षा प्रारूप (कुल 1020 मेरिट अंक)',
      rows: [
        { paper: 'Paper 1', subjectEn: 'General Hindi (Qualifying — min. 30%)', subjectHi: 'सामान्य हिंदी (क्वालिफाइंग)', marks: '100**' },
        { paper: 'Paper 2 (GS-1)', subjectEn: 'Modern History & Culture, Current Affairs, Statistical Analysis', subjectHi: 'आधुनिक इतिहास-संस्कृति, समसामयिकी व सांख्यिकी', marks: '300' },
        { paper: 'Paper 3 (GS-2)', subjectEn: 'Indian Polity, Economy & Geography, Science & Technology', subjectHi: 'राजव्यवस्था, अर्थव्यवस्था-भूगोल व विज्ञान-प्रौद्योगिकी', marks: '300' },
        { paper: 'Paper 4', subjectEn: 'Essay (including Bihar-specific section)', subjectHi: 'निबंध (बिहार विशेष खंड सहित)', marks: '300' },
        { paper: 'Paper 5', subjectEn: 'Optional Subject (Objective MCQ — Qualifying)', subjectHi: 'वैकल्पिक विषय (वस्तुनिष्ठ MCQ — क्वालिफाइंग)', marks: '100**' },
        { paper: 'Interview', subjectEn: 'Personality Test', subjectHi: 'साक्षात्कार', marks: '120' },
        { paper: 'Total', subjectEn: 'Final Merit (GS-1 + GS-2 + Essay + Interview)', subjectHi: 'अंतिम मेरिट कुल योग', marks: '1020', isTotal: true },
      ],
    },
    sections: [],
    siblingLink: { label: 'View BPSC Prelims Syllabus', path: '/state-psc/bpsc/prelims' },
  },

  // ───────────────── RAS (RPSC) ─────────────────
  '/state-psc/ras/prelims': {
    path: '/state-psc/ras/prelims',
    mainGroup: 'State PSC',
    subGroup: 'RAS',
    stageLabel: 'Prelims',
    titleEn: 'RPSC RAS Prelims Syllabus',
    titleHi: 'आरएएस (RPSC RAS) प्रारंभिक परीक्षा पाठ्यक्रम',
    seoTitle: 'RPSC RAS Prelims Syllabus & Pattern (200 Marks) | UPSC ZONE AI',
    seoDescription:
      'Complete Rajasthan Administrative Service (RAS) Prelims syllabus: 150 MCQs, 200 marks, 3 hours, 1/3 negative marking, covering Rajasthan GK & General Science.',
    metaSummary: '1 Paper · 150 MCQs · 200 Marks · 3 Hours',
    highlights: [
      {
        en: 'Single objective screening paper of 200 marks (150 questions, 3 hours) with 1/3 negative marking. Marks are excluded from final merit.',
        hi: 'एकल वस्तुनिष्ठ स्क्रीनिंग पेपर: 200 अंक (150 प्रश्न, 3 घंटे), 1/3 नेगेटिव मार्किंग। अंतिम मेरिट में अंक नहीं जुड़ते।',
      },
    ],
    sections: [
      {
        id: 'ras-pre',
        titleEn: 'General Knowledge & General Science',
        titleHi: 'सामान्य ज्ञान एवं सामान्य विज्ञान',
        badge: '200 Marks · 150 Qs',
        topics: [
          { number: '1', en: 'History, Art, Culture, Literature, Tradition & Heritage of Rajasthan.', hi: 'राजस्थान का इतिहास, कला, संस्कृति, साहित्य, परंपरा एवं विरासत।' },
          { number: '2', en: 'Indian History (Ancient, Medieval, Modern) and National Movement.', hi: 'भारत का इतिहास (प्राचीन, मध्यकालीन, आधुनिक)।' },
          { number: '3', en: 'Geography of World, India, and Rajasthan.', hi: 'विश्व, भारत एवं राजस्थान का भूगोल।' },
          { number: '4', en: 'Indian Constitution, Political System, Governance, and Administrative System of Rajasthan.', hi: 'भारतीय संविधान, राजनीतिक व्यवस्था एवं राजस्थान की प्रशासनिक व्यवस्था।' },
          { number: '5', en: 'Economic Concepts, Indian Economy, and Economy of Rajasthan.', hi: 'आर्थिक अवधारणाएँ, भारतीय अर्थव्यवस्था एवं राजस्थान की अर्थव्यवस्था।' },
          { number: '6', en: 'Science & Technology, Reasoning & Mental Ability, and Current Affairs (Rajasthan, National & International).', hi: 'विज्ञान एवं प्रौद्योगिकी, तार्किक क्षमता व सामयिक घटनाएँ।' },
        ],
      },
    ],
    siblingLink: { label: 'View RAS Mains Syllabus', path: '/state-psc/ras/mains' },
  },

  '/state-psc/ras/mains': {
    path: '/state-psc/ras/mains',
    mainGroup: 'State PSC',
    subGroup: 'RAS',
    stageLabel: 'Mains',
    titleEn: 'RPSC RAS Mains Syllabus',
    titleHi: 'आरएएस (RPSC RAS) मुख्य परीक्षा पाठ्यक्रम',
    seoTitle: 'RPSC RAS Mains Syllabus & Marks Table (900 Total) | UPSC ZONE AI',
    seoDescription:
      'Complete RPSC RAS Mains syllabus across 4 compulsory descriptive papers (200 marks each = 800 written) plus 100-mark Interview = 900 Total Merit Marks.',
    metaSummary: '4 Papers · 800 Written + 100 Interview = 900 Marks',
    highlights: [
      {
        en: 'Four descriptive papers (3 hours each, 200 marks each = 800 marks) followed by a 100-mark Interview (900 marks final merit).',
        hi: 'चार वर्णनात्मक प्रश्नपत्र (प्रत्येक 3 घंटे, 200 अंक = 800 अंक) तथा 100 अंक का साक्षात्कार (कुल मेरिट 900 अंक)।',
      },
    ],
    patternTable: {
      titleEn: 'RAS Mains Pattern (900 Total)',
      titleHi: 'आरएएस मुख्य परीक्षा प्रारूप (कुल 900 अंक)',
      rows: [
        { paper: 'Paper 1 (GS-1)', subjectEn: 'History, Economics, Sociology, Management, Accounting & Auditing', subjectHi: 'इतिहास, अर्थशास्त्र, समाजशास्त्र, प्रबंधन, लेखांकन व अंकेक्षण', marks: '200' },
        { paper: 'Paper 2 (GS-2)', subjectEn: 'Administrative Ethics, General Science & Technology, Earth Science', subjectHi: 'प्रशासकीय नीतिशास्त्र, सामान्य विज्ञान-प्रौद्योगिकी व भू-विज्ञान', marks: '200' },
        { paper: 'Paper 3 (GS-3)', subjectEn: 'Indian Political System, World Politics, Public Admin, Sports, Yoga, Behaviour & Law', subjectHi: 'राजनीति विज्ञान, लोक प्रशासन, खेल-योग, व्यवहार व विधि', marks: '200' },
        { paper: 'Paper 4', subjectEn: 'General Hindi and General English', subjectHi: 'सामान्य हिंदी एवं सामान्य अंग्रेज़ी', marks: '200' },
        { paper: 'Interview', subjectEn: 'Personality & Viva-Voce', subjectHi: 'साक्षात्कार (व्यक्तित्व परीक्षण)', marks: '100' },
        { paper: 'Total', subjectEn: 'Grand Total Merit Marks', subjectHi: 'कुल योग', marks: '900', isTotal: true },
      ],
    },
    sections: [],
    siblingLink: { label: 'View RAS Prelims Syllabus', path: '/state-psc/ras/prelims' },
  },

  // ───────────────── SSC CGL ─────────────────
  '/ssc/cgl/tier-1': {
    path: '/ssc/cgl/tier-1',
    mainGroup: 'SSC & More',
    subGroup: 'SSC CGL',
    stageLabel: 'Tier 1',
    titleEn: 'SSC CGL Tier 1 Syllabus',
    titleHi: 'एसएससी सीजीएल (SSC CGL) टियर-1 पाठ्यक्रम',
    seoTitle: 'SSC CGL Tier 1 Syllabus & Exam Pattern (200 Marks) | UPSC ZONE AI',
    seoDescription:
      'Complete SSC CGL Tier 1 syllabus in Hindi and English: Reasoning, General Awareness, Quantitative Aptitude, and English (100 Qs, 200 marks, 60 min).',
    metaSummary: '100 Qs · 200 Marks · 60 Minutes · 0.50 Negative Marking',
    highlights: [
      {
        en: '4 sections × 25 questions (50 marks each) = 100 questions / 200 marks in 60 minutes. Negative marking: 0.50 per wrong answer.',
        hi: '4 खंड × 25 प्रश्न (50 अंक प्रत्येक) = कुल 100 प्रश्न / 200 अंक (60 मिनट)। गलत उत्तर पर 0.50 अंक की नेगेटिव मार्किंग।',
      },
      {
        en: 'Tier 1 is qualifying in nature; final merit is determined by Tier 2 performance.',
        hi: 'टियर-1 क्वालिफाइंग प्रकृति का है; अंतिम मेरिट टियर-2 के अंकों से तय होती है।',
      },
    ],
    sections: [
      {
        id: 'cgl-t1',
        titleEn: 'Tier 1 Sections & Topics',
        titleHi: 'टियर-1 खंड एवं विषय',
        badge: '200 Marks · 100 Qs',
        topics: [
          { number: '1', en: 'General Intelligence & Reasoning (50 marks) — analogies, coding-decoding, series, syllogism, Venn diagrams, non-verbal reasoning, mirror/water images.', hi: 'सामान्य बुद्धिमत्ता एवं तर्कशक्ति — सादृश्य, कोडिंग-डिकोडिंग, श्रृंखला, वेन आरेख व अभाषिक तर्कशक्ति।' },
          { number: '2', en: 'General Awareness (50 marks) — History, Polity, Geography, Economy, General Science, static GK, and current affairs.', hi: 'सामान्य जागरूकता — इतिहास, राजव्यवस्था, भूगोल, अर्थव्यवस्था, विज्ञान एवं समसामयिकी।' },
          { number: '3', en: 'Quantitative Aptitude (50 marks) — percentage, ratio, profit/loss, SI/CI, time-work-distance, algebra, geometry, mensuration, trigonometry, DI.', hi: 'मात्रात्मक अभिरुचि — प्रतिशत, अनुपात, लाभ-हानि, ब्याज, बीजगणित, ज्यामिति, त्रिकोणमिति एवं डीआई।' },
          { number: '4', en: 'English Comprehension (50 marks) — reading comprehension, error spotting, fill in the blanks, synonyms/antonyms, idioms, active/passive, direct/indirect.', hi: 'अंग्रेज़ी बोधगम्यता — व्याकरण, शब्दावली, त्रुटि सुधार, मुहावरे एवं बोधगम्यता।' },
        ],
      },
    ],
    siblingLink: { label: 'View SSC CGL Tier 2 Syllabus', path: '/ssc/cgl/tier-2' },
  },

  '/ssc/cgl/tier-2': {
    path: '/ssc/cgl/tier-2',
    mainGroup: 'SSC & More',
    subGroup: 'SSC CGL',
    stageLabel: 'Tier 2',
    titleEn: 'SSC CGL Tier 2 Syllabus',
    titleHi: 'एसएससी सीजीएल (SSC CGL) टियर-2 पाठ्यक्रम',
    seoTitle: 'SSC CGL Tier 2 Syllabus & Pattern (Paper 1) | UPSC ZONE AI',
    seoDescription:
      'Complete SSC CGL Tier 2 syllabus covering Mathematical Abilities, Reasoning, English, General Awareness, Computer Knowledge, and DEST Typing Test.',
    metaSummary: 'Paper 1 (390 Merit Marks) + Computer & DEST (Qualifying)',
    highlights: [
      {
        en: 'Paper 1 Session I carries 390 merit marks (130 Qs × 3 marks, −1 negative marking). Computer Knowledge (60 marks) and Data Entry Speed Test (DEST) are qualifying.',
        hi: 'पेपर-1 सेशन-1 में कुल 390 मेरिट अंक (130 प्रश्न × 3 अंक, −1 नेगेटिव मार्किंग)। कंप्यूटर ज्ञान और टाइपिंग टेस्ट (DEST) क्वालिफाइंग हैं।',
      },
    ],
    patternTable: {
      titleEn: 'SSC CGL Tier 2 Paper 1 Pattern',
      titleHi: 'एसएससी सीजीएल टियर-2 पेपर-1 प्रारूप',
      rows: [
        { paper: 'Section I', subjectEn: 'Mathematical Abilities (30 Qs) + Reasoning (30 Qs)', subjectHi: 'गणितीय योग्यता + तर्कशक्ति', marks: '180' },
        { paper: 'Section II', subjectEn: 'English Language & Comprehension (45 Qs) + General Awareness (25 Qs)', subjectHi: 'अंग्रेज़ी + सामान्य जागरूकता', marks: '210' },
        { paper: 'Section III', subjectEn: 'Computer Knowledge Module (20 Qs — Qualifying)', subjectHi: 'कंप्यूटर ज्ञान (क्वालिफाइंग)', marks: '60**' },
        { paper: 'Session II', subjectEn: 'Data Entry Speed Test / DEST (Qualifying)', subjectHi: 'डेटा एंट्री स्पीड टेस्ट (क्वालिफाइंग)', marks: 'Qualifying' },
        { paper: 'Total', subjectEn: 'Final Merit Basis (Section I + Section II)', subjectHi: 'मेरिट योग (खंड I + II)', marks: '390', isTotal: true },
      ],
    },
    sections: [],
    siblingLink: { label: 'View SSC CGL Tier 1 Syllabus', path: '/ssc/cgl/tier-1' },
  },

  // ───────────────── SSC CHSL ─────────────────
  '/ssc/chsl/tier-1': {
    path: '/ssc/chsl/tier-1',
    mainGroup: 'SSC & More',
    subGroup: 'SSC CHSL',
    stageLabel: 'Tier 1',
    titleEn: 'SSC CHSL Tier 1 Syllabus',
    titleHi: 'एसएससी सीएचएसएल (SSC CHSL) टियर-1 पाठ्यक्रम',
    seoTitle: 'SSC CHSL Tier 1 Syllabus (10+2) & Pattern | UPSC ZONE AI',
    seoDescription:
      'Complete SSC CHSL Tier 1 syllabus: English, General Intelligence, Quantitative Aptitude, and General Awareness (100 Qs, 200 marks, 60 min).',
    metaSummary: '100 Qs · 200 Marks · 60 Minutes · 0.50 Negative Marking',
    highlights: [
      {
        en: '10+2 level objective test with 4 equal sections (25 Qs / 50 marks each). Qualifying for Tier 2.',
        hi: '10+2 स्तर की वस्तुनिष्ठ परीक्षा: 4 समान खंड (प्रत्येक 25 प्रश्न / 50 अंक)। टियर-2 के लिए क्वालिफाइंग।',
      },
    ],
    sections: [
      {
        id: 'chsl-t1',
        titleEn: 'Tier 1 Sections',
        titleHi: 'टियर-1 खंड एवं विषय',
        badge: '200 Marks · 100 Qs',
        topics: [
          { number: '1', en: 'English Language (50 marks) — spot the error, fill in the blanks, synonyms/antonyms, idioms, active/passive, cloze passage.', hi: 'अंग्रेज़ी भाषा — व्याकरण, शब्दावली, क्लोज़ टेस्ट व बोधगम्यता।' },
          { number: '2', en: 'General Intelligence (50 marks) — semantic/symbolic analogy, classification, number series, coding-decoding, paper folding.', hi: 'सामान्य बुद्धिमत्ता — सादृश्य, श्रृंखला, कोडिंग-डिकोडिंग व तार्किक प्रश्न।' },
          { number: '3', en: 'Quantitative Aptitude (50 marks) — number systems, arithmetic, algebra, geometry, mensuration, trigonometry, statistical charts.', hi: 'मात्रात्मक अभिरुचि — अंकगणित, बीजगणित, ज्यामिति, त्रिकोणमिति एवं चार्ट।' },
          { number: '4', en: 'General Awareness (50 marks) — History, Culture, Geography, Economic Scene, General Policy, Science, and current events.', hi: 'सामान्य जागरूकता — इतिहास, संस्कृति, भूगोल, अर्थव्यवस्था, विज्ञान एवं समसामयिकी।' },
        ],
      },
    ],
    siblingLink: { label: 'View SSC CHSL Tier 2 Syllabus', path: '/ssc/chsl/tier-2' },
  },

  '/ssc/chsl/tier-2': {
    path: '/ssc/chsl/tier-2',
    mainGroup: 'SSC & More',
    subGroup: 'SSC CHSL',
    stageLabel: 'Tier 2',
    titleEn: 'SSC CHSL Tier 2 Syllabus',
    titleHi: 'एसएससी सीएचएसएल (SSC CHSL) टियर-2 पाठ्यक्रम',
    seoTitle: 'SSC CHSL Tier 2 Syllabus & Skill Test Pattern | UPSC ZONE AI',
    seoDescription:
      'Complete SSC CHSL Tier 2 exam pattern covering Section I (Maths & Reasoning), Section II (English & GA), Computer Knowledge, and Skill/Typing Test.',
    metaSummary: '360 Merit Marks + Computer & Skill/Typing Test',
    highlights: [
      {
        en: 'Section I (Maths + Reasoning, 60 Qs = 180 marks) and Section II (English + GA, 60 Qs = 180 marks) determine final merit (360 marks total; −1 negative marking).',
        hi: 'खंड-1 (गणित + रीजनिंग, 180 अंक) एवं खंड-2 (अंग्रेज़ी + GA, 180 अंक) से कुल 360 अंकों की अंतिम मेरिट बनती है।',
      },
    ],
    patternTable: {
      titleEn: 'SSC CHSL Tier 2 Pattern',
      titleHi: 'एसएससी सीएचएसएल टियर-2 प्रारूप',
      rows: [
        { paper: 'Section I', subjectEn: 'Mathematical Abilities (30 Qs) + Reasoning (30 Qs)', subjectHi: 'गणितीय योग्यता + तर्कशक्ति', marks: '180' },
        { paper: 'Section II', subjectEn: 'English Language (40 Qs) + General Awareness (20 Qs)', subjectHi: 'अंग्रेज़ी + सामान्य जागरूकता', marks: '180' },
        { paper: 'Section III', subjectEn: 'Computer Knowledge (15 Qs — Qualifying)', subjectHi: 'कंप्यूटर ज्ञान (क्वालिफाइंग)', marks: '45**' },
        { paper: 'Session II', subjectEn: 'Skill Test / Typing Test (Qualifying)', subjectHi: 'स्किल / टाइपिंग टेस्ट (क्वालिफाइंग)', marks: 'Qualifying' },
        { paper: 'Total', subjectEn: 'Final Merit Basis (Section I + Section II)', subjectHi: 'मेरिट कुल योग', marks: '360', isTotal: true },
      ],
    },
    sections: [],
    siblingLink: { label: 'View SSC CHSL Tier 1 Syllabus', path: '/ssc/chsl/tier-1' },
  },

  // ───────────────── BANK EXAMS ─────────────────
  '/bank/prelims': {
    path: '/bank/prelims',
    mainGroup: 'SSC & More',
    subGroup: 'BANK',
    stageLabel: 'Prelims',
    titleEn: 'Bank Exams Prelims Syllabus (IBPS / SBI PO & Clerk)',
    titleHi: 'बैंक परीक्षा प्रारंभिक पाठ्यक्रम (IBPS / SBI PO एवं Clerk)',
    seoTitle: 'Bank Prelims Syllabus (IBPS & SBI PO/Clerk) | UPSC ZONE AI',
    seoDescription:
      'Complete Banking Prelims syllabus for IBPS and SBI PO/Clerk: English Language (30 Qs), Quantitative Aptitude (35 Qs), and Reasoning Ability (35 Qs).',
    metaSummary: '100 Qs · 100 Marks · 60 Minutes (Sectional Timing)',
    highlights: [
      {
        en: 'Standard 100-question Prelims format (20 minutes per section, 1/4 negative marking). Qualifying for Mains examination.',
        hi: '100 प्रश्नों का मानक प्रारूप (प्रत्येक खंड हेतु 20 मिनट, 1/4 नेगेटिव मार्किंग)। मुख्य परीक्षा हेतु क्वालिफाइंग।',
      },
    ],
    sections: [
      {
        id: 'bank-pre-sections',
        titleEn: 'Prelims Sections & Core Topics',
        titleHi: 'प्रारंभिक परीक्षा खंड एवं विषय',
        badge: '100 Marks · 100 Qs',
        topics: [
          { number: '1', en: 'English Language (30 Qs, 30 marks) — reading comprehension, cloze test, error spotting, para jumbles, phrase replacement, vocabulary.', hi: 'अंग्रेज़ी भाषा — रीडिंग कॉम्प्रिहेंशन, क्लोज़ टेस्ट, त्रुटि पहचान व शब्दावली।' },
          { number: '2', en: 'Quantitative Aptitude (35 Qs, 35 marks) — simplification, number series, quadratic equations, data interpretation (DI), arithmetic word problems.', hi: 'मात्रात्मक अभिरुचि — सरलीकरण, संख्या श्रृंखला, द्विघात समीकरण, डीआई व अंकगणित।' },
          { number: '3', en: 'Reasoning Ability (35 Qs, 35 marks) — puzzles & seating arrangements, syllogism, inequalities, blood relations, coding-decoding, direction sense.', hi: 'तर्कशक्ति योग्यता — पज़ल्स, सिटिंग अरेंजमेंट, सिलोजिज़्म, असमानता एवं कोडिंग-डिकोडिंग।' },
        ],
      },
    ],
    siblingLink: { label: 'View Bank Mains Syllabus', path: '/bank/mains' },
  },

  '/bank/mains': {
    path: '/bank/mains',
    mainGroup: 'SSC & More',
    subGroup: 'BANK',
    stageLabel: 'Mains',
    titleEn: 'Bank Exams Mains Syllabus (IBPS / SBI PO & Clerk)',
    titleHi: 'बैंक परीक्षा मुख्य पाठ्यक्रम (IBPS / SBI PO एवं Clerk)',
    seoTitle: 'Bank Mains Syllabus – Reasoning, DI, GA & Descriptive | UPSC ZONE AI',
    seoDescription:
      'Complete Banking Mains syllabus covering Reasoning & Computer Aptitude, Data Analysis & Interpretation, General/Financial Awareness, English, and Descriptive Writing.',
    metaSummary: 'Objective (200 Marks) + Descriptive Letter & Essay (PO)',
    highlights: [
      {
        en: 'Final merit for PO includes Mains (Objective + Descriptive) + Interview (80:20 weightage). Clerk selection is based directly on Mains marks.',
        hi: 'पीओ (PO) के लिए अंतिम मेरिट मुख्य परीक्षा + साक्षात्कार (80:20) से बनती है। क्लर्क (Clerk) में मुख्य परीक्षा से अंतिम चयन होता है।',
      },
    ],
    sections: [
      {
        id: 'bank-mains-sections',
        titleEn: 'Mains Sections & Topics',
        titleHi: 'मुख्य परीक्षा खंड एवं विषय',
        badge: 'High-Level Objective + Descriptive',
        topics: [
          { number: '1', en: 'Reasoning & Computer Aptitude — complex multi-variable puzzles, critical reasoning, input-output, basic computer & networking concepts.', hi: 'तर्कशक्ति एवं कंप्यूटर अभिरुचि — जटिल पज़ल्स, क्रिटिकल रीजनिंग व कंप्यूटर मूल तत्व।' },
          { number: '2', en: 'Data Analysis & Interpretation — caselet DI, pie/bar/line/radar charts, missing DI, data sufficiency, probability, permutation & combination.', hi: 'डेटा विश्लेषण और निर्वचन — केसलेट डीआई, चार्ट, डेटा पर्याप्तता व प्रायिकता।' },
          { number: '3', en: 'General / Economy / Banking Awareness — RBI policies, banking terms, financial markets, union budget, schemes, and 6-month current affairs.', hi: 'सामान्य / बैंकिंग / वित्तीय जागरूकता — आरबीआई नीतियाँ, बजट, योजनाएँ व समसामयिकी।' },
          { number: '4', en: 'English Language — inference-based comprehension, connectors, starters, advanced vocabulary, error analysis.', hi: 'अंग्रेज़ी भाषा — उच्च-स्तरीय बोधगम्यता एवं व्याकरण।' },
          { number: '5', en: 'Descriptive Paper (PO only) — Letter Writing (formal/informal) and Essay Writing on economic, banking, or social topics.', hi: 'वर्णनात्मक प्रश्नपत्र (केवल PO) — पत्र लेखन एवं निबंध लेखन।' },
        ],
      },
    ],
    siblingLink: { label: 'View Bank Prelims Syllabus', path: '/bank/prelims' },
  },

  // ───────────────── UPSSSC PET ─────────────────
  '/up/pet/syllabus': {
    path: '/up/pet/syllabus',
    mainGroup: 'SSC & More',
    subGroup: 'UP PET',
    stageLabel: 'Written Syllabus',
    titleEn: 'UPSSSC PET Syllabus (100 Marks)',
    titleHi: 'यूपीएसएसएससी पीईटी (UPSSSC PET) पाठ्यक्रम',
    seoTitle: 'UPSSSC PET Syllabus & Subject-Wise Marks (100 Marks) | UPSC ZONE AI',
    seoDescription:
      'Complete UPSSSC Preliminary Eligibility Test (PET) syllabus in Hindi and English with exact subject-wise marks breakdown totaling 100 marks (100 Qs, 2 hours).',
    metaSummary: '100 Qs · 100 Marks · 2 Hours · 1/4 Negative Marking',
    highlights: [
      {
        en: '100 objective MCQs in 2 hours (1 mark each) with 1/4 negative marking (0.25 per wrong answer).',
        hi: '2 घंटे में 100 वस्तुनिष्ठ प्रश्न (1 अंक प्रत्येक) तथा गलत उत्तर पर 1/4 (0.25) नेगेटिव मार्किंग।',
      },
    ],
    patternTable: {
      titleEn: 'UPSSSC PET Marks Distribution (100 Marks)',
      titleHi: 'यूपीएसएसएससी पीईटी अंक वितरण (100 अंक)',
      rows: [
        { paper: '1', subjectEn: 'Indian History & Indian National Movement', subjectHi: 'भारतीय इतिहास (5) + भारतीय राष्ट्रीय आंदोलन (5)', marks: '10' },
        { paper: '2', subjectEn: 'Geography & Indian Economy', subjectHi: 'भूगोल (5) + भारतीय अर्थव्यवस्था (5)', marks: '10' },
        { paper: '3', subjectEn: 'Indian Constitution & Public Administration', subjectHi: 'भारतीय संविधान एवं लोक प्रशासन', marks: '5' },
        { paper: '4', subjectEn: 'General Science & Elementary Arithmetic', subjectHi: 'सामान्य विज्ञान (5) + प्रारंभिक अंकगणित (5)', marks: '10' },
        { paper: '5', subjectEn: 'General Hindi, General English & Logic/Reasoning', subjectHi: 'सामान्य हिंदी (5) + अंग्रेज़ी (5) + तर्कशक्ति (5)', marks: '15' },
        { paper: '6', subjectEn: 'Current Affairs & General Awareness', subjectHi: 'सामयिकी (10) + सामान्य जागरूकता (10)', marks: '20' },
        { paper: '7', subjectEn: 'Hindi Unseen Passages (2 Passages)', subjectHi: 'अपठित हिंदी गद्यांश (2 गद्यांश)', marks: '10' },
        { paper: '8', subjectEn: 'Graph Interpretation (10) & Table Analysis (10)', subjectHi: 'ग्राफ की व्याख्या (10) + तालिका विश्लेषण (10)', marks: '20' },
        { paper: 'Total', subjectEn: 'Grand Total Marks', subjectHi: 'कुल योग', marks: '100', isTotal: true },
      ],
    },
    sections: [],
  },

  // ───────────────── UP SI (UPSI) ─────────────────
  '/up/upsi/written': {
    path: '/up/upsi/written',
    mainGroup: 'SSC & More',
    subGroup: 'UPSI',
    stageLabel: 'Written Exam',
    titleEn: 'UP Police SI (UPSI) Written Syllabus',
    titleHi: 'यूपी पुलिस एसआई / दरोगा (UPSI) लिखित परीक्षा पाठ्यक्रम',
    seoTitle: 'UP Police SI (UPSI) Syllabus & Exam Pattern (400 Marks) | UPSC ZONE AI',
    seoDescription:
      'Complete UP Police Sub-Inspector (UPSI) online written exam syllabus: General Hindi, Basic Law/Constitution/GK, Numerical & Mental Ability, and Reasoning (400 marks).',
    metaSummary: '160 Qs · 400 Marks · 2 Hours · No Negative Marking',
    highlights: [
      {
        en: '4 sections × 40 questions (2.5 marks each = 100 marks per section) = 160 questions / 400 marks in 2 hours. Minimum 35% per section and 50% overall required.',
        hi: '4 खंड × 40 प्रश्न (100 अंक प्रत्येक) = कुल 160 प्रश्न / 400 अंक (2 घंटे)। प्रत्येक विषय में न्यूनतम 35% एवं कुल मिलाकर 50% अंक अनिवार्य।',
      },
    ],
    sections: [
      {
        id: 'upsi-sections',
        titleEn: 'UPSI 4 Exam Sections (100 Marks Each)',
        titleHi: 'यूपीएसआई 4 मुख्य खंड (प्रत्येक 100 अंक)',
        badge: '400 Marks · 160 Qs',
        topics: [
          {
            number: '1',
            en: 'General Hindi (सामान्य हिंदी — 100 marks) — Hindi grammar, vocabulary, sandhi, samas, ras/chhand/alankar, idioms, unseen passage, authors & awards.',
            hi: 'सामान्य हिंदी — व्याकरण, तत्सम-तद्भव, संधि, समास, रस-छंद-अलंकार, मुहावरे, गद्यांश व प्रमुख लेखक/पुरस्कार।',
          },
          {
            number: '2',
            en: 'Basic Law, Constitution & GK (मूलविधि, संविधान एवं सामान्य ज्ञान — 100 marks) — BNS/IPC/CrPC/IT/RTI/Women & SC-ST Acts, Indian Constitution, History, Geography, Economy, Science, UP GK, and Current Affairs.',
            hi: 'मूलविधि, संविधान एवं सामान्य ज्ञान — प्रमुख कानून (BNS/IPC/RTI/साइबर/महिला एवं बाल संरक्षण), संविधान, इतिहास, भूगोल, विज्ञान व यूपी जीके।',
          },
          {
            number: '3',
            en: 'Numerical & Mental Ability Test (संख्यात्मक एवं मानसिक योग्यता — 100 marks) — number system, simplification, percentage, ratio, profit/loss, SI/CI, time-work-distance, mensuration, DI, and logical diagrams.',
            hi: 'संख्यात्मक एवं मानसिक योग्यता — संख्या प्रणाली, प्रतिशत, अनुपात, लाभ-हानि, ब्याज, समय-दूरी, क्षेत्रमिति व तार्किक आरेख।',
          },
          {
            number: '4',
            en: 'Mental Aptitude, IQ & Reasoning (मानसिक अभिरुचि, बुद्धिलब्धि एवं तार्किक परीक्षा — 100 marks) — public interest, law & order, communal harmony, coding-decoding, blood relations, series, syllogism, and decision-making.',
            hi: 'मानसिक अभिरुचि, बुद्धिलब्धि एवं तार्किक परीक्षा — जनहित, कानून-व्यवस्था, कोडिंग, श्रृंखला, रक्त संबंध एवं निर्णयन।',
          },
        ],
      },
    ],
  },
};

