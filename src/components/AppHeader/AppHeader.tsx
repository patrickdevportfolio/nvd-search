import { appHeaderStyles } from './AppHeader.styles'
import { Box, FormControlLabel, Stack, Switch } from '@mui/material'
import { Link } from 'react-router-dom'
import { spacings } from '../../theme/layout'
import type { AppHeaderProps } from './AppHeader.types'

export default function AppHeader({ isDark, onThemeChange }: AppHeaderProps) {
  return (
    <Box
      component="header"
      sx={appHeaderStyles.header}
    >
      <Stack
        direction="row"
        sx={appHeaderStyles.content}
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
