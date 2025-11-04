import { useState, useEffect } from "react";
import {
  UserCircle,
  Plus,
  Edit,
  Trash2,
  Mail,
  Phone,
  Briefcase,
  Search,
  UserCheck,
  UserX,
  Award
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
import { Switch } from "./ui/switch";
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
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface Conselor {
  id: string;
  name: string;
  specialization: string;
  email: string;
  phone: string;
  photo: string;
  description: string;
  experience: string;
  isActive: boolean;
  createdAt: string;
}

export function ConselorManagement() {
  const [conselors, setConselors] = useState<Conselor[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedConselor, setSelectedConselor] = useState<Conselor | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"table" | "card">("card");
  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    email: "",
    phone: "",
    photo: "",
    description: "",
    experience: "",
    isActive: true
  });

  // Load conselors from localStorage
  useEffect(() => {
    const savedConselors = localStorage.getItem("ppkpt_conselors");
    if (savedConselors) {
      setConselors(JSON.parse(savedConselors));
    } else {
      // Initialize with default conselors
      const defaultConselors: Conselor[] = [
        {
          id: "1",
          name: "Dr. Siti Nurhaliza, M.Psi",
          specialization: "Psikolog Klinis",
          email: "siti.nurhaliza@pnp.ac.id",
          phone: "0811-1234-5678",
          photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
          description: "Spesialis dalam menangani trauma dan kecemasan dengan pengalaman lebih dari 10 tahun di bidang psikologi klinis.",
          experience: "10 tahun",
          isActive: true,
          createdAt: new Date().toISOString()
        },
        {
          id: "2",
          name: "Prof. Ahmad Fauzi, S.Psi., M.A",
          specialization: "Konselor Keluarga",
          email: "ahmad.fauzi@pnp.ac.id",
          phone: "0811-2345-6789",
          photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
          description: "Ahli dalam konseling keluarga dan hubungan interpersonal dengan pendekatan holistik dan empatik.",
          experience: "15 tahun",
          isActive: true,
          createdAt: new Date().toISOString()
        },
        {
          id: "3",
          name: "Dewi Anggraini, M.Psi., Psikolog",
          specialization: "Psikolog Anak & Remaja",
          email: "dewi.anggraini@pnp.ac.id",
          phone: "0811-3456-7890",
          photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
          description: "Berpengalaman dalam menangani masalah psikologis anak dan remaja termasuk bullying dan kekerasan.",
          experience: "8 tahun",
          isActive: true,
          createdAt: new Date().toISOString()
        }
      ];
      setConselors(defaultConselors);
      localStorage.setItem("ppkpt_conselors", JSON.stringify(defaultConselors));
    }
  }, []);

  // Save conselors to localStorage whenever it changes
  useEffect(() => {
    if (conselors.length > 0) {
      localStorage.setItem("ppkpt_conselors", JSON.stringify(conselors));
    }
  }, [conselors]);

  const handleAddConselor = () => {
    if (!formData.name || !formData.specialization || !formData.email || !formData.phone) {
      toast.error("Silakan isi semua field yang wajib");
      return;
    }

    // Email validation
    if (!formData.email.includes("@")) {
      toast.error("Format email tidak valid");
      return;
    }

    const newConselor: Conselor = {
      id: Date.now().toString(),
      name: formData.name,
      specialization: formData.specialization,
      email: formData.email,
      phone: formData.phone,
      photo: formData.photo || "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400",
      description: formData.description,
      experience: formData.experience,
      isActive: formData.isActive,
      createdAt: new Date().toISOString()
    };

    setConselors([...conselors, newConselor]);
    setIsAddDialogOpen(false);
    resetForm();
    toast.success("Konselor berhasil ditambahkan");
  };

  const handleEditConselor = () => {
    if (!selectedConselor || !formData.name || !formData.specialization || !formData.email || !formData.phone) {
      toast.error("Silakan isi semua field yang wajib");
      return;
    }

    // Email validation
    if (!formData.email.includes("@")) {
      toast.error("Format email tidak valid");
      return;
    }

    const updatedConselors = conselors.map(conselor =>
      conselor.id === selectedConselor.id
        ? { ...conselor, ...formData }
        : conselor
    );

    setConselors(updatedConselors);
    setIsEditDialogOpen(false);
    setSelectedConselor(null);
    resetForm();
    toast.success("Data konselor berhasil diperbarui");
  };

  const handleDeleteConselor = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus konselor ini?")) {
      setConselors(conselors.filter(conselor => conselor.id !== id));
      toast.success("Konselor berhasil dihapus");
    }
  };

  const handleToggleStatus = (id: string) => {
    const updatedConselors = conselors.map(conselor =>
      conselor.id === id
        ? { ...conselor, isActive: !conselor.isActive }
        : conselor
    );
    setConselors(updatedConselors);
    toast.success("Status konselor berhasil diubah");
  };

  const openEditDialog = (conselor: Conselor) => {
    setSelectedConselor(conselor);
    setFormData({
      name: conselor.name,
      specialization: conselor.specialization,
      email: conselor.email,
      phone: conselor.phone,
      photo: conselor.photo,
      description: conselor.description,
      experience: conselor.experience,
      isActive: conselor.isActive
    });
    setIsEditDialogOpen(true);
  };

  const openAddDialog = () => {
    resetForm();
    setIsAddDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      specialization: "",
      email: "",
      phone: "",
      photo: "",
      description: "",
      experience: "",
      isActive: true
    });
  };

  // Filter conselors based on search query
  const filteredConselors = conselors.filter(conselor =>
    conselor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conselor.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conselor.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeConselors = conselors.filter(c => c.isActive).length;
  const inactiveConselors = conselors.filter(c => !c.isActive).length;

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl mb-2">Manajemen Konselor</h2>
            <p className="text-orange-100">
              Kelola data konselor yang tersedia untuk memberikan layanan kepada masyarakat
            </p>
          </div>
          <UserCircle className="w-16 h-16 opacity-20" />
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 border-orange-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Konselor</p>
              <h3 className="text-2xl text-gray-900">{conselors.length}</h3>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <UserCircle className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Konselor Aktif</p>
              <h3 className="text-2xl text-gray-900">{activeConselors}</h3>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Tidak Aktif</p>
              <h3 className="text-2xl text-gray-900">{inactiveConselors}</h3>
            </div>
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <UserX className="w-6 h-6 text-gray-600" />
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
              placeholder="Cari konselor berdasarkan nama, spesialisasi, atau email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === "card" ? "default" : "outline"}
              onClick={() => setViewMode("card")}
              size="sm"
            >
              Card
            </Button>
            <Button
              variant={viewMode === "table" ? "default" : "outline"}
              onClick={() => setViewMode("table")}
              size="sm"
            >
              Table
            </Button>
            <Button
              onClick={openAddDialog}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg"
            >
              <Plus className="w-4 h-4 mr-2" />
              Tambah Konselor
            </Button>
          </div>
        </div>
      </div>

      {/* Conselors List */}
      {filteredConselors.length === 0 ? (
        <Card className="p-12">
          <div className="text-center">
            <UserCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">
              {searchQuery ? "Tidak ada konselor yang ditemukan" : "Belum ada konselor yang tersedia"}
            </p>
            {!searchQuery && (
              <Button onClick={openAddDialog} variant="outline">
                Tambah Konselor Pertama
              </Button>
            )}
          </div>
        </Card>
      ) : viewMode === "card" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredConselors.map((conselor) => (
            <Card key={conselor.id} className="p-6 border-gray-200 hover:border-orange-200 hover:shadow-lg transition-all">
              <div className="flex flex-col items-center text-center mb-4">
                <Avatar className="w-20 h-20 mb-3">
                  <AvatarImage src={conselor.photo} alt={conselor.name} />
                  <AvatarFallback className="bg-orange-100 text-orange-600">
                    {conselor.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <h4 className="text-gray-900 mb-1">{conselor.name}</h4>
                <div className="flex items-center gap-2 mb-2">
                  <Briefcase className="w-4 h-4 text-orange-500" />
                  <span className="text-orange-600">{conselor.specialization}</span>
                </div>
                {conselor.experience && (
                  <div className="flex items-center gap-1 text-gray-600 mb-2">
                    <Award className="w-4 h-4" />
                    <span className="text-sm">Pengalaman {conselor.experience}</span>
                  </div>
                )}
                <Badge variant={conselor.isActive ? "default" : "secondary"} className={conselor.isActive ? "bg-green-100 text-green-700" : ""}>
                  {conselor.isActive ? "Aktif" : "Tidak Aktif"}
                </Badge>
              </div>

              <div className="space-y-2 mb-4">
                {conselor.description && (
                  <p className="text-gray-600 text-sm line-clamp-3">{conselor.description}</p>
                )}
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600 truncate">{conselor.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{conselor.phone}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                <Button
                  onClick={() => handleToggleStatus(conselor.id)}
                  variant="ghost"
                  size="sm"
                  className="flex-1 text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                >
                  {conselor.isActive ? "Nonaktifkan" : "Aktifkan"}
                </Button>
                <Button
                  onClick={() => openEditDialog(conselor)}
                  variant="ghost"
                  size="sm"
                  className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  onClick={() => handleDeleteConselor(conselor.id)}
                  variant="ghost"
                  size="sm"
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Konselor</TableHead>
                <TableHead>Spesialisasi</TableHead>
                <TableHead>Kontak</TableHead>
                <TableHead>Pengalaman</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredConselors.map((conselor) => (
                <TableRow key={conselor.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={conselor.photo} alt={conselor.name} />
                        <AvatarFallback className="bg-orange-100 text-orange-600">
                          {conselor.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-gray-900">{conselor.name}</p>
                        <p className="text-gray-500 text-sm">{conselor.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-orange-500" />
                      <span className="text-gray-700">{conselor.specialization}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone className="w-4 h-4" />
                      <span>{conselor.phone}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-gray-600">{conselor.experience || "-"}</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={conselor.isActive ? "default" : "secondary"} className={conselor.isActive ? "bg-green-100 text-green-700" : ""}>
                      {conselor.isActive ? "Aktif" : "Tidak Aktif"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        onClick={() => handleToggleStatus(conselor.id)}
                        variant="ghost"
                        size="sm"
                        className="text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                      >
                        {conselor.isActive ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                      </Button>
                      <Button
                        onClick={() => openEditDialog(conselor)}
                        variant="ghost"
                        size="sm"
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => handleDeleteConselor(conselor.id)}
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* Add Conselor Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Tambah Konselor Baru</DialogTitle>
            <DialogDescription>
              Tambahkan data konselor baru yang akan ditampilkan di website publik
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Lengkap <span className="text-red-500">*</span></Label>
                <Input
                  id="name"
                  placeholder="Dr. Nama Lengkap, M.Psi"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="specialization">Spesialisasi <span className="text-red-500">*</span></Label>
                <Input
                  id="specialization"
                  placeholder="Contoh: Psikolog Klinis"
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email <span className="text-red-500">*</span></Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="konselor@pnp.ac.id"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Nomor Telepon <span className="text-red-500">*</span></Label>
                <Input
                  id="phone"
                  placeholder="0811-xxxx-xxxx"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="photo">URL Foto</Label>
                <Input
                  id="photo"
                  placeholder="https://example.com/photo.jpg"
                  value={formData.photo}
                  onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience">Pengalaman</Label>
                <Input
                  id="experience"
                  placeholder="Contoh: 10 tahun"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Deskripsi</Label>
              <Textarea
                id="description"
                placeholder="Jelaskan keahlian dan pengalaman konselor..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="isActive">Status Aktif</Label>
                <p className="text-sm text-gray-500">Konselor dapat dihubungi oleh masyarakat</p>
              </div>
              <Switch
                id="isActive"
                checked={formData.isActive}
                onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Batal
            </Button>
            <Button
              onClick={handleAddConselor}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
            >
              Tambah Konselor
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Conselor Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Data Konselor</DialogTitle>
            <DialogDescription>
              Perbarui informasi konselor
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Nama Lengkap <span className="text-red-500">*</span></Label>
                <Input
                  id="edit-name"
                  placeholder="Dr. Nama Lengkap, M.Psi"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-specialization">Spesialisasi <span className="text-red-500">*</span></Label>
                <Input
                  id="edit-specialization"
                  placeholder="Contoh: Psikolog Klinis"
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-email">Email <span className="text-red-500">*</span></Label>
                <Input
                  id="edit-email"
                  type="email"
                  placeholder="konselor@pnp.ac.id"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-phone">Nomor Telepon <span className="text-red-500">*</span></Label>
                <Input
                  id="edit-phone"
                  placeholder="0811-xxxx-xxxx"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-photo">URL Foto</Label>
                <Input
                  id="edit-photo"
                  placeholder="https://example.com/photo.jpg"
                  value={formData.photo}
                  onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-experience">Pengalaman</Label>
                <Input
                  id="edit-experience"
                  placeholder="Contoh: 10 tahun"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-description">Deskripsi</Label>
              <Textarea
                id="edit-description"
                placeholder="Jelaskan keahlian dan pengalaman konselor..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="edit-isActive">Status Aktif</Label>
                <p className="text-sm text-gray-500">Konselor dapat dihubungi oleh masyarakat</p>
              </div>
              <Switch
                id="edit-isActive"
                checked={formData.isActive}
                onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Batal
            </Button>
            <Button
              onClick={handleEditConselor}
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
