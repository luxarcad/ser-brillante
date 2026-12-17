import * as React from 'react'
import { cn } from '@/lib/utils'

export interface SocialItem {
  href: string
  ariaLabel: string
  tooltip: string
  svgUrl: string
  color: string
}

export interface SocialTooltipProps extends React.HTMLAttributes<HTMLUListElement> {
  items: SocialItem[]
}

const SocialTooltip = React.forwardRef<HTMLUListElement, SocialTooltipProps>(
  ({ className, items, ...props }, ref) => (
    <ul ref={ref} className={cn('social-tooltip', className)} {...props}>
      {items.map((item, index) => (
        <li key={item.href} className="social-tooltip-item" style={{ '--social-color': item.color } as React.CSSProperties}>
          <a href={item.href} aria-label={item.ariaLabel} aria-describedby={`social-tooltip-${index}`} className="social-tooltip-link" target="_blank" rel="noopener noreferrer">
            <span className="social-tooltip-fill" aria-hidden="true" />
            <img src={item.svgUrl} alt="" aria-hidden="true" />
          </a>
          <span className="social-tooltip-label" id={`social-tooltip-${index}`} role="tooltip">{item.tooltip}</span>
        </li>
      ))}
    </ul>
  ),
)

SocialTooltip.displayName = 'SocialTooltip'

export { SocialTooltip }
export default SocialTooltip
