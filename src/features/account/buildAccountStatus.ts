export type AccountStatusTone = 'attention' | 'clear' | 'positive';

export type AccountStatusLaneId = 'shipment' | 'returns' | 'priceDrops' | 'needsAction';

export type AccountStatusLane = {
  id: AccountStatusLaneId;
  tone: AccountStatusTone;
  /** Short tile title — always present so layout stays stable. */
  title: string;
  /** Primary scannable value (count, ETA, or calm label). */
  metric: string;
  /** Supporting line under the metric. */
  detail: string;
  href: string;
  /** Numeric count for badges / motion; 0 when clear. */
  count: number;
  /** Active shipment order id when this lane is shipment + attention. */
  orderId?: string;
};

export type AccountStatus = {
  /** Always four lanes in fixed order — never omit empty lanes. */
  lanes: [
    AccountStatusLane,
    AccountStatusLane,
    AccountStatusLane,
    AccountStatusLane,
  ];
  needsAttentionCount: number;
  /** One-line status for greeting / Deck header. */
  summaryLine: string;
};

export type AccountGreeting = {
  firstName: string;
  /** Time-of-day phrase, e.g. "Good afternoon". */
  salutation: string;
  /** "Good afternoon, Maya" */
  headline: string;
};

/** Pre-resolved inputs so this module stays free of runtime BFF imports (testable via node:test). */
export type AccountStatusInput = {
  activeOrder: {
    id: string;
    statusLabel: string;
    deliveryMessage: string;
    title: string;
  } | null;
  openReturns: Array<{ productTitle: string | null }>;
  priceDropTitles: string[];
  wishlistCount: number;
  awaitingCancellationCount: number;
  cancelledOrderCount: number;
};

const ORDERS_HREF = '/account?view=orders';
const RETURNS_HREF = '/account?view=orders&segment=returns';
const AWAITING_CANCEL_HREF = '/account?view=orders&segment=awaiting-cancellation';
const WISHLIST_HREF = '/account?view=wishlist';
const DASHBOARD_HREF = '/account';

/**
 * Pure account "Flight Deck" status model.
 * Always returns four lanes (all-clear when empty) so Phase 2 UI layout stays stable.
 */
export function buildAccountStatus(input: AccountStatusInput): AccountStatus {
  const shipment = buildShipmentLane(input.activeOrder);
  const returnsLane = buildReturnsLane(input.openReturns);
  const priceDrops = buildPriceDropsLane(input.priceDropTitles, input.wishlistCount);
  const needsAction = buildNeedsActionLane(
    input.awaitingCancellationCount,
    input.cancelledOrderCount,
  );

  const lanes: AccountStatus['lanes'] = [shipment, returnsLane, priceDrops, needsAction];
  const needsAttentionCount = lanes.filter((lane) => lane.tone === 'attention').length;

  return {
    lanes,
    needsAttentionCount,
    summaryLine: buildSummaryLine(lanes, needsAttentionCount),
  };
}

/** Time-of-day + first-name greeting for the hybrid Status Deck header. */
export function buildAccountGreeting(
  displayName: string,
  now: Date = new Date(),
): AccountGreeting {
  const firstName = displayName.trim().split(/\s+/)[0] || 'there';
  const salutation = timeOfDaySalutation(now);
  return {
    firstName,
    salutation,
    headline: `${salutation}, ${firstName}`,
  };
}

function buildShipmentLane(
  active: AccountStatusInput['activeOrder'],
): AccountStatusLane {
  if (!active) {
    return {
      id: 'shipment',
      tone: 'clear',
      title: 'Shipments',
      metric: 'All clear',
      detail: 'Nothing on the move — enjoy the calm',
      href: ORDERS_HREF,
      count: 0,
    };
  }

  return {
    id: 'shipment',
    tone: 'attention',
    title: 'In transit',
    metric: active.statusLabel,
    detail: active.deliveryMessage || active.title,
    href: `/account/orders/${active.id}`,
    count: 1,
    orderId: active.id,
  };
}

function buildReturnsLane(
  openReturns: AccountStatusInput['openReturns'],
): AccountStatusLane {
  const openCount = openReturns.length;
  if (openCount === 0) {
    return {
      id: 'returns',
      tone: 'clear',
      title: 'Returns',
      metric: 'All clear',
      detail: 'No returns open — nice',
      href: RETURNS_HREF,
      count: 0,
    };
  }

  const latest = openReturns[0];
  const detail =
    openCount === 1 && latest?.productTitle
      ? latest.productTitle
      : `${openCount} return${openCount === 1 ? '' : 's'} in progress`;

  return {
    id: 'returns',
    tone: 'attention',
    title: 'Returns',
    metric: String(openCount),
    detail,
    href: RETURNS_HREF,
    count: openCount,
  };
}

function buildPriceDropsLane(
  priceDropTitles: string[],
  wishlistCount: number,
): AccountStatusLane {
  if (priceDropTitles.length === 0) {
    return {
      id: 'priceDrops',
      tone: 'clear',
      title: 'Price drops',
      metric: 'None now',
      detail:
        wishlistCount === 0
          ? 'Save items to watch prices'
          : 'Your saved items are holding steady',
      href: WISHLIST_HREF,
      count: 0,
    };
  }

  return {
    id: 'priceDrops',
    tone: 'positive',
    title: 'Price drops',
    metric: String(priceDropTitles.length),
    detail:
      priceDropTitles.length === 1
        ? `${priceDropTitles[0]} dropped`
        : `${priceDropTitles.length} saved items cost less now`,
    href: WISHLIST_HREF,
    count: priceDropTitles.length,
  };
}

function buildNeedsActionLane(
  awaitingCancel: number,
  cancelled: number,
): AccountStatusLane {
  if (awaitingCancel === 0) {
    return {
      id: 'needsAction',
      tone: 'clear',
      title: 'Needs you',
      metric: 'Caught up',
      detail:
        cancelled > 0
          ? 'No open actions on your account'
          : "You're all caught up",
      href: DASHBOARD_HREF,
      count: 0,
    };
  }

  return {
    id: 'needsAction',
    tone: 'attention',
    title: 'Needs you',
    metric: String(awaitingCancel),
    detail: `${awaitingCancel} cancellation${awaitingCancel === 1 ? '' : 's'} pending`,
    href: AWAITING_CANCEL_HREF,
    count: awaitingCancel,
  };
}

function buildSummaryLine(
  lanes: AccountStatus['lanes'],
  needsAttentionCount: number,
): string {
  if (needsAttentionCount === 0) {
    const drops = lanes.find((lane) => lane.id === 'priceDrops');
    if (drops && drops.count > 0) {
      return drops.count === 1
        ? 'One price drop waiting on your wishlist'
        : `${drops.count} price drops waiting on your wishlist`;
    }
    return 'Everything looks settled — nice work';
  }

  const bits: string[] = [];
  for (const lane of lanes) {
    if (lane.tone !== 'attention') continue;
    if (lane.id === 'shipment') bits.push('1 shipment in progress');
    if (lane.id === 'returns') {
      bits.push(`${lane.count} open return${lane.count === 1 ? '' : 's'}`);
    }
    if (lane.id === 'needsAction') bits.push(lane.detail);
  }

  if (bits.length === 0) return 'A few things need a quick look';
  if (bits.length === 1) return bits[0]!;
  if (bits.length === 2) return `${bits[0]} · ${bits[1]}`;
  return `${bits[0]} · ${bits[1]} · +${bits.length - 2} more`;
}

function timeOfDaySalutation(now: Date): string {
  const hour = now.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}
