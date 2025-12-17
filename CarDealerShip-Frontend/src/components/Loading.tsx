import Lottie from 'lottie-react'
import React from 'react'
import carAnimation from '../assets/Searching Lottie.json'
const Loading:React.FC= () => {
  return (
      <div style={{ width: 200, margin: "auto" }}>
      <Lottie
        animationData={carAnimation}
        loop
        autoplay
      />
    </div>
  )
}

export default Loading
