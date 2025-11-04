import { useState, useEffect } from "react";
import {
  Calendar,
  Plus,
  Clock,
  User,
  CheckCircle,
  XCircle,
  Star,
  Eye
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

interface StudentCounselingProps {
  studentId: string;
  studentName: string;
}

export function StudentCounseling({ studentId, studentName }: StudentCounselingProps) {
  const [schedules, setSchedules] = useState<any[]>([]);
  const [mySchedules, setMySchedules] = useState<any[]>([]);
  const [counselors, setCounselors] = useState<any[]>([]);
  const [isBookDialogOpen, setIsBookDialogOpen] = useState(false);
  const [isFeedbackDialogOpen, setIsFeedbackDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    counselorId: "",
    date: "",
    time: "",
    duration: "60",
    topic: ""
  });

  const [feedbackData, setFeedbackData] = useState({
    rating: 5,
    feedback: ""
  });

  useEffect(() => {
    // Load counselors
    const savedCounselors = localStorage.getItem("ppkpt_conselors");
    if (savedCounselors) {
      const activeCounselors = JSON.parse(savedCounselors).filter((c: any) => c.isActive);
      setCounselors(activeCounselors);
    }

    // Load schedules
    const savedSchedules = localStorage.getItem("ppkpt_counseling_schedules");
    if (savedSchedules) {
      const allSchedules = JSON.parse(savedSchedules);
      setSchedules(allSchedules);
      setMySchedules(allSchedules.filter((s: any) => s.studentId === studentId));
    }
  }, [studentId]);

  const handleBookCounseling = () => {
    if (!formData.counselorId || !formData.date || !formData.time) {
      toast.error("Konselor, tanggal, dan waktu wajib diisi");
      return;
    }

    // Check if date is not in the past
    const selectedDate = new Date(formData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      toast.error("Tidak dapat membuat jadwal di masa lalu");
      return;
    }

    const counselor = counselors.find(c => c.id === formData.counselorId);

    if (!counselor) {
      toast.error("Konselor tidak valid");
      return;
    }

    const newSchedule = {
      id: Date.now().toString(),
      studentId: studentId,
      studentName: studentName,
      counselorId: formData.counselorId,
      counselorName: counselor.name,
      date: formData.date,
      time: formData.time,
      duration: formData.duration,
      topic: formData.topic,
      status: "scheduled",
      createdAt: new Date().toISOString()
    };

    const updatedSchedules = [...schedules, newSchedule];
    setSchedules(updatedSchedules);
    setMySchedules([...mySchedules, newSchedule]);
    localStorage.setItem("ppkpt_counseling_schedules", JSON.stringify(updatedSchedules));

    setIsBookDialogOpen(false);
    resetForm();
    toast.success("Jadwal konseling berhasil dibuat. Konselor akan menghubungi Anda.");
  };

  const handleCancelSchedule = (scheduleId: string) => {
    const schedule = schedules.find(s => s.id === scheduleId);
    
    if (schedule.status !== "scheduled") {
      toast.error("Hanya jadwal yang terjadwal dapat dibatalkan");
      return;
    }

    if (confirm("Apakah Anda yakin ingin membatalkan jadwal konseling ini?")) {
      const updatedSchedules = schedules.map(s =>
        s.id === scheduleId ? { ...s, status: "cancelled" } : s
      );

      setSchedules(updatedSchedules);
      setMySchedules(updatedSchedules.filter((s: any) => s.studentId === studentId));
      localStorage.setItem("ppkpt_counseling_schedules", JSON.stringify(updatedSchedules));
      toast.success("Jadwal konseling berhasil dibatalkan");
    }
  };

  const openFeedbackDialog = (schedule: any) => {
    setSelectedSchedule(schedule);
    setFeedbackData({
      rating: 5,
      feedback: ""
    });
    setIsFeedbackDialogOpen(true);
  };

  const handleSubmitFeedback = () => {
    if (!feedbackData.feedback) {
      toast.error("Silakan berikan feedback Anda");
      return;
    }

    // In real app, this would save to a separate feedback table
    toast.success("Terima kasih atas feedback Anda!");
    setIsFeedbackDialogOpen(false);
    setSelectedSchedule(null);
  };

  const openViewDialog = (schedule: any) => {
    setSelectedSchedule(schedule);
    setIsViewDialogOpen(true);
  };

  const openBookDialog = () => {
    resetForm();
    // Set minimum date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setFormData({
      ...formData,
      date: tomorrow.toISOString().split('T')[0]
    });
    setIsBookDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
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

  const getStatusBadge = (status: string) => {
    const statusConfig: any = {
      scheduled: { label: "Terjadwal", className: "bg-blue-100 text-blue-700" },
      completed: { label: "Selesai", className: "bg-green-100 text-green-700" },
      cancelled: { label: "Dibatalkan", className: "bg-red-100 text-red-700" }
    };
    const config = statusConfig[status];
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const scheduledCount = mySchedules.filter(s => s.status === "scheduled").length;
  const completedCount = mySchedules.filter(s => s.status === "completed").length;
  const cancelledCount = mySchedules.filter(s => s.status === "cancelled").length;

  // Separate upcoming and past schedules
  const upcomingSchedules = mySchedules
    .filter(s => s.status === "scheduled")
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const pastSchedules = mySchedules
    .filter(s => s.status === "completed" || s.status === "cancelled")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl mb-2">Jadwal Konseling</h2>
            <p className="text-orange-100">
              Booking dan kelola sesi konseling dengan konselor profesional
            </p>
          </div>
          <Calendar className="w-16 h-16 opacity-20" />
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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

      {/* Book Counseling Button */}
      <div className="flex justify-end">
        <Button
          onClick={openBookDialog}
          className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg"
        >
          <Plus className="w-4 h-4 mr-2" />
          Booking Konseling Baru
        </Button>
      </div>

      {/* Upcoming Schedules */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">Jadwal Mendatang</h3>
        {upcomingSchedules.length === 0 ? (
          <div className="text-center py-8">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Belum ada jadwal mendatang</p>
          </div>
        ) : (
          <div className="space-y-3">
            {upcomingSchedules.map((schedule) => (
              <div key={schedule.id} className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <User className="w-5 h-5 text-blue-600" />
                      <h4 className="text-gray-900">{schedule.counselorName}</h4>
                    </div>
                    {schedule.topic && (
                      <p className="text-gray-700 mb-2">{schedule.topic}</p>
                    )}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDate(schedule.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {schedule.time} ({schedule.duration} menit)
                      </span>
                    </div>
                  </div>
                  {getStatusBadge(schedule.status)}
                </div>
                <div className="flex gap-2 pt-3 border-t border-blue-200">
                  <Button
                    onClick={() => openViewDialog(schedule)}
                    variant="ghost"
                    size="sm"
                    className="text-blue-600 hover:text-blue-700 hover:bg-blue-100"
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Detail
                  </Button>
                  <Button
                    onClick={() => handleCancelSchedule(schedule.id)}
                    variant="ghost"
                    size="sm"
                    className="text-red-600 hover:text-red-700 hover:bg-red-100"
                  >
                    <XCircle className="w-4 h-4 mr-1" />
                    Batalkan
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Past Schedules */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">Riwayat Konseling</h3>
        {pastSchedules.length === 0 ? (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Belum ada riwayat konseling</p>
          </div>
        ) : (
          <div className="space-y-3">
            {pastSchedules.map((schedule) => (
              <div key={schedule.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <User className="w-5 h-5 text-gray-600" />
                      <h4 className="text-gray-900">{schedule.counselorName}</h4>
                    </div>
                    {schedule.topic && (
                      <p className="text-gray-700 mb-2">{schedule.topic}</p>
                    )}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDate(schedule.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {schedule.time} ({schedule.duration} menit)
                      </span>
                    </div>
                  </div>
                  {getStatusBadge(schedule.status)}
                </div>
                {schedule.status === "completed" && (
                  <div className="flex gap-2 pt-3 border-t border-gray-200">
                    <Button
                      onClick={() => openFeedbackDialog(schedule)}
                      variant="ghost"
                      size="sm"
                      className="text-orange-600 hover:text-orange-700 hover:bg-orange-50"
                    >
                      <Star className="w-4 h-4 mr-1" />
                      Berikan Feedback
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Book Counseling Dialog */}
      <Dialog open={isBookDialogOpen} onOpenChange={setIsBookDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Booking Konseling</DialogTitle>
            <DialogDescription>
              Pilih konselor dan tentukan waktu sesi konseling Anda
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="counselor">Pilih Konselor <span className="text-red-500">*</span></Label>
              <select
                id="counselor"
                value={formData.counselorId}
                onChange={(e) => setFormData({ ...formData, counselorId: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white"
              >
                <option value="">Pilih konselor...</option>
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
                  min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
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
              <Label htmlFor="duration">Durasi Sesi</Label>
              <select
                id="duration"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white"
              >
                <option value="30">30 menit</option>
                <option value="60">60 menit</option>
                <option value="90">90 menit</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="topic">Topik Konseling (Opsional)</Label>
              <Input
                id="topic"
                placeholder="Contoh: Masalah kecemasan"
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
              />
            </div>

            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
              <p className="text-sm text-blue-900">
                Konselor akan menghubungi Anda untuk konfirmasi jadwal. Pastikan nomor telepon Anda dapat dihubungi.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsBookDialogOpen(false)}>
              Batal
            </Button>
            <Button
              onClick={handleBookCounseling}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
            >
              Booking Sekarang
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Schedule Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Detail Jadwal Konseling</DialogTitle>
          </DialogHeader>
          {selectedSchedule && (
            <div className="space-y-4">
              <div>
                <Label className="text-gray-600">Konselor</Label>
                <p className="text-gray-900">{selectedSchedule.counselorName}</p>
              </div>
              <div>
                <Label className="text-gray-600">Tanggal</Label>
                <p className="text-gray-900">{formatDate(selectedSchedule.date)}</p>
              </div>
              <div>
                <Label className="text-gray-600">Waktu</Label>
                <p className="text-gray-900">{selectedSchedule.time} ({selectedSchedule.duration} menit)</p>
              </div>
              {selectedSchedule.topic && (
                <div>
                  <Label className="text-gray-600">Topik</Label>
                  <p className="text-gray-900">{selectedSchedule.topic}</p>
                </div>
              )}
              <div>
                <Label className="text-gray-600">Status</Label>
                <div className="mt-1">
                  {getStatusBadge(selectedSchedule.status)}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Feedback Dialog */}
      <Dialog open={isFeedbackDialogOpen} onOpenChange={setIsFeedbackDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Berikan Feedback</DialogTitle>
            <DialogDescription>
              Bagikan pengalaman Anda dengan sesi konseling
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Rating</Label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(rating => (
                  <button
                    key={rating}
                    onClick={() => setFeedbackData({ ...feedbackData, rating })}
                    className={`p-2 rounded-lg transition-colors ${
                      rating <= feedbackData.rating
                        ? "bg-orange-100 text-orange-600"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    <Star className={`w-6 h-6 ${rating <= feedbackData.rating ? "fill-current" : ""}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="feedback">Feedback Anda</Label>
              <Textarea
                id="feedback"
                placeholder="Bagikan pengalaman dan saran Anda..."
                value={feedbackData.feedback}
                onChange={(e) => setFeedbackData({ ...feedbackData, feedback: e.target.value })}
                rows={5}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsFeedbackDialogOpen(false)}>
              Batal
            </Button>
            <Button
              onClick={handleSubmitFeedback}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
            >
              Kirim Feedback
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
