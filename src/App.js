export default function ButtonVariants() {
  return (
    <div className="flex justify-center items-center h-screen">
    <div className='grid grid-cols-3 w-1/3 gap-3'>
      <button className='button-create bg-green-500 hover:bg-green-600 text-white border border-green-700 p-2 rounded'>Create</button>
      <button className='button-update bg-orange-500 hover:bg-orange-600 text-white border border-orange-700 p-2 rounded '>Update</button>
      <button className='button-delete bg-red-500 hover:bg-red-600 text-white border border-red-700 p-2 rounded'>Delete</button>
      <button className='col-span-3 justify-self-centerbutton-test bg-lime-500 hover:bg-yellow-600 active:bg-orange-400 text-white border border-lime-700 p-2 rounded'>Testing Tailwind</button>
    </div>
    </div>
  )
}
