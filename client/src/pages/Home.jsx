import React from 'react'
import { useNavigate } from 'react-router-dom'


const Home = () => {

    const navigate = useNavigate();

  return (
    <div>

<section className="bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gridBackground.png')] w-full  bg-cover bg-center text-sm pb-44"><br /><br /><br />

    <div className="flex items-center gap-2 border border-slate-300 hover:border-slate-400/70 rounded-full w-max mx-auto px-4 py-2 ">
        <span>New announcement on your inbox</span>
        <button className="flex items-center gap-1 font-medium">
            <span>Read more</span>
            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.959 9.5h11.083m0 0L9.501 3.958M15.042 9.5l-5.541 5.54" stroke="#050040" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </button>
    </div>
    <h5 className="text-4xl md:text-7xl font-medium max-w-[850px] text-center mx-auto mt-8">
        Build apps faster with ui components
    </h5>

    <p className="text-sm md:text-base mx-auto max-w-2xl text-center mt-6 max-md:px-2">Build sleek, consistent UIs without wrestling with design systems, our components handle the heavy lifting so you can ship faster.</p>

    <div className="mx-auto w-full flex items-center justify-center gap-3 mt-4">
        <button className="bg-slate-800 hover:bg-black text-white px-6 py-3 rounded-full font-medium transition" onClick={() => navigate('/login')}>
            Get Started
        </button>
    </div>

</section>

    </div>
  )
}

export default Home