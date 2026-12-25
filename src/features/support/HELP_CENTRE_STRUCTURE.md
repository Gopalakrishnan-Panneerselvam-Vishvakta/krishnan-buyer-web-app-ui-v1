# Help centre (`/help`) — information architecture

Single-page experience: all content expands in place via accordion + query params (`?policy=`, `?category=`, `?article=`, `?q=`). No separate article routes for reading (legacy `/help/:slug` redirects here).

## Page sections (top → bottom)

| Order | Section | Purpose |
| ----- | ------- | ------- |
| 1 | Header | Back to account help, title, lede |
| 2 | Top actions | Contact Eythal, Ask the seller |
| 3 | Search | Full-text search across articles |
| 4 | Store policies | Returns & shipping policy markdown (`?policy=`) |
| 5 | Help topics | Categories → nested articles |
| 6 | Footer | Contact links |

## Content categories (API / Mongo seed)

1. **Shopping & checkout** — PIN, cart, coupons  
2. **Orders & shipping** — track, cancel, late/missing, wrong/damaged, COD  
3. **Returns & refunds** — start return, window, refund timing, replacement, exclusions  
4. **Payments & invoices** — methods, failed payment, GST, double charge  
5. **Account & security** — password, privacy, profile, security  
6. **Sellers & marketplace** — seller vs Eythal, warranty  

Policies live under **Store policies**, not duplicate category rows.

## Source of truth

- Categories & articles: `buyer-web-app-api-local-mock` → `mongo-help-repository.ts` (upserted on mock startup)  
- Policies: content API (`returns-policy`, `shipping-policy`)  
- UI: `HelpCentreView.tsx`, `help/page.tsx`
