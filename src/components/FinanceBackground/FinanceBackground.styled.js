import styled from "styled-components";

export const FinanceIcon = styled.img`
  position: absolute;
  width: 84px;
  height: auto;
  object-fit: contain;
  opacity: 1;
  z-index: 1;
  pointer-events: none;

  @media (min-width: 768px) and (max-width: 1024px) {
    display: none;

    &:nth-child(2),
    &:nth-child(3) {
      display: block;
      bottom: 7% !important;
    }

    &:nth-child(2) {
      left: 68% !important;
    }

    &:nth-child(3) {
      left: 78% !important;
    }
  }

  @media (max-width: 767px) {
    display: none;
  }
`;
