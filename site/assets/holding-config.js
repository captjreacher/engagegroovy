(function () {
  // Set auctionUrl when the domain's auction listing is available. Keep it blank
  // until a verified destination is supplied; the purchase CTA stays disabled.
  var routes = {
    auctionUrl: "",
    registrationUrl: "https://maximisedai.com/chatgpt-business-registration/",
    readinessUrl: "https://maximisedai.com/ai-readiness-assessment/",
    tradieUrl: "https://maximisedai.com/products/website-packages/tradie/"
  };

  function setExternalLink(link, url) {
    if (!url) return false;
    try {
      var destination = new URL(url, window.location.href);
      if (destination.protocol !== "https:") return false;
      link.href = destination.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      return true;
    } catch (_) {
      return false;
    }
  }

  var auctionLink = document.querySelector('[data-route="auction"]');
  if (setExternalLink(auctionLink, routes.auctionUrl)) {
    auctionLink.removeAttribute("aria-disabled");
    auctionLink.removeAttribute("tabindex");
    var note = document.querySelector("[data-auction-note]");
    if (note) note.hidden = true;
  }

  var serviceRoutes = {
    registration: routes.registrationUrl,
    readiness: routes.readinessUrl,
    tradie: routes.tradieUrl
  };
  Object.keys(serviceRoutes).forEach(function (key) {
    var link = document.querySelector('[data-route="' + key + '"]');
    setExternalLink(link, serviceRoutes[key]);
  });
})();
