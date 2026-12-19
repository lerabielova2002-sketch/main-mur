import "./App.css";

import {Singerlist, Navigation, Albumlist, MiParticles, MiSlider, Hero} from "./Components";
function App() {
  return (
    <div className="wraper">
      <Navigation/>
      <div className="cont">
        <Hero/>
      <h2 className="albtitle">Альбоми</h2>
      <Albumlist/>
      <h2 className="singtitle">Учасники</h2>
      <Singerlist />
      {/* <MiSlider/> */}
      </div>
      <MiParticles/>
    </div>
  );
}

export default App;
