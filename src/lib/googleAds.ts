
export function trackGoogleAdsConversion(url: string) {
  if (typeof window === "undefined") return;

  const gtag = (window as any).gtag;

  const navigate = () => {
    window.location.href = url;
  };

  if (typeof gtag !== "function") {
    navigate();
    return;
  }

  gtag("event", "conversion", {
    send_to: "AW-18610112742/z_bmCPPH5sOdEOaR_6IF",
    value: 1.0,
    currency: "SGD",
    event_callback: navigate,
    event_timeout: 1000,
  });
}
