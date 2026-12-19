export const profile = {
  name: "Uzondu Henry Okeke",
  title: "MSc Researcher in Electrical Engineering",
  university: "University of Electronic Science and Technology of China (UESTC)",
  email: "okekenice10@gmail.com",
  phone: "+86 191 0289 4623",
  location: "Chengdu, Sichuan, China",
  linkedin: "https://linkedin.com/in/uzondu-henry-okeke",
  tagline:
    "Developing safe and uncertainty-aware learning and control methods for renewable-rich power systems; seeking fully funded PhD opportunities beginning in 2027.",
  profileImage: "./profile.png",
  cvUrl: "./Uzondu_Henry_Okeke_Academic_CV.pdf",
};

export const researchInterests = [
  "Safe & Meta-Reinforcement Learning",
  "Microgrid Restoration & Resynchronisation",
  "Probabilistic & Physics-Informed Forecasting",
  "Decision-Aware Forecasting",
  "Optimisation Under Uncertainty",
  "Electric Vehicles & BESS Aggregation",
  "Renewable-Rich Power Systems",
  "Grid Resilience & Digital Twins",
  "Low-Carbon Energy Systems",
  "CCUS Process Control",
];

export const education = [
  {
    degree: "MSc, Electrical Engineering",
    institution: "University of Electronic Science and Technology of China (UESTC), Chengdu, China",
    year: "Sept 2025 – Expected June 2027",
    details: [
      "MSc thesis: safe learning and optimisation for multi-microgrid resynchronisation combined with frequency-secured restoration, within renewable-rich power-system operation.",
      "GPA: 3.69/4.00; Average score: 83.80/100.",
      "Power System Operation and Control (90.6); Numerical Analysis (88.5); Optimization Methods and Applications (86.0); Stochastic Processes and Applications (79.5); Electricity Market (78.5).",
    ],
  },
  {
    degree: "BEng, Electrical & Electronics Engineering",
    institution: "Abia State University, Uturu, Abia State, Nigeria",
    year: "Oct 2016 – Sept 2021",
    details: [
      "CGPA: 4.13/5.00, Second Class Upper Division; Final-year GPA: 4.13/5.00.",
      "Power System Analysis, Planning & Protection (A); Power Electronics & Devices (A); Control System Engineering (A); Energy Studies (A); Engineering Mathematics IV (A); Instrumentation & Measurement (A); Programming & Statistics (B).",
    ],
  },
];

export const publications = [
  {
    type: "journal",
    title: "Post-Combustion Carbon Capture Recovery During Consecutive Reserve Activations in Natural Gas Combined Cycle Plants",
    authors: "Okeke, U. H., et al.",
    venue: "International Journal of Greenhouse Gas Control (IJGGC)",
    status: "Submitted",
    manuscriptId: "JGGC-D-26-01303",
  },
  {
    type: "journal",
    title: "Staggered Reconnection of Solar-Assisted Microgrids: Meta-Reinforcement Learning for Battery and Electric Vehicle Dispatch",
    authors: "Okeke, U. H., et al.",
    venue: "Renewable Energy",
    status: "Under Review",
    manuscriptId: "EGY-D-26-26960",
  },
  {
    type: "journal",
    title: "Risk-Aware Active Deferral for Secure Networked-Microgrid Restoration under Renewable Uncertainty",
    authors: "Okeke, U. H., et al.",
    venue: "Sustainable Energy, Grids and Networks",
    status: "Under Review",
    manuscriptId: "SEGAN-D-26-05976",
  },
  {
    type: "journal",
    title: "Expert-Regularised Constrained Reinforcement Learning for PV–Hydrogen Microgrid Dispatch: A Reliability–Curtailment Assessment",
    authors: "Okeke, U. H., Chukwu, C. D., Lyimo, P., and Chukwunenye, E. S.",
    venue: "Electrical Engineering (Springer Nature)",
    status: "Submitted",
    manuscriptId: "827903b8-0cca-4e6d-9c4e-c48d12f93d1d",
  },
];

export const researchExperience = [
  {
    title: "Graduate Researcher – Power Systems & Artificial Intelligence",
    lab: "Low Carbon Intelligent Power and Energy System Key Laboratory of Sichuan Province",
    institution: "UESTC, Chengdu, China",
    period: "Sept 2025 – Present",
    description:
      "The MSc thesis combines meta-reinforcement learning for multi-microgrid resynchronisation with risk-aware restoration under renewable uncertainty. Separate work covers PV–hydrogen dispatch, carbon-capture reserve operation and physics-informed solar forecasting.",
    achievements: [
      "First thesis component: two-stage framework combining day-ahead MILP scheduling with communication-free local MAML-SAC control on full AC power flow for multi-microgrid resynchronisation.",
      "Achieved an 18% reduction in out-of-distribution energy not served relative to standard learned control, reduced peak aggregate reconnection ramp by approximately 65%, and demonstrated transfer to the IEEE 69-bus feeder.",
      "Second thesis component: risk-aware forecasting for frequency-secured restoration, using conditional volatility to convert forecast dispersion into operational reserve and merge restoration decisions.",
      "Validated the restoration framework across five training seeds, a 100-event AC security audit and a 192-run converter-control benchmark with complete safety-label agreement.",
      "Submitted IJGGC manuscript on post-combustion carbon-capture recovery during consecutive reserve activations in natural gas combined-cycle plants; ongoing work on hybrid model-based and RL control, digital twins and energy-efficiency optimisation.",
    ],
  },
];

export const selectedProjects = [
  {
    title: "MSc Thesis Part 1: Communication-Free Multi-Microgrid Resynchronisation",
    description:
      "Designed a hierarchical decision framework in which a day-ahead MILP staggers reconnection targets while local MAML-SAC agents adapt without inter-microgrid communication. Evaluated deployment without test-time gradient updates under changing island durations and network conditions.",
    tags: ["MAML-SAC", "MILP", "AC Power Flow", "IEEE 69-Bus"],
  },
  {
    title: "MSc Thesis Part 2: Risk-Aware Forecasting for Restoration",
    description:
      "Compared persistence, deterministic and probabilistic forecasting through a fixed restoration pipeline, showing that conditional-dispersion scenarios improve the failed-merge and unserved-energy trade-off. Conducted AC security and converter-control validation.",
    tags: ["Probabilistic Forecasting", "Conditional Volatility", "AC Security"],
  },
  {
    title: "Physics-Informed Solar Power Forecasting",
    description:
      "Co-authored PI-CAPD, a submitted physics-informed, context-aware parallel decoupling framework with CNN-BiLSTM for accurate multi-horizon solar power forecasting.",
    tags: ["CNN-BiLSTM", "Physics-Informed", "Multi-Horizon"],
  },
  {
    title: "Separate Project: Expert-Regularised PV–Hydrogen Dispatch",
    description:
      "Assessed residual PPO with expert-action regularisation and PI Lagrangian cost feedback. Compared reliability and curtailment across six regularisation coefficients, direct teacher deployment and causal predictive control using paired annual evaluation and energy accounting.",
    tags: ["Constrained RL", "PPO", "Lagrangian Cost", "PV-Hydrogen"],
  },
  {
    title: "CCUS Reserve Operation and Carbon-Capture Recovery",
    description:
      "Submitted manuscript on post-combustion carbon-capture recovery during consecutive reserve activations in natural gas combined-cycle plants, alongside ongoing hybrid model-based and RL control, digital twins and energy-efficiency optimisation.",
    tags: ["CCUS", "Digital Twins", "Safe RL"],
  },
];

export const teachingExperience = [
  {
    title: "Physics Tutor",
    institution: "Ogbe High School, Anaku, Anambra State, Nigeria",
    period: "Aug 2023 – Aug 2024",
    details: [
      "Taught applied and theoretical physics to classes of up to 35 students.",
      "Planned eight weekly lessons and designed assessment materials and written feedback.",
    ],
  },
];

export const engineeringExperience = [
  {
    title: "Workshop Technician",
    institution: "Obowo Electrical Workshop, Aba, Nigeria",
    period: "Apr 2022 – Mar 2023",
    details: [
      "Diagnosed and repaired electromechanical faults in industrial equipment.",
      "Maintained preventive-maintenance and inspection records.",
    ],
  },
  {
    title: "Engineering Intern, Electrical Installations",
    institution: "Ebullex Electrical Installations, Uyo, Nigeria",
    period: "May 2019 – Nov 2019",
    details: [
      "Designed and installed industrial and domestic electrical systems, including distribution boards, cable trays and panel wiring.",
      "Co-facilitated on-site HSE briefings.",
    ],
  },
];

export const awards = [
  {
    title: "Third Prize – Academic Achievement Scholarship for International Students",
    year: "2025–2026",
    detail: "University of Electronic Science and Technology of China (UESTC)",
  },
  {
    title: "Third Prize – Excellent Performance Scholarship",
    year: "2025–2026",
    detail: "University of Electronic Science and Technology of China (UESTC)",
  },
  {
    title: "UESTC University Scholarship",
    year: "",
    detail: "University of Electronic Science and Technology of China",
  },
  {
    title: "HSE Level 1 & Level 2 Certification",
    year: "2019",
    detail: "Health, Safety & Environment Certification",
  },
];

export const earlierProjects = [
  {
    title: "Solar-Powered Charcoal Cooking Stove",
    year: "2020",
    description: "Hybrid photovoltaic and thermal cooking concept for off-grid rural energy access.",
  },
  {
    title: "Mobile-Controlled Smart Home System",
    year: "2020–2021",
    description: "Microcontroller-based IoT appliance control developed in Python and C++.",
  },
];

export const skills = {
  programming: ["Python (NumPy, PyTorch)", "MATLAB/Simulink", "C++", "LaTeX", "Git"],
  learning: [
    "Reinforcement Learning",
    "Meta-Learning (MAML)",
    "Soft Actor-Critic",
    "MILP",
    "Optimisation Under Uncertainty",
    "CNN-BiLSTM Forecasting",
    "Conditional Volatility",
  ],
  energy: [
    "Microgrid & Distribution-Network Modelling",
    "Full AC Power Flow",
    "BESS & EV Aggregation",
    "PV–Hydrogen Dispatch",
    "Restoration & Resynchronisation",
    "Frequency-Security Assessment",
    "Protection & Relay Systems",
    "Low-Carbon Process Control",
  ],
  languages: [
    { name: "English", level: "Native/Bilingual" },
    { name: "Igbo", level: "Native" },
    { name: "Mandarin Chinese", level: "Elementary (in study)" },
  ],
};
