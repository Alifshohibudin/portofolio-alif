import { useRef } from 'react'
import {gsap} from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
    const sectionRef=useRef(null);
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
  id="experience"
  ref={sectionRef}
  className="py-20 bg-slate-950 text-white"
>
  <div className="max-w-5xl mx-auto px-6">
    {/* Heading */}
    <div className="mb-12">
      <p className="text-blue-400 font-semibold tracking-widest uppercase">
        Experience
      </p>
      <h2 className="text-4xl font-bold mt-2">
        Work Experience
      </h2>
      <p className="text-gray-400 mt-3">
        My professional journey and career development.
      </p>
    </div>

    {/* Timeline */}
    <div className="relative border-l border-slate-700 ml-3 space-y-10">

      {/* Experience 1 */}
      <div className="relative pl-10">
        <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-blue-500 border-4 border-slate-950"></div>

        <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 hover:border-blue-500 transition-all duration-300">
          <h3 className="text-xl font-semibold">
            Kitchen Crew / Waiter
          </h3>

          <p className="text-blue-400 mt-1">
            Pizza Hut Indonesia
          </p>

          <span className="text-sm text-gray-500">
            2018
          </span>

          <p className="mt-4 text-gray-300 leading-7">
            Bertanggung jawab dalam pelayanan pelanggan, membantu operasional
            kitchen, menjaga kualitas makanan, kebersihan area kerja, serta
            memastikan pelayanan berjalan cepat dan sesuai standar perusahaan.
          </p>
        </div>
      </div>

      {/* Experience 2 */}
      <div className="relative pl-10">
        <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-blue-500 border-4 border-slate-950"></div>

        <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 hover:border-blue-500 transition-all duration-300">
          <h3 className="text-xl font-semibold">
            Freelance Courier
          </h3>

          <p className="text-blue-400 mt-1">
            Cake Delivery Service
          </p>

          <span className="text-sm text-gray-500">
            2020
          </span>

          <p className="mt-4 text-gray-300 leading-7">
            Mengelola pengantaran pesanan kue kepada pelanggan secara tepat
            waktu, menjaga kualitas produk selama proses distribusi, serta
            memberikan pelayanan yang ramah kepada pelanggan.
          </p>
        </div>
      </div>

      {/* Experience 3 */}
      <div className="relative pl-10">
        <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-green-500 border-4 border-slate-950 animate-pulse"></div>

        <div className="bg-slate-900 rounded-xl p-6 border border-green-500 shadow-lg shadow-green-500/10">
          <div className="flex justify-between items-start flex-wrap gap-3">
            <div>
              <h3 className="text-xl font-semibold">
                Administration & IT Support
              </h3>

              <p className="text-green-400 mt-1">
                PT Dirgantara Cahaya Abadi
              </p>
            </div>

            <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
              2023 - Present
            </span>
          </div>

          <p className="mt-4 text-gray-300 leading-7">
            Bertanggung jawab dalam administrasi perusahaan distributor alat
            kesehatan, pengelolaan data inventori, penyusunan dokumen, serta
            mengembangkan aplikasi ERP internal menggunakan React, Node.js,
            Google Sheets API, dan Microsoft Excel Automation untuk mendukung
            operasional perusahaan.
          </p>
        </div>
      </div>

    </div>
  </div>
</section>

)
}

export default Experience