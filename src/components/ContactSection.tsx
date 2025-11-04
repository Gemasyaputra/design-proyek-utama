import { Phone, Mail, MapPin, Clock, MessageSquare, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";

export function ContactSection() {
  const contactMethods = [
    {
      icon: Phone,
      title: "Hotline Darurat",
      primary: "0800-123-456",
      secondary: "080680360860",
      description: "Tersedia 24/7 untuk situasi darurat",
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-50",
      iconColor: "text-red-600"
    },
    {
      icon: Mail,
      title: "Email Resmi",
      primary: "satgas@pnp.ac.id",
      secondary: "ppkpt.pnp@gmail.com", 
      description: "Untuk konsultasi dan pertanyaan umum",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      icon: MessageSquare,
      title: "Chat Online",
      primary: "WhatsApp",
      secondary: "+62 812-3456-7890",
      description: "Chat langsung dengan konselor",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      iconColor: "text-green-600"
    }
  ];

  const officeHours = [
    { day: "Senin - Jumat", time: "08:00 - 16:00 WIB", type: "Layanan Reguler" },
    { day: "Sabtu", time: "09:00 - 12:00 WIB", type: "Konsultasi Khusus" },
    { day: "24/7", time: "Sepanjang Waktu", type: "Hotline Darurat" }
  ];

  return (
    <section id="kontak" className="bg-gradient-to-br from-gray-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full mb-4">
            <AlertTriangle className="w-4 h-4" />
            <span className="text-sm">Kontak Darurat</span>
          </div>
          <h2 className="text-4xl text-gray-800 mb-4">Hubungi Kami</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Jika Anda membutuhkan bantuan segera atau ingin berkonsultasi, 
            jangan ragu untuk menghubungi tim Satgas PPKPT melalui berbagai cara berikut
          </p>
        </div>

        {/* Emergency Alert */}
        <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-6 text-white mb-12 text-center">
          <AlertTriangle className="w-8 h-8 mx-auto mb-3" />
          <h3 className="text-xl mb-2">Dalam Keadaan Darurat?</h3>
          <p className="text-red-100 mb-4">Segera hubungi hotline darurat kami</p>
          <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-3 rounded-lg">
            <Phone className="w-4 h-4 mr-2" />
            Hubungi Sekarang
          </Button>
        </div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {contactMethods.map((method, index) => (
            <Card key={index} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
              <CardHeader className="text-center">
                <div className={`w-16 h-16 mx-auto ${method.bgColor} rounded-2xl flex items-center justify-center mb-4`}>
                  <method.icon className={`w-8 h-8 ${method.iconColor}`} />
                </div>
                <CardTitle className="text-xl text-gray-800">{method.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div className="space-y-2">
                  <div className={`inline-block bg-gradient-to-r ${method.color} text-white px-4 py-2 rounded-lg`}>
                    {method.primary}
                  </div>
                  <div className="text-gray-600 text-sm">{method.secondary}</div>
                </div>
                <p className="text-gray-600">{method.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Office Info */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Office Hours */}
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Clock className="w-6 h-6 text-orange-600" />
                Jam Layanan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {officeHours.map((schedule, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="text-gray-800">{schedule.day}</div>
                    <div className="text-sm text-gray-600">{schedule.type}</div>
                  </div>
                  <div className="text-orange-600">{schedule.time}</div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Location */}
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <MapPin className="w-6 h-6 text-orange-600" />
                Lokasi Kantor
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <div className="text-gray-800">Politeknik Negeri Padang</div>
                  <div className="text-gray-600">Gedung Rektorat, Lantai 2</div>
                  <div className="text-gray-600">Ruang Satgas PPKPT</div>
                </div>
                <div className="text-gray-600">
                  Jl. Kampus Limau Manis, Padang, 
                  Sumatera Barat 25164
                </div>
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                  <MapPin className="w-4 h-4 mr-2" />
                  Lihat di Maps
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}