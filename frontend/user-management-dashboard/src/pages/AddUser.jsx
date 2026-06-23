import { useState } from "react"

function AddUser(){

    const [formData,setFormData] = useState({
        firstName:'',
        lastName:'',
        email:'',
        department:""

    })

    const [errors,setErrors] = useState({})
const [submitting, setSubmitting] = useState(false)
    const handleChange  = (e)=>{
        const {name,value} = e.target 

        setFormData({
            ...formData,
            [name]:value 
        })
    }

    const validate = ()=>{
        let newErrors = {}

        if(!formData.firstName.trim()){
            newErrors.firstName = "First Name is required!!!"
        }

        if(!formData.lastName.trim()){
            newErrors.lastName = "Last Name is required!!!"
        }

        if(!formData.email.trim()){
            newErrors.email = "Email is required!!!"
        }
        const emailRegex =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/


  if (
  formData.email &&
  !emailRegex.test(formData.email)
) {
  newErrors.email = "Invalid email"

}
  if (!formData.department.trim()) {
  newErrors.department = "Department is required"

}
setErrors(newErrors);

return Object.keys(newErrors).length === 0;


    }

     const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setSubmitting(true);

      await API.post("/users", {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        department: formData.department,
      });

      alert("User Added Successfully");

      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Failed to add user");
    } finally {
      setSubmitting(false);
    }
  };
    return(
      <div
      style={{
        maxWidth: "500px",
        margin: "30px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
      }}
    >
      <h2>Add User</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label>First Name</label>

          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="Enter First Name"
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "5px",
            }}
          />

          {errors.firstName && (
            <p style={{ color: "red" }}>
              {errors.firstName}
            </p>
          )}
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Last Name</label>

          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Enter Last Name"
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "5px",
            }}
          />

          {errors.lastName && (
            <p style={{ color: "red" }}>
              {errors.lastName}
            </p>
          )}
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Email</label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter Email"
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "5px",
            }}
          />

          {errors.email && (
            <p style={{ color: "red" }}>
              {errors.email}
            </p>
          )}
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Department</label>

          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "5px",
            }}
          >
            <option value="">Select Department</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
          </select>

          {errors.department && (
            <p style={{ color: "red" }}>
              {errors.department}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          style={{
            padding: "10px 20px",
            cursor: "pointer",
          }}
        >
          {submitting ? "Adding..." : "Add User"}
        </button>
      </form>
    </div>
    )
}

export default AddUser