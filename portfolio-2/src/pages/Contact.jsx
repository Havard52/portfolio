export default function Contact() {
  return (
    <section className="flex min-h-[450px] items-center justify-center border-y-2 border-black bg-[#FFD6FD] px-5 py-12">
      <div className="w-full max-w-[400px]">
        <h2 className="mb-2 ml-5 text-3xl">Contact info</h2>
            <div className="space-y-4 border-2 border-b-8 border-r-8 border-black bg-[#FFF677] p-8 text-center font-bold">
            <p>E-mail: <a href="mailto:vavik13304@gmail.com" className="underline hover:opacity-60">vavik13304@gmail.com</a></p>
            <p>Phone: <a href="tel:+4797603128" className="underline hover:opacity-60">+47 97 60 31 28</a></p>
            <p><a href="https://github.com/Havard52" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-60">GitHub</a></p>
            <p><a href="https://www.linkedin.com/in/h%C3%A5vard-vavik-9a0401126/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-60">LinkedIn</a></p>
            <p><a href="https://www.facebook.com/havard.vavik/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-60">Facebook</a></p>
            <p><a href="https://soundcloud.com/vavik" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-60">SoundCloud</a></p>
        </div>
      </div>
    </section>
  );}
