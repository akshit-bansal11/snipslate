import { Downloads } from "@/components/downloads";
import { Features } from "@/components/features";
import { Hero } from "@/components/hero";
import { Modes } from "@/components/modes";
import { PrivacySection } from "@/components/privacy-section";
import { SettingsShowcase } from "@/components/settings-showcase";
import { Steps } from "@/components/steps";
import { container } from "@/lib/ui";

export default function Home() {
  return (
    <main id="main">
      <div className="border-b border-line-strong bg-surface py-3">
        <p className={`${container} text-fg`}>
          <strong>Snipslate is now part of Flick.</strong> Flick migrates your settings and keys on
          first run.{" "}
          <a className="text-accent-text underline" href="https://github.com/akshit-bansal11/flick">
            Get Flick on GitHub
          </a>
        </p>
      </div>
      <Hero />
      <Steps />
      <Modes />
      <Features />
      <SettingsShowcase />
      <PrivacySection />
      <Downloads />
    </main>
  );
}
