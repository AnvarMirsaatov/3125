import { Search } from "lucide-react";
import "./home-main.css";
const HomeMain = () => {
  let topSearched = [
    "Kurs ishlari",
    "Biznes rejalar",
    "Diplom ishlari",
    "Taqdimotlar",
    "Maqolalar",
  ];
  return (
    <div className="HomeMain">
      <div>
        <h1>Soff.uz – raqamli xizmatlar bozori!</h1>
        <p className="HomeMain_desc"> 
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard.
        </p>
        <div className="mainSearchBox">
          <Search />
          <input type="text" />
          <button>Search</button>
        </div>
        <div>
          <p>Mashhur:</p>
          <ul>
            {topSearched?.map((e) => {
              return <li>{e}</li>;
            })}
          </ul>
        </div>
      </div>

      <img src="./public/home/main-hero.png" alt="" />
    </div>
  );
};

export default HomeMain;
