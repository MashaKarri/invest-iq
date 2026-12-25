import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";

import { Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js";

import ChartDataLabels from "chartjs-plugin-datalabels";
import { IoIosArrowRoundBack } from "react-icons/io";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

import Header from "../../components/Header/Header";
import ReportCategories from "../../components/ReportCategories/ReportCategories";

import { selectTransactions } from "../../redux/selectors/transactionsSelectors";
import { selectUser } from "../../redux/selectors/authSelectors";
import { selectCurrentBalance } from "../../redux/selectors/transactionsSelectors";

import { convertCurrency } from "../../helpers/currencyHelpers";

import ReportsBackgroundIcons from "../../components/ReportsBackground/ReportsBackground";

import {
  ReportsBackground,
  ReportsContent,
  ReportsToolbar,
  BackLink,
  BalanceGroup,
  BalanceLabel,
  BalanceValue,
  PeriodSection,
  PeriodLabel,
  PeriodValue,
  PeriodArrow,
  TotalsCard,
  TotalItem,
  TotalLabel,
  TotalAmount,
  ChartCard,
  ChartWrapper,
} from "./ReportsPage.styled.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  ChartDataLabels,
);

const monthNames = [
  "СІЧЕНЬ",
  "ЛЮТИЙ",
  "БЕРЕЗЕНЬ",
  "КВІТЕНЬ",
  "ТРАВЕНЬ",
  "ЧЕРВЕНЬ",
  "ЛИПЕНЬ",
  "СЕРПЕНЬ",
  "ВЕРЕСЕНЬ",
  "ЖОВТЕНЬ",
  "ЛИСТОПАД",
  "ГРУДЕНЬ",
];

const formatAmount = (amount) =>
  amount.toLocaleString("uk-UA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,

  animations: {
    x: {
      duration: 0,
    },
    y: {
      from: (context) => context.chart.scales.y.getPixelForValue(0),
      duration: 900,
      easing: "easeOutQuart",
    },
  },

  plugins: {
    legend: {
      display: false,
    },

    tooltip: {
      enabled: false,
    },

    datalabels: {
      display: true,
      anchor: "end",
      align: "top",
      offset: 5,
      color: "#52555f",
      font: {
        size: 12,
        family: "Roboto",
        weight: "400",
      },
      formatter: (value) => `${value.toLocaleString("uk-UA")} грн`,
    },
  },

  layout: {
    padding: {
      top: 30,
    },
  },

  scales: {
    x: {
      grid: {
        display: false,
      },
      border: {
        display: false,
      },
      ticks: {
        color: "#52555f",
        autoSkip: false,
        minRotation: 0,
        maxRotation: 0,
        align: "center",
        padding: 5,
        font: {
          size: 12,
          family: "Roboto",
        },
        callback: function (value) {
          const label = this.getLabelForValue(value);
          const maxLength = 10;

          if (label.length <= maxLength) {
            return label;
          }

          const words = label.split(" ");
          const lines = [];
          let currentLine = "";

          words.forEach((word) => {
            const testLine = currentLine ? `${currentLine} ${word}` : word;

            if (testLine.length > maxLength && currentLine) {
              lines.push(currentLine);
              currentLine = word;
            } else {
              currentLine = testLine;
            }
          });

          if (currentLine) {
            lines.push(currentLine);
          }

          return lines;
        },
      },
    },

    y: {
      beginAtZero: true,
      grid: {
        display: true,
        color: "#f0f1f5",
        lineWidth: 1,
      },
      border: {
        display: false,
      },
      ticks: {
        display: false,
      },
    },
  },
};

const mobileChartOptions = {
  indexAxis: "y",
  responsive: true,
  maintainAspectRatio: false,

  animations: {
    x: {
      from: (context) => context.chart.scales.x.getPixelForValue(0),
      duration: 700,
      easing: "easeOutQuart",
    },
    y: {
      duration: 0,
    },
  },

  plugins: {
    legend: {
      display: false,
    },

    tooltip: {
      enabled: false,
    },

    datalabels: {
      display: true,
      anchor: "end",
      align: "right",
      offset: 6,
      color: "#52555f",
      font: {
        size: 10,
        family: "Roboto",
        weight: "400",
      },
      formatter: (value) => `${value.toLocaleString("uk-UA")} грн`,
    },
  },

  layout: {
    padding: {
      top: 4,
      right: 68,
      bottom: 4,
      left: 0,
    },
  },

  scales: {
    x: {
      beginAtZero: true,
      grid: {
        display: false,
      },
      border: {
        display: false,
      },
      ticks: {
        display: false,
      },
    },

    y: {
      grid: {
        display: false,
      },
      border: {
        display: false,
      },
      ticks: {
        mirror: true,
        labelOffset: -18,
        color: "#52555f",
        font: {
          size: 10,
          family: "Roboto",
          weight: "400",
        },
      },
    },
  },
};

function ReportsPage() {
  const transactions = useSelector(selectTransactions);
  const user = useSelector(selectUser);
  const currentBalance = useSelector(selectCurrentBalance);

  const rates = useSelector((state) => state.currency.rates);

  const displayCurrency = useSelector(
    (state) => state.currency.displayCurrency,
  );

  const convertAmount = (transaction) =>
    convertCurrency(
      transaction.amount,
      transaction.currency || "UAH",
      displayCurrency,
      rates,
    ) ?? 0;

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 767 : false,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const handleChange = (event) => setIsMobile(event.matches);

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const [selectedPeriod, setSelectedPeriod] = useState(() => {
    const today = new Date();

    return {
      month: today.getMonth(),
      year: today.getFullYear(),
    };
  });

  const [activeTab, setActiveTab] = useState("expense");

  const [selectedCategory, setSelectedCategory] = useState("food");

  const userTransactions = useMemo(
    () =>
      transactions.filter(
        (transaction) => transaction.userEmail === user?.email,
      ),
    [transactions, user],
  );

  const changeMonth = (direction) => {
    setSelectedPeriod((previous) => {
      const date = new Date(previous.year, previous.month + direction, 1);

      return {
        month: date.getMonth(),
        year: date.getFullYear(),
      };
    });
  };

  const monthlyTransactions = useMemo(
    () =>
      userTransactions.filter((transaction) => {
        const date = new Date(`${transaction.date}T00:00:00`);

        return (
          date.getMonth() === selectedPeriod.month &&
          date.getFullYear() === selectedPeriod.year
        );
      }),
    [userTransactions, selectedPeriod],
  );

  const totalExpenses = monthlyTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + convertAmount(transaction), 0);

  const totalIncomes = monthlyTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + convertAmount(transaction), 0);

  const selectedTransactions = monthlyTransactions
    .filter(
      (transaction) =>
        transaction.type === activeTab &&
        transaction.categoryValue === selectedCategory,
    )
    .sort((a, b) => convertAmount(b) - convertAmount(a));

  const chartData = {
    labels: selectedTransactions.map((transaction) => transaction.description),

    datasets: [
      {
        data: selectedTransactions.map((transaction) =>
          convertAmount(transaction),
        ),

        backgroundColor: selectedTransactions.map((_, index) =>
          index % 2 === 0 ? "#ff751d" : "#ffdac0",
        ),

        borderRadius: isMobile
          ? {
              topLeft: 0,
              topRight: 10,
              bottomLeft: 0,
              bottomRight: 10,
            }
          : {
              topLeft: 10,
              topRight: 10,
              bottomLeft: 0,
              bottomRight: 0,
            },

        borderSkipped: false,
        maxBarThickness: isMobile ? 16 : 38,
      },
    ],
  };

  const mobileChartHeight = Math.max(
    240,
    selectedTransactions.length * 46 + 24,
  );

  const periodMonth = monthNames[selectedPeriod.month];
  const periodYear = selectedPeriod.year;

  const handleTabChange = (tab) => {
    setActiveTab(tab);

    setSelectedCategory(tab === "expense" ? "food" : "salary");
  };

  const reportChartOptions = useMemo(() => {
    const createOptions = (options) => ({
      ...options,
      plugins: {
        ...options.plugins,
        datalabels: {
          ...options.plugins.datalabels,
          formatter: (value) =>
            `${value.toLocaleString("uk-UA")} ${displayCurrency}`,
        },
      },
    });

    return {
      desktop: createOptions(chartOptions),
      mobile: createOptions(mobileChartOptions),
    };
  }, [displayCurrency]);

  return (
    <>
      <Header />

      <ReportsBackground>
        <ReportsBackgroundIcons />

        <ReportsContent>
          <ReportsToolbar>
            <BackLink to="/home">
              <span>
                <IoIosArrowRoundBack />
              </span>
              <span>Повернутися на головну</span>
            </BackLink>

            <BalanceGroup>
              <BalanceLabel>Баланс:</BalanceLabel>

              <BalanceValue>
                {formatAmount(currentBalance)} {displayCurrency}
              </BalanceValue>
            </BalanceGroup>

            <PeriodSection>
              <PeriodLabel>Поточний період</PeriodLabel>

              <PeriodValue>
                <PeriodArrow
                  type="button"
                  onClick={() => changeMonth(-1)}
                  aria-label="Попередній місяць"
                >
                  <IoIosArrowBack size={16} />
                </PeriodArrow>

                <span>
                  {periodMonth}
                  <br />
                  {periodYear}
                </span>

                <PeriodArrow
                  type="button"
                  onClick={() => changeMonth(1)}
                  aria-label="Наступний місяць"
                >
                  <IoIosArrowForward size={16} />
                </PeriodArrow>
              </PeriodValue>
            </PeriodSection>
          </ReportsToolbar>

          <TotalsCard>
            <TotalItem>
              <TotalLabel>Витрати:</TotalLabel>

              <TotalAmount $type="expense">
                - {formatAmount(totalExpenses)} {displayCurrency}
              </TotalAmount>
            </TotalItem>

            <TotalItem>
              <TotalLabel>Доходи:</TotalLabel>

              <TotalAmount $type="income">
                + {formatAmount(totalIncomes)} {displayCurrency}
              </TotalAmount>
            </TotalItem>
          </TotalsCard>

          <ReportCategories
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            transactions={monthlyTransactions}
            rates={rates}
            displayCurrency={displayCurrency}
          />

          <ChartCard $mobileHeight={mobileChartHeight}>
            {selectedTransactions.length > 0 ? (
              <ChartWrapper>
                <Bar
                  key={isMobile ? "mobile" : "desktop"}
                  data={chartData}
                  options={
                    isMobile
                      ? reportChartOptions.mobile
                      : reportChartOptions.desktop
                  }
                />
              </ChartWrapper>
            ) : (
              <p
                style={{
                  textAlign: "center",
                  color: "#52555f",
                  paddingTop: isMobile ? "90px" : "150px",
                }}
              >
                За цей місяць операцій у вибраній категорії немає
              </p>
            )}
          </ChartCard>
        </ReportsContent>
      </ReportsBackground>
    </>
  );
}

export default ReportsPage;
