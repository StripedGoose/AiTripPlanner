import React from 'react'

export const SelectBudgetOptions = [
    {
      id: 1,
      title: 'Cheap',
      desc: 'Stay conscious of costs',
      icon: '██',
      color: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
    },
    {
      id: 2,
      title: 'Moderate',
      desc: 'Keep cost on the average side',
      icon: '██',
      color: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400'
    },
    {
      id: 3,
      title: 'Luxury',
      desc: "Don't worry about cost",
      icon: '██',
      color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400'
    }
  ];

function BudgetUI({onSelectedOption}:any) {
  return (
    <div className='grid grid-cols-2 md:grid-cols-4 gap-2 items-center mt-1'>{SelectBudgetOptions.map((item, index) => (
        <div key={index} className={`p-3 border border-border rounded-2xl bg-card hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors ${item.color}`}
        onClick={() => onSelectedOption(item.title + ":" + item.desc)}>
            <h2 className='text-foreground'>{item.icon}</h2>
            <p className='text-foreground'>{item.title}</p>
        </div>
    ))}</div>
  )
}

export default BudgetUI