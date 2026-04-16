import Navbar from "./Navbar";

export default function Hero() {
  return (
    <div
      className="h-[550px] bg-cover bg-center relative"
      style={{ backgroundImage: "url('/images/banner.png')" }}
    >
      <Navbar />
    </div>
  );
}