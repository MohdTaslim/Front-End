import React from "react";

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid md:grid-cols-4 gap-6">
        {/* Sidebar */}
        <aside className="md:col-span-1 space-y-3">
          <button className="w-full text-left px-4 py-2 bg-blue-100 text-blue-700 font-semibold rounded-md">
            About Us
          </button>
          <button className="w-full text-left px-4 py-2 bg-gray-100 text-gray-700 font-semibold rounded-md hover:bg-gray-200 transition">
            Download Brochure
          </button>
        </aside>

        <div className="flex">
          <h1 className="font-serif font-bold text-black text-5xl bg-redf-100">
            About Us
          </h1>
        </div>
      </div>

      <div className="flex justify-center ">
        <h1 className="font-serif font-bold text-black text-3xl">Factsheet</h1>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Section Title */}
        <h2 className="text-xl font-bold mb-4">Basic Information</h2>

        {/* Factsheet Container */}
        <div className="divide-y divide-gray-300 border border-gray-300 rounded-lg">
          {/* Row */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-3">
            <span className="font-medium text-gray-800">
              Nature of Business
            </span>
            <span className="text-gray-600 sm:text-right">
              Service Provider and Others
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-3">
            <span className="font-medium text-gray-800">
              Additional Business
            </span>
            <span className="text-gray-600 sm:text-right">
              Works Contract, Supplier of Services
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-3">
            <span className="font-medium text-gray-800">Company CEO</span>
            <span className="text-gray-600 sm:text-right">Shyab Khan</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-3">
            <span className="font-medium text-gray-800">
              Registered Address
            </span>
            <span className="text-gray-600 sm:text-right">
              41, Mohalla Mewat, Mirganj - 243504, Uttar Pradesh, India
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-3">
            <span className="font-medium text-gray-800">
              Total Number of Employees
            </span>
            <span className="text-gray-600 sm:text-right">Upto 10 People</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-3">
            <span className="font-medium text-gray-800">
              GST Registration Date
            </span>
            <span className="text-gray-600 sm:text-right">13-03-2025</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-3">
            <span className="font-medium text-gray-800">
              Legal Status of Firm
            </span>
            <span className="text-gray-600 sm:text-right">Limited Company</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-3">
            <span className="font-medium text-gray-800">Annual Turnover</span>
            <span className="text-gray-600 sm:text-right">NA</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-3">
            <span className="font-medium text-gray-800">GST Partner Name</span>
            <span className="text-gray-600 sm:text-right">Shyab Khan</span>
          </div>
        </div>

        {/* Statutory Profile */}
        <h2 className="text-xl font-bold mt-6 mb-4">Statutory Profile</h2>
        <div className="divide-y divide-gray-300 border border-gray-300 rounded-lg">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-3">
            <span className="font-medium text-gray-800">GST No.</span>
            <span className="text-gray-600 sm:text-right">09ABPCS5860B1Z1</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-3">
            <span className="font-medium text-gray-800">CIN No.</span>
            <span className="text-gray-600 sm:text-right">
              U43129UP20250PC218995
            </span>
          </div>
        </div>
      </div>
      <div className="px-4 md:px-12 lg:px-20 py-10 bg-white">
        {/* Why Us Section */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Why Us?
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Owing to the superior quality of the product range offered, we have
            carved a firm foothold in the domain. The products offered by us are
            in compliance with industrial standards and are offered at most
            affordable prices. The professionals appointed by us invest their
            long working hours in manufacturing products as per client&apos;s
            requirements.
          </p>

          <ul className="list-disc list-inside text-gray-700 mb-6">
            <li>Timely delivery</li>
            <li>Quality-proven range</li>
            <li>Wide distribution network</li>
            <li>Vast industrial experience</li>
          </ul>

          <div className="flex items-center gap-3">
            <p className="text-gray-800 font-medium">For more Information -</p>
            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition">
              Contact Us
            </button>
          </div>
        </section>

        {/* Infrastructure Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Infrastructure Facilities
            </h2>
            <p className="text-gray-700 mb-6">Our Company Outside</p>

            <div className="flex items-center gap-3">
              <p className="text-gray-800 font-medium">
                For more Information -
              </p>
              <button className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition">
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center">
            <img
              src="https://5.imimg.com/data5/SELLER/Default/2025/4/500361357/OL/NN/PP/243503701/dvfv-500x500.jpeg" // <-- replace with your image path
              alt="Company Outside"
              className="rounded-xl shadow-2xl max-w-md object-cover"
            />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Our Warehouse
            </h2>
            <p className="text-gray-700 mb-6">Our Company Outside</p>

            <div className="flex items-center gap-3">
              <p className="text-gray-800 font-medium">
                For more Information -
              </p>
              <button className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition">
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center">
            <img
              src="https://5.imimg.com/data5/SELLER/Default/2025/4/500364071/QV/JF/QR/243503701/n8jrx0m5hyx71aq-svztyhb9yy-500x500.jpg" // <-- replace with your image path
              alt="Company Outside"
              className="rounded-xl shadow-2xl max-w-md object-cover"
            />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Infrastructural Set-Up
            </h2>
            <p className="text-gray-700 mb-6">Our Office</p>

            <div className="flex items-center gap-3">
              <p className="text-gray-800 font-medium">
                For more Information -
              </p>
              <button className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition">
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center">
            <img
              src="https://5.imimg.com/data5/SELLER/Default/2025/4/500376248/XD/YO/NP/243503701/fdrggff-500x500.jpeg" // <-- replace with your image path
              alt="Company Outside"
              className="rounded-xl shadow-2xl  max-w-md object-cover"
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
