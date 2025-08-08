const VideoTitle = ({ title, overview }) => {
  return (
    <div className="w-full aspect-video absolute top-0 left-0 bg-gradient-to-r from-black via-transparent to-transparent flex flex-col justify-center px-12 text-white">
      <h1 className="text-5xl font-bold mb-4 drop-shadow-lg text-red-600 font-cinzel">
        {title}
      </h1>
      <p className="text-sm max-w-xl  drop-shadow-md">{overview}</p>
    </div>
  );
};

export default VideoTitle;
