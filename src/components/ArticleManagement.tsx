import { useState, useEffect } from "react";
import {
  FileText,
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  Calendar,
  User,
  Image as ImageIcon,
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

interface Article {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  image: string;
  author: string;
  category: string;
  publishedAt: string;
  createdAt: string;
}

export function ArticleManagement() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"table" | "card">("card");
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    excerpt: "",
    image: "",
    author: "",
    category: "Edukasi"
  });

  // Load articles from localStorage
  useEffect(() => {
    const savedArticles = localStorage.getItem("ppkpt_articles");
    if (savedArticles) {
      setArticles(JSON.parse(savedArticles));
    } else {
      // Initialize with default articles
      const defaultArticles: Article[] = [
        {
          id: "1",
          title: "Mengenal Lebih Dekat PPKPT: Perlindungan dan Pencegahan Kekerasan di Kampus",
          content: "PPKPT (Pencegahan dan Penanganan Kekerasan di Perguruan Tinggi) merupakan program yang dirancang untuk menciptakan lingkungan kampus yang aman, nyaman, dan bebas dari segala bentuk kekerasan. Program ini mencakup berbagai aspek mulai dari pencegahan, edukasi, hingga penanganan kasus kekerasan yang terjadi di lingkungan perguruan tinggi.\n\nDalam implementasinya, PPKPT fokus pada tiga pilar utama: pencegahan melalui edukasi dan sosialisasi, deteksi dini terhadap potensi kekerasan, serta penanganan kasus yang responsif dan berkeadilan. Setiap sivitas akademika memiliki peran penting dalam mewujudkan kampus yang aman dan kondusif untuk pembelajaran.\n\nSatgas PPKPT Politeknik Negeri Padang berkomitmen untuk memberikan perlindungan maksimal kepada seluruh mahasiswa, dosen, dan tenaga kependidikan. Kami menyediakan layanan konseling, pendampingan hukum, dan dukungan psikologis bagi korban kekerasan.",
          excerpt: "PPKPT adalah program perlindungan dan pencegahan kekerasan di perguruan tinggi untuk menciptakan lingkungan kampus yang aman dan kondusif.",
          image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800",
          author: "Tim Satgas PPKPT",
          category: "Edukasi",
          publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: "2",
          title: "Jenis-Jenis Kekerasan yang Perlu Diwaspadai di Lingkungan Kampus",
          content: "Kekerasan di lingkungan kampus dapat terjadi dalam berbagai bentuk. Pemahaman yang baik tentang jenis-jenis kekerasan sangat penting agar dapat melakukan pencegahan dan penanganan yang tepat.\n\n1. Kekerasan Fisik: Tindakan yang menyebabkan rasa sakit, cedera, atau penderitaan fisik seperti memukul, menendang, atau mendorong.\n\n2. Kekerasan Psikis: Tindakan yang menyebabkan ketakutan, hilangnya rasa percaya diri, atau trauma psikologis seperti intimidasi, ancaman, atau penghinaan.\n\n3. Kekerasan Seksual: Tindakan yang bernuansa seksual tanpa persetujuan korban, termasuk pelecehan verbal maupun fisik.\n\n4. Perundungan (Bullying): Tindakan agresif yang dilakukan secara berulang dengan tujuan menyakiti atau mengintimidasi korban.\n\nJika Anda atau teman Anda mengalami salah satu bentuk kekerasan di atas, jangan ragu untuk menghubungi Satgas PPKPT. Kerahasiaan dan keamanan Anda adalah prioritas kami.",
          excerpt: "Kenali berbagai jenis kekerasan di kampus mulai dari fisik, psikis, seksual, hingga perundungan untuk pencegahan yang lebih efektif.",
          image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
          author: "Dr. Siti Nurhaliza",
          category: "Pencegahan",
          publishedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: "3",
          title: "Cara Melaporkan Kasus Kekerasan dengan Aman dan Terpercaya",
          content: "Melaporkan kasus kekerasan memerlukan keberanian dan kepercayaan terhadap sistem yang ada. Satgas PPKPT Politeknik Negeri Padang telah menyiapkan mekanisme pelaporan yang aman, rahasia, dan terpercaya untuk melindungi korban.\n\nBerikut adalah cara melaporkan kasus:\n\n1. Kontak Langsung: Hubungi hotline darurat kami yang tersedia 24/7 di nomor 0811-7777-8888.\n\n2. Pelaporan Online: Kirimkan laporan melalui email atau form online di website kami dengan jaminan kerahasiaan penuh.\n\n3. Konseling Langsung: Kunjungi kantor Satgas PPKPT untuk bertemu langsung dengan konselor profesional kami.\n\n4. Pelapor Pihak Ketiga: Jika Anda saksi atau mengetahui kasus kekerasan, Anda juga dapat melaporkannya.\n\nSetiap laporan akan ditangani dengan serius dan profesional. Identitas pelapor dan korban akan dijaga kerahasiaannya. Tim kami siap memberikan pendampingan hukum, konseling psikologis, dan dukungan medis jika diperlukan.",
          excerpt: "Panduan lengkap melaporkan kasus kekerasan di kampus dengan aman, rahasia, dan terpercaya melalui berbagai saluran yang tersedia.",
          image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800",
          author: "Prof. Ahmad Fauzi",
          category: "Panduan",
          publishedAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString()
        }
      ];
      setArticles(defaultArticles);
      localStorage.setItem("ppkpt_articles", JSON.stringify(defaultArticles));
    }
  }, []);

  // Save articles to localStorage whenever it changes
  useEffect(() => {
    if (articles.length > 0) {
      localStorage.setItem("ppkpt_articles", JSON.stringify(articles));
    }
  }, [articles]);

  const handleAddArticle = () => {
    if (!formData.title || !formData.content) {
      toast.error("Judul dan konten artikel wajib diisi");
      return;
    }

    const newArticle: Article = {
      id: Date.now().toString(),
      title: formData.title,
      content: formData.content,
      excerpt: formData.excerpt || formData.content.substring(0, 150) + "...",
      image: formData.image || "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800",
      author: formData.author || "Admin PPKPT",
      category: formData.category,
      publishedAt: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };

    setArticles([newArticle, ...articles]);
    setIsAddDialogOpen(false);
    resetForm();
    toast.success("Artikel berhasil ditambahkan");
  };

  const handleEditArticle = () => {
    if (!selectedArticle || !formData.title || !formData.content) {
      toast.error("Judul dan konten artikel wajib diisi");
      return;
    }

    const updatedArticles = articles.map(article =>
      article.id === selectedArticle.id
        ? { 
            ...article, 
            ...formData,
            excerpt: formData.excerpt || formData.content.substring(0, 150) + "..."
          }
        : article
    );

    setArticles(updatedArticles);
    setIsEditDialogOpen(false);
    setSelectedArticle(null);
    resetForm();
    toast.success("Artikel berhasil diperbarui");
  };

  const handleDeleteArticle = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus artikel ini?")) {
      setArticles(articles.filter(article => article.id !== id));
      toast.success("Artikel berhasil dihapus");
    }
  };

  const openEditDialog = (article: Article) => {
    setSelectedArticle(article);
    setFormData({
      title: article.title,
      content: article.content,
      excerpt: article.excerpt,
      image: article.image,
      author: article.author,
      category: article.category
    });
    setIsEditDialogOpen(true);
  };

  const openViewDialog = (article: Article) => {
    setSelectedArticle(article);
    setIsViewDialogOpen(true);
  };

  const openAddDialog = () => {
    resetForm();
    setIsAddDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      title: "",
      content: "",
      excerpt: "",
      image: "",
      author: "",
      category: "Edukasi"
    });
  };

  // Filter articles based on search query
  const filteredArticles = articles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const categories = ["Edukasi", "Pencegahan", "Panduan", "Berita", "Tips"];

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl mb-2">Manajemen Artikel & Edukasi</h2>
            <p className="text-orange-100">
              Kelola konten artikel dan materi edukasi untuk website publik
            </p>
          </div>
          <FileText className="w-16 h-16 opacity-20" />
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6 border-orange-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Artikel</p>
              <h3 className="text-2xl text-gray-900">{articles.length}</h3>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-blue-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Kategori Edukasi</p>
              <h3 className="text-2xl text-gray-900">{articles.filter(a => a.category === "Edukasi").length}</h3>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Pencegahan</p>
              <h3 className="text-2xl text-gray-900">{articles.filter(a => a.category === "Pencegahan").length}</h3>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-purple-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Bulan Ini</p>
              <h3 className="text-2xl text-gray-900">
                {articles.filter(a => {
                  const articleDate = new Date(a.publishedAt);
                  const now = new Date();
                  return articleDate.getMonth() === now.getMonth() && 
                         articleDate.getFullYear() === now.getFullYear();
                }).length}
              </h3>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-purple-600" />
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
              placeholder="Cari artikel berdasarkan judul, konten, atau kategori..."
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
              Tambah Artikel
            </Button>
          </div>
        </div>
      </div>

      {/* Articles List */}
      {filteredArticles.length === 0 ? (
        <Card className="p-12">
          <div className="text-center">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">
              {searchQuery ? "Tidak ada artikel yang ditemukan" : "Belum ada artikel yang tersedia"}
            </p>
            {!searchQuery && (
              <Button onClick={openAddDialog} variant="outline">
                Tambah Artikel Pertama
              </Button>
            )}
          </div>
        </Card>
      ) : viewMode === "card" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredArticles.map((article) => (
            <Card key={article.id} className="overflow-hidden border-gray-200 hover:border-orange-200 hover:shadow-lg transition-all">
              {article.image && (
                <div className="aspect-video bg-gray-100 relative overflow-hidden">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-2 right-2 bg-orange-500">
                    {article.category}
                  </Badge>
                </div>
              )}
              <div className="p-5">
                <h4 className="text-gray-900 mb-2 line-clamp-2">{article.title}</h4>
                <p className="text-gray-600 mb-3 line-clamp-3">{article.excerpt}</p>
                
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(article.publishedAt)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                  <Button
                    onClick={() => openViewDialog(article)}
                    variant="ghost"
                    size="sm"
                    className="flex-1 text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Lihat
                  </Button>
                  <Button
                    onClick={() => openEditDialog(article)}
                    variant="ghost"
                    size="sm"
                    className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => handleDeleteArticle(article.id)}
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
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Judul</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Penulis</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredArticles.map((article) => (
                <TableRow key={article.id}>
                  <TableCell>
                    <div className="flex items-start gap-3">
                      {article.image && (
                        <img 
                          src={article.image} 
                          alt={article.title}
                          className="w-16 h-16 rounded object-cover"
                        />
                      )}
                      <div className="flex-1">
                        <p className="text-gray-900 line-clamp-1">{article.title}</p>
                        <p className="text-gray-500 text-sm line-clamp-2">{article.excerpt}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-orange-300 text-orange-700">
                      {article.category}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-700">{article.author}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(article.publishedAt)}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        onClick={() => openViewDialog(article)}
                        variant="ghost"
                        size="sm"
                        className="text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => openEditDialog(article)}
                        variant="ghost"
                        size="sm"
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => handleDeleteArticle(article.id)}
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

      {/* View Article Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedArticle?.title}</DialogTitle>
            <DialogDescription>
              <div className="flex items-center gap-4 mt-2">
                <Badge variant="outline" className="border-orange-300 text-orange-700">
                  {selectedArticle?.category}
                </Badge>
                <span className="text-sm">oleh {selectedArticle?.author}</span>
                <span className="text-sm">{selectedArticle && formatDate(selectedArticle.publishedAt)}</span>
              </div>
            </DialogDescription>
          </DialogHeader>
          {selectedArticle?.image && (
            <img 
              src={selectedArticle.image} 
              alt={selectedArticle.title}
              className="w-full rounded-lg object-cover max-h-64"
            />
          )}
          <div className="prose prose-sm max-w-none">
            <p className="text-gray-700 whitespace-pre-wrap">{selectedArticle?.content}</p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Article Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Tambah Artikel Baru</DialogTitle>
            <DialogDescription>
              Buat artikel edukasi dan informasi untuk website publik
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Judul Artikel <span className="text-red-500">*</span></Label>
              <Input
                id="title"
                placeholder="Masukkan judul artikel yang menarik..."
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Kategori <span className="text-red-500">*</span></Label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="author">Penulis</Label>
                <Input
                  id="author"
                  placeholder="Nama penulis"
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="image">URL Gambar</Label>
              <Input
                id="image"
                placeholder="https://example.com/image.jpg"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              />
              {formData.image && (
                <img src={formData.image} alt="Preview" className="w-full h-32 object-cover rounded mt-2" />
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="excerpt">Ringkasan (Excerpt)</Label>
              <Textarea
                id="excerpt"
                placeholder="Ringkasan singkat artikel (opsional, akan diambil otomatis dari konten jika kosong)"
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Konten Artikel <span className="text-red-500">*</span></Label>
              <Textarea
                id="content"
                placeholder="Tulis konten artikel lengkap di sini..."
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows={10}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Batal
            </Button>
            <Button
              onClick={handleAddArticle}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
            >
              Publikasikan Artikel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Article Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Artikel</DialogTitle>
            <DialogDescription>
              Perbarui informasi artikel
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-title">Judul Artikel <span className="text-red-500">*</span></Label>
              <Input
                id="edit-title"
                placeholder="Masukkan judul artikel yang menarik..."
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-category">Kategori <span className="text-red-500">*</span></Label>
                <select
                  id="edit-category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full h-10 px-3 rounded-md border border-gray-200 bg-white"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-author">Penulis</Label>
                <Input
                  id="edit-author"
                  placeholder="Nama penulis"
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-image">URL Gambar</Label>
              <Input
                id="edit-image"
                placeholder="https://example.com/image.jpg"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              />
              {formData.image && (
                <img src={formData.image} alt="Preview" className="w-full h-32 object-cover rounded mt-2" />
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-excerpt">Ringkasan (Excerpt)</Label>
              <Textarea
                id="edit-excerpt"
                placeholder="Ringkasan singkat artikel"
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-content">Konten Artikel <span className="text-red-500">*</span></Label>
              <Textarea
                id="edit-content"
                placeholder="Tulis konten artikel lengkap di sini..."
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows={10}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Batal
            </Button>
            <Button
              onClick={handleEditArticle}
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
