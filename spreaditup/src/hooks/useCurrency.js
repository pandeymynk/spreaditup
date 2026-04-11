import { useState, useEffect } from "react";

/**
 * Hook to detect user's currency preference based on location
 * Returns currency code, symbol, and conversion rate
 */
export function useCurrency() {
  const [currency, setCurrency] = useState({
    code: "USD",
    symbol: "$",
    isIndia: false,
    rate: 1, // Default 1 USD = 1 USD
  });

  useEffect(() => {
    // Detect user timezone and locale
    const detectCurrency = () => {
      try {
        // Check browser timezone
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const locale = navigator.language || navigator.userLanguage;

        // Check if user is from India
        const isIndian =
          timezone?.includes("Asia/Kolkata") ||
          locale?.includes("en-IN") ||
          locale?.includes("hi-IN");

        if (isIndian) {
          setCurrency({
            code: "INR",
            symbol: "₹",
            isIndia: true,
            rate: 1, // 1 INR = 1 INR (no conversion needed)
          });
        } else {
          // Fetch current exchange rate (INR to USD)
          fetchExchangeRate();
        }
      } catch (error) {
        console.log("Currency detection fallback to USD");
        // Default to USD
        setCurrency({
          code: "USD",
          symbol: "$",
          isIndia: false,
          rate: 83, // Approximate rate: 1 USD = 83 INR
        });
      }
    };

    detectCurrency();
  }, []);

  const fetchExchangeRate = async () => {
    try {
      // Using exchange-api.com free tier (no key required)
      const response = await fetch(
        "https://api.exchangerate-api.com/v4/latest/INR",
      );

      if (response.ok) {
        const data = await response.json();
        const rateINRtoUSD = data.rates.USD || 0.012; // INR to USD

        setCurrency({
          code: "USD",
          symbol: "$",
          isIndia: false,
          rate: rateINRtoUSD,
        });
      } else {
        // Fallback rate if API fails
        setCurrency({
          code: "USD",
          symbol: "$",
          isIndia: false,
          rate: 0.012, // 1 INR ≈ 0.012 USD (approximate)
        });
      }
    } catch (error) {
      console.log("Exchange rate fetch failed, using default rate");
      // Default rate if fetch fails
      setCurrency({
        code: "USD",
        symbol: "$",
        isIndia: false,
        rate: 0.012, // Approximate: 1 INR ≈ 0.012 USD
      });
    }
  };

  return currency;
}

/**
 * Convert price from INR to currency based on location
 * @param {number} priceINR - Price in Indian Rupees
 * @param {object} currency - Currency object from useCurrency hook
 * @returns {object} - { amount: number, symbol: string, display: string }
 */
export function convertPrice(priceINR, currency) {
  if (currency.isIndia) {
    return {
      amount: priceINR,
      symbol: "₹",
      display: `₹${priceINR.toLocaleString("en-IN")}`,
    };
  } else {
    const priceUSD = Math.round(priceINR * currency.rate);
    return {
      amount: priceUSD,
      symbol: "$",
      display: `$${priceUSD.toLocaleString("en-US")}`,
    };
  }
}
