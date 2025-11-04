import { useState, useEffect } from "react";
import { Sidebar } from "./components/Sidebar";
import { StudentSidebar } from "./components/StudentSidebar";
import { Header } from "./components/Header";
import { AdminDashboard } from "./components/AdminDashboard";
import { ArticleManagement } from "./components/ArticleManagement";
import { ServiceManagement } from "./components/ServiceManagement";
import { ConselorManagement } from "./components/ConselorManagement";
import { StudentManagement } from "./components/StudentManagement";
import { ReportManagement } from "./components/ReportManagement";
import { CounselingScheduleManagement } from "./components/CounselingScheduleManagement";
import { StudentDashboard } from "./components/StudentDashboard";
import { StudentProfile } from "./components/StudentProfile";
import { StudentArticles } from "./components/StudentArticles";
import { StudentReports } from "./components/StudentReports";
import { StudentCounseling } from "./components/StudentCounseling";
import { Footer } from "./components/Footer";
import { PublicWebsite } from "./components/PublicWebsite";
import { LoginPage } from "./components/LoginPage";
import { RegisterPage } from "./components/RegisterPage";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner@2.0.3";

type ViewType = "public" | "login" | "register" | "admin" | "student";
type AdminTab = "beranda" | "artikel" | "layanan" | "konselor" | "mahasiswa" | "laporan" | "jadwal";
type StudentTab = "beranda" | "profil" | "artikel" | "laporan" | "konseling";

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>("public");
  const [adminActiveTab, setAdminActiveTab] = useState<AdminTab>("beranda");
  const [studentActiveTab, setStudentActiveTab] = useState<StudentTab>("beranda");
  const [currentUser, setCurrentUser] = useState<any>(null);

  // Check if user is already logged in on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("ppkpt_current_user");
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setCurrentUser(user);
      } catch (error) {
        console.error("Error parsing saved user:", error);
        localStorage.removeItem("ppkpt_current_user");
      }
    }
  }, []);

  const handleLoginSuccess = () => {
    const savedUser = localStorage.getItem("ppkpt_current_user");
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setCurrentUser(user);
      // Determine if admin or student based on role
      // For now, we'll check if email contains 'admin' or if role is set
      if (user.role === "admin" || user.email?.includes("admin")) {
        setCurrentView("admin");
      } else {
        setCurrentView("student");
      }
    }
  };

  const handleRegisterSuccess = () => {
    setCurrentView("login");
  };

  const handleLogout = () => {
    localStorage.removeItem("ppkpt_current_user");
    setCurrentUser(null);
    setCurrentView("public");
    toast.success("Logout berhasil");
  };

  const getAdminPageTitle = () => {
    if (adminActiveTab === "beranda") return "Beranda Admin";
    if (adminActiveTab === "artikel") return "Manajemen Artikel";
    if (adminActiveTab === "layanan") return "Manajemen Layanan";
    if (adminActiveTab === "konselor") return "Manajemen Konselor";
    if (adminActiveTab === "mahasiswa") return "Manajemen Mahasiswa";
    if (adminActiveTab === "laporan") return "Manajemen Laporan";
    return "Manajemen Jadwal Konseling";
  };

  const getStudentPageTitle = () => {
    if (studentActiveTab === "beranda") return "Beranda";
    if (studentActiveTab === "profil") return "Profil Saya";
    if (studentActiveTab === "artikel") return "Artikel & Edukasi";
    if (studentActiveTab === "laporan") return "Laporan Saya";
    return "Jadwal Konseling";
  };

  const renderAdminContent = () => {
    if (adminActiveTab === "beranda") {
      return <AdminDashboard />;
    }
    if (adminActiveTab === "artikel") {
      return <ArticleManagement />;
    }
    if (adminActiveTab === "layanan") {
      return <ServiceManagement />;
    }
    if (adminActiveTab === "konselor") {
      return <ConselorManagement />;
    }
    if (adminActiveTab === "mahasiswa") {
      return <StudentManagement />;
    }
    if (adminActiveTab === "laporan") {
      return <ReportManagement />;
    }
    return <CounselingScheduleManagement />;
  };

  const renderStudentContent = () => {
    if (!currentUser) return null;

    if (studentActiveTab === "beranda") {
      return <StudentDashboard studentId={currentUser.id} />;
    }
    if (studentActiveTab === "profil") {
      return <StudentProfile studentId={currentUser.id} />;
    }
    if (studentActiveTab === "artikel") {
      return <StudentArticles />;
    }
    if (studentActiveTab === "laporan") {
      return <StudentReports studentId={currentUser.id} studentName={currentUser.name} studentNIM={currentUser.nim} />;
    }
    return <StudentCounseling studentId={currentUser.id} studentName={currentUser.name} />;
  };

  // Show public website
  if (currentView === "public") {
    return (
      <>
        <PublicWebsite onLoginClick={() => setCurrentView("login")} />
        <Toaster position="top-right" />
      </>
    );
  }

  // Show login page
  if (currentView === "login") {
    return (
      <>
        <LoginPage
          onLoginSuccess={handleLoginSuccess}
          onSwitchToRegister={() => setCurrentView("register")}
          onBackToPublic={() => setCurrentView("public")}
        />
        <Toaster position="top-right" />
      </>
    );
  }

  // Show register page
  if (currentView === "register") {
    return (
      <>
        <RegisterPage
          onRegisterSuccess={handleRegisterSuccess}
          onSwitchToLogin={() => setCurrentView("login")}
          onBackToPublic={() => setCurrentView("public")}
        />
        <Toaster position="top-right" />
      </>
    );
  }

  // Admin panel (requires login)
  if (currentView === "admin") {
    if (!currentUser) {
      setCurrentView("login");
      return null;
    }

    return (
      <>
        <div className="min-h-screen bg-gray-50 flex">
          {/* Admin Sidebar */}
          <Sidebar activeTab={adminActiveTab} onTabChange={setAdminActiveTab} />
          
          {/* Main Content */}
          <div className="flex-1 flex flex-col">
            {/* Header */}
            <Header 
              title={getAdminPageTitle()} 
              userName={currentUser?.name}
              onLogout={handleLogout}
            />
            
            {/* Main Content Area */}
            <main className="flex-1 p-6">
              {renderAdminContent()}
            </main>
            
            {/* Footer */}
            <Footer />
          </div>
        </div>
        <Toaster position="top-right" />
      </>
    );
  }

  // Student panel (requires login)
  if (currentView === "student") {
    if (!currentUser) {
      setCurrentView("login");
      return null;
    }

    return (
      <>
        <div className="min-h-screen bg-gray-50 flex">
          {/* Student Sidebar */}
          <StudentSidebar 
            activeTab={studentActiveTab} 
            onTabChange={setStudentActiveTab}
            onLogout={handleLogout}
          />
          
          {/* Main Content */}
          <div className="flex-1 flex flex-col">
            {/* Header */}
            <Header 
              title={getStudentPageTitle()} 
              userName={currentUser?.name}
              onLogout={handleLogout}
            />
            
            {/* Main Content Area */}
            <main className="flex-1 p-6">
              {renderStudentContent()}
            </main>
            
            {/* Footer */}
            <Footer />
          </div>
        </div>
        <Toaster position="top-right" />
      </>
    );
  }

  return null;
}
