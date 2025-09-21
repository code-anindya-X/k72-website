import React from "react";
import { useNavigate } from "react-router-dom";


const HomeBottomText = () => {
  const navigate = useNavigate();

  return (
    <div className="font-laussanne-300 items-center justify-center gap-2 flex">
      <div 
        className="font-medium leading-tight border border-white hover:border-lime-400 hover:text-lime-400 rounded-full uppercase px-6 text-[5vw] cursor-pointer transition-colors duration-300"
        onClick={() => navigate('/projects')}
      >
        Projects
      </div>

      <div 
        className="font-medium leading-tight border border-white hover:border-lime-400 hover:text-lime-400 rounded-full uppercase px-6 text-[5vw] cursor-pointer transition-colors duration-300"
        onClick={() => navigate('/agence')}
      >
        Agence
      </div>
    </div>
  );
};

export default HomeBottomText;
