import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-laussanne-300 text-center">
      <div className="text-[9.5vw] flex items-centre justify-center uppercase leading-[8vw]">The spark for</div>
     
{/* Small Video Element */}
      <div className="text-[9.5vw] flex items-centre justify-center uppercase leading-[8vw]">
        all
        <div className="w-[16vw] h-[7vw] mt-5 object-cover rounded-full overflow-hidden">
          <Video />
        </div>
        things
      </div>

      <div className="text-[9.5vw] flex items-centre justify-center uppercase leading-[8vw]">creative</div>
    </div>
  );
};

export default HomeHeroText;
