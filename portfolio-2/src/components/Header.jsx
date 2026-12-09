
import { useState } from "react";
import { Link } from "react-router-dom";




export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
    { name: "About", path: "/about" },];



  return (
    <header className="relative mx-6 my-12 md:mx-10 md:my-20">
      <Link to="/"><h1 className="text-4xl md:text-5xl"> Håvard Vavik </h1></Link>

      <h3 className="text-lg">Frontend developer</h3>

      <button
        className="absolute right-0 top-0 cursor-pointer md:hidden"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}>
        <i className="fa-solid fa-bars fa-2xl"></i>
      </button>
      {menuOpen && (
            <nav className="absolute right-0 top-12 z-50 md:hidden">
            <ul className="flex flex-col">
                {links.map((link) => (
                <li key={link.path}>
                    <Link
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className="block w-48 border-2 border-black bg-[#FFF677] p-2 text-center text-xl hover:bg-[#FFFAB2]">
                    {link.name}
                    </Link>
                </li>))}
          </ul>
    </nav>
      )}
    </header>
  );}
