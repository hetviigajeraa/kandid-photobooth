import { useCallback, useEffect, useRef, useState } from 'react'

export type CameraState = 'idle' | 'requesting' | 'live' | 'denied' | 'unavailable'

export function useCamera() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const stream = useRef<MediaStream | null>(null)
  const request = useRef(0)
  const [state, setState] = useState<CameraState>('idle')

  const release = useCallback(() => {
    request.current++
    stream.current?.getTracks().forEach((t) => t.stop())
    stream.current = null
    if (videoRef.current) videoRef.current.srcObject = null
  }, [])

  const stop = useCallback(() => { release(); setState('idle') }, [release])

  const start = useCallback(async () => {
    release()
    if (!navigator.mediaDevices?.getUserMedia) return setState('unavailable')
    const id = request.current
    setState('requesting')
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1920 }, height: { ideal: 1440 } }, audio: false })
      // the visitor may have left or cancelled while the permission prompt was open
      if (id !== request.current || !videoRef.current) return s.getTracks().forEach((t) => t.stop())
      stream.current = s
      videoRef.current.srcObject = s
      await videoRef.current.play()
      setState('live')
    } catch (e) {
      if (id !== request.current) return
      setState((e as DOMException).name === 'NotAllowedError' ? 'denied' : 'unavailable')
    }
  }, [release])

  useEffect(() => release, [release])

  return { videoRef, state, start, stop }
}
