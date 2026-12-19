import { MdBarChart } from "react-icons/md";

import { useNavigate } from "react-router-dom";

import {
  BalanceSection as BalanceSectionStyled,
  BalanceLabel,
  BalanceValue,
  ConfirmButton,
  AccountsLink,
  BalanceTooltip,
  TooltipTitle,
  TooltipText,
} from "./BalanceSection.styled.js";

function BalanceSection({
  initialBalance,
  currentBalance,
  balanceInput,
  setBalanceInput,
  showBalanceTooltip,
  setShowBalanceTooltip,
  handleConfirmBalance,
}) {
  const navigate = useNavigate();

  return (
    <BalanceSectionStyled>
      <BalanceLabel>Баланс:</BalanceLabel>

      <BalanceValue
        onMouseEnter={() => {
          if (initialBalance === null) {
            setShowBalanceTooltip(true);
          }
        }}
        onMouseLeave={() => setShowBalanceTooltip(false)}
      >
        {initialBalance === null ? (
          <input
            type="text"
            inputMode="decimal"
            placeholder="00.00 UAH"
            value={balanceInput}
            onChange={(event) => setBalanceInput(event.target.value)}
            aria-label="Початковий баланс"
          />
        ) : (
          `${currentBalance.toLocaleString("uk-UA", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })} UAH`
        )}

        {showBalanceTooltip && initialBalance === null && (
          <BalanceTooltip>
            <TooltipTitle>
              Привіт! Для початку роботи внесіть свій поточний баланс рахунку!
            </TooltipTitle>

            <TooltipText>
              Ви не можете витрачати гроші, поки їх у Вас немає :)
            </TooltipText>
          </BalanceTooltip>
        )}
      </BalanceValue>

      {initialBalance === null && (
        <ConfirmButton type="button" onClick={handleConfirmBalance}>
          ПІДТВЕРДИТИ
        </ConfirmButton>
      )}

      <AccountsLink type="button" onClick={() => navigate("/reports")}>
        Перейти до розрахунків
        <MdBarChart />
      </AccountsLink>
    </BalanceSectionStyled>
  );
}

export default BalanceSection;
