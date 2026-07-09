import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import {db} from "../firebase/firebase";

const KritikDanSaran = () => {
  const [nama, setNama] = useState("");
  const [pesan, setPesan] = useState("");
  const [komentar, setKomentar] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "kritik"),
      orderBy("createdAt", "desc")
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setKomentar(data);
    });

    return () => unsub();
  }, []);

  const kirim = async (e) => {
    e.preventDefault();

    if (!nama || !pesan) return;

    await addDoc(collection(db, "kritik"), {
      nama,
      pesan,
      createdAt: serverTimestamp(),
    });

    setNama("");
    setPesan("");
  };

  return (
    <section className="py-10 bg-slate-950 text-white">

      <div className="max-w-3xl mx-auto px-4">
        <form
          onSubmit={kirim}
          className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-5"
        >

          <input
            type="text"
            placeholder="Nama Anda"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="w-full rounded-lg bg-slate-800 p-4 outline-none"
          />

          <textarea
            rows="5"
            placeholder="Tulis kritik atau saran..."
            value={pesan}
            onChange={(e) => setPesan(e.target.value)}
            className="w-full rounded-lg bg-slate-800 p-4 outline-none"
          />

          <button
            className="w-full bg-cyan-500 py-3 rounded-xl hover:bg-cyan-400 transition"
          >
            Kirim
          </button>

        </form>

        <div className="mt-14">

          <h2 className="text-2xl font-semibold mb-6">
            💬 Pengunjung
          </h2>

          <div className="space-y-5">

            {komentar.map((item) => (

              <div
                key={item.id}
                className="bg-slate-900 rounded-xl border border-slate-800 p-5"
              >

                <div className="flex items-center gap-3">

                  <div className="w-12 h-12 rounded-full bg-cyan-500 flex items-center justify-center text-xl font-bold">

                    {item.nama.charAt(0).toUpperCase()}

                  </div>

                  <div>

                    <h3 className="font-semibold">
                      {item.nama}
                    </h3>

                    <p className="text-sm text-gray-400">
                      {item.createdAt?.toDate().toLocaleString("id-ID")}
                    </p>

                  </div>

                </div>

                <p className="mt-4 text-gray-300">
                  {item.pesan}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default KritikDanSaran;