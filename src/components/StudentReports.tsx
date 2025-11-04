import { useState, useEffect } from "react";
import {
  FileWarning,
  Plus,
  Eye,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Search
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
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { toast } from "sonner@2.0.3";

interface StudentReportsProps {
  studentId: string;
  studentName: string;
  studentNIM: string;
}

export function StudentReports({ studentId, studentName, studentNIM }: StudentReportsProps) {
  const [reports, setReports] = useState<any[]>([]);
  const [myReports, setMyReports] = useState<any[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<any>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [formData, setFormData] = useState({
    category: "Kekerasan Verbal",
    title: "",
    description: ""
  });

  useEffect(() => {
    const savedReports = localStorage.getItem("ppkpt_reports");
    if (savedReports) {
      const allReports = JSON.parse(savedReports);
      setReports(allReports);
      setMyReports(allReports.filter((r: any) => r.studentId === studentId));
    }
  }, [studentId]);

  const handleAddReport = () => {
    if (!formData.title || !formData.description) {
      toast.error("Judul dan deskripsi laporan wajib diisi");
      return;
    }

    const newReport = {
      id: Date.now().toString(),
      studentId: studentId,
      studentName: studentName,
      studentNIM: studentNIM,
      category: formData.category,
      title: formData.title,
      description: formData.description,
      status: "pending",
      adminNotes: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updatedReports = [...reports, newReport];
    setReports(updatedReports);
    setMyReports([...myReports, newReport]);
    localStorage.setItem("ppkpt_reports", JSON.stringify(updatedReports));

    setIsAddDialogOpen(false);
    resetForm();
    toast.success("Laporan berhasil dikirim. Tim kami akan segera menindaklanjuti.");
  };

  const openViewDialog = (report: any) => {
    setSelectedReport(report);
    setIsViewDialogOpen(true);
  };

  const openAddDialog = () => {
    resetForm();
    setIsAddDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      category: "Kekerasan Verbal",
      title: "",
      description: ""
    });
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

  const getStatusBadge = (status: string) => {
    const statusConfig: any = {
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
  const filteredReports = myReports.filter(report =>
    report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pendingCount = myReports.filter(r => r.status === "pending").length;
  const inProgressCount = myReports.filter(r => r.status === "in_progress").length;
  const resolvedCount = myReports.filter(r => r.status === "resolved").length;

  const categories = [
    "Kekerasan Verbal",
    "Kekerasan Fisik",
    "Pelecehan Seksual",
    "Bullying",
    "Diskriminasi",
    "Lainnya"
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl mb-2">Laporan Saya</h2>
            <p className="text-orange-100">
              Laporkan kasus kekerasan dengan aman dan terjaga kerahasiaannya
            </p>
          </div>
          <FileWarning className="w-16 h-16 opacity-20" />
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6 border-orange-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Laporan</p>
              <h3 className="text-2xl text-gray-900">{myReports.length}</h3>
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
              placeholder="Cari laporan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            onClick={openAddDialog}
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg"
          >
            <Plus className="w-4 h-4 mr-2" />
            Buat Laporan Baru
          </Button>
        </div>
      </div>

      {/* Reports List */}
      {filteredReports.length === 0 ? (
        <Card className="p-12">
          <div className="text-center">
            <FileWarning className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">
              {searchQuery ? "Tidak ada laporan yang ditemukan" : "Anda belum membuat laporan"}
            </p>
            {!searchQuery && (
              <Button onClick={openAddDialog} variant="outline">
                Buat Laporan Pertama
              </Button>
            )}
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredReports.map((report) => (
            <Card
              key={report.id}
              className="p-6 border-gray-200 hover:border-orange-200 hover:shadow-lg transition-all cursor-pointer"
              onClick={() => openViewDialog(report)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-gray-900">{report.title}</h4>
                    {getStatusBadge(report.status)}
                  </div>
                  <Badge variant="outline" className="border-orange-300 text-orange-700 mb-2">
                    {report.category}
                  </Badge>
                  <p className="text-gray-600 line-clamp-2">{report.description}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Clock className="w-4 h-4" />
                  <span>Dibuat: {formatDate(report.createdAt)}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-orange-600 hover:text-orange-700 hover:bg-orange-50"
                  onClick={(e) => {
                    e.stopPropagation();
                    openViewDialog(report);
                  }}
                >
                  <Eye className="w-4 h-4 mr-1" />
                  Lihat Detail
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Add Report Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Buat Laporan Baru</DialogTitle>
            <DialogDescription>
              Laporkan kasus kekerasan atau pelecehan yang Anda alami. Data Anda akan dijaga kerahasiaannya.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="category">Kategori Kasus <span className="text-red-500">*</span></Label>
              <select
                id="category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Judul Laporan <span className="text-red-500">*</span></Label>
              <Input
                id="title"
                placeholder="Ringkasan singkat kasus yang terjadi"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Deskripsi Detail <span className="text-red-500">*</span></Label>
              <Textarea
                id="description"
                placeholder="Jelaskan secara detail kronologi kejadian, kapan, dimana, siapa yang terlibat, dll."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={6}
              />
            </div>

            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
              <p className="text-sm text-blue-900">
                <strong>Catatan:</strong> Laporan Anda akan ditangani dengan serius dan rahasia. 
                Tim kami akan segera menindaklanjuti dan memberikan update melalui sistem ini.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Batal
            </Button>
            <Button
              onClick={handleAddReport}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
            >
              Kirim Laporan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Report Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Detail Laporan</DialogTitle>
            <DialogDescription>
              Informasi lengkap tentang laporan Anda
            </DialogDescription>
          </DialogHeader>
          {selectedReport && (
            <div className="space-y-4">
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
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <Label className="text-gray-900 mb-2 block">Update dari Tim PPKPT</Label>
                  <p className="text-gray-700 whitespace-pre-wrap">{selectedReport.adminNotes}</p>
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
    </div>
  );
}
