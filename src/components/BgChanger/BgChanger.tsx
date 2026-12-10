import { useState } from "react";

function randuum(min: number, max: number) {
  return Math.floor(Math.random() * (max - min) + min);
}

function BgChanger() {
  const [RGBColor, setRGBColor] = useState("(0,0,0)");
  const [hexColor, setHexColor] = useState("#000000");
  const [activeOne, setActiveOne] = useState("HEX");

  const changeHexColor = () => {
    const hexValidCodes = [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
    ];
    const randHexCode = [...Array(6)]
      .map(() => {
        return hexValidCodes[randuum(0, hexValidCodes.length)];
      })
      .join("");
    const finalHexCode = "#" + randHexCode;
    setHexColor((prevHex) => (prevHex = finalHexCode));
    setActiveOne("HEX");
  };
  const changeRGBColor = () => {
    const rgb = `rgb(${randuum(0, 256)},${randuum(0, 256)},${randuum(0, 256)})`;
    setRGBColor((prevRGB) => (prevRGB = rgb));
    setActiveOne("RGB");
  };

  return (
    <section
      style={{ backgroundColor: activeOne === "HEX" ? hexColor : RGBColor }}
      className="min-h-screen"
    >
      <h1 className="text-center text-5xl text-shadow-md py-5 text-shadow-black font-bold">
        Change BG Color
      </h1>

      <div className="flex justify-center gap-4">
        <button
          type="button"
          onClick={changeHexColor}
          className="bg-slate-300 rounded-md text-black py-1 px-3 font-bold cursor-pointer hover:bg-slate-400 shadow-sm text-xl shadow-slate-300 active:shadow-none"
        >
          Hex Color
        </button>
        <button
          type="button"
          onClick={changeRGBColor}
          className="bg-slate-300 rounded-md text-black py-1 px-3 font-bold cursor-pointer hover:bg-slate-400 shadow-sm text-xl shadow-slate-300 active:shadow-none"
        >
          RGB Color
        </button>
        <button
          type="button"
          onClick={() =>
            activeOne === "HEX" ? changeHexColor() : changeRGBColor()
          }
          className="bg-slate-300 rounded-md text-black py-1 px-3 font-bold cursor-pointer hover:bg-slate-400 shadow-sm text-xl shadow-slate-300 active:shadow-none"
        >
          Change Color
        </button>
      </div>
      <div>
        <p className="text-center mt-50 text-8xl text-shadow-md text-shadow-slate-800 font-bold">
          {activeOne === "HEX" ? `Hex ${hexColor}` : `${RGBColor}`}
        </p>
      </div>
    </section>
  );
}

export default BgChanger;
