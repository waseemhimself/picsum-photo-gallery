export default function PhotoCard({ photo, favourites, dispatch }) {

  const isFav = favourites.includes(photo.id);

  const toggleFavourite = () => {
    dispatch({
      type: "TOGGLE_FAV",
      payload: photo.id
    });
  };

  return (

    <div className="border rounded shadow overflow-hidden">

      <img
        src={photo.download_url}
        alt={photo.author}
        className="w-full h-48 object-cover"
      />

      <div className="flex justify-between p-3">

        <p className="text-sm">{photo.author}</p>

        <button onClick={toggleFavourite}>
          {isFav ? "❤️" : "🤍"}
        </button>

      </div>

    </div>

  );
}