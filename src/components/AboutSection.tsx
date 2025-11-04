import { Award, Users, Shield, Target, CheckCircle } from "lucide-react";
import pnpLogo from 'figma:asset/5db39e62df9ee65190a2488f8c7bb390cf07ba20.png';

export function AboutSection() {
  const achievements = [
    { number: "500+", label: "Mahasiswa Terbantu", icon: Users },
    { number: "24/7", label: "Layanan Tersedia", icon: Shield },
    { number: "95%", label: "Tingkat Kepuasan", icon: Award },
    { number: "10+", label: "Profesional Ahli", icon: Target }
  ];

  const values = [
    "Profesionalisme dalam setiap layanan",
    "Kerahasiaan dan privasi terjamin",
    "Pendekatan holistik dan komprehensif",
    "Aksesibilitas untuk semua mahasiswa",
    "Kolaborasi dengan berbagai pihak"
  ];

  return (
    <section id="tentang" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Logo */}
          <div className="flex justify-center lg:justify-start order-2 lg:order-1">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-200 to-amber-200 rounded-full blur-2xl opacity-30"></div>
              <div className="relative w-80 h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-orange-50 to-amber-50 rounded-full p-8 shadow-xl">
                <img 
                  src={pnpLogo} 
                  alt="Logo Politeknik Negeri Padang Satgas PPKPT" 
                  className="w-full h-full object-contain filter drop-shadow-lg"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full mb-4">
                <Shield className="w-4 h-4" />
                <span className="text-sm">Tentang Satgas PPKPT</span>
              </div>
              <h2 className="text-4xl text-gray-800 mb-6">
                Melindungi & Mendukung Mahasiswa PNP
              </h2>
            </div>
            
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                <strong className="text-gray-800">Satgas PPKPT Politeknik Negeri Padang</strong> adalah tim khusus yang 
                didedikasikan untuk mendukung mahasiswa dalam menjaga kesehatan mental sekaligus 
                memastikan perlindungan hak-hak mereka di lingkungan kampus.
              </p>
              
              <p>
                Dengan tim profesional berpengalaman, kami menyediakan layanan konseling, 
                advokasi, pendampingan darurat, dan edukasi yang komprehensif untuk menciptakan 
                lingkungan kampus yang aman, nyaman, dan mendukung perkembangan mahasiswa.
              </p>

              <div className="space-y-3">
                <h4 className="text-gray-800 text-lg">Komitmen Kami:</h4>
                {values.map((value, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0" />
                    <span className="text-gray-600">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-8 text-white">
          <div className="text-center mb-8">
            <h3 className="text-2xl mb-2">Pencapaian Kami</h3>
            <p className="text-orange-100">Dedikasi kami dalam melayani mahasiswa PNP</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl mb-1">{achievement.number}</div>
                <div className="text-orange-100">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}