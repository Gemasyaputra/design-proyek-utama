import { useState, useEffect } from "react";
import { 
  LayoutDashboard, 
  FileText, 
  HelpCircle, 
  Users, 
  TrendingUp,
  Phone,
  Plus,
  Edit,
  Trash2,
  Eye,
  Clock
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
import { toast } from "sonner@2.0.3";

interface Service {
  id: string;
  title: string;
  description: string;
  phone: string;
  icon: string;
  createdAt: string;
}

export function AdminDashboard() {
  const [services, setServices] = useState<Service[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    phone: "",
    icon: "phone"
  });

  // Load services from localStorage
  useEffect(() => {
    const savedServices = localStorage.getItem("ppkpt_services");
    if (savedServices) {
      setServices(JSON.parse(savedServices));
    } else {
      // Initialize with default services
      const defaultServices: Service[] = [
        {
          id: "1",
          title: "Konseling & Pendampingan",
          description: "Layanan konseling profesional dan pendampingan untuk korban atau saksi kekerasan",
          phone: "0811-6666-7777",
          icon: "help",
          createdAt: new Date().toISOString()
        },
        {
          id: "2",
          title: "Hotline Darurat 24/7",
          description: "Hotline darurat yang siap melayani pelaporan dan bantuan darurat 24 jam",
          phone: "0811-7777-8888",
          icon: "phone",
          createdAt: new Date().toISOString()
        },
        {
          id: "3",
          title: "Layanan Medis & Psikologis",
          description: "Bantuan medis dan psikologis untuk pemulihan korban kekerasan",
          phone: "0811-8888-9999",
          icon: "heart",
          createdAt: new Date().toISOString()
        }
      ];
      setServices(defaultServices);
      localStorage.setItem("ppkpt_services", JSON.stringify(defaultServices));
    }
  }, []);

  // Save services to localStorage whenever it changes
  useEffect(() => {
    if (services.length > 0) {
      localStorage.setItem("ppkpt_services", JSON.stringify(services));
    }
  }, [services]);

  // Get real statistics from localStorage
  const [stats, setStats] = useState({
    totalServices: 0,
    totalArticles: 0,
    totalConselors: 0,
    totalStudents: 0,
    totalReports: 0,
    pendingReports: 0,
    totalSchedules: 0,
    scheduledCounseling: 0
  });

  useEffect(() => {
    const articles = JSON.parse(localStorage.getItem("ppkpt_articles") || "[]");
    const conselors = JSON.parse(localStorage.getItem("ppkpt_conselors") || "[]");
    const students = JSON.parse(localStorage.getItem("ppkpt_students") || "[]");
    const reports = JSON.parse(localStorage.getItem("ppkpt_reports") || "[]");
    const schedules = JSON.parse(localStorage.getItem("ppkpt_counseling_schedules") || "[]");

    setStats({
      totalServices: services.length,
      totalArticles: articles.length,
      totalConselors: conselors.filter((c: any) => c.isActive).length,
      totalStudents: students.filter((s: any) => s.isActive).length,
      totalReports: reports.length,
      pendingReports: reports.filter((r: any) => r.status === "pending").length,
      totalSchedules: schedules.length,
      scheduledCounseling: schedules.filter((s: any) => s.status === "scheduled").length
    });
  }, [services]);

  const handleAddService = () => {
    if (!formData.title || !formData.description || !formData.phone) {
      toast.error("Silakan isi semua field");
      return;
    }

    const newService: Service = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      phone: formData.phone,
      icon: formData.icon,
      createdAt: new Date().toISOString()
    };

    setServices([...services, newService]);
    setIsAddDialogOpen(false);
    setFormData({ title: "", description: "", phone: "", icon: "phone" });
    toast.success("Layanan berhasil ditambahkan");
  };

  const handleEditService = () => {
    if (!selectedService || !formData.title || !formData.description || !formData.phone) {
      toast.error("Silakan isi semua field");
      return;
    }

    const updatedServices = services.map(service =>
      service.id === selectedService.id
        ? { ...service, ...formData }
        : service
    );

    setServices(updatedServices);
    setIsEditDialogOpen(false);
    setSelectedService(null);
    setFormData({ title: "", description: "", phone: "", icon: "phone" });
    toast.success("Layanan berhasil diperbarui");
  };

  const handleDeleteService = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus layanan ini?")) {
      setServices(services.filter(service => service.id !== id));
      toast.success("Layanan berhasil dihapus");
    }
  };

  const openEditDialog = (service: Service) => {
    setSelectedService(service);
    setFormData({
      title: service.title,
      description: service.description,
      phone: service.phone,
      icon: service.icon
    });
    setIsEditDialogOpen(true);
  };

  const openAddDialog = () => {
    setFormData({ title: "", description: "", phone: "", icon: "phone" });
    setIsAddDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl mb-2">Selamat Datang di Panel Admin</h2>
            <p className="text-orange-100">
              Kelola layanan dan informasi Satgas PPKPT dengan mudah
            </p>
          </div>
          <LayoutDashboard className="w-16 h-16 opacity-20" />
        </div>
      </div>

      {/* Statistics Cards - Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6 border-orange-100 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Mahasiswa</p>
              <h3 className="text-2xl text-gray-900">{stats.totalStudents}</h3>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">Terdaftar aktif</span>
          </div>
        </Card>

        <Card className="p-6 border-blue-100 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Konselor</p>
              <h3 className="text-2xl text-gray-900">{stats.totalConselors}</h3>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">Konselor aktif</span>
          </div>
        </Card>

        <Card className="p-6 border-purple-100 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Artikel</p>
              <h3 className="text-2xl text-gray-900">{stats.totalArticles}</h3>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">Konten edukasi</span>
          </div>
        </Card>

        <Card className="p-6 border-green-100 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Layanan</p>
              <h3 className="text-2xl text-gray-900">{stats.totalServices}</h3>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <HelpCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">Layanan tersedia</span>
          </div>
        </Card>
      </div>

      {/* Statistics Cards - Row 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6 border-red-100 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Laporan</p>
              <h3 className="text-2xl text-gray-900">{stats.totalReports}</h3>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-gray-600">
            <Clock className="w-4 h-4" />
            <span className="text-sm">Semua laporan</span>
          </div>
        </Card>

        <Card className="p-6 border-yellow-100 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Laporan Pending</p>
              <h3 className="text-2xl text-gray-900">{stats.pendingReports}</h3>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-orange-600">
            <Clock className="w-4 h-4" />
            <span className="text-sm">Perlu tindakan</span>
          </div>
        </Card>

        <Card className="p-6 border-indigo-100 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Jadwal</p>
              <h3 className="text-2xl text-gray-900">{stats.totalSchedules}</h3>
            </div>
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-gray-600">
            <Clock className="w-4 h-4" />
            <span className="text-sm">Sesi konseling</span>
          </div>
        </Card>

        <Card className="p-6 border-teal-100 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Jadwal Aktif</p>
              <h3 className="text-2xl text-gray-900">{stats.scheduledCounseling}</h3>
            </div>
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-teal-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">Terjadwal</span>
          </div>
        </Card>
      </div>

      {/* Services Management Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-900 mb-1">Manajemen Layanan</h3>
              <p className="text-gray-600">Kelola layanan yang tersedia untuk masyarakat</p>
            </div>
            <Button
              onClick={openAddDialog}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg"
            >
              <Plus className="w-4 h-4 mr-2" />
              Tambah Layanan
            </Button>
          </div>
        </div>

        <div className="p-6">
          {services.length === 0 ? (
            <div className="text-center py-12">
              <HelpCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 mb-4">Belum ada layanan yang tersedia</p>
              <Button onClick={openAddDialog} variant="outline">
                Tambah Layanan Pertama
              </Button>
            </div>
          ) : (
            <div className="grid gap-4">
              {services.map((service) => (
                <Card key={service.id} className="p-5 border-gray-200 hover:border-orange-200 hover:shadow-md transition-all">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                          <Phone className="w-5 h-5 text-orange-600" />
                        </div>
                        <div>
                          <h4 className="text-gray-900">{service.title}</h4>
                          <p className="text-gray-600">{service.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-13 mt-3">
                        <Phone className="w-4 h-4 text-orange-500" />
                        <span className="text-orange-600">{service.phone}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <Button
                        onClick={() => openEditDialog(service)}
                        variant="ghost"
                        size="sm"
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => handleDeleteService(service.id)}
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Service Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Tambah Layanan Baru</DialogTitle>
            <DialogDescription>
              Tambahkan layanan baru yang akan ditampilkan di website publik
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Judul Layanan</Label>
              <Input
                id="title"
                placeholder="Contoh: Konseling & Pendampingan"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Deskripsi</Label>
              <Textarea
                id="description"
                placeholder="Jelaskan layanan yang tersedia..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Nomor Telepon</Label>
              <Input
                id="phone"
                placeholder="Contoh: 0811-6666-7777"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Batal
            </Button>
            <Button 
              onClick={handleAddService}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
            >
              Tambah Layanan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Service Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Layanan</DialogTitle>
            <DialogDescription>
              Perbarui informasi layanan
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-title">Judul Layanan</Label>
              <Input
                id="edit-title"
                placeholder="Contoh: Konseling & Pendampingan"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-description">Deskripsi</Label>
              <Textarea
                id="edit-description"
                placeholder="Jelaskan layanan yang tersedia..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-phone">Nomor Telepon</Label>
              <Input
                id="edit-phone"
                placeholder="Contoh: 0811-6666-7777"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Batal
            </Button>
            <Button 
              onClick={handleEditService}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
            >
              Simpan Perubahan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
