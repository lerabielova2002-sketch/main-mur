import { MiParticles, Navigation } from "../../Components";
import "./player.css";
export const songs = [
  {
    id: 0,
    name: "Scotch",
    img: "./assets/img/Zenking.jpg",
    audio: "./assets/mp3/in the coliseum.mp3",
  },
  {
    id: 0,
    name: "In the coliseum",
    img: "./assets/img/YouRomantyka.jpg",
    audio: "./assets/mp3/in the coliseum.mp3",
  },
  {
    id: 0,
    name: "Parade of Madness",
    img: "./assets/img/Paranoia.jpg",
    audio: "./assets/mp3/Parade of Madness.mp3",
  },
  {
    id: 0,
    name: "The time has come",
    img: "./assets/img/Rebelia.jpg",
    audio: "./assets/mp3/The time has come.mp3",
  },
];

export function PlayerPage() {
  return (
    <>
    <Navigation/> 
    <div className="father">
      {songs.map((song, index) => (
        <div className="card" key={index}>
          <div className="name">{song.name}</div>
          <img className="img" src={song.img} alt="" />
          <audio className="audio" src={song.audio} controls />
        </div>
      ))}
    </div>
    <MiParticles/>
    </>
  );
}
