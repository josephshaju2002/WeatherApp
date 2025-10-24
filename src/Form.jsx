import React, { useState } from "react";

function Form() {
  const [formData, setFormData] = useState({
    fullName: "",
    collegeID: "",
    dob: "",
    email: "",
    course: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
     if (
      !formData.fullName ||
      !formData.collegeID ||
      !formData.dob ||
      !formData.email ||
      !formData.course
    ) {
      alert("Please fill out all the fields before submitting!");
      return;
    }
    alert(
      `Full Name : ${formData.fullName}\n` +
        `College ID : ${formData.collegeID}\n` +
        `Date of Birth : ${formData.dob}\n` +
        `Email : ${formData.email}\n` +
        `Course : ${formData.course}`
    );
  };

  const handleClear = () => {
    setFormData({
      fullName: "",
      collegeID: "",
      dob: "",
      email: "",
      course: "",
    });
  };

  return (
    <>
      <h1 className="text-center my-4">COLLEGE ADMISSION</h1>
      <div className="container card shadow-lg p-4">
        <label className="form-label">Full Name</label>
        <input
          type="text"
          className="form-control mb-4"
          placeholder="Enter The Name....."
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
        />
        <label className="form-label">College ID</label>
        <input
          type="text"
          className="form-control mb-4"
          placeholder="Enter The College ID....."
          name="collegeID"
          value={formData.collegeID}
          onChange={handleChange}
        />
        <label className="form-label">Date of Birth</label>
        <input
          type="date"
          className="form-control mb-4"
          placeholder="Enter The Date of Birth....."
          name="dob"
          value={formData.dob}
          onChange={handleChange}
        />
        <label className="form-label">Email Address</label>
        <input
          type="text"
          className="form-control mb-4"
          placeholder="Enter The Email Address....."
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        <label className="form-label">Course Applying For</label>
        <select
          className="form-control"
          name="course"
          value={formData.course}
          onChange={handleChange}
          defaultValue=""
        >
          <option value="" disabled hidden>
            Select Course
          </option>
          <option>Computer Science Engineering</option>
          <option>Electrical Engineering</option>
          <option>Civil Engineering</option>
          <option>Mechanical Engineering</option>
          <option>Artificial Intelligence Engineering</option>
        </select>
        <div className="d-flex gap-5 mt-4">
          <button onClick={handleSubmit} type="submit" className="btn btn-primary w-25">
            Submit
          </button>
          <button onClick={handleClear} type="button" className="btn btn-warning w-25 ms-5">
            Clear
          </button>
        </div>
      </div>
    </>
  );
}

export default Form;
