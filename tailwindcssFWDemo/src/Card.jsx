function Card() {
  return (
    <div className="bg-white border-2 text-center w-1/2 border-grey-400 rounded-lg shadow-lg p-4 hover:shadow-xl transition duration-300">
      <img
        src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db"
        alt="headphones"
        className="h-40 w-40 tetx-center rounded-md mb-4"
      />
      <h2 className="text-3xl font-bold text-red-700 m-2">Card Title</h2>
      <p className="text-green-800">DEcsription about this</p>
      <button className="bg-blue-500 text-white p-3 mt-3 rounded-lg border-0 hover:bg-blue-300">Check Now</button>
    </div>
  );
}
export default Card;
