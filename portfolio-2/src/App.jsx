import { HashRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BirdMenu from "./components/BirdMenu";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import About from "./pages/About";
import ProjectArticle from "./pages/ProjectArticle";
import PageTransition from "./components/PageTransition";



export default function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-[#FFF677] p-2.5 font-['Tenor_Sans'] text-black">
          <div className="flex min-h-[calc(100vh-20px)] flex-col border-2 border-black">
             <Header/>
              <main className="flex-1">
                <BirdMenu/>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/projects" element={<PageTransition key="projects"><Projects /></PageTransition>} />
                    <Route path="/projects/:id" element={<PageTransition key="article"><ProjectArticle /></PageTransition>} />
                    <Route path="/contact" element={<PageTransition key="contact"><Contact /></PageTransition>} />
                    <Route path="/about" element={<PageTransition key="about"><About /></PageTransition>} />
                  </Routes>
                  </main>
            <Footer/>
        </div>
      </div>
    </HashRouter>
  );}