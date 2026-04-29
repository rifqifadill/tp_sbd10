import React, { useState, useEffect } from 'react';


const response = {
  page: 1,
  results: [
    {
      userId: 1, id: 1,
      title: "Gambar 1",
      body: "Gambar 1",
      image: "",
    },
    {
      userId: 1, id: 2,
      title: "Gambar 2",
      body: "Gambar 2",
      image: "",
    },
    {
      userId: 1, id: 3,
      title: "Gambar 3",
      body: "Gambar 3",
      image: "",
    }
  ]
};

export default function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`Keren! Angka saat ini (${count}) adalah kelipatan 10!`);
    }
  }, [count]);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-slate-50 to-gray-200 text-slate-800 font-['Poppins']">
      
      
      <nav className="bg-emerald-800 text-white p-4 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto flex justify-between items-center px-4">
          <div className="text-xl font-bold tracking-wide">
            Muhamad Rifqi Fadil Itsnain
          </div>
          <ul className="flex space-x-8 text-sm font-medium">
            <li><a href="#home" className="hover:text-emerald-300 transition-colors">Home</a></li>
            <li><a href="#profile" className="hover:text-emerald-300 transition-colors">Profile</a></li>
            <li><a href="#contact" className="hover:text-emerald-300 transition-colors">Contact</a></li>
          </ul>
        </div>
      </nav>

      <main className="container mx-auto p-6 md:p-10 space-y-16">
        
       
        <section className="bg-white/70 backdrop-blur-md p-10 rounded-2xl shadow-xl border border-white max-w-sm mx-auto text-center mt-6">
          <h2 className="text-2xl font-bold mb-2 text-emerald-900">Counter Demo</h2>
          <p className="text-gray-500 text-sm mb-6">Uji coba useState & useEffect</p>
          
          <div className="text-6xl font-bold mb-8 text-slate-700">{count}</div>
          
          <div className="flex justify-center space-x-4">
            <button 
              onClick={decrement}
              className="px-5 py-2.5 bg-rose-500 text-white rounded-full hover:bg-rose-600 hover:shadow-lg transition-all font-semibold"
            >
              Kurang -
            </button>
            <button 
              onClick={reset}
              className="px-5 py-2.5 bg-slate-500 text-white rounded-full hover:bg-slate-600 hover:shadow-lg transition-all font-semibold"
            >
              Reset
            </button>
            <button 
              onClick={increment}
              className="px-5 py-2.5 bg-emerald-500 text-white rounded-full hover:bg-emerald-600 hover:shadow-lg transition-all font-semibold"
            >
              Tambah +
            </button>
          </div>
        </section>

        
        <section id="home" className="pt-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-emerald-900">Daftar Konten Data</h2>
            <div className="h-1 w-20 bg-emerald-500 mx-auto mt-4 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
            {response.results.map((item) => (
              <div 
                key={item.id} 
                className="bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col border border-gray-100 group"
              >
                
                <div className="overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-lg mb-3 text-emerald-950 leading-tight line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                      {item.body}
                    </p>
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center text-xs text-gray-400 font-medium">
                    <span className="bg-slate-100 px-3 py-1 rounded-full">User ID: {item.userId}</span>
                    <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">Post ID: {item.id}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}