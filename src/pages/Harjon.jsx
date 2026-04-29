import { useState, useEffect, useRef } from 'react'
import './Harjon.css'

export default function Harjon() {
  const [isMuted, setIsMuted] = useState(true)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768)
  const videoRef = useRef(null)

  // Detect screen size
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 768)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Autoplay with sound when unmuted
  useEffect(() => {
    if (videoRef.current) {
      if (isMuted) {
        videoRef.current.play()
      } else {
        videoRef.current.play()
      }
    }
  }, [isMuted])

  const togglePlayPause = () => {
  if (videoRef.current) {
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }
}

  const videoSrc = isDesktop ? '/assets/videos/harjon-desktop.mp4' : '/assets/videos/harjon-mobile.mp4'

  return (
    <div className="harjon-page">
      <video
        ref={videoRef}
        className="harjon-video"
        autoPlay
        muted={isMuted}
        loop
        src={videoSrc}
      ></video>

      <button
        className="unmute-button"
        onClick={() => setIsMuted(!isMuted)}
        title={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? '✕' : '♪'} 
      </button>
      <button
        className="play-pause-button"
        onClick={togglePlayPause}
        title={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? '❚❚' : '▶'}
      </button>
    </div>
  )
}