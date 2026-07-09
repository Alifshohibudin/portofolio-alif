import { useRef } from 'react'
import {gsap} from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';


gsap.registerPlugin(ScrollTrigger);

const ShowcaseSection = () => {
    const sectionRef=useRef(null);
    const project1Ref=useRef(null);
    const project2Ref=useRef(null);
    const project3Ref=useRef(null);
    const project4Ref=useRef(null);
    const project5Ref=useRef(null);

useGSAP(()=>{
    const projects = [project1Ref.current, project2Ref.current, project3Ref.current, project4Ref.current, project5Ref.current];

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
    id="project"
    ref={sectionRef}
    className="py-20 bg-slate-950 text-white"
  >
    <div className="max-w-7xl mx-auto px-6">

      {/* Heading */}
      <div className="mb-12">
        <p className="uppercase tracking-widest text-blue-400 font-semibold">
          Portfolio
        </p>

        <h2 className="text-4xl font-bold mt-2">
          Featured Projects
        </h2>

        <p className="text-gray-400 mt-3 max-w-2xl">
          Here are some applications and systems that I have designed and
          developed using modern web technologies.
        </p>
      </div>

      {/* Project Grid */}
      <div className="grid lg:grid-cols-2 gap-8">

        {/* Project 1 */}
        <div
          ref={project1Ref}
          className="group bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-blue-500 transition duration-300 hover:-translate-y-2"
        >
          <img
            src="/images/project1.png"
            alt="Qoming App"
            className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
          />

          <div className="p-7">

            <span className="text-sm text-blue-400">
              Mobile Application • 2024
            </span>

            <h3 className="text-2xl font-bold mt-2">
              QOMING APP
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              Islamic learning application developed using React Native and
              Tailwind CSS with a clean interface and an excellent user
              experience.
            </p>

            <div className="flex flex-wrap gap-2 mt-6">
              <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-sm">
                React Native
              </span>

              <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-sm">
                Tailwind
              </span>

              <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-sm">
                Firebase
              </span>
            </div>

            <div className="flex gap-4 mt-8">
              <button className="px-5 py-2 bg-blue-600 rounded-lg hover:bg-blue-500 transition">
                Live Demo
              </button>

              <button className="px-5 py-2 border border-slate-600 rounded-lg hover:border-blue-500 transition">
                GitHub
              </button>
            </div>

          </div>
        </div>

        {/* Right Side */}
        <div className="space-y-8">

          {/* Project 2 */}
          <div
            ref={project2Ref}
            className="group flex flex-col md:flex-row bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-green-500 transition duration-300"
          >

            <img
              src="/images/project2.png"
              alt="Stock Management System"
              className="md:w-60 h-56 object-cover group-hover:scale-105 transition duration-500"
            />

            <div className="p-6 flex flex-col justify-center">

              <span className="text-green-400 text-sm">
                ERP System • 2025
              </span>

              <h3 className="text-2xl font-semibold mt-2">
                Stock Management System
              </h3>

              <p className="text-gray-400 mt-3">
                Inventory management system featuring barcode, warehouse,
                purchasing, stock movements, and reporting.
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm">
                  React
                </span>

                <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">
                  Node.js
                </span>

                <span className="bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-sm">
                  Google Sheets API
                </span>
              </div>

            </div>

          </div>

          {/* Project 3 */}
          <div
            ref={project3Ref}
            className="group flex flex-col md:flex-row bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-pink-500 transition duration-300"
          >

            <img
              src="/images/project3.png"
              alt="Birthday Website"
              className="md:w-60 h-56 object-cover group-hover:scale-105 transition duration-500"
            />

            <div className="p-6 flex flex-col justify-center">

              <span className="text-pink-400 text-sm">
                Landing Page • 2023
              </span>

              <h3 className="text-2xl font-semibold mt-2">
                Birthday Greeting Website
              </h3>

              <p className="text-gray-400 mt-3">
                Interactive birthday greeting website featuring animations,
                background music, responsive layouts, and personalized messages.
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                <span className="bg-pink-500/20 text-pink-300 px-3 py-1 rounded-full text-sm">
                  HTML
                </span>

                <span className="bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-sm">
                  CSS
                </span>

                <span className="bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-sm">
                  JavaScript
                </span>
              </div>

            </div>

          </div>
        
        </div>
        {/* {Project 4}   */}
        <div
          ref={project4Ref}
          className="group bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-green-500 transition duration-300"
          >
          <img
            src="/images/project4.png"
            alt="automation"
            className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
          />

          <div className="p-7">

            <span className="text-sm text-blue-400">
              Automation Document • 2025
            </span>

            <h3 className="text-2xl font-bold mt-2">
              Create Automation Document
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              Membuat dokumen otomatis mengikuti persyaratan dokumen untuk tukar faktur pada tiap masing masing rumah sakit
            </p>

            <div className="flex flex-wrap gap-2 mt-6">
              <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-sm">
                Phyton
              </span>
              
            </div>

            <div className="flex gap-4 mt-8">
              <button className="px-5 py-2 bg-blue-600 rounded-lg hover:bg-blue-500 transition">
                Live Demo
              </button>

              <button className="px-5 py-2 border border-slate-600 rounded-lg hover:border-blue-500 transition">
                GitHub
              </button>
            </div>

          </div>
        </div>
        
        {/* {Project 5} */}
        
        <div
          ref={project5Ref}
          className="group bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-blue-500 transition duration-300 hover:-translate-y-2"
        >
          <img
            src="/images/project5.png"
            alt="Erp Mini"
            className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
          />

          <div className="p-7">

            <span className="text-sm text-blue-400">
              Erp Mini System
            </span>

            <h3 className="text-2xl font-bold mt-2">
              Erp-alif
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              Project yang masih dikembangkan lebih detail lagi dengan logika bisnis real, project ini dibuat untuk
              sebuah model ERP sederhana yang akan digunakan sebagai contoh data bisnis penjualan
            </p>

            <div className="flex flex-wrap gap-2 mt-6">
              <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-sm">
                React Native
              </span>

              <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-sm">
                Bootstrap
              </span>

              <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-sm">
                Google Sheet database API
              </span>
            </div>

            <div className="flex gap-4 mt-8">
              <button className="px-5 py-2 bg-blue-600 rounded-lg hover:bg-blue-500 transition">
                Live Demo
              </button>

              <button className="px-5 py-2 border border-slate-600 rounded-lg hover:border-blue-500 transition">
                GitHub
              </button>
            </div>

          </div>
        </div>
         
      </div>

    </div>
  </section>
);
}

export default ShowcaseSection