import { stats } from "../data";

const Navbar = ({
  setEarnTapModal,
  earn_tab,
  setPerHourse,
  profit_per_hour_count,
}) => {
  return (
    <div className="flex justify-between">
      {stats?.map((e, i) => {
        return (
          <div
            key={i}
            className="statusCard w-[117px] rounded-[10px] bg-[#32363C] py-[8px] text-center"
            onClick={() => {
              if (e.title == "Earn per tap") {
                setEarnTapModal((e) => (e = !e));
              } else if (e.title == "Profit per hour") {
                setPerHourse((e) => (e = !e));
              }
            }}
          >
            <h2
              className="nowrap text-[11px] font-[500px]"
              style={{ color: e.color }}
            >
              {e.title}
            </h2>
            <div className="flex justify-center gap-[3px] mt-[7px]">
              {e.img && <img width={15} src={e.img} alt="" />}{" "}
              <span className="text-[11px] font-[600]">
                +
                {e.title === "Earn per tap"
                  ? earn_tab
                  : e.title === "Profit per hour"
                    ? profit_per_hour_count
                    : e.value}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Navbar;
