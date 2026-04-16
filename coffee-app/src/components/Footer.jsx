export default function Footer() {
  return (
    <footer className="bg-[#3b241c] text-white relative">

      
      <div
        className="absolute inset-0 opacity-10 bg-center bg-no-repeat bg-contain"
        style={{ backgroundImage: "url('/images/logo.png')" }}
      ></div>

      
      <div className="relative z-10 flex items-center gap-4 px-10 py-8 border-b border-white/20">
        <img src="/images/logo.png" className="w-12 h-12 object-contain" />
        <h1 className="text-3xl font-bold">PHẠM THANH VĨNH Coffee</h1>
      </div>

      
      <div className="relative z-10 grid grid-cols-4 gap-8 px-10 py-10">

        
        <div>
          <h3 className="text-lg font-semibold mb-3 text-yellow-400">
            Kết nối với chúng tôi
          </h3>

          <p className="text-sm text-gray-300 mb-4">
            Chúng tôi mang đến hương vị cà phê tuyệt vời,
            không gian ấm cúng để bạn thư giãn mỗi ngày.
          </p>

          <div className="flex gap-4 text-xl">
            <span className="hover:text-yellow-400 cursor-pointer">📘</span>
            <span className="hover:text-yellow-400 cursor-pointer">📸</span>
            <span className="hover:text-yellow-400 cursor-pointer">🎵</span>
            <span className="hover:text-yellow-400 cursor-pointer">▶️</span>
          </div>
        </div>

        
        <div>
          <h3 className="text-lg font-semibold mb-3 text-yellow-400">
            Liên hệ
          </h3>

          <p className="text-sm text-gray-300 mb-2">
            📍 25A Trần Nguyên Hãn - Nha Trang
          </p>

          <p className="text-sm text-gray-300 mb-2">
            📞 091 353 3457 - 091 425 2542
          </p>

          <p className="text-sm text-gray-300 mb-2">
            ✉️ cafe@gmail.com
          </p>

          <p className="text-sm text-gray-300">
            🌐 fb.com/cafe
          </p>
        </div>

        
        <div>
          <h3 className="text-lg font-semibold mb-3 text-yellow-400">
            Chính sách
          </h3>

          <ul className="space-y-2 text-sm text-gray-300">
            <li className="hover:text-yellow-400 cursor-pointer">Trang chủ</li>
            <li className="hover:text-yellow-400 cursor-pointer">Giới thiệu</li>
            <li className="hover:text-yellow-400 cursor-pointer">Thực đơn</li>
            <li className="hover:text-yellow-400 cursor-pointer">Tin tức</li>
            <li className="hover:text-yellow-400 cursor-pointer">Liên hệ</li>
            <li className="hover:text-yellow-400 cursor-pointer">Đặt bàn</li>
          </ul>
        </div>

        
        <div>
          <h3 className="text-lg font-semibold mb-3 text-yellow-400">
            Fanpage
          </h3>

          <div className="bg-white text-black rounded-lg p-4 shadow-md">
            <p className="font-semibold">Meta</p>
            <p className="text-sm">106 triệu người theo dõi</p>

            <button className="mt-3 bg-yellow-500 text-white px-4 py-2 rounded-full w-full hover:bg-yellow-600">
              Đặt bàn
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}