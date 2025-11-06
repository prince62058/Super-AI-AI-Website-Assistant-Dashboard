import {
  ChevronDownIcon,
  GlobeIcon,
  ImageIcon,
  PlusIcon,
  SendIcon,
} from "lucide-react";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const ChatInputSection = () => {
  const [message, setMessage] = useState("");

  const actionButtons = [
    {
      icon: PlusIcon,
      label: "Add Attachment",
    },
    {
      icon: ImageIcon,
      label: "Use Image",
    },
  ];

  return (
    <div className="flex flex-col w-full items-center gap-4 sm:gap-4 md:gap-6 relative max-w-7xl px-3 sm:px-4 lg:px-6">
      <div className="flex flex-col items-start gap-4 sm:gap-6 md:gap-8 p-4 sm:p-5 md:p-6 lg:p-8 relative self-stretch w-full bg-[#212121] rounded-xl sm:rounded-xl overflow-hidden border border-solid border-[#ffffff1a]">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask me anything..."
          className="w-full min-h-[80px] sm:min-h-[60px] bg-transparent border-none text-white text-base sm:text-lg resize-none focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-[#ffffffcc] [font-family:'Manrope',Helvetica] p-0"
          maxLength={1500}
        />
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-4 relative self-stretch w-full">
          <div className="relative w-fit [font-family:'Manrope',Helvetica] font-normal text-transparent text-lg sm:text-lg tracking-[0] leading-6">
            <span className="font-semibold text-[#ffffffcc]">
            </span>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                data-testid="button-web-filter"
                className="inline-flex items-center gap-2 sm:gap-2 px-4 sm:px-3 py-2 h-auto bg-[#ffffff1a] rounded-[60px] border border-solid border-transparent hover:bg-[#ffffff26]"
              >
                <GlobeIcon className="w-4 h-4 sm:w-4 sm:h-4 text-white" />
                <div className="relative w-fit [font-family:'Manrope',Helvetica] font-bold text-white text-sm sm:text-sm tracking-[0] leading-[21px] whitespace-nowrap">
                  All Web
                </div>
                <ChevronDownIcon className="w-4 h-4 sm:w-4 sm:h-4 text-white" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>All Web</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 md:gap-6 px-0 py-0 relative self-stretch w-full">
          <div className="inline-flex items-center gap-3 sm:gap-4 md:gap-6 relative flex-wrap">
            {actionButtons.map((button, index) => {
              const IconComponent = button.icon;
              return (
                <Button
                  key={index}
                  variant="ghost"
                  data-testid={`button-${button.label.toLowerCase().replace(/\s+/g, '-')}`}
                  className="inline-flex items-center gap-1.5 sm:gap-2 h-auto p-0 hover:bg-transparent"
                >
                  <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-[#ffffff99]" />
                  <div className="relative w-fit [font-family:'Manrope',Helvetica] font-medium text-[#ffffff99] text-xs sm:text-sm md:text-base tracking-[0] leading-[21px] whitespace-nowrap">
                    {button.label}
                  </div>
                </Button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-3 sm:gap-4 md:gap-5 relative self-end sm:self-auto">
            <div className="relative w-fit [font-family:'Manrope',Helvetica] font-medium text-[#ffffffb2] text-xs sm:text-sm md:text-base tracking-[0] leading-[21px] whitespace-nowrap" data-testid="text-character-count">
              {message.length}/1500
            </div>

            <Button data-testid="button-send" className="flex w-11 h-11 sm:w-11 sm:h-11 md:w-12 md:h-12 items-center justify-center gap-2 p-2.5 sm:p-3 bg-white rounded-lg hover:bg-gray-100">
              <SendIcon className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
            </Button>
          </div>
        </div>
      </div>

      <div className="relative self-stretch [font-family:'Manrope',Helvetica] font-normal text-transparent text-[11px] sm:text-sm md:text-base text-center tracking-[0] leading-[16px] sm:leading-[21px] md:leading-6 px-2 sm:px-4">
        <span className="font-medium text-[#ffffffb2]">
          Centra may display inaccurate info, so please double check the
          response.
        </span>
        <span className="font-bold text-white underline">
          {" "}
          Your Privacy &amp; Centra AI
        </span>
      </div>
    </div>
  );
};