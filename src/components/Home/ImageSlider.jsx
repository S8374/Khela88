import  { useEffect, useState } from 'react';
import image1 from "../../assets/en-mobile-67dd89c2abeba.webp";
import image2 from "../../assets/en-mobile-67f62edba14cb.webp";
import image3 from "../../assets/new image-3.webp";
import image4 from "../../assets/new image-4.webp";
import image5 from "../../assets/new image-5.webp";
import imageOne from "../../assets/image1.jpg";
import imageTwo from "../../assets/image2.jpg";
import imageThree from "../../assets/image3.jpg";
import imageFour from "../../assets/image4.jpg";
import imageFive from "../../assets/image6.jpg";

const ImageSlider = () => {
    const images = [image1, image2, image3, image4, image5];
      const imagesLarger = [
        imageOne,
        imageTwo,
        imageThree,
        imageFour,
        imageFive,
      ];
      const [currentIndex, setCurrentIndex] = useState(0);
      useEffect(() => {
          const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
          }, 3000); // 3 seconds interval
      
          return () => clearInterval(interval);
        }, [images.length]);
    return (
        <div className="w-full flex flex-col items-center">
        <div className="relative  w-full grid   lg:grid-cols-1 ">
          <img
            src={images[currentIndex]}
            alt=""
            className="w-full h-32 lg:hidden flex md:h-auto  "
          />
          <img
            src={imagesLarger[currentIndex]}
            alt=""
            className="w-full h-auto hidden lg:flex  "
          />

          <div className="absolute bottom-0 lg:bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-black bg-opacity-50 px-4 py-2 rounded-lg">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-1 w-1 lg:w-3 lg:h-3 rounded-full ${
                  currentIndex === index ? "bg-common-orange" : "bg-white"
                }`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    );
};

export default ImageSlider;