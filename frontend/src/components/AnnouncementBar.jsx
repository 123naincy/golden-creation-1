export const ANNOUNCEMENT_TEXT =
  "ORDERS UP TO ₹999 — ₹99 DELIVERY CHARGES (ADDITIONAL LOGISTICS CHARGES MAY APPLY) | ₹1,000–₹3,000 — FREE DELIVERY, COD / PARTIAL COD / ONLINE PAYMENT | ₹3,001 ONWARDS — FREE DELIVERY, NO FULL COD, PARTIAL COD OR ONLINE PAYMENT, EXTRA 3% DISCOUNT ON FULLY PREPAID ORDERS. TERMS & DELIVERY ELIGIBILITY APPLY.";

export default function AnnouncementBar() {
  return (
    <div className="announcement-bar" role="region" aria-label="Store announcement">
      <div className="announcement-track">
        <p>{ANNOUNCEMENT_TEXT}</p>
        <p aria-hidden="true">{ANNOUNCEMENT_TEXT}</p>
      </div>
    </div>
  );
}
