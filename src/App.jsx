import { lazy, Suspense } from "react";
import LazyOnScroll from "./components/LazyOnScroll";
import Skeleton from "./components/Skeleton";

import Header from "./components/Header";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Footer from "./components/Footer";

// Lazy-loaded sections
const Skills = lazy(() => import("./sections/Skills"));
const Projects = lazy(() => import("./sections/Projects"));
const Contact = lazy(() => import("./sections/Contact"));

function App() {
  return (
    <>
      <Header />
      <Hero />
      <About />

      {/* SKILLS */}
      <LazyOnScroll fallback={<Skeleton height={300} />}>
        <Suspense fallback={<Skeleton height={300} />}>
          <Skills />
        </Suspense>
      </LazyOnScroll>

      {/* PROJECTS */}
      <LazyOnScroll fallback={<Skeleton height={400} />}>
        <Suspense fallback={<Skeleton height={400} />}>
          <Projects />
        </Suspense>
      </LazyOnScroll>

      {/* CONTACT */}
      <LazyOnScroll fallback={<Skeleton height={300} />}>
        <Suspense fallback={<Skeleton height={300} />}>
          <Contact />
        </Suspense>
      </LazyOnScroll>

      <Footer />
    </>
  );
}

export default App;