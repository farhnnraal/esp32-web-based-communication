import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main 
      className="
        bg-linear-to-b from-rose-200 to-fuchsia-200
        w-full h-screen text-slate-800 gap-8
        flex flex-col pt-8
        [scrollbar-width:none] overflow-y-scroll
        px-4
      "
      >

      {/* Content landpage */}
      <div 
        className="
          w-full sm:w-lg mx-auto bg-white
          shadow-2xl shadow-slate-300 
          rounded-4xl p-8
          flex flex-col items-center 
        "
      >
        
        {/* Content introduction */}
        <div className="text-left">
          <h1 
            className="
              font-semibold sm:font-black text-xl text-center mb-6
            "
          >
            Konfigurasi
          </h1>
          <p className="mb-4">
            Sebelum bisa digunakan perangkat terlebih dahulu
            harus dikonfigurasikan untuk dapat bekerja dengan
            optimal.
          </p>
          <p className="mb-4">
            Tidak banyak yang harus dilakuakan, cukup ikuti 
            tahapan berikut dan perangkat mu akan siap,
          </p>
        </div>
        {/* End of content introduction */}

        {/* Content slider */}
        <div 
          className="
            snap-mandatory snap-x w-full
            flex flex-row p-8 my-4 space-x-8
            overflow-x-scroll [scrollbar-width:none]
            scroll-smooth border-2 border-rose-200
            shadow-lg shadow-slate-200 rounded-2xl
            cursor-default
            bg-linear-45 from-rose-700/10 to-pink-800/10
          "
        >

          {/* Content 1 */}
          <div
            className="
              min-w-full snap-center
              flex flex-col text-left
            "
          >
            <p className="mb-4 font-semibold">
              # Step 1
            </p>
            <p className="mb-4">
              This text will show up as content paragraph for content.
            </p>
            <p className="mb-4">
              This text will show up as content paragraph for content.
            </p>
          </div>
          {/* End of content 1 */}

          {/* Content 2 */}
          <div
            className="
              min-w-full snap-center
              flex flex-col text-left
            "
          >
            <p className="mb-4 font-semibold">
              # Step 2
            </p>
            <p className="mb-4">
              This text will show up as content paragraph for content.
            </p>
            <p className="mb-4">
              This text will show up as content paragraph for content.
            </p>
          </div>
          {/* End of content 2 */}

          {/* Content 3 */}
          <div
            className="
              min-w-full snap-center
              flex flex-col text-left
            "
          >
            <p className="mb-4 font-semibold">
              # Step 3
            </p>
            <p className="mb-4">
              This text will show up as content paragraph for content.
            </p>
            <p className="mb-4">
              This text will show up as content paragraph for content.
            </p>
          </div>
          {/* End of content 3 */}

        </div>
        {/* End of content slider */}

      </div>
      {/* End of content landpage */}

      {/* Content landpage */}
      <div
        className="
          w-full sm:w-lg mx-auto bg-white
          shadow-2xl shadow-slate-300 
          rounded-4xl p-8
          flex flex-col items-center 
        "
      >

        {/* Content introduction */}
        <div className="text-left">
          <h1 
            className="
              font-semibold sm:font-black text-xl text-center
              flex items-center gap-4
            "
          >
            Informasi Pengguna
            <svg className="cursor-pointer" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path className="stroke-slate-900 hover:stroke-rose-400" d="M10.75 2.44995C11.45 1.85995 12.58 1.85995 13.26 2.44995L14.84 3.79995C15.14 4.04995 15.71 4.25995 16.11 4.25995H17.81C18.87 4.25995 19.74 5.12995 19.74 6.18995V7.88995C19.74 8.28995 19.95 8.84995 20.2 9.14995L21.55 10.7299C22.14 11.4299 22.14 12.5599 21.55 13.2399L20.2 14.8199C19.95 15.1199 19.74 15.6799 19.74 16.0799V17.7799C19.74 18.8399 18.87 19.7099 17.81 19.7099H16.11C15.71 19.7099 15.15 19.9199 14.85 20.1699L13.27 21.5199C12.57 22.1099 11.44 22.1099 10.76 21.5199L9.18001 20.1699C8.88001 19.9199 8.31 19.7099 7.92 19.7099H6.17C5.11 19.7099 4.24 18.8399 4.24 17.7799V16.0699C4.24 15.6799 4.04 15.1099 3.79 14.8199L2.44 13.2299C1.86 12.5399 1.86 11.4199 2.44 10.7299L3.79 9.13995C4.04 8.83995 4.24 8.27995 4.24 7.88995V6.19995C4.24 5.13995 5.11 4.26995 6.17 4.26995H7.9C8.3 4.26995 8.86 4.05995 9.16 3.80995L10.75 2.44995Z" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path className="stroke-slate-900 hover:stroke-rose-400" d="M12 8.13V12.96" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path className="stroke-slate-900 hover:stroke-rose-400" d="M11.9945 16H12.0035" stroke="#292D32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </h1>
        </div>
        {/* End of content introduction */}
        
      </div>
      {/* End of content landpage */}

      {/* Content landpage */}
      <div
        className="
          w-full sm:w-lg mx-auto bg-white
          shadow-2xl shadow-slate-300 
          rounded-4xl p-8
          flex flex-col items-center 
        "
      >

        {/* Content introduction */}
        <div className="text-left">
          <h1 
            className="
              font-semibold sm:font-black text-xl text-center
              flex items-center gap-4
            "
          >
            Pengaturan Nebulasi
            <svg className="cursor-pointer" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path className="stroke-slate-900 hover:stroke-rose-400" d="M10.75 2.44995C11.45 1.85995 12.58 1.85995 13.26 2.44995L14.84 3.79995C15.14 4.04995 15.71 4.25995 16.11 4.25995H17.81C18.87 4.25995 19.74 5.12995 19.74 6.18995V7.88995C19.74 8.28995 19.95 8.84995 20.2 9.14995L21.55 10.7299C22.14 11.4299 22.14 12.5599 21.55 13.2399L20.2 14.8199C19.95 15.1199 19.74 15.6799 19.74 16.0799V17.7799C19.74 18.8399 18.87 19.7099 17.81 19.7099H16.11C15.71 19.7099 15.15 19.9199 14.85 20.1699L13.27 21.5199C12.57 22.1099 11.44 22.1099 10.76 21.5199L9.18001 20.1699C8.88001 19.9199 8.31 19.7099 7.92 19.7099H6.17C5.11 19.7099 4.24 18.8399 4.24 17.7799V16.0699C4.24 15.6799 4.04 15.1099 3.79 14.8199L2.44 13.2299C1.86 12.5399 1.86 11.4199 2.44 10.7299L3.79 9.13995C4.04 8.83995 4.24 8.27995 4.24 7.88995V6.19995C4.24 5.13995 5.11 4.26995 6.17 4.26995H7.9C8.3 4.26995 8.86 4.05995 9.16 3.80995L10.75 2.44995Z" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path className="stroke-slate-900 hover:stroke-rose-400" d="M12 8.13V12.96" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path className="stroke-slate-900 hover:stroke-rose-400" d="M11.9945 16H12.0035" stroke="#292D32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </h1>
        </div>
        {/* End of content introduction */}
        
      </div>
      {/* End of content landpage */}

      {/* Content landpage */}
      <div
        className="
          w-full sm:w-lg mx-auto bg-white
          shadow-2xl shadow-slate-300 
          rounded-4xl p-8
          flex flex-col items-center 
        "
      >

        {/* Content introduction */}
        <div className="text-left">
          <h1 
            className="
              font-semibold sm:font-black text-xl text-center
              flex items-center gap-4
            "
          >
            Tentang Nebulizer
            <svg className="cursor-pointer" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path className="stroke-slate-900 hover:stroke-rose-400" d="M10.75 2.44995C11.45 1.85995 12.58 1.85995 13.26 2.44995L14.84 3.79995C15.14 4.04995 15.71 4.25995 16.11 4.25995H17.81C18.87 4.25995 19.74 5.12995 19.74 6.18995V7.88995C19.74 8.28995 19.95 8.84995 20.2 9.14995L21.55 10.7299C22.14 11.4299 22.14 12.5599 21.55 13.2399L20.2 14.8199C19.95 15.1199 19.74 15.6799 19.74 16.0799V17.7799C19.74 18.8399 18.87 19.7099 17.81 19.7099H16.11C15.71 19.7099 15.15 19.9199 14.85 20.1699L13.27 21.5199C12.57 22.1099 11.44 22.1099 10.76 21.5199L9.18001 20.1699C8.88001 19.9199 8.31 19.7099 7.92 19.7099H6.17C5.11 19.7099 4.24 18.8399 4.24 17.7799V16.0699C4.24 15.6799 4.04 15.1099 3.79 14.8199L2.44 13.2299C1.86 12.5399 1.86 11.4199 2.44 10.7299L3.79 9.13995C4.04 8.83995 4.24 8.27995 4.24 7.88995V6.19995C4.24 5.13995 5.11 4.26995 6.17 4.26995H7.9C8.3 4.26995 8.86 4.05995 9.16 3.80995L10.75 2.44995Z" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path className="stroke-slate-900 hover:stroke-rose-400" d="M12 8.13V12.96" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path className="stroke-slate-900 hover:stroke-rose-400" d="M11.9945 16H12.0035" stroke="#292D32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </h1>
        </div>
        {/* End of content introduction */}
        
      </div>
      {/* End of content landpage */}

    </main>
  )
}

export default App