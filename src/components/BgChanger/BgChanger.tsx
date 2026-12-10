import { useState } from "react";

function BgChanger() {
  const [RGBColor, setRGBColor] = useState("rgb(0,0,0)");
  const [hexColor, setHexColor] = useState("#000000");

  return (
    <section style={{ backgroundColor: hexColor }} className="min-h-screen">
      <h1>Change BG Color</h1>

      <div className="flex justify-center gap-4">
        <button
          type="button"
          className="bg-slate-300 rounded-md text-black py-1 px-3 font-bold cursor-pointer hover:bg-slate-400 shadow-sm text-xl shadow-slate-300 active:shadow-none"
        >
          Hex Color
        </button>
        <button
          type="button"
          className="bg-slate-300 rounded-md text-black py-1 px-3 font-bold cursor-pointer hover:bg-slate-400 shadow-sm text-xl shadow-slate-300 active:shadow-none"
        >
          RGB Color
        </button>
        <button
          type="button"
          className="bg-slate-300 rounded-md text-black py-1 px-3 font-bold cursor-pointer hover:bg-slate-400 shadow-sm text-xl shadow-slate-300 active:shadow-none"
        >
          Change Color
        </button>
      </div>
    </section>
  );
}

export default BgChanger;
