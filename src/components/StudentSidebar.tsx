import { LayoutDashboard, FileText, FileWarning, Calendar, User, LogOut, BookOpen } from "lucide-react";

interface StudentSidebarProps {
  activeTab: "beranda" | "profil" | "artikel" | "laporan" | "konseling";
  onTabChange: (tab: "beranda" | "profil" | "artikel" | "laporan" | "konseling") => void;
  onLogout: () => void;
}

export function StudentSidebar({ activeTab, onTabChange, onLogout }: StudentSidebarProps) {
  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
            <span className="text-white">S</span>
          </div>
          <div>
            <h2 className="text-gray-900">Portal Mahasiswa</h2>
            <p className="text-gray-500 text-sm">PPKPT PNP</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-1">
          <button
            onClick={() => onTabChange("beranda")}
            className={`flex items-center gap-3 px-3 py-2 w-full text-left rounded-lg ${
              activeTab === "beranda" 
                ? "text-orange-500 bg-orange-50" 
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Beranda</span>
          </button>
          <button
            onClick={() => onTabChange("profil")}
            className={`flex items-center gap-3 px-3 py-2 w-full text-left rounded-lg ${
              activeTab === "profil" 
                ? "text-orange-500 bg-orange-50" 
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profil Saya</span>
          </button>
          <button
            onClick={() => onTabChange("artikel")}
            className={`flex items-center gap-3 px-3 py-2 w-full text-left rounded-lg ${
              activeTab === "artikel" 
                ? "text-orange-500 bg-orange-50" 
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Artikel & Edukasi</span>
          </button>
          <button
            onClick={() => onTabChange("laporan")}
            className={`flex items-center gap-3 px-3 py-2 w-full text-left rounded-lg ${
              activeTab === "laporan" 
                ? "text-orange-500 bg-orange-50" 
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <FileWarning className="w-4 h-4" />
            <span>Laporan Saya</span>
          </button>
          <button
            onClick={() => onTabChange("konseling")}
            className={`flex items-center gap-3 px-3 py-2 w-full text-left rounded-lg ${
              activeTab === "konseling" 
                ? "text-orange-500 bg-orange-50" 
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Jadwal Konseling</span>
          </button>
        </div>
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-3 py-2 w-full text-left text-red-600 hover:bg-red-50 rounded-lg"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );
}
