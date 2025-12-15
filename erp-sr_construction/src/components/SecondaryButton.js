import React from "react";

const SecondaryButton = ({ buttonName }) => {
  return (
    <button class="relative flex items-center justify-center w-full h-12 overflow-hidden text-sm font-semibold uppercase border-2 text-black border-yellow-500 group bg-white py-7 my-12">
      <div class="absolute w-full mr-24 transition-all duration-300 rotate-45 aspect-square right-full bg-yellow-500 group-hover:right-0 group-hover:mr-0"></div>
      <span class="relative transition-all duration-300 group-hover:text-black">
        {buttonName}
      </span>
    </button>
  );
};

export default SecondaryButton;
