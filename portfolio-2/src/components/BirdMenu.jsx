import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";


const birds = [
  {
    title: "Projects",
    path: "/projects",
    image: "/images/lefty bird.png",
  },{
    title: "Contact",
    path: "/contact",
    image: "/images/Center bird.png",
  },{
    title: "About",
    path: "/about",
    image: "/images/Right bird.png",
  },];


export default function BirdMenu() {
  const location = useLocation();
  const navigate = useNavigate();

  const [flyingBird, setFlyingBird] = useState(null);
  const [returningBird, setReturningBird] = useState(null);
  const [landing, setLanding] = useState(false);

  useEffect(() => {
    if (!returningBird) return;

    const start = setTimeout(() => {
      setLanding(true);
    }, 50);

    const finish = setTimeout(() => {
      setReturningBird(null);
      setLanding(false);
    }, 750);

    return () => {
      clearTimeout(start);
      clearTimeout(finish);
    };
  }, [returningBird]);


  function handleBirdClick(event, path) {
    event.preventDefault();

    if (flyingBird || returningBird) return;
    const previousPath = location.pathname;
    setFlyingBird(path);

    setTimeout(() => {
      if (birds.some((bird) => bird.path === previousPath)) {
        setReturningBird(previousPath);
      }

      navigate(path);
      setFlyingBird(null);
    }, 700);}

  return (
      <div className="relative z-10 hidden h-[120px] md:block">
      <div className="absolute top-[120px] w-full border-b-2 border-black"></div>
      <div className="absolute top-[70px] right-0 flex items-start justify-end gap-16 px-24">

        {birds.map((bird) => {
          const isFlying = flyingBird === bird.path;
          const isReturning = returningBird === bird.path;
          const isActive = location.pathname === bird.path;

          return (
            <Link
              key={bird.path}
              to={bird.path}
              onClick={(event) =>
                handleBirdClick(event, bird.path)
              }
              className={`group relative flex items-start gap-3 ${
                isActive ? "invisible" : ""
              }`}>
              <div className="relative h-[115px] w-[35px]">
                <img
                  src={
                    isFlying || isReturning
                      ? "/images/flying-bird.png"
                      : bird.image
                  }
                    alt="Bird"
                    className={`absolute left-1/2 top-0 h-[115px] w-auto max-w-none -translate-x-1/2 ease-in-out ${
                      isFlying
                        ? "-translate-y-[100vh] opacity-0 transition-all duration-700"
                        : isReturning
                        ? landing
                          ? "translate-y-0 transition-transform duration-700"
                          : "-translate-y-[100vh]"
                        : "transition-transform duration-300 group-hover:-translate-y-3"
                    }`}/>
              </div>
           <motion.h3
                  initial={false}
                  animate={{ opacity: isReturning || isFlying || isActive ? 0 : 1 }}
                  transition={{
                    duration: isReturning || isFlying || isActive ? 0 : 0.8,
                    ease: "easeInOut",
                  }}
                  className="mt-[30px] text-lg font-bold">
                  {bird.title}
                </motion.h3>
            </Link>
          );
        })}

      </div>
    </div>
  );}