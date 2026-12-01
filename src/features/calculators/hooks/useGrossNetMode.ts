import { useSearchParams } from 'react-router'
import {
  GROSS_NET_MODE_PARAM,
  parseGrossNetMode,
  type GrossNetMode,
} from '@/features/calculators/data/grossNetModes'

// Active mode from the URL (?modus=…)
export function useGrossNetMode(): GrossNetMode {
  const [searchParams] = useSearchParams()
  return parseGrossNetMode(searchParams.get(GROSS_NET_MODE_PARAM))
}
