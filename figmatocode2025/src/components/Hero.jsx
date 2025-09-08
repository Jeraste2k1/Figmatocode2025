export default function Hero() {
  return (
    <section
      className="relative w-full min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20"
      style={{
        backgroundImage: "url('/3ddbb9e6a26b4b73490f5d424ac3fb2428cfbf19.jpg')",
    backgroundSize:"auto",
    backgroundPosition: "top",
    backgroundRepeat: "no-repeat",
    backgroundAttachment:"",
      }}
    >
      {/* Overlay sombre pour améliorer la lisibilité du texte */}
      <div className="absolute inset-0 "></div>
      <p className=" hover:bg-[#ECECEC]  border border-[#ECECEC] text-[#ECECEC] py-0 md:py-2  px-4 rounded-full hover:text-black -mt-30 md:mt-28 ">
            We just raised $20M in Series B. Learn more
          </p>
      {/* Contenu texte */}
      <div className="relative z-10 max-w-3xl mx-auto text-white space-y-6">
  <h1 className="text-4xl md:text-6xl font-extrabold pt-4 leading-tight bg-gradient-to-t from-[#BEBEBE] via-[#BEBEBE] to-[#ECECEC] bg-clip-text text-transparent">
    Modern analytics <br />
    for the modern world
  </h1>
  <p className="text-[0.7rem] md:text-xl text-gray-300  md:px-20 flex" >
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
  </p>
  <ul className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-6 pt-4 text-[#ECECEC]">
    <li className="bg-[#ECECEC] hover:bg-[#0B0121] hover:text-[#ECECEC] hover:border hover:border-[#ECECEC] text-black py-2 px-6 rounded-full cursor-pointer">
      Download the app
    </li>
    <li className="hidden md:block bg-[#0B0121] hover:bg-[#ECECEC] border border-[#ECECEC] text-[#ECECEC] py-2 px-6 rounded-full hover:text-black cursor-pointer">
      Talk to an expert
    </li>
  </ul>
</div>

      {/* Mockup Dashboard */}
      <div className="relative z-10 mt-12 max-w-4xl w-full px-6 py-4">
  {/* Glow derrière l'image */}
  <div className=" inset-0 bg-[#1c0f38]  rounded-2xl border border-gray-700 [box-shadow:0px_0.5px_0px_0px_#FFFFFF80_inset,0px_-2px_40px_0px_#BB9BFF26,0px_-2px_10px_0px_#E9DFFF4D]">
         

  <img
    src="/votflowdashboard.png"
    alt="Dashboard preview"
    className="relative w-full rounded-xl border border-purple-500/30"
  />
   </div>
</div>

    </section>
  );
}
