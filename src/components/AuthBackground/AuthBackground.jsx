import hand from "../../assets/finance-icons/hand.svg";
import calculator from "../../assets/finance-icons/calculator.svg";
import chart from "../../assets/finance-icons/chart.svg";

import { AuthPattern, PatternIcon } from "./AuthBackground.styled.js";

function AuthBackground() {
  const financeIcons = [
    { src: hand, top: "15%", left: "1%", rotate: "0deg", size: 84 },
    { src: hand, top: "8%", left: "51%", rotate: "12deg", size: 84 },
    { src: hand, top: "10%", left: "72%", rotate: "20deg", size: 84 },
    { src: hand, top: "28%", left: "57%", rotate: "-15deg", size: 84 },

    { src: calculator, top: "7%", left: "31%", rotate: "-12deg", size: 84 },
    { src: calculator, top: "30%", left: "92%", rotate: "15deg", size: 84 },
    { src: calculator, top: "83%", left: "19%", rotate: "23deg", size: 84 },
    { src: calculator, top: "38%", left: "12%", rotate: "-10deg", size: 84 },

    { src: chart, top: "5%", left: "12%", rotate: "-19deg", size: 84 },
    { src: chart, top: "23%", left: "42%", rotate: "-15deg", size: 84 },
    { src: chart, top: "7%", left: "89%", rotate: "-10deg", size: 84 },
    { src: chart, top: "82%", left: "27%", rotate: "-19deg", size: 84 },
  ];

  return (
    <AuthPattern>
      {financeIcons.map((icon, index) => (
        <PatternIcon
          key={index}
          src={icon.src}
          alt=""
          style={{
            top: icon.top,
            left: icon.left,
            transform: `rotate(${icon.rotate})`,
            width: icon.size,
          }}
        />
      ))}
    </AuthPattern>
  );
}

export default AuthBackground;
