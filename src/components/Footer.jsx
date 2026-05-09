export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <span className="w-8 h-8 bg-blue-600 rounded-lg"></span> NSS TEJA
            </h3>
            <p className="text-sm leading-relaxed text-gray-400">
              నాణ్యమైన వెబ్ డిజైన్ మరియు డెవలప్‌మెంట్ సేవలను అందిస్తూ, 
              మీ వ్యాపార వృద్ధికి తోడ్పడతాము.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Navigation</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-blue-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Our Team</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Projects</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-blue-500 transition-colors">Web Design</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">React Development</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">UI/UX Design</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">SEO Optimization</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact</h4>
            <p className="text-sm mb-2 italic">Rayalaseema University College</p>
            <p className="text-sm mb-4">Kurnool, Andhra Pradesh</p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center hover:bg-blue-600 cursor-pointer transition-all">
                <span className="text-xs">FB</span>
              </div>
              <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center hover:bg-pink-600 cursor-pointer transition-all">
                <span className="text-xs">IG</span>
              </div>
              <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center hover:bg-blue-400 cursor-pointer transition-all">
                <span className="text-xs">TW</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-gray-500">
          <p>© 2026 NSS-TEJA. Designed with ❤️ in India.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer">Terms</span>
            <span className="hover:text-white cursor-pointer">Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}