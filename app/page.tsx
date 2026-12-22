import { LuxuryStore } from "@/components/luxury-store";
import { SitePreferencesProvider } from "@/components/site-preferences";

export default function Home() {
  return (
    <SitePreferencesProvider>
      <LuxuryStore />
    </SitePreferencesProvider>
  );
}
