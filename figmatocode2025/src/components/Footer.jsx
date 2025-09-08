export default function Footer() {
  return (
    <footer className="bg-[#0b031f] text-white py-12 px-4 md:px-8  mx-5 md:mx-32 ">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:justify-between gap-8">
          
          <div className="flex flex-col gap-8 md:flex-1">
            <div>
              <h4 claame="font-semibold mb-2">Contact</h4>
              <p className="text-gray-400">Work inquiries: <span className="hover:text-white transition-colors">work@vaultflow.com</span></p>
              <p className="text-gray-400">PR and speaking: <span className="hover:text-white transition-colors">press@vaultflow.com</span></p>
              <p className="text-gray-400">New business: <span className="hover:text-white transition-colors">newbusiness@vaultflow.com</span></p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Careers</h4>
              <p className="text-gray-400">Careers@vaultflow.com</p>
            </div>
          </div>

          <div className="flex flex-col gap-8 md:flex-1">
            <div>
              <h4 className="font-semibold mb-2">Address</h4>
              <p className="text-gray-400">398 11th Street, Floor 2</p>
              <p className="text-gray-400">San Francisco, CA 94103</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Social</h4>
              <p className="text-gray-400 hover:text-white transition-colors cursor-pointer">Twitter</p>
              <p className="text-gray-400 hover:text-white transition-colors cursor-pointer">Instagram</p>
              <p className="text-gray-400 hover:text-white transition-colors cursor-pointer">Tik Tok</p>
            </div>
          </div>
        </div>

        <div className="w-full h-px bg-gray-700 my-8"></div>

        <div className="flex flex-col md:flex-row md:justify-between items-center text-gray-500">
          <p className="order-1 py-5 md:py-0 md:order-0">© 2023 Vaultflow. All Rights Reserved.</p>
          <img src="/Navbar Brand.png" alt="Vaultflow Logo" className="mt-4 md:mt-0 h-8 md:h-6" />
        </div>
      </div>
    </footer>
  );
}