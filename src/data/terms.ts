export interface Scenario {
  title: string;
  description: string;
  example: string;
}

export interface Term {
  id: string;
  name: string;
  pinyin: string;
  english: string;
  definition: string;
  categoryId: string;
  subCategoryId: string;
  scenarios: Scenario[];
  relatedTerms: string[];
}

export interface SubCategory {
  id: string;
  name: string;
  termIds: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
  subCategories: SubCategory[];
}

export const categories: Category[] = [
  {
    id: 'basic',
    name: '基础信贷术语',
    icon: 'BookOpen',
    description: '信贷业务的核心基础概念，是理解所有信贷业务的基石',
    color: '#1e3a5f',
    subCategories: [
      {
        id: 'basic-core',
        name: '核心概念',
        termIds: ['principal', 'interest', 'rate', 'term', 'repayment']
      },
      {
        id: 'basic-guarantee',
        name: '担保方式',
        termIds: ['guarantee', 'mortgage', 'pledge', 'credit-line', 'limit']
      }
    ]
  },
  {
    id: 'products',
    name: '贷款产品术语',
    icon: 'Package',
    description: '各类贷款产品相关术语，了解不同产品的特点和适用场景',
    color: '#2d5a27',
    subCategories: [
      {
        id: 'products-personal',
        name: '个人贷款',
        termIds: ['personal-consumption', 'personal-business', 'housing-mortgage', 'auto-loan', 'credit-loan']
      },
      {
        id: 'products-corporate',
        name: '企业贷款',
        termIds: ['sme-loan', 'working-capital', 'trade-finance']
      }
    ]
  },
  {
    id: 'risk',
    name: '风险控制术语',
    icon: 'Shield',
    description: '风控与信用评估相关术语，保障信贷资产安全',
    color: '#8b0000',
    subCategories: [
      {
        id: 'risk-credit',
        name: '信用评估',
        termIds: ['credit-report', 'credit-score', 'risk-model', 'anti-fraud']
      },
      {
        id: 'risk-management',
        name: '风险管理',
        termIds: ['kyc', 'overdue', 'bad-debt', 'provision-coverage']
      }
    ]
  },
  {
    id: 'post-loan',
    name: '贷后管理术语',
    icon: 'ClipboardList',
    description: '贷款发放后的管理术语，确保贷款按时回收',
    color: '#4a148c',
    subCategories: [
      {
        id: 'post-loan-collection',
        name: '催收管理',
        termIds: ['repayment-reminder', 'overdue-collection', 'asset-preservation']
      },
      {
        id: 'post-loan-operations',
        name: '贷后操作',
        termIds: ['loan-restructuring', 'early-repayment', 'subrogation']
      }
    ]
  },
  {
    id: 'compliance',
    name: '合规与监管术语',
    icon: 'Scale',
    description: '法律法规与合规相关术语，确保业务合规运营',
    color: '#1565c0',
    subCategories: [
      {
        id: 'compliance-aml',
        name: '反洗钱合规',
        termIds: ['aml', 'kyc-compliance', 'basel-accord']
      },
      {
        id: 'compliance-regulatory',
        name: '监管要求',
        termIds: ['capital-adequacy', 'loan-classification']
      }
    ]
  },
  {
    id: 'fintech',
    name: '金融科技术语',
    icon: 'Cpu',
    description: '信贷科技与数字化相关术语，推动信贷业务数字化转型',
    color: '#00695c',
    subCategories: [
      {
        id: 'fintech-risk',
        name: '智能风控',
        termIds: ['big-data-risk', 'smart-approval']
      },
      {
        id: 'fintech-digital',
        name: '数字化服务',
        termIds: ['blockchain-notary', 'e-contract', 'smart-collection']
      }
    ]
  }
];

export const terms: Term[] = [
  // 基础信贷术语 - 核心概念
  {
    id: 'principal',
    name: '本金',
    pinyin: 'běn jīn',
    english: 'Principal',
    definition: '借款人从贷款机构获得的原始贷款金额，不包含利息和其他费用。本金是计算利息的基础，也是借款人需要偿还的核心金额。',
    categoryId: 'basic',
    subCategoryId: 'basic-core',
    scenarios: [
      {
        title: '个人住房贷款',
        description: '客户申请住房贷款时的本金确定',
        example: '张先生购买一套价值200万元的住房，首付60万元，申请贷款140万元。这140万元就是贷款本金，银行将基于此金额计算每月还款额。'
      },
      {
        title: '等额本金还款',
        description: '等额本金还款方式下本金的处理',
        example: '李女士贷款100万元，期限10年，采用等额本金还款方式。每月偿还的本金固定为8333.33元（100万÷120个月），利息则随剩余本金递减。'
      }
    ],
    relatedTerms: ['interest', 'rate', 'repayment']
  },
  {
    id: 'interest',
    name: '利息',
    pinyin: 'lì xī',
    english: 'Interest',
    definition: '借款人因使用贷款资金而向贷款机构支付的费用，通常以年利率或月利率表示。利息是贷款机构的主要收入来源之一。',
    categoryId: 'basic',
    subCategoryId: 'basic-core',
    scenarios: [
      {
        title: '利息计算',
        description: '简单利息与复利的计算方式',
        example: '王先生借款10万元，年利率6%，期限1年。简单利息为10万×6%=6000元。若按月复利计算，实际利息为10万×(1+0.5%)^12-10万≈6167.78元。'
      },
      {
        title: '利率优惠',
        description: '优质客户可享受的利率优惠',
        example: '某银行对信用评分750分以上的客户提供利率9折优惠。基准利率5.4%，优惠后利率为4.86%，100万元贷款30年可节省利息约12万元。'
      }
    ],
    relatedTerms: ['principal', 'rate']
  },
  {
    id: 'rate',
    name: '利率',
    pinyin: 'lì lǜ',
    english: 'Interest Rate',
    definition: '一定时期内利息额与借贷资金额（本金）的比率，通常用百分比表示。利率是衡量资金使用成本的重要指标，分为年利率、月利率和日利率。',
    categoryId: 'basic',
    subCategoryId: 'basic-core',
    scenarios: [
      {
        title: 'LPR定价',
        description: '贷款市场报价利率（LPR）的应用',
        example: '2024年1月，5年期以上LPR为4.2%。某银行在LPR基础上加60个基点（0.6%），则该笔住房贷款利率为4.8%。'
      },
      {
        title: '浮动利率',
        description: '浮动利率贷款的利率调整',
        example: '赵先生的房贷利率为LPR+30BP，重定价日为每年1月1日。若当年LPR从4.2%降至4.0%，则次年利率从4.5%调整为4.3%。'
      }
    ],
    relatedTerms: ['interest', 'principal']
  },
  {
    id: 'term',
    name: '期限',
    pinyin: 'qī xiàn',
    english: 'Term / Tenor',
    definition: '贷款合同约定的从发放日到到期日的时间长度。期限影响还款压力和总利息支出，通常以月或年为单位。',
    categoryId: 'basic',
    subCategoryId: 'basic-core',
    scenarios: [
      {
        title: '贷款期限选择',
        description: '不同期限对还款的影响',
        example: '刘女士贷款50万元，利率4.9%。选择20年期限，月供3272元，总利息28.5万元；选择30年期限，月供2653元，总利息45.5万元。期限越长，月供越低但总利息越高。'
      },
      {
        title: '短期经营贷',
        description: '企业短期流动资金贷款期限',
        example: '某小微企业申请流动资金贷款200万元，期限6个月，用于采购原材料。贷款到期后需一次性还本付息，或申请续贷。'
      }
    ],
    relatedTerms: ['principal', 'repayment']
  },
  {
    id: 'repayment',
    name: '还款方式',
    pinyin: 'huán kuǎn fāng shì',
    english: 'Repayment Method',
    definition: '借款人偿还贷款本息的具体方式，常见的有等额本息、等额本金、先息后本、一次性还本付息等。不同还款方式影响月供金额和总利息。',
    categoryId: 'basic',
    subCategoryId: 'basic-core',
    scenarios: [
      {
        title: '等额本息',
        description: '每月还款金额固定的还款方式',
        example: '陈先生贷款100万元，利率4.9%，期限30年，采用等额本息还款。每月还款5307元，其中前期利息占比高，后期本金占比高。总利息约91万元。'
      },
      {
        title: '先息后本',
        description: '前期只还利息，到期还本金',
        example: '某企业贷款500万元，期限1年，利率5%，先息后本。每月支付利息2.08万元，到期一次性偿还本金500万元。适合短期资金周转。'
      }
    ],
    relatedTerms: ['principal', 'interest', 'term']
  },
  // 基础信贷术语 - 担保方式
  {
    id: 'guarantee',
    name: '担保',
    pinyin: 'dān bǎo',
    english: 'Guarantee',
    definition: '为确保债务履行，由第三人或债务人提供的保障措施。当债务人不能履行债务时，担保人需承担相应的偿还责任。',
    categoryId: 'basic',
    subCategoryId: 'basic-guarantee',
    scenarios: [
      {
        title: '第三方保证',
        description: '第三方为借款人提供连带责任保证',
        example: '小李申请创业贷款50万元，因其收入不稳定，银行要求提供担保。小李的父亲（有稳定收入）作为保证人，签署连带责任保证合同。若小李无法还款，其父亲需承担还款责任。'
      },
      {
        title: '担保公司',
        description: '专业担保公司提供担保服务',
        example: '某科技公司向银行申请贷款1000万元，银行要求提供担保。该公司通过融资担保公司提供担保，担保费率2%，即支付20万元担保费。'
      }
    ],
    relatedTerms: ['mortgage', 'pledge']
  },
  {
    id: 'mortgage',
    name: '抵押',
    pinyin: 'dǐ yā',
    english: 'Mortgage / Collateral',
    definition: '债务人或第三人不转移财产占有，将该财产作为债权的担保。债务人不履行债务时，债权人有权依法以该财产折价或拍卖、变卖该财产的价款优先受偿。',
    categoryId: 'basic',
    subCategoryId: 'basic-guarantee',
    scenarios: [
      {
        title: '房产抵押',
        description: '以房产作为贷款抵押物',
        example: '周先生以名下价值300万元的商铺作为抵押，向银行申请经营贷款200万元。银行评估后给予70%的抵押率，贷款发放后需办理抵押登记。若周先生违约，银行有权处置该商铺。'
      },
      {
        title: '二次抵押',
        description: '已抵押房产的再次抵押',
        example: '赵女士的住房已抵押给A银行贷款100万元，房产市值300万元。因资金需求，她可将该房产进行二次抵押，向B银行申请额外贷款，但总额度受限于抵押率上限。'
      }
    ],
    relatedTerms: ['guarantee', 'pledge']
  },
  {
    id: 'pledge',
    name: '质押',
    pinyin: 'zhì yā',
    english: 'Pledge',
    definition: '债务人或第三人将其动产或权利移交债权人占有，将该动产或权利作为债权的担保。与抵押不同，质押需要转移占有。常见质押物包括存单、债券、股权等。',
    categoryId: 'basic',
    subCategoryId: 'basic-guarantee',
    scenarios: [
      {
        title: '存单质押',
        description: '以银行存单作为质押物',
        example: '孙先生急需资金但不想损失定期存款利息，将50万元定期存单质押给银行，获得45万元贷款（质押率90%）。贷款利率低于信用贷款，且存款利息不受影响。'
      },
      {
        title: '应收账款质押',
        description: '企业以应收账款作为质押',
        example: '某供应商将对大型企业的100万元应收账款质押给银行，获得80万元融资。银行通过中征应收账款融资服务平台办理质押登记。'
      }
    ],
    relatedTerms: ['guarantee', 'mortgage']
  },
  {
    id: 'credit-line',
    name: '授信',
    pinyin: 'shòu xìn',
    english: 'Credit Line / Credit Facility',
    definition: '银行根据客户的资信状况、还款能力等因素，核定的在一定期限内可循环使用的最高贷款额度。授信是银行对客户信用的整体评价和承诺。',
    categoryId: 'basic',
    subCategoryId: 'basic-guarantee',
    scenarios: [
      {
        title: '综合授信',
        description: '银行对企业核定综合授信额度',
        example: '某企业年销售额5000万元，信用良好，银行核定综合授信额度2000万元，包括流动资金贷款1000万元、银行承兑汇票500万元、信用证500万元，有效期1年。'
      },
      {
        title: '个人授信',
        description: '银行对个人客户的授信',
        example: '吴女士在某银行有房贷记录且还款良好，银行主动给予30万元信用授信额度，可随时支用，随借随还，按日计息。'
      }
    ],
    relatedTerms: ['limit', 'credit-score']
  },
  {
    id: 'limit',
    name: '额度',
    pinyin: 'é dù',
    english: 'Credit Limit',
    definition: '贷款机构根据借款人资质核定的最高可借款金额。额度受借款人收入、信用状况、担保物价值等因素影响，可分为循环额度和非循环额度。',
    categoryId: 'basic',
    subCategoryId: 'basic-guarantee',
    scenarios: [
      {
        title: '信用卡额度',
        description: '信用卡授信额度的核定',
        example: '郑先生申请信用卡，银行根据其月收入2万元、工作年限5年、信用记录良好等因素，核定信用卡额度为5万元。使用良好后可申请提额。'
      },
      {
        title: '循环贷款额度',
        description: '企业循环贷款额度的使用',
        example: '某企业获批500万元循环贷款额度，在额度内可随时借款和还款。年初借200万元，3月还100万元，5月再借150万元，灵活使用额度满足资金需求。'
      }
    ],
    relatedTerms: ['credit-line', 'credit-score']
  },
  // 贷款产品术语 - 个人贷款
  {
    id: 'personal-consumption',
    name: '个人消费贷',
    pinyin: 'gè rén xiāo fèi dài',
    english: 'Personal Consumption Loan',
    definition: '向个人发放的用于购买消费品或服务的贷款，如装修、旅游、教育、医疗等。通常额度较小，期限较短，审批较快。',
    categoryId: 'products',
    subCategoryId: 'products-personal',
    scenarios: [
      {
        title: '装修贷款',
        description: '用于住房装修的消费贷款',
        example: '林先生新房交付后需要装修，向银行申请20万元装修贷款，期限3年，利率4.35%。银行要求提供装修合同和房产证明，审批通过后放款至装修公司账户。'
      },
      {
        title: '教育分期',
        description: '用于教育培训的消费分期',
        example: '小张报名参加IT培训班，学费3万元，选择教育分期付款。分12期偿还，每月还款2600元，手续费率0.5%/月。培训机构与金融机构合作提供此服务。'
      }
    ],
    relatedTerms: ['credit-loan', 'personal-business']
  },
  {
    id: 'personal-business',
    name: '个人经营贷',
    pinyin: 'gè rén jīng yíng dài',
    english: 'Personal Business Loan',
    definition: '向个体工商户、小微企业主发放的用于生产经营的贷款。用于采购原材料、设备购置、店铺装修等经营活动，通常需要提供经营证明。',
    categoryId: 'products',
    subCategoryId: 'products-personal',
    scenarios: [
      {
        title: '店铺经营贷款',
        description: '个体工商户的经营资金需求',
        example: '王老板经营一家餐饮店，因扩大经营需要资金，以店铺经营流水为依据，向银行申请50万元经营贷款，期限1年，利率4.75%。银行审核近半年流水和纳税记录后放款。'
      },
      {
        title: '农户经营贷款',
        description: '农户用于农业生产的贷款',
        example: '张农户种植大棚蔬菜，需要购买种子和化肥，向农商行申请10万元农户经营贷款，政府贴息50%，实际利率仅2.5%，期限1年。'
      }
    ],
    relatedTerms: ['personal-consumption', 'sme-loan']
  },
  {
    id: 'housing-mortgage',
    name: '住房按揭贷',
    pinyin: 'zhù fáng àn jiē dài',
    english: 'Housing Mortgage Loan',
    definition: '购房者以所购住房作为抵押，向银行申请的用于支付房款的贷款。通常期限较长（10-30年），利率较低，是个人贷款中最常见的产品。',
    categoryId: 'products',
    subCategoryId: 'products-personal',
    scenarios: [
      {
        title: '首套房贷款',
        description: '首次购房者的按揭贷款',
        example: '陈小姐购买首套住房，总价200万元，首付30%即60万元，向银行申请140万元按揭贷款，期限30年，利率4.2%（LPR-20BP），采用等额本息还款，月供6849元。'
      },
      {
        title: '公积金贷款',
        description: '使用住房公积金的贷款',
        example: '刘先生连续缴纳公积金5年，账户余额15万元。申请公积金贷款80万元，利率3.1%，期限25年。公积金贷款利率低于商业贷款，可节省大量利息。'
      }
    ],
    relatedTerms: ['mortgage', 'rate', 'repayment']
  },
  {
    id: 'auto-loan',
    name: '汽车贷款',
    pinyin: 'qì chē dài kuǎn',
    english: 'Auto Loan',
    definition: '用于购买汽车的贷款产品，分为新车贷款和二手车贷款。通常以所购车辆作为抵押，期限1-5年，首付比例20%-30%。',
    categoryId: 'products',
    subCategoryId: 'products-personal',
    scenarios: [
      {
        title: '新车按揭',
        description: '通过4S店办理的汽车贷款',
        example: '赵先生购买一辆价值30万元的新车，首付30%即9万元，贷款21万元，期限3年，利率4.5%。通过汽车金融公司办理，月供6249元，车辆抵押给金融公司。'
      },
      {
        title: '汽车金融公司贷款',
        description: '厂商金融提供的优惠贷款',
        example: '某品牌汽车推出0利率金融方案，购买指定车型贷款15万元，分24期偿还，每月还款6250元，无利息但需支付3000元手续费。'
      }
    ],
    relatedTerms: ['mortgage', 'personal-consumption']
  },
  {
    id: 'credit-loan',
    name: '信用贷款',
    pinyin: 'xìn yòng dài kuǎn',
    english: 'Unsecured Loan / Credit Loan',
    definition: '仅凭借款人信用发放的贷款，无需提供抵押或担保。审批主要依据借款人的信用记录、收入水平、工作稳定性等因素。利率通常高于抵押贷款。',
    categoryId: 'products',
    subCategoryId: 'products-personal',
    scenarios: [
      {
        title: '工薪贷',
        description: '针对上班族的信用贷款',
        example: '周女士在国企工作3年，月收入1.5万元，信用良好。向银行申请20万元信用贷款，期限2年，利率6%。银行审核工资流水和征信后放款，无需抵押。'
      },
      {
        title: '公积金信用贷',
        description: '基于公积金缴存的信用贷款',
        example: '吴先生公积金月缴存3000元，连续缴存3年。银行根据公积金缴存情况给予30万元信用额度，利率5.5%，随借随还。'
      }
    ],
    relatedTerms: ['credit-score', 'personal-consumption']
  },
  // 贷款产品术语 - 企业贷款
  {
    id: 'sme-loan',
    name: '小微企业贷',
    pinyin: 'xiǎo wēi qǐ yè dài',
    english: 'SME Loan',
    definition: '向小微企业发放的用于生产经营的贷款。国家政策鼓励银行加大对小微企业的信贷支持，通常有利率优惠、审批简化等政策倾斜。',
    categoryId: 'products',
    subCategoryId: 'products-corporate',
    scenarios: [
      {
        title: '普惠小微贷款',
        description: '政策支持的小微企业贷款',
        example: '某小微企业年营收500万元，员工20人，申请普惠小微贷款100万元。银行给予利率优惠（LPR+50BP），期限1年，可无还本续贷。政府提供50%的风险补偿。'
      },
      {
        title: '税贷',
        description: '基于企业纳税数据的贷款',
        example: '某企业年纳税额20万元，信用良好，通过银行税贷产品获得150万元信用贷款。银行通过税务数据直连，自动审批，当天放款，利率5%。'
      }
    ],
    relatedTerms: ['personal-business', 'working-capital']
  },
  {
    id: 'working-capital',
    name: '流动资金贷款',
    pinyin: 'liú dòng zī jīn dài kuǎn',
    english: 'Working Capital Loan',
    definition: '为满足企业日常生产经营中短期资金需求而发放的贷款，用于采购原材料、支付工资、缴纳税费等。期限通常在1年以内。',
    categoryId: 'products',
    subCategoryId: 'products-corporate',
    scenarios: [
      {
        title: '季节性采购贷款',
        description: '企业季节性资金需求',
        example: '某服装企业需要在秋季采购冬装原材料，申请300万元流动资金贷款，期限6个月。银行根据企业订单和应收账款核定额度，利率5.2%。'
      },
      {
        title: '循环贷款',
        description: '可循环使用的流动资金贷款',
        example: '某制造企业获批500万元流动资金循环贷款额度，有效期1年。在额度内可随时借款和还款，按实际用款天数计息，提高资金使用效率。'
      }
    ],
    relatedTerms: ['sme-loan', 'credit-line']
  },
  {
    id: 'trade-finance',
    name: '贸易融资',
    pinyin: 'mào yì róng zī',
    english: 'Trade Finance',
    definition: '围绕国际贸易和国内贸易提供的融资服务，包括信用证、保函、押汇、保理等产品。用于解决贸易过程中的资金周转问题。',
    categoryId: 'products',
    subCategoryId: 'products-corporate',
    scenarios: [
      {
        title: '国内信用证',
        description: '国内贸易中的信用证融资',
        example: 'A公司向B公司采购原材料，通过银行开立国内信用证100万元，B公司凭信用证和发货单据向银行申请议付，银行审核无误后付款。'
      },
      {
        title: '出口押汇',
        description: '出口贸易的短期融资',
        example: '某出口企业收到国外客户信用证，发货后将单据提交银行，申请出口押汇80万美元。银行扣除利息和费用后提前付款，企业提前回笼资金。'
      }
    ],
    relatedTerms: ['working-capital', 'credit-line']
  },
  // 风险控制术语 - 信用评估
  {
    id: 'credit-report',
    name: '征信报告',
    pinyin: 'zhēng xìn bào gào',
    english: 'Credit Report',
    definition: '由征信机构出具的记录个人或企业信用信息的报告，包括信贷记录、还款历史、负债情况、查询记录等。是银行审批贷款的重要参考依据。',
    categoryId: 'risk',
    subCategoryId: 'risk-credit',
    scenarios: [
      {
        title: '个人征信查询',
        description: '银行审批贷款时查询征信',
        example: '客户申请房贷，银行通过央行征信中心查询其个人征信报告。报告显示客户有2张信用卡，额度合计10万元，无逾期记录，负债率30%，信用良好，符合放款条件。'
      },
      {
        title: '企业征信报告',
        description: '企业贷款时的征信查询',
        example: '某企业申请经营贷款，银行查询企业征信报告。报告显示企业有贷款余额500万元，无不良记录，但近期有3次贷款审批查询，银行需进一步核实资金用途。'
      }
    ],
    relatedTerms: ['credit-score', 'kyc']
  },
  {
    id: 'credit-score',
    name: '信用评分',
    pinyin: 'xìn yòng píng fēn',
    english: 'Credit Score',
    definition: '基于个人或企业的信用历史、财务状况等因素，通过统计模型计算得出的量化评分。分数越高表示信用越好，是贷款审批和利率定价的重要依据。',
    categoryId: 'risk',
    subCategoryId: 'risk-credit',
    scenarios: [
      {
        title: 'FICO评分',
        description: '国际通用的个人信用评分',
        example: '美国借款人John的FICO评分为780分（满分850），属于优秀等级。他申请房贷时获得最优惠利率3.5%，而评分650分的借款人利率为4.5%。'
      },
      {
        title: '芝麻信用分',
        description: '国内第三方信用评分',
        example: '小王的芝麻信用分为750分，可享受免押金租车、免押金住酒店等服务。申请花呗时获得2万元额度，而信用分600分的用户仅获得5000元额度。'
      }
    ],
    relatedTerms: ['credit-report', 'risk-model', 'credit-line']
  },
  {
    id: 'risk-model',
    name: '风控模型',
    pinyin: 'fēng kòng mó xíng',
    english: 'Risk Control Model',
    definition: '运用统计学、机器学习等方法建立的用于评估和预测信贷风险的数学模型。常见的有信用评分卡模型、申请评分模型、行为评分模型、催收评分模型等。',
    categoryId: 'risk',
    subCategoryId: 'risk-credit',
    scenarios: [
      {
        title: '申请评分卡',
        description: '贷款申请阶段的风险评估模型',
        example: '银行使用申请评分卡模型评估贷款申请。模型输入包括年龄、收入、工作年限、负债率等20个变量，输出评分0-1000分。评分>600分自动通过，400-600分人工审核，<400分自动拒绝。'
      },
      {
        title: '反欺诈模型',
        description: '识别欺诈申请的模型',
        example: '某消费金融公司使用机器学习反欺诈模型，通过分析申请人的设备指纹、地理位置、申请行为等特征，识别出疑似团伙欺诈申请，欺诈识别率达到85%。'
      }
    ],
    relatedTerms: ['credit-score', 'anti-fraud']
  },
  {
    id: 'anti-fraud',
    name: '反欺诈',
    pinyin: 'fǎn qī zhà',
    english: 'Anti-Fraud',
    definition: '通过技术手段和业务规则识别和防范信贷欺诈行为的措施。包括身份核验、设备识别、行为分析、关联图谱等技术，防范虚假申请、冒名贷款、团伙欺诈等风险。',
    categoryId: 'risk',
    subCategoryId: 'risk-credit',
    scenarios: [
      {
        title: '人脸识别',
        description: '通过人脸识别验证身份真实性',
        example: '客户在线上申请贷款时，系统要求进行人脸识别。通过活体检测和人脸比对，确认申请人与身份证照片为同一人，防止冒名贷款。'
      },
      {
        title: '设备指纹',
        description: '通过设备信息识别欺诈风险',
        example: '系统检测到同一设备在1小时内提交了5份不同身份的贷款申请，触发反欺诈规则。经核实，该设备为中介代申请，5份申请均被拒绝。'
      }
    ],
    relatedTerms: ['risk-model', 'kyc']
  },
  // 风险控制术语 - 风险管理
  {
    id: 'kyc',
    name: 'KYC',
    pinyin: '了解你的客户',
    english: 'Know Your Customer',
    definition: '金融机构在与客户建立业务关系时，核实客户身份、了解客户交易目的和资金来源的尽职调查程序。是反洗钱和合规管理的基础要求。',
    categoryId: 'risk',
    subCategoryId: 'risk-management',
    scenarios: [
      {
        title: '开户KYC',
        description: '银行开户时的客户身份核实',
        example: '客户到银行开立账户，银行要求提供身份证、工作证明、居住证明等材料。银行核实客户身份信息，了解开户目的，评估风险等级，完成KYC流程后方可开户。'
      },
      {
        title: '持续尽职调查',
        description: '对存量客户的持续监控',
        example: '银行发现某客户账户近期频繁大额转账，与客户既往交易模式不符。银行启动加强型尽职调查，要求客户提供交易背景说明和相关证明材料。'
      }
    ],
    relatedTerms: ['aml', 'anti-fraud', 'credit-report']
  },
  {
    id: 'overdue',
    name: '逾期',
    pinyin: 'yú qī',
    english: 'Overdue / Delinquency',
    definition: '借款人未能在合同约定的还款日偿还贷款本息的行为。逾期会产生罚息，影响征信记录，严重逾期可能导致贷款提前到期和法律诉讼。',
    categoryId: 'risk',
    subCategoryId: 'risk-management',
    scenarios: [
      {
        title: '信用卡逾期',
        description: '信用卡未按时还款',
        example: '张先生信用卡账单日为每月5日，还款日为25日。本月账单1万元，他忘记还款，26日才想起来。产生逾期1天，银行收取违约金50元（最低还款额5%），并上报征信。'
      },
      {
        title: '贷款逾期分类',
        description: '按逾期天数的分类管理',
        example: '某银行将逾期贷款分为：M1（1-30天）、M2（31-60天）、M3（61-90天）、M4（91-120天）、M5（121-150天）、M6（151-180天）、M7（180天以上）。不同阶段采取不同的催收策略。'
      }
    ],
    relatedTerms: ['overdue-collection', 'bad-debt', 'repayment']
  },
  {
    id: 'bad-debt',
    name: '坏账',
    pinyin: 'huài zhàng',
    english: 'Bad Debt / Non-Performing Loan (NPL)',
    definition: '经过各种催收措施后仍无法收回，或预计无法收回的贷款。银行需对坏账计提减值准备，核销坏账会影响银行利润和资本充足率。',
    categoryId: 'risk',
    subCategoryId: 'risk-management',
    scenarios: [
      {
        title: '不良贷款认定',
        description: '银行对不良贷款的认定标准',
        example: '某借款人贷款逾期超过90天，银行将其贷款分类从"关注"下调为"次级"，认定为不良贷款。银行需计提25%的减值准备，并加强催收力度。'
      },
      {
        title: '贷款核销',
        description: '对确实无法收回的贷款进行核销',
        example: '某笔50万元贷款经过3年催收，借款人已失联且无可供执行财产。银行经审批后将该笔贷款核销，从利润中扣除损失，但不影响继续追偿的权利。'
      }
    ],
    relatedTerms: ['overdue', 'provision-coverage', 'loan-classification']
  },
  {
    id: 'provision-coverage',
    name: '拨备覆盖率',
    pinyin: 'bō bèi fù gài lǜ',
    english: 'Provision Coverage Ratio',
    definition: '银行贷款损失准备与不良贷款余额的比率，反映银行对贷款损失的弥补能力和风险抵御能力。监管要求拨备覆盖率不低于150%。',
    categoryId: 'risk',
    subCategoryId: 'risk-management',
    scenarios: [
      {
        title: '拨备计提',
        description: '银行按监管要求计提拨备',
        example: '某银行不良贷款余额100亿元，已计提贷款损失准备180亿元，拨备覆盖率180%。高于监管要求的150%，说明银行风险抵御能力较强。'
      },
      {
        title: '拨备覆盖率影响',
        description: '拨备覆盖率对银行利润的影响',
        example: '某银行为提高拨备覆盖率，增提50亿元贷款损失准备。虽然短期利润减少，但增强了风险抵御能力，获得监管认可和市场信心。'
      }
    ],
    relatedTerms: ['bad-debt', 'capital-adequacy']
  },
  // 贷后管理术语 - 催收管理
  {
    id: 'repayment-reminder',
    name: '还款提醒',
    pinyin: 'huán kuǎn tí xǐng',
    english: 'Repayment Reminder',
    definition: '在贷款还款日前通过短信、电话、APP推送等方式提醒借款人按时还款的服务。是贷后管理的第一道防线，有助于降低逾期率。',
    categoryId: 'post-loan',
    subCategoryId: 'post-loan-collection',
    scenarios: [
      {
        title: '短信提醒',
        description: '还款日前的短信通知',
        example: '银行在每月还款日前3天和前1天分别向借款人发送短信提醒："尊敬的客户，您的贷款将于X月X日扣款5000元，请确保账户余额充足。"'
      },
      {
        title: 'APP推送',
        description: '手机银行APP的还款提醒',
        example: '某银行APP在还款日前7天、3天、1天分别推送还款提醒，客户可直接在APP查看还款详情并一键还款，降低忘记还款导致的逾期。'
      }
    ],
    relatedTerms: ['overdue', 'overdue-collection']
  },
  {
    id: 'overdue-collection',
    name: '逾期催收',
    pinyin: 'yú qī cuī shōu',
    english: 'Overdue Collection',
    definition: '对已逾期贷款采取的催收措施，包括电话催收、短信催收、上门催收、法律诉讼等。根据逾期时间和金额采取不同的催收策略。',
    categoryId: 'post-loan',
    subCategoryId: 'post-loan-collection',
    scenarios: [
      {
        title: '电话催收',
        description: '通过电话联系逾期客户',
        example: '客户贷款逾期7天，催收人员通过电话联系客户，了解逾期原因，提醒还款后果。客户表示因出差忘记还款，承诺3天内还款。催收人员记录并安排跟进。'
      },
      {
        title: '委外催收',
        description: '将逾期案件委托给第三方催收公司',
        example: '某银行将逾期90天以上的案件委托给专业催收公司。催收公司按回款金额收取佣金，费率15%-30%。银行对催收行为进行监督，确保合规。'
      }
    ],
    relatedTerms: ['overdue', 'repayment-reminder', 'asset-preservation']
  },
  {
    id: 'asset-preservation',
    name: '资产保全',
    pinyin: 'zī chǎn bǎo quán',
    english: 'Asset Preservation',
    definition: '为防止贷款损失而采取的保护和处置抵押物、冻结账户、诉讼保全等措施。是不良贷款处置的重要手段，旨在最大限度保全银行债权。',
    categoryId: 'post-loan',
    subCategoryId: 'post-loan-collection',
    scenarios: [
      {
        title: '抵押物处置',
        description: '通过处置抵押物回收贷款',
        example: '借款人无力偿还200万元贷款，银行依法处置其抵押的房产。房产评估价250万元，经法院拍卖以220万元成交，扣除费用后银行收回200万元贷款本息。'
      },
      {
        title: '诉讼保全',
        description: '通过法律手段保全资产',
        example: '银行起诉逾期借款人，同时申请诉讼保全，冻结借款人银行账户和房产。法院裁定准予保全，防止借款人在诉讼期间转移资产。'
      }
    ],
    relatedTerms: ['overdue-collection', 'mortgage', 'bad-debt']
  },
  // 贷后管理术语 - 贷后操作
  {
    id: 'loan-restructuring',
    name: '贷款重组',
    pinyin: 'dài kuǎn chóng zǔ',
    english: 'Loan Restructuring',
    definition: '对出现还款困难的借款人，通过调整还款计划、延长期限、降低利率、减免部分本息等方式，帮助借款人恢复还款能力的措施。',
    categoryId: 'post-loan',
    subCategoryId: 'post-loan-operations',
    scenarios: [
      {
        title: '展期',
        description: '延长贷款还款期限',
        example: '某企业因疫情影响，经营困难，无力按时偿还100万元贷款。银行评估后同意将贷款展期6个月，期间仅支付利息，到期后偿还本金。'
      },
      {
        title: '债务重组',
        description: '对困难企业的债务重组',
        example: '某企业负债5000万元，经营陷入困境。银行牵头成立债权人委员会，通过债转股、减免利息、延长期限等方式进行债务重组，帮助企业恢复经营。'
      }
    ],
    relatedTerms: ['early-repayment', 'overdue']
  },
  {
    id: 'early-repayment',
    name: '提前还款',
    pinyin: 'tí qián huán kuǎn',
    english: 'Early Repayment / Prepayment',
    definition: '借款人在贷款到期前偿还部分或全部贷款的行为。部分银行会收取提前还款违约金，需根据贷款合同约定执行。',
    categoryId: 'post-loan',
    subCategoryId: 'post-loan-operations',
    scenarios: [
      {
        title: '提前还房贷',
        description: '提前偿还住房贷款',
        example: '赵先生房贷余额80万元，利率5%，剩余期限20年。他决定提前还款20万元，选择缩短年限方式。还款后贷款期限缩短5年，节省利息约15万元。'
      },
      {
        title: '提前还款违约金',
        description: '提前还款可能产生的费用',
        example: '某银行规定贷款发放后2年内提前还款需支付违约金，金额为提前还款本金的1%。客户提前还款50万元，需支付违约金5000元。'
      }
    ],
    relatedTerms: ['loan-restructuring', 'repayment']
  },
  {
    id: 'subrogation',
    name: '代偿',
    pinyin: 'dài cháng',
    english: 'Subrogation / Reimbursement',
    definition: '担保人或保险公司代替借款人向贷款机构偿还贷款的行为。代偿后，代偿方获得向借款人追偿的权利。常见于担保公司代偿和保险代偿。',
    categoryId: 'post-loan',
    subCategoryId: 'post-loan-operations',
    scenarios: [
      {
        title: '担保公司代偿',
        description: '担保公司代替借款人还款',
        example: '某企业贷款500万元逾期，担保公司根据担保合同向银行代偿500万元。代偿后，担保公司取得对企业的追偿权，通过法律手段向企业追讨欠款。'
      },
      {
        title: '履约保证保险',
        description: '保险公司代偿贷款',
        example: '借款人购买了履约保证保险，贷款逾期后保险公司向银行代偿30万元。保险公司随后向借款人追偿，借款人需偿还保险公司代偿金额及利息。'
      }
    ],
    relatedTerms: ['guarantee', 'overdue', 'asset-preservation']
  },
  // 合规与监管术语 - 反洗钱合规
  {
    id: 'aml',
    name: '反洗钱',
    pinyin: 'fǎn xǐ qián',
    english: 'Anti-Money Laundering (AML)',
    definition: '为预防和打击通过金融体系掩饰、隐瞒犯罪所得及其收益的行为而采取的一系列措施。金融机构需建立客户身份识别、交易记录保存、可疑交易报告等制度。',
    categoryId: 'compliance',
    subCategoryId: 'compliance-aml',
    scenarios: [
      {
        title: '可疑交易报告',
        description: '发现可疑交易需向监管部门报告',
        example: '某客户账户短期内频繁收到多笔小额转账，随后集中转出至境外账户。银行反洗钱系统自动预警，经分析认定为可疑交易，向人民银行提交可疑交易报告。'
      },
      {
        title: '大额交易报告',
        description: '大额现金交易的报告义务',
        example: '客户到银行存入现金20万元，超过5万元的大额现金交易报告标准。银行按规定登记客户身份信息，在系统中提交大额交易报告。'
      }
    ],
    relatedTerms: ['kyc-compliance', 'kyc']
  },
  {
    id: 'kyc-compliance',
    name: 'KYC合规',
    pinyin: 'KYC hé guī',
    english: 'KYC Compliance',
    definition: '金融机构按照监管要求，对客户进行身份识别、风险评估和持续监控的合规程序。包括客户身份识别、受益所有人识别、客户风险等级划分等。',
    categoryId: 'compliance',
    subCategoryId: 'compliance-aml',
    scenarios: [
      {
        title: '客户风险等级',
        description: '对客户进行风险等级划分',
        example: '银行根据客户职业、交易特征、所在地区等因素，将客户划分为低、中、高三个风险等级。高风险客户需加强尽职调查频率，每半年审核一次。'
      },
      {
        title: '受益所有人识别',
        description: '识别企业客户的最终受益人',
        example: '某公司申请开户，银行需识别持股25%以上的股东或对公司有实际控制权的人为受益所有人，并核实其身份信息，确保符合反洗钱要求。'
      }
    ],
    relatedTerms: ['kyc', 'aml']
  },
  {
    id: 'basel-accord',
    name: '巴塞尔协议',
    pinyin: 'bā sài ěr xié yì',
    english: 'Basel Accord',
    definition: '巴塞尔银行监管委员会制定的国际银行监管标准，主要包括资本充足率、流动性、杠杆率等要求。中国已实施巴塞尔协议III，对银行资本管理提出更高要求。',
    categoryId: 'compliance',
    subCategoryId: 'compliance-aml',
    scenarios: [
      {
        title: '资本充足率要求',
        description: '巴塞尔协议对资本充足率的要求',
        example: '根据巴塞尔协议III，银行核心一级资本充足率不低于5%，一级资本充足率不低于6%，总资本充足率不低于8%。加上储备资本和逆周期资本，系统重要性银行需达到11.5%。'
      },
      {
        title: '杠杆率要求',
        description: '巴塞尔协议对杠杆率的要求',
        example: '某银行总资产10万亿元，一级资本5000亿元，杠杆率为5%。巴塞尔协议III要求杠杆率不低于3%，该银行满足要求，但仍需控制资产扩张速度。'
      }
    ],
    relatedTerms: ['capital-adequacy']
  },
  // 合规与监管术语 - 监管要求
  {
    id: 'capital-adequacy',
    name: '资本充足率',
    pinyin: 'zī běn chōng zú lǜ',
    english: 'Capital Adequacy Ratio (CAR)',
    definition: '银行资本与其风险加权资产的比率，反映银行抵御风险的能力和资本充足程度。中国银保监会要求商业银行资本充足率不低于10.5%。',
    categoryId: 'compliance',
    subCategoryId: 'compliance-regulatory',
    scenarios: [
      {
        title: '资本管理',
        description: '银行资本充足率的管理',
        example: '某银行资本净额800亿元，风险加权资产8000亿元，资本充足率为10%。为满足监管要求（10.5%），银行需补充资本或控制风险资产增长。'
      },
      {
        title: '资本补充工具',
        description: '银行补充资本的方式',
        example: '某银行资本充足率接近监管红线，通过发行200亿元二级资本债补充资本。发行后资本充足率提升至12%，满足监管要求并留有缓冲空间。'
      }
    ],
    relatedTerms: ['provision-coverage', 'basel-accord']
  },
  {
    id: 'loan-classification',
    name: '贷款五级分类',
    pinyin: 'dài kuǎn wǔ jí fēn lèi',
    english: 'Five-Level Loan Classification',
    definition: '银行根据贷款的风险程度，将贷款分为正常、关注、次级、可疑和损失五类。后三类为不良贷款，需计提相应的减值准备。',
    categoryId: 'compliance',
    subCategoryId: 'compliance-regulatory',
    scenarios: [
      {
        title: '分类标准',
        description: '五级分类的具体标准',
        example: '某笔贷款逾期30天，借款人经营正常，分类为"关注"；逾期60天，分类为"次级"（不良）；逾期180天，分类为"可疑"（不良）；确认无法收回，分类为"损失"（不良）。'
      },
      {
        title: '分类调整',
        description: '贷款分类的动态调整',
        example: '某企业贷款原分类为"正常"，因行业下行导致经营恶化，银行将其下调为"关注"。后企业出现逾期，进一步下调为"次级"，计提25%减值准备。'
      }
    ],
    relatedTerms: ['bad-debt', 'provision-coverage', 'overdue']
  },
  // 金融科技术语 - 智能风控
  {
    id: 'big-data-risk',
    name: '大数据风控',
    pinyin: 'dà shù jù fēng kòng',
    english: 'Big Data Risk Control',
    definition: '利用大数据技术，整合多维度数据源（征信、社交、消费、行为等），通过机器学习算法建立风控模型，实现自动化的风险识别、评估和决策。',
    categoryId: 'fintech',
    subCategoryId: 'fintech-risk',
    scenarios: [
      {
        title: '多维度数据整合',
        description: '整合多种数据源进行风险评估',
        example: '某互联网银行在审批贷款时，除传统征信数据外，还分析申请人的电商消费记录、社交关系、手机使用行为等3000+维度数据，建立更全面的用户画像。'
      },
      {
        title: '实时风控决策',
        description: '毫秒级的实时风险决策',
        example: '用户在电商平台申请消费分期，系统在200毫秒内完成大数据风控审核：查询征信、分析消费行为、评估欺诈风险，实时返回审批结果。'
      }
    ],
    relatedTerms: ['risk-model', 'smart-approval']
  },
  {
    id: 'smart-approval',
    name: '智能审批',
    pinyin: 'zhì néng shěn pī',
    english: 'Smart Approval / Automated Underwriting',
    definition: '运用人工智能技术实现贷款审批流程的自动化，通过规则引擎和机器学习模型自动完成资料审核、风险评估和额度计算，大幅提高审批效率。',
    categoryId: 'fintech',
    subCategoryId: 'fintech-risk',
    scenarios: [
      {
        title: '秒批秒贷',
        description: '全自动化的快速审批',
        example: '某银行推出"秒批"信用贷款产品，客户在线提交申请后，系统自动调取征信、验证身份、评估风险、计算额度，30秒内完成审批并放款。'
      },
      {
        title: '人机协同审批',
        description: 'AI辅助人工审批',
        example: '对于复杂的企业贷款申请，智能审批系统先进行初步评估，标注风险点和关注事项，再由审批人员进行人工复核，提高审批质量和效率。'
      }
    ],
    relatedTerms: ['big-data-risk', 'risk-model']
  },
  // 金融科技术语 - 数字化服务
  {
    id: 'blockchain-notary',
    name: '区块链存证',
    pinyin: 'qū kuài liàn cún zhèng',
    english: 'Blockchain Notarization',
    definition: '利用区块链技术的不可篡改、可追溯特性，将信贷业务中的合同、凭证、交易记录等信息上链存储，确保数据真实性和法律效力。',
    categoryId: 'fintech',
    subCategoryId: 'fintech-digital',
    scenarios: [
      {
        title: '电子合同存证',
        description: '贷款合同的区块链存证',
        example: '借款人在线签署电子贷款合同后，合同哈希值上链存储至司法区块链。如发生纠纷，可作为电子证据提交法院，具有法律效力。'
      },
      {
        title: '交易流水存证',
        description: '关键交易的链上存证',
        example: '银行将每笔贷款的放款、还款、逾期等关键节点信息上链存证，形成完整的贷款生命周期记录，便于审计和监管检查。'
      }
    ],
    relatedTerms: ['e-contract', 'smart-collection']
  },
  {
    id: 'e-contract',
    name: '电子签约',
    pinyin: 'diàn zǐ qiān yuē',
    english: 'Electronic Contract Signing',
    definition: '通过电子签名技术在线签署合同的方式，具有与纸质合同同等的法律效力。采用数字证书、时间戳、电子签名等技术确保合同的真实性和完整性。',
    categoryId: 'fintech',
    subCategoryId: 'fintech-digital',
    scenarios: [
      {
        title: '在线贷款签约',
        description: '贷款全流程线上签约',
        example: '客户申请消费贷款，审批通过后通过手机银行APP进行电子签约。系统使用人脸识别验证身份，客户确认合同条款后电子签名，合同即时生效。'
      },
      {
        title: '多方电子签约',
        description: '涉及多方的电子签约',
        example: '担保贷款需要借款人、担保人、银行三方签约。通过电子签约平台，三方分别在不同地点完成身份验证和电子签名，合同自动归档。'
      }
    ],
    relatedTerms: ['blockchain-notary', 'smart-collection']
  },
  {
    id: 'smart-collection',
    name: '智能催收',
    pinyin: 'zhì néng cuī shōu',
    english: 'Smart Collection / AI-Powered Collection',
    definition: '运用人工智能技术优化催收策略和流程，通过智能外呼、催收评分、策略引擎等技术，实现精准催收、提高回款率、降低催收成本。',
    categoryId: 'fintech',
    subCategoryId: 'fintech-digital',
    scenarios: [
      {
        title: '智能外呼',
        description: 'AI机器人自动拨打催收电话',
        example: '某消费金融公司使用AI催收机器人，对M1阶段逾期客户进行自动外呼。机器人可识别客户意图，进行智能对话，引导客户还款。日均外呼量是人工的10倍。'
      },
      {
        title: '催收评分模型',
        description: '预测客户还款概率的模型',
        example: '银行使用催收评分模型对逾期客户进行分群，预测每类客户的还款概率和最佳催收时机。高还款概率客户采用温和提醒策略，低概率客户采用强力催收策略。'
      }
    ],
    relatedTerms: ['overdue-collection', 'big-data-risk', 'blockchain-notary']
  }
];

export function getTermById(id: string): Term | undefined {
  return terms.find(t => t.id === id);
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find(c => c.id === id);
}

export function getTermsByCategory(categoryId: string): Term[] {
  return terms.filter(t => t.categoryId === categoryId);
}

export function getTermsBySubCategory(categoryId: string, subCategoryId: string): Term[] {
  return terms.filter(t => t.categoryId === categoryId && t.subCategoryId === subCategoryId);
}

export function searchTerms(keyword: string): Term[] {
  const lower = keyword.toLowerCase();
  return terms.filter(t =>
    t.name.includes(keyword) ||
    t.english.toLowerCase().includes(lower) ||
    t.definition.includes(keyword) ||
    t.pinyin.includes(lower)
  );
}
