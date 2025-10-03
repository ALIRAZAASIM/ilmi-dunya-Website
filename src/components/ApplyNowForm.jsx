import React, { useState } from "react";

export default function ApplyNowForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    teachingExperience: "",
    fluency: [],
    onlineTeaching: "No",
    availability: "",
    expectedClassTime: "",
    position: "",
    city: "",
    state: "",
    country: "",
    resume: null,
    reason: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        fluency: checked
          ? [...prev.fluency, value]
          : prev.fluency.filter((lang) => lang !== value),
      }));
    } else if (type === "file") {
      setFormData({ ...formData, resume: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Form submitted!");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      <h2 className="text-2xl font-bold mb-2">Apply Now</h2>
      <div className="w-8 h-0.5 bg-cyan-600 mx-auto mt-2 mb-2"></div>
      <p className="text-gray-600 max-w-5xl mb-6 text-left">
        Fill out the following application form to be considered for a teaching
        position at Ilmi Dunya. If selected, you will be invited for an
        interview. Once you pass the interview, you will be hired and join our
        team of esteemed instructors.
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 w-full max-w-3xl space-y-4"
      >
        {/* Row 1 */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name*</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="border p-2 rounded w-full"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email*</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="border p-2 rounded w-full"
              required
            />
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Phone*</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="border p-2 rounded w-full"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Teaching Experience*
            </label>
            <input
              type="text"
              name="teachingExperience"
              value={formData.teachingExperience}
              onChange={handleChange}
              className="border p-2 rounded w-full"
              required
            />
          </div>
        </div>

        {/* Fluency + Online Teaching */}
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Fluency in Language*
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-1">
                <input
                  type="checkbox"
                  name="fluency"
                  value="Arabic"
                  checked={formData.fluency.includes("Arabic")}
                  onChange={handleChange}
                />
                Arabic
              </label>
              <label className="flex items-center gap-1">
                <input
                  type="checkbox"
                  name="fluency"
                  value="English"
                  checked={formData.fluency.includes("English")}
                  onChange={handleChange}
                />
                English
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Online Teaching Experience*
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                  name="onlineTeaching"
                  value="Yes"
                  checked={formData.onlineTeaching === "Yes"}
                  onChange={handleChange}
                />
                Yes
              </label>
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                  name="onlineTeaching"
                  value="No"
                  checked={formData.onlineTeaching === "No"}
                  onChange={handleChange}
                />
                No
              </label>
            </div>
          </div>
        </div>

        {/* Availability + Class Time */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Availability*
            </label>
            <input
              type="text"
              name="availability"
              value={formData.availability}
              onChange={handleChange}
              className="border p-2 rounded w-full"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">
              Expected Class Time*
            </label>
            <input
              type="text"
              name="expectedClassTime"
              value={formData.expectedClassTime}
              onChange={handleChange}
              className="border p-2 rounded w-full"
              required
            />
          </div>
        </div>

        {/* Position + City */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Position Applying For*
            </label>
            <select
              name="position"
              value={formData.position}
              onChange={handleChange}
              className="border p-2 rounded w-full"
              required
            >
              <option value="">Select Position</option>
              <option value="Math Teacher">Math Teacher</option>
              <option value="English Teacher">English Teacher</option>
              <option value="Science Teacher">Science Teacher</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">City*</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="border p-2 rounded w-full"
              required
            />
          </div>
        </div>

        {/* State + Country */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              State/Province*
            </label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              className="border p-2 rounded w-full"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Country*</label>
            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="border p-2 rounded w-full"
              required
            />
          </div>
        </div>

        {/* Resume Upload */}
        <label className="block text-sm font-medium mb-1">Upload Resume</label>
        <div className="flex flex-col items-center border-3 border-dashed border-gray-300 rounded-lg p-2 mt-4 cursor-pointer hover:bg-gray-50">
          <input
            type="file"
            name="resume"
            onChange={handleChange}
            className="hidden"
            id="resumeUpload"
            required
          />
          <label
            htmlFor="resumeUpload"
            className="px-4 py-2 bg-cyan-700 text-white rounded cursor-pointer hover:bg-cyan-800"
          >
            {formData.resume ? formData.resume.name : "Attach Resume"}
          </label>
        </div>

        {/* Why Suitable */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Why do you think you are suitable for this job?
          </label>
          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            className="border p-2 rounded w-full h-24"
            required
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="mt-6 bg-cyan-700 hover:bg-cyan-600 text-black font-semibold py-2 px-10 text-2xl "
        >
          Submit
        </button>
      </form>
    </div>
  );
}
