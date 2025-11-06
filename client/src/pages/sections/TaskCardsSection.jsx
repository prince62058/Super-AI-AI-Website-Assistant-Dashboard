import React from "react";
import { Card, CardContent } from "@/components/ui/card";

const taskCards = [
  {
    icon: "/figmaAssets/logomark.svg",
    text: "Help Me To Create A Personal Branding And Web Page",
  },
  {
    icon: "/figmaAssets/logomark-3.svg",
    text: "Write A Report Based On My Website Data",
  },
  {
    icon: "/figmaAssets/logomark-1.svg",
    text: "Write A Tailored, Engaging Content, With A Focus Quality",
  },
];

export const TaskCardsSection = () => {
  return (
    <section className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full max-w-5xl">
      {taskCards.map((card, index) => (
        <Card
          key={index}
          data-testid={`card-task-${index}`}
          className="w-full sm:flex-1 h-[140px] bg-[#3c3c3c] rounded-2xl overflow-hidden border border-solid border-[#ffffff1a] cursor-pointer hover:bg-[#444444] transition-colors"
        >
          <CardContent className="relative w-full h-full p-5">
            <img className="w-[34px] h-[34px]" alt="Logomark" src={card.icon} />
            <p className="absolute bottom-5 left-5 right-5 [font-family:'Manrope',Helvetica] font-medium text-[#ffffff80] text-sm sm:text-sm tracking-[0] leading-[21px]">
              {card.text}
            </p>
          </CardContent>
        </Card>
      ))}
    </section>
  );
};
