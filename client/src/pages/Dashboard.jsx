
import React from "react";
import { ChatInputSection } from "./sections/ChatInputSection";
import { HeaderSection } from "./sections/HeaderSection";
import { SidebarSection } from "./sections/SidebarSection";
import { TaskCardsSection } from "./sections/TaskCardsSection";
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";

export const Dashboard = () => {
  return (
    <SidebarProvider>
      <div className="bg-[#292929] w-full flex min-h-screen">
        <Sidebar side="left" variant="sidebar" collapsible="offcanvas">
          <SidebarSection />
        </Sidebar>

        <SidebarInset className="bg-[#292929] flex flex-col">
          <HeaderSection />
          
          <div className="flex-1 flex flex-col items-center justify-start pt-8 sm:pt-12 px-4 relative">
            <div className="relative mb-6 sm:mb-8">
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[92px] h-[92px] bg-[#ffffff99] rounded-[46px] blur-[52px]" />
              <img
                className="relative w-[100px] h-[100px] sm:w-[140px] sm:h-[140px] object-cover"
                alt="User avatar"
                src="/figmaAssets/user-avatar.png"
                data-testid="img-avatar"
              />
            </div>

            <div className="flex flex-col w-full max-w-[355px] sm:max-w-[600px] items-center gap-2 mb-8 sm:mb-12 px-4">
              <div className="relative self-stretch [font-family:'Manrope',Helvetica] font-medium text-[#ffffffb2] text-sm sm:text-base text-center tracking-[-0.32px] leading-[normal]" data-testid="text-greeting">
                Good Morning, John
              </div>

              <h1 className="relative self-stretch [font-family:'Manrope',Helvetica] font-bold text-white text-2xl sm:text-[28px] md:text-[32px] text-center tracking-[-0.56px] leading-[normal]" data-testid="text-heading">
                How can i assist you today?
              </h1>
            </div>

            <TaskCardsSection />

            <div className="w-full mt-auto pb-4">
              <ChatInputSection />
            </div>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};
