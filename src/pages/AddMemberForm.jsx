import { useState } from "react";
import {
  UserPlusIcon, UserIcon, EnvelopeIcon, PhoneIcon, CalendarIcon,
  HomeIcon, ScaleIcon, ArrowsUpDownIcon
} from "@heroicons/react/24/solid";
import { PlusIcon, XMarkIcon } from "@heroicons/react/24/solid";

export default function AddMemberForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    joinDate: "",
    plan: "",
    weight: "",
    height: "",
    gender: "",
  });
  const [statusMessage, setStatusMessage] = useState({ text: "", type: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Your actual Google Apps Script deployed URL
      const scriptURL = "https://script.google.com/macros/s/AKfycbzkLrvbgMm5zzRQNRekVGFTgKpnuJ_ORvZj6PNBwFHY_WLymzPsQ2YReSjEt3pBsq8b/exec";

      const res = await fetch(scriptURL, {
        method: "POST",
         mode: "no-cors",
        // This allows the browser to send the necessary headers for Apps Script to receive data.
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });


        
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          joinDate: "",
          plan: "",
          weight: "",
          height: "",
          gender: "",
        });
        console.log(formData)-
        setStatusMessage({ text: "✅ Member added successfully!", type: "success" });
    } catch (error) {
      console.error(error);
      setStatusMessage({ text: "⚠️ Error connecting to Google Apps Script.", type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="m-10 rounded-xl border border-gray-300 shadow-xl bg-white dark:bg-gray-900 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-200 dark:border-gray-700 rounded-t-xl">
        <div className="p-2 rounded-lg text-white bg-blue-500">
          <UserPlusIcon className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200">Add New Member</h2>
      </div>

      {/* Status Message Box */}
      {statusMessage.text && (
        <div
          className={`px-6 py-3 text-center rounded-b-xl ${
            statusMessage.type === "success"
              ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200"
              : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200"
          }`}
        >
          {statusMessage.text}
        </div>
      )}

      {/* Form */}
      <form className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
        {/* Name */}
        <div>
          <label className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-200 mb-1">
            <UserIcon className="h-5 w-5 text-blue-600" />
            Full Name
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Member's full name"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600"
          />
        </div>

        {/* Email */}
        <div>
          <label className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-200 mb-1">
            <EnvelopeIcon className="h-5 w-5 text-blue-600" />
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@mail.com"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-200 mb-1">
            <PhoneIcon className="h-5 w-5 text-blue-600" />
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Contact number"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600"
          />
        </div>

        {/* Join Date */}
        <div>
          <label className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-200 mb-1">
            <CalendarIcon className="h-5 w-5 text-blue-600" />
            Join Date
          </label>
          <input
            type="date"
            name="joinDate"
            value={formData.joinDate}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600"
          />
        </div>

        {/* Plan */}
        <div>
          <label className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-200 mb-1">
            <HomeIcon className="h-5 w-5 text-blue-600" />
            Plan
          </label>
          <select
            name="plan"
            value={formData.plan}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600"
          >
            <option value="">Select Plan</option>
            <option value="Yearly">Yearly</option>
            <option value="Half-Yearly">Half-Yearly</option>
            <option value="Quarterly">Quarterly</option>
          </select>
        </div>

        {/* Gender */}
        <div>
          <label className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-200 mb-1">
            Gender
          </label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600"
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        {/* Weight */}
        <div>
          <label className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-200 mb-1">
            <ScaleIcon className="h-5 w-5 text-blue-600" />
            Weight
          </label>
          <input
            type="number"
            name="weight"
            value={formData.weight}
            onChange={handleChange}
            placeholder="Enter weight (kg)"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600"
          />
        </div>

        {/* Height */}
        <div>
          <label className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-200 mb-1">
            <ArrowsUpDownIcon className="h-5 w-5 text-blue-600" />
            Height
          </label>
          <input
            type="number"
            name="height"
            value={formData.height}
            onChange={handleChange}
            placeholder="Enter height (cm)"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600"
          />
        </div>

        {/* Actions */}
        <div className="md:col-span-2 flex justify-end gap-3">
          <button
            type="button"
            className="flex items-center gap-2 bg-gray-300 hover:text-black text-gray-700 px-4 py-2 rounded-lg transition"
            onClick={() => {
              setFormData({
                fullName: "",
                email: "",
                phone: "",
                joinDate: "",
                plan: "",
                weight: "",
                height: "",
                gender: "",
              });
              setStatusMessage({ text: "", type: "" });
            }}
          >
            <XMarkIcon className="h-5 w-5" />
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg transition disabled:bg-gray-400"
          >
            {isSubmitting ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <PlusIcon className="h-5 w-5" />
            )}
            {isSubmitting ? "Adding..." : "Add Member"}
          </button>
        </div>
      </form>
    </div>
  );
}
