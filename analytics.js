(function () {
  "use strict";

  window.colorPickTrack = function (eventName, params) {
    try {
      if (typeof window.gtag === "function") {
        window.gtag("event", eventName, params || {});
      }
    } catch (e) {
      // Analytics must never interfere with the website.
    }
  };
})();
