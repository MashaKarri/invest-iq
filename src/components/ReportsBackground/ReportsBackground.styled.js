import styled from "styled-components";

export const ReportsIcon = styled.img`
  position: absolute;
  width: 84px;
  height: auto;
  object-fit: contain;
  opacity: 1;
  z-index: 1;
  pointer-events: none;

  @media (max-width: 767px) {
    display: none;
  }
`;
