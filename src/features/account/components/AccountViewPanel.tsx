import { AccountOrdersPanel } from '@/features/account/components/AccountOrdersPanel';
import { AccountPreferencesHub } from '@/features/account/components/AccountPreferencesHub';
import {
  isAccountPreferencesView,
  type AccountView,
  type OrdersSegment,
} from '@/features/account/config/accountViews';
import type { OrderView } from '@/lib/bff/orders/types';

export function AccountViewPanel({
  view,
  orders,
  ordersSegment = 'all',
}: {
  view: Exclude<AccountView, 'dashboard'>;
  orders: OrderView[];
  ordersSegment?: OrdersSegment;
}) {
  if (isAccountPreferencesView(view)) {
    return <AccountPreferencesHub focusSection={view} />;
  }

  if (view === 'orders') {
    return <AccountOrdersPanel orders={orders} initialSegment={ordersSegment} />;
  }

  return null;
}
