import { useEffect } from "react";
import loadTranslate from "./translate";

function TranslateInitializer() {
  useEffect(() => {
    loadTranslate().catch(console.error);
  }, []);

  return null;
}

export default TranslateInitializer;
