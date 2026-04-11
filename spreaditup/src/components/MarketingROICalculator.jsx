import React, { useMemo, useState } from "react";
import SectionHeader from "./ui/SectionHeader";

const CURRENCIES = [
  { code: "USD", symbol: "$", locale: "en-US" },
  { code: "EUR", symbol: "EUR", locale: "de-DE" },
  { code: "GBP", symbol: "GBP", locale: "en-GB" },
  { code: "INR", symbol: "INR", locale: "en-IN" },
  { code: "CAD", symbol: "CAD", locale: "en-CA" },
  { code: "AUD", symbol: "AUD", locale: "en-AU" },
];

const DEFAULT_CHANNELS = [
  {
    id: 1,
    name: "Google Ads",
    cost: "2500",
    revenue: "9200",
    conversions: "85",
  },
  { id: 2, name: "Email", cost: "800", revenue: "4600", conversions: "70" },
];

function toNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function getBenchmark(roi) {
  if (roi >= 500) {
    return {
      label: "Excellent",
      detail: "500%+ is typically considered strong performance.",
    };
  }
  if (roi >= 400) {
    return {
      label: "Strong",
      detail: "You are in the common SaaS B2B target band.",
    };
  }
  if (roi >= 200) {
    return {
      label: "Healthy",
      detail: "Profitable, but likely room to optimize channels.",
    };
  }
  if (roi > 0) {
    return {
      label: "Positive",
      detail: "You are profitable but below aggressive growth benchmarks.",
    };
  }
  return {
    label: "Negative",
    detail: "Revenue is below marketing investment. Investigate quickly.",
  };
}

function formatCurrency(value, currencyCode, locale) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currencyCode,
    maximumFractionDigits: 0,
  }).format(value);
}

function formatPercent(value) {
  return `${value.toFixed(1)}%`;
}

export default function MarketingROICalculator() {
  const [currency, setCurrency] = useState("USD");
  const [revenue, setRevenue] = useState("15000");
  const [marketingCost, setMarketingCost] = useState("5000");
  const [conversions, setConversions] = useState("120");
  const [clv, setClv] = useState("250");
  const [conversionRate, setConversionRate] = useState("3");
  const [showAdvanced, setShowAdvanced] = useState(true);
  const [channels, setChannels] = useState(DEFAULT_CHANNELS);
  const [copyState, setCopyState] = useState("Copy table");

  const currencyMeta = useMemo(
    () => CURRENCIES.find((item) => item.code === currency) || CURRENCIES[0],
    [currency],
  );

  const requiredFilled = [revenue, marketingCost, conversions].filter(
    (v) => String(v).trim().length > 0,
  ).length;
  const progress = Math.round((requiredFilled / 3) * 100);

  const metrics = useMemo(() => {
    const totalRevenue = toNumber(revenue);
    const spend = toNumber(marketingCost);
    const totalConversions = toNumber(conversions);
    const averageClv = toNumber(clv);
    const rate = toNumber(conversionRate);

    const roi = spend > 0 ? ((totalRevenue - spend) / spend) * 100 : 0;
    const cpc = totalConversions > 0 ? spend / totalConversions : 0;
    const ltvRevenue = averageClv > 0 ? totalConversions * averageClv : 0;
    const projectedRevenue = totalRevenue + ltvRevenue;

    const channelMetrics = channels.map((channel) => {
      const cRevenue = toNumber(channel.revenue);
      const cCost = toNumber(channel.cost);
      const cConv = toNumber(channel.conversions);
      const channelRoi = cCost > 0 ? ((cRevenue - cCost) / cCost) * 100 : 0;
      const channelCpc = cConv > 0 ? cCost / cConv : 0;
      return {
        ...channel,
        costNumber: cCost,
        revenueNumber: cRevenue,
        conversionsNumber: cConv,
        roi: channelRoi,
        cpc: channelCpc,
      };
    });

    const topChannel = channelMetrics.reduce(
      (best, current) => (current.roi > best.roi ? current : best),
      { name: "N/A", roi: Number.NEGATIVE_INFINITY },
    );

    const maxChannelBar = Math.max(
      ...channelMetrics.map((channel) =>
        Math.max(channel.revenueNumber, channel.costNumber),
      ),
      1,
    );

    const maxBar = Math.max(totalRevenue, spend, 1);

    const benchmark = getBenchmark(roi);

    const estimatedVisitors =
      rate > 0 ? Math.round((totalConversions / rate) * 100) : 0;
    const projectedConversionGain = Math.round(totalConversions * 1.2);
    const projectedCpcAfterGain =
      projectedConversionGain > 0 ? spend / projectedConversionGain : 0;

    return {
      totalRevenue,
      spend,
      totalConversions,
      roi,
      cpc,
      ltvRevenue,
      projectedRevenue,
      channelMetrics,
      topChannel,
      maxChannelBar,
      maxBar,
      benchmark,
      estimatedVisitors,
      projectedConversionGain,
      projectedCpcAfterGain,
    };
  }, [revenue, marketingCost, conversions, clv, conversionRate, channels]);

  const insights = useMemo(() => {
    const notes = [];

    if (metrics.roi >= 500) {
      notes.push(
        "Your ROI is above 500%, which is generally considered excellent.",
      );
    } else if (metrics.roi >= 200) {
      notes.push(
        "Your ROI is profitable. Test tighter targeting to push toward 400-500%.",
      );
    } else if (metrics.roi > 0) {
      notes.push(
        "Your campaigns are positive, but optimization could unlock stronger returns.",
      );
    } else {
      notes.push(
        "You are currently losing money on paid efforts. Pause low performers and audit creative.",
      );
    }

    if (metrics.topChannel && Number.isFinite(metrics.topChannel.roi)) {
      notes.push(
        `Best channel right now: ${metrics.topChannel.name} at ${formatPercent(metrics.topChannel.roi)} ROI.`,
      );
    }

    if (metrics.totalConversions > 0 && metrics.projectedCpcAfterGain > 0) {
      notes.push(
        `If conversions improve by 20%, CPC could move from ${formatCurrency(metrics.cpc, currencyMeta.code, currencyMeta.locale)} to ${formatCurrency(metrics.projectedCpcAfterGain, currencyMeta.code, currencyMeta.locale)}.`,
      );
    }

    return notes.slice(0, 3);
  }, [metrics, currencyMeta.code, currencyMeta.locale]);

  const roiTone = metrics.roi >= 400 ? "good" : metrics.roi > 0 ? "mid" : "bad";
  const benchmarkTone =
    metrics.benchmark.label === "Excellent" ||
    metrics.benchmark.label === "Strong"
      ? "good"
      : metrics.benchmark.label === "Negative"
        ? "bad"
        : "mid";

  const updateChannel = (id, field, value) => {
    setChannels((prev) =>
      prev.map((channel) =>
        channel.id === id ? { ...channel, [field]: value } : channel,
      ),
    );
  };

  const addChannel = () => {
    setChannels((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: `Channel ${prev.length + 1}`,
        cost: "",
        revenue: "",
        conversions: "",
      },
    ]);
  };

  const removeChannel = (id) => {
    setChannels((prev) => prev.filter((channel) => channel.id !== id));
  };

  const copyResults = async () => {
    const rows = metrics.channelMetrics
      .map(
        (channel) =>
          `${channel.name}\t${formatCurrency(channel.revenueNumber, currencyMeta.code, currencyMeta.locale)}\t${formatCurrency(channel.costNumber, currencyMeta.code, currencyMeta.locale)}\t${channel.conversionsNumber}\t${formatPercent(channel.roi)}`,
      )
      .join("\n");

    const payload = [
      "Marketing ROI Snapshot",
      `Currency: ${currencyMeta.code}`,
      `ROI: ${formatPercent(metrics.roi)}`,
      `Revenue: ${formatCurrency(metrics.totalRevenue, currencyMeta.code, currencyMeta.locale)}`,
      `Marketing Cost: ${formatCurrency(metrics.spend, currencyMeta.code, currencyMeta.locale)}`,
      `Cost Per Conversion: ${formatCurrency(metrics.cpc, currencyMeta.code, currencyMeta.locale)}`,
      "",
      "Channel\tRevenue\tCost\tConversions\tROI",
      rows || "No channel rows",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(payload);
      setCopyState("Copied");
      window.setTimeout(() => setCopyState("Copy table"), 1400);
    } catch {
      setCopyState("Copy failed");
      window.setTimeout(() => setCopyState("Copy table"), 1600);
    }
  };

  const exportPdf = () => {
    const w = window.open("", "_blank", "width=980,height=760");
    if (!w) return;

    const channelRows = metrics.channelMetrics
      .map(
        (channel) =>
          `<tr><td>${channel.name}</td><td>${formatCurrency(channel.revenueNumber, currencyMeta.code, currencyMeta.locale)}</td><td>${formatCurrency(channel.costNumber, currencyMeta.code, currencyMeta.locale)}</td><td>${channel.conversionsNumber}</td><td>${formatPercent(channel.roi)}</td></tr>`,
      )
      .join("");

    w.document.write(`
      <html>
        <head>
          <title>Marketing ROI Report</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 28px; color: #111; }
            h1 { margin: 0 0 8px; }
            p { margin: 6px 0; }
            table { width: 100%; border-collapse: collapse; margin-top: 18px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background: #f6f6f6; }
          </style>
        </head>
        <body>
          <h1>Marketing ROI Report</h1>
          <p>Currency: ${currencyMeta.code}</p>
          <p>ROI: ${formatPercent(metrics.roi)}</p>
          <p>Revenue: ${formatCurrency(metrics.totalRevenue, currencyMeta.code, currencyMeta.locale)}</p>
          <p>Marketing Cost: ${formatCurrency(metrics.spend, currencyMeta.code, currencyMeta.locale)}</p>
          <p>Cost Per Conversion: ${formatCurrency(metrics.cpc, currencyMeta.code, currencyMeta.locale)}</p>
          <table>
            <thead>
              <tr><th>Channel</th><th>Revenue</th><th>Cost</th><th>Conversions</th><th>ROI</th></tr>
            </thead>
            <tbody>${channelRows || "<tr><td colspan='5'>No channels added</td></tr>"}</tbody>
          </table>
        </body>
      </html>
    `);
    w.document.close();
    w.focus();
    w.print();
  };

  const goToContact = () => {
    window.location.href = "/#contact";
  };

  return (
    <section id="roi-tool" className="section section-roi-calculator">
      <div className="container roi-shell">
        <SectionHeader
          tag="Marketing ROI Calculator"
          title={
            <>
              Measure Campaign Value
              <br />
              <span className="roi-title-subline">
                In Seconds With Real Benchmarks
              </span>
            </>
          }
          subtitle="Use the standard U.S. formula: ROI = ((Revenue - Marketing Cost) / Marketing Cost) x 100. Compare channels, identify winners, and export your report."
        />

        <div className="reveal roi-formula-band">
          <span className="roi-formula-label">ROMI Formula</span>
          <code className="roi-formula-code">
            ROI = ((Revenue - Marketing Cost) / Marketing Cost) x 100
          </code>
        </div>

        <div className="reveal roi-progress-wrap">
          <div className="roi-progress-meta">
            <span>Input completion</span>
            <strong>{progress}%</strong>
          </div>
          <div className="roi-progress-track">
            <div
              className="roi-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="roi-grid">
          <div className="reveal card roi-card roi-inputs">
            <div className="roi-card-head">
              <h3>Campaign Inputs</h3>
              <p>
                Start with 3 core fields, then expand into advanced forecasting.
              </p>
            </div>

            <div className="roi-field-grid">
              <label className="roi-field">
                <span className="form-label">Currency</span>
                <select
                  className="form-input form-select"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                >
                  {CURRENCIES.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.code}
                    </option>
                  ))}
                </select>
              </label>

              <label className="roi-field">
                <span className="form-label">Total Revenue</span>
                <div className="roi-input-affix-wrap">
                  <span className="roi-input-affix">{currencyMeta.symbol}</span>
                  <input
                    className="form-input"
                    inputMode="decimal"
                    value={revenue}
                    onChange={(e) => setRevenue(e.target.value)}
                    placeholder="15000"
                  />
                </div>
              </label>

              <label className="roi-field">
                <span className="form-label">Marketing Cost</span>
                <div className="roi-input-affix-wrap">
                  <span className="roi-input-affix">{currencyMeta.symbol}</span>
                  <input
                    className="form-input"
                    inputMode="decimal"
                    value={marketingCost}
                    onChange={(e) => setMarketingCost(e.target.value)}
                    placeholder="5000"
                  />
                </div>
              </label>

              <label className="roi-field">
                <span className="form-label">Conversions</span>
                <input
                  className="form-input"
                  inputMode="numeric"
                  value={conversions}
                  onChange={(e) => setConversions(e.target.value)}
                  placeholder="120"
                />
              </label>
            </div>

            <button
              className="btn btn--outline roi-advanced-btn"
              onClick={() => setShowAdvanced((prev) => !prev)}
              type="button"
            >
              {showAdvanced ? "Hide advanced inputs" : "Show advanced inputs"}
            </button>

            {showAdvanced && (
              <div className="roi-field-grid roi-field-grid--advanced">
                <label className="roi-field">
                  <span className="form-label">
                    Customer Lifetime Value (CLV)
                  </span>
                  <div className="roi-input-affix-wrap">
                    <span className="roi-input-affix">
                      {currencyMeta.symbol}
                    </span>
                    <input
                      className="form-input"
                      inputMode="decimal"
                      value={clv}
                      onChange={(e) => setClv(e.target.value)}
                      placeholder="250"
                    />
                  </div>
                </label>
                <label className="roi-field">
                  <span className="form-label">
                    Conversion Rate % (default 2-5)
                  </span>
                  <div className="roi-input-affix-wrap roi-input-affix-wrap--suffix">
                    <input
                      className="form-input"
                      inputMode="decimal"
                      value={conversionRate}
                      onChange={(e) => setConversionRate(e.target.value)}
                      placeholder="3"
                    />
                    <span className="roi-input-affix roi-input-affix--suffix">
                      %
                    </span>
                  </div>
                </label>
              </div>
            )}

            <div className="roi-actions roi-actions--desktop">
              <button
                type="button"
                className="btn btn--outline"
                onClick={copyResults}
              >
                {copyState}
              </button>
              <button
                type="button"
                className="btn btn--outline"
                onClick={exportPdf}
              >
                Export PDF
              </button>
              <button
                type="button"
                className="btn btn--primary"
                onClick={goToContact}
              >
                Optimize with our agency
              </button>
            </div>
          </div>

          <div className="reveal card roi-card roi-results">
            <div className="roi-card-head">
              <h3>Performance Snapshot</h3>
              <p>
                Read ROI health, efficiency, and forecasted upside at a glance.
              </p>
            </div>

            <div className="roi-kpis">
              <div className={`roi-kpi roi-kpi--${roiTone}`}>
                <span className="roi-kpi-label">ROI</span>
                <strong className="roi-kpi-value">
                  {formatPercent(metrics.roi)}
                </strong>
              </div>
              <div className="roi-kpi roi-kpi--info">
                <span className="roi-kpi-label">Cost Per Conversion</span>
                <strong className="roi-kpi-value">
                  {formatCurrency(
                    metrics.cpc,
                    currencyMeta.code,
                    currencyMeta.locale,
                  )}
                </strong>
              </div>
              <div className={`roi-kpi roi-kpi--${benchmarkTone}`}>
                <span className="roi-kpi-label">Benchmark</span>
                <strong className="roi-kpi-value">
                  {metrics.benchmark.label}
                </strong>
              </div>
            </div>

            <p className="roi-benchmark-note">{metrics.benchmark.detail}</p>

            <div className="roi-bars" aria-label="Revenue vs cost chart">
              <div className="roi-bar-row">
                <span>Revenue</span>
                <div className="roi-bar-track">
                  <div
                    className="roi-bar-fill roi-bar-fill--revenue"
                    style={{
                      width: `${(metrics.totalRevenue / metrics.maxBar) * 100}%`,
                    }}
                  />
                </div>
                <strong>
                  {formatCurrency(
                    metrics.totalRevenue,
                    currencyMeta.code,
                    currencyMeta.locale,
                  )}
                </strong>
              </div>

              <div className="roi-bar-row">
                <span>Cost</span>
                <div className="roi-bar-track">
                  <div
                    className="roi-bar-fill roi-bar-fill--cost"
                    style={{
                      width: `${(metrics.spend / metrics.maxBar) * 100}%`,
                    }}
                  />
                </div>
                <strong>
                  {formatCurrency(
                    metrics.spend,
                    currencyMeta.code,
                    currencyMeta.locale,
                  )}
                </strong>
              </div>
            </div>

            <div className="roi-meta-cards">
              <div className="roi-meta-card">
                <span>Estimated Visitors</span>
                <strong>{metrics.estimatedVisitors.toLocaleString()}</strong>
                <p>based on conversion rate input</p>
              </div>
              <div className="roi-meta-card">
                <span>LTV Revenue Forecast</span>
                <strong>
                  {formatCurrency(
                    metrics.ltvRevenue,
                    currencyMeta.code,
                    currencyMeta.locale,
                  )}
                </strong>
                <p>conversions x CLV</p>
              </div>
              <div className="roi-meta-card">
                <span>Projected Revenue</span>
                <strong>
                  {formatCurrency(
                    metrics.projectedRevenue,
                    currencyMeta.code,
                    currencyMeta.locale,
                  )}
                </strong>
                <p>actual + forecast</p>
              </div>
            </div>

            <ul className="roi-insights">
              {insights.map((insight) => (
                <li key={insight}>{insight}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="reveal card roi-card roi-channels">
          <div className="roi-channels-head">
            <h3>Multi-channel comparison</h3>
            <div className="roi-channels-actions">
              <button
                className="btn btn--outline btn--sm"
                type="button"
                onClick={addChannel}
              >
                Add channel
              </button>
            </div>
          </div>

          <div className="roi-channel-grid roi-channel-grid--header">
            <span>Channel</span>
            <span>Revenue</span>
            <span>Cost</span>
            <span>Conversions</span>
            <span>ROI</span>
            <span>Visual</span>
            <span>Action</span>
          </div>

          {metrics.channelMetrics.map((channel) => (
            <div className="roi-channel-grid" key={channel.id}>
              <input
                className="form-input"
                value={channel.name}
                onChange={(e) =>
                  updateChannel(channel.id, "name", e.target.value)
                }
              />
              <input
                className="form-input"
                inputMode="decimal"
                value={channel.revenue}
                onChange={(e) =>
                  updateChannel(channel.id, "revenue", e.target.value)
                }
              />
              <input
                className="form-input"
                inputMode="decimal"
                value={channel.cost}
                onChange={(e) =>
                  updateChannel(channel.id, "cost", e.target.value)
                }
              />
              <input
                className="form-input"
                inputMode="numeric"
                value={channel.conversions}
                onChange={(e) =>
                  updateChannel(channel.id, "conversions", e.target.value)
                }
              />
              <div className="roi-channel-roi">
                {formatPercent(channel.roi)}
              </div>
              <div className="roi-channel-visual">
                <div className="roi-channel-mini-row">
                  <span>R</span>
                  <div className="roi-channel-mini-track">
                    <div
                      className="roi-channel-mini-fill roi-channel-mini-fill--revenue"
                      style={{
                        width: `${(channel.revenueNumber / metrics.maxChannelBar) * 100}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="roi-channel-mini-row">
                  <span>C</span>
                  <div className="roi-channel-mini-track">
                    <div
                      className="roi-channel-mini-fill roi-channel-mini-fill--cost"
                      style={{
                        width: `${(channel.costNumber / metrics.maxChannelBar) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
              <button
                className="btn btn--ghost-purple btn--sm"
                type="button"
                onClick={() => removeChannel(channel.id)}
                disabled={channels.length === 1}
              >
                Remove
              </button>
            </div>
          ))}

          <p className="roi-channel-footnote">
            Top channel: <strong>{metrics.topChannel?.name || "N/A"}</strong>{" "}
            with
            <strong>
              {" "}
              {formatPercent(
                Number.isFinite(metrics.topChannel?.roi)
                  ? metrics.topChannel.roi
                  : 0,
              )}
            </strong>{" "}
            ROI.
          </p>
        </div>

        <div className="roi-mobile-actions" aria-label="ROI quick actions">
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={copyResults}
          >
            Copy
          </button>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={exportPdf}
          >
            PDF
          </button>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={goToContact}
          >
            Contact
          </button>
        </div>
      </div>
    </section>
  );
}
