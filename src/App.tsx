import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Bottles } from "./components/Bottles";
import Configurator from "./components/Configurator";

function App() {
  return (
    <main className="grid grid-cols-3 h-full w-full">
      <Canvas
        dpr={[1, 2]}
        className="col-span-2"
        camera={{
          fov: 40,
          position: [0, 2, 5],
        }}
        shadows
      >
        {/*<Stats />*/}
        <ContactShadows
          opacity={0.5}
          scale={10}
          blur={2}
          far={10}
          resolution={256}
          color="#000000"
        />
        <Environment preset="studio" environmentIntensity={0.4} />
        <OrbitControls target={[0, 1.5, 0]} autoRotate />
        <Bottles />
      </Canvas>
      <Configurator />
    </main>
  );
}

export default App;
