import React, { useContext } from "react";
import { useRef, useState } from "react";
import { AuthContext } from "../../context/AuthContext";

export const OtpInput = ({email }) => {
  const [otp, setOtp] = useState(Array(6).fill(""));
  const { verifyOtp } = useContext(AuthContext)
  const inputsRef = useRef([]);


  const handleChange = (value, index) => {
    if (/[^0-9]/.test(value)) return; // only digits allowed

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1].focus(); // move next
    }

    if (newOtp.join("").length === 6) {
      verifyOtp({otp:newOtp.join(""),email}); // auto submit when 6 digits completed
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus(); // move back
    }
  };

  return (
    <div className="flex gap-3 justify-center mt-4">
      {otp.map((value, index) => (
        <input
          key={index}
          ref={(el) => (inputsRef.current[index] = el)}
          maxLength="1"
          value={value}
          onChange={(e) => handleChange(e.target.value, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          className="w-12 h-12 text-xl font-bold border-2 border-gray-400 
                     rounded-lg text-center focus:border-blue-600
                     outline-none transition"
        />
      ))}
    </div>
  );
}
