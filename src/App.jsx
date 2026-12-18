import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import UpgradePerHourse from "./components/per-hour";
import EarnTapModal from "./components/earn-tap-modal";
export default function App() {
  const [coinTotal, setcoinTotal] = useState(0);

  function earnClick() {
    setcoinTotal((e) => e + earn_tab);
  }

  const [earnTapModal, setEarnTapModal] = useState(false);
  const [perHourse, setPerHourse] = useState(false);

  const [first_degree_upgrade_tap, setfirst_degree_upgrade_tap] = useState(2);
  const [first_degree_upgrade_tap_price, setfirst_degree_upgrade_tap_price] =
    useState(50);
  const [earn_tab, setearn_tab] = useState(1);

  const [profit_per_hour_count, setProfit_per_hour_count] = useState(0);
  const [lvl_Profit_per_hour, setLvl_Profit_per_hour] = useState(120);
  const [lvl_Profit_per_hour_price, setLvl_Profit_per_hour_price] =
    useState(192);

  return (
    <div className="bg-black min-h-[100vh] py-[20px] ">
      <div className="relative w-[428px] border-[2.5px] border-gray-500 shadow-md shadow-white mx-auto rounded-[50px] px-[28px] pt-[20px] pb-[32px]  bg-[#2C2F35]">
        {/* title */}
        <h2 className="text-center text-[16px] font-[600] mb-[56px] ">
          Hamster Kombat
        </h2>
        <Navbar
          setEarnTapModal={setEarnTapModal}
          earn_tab={earn_tab}
          setPerHourse={setPerHourse}
          profit_per_hour_count={profit_per_hour_count}
        />

        {/* humster box */}
        <div className="count flex justify-center gap-[8px] items-center mt-[38px] ">
          <img src="./public/coin.png" alt="" />
          <h1 className="text-[40px]  font-[700] text-[#FFFEFD]">
            {" "}
            {coinTotal}
          </h1>
        </div>

        {/* humster_wrap */}
        <div
          onClick={earnClick}
          className="humster_wrap w-[322px] mx-auto mt-[65px] active:scale-[1.02] h-[322px] rounded-[50%] bg-[linear-gradient(180deg,#35389E_0%,#1C2848_98%)] active:bg-[linear-gradient(180deg,#4548B5_0%,#29385F_98%)] border-[28px] border-[#2B2D74]"
        >
          <img src="./public/humster.png" alt="" />
        </div>

        {/* Boost */}
        <div className="Boost flex justify-between items-center mt-[65px]">
          <div className="flex items-center gap-[5px]">
            <img
              src="./public/flash.png"
              className="w-[20px] rotate-[-15]"
              alt=""
            />
            <span className="text-[14px] font-[600]">6500 / 6500</span>
          </div>
          <span className="text-[14px] font-[600]">Boost</span>
        </div>
        {/* footer */}
        <Footer />

        {earnTapModal && (
          <div className="absolute top-[165px] left-[25px]">
            <EarnTapModal
              earn_tab={earn_tab}
              setearn_tab={setearn_tab}
              setEarnTapModal={setEarnTapModal}
              first_degree_upgrade_tap={first_degree_upgrade_tap}
              setfirst_degree_upgrade_tap={setfirst_degree_upgrade_tap}
              first_degree_upgrade_tap_price={first_degree_upgrade_tap_price}
              setfirst_degree_upgrade_tap_price={
                setfirst_degree_upgrade_tap_price
              }
            />
          </div>
        )}
        {perHourse && (
          <div className="absolute top-[165px] right-[25px]">
            <UpgradePerHourse
              setPerHourse={setPerHourse}
              lvl_Profit_per_hour={lvl_Profit_per_hour}
              setLvl_Profit_per_hour={setLvl_Profit_per_hour}
              lvl_Profit_per_hour_price={lvl_Profit_per_hour_price}
              setLvl_Profit_per_hour_price={setLvl_Profit_per_hour_price}
              profit_per_hour_count={profit_per_hour_count}
              setProfit_per_hour_count={setProfit_per_hour_count}
            />
          </div>
        )}
      </div>
    </div>
  );
}
