import {
  SummaryCard,
  SummaryTitle,
  SummaryContent,
  SummaryRow,
  SummaryMonth,
  SummaryAmount,
} from "./MonthlySummary.styled.js";

function MonthlySummary({ monthlySummary, displayCurrency }) {
  return (
    <SummaryCard>
      <SummaryTitle>ЗВЕДЕННЯ</SummaryTitle>

      <SummaryContent>
        {monthlySummary.map((item) => (
          <SummaryRow key={item.month}>
            <SummaryMonth>{item.month}</SummaryMonth>

            <SummaryAmount>
              {item.amount.toLocaleString("uk-UA", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{" "}
              {displayCurrency}
            </SummaryAmount>
          </SummaryRow>
        ))}
      </SummaryContent>
    </SummaryCard>
  );
}

export default MonthlySummary;
