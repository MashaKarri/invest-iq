import { LuCalendarDays, LuChevronUp, LuChevronDown } from "react-icons/lu";
import { FaCalculator } from "react-icons/fa";

import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";

import {
  Tabs,
  Tab,
  TransactionForm as TransactionFormStyled,
  DateInput,
  FieldsGroup,
  DescriptionInput,
  CategoryDropdown,
  CategoryDropdownButton,
  CategoryDropdownMenu,
  CategoryDropdownOption,
  AmountField,
  AmountInput,
  AmountCurrencyGroup,
  FormButton,
  ClearButton,
} from "./TransactionForm.styled.js";

function TransactionForm({
  activeTab,
  setActiveTab,
  selectedDate,
  setSelectedDate,
  description,
  setDescription,
  selectedCategory,
  setSelectedCategory,
  amount,
  setAmount,
  selectedCurrency,
  setSelectedCurrency,
  rates,
  isCategoryOpen,
  setIsCategoryOpen,
  categories,
  categoryRef,
  dateRef,
  openDatePicker,
  formatDate,
  handleAddTransaction,
  handleClearForm,
  isSubmitting,
}) {
  const currencies = Object.keys(rates || {}).sort();

  return (
    <>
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

      <TransactionFormStyled>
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

          <AmountCurrencyGroup>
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

            <select
              value={selectedCurrency}
              onChange={(event) => setSelectedCurrency(event.target.value)}
              aria-label="Валюта транзакції"
            >
              {currencies.map((currency) => (
                <option key={currency} value={currency}>
                  {currency}
                </option>
              ))}
            </select>
          </AmountCurrencyGroup>
        </FieldsGroup>

        <FormButton
          type="button"
          onClick={handleAddTransaction}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <LoadingSpinner size={16} />
              ЗБЕРЕЖЕННЯ...
            </>
          ) : (
            "ВВЕСТИ"
          )}
        </FormButton>

        <ClearButton type="button" onClick={handleClearForm}>
          ОЧИСТИТИ
        </ClearButton>
      </TransactionFormStyled>
    </>
  );
}

export default TransactionForm;
