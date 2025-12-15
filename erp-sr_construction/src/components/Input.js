import React, { useRef } from "react";

const Input = ({ placeholder, name, label }) => {
  const email = useRef(null);
  return (
    <div className="w-full my-8">
      <label className="block my-4 text-xl">{label}</label>
      <input
        type="text"
        className="border-gray-400 rounded-lg p-4 bg-gray-700 w-full peer px-4 outline-none drop-shadow-sm transition-all duration-200 ease-in-out focus:ring-2 focus:ring-yellow-400"
        placeholder={placeholder}
        name={name}
        value={email.curent.value}
      />
    </div>
  );
};

export default Input;
