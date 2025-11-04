import { BookOpen, Clock, User, ArrowRight, Plus } from "lucide-react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Button } from "./ui/button";

export function ArticlesSection() {
  const upcomingTopics = [
    {
      title: "Mengelola Stres Akademik",
      desc: "Tips praktis menghadapi tekanan perkuliahan",
      icon: "📚",
      category: "Kesehatan Mental"
    },
    {
      title: "Komunikasi Efektif dengan Dosen",
      desc: "Panduan membangun hubungan positif",
      icon: "🗣️", 
      category: "Komunikasi"
    },
    {
      title: "Work-Life Balance Mahasiswa",
      desc: "Menyeimbangkan kuliah dan kehidupan pribadi",
      icon: "⚖️",
      category: "Lifestyle"
    },
    {
      title: "Mengatasi Konflik di Kampus",
      desc: "Strategi resolusi konflik yang sehat",
      icon: "🤝",
      category: "Sosial"
    }
  ];

  return (
    <section id="artikel" className="bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full mb-4">
            <BookOpen className="w-4 h-4" />
            <span className="text-sm">Edukasi & Informasi</span>
          </div>
          <h2 className="text-4xl text-gray-800 mb-4">Artikel & Edukasi</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tips, informasi, dan panduan kesehatan mental untuk mendukung perjalanan akademik 
            dan personal development mahasiswa
          </p>
        </div>

        {/* Coming Soon Section */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-12">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-amber-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl text-gray-800 mb-2">Segera Hadir!</h3>
            <p className="text-gray-600">
              Kami sedang menyiapkan artikel-artikel edukatif yang bermanfaat untuk Anda
            </p>
          </div>

          {/* Upcoming Topics */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcomingTopics.map((topic, index) => (
              <Card key={index} className="hover:shadow-md transition-all duration-300 hover:-translate-y-1 border-orange-100">
                <CardHeader className="text-center pb-3">
                  <div className="text-3xl mb-2">{topic.icon}</div>
                  <div className="inline-block bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs mb-2">
                    {topic.category}
                  </div>
                </CardHeader>
                <CardContent className="text-center">
                  <h4 className="text-gray-800 mb-2">{topic.title}</h4>
                  <p className="text-sm text-gray-600">{topic.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl mb-2">Dapatkan Notifikasi Artikel Terbaru</h3>
          <p className="text-orange-100 mb-6">
            Jadilah yang pertama tahu ketika artikel edukatif baru kami tersedia
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Masukkan email Anda..."
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500"
            />
            <Button className="bg-white text-orange-600 hover:bg-gray-100 px-6 py-3 rounded-lg transition-colors">
              Berlangganan
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}