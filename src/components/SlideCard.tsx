import "./SlideCard.css";

type SlideCardProps = {
  title: string;
  text: string;
  image: string;
  bgColor: string;
};

const SlideCard: React.FC<SlideCardProps> = ({ title, text, image, bgColor }) => {
  return (
    <div className="slide-card" style={{ backgroundColor: bgColor }}>
      <div className="slide-left">
        <h2 className="slide-title">{title}</h2>
        <p className="slide-text">{text}</p>
        <button className="slide-btn" onClick={() => {}}>
          Детальніше
        </button>
      </div>

      <div className="slide-right">
        <img src={image} alt={title} className="slide-image" />
      </div>
    </div>
  );
};

export default SlideCard;
