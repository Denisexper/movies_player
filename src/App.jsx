import React from 'react'
import ReactPlayer from "react-player"

const App = () => {

  return (
    
    <div>
      <ReactPlayer src='https://www.youtube.com/watch?v=LXb3EKWsInQ'
        controls
        loop
      />
    </div> 

  )
}

export default App
