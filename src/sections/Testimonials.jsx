import KritikDanSaran from "../components/KritikDanSaran";

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-15 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-1">
          <span className="text-cyan-400 uppercase tracking-[4px] font-semibold">
            Testimonials
          </span>

          <h2 className="text-5xl font-bold text-white mt-4">
            Kritik & Saran
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Terima kasih telah mengunjungi portfolio saya. Silakan tinggalkan
            kritik, saran, maupun pesan agar saya dapat terus berkembang.
          </p>
          
        </div>
      </div>
      <KritikDanSaran />
    </section>
    
  );
};

export default Testimonials;