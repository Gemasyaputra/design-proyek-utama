import { useState, useEffect } from "react";
import {
  Users,
  Plus,
  Edit,
  Trash2,
  Mail,
  Phone,
  Search,
  UserCheck,
  UserX,
  GraduationCap,
  IdCard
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

interface Student {
  id: string;
  nim: string;
  name: string;
  email: string;
  phone: string;
  program: string;
  department: string;
  photo: string;
  isActive: boolean;
  createdAt: string;
}

export function StudentManagement() {
  const [students, setStudents] = useState<Student[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [formData, setFormData] = useState({
    nim: "",
    name: "",
    email: "",
    phone: "",
    program: "D3",
    department: "",
    photo: "",
    isActive: true
  });

  // Load students from localStorage
  useEffect(() => {
    const savedStudents = localStorage.getItem("ppkpt_students");
    if (savedStudents) {
      setStudents(JSON.parse(savedStudents));
    } else {
      // Initialize with default students
      const defaultStudents: Student[] = [
        {
          id: "1",
          nim: "2101011001",
          name: "Ahmad Rizki Pratama",
          email: "ahmad.rizki@student.pnp.ac.id",
          phone: "0812-3456-7890",
          program: "D3",
          department: "Teknik Informatika",
          photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
          isActive: true,
          createdAt: new Date().toISOString()
        },
        {
          id: "2",
          nim: "2101021002",
          name: "Siti Nurhaliza",
          email: "siti.nurhaliza@student.pnp.ac.id",
          phone: "0813-4567-8901",
          program: "D4",
          department: "Akuntansi",
          photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
          isActive: true,
          createdAt: new Date().toISOString()
        },
        {
          id: "3",
          nim: "2101031003",
          name: "Budi Santoso",
          email: "budi.santoso@student.pnp.ac.id",
          phone: "0814-5678-9012",
          program: "D3",
          department: "Teknik Mesin",
          photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
          isActive: true,
          createdAt: new Date().toISOString()
        }
      ];
      setStudents(defaultStudents);
      localStorage.setItem("ppkpt_students", JSON.stringify(defaultStudents));
    }
  }, []);

  // Save students to localStorage whenever it changes
  useEffect(() => {
    if (students.length > 0) {
      localStorage.setItem("ppkpt_students", JSON.stringify(students));
    }
  }, [students]);

  const handleAddStudent = () => {
    if (!formData.nim || !formData.name || !formData.email) {
      toast.error("NIM, nama, dan email wajib diisi");
      return;
    }

    // Check if NIM already exists
    if (students.some(s => s.nim === formData.nim)) {
      toast.error("NIM sudah terdaftar");
      return;
    }

    // Email validation
    if (!formData.email.includes("@")) {
      toast.error("Format email tidak valid");
      return;
    }

    const newStudent: Student = {
      id: Date.now().toString(),
      nim: formData.nim,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      program: formData.program,
      department: formData.department,
      photo: formData.photo || "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400",
      isActive: formData.isActive,
      createdAt: new Date().toISOString()
    };

    setStudents([...students, newStudent]);
    setIsAddDialogOpen(false);
    resetForm();
    toast.success("Data mahasiswa berhasil ditambahkan");
  };

  const handleEditStudent = () => {
    if (!selectedStudent || !formData.nim || !formData.name || !formData.email) {
      toast.error("NIM, nama, dan email wajib diisi");
      return;
    }

    // Check if NIM already exists (except current student)
    if (students.some(s => s.nim === formData.nim && s.id !== selectedStudent.id)) {
      toast.error("NIM sudah digunakan mahasiswa lain");
      return;
    }

    // Email validation
    if (!formData.email.includes("@")) {
      toast.error("Format email tidak valid");
      return;
    }

    const updatedStudents = students.map(student =>
      student.id === selectedStudent.id
        ? { ...student, ...formData }
        : student
    );

    setStudents(updatedStudents);
    setIsEditDialogOpen(false);
    setSelectedStudent(null);
    resetForm();
    toast.success("Data mahasiswa berhasil diperbarui");
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus data mahasiswa ini?")) {
      setStudents(students.filter(student => student.id !== id));
      toast.success("Data mahasiswa berhasil dihapus");
    }
  };

  const handleToggleStatus = (id: string) => {
    const updatedStudents = students.map(student =>
      student.id === id
        ? { ...student, isActive: !student.isActive }
        : student
    );
    setStudents(updatedStudents);
    toast.success("Status mahasiswa berhasil diubah");
  };

  const openEditDialog = (student: Student) => {
    setSelectedStudent(student);
    setFormData({
      nim: student.nim,
      name: student.name,
      email: student.email,
      phone: student.phone,
      program: student.program,
      department: student.department,
      photo: student.photo,
      isActive: student.isActive
    });
    setIsEditDialogOpen(true);
  };

  const openAddDialog = () => {
    resetForm();
    setIsAddDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      nim: "",
      name: "",
      email: "",
      phone: "",
      program: "D3",
      department: "",
      photo: "",
      isActive: true
    });
  };

  // Filter students based on search query
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.nim.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeStudents = students.filter(s => s.isActive).length;
  const inactiveStudents = students.filter(s => !s.isActive).length;

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl mb-2">Manajemen Mahasiswa</h2>
            <p className="text-orange-100">
              Kelola data mahasiswa yang terdaftar dalam sistem PPKPT
            </p>
          </div>
          <Users className="w-16 h-16 opacity-20" />
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 border-orange-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Mahasiswa</p>
              <h3 className="text-2xl text-gray-900">{students.length}</h3>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Mahasiswa Aktif</p>
              <h3 className="text-2xl text-gray-900">{activeStudents}</h3>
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
              <h3 className="text-2xl text-gray-900">{inactiveStudents}</h3>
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
              placeholder="Cari mahasiswa berdasarkan nama, NIM, atau jurusan..."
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
            Tambah Mahasiswa
          </Button>
        </div>
      </div>

      {/* Students List */}
      {filteredStudents.length === 0 ? (
        <Card className="p-12">
          <div className="text-center">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">
              {searchQuery ? "Tidak ada mahasiswa yang ditemukan" : "Belum ada mahasiswa yang terdaftar"}
            </p>
            {!searchQuery && (
              <Button onClick={openAddDialog} variant="outline">
                Tambah Mahasiswa Pertama
              </Button>
            )}
          </div>
        </Card>
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mahasiswa</TableHead>
                <TableHead>NIM</TableHead>
                <TableHead>Program</TableHead>
                <TableHead>Jurusan</TableHead>
                <TableHead>Kontak</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={student.photo} alt={student.name} />
                        <AvatarFallback className="bg-orange-100 text-orange-600">
                          {student.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-gray-900">{student.name}</p>
                        <p className="text-gray-500 text-sm">{student.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <IdCard className="w-4 h-4 text-orange-500" />
                      <span className="text-gray-700">{student.nim}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-blue-300 text-blue-700">
                      {student.program}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-purple-500" />
                      <span className="text-gray-700">{student.department}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-3 h-3 text-gray-400" />
                        <span className="text-gray-600">{student.phone || "-"}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={student.isActive ? "default" : "secondary"} className={student.isActive ? "bg-green-100 text-green-700" : ""}>
                      {student.isActive ? "Aktif" : "Tidak Aktif"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        onClick={() => handleToggleStatus(student.id)}
                        variant="ghost"
                        size="sm"
                        className="text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                      >
                        {student.isActive ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                      </Button>
                      <Button
                        onClick={() => openEditDialog(student)}
                        variant="ghost"
                        size="sm"
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => handleDeleteStudent(student.id)}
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

      {/* Add Student Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Tambah Mahasiswa Baru</DialogTitle>
            <DialogDescription>
              Tambahkan data mahasiswa baru ke dalam sistem
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nim">NIM <span className="text-red-500">*</span></Label>
                <Input
                  id="nim"
                  placeholder="Contoh: 2101011001"
                  value={formData.nim}
                  onChange={(e) => setFormData({ ...formData, nim: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Nama Lengkap <span className="text-red-500">*</span></Label>
                <Input
                  id="name"
                  placeholder="Nama mahasiswa"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email <span className="text-red-500">*</span></Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="mahasiswa@student.pnp.ac.id"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Nomor Telepon</Label>
                <Input
                  id="phone"
                  placeholder="0812-xxxx-xxxx"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="program">Program</Label>
                <select
                  id="program"
                  value={formData.program}
                  onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                  className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white"
                >
                  <option value="D3">D3</option>
                  <option value="D4">D4</option>
                  <option value="S2">S2</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Jurusan</Label>
                <Input
                  id="department"
                  placeholder="Contoh: Teknik Informatika"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="photo">URL Foto</Label>
              <Input
                id="photo"
                placeholder="https://example.com/photo.jpg"
                value={formData.photo}
                onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="isActive">Status Aktif</Label>
                <p className="text-sm text-gray-500">Mahasiswa dapat mengakses sistem</p>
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
              onClick={handleAddStudent}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
            >
              Tambah Mahasiswa
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Student Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Data Mahasiswa</DialogTitle>
            <DialogDescription>
              Perbarui informasi mahasiswa
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-nim">NIM <span className="text-red-500">*</span></Label>
                <Input
                  id="edit-nim"
                  placeholder="Contoh: 2101011001"
                  value={formData.nim}
                  onChange={(e) => setFormData({ ...formData, nim: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-name">Nama Lengkap <span className="text-red-500">*</span></Label>
                <Input
                  id="edit-name"
                  placeholder="Nama mahasiswa"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-email">Email <span className="text-red-500">*</span></Label>
                <Input
                  id="edit-email"
                  type="email"
                  placeholder="mahasiswa@student.pnp.ac.id"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-phone">Nomor Telepon</Label>
                <Input
                  id="edit-phone"
                  placeholder="0812-xxxx-xxxx"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-program">Program</Label>
                <select
                  id="edit-program"
                  value={formData.program}
                  onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                  className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white"
                >
                  <option value="D3">D3</option>
                  <option value="D4">D4</option>
                  <option value="S2">S2</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-department">Jurusan</Label>
                <Input
                  id="edit-department"
                  placeholder="Contoh: Teknik Informatika"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-photo">URL Foto</Label>
              <Input
                id="edit-photo"
                placeholder="https://example.com/photo.jpg"
                value={formData.photo}
                onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="edit-isActive">Status Aktif</Label>
                <p className="text-sm text-gray-500">Mahasiswa dapat mengakses sistem</p>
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
              onClick={handleEditStudent}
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
