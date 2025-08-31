
"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { FaEdit } from "react-icons/fa";
import { MdOutlineDeleteOutline } from "react-icons/md";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [totalPages, setTotalPages] = useState(1);
  const router = useRouter();
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [department, setDepartment] = useState("");


  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);
    return () => clearTimeout(handler);
  }, [search]);

  const fetchEmployees = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/employees", {
        params: { page, limit, search: debouncedSearch,department  },
        headers: { token },
      });
      // console.log("dbk",res)
      setEmployees(res.data.result);
      setTotalPages(res.data.pagination.totalPages);
    } catch (error) {
      console.error("Error fetching employees:", error);
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        router.push("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [page, limit, debouncedSearch,department ]);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this employee?")) return;
    const token = localStorage.getItem("token");
    try {
      const response=await axios.delete(`http://localhost:5000/api/employees/${id}`, {
        headers: { token },
      });

      // console.log("response",response)
      setEmployees((prev) => prev.filter((emp) => emp._id !== id));
    } catch (error) {
      console.error("Error deleting employee:", error);
      alert("Failed to delete employee");
    }
  };

  if (loading) return <div className="p-6 text-center">Loading...</div>;

  return (
    <div className="p-4 sm:p-6">
    
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mb-4">
        <h1 className="text-xl sm:text-2xl font-bold text-center sm:text-left">
          Employees Management
        </h1>
        <button
          onClick={() => {
            localStorage.removeItem("token");
            router.push("/login");
          }}
          className="bg-red-500 hover:bg-red-600 transition text-white px-3 py-1 rounded w-full sm:w-auto"
        >
          Logout
        </button>
      </div>

    
      <div className="flex flex-col sm:flex-row gap-3 mb-4 items-center">
        <input
          type="text"
          placeholder="Search by name and department..."
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
          className="border p-2 rounded w-full sm:w-60"
        />
        <select
  value={department}
  onChange={(e) => {
    setPage(1);
    setDepartment(e.target.value);
  }}
  className="border p-2 rounded w-full sm:w-auto"
>
  <option value="">All Departments</option>
  <option value="HR">HR</option>
  <option value="Engineering">IT</option>
  <option value="Finance">Finance</option>
  {/* <option value="Marketing">Marketing</option> */}
</select>

        <button
          onClick={() => router.push("/employees/add")}
          className="bg-green-500 hover:bg-green-600 transition text-white px-3 py-2 rounded text-lg w-full sm:w-auto"
        >
          + Add Employee
        </button>

        <select
          value={limit}
          onChange={(e) => {
            setPage(1);
            setLimit(Number(e.target.value));
          }}
          className="border p-2 rounded w-full sm:w-auto"
        >
          <option value={5}>5 per page</option>
          <option value={10}>10 per page</option>
          <option value={20}>20 per page</option>
          <option value={50}>50 per page</option>
        </select>
      </div>

  
      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-white shadow-md rounded text-sm sm:text-base">
          <thead>
            <tr className="bg-gray-200 text-black">
              <th className="p-2 border">ID</th>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Department</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp._id} className="text-center  hover:bg-gray-50 mt-2">
                <td className="p-2 border">{emp.employeeId}</td>
                <td className="p-2 border">{emp.name}</td>
                <td className="p-2 border">{emp.department}</td>
                <td className="p-2 border flex justify-center gap-2">
                  <button
                    onClick={() => router.push(`/employees/edit/${emp._id}`)}
                    className="text-green-500   hover:text-green-700 text-xl"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(emp._id)}
                    className="text-red-500      hover:text-red-700 text-2xl"
                  >
                    <MdOutlineDeleteOutline />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


      <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mt-4">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-3 py-1 bg-gray-300 hover:bg-gray-400 rounded disabled:opacity-50 w-full sm:w-auto"
        >
          Prevz
        </button>
        <span className="text-center">
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-3 py-1 bg-gray-300 hover:bg-gray-400 rounded disabled:opacity-50 w-full sm:w-auto"
        >
          Next
        </button>
      </div>
    </div>
  );
}
