import iconChampions from '../../icons/projects/champions.svg';
import iconCharacter from '../../icons/projects/character.svg';
import iconCar from '../../icons/projects/car.svg';
import iconShoes from '../../icons/projects/shoes.svg';
import iconNetflix from '../../icons/projects/netflix.svg';
import iconDiscord from '../../icons/projects/discord.svg';
import iconGameStore from '../../icons/projects/game-store.svg';
import iconInvoice from '../../icons/projects/invoice.svg';
import iconStore from '../../icons/projects/store.svg';
import iconHealth from '../../icons/projects/health.svg';
import iconTravel from '../../icons/projects/travel.svg';
import iconStreaming from '../../icons/projects/streaming.svg';
import iconMusic from '../../icons/projects/music.svg';
import img1 from "./images/img1.webp"
import img2 from './images/cinemaPlus.webp'
import img3 from './images/game store.webp'
import img4 from './images/leagueoflegendclient.webp'; // Replace 'your-image4.jpg' with the actual image file name
import img5 from './images/3dcarimg.webp'; // Add the images accordingly
import img6 from './images/discordclone.webp'; // Replace 'your-image4.jpg' with the actual image file name
import img7 from './images/dashboard1.webp'; // Add the images accordingly
import img8 from './images/dashboard2.webp'; // Replace 'your-image4.jpg' with the actual image file name
import img9 from './images/healthdashboard.webp'; // Add the images accordingly
import img10 from './images/spotifyclone.webp'; // Replace 'your-image4.jpg' with the actual image file name
import img11 from './images/watchanime.webp'; // Add the images accordingly
import img12 from './images/interactive charater form.webp'; // Add the images accordingly
import img14 from './images/shoes-site.webp'; // Add the images accordingly

import vd1 from "../../../assets/video/League of legend  client clone Small.mp4"
import vd2 from "../../../assets/video/CarStore.mp4"
import vd3 from "../../../assets/video/MovieSite.mp4"
import vd4 from "../../../assets/video/Discord Clone.mp4"
import vd5 from "../../../assets/video/game site.mp4"
import vd6 from "../../../assets/video/Dashboard exemple 1.mp4"
import vd7 from "../../../assets/video/Dashboard exemple 2.mp4"
import vd8 from "../../../assets/video/Dashboard exemple 3.mp4"
import vd9 from "../../../assets/video/Travel site.mp4"
import vd10 from "../../../assets/video/anime website.mp4"
import vd11 from "../../../assets/video/Music Dashboard.mp4"
import vd12 from "../../../assets/video/interactive form with rive.mp4"
import vd13 from "../../../assets/video/Shoes-site.mp4"
const DevelopmentProject = [
  {
    id: 10,
    title: "League of Legends Champions List",
    description: "A sleek dashboard for managing and discovering music, with playlists and user preferences integrated.",
    link: "https://leagueoflegend-client.netlify.app",
    img: img4,
    icon: iconChampions,
    url: vd1,
  },
  {
    id: 11,
    title: "Interactive Character",
    description: "Transforming ordinary interactions into extraordinary experiences with Rive animations.",
    link: "https://truedarkanimations.netlify.app",
    img: img12,
    icon: iconCharacter,
    url: vd12,
  },
  {
    id: 2,
    title: "3D Car Shop",
    description: "Explore a cutting-edge 3D car shop powered by Three.js, offering an immersive experience where you can view, customize, and interact with vehicles in real-time 3D. Perfect for showcasing modern car designs and enhancing user engagement.",
    tags: ["#React"],
    link: "https://3dcarshop.netlify.app/",
    icons: [7, 8, 6, 5],
    img: [img5],
    url: vd2,
    icon: iconCar
  },
  {
    id: 20,
    img: img14,
    title: "Shoes Shop",
    description:
      "An engaging hero banner featuring a dynamic slider that showcases trending footwear collections with smooth animations and an interactive design.",
    tags: ["#React"],
    link: "https://shoeswebsitehb.netlify.app/",
    icons: [7, 8, 6, 5],
    url: vd13,
    icon: iconShoes
  },
  
  {
    id: 3,
    img: img2,
    title: "Netflix Clone",
    description: "A video streaming platform mimicking Netflix, featuring custom APIs, dynamic content, and Firebase authentication.",
    tags: ["#React"],
    link: "https://cinemaplus1.netlify.app/",
    icons: [7, 8, 6, 5],
    url: vd3,
    icon: iconNetflix
  },
  {
    id: 7,
    title: "Discord Clone",
    description: "A clone of the popular messaging platform, Discord, replicating core features like server-based chat.",
    link: "https://discord-clone12.netlify.app/",
    img: img6,
    url: vd4,
    icon: iconDiscord
  },
  {
    id: 4,
    img: [img3],
    title: "Game Store",
    description: "An eCommerce store dedicated to games, using Angular and Firebase for product management and user authentication.",
    tags: ["#Angular"],
    link: "https://gamesstore-angular.netlify.app/",
    icons: [10, 8, 5],
    url: vd5,
    icon: iconGameStore
  },
  {
    id: 5,
    title: "Invoice Management Dashboard",
    description: "A dashboard designed to manage invoices efficiently with intuitive graphs and reports.",
    link: "https://dashboard-exemples.netlify.app/dashboard",
    img: img7,
    url: vd6,
    icon: iconInvoice
  },
  {
    id: 6,
    title: "Storeshop - Dashboard",
    description: "A modern dashboard offering insights and analytics for online stores with interactive charts.",
    link: "https://dashboard-exemples.netlify.app/dashboard2",
    img: img8,
    url: vd7,
    icon: iconStore
  },
  {
    id: 7,
    title: "Health Tracker Dashboard",
    description: "A health-focused dashboard to monitor personal fitness metrics like steps, calories, and workouts.",
    link: "https://dashboard-exemples.netlify.app/dashboard3",
    img: img9,
    url: vd8,
    icon: iconHealth
  },
  {
    id: 1,
    img: img1,
    title: "Travel Site",
    description: "A travel platform offering engaging visuals and smooth animations to explore travel destinations. Built using React, Tailwind CSS, and Framer Motion.",
    tags: ["#React"],
    link: "https://template-travelwebsite.netlify.app/",
    icons: [7, 8],
    url: vd9,
    icon: iconTravel
  },
  {
    id: 8,
    title: "Streaming Platform",
    description: "A streaming website built for anime lovers, featuring sections like 'Continue Watching' and trending shows.",
    link: "https://w-anime.netlify.app/",
    img: img11,
    url: vd10,
    icon: iconStreaming
  },
  {
    id: 9,
    title: "Music Streaming Web Dashboard",
    description: "A sleek dashboard for managing and discovering music, with playlists and user preferences integrated.",
    link: "https://dashboard-exemples.netlify.app/musicDashboard",
    img: img10,
    url: vd11,
    icon: iconMusic
  }
];

export default DevelopmentProject;




  