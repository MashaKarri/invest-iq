import { useRef, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import {
  addTransaction,
  removeTransaction,
} from "../../redux/slices/transactionsSlice";

import {
  selectTransactions,
  selectCurrentBalance,
} from "../../redux/selectors/transactionsSelectors";

import { selectUser } from "../../redux/selectors/authSelectors";
import { setInitialBalance } from "../../redux/slices/balanceSlice";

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
  SummaryRow,
  SummaryMonth,
  SummaryAmount,
  BalanceTooltip,
  TooltipTitle,
  TooltipText,
} from "./HomePage.styled.js";

function HomePage() {
  const dispatch = useDispatch();

  const transactions = useSelector(selectTransactions);
  const user = useSelector(selectUser);

  const currentBalance = useSelector(selectCurrentBalance);

  const initialBalance = useSelector((state) => state.balance.initialBalance);

  const [balanceInput, setBalanceInput] = useState("");

  const [showBalanceTooltip, setShowBalanceTooltip] = useState(false);

  const [activeTab, setActiveTab] = useState("expense");

  const [selectedDate, setSelectedDate] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [amount, setAmount] = useState("");

  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  const categoryRef = useRef(null);
  const dateRef = useRef(null);

  const expenseCategories = [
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

  const incomeCategories = [
    { value: "salary", label: "ЗП" },
    { value: "additional", label: "Дод. прибуток" },
  ];

  const categories =
    activeTab === "expense" ? expenseCategories : incomeCategories;

  const financeIcons = [
    { src: hand, left: "2%", bottom: "8%", rotate: "-20deg" },
    { src: calculator, left: "13%", bottom: "3%", rotate: "15deg" },
    { src: chart, left: "24%", bottom: "7%", rotate: "-15deg" },
    { src: hand, left: "43%", bottom: "5%", rotate: "20deg" },
    { src: calculator, left: "64%", bottom: "3%", rotate: "-10deg" },
    { src: chart, left: "82%", bottom: "8%", rotate: "15deg" },
    { src: hand, left: "94%", bottom: "4%", rotate: "-15deg" },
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

  const handleConfirmBalance = () => {
    const numericBalance = Number(balanceInput.replace(",", "."));

    if (
      !balanceInput.trim() ||
      !Number.isFinite(numericBalance) ||
      numericBalance < 0
    ) {
      toast.error("Введіть правильний початковий баланс");
      return;
    }

    dispatch(setInitialBalance(numericBalance));

    setBalanceInput("");

    toast.success("Початковий баланс успішно збережено");
  };

  const openDatePicker = () => {
    if (dateRef.current) {
      dateRef.current.showPicker();
    }
  };

  const formatDate = (date) => {
    if (!date) return "Оберіть дату";

    return new Date(`${date}T00:00:00`).toLocaleDateString("uk-UA");
  };

  const formatAmount = (amount, type) => {
    const sign = type === "expense" ? "-" : "+";

    return `${sign}${Number(amount).toFixed(2)} грн.`;
  };

  const handleAddTransaction = () => {
    if (!selectedDate) {
      toast.error("Оберіть дату");
      return;
    }

    if (!description.trim()) {
      toast.error("Введіть опис товару");
      return;
    }

    if (!selectedCategory) {
      toast.error("Оберіть категорію");
      return;
    }

    const numericAmount = Number(amount.replace(",", "."));

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      toast.error("Введіть правильну суму");
      return;
    }

    if (activeTab === "expense") {
      const availableBalance = Number(currentBalance.toFixed(2));

      if (initialBalance === null || availableBalance <= 0) {
        toast.error("Недостатньо коштів на рахунку");
        return;
      }

      if (numericAmount > availableBalance) {
        toast.error("Сума витрати перевищує доступний баланс");
        return;
      }
    }

    const categoryLabel = categories.find(
      (category) => category.value === selectedCategory,
    )?.label;

    const newTransaction = {
      id: Date.now(),
      date: selectedDate,
      description: description.trim(),
      category: categoryLabel,
      categoryValue: selectedCategory,
      amount: numericAmount,
      type: activeTab,
      userEmail: user.email,
    };

    dispatch(addTransaction(newTransaction));

    setSelectedDate("");
    setDescription("");
    setSelectedCategory("");
    setAmount("");

    toast.success(
      activeTab === "expense"
        ? "Витрату успішно додано"
        : "Дохід успішно додано",
    );
  };

  const handleDeleteTransaction = (id) => {
    dispatch(removeTransaction(id));

    toast.success("Транзакцію успішно видалено");
  };

  const handleClearForm = () => {
    setSelectedDate("");
    setDescription("");
    setSelectedCategory("");
    setAmount("");
    setIsCategoryOpen(false);
  };

  const visibleTransactions = transactions
    .filter(
      (transaction) =>
        transaction.type === activeTab && transaction.userEmail === user?.email,
    )
    .sort((a, b) => b.date.localeCompare(a.date));

  const monthlySummary = (() => {
    const today = new Date();

    const userTransactions = transactions.filter(
      (transaction) =>
        transaction.userEmail === user?.email && transaction.type === activeTab,
    );

    const monthlyTotals = userTransactions.reduce((result, transaction) => {
      const month = transaction.date.slice(0, 7);

      result[month] = (result[month] || 0) + transaction.amount;

      return result;
    }, {});

    return Array.from({ length: 6 }, (_, index) => {
      const date = new Date(
        today.getFullYear(),
        today.getMonth() - (5 - index),
        1,
      );

      const monthKey = `${date.getFullYear()}-${String(
        date.getMonth() + 1,
      ).padStart(2, "0")}`;

      const monthName = date
        .toLocaleDateString("uk-UA", { month: "long" })
        .toUpperCase();

      return {
        month: monthName,
        amount: monthlyTotals[monthKey] || 0,
      };
    }).reverse();
  })();

  const visibleRowsCount = 12;
  const emptyRowsCount = Math.max(
    0,
    visibleRowsCount - visibleTransactions.length,
  );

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
                    Привіт! Для початку роботи внесіть свій поточний баланс
                    рахунку!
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
                <DescriptionInput
                  type="text"
                  placeholder={
                    activeTab === "expense" ? "Опис товару" : "Опис прибутку"
                  }
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                />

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
                        : activeTab === "expense"
                          ? "Категорія товару"
                          : "Категорія прибутку"}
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
                  <AmountInput
                    type="text"
                    inputMode="decimal"
                    placeholder="0,00"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                  />

                  <FaCalculator />
                </AmountField>
              </FieldsGroup>

              <FormButton type="button" onClick={handleAddTransaction}>
                ВВЕСТИ
              </FormButton>

              <ClearButton type="button" onClick={handleClearForm}>
                ОЧИСТИТИ
              </ClearButton>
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
                  {visibleTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <span>{formatDate(transaction.date)}</span>

                      <span>{transaction.description}</span>

                      <span className="category">{transaction.category}</span>

                      <span
                        className={`amount ${
                          transaction.type === "income" ? "income" : "expense"
                        }`}
                      >
                        {formatAmount(transaction.amount, transaction.type)}
                      </span>

                      <button
                        type="button"
                        className="delete-button"
                        aria-label={`Видалити ${transaction.description}`}
                        onClick={() => handleDeleteTransaction(transaction.id)}
                      >
                        <IoTrashOutline />
                      </button>
                    </TableRow>
                  ))}

                  {Array.from({ length: emptyRowsCount }).map((_, index) => (
                    <TableRow key={`empty-${index}`}>
                      <span></span>
                      <span></span>
                      <span className="category"></span>
                      <span className="amount"></span>
                      <span></span>
                    </TableRow>
                  ))}
                </TransactionsBody>
              </TransactionsTable>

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
                        })}
                      </SummaryAmount>
                    </SummaryRow>
                  ))}
                </SummaryContent>
              </SummaryCard>
            </ContentGrid>
          </MainCard>
        </HomeContent>
      </HomeBackground>
    </HomeWrapper>
  );
}

export default HomePage;
