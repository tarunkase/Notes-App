import { useState } from "react";
import { useEffect } from "react";


function App() {
  
  const [title, setTitle] = useState('');

  const [details, setDetails] = useState();

  // const [task, setTask] = useState([]);

  const [task, setTask] = useState(()=>{
    try {
      return JSON.parse(localStorage.getItem("notes")) || [];
    } catch {
      return[];
    }
  })

  //json.parse means json string la arr/obj chya original rupat convert karane 
  //react pahila he function run karato pratek vel jheva app new chalu hoil aani old ky notes kahi aahe ka check (try) karato nasel tr print catch return nothing


  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(task))
  }, [task]);
  //json.stringify means arr/obj la string madhe convert karane


  const submitHandler =(e)=>{
    
    e.preventDefault();
    // if (!title.trim()) return;
    //title nasel tr note add honar nahi

    if (!title.trim() || !details.trim()) {
      alert("Title and Details can't be empty!!!");
      return;
    }

    const copyTask=[...task];
    
    copyTask.push({title, details});

    setTask(copyTask);

    // console.log(copyTask)


    setTitle('');
    setDetails('');
  }
  
  const deleteNote=(idx)=>{
    const taskCopy=[...task];
    // console.log(taskCopy[idx]);

    taskCopy.splice(idx,1);
    
    setTask(taskCopy);
  }


  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e)=>{
        submitHandler(e);
      }} 
      className="gap-4 flex flex-col font-medium p-10 lg:w-1/2 ">
       
        <h1 className="font-extrabold text-4xl">Add Notes</h1>

      {/* title of the note */}
          <input 
          type='text' 
          placeholder='Enter Note Title'
          value={title}
          onChange={(e)=>{
            
            setTitle(e.target.value);
          }}
          className='px-5 py-2 border-2 rounded w-full outline-none'
          />

      {/* Details of the note */}
          <textarea 
            className='px-5 py-2 border-2 rounded w-full outline-none'
            placeholder='Enter Details...'
            value={details}
            onChange={(e)=>{
            
            setDetails(e.target.value);
          }}
            ></textarea>
          
          <button 
          className='border rounded outline-none bg-white text-black w-full px-5 py-2 active:bg-gray-400 active:scale-95 '
          >Add Notes</button>
      </form>

      <div 
      className="p-10 lg:w-1/2 lg:border-l-2" 
      id="cards">
        <h1 className="font-extrabold text-4xl">Recent Notes</h1>
          <div 
          className="flex flex-wrap gap-4 p-10 h-full items-start justify-start overflow-auto "
          id="container">
            {task.map(function(elem,idx){

              return (
                 <div key={idx} className="flex flex-col justify-between  relative w-45 min-h-32 h-auto wrap-break-word overflow-hidden rounded pt-9 pb-4 px-4 bg-cover text-black bg-[url('https://www.onlygfx.com/wp-content/uploads/2022/03/realistic-notebook-notepage-paper-background-2-cover.jpg')] ">
                        <div>  
                          <h3 className="leading-tight font-bold whitespace-normal wrap-break-word max-w-full">
                            {elem.title}</h3>
                          <p className="leading-tight text-gray-600 font-medium whitespace-normal wrap-break-word max-w-full">
                            {elem.details}</p>
                        </div>
                        <div>
                          <button
                            onClick={()=>{
                              deleteNote(idx)
                            }} 
                            className="w-full hover:bg-red-400 bg-gray-300 cursor-pointer active:scale-95 rounded-xl font-semibold hover:font-bold">
                            Delete
                          </button>
                        </div>
                </div>
              )
            }) 
            }
              
          </div>
      </div>

    </div>
  )
}

export default App
