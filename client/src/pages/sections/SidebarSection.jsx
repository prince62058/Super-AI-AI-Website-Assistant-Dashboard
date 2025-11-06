import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useSidebar } from "@/components/ui/sidebar";

const navigationItems = [
  {
    icon: "/figmaAssets/tabler-icon-brand-hipchat.svg",
    label: "AI Chat",
    active: true,
  },
  {
    icon: "/figmaAssets/tabler-icon-video-minus.svg",
    label: "AI Video",
    active: false,
  },
  {
    icon: "/figmaAssets/tabler-icon-photo.svg",
    label: "AI Image",
    active: false,
  },
  {
    icon: "/figmaAssets/tabler-icon-code.svg",
    label: "AI Development",
    active: false,
  },
];

const previousChats = [
  {
    icon: "/figmaAssets/inbox-icon.svg",
    text: "Describe the benefits for adopting",
  },
  {
    icon: "/figmaAssets/inbox-icon.svg",
    text: "Generate a list current website of materials",
  },
  {
    icon: "/figmaAssets/inbox-icon.svg",
    text: "Condense the following sentence",
  },
  {
    icon: "/figmaAssets/inbox-icon-2.svg",
    text: "Describe what post modern will be",
  },
];

export const SidebarSection = () => {
  const { toggleSidebar } = useSidebar();

  return (
    <aside className="flex flex-col w-full max-w-[300px] items-start gap-5 p-4 bg-[#111111] h-full overflow-hidden">
      <header className="flex items-center justify-between w-full flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-[34px] h-[34px] p-2 bg-[#4956f4] rounded-lg shadow-[inset_4px_4px_4px_#ffffff26,inset_-4px_-4px_4px_#ffffff26]">
            <div className="relative w-4 h-[18px]">
              <img
                className="absolute w-full h-[91.67%] top-[4.17%] left-0"
                alt="Logomark"
                src="/figmaAssets/logomark-2.svg"
              />
            </div>
          </div>

          <img
            className="w-[68.65px] h-[18.51px]"
            alt="Super AI"
            src="/figmaAssets/superai.svg"
          />
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="h-auto p-1 bg-[#ffffff1a] rounded-lg border border-[#eaeaea1a] hover:bg-[#ffffff26]"
        >
          <img
            className="w-5 h-5"
            alt="MenuIcon icon"
            src="/figmaAssets/menu-icon.svg"
          />
        </Button>
      </header>

      <div className="flex flex-col items-start justify-between flex-1 w-full overflow-y-auto overflow-x-hidden scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <nav className="flex flex-col items-start gap-5 w-full flex-shrink-0">
          <section className="flex flex-col items-start gap-2 w-full">
            <div className="flex items-center justify-center gap-2.5 w-full">
              <h2 className="flex-1 [font-family:'Manrope',Helvetica] font-normal text-[#ffffff4c] text-sm tracking-[0] leading-[21px]">
                General
              </h2>
            </div>

            <div className="flex flex-col items-start w-full gap-1">
              {navigationItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className={`h-11 w-full justify-start gap-3 px-4 py-2.5 rounded-lg ${
                    item.active
                      ? "bg-[#ffffff1a] hover:bg-[#ffffff26]"
                      : "hover:bg-[#ffffff0d]"
                  }`}
                  data-testid={`button-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <img className="w-5 h-5" alt={item.label} src={item.icon} />
                  <span
                    className={`[font-family:'Manrope',Helvetica] font-medium text-[15px] tracking-[0] leading-5 ${
                      item.active ? "text-white" : "text-[#999999]"
                    }`}
                  >
                    {item.label}
                  </span>
                </Button>
              ))}
            </div>
          </section>

          <section className="flex flex-col items-start gap-2 w-full">
            <div className="flex items-center justify-center gap-2.5 w-full">
              <h2 className="flex-1 [font-family:'Manrope',Helvetica] font-normal text-[#ffffff4c] text-sm tracking-[0] leading-[21px]">
                Previous Chat
              </h2>
            </div>

            <div className="flex flex-col items-start gap-2 w-full">
              {previousChats.map((chat, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="h-auto min-h-[52px] w-full justify-start gap-3 px-4 py-3 rounded-lg border border-[#ffffff1a] hover:bg-[#ffffff0d]"
                  data-testid={`button-chat-${index}`}
                >
                  <img
                    className="w-4 h-4 flex-shrink-0"
                    alt="InboxIcon icon"
                    src={chat.icon}
                  />
                  <span className="flex-1 text-left [font-family:'Manrope',Helvetica] font-normal text-[#999999] text-[14px] tracking-[0] leading-5 line-clamp-2">
                    {chat.text}
                  </span>
                </Button>
              ))}
            </div>
          </section>
        </nav>

        <div className="flex flex-col items-start gap-4 w-full flex-shrink-0">
          <Card className="w-full rounded-2xl overflow-hidden border-0 bg-[linear-gradient(180deg,#5865F2_0%,#4752C4_100%)] shadow-lg">
            <CardContent className="p-4 flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <img
                    className="w-6 h-6"
                    alt="Help icon"
                    src="/figmaAssets/help-icon-container.svg"
                  />
                </div>
                <div className="flex flex-col items-start gap-1">
                  <h3 className="[font-family:'Manrope',Helvetica] font-bold text-white text-[15px] tracking-[0] leading-[20px]">
                    Upgrade Plan
                  </h3>
                  <p className="[font-family:'Manrope',Helvetica] font-normal text-white/70 text-[13px] tracking-[0] leading-[18px]">
                    More access to the best models
                  </p>
                </div>
              </div>
              <Button className="w-full h-10 bg-white text-[#111111] hover:bg-white/90 rounded-lg border-0 font-semibold text-[14px]" data-testid="button-upgrade">
                Upgrade Plan
              </Button>
            </CardContent>
          </Card>

          <div className="flex justify-between items-center w-full pt-2 pb-3 px-2 rounded-lg">
            <div className="inline-flex gap-3 items-center">
              <div className="w-10 h-10 rounded-full bg-[#333333] flex items-center justify-center">
                <span className="text-white font-semibold text-sm">JD</span>
              </div>
              <div className="flex flex-col items-start gap-0.5">
                <h4 className="[font-family:'Manrope',Helvetica] font-semibold text-white text-[14px] tracking-[0] leading-[18px]">
                  John Doe
                </h4>
                <p className="[font-family:'Manrope',Helvetica] font-normal text-[#999999] text-[12px] tracking-[0] leading-[16px]">
                  johndoe@gmail.com
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 p-0 hover:bg-[#ffffff0d] rounded-md"
              data-testid="button-user-menu"
            >
              <img className="w-4 h-4" alt="More" src="/figmaAssets/more.svg" />
            </Button>
          </div>
        </div>
      </div>
    </aside>
  );
};
