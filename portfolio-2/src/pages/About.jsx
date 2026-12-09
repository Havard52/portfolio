
export default function About() {
  return (
    <section className="flex min-h-[450px] items-center justify-center border-y-2 border-black bg-[#F2ECE4] px-5 py-12">
                <div className="w-full max-w-[700px]">
                <h2 className="mb-2 ml-5 text-3xl"> About me</h2>
                <div className="flex flex-wrap items-center justify-center gap-6 border-2 border-b-8 border-r-8 border-black bg-[#FFF677] p-6">
                <img src="/images/havard517px-2.png" alt="Portrait of Håvard Vavik" className="w-[200px] border-2 border-b-8 border-r-8 border-black"/>
                <div className="max-w-[350px] space-y-4 font-bold">
                    <p>Hi, I'm a creative fellow, born and raised in Oslo, Norway.
                    </p>
                    <p>I enjoy a challenge and love working at the intersection
                    between design and development.</p>
                    <p>I am currently completing my frontend development
                    studies at Noroff.</p>
                    <p>If you have any questions, feel free to get in touch.
                    You will find my contact information on the Contact page.</p>
                </div>
                </div>
            </div>
    </section>
  );}
