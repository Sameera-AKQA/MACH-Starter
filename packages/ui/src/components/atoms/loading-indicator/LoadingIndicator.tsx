import clsx from 'clsx'

export interface LoadingIndicatorProps {
  size?: number
  className?: string
}

export default function LoadingIndicator({ size = 100, className }: LoadingIndicatorProps): JSX.Element {
  return (
    <div className={clsx('flex items-center justify-center', className)}>
      <svg width={size} height={size} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid">
        <circle
          cx={50}
          cy={50}
          fill="none"
          stroke="#244582"
          strokeWidth={10}
          r={35}
          strokeDasharray="164.93361431346415 56.97787143782138"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            repeatCount="indefinite"
            dur="1.2s"
            values="0 50 50;360 50 50"
            keyTimes="0;1"
          />
        </circle>
      </svg>
    </div>
  )
}
