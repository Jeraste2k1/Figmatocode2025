export default function Features() {
  return (
    <div className="mx-5 md:mx-42" >
      <div className=" text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Features that <br /> work for your <br /> future.
            </h2>
            <p className="text-lg md:text-xl max-w-2xl mx-auto">
              Check out our amazing features and experience the power of Vaultflow for yourself.
            </p>
          </div>
        </div>
      </div>
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 ">

    <div className="bg-[#1c0f38] p-8 rounded-2xl border border-gray-700 [box-shadow:0px_0.5px_0px_0px_#FFFFFF80_inset,0px_-2px_40px_0px_#BB9BFF26,0px_-2px_10px_0px_#E9DFFF4D]">
      <div className=" items-center mb-4 ">
        <img src="/Analytic.png" alt="analytic" className="h-20 md:h-12" />
        <h3 className="text-2xl font-semibold pt-4">Analytics Dashboard</h3>
      </div>
      <p className="mb-6 text-gray-400">Our Analytics Dashboard provides a clear and intuitive interface for you to easily analyze your data. From customizable graphs to real-time data updates, our dashboard offers everything you need to gain valuable insights.</p>
      <a href="#" className="text-purple-400 font-medium hover:text-purple-300 transition duration-300">View Dashboard &rarr;</a>
    </div>

    <div className="bg-[#1c0f38] p-8 rounded-2xl border border-gray-700 [box-shadow:0px_0.5px_0px_0px_#FFFFFF80_inset,0px_-2px_40px_0px_#BB9BFF26,0px_-2px_10px_0px_#E9DFFF4D]">
          <div className=" items-center mb-4">
        <img src="/Digital.png" alt="Digital" className="h-20 md:h-12" />
        <h3 className="text-2xl font-semibold pt-4">Digital Credit Tokens</h3>
      </div>
      <p className="mb-6 text-gray-400">Reward your customers and incentivize engagement with our innovative digital credit tokens. Our tokens can be customized to match your branding, and are a flexible and scalable way to drive customer loyalty and encourage repeat business.</p>
      <a href="#" className="text-purple-400 font-medium hover:text-purple-300 transition duration-300">View Token &rarr;</a>
    </div>
  </div>
  <div className="grid  shadow-2xl gap-6 grid-col-1 md:grid-cols-2 my-10 bg-[#1c0f38] p-8 rounded-2xl border border-gray-700 [box-shadow:0px_0.5px_0px_0px_#FFFFFF80_inset,0px_-2px_40px_0px_#BB9BFF26,0px_-2px_10px_0px_#E9DFFF4D]">
    <div className="">
       <div className=" items-center mb-4 ">
        <img src="/Codecol.png" alt="Codecol" className="h-20 md:h-12" />
       
        <h3 className="text-2xl font-semibold pt-4">Code collaboration</h3>
      </div>
      <p className="mb-6 text-gray-400">Our advanced code synchronization technology ensures that your data is always up-to-date and accurate, no matter where it's coming from. Whether you're integrating data from multiple sources or working with a team of developers, our synchronization technology makes it easy to collaborate and ensure that your data is consistent and reliable.</p>
      <a href="#" className="text-purple-400 font-medium hover:text-purple-300 transition duration-300">View code collaboration &rarr;</a>
    </div>
      <img src="code.png" alt="Code snippet" className="rounded-lg h-auto md:w-xl" />
    </div>

    <div className=" mt-16 my-5">
        <div className="bg-[#1c0f38] p-8 md:p-12 rounded-2xl border border-gray-700 [box-shadow:0px_0.5px_0px_0px_#FFFFFF80_inset,0px_-2px_40px_0px_#BB9BFF26,0px_-2px_10px_0px_#E9DFFF4D]">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Our powerful analytics provides invaluable insights.
            </h3>
            <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
              Unlock the power of data with our cutting-edge analytics product. Get instant insights with our user-friendly Analytics Dashboard, and take advantage of our innovative digital credit tokens to reward your customers and incentivize engagement.
            </p>
            <a href="#" className="bg-[#0B0121] text-white border border-white py-3 px-8 rounded-full hover:bg-white hover:text-black transition-colors duration-300">
              Download the app
            </a>
          </div>
        </div>
      </div>

    </div>
  );
}