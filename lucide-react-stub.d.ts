declare module 'lucide-react' {
  import { FC, SVGProps } from 'react';
  
  export interface IconProps extends SVGProps<SVGSVGElement> {
    size?: number | string;
    strokeWidth?: number | string;
  }
  
  export const ShoppingCart: FC<IconProps>;
  export const Star: FC<IconProps>;
  export const ArrowLeft: FC<IconProps>;
  export const Trash2: FC<IconProps>;
  export const Plus: FC<IconProps>;
  export const Minus: FC<IconProps>;
  export const ShoppingBag: FC<IconProps>;
  export const Zap: FC<IconProps>;
  export const TrendingUp: FC<IconProps>;
  export const Shield: FC<IconProps>;
  export const Package: FC<IconProps>;
}
