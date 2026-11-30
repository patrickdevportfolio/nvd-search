import { useRef } from 'react'
import type { MouseEvent, Touch, TouchEvent } from 'react'

const minimumSwipeDistance = 60
const clickSuppressionMs = 400

export function usePageSwipe(
  page: number,
  pageCount: number,
  onPageChange: (page: number) => void,
) {
  const start = useRef<Touch>(null)
  const lastSwipe = useRef<number>(null)

  function onTouchStart(event: TouchEvent) {
    lastSwipe.current = null
    start.current = event.touches.length === 1 ? event.touches[0] : null
  }

  function onTouchCancel() {
    start.current = null
  }

  function onTouchEnd(event: TouchEvent) {
    const origin = start.current
    onTouchCancel()

    const end = event.changedTouches[0]
    if (
      !origin ||
      !end ||
      end.identifier !== origin.identifier ||
      event.touches.length
    ) {
      return
    }

    const deltaX = end.clientX - origin.clientX
    const deltaY = end.clientY - origin.clientY
    if (
      Math.abs(deltaX) < minimumSwipeDistance ||
      Math.abs(deltaX) <= Math.abs(deltaY) * 1.5
    ) {
      return
    }

    lastSwipe.current = Date.now()
    const nextPage = page + Math.sign(deltaX)
    if (nextPage >= 1 && nextPage <= pageCount) {
      onPageChange(nextPage)
    }
  }

  function onClickCapture(event: MouseEvent) {
    if (
      event.detail > 0 &&
      lastSwipe.current !== null &&
      Date.now() - lastSwipe.current < clickSuppressionMs
    ) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  return { onTouchStart, onTouchCancel, onTouchEnd, onClickCapture }
}
