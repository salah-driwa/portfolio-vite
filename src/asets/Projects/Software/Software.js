import glintImg from "./images/glint.webp";
import glintIcon from "./images/glint-icon.svg";

import boardLocalImg from "./images/boardlocal.webp";
import boardLocalIcon from "./images/boardlocal-icon.webp";
import boardLocalVideo from "../../../assets/video/boardlocal.mp4";
import glintVideo from "../../../assets/video/glint.mp4";

import deckImg from "./images/deck.webp";
import deckIcon from "./images/deck-icon.svg";
import deckVideo from "../../../assets/video/deck.mp4";
import reelImg from "./images/reel.webp";
import reelIcon from "./images/reel-icon.svg";
import reelVideo from "../../../assets/video/reel.mp4";
import lumenImg from "./images/lumen.webp";
import lumenIcon from "./images/lumen-icon.svg";
import lumenVideo from "../../../assets/video/lumen.mp4";
import agoraImg from "./images/agora.webp";
import agoraIcon from "./images/agora-icon.svg";
import agoraVideo from "../../../assets/video/agora.mp4";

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
  {
    id: 3,
    title: "Deck",
    description: "A native dashboard in Rust, built with Glint: animated charts, switchable themes and sidebars, and loading states you can preview live.",
    tags: ["#Rust", "#GPUI", "#Dashboard"],
    link: "https://github.com/salah-driwa/glint-deck",
    img: deckImg,
    icon: deckIcon,
    url: deckVideo,
  },
  {
    id: 4,
    title: "Reel",
    description: "A native video app in Rust, built with Glint, with loading skeletons, a player page, channels and playlists, on sample data.",
    tags: ["#Rust", "#GPUI", "#Video"],
    link: "https://github.com/salah-driwa/glint-reel",
    img: reelImg,
    icon: reelIcon,
    url: reelVideo,
  },
  {
    id: 5,
    title: "Lumen",
    description: "A native photo feed in Rust, built with Glint: stories, a masonry explore wall, a lightbox and dark mode, on sample data.",
    tags: ["#Rust", "#GPUI", "#PhotoFeed"],
    link: "https://github.com/salah-driwa/glint-lumen",
    img: lumenImg,
    icon: lumenIcon,
    url: lumenVideo,
  },
  {
    id: 6,
    title: "Agora",
    description: "A native social feed in Rust, built with Glint: reactions, threads, profiles and search across thousands of sample posts.",
    tags: ["#Rust", "#GPUI", "#Social"],
    link: "https://github.com/salah-driwa/glint-agora",
    img: agoraImg,
    icon: agoraIcon,
    url: agoraVideo,
  },
];

export default Software;
