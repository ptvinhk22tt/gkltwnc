export default function Gallery() {
  return (
    <div className="grid grid-cols-3 gap-5 p-10">

      <div className="col-span-2 h-[420px]">
        <img
          src="/images/anh-cafe-1.png"
          className="w-full h-full object-cover rounded-xl shadow-md"
        />
      </div>

      <div className="grid grid-rows-2 gap-5 h-[420px]">
        <img
          src="/images/anh-cafe-2.png"
          className="w-full h-full object-cover rounded-xl shadow-md"
        />
        <img
          src="/images/anh-cafe-3.png"
          className="w-full h-full object-cover rounded-xl shadow-md"
        />
      </div>

    </div>
  );
}