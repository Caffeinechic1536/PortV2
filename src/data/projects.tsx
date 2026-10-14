import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live }: { live?: string }) => {
  if (!live || live === "#") return null;
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      <Link className="font-mono underline flex gap-2" rel="noopener" target="_blank" href={live}>
        <Button variant={"default"} size={"sm"}>
          LinkedIn
          <ArrowUpRight className="ml-3 w-5 h-5" />
        </Button>
      </Link>
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const chip = (title: string, mark: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-[10px] font-bold leading-none">{mark}</span>,
});

const PROJECT_SKILLS = {
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <MaskIcon src="/assets/logos/python-mono.svg" title="Python" />,
  },
  pytorch: chip("PyTorch", "PT"),
  tensorflow: chip("TensorFlow", "TF"),
  opencv: chip("OpenCV", "CV"),
  numpy: chip("NumPy", "NP"),
  pandas: chip("Pandas", "PD"),
  sklearn: chip("scikit-learn", "SK"),
  jupyter: chip("Jupyter", "JP"),
  cpp: chip("C++", "C++"),
  linux: chip("Linux", "LX"),
  git: chip("Git", "Git"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const LINKEDIN = "https://www.linkedin.com/in/khushi-surti-938962336/";

const projects: Project[] = [
  {
    id: "nas",
    category: "Research",
    title: "Neural architecture search",
    src: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1200&q=80",
    screenshots: [],
    live: LINKEDIN,
    skills: {
      frontend: [PROJECT_SKILLS.pytorch, PROJECT_SKILLS.python],
      backend: [PROJECT_SKILLS.sklearn, PROJECT_SKILLS.jupyter],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Automated model selection for vision tasks, with benchmarks you can rerun.
          </TypographyP>
          <TypographyP className="font-mono">
            A search pipeline that tries candidate architectures, records the same
            metrics every time, and keeps the winning setup reproducible instead of
            a one-off notebook result.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <TypographyH3 className="my-4 mt-8">Focus</TypographyH3>
          <p className="font-mono mb-2">PyTorch, neural architecture search, and research-style evaluation.</p>
        </div>
      );
    },
  },
  {
    id: "vision",
    category: "Computer vision",
    title: "Computer vision pipeline",
    src: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
    screenshots: [],
    live: LINKEDIN,
    skills: {
      frontend: [PROJECT_SKILLS.opencv, PROJECT_SKILLS.python],
      backend: [PROJECT_SKILLS.numpy, PROJECT_SKILLS.pytorch],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Detection and preprocessing for image data that is not already clean.
          </TypographyP>
          <TypographyP className="font-mono">
            An end-to-end stack that takes real images through cleanup, detection,
            and a model path that can be evaluated the same way each run.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <TypographyH3 className="my-4 mt-8">Focus</TypographyH3>
          <p className="font-mono mb-2">OpenCV, convolutional models, and Python.</p>
        </div>
      );
    },
  },
  {
    id: "edge",
    category: "Deployment",
    title: "Edge inference prototype",
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    screenshots: [],
    live: LINKEDIN,
    skills: {
      frontend: [PROJECT_SKILLS.tensorflow, PROJECT_SKILLS.cpp],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.linux],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A smaller model, running where memory and latency actually matter.
          </TypographyP>
          <TypographyP className="font-mono">
            Optimized deployment on constrained hardware, with latency profiling so
            the prototype is judged by how it runs, not only by notebook accuracy.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <TypographyH3 className="my-4 mt-8">Focus</TypographyH3>
          <p className="font-mono mb-2">Embedded targets, TensorFlow Lite, and C++.</p>
        </div>
      );
    },
  },
  {
    id: "datasets",
    category: "Data",
    title: "Dataset tooling",
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    screenshots: [],
    live: LINKEDIN,
    skills: {
      frontend: [PROJECT_SKILLS.pandas, PROJECT_SKILLS.python],
      backend: [PROJECT_SKILLS.numpy, PROJECT_SKILLS.jupyter],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Labeling and augmentation utilities for datasets that stay structured.
          </TypographyP>
          <TypographyP className="font-mono">
            Workflows for preparing data before training: consistent labels,
            augmentation, and checks so a later experiment is not quietly training
            on a different set.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <TypographyH3 className="my-4 mt-8">Focus</TypographyH3>
          <p className="font-mono mb-2">Pandas, visualization, and data preparation.</p>
        </div>
      );
    },
  },
  {
    id: "tracking",
    category: "MLOps",
    title: "ML experiment tracking",
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    screenshots: [],
    live: LINKEDIN,
    skills: {
      frontend: [PROJECT_SKILLS.python, PROJECT_SKILLS.jupyter],
      backend: [PROJECT_SKILLS.sklearn, PROJECT_SKILLS.git],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Versioned runs, metrics, and training configs that can be repeated.
          </TypographyP>
          <TypographyP className="font-mono">
            Experiment tracking so a result points back to the configuration,
            data, and metrics that produced it.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <TypographyH3 className="my-4 mt-8">Focus</TypographyH3>
          <p className="font-mono mb-2">Experiment tracking, metrics, and reproducible training.</p>
        </div>
      );
    },
  },
  {
    id: "sensing",
    category: "Embedded",
    title: "Embedded sensing lab",
    src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80",
    screenshots: [],
    live: LINKEDIN,
    skills: {
      frontend: [PROJECT_SKILLS.cpp, PROJECT_SKILLS.python],
      backend: [PROJECT_SKILLS.linux, PROJECT_SKILLS.numpy],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Sensor fusion experiments between signals and a small model.
          </TypographyP>
          <TypographyP className="font-mono">
            Lab work that connects sensing hardware, signal processing, and
            lightweight machine learning on Linux.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <TypographyH3 className="my-4 mt-8">Focus</TypographyH3>
          <p className="font-mono mb-2">IoT, signal processing, and Linux.</p>
        </div>
      );
    },
  },
];

export default projects;
