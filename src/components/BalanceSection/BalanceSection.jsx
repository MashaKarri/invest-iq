import { MdBarChart } from "react-icons/md";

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
          `${currentBalance.toFixed(2)} UAH`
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

      <AccountsLink type="button">
        Перейти до розрахунків
        <MdBarChart />
      </AccountsLink>
    </BalanceSectionStyled>
  );
}

export default BalanceSection;
