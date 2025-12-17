import Lottie from 'lottie-react'
import React from 'react'
import notfoundAnimation from '../assets/Page Not Found 404.json'
const NotFound:React.FC= () => {
  return (
      <div style={{ width: 400, margin: "auto" }}>
      <Lottie
        animationData={notfoundAnimation}
        loop
        autoplay
      />
    </div>
  )
}

export default NotFound
