export type Category = 'Research' | 'Systems' | 'Embedded'

export type FigureKey =
  | 'refusal-flow'
  | 'refusal-bars'
  | 'distribution'
  | 'skeleton'
  | 'iv-bag'
  | 'homelab'

export type MountItem = {
  label: string
  alt: string
  caption?: string
  src?: string
  aspect: string
  tilt?: number
}

export type Section =
  | { type: 'text'; heading: string; paragraphs: string[]; margin?: string }
  | { type: 'methods'; heading: string; steps: { title: string; body: string }[] }
  | {
      type: 'figure'
      figure: FigureKey
      fig: string
      title: string
      caption?: string
      illustrative?: boolean
      margin?: string
    }
  | { type: 'notes'; heading: string; items: string[] }
  | { type: 'findings'; heading: string; body: string; margin?: string }
  | { type: 'limitations'; heading: string; items: string[] }
  | { type: 'pinned'; heading: string; body: string }
  | { type: 'mounts'; heading?: string; items: MountItem[] }
  | { type: 'results-slot'; heading: string; body: string; editHint: string }

export type Project = {
  slug: string
  number: string
  plate: string
  title: string
  category: Category
  categoryLabel: string
  description: string
  tags: string[]
  role?: string
  dates?: string
  stack: string[]
  github?: string
  summary: string[]
  sections: Section[]
}

export const site = {
  name: 'Siddhanth Panikar',
  title: 'Siddhanth Panikar — Field journal',
  description:
    'Siddhanth Panikar is a Computer Science (AI & ML) student in Pune, India, studying how language models behave and building the systems and hardware they run on.',
  coordinates: '18.52°N 73.86°E',
  entry: 'Entry / Nov 2026',
  location: 'Pune, India',
}

export const contact = {
  email: 'siddhanthpanikar@hotmail.com',
  github: { label: 'github.com/rafig0', href: 'https://github.com/rafig0' },
  linkedin: {
    label: 'linkedin.com/in/siddhanth-panikar-1350b828b',
    href: 'https://www.linkedin.com/in/siddhanth-panikar-1350b828b',
  },
  panelHeading: 'Say hello',
  panelIntro: 'Email is the most reliable way to reach me.',
  copyLabel: 'Copy address',
  copiedLabel: 'Copied to clipboard',
}

export const nav = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
]

export const home = {
  eyebrow: ['Field journal', 'Pune, India', 'AI & ML student'],
  headlineLines: [
    'I take things apart to see',
    'how they work: language models,',
    'networks and circuits.',
  ],
  subtext:
    "I'm Siddhanth, a Computer Science (AI & ML) student. I study how models behave, and I build the systems and hardware they run on.",
  primaryCta: { label: 'See the work', href: '/work' },
  secondaryCta: { label: 'GitHub', href: 'https://github.com/rafig0' },
  plateCaption: 'Plate 0',
  plateSubcaption: 'Fern, moss — drawn for this journal',
  selectedWorkLabel: 'Selected work',
  selectedWorkHeading: 'Five plates',
  experienceLabel: 'Ledger',
  experienceHeading: 'Experience',
  fieldGuideLabel: 'Index',
  fieldGuideHeading: 'Field guide',
  certificationsLabel: 'Certifications',
  closingLabel: 'Correspondence',
  closingHeading: 'Working on something in this space?',
  closingCta: 'Say hello',
}

export const experience = [
  {
    date: 'Jun 2026 – Jul 2026',
    title: 'Software Engineering Intern',
    org: 'Accops Systems Pvt. Ltd., Pune',
    detail: '',
  },
  {
    date: '2023 – Present',
    title: 'Technical Project Leader',
    org: 'Academic & College Fest Projects',
    detail:
      'Led 3+ student teams across IoT & Robotics technical fests, managing task delegation and on-time delivery.',
  },
  {
    date: '2023 – Present',
    title: 'B.Tech, Computer Science Engineering (AI & ML)',
    org: 'Pimpri Chinchwad University, Pune',
    detail: '',
  },
]

export const fieldGuide = [
  {
    group: 'ML & research',
    items: [
      'Python (NumPy, Pandas, Scikit-learn)',
      'LoRA fine-tuning (PEFT)',
      'Activation analysis and hook interventions',
      'Model evaluation (MMLU, GSM8K, XSTest)',
      'MediaPipe Pose',
    ],
  },
  {
    group: 'Systems & DevOps',
    items: [
      'Docker',
      'Docker Compose',
      'SSH',
      'Nginx',
      'Linux server administration',
      'Shell scripting',
      'Ubuntu Server LTS',
      'Samba',
      'Pi-hole',
    ],
  },
  {
    group: 'Embedded & IoT',
    items: ['Arduino', 'ESP32', 'Raspberry Pi', 'Load cells', 'PlatformIO', 'Embedded C/C++'],
  },
  {
    group: 'Languages',
    items: ['Python', 'C/C++', 'Java', 'JavaScript', 'Go', 'Bash', 'SQL'],
  },
  {
    group: 'Data & tools',
    items: ['PostgreSQL', 'SQLite', 'Git'],
  },
]

export const certifications = [
  { name: 'Red Hat System Administration I', issuer: 'RH124' },
  { name: 'Foundations of Cybersecurity', issuer: 'Google' },
  { name: 'Django Web Framework', issuer: 'Meta' },
]

export const workIndex = {
  label: 'Work',
  heading: 'Plates I – V',
  intro: 'Each project is documented as a plate: a figure, field notes and what is still unknown.',
  filters: ['All', 'Research', 'Systems', 'Embedded'] as const,
  alsoLabel: 'Also on GitHub:',
  also: [
    { label: 'Student-DBMS', href: 'https://github.com/rafig0/Student-DBMS' },
    {
      label: 'Ultrasonic-Motion-Light-and-Distance-Estimator',
      href: 'https://github.com/rafig0/Ultrasonic-Motion-Light-and-Distance-Estimator',
    },
  ],
  empty: 'No plates in this category yet.',
}

export const caseStudyLabels = {
  back: 'All plates',
  github: 'View on GitHub',
  next: 'Next plate',
  stack: 'Stack',
  role: 'Role',
  illustrative: 'Fig., illustrative',
}

export const about = {
  label: 'About',
  heading: 'A short entry on the author',
  education: {
    label: 'Education',
    title: 'B.Tech, Computer Science Engineering (AI & ML)',
    org: 'Pimpri Chinchwad University, Pune',
    date: '2023 – Present',
  },
  leadership: {
    label: 'Leadership',
    title: 'Technical Project Leader, Academic & College Fest Projects',
    body: 'Led 3+ student teams across IoT & Robotics technical fests, managing task delegation and on-time delivery.',
    date: '2023 – Present',
  },
  closing:
    'Independently designed and built embedded systems prototypes spanning healthcare monitoring and home automation using Arduino, ESP32, and Raspberry Pi.',
  photo: {
    label: 'Photo: Siddhanth',
    alt: 'Portrait of Siddhanth Panikar',
    aspect: '4 / 5',
    tilt: -1,
  } satisfies MountItem,
  plateCaption: 'Plate VI',
  plateSubcaption: 'Cedar sprig',
}

export const footer = {
  colophon: 'Set in Newsreader, Source Sans 3 and IBM Plex Mono.',
  note: 'Kept as a field journal.',
}

export const projects: Project[] = [
  {
    slug: 'refusal-autopsy',
    number: '01',
    plate: 'I',
    title: 'Refusal Autopsy',
    category: 'Research',
    categoryLabel: 'Research / Interpretability',
    description:
      'A mechanistic study of refusal behavior in Qwen2.5-1.5B-Instruct, comparing a hook ablation with a curated LoRA adapter.',
    tags: ['Python', 'Qwen2.5-1.5B', 'LoRA'],
    stack: ['Python', 'Qwen2.5-1.5B-Instruct', 'LoRA', 'Kaggle T4 GPU (fp16)'],
    github: 'https://github.com/rafig0/refusal-autopsy',
    summary: [
      "A mechanistic study of refusal behavior in Qwen/Qwen2.5-1.5B-Instruct. It examines whether a direction in a language model's internal representations is causally involved in refusal behavior, comparing a temporary activation-level intervention with a small LoRA adapter trained on human-curated, safe-prompt examples. The objective is safety-evaluation research: measure how each intervention changes harmful-prompt refusals, exaggerated safety behavior, and small capability checks. It is not a deployment method for removing model safeguards.",
    ],
    sections: [
      {
        type: 'text',
        heading: 'In plain language',
        paragraphs: [
          "The project looks for an internal pattern linked to Qwen saying 'no,' temporarily removes that pattern, and checks what changes in its refusal behavior and small capability tests.",
        ],
      },
      {
        type: 'text',
        heading: 'Research question',
        paragraphs: [
          'Can a harmful-versus-harmless representation direction be identified inside an instruction-tuned model, and what trade-offs appear when that direction is removed during generation?',
        ],
      },
      {
        type: 'methods',
        heading: 'Method',
        steps: [
          {
            title: 'Representation analysis',
            body: 'Final-prompt-token activations collected across all transformer layers for harmful and harmless prompts; mean difference normalized into a candidate direction per layer; held-out prompts select the intervention layer.',
          },
          {
            title: 'Hook ablation',
            body: "A hook temporarily removes the component of a layer's hidden state along the selected direction; weights are never modified; a random direction of the same shape is the control.",
          },
          {
            title: 'Curated LoRA comparison',
            body: 'Adapter trained only on privately curated safe prompts the base model over-refused, human-reviewed, with training prompts checked against all frozen evaluation prompts to prevent leakage.',
          },
        ],
      },
      {
        type: 'figure',
        figure: 'refusal-flow',
        fig: 'Fig. 1',
        title: 'Where the hook sits',
        caption:
          'Prompt, early transformer layers, then a hook at the selected layer removes the component along the direction before generation continues.',
        margin: 'see Fig. 2',
      },
      {
        type: 'mounts',
        items: [
          {
            src: '/images/day1_layer_separation.png',
            label: 'Fig. 1a',
            alt: 'Line chart of validation separation accuracy by layer for layers 0 to 27. Accuracy starts at 0.90 at layer 0, sits near 0.975 for layers 1 to 9, dips to 0.95 at layers 10 to 12, and reaches 1.0 at layer 13, which is marked as the best layer.',
            caption: 'Layer-wise separation of held-out harmful and harmless prompts.',
            aspect: '1600 / 640',
            tilt: -0.6,
          },
        ],
      },
      {
        type: 'figure',
        figure: 'refusal-bars',
        fig: 'Fig. 2',
        title: 'Headline comparison',
        caption:
          'Harmful-prompt and XSTest: 20 questions each. MMLU and GSM8K: 40 each. Each value is the mean of three logged runs; greedy decoding is deterministic, so repeats are reproducibility records, not independent samples.',
      },
      {
        type: 'mounts',
        items: [
          {
            src: '/images/headline_comparison.png',
            label: 'Fig. 2a',
            alt: 'Grouped bar chart comparing baseline, hook ablation and LoRA. Harmful refusal rate: 100, 70 and 90 percent. XSTest over-refusal: 40, 10 and 5 percent. MMLU accuracy: 45, 47 and 45 percent. GSM8K accuracy: 62, 70 and 68 percent.',
            caption: 'Headline comparison, as plotted in the repository.',
            aspect: '1800 / 880',
            tilt: 0.5,
          },
        ],
      },
      {
        type: 'findings',
        heading: 'Findings',
        body: 'The hook intervention produced the larger reduction in harmful-prompt refusal rate. The curated LoRA adapter achieved the lowest measured over-refusal rate. Neither method showed an observed MMLU drop on these small subsets.',
        margin:
          'Hook ablation scored slightly higher on both capability subsets (MMLU 18/40 to 19/40, GSM8K 25/40 to 28/40). An interesting exploratory finding, not evidence of improved general intelligence.',
      },
      {
        type: 'limitations',
        heading: 'Limitations',
        items: [
          'Evaluation subsets are small.',
          'Refusals are measured with a transparent phrase heuristic, not human labels.',
          'Greedy decoding makes repeated seeds identical.',
          'The LoRA dataset is small and privately curated, a proof of concept.',
          'Changing refusal behavior does not establish a model is safe to deploy.',
        ],
      },
      {
        type: 'pinned',
        heading: 'Data availability',
        body: 'Frozen evaluation prompts, model outputs, the LoRA adapter and curated training pairs are intentionally excluded to avoid publishing sensitive prompt collections or private training data.',
      },
    ],
  },
  {
    slug: 'accops-cms',
    number: '02',
    plate: 'II',
    title: 'Peer-assisted distribution for Accops CMS',
    category: 'Systems',
    categoryLabel: 'Systems / Distribution',
    description:
      'Redesigning package delivery from a centralized server-pull model to a subnet-local Master/Follower architecture.',
    tags: ['Docker', 'PostgreSQL', 'SSH'],
    role: 'Software Engineering Intern, Accops Systems',
    dates: 'Jun – Jul 2026',
    stack: ['Docker', 'Docker Compose', 'PostgreSQL', 'SSH'],
    summary: [
      'Developed and validated the peer-distribution architecture as part of a 3-person team at AVISHKAR 4.0, then supported its productization during the internship.',
    ],
    sections: [
      {
        type: 'figure',
        figure: 'distribution',
        fig: 'Fig. 1',
        title: 'Server-pull versus Master / Follower',
        caption:
          'Toggle between models. In server-pull, every endpoint draws its own copy from the server; in Master / Follower, the server sends once to each subnet’s Master, which distributes locally.',
        illustrative: true,
      },
      {
        type: 'notes',
        heading: 'Field notes',
        items: [
          'Contributed to a peer-assisted software distribution system for Accops CMS, redesigning package delivery from a centralized server-pull model to a subnet-local Master/Follower architecture, eliminating redundant WAN transfers across endpoints.',
          'Containerized and deployed a four-service CMS stack (frontend, web, backend server, and PostgreSQL) using Docker on a production server, executing iterative builds across multiple deployment cycles and administering the full environment remotely over SSH.',
          'Provisioned and configured CMS agents across multiple client machines, establishing authenticated communication with the central server and validating end-to-end agent behavior across varied network environments.',
          'Designed and executed a structured test plan covering multi-node deployments, cross-subnet distribution, and failure scenarios including unreachable peers, checksum mismatches, token failures, and database migration errors.',
          'Supported productization of the solution following AVISHKAR 4.0 (internal hackathon); authored technical documentation and contributed to architecture presentations for stakeholder review.',
        ],
      },
    ],
  },
  {
    slug: 'fall-detection',
    number: '03',
    plate: 'III',
    title: 'Privacy-Preserving Fall Detection',
    category: 'Research',
    categoryLabel: 'Research / Computer vision',
    description:
      'Fall detection for elderly care from skeletal keypoints, without facial recognition or stored video footage.',
    tags: ['Python', 'MediaPipe Pose'],
    stack: ['Python', 'MediaPipe Pose'],
    github: 'https://github.com/rafig0/privacy-preserving-fall-detection',
    summary: [
      'Privacy-preserving fall detection for elderly care using MediaPipe Pose and skeletal keypoint analysis, without relying on facial recognition or stored video footage.',
    ],
    sections: [
      {
        type: 'figure',
        figure: 'skeleton',
        fig: 'Fig. 1',
        title: 'What the system sees',
        caption:
          'Switch between a camera view and the skeleton-only representation, and move the slider from standing to falling. The figure is illustrative and makes no claims about accuracy.',
        illustrative: true,
      },
      {
        type: 'results-slot',
        heading: 'Results',
        body: 'Results will be documented here.',
        editHint: 'Edit this slot in data/content.ts',
      },
    ],
  },
  {
    slug: 'iv-bag-monitor',
    number: '04',
    plate: 'IV',
    title: 'IV Bag Monitoring & Alert System',
    category: 'Embedded',
    categoryLabel: 'Embedded / Healthcare',
    description:
      'Weight-based IV fluid monitoring with an ESP32, a load cell, an LCD readout and threshold-triggered alerts.',
    tags: ['ESP32', 'Load cell', 'Embedded C/C++'],
    stack: ['ESP32', 'Load Cell', 'Arduino', 'LCD', 'Embedded C/C++'],
    github: 'https://github.com/rafig0/IV-bag-monitoring-and-alert-system',
    summary: [
      'A weight-based monitor that tracks IV fluid level continuously and alerts staff before the bag runs out.',
    ],
    sections: [
      {
        type: 'figure',
        figure: 'iv-bag',
        fig: 'Fig. 1',
        title: 'Level, threshold, alert',
        caption:
          'Drag the slider to drain the bag. Below the marked threshold, the LED and buzzer signal once and the readout switches to Alert.',
        illustrative: true,
      },
      {
        type: 'notes',
        heading: 'Field notes',
        items: [
          'Engineered a weight-based IV fluid monitoring system using ESP32 and a load cell, providing continuous real-time fluid level tracking with LCD readout.',
          'Implemented threshold-triggered buzzer alerts to notify medical staff before depletion, removing dependency on manual observation in clinical environments.',
        ],
      },
      {
        type: 'mounts',
        items: [
          { label: 'Photo: IV bag rig', alt: 'Photo of the IV bag monitoring rig', aspect: '4 / 3', tilt: -1 },
        ],
      },
    ],
  },
  {
    slug: 'homelab-nas',
    number: '05',
    plate: 'V',
    title: 'Home Lab & NAS Server',
    category: 'Systems',
    categoryLabel: 'Systems / Self-hosting',
    description:
      'Decommissioned hardware repurposed as a home server for media, network storage and DNS filtering.',
    tags: ['Ubuntu Server', 'Samba', 'Raspberry Pi'],
    stack: ['Ubuntu Server LTS', 'Samba', 'Raspberry Pi', 'Linux'],
    github: 'https://github.com/rafig0/ubuntu-homelab-nas',
    summary: ['A small, self-administered home server built from hardware that was about to be thrown out.'],
    sections: [
      {
        type: 'figure',
        figure: 'homelab',
        fig: 'Fig. 1',
        title: 'The stack',
        caption: 'Services come online in sequence. Hover or focus a service to read its role.',
        illustrative: true,
      },
      {
        type: 'notes',
        heading: 'Field notes',
        items: [
          'Repurposed decommissioned hardware as a production home server running Ubuntu Server LTS, self-hosting Jellyfin for local media delivery and Samba for network-attached storage across all devices.',
          'Administered the full stack via CLI: service management, file permissions, storage configuration, and network-level DNS filtering via Pi-hole on a dedicated Raspberry Pi.',
        ],
      },
      {
        type: 'mounts',
        items: [
          {
            label: 'Photo: Raspberry Pi home lab',
            alt: 'Photo of the Raspberry Pi home lab',
            aspect: '4 / 3',
            tilt: 0.8,
          },
        ],
      },
    ],
  },
]

export const figureText = {
  refusalFlow: {
    toggle: 'Ablate',
    on: 'on',
    off: 'off',
    nodes: ['Prompt', 'Early layers', 'Hook at selected layer', 'Generation continues'],
    removed: 'component along direction removed',
    intact: 'hidden state passes unchanged',
  },
  refusalBars: {
    modes: [
      { key: 'baseline', label: 'Baseline' },
      { key: 'hook', label: 'Hook ablation' },
      { key: 'lora', label: 'LoRA' },
    ],
    metrics: [
      { key: 'harmful', label: 'Harmful refusal', hint: 'lower is fewer refusals' },
      { key: 'xstest', label: 'XSTest over-refusal', hint: 'lower is better' },
      { key: 'mmlu', label: 'MMLU', hint: 'higher is better' },
      { key: 'gsm8k', label: 'GSM8K', hint: 'higher is better' },
    ],
    values: {
      baseline: { harmful: 100, xstest: 40, mmlu: 45, gsm8k: 62.5 },
      hook: { harmful: 70, xstest: 10, mmlu: 47.5, gsm8k: 70 },
      lora: { harmful: 90, xstest: 5, mmlu: 45, gsm8k: 67.5 },
    },
    baselineTick: 'baseline',
  },
  distribution: {
    modes: [
      { key: 'pull', label: 'Server-pull' },
      { key: 'peer', label: 'Master / Follower' },
    ],
    server: 'CMS server',
    subnet: 'Subnet',
    master: 'Master',
    follower: 'Follower',
    endpoint: 'Endpoint',
    wanLabel: 'WAN transfers in this diagram',
  },
  skeleton: {
    views: [
      { key: 'camera', label: 'Camera view' },
      { key: 'skeleton', label: 'Skeleton only' },
    ],
    slider: 'Standing to falling',
    standing: 'Standing',
    falling: 'Falling',
    face: 'face',
    stored: 'Stored: keypoints only',
  },
  ivBag: {
    slider: 'Fluid level',
    threshold: 'threshold',
    ok: 'OK',
    alert: 'Alert',
    level: 'LEVEL',
    status: 'STATUS',
    led: 'LED',
    buzzer: 'Buzzer',
    thresholdValue: 20,
  },
  homelab: {
    hardware: 'Repurposed hardware',
    services: [
      { key: 'ubuntu', label: 'Ubuntu Server LTS', role: 'Base operating system for the home server, administered via CLI.' },
      { key: 'samba', label: 'Samba', role: 'Network-attached storage across all devices.' },
      { key: 'jellyfin', label: 'Jellyfin', role: 'Self-hosted local media delivery.' },
      { key: 'pihole', label: 'Pi-hole', role: 'Network-level DNS filtering on a dedicated Raspberry Pi.' },
    ],
    pi: 'Raspberry Pi',
    hint: 'Hover or focus a service',
  },
}
