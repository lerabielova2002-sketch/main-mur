import React from 'react'
import "./Albumlist.css";
import { Card } from '../card/card';
const albums = [
    {
      picture: "/albums/YouRomantyka.jpg",
      spotify: "https://open.spotify.com/album/5iPSAtJk05Zfa8Mpitd0Af",
      yt: "https://music.youtube.com/playlist?list=OLAK5uy_n_POZBXGZgdY0525yZK8xc-Xdf31fZeXI",
      apple:
        "https://music.apple.com/ua/album/%D1%82%D0%B8-%D1%80%D0%BE%D0%BC%D0%B0%D0%BD%D1%82%D0%B8%D0%BA%D0%B0/1732521509",
    },
    {
      picture: "/albums/PaxRomana.jpg",
      spotify: "https://open.spotify.com/album/5oRwMu7ynGz35HVkvdL71W",
      yt: "https://music.youtube.com/playlist?list=OLAK5uy_mvPZnfdTDYueSxPtKk122VrP1G41iMRrs",
      apple:
        "https://music.apple.com/ua/album/%D1%82%D0%B8-%D1%80%D0%BE%D0%BC%D0%B0%D0%BD%D1%82%D0%B8%D0%BA%D0%B0/1732521509",
    },
    {
      picture: "/albums/mur.jpg",
      spotify: "https://open.spotify.com/album/2ucYu9XZIyjVGv3HupYBwX",
      yt: "https://music.youtube.com/playlist?list=OLAK5uy_l3C_tJ5FLRK2iE_Sl7C6jwnFKs4i2ZFq4",
      apple:
        "https://music.apple.com/ua/album/%D0%BC%D1%83%D1%80-vol-1/1629514452",
    },
    {
      picture: "/albums/zahalavnaBook.jpg",
      spotify: "https://open.spotify.com/album/18HjTvIjtY1ZrzJjqtG5VA",
      yt: "https://music.youtube.com/playlist?list=OLAK5uy_nyQ6KZAgOeUqp0g6rc3_02FTmP80jq-yI",
      apple:
        "https://music.apple.com/ua/album/%D0%B7%D0%B0%D1%85%D0%B0%D0%BB%D1%8F%D0%B2%D0%BD%D0%B0-%D0%BA%D0%BD%D0%B8%D0%B6%D0%B5%D1%87%D0%BA%D0%B0/1643735924",
    },
    {
      picture:"/albums/Rebelia.jpg"
    },
  ];
export function Albumlist() {  
  return (
    <div className="alb">
    {albums.map((el) => (
      <Card href={el.spotify} img={el.picture} />
    ))}
  </div>
  )
}
