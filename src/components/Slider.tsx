import { useState } from "react";
import SlideCard from "./SlideCard";
import "./Slider.css";

type Slide = {
  title: string;
  text: string;
  image: string;
  bgColor: string;
};

type SliderProps = {
  slides: Slide[];
};

const Slider: React.FC<SliderProps> = ({ slides }) => {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex(prev => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prev = () => {
    setIndex(prev => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <div className="slider-wrapper">
      <button className="arrow left" onClick={prev}>{"<"}</button>

      <SlideCard
        title={slides[index].title}
        text={slides[index].text}
        image={slides[index].image}
        bgColor={slides[index].bgColor}
      />

      <button className="arrow right" onClick={next}>{">"}</button>
    </div>
  );
};

export default Slider;