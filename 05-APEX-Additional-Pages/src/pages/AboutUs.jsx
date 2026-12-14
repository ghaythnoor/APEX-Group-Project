import AboutBreadcrumb from "../components/AboutBreadcrumb.jsx";
import AboutHero from "../components/AboutHero.jsx";
import AboutStory from "../components/AboutStory.jsx";
import AboutQuality from "../components/AboutQuality.jsx";
import AboutStandards from "../components/AboutStandards.jsx";
import AboutTeam from "../components/AboutTeam.jsx";
import AboutCommunity from "../components/AboutCommunity.jsx";
import AboutCallToAction from "../components/AboutCallToAction.jsx";
import AboutClosing from "../components/AboutClosing.jsx";
export default function AboutUs({ onContact, onUnavailable }) {

  return (
    <main className="w-full bg-surface min-h-screen">
      <div className="flex flex-col w-full"><AboutBreadcrumb onContact={onContact} onUnavailable={onUnavailable} /><AboutHero onContact={onContact} onUnavailable={onUnavailable} /><AboutStory onContact={onContact} onUnavailable={onUnavailable} /><AboutQuality onContact={onContact} onUnavailable={onUnavailable} /><AboutStandards onContact={onContact} onUnavailable={onUnavailable} /><AboutTeam onContact={onContact} onUnavailable={onUnavailable} /><AboutCommunity onContact={onContact} onUnavailable={onUnavailable} /><AboutCallToAction onContact={onContact} onUnavailable={onUnavailable} /><AboutClosing onContact={onContact} onUnavailable={onUnavailable} /></div>
    </main>
  );
}
