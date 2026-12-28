import iconMemory from '../../icons/projects/memory.svg';
import iconQuiz from '../../icons/projects/quiz.svg';
import img1 from "./game 2.webp";
import img2 from "./game 1.webp";
import vd1 from "../../../assets/video/Game Matching.mp4"
import vd2 from "../../../assets/video/game 2.mp4"
const games = [
  {
    img: img1,
    title: 'Memory Game',
    description: 'A classic memory game to test your recall skills.',
    subclass: 'Game Development',
    tags: ['#game'],
    link: 'https://memory-game-15.netlify.app',
    icons: [2,7],
    icon:iconMemory
    ,url:vd1
  },
  {
    img: img2,
    title: 'Quiz Game',
    description: 'A fun quiz game to test your knowledge.',
    subclass: 'Game Development',
    tags: ['#game'],
    link: 'https://quiz-game-12.netlify.app',
    icons: [2,7],
     icon:iconQuiz
     ,url:vd2
  }
];

export default games;
