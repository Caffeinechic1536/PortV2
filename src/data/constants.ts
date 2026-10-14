export enum SkillNames {
  PYTHON = "python",
  PYTORCH = "pytorch",
  TENSORFLOW = "tensorflow",
  OPENCV = "opencv",
  NUMPY = "numpy",
  PANDAS = "pandas",
  SKLEARN = "sklearn",
  JUPYTER = "jupyter",
  CPP = "cpp",
  LINUX = "linux",
  GIT = "git",
  GITHUB = "github",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};

const icon = (name: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.PYTHON]: {
    id: 1,
    name: "python",
    label: "Python",
    shortDescription: "The language I reach for when a model has to leave the notebook.",
    color: "#3776AB",
    icon: icon("python"),
    keyboardIcon: icon("python"),
    keyboardColor: "#3776ab",
  },
  [SkillNames.PYTORCH]: {
    id: 2,
    name: "pytorch",
    label: "PyTorch",
    shortDescription: "Training loops, custom modules, and experiments I can actually rerun.",
    color: "#EE4C2C",
    icon: icon("pytorch"),
    keyboardIcon: icon("pytorch"),
    keyboardColor: "#ee4c2c",
  },
  [SkillNames.TENSORFLOW]: {
    id: 3,
    name: "tensorflow",
    label: "TensorFlow",
    shortDescription: "Models aimed at deployment, including lighter edge runtimes.",
    color: "#FF6F00",
    icon: icon("tensorflow"),
    keyboardIcon: icon("tensorflow"),
    keyboardColor: "#ff6f00",
  },
  [SkillNames.OPENCV]: {
    id: 4,
    name: "opencv",
    label: "OpenCV",
    shortDescription: "Detection and preprocessing for images that are not already clean.",
    color: "#5C3EE8",
    icon: icon("opencv"),
    keyboardIcon: icon("opencv"),
    keyboardColor: "#5c3ee8",
  },
  [SkillNames.NUMPY]: {
    id: 5,
    name: "numpy",
    label: "NumPy",
    shortDescription: "Arrays, shapes, and the math underneath every pipeline.",
    color: "#4DABCF",
    icon: icon("numpy"),
    keyboardIcon: icon("numpy"),
    keyboardColor: "#013243",
  },
  [SkillNames.PANDAS]: {
    id: 6,
    name: "pandas",
    label: "Pandas",
    shortDescription: "Cleaning, joining, and checking data before a model ever sees it.",
    color: "#150458",
    icon: icon("pandas"),
    keyboardIcon: icon("pandas"),
    keyboardColor: "#150458",
  },
  [SkillNames.SKLEARN]: {
    id: 7,
    name: "sklearn",
    label: "scikit-learn",
    shortDescription: "Baselines, splits, and metrics before reaching for a bigger model.",
    color: "#F7931E",
    icon: icon("scikitlearn"),
    keyboardIcon: icon("scikitlearn"),
    keyboardColor: "#f7931e",
  },
  [SkillNames.JUPYTER]: {
    id: 8,
    name: "jupyter",
    label: "Jupyter",
    shortDescription: "Where the first experiment lives, before it becomes a script.",
    color: "#F37626",
    icon: icon("jupyter"),
    keyboardIcon: icon("jupyter"),
    keyboardColor: "#f37626",
  },
  [SkillNames.CPP]: {
    id: 9,
    name: "cpp",
    label: "C++",
    shortDescription: "Closer to the hardware when inference has to stay small.",
    color: "#00599C",
    icon: icon("cplusplus"),
    keyboardIcon: icon("cplusplus"),
    keyboardColor: "#00599c",
  },
  [SkillNames.LINUX]: {
    id: 10,
    name: "linux",
    label: "Linux",
    shortDescription: "The environment I train, profile, and ship experiments in.",
    color: "#FCC624",
    icon: icon("linux"),
    keyboardIcon: "/assets/keyboard/logos/linux.svg",
    keyboardColor: "#333537",
  },
  [SkillNames.GIT]: {
    id: 11,
    name: "git",
    label: "Git",
    shortDescription: "Versioned code, so a result can be traced back to the run that made it.",
    color: "#F05032",
    icon: icon("git"),
    keyboardIcon: "/assets/keyboard/logos/git.svg",
    keyboardColor: "#ff4622",
  },
  [SkillNames.GITHUB]: {
    id: 12,
    name: "github",
    label: "GitHub",
    shortDescription: "Where the work is kept, reviewed, and picked back up.",
    color: "#181717",
    icon: icon("github"),
    keyboardIcon: "/assets/keyboard/logos/github.svg",
    keyboardColor: "#343638",
  },
};

export type Experience = {
  id: number;
  startDate: string;
  endDate: string;
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    startDate: "2024",
    endDate: "Present",
    title: "CE Student · AIML",
    company: "University",
    description: [
      "Computer Engineering student specializing in AI and machine learning.",
      "Studying model design, computer vision, and intelligent systems.",
      "Care about data quality, reproducible experiments, and code that ships.",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.PYTORCH,
      SkillNames.TENSORFLOW,
      SkillNames.OPENCV,
      SkillNames.LINUX,
    ],
  },
  {
    id: 2,
    startDate: "2024",
    endDate: "2026",
    title: "ML & CV Projects",
    company: "Coursework & labs",
    description: [
      "Built detection and preprocessing pipelines for real-world image data.",
      "Prototyped edge inference and profiled latency on constrained hardware.",
      "Tracked training runs so experiments stay versioned and reproducible.",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.OPENCV,
      SkillNames.NUMPY,
      SkillNames.PANDAS,
      SkillNames.JUPYTER,
      SkillNames.SKLEARN,
    ],
  },
  {
    id: 3,
    startDate: "2023",
    endDate: "2024",
    title: "Independent Research",
    company: "Personal work",
    description: [
      "Explored sensor fusion, signal processing, and lightweight models.",
      "Built labeling workflows and augmentation utilities for structured datasets.",
      "Kept the work self-directed, from problem framing through evaluation.",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.CPP,
      SkillNames.LINUX,
      SkillNames.GIT,
    ],
  },
];

export const EDUCATION = [
  {
    year: "2024",
    school: "University",
    degree: "B.Tech Computer Engineering",
    detail: "AIML specialization · In progress",
  },
  {
    year: "2022",
    school: "Pre-university",
    degree: "Science & Mathematics",
    detail: "Foundation for engineering",
  },
];
