import React from 'react';
import "../cards/style.css";
import Photo from "../../assets/1.png";
import Photo2 from "../../assets/2.png";
import Photo3 from "../../assets/3.png";

function Cards() {

  const Hello = [
    {
      img: Photo,
      des: "Учитесь индивидуально и проходите темы, которые нужны именно вам, например для экзамена или путешествия",
      price: 100
    },
    {
      img: Photo2,
      des: "Учитесь индивидуально и проходите темы, которые нужны именно вам, например для экзамена или путешествия",
    },
    {
      img: Photo3,
      des: "Учитесь индивидуально и проходите темы, которые нужны именно вам, например для экзамена или путешествия"
    }
  ];

  return (
    <section>
      <div className="cards">
        <div className="container">
          <div className="card_content">

            {Hello.map((el, index) => (
              <div key={index}>
                <img src={el.img} alt="card" className='img'/>
                <h1>{el.title}</h1>
                <p className="txtt1">{el.des}</p>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}

export default Cards;
