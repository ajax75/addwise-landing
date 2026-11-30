import Nav from './components/Nav.jsx';
import Loader from './components/Loader.jsx';
import { Approach, Contact, Hero, Packages, Process, Reviews, Services, Work } from './components/Sections.jsx';
import { ActionBar, Closing } from './components/Closing.jsx';

// Order: the creative promise first, then work, services and process; prices come late and quietly.
export default function App({ hero = 'map' }) {
  return (
    <>
      <Loader />
      <Nav />
      <main id="main">
        <span id="top" />
        <Hero variant={hero} />
        <Work />
        <Services />
        <Approach />
        <Process />
        <Reviews />
        <Packages />
        <Contact />
      </main>
      <Closing />
      <ActionBar />
    </>
  );
}
