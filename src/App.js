import React, { useState,useEffect } from "react";
import * as XLSX from "xlsx"; // Library used for Excel export

function App() {
 // Students State (Main Data)
  const [students, setStudents] = useState(() => {
  const savedStudents = localStorage.getItem("students");
  return savedStudents ? JSON.parse(savedStudents) : [
    { id:1, name:"zaiba", email:"zaiba@gmail.com", age:22 },
    { id:2, name:"Sara", email:"sara@gmail.com", age:19 }
  ];
});
  // Form Input States
  const [name, setName]=useState("");
  const [email, setEmail]=useState("");
  const [age, setAge]=useState("");

  // State used to identify editing mode
  const [editId, setEditId]=useState(null);

  //search state
  const [loading,setLoading]=useState(false);
  const [search, setSearch] = useState("");
  useEffect(() => {
  localStorage.setItem("students", JSON.stringify(students));
}, [students]);
  // filtering student
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase())
  );
  // Add or Update Student
  const handleSubmit=()=>{
    // Validate empty fields
    if(!name||!email||!age) {
      alert("All fields are mandatory");
    return;
    }
    // Email validation
    const emailPattern =/\S+@\S+\.\S+/;
    if(!emailPattern.test(email)) {
      alert("Please enter a valid email");
    return;
    }
    setLoading(true); // simulate loading
    setTimeout(() => {
      // UPDATE STUDENT
      if(editId) {
        const updatedStudents=students.map((student) =>
        student.id === editId
          ? { ...student, name, email, age }
          : student
        );
        setStudents(updatedStudents);
        setEditId(null);
      } else {
        // ADD STUDENT
          const newStudent={
          id:Date.now(),
          name,
          email,
          age
        };
        setStudents([...students, newStudent]);
      }

      // reset things
      setName("");
      setEmail("");
      setAge("");
      setLoading(false);
    }, 1000);
  };
  // Edit Student
  const editStudent=(student) => {
    // Prefill form fields
    setName(student.name);
    setEmail(student.email);
    setAge(student.age);
    setEditId(student.id);
  };
  // Delete Student
  const deleteStudent=(id) => {
    if(window.confirm("Are you sure you want to delete this student?")) {
      const filteredStudents=students.filter((s)=> s.id !== id);
      setStudents(filteredStudents);
    }
  };
 // Download Excel sheet
  const downloadExcel=() => {
  const dataWithSerial=filteredStudents.map((student, index) => ({
    "SL.No":index + 1,
    Name:student.name,
    Email:student.email,
    Age:student.age
     }));
    const worksheet=XLSX.utils.json_to_sheet(dataWithSerial);
    const workbook=XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
    XLSX.writeFile(workbook, "students.xlsx");
  };
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" ,maxWidth: "900px",
  margin: "auto",
  backgroundColor: "#f5f5f5",
  borderRadius: "8px"
  }}>
      <h1>Students Management</h1>
      {/* STUDENT FORM */}
      <h2>{editId ? "Edit Student" : "Add Student"}</h2>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)}/>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />
      <button onClick={handleSubmit} style ={{ marginLeft: "10px",
    padding: "6px 12px",
    backgroundColor: "#1976d2",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
    }}>
        {editId ? "Update Student" : "Add Student"}
      </button>
      <br /><br />
      {/* SEARCH */}
      <input placeholder="Search by name or email" value={search} onChange={(e) => setSearch(e.target.value)} />
      <br /><br />
      {/* Excel Download Button */}
      <button onClick={downloadExcel}>
        Download Excel
      </button>
      <br /><br />
      {/*  Loading Simulation */}
      {loading && <p>Loading...</p>}
      {/* STUDENTS TABLE */}
      <table border="1" cellPadding="10">
        <thead>
          <tr> 
            <th>SL.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((student,index) => (
            <tr key={student.id}>
              <td>{index + 1}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.age}</td>
              <td>
  <button onClick={() => editStudent(student)}
    style={{
      marginRight: "8px",
      backgroundColor: "#76c45c",
      border: "none",
      padding: "5px 10px",
      borderRadius: "4px",
      color: "white",
      cursor: "pointer"
    }}
    >
    Edit
  </button>

  <button onClick={() => deleteStudent(student.id)}
    style={{
      backgroundColor: "#cc5b59",
      border: "none",
      padding: "5px 10px",
      borderRadius: "4px",
      color: "white",
      cursor: "pointer"
    }}
    >
    Delete
  </button>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default App;