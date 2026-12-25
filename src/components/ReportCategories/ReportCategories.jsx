import { convertCurrency } from "../../helpers/currencyHelpers";

import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

import products from "../../assets/categories-icons/expense-icons/products.svg";
import alcohol from "../../assets/categories-icons/expense-icons/alcohol.svg";
import entertainment from "../../assets/categories-icons/expense-icons/entertainment.svg";
import health from "../../assets/categories-icons/expense-icons/health.svg";
import transport from "../../assets/categories-icons/expense-icons/transport.svg";
import homeware from "../../assets/categories-icons/expense-icons/homeware.svg";
import technology from "../../assets/categories-icons/expense-icons/technology.svg";
import utilities from "../../assets/categories-icons/expense-icons/utilities.svg";
import hobby from "../../assets/categories-icons/expense-icons/hobby.svg";
import studying from "../../assets/categories-icons/expense-icons/studying.svg";
import other from "../../assets/categories-icons/expense-icons/other.svg";

import salary from "../../assets/categories-icons/income-icons/salary.svg";
import extra from "../../assets/categories-icons/income-icons/extra-income.svg";

import {
  CategoriesCard,
  CategoriesTabs,
  CategoryArrow,
  CategoryTab,
  CategoriesGrid,
  CategoryItem,
  CategoryIcon,
  CategoryAmount,
  CategoryName,
} from "./ReportCategories.styled.js";

const expenseCategories = [
  { value: "food", name: "ПРОДУКТИ", icon: products },
  { value: "alcohol", name: "АЛКОГОЛЬ", icon: alcohol },
  { value: "entertainment", name: "РОЗВАГИ", icon: entertainment },
  { value: "health", name: "ЗДОРОВ'Я", icon: health },
  { value: "transport", name: "ТРАНСПОРТ", icon: transport },
  { value: "home", name: "ВСЕ ДЛЯ ДОМУ", icon: homeware },
  { value: "technology", name: "ТЕХНІКА", icon: technology },
  { value: "utilities", name: "КОМУНАЛКА, ЗВ'ЯЗОК", icon: utilities },
  { value: "sport", name: "СПОРТ, ХОБІ", icon: hobby },
  { value: "education", name: "НАВЧАННЯ", icon: studying },
  { value: "other", name: "ІНШЕ", icon: other },
];

const incomeCategories = [
  { value: "salary", name: "ЗП", icon: salary },
  { value: "additional", name: "ДОД. ДОХІД", icon: extra },
];

const formatAmount = (amount) =>
  amount.toLocaleString("uk-UA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

function ReportCategories({
  activeTab,
  setActiveTab,
  selectedCategory,
  setSelectedCategory,
  transactions,
  rates,
  displayCurrency,
}) {
  const isIncome = activeTab === "income";

  const categories = isIncome ? incomeCategories : expenseCategories;

  const handleTabChange = () => {
    setActiveTab(isIncome ? "expense" : "income");
  };

  const getCategoryAmount = (categoryValue) => {
    return transactions
      .filter(
        (transaction) =>
          transaction.type === activeTab &&
          transaction.categoryValue === categoryValue,
      )
      .reduce((total, transaction) => {
        const convertedAmount = convertCurrency(
          transaction.amount,
          transaction.currency || "UAH",
          displayCurrency,
          rates,
        );

        return total + (convertedAmount ?? 0);
      }, 0);
  };

  return (
    <CategoriesCard>
      <CategoriesTabs>
        <CategoryArrow
          type="button"
          onClick={handleTabChange}
          aria-label="Витрати"
        >
          <IoIosArrowBack size={16} />
        </CategoryArrow>

        <CategoryTab>{isIncome ? "ДОХОДИ" : "ВИТРАТИ"}</CategoryTab>

        <CategoryArrow
          type="button"
          onClick={handleTabChange}
          aria-label="Доходи"
        >
          <IoIosArrowForward size={16} />
        </CategoryArrow>
      </CategoriesTabs>

      <CategoriesGrid $income={isIncome}>
        {categories.map((category, index) => {
          const amount = getCategoryAmount(category.value);

          return (
            <CategoryItem
              key={category.value}
              type="button"
              $lastRow={!isIncome && index >= 6}
              $mobileLastRow={!isIncome && index >= 9}
              $active={selectedCategory === category.value}
              onClick={() => setSelectedCategory(category.value)}
              aria-pressed={selectedCategory === category.value}
            >
              <CategoryAmount>{formatAmount(amount)}</CategoryAmount>

              <CategoryIcon $active={selectedCategory === category.value}>
                <img src={category.icon} alt="" />
              </CategoryIcon>

              <CategoryName $wrap={category.value === "utilities"}>
                {category.name}
              </CategoryName>
            </CategoryItem>
          );
        })}
      </CategoriesGrid>
    </CategoriesCard>
  );
}

export default ReportCategories;
