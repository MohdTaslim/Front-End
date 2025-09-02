import React from "react";
import AddLocationIcon from "@mui/icons-material/AddLocation";
import CheckIcon from "@mui/icons-material/Check";
import EmailIcon from "@mui/icons-material/Email";
import Button from "@mui/material/Button";
import AddCallIcon from "@mui/icons-material/AddCall";

const Header = () => {
  return (
    <div className="w-full shadow-md bg-white fixedd">
      <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-10 py-3 border-b border-gray-200">
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-serif text-gray-900">
            S A Tensile Structure (OPC) Private Limited
          </h1>
          <p className="text-sm font-semibold  text-gray-600 mt-2">
            <AddLocationIcon style={{ fontSize: 30, color: "blue" }} />
            Mirganj, Bareilly, Uttar Pradesh |
            <CheckIcon style={{ fontSize: 30, color: "blue" }} />
            GST No.: <span className="font-bold">09ABPCS5860B1Z1</span>
          </p>
        </div>

        <div className="flex  flex-col md:flex-row gap-3 md:gap-4 mt-2 md:mt-0 ">
          <img src="https://td.imimg.com/css/tsLg1.png" alt="" />
          <Button
            variant="contained"
            startIcon={<AddCallIcon />}
            sx={{
              fontWeight: "bold ", // 👈 makes text bold
              fontSize: "0.85rem",
              padding: "12px 16px", // reduce padding
              borderRadius: "8px",
              minWidth: "unset", // removes default min width
            }}
          >
            08044920010
          </Button>
          <Button
            variant="contained"
            startIcon={<EmailIcon />}
            sx={{
              fontWeight: "bold",
              fontSize: "0.85rem",
              padding: "12px 16px", // reduce padding
              borderRadius: "8px",
              minWidth: "unset", // removes default min width
            }}
          >
            Send Email
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Header;
