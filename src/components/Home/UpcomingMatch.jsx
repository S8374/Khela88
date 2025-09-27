import nightRidersImage from "../../assets/kolkataKnightRiders.webp";
import titansImage from "../../assets/Titans.webp";
import vsImage from "../../assets/versus.png";

const UpcomingMatch = ({language}) => {
  const matchData = [
    {
      title: "Indian Premier League",
      time: "2025-04-21 20:00",
      team1: {
        name: "Kolkata Knight Riders",
        img: nightRidersImage,
        odds: "5.35",
      },
      team2: {
        name: "Gujarat Titans",
        img: titansImage,
        odds: "3.14",
      },
    },
    {
      title: "Indian Premier League",
      time: "2025-04-22 18:00",
      team1: {
        name: "Mumbai Indians",
        img: nightRidersImage,
        odds: "2.55",
      },
      team2: {
        name: "Chennai Super Kings",
        img: titansImage,
        odds: "1.85",
      },
    },
    {
      title: "Indian Premier League",
      time: "2025-04-23 19:30",
      team1: {
        name: "Royal Challengers ",
        img: nightRidersImage,
        odds: "2.70",
      },
      team2: {
        name: "Delhi Capitals",
        img: titansImage,
        odds: "2.10",
      },
    },
    {
      title: "Indian Premier League",
      time: "2025-04-24 17:00",
      team1: {
        name: "Sunrisers Hyderabad",
        img: nightRidersImage,
        odds: "2.95",
      },
      team2: {
        name: "Rajasthan Royals",
        img: titansImage,
        odds: "1.90",
      },
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4">
        <h3 className="text-white">{language === "en"?"Upcoming Match":"Upcoming Match"}</h3>
    <div className="flex gap-4 overflow-x-auto py-4">
        
      {matchData.map((match, idx) => (
        <div
          key={idx}
          className="bg-white min-w-[300px] sm:min-w-[350px] md:min-w-[380px] lg:min-w-[400px] font-semibold text-black"
        >
          {/* Header */}
          <div className="flex justify-between text-white bg-common-orange py-2 px-4 text-xs lg:text-base">
            <h3 className="">{match.title}</h3>
            <p className="">{match.time}</p>
          </div>

          {/* Team Row */}
          <div className="flex justify-between px-12 py-2  relative w-full">
            {/* Team 1 */}
            <div className="flex flex-col items-center w-[30%]">
              <img
                src={match.team1.img}
                alt={match.team1.name}
                className="w-full"
              />
              <p className="text-center whitespace-nowrap text-xs lg:text-sm ">
                {match.team1.name}
              </p>
              <p>{match.team1.odds}</p>
            </div>

            {/* VS */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <img src={vsImage} alt="vs" className="w-[30vw] max-w-[30px] lg:max-w-[70px]" />
            </div>

            {/* Team 2 */}
            <div className="flex flex-col items-center w-[30%]">
              <img
                src={match.team2.img}
                alt={match.team2.name}
                className="w-full"
              />
              <p className="text-center whitespace-nowrap text-xs lg:text-sm ">
                {match.team2.name}
              </p>
              <p>{match.team2.odds}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
    </div>
  );
};

export default UpcomingMatch;
