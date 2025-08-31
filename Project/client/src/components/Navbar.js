"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <nav className="flex justify-between items-center bg-gray-800 text-white p-4">
      <div className="flex gap-4">
        <Link href="/employees" className="hover:underline">Employees</Link>
        <Link href="/employees/add" className="hover:underline">Add Employee</Link>
      </div>
      <button onClick={handleLogout} className="bg-red-500 px-4 py-2 rounded">
        Logout
      </button>
    </nav>
  );
}
