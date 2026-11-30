import SearchIcon from '@mui/icons-material/Search'
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import type { SearchQuery } from '../../api/nvd.types'
import type { SearchFormProps } from './SearchForm.types'

export default function SearchForm({ value, onChange, onSubmit }: SearchFormProps) {
  return (
    <Paper
      component="form"
      role="search"
      aria-label="Search vulnerabilities"
      onSubmit={onSubmit}
      variant="outlined"
      sx={{ p: { xs: 2, sm: 3 } }}
    >
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1.5}
      >
        <TextField
          fullWidth
          type="search"
          label="Keyword"
          placeholder="e.g. Microsoft"
          autoComplete="off"
          value={value.q}
          onChange={(event) => onChange({ q: event.target.value })}
          slotProps={{ inputLabel: { shrink: true } }}
        />
        <Button
          type="submit"
          variant="contained"
          startIcon={<SearchIcon />}
          sx={{ minWidth: 120, minHeight: 48 }}
        >
          Search
        </Button>
      </Stack>
      <Box
        sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center', mt: 2 }}
      >
        <Tooltip
          title="Show CVEs whose CVSS v3 severity matches the selected level."
          describeChild
        >
          <FormControl
            size="small"
            sx={{ width: { xs: '100%', sm: 180 } }}
          >
            <InputLabel
              id="severity-label"
              shrink
            >
              CVSS v3 severity
            </InputLabel>
            <Select
              displayEmpty
              labelId="severity-label"
              label="CVSS v3 severity"
              value={value.severity}
              onChange={(event) =>
                onChange({ severity: event.target.value as SearchQuery['severity'] })
              }
            >
              <MenuItem value="">Any severity</MenuItem>
              <MenuItem value="CRITICAL">Critical</MenuItem>
              <MenuItem value="HIGH">High</MenuItem>
              <MenuItem value="MEDIUM">Medium</MenuItem>
              <MenuItem value="LOW">Low</MenuItem>
            </Select>
          </FormControl>
        </Tooltip>
        <Tooltip
          title="Only show CVEs included in CISA's Known Exploited Vulnerabilities (KEV) catalog."
          describeChild
        >
          <FormControlLabel
            sx={{ mx: 0 }}
            label="Known exploited only"
            control={
              <Checkbox
                checked={value.isKevOnly}
                onChange={(_, isKevOnly) => onChange({ isKevOnly })}
              />
            }
          />
        </Tooltip>
        <Tooltip
          title="For multiple words, require the exact phrase in a CVE description. A single word can still match words that start with it, as defined by NVD search."
          describeChild
        >
          <FormControlLabel
            sx={{ mx: 0 }}
            label="Exact phrase"
            control={
              <Checkbox
                checked={value.isExact}
                onChange={(_, isExact) => onChange({ isExact })}
                slotProps={{ input: { 'aria-describedby': 'exact-phrase-help' } }}
              />
            }
          />
        </Tooltip>
      </Box>
      <Typography
        id="exact-phrase-help"
        variant="body2"
        color="text.secondary"
        sx={{ mt: 0.75 }}
      >
        Exact phrase applies to multiple words, such as “Microsoft Outlook”. NVD search
        may still match word prefixes for a single keyword.
      </Typography>
    </Paper>
  )
}
