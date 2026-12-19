import hand from "../../assets/finance-icons/hand.svg";
import calculator from "../../assets/finance-icons/calculator.svg";
import chart from "../../assets/finance-icons/chart.svg";

import { ReportsIcon } from "./ReportsBackground.styled.js";

function ReportsBackgroundIcons() {
  const reportIcons = [
    { src: hand, left: "0%", top: "78%", rotate: "-20deg" },
    { src: calculator, left: "12%", bottom: "2%", rotate: "-12deg" },
    { src: chart, right: "5%", top: "73%", rotate: "10deg" },
    { src: calculator, right: "6%", bottom: "2%", rotate: "15deg" },
    { src: hand, right: "-3%", bottom: "18%", rotate: "20deg" },
  ];

  return (
    <>
      {reportIcons.map((icon, index) => (
        <ReportsIcon
          key={index}
          src={icon.src}
          alt=""
          style={{
            left: icon.left,
            right: icon.right,
            top: icon.top,
            bottom: icon.bottom,
            transform: `rotate(${icon.rotate})`,
          }}
        />
      ))}
    </>
  );
}

export default ReportsBackgroundIcons;
