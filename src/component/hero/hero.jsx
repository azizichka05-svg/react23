import React from 'react';
import "../hero/hero.css";

function Hero() {
  return (
    <>
      <div className="hero">
        <div className="container">
          <div className="hero_container">

            <h1 className="txt">
              English language <br /> can learn everyone
            </h1>

            <p className="txt2">
              У нас ты сможешь начать изучать английский <br />
              с нуля, в комфортной обстановке. <br />
              Научим говорить на английском, без ошибок <br />
              и справиться со страхом общения.
            </p>
            <button className="btn">Записаться на пробный урок</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
