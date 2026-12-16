import { MousePointerClick } from "lucide-react";
import { NoticeDialog } from "./components/common/NoticeDialog";
import { useAppRuntime } from "./hooks/ac/useAppRuntime";
import { useStartup } from "./hooks/useStartup";
import { ACTimingSection } from "./components/autoclicker/ACTimingSection";
import { ACBoundariesSection } from "./components/autoclicker/ACBoundariesSection";
import { ACClickSection } from "./components/autoclicker/ACClickSection";
import { ACEstimateWidget } from "./components/autoclicker/ACEstimateWidget";
import { ACHeader } from "./components/autoclicker/ACHeader";
import { ACHotkeysSection } from "./components/autoclicker/ACHotkeysSection";
import { ACLimitsSection } from "./components/autoclicker/ACLimitsSection";
import { ACPositionSection } from "./components/autoclicker/ACPositionSection";
import { ACOptionsSection } from "./components/autoclicker/options/ACOptionsSection";
import { ACScreenMapWidget } from "./components/autoclicker/screen-map/ACScreenMapWidget";

/** Root component of the `main` window. */
export default function App() {
  useAppRuntime(); // backend events + elapsed timer (once for the whole app)
  const ready = useStartup(); // loads saved options + linked profile before showing settings

  if (!ready) return null;

  return (
    <div className="flex h-screen bg-app-bg text-app-text-primary antialiased">
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-14 border-b border-app-border px-6 flex items-center justify-between bg-app-surface">
          <div className="flex items-center space-x-2.5">
            <MousePointerClick className="size-4 text-app-text-muted shrink-0" />
            <h2 className="font-semibold text-sm capitalize text-app-text-primary">
              Auto Clicker
            </h2>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-6">
          <div className="flex flex-col-reverse lg:grid lg:grid-cols-5 gap-6 items-stretch">
            <div className="lg:col-span-3 space-y-6">
              <ACTimingSection />
              <ACClickSection />
              <ACPositionSection />
              <ACLimitsSection />
              <ACBoundariesSection />
            </div>

            <div className="lg:col-span-2 space-y-6">
              <ACHeader />
              <ACScreenMapWidget />
              <ACEstimateWidget />
              <ACHotkeysSection />
              <ACOptionsSection />
            </div>
          </div>
        </section>
      </main>
      <NoticeDialog />
    </div>
  );
}
