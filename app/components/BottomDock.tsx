import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  EarnIcon,
  HomeIcon,
  MarketsIcon,
  PortfolioIcon,
  TradeIcon,
} from "@/components/icons/desk";

const ITEMS = [
  { to: "/home", label: "Home", icon: HomeIcon },
  { to: "/markets", label: "Markets", icon: MarketsIcon },
  { to: "/", label: "Trade", icon: TradeIcon, match: "/perp" },
  { to: "/earn", label: "Earn", icon: EarnIcon },
  { to: "/portfolio", label: "Portfolio", icon: PortfolioIcon },
] as const;

// Orderly dialogs and sheets are rendered through portals, so observe the
// document rather than only the React subtree containing the navigation.
const MODAL_SELECTORS = [
  '[role="dialog"]',
  '[aria-modal="true"]',
  "[data-radix-dialog-content]",
  ".oui-dialog-content",
  ".oui-sheet-content",
].join(",");

function hasVisibleModal() {
  if (typeof document === "undefined") return false;

  return Array.from(document.querySelectorAll<HTMLElement>(MODAL_SELECTORS)).some(
    (element) => {
      if (
        element.getAttribute("aria-hidden") === "true" ||
        element.getAttribute("data-state") === "closed"
      ) {
        return false;
      }

      const style = window.getComputedStyle(element);
      if (
        style.display === "none" ||
        style.visibility === "hidden" ||
        Number(style.opacity) === 0
      ) {
        return false;
      }

      const rect = element.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    },
  );
}

export default function BottomDock() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    const syncVisibility = () => {
      setModalOpen(mobileQuery.matches && hasVisibleModal());
    };

    syncVisibility();

    const observer = new MutationObserver(syncVisibility);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["aria-hidden", "aria-modal", "class", "data-state", "style"],
    });

    mobileQuery.addEventListener("change", syncVisibility);

    return () => {
      observer.disconnect();
      mobileQuery.removeEventListener("change", syncVisibility);
    };
  }, []);

  return (
    <nav
      className={`bd-dock${modalOpen ? " is-hidden" : ""}`}
      aria-label="Main"
      aria-hidden={modalOpen}
    >
      {ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) => {
              const extra =
                "match" in item &&
                typeof window !== "undefined" &&
                window.location.pathname.startsWith(item.match);
              return `bd-dock-item${isActive || extra ? " is-on" : ""}`;
            }}
          >
            {({ isActive }) => {
              const extra =
                "match" in item &&
                typeof window !== "undefined" &&
                window.location.pathname.startsWith(item.match);
              return (
                <>
                  <Icon active={isActive || extra} size={20} />
                  <span>{item.label}</span>
                </>
              );
            }}
          </NavLink>
        );
      })}
    </nav>
  );
}
