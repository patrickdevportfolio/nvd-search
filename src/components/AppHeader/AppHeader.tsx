import { Box, FormControlLabel, Stack, Switch } from '@mui/material'
import { Link } from 'react-router-dom'
import { contentWidth, gutters } from '../../theme/layout'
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
          py: 1.5,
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
          sx={{ m: 0 }}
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
