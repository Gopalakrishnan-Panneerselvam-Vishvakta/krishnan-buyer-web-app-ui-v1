import type { SVGProps } from 'react';

export type CheckoutIconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

export function checkoutIconProps({
  size = 40,
  className,
  ...rest
}: CheckoutIconProps): SVGProps<SVGSVGElement> {
  return {
    width: size,
    height: size,
    viewBox: '0 0 80 80',
    xmlns: 'http://www.w3.org/2000/svg',
    role: 'img',
    'aria-hidden': rest['aria-label'] ? undefined : true,
    className,
    ...rest,
  };
}
