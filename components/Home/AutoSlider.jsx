// "use client"; // Required for Next.js client components

// import { useState, useEffect, useRef } from "react";
// import { useTheme } from "@/context/ThemeContext";
// import { motion } from "framer-motion";
// import Image from "next/image";

// // Define image URLs from the public folder.
// const light_images = [
//   "/assets/images/auto_slides/light_slide1.png",
//   "/assets/images/auto_slides/light_slide2.png",
//   "/assets/images/auto_slides/light_slide3.png",
//   "/assets/images/auto_slides/light_slide4.png",
//   "/assets/images/auto_slides/light_slide5.png",
//   "/assets/images/auto_slides/light_slide6.png",
//   "/assets/images/auto_slides/light_slide7.png",
// ];

// const dark_images = [
//   "/assets/images/auto_slides/dark_slide1.png",
//   "/assets/images/auto_slides/dark_slide2.png",
//   "/assets/images/auto_slides/dark_slide3.png",
//   "/assets/images/auto_slides/dark_slide4.png",
//   "/assets/images/auto_slides/dark_slide5.png",
//   "/assets/images/auto_slides/dark_slide6.png",
//   "/assets/images/auto_slides/dark_slide7.png",
// ];

// // Function to get image dimensions (important for Next.js Image)
// // const getImageDimensions = (src) => {
// //   return new Promise((resolve, reject) => {
// //     const img = new window.Image();
// //     img.onload = () => {
// //       resolve({ width: img.width, height: img.height });
// //     };
// //     img.onerror = (error) => {
// //       reject(error);
// //     };
// //     img.src = src;
// //   });
// // };


// const AutoSlider = () => {
//   const { theme } = useTheme();
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const containerRef = useRef(null);
//   // const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 }); // Store dimensions
//   // const [isLoading, setIsLoading] = useState(true); // Add loading state


//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
//     }, 4000);

//     return () => clearInterval(interval);
//   }, []);


//   // Get initial image dimensions on mount.  Crucial for the current image.
//   // useEffect(() => {
//   //   const getDimensions = async () => {
//   //     setIsLoading(true); // Set loading to true before fetching
//   //     try {
//   //       const dimensions = await getImageDimensions(images[currentIndex]);
//   //       setImageDimensions(dimensions);
//   //     } catch (error) {
//   //       console.error("Error getting image dimensions:", error);
//   //       // Handle error (e.g., set default dimensions, display a placeholder)
//   //     } finally {
//   //       setIsLoading(false); // Set loading to false after fetching (or error)
//   //     }
//   //   };

//   //   getDimensions();
//   // }, [currentIndex]); //Re-run when the current image changes

//   return (
//     <div
//       ref={containerRef}
//       className="relative mx-auto overflow-hidden w-full flex justify-center"
//     >
//       <div className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[90vh] flex items-center justify-center">
//         <div className="relative w-full h-full flex items-center justify-center">
//           {/* Previous Image */}
//           <div className="absolute left-0 w-[50%] flex items-center justify-end overflow-hidden">
//             <Image
//               src={
//                 images[(currentIndex - 1 + images.length) % images.length]
//               }
//               alt="Previous Slide"
//               width={900}  // Adjust as needed
//               height={250} // Adjust as needed
//               className="object-cover rounded-lg"
//               style={{
//                 transform: "translateX(-80%)",
//                 opacity: 0.5,
//               }}
//             />
//           </div>

//           {/* Current Image */}
//           {/* <motion.div
//             key={currentIndex}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.5 }}
//             className="relative w-[85%] md:w-[80%] lg:w-[75%] h-72 sm:h-96 md:h-full flex items-center justify-center z-10"
//           >
//             {isLoading ? (  // Conditional rendering based on loading state
//               <div></div> // Or a placeholder image
//             ) : imageDimensions.width > 0 && imageDimensions.height > 0 ? (
//               <Image
//                 src={images[currentIndex]}
//                 alt="Current Slide"
//                 width={imageDimensions.width}
//                 height={imageDimensions.height}
//                 style={{ maxWidth: '100%', height: 'auto' }}
//                 className={`rounded-xl border-[0.3px] border-purple-200 object-contain ${theme === "light"
//                     ? "shadow-md shadow-purple-200 md:shadow-[0px_0px_44px_-2px_#e5c9ff]"
//                     : "shadow-[0px_0px_25px_0px_#ae63f2]"
//                   }`}
//               />
//             ) : (
//               <div>Error loading image</div> // Handle potential errors
//             )}
//           </motion.div> */}

//           <motion.div
//             key={currentIndex}
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.5 }}
//             className="relative w-[85%] md:w-[80%] lg:w-[75%] aspect-[4/3] flex items-center justify z-10"
//           >
//               <Image
//                 src={images[currentIndex]}
//                 alt="Current Slide"
//                 fill
//                 sizes="(max-width: 768px) 85vw, (max-width: 1024px) 80vw, 75vw"
//                 priority
//                 className={`rounded-xl object-contain`}
//               />
//           </motion.div>


//           {/* Next Image */}
//           <div className="absolute right-0 w-[50%] h-full flex items-center justify-start overflow-hidden">
//             <Image
//               src={images[(currentIndex + 1) % images.length]}
//               alt="Next Slide"
//               width={900}  // Adjust as needed
//               height={250} // Adjust as needed
//               className="object-cover rounded-lg"
//               style={{
//                 transform: "translateX(80%)",
//                 opacity: 0.5,
//               }}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AutoSlider;



"use client";

import { useState, useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";
import { motion } from "framer-motion";
import Image from "next/image";

// Define image URLs from the public folder.
const light_images = [
  "/assets/images/auto_slides/light_slide1.png",
  "/assets/images/auto_slides/light_slide2.png",
  "/assets/images/auto_slides/light_slide3.png",
  "/assets/images/auto_slides/light_slide4.png",
  "/assets/images/auto_slides/light_slide5.png",
  "/assets/images/auto_slides/light_slide6.png",
  "/assets/images/auto_slides/light_slide7.png",
];

const dark_images = [
  "/assets/images/auto_slides/dark_slide1.png",
  "/assets/images/auto_slides/dark_slide2.png",
  "/assets/images/auto_slides/dark_slide3.png",
  "/assets/images/auto_slides/dark_slide4.png",
  "/assets/images/auto_slides/dark_slide5.png",
  "/assets/images/auto_slides/dark_slide6.png",
  "/assets/images/auto_slides/dark_slide7.png",
];

const AutoSlider = () => {
  const { theme } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);

  // Reverse logic: use dark images in light theme and vice versa
  const images = theme === "light" ? dark_images : light_images;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto overflow-hidden w-full flex justify-center"
    >
      <div className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[90vh] flex items-center justify-center">
        <div className="relative w-full h-full flex items-center justify-center">

          {/* Previous Image */}
          <div className="absolute left-0 w-[50%] flex items-center justify-end overflow-hidden">
            <Image
              src={images[(currentIndex - 1 + images.length) % images.length]}
              alt="Previous Slide"
              width={900}
              height={250}
              className="object-cover rounded-lg"
              style={{
                transform: "translateX(-80%)",
                opacity: 0.8,
              }}
            />
          </div>

          {/* Current Image */}
          <motion.div
            key={`${theme}-${currentIndex}`} // Forces re-render when theme changes
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative w-[85%] md:w-[80%] lg:w-[75%] aspect-[4/3] flex items-center justify-center z-10"
          >
            <div className="relative w-full h-full">
              <Image
                src={images[currentIndex]}
                alt="Current Slide"
                fill
                sizes="(max-width: 768px) 85vw, (max-width: 1024px) 80vw, 75vw"
                priority
                className="rounded-xl object-contain"
              />
            </div>
          </motion.div>

          {/* Next Image */}
          <div className="absolute right-0 w-[50%] h-full flex items-center justify-start overflow-hidden">
            <Image
              src={images[(currentIndex + 1) % images.length]}
              alt="Next Slide"
              width={900}
              height={250}
              className="object-cover rounded-lg"
              style={{
                transform: "translateX(80%)",
                opacity: 0.8,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutoSlider;
