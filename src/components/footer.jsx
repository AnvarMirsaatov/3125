import React from "react";
import { menu } from "../data";

const Footer = () => {
  console.log();

  return (
    <div className="flex items-center justify-between rounded-[12px] p-[5px] mt-[22px] bg-[#32363CB2]">
      {menu?.map((e) => {
        return (
          <div
            key={e.id}
            className="footer_card flex flex-col items-center w-[65px] hover:bg-[#21242980] pt-[5px] pb-[9px] rounded-[8px] cursor-pointer gap-[5px]"
          >
            <img width={e.width} src={e.img} alt="" />
            <p className="text-[9px] font-[500]">{e.title}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Footer;
