import Card from "./Card"
function App()
{
  return(

    <div className="container  mx-auto p-4">
      <h1 className="text-5xl text-pink-600 text-center mb-3">Welcome to tailwind CSS Demo</h1>
     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card />
      <Card />
      </div>
    </div>
  )
}
export default App