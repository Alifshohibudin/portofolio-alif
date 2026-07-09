import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  FaReact,
  FaJs,
  FaPython,
  FaPhp,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiNextdotjs,
} from "react-icons/si";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  {
    name: "React",
    icon: <FaReact />,
    experience: "2+ Years",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    name: "JavaScript",
    icon: <FaJs />,
    experience: "3+ Years",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
  },
  {
    name: "Python",
    icon: <FaPython />,
    experience: "2+ Years",
    color: "text-green-400",
    bg: "bg-green-500/10",
  },
  {
    name: "PHP",
    icon: <FaPhp />,
    experience: "2+ Years",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
  },
  {
    name: "Node.js",
    icon: <FaNodeJs />,
    experience: "2+ Years",
    color: "text-lime-400",
    bg: "bg-lime-500/10",
  },
  {
    name: "Next.js",
    icon: <SiNextdotjs />,
    experience: "1+ Year",
    color: "text-white",
    bg: "bg-white/10",
  },
  {
    name: "HTML5",
    icon: <FaHtml5 />,
    experience: "4+ Years",
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt />,
    experience: "4+ Years",
    color: "text-sky-400",
    bg: "bg-sky-500/10",
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss />,
    experience: "2+ Years",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    name: "Bootstrap",
    icon: <FaBootstrap />,
    experience: "4+ Years",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    name: "Git",
    icon: <FaGitAlt />,
    experience: "3+ Years",
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
  {
    name: "GitHub",
    icon: <FaGithub />,
    experience: "3+ Years",
    color: "text-gray-200",
    bg: "bg-slate-700/30",
  },
];

const Skills = () => {
    const sectionRef = useRef(null);
    const project1Ref=useRef(null);
    const project2Ref=useRef(null);
    const project3Ref=useRef(null);

useGSAP(()=>{
    const projects = [project1Ref.current, project2Ref.current, project3Ref.current];

    projects.forEach((card,index)=>{
        gsap.fromTo(
            card,
            {
                y:50,
                opacity:0
            },
            {
                y:0,
                opacity:1,
                duration:1,
                delay:0.3 *(index + 1),
                scrollTrigger:{
                    trigger:card,
                    start:'top bottom-=100'
                }
            }
        )

    })

        gsap.fromTo(
            sectionRef.current,
            {opacity:0},{opacity:1,duration:1.5}
        
        )
    },[]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-20">

            <span className="inline-block px-5 py-2 rounded-full
            bg-cyan-500/10 text-cyan-400 text-sm font-medium">

                MY SKILLS

            </span>

            <h2 className="mt-6 text-5xl font-bold">

                Technologies & Tools

            </h2>

            <p className="mt-5 text-gray-400 max-w-3xl mx-auto leading-8">

                I specialize in building modern web applications, ERP systems,
                inventory management software, and business automation solutions
                using the latest frontend and backend technologies.

            </p>

        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

        {skills.map((skill, index) => (
            <div
            key={index}
            className="skill-card group rounded-3xl border border-slate-800
            bg-white/5 backdrop-blur-lg
            hover:border-cyan-400
            hover:bg-slate-900
            hover:-translate-y-2
            transition-all duration-300
            p-7"
            >

            <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center
                ${skill.bg}`}
            >
                <span className={`text-4xl ${skill.color}`}>
                {skill.icon}
                </span>
            </div>

            <h3 className="mt-6 text-xl font-semibold">
                {skill.name}
            </h3>

            <div className="mt-6 flex items-center justify-between">


            </div>

            </div>
        ))}

        </div>
      </div>
    </section>
  );
};

export default Skills;