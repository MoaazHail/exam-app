import About from './_components/about';
import Community from './_components/community';
import Feedback from './_components/feedback';
import Hero from './_components/hero';
import LandingFooter from './_components/landing-footer';
import LandingNavbar from './_components/landing-navbar';
import Plans from './_components/plans';

export default function page() {
  return (
    <>
      <LandingNavbar />
      <main>
        <Hero />
        <About />
        <Community />
        <Plans />
        <Feedback />
      </main>
      <LandingFooter />
    </>
  );
}
