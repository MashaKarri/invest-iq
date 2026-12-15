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
`;

export const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 230px;
  gap: 30px;
  align-items: start;
  flex: none;
  min-height: 400px;
`;
