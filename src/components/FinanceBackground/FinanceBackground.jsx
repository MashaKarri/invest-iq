import hand from "../../assets/finance-icons/hand.svg";
import calculator from "../../assets/finance-icons/calculator.svg";
import chart from "../../assets/finance-icons/chart.svg";

import { FinanceIcon } from "./FinanceBackground.styled.js";

function FinanceBackground() {
  const financeIcons = [
    { src: hand, left: "2%", bottom: "8%", rotate: "-20deg" },
    { src: calculator, left: "13%", bottom: "3%", rotate: "15deg" },
    { src: chart, left: "24%", bottom: "7%", rotate: "-15deg" },
    { src: hand, left: "43%", bottom: "5%", rotate: "20deg" },
    { src: calculator, left: "64%", bottom: "3%", rotate: "-10deg" },
    { src: chart, left: "82%", bottom: "8%", rotate: "15deg" },
    { src: hand, left: "94%", bottom: "4%", rotate: "-15deg" },
  ];

  return (
    <>
      {financeIcons.map((icon, index) => (
        <FinanceIcon
          key={index}
          src={icon.src}
          alt=""
          style={{
            left: icon.left,
            bottom: icon.bottom,
            transform: `rotate(${icon.rotate})`,
          }}
        />
      ))}
    </>
  );
}

export default FinanceBackground;
