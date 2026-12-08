import { useRef, useState, useEffect } from "react";

import { LuCalendarDays, LuChevronUp, LuChevronDown } from "react-icons/lu";
import { MdBarChart } from "react-icons/md";
import { FaCalculator } from "react-icons/fa";
import { IoTrashOutline } from "react-icons/io5";

import Header from "../../components/Header/Header";

import hand from "../../assets/finance-icons/hand.svg";
import calculator from "../../assets/finance-icons/calculator.svg";
import chart from "../../assets/finance-icons/chart.svg";

import {
  HomeWrapper,
  HomeBackground,
  HomeContent,
  BalanceSection,
  BalanceLabel,
  BalanceValue,
  ConfirmButton,
  AccountsLink,
  FinanceIcon,
  MainCard,
  Tabs,
  Tab,
  TransactionForm,
  DateInput,
  FieldsGroup,
  DescriptionInput,
  CategoryDropdown,
  CategoryDropdownButton,
  CategoryDropdownMenu,
  CategoryDropdownOption,
  AmountField,
  AmountInput,
  FormButton,
  ClearButton,
  ContentGrid,
  TransactionsTable,
  TableHeader,
  TransactionsBody,
  TableRow,
  SummaryCard,
  SummaryTitle,
  SummaryContent,
  BalanceTooltip,
  TooltipTitle,
  TooltipText,
} from "./HomePage.styled.js";

function HomePage() {
  const [showBalanceTooltip, setShowBalanceTooltip] = useState(false);
  const [activeTab, setActiveTab] = useState("expense");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  const categoryRef = useRef(null);

  const categories = [
    { value: "transport", label: "Транспорт" },
    { value: "food", label: "Продукти" },
    { value: "health", label: "Здоров’я" },
    { value: "alcohol", label: "Алкоголь" },
    { value: "entertainment", label: "Розваги" },
    { value: "home", label: "Все для дому" },
    { value: "technology", label: "Техніка" },
    { value: "utilities", label: "Комуналка, зв’язок" },
    { value: "sport", label: "Спорт, хобі" },
    { value: "education", label: "Навчання" },
    { value: "other", label: "Інше" },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (categoryRef.current && !categoryRef.current.contains(event.target)) {
        setIsCategoryOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const dateRef = useRef(null);

  const financeIcons = [
    { src: hand, left: "2%", bottom: "8%", rotate: "-20deg" },
    { src: calculator, left: "13%", bottom: "3%", rotate: "15deg" },
    { src: chart, left: "24%", bottom: "7%", rotate: "-15deg" },
    { src: hand, left: "43%", bottom: "5%", rotate: "20deg" },
    { src: calculator, left: "64%", bottom: "3%", rotate: "-10deg" },
    { src: chart, left: "82%", bottom: "8%", rotate: "15deg" },
    { src: hand, left: "94%", bottom: "4%", rotate: "-15deg" },
  ];

  const openDatePicker = () => {
    if (dateRef.current) {
      dateRef.current.showPicker();
    }
  };

  const formatDate = (date) => {
    if (!date) return "Оберіть дату";

    return new Date(`${date}T00:00:00`).toLocaleDateString("uk-UA");
  };

  const [transactions, setTransactions] = useState(() =>
    Array.from({ length: 20 }, (_, index) => ({
      id: index + 1,
      date: `0${(index % 9) + 1}.12.2026`,
      description: ["Продукти", "Кава", "Таксі", "Покупки", "Обід", "Книги"][
        index % 6
      ],
      category: [
        "Продукти",
        "Кафе",
        "Транспорт",
        "Покупки",
        "Продукти",
        "Інше",
      ][index % 6],
      amount: (index + 1) * 125,
    })),
  );

  const formatAmount = (amount) => {
    return `-${Number(amount).toFixed(2)} грн.`;
  };

  return (
    <HomeWrapper>
      <Header />

      <HomeBackground>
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

        <HomeContent>
          <BalanceSection>
            <BalanceLabel>Баланс:</BalanceLabel>

            <BalanceValue
              onMouseEnter={() => setShowBalanceTooltip(true)}
              onMouseLeave={() => setShowBalanceTooltip(false)}
            >
              00.00 UAH
              {showBalanceTooltip && (
                <BalanceTooltip>
                  <TooltipTitle>
                    Привіт! Для початку роботи внесіть свій поточний баланс
                    рахунку!
                  </TooltipTitle>

                  <TooltipText>
                    Ви не можете витрачати гроші, поки їх у Вас немає :)
                  </TooltipText>
                </BalanceTooltip>
              )}
            </BalanceValue>

            <ConfirmButton type="button">ПІДТВЕРДИТИ</ConfirmButton>

            <AccountsLink type="button">
              Перейти до рахунків
              <MdBarChart />
            </AccountsLink>
          </BalanceSection>

          <MainCard>
            <Tabs>
              <Tab
                type="button"
                $active={activeTab === "expense"}
                onClick={() => setActiveTab("expense")}
              >
                ВИТРАТИ
              </Tab>

              <Tab
                type="button"
                $active={activeTab === "income"}
                onClick={() => setActiveTab("income")}
              >
                ДОХІД
              </Tab>
            </Tabs>

            <TransactionForm>
              <DateInput>
                <button
                  type="button"
                  className="calendar-button"
                  onClick={openDatePicker}
                  aria-label="Відкрити календар"
                >
                  <LuCalendarDays />
                </button>

                <span className="date-text">{formatDate(selectedDate)}</span>

                <input
                  ref={dateRef}
                  type="date"
                  value={selectedDate}
                  onChange={(event) => setSelectedDate(event.target.value)}
                  aria-label="Оберіть дату"
                />
              </DateInput>

              <FieldsGroup>
                <DescriptionInput type="text" placeholder="Опис товару" />

                <CategoryDropdown ref={categoryRef}>
                  <CategoryDropdownButton
                    type="button"
                    $open={isCategoryOpen}
                    onClick={() => setIsCategoryOpen((prev) => !prev)}
                  >
                    <span className={!selectedCategory ? "placeholder" : ""}>
                      {selectedCategory
                        ? categories.find(
                            (category) => category.value === selectedCategory,
                          )?.label
                        : "Категорія товару"}
                    </span>

                    {isCategoryOpen ? <LuChevronUp /> : <LuChevronDown />}
                  </CategoryDropdownButton>

                  {isCategoryOpen && (
                    <CategoryDropdownMenu>
                      {categories.map((category) => (
                        <CategoryDropdownOption
                          key={category.value}
                          type="button"
                          $selected={selectedCategory === category.value}
                          onClick={() => {
                            setSelectedCategory(category.value);
                            setIsCategoryOpen(false);
                          }}
                        >
                          {category.label}
                        </CategoryDropdownOption>
                      ))}
                    </CategoryDropdownMenu>
                  )}
                </CategoryDropdown>

                <AmountField>
                  <AmountInput placeholder="0,00" />
                  <FaCalculator />
                </AmountField>
              </FieldsGroup>

              <FormButton type="button">ВВЕСТИ</FormButton>

              <ClearButton type="button">ОЧИСТИТИ</ClearButton>
            </TransactionForm>

            <ContentGrid>
              <TransactionsTable>
                <TableHeader>
                  <span>ДАТА</span>
                  <span>ОПИС</span>
                  <span>КАТЕГОРІЯ</span>
                  <span>СУМА</span>
                  <span></span>
                </TableHeader>

                <TransactionsBody>
                  {transactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <span>{transaction.date}</span>

                      <span>{transaction.description}</span>

                      <span className="category">{transaction.category}</span>

                      <span className="amount">
                        {formatAmount(transaction.amount)}
                      </span>

                      <button
                        type="button"
                        className="delete-button"
                        aria-label={`Видалити ${transaction.description}`}
                      >
                        <IoTrashOutline />
                      </button>
                    </TableRow>
                  ))}
                </TransactionsBody>
              </TransactionsTable>

              <SummaryCard>
                <SummaryTitle>ЗВЕДЕННЯ</SummaryTitle>
                <SummaryContent />
              </SummaryCard>
            </ContentGrid>
          </MainCard>
        </HomeContent>
      </HomeBackground>
    </HomeWrapper>
  );
}

export default HomePage;
