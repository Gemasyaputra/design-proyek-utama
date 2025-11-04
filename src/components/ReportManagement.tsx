import { useState, useEffect } from "react";
import {
  FileWarning,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  Search,
  Filter,
  AlertTriangle
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { toast } from "sonner@2.0.3";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Input } from "./ui/input";

interface Report {
  id: string;
  studentId: string;
  studentName: string;
  studentNIM: string;
  category: string;
  title: string;
  description: string;
  status: "pending" | "in_progress" | "resolved" | "rejected";
  adminNotes: string;
  createdAt: string;
  updatedAt: string;
}

export function ReportManagement() {
  const [reports, setReports] = useState<Report[]>([]);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [adminNotes, setAdminNotes] = useState("");
  const [newStatus, setNewStatus] = useState<string>("");

  // Load reports from localStorage
  useEffect(() => {
    const savedReports = localStorage.getItem("ppkpt_reports");
    if (savedReports) {
      setReports(JSON.parse(savedReports));
    } else {
      // Initialize with default reports
      const defaultReports: Report[] = [
        {
          id: "1",
          studentId: "1",
          studentName: "Ahmad Rizki Pratama",
          studentNIM: "2101011001",
          category: "Kekerasan Verbal",
          title: "Laporan Intimidasi oleh Senior",
          description: "Saya mengalami intimidasi verbal yang berulang kali dari senior di organisasi kampus. Hal ini membuat saya merasa tidak nyaman dan tertekan secara psikologis.",
          status: "pending",
          adminNotes: "",
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: "2",
          studentId: "2",
          studentName: "Siti Nurhaliza",
          studentNIM: "2101021002",
          category: "Pelecehan Seksual",
          title: "Pelecehan di Lingkungan Kampus",
          description: "Saya mengalami pelecehan verbal yang bersifat seksual dari seseorang di lingkungan kampus. Saya merasa sangat tidak nyaman dan takut untuk melaporkan secara langsung.",
          status: "in_progress",
          adminNotes: "Laporan sedang diverifikasi dan akan segera ditindaklanjuti. Tim konselor telah dihubungi.",
          createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: "3",
          studentId: "3",
          studentName: "Budi Santoso",
          studentNIM: "2101031003",
          category: "Bullying",
          title: "Perundungan di Kelas",
          description: "Saya sering mendapat ejekan dan perundungan dari teman sekelas yang membuat saya tidak fokus belajar dan merasa dikucilkan.",
          status: "resolved",
          adminNotes: "Kasus telah ditangani. Mediasi dilakukan antara pihak terkait. Mahasiswa yang bersangkutan telah diberikan konseling dan pembinaan.",
          createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
          updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
        }
      ];
      setReports(defaultReports);
      localStorage.setItem("ppkpt_reports", JSON.stringify(defaultReports));
    }
  }, []);

  // Save reports to localStorage whenever it changes
  useEffect(() => {
    if (reports.length > 0) {
      localStorage.setItem("ppkpt_reports", JSON.stringify(reports));
    }
  }, [reports]);

  const handleUpdateStatus = () => {
    if (!selectedReport || !newStatus) {
      toast.error("Silakan pilih status baru");
      return;
    }

    const updatedReports = reports.map(report =>
      report.id === selectedReport.id
        ? {
            ...report,
            status: newStatus as Report["status"],
            adminNotes: adminNotes || report.adminNotes,
            updatedAt: new Date().toISOString()
          }
        : report
    );

    setReports(updatedReports);
    setIsUpdateDialogOpen(false);
    setSelectedReport(null);
    setAdminNotes("");
    setNewStatus("");
    toast.success("Status laporan berhasil diperbarui");
  };

  const openViewDialog = (report: Report) => {
    setSelectedReport(report);
    setIsViewDialogOpen(true);
  };

  const openUpdateDialog = (report: Report) => {
    setSelectedReport(report);
    setAdminNotes(report.adminNotes);
    setNewStatus(report.status);
    setIsUpdateDialogOpen(true);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status: Report["status"]) => {
    const statusConfig = {
      pending: { label: "Menunggu", className: "bg-yellow-100 text-yellow-700", icon: Clock },
      in_progress: { label: "Diproses", className: "bg-blue-100 text-blue-700", icon: AlertTriangle },
      resolved: { label: "Selesai", className: "bg-green-100 text-green-700", icon: CheckCircle },
      rejected: { label: "Ditolak", className: "bg-red-100 text-red-700", icon: XCircle }
    };

    const config = statusConfig[status];
    const Icon = config.icon;

    return (
      <Badge className={config.className}>
        <Icon className="w-3 h-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  // Filter reports
  const filteredReports = reports.filter(report => {
    const matchesSearch =
      report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.studentNIM.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "all" || report.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const pendingCount = reports.filter(r => r.status === "pending").length;
  const inProgressCount = reports.filter(r => r.status === "in_progress").length;
  const resolvedCount = reports.filter(r => r.status === "resolved").length;

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl mb-2">Manajemen Laporan</h2>
            <p className="text-orange-100">
              Kelola dan tindaklanjuti laporan dari mahasiswa
            </p>
          </div>
          <FileWarning className="w-16 h-16 opacity-20" />
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6 border-orange-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Laporan</p>
              <h3 className="text-2xl text-gray-900">{reports.length}</h3>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <FileWarning className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-yellow-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Menunggu</p>
              <h3 className="text-2xl text-gray-900">{pendingCount}</h3>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-blue-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Diproses</p>
              <h3 className="text-2xl text-gray-900">{inProgressCount}</h3>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Selesai</p>
              <h3 className="text-2xl text-gray-900">{resolvedCount}</h3>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Cari laporan berdasarkan judul, nama, atau NIM..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 px-3 rounded-md border border-gray-200 bg-white"
            >
              <option value="all">Semua Status</option>
              <option value="pending">Menunggu</option>
              <option value="in_progress">Diproses</option>
              <option value="resolved">Selesai</option>
              <option value="rejected">Ditolak</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reports List */}
      {filteredReports.length === 0 ? (
        <Card className="p-12">
          <div className="text-center">
            <FileWarning className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">
              {searchQuery || statusFilter !== "all" 
                ? "Tidak ada laporan yang ditemukan" 
                : "Belum ada laporan yang masuk"}
            </p>
          </div>
        </Card>
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mahasiswa</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Judul Laporan</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell>
                    <div>
                      <p className="text-gray-900">{report.studentName}</p>
                      <p className="text-gray-500 text-sm">{report.studentNIM}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-orange-300 text-orange-700">
                      {report.category}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <p className="text-gray-900 line-clamp-1">{report.title}</p>
                    <p className="text-gray-500 text-sm line-clamp-1">{report.description}</p>
                  </TableCell>
                  <TableCell>
                    <div className="text-gray-600 text-sm">
                      {formatDate(report.createdAt)}
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(report.status)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        onClick={() => openViewDialog(report)}
                        variant="ghost"
                        size="sm"
                        className="text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => openUpdateDialog(report)}
                        variant="ghost"
                        size="sm"
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                      >
                        Update
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* View Report Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Detail Laporan</DialogTitle>
            <DialogDescription>
              Informasi lengkap laporan dari mahasiswa
            </DialogDescription>
          </DialogHeader>
          {selectedReport && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-600">Nama Mahasiswa</Label>
                  <p className="text-gray-900">{selectedReport.studentName}</p>
                </div>
                <div>
                  <Label className="text-gray-600">NIM</Label>
                  <p className="text-gray-900">{selectedReport.studentNIM}</p>
                </div>
              </div>

              <div>
                <Label className="text-gray-600">Kategori</Label>
                <div className="mt-1">
                  <Badge variant="outline" className="border-orange-300 text-orange-700">
                    {selectedReport.category}
                  </Badge>
                </div>
              </div>

              <div>
                <Label className="text-gray-600">Judul Laporan</Label>
                <p className="text-gray-900">{selectedReport.title}</p>
              </div>

              <div>
                <Label className="text-gray-600">Deskripsi</Label>
                <p className="text-gray-900 whitespace-pre-wrap">{selectedReport.description}</p>
              </div>

              <div>
                <Label className="text-gray-600">Status</Label>
                <div className="mt-1">
                  {getStatusBadge(selectedReport.status)}
                </div>
              </div>

              {selectedReport.adminNotes && (
                <div>
                  <Label className="text-gray-600">Catatan Admin</Label>
                  <p className="text-gray-900 whitespace-pre-wrap">{selectedReport.adminNotes}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <Label className="text-gray-600">Dibuat</Label>
                  <p className="text-gray-700">{formatDate(selectedReport.createdAt)}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Terakhir Diupdate</Label>
                  <p className="text-gray-700">{formatDate(selectedReport.updatedAt)}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Update Status Dialog */}
      <Dialog open={isUpdateDialogOpen} onOpenChange={setIsUpdateDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Update Status Laporan</DialogTitle>
            <DialogDescription>
              Ubah status dan berikan catatan tindak lanjut
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="status">Status Laporan</Label>
              <select
                id="status"
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white"
              >
                <option value="pending">Menunggu</option>
                <option value="in_progress">Diproses</option>
                <option value="resolved">Selesai</option>
                <option value="rejected">Ditolak</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Catatan Admin / Tindak Lanjut</Label>
              <Textarea
                id="notes"
                placeholder="Berikan catatan atau update tentang tindak lanjut laporan..."
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                rows={5}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsUpdateDialogOpen(false)}>
              Batal
            </Button>
            <Button
              onClick={handleUpdateStatus}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
            >
              Simpan Update
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
