const config = {
  title: "Khushi Surti | CE Student · AI/ML",
  description: {
    long: "Portfolio of Khushi Surti, a Computer Engineering student specializing in AI/ML: machine learning, computer vision, and intelligent systems. From data and models to software that ships.",
    short:
      "Computer Engineering student specializing in AI/ML — machine learning, computer vision, and intelligent systems.",
  },
  keywords: [
    "Khushi Surti",
    "Khushi",
    "portfolio",
    "computer engineering",
    "AI",
    "machine learning",
    "computer vision",
    "deep learning",
    "PyTorch",
    "Python",
  ],
  author: "Khushi Surti",
  role: "Computer Engineering · AI/ML",
  email: "your.email@example.com",
  site: "http://localhost:3000",

  // Header stars button stays hidden until a public repo is set.
  githubUsername: "",
  githubRepo: "",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "",
    linkedin: "https://www.linkedin.com/in/khushi-surti-938962336/",
    instagram: "",
    facebook: "",
    github: "",
  },
};
export { config };
