import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import Navbar from "./Navbar";
import { Cursor } from "./ui";
import { Hero, About, Skills, Experience, Projects, Certifications, Education } from "./sections";
import { Contact, Footer } from "./Contact";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <MotionConfig reducedMotion="user">
    <span id="top" />
    <Cursor />
    <Navbar />
    <main className="mx-auto max-w-5xl px-5">
      <Hero /><About /><Skills /><Experience /><Projects /><Certifications /><Education /><Contact />
    </main>
    <div className="mx-auto max-w-5xl px-5"><Footer /></div>
  </MotionConfig>
);
