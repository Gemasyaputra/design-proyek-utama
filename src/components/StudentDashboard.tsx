import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  FileWarning,
  Calendar,
  BookOpen,
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp
} from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface StudentDashboardProps {
  studentId: string;
}

export function StudentDashboard({ studentId }: StudentDashboardProps) {
  const [stats, setStats] = useState({
    totalReports: 0,
    pendingReports: 0,
    resolvedReports: 0,
    totalSchedules: 0,
    upcomingSchedules: 0,
    completedSchedules: 0
  });

  const [recentReports, setRecentReports] = useState<any[]>([]);
  const [upcomingCounseling, setUpcomingCounseling] = useState<any[]>([]);

  useEffect(() => {
    // Get student's data
    const reports = JSON.parse(localStorage.getItem("ppkpt_reports") || "[]");
    const schedules = JSON.parse(localStorage.getItem("ppkpt_counseling_schedules") || "[]");

    const myReports = reports.filter((r: any) => r.studentId === studentId);
    const mySchedules = schedules.filter((s: any) => s.studentId === studentId);

    setStats({
      totalReports: myReports.length,
      pendingReports: myReports.filter((r: any) => r.status === "pending").length,
      resolvedReports: myReports.filter((r: any) => r.status === "resolved").length,
      totalSchedules: mySchedules.length,
      upcomingSchedules: mySchedules.filter((s: any) => s.status === "scheduled").length,
      completedSchedules: mySchedules.filter((s: any) => s.status === "completed").length
    });

    // Get recent reports (max 3)
    setRecentReports(myReports.slice(0, 3));

    // Get upcoming counseling (max 3)
    const upcoming = mySchedules
      .filter((s: any) => s.status === "scheduled")
      .sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, 3);
    setUpcomingCounseling(upcoming);
  }, [studentId]);

  const getStatusBadge = (status: string) => {
    const statusConfig: any = {
      pending: { label: "Menunggu", className: "bg-yellow-100 text-yellow-700" },
      in_progress: { label: "Diproses", className: "bg-blue-100 text-blue-700" },
      resolved: { label: "Selesai", className: "bg-green-100 text-green-700" },
      rejected: { label: "Ditolak", className: "bg-red-100 text-red-700" },
      scheduled: { label: "Terjadwal", className: "bg-blue-100 text-blue-700" },
      completed: { label: "Selesai", className: "bg-green-100 text-green-700" }
    };
    const config = statusConfig[status] || { label: status, className: "bg-gray-100 text-gray-700" };
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl mb-2">Selamat Datang di Portal Mahasiswa</h2>
            <p className="text-orange-100">
              Akses layanan PPKPT dan kelola jadwal konseling Anda
            </p>
          </div>
          <LayoutDashboard className="w-16 h-16 opacity-20" />
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="p-6 border-orange-100 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Laporan</p>
              <h3 className="text-2xl text-gray-900">{stats.totalReports}</h3>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <FileWarning className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-gray-600">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{stats.pendingReports} menunggu</span>
          </div>
        </Card>

        <Card className="p-6 border-blue-100 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Jadwal Konseling</p>
              <h3 className="text-2xl text-gray-900">{stats.upcomingSchedules}</h3>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">Akan datang</span>
          </div>
        </Card>

        <Card className="p-6 border-green-100 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Sesi Selesai</p>
              <h3 className="text-2xl text-gray-900">{stats.completedSchedules}</h3>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-gray-600">
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm">Riwayat konseling</span>
          </div>
        </Card>
      </div>

      {/* Quick Access Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Reports */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900">Laporan Terbaru</h3>
            <FileWarning className="w-5 h-5 text-orange-500" />
          </div>
          {recentReports.length === 0 ? (
            <div className="text-center py-8">
              <FileWarning className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">Belum ada laporan</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentReports.map((report) => (
                <div key={report.id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-gray-900 line-clamp-1">{report.title}</p>
                    {getStatusBadge(report.status)}
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-2">{report.description}</p>
                  <p className="text-gray-500 text-xs">{formatDate(report.createdAt)}</p>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Upcoming Counseling */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900">Jadwal Konseling Mendatang</h3>
            <Calendar className="w-5 h-5 text-blue-500" />
          </div>
          {upcomingCounseling.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">Belum ada jadwal</p>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingCounseling.map((schedule) => (
                <div key={schedule.id} className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-gray-900">{schedule.counselorName}</p>
                    {getStatusBadge(schedule.status)}
                  </div>
                  <p className="text-gray-600 text-sm mb-1">{schedule.topic || "Konseling umum"}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(schedule.date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {schedule.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Information Card */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <h4 className="text-gray-900 mb-2">Butuh Bantuan?</h4>
            <p className="text-gray-700 mb-3">
              Jika Anda mengalami atau menyaksikan kekerasan, jangan ragu untuk melaporkan atau menghubungi konselor kami. 
              Kami siap membantu Anda dengan menjaga kerahasiaan penuh.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-orange-500 hover:bg-orange-600 text-white cursor-pointer">
                Hotline: 0811-7777-8888
              </Badge>
              <Badge className="bg-blue-500 hover:bg-blue-600 text-white cursor-pointer">
                Email: ppkpt@pnp.ac.id
              </Badge>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
