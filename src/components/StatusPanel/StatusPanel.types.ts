export type StatusPanelProps = {
  kind: 'intro' | 'empty' | 'error'
  title: string
  message: string
  onRetry?: () => void
  retryLabel?: string
}
