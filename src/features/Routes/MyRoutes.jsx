import { Route, Routes } from "react-router";
import Home from "../home/pages/Home";
import Projects from "../projects/pages/Projects";
import Skills from "../skills/pages/Skills";
import Blogs from "../blogs/pages/Blogs";
import Contact from "../contact/pages/Contact";
const MyRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/skills" element={<Skills />} />
      <Route path="/blogs" element={<Blogs />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
};
export default MyRoutes;
