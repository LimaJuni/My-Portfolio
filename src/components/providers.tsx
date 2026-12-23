import SocketContextProvider from "@/contexts/socketio";
import Preloader from "./preloader";
import { ThemeProvider } from "./theme-provider";
import { Toaster } from "./ui/toaster";
import { TooltipProvider } from "./ui/tooltip";
import { GameContextProvider } from "@/contexts/game-context";
import MotionPreferences from "./motion-preferences";
import { I18nProvider } from "@/providers/I18nProvider";
import type { AbstractIntlMessages } from "next-intl";
import enMessages from "../../messages/en.json";

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <I18nProvider
      locale="en"
      messages={enMessages as unknown as AbstractIntlMessages}
      timeZone="Africa/Douala"
    >
      <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        disableTransitionOnChange
      >
        <MotionPreferences>
          <Preloader>
            <SocketContextProvider>
              <GameContextProvider>
                <TooltipProvider>{children}</TooltipProvider>
              </GameContextProvider>
              <Toaster />
            </SocketContextProvider>
          </Preloader>
        </MotionPreferences>
      </ThemeProvider>
    </I18nProvider>
  );
};
