import styled from "styled-components";

export const CategoriesCard = styled.section`
  width: 100%;
  padding: 20px 35px 35px;
  box-sizing: border-box;
  background: #ffffff;
  border-radius: 30px;
  box-shadow: 0 10px 60px 0 rgba(170, 178, 197, 0.2);

  @media (min-width: 768px) and (max-width: 1199px) {
    padding: 20px 21px 30px;
  }

  @media (max-width: 767px) {
    padding: 8px 0 12px;
    background: transparent;
    border-radius: 0;
    box-shadow: none;
  }
`;

export const CategoriesTabs = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 30px;
  margin-bottom: 25px;

  @media (min-width: 768px) and (max-width: 1199px) {
    margin-bottom: 20px;
  }

  @media (max-width: 767px) {
    gap: 15px;
    margin-bottom: 20px;
  }
`;

export const CategoryArrow = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  background: transparent;
  color: #ff751d;
  cursor: pointer;
`;

export const CategoryTab = styled.span`
  min-width: 65px;
  text-align: center;
  color: #000000;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.02em;
`;

export const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 94px);
  justify-content: center;
  column-gap: 25px;
  row-gap: 40px;

  ${({ $income }) =>
    $income &&
    `
      grid-template-columns: repeat(2, 94px);
      column-gap: 20px;
      row-gap: 0;
    `}

  @media (max-width: 767px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 15px;
    row-gap: 41px;

    ${({ $income }) =>
      $income &&
      `
        grid-template-columns: repeat(2, minmax(0, 1fr));
        column-gap: 10px;
        row-gap: 0;
      `}
  }
`;

export const CategoryItem = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 0;
  gap: 11px;
  padding: 0;
  border: none;
  background: transparent;
  font-family: inherit;
  cursor: pointer;

  ${({ $lastRow }) =>
    $lastRow &&
    `
      transform: translateX(52px);
    `}

  @media (max-width: 767px) {
    gap: 11px;
    transform: none;

    ${({ $mobileLastRow }) =>
      $mobileLastRow &&
      `
        &:nth-child(10) {
          grid-column: 1 / 2;
          transform: translateX(52%);
        }

        &:nth-child(11) {
          grid-column: 2 / 3;
          transform: translateX(52%);
        }
      `}
  }
`;

export const CategoryAmount = styled.span`
  font-weight: 400;
  font-size: 12px;
  letter-spacing: 0.04em;
  color: #52555f;
  white-space: nowrap;
`;

export const CategoryIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 59px;
  height: 46px;
  border-radius: 20px;
  background-color: #f5f6fb;
  transition: background-color 0.2s ease;

  img {
    width: 64px;
    height: 56px;
    object-fit: contain;
    filter: brightness(0) saturate(100%) invert(13%) sepia(19%) saturate(1515%)
      hue-rotate(193deg) brightness(94%) contrast(95%);
    transition: filter 0.2s ease;
  }

  ${({ $active }) =>
    $active &&
    `
      background-color: #FFDAC0;

      img {
        filter: brightness(0) saturate(100%)
          invert(54%) sepia(89%) saturate(1574%)
          hue-rotate(347deg) brightness(101%) contrast(101%);
      }
    `}
`;

export const CategoryName = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 30px;
  padding: 0 2px;
  box-sizing: border-box;
  white-space: normal;
  font-weight: 400;
  font-size: 11px;
  line-height: 1.2;
  letter-spacing: 0.02em;
  color: #52555f;
  text-align: center;

  @media (max-width: 767px) {
    max-width: 96px;
    min-height: 30px;
  }
`;
