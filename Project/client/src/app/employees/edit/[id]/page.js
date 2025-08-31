
"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";

export default function EditEmployeePage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const fetchEmployee = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const res = await axios.get(`http://localhost:5000/api/employees/${id}`, {
          headers: { token },
        });
        // console.log("hgdd",res)
        setName(res?.data?.result?.name);
        setDepartment(res?.data?.result?.department);
      } catch (error) {
        console.error("Error fetching employee:", error);
        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          router.push("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchEmployee();
  }, [id, router]);

  
  const handleUpdate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    try {
      const response=await axios.put(
        `http://localhost:5000/api/employees/${id}`,
        { name, department },
        { headers: { token } }
      );
      // console.log("jgkf",response)

      alert("Employee updated successfully ");
      router.push("/employees");
    } catch (error) {
      console.error("Error updating employee:", error);
      alert("Failed to update employee ");
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="flex items-center justify-center min-h-screen">
      <form
        onSubmit={handleUpdate}
        className="bg-white p-6 shadow-md rounded w-96"
      >
        <h1 className="text-xl font-bold mb-4">Edit Employee</h1>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-3 border p-2 rounded"
          required
        />
         <select
        className="w-full border p-2 rounded mb-3"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
        required
      >
        <option value="">Select Department</option>
        <option value="HR">HR</option>
        <option value="IT">IT</option>
        <option value="Finance">Finance</option>
      </select>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded"
        >
          Update
        </button>
      </form>
    </div>
  );
}
