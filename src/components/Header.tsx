import { User, LogOut } from "lucide-react";
import { Button } from "./ui/button";

interface HeaderProps {
  title: string;
  userName?: string;
  onLogout?: () => void;
}

export function Header({ title, userName = "Test User", onLogout }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-medium text-gray-900">{title}</h1>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-orange-500" />
            <span className="text-gray-700">Halo, {userName}</span>
          </div>
          <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-sm">Admin</span>
          {onLogout && (
            <Button
              onClick={onLogout}
              variant="ghost"
              size="sm"
              className="text-gray-600 hover:text-orange-600 hover:bg-orange-50"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}