import React , {useState} from 'react'

const App = () => {
  
  const [title,setTitle]=useState('');
  const [details,setDetails]=useState('');
  const [task,setTask]=useState([]);

  const submitHandler = (e)=>{
    e.preventDefault();
    console.log(title,details);

    const copyTask=[...task];

    copyTask.push({title,details});

    setTask(copyTask);

    setTitle('');
    setDetails('');
  };

    const deleteNode=(idx)=>{
      const copyTask=[...task];
    
      copyTask.splice(idx,1);
      setTask(copyTask);
    
  };

  return (
    <div className='h-screen lg:flex '>
      <form onSubmit={(e)=>{
        submitHandler(e);
        }} 
        action="" className='flex flex-col items-start gap-4 lg:w-1/2   p-15 '>
         <h1 className="text-xxl font-bold">Add Notes</h1>
        <input type="text" 
        placeholder="Enter Your Task Heading" 
        className='px-5 py-2 border-4 rounded w-full outline-none'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value);
        }}
        />

        <textarea
         type="text"
         placeholder="Enter Your Task"
         className='  w-1/2 px-5 py-2 h-30 border-2 rounded w-full outline-none'
         value={details}
         onChange={(e)=>{
          setDetails(e.target.value);
        }}
        />

        <button className='bg-black px-5 py-2 active:scale-95 rounded border-2 text-white '>
         Add Notes
        </button>

      </form>
      <div className=' lg:w-1/2 p-10 border-l-3 h-screen'>
          <h1 className='text-xl font-bold'>Your Notes</h1>
        <div className='flex flex-wrap items-start gap-5 mt-5 h-full overflow-auto'>
          {task.map(function(elem, idx) {
  return (
    <div
      key={idx}
      className="w-56 min-h-50 rounded-2xl bg-zinc-900 text-white p-4 shadow-lg border border-zinc-700 "
    >
      <h3 className="leading-tight font-bold text-lg text-white">
        {elem.title}
      </h3>

      <p className="mt-2 text-sm text-gray-300 leading-relaxed break-words">
        {elem.details}
      </p>
      <button onClick={()=>{
        deleteNode(idx)
      }}
      
      className="mt-4 bg-red-500 hover:bg-red-600 px-3 py-1 rounded-lg text-sm font-semibold">Delete </button>
    </div>
  );
          })}
      </div>
    </div>
  </div>

  )}

export default App
