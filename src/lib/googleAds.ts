// Google Ads conversion tracking for Call and WhatsApp clicks.
// Copy the "send_to" values from: Google Ads > Goals > Conversions > your action > event snippet.
const CALL_SEND_TO = "AW-18610112742/z_bmCPPH5sOdEOaR_6IF";
const WHATSAPP_SEND_TO = "AW-18610112742/z_bmCPPH5sOdEOaR_6IF";

export function trackGoogleAdsConversion(type: "call" | "whatsapp") {
  if (typeof window === "undefined") return;

  const gtag = (window as any).gtag;
  if (typeof gtag !== "function") return;

  gtag("event", "conversion", {
    send_to: type === "call" ? CALL_SEND_TO : WHATSAPP_SEND_TO,
    value: 1.0,
    currency: "SGD",
  });
}

// One listener for every tel: and wa.me link on the site, including links added later.
export function initContactClickTracking() {
  document.addEventListener(
    "click",
    (event) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) trackGoogleAdsConversion("call");
      else if (href.startsWith("https://wa.me/")) trackGoogleAdsConversion("whatsapp");
    },
    true,
  );
}
