import React from 'react'


function Card({title="No Title", children}){
  return(
    <div className='bg-gray-700 p-4 rounded-lg text-white hover:bg-gray-500 transition-colors '>
      <h3 className='text-lg font-bold mb-2 flex justify-center'>{title}</h3>
      {children}
    </div>
  )
}

function ChildrenProps() {
  return (
    <div className = "bg-gray-700 p-6 rounded-lg text-white mx-auto max-w-lg">
      <Card title="Card with Children">
        <p>This is a card component that accepts children props. You can put any content inside this card, and it will be rendered here.</p>
      </Card>
    </div>
  )
}

export default ChildrenProps