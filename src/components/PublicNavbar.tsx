import { Button } from "./ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";

interface PublicNavbarProps {
  onLoginClick: () => void;
}

export function PublicNavbar({ onLoginClick }: PublicNavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white/95 backdrop-blur-sm px-6 py-4 shadow-lg border-b border-orange-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
            <div className="w-5 h-5 bg-white rounded-full"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-orange-600 font-semibold text-lg">Satgas PPKPT</span>
            <span className="text-gray-500 text-xs">Politeknik Negeri Padang</span>
          </div>
        </div>

        {/* Navigation Menu - Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#beranda" className="text-gray-700 hover:text-orange-500 transition-all duration-300 hover:scale-105 relative group">
            Beranda
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#layanan" className="text-gray-700 hover:text-orange-500 transition-all duration-300 hover:scale-105 relative group">
            Layanan
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#artikel" className="text-gray-700 hover:text-orange-500 transition-all duration-300 hover:scale-105 relative group">
            Artikel
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#tentang" className="text-gray-700 hover:text-orange-500 transition-all duration-300 hover:scale-105 relative group">
            Tentang
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="#kontak" className="text-gray-700 hover:text-orange-500 transition-all duration-300 hover:scale-105 relative group">
            Kontak
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300"></span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-700"
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>

        {/* Login Button - Desktop */}
        <Button 
          onClick={onLoginClick}
          className="hidden md:flex bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-2 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          Masuk
        </Button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 pb-4 border-t border-orange-100">
          <div className="flex flex-col gap-4 pt-4">
            <a href="#beranda" className="text-gray-700 hover:text-orange-500 transition-colors">Beranda</a>
            <a href="#layanan" className="text-gray-700 hover:text-orange-500 transition-colors">Layanan</a>
            <a href="#artikel" className="text-gray-700 hover:text-orange-500 transition-colors">Artikel</a>
            <a href="#tentang" className="text-gray-700 hover:text-orange-500 transition-colors">Tentang</a>
            <a href="#kontak" className="text-gray-700 hover:text-orange-500 transition-colors">Kontak</a>
            <Button 
              onClick={onLoginClick}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white w-full mt-2"
            >
              Masuk
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}