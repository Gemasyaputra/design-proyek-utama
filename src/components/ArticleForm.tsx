import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";

export function ArticleForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSave = () => {
    // Handle save logic
    console.log("Saving article:", { title, content });
  };

  const handleCancel = () => {
    // Handle cancel logic
    setTitle("");
    setContent("");
  };

  return (
    <div className="max-w-2xl">
      <h2 className="text-xl font-medium text-gray-900 mb-6">Tambah Artikel</h2>
      
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="space-y-6">
          {/* Title Field */}
          <div>
            <Label htmlFor="title" className="block text-gray-700 mb-2">
              Judul
            </Label>
            <Input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full"
              placeholder="Masukkan judul artikel"
            />
          </div>

          {/* Content Field */}
          <div>
            <Label htmlFor="content" className="block text-gray-700 mb-2">
              Konten
            </Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full min-h-[200px] resize-none"
              placeholder="Masukkan konten artikel"
            />
          </div>

          {/* Image Upload Field */}
          <div>
            <Label htmlFor="image" className="block text-gray-700 mb-2">
              Gambar (optional)
            </Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
              <input
                id="image"
                type="file"
                accept="image/*"
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              <p className="text-xs text-gray-500 mt-1">Choose File | No file chosen</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button 
              onClick={handleSave}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2"
            >
              Simpan
            </Button>
            <Button 
              variant="outline"
              onClick={handleCancel}
              className="px-6 py-2"
            >
              Batal
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}