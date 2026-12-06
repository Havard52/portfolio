
export default function Footer() {
  return (
    <footer className="py-10 text-center">
                <div className="flex justify-center gap-5">

                    <a
                    href="https://www.facebook.com/havard.vavik/"
                    aria-label="Facebook"
                    className="transition hover:scale-125 hover:text-[#1877F2]"
                    >
                    <i className="fa-brands fa-facebook fa-2xl"></i>
                    </a>

                    <a
                    href="https://soundcloud.com/vavik"
                    aria-label="Soundcloud"
                    className="transition hover:scale-125 hover:text-[#ff7700]"
                    >
                    <i className="fa-brands fa-soundcloud fa-2xl"></i>
                    </a>

                    <a
                    href="https://www.linkedin.com/in/h%C3%A5vard-vavik-9a0401126/"
                    aria-label="LinkedIn"
                    className="transition hover:scale-125 hover:text-[#0a66c2]"
                    >
                    <i className="fa-brands fa-linkedin fa-2xl"></i>
                    </a>

                    <a
                    href="https://github.com/Havard52"
                    aria-label="GitHub"
                    className="transition hover:scale-125"
                    >
                    <i className="fa-brands fa-github fa-2xl"></i>
                    </a>

                </div>

      <p className="mt-6 text-sm font-bold"> All rights reserved Håvard Vavik</p>
    </footer>
  );}
