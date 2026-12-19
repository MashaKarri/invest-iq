import { Oval } from "react-loader-spinner";

function LoadingSpinner({
  size = 16,
  color = "#ffffff",
  secondaryColor = "rgba(255, 255, 255, 0.4)",
}) {
  return (
    <Oval
      height={size}
      width={size}
      color={color}
      secondaryColor={secondaryColor}
      strokeWidth={5}
      ariaLabel="Завантаження"
    />
  );
}

export default LoadingSpinner;
