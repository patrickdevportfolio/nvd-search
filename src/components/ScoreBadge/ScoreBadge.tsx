import { Chip, Stack } from '@mui/material'
import type { ScoreBadgeProps } from './ScoreBadge.types'

const severityColors: Record<string, { background: string; foreground: string }> = {
  CRITICAL: {
    background: '#ffdfde',
    foreground: '#8a2322',
  },
  HIGH: {
    background: '#ffe8d9',
    foreground: '#823b20',
  },
  MEDIUM: {
    background: '#fff1cb',
    foreground: '#614800',
  },
  LOW: {
    background: '#dff3ea',
    foreground: '#205a43',
  },
}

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
      spacing={0.75}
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
              fontWeight: 700,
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
