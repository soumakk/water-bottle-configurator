import { useAtom } from "jotai";
import {
  activeColorStore,
  activeStyleStore,
  BOTTLE_CONFIG,
  cn,
} from "../store";

export default function Configurator() {
  const [activeStyle, setActiveStyle] = useAtom(activeStyleStore);
  const [activeColor, setActiveColor] = useAtom(activeColorStore);
  return (
    <div className="p-5">
      <div className="bg-slate-200 rounded-2xl p-2">
        <h1 className="text-3xl font-semibold my-4 mx-5">Water bottle</h1>

        <div className="font-mono bg-white rounded-xl p-5 mb-2">
          <h2 className="text-xl font-semibold mb-6 mt-2">Bottle Style</h2>
          <div className="flex items-center gap-4">
            {Array.from(Array(3).keys()).map((idx) => {
              return (
                <button
                  key={idx}
                  className={cn(
                    "border-2 border-slate-200 px-5 py-3 flex-1 rounded-full cursor-pointer",
                    activeStyle === idx
                      ? "bg-black text-white border-black"
                      : "bg-transparent",
                  )}
                  onClick={() => setActiveStyle(idx)}
                >
                  Style {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="font-mono bg-white rounded-xl p-5 mb-2">
          <h2 className="text-xl font-semibold mb-6 mt-2">Bottle Color</h2>
          <div className="grid grid-cols-3 items-center gap-4 ">
            {BOTTLE_CONFIG?.map((color) => (
              <div key={color.name} className="flex flex-col items-center">
                <button
                  style={{ backgroundColor: color.baseColor }}
                  className={cn(
                    "border-2 h-10 w-10 border-slate-200  rounded-full cursor-pointer",
                    activeColor?.name === color.name
                      ? "outline-2 outline-offset-2 outline-black"
                      : "",
                  )}
                  onClick={() => setActiveColor(color)}
                ></button>
                <p className="text-sm mt-3 text-center">{color.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
