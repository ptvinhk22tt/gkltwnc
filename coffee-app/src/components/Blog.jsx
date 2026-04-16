export default function Blog() {
  return (
    <div className="grid grid-cols-2 gap-8 p-12">
      <div>
        <img src="/images/ca-phe-che-bien.jpg" className="rounded-xl shadow" />
        <h3 className="font-bold mt-3">Chế biến cà phê</h3>
        <p className="text-gray-600 text-sm">
          Cà phê sạch là cà phê nguyên chất không pha trộn thêm bất kỳ loại bột phụ gia nào.
        </p>
      </div>

      <div>
        <img src="/images/cafe-hien-nay.jpg" className="rounded-xl shadow" />
        <h3 className="font-bold mt-3">Cà phê phổ biến được ưa chuộng ở VN</h3>
        <p className="text-gray-600 text-sm">
          Điểm danh 20 loại cà phê phổ biến được ưa chuộng tại Việt Nam.
        </p>
      </div>
    </div>
  );
}