import { Heart, Mail, Phone, MapPin } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                <div className="w-5 h-5 bg-white rounded-full"></div>
              </div>
              <div>
                <div className="text-lg">Satgas PPKPT</div>
                <div className="text-gray-400 text-sm">Politeknik Negeri Padang</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Mendukung kesejahteraan mental dan melindungi hak mahasiswa 
              dengan layanan profesional dan terpercaya.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg mb-4">Navigasi</h4>
            <div className="space-y-2">
              <a href="#beranda" className="block text-gray-400 hover:text-orange-400 transition-colors text-sm">Beranda</a>
              <a href="#layanan" className="block text-gray-400 hover:text-orange-400 transition-colors text-sm">Layanan</a>
              <a href="#artikel" className="block text-gray-400 hover:text-orange-400 transition-colors text-sm">Artikel</a>
              <a href="#tentang" className="block text-gray-400 hover:text-orange-400 transition-colors text-sm">Tentang</a>
              <a href="#kontak" className="block text-gray-400 hover:text-orange-400 transition-colors text-sm">Kontak</a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg mb-4">Layanan</h4>
            <div className="space-y-2">
              <div className="text-gray-400 text-sm">Konseling Online</div>
              <div className="text-gray-400 text-sm">Hotline Darurat</div>
              <div className="text-gray-400 text-sm">Perlindungan Hak</div>
              <div className="text-gray-400 text-sm">Edukasi Mental Health</div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg mb-4">Kontak</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-orange-400" />
                <span>080680360860</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-orange-400" />
                <span>satgas@pnp.ac.id</span>
              </div>
              <div className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <span>Politeknik Negeri Padang, Lt. 2, Ruang Satgas</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © 2025 Satgas PPKPT Politeknik Negeri Padang. Semua Hak Dilindungi.
            </div>
            <div className="flex items-center gap-1 text-gray-400 text-sm">
              <span>Dibuat dengan</span>
              <Heart className="w-4 h-4 text-red-400" />
              <span>untuk mahasiswa PNP</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}