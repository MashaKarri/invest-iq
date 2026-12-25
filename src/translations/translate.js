let translatePromise = null;

const loadTranslate = () => {
  if (window.translate) {
    return Promise.resolve(window.translate);
  }

  if (translatePromise) {
    return translatePromise;
  }

  translatePromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");

    script.src = "https://res.wang.market/translate/translate.js";

    script.onload = () => {
      try {
        const translator = window.translate;

        translator.language.setLocal("ukrainian");
        translator.selectLanguageTag.show = false;
        translator.service.use("client.edge");
        translator.listener.start();
        translator.execute();

        resolve(translator);
      } catch (error) {
        translatePromise = null;
        reject(error);
      }
    };

    script.onerror = () => {
      translatePromise = null;
      reject(new Error("Translate.js не завантажився"));
    };

    document.body.appendChild(script);
  });

  return translatePromise;
};

export default loadTranslate;
