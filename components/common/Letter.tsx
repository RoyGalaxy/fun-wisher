import Image from "next/image";
import AnimatedContent from "../ui/AnimatedContent";


interface LetterProps {
  title: string;
  content: string;
  image: string;
  index: number;
}


export default function Letter({ title, content, image, index }: LetterProps) {

  return (
    <AnimatedContent
      distance={30}
      direction="horizontal"
      reverse={index % 3 == 0}
      duration={1.2}
      ease="elastic.out(1,0.3)"
      initialOpacity={0.4}
      animateOpacity
      scale={1.1}
      threshold={0.4}
      delay={0.3}
    >
      <div className="relative p-6 bg-purple-200 backdrop-blur-md rounded-3xl shadow-2xl text-2xl text-gray-900 md:text-2xl font-semibold text-center overflow-hidden">
        <div className="-z-1 absolute top-0 right-0 translate-y-[-40%] translate-x-[40%] w-[40vw] h-[40vw] rounded-full bg-purple-400"></div>
        <div className="-z-1 absolute bottom-0 left-0 translate-y-[40%] translate-x-[-40%] w-[40vw] h-[40vw] rounded-full bg-purple-400"></div>
        <div className="z-1">
          {image !== '' && (
            <div className="relative w-[80vw] h-[80vw]">
              <Image
                src={image}
                priority
                alt="A beautifully curated image, only for you"
                fill
                className="z-100 rounded-2xl object-cover"
              />
            </div>
          )}
          {/* {image !== '' && <img src={image} className="z-100 w-[80vw] h-[80vw] rounded-2xl" alt="A beautifully curated image, only for you" />} */}
          <div className="px-2">
            <h3 className="text-2xl my-4 text-gray-800 font-semibold text-left">{title}</h3>
            <h5 className="montez-font text-lg mb-4 text-gray-600 font-light text-left">From: Roy</h5>
            <p className="outfit-font text-xl mb-4 text-gray-700 font-semibold text-left">{content}</p>
          </div>
        </div>
      </div>
    </AnimatedContent>
  );
}