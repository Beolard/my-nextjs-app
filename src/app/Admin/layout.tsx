"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { LogOut, LayoutDashboard, Package, ShoppingCart, Users, PlusCircle, FileText, Edit, Trash2 } from "lucide-react"; // icons for CRUD

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  // Simple auth protection
  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) {
      // router.push("/admin/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    router.push("/admin/login");
  };

  const navItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/Admin" },
    { name: "Messages", icon: <Package size={20} />, path: "/Admin/messages" },
    { name: "Orders", icon: <ShoppingCart size={20} />, path: "/Admin/orders" },
    { name: "Users", icon: <Users size={20} />, path: "/Admin/users" }, 
    { name: "Create", icon: <PlusCircle size={20} />, path: "/Admin/create" },
    { name: "Read", icon: <FileText size={20} />, path: "/Admin/read" },
    { name: "Update", icon: <Edit size={20} />, path: "/Admin/update" },
    { name: "Delete", icon: <Trash2 size={20} />, path: "/Admin/delete" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r shadow-md hidden md:flex flex-col justify-between">
        <div>
          <div className="p-6 border-b">
            <h1 className="text-xl font-bold">Doykay Admin</h1>
          </div>
          <nav className="mt-6 flex flex-col space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className={`flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition ${
                  pathname === item.path ? "bg-blue-100 text-blue-700 font-semibold" : ""
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-6 py-3 text-red-600 hover:bg-red-50 border-t transition"
        >
          <LogOut size={20} />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-sm border-b p-4 flex justify-between items-center sticky top-0 z-10">
          <h2 className="text-lg font-semibold text-gray-800">Admin Panel</h2>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">Welcome, Admin</span>
          </div>
        </header>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
