import { LayoutDashboard, FileText, HelpCircle, UserCircle, Users, FileWarning, Calendar, LogOut } from "lucide-react";

interface SidebarProps {
  activeTab: "beranda" | "artikel" | "layanan" | "konselor" | "mahasiswa" | "laporan" | "jadwal";
  onTabChange: (tab: "beranda" | "artikel" | "layanan" | "konselor" | "mahasiswa" | "laporan" | "jadwal") => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
            <div className="w-6 h-6 bg-white rounded-full"></div>
          </div>
          <div>
            <div className="text-orange-500 font-medium">Satgas PPKPT</div>
            <div className="text-gray-600 text-sm">Politeknik Negeri Padang</div>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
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
            onClick={() => onTabChange("artikel")}
            className={`flex items-center gap-3 px-3 py-2 w-full text-left rounded-lg ${
              activeTab === "artikel" 
                ? "text-orange-500 bg-orange-50" 
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Artikel</span>
          </button>
          <button
            onClick={() => onTabChange("layanan")}
            className={`flex items-center gap-3 px-3 py-2 w-full text-left rounded-lg ${
              activeTab === "layanan" 
                ? "text-orange-500 bg-orange-50" 
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>Layanan</span>
          </button>
          <button
            onClick={() => onTabChange("konselor")}
            className={`flex items-center gap-3 px-3 py-2 w-full text-left rounded-lg ${
              activeTab === "konselor" 
                ? "text-orange-500 bg-orange-50" 
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <UserCircle className="w-4 h-4" />
            <span>Konselor</span>
          </button>
          <button
            onClick={() => onTabChange("mahasiswa")}
            className={`flex items-center gap-3 px-3 py-2 w-full text-left rounded-lg ${
              activeTab === "mahasiswa" 
                ? "text-orange-500 bg-orange-50" 
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Mahasiswa</span>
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
            <span>Laporan</span>
          </button>
          <button
            onClick={() => onTabChange("jadwal")}
            className={`flex items-center gap-3 px-3 py-2 w-full text-left rounded-lg ${
              activeTab === "jadwal" 
                ? "text-orange-500 bg-orange-50" 
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Jadwal Konseling</span>
          </button>
        </div>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-200">
        <a
          href="#"
          className="flex items-center gap-3 px-3 py-2 text-red-500 hover:bg-red-50 rounded-lg"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar</span>
        </a>
      </div>
    </div>
  );
}