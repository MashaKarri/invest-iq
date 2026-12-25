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
  selectInitialBalance,
} from "../../redux/selectors/transactionsSelectors";

import { selectUser } from "../../redux/selectors/authSelectors";
import { setInitialBalance } from "../../redux/slices/balanceSlice";

import { convertCurrency, formatCurrency } from "../../helpers/currencyHelpers";

import Header from "../../components/Header/Header";
import BalanceSection from "../../components/BalanceSection/BalanceSection";
import FinanceBackground from "../../components/FinanceBackground/FinanceBackground";
import TransactionForm from "../../components/TransactionForm/TransactionForm";
import TransactionsTable from "../../components/TransactionsTable/TransactionsTable";
import MonthlySummary from "../../components/MonthlySummary/MonthlySummary";

import {
  HomeWrapper,
  HomeBackground,
  HomeContent,
  MainCard,
  ContentGrid,
} from "./HomePage.styled.js";

function HomePage() {
  const dispatch = useDispatch();

  const transactions = useSelector(selectTransactions);
  const user = useSelector(selectUser);

  const currentBalance = useSelector(selectCurrentBalance);

  const initialBalance = useSelector(selectInitialBalance);

  const rates = useSelector((state) => state.currency.rates);
  const isRatesLoading = useSelector((state) => state.currency.isLoading);
  const displayCurrency = useSelector(
    (state) => state.currency.displayCurrency,
  );

  const [balanceInput, setBalanceInput] = useState("");

  const [showBalanceTooltip, setShowBalanceTooltip] = useState(false);

  const [activeTab, setActiveTab] = useState("expense");

  const [selectedDate, setSelectedDate] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [amount, setAmount] = useState("");

  const [selectedCurrency, setSelectedCurrency] = useState("UAH");

  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const isSubmittingRef = useRef(false);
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

    dispatch(
      setInitialBalance({
        email: user.email,
        balance: numericBalance,
        currency: displayCurrency,
      }),
    );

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

  const formatAmount = (amount, type, currency = "UAH") => {
    const sign = type === "expense" ? "-" : "+";

    return `${sign}${formatCurrency(amount, currency)}`;
  };

  const handleAddTransaction = async () => {
    if (isSubmittingRef.current) return;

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

    if (isRatesLoading) {
      toast.error("Дочекайтеся завантаження курсів валют");
      return;
    }

    const convertedAmount = convertCurrency(
      numericAmount,
      selectedCurrency,
      displayCurrency,
      rates,
    );

    if (convertedAmount === null) {
      toast.error("Не вдалося отримати курс цієї валюти");
      return;
    }

    if (activeTab === "expense") {
      const availableBalance = Number(currentBalance.toFixed(2));

      if (availableBalance <= 0) {
        toast.error("Недостатньо коштів на рахунку");
        return;
      }

      if (convertedAmount > availableBalance) {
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
      currency: selectedCurrency,
      type: activeTab,
      userEmail: user.email,
    };

    isSubmittingRef.current = true;
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => requestAnimationFrame(resolve));

      dispatch(addTransaction(newTransaction));

      setSelectedDate("");
      setDescription("");
      setSelectedCategory("");
      setAmount("");
      setSelectedCurrency("UAH");

      toast.success(
        activeTab === "expense"
          ? "Витрату успішно додано"
          : "Дохід успішно додано",
      );
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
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
    setSelectedCurrency("UAH");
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

      const convertedAmount = convertCurrency(
        transaction.amount,
        transaction.currency || "UAH",
        displayCurrency,
        rates,
      );

      result[month] = (result[month] || 0) + (convertedAmount ?? 0);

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
        <FinanceBackground />

        <HomeContent>
          <BalanceSection
            initialBalance={initialBalance}
            currentBalance={currentBalance}
            displayCurrency={displayCurrency}
            balanceInput={balanceInput}
            setBalanceInput={setBalanceInput}
            showBalanceTooltip={showBalanceTooltip}
            setShowBalanceTooltip={setShowBalanceTooltip}
            handleConfirmBalance={handleConfirmBalance}
          />

          <MainCard>
            <TransactionForm
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              description={description}
              setDescription={setDescription}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              amount={amount}
              setAmount={setAmount}
              selectedCurrency={selectedCurrency}
              setSelectedCurrency={setSelectedCurrency}
              rates={rates}
              isCategoryOpen={isCategoryOpen}
              setIsCategoryOpen={setIsCategoryOpen}
              categories={categories}
              categoryRef={categoryRef}
              dateRef={dateRef}
              openDatePicker={openDatePicker}
              formatDate={formatDate}
              handleAddTransaction={handleAddTransaction}
              handleClearForm={handleClearForm}
              isSubmitting={isSubmitting}
            />

            <ContentGrid>
              <TransactionsTable
                visibleTransactions={visibleTransactions}
                emptyRowsCount={emptyRowsCount}
                formatDate={formatDate}
                formatAmount={formatAmount}
                handleDeleteTransaction={handleDeleteTransaction}
              />

              <MonthlySummary
                monthlySummary={monthlySummary}
                displayCurrency={displayCurrency}
              />
            </ContentGrid>
          </MainCard>
        </HomeContent>
      </HomeBackground>
    </HomeWrapper>
  );
}

export default HomePage;
