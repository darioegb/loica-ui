import type { ReactNode } from 'react'

const strokeProps = {
  'aria-hidden': true,
  fill: 'none',
  focusable: 'false',
  height: '1em',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
  width: '1em',
} as const

export function CloseIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function ChevronDownIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function CheckIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="3">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export function EyeIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

export function EyeOffIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <path d="M10.7 5.1A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-2.7 3.6M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a10 10 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18" />
    </svg>
  )
}

export function PlusIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function MinusIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <path d="M5 12h14" />
    </svg>
  )
}

export function MenuIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}

export function ChevronUpIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <path d="m18 15-6-6-6 6" />
    </svg>
  )
}

export function ChevronLeftIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <path d="m15 6-6 6 6 6" />
    </svg>
  )
}

export function ChevronRightIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <path d="m9 6 6 6-6 6" />
    </svg>
  )
}

export function ChevronsLeftIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <path d="m11 17-5-5 5-5M18 17l-5-5 5-5" />
    </svg>
  )
}

export function ChevronsRightIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <path d="m6 17 5-5-5-5M13 17l5-5-5-5" />
    </svg>
  )
}

export function PlayIcon(): ReactNode {
  return (
    <svg {...strokeProps} fill="currentColor" strokeWidth="2">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

export function PauseIcon(): ReactNode {
  return (
    <svg {...strokeProps} fill="currentColor" strokeWidth="2">
      <path d="M7 5h3v14H7zM14 5h3v14h-3z" />
    </svg>
  )
}

export function UserIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  )
}

export function ClockIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

export function CalendarIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <rect height="18" rx="2" width="18" x="3" y="4" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  )
}

export function UploadIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
    </svg>
  )
}

export function EyeDropperIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <path d="m2 22 1-1h3l9-9" />
      <path d="M3 21v-3l9-9" />
      <path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z" />
    </svg>
  )
}

export function GripIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2.5">
      <path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" />
    </svg>
  )
}

export function PencilIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4zM13.5 6.5l4 4" />
    </svg>
  )
}

export function TrashIcon(): ReactNode {
  return (
    <svg {...strokeProps} strokeWidth="2">
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
    </svg>
  )
}
