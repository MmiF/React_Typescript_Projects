import { useState } from "react";

interface AccordionData {
  id: number;
  label: string;
  content: string;
}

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

function Accordion() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  return (
    <section className="">
      <h1 className="text-center text-5xl py-5"> Accordion</h1>
      <div>
        <ul className="flex flex-col items-center">
          {accordionData.map((item) => {
            return (
              <li key={item.id} className="border w-5xl">
                <h2 className="flex justify-between py-4 px-8 cursor-pointer text-4xl border-b">
                  <span>{item.label}</span>
                  <span className="font-bold">+</span>
                </h2>
                <p className="p-5 text-xl">{item.content}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default Accordion;
