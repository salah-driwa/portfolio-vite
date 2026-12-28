import glintImg from "./images/glint.webp";
import glintIcon from "./images/glint-icon.svg";

import boardLocalImg from "./images/boardlocal.webp";
import boardLocalIcon from "./images/boardlocal-icon.webp";
import boardLocalVideo from "../../../assets/video/boardlocal.mp4";
import glintVideo from "../../../assets/video/glint.mp4";

const Software = [
  {
    id: 1,
    title: "Glint",
    description: "A Rust component library built on GPUI: 231 animated components, compiled to WebAssembly so they run live on its website.",
    tags: ["#Rust", "#GPUI", "#WebAssembly"],
    link: "https://salah-driwa.github.io/glint-site/",
    img: glintImg,
    icon: glintIcon,
    url: glintVideo,
  },
  {
    id: 2,
    title: "BoardLocal",
    description: "A local board app for Windows that you and your AI agent work on together, built in Rust with GPUI and MCP.",
    tags: ["#Rust", "#GPUI", "#MCP"],
    link: "https://boardlocal.netlify.app",
    img: boardLocalImg,
    icon: boardLocalIcon,
    url: boardLocalVideo,
  },
];

export default Software;
