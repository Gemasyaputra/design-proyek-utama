import { useState, useEffect } from "react";
import { User, Mail, Phone, GraduationCap, IdCard, Lock, Eye, EyeOff } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { toast } from "sonner@2.0.3";
import { Separator } from "./ui/separator";

interface StudentProfileProps {
  studentId: string;
}

export function StudentProfile({ studentId }: StudentProfileProps) {
  const [student, setStudent] = useState<any>(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    photo: ""
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  useEffect(() => {
    // Load student data
    const students = JSON.parse(localStorage.getItem("ppkpt_students") || "[]");
    const currentStudent = students.find((s: any) => s.id === studentId);
    
    if (currentStudent) {
      setStudent(currentStudent);
      setProfileData({
        name: currentStudent.name,
        email: currentStudent.email,
        phone: currentStudent.phone || "",
        photo: currentStudent.photo || ""
      });
    }
  }, [studentId]);

  const handleUpdateProfile = () => {
    if (!profileData.name || !profileData.email) {
      toast.error("Nama dan email wajib diisi");
      return;
    }

    if (!profileData.email.includes("@")) {
      toast.error("Format email tidak valid");
      return;
    }

    // Update student data
    const students = JSON.parse(localStorage.getItem("ppkpt_students") || "[]");
    const updatedStudents = students.map((s: any) => 
      s.id === studentId 
        ? { ...s, ...profileData }
        : s
    );

    localStorage.setItem("ppkpt_students", JSON.stringify(updatedStudents));
    
    // Update current user session
    const currentUser = JSON.parse(localStorage.getItem("ppkpt_current_user") || "{}");
    if (currentUser.id === studentId) {
      const updatedUser = { ...currentUser, ...profileData };
      localStorage.setItem("ppkpt_current_user", JSON.stringify(updatedUser));
    }

    setStudent({ ...student, ...profileData });
    setIsEditingProfile(false);
    toast.success("Profil berhasil diperbarui");
  };

  const handleChangePassword = () => {
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      toast.error("Semua field password wajib diisi");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error("Password baru minimal 6 karakter");
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("Password baru dan konfirmasi tidak cocok");
      return;
    }

    // Verify current password
    const users = JSON.parse(localStorage.getItem("ppkpt_users") || "[]");
    const user = users.find((u: any) => u.id === studentId);

    if (!user || user.password !== passwordData.currentPassword) {
      toast.error("Password saat ini tidak sesuai");
      return;
    }

    // Update password
    const updatedUsers = users.map((u: any) =>
      u.id === studentId
        ? { ...u, password: passwordData.newPassword }
        : u
    );

    localStorage.setItem("ppkpt_users", JSON.stringify(updatedUsers));
    
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
    setIsChangingPassword(false);
    toast.success("Password berhasil diubah");
  };

  if (!student) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">Memuat data profil...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl mb-2">Profil Saya</h2>
            <p className="text-orange-100">
              Kelola informasi pribadi dan keamanan akun Anda
            </p>
          </div>
          <User className="w-16 h-16 opacity-20" />
        </div>
      </div>

      {/* Profile Card */}
      <Card className="p-6">
        <div className="flex items-center gap-6 mb-6">
          <Avatar className="w-24 h-24">
            <AvatarImage src={student.photo} alt={student.name} />
            <AvatarFallback className="bg-orange-100 text-orange-600 text-2xl">
              {student.name.split(' ').map((n: string) => n[0]).join('').substring(0, 2)}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="text-gray-900 mb-1">{student.name}</h3>
            <p className="text-gray-600 mb-2">{student.nim}</p>
            <p className="text-sm text-gray-500">{student.program} - {student.department}</p>
          </div>
        </div>

        <Separator className="my-6" />

        {/* Profile Information */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h4 className="text-gray-900">Informasi Pribadi</h4>
            {!isEditingProfile && (
              <Button
                onClick={() => setIsEditingProfile(true)}
                variant="outline"
                size="sm"
              >
                Edit Profil
              </Button>
            )}
          </div>

          {isEditingProfile ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Lengkap</Label>
                <Input
                  id="name"
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Nomor Telepon</Label>
                <Input
                  id="phone"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="photo">URL Foto</Label>
                <Input
                  id="photo"
                  value={profileData.photo}
                  onChange={(e) => setProfileData({ ...profileData, photo: e.target.value })}
                />
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleUpdateProfile}
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                >
                  Simpan Perubahan
                </Button>
                <Button
                  onClick={() => {
                    setIsEditingProfile(false);
                    setProfileData({
                      name: student.name,
                      email: student.email,
                      phone: student.phone || "",
                      photo: student.photo || ""
                    });
                  }}
                  variant="outline"
                >
                  Batal
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <IdCard className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">NIM</p>
                    <p className="text-gray-900">{student.nim}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="text-gray-900">{student.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Phone className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Nomor Telepon</p>
                    <p className="text-gray-900">{student.phone || "-"}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Program Studi</p>
                    <p className="text-gray-900">{student.program}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Jurusan</p>
                    <p className="text-gray-900">{student.department}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Security Card */}
      <Card className="p-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-gray-900 mb-1">Keamanan Akun</h4>
              <p className="text-sm text-gray-600">Ubah password untuk menjaga keamanan akun Anda</p>
            </div>
            {!isChangingPassword && (
              <Button
                onClick={() => setIsChangingPassword(true)}
                variant="outline"
                size="sm"
              >
                <Lock className="w-4 h-4 mr-2" />
                Ganti Password
              </Button>
            )}
          </div>

          {isChangingPassword && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Password Saat Ini</Label>
                <div className="relative">
                  <Input
                    id="current-password"
                    type={showCurrentPassword ? "text" : "password"}
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="new-password">Password Baru</Label>
                <div className="relative">
                  <Input
                    id="new-password"
                    type={showNewPassword ? "text" : "password"}
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-xs text-gray-500">Minimal 6 karakter</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password">Konfirmasi Password Baru</Label>
                <div className="relative">
                  <Input
                    id="confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleChangePassword}
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                >
                  Ubah Password
                </Button>
                <Button
                  onClick={() => {
                    setIsChangingPassword(false);
                    setPasswordData({
                      currentPassword: "",
                      newPassword: "",
                      confirmPassword: ""
                    });
                  }}
                  variant="outline"
                >
                  Batal
                </Button>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
