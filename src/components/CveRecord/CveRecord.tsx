import { fontWeights } from '../../theme/typography'
import { spacings } from '../../theme/layout'
import OpenInNew from '@mui/icons-material/OpenInNew'
import { Box, Divider, Link, Paper, Stack, Typography } from '@mui/material'
import { formatDate } from '../../utils/formatDate'
import ScoreBadge from '../ScoreBadge'
import { panel } from './CveRecord.styles'
import type { CveRecordProps } from './CveRecord.types'

export default function CveRecord({ record }: CveRecordProps) {
  return (
    <Stack spacing={spacings.lg}>
      <Paper
        variant="outlined"
        sx={panel}
      >
        <Stack spacing={spacings.lg}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={spacings.md}
            sx={{ justifyContent: 'space-between', alignItems: { sm: 'center' } }}
          >
            <Typography
              component="h1"
              sx={{
                typography: 'h1',
                fontSize: { xs: '2rem', sm: '3rem' },
                overflowWrap: 'anywhere',
              }}
            >
              {record.id}
            </Typography>
            <ScoreBadge score={record.score} />
          </Stack>
          <Typography sx={{ overflowWrap: 'anywhere' }}>
            {record.description}
          </Typography>
          <Divider />
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={spacings.sm}
            sx={{ justifyContent: 'space-between' }}
          >
            <Stack
              direction="row"
              spacing={spacings.md}
              useFlexGap
              sx={{ flexWrap: 'wrap' }}
            >
              <Typography
                variant="body2"
                color="text.secondary"
              >
                Published {formatDate(record.published)}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
              >
                Updated {formatDate(record.lastModified)}
              </Typography>
            </Stack>
            <Link
              href={'https://nvd.nist.gov/vuln/detail/' + record.id}
              target="_blank"
              rel="noopener noreferrer"
              aria-description="Opens in a new tab"
              sx={{ display: 'inline-flex', gap: spacings.xs, alignItems: 'center' }}
            >
              View on NVD
              <OpenInNew
                aria-hidden="true"
                fontSize="inherit"
              />
            </Link>
          </Stack>
        </Stack>
      </Paper>
      <Paper
        component="section"
        variant="outlined"
        aria-labelledby="products-heading"
        sx={panel}
      >
        <Typography
          component="h2"
          id="products-heading"
          variant="h6"
        >
          Affected products
        </Typography>
        {record.products.length > 0 ? (
          <Stack
            component="ul"
            spacing={spacings.sm}
            sx={{ pl: spacings.xl, my: spacings.md, overflowWrap: 'anywhere' }}
          >
            {record.products.map(({ name, versions }) => (
              <Box
                component="li"
                key={JSON.stringify([name, versions])}
              >
                <Typography sx={{ fontWeight: fontWeights.semibold }}>
                  {name}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  {versions}
                </Typography>
              </Box>
            ))}
          </Stack>
        ) : (
          <Typography
            color="text.secondary"
            sx={{ mt: spacings.sm }}
          >
            NVD has no affected product information for this record.
          </Typography>
        )}
      </Paper>
      {record.score?.vector && (
        <Paper
          component="section"
          variant="outlined"
          aria-labelledby="vector-heading"
          sx={panel}
        >
          <Typography
            component="h2"
            id="vector-heading"
            variant="h6"
          >
            CVSS vector
          </Typography>
          <Typography
            component="code"
            sx={{ display: 'block', overflowWrap: 'anywhere', mt: spacings.sm }}
          >
            {record.score.vector}
          </Typography>
        </Paper>
      )}
      {record.references.length > 0 && (
        <Paper
          component="section"
          variant="outlined"
          aria-labelledby="references-heading"
          sx={panel}
        >
          <Typography
            component="h2"
            id="references-heading"
            variant="h6"
          >
            References
          </Typography>
          <Stack
            component="ul"
            spacing={spacings.sm}
            sx={{ pl: spacings.xl, my: spacings.md, overflowWrap: 'anywhere' }}
          >
            {record.references.map((url) => (
              <Box
                component="li"
                key={url}
              >
                <Link
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-description="Opens in a new tab"
                >
                  {url}
                </Link>
              </Box>
            ))}
          </Stack>
        </Paper>
      )}
    </Stack>
  )
}
