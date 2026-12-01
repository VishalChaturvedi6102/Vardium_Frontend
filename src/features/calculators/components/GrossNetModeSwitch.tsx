import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { LinkButton } from '@/components/common/LinkButton'
import {
  GROSS_NET_MODES,
  toGrossNetModeSearch,
} from '@/features/calculators/data/grossNetModes'
import { useGrossNetMode } from '@/features/calculators/hooks/useGrossNetMode'
import { useI18n } from '@/i18n/useI18n'

type ModeSwitchLocationState = { focusModeSwitch?: boolean } | null

// Links, not tabs: the mode is part of the URL, so it can be shared and survives a reload.
export function GrossNetModeSwitch() {
  const { modes } = useI18n().messages.calculatorPages['brutto-netto']
  const activeMode = useGrossNetMode()
  const { state } = useLocation()
  const activeLinkRef = useRef<HTMLButtonElement>(null)
  const shouldFocusActiveLink =
    (state as ModeSwitchLocationState)?.focusModeSwitch === true

  // Changing the mode remounts the page: put the keyboard focus back on the chosen mode
  useEffect(() => {
    if (shouldFocusActiveLink) activeLinkRef.current?.focus()
  }, [shouldFocusActiveLink])

  return (
    <nav aria-label={modes.label} className="mx-auto mb-6 max-w-3xl lg:mb-8">
      <ul className="flex flex-wrap justify-center gap-2">
        {GROSS_NET_MODES.map((mode) => (
          <li key={mode}>
            <LinkButton
              ref={mode === activeMode ? activeLinkRef : undefined}
              to={{ search: toGrossNetModeSearch(mode) }}
              state={{ focusModeSwitch: true } satisfies ModeSwitchLocationState}
              variant={mode === activeMode ? 'default' : 'outline'}
              aria-current={mode === activeMode ? 'page' : undefined}
              className="min-h-11 px-4"
            >
              {modes.items[mode]}
            </LinkButton>
          </li>
        ))}
      </ul>
    </nav>
  )
}
