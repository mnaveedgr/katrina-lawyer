export type PageId = 'home' | 'about' | 'services' | 'blog' | 'contact';

export interface PracticeArea {
  id: string;
  title: string;
  category: 'criminal-traffic' | 'family-care' | 'civil-advisory';
  categoryLabel: string;
  summary: string;
  image: string;
  matters: string[];
  featured?: boolean;
}

export interface FrequentService {
  number: string;
  title: string;
  group: 'criminal' | 'court' | 'traffic';
  description: string;
}

export interface AwardBadge {
  title: string;
  subtitle: string;
  year: string;
  image?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  views: number;
  comments: number;
  likes: number;
  category: string;
  content: string[];
}

const asset = (file: string) => `${import.meta.env.BASE_URL}assets/aistudio/${file}`;

export const FIRM_CONTACT = {
  name: 'KF Lawyers Australia',
  principal: 'Katrina Favre',
  principalTitle: 'Principal Lawyer',
  phoneDisplay: '0434 255 922',
  phoneHref: 'tel:0434255922',
  email: 'katrina@kflawyers.com.au',
  headOffice: '1/299 Elizabeth Street, Sydney NSW 2000',
  headOfficeNote:
    'Across the road from the Downing Centre Court, and nearby to the Family Court of Australia, Central Court, and the Supreme Court of NSW.',
  offices: ['Sydney', 'Parramatta', 'Wollongong', 'Penrith', 'Newcastle'],
  facebookUrl: 'https://www.facebook.com',
  linkedinUrl: 'https://www.linkedin.com',
  heroImage: asset('hero_background_image_17168cb8.jpg'),
  logoMark: asset('3D_MOCKUP_f88c46d2.png'),
  courthousePortrait: asset('5b45b6_1a8f48dfdd7f46458524ef442916aa73_mv2_f175583a.png'),
  headshotPortrait: asset('5b45b6_608d9bca5b584562a78ec506f2bab37a_mv2_ba9b9a62.png'),
  womenInLawPortrait: asset('808079900_2074686120142290_2216677420860783097_n_2b2f03a6.jpg'),
  lawBooksImage: asset('5b45b6_b6dcf1d8cb9a497b8c907ca0b451c0df_mv2_ef40edb3.png'),
};

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'criminal-law',
    title: 'Criminal Law',
    category: 'criminal-traffic',
    categoryLabel: 'Criminal & Appellate',
    summary:
      'Strategic defence representation across Local, District, Supreme, and Court of Criminal Appeal jurisdictions in NSW and Commonwealth matters.',
    image: asset('handcuffs_201_edited_2bbb02d9.png'),
    featured: true,
    matters: [
      'Drug-related & importation offences',
      'Domestic violence & AVO proceedings',
      'Assault, robbery, murder & manslaughter',
      'Fraud, taxation & proceeds of crime',
      'Firearms offences & Crown appeals',
    ],
  },
  {
    id: 'family-law',
    title: 'Family Law',
    category: 'family-care',
    categoryLabel: 'Family & Federal Circuit',
    summary:
      'Dedicated advocacy and mediation in the Federal Circuit and Family Court of Australia for parenting, property pools, and spousal maintenance.',
    image: asset('family-law_edited_ba127448.png'),
    featured: true,
    matters: [
      'Parenting & relocation disputes',
      'Complex property & asset settlements',
      'Spousal maintenance & financial agreements',
      'Interstate & blended family litigation',
      'Collaborative mediation & resolution',
    ],
  },
  {
    id: 'traffic-law',
    title: 'Traffic Law',
    category: 'criminal-traffic',
    categoryLabel: 'Driving & Licence Defence',
    summary:
      'Protecting your licence, livelihood, and record across drink driving, drug driving, speeding appeals, and serious driving charges.',
    image: asset('Police_20Vehicle_edited_edited_edited_jp_0b227f0c.png'),
    matters: [
      'PCA / Drink & drug driving offences',
      'Licence suspension & habitual offender appeals',
      'Dangerous or negligent driving charges',
      'Section 10 non-conviction applications',
    ],
  },
  {
    id: 'wills-estates',
    title: 'Wills & Estates',
    category: 'civil-advisory',
    categoryLabel: 'Succession & Planning',
    summary:
      'Clear, enforceable estate planning, testamentary arrangements, and estate dispute representation tailored to family structures.',
    image: asset('Brainstorming20can20an_97ef9ec1.png'),
    matters: [
      'Wills & enduring powers of attorney',
      'Probate & letters of administration',
      'Family provision & contested estates',
    ],
  },
  {
    id: 'care-protection',
    title: 'Care & Protection',
    category: 'family-care',
    categoryLabel: 'Children’s Court NSW',
    summary:
      'Compassionate, rigorous representation for parents and carers navigating Children’s Court care and protection proceedings.',
    image: asset('Hand_20in_20hand_20with_20dad_edited_edi_271dd77b.png'),
    matters: [
      'Children’s Court care applications',
      'Restoration & contact proceedings',
      'Interagency case conferences & reviews',
    ],
  },
  {
    id: 'civil-claims',
    title: 'Civil Claims',
    category: 'civil-advisory',
    categoryLabel: 'Litigation & Equity',
    summary:
      'Practical advocacy in property disputes, defamation actions, equitable claims, and commercial or personal civil litigation.',
    image: asset('_edited_edited_1708fc72.png'),
    matters: [
      'Property & equitable claims',
      'Defamation & reputation disputes',
      'Contractual & debt recovery litigation',
    ],
  },
  {
    id: 'consultancy-services',
    title: 'Consultancy Services',
    category: 'civil-advisory',
    categoryLabel: 'Mediation & Advisory',
    summary:
      'Nationally Accredited Mediation and specialist strategic legal consultancy for cross-jurisdictional criminal and family matters.',
    image: asset('5b45b6_b6dcf1d8cb9a497b8c907ca0b451c0df_mv2_ef40edb3.png'),
    matters: [
      'Nationally Accredited Family Mediation',
      'Cross-over criminal & family strategy',
      'Early case assessment & legal opinions',
    ],
  },
];

export const FREQUENT_SERVICES: FrequentService[] = [
  {
    number: '01',
    title: 'Criminal Offences',
    group: 'criminal',
    description: 'Our team are highly experienced in dealing with all types of criminal offences.',
  },
  {
    number: '02',
    title: 'Criminal Defences',
    group: 'criminal',
    description: 'The law provides a number of defences to those charged with criminal offences.',
  },
  {
    number: '03',
    title: 'Bail Applications',
    group: 'court',
    description: 'We can apply for and submit bail applications in all jurisdictions.',
  },
  {
    number: '04',
    title: 'Traffic Offences',
    group: 'traffic',
    description: 'Have Sydney’s best traffic lawyers on your side when it matters most.',
  },
  {
    number: '05',
    title: 'Appeals',
    group: 'court',
    description:
      'A lost case does not necessarily mean all is lost. Our lawyers can advise you on your appeal prospects.',
  },
  {
    number: '06',
    title: 'Sentencing',
    group: 'court',
    description:
      'Our lawyers leave no stone unturned in giving your case the best chance of a reduced sentence.',
  },
  {
    number: '07',
    title: 'Mental Health Discharge',
    group: 'criminal',
    description:
      'Offenders who suffer from mental health disorders can sometimes apply for a mental health discharge.',
  },
  {
    number: '08',
    title: 'Withdrawing Charges',
    group: 'criminal',
    description:
      'One of the best outcomes is to have charges withdrawn, and our lawyers focus on this prior to the matter proceeding to Court.',
  },
  {
    number: '09',
    title: 'No Conviction (Section 10)',
    group: 'traffic',
    description:
      'Our lawyers have a strong track record in being able to help clients obtain a ‘no conviction’ result from their case.',
  },
];

export const AWARD_BADGES: AwardBadge[] = [
  {
    title: 'Lawyers Weekly Women in Law Awards',
    subtitle: 'Sole Practitioner of the Year Finalist',
    year: '2026',
    image: asset('808079900_2074686120142290_2216677420860783097_n_2b2f03a6.jpg'),
  },
  {
    title: 'Lawyers & Barristers Awards',
    subtitle: 'Katrina Favre — Family Lawyer Award',
    year: '2023',
    image: asset('5b45b6_d534b78bdece4a52a7af30008bdcc1c0_mv2_c5b38b31.png'),
  },
  {
    title: 'Lawyers Weekly Partner of the Year',
    subtitle: 'Finalist — Criminal Partner of the Year',
    year: '2023',
    image: asset('Image_14340__edited_ec5ebd0d.png'),
  },
  {
    title: 'Lawyers Weekly Partner of the Year',
    subtitle: 'Finalist — Family Law Partner of the Year',
    year: '2023',
    image: asset('Image_edited_3e972e8f.png'),
  },
  {
    title: 'Lawyers Weekly Partner of the Year',
    subtitle: 'Finalist — Criminal Law',
    year: '2022',
    image: asset('Finalists_Criminal-2022_9355__5294d74a.png'),
  },
  {
    title: 'Peacemakers Awards',
    subtitle: 'Finalist — Family Law Peacemaker of the Year',
    year: '2021',
    image: asset('Peacemaker-Finalist-Badge_edited_1217e76f.png'),
  },
  {
    title: "Doyle's Guide",
    subtitle: 'Criminal Law Rising Star',
    year: '2019',
    image: asset('Rising-Star-Crime-2019_3148__5180__08a30126.png'),
  },
];

export const RECOGNITION_HIGHLIGHTS: string[] = [
  'Finalist — Lawyers Weekly Partner of the Year Awards (Criminal & Family Law), 2021–2025',
  'Finalist — Lawyers Weekly Women in Law Awards (Sole Practitioner of the Year), 2021–2026',
  'Finalist — Lawyers Weekly 30 Under 30 Awards (Criminal & Family Law), 2021–2023',
  'Finalist — Peacemakers Awards (Family Law Peacemaker of the Year), 2021',
  "Voted Criminal Law Rising Star — Doyle's Guide, 2019",
  'Admitted to the Supreme Court of NSW and the High Court of Australia',
  'Member of the Law Society of NSW & Committee Member of Defence Lawyers NSW',
  'Nationally Accredited Mediator with the Australian Mediation Association',
];

export const KATRINA_BIO_PARAGRAPHS: string[] = [
  'At KF Lawyers Australia, there is a commitment and dedication to achieving individualised justice and best possible outcomes for clients. KF Lawyers is an elite criminal defence and family law firm in NSW founded by the experienced legal advocate and Principal Lawyer, Katrina Favre. She has been a finalist in the Lawyers Weekly Partner of the Year Awards for 2021 to 2025 in both criminal and family law, the Lawyers Weekly 30 Under 30 Awards for 2021 to 2023 for both criminal and family law, the Lawyers Weekly Women in Law Awards 2021 to 2026, the Peacemaker Awards for 2021, and also voted as a Criminal Law Rising Star in Doyle’s Guide.',
  'Katrina is admitted to practise as an Australian Lawyer in the Supreme Court of NSW and in the High Court of Australia. As such, Katrina appears in both State and Commonwealth Courts to represent clients. She is a member of the Law Society of NSW and also a Committee Member of the Defence Lawyers NSW association. Katrina is also a Nationally Accredited Mediator with the Australian Mediation Association.',
  'Throughout Katrina’s tertiary studies in law, she had a passion and interest in social justice issues. Since graduating from her degree of Bachelor of Laws with Honours, Katrina has enjoyed practising in areas of criminal, family and care and protection law. She has also represented clients in other civil matters such as property disputes, defamation and equitable claims. Many senior lawyers and barristers have been influential role models to Katrina and equipped her with the knowledge and skills she practises today to achieve just outcomes for her clients.',
  'Practising in both areas of criminal law and family law has enabled Katrina to deal with complex matters across both areas of law and achieve great results for clients who find themselves in emotional and stressful situations.',
  'Throughout Katrina’s career, she has assisted many clients charged with complex criminal offences, some of which had simultaneous or forthcoming Family Court proceedings for parenting and property disputes. Katrina has represented clients in drug-related matters, domestic violence-related matters, taxation offences, proceeds of crime, traffic matters, fraud, robberies, sexual and indecent assaults, murders and manslaughter, and firearms offences, amongst other offences. Furthermore, Katrina also appears in the Court of Criminal Appeal in NSW for defence appeals and defending clients in Crown appeals.',
  'Although Katrina practises as a criminal defence lawyer, she equally spends time in the Federal Circuit and Family Court of Australia for parenting, property, and spousal maintenance disputes. She has appeared for parties involved in litigation between States, blended families, and complex asset pools. Being an experienced advocate in many family law matters, Katrina appreciates the value of collaboration and mediation to try resolve disputes in a just and efficient manner. With a view to seeking to achieve the best possible outcome in as little time as possible, Katrina is quick to identify areas of dispute and develop a strategy that assists clients in achieving their end goals.',
  'To maximise individualised justice, Katrina believes it is essential to diligently and carefully pay attention to every detail of a case she handles. Katrina’s clients have been grateful to her taking the time to break down their case and explain the legal process.',
  'If you are seeking a dedicated legal representative with strong analytical and advocacy skills, and one who represents your case with passion and dedication, please contact Katrina at KF Lawyers Australia.',
];

export const JUSTFUND_COPY = {
  title: 'Flexible Legal Financing for Family Law Matters',
  body: 'KF Lawyers Australia has proudly partnered with JustFund to offer our clients greater financial independence, particularly through family law litigation funding. For some clients it can be a struggle to afford legal fees and disbursements, and limited access to funding sometimes means the settlement process stalls and clients get stuck. This partnership enables our clients to access the legal assistance they deserve to settle their family law matters and move on with their lives without the burden of immediate financial constraints.',
  points: [
    'Access dedicated funding for legal fees, counsel briefs, and expert valuation disbursements in family law property matters.',
    'Eliminate financial pressure during settlement negotiations so you are never forced into an unfair early compromise.',
    'Repayment is aligned with the resolution and settlement of your family law matter.',
  ],
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'family-law-amendment-2024',
    title: 'Changes to the Family Law Act 1975 for Financial Cases, commencing 10 June 2025',
    excerpt:
      'Overview: The Family Law Amendment Act 2024 (Cth) introduces significant reforms to the Family Law Act 1975 for property and financial proceedings...',
    author: 'Katrina Favre',
    date: 'Mar 2, 2025',
    readTime: '14 min read',
    views: 381,
    comments: 6,
    likes: 3,
    category: 'Family Law',
    content: [
      'The Family Law Amendment Act 2024 (Cth) (the Amendment Act) introduces landmark structural changes to how the Federal Circuit and Family Court of Australia assesses property settlements and financial orders commencing 10 June 2025.',
      'For the first time, the legislation codifies the decision-making framework established by case law into clear statutory steps: identifying all existing legal and equitable property interests and liabilities, assessing each party’s financial and non-financial contributions, evaluating current and future circumstances, and ensuring any proposed order is just and equitable.',
      'Crucially, the reforms explicitly require the Court to consider the economic impact of family violence when assessing both past contributions and future needs—including circumstances where coercive control, financial abuse, or family violence affected a party’s ability to earn income, accumulate superannuation, or retain assets.',
      'The Amendment Act also introduces specific provisions governing companion animals (pets) in property proceedings, clarifying the factors the Court may weigh when determining who retains ownership rather than treating pets purely as chattels.',
      'If you are currently negotiating a property settlement or preparing to file financial proceedings, early tailored legal advice ensures your disclosure, asset pool valuation, and contribution evidence align with the statutory framework.',
    ],
  },
  {
    id: 'fcfcoa-merger-2021',
    title: 'The Family Court and Federal Circuit Court of Australia Merger',
    excerpt:
      'On 23 February 2021, the Federal Parliament passed the Federal Circuit and Family Court of Australia Act 2020 (Cth) unifying family jurisdiction...',
    author: 'Katrina Favre',
    date: 'Aug 29, 2021',
    readTime: '4 min read',
    views: 158,
    comments: 0,
    likes: 4,
    category: 'Court Reform',
    content: [
      'On 23 February 2021, the Federal Parliament passed the Federal Circuit and Family Court of Australia Act 2020 (Cth) (“the Act”), bringing together the Family Court of Australia and the Federal Circuit Court of Australia under a unified administrative structure known as the Federal Circuit and Family Court of Australia (FCFCOA).',
      'Operating through Division 1 (continuing the specialist appellate and complex trial jurisdiction of the former Family Court) and Division 2 (handling the vast majority of first-instance family law and general federal filings), the merged Court introduced a single point of entry, harmonised rules, and stronger pre-action compliance requirements.',
      'Under the Central Practice Direction, parties are expected to genuinely attempt dispute resolution—including mediation and early financial disclosure—before seeking judicial determination, unless urgency or family safety exemptions apply.',
      'For clients navigating parenting or property matters, structured preparation prior to filing significantly improves both time-to-resolution and cost predictability.',
    ],
  },
  {
    id: 'the-lighthouse-project',
    title: 'The Lighthouse Project',
    excerpt:
      'There are hundreds, if not thousands, of families applying to the Family Court of Australia and Federal Circuit Court of Australia for parenting orders...',
    author: 'Katrina Favre',
    date: 'Jan 30, 2021',
    readTime: '2 min read',
    views: 103,
    comments: 1,
    likes: 3,
    category: 'Parenting & Safety',
    content: [
      'There are hundreds, if not thousands, of families applying to the Family Court of Australia and Federal Circuit Court of Australia for parenting orders each year where family safety, domestic violence, substance misuse, or mental health risks are present.',
      'The Lighthouse Project was established to screen parenting applications at the earliest possible stage through a confidential risk-screening process—Family DOORS Triage—so high-risk matters are identified immediately rather than waiting months for a first return date.',
      'Matters identified as carrying heightened safety risks are triaged into the specialist Evatt List, where dedicated judges, registrars, and family consultants closely manage proceedings with trauma-informed safeguards.',
      'Lower-risk matters are directed promptly toward appropriate mediation and dispute resolution pathways, ensuring court resources protect vulnerable families while helping others resolve arrangements efficiently.',
    ],
  },
];

export const DISCLAIMER_TEXT =
  'This information is intended to provide a general guide to the law. It should not be relied on as legal advice and it is recommended that you contact KF Lawyers to obtain tailored advice about your particular situation. The information stated is correct as at the date it has been published, and it may be amended from time to time. We disclaim all liability in respect to actions taken or not taken based on any or all the contents of this site to the fullest extent permitted by law. Do not act or refrain from acting upon this information without seeking professional legal counsel.';
