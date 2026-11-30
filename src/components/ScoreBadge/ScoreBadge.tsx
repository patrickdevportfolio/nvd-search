import { fontWeights } from '../../theme/typography'
import { spacings } from '../../theme/layout'
import { Chip, Stack } from '@mui/material'
import { severityColors } from '../../theme/palettes'
import type { ScoreBadgeProps } from './ScoreBadge.types'

export default function ScoreBadge({ score }: ScoreBadgeProps) {
  if (!score) {
    return (
      <Chip
        size="small"
        variant="outlined"
        label="Not scored"
      />
    )
  }

  const severity = score.severity?.toUpperCase()
  const tone = severity ? severityColors[severity] : undefined
  const label = severity && severity[0] + severity.slice(1).toLowerCase()

  return (
    <Stack
      direction="row"
      useFlexGap
      spacing={spacings.xs}
      sx={{ flexWrap: 'wrap' }}
    >
      {label && (
        <Chip
          size="small"
          label={label}
          sx={
            tone && {
              bgcolor: tone.background,
              color: tone.foreground,
              fontWeight: fontWeights.bold,
            }
          }
        />
      )}
      <Chip
        size="small"
        variant="outlined"
        label={'CVSS ' + score.version + ' · ' + score.value.toFixed(1)}
      />
    </Stack>
  )
}
