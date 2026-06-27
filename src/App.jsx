import React, { useState } from 'react'

const App = () => {
const [text, settext] = useState('')
const [details, setdetails] = useState('')
const [task, settask] = useState([])

  function submitHandler(e){
    e.preventDefault()
    
    const copyTask =[...task]
    copyTask.push({text,details})
    settask(copyTask)

    settext('')
    setdetails('') 
  }

  function deletNotes(idx){
  const copyTask= [...task]
  copyTask.splice(idx,1)
    settask(copyTask)
  }
  return (
    <div className='bg-gray-400  lg:flex h-screen'>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex items-start lg:w-1/2 gap-4  p-10 flex-col'>

        <h1 className='font-bold text-3xl'>Add notes Here </h1>
        <input className='border-2 w-full rounded font-medium px-5 outline-none py-2' type="text" 
        placeholder='Enter Notes Heading'
        value={text} 
        onChange={(e)=>{
          settext(e.target.value)
        }}/>

        <textarea className='border-2 w-full font-medium h-32 outline-none rounded px-5 py-2' placeholder='Write Details' name="" id=""
        value={details} 
        onChange={(e)=>{
          setdetails(e.target.value)
        }}></textarea>

        <button className='bg-black w-1/2 w-full font-medium rounded outline-none text-white px-5 py-2 active:scale-95'>Add Note</button>
      </form>

      <div className=' bg-gray-800 lg:border-l-2 lg:w-1/2 flex-wrap  p-10'>
      <h1 className='text-white text-3xl  font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap gap-5 my-5 overflow-auto h-full
        '>
       {task.map((elem,idx)=>{
        return <div key={idx} className="h-52 w-40 rounded-xl flex flex-col justify-between items-start bg-cover wrap-break-word overflow-y-auto 
        [&::-webkit-scrollbar]:hidden
        [-ms-overflow-style:'none']
        [scrollbar-width:'none'] py-6 px-4 bg-[url('data:image/png;base64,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')]">
          <div>
            <h3 className='leading-tight text-2xl font-bold'>{elem.text}</h3>
          <h4 className=' mt-4 font-semibold text-gray-600'>{elem.details}</h4>
          </div>
          <button onClick={()=>{
            deletNotes(idx)
          }} className='bg-red-400 w-full cursor-pointer active:scale-95 text-white rounded font-bold py-1'>Delete</button>

        </div>
       })}
       
        
        </div>
      </div>
    </div>
  )
}

export default App