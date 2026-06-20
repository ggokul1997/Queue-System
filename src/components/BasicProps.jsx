import React, { useState } from 'react'

function Button({text,color,size,onClick,disabled}) {
    return (
        <button onClick={onClick} disabled={disabled} className={`px-6 py-2 rounded-md font-medium transition-all duration-300 ${size === "small" ? "text-sm" : size === "medium" ? "text-base" : "text-lg"} ${color === "primary" ? "bg-blue-500 text-white hover:bg-blue-600" : color === "secondary" ? "bg-gray-500 text-white hover:bg-gray-600" : "bg-green-500 text-white hover:bg-green-600"} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}>
            {text}
        </button>
    )
}

function BasicProps() {

  const [clickCount, setClickCount] = useState(0);
  return (
    <div className='text-white font-medium'>
      <h2 className='text-xl font-bold mb-4'>Basic Props</h2> 
      <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptas magni ad quos minima nemo voluptatum earum incidunt nobis doloribus facere.</p>
      <div className='flex gap-4 mt-4'>
        <h3>
          Different colors: {clickCount}
        </h3>
        <div className='flex gap-4 flex-wrap'>
          <Button text="Primary" color="primary" disabled={true} onClick={() => setClickCount(clickCount + 1)} />
          <Button text="Secondary" color="secondary" size="medium" onClick={() => setClickCount(clickCount + 1)} />
          <Button text="Success" color="success" size="small" onClick={() => setClickCount(clickCount + 1)} />

        </div>
        </div>
    </div>
  )
}

export default BasicProps