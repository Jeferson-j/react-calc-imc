import { Level } from "@/app/helpers/imc";
import style from "./Griditem.module.css";
import upImage from "../../assets/up.png";
import Image from "next/image";
import downImage from "../../assets/down.png";

type Props = {
  item: Level;
};

export const Griditem = ({ item }: Props) => {
  return (
    <div className={style.main} style={{ backgroundColor: item.color }}>
      <div className={style.gridIcon}>
        <Image
          src={item.icon === "up" ? upImage : downImage}
          alt=""
          width="30"
        />
      </div>
      <div className={style.gridTitle}>{item.title}</div>
      {item.yourImc && (
        <div className={style.yourImc}>Seu IMC é de {item.yourImc} kg/m2</div>
      )}
      <div className={style.gridInfo}>
        <>
          IMC está entre <strong>{item.imc[0]}</strong> e{" "}
          <strong>{item.imc[1]}</strong>
        </>
      </div>
    </div>
  );
};
