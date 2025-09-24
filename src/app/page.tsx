import React from "react";
import Image from "next/image";

const Home = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between border p-6 rounded-lg shadow">
      {/* Text Left */}
      <div className="md:w-1/2">
        <h1 className="text-3xl font-bold mb-4">High-Speed WiFi Router</h1>
        <p>
          Get the fastest internet experience with our latest WiFi router.
          Perfect for home and office use.
        </p>
        <p className="text-blue-600 font-bold mt-3 text-xl">$120</p>
      </div>

      {/* Image Right */}
      <div className="md:w-1/2 flex justify-center mt-6 md:mt-0">
        <Image
          src="/wifi.jpeg"   // public folder
          alt="WiFi Router"
          width={400}
          height={300}
          className="rounded-lg shadow"
        />
      </div>
    </div>
  );
};

export default Home;
