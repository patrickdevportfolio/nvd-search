const dateFormatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeZone: 'UTC',
})

export function formatDate(value: string) {
  const date = new Date(value.slice(0, 10))

  if (Number.isNaN(date.valueOf())) {
    return 'Unknown date'
  }

  return dateFormatter.format(date)
}
