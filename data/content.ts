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
  title: string
  category: Category
  categoryLabel: string
  description: string
  tags: string[]
  resultChips?: string[]
  role?: string
  dates?: string
  stack: string[]
  github?: string
  summary: string[]
  sections: Section[]
}

export const site = {
  name: 'Siddhanth Panikar',
  title: 'Siddhanth Panikar | AI/ML student: models, systems, embedded',
  description:
    'Siddhanth Panikar is a Computer Science (AI & ML) student in Pune who studies language-model behavior and builds networked systems and embedded hardware. Projects include a mechanistic study of refusal in Qwen2.5-1.5B and a peer-assisted software distribution system at Accops.',
  coordinates: '18.52°N 73.86°E',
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
  eyebrow: ['Machine Learning and AI research', 'Python', 'Linux', 'AI & ML student'],
  headlineLines: [
    'I take things apart to see',
    'how they work: language models,',
    'networks and circuits.',
  ],
  subtext:
    "I'm Siddhanth, a Computer Science (AI & ML) student. I study how models behave, and I build the systems and hardware they run on.",
  primaryCta: { label: 'See the work', href: '/work' },
  secondaryCta: { label: 'GitHub', href: 'https://github.com/rafig0' },
  illustrationCaption: '',
  illustrationSubcaption: '',
  selectedWorkLabel: 'Selected work',
  selectedWorkHeading: 'Five projects across ML research, systems and embedded',
  experienceLabel: 'Experience',
  experienceHeading: 'Experience',
  certificationsLabel: 'Certifications',
  certificationsHeading: 'Certifications',
  closingLabel: 'Contact',
  closingHeading: 'Building something that needs a model, a server or a circuit?',
  closingSubtext:
    "I'm open to internships and research collaborations in AI/ML, embedded systems and infrastructure.",
  closingCta: 'Say hello',
}

export const experience = [
  {
    date: 'Jun 2026 – Jul 2026',
    title: 'Software Engineering Intern',
    org: 'Accops Systems Pvt. Ltd., Pune',
    detail:
      'Redesigned package delivery as a subnet-local Master/Follower system and deployed a four-service Docker stack to a production server.',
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
    detail: 'Coursework: AI & Machine Learning, Database Management Systems, Cybersecurity & Cyber Law.',
  },
]

export const certifications = [
  { name: 'Red Hat System Administration I', issuer: 'RH124' },
  { name: 'Foundations of Cybersecurity', issuer: 'Google' },
  { name: 'Django Web Framework', issuer: 'Meta' },
  { name: 'DevOps Mastery Specialization', issuer: 'KodeKloud' },
]

export const workIndex = {
  label: 'Work',
  heading: 'Projects 1–5',
  intro: 'Each project is documented with a figure, project details and open questions.',
  filters: ['All', 'Research', 'Systems', 'Embedded'] as const,
  alsoLabel: 'Also on GitHub:',
  also: [
    { label: 'Student-DBMS', href: 'https://github.com/rafig0/Student-DBMS' },
    {
      label: 'Ultrasonic-Motion-Light-and-Distance-Estimator',
      href: 'https://github.com/rafig0/Ultrasonic-Motion-Light-and-Distance-Estimator',
    },
  ],
  empty: 'No projects in this category yet.',
}

export const caseStudyLabels = {
  back: 'All projects',
  github: 'View on GitHub',
  next: 'Next project',
  stack: 'Stack',
  role: 'Role',
  illustrative: 'Fig., illustrative',
}

export const about = {
  label: 'About',
  heading: 'About Siddhanth Panikar',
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
    'Computer Science (AI & ML) student building practical AI tools, self-hosted systems, and smart hardware prototypes from scratch.',
  photo: {
    label: 'Portrait of Siddhanth Panikar',
    alt: 'Portrait of Siddhanth Panikar',
    src: '/images/siddhanth.jpg',
    aspect: '4 / 5',
    tilt: -1,
  } satisfies MountItem,
  illustrationCaption: '',
  illustrationSubcaption: '',
}

export const footer = {
  colophon: 'Interested in model interpretability, privacy-preserving vision, and systems that run on real hardware.',
  note: 'Language models, networked systems and embedded hardware.',
}

export const projects: Project[] = [
  {
    slug: 'refusal-autopsy',
    number: '01',
    title: 'Refusal Autopsy',
    category: 'Research',
    categoryLabel: 'Research / Interpretability',
    description:
      'A mechanistic study of refusal behavior in Qwen2.5-1.5B-Instruct, comparing a hook ablation with a curated LoRA adapter.',
    tags: ['Python', 'Qwen2.5-1.5B', 'LoRA'],
    resultChips: ['Harmful refusal 100% → 70% (hook ablation)', 'XSTest over-refusal 40% → 5% (LoRA)'],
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
        heading: 'Project details',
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
    title: 'Privacy-Preserving Fall Detection',
    category: 'Research',
    categoryLabel: 'Research / Computer vision',
    description:
      'Fall detection for elderly care from skeletal keypoints, without facial recognition or stored video footage.',
    tags: ['Python', 'MediaPipe Pose'],
    stack: ['Python', 'MediaPipe Pose'],
    github: 'https://github.com/rafig0/privacy-preserving-fall-detection',
    summary: [
      'A privacy-oriented fall-detection prototype built with Python, OpenCV, and MediaPipe Pose. It mirrors live webcam frames, estimates pose landmarks, and overlays their connections without saving footage. The prototype demonstrates pose visualization; fall classification and alerts are not yet implemented.',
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
        type: 'notes',
        heading: 'Pose-processing pipeline',
        items: [
          'OpenCV captures and mirrors each webcam frame. MediaPipe Pose estimates 33 body landmarks, and their connections are drawn over the camera image.',
          'The landmarks provide a compact input for activity analysis. This prototype stops at pose visualization; it does not analyze movement sequences, classify falls, or report detection accuracy.',
          'Frames are processed in memory rather than saved. The skeleton-only view is illustrative; pose connections are overlaid on the camera feed.',
        ],
      },
    ],
  },
  {
    slug: 'iv-bag-monitor',
    number: '04',
    title: 'IV Bag Monitoring & Alert System',
    category: 'Embedded',
    categoryLabel: 'Embedded / Healthcare',
    description:
      'Weight-based IV fluid monitoring with an ESP32, a load cell, an LCD readout and threshold-triggered alerts.',
    tags: ['ESP32', 'Load cell', 'Embedded C/C++'],
    stack: ['ESP32', 'Load Cell', 'Arduino', 'LCD', 'Embedded C/C++'],
    github: 'https://github.com/rafig0/IV-bag-monitoring-and-alert-system',
    summary: [
      'An ESP32-based monitor estimates remaining IV fluid from load-cell measurements, displays volume and percentage on an I2C LCD, and sounds a buzzer when the estimate reaches half of a 500 mL baseline. Its calibration and baseline are prototype values that need tuning for the specific setup.',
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
        heading: 'Project details',
        items: [
          'A strain-gauge load cell connects through an HX711 amplifier. At startup, the ESP32 tares the sensor, then averages ten readings and converts them to an estimated volume.',
          'The 16x2 I2C LCD displays estimated millilitres and percentage. At or below 50%, the buzzer runs an initial pulse sequence and repeats after 30 seconds while the alert remains active.',
          'The calibration factor, 500 mL baseline, and threshold are fixed prototype values that need tuning for the target sensor and bag. Alerts are local to the buzzer; Wi-Fi and MQTT notifications are not implemented.',
        ],
      },
    ],
  },
  {
    slug: 'homelab-nas',
    number: '05',
    title: 'Home Lab & NAS Server',
    category: 'Systems',
    categoryLabel: 'Systems / Self-hosting',
    description:
      'A repurposed Dell laptop running headless Ubuntu Server for local media streaming, network storage, and remote administration.',
    tags: ['Ubuntu Server', 'Jellyfin', 'Samba', 'SSH'],
    stack: ['Ubuntu Server 24.04 LTS', 'Jellyfin', 'Samba', 'OpenSSH', 'Linux'],
    github: 'https://github.com/rafig0/ubuntu-homelab-nas',
    summary: [
      'A Dell Inspiron 15-3567 repurposed as a headless Ubuntu Server. Jellyfin streams media locally, Samba provides LAN file sharing, and SSH supports remote administration.',
    ],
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
        heading: 'Project details',
        items: [
          'The server uses a Dell Inspiron 15-3567 with an Intel Core i3-6006U, 12 GB RAM, and 500 GB storage, running Ubuntu Server 24.04 LTS.',
          'Jellyfin streams media over the local network. Samba exposes the server storage as a share that can be mounted from Windows and other devices.',
          'The system runs headlessly. SSH enables remote administration, while hostname-based access makes the server reachable on the local network.',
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
    hardware: 'Dell Inspiron 15-3567 · i3-6006U · 12 GB RAM · 500 GB',
    services: [
      { key: 'ubuntu', label: 'Ubuntu Server 24.04 LTS', role: 'Base operating system for the headless home server.' },
      { key: 'samba', label: 'Samba', role: 'LAN file sharing for storage access across devices.' },
      { key: 'jellyfin', label: 'Jellyfin', role: 'Local media streaming server.' },
      { key: 'ssh', label: 'SSH', role: 'Remote administration over the local network.' },
    ],
    access: 'Headless · hostname-based access',
    hint: 'Hover or focus a service',
  },
}
