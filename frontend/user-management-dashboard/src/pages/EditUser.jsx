import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EditUser() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [submitting, setSubmitting] = useState(false);

  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      setLoading(true);

      const response = await API.get(`/users/${id}`);

      const user = response.data;

      const names = user.name.split(" ");

      setFormData({
        firstName: names[0] || "",
        lastName: names.slice(1).join(" "),
        email: user.email || "",
        department: "IT",
      });
    } catch (error) {
      console.log(error);
      alert("Failed to fetch user");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First Name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      formData.email &&
      !emailRegex.test(formData.email)
    ) {
      newErrors.email = "Invalid Email";
    }

    if (!formData.department.trim()) {
      newErrors.department = "Department is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setSubmitting(true);

      await API.put(`/users/${id}`, {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        department: formData.department,
      });

      alert("User Updated Successfully");

      navigate("/");
    } catch (error) {
      console.log(error);

      alert("Failed to update user");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <h2>Loading User...</h2>;
  }

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "30px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
      }}
    >
      <h2>Edit User</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label>First Name</label>

          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "8px",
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
            style={{
              width: "100%",
              padding: "8px",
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
            style={{
              width: "100%",
              padding: "8px",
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
        >
          {submitting
            ? "Updating..."
            : "Update User"}
        </button>
      </form>
    </div>
  );
}

export default EditUser;