import "../../css/app.css";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import AccountCreation from "../components/AccountCreation";
import CourseCreation from "../components/CourseCreation";

interface Parent {
  first_name: string;
  middle_name: string;
  last_name: string;
  email: string;
  relationship: string;
  contact_number: string;
}

interface Student {
  id: number;
  student_id: number | null;
  first_name: string;
  middle_name: string;
  last_name: string;
  birthday: string;
  course: string;
  status: "pending" | "approved" | "rejected";
  parent: Parent;
  created_at: string;
  parent_id: number
}

interface Course {
  id: number;
  course: string;
}

const API_URL = "http://127.0.0.1:8000";

export default function StaffDashboard() {
  const [students, setStudents] = useState<Student[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [editingData, setEditingData] = useState<Student | null>(null);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showCourses, setShowCourses] = useState(false);
  const [view, setView] = useState<"students" | "courses">("students");
  const [coursesList, setCoursesList] = useState<Course[]>([]);

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [editedName, setEditedName] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  

  useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/admin-login");
    return;
  }

  fetchUserAndStudents();
}, [statusFilter]);


  const [formData, setFormData] = useState({
      parent_first_name: "",
      parent_middle_name: "",
      parent_last_name: "",
      parent_email: "",
      parent_relationship: "",
      parent_contact_number: "",
      student_first_name: "",
      student_middle_name: "",
      student_last_name: "",
      date_of_birth: "",
      course: ""
    });
  

    const fetchCourses = async () => {
    try {
      const res = await axios.get("/api/courses", {
        headers: { Authorization: "Bearer " + localStorage.getItem("token") },
      });
      setCoursesList(res.data); 
    } catch (err) {
      console.error(err);
    }
  };

  const openEditModalCourse = (course: Course) => {
    setSelectedCourse(course); // the course object
    setEditedName(course.course); // prefill input
    setModalOpen(true); // show modal
  };

  const handleUpdateCourse = async () => {
    if (!selectedCourse) return;

    try {
      await axios.put(`/api/courses/${selectedCourse.id}`, { course: editedName }, {
        headers: { Authorization: "Bearer " + localStorage.getItem("token") }
      });

      fetchCourses(); 
      setModalOpen(false);
      setSelectedCourse(null);
      
    } catch (err) {
      console.error("Failed to update course:", err);
    }
  };

    const handleDeleteCourse = async (id: number) => {
      const confirmDelete = window.confirm("Are you sure you want to delete this student?");
      if (!confirmDelete) return;

      await axios.delete(`/api/courses/${id}`, {
        headers: { Authorization: "Bearer " + localStorage.getItem("token") }
      });

      fetchCourses();
    };

    const fetchUserAndStudents = async () => {
    try {
      console.log("➡️ Starting fetchUserAndStudents...");

      console.log("🟢 Requesting CSRF cookie...");
      await axios.get(`${API_URL}/sanctum/csrf-cookie`, {
        withCredentials: true,
      });
      console.log("✅ CSRF cookie received");

     
      console.log("🟢 Checking logged-in user...");
      const userRes = await axios.get(`${API_URL}/api/user`, {
        withCredentials: true,
        headers: { 
            "Accept": "application/json",
            'Authorization': "Bearer " + localStorage.getItem('token') 
        },
      });
      console.log("👤 User response:", userRes.data);

      if (!userRes.data) throw new Error("Not authenticated");

  
      const params = statusFilter !== "all" ? { status: statusFilter } : {};
      console.log("🟢 Fetching student applications with params:", params);
      const res = await axios.get(`${API_URL}/api/student-applications`, {
        withCredentials: true,
        headers: { 
          "Accept": "application/json",
          'Authorization': "Bearer " + localStorage.getItem('token')
        },

        params,
      });
      console.log("📄 Student applications received:", res.data);

      setStudents(res.data);
      setLoading(false);
    } catch (err: any) {
      console.error("❌ Fetch error:", err);


      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/admin-login");
      }

    }
  };
  
  useEffect(() => {
    fetchUserAndStudents();
  }, [statusFilter]);

  
    const updateStatus = async (id: number, newStatus: "approved" | "rejected") => {
    try {
        console.log(`➡️ Updating student ${id} status to ${newStatus}...`);
        
        const res = await axios.patch(
        `${API_URL}/api/student-applications/${id}/status`,
        { status: newStatus },
        { 
            withCredentials: true,
            headers: { 
              "Accept": "application/json",
              'Authorization': "Bearer " + localStorage.getItem('token')
             }
         }
        );
        console.log("✅ Status update response:", res.data);

        setStudents((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status: newStatus } : s))
        );
        alert(`Application ${newStatus}!`);
        fetchUserAndStudents();
    } catch (err) {
        console.error("❌ Update failed:", err);
        alert("Failed to update status.");
    }
    };

  
    const handleLogout = async () => {
      const headers = {
        "Accept": "application/json",
        'Authorization': "Bearer " + localStorage.getItem('token')
      }
      
    try {
        console.log("➡️ Logging out...");
        axios.delete(`${API_URL}/logout`, {headers: headers})
             .then(res => console.log("✅ Logout response:", res.data))

        localStorage.removeItem("token");
        navigate("/admin-login");
    } catch (err) {
        console.error("❌ Logout failed:", err);
    }
    };

    const handleEditSubmit = async (e: React.FormEvent) => {
      e.preventDefault();

      if (!editingData) return; // ← guard against null

      await axios.put(`${API_URL}/api/student-applications/${editingData.id}`, {
        ...formData
      }, {
        headers: { Authorization: "Bearer " + localStorage.getItem("token") }
      });
      
      fetchUserAndStudents();  
      setEditingData(null);
       
    };

    const handleDelete = async (id: number) => {
      const confirmDelete = window.confirm("Are you sure you want to delete this student?");
      if (!confirmDelete) return;
          
      try{
        await axios.delete(`${API_URL}/api/student-applications/${id}`, {
          headers: {Authorization: "Bearer " + localStorage.getItem('token')}
        })

        fetchUserAndStudents();

        alert("Data deleted.")
      }catch{

      }
    };


    const handleEditClick = (student: Student) => {
    setEditingData(student); // open form

      setFormData({
        parent_first_name: student.parent.first_name,
        parent_middle_name: student.parent.middle_name,
        parent_last_name: student.parent.last_name,
        parent_email: student.parent.email,
        parent_relationship: student.parent.relationship,
        parent_contact_number: student.parent.contact_number,
        student_first_name: student.first_name,
        student_middle_name: student.middle_name,
        student_last_name: student.last_name,
        date_of_birth: student.birthday,
        course: student.course
      });
    };

  
    

  if (loading) return <div>Loading...</div>;



  return (
    <div className="fixed inset-0 p-[5vh] bg-gradient-to-b from-[#2c60d1] to-[#27a9fe]">
      <div className="flex justify mb-4 text-[#fcc990] font-bold text-[24px]">
        <h2>Admin Dashboard</h2>
        <div className="ml-auto">

          <button
            className="rounded-md bg-[#27a9fe]/60 px-3 py-2 text-sm text-white hover:bg-[#27a9fe]"
            onClick={handleLogout}
          >
            Log out
          </button>
          <button
            className="rounded-md bg-[#27a9fe]/60 px-3 py-2 text-sm text-white hover:bg-[#27a9fe] ml-[20px]"
            onClick={() => setShowAdminModal(true)}
          >
            Add admin
          </button>

          <button
            className="rounded-md bg-[#27a9fe]/60 px-3 py-2 text-sm text-white hover:bg-[#27a9fe] ml-[20px]"
            onClick={() => setShowCourseModal(true)}
          >
            Add Course
          </button>

        </div>
        
      </div>

      <div className="flex gap-3 mb-4 border-b pb-2 pt-4">
       {["all", "pending", "approved", "rejected"].map((status) => (
        <button
          key={status}
          className="rounded-md bg-[#27a9fe]/60 px-3 py-2 text-sm text-white hover:bg-[#27a9fe]"
          onClick={() => {
            setStatusFilter(status);
            setView("students"); // ← important!
          }}
        >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </button>
      ))}

        <button
        className="rounded-md bg-[#27a9fe]/60 px-3 py-2 text-sm text-white hover:bg-[#27a9fe]"
        onClick={async () => {
          await fetchCourses();
          setView("courses"); // <-- switch to courses table
        }}
      >
        Available Courses
      </button>
      </div>

     <div className="p-4 border rounded-lg bg-white shadow-lg h-[70vh] overflow-auto">
  {view === "students" ? (
    <table className="min-w-full table-auto bg-white shadow-lg rounded-lg">
      <thead className="bg-gray-200">
        <tr>
          <th className="border px-4 py-2">Student ID</th>
          <th className="border px-4 py-2">Applicant</th>
          <th className="border px-4 py-2">Course</th>
          <th className="border px-4 py-2">Birthday</th>
          <th className="border px-4 py-2">Parent Name</th>
          <th className="border px-4 py-2">Email</th>
          <th className="border px-4 py-2">Relationship</th>
          <th className="border px-4 py-2">Contact No.</th>
          <th className="border px-4 py-2">Status</th>
          <th className="border px-4 py-2">Date Applied</th>
          <th className="border px-4 py-2">Action</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <tr key={student.id} className="text-center text-[12px] border">
            <td className="px-4 py-2">{student.student_id ?? "N/A"}</td>
            <td className="px-4 py-2">
              {student.first_name} {student.middle_name} {student.last_name}
            </td>
            <td className="px-4 py-2">{student.course}</td>
            <td className="px-4 py-2">{student.birthday}</td>
            <td className="px-4 py-2">
              {student.parent.first_name} {student.parent.middle_name} {student.parent.last_name}
            </td>
            <td className="px-4 py-2 break-words">{student.parent.email}</td>
            <td className="px-4 py-2">{student.parent.relationship}</td>
            <td className="px-4 py-2">{student.parent.contact_number}</td>
            <td className="px-4 py-2 capitalize">{student.status}</td>
            <td className="px-4 py-2">{new Date(student.created_at).toISOString().split("T")[0]}</td>
            <td className="px-4 py-2">
              {student.status === "pending" && (
                <div className="flex gap-2 justify-between">
                  <button
                    onClick={() => updateStatus(student.id, "approved")}
                    className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-[12px]"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => updateStatus(student.id, "rejected")}
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-[12px]"
                  >
                    Reject
                  </button>
                </div>
              )}

              <div className="flex gap-2 justify-between mt-2">
                <button
                  onClick={() => handleEditClick(student)}
                  className="bg-green-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-[12px]"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(student.parent_id)}
                  className="bg-red-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-[12px]"
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ) : (
    <table className="min-w-full table-auto bg-white shadow-lg rounded-lg">
      <thead className="bg-gray-200">
        <tr>
          <th className="border px-4 py-2">#</th>
          <th className="border px-4 py-2">Course Name</th>
          <th className="border px-4 py-2">Action</th>
        </tr>
      </thead>
      <tbody>
        {coursesList.map((course, index) => (
          <tr key={index} className="text-center text-[12px] border">
            <td className="px-4 py-2">{index + 1}</td>
            <td className="px-4 py-2">{course.course ?? course}</td>
            <td className="px-4 py-2 flex gap-2 justify-center">
              <button
                className="bg-green-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-[12px]"
                onClick={() => openEditModalCourse(course)}
              >
                Edit
              </button>
              <button
                className="bg-red-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-[12px]"
                 onClick={() => handleDeleteCourse(course.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )}
</div>
            
      {showCourses && (
        <div className="p-4 border rounded-lg bg-white shadow-lg mt-4 max-h-[60vh] overflow-auto">
          <h3 className="font-bold mb-3 text-[#27a9fe] text-lg">Available Courses</h3>
          <table className="min-w-full table-auto bg-white shadow-lg rounded-lg">
            <thead className="bg-gray-200">
              <tr>``
                <th className="border px-4 py-2">#</th>
                <th className="border px-4 py-2">Course Name</th>
              </tr>
            </thead>
           <tbody>
              {coursesList.map((course, index) => (
                <tr key={course.id} className="text-center text-[12px] border">
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">{course.course}</td>
                  <td className="px-4 py-2 flex gap-2 justify-center">
                    <button
                      className="bg-green-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-[12px]"
                      onClick={() => console.log("Edit course", course)}
                    >
                      Edit
                    </button>
                    <button
                      className="bg-red-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-[12px]"
                      onClick={() => console.log("Delete course", course)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      )}

      {modalOpen && selectedCourse && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded shadow-lg w-96">
                <h3 className="text-lg font-bold mb-2">Edit Course</h3>
                <input 
                  type="text" 
                  value={editedName} 
                  onChange={(e) => setEditedName(e.target.value)}
                  className="border p-2 w-full rounded mb-4"
                />
                <div className="flex justify-end gap-2">
                  <button onClick={() => setModalOpen(false)} className="px-3 py-1 rounded bg-gray-300">Cancel</button>
                  <button onClick={handleUpdateCourse} className="px-3 py-1 rounded bg-blue-500 text-white">Save</button>
                </div>
              </div>
            </div>
          )}

      {editingData && (
         <div className="fixed inset-20 w-1/3 mx-auto p-[50px] h-max  border border-gray-300 rounded-[5px] rounded-lg bg-white shadow-lg">
                
            <form className="space-y-2 columns-2 mt-[0vh]" >
                <div className="flex flex-col">
                    <h3 className="font-bold text-[#27a9fe] text-[24px]">Parent Information</h3>
                </div>

                <div className="flex flex-col">
                    <label htmlFor="first_name" className="mb-1 font-medium">First Name</label>
                    <input type="text" id="first_name" value={formData.parent_first_name} onChange={(e) => setFormData({ ...formData, parent_first_name: e.target.value })} name="first_name"  required className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">     
                    <label htmlFor="last_name">Last Name:</label>
                    <input type="text" id="last_name" value={formData.parent_last_name} onChange={(e) => setFormData({ ...formData, parent_last_name: e.target.value })} name="last_name"  required className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="middle_name">Middle Name:</label>
                    <input type="text" id="middle_name" value={formData.parent_middle_name} onChange={(e) => setFormData({ ...formData, parent_middle_name: e.target.value })} name="middle_name"  className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" value={formData.parent_email} onChange={(e) => setFormData({ ...formData, parent_email: e.target.value })}  name="email"  required className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="relationship">Relationship:</label>
                    <input type="text" id="relationship" value={formData.parent_relationship} onChange={(e) => setFormData({ ...formData, parent_relationship: e.target.value })} name="relationship"  required className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="contact_number">Contact Number:</label>
                    <input type="text" id="contact_number" value={formData.parent_contact_number} onChange={(e) => setFormData({ ...formData, parent_contact_number: e.target.value })} name="contact_number"  required className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <h3 className="font-bold text-[#27a9fe] text-[24px]">Student Information</h3>
                </div>

                 <div className="flex flex-col">
                    <label htmlFor="student_first_name" >First Name</label>
                    <input type="text" id="student_first_name" value={formData.student_first_name} onChange={(e) => setFormData({ ...formData, student_first_name: e.target.value })} name="student_first_name"  required className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="student_last_name" >Last Name</label>
                    <input type="text" id="student_last_name" value={formData.student_last_name} onChange={(e) => setFormData({ ...formData, student_last_name: e.target.value })} name="student_last_name"  required className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="student_middle_name">Middle Name</label>
                    <input type="text" id="student_middle_name" value={formData.student_middle_name} onChange={(e) => setFormData({ ...formData, student_middle_name: e.target.value })} name="student_middle_name"  className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="date_of_birth" >Date of birth:</label>
                    <input type="date" id="date_of_birth" name="date_of_birth" value={formData.date_of_birth} onChange={(e) => setFormData({ ...formData, date_of_birth: e.target.value })} required className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="course" >Course:</label>
                    <input type="text" id="course" name="course" value={formData.course} onChange={(e) => setFormData({ ...formData, course: e.target.value })} required className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="ml-auto ">
                  <button className="bg-[#2c60d1] hover:bg-gray-700 text-white p-2 rounded border border-300 text-black mt-[25px] w-[80px] " type="submit" onClick={handleEditSubmit} >Save</button>
                  <button className="bg-[#2c60d1] hover:bg-gray-700 text-white p-2 rounded border border-300 text-black mt-[25px] w-[80px] " type="submit" onClick={() => setEditingData(null)} >Cancel</button>
                </div>
           </form>
        </div>
      )}

      {showAdminModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg relative w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <button
              className="absolute top-2 right-3 text-gray-500 hover:text-black"
              onClick={() => setShowAdminModal(false)}
            >
              ✕
            </button>

            <AccountCreation />
          </div>
        </div>
      )}

      {showCourseModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white p-6 rounded-lg shadow-lg relative w-full max-w-2xl max-h-[60vh] overflow-y-auto">

            <button
              className="absolute top-2 right-3 text-gray-500 hover:text-black"
              onClick={() => setShowCourseModal(false)}
            >
              ✕
            </button>

            <CourseCreation fetchCourses={fetchCourses} closeModal={() => setShowCourseModal(false)} />
``
          </div>

        </div>
      )}


    </div>
  );
}