import { useState, useEffect } from "react";
import {
  Calendar,
  Plus,
  Edit,
  Trash2,
  Clock,
  User,
  UserCircle,
  Search,
  CheckCircle,
  XCircle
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

interface CounselingSchedule {
  id: string;
  studentId: string;
  studentName: string;
  counselorId: string;
  counselorName: string;
  date: string;
  time: string;
  duration: string;
  topic: string;
  status: "scheduled" | "completed" | "cancelled";
  createdAt: string;
}

export function CounselingScheduleManagement() {
  const [schedules, setSchedules] = useState<CounselingSchedule[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState<CounselingSchedule | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [formData, setFormData] = useState({
    studentId: "",
    counselorId: "",
    date: "",
    time: "",
    duration: "60",
    topic: ""
  });

  // Get students and counselors from localStorage
  const [students, setStudents] = useState<any[]>([]);
  const [counselors, setCounselors] = useState<any[]>([]);

  useEffect(() => {
    const savedStudents = localStorage.getItem("ppkpt_students");
    const savedCounselors = localStorage.getItem("ppkpt_conselors");
    
    if (savedStudents) setStudents(JSON.parse(savedStudents));
    if (savedCounselors) setCounselors(JSON.parse(savedCounselors).filter((c: any) => c.isActive));
  }, []);

  // Load schedules from localStorage
  useEffect(() => {
    const savedSchedules = localStorage.getItem("ppkpt_counseling_schedules");
    if (savedSchedules) {
      setSchedules(JSON.parse(savedSchedules));
    } else {
      // Initialize with default schedules
      const defaultSchedules: CounselingSchedule[] = [
        {
          id: "1",
          studentId: "1",
          studentName: "Ahmad Rizki Pratama",
          counselorId: "1",
          counselorName: "Dr. Siti Nurhaliza, M.Psi",
          date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          time: "10:00",
          duration: "60",
          topic: "Konseling Trauma dan Kecemasan",
          status: "scheduled",
          createdAt: new Date().toISOString()
        },
        {
          id: "2",
          studentId: "2",
          studentName: "Siti Nurhaliza",
          counselorId: "3",
          counselorName: "Dewi Anggraini, M.Psi., Psikolog",
          date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          time: "14:00",
          duration: "60",
          topic: "Konseling Kasus Pelecehan",
          status: "scheduled",
          createdAt: new Date().toISOString()
        },
        {
          id: "3",
          studentId: "3",
          studentName: "Budi Santoso",
          counselorId: "2",
          counselorName: "Prof. Ahmad Fauzi, S.Psi., M.A",
          date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          time: "13:00",
          duration: "90",
          topic: "Follow-up Kasus Bullying",
          status: "completed",
          createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
        }
      ];
      setSchedules(defaultSchedules);
      localStorage.setItem("ppkpt_counseling_schedules", JSON.stringify(defaultSchedules));
    }
  }, []);

  // Save schedules to localStorage whenever it changes
  useEffect(() => {
    if (schedules.length > 0) {
      localStorage.setItem("ppkpt_counseling_schedules", JSON.stringify(schedules));
    }
  }, [schedules]);

  const handleAddSchedule = () => {
    if (!formData.studentId || !formData.counselorId || !formData.date || !formData.time) {
      toast.error("Semua field wajib diisi");
      return;
    }

    const student = students.find(s => s.id === formData.studentId);
    const counselor = counselors.find(c => c.id === formData.counselorId);

    if (!student || !counselor) {
      toast.error("Mahasiswa atau konselor tidak valid");
      return;
    }

    const newSchedule: CounselingSchedule = {
      id: Date.now().toString(),
      studentId: formData.studentId,
      studentName: student.name,
      counselorId: formData.counselorId,
      counselorName: counselor.name,
      date: formData.date,
      time: formData.time,
      duration: formData.duration,
      topic: formData.topic,
      status: "scheduled",
      createdAt: new Date().toISOString()
    };

    setSchedules([...schedules, newSchedule]);
    setIsAddDialogOpen(false);
    resetForm();
    toast.success("Jadwal konseling berhasil ditambahkan");
  };

  const handleEditSchedule = () => {
    if (!selectedSchedule || !formData.studentId || !formData.counselorId || !formData.date || !formData.time) {
      toast.error("Semua field wajib diisi");
      return;
    }

    const student = students.find(s => s.id === formData.studentId);
    const counselor = counselors.find(c => c.id === formData.counselorId);

    if (!student || !counselor) {
      toast.error("Mahasiswa atau konselor tidak valid");
      return;
    }

    const updatedSchedules = schedules.map(schedule =>
      schedule.id === selectedSchedule.id
        ? {
            ...schedule,
            studentId: formData.studentId,
            studentName: student.name,
            counselorId: formData.counselorId,
            counselorName: counselor.name,
            date: formData.date,
            time: formData.time,
            duration: formData.duration,
            topic: formData.topic
          }
        : schedule
    );

    setSchedules(updatedSchedules);
    setIsEditDialogOpen(false);
    setSelectedSchedule(null);
    resetForm();
    toast.success("Jadwal konseling berhasil diperbarui");
  };

  const handleDeleteSchedule = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus jadwal ini?")) {
      setSchedules(schedules.filter(schedule => schedule.id !== id));
      toast.success("Jadwal berhasil dihapus");
    }
  };

  const handleUpdateStatus = (id: string, status: CounselingSchedule["status"]) => {
    const updatedSchedules = schedules.map(schedule =>
      schedule.id === id ? { ...schedule, status } : schedule
    );
    setSchedules(updatedSchedules);
    toast.success(`Status berhasil diubah menjadi ${status === "completed" ? "Selesai" : "Dibatalkan"}`);
  };

  const openEditDialog = (schedule: CounselingSchedule) => {
    setSelectedSchedule(schedule);
    setFormData({
      studentId: schedule.studentId,
      counselorId: schedule.counselorId,
      date: schedule.date,
      time: schedule.time,
      duration: schedule.duration,
      topic: schedule.topic
    });
    setIsEditDialogOpen(true);
  };

  const openAddDialog = () => {
    resetForm();
    setIsAddDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      studentId: "",
      counselorId: "",
      date: "",
      time: "",
      duration: "60",
      topic: ""
    });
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

  const getStatusBadge = (status: CounselingSchedule["status"]) => {
    const statusConfig = {
      scheduled: { label: "Terjadwal", className: "bg-blue-100 text-blue-700" },
      completed: { label: "Selesai", className: "bg-green-100 text-green-700" },
      cancelled: { label: "Dibatalkan", className: "bg-red-100 text-red-700" }
    };
    return <Badge className={statusConfig[status].className}>{statusConfig[status].label}</Badge>;
  };

  // Filter schedules based on search query
  const filteredSchedules = schedules.filter(schedule =>
    schedule.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    schedule.counselorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    schedule.topic.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const scheduledCount = schedules.filter(s => s.status === "scheduled").length;
  const completedCount = schedules.filter(s => s.status === "completed").length;
  const cancelledCount = schedules.filter(s => s.status === "cancelled").length;

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl mb-2">Manajemen Jadwal Konseling</h2>
            <p className="text-orange-100">
              Kelola jadwal sesi konseling antara mahasiswa dan konselor
            </p>
          </div>
          <Calendar className="w-16 h-16 opacity-20" />
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6 border-orange-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Jadwal</p>
              <h3 className="text-2xl text-gray-900">{schedules.length}</h3>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-blue-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Terjadwal</p>
              <h3 className="text-2xl text-gray-900">{scheduledCount}</h3>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Selesai</p>
              <h3 className="text-2xl text-gray-900">{completedCount}</h3>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-red-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Dibatalkan</p>
              <h3 className="text-2xl text-gray-900">{cancelledCount}</h3>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <XCircle className="w-6 h-6 text-red-600" />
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
              placeholder="Cari jadwal berdasarkan mahasiswa, konselor, atau topik..."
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
            Tambah Jadwal
          </Button>
        </div>
      </div>

      {/* Schedules List */}
      {filteredSchedules.length === 0 ? (
        <Card className="p-12">
          <div className="text-center">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">
              {searchQuery ? "Tidak ada jadwal yang ditemukan" : "Belum ada jadwal konseling"}
            </p>
            {!searchQuery && (
              <Button onClick={openAddDialog} variant="outline">
                Tambah Jadwal Pertama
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
                <TableHead>Konselor</TableHead>
                <TableHead>Jadwal</TableHead>
                <TableHead>Topik</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSchedules.map((schedule) => (
                <TableRow key={schedule.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-orange-500" />
                      <span className="text-gray-900">{schedule.studentName}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <UserCircle className="w-4 h-4 text-blue-500" />
                      <span className="text-gray-900">{schedule.counselorName}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-900">{formatDate(schedule.date)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{schedule.time} ({schedule.duration} menit)</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="text-gray-900 line-clamp-2">{schedule.topic || "-"}</p>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(schedule.status)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      {schedule.status === "scheduled" && (
                        <>
                          <Button
                            onClick={() => handleUpdateStatus(schedule.id, "completed")}
                            variant="ghost"
                            size="sm"
                            className="text-green-600 hover:text-green-700 hover:bg-green-50"
                            title="Tandai Selesai"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleUpdateStatus(schedule.id, "cancelled")}
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            title="Batalkan"
                          >
                            <XCircle className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                      <Button
                        onClick={() => openEditDialog(schedule)}
                        variant="ghost"
                        size="sm"
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => handleDeleteSchedule(schedule.id)}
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

      {/* Add Schedule Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Tambah Jadwal Konseling</DialogTitle>
            <DialogDescription>
              Buat jadwal sesi konseling baru
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="student">Mahasiswa <span className="text-red-500">*</span></Label>
              <select
                id="student"
                value={formData.studentId}
                onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white"
              >
                <option value="">Pilih Mahasiswa</option>
                {students.map(student => (
                  <option key={student.id} value={student.id}>
                    {student.name} - {student.nim}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="counselor">Konselor <span className="text-red-500">*</span></Label>
              <select
                id="counselor"
                value={formData.counselorId}
                onChange={(e) => setFormData({ ...formData, counselorId: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white"
              >
                <option value="">Pilih Konselor</option>
                {counselors.map(counselor => (
                  <option key={counselor.id} value={counselor.id}>
                    {counselor.name} - {counselor.specialization}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Tanggal <span className="text-red-500">*</span></Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Waktu <span className="text-red-500">*</span></Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration">Durasi (menit)</Label>
              <select
                id="duration"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white"
              >
                <option value="30">30 menit</option>
                <option value="60">60 menit</option>
                <option value="90">90 menit</option>
                <option value="120">120 menit</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="topic">Topik Konseling</Label>
              <Input
                id="topic"
                placeholder="Contoh: Konseling trauma dan kecemasan"
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Batal
            </Button>
            <Button
              onClick={handleAddSchedule}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
            >
              Tambah Jadwal
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Schedule Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Jadwal Konseling</DialogTitle>
            <DialogDescription>
              Perbarui informasi jadwal konseling
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-student">Mahasiswa <span className="text-red-500">*</span></Label>
              <select
                id="edit-student"
                value={formData.studentId}
                onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white"
              >
                <option value="">Pilih Mahasiswa</option>
                {students.map(student => (
                  <option key={student.id} value={student.id}>
                    {student.name} - {student.nim}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-counselor">Konselor <span className="text-red-500">*</span></Label>
              <select
                id="edit-counselor"
                value={formData.counselorId}
                onChange={(e) => setFormData({ ...formData, counselorId: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white"
              >
                <option value="">Pilih Konselor</option>
                {counselors.map(counselor => (
                  <option key={counselor.id} value={counselor.id}>
                    {counselor.name} - {counselor.specialization}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-date">Tanggal <span className="text-red-500">*</span></Label>
                <Input
                  id="edit-date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-time">Waktu <span className="text-red-500">*</span></Label>
                <Input
                  id="edit-time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-duration">Durasi (menit)</Label>
              <select
                id="edit-duration"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white"
              >
                <option value="30">30 menit</option>
                <option value="60">60 menit</option>
                <option value="90">90 menit</option>
                <option value="120">120 menit</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-topic">Topik Konseling</Label>
              <Input
                id="edit-topic"
                placeholder="Contoh: Konseling trauma dan kecemasan"
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Batal
            </Button>
            <Button
              onClick={handleEditSchedule}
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
