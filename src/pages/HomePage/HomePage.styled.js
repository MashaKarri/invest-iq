import styled from "styled-components";

export const HomeWrapper = styled.div`
  min-height: 100vh;
  font-family: "Roboto", sans-serif;
`;

export const HomeBackground = styled.main`
  position: relative;
  min-height: calc(100vh - 56px);
  height: auto;
  background: #ffffff;
  display: flex;
  flex-direction: column;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 66%;
    min-height: 500px;
    background: #f2f5fc;
    border-radius: 0 0 0 120px;
    pointer-events: none;
  }

  @media (max-width: 767px) {
    &::before {
      height: 286px;
      min-height: 286px;
      border-radius: 0 0 0 100px;
    }
  }
`;

export const HomeContent = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1060px;
  min-height: calc(100vh - 56px);
  height: auto;
  margin: 0 auto;
  padding: 40px 20px 20px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;

  @media (min-width: 768px) and (max-width: 1199px) {
    max-width: 900px;
    padding: 35px 51px 375px;
  }

  @media (max-width: 767px) {
    padding: 60px 16px 32px;
  }
`;

export const MainCard = styled.section`
  position: relative;
  width: 100%;
  flex: none;
  min-height: 600px;
  height: auto;
  padding: 0 20px 30px;
  box-sizing: border-box;
  background: #ffffff;
  border-radius: 0 30px 30px 30px;
  box-shadow: 0 10px 60px rgba(170, 178, 197, 0.2);
  display: flex;
  flex-direction: column;

  @media (min-width: 768px) and (max-width: 1199px) {
    min-height: auto;
    padding: 0 30px 40px;
  }

  @media (max-width: 767px) {
    min-height: auto;
    padding: 0 14px 20px;
    border-radius: 20px;
  }
`;

export const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 230px;
  gap: 30px;
  align-items: start;
  flex: none;
  min-height: 400px;

  @media (min-width: 768px) and (max-width: 1199px) {
    grid-template-columns: minmax(0, 1fr);
    min-height: auto;
  }

  @media (max-width: 767px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
    min-height: auto;
  }
`;
