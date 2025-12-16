import Slider from "./components/Slider";

function App() {
  const slides = [
    {
      title: "Книжки для малечі",
      text: "Обирайте 3 книжки за ціною двох для свого малюка! Збирайте свою бібліотеку яскравого настрою!",
      image: "/img/slide1.jpg",
      bgColor: "#b9e6d3"
    },
    {
      title: "Головна історія різдвяного сезону",
      text: "Зустрічайте новинку! Доставка Meest ПОШТА безкоштовно.",
      image: "/img/slide2.jpg",
      bgColor: "#a2c3ffff"
    },
    {
      title: "Даруйте казку на свята!",
      text: "Безкоштовна доставка від Meest ПОШТА на книжкову добірку.",
      image: "/img/slide3.jpg",
      bgColor: "#c5d9ff"
    },
    {
      title: "Книги, з якими не заснеш до півночі",
      text: "Пригоди, романтика, фантастика, трилери - усе найцікавіше тут",
      image: "/img/slide4.jpg",
      bgColor: "#d9f5a2"
    },
    {
      title: "Світ, який ти змінюєш",
      text: "Книги й комікси для підлітків - про вибір, дружбу і силу, яка народжується всередині",
      image: "/img/slide5.jpg",
      bgColor: "#ffdcdc"
    }
  ];

  return <Slider slides={slides} />;
}

export default App;