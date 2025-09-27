import { useState } from "react";
import AutoSlider from "./AutoSlider";
import slotImage from "../../../assets/49_0.jpg";
import casinoImage from "../../../assets/thumb.jpg"
import casino2Image from "../../../assets/casino2.webp";
import casino3Image from "../../../assets/casino3.jpg";
import crashImage from "../../../assets/crash.webp";
import tableImage from "../../../assets/124_0.jpg";
import sportsImage from "../../../assets/last.jpg";
import liveImage from "../../../assets/live.webp";

const tabData = {
  slots: {
    title: "Slots",
    items: [
      {
        img: slotImage,
        title: "Lucky Spin",
        user: "rakib****",
        datetime: "2025-04-21 09:30",
        amount: "320.00",
      },
      {
        img: slotImage,
        title: "Free Bonus",
        user: "nayeem****",
        datetime: "2025-04-20 20:15",
        amount: "150.00",
      },
      {
        img: slotImage,
        title: "Mega Win",
        user: "rohan****",
        datetime: "2025-04-19 22:10",
        amount: "500.00",
      },
      {
        img: slotImage,
        title: "Mega Win",
        user: "rakib****",
        datetime: "2025-04-19 22:10",
        amount: "500.00",
      },
      {
        img: slotImage,
        title: "Mega Win",
        user: "rotna****",
        datetime: "2025-04-19 22:10",
        amount: "500.00",
      },
      {
        img: slotImage,
        title: "Mega Win",
        user: "rofiq****",
        datetime: "2025-04-19 22:10",
        amount: "500.00",
      },
      {
        img: slotImage,
        title: "Mega Win",
        user: "sujon****",
        datetime: "2025-04-19 22:10",
        amount: "500.00",
      },
    ],
  },

  casino: {
    title: "Casino",
    items: [
      {
        img: casinoImage,
        title: "Roulette Win",
        user: "adnan****",
        datetime: "2025-04-18 14:45",
        amount: "400.00",
      },
      {
        img: casino2Image,
        title: "Table Bet",
        user: "mira****",
        datetime: "2025-04-17 19:00",
        amount: "275.00",
      },
      {
        img: casino3Image,
        title: "Ace Pair!",
        user: "tanvir****",
        datetime: "2025-04-16 11:30",
        amount: "350.00",
      },
      {
        img: casinoImage,
        title: "Roulette Win",
        user: "adnan****",
        datetime: "2025-04-18 14:45",
        amount: "400.00",
      },
      {
        img: casino2Image,
        title: "Table Bet",
        user: "mira****",
        datetime: "2025-04-17 19:00",
        amount: "275.00",
      },
      {
        img: casino3Image,
        title: "Ace Pair!",
        user: "tanvir****",
        datetime: "2025-04-16 11:30",
        amount: "350.00",
      },
      {
        img: casinoImage,
        title: "Roulette Win",
        user: "adnan****",
        datetime: "2025-04-18 14:45",
        amount: "400.00",
      },
      {
        img: casino2Image,
        title: "Table Bet",
        user: "mira****",
        datetime: "2025-04-17 19:00",
        amount: "275.00",
      },
    ],
  },

  crash: {
    title: "Crash",
    items: [
      {
        img: crashImage,
        title: "Crash Boom",
        user: "nishat****",
        datetime: "2025-04-15 10:20",
        amount: "600.00",
      },
      {
        img: crashImage,
        title: "Instant Cash",
        user: "hasib****",
        datetime: "2025-04-14 23:00",
        amount: "180.00",
      },
      {
        img: crashImage,
        title: "Multiplier x5",
        user: "reba****",
        datetime: "2025-04-14 17:40",
        amount: "290.00",
      },
      {
        img: crashImage,
        title: "Crash Boom",
        user: "nishat****",
        datetime: "2025-04-15 10:20",
        amount: "600.00",
      },
      {
        img: crashImage,
        title: "Instant Cash",
        user: "hasib****",
        datetime: "2025-04-14 23:00",
        amount: "180.00",
      },
      {
        img: crashImage,
        title: "Multiplier x5",
        user: "reba****",
        datetime: "2025-04-14 17:40",
        amount: "290.00",
      },
      {
        img: crashImage,
        title: "Crash Boom",
        user: "nishat****",
        datetime: "2025-04-15 10:20",
        amount: "600.00",
      },
      {
        img: crashImage,
        title: "Instant Cash",
        user: "hasib****",
        datetime: "2025-04-14 23:00",
        amount: "180.00",
      },
      {
        img: crashImage,
        title: "Multiplier x5",
        user: "reba****",
        datetime: "2025-04-14 17:40",
        amount: "290.00",
      },
    ],
  },

  table: {
    title: "Table",
    items: [
      {
        img: tableImage,
        title: "Poker Flush",
        user: "kader****",
        datetime: "2025-04-13 21:30",
        amount: "450.00",
      },
      {
        img: tableImage,
        title: "Blackjack 21",
        user: "jannat****",
        datetime: "2025-04-12 13:50",
        amount: "220.00",
      },
      {
        img: tableImage,
        title: "High Stakes",
        user: "sagor****",
        datetime: "2025-04-11 08:10",
        amount: "375.00",
      },
      {
        img: tableImage,
        title: "Poker Flush",
        user: "kader****",
        datetime: "2025-04-13 21:30",
        amount: "450.00",
      },
      {
        img: tableImage,
        title: "Blackjack 21",
        user: "jannat****",
        datetime: "2025-04-12 13:50",
        amount: "220.00",
      },
      {
        img: tableImage,
        title: "High Stakes",
        user: "sagor****",
        datetime: "2025-04-11 08:10",
        amount: "375.00",
      },
      {
        img: tableImage,
        title: "Poker Flush",
        user: "kader****",
        datetime: "2025-04-13 21:30",
        amount: "450.00",
      },
      {
        img: tableImage,
        title: "Blackjack 21",
        user: "jannat****",
        datetime: "2025-04-12 13:50",
        amount: "220.00",
      },
      {
        img: tableImage,
        title: "High Stakes",
        user: "sagor****",
        datetime: "2025-04-11 08:10",
        amount: "375.00",
      },
    ],
  },

  sports: {
    title: "Sports",
    items: [
      {
        img: sportsImage,
        title: "Live Bet Win",
        user: "shuvo****",
        datetime: "2025-04-10 16:25",
        amount: "510.00",
      },
      {
        img: sportsImage,
        title: "Goal Bonus",
        user: "mehzab****",
        datetime: "2025-04-09 20:00",
        amount: "275.00",
      },
      {
        img: sportsImage,
        title: "Final Win",
        user: "rafi****",
        datetime: "2025-04-08 12:45",
        amount: "325.00",
      },
      {
        img: sportsImage,
        title: "Live Bet Win",
        user: "shuvo****",
        datetime: "2025-04-10 16:25",
        amount: "510.00",
      },
      {
        img: sportsImage,
        title: "Goal Bonus",
        user: "mehzab****",
        datetime: "2025-04-09 20:00",
        amount: "275.00",
      },
      {
        img: sportsImage,
        title: "Final Win",
        user: "rafi****",
        datetime: "2025-04-08 12:45",
        amount: "325.00",
      },
      {
        img: sportsImage,
        title: "Live Bet Win",
        user: "shuvo****",
        datetime: "2025-04-10 16:25",
        amount: "510.00",
      },
      {
        img: sportsImage,
        title: "Goal Bonus",
        user: "mehzab****",
        datetime: "2025-04-09 20:00",
        amount: "275.00",
      },
      {
        img: sportsImage,
        title: "Final Win",
        user: "rafi****",
        datetime: "2025-04-08 12:45",
        amount: "325.00",
      },
    ],
  },
};

const MainTabs = () => {
  const [activeTab, setActiveTab] = useState("slots");

  return (
    <div className="mx-auto max-w-6xl  py-6 text-white overflow-hidden lg:px-4 px-2">
      <div className="flex items-center gap-2 px-2">
        <h3>Top Winners</h3>
        <img src={liveImage} alt="" className=" md:w-[10%]  w-[20%] lg:w-[5%]" />
      </div>

      <div >
        <div className=" lg:w-[40%] py-2 md:py-0  px-2 overflow-x-auto  flex justify-between my-4 ">
          {Object.keys(tabData).map((key) => (
            <button
              key={key}
              className={`px-4 py-1 text-xs rounded-full font-semibold ${
                activeTab === key ? "bg-common-orange" : ""
              }`}
              onClick={() => setActiveTab(key)}
            >
              {tabData[key].title.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="">
          <AutoSlider items={tabData[activeTab].items} />
        </div>
        
      </div>
    </div>
  );
};

export default MainTabs;
