import ArrowRightAlt from '@mui/icons-material/ArrowRightAlt'
import { Chip, Link, Paper, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { formatDate } from '../../utils/formatDate'
import ScoreBadge from '../ScoreBadge'
import type { CveCardProps } from './CveCard.types'

export default function CveCard({ record, search }: CveCardProps) {
  return (
    <Paper
      component="article"
      variant="outlined"
      sx={{ p: { xs: 2, sm: 2.5 } }}
    >
      <Stack spacing={1.25}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1}
          sx={{ justifyContent: 'space-between' }}
        >
          <Typography
            component="h3"
            variant="h6"
          >
            <Link
              component={RouterLink}
              to={'/cve/' + record.id}
              state={{ search }}
              underline="hover"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.5,
                fontWeight: 700,
                overflowWrap: 'anywhere',
              }}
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
            spacing={0.75}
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
        <Typography
          sx={{
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            overflowWrap: 'anywhere',
          }}
        >
          {record.description}
        </Typography>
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
