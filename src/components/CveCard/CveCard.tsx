import { cveCardStyles } from './CveCard.styles'
import { spacings } from '../../theme/layout'
import ArrowRightAlt from '@mui/icons-material/ArrowRightAlt'
import { Chip, Link, Paper, Stack, Typography } from '@mui/material'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import { formatDate } from '../../utils/formatDate'
import ScoreBadge from '../ScoreBadge'
import type { CveCardProps } from './CveCard.types'

export default function CveCard({ record, search, onOpenDetail }: CveCardProps) {
  const { key } = useLocation()

  return (
    <Paper
      component="article"
      variant="outlined"
      sx={{ position: 'relative', p: { xs: spacings.lg, sm: spacings.xl } }}
    >
      <Stack spacing={spacings.smPlus}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={spacings.sm}
          sx={{ justifyContent: 'space-between' }}
        >
          <Typography
            component="h3"
            variant="h6"
          >
            <Link
              component={RouterLink}
              to={'/cve/' + record.id}
              state={{ search, searchLocationKey: key }}
              onClick={(event) => {
                if (
                  event.button === 0 &&
                  !event.metaKey &&
                  !event.ctrlKey &&
                  !event.shiftKey &&
                  !event.altKey
                ) {
                  onOpenDetail?.()
                }
              }}
              underline="hover"
              sx={cveCardStyles.link}
            >
              {record.id}
              <ArrowRightAlt
                aria-hidden="true"
                fontSize="small"
              />
            </Link>
          </Typography>
          <Stack
            direction="row"
            useFlexGap
            spacing={spacings.xs}
            sx={{ flexWrap: 'wrap' }}
          >
            <ScoreBadge score={record.score} />
            {record.isKnownExploited && (
              <Chip
                size="small"
                variant="outlined"
                label="Known exploited"
              />
            )}
          </Stack>
        </Stack>
        <Typography sx={cveCardStyles.description}>{record.description}</Typography>
        <Typography
          color="text.secondary"
          variant="body2"
        >
          Published {formatDate(record.published)}
        </Typography>
      </Stack>
    </Paper>
  )
}
