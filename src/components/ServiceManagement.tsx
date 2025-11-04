import { useState } from "react";
import { Button } from "./ui/button";
import { Phone } from "lucide-react";

interface Service {
  id: number;
  title: string;
  content: string;
  phone: string;
}

export function ServiceManagement() {
  const [services] = useState<Service[]>([
    {
      id: 1,
      title: "kontak darurat",
      content: "ye",
      phone: "080680360860"
    }
  ]);

  const [showSuccessMessage, setShowSuccessMessage] = useState(true);

  const handleEdit = (id: number) => {
    console.log("Edit service:", id);
  };

  const handleDelete = (id: number) => {
    console.log("Delete service:", id);
  };

  const handleAddService = () => {
    console.log("Add new service");
  };

  return (
    <div>
      {/* Header with Add Button */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-medium text-gray-900">Manajemen Layanan</h2>
        <Button 
          onClick={handleAddService}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2"
        >
          + Tambah Layanan
        </Button>
      </div>

      {/* Success Message */}
      {showSuccessMessage && (
        <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-6 flex items-center justify-between">
          <span>Layanan berhasil ditambahkan</span>
          <button 
            onClick={() => setShowSuccessMessage(false)}
            className="text-green-600 hover:text-green-800"
          >
            ×
          </button>
        </div>
      )}

      {/* Services Grid */}
      <div className="grid gap-4">
        {services.map((service) => (
          <div key={service.id} className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="font-medium text-gray-900 mb-2">{service.title}</h3>
            <p className="text-gray-600 mb-3">{service.content}</p>
            
            {/* Phone Number */}
            <div className="flex items-center gap-2 mb-4">
              <Phone className="w-4 h-4 text-blue-500" />
              <span className="text-blue-500">{service.phone}</span>
            </div>

            {/* Action Links */}
            <div className="flex gap-4">
              <button 
                onClick={() => handleEdit(service.id)}
                className="text-blue-500 hover:text-blue-700 text-sm"
              >
                Edit
              </button>
              <button 
                onClick={() => handleDelete(service.id)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}