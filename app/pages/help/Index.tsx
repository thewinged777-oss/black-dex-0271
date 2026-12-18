import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Search, BookOpen, ShieldCheck, TrendingUp, Wallet, CircleHelp } from "lucide-react";
import { getPageMeta } from "@/utils/seo";
import { renderSEOTags } from "@/utils/seo-tags";

type HelpItem = { question: string; answer: string; tags?: string };

const sections: Array<{ id: string; title: string; intro: string; icon: typeof BookOpen; items: HelpItem[] }> = [
  {
    id: "getting-started",
    title: "Getting started",
    intro: "The essentials for connecting a wallet and finding your way around Black DEX.",
    icon: Wallet,
    items: [
      { question: "How do I start trading?", answer: "Open the Trade page, connect a supported wallet, and complete the account setup prompts. Select a market, review the chart and order book, choose Buy / Long or Sell / Short, enter your order details, check the estimated cost and risk, then confirm. Your wallet or account must have the required collateral available before an order can be placed.", tags: "wallet connect deposit collateral trade" },
      { question: "Do I need to deposit funds before trading?", answer: "You need available collateral in your trading account. Depending on the asset and network, this may require depositing or transferring funds first. Check the Assets or Portfolio area and confirm the correct network and asset before sending anything.", tags: "deposit assets transfer" },
      { question: "What is the difference between a spot swap and a perpetual trade?", answer: "A swap exchanges one asset for another. A perpetual trade opens a leveraged long or short position that tracks an underlying market and has no fixed expiry. Perpetual positions can incur funding payments and may be liquidated if margin becomes insufficient.", tags: "swap spot perpetual perp" },
      { question: "Where can I see my positions and orders?", answer: "Use the Trade panel beneath or beside the chart to review open positions, open orders, order history, and trade history. The Portfolio area provides a broader view of positions, orders, assets, and account activity.", tags: "portfolio open orders history positions" },
    ],
  },
  {
    id: "order-types",
    title: "Order types",
    intro: "Choose an order based on how you want it to execute—not just whether you expect the market to rise or fall.",
    icon: TrendingUp,
    items: [
      { question: "Market order", answer: "A market order attempts to execute immediately against available liquidity at the best prices currently available. The final average fill price can differ from the price you saw when submitting the order, especially in a fast or thin market. This difference is called slippage.", tags: "market immediate execution slippage" },
      { question: "Limit order", answer: "A limit order sets the worst price you are willing to accept. A buy limit can execute at its limit price or lower; a sell limit can execute at its limit price or higher. It may not fill at all if the market never reaches your price. A limit order does not guarantee execution.", tags: "limit price maker taker" },
      { question: "Post Only", answer: "Post Only is a limit-order instruction intended to add liquidity to the order book. If the order would immediately match against an existing order, the venue cancels or rejects it rather than letting it execute as a taker. Whether it rests as a maker order depends on the live book when it reaches the matching engine.", tags: "post only maker liquidity" },
      { question: "IOC — Immediate or Cancel", answer: "IOC attempts to fill immediately at the allowed price. Any quantity that cannot be filled straight away is cancelled. It can result in a partial fill.", tags: "ioc immediate cancel partial fill" },
      { question: "FOK — Fill or Kill", answer: "FOK must be filled completely and immediately under its price conditions. If the full quantity cannot be filled, the entire order is cancelled.", tags: "fok fill kill" },
      { question: "Trigger / conditional order", answer: "A trigger order waits until its trigger condition is reached before submitting or activating the resulting order. The trigger price is not necessarily the execution price. Check whether the condition uses last, mark, or index price, and whether the resulting order is market or limit.", tags: "trigger stop conditional stop loss take profit" },
      { question: "Take Profit (TP) and Stop Loss (SL)", answer: "Take Profit is designed to close all or part of a position after a favourable price condition. Stop Loss is designed to reduce or close exposure after an adverse price condition. They are execution instructions, not guaranteed exit prices: gaps, volatility, liquidity, and slippage can affect the fill.", tags: "tp sl take profit stop loss close" },
      { question: "Reduce Only", answer: "Reduce Only prevents an order from increasing your existing position. It can only reduce or close exposure, and the venue may reject or resize it if it would otherwise create a new or larger position.", tags: "reduce only close position" },
    ],
  },
  {
    id: "trading-screen",
    title: "Trading interface terms",
    intro: "A plain-language glossary for the numbers and labels shown around the chart and order ticket.",
    icon: BookOpen,
    items: [
      { question: "Bid, Ask and Spread", answer: "Bid is the highest displayed price buyers are offering. Ask is the lowest displayed price sellers are requesting. The spread is the difference between the best ask and best bid. A wider spread generally means a higher cost to cross the order book.", tags: "bid ask spread order book" },
      { question: "Last Price", answer: "The price of the most recently matched trade. It shows where the latest transaction occurred, but it may differ from the price used for unrealised PnL calculations or liquidation checks.", tags: "last price traded" },
      { question: "Mark Price", answer: "A reference price calculated by the venue using its pricing methodology. It is commonly used for unrealised PnL and liquidation-risk calculations to reduce the influence of a single unusual trade. It is not necessarily the price at which your order will execute.", tags: "mark price liquidation pnl" },
      { question: "Index Price", answer: "A reference price derived from one or more underlying spot markets. It is intended to represent the broader market price. The exact constituents and calculation method are determined by the market venue.", tags: "index price oracle" },
      { question: "24h Change and 24h Volume", answer: "24h Change shows the percentage price movement over the displayed 24-hour window. 24h Volume measures trading activity over that window. These are historical market statistics, not predictions.", tags: "24h change volume" },
      { question: "Funding Rate and Funding Countdown", answer: "Funding is a periodic payment mechanism used to help keep a perpetual contract price aligned with its underlying market. Depending on the rate and your position side, longs may pay shorts or shorts may pay longs. The countdown indicates the next scheduled funding time. Rates can change before settlement; check the current rate, interval, and venue rules.", tags: "funding rate countdown payment longs shorts" },
      { question: "Open Interest", answer: "Open Interest is the total outstanding size of open derivative contracts, as defined by the venue. It is different from trading volume: volume counts trades during a period, while open interest reflects contracts that remain open.", tags: "open interest oi volume" },
      { question: "Depth and Liquidity", answer: "Depth shows the quantity of bids and asks available at different prices. Liquidity describes how easily an order can be executed without moving the market significantly. Low depth can increase slippage for larger orders.", tags: "depth liquidity slippage" },
    ],
  },
  {
    id: "risk",
    title: "Positions, margin and risk",
    intro: "Understand how leverage changes exposure and why liquidation is possible.",
    icon: ShieldCheck,
    items: [
      { question: "What is leverage?", answer: "Leverage lets you control a larger notional position with a smaller amount of margin. It magnifies both gains and losses relative to the margin committed. Higher leverage leaves less room for adverse price movement and increases liquidation risk.", tags: "leverage margin exposure" },
      { question: "Initial Margin and Maintenance Margin", answer: "Initial Margin is the collateral required to open a position. Maintenance Margin is the minimum margin level required to keep it open. If account equity falls below the applicable maintenance requirement, liquidation or risk-reduction processes may begin.", tags: "initial maintenance margin" },
      { question: "Cross Margin vs Isolated Margin", answer: "Cross Margin uses eligible account collateral to support positions under the venue's cross-margin rules. Isolated Margin assigns a defined amount of margin to a specific position. Cross can spread risk across the account; isolated can ring-fence the margin assigned to one position. Neither removes liquidation risk.", tags: "cross isolated margin" },
      { question: "Liquidation Price", answer: "An estimated price at which the position may be liquidated under the venue's margin rules, fees, and account conditions. It can change when you add or remove margin, change position size, or when other account balances and positions change. Treat it as a risk warning, not a guaranteed exact trigger.", tags: "liquidation price liq" },
      { question: "Unrealised PnL vs Realised PnL", answer: "Unrealised PnL is the current estimated profit or loss on an open position; it changes with the reference price and venue calculation. Realised PnL is profit or loss recorded when exposure is closed or reduced, before or after applicable fees and funding depending on the display. Review the breakdown for the exact treatment.", tags: "pnl profit loss realised unrealised" },
      { question: "What are Maker and Taker fees?", answer: "A maker order adds liquidity to the order book; a taker order removes available liquidity by matching immediately. Fee treatment depends on the order type, execution, account tier, and current Black DEX fee schedule. A Post Only instruction is commonly used to avoid taking liquidity, but it does not guarantee a fill.", tags: "maker taker fees commission" },
      { question: "Why was my order only partially filled?", answer: "Only part of your quantity may have been available at your price. The remaining quantity may stay open or be cancelled depending on the order type and time-in-force instruction. Review the order status and fills before submitting another order.", tags: "partial fill order status" },
    ],
  },
  {
    id: "faq",
    title: "FAQ and troubleshooting",
    intro: "Quick answers to common questions when an order or account action does not behave as expected.",
    icon: CircleHelp,
    items: [
      { question: "Why was my limit order not filled?", answer: "The market may not have traded at your limit price, or there may not have been enough available quantity ahead of your order. A displayed chart price does not guarantee that your order can fill at that price.", tags: "limit order not filled" },
      { question: "Why is my entry price different from the chart price?", answer: "Your order may have executed across multiple prices, the market may have moved before execution, or the chart may be showing Last Price while your position metrics use Mark Price. Check the fill details and average entry price.", tags: "entry price chart fill average" },
      { question: "Why does my PnL change when I have not closed my position?", answer: "Open-position PnL is unrealised and changes as its reference price changes. Funding, fees, and account-level margin effects may also affect the displayed balance or PnL depending on the interface.", tags: "pnl change funding fees" },
      { question: "Can I cancel an open order?", answer: "Yes, an unfilled or partially unfilled order can generally be cancelled from Open Orders. A portion that has already filled cannot be undone by cancelling; that exposure remains as a position or completed trade.", tags: "cancel order open orders" },
      { question: "What should I check before confirming a trade?", answer: "Verify the market, Buy / Long or Sell / Short direction, order type, quantity, limit or trigger price, leverage and margin mode, estimated liquidation risk, and any TP/SL or Reduce Only settings. Never rely on the order preview alone—understand the maximum loss you can tolerate.", tags: "before trade checklist safety" },
    ],
  },
];

export default function HelpPage() {
  const [query, setQuery] = useState("");
  const [activeSection, setActiveSection] = useState("getting-started");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredSections = useMemo(() => sections.map((section) => ({
    ...section,
    items: section.items.filter((item) =>
      !normalizedQuery ||
      section.title.toLowerCase().includes(normalizedQuery) ||
      item.question.toLowerCase().includes(normalizedQuery) ||
      item.answer.toLowerCase().includes(normalizedQuery) ||
      (item.tags || "").toLowerCase().includes(normalizedQuery),
    ),
  })).filter((section) => section.items.length > 0), [normalizedQuery]);
  const pageMeta = getPageMeta();

  return (
    <main className="bd-help-page">
      <Helmet><title>Help Center | Black DEX</title><meta name="description" content="Learn how to use Black DEX: order types, trading terms, positions, margin, funding, and FAQs." /></Helmet>
      {renderSEOTags(pageMeta, "Help Center")}
      <div className="bd-help-shell">\n        <div className="bd-help-topbar"><Link to="/" className="bd-help-brand">BLACK DEX</Link><Link to="/" className="bd-help-back">← Back to trading</Link></div>
        <header className="bd-help-hero">
          <div className="bd-help-eyebrow">BLACK DEX SUPPORT</div>
          <h1>Trading, explained.</h1>
          <p>Learn the interface, understand every order, and make sense of the numbers before you trade.</p>
          <label className="bd-help-search">
            <Search size={19} aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search orders, funding, leverage, PnL..." aria-label="Search help articles" />
            {query && <button type="button" onClick={() => setQuery("")}>Clear</button>}
          </label>
          <div className="bd-help-hero-note"><ShieldCheck size={16} /> Educational information only. Trading perpetuals involves substantial risk.</div>
        </header>

        {!normalizedQuery && (
          <nav className="bd-help-nav" aria-label="Help topics">
            {sections.map((section) => {
              const Icon = section.icon;
              return <button key={section.id} type="button" className={activeSection === section.id ? "is-active" : ""} onClick={() => { setActiveSection(section.id); document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>
                <Icon size={17} /><span>{section.title}</span>
              </button>;
            })}
          </nav>
        )}

        <div className="bd-help-content">
          {filteredSections.length === 0 ? (
            <div className="bd-help-empty"><Search size={26} /><h2>No matching answers</h2><p>Try a shorter search such as “limit”, “funding”, “margin”, or “liquidation”.</p></div>
          ) : filteredSections.map((section) => {
            const Icon = section.icon;
            return <section className="bd-help-section" id={section.id} key={section.id}>
              <div className="bd-help-section-heading"><span className="bd-help-section-icon"><Icon size={19} /></span><div><h2>{section.title}</h2><p>{section.intro}</p></div></div>
              <div className="bd-help-questions">
                {section.items.map((item) => <details className="bd-help-item" key={item.question}>
                  <summary>{item.question}<span className="bd-help-plus" aria-hidden="true">+</span></summary>
                  <div className="bd-help-answer">{item.answer}</div>
                </details>)}
              </div>
            </section>;
          })}
        </div>

        <footer className="bd-help-footer">
          <div><strong>Still need help?</strong><p>For account-specific issues, include the market, order ID, and a description of what happened. Never share your seed phrase or private keys.</p></div>
          <a href="https://black-dex.online" target="_blank" rel="noreferrer">Back to Black DEX <span aria-hidden="true">↗</span></a>
        </footer>
      </div>
    </main>
  );
}
