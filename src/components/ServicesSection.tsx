import { Phone, MessageCircle, Shield, Heart, Clock, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function ServicesSection() {
  const services = [
    {
      icon: Phone,
      title: "Hotline Darurat",
      description: "Layanan konsultasi dan bantuan darurat 24/7 untuk mahasiswa yang membutuhkan dukungan segera.",
      contact: "080680360860",
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-50",
      iconColor: "text-red-600"
    },
    {
      icon: MessageCircle,
      title: "Konseling Online",
      description: "Sesi konseling professional melalui platform digital yang aman dan terjamin kerahasiaannya.",
      contact: "konseling@pnp.ac.id",
      color: "from-blue-500 to-blue-600", 
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      icon: Shield,
      title: "Perlindungan Hak",
      description: "Advokasi dan perlindungan hak mahasiswa dalam berbagai situasi akademik dan non-akademik.",
      contact: "ppkpt@pnp.ac.id",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50", 
      iconColor: "text-green-600"
    }
  ];

  const features = [
    { icon: Clock, title: "24/7 Tersedia", desc: "Layanan darurat tersedia sepanjang waktu" },
    { icon: Heart, title: "Profesional", desc: "Tim ahli berpengalaman dan terlatih" },
    { icon: Users, title: "Terpercaya", desc: "Jutaan mahasiswa telah terbantu" },
    { icon: Shield, title: "Rahasia", desc: "Jaminan kerahasiaan 100%" }
  ];

  return (
    <section id="layanan" className="bg-gradient-to-br from-gray-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full mb-4">
            <Heart className="w-4 h-4" />
            <span className="text-sm">Layanan Terpercaya</span>
          </div>
          <h2 className="text-4xl text-gray-800 mb-4">Layanan Satgas PPKPT</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Kami menyediakan berbagai layanan bantuan profesional untuk mendukung kesejahteraan 
            dan melindungi hak-hak mahasiswa Politeknik Negeri Padang
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className={`w-16 h-16 mx-auto ${service.bgColor} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className={`w-8 h-8 ${service.iconColor}`} />
                </div>
                <CardTitle className="text-xl text-gray-800">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
                <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${service.color} text-white px-4 py-2 rounded-full`}>
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">{service.contact}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-8 text-white">
          <div className="text-center mb-8">
            <h3 className="text-2xl mb-2">Mengapa Memilih Layanan Kami?</h3>
            <p className="text-orange-100">Komitmen kami untuk memberikan layanan terbaik</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg mb-1">{feature.title}</h4>
                <p className="text-orange-100 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}