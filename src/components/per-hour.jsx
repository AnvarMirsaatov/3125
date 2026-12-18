const UpgradePerHourse = ({
  setPerHourse,
  lvl_Profit_per_hour,
  setLvl_Profit_per_hour,
  lvl_Profit_per_hour_price,
  setLvl_Profit_per_hour_price,

  profit_per_hour_count,
  setProfit_per_hour_count,
}) => {
  function UpgradePerHourse() {
    setProfit_per_hour_count((e) => e + lvl_Profit_per_hour);

    localStorage.setItem("profit_per_hour_count", profit_per_hour_count);
    console.log(profit_per_hour_count);
  }

  return (
    <div className=" w-[375px] rounded-[20px] border border-[#8575756e] bg-[#2c2f35] px-[28px] pt-[35px] pb-[65px] shadow-[4px_4px_10px_5px_#00000040]">
      <div
        className="flex items-center justify-end"
        onClick={() => setPerHourse(false)}
      >
        <img src="./public/close.png" alt="" />
      </div>

      <div className="mt-[40px] flex flex-col items-center justify-center gap-[10px]">
        <div
          className="w-full rounded-[15px] bg-[#32363c]"
          onClick={UpgradePerHourse}
        >
          <div className="flex items-center justify-start gap-[21px] p-[13px]">
            <img src="./public/upgrade1.png" alt="" />

            <div>
              <h2 className="text-[9px] font-normal leading-[110%] tracking-[-2%]">
                Тоp 10 cmc pairs
              </h2>

              <p className="pt-[10px] pb-[3px] text-[7px] font-medium leading-[110%] tracking-[-2%]">
                Profit per hour
              </p>

              <span className="flex items-center gap-[3px] text-[8.2px] font-semibold leading-[110%] tracking-[-2%]">
                <img src="./public/coin.png" width={15} alt="" />
                <span>{lvl_Profit_per_hour}</span>
              </span>
            </div>
          </div>

          <hr />

          <div className="flex items-center px-[32px] py-[14px]">
            <p className="mr-[12px] border-r border-r-[#ffffff33] pr-[12px] text-[9px] font-semibold leading-[110%] tracking-[-2%]">
              lvl 1
            </p>

            <span className="flex items-center gap-[3px] text-[11px] font-semibold leading-[110%] tracking-[-2%]">
              <img src="./public/coin.png" width={15} alt="" />
              {lvl_Profit_per_hour_price}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpgradePerHourse;
