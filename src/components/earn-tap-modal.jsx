const EarnTapModal = ({
  setearn_tab,
  setEarnTapModal,
  first_degree_upgrade_tap,
  setfirst_degree_upgrade_tap,
  first_degree_upgrade_tap_price,
  setfirst_degree_upgrade_tap_price,
  earn_tab,
}) => {
  function handleUpgrade_first() {
    setfirst_degree_upgrade_tap((e) => (e += 2));
    setfirst_degree_upgrade_tap_price((e) => (e *= 1.1));
    setearn_tab((e) => (e += first_degree_upgrade_tap));

    localStorage.setItem("earn_tab", earn_tab);
  }

  function formatNumber(number) {
    if (number >= 1000000) {
      return (number / 1000000).toFixed(1) + "M";
    }
    if (number >= 1000000000) {
      return (number / 1000000000).toFixed(1) + "B";
    }

    if (number >= 1000) {
      return (number / 1000).toFixed(1) + "K";
    }

    return number;
  }

  return (
    <div className="flex flex-col gap-[28px] bg-[#2C2F35] border-[1px] border-[#8575756E] shadow-lg shadow-[#00000040] pt-[42px] pr-[22px] pb-[29px] pl-[32px] rounded-[20px]">
      {/* close btn */}
      <div
        className="flex justify-end "
        onClick={() => setEarnTapModal((e) => (e = false))}
      >
        <img src="./public/close.png" alt="" />
      </div>

      {/* cards */}
      <div
        className="bg-[#32363C] rounded-[15px] p-[8.5px] flex gap-[45px] items-center"
        onClick={handleUpgrade_first}
      >
        <div className=" flex items-center">
          <span className="pr-[12px] border-r-[1px] mr-[12px] border-[#FFFFFF33]ƒ">
            lvl 1
          </span>
          <span className="flex items-center gap-[3px]">
            +{first_degree_upgrade_tap}
            <img src="./public/coin.png" width={15} alt="" />
          </span>
        </div>
        <div>
          <span className="flex items-center gap-[3px]">
            {/* -{first_degree_upgrade_tap_price} */}-
            {formatNumber(Math.round(first_degree_upgrade_tap_price))}
            <img src="./public/coin.png" width={15} alt="" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default EarnTapModal;
