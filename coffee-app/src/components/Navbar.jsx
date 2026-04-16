export default function Navbar() {
  return (
    <div className="absolute top-0 w-full flex justify-between items-center px-10 py-5 text-white">

      
      <img src="/images/logo.png" className="h-12" />

     
      <div className="space-x-6 text-sm">
        <a>Trang chủ</a>
        <a>Giới thiệu</a>
        <a>Thực đơn</a>
        <a>Tin tức</a>
        <a>Liên hệ</a>

        <button className="bg-orange-500 px-4 py-2 rounded">
          Đặt bàn
        </button>
      </div>
    </div>
  );
}