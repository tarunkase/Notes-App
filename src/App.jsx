import React from 'react'

function App() {
  return (
    <div className=' font-medium text-black background-black block'>
      <form>
        <input 
        type='text' 
        placeholder='Enter Note Title'
        className='border '
        />
        <textarea 
          className='col-4'
          placeholder='Enter Details...'
        />
        <button>Add Notes</button>
      </form>
    </div>
  )
}

export default App
