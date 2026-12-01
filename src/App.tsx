import ErrorBoundary from "@/components/shared/ErrorBoundary";
import { ScrollToTop } from "@/components/shared/ScrollToTop";
import { PageChromeProvider } from "@/contexts";
import { AppRoutes, type LegalPages } from "@/app/AppRoutes";

function App({ legal }: { legal?: LegalPages }) {
  return (
    <ErrorBoundary>
      <ScrollToTop />
      <div className="min-h-screen bg-neutral-50">
        <PageChromeProvider>
          <AppRoutes legal={legal} />
        </PageChromeProvider>
      </div>
    </ErrorBoundary>
  );
}

export default App;
