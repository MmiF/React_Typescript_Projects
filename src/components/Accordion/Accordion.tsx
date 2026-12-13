// Hook
import { useState } from "react";
// type
interface AccordionData {
  id: number;
  label: string;
  content: string;
}
// Data
const accordionData: AccordionData[] = [
  {
    id: 1,
    label: "Accordion item 1",
    content:
      "This is the first item's accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow.",
  },
  {
    id: 2,
    label: "Accordion item 2",
    content:
      "This is the second item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow.",
  },
  {
    id: 3,
    label: "Accordion item 3",
    content:
      "This is the third item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow.",
  },
];
// FC
function Accordion(): React.JSX.Element {
  const [singleSelect, setSingleSelect] = useState<number | null>(0);
  const [enableMultiSelection, setEnableMultiSelection] =
    useState<boolean>(false);
  const [multiSelect, setMultiSelect] = useState<number[]>([]);

  const toggleSingleAccordion = (id: number) => {
    setSingleSelect((prevSelected) => {
      return prevSelected === id ? null : (prevSelected = id);
    });
  };

  const toggleMultiAccordion = (id: number) => {
    setMultiSelect((prevSelected) => {
      if (prevSelected.includes(id)) {
        return prevSelected.filter((item) => item !== id);
      }
      return [...prevSelected, id];
    });
  };

  const toggleSelection = () => {
    setEnableMultiSelection((prevVal) => !prevVal);
    setSingleSelect(null);
    setMultiSelect([]);
  };
  // UI
  return (
    <section className="">
      <h1 className="text-center text-5xl py-5"> Accordion</h1>
      <div>
        <button
          onClick={toggleSelection}
          className="border px-3 py-1 flex w-fit mx-auto my-10 shadow-sm active:shadow-none cursor-pointer text-black bg-slate-200 hover:bg-slate-900 rounded-md hover:text-white shadow-white outline-rose-500"
        >
          {enableMultiSelection
            ? "Disable Multiselection"
            : "Enable Multiselection"}
        </button>
        <ul className="flex flex-col items-center">
          {accordionData.length > 0 ? (
            accordionData.map((item) => {
              return (
                <li
                  key={item.id}
                  tabIndex={0}
                  className={`my-4 focus:outline-rose-500 border-t border-l border-r w-5xl`}
                >
                  <h2
                    onClick={
                      enableMultiSelection
                        ? () => toggleMultiAccordion(item.id)
                        : () => toggleSingleAccordion(item.id)
                    }
                    className="flex justify-between py-4 px-8 cursor-pointer text-4xl border-b"
                  >
                    <span>{item.label}</span>
                    <span className="font-bold">
                      {singleSelect === item.id || multiSelect.includes(item.id)
                        ? "-"
                        : "+"}
                    </span>
                  </h2>
                  {singleSelect === item.id || multiSelect.includes(item.id) ? (
                    <p className={`p-5 text-xl`}>{item.content}</p>
                  ) : null}
                </li>
              );
            })
          ) : (
            <p>No Data Found.</p>
          )}
        </ul>
      </div>
    </section>
  );
}

export default Accordion;
