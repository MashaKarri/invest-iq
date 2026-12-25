import styled from "styled-components";

export const LanguageSelect = styled.select`
  width: 125px;
  height: 34px;
  padding: 0 10px;
  margin-right: 16px;
  border: 1px solid #f0f0f0;
  border-radius: 10px;
  background-color: #ffffff;
  color: #52555f;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  outline: none;

  &:focus {
    border-color: #ff751d;
  }

  option {
    background-color: #ffffff;
    color: #52555f;
  }
`;
