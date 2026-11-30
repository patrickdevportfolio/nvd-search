import { Box, FormControlLabel, Stack, Switch } from '@mui/material'
import { Link } from 'react-router-dom'
import { contentWidth, gutters, spacings } from '../../theme/layout'
import type { AppHeaderProps } from './AppHeader.types'

export default function AppHeader({ isDark, onThemeChange }: AppHeaderProps) {
  return (
    <Box
      component="header"
      sx={{
        bgcolor: 'surfaces.header',
        borderBottom: 1,
        borderColor: 'divider',
      }}
    >
      <Stack
        direction="row"
        sx={{
          maxWidth: contentWidth,
          mx: 'auto',
          px: gutters,
          py: spacings.md,
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Box
          component={Link}
          to="/"
          aria-label="NVD Search home"
          sx={{ display: 'inline-flex', borderRadius: 1 }}
        >
          <img
            src="/nvd-search.svg"
            width="36"
            height="36"
            alt=""
          />
        </Box>
        <FormControlLabel
          sx={{ m: spacings.none }}
          label="Dark mode"
          control={
            <Switch
              checked={isDark}
              onChange={(_, checked) => onThemeChange(checked)}
              slotProps={{ input: { role: 'switch' } }}
            />
          }
        />
      </Stack>
    </Box>
  )
}
