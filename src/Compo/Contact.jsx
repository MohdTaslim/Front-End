import React from "react";
import AddLocationIcon from "@mui/icons-material/AddLocation";
import EmailIcon from "@mui/icons-material/Email";
import AddCallIcon from "@mui/icons-material/AddCall";

const Contact = () => {
  return (
    <div className="bg-gray-900 py-10 px-6">
      {/* Flex container for Contact Info + Form */}
      <div className="flex flex-col lg:flex-row justify-between items-start gap-10">
        {/* Left: Contact Info */}
        <div className="space-y-5 lg:w-1/2">
          <h1 className="text-white font-serif font-bold text-2xl">
            Contact Us
          </h1>

          <div className="flex">
            <AddLocationIcon style={{ fontSize: 30, color: "blue" }} />
            <p className="text-white font-serif ml-5">
              Shyab Khan (CEO) <br />
              <span className="text-white font-bold">
                S A Tensile Structure (OPC) Private Limited
              </span>{" "}
              <br />
              41, Mohalla Mewat <br /> Mirganj - 243504, Bareilly, Uttar
              Pradesh, India
            </p>
          </div>

          <div className="flex">
            <EmailIcon style={{ fontSize: 30, color: "blue" }} />
            <p className="text-white font-serif ml-5">Send Email</p>
          </div>

          <div className="flex">
            <AddCallIcon style={{ fontSize: 30, color: "blue" }} />
            <p className="text-white font-serif ml-5">08044920010</p>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="w-full lg:w-1/2 bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
            Contact Form
          </h2>
          <form className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-gray-700 mb-1">Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Mobile Number with +91 and Flag */}
            <div>
              <label className="block text-gray-700 mb-1">Mobile Number</label>
              <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden">
                <span className="flex items-center bg-gray-100 px-3 text-gray-700">
                  🇮🇳 +91
                </span>
                <input
                  type="tel"
                  placeholder="Enter your mobile number"
                  className="flex-1 px-4 py-2 focus:outline-none"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-700 mb-1">
                Describe Your Requirement
              </label>
              <textarea
                rows="4"
                placeholder="I Would Like to...."
                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl hover:bg-blue-700 transition"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
