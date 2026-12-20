import styled from "styled-components";

export const AuthPattern = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  overflow: hidden;

  @media (max-width: 767px) {
    img {
      display: none;
    }

    img:nth-child(1) {
      display: block;
      top: 12% !important;
      left: auto !important;
      right: 1% !important;
      transform: rotate(0deg) !important;
    }

    img:nth-child(12) {
      display: block;
      top: auto !important;
      left: 2% !important;
      bottom: 1% !important;
      transform: rotate(-12deg) !important;
    }
  }
`;

export const PatternIcon = styled.img`
  position: absolute;
  height: auto;
  object-fit: contain;
  opacity: 1;
`;
