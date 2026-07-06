import { ChromeProvider } from "@/components/app-shell/chrome";
import { TopBar } from "@/components/app-shell/topbar";
import { Sidebar } from "@/components/app-shell/sidebar";
import { Footer } from "@/components/app-shell/footer";
import { AuthGuard } from "@/components/app-shell/auth-guard";
import { EvidenceProvider } from "@/components/evidence/evidence-drawer";
import { ProjectChat } from "@/components/chat/project-chat";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <ChromeProvider>
      <AuthGuard>
        <EvidenceProvider>
          <div className="flex flex-col min-h-screen">
            <TopBar />
            <div className="flex flex-1 min-w-0">
              <Sidebar />
              <div className="flex flex-col flex-1 min-w-0">
                <div className="flex-1 flex flex-col">{children}</div>
                <Footer />
              </div>
            </div>
          </div>
          <ProjectChat />
        </EvidenceProvider>
      </AuthGuard>
    </ChromeProvider>
  );
}
