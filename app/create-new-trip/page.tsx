import React from 'react'
import ChatBox from './_components/ChatBox'
import Itinerary from './_components/Itinerary'

function CreateNewTrip() {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-5 p-10 min-h-screen bg-background'>
      <div>
        <ChatBox />     
      </div>
      <div className='bg-card border border-border rounded-lg p-6 text-foreground'>
        <Itinerary />
      </div>
    </div>
  )
}

export default CreateNewTrip