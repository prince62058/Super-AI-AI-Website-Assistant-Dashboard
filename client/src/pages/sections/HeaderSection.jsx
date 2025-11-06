import { ChevronDownIcon, PlusIcon, Menu } from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSidebar } from "@/components/ui/sidebar";

export const HeaderSection = () => {
  const { toggleSidebar } = useSidebar();

  return (
    <header className="w-full h-[68px] flex items-center bg-[#111111] border-b border-solid border-[#ffffff1a]">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleSidebar}
        className="ml-4 h-10 w-10 bg-[#ffffff1a] rounded-lg border border-[#eaeaea1a] hover:bg-[#ffffff26]"
        data-testid="button-toggle-sidebar"
      >
        <Menu className="w-5 h-5 text-white" />
      </Button>
      
      <div className="flex items-center gap-4 ml-auto mr-4 my-3.5">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="h-10 gap-2 px-6 py-2.5 bg-[#ffffff1a] rounded-lg border border-solid border-transparent hover:bg-[#ffffff26]"
            >
              <img
                className="w-4 h-4"
                alt="Suggestion icon"
                src="/figmaAssets/suggestion-icon.svg"
              />
              <span className="[font-family:'Manrope',Helvetica] font-semibold text-white text-sm tracking-[-0.28px] leading-normal">
                Superai 2.0
              </span>
              <ChevronDownIcon className="w-5 h-5 text-white" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Superai 2.0</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button className="h-10 gap-2 pl-5 pr-6 py-2.5 bg-white rounded-lg hover:bg-gray-100">
          <PlusIcon className="w-5 h-5 text-[#111111]" />
          <span className="[font-family:'Manrope',Helvetica] font-bold text-[#111111] text-sm tracking-[-0.28px] leading-normal">
            New Chat
          </span>
        </Button>
      </div>
    </header>
  );
};
