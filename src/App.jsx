import { Intro } from "./components/Intro";
import { Outro } from "./components/Outro";
import { Spotlight } from "./components/Spotlight";
import { useSpotlightAnimation } from "./hooks/useSpotlightAnimation";

const App = () => {
  const spotlight = useSpotlightAnimation();

  return (
    <>
      <Intro />
      <Spotlight {...spotlight} />
      <Outro />
    </>
  );
};

export default App;
