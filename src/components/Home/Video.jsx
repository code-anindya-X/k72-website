import React from 'react'
import videoSrc from '../../assets/83c745cf.mp4'

const Video = () => {
  return (
    <div className='h-full w-full'>
      <video className='h-full w-full object-cover' autoPlay muted loop playsInline src={videoSrc} />
    </div>
  )
}

export default Video
