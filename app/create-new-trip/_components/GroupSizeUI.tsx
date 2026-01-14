import React from 'react'

export const SelectTravelesList = [
    {
      id: 1,
      title: 'Just Me',
      desc: 'A sole travels in exploration',
      icon: 'X',
      people: '1'
    },
    {
      id: 2,
      title: 'A Couple',
      desc: 'Two travels in tandem',
      icon: 'A',
      people: '2 People'
    },
    {
      id: 3,
      title: 'Family',
      desc: 'A group of fun loving adv',
      icon: '🚠',
      people: '3 to 5 People'
    },
    {
      id: 4,
      title: 'Friends',
      desc: 'A bunch of thrill-seekers',
      icon: '🚠',
      people: '5 to 10 People'
    }
  ];

function GroupSizeUI({onSelectedOption}:any) {
  return (
    <div className='grid grid-cols-2 md:grid-cols-4 gap-2 items-center mt-1'>{SelectTravelesList.map((item, index) => (
        <div key={index} className='p-3 border border-border rounded-2xl bg-card hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors text-foreground'
        onClick={() => onSelectedOption(item.title + ":" + item.people)}>
            <h2 className='text-foreground'>{item.icon}</h2>
            <p className='text-foreground'>{item.title}</p>
        </div>
    ))}</div>
  )
}

export default GroupSizeUI