import { Button } from "./ui/button";
import { ChevronDown, Shield, Heart, Users } from "lucide-react";
import exampleImage from 'figma:asset/5bb4e79573fda982d21ca96d24ee91dbee0fef2e.png';

export function HeroSection() {
  return (
    <section id="beranda" className="relative bg-gradient-to-br from-orange-50 via-orange-100 to-amber-50 min-h-screen flex items-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 bg-orange-500 rounded-full blur-xl"></div>
        <div className="absolute bottom-40 right-20 w-48 h-48 bg-amber-500 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-orange-300 rounded-full blur-2xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full">
                <Shield className="w-4 h-4" />
                <span className="text-sm">Perlindungan & Konseling Mahasiswa</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl text-gray-800 leading-tight">
                <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                  Satgas PPKPT
                </span>
                <br />
                <span className="text-3xl lg:text-4xl text-gray-700">
                  Politeknik Negeri Padang
                </span>
              </h1>
            </div>
            
            <p className="text-xl text-gray-600 leading-relaxed">
              Sistem Informasi Pengaduan, Konseling, dan Perlindungan Hak Mahasiswa. 
              Kami hadir untuk mendukung kesejahteraan mental dan melindungi hak 
              setiap mahasiswa dengan layanan profesional dan terpercaya.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 py-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Users className="w-6 h-6 text-orange-600" />
                </div>
                <div className="text-2xl text-orange-600">24/7</div>
                <div className="text-sm text-gray-600">Layanan Darurat</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Heart className="w-6 h-6 text-orange-600" />
                </div>
                <div className="text-2xl text-orange-600">100%</div>
                <div className="text-sm text-gray-600">Kerahasiaan</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Shield className="w-6 h-6 text-orange-600" />
                </div>
                <div className="text-2xl text-orange-600">Pro</div>
                <div className="text-sm text-gray-600">Tim Ahli</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                Jelajahi Layanan
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-orange-200 text-orange-700 hover:bg-orange-50 px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 hover:border-orange-300"
              >
                Hubungi Kami
              </Button>
            </div>
          </div>

          {/* Right Content - Logo */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-amber-400 rounded-full blur-2xl opacity-20 scale-110"></div>
              <div className="relative w-80 h-80 lg:w-96 lg:h-96 bg-white rounded-full shadow-2xl p-8 hover:scale-105 transition-transform duration-500">
                <img 
                  src={exampleImage} 
                  alt="Logo Satgas PPKPT Politeknik Negeri Padang" 
                  className="w-full h-full object-contain filter drop-shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-orange-600" />
        </div>
      </div>
    </section>
  );
}