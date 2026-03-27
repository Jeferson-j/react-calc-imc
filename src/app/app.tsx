"use client";

import { useState } from "react";
import style from "./app.module.css";
import poweredImage from "./assets/logo.jpeg";
import leftArrowImage from "./assets/seta.png";
import Image from "next/image";
import { Griditem } from "./components/Griditem";
import { levels, calculateImc, Level } from "./helpers/imc";
const App = () => {
  const [heigtField, setHeightField] = useState<number>(0);
  const [weightField, setWeightField] = useState<number>(0);
  const [toShow, setToShow] = useState<Level | null>(null);

  const handleCalcuateButton = () => {
    if (heigtField && weightField) {
      setToShow(calculateImc(heigtField, weightField));
    } else {
      alert("Digite em todos os campos.");
    }
  };
  const handleBackBotton = () => {
    setToShow(null);
    setHeightField(0);
    setWeightField(0);
  };

  return (
    <div className={style.main}>
      <header>
        <div className={style.headerConteiner}>
          <Image src={poweredImage} alt="" width={100} />
        </div>
      </header>
      <div className={style.container}>
        <div className={style.leftSide}>
          <h1>Calcule o seu IMC.</h1>
          <p>
            IMC é a sigla para Indice de Massa Corpória, parâmetro adotado pela
            Organização Mundial da Saúde para calcular o peso ideal de cada
            pessoa.
          </p>

          <input
            type="number"
            placeholder="Digite a sua altura. Ex: 1.5 (em métros)"
            value={heigtField > 0 ? heigtField : ""}
            onChange={(e) => setHeightField(parseFloat(e.target.value))}
            disabled={toShow ? true : false}
          />
          <input
            type="number"
            placeholder="Digite o seu peso. Ex: 75.3 (em kg)"
            value={weightField > 0 ? weightField : ""}
            onChange={(e) => setWeightField(parseFloat(e.target.value))}
            disabled={toShow ? true : false}
          />

          <button
            onClick={handleCalcuateButton}
            disabled={toShow ? true : false}
          >
            Calcular
          </button>
        </div>
        <div className={style.rightSide}>
          {!toShow && (
            <div className={style.grid}>
              {levels.map((item, key) => (
                <Griditem key={key} item={item} />
              ))}
            </div>
          )}
          {toShow && (
            <div className={style.rightBig}>
              <div className={style.rightArrow} onClick={handleBackBotton}>
                <Image src={leftArrowImage} alt="" width={25} />
              </div>
              <Griditem item={toShow} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
