import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineLocationMarker, HiOutlineCalendar } from "react-icons/hi";

export default function ItemListagem({
  id,
  nome,
  categoriaNome,
  statusNome,
  fotoCapaUrl,
  descricao,
  localNome,
  dataAchado,
}) {
  const dataFormatada = dataAchado
    ? new Date(dataAchado).toLocaleDateString("pt-BR")
    : "";

  const statusText = {
    Disponível: "Disponível",
    Indisponível: "Indisponível",
    "Em devolução": "Em devolução",
    Reivindicado: "Reivindicado",
  };

  return (
    <li className="listagem-item">
      <div className="box-img">
        <img src={fotoCapaUrl} alt={nome} />
        <span className={`box-img__tag ${statusNome}`}>
          {statusText[statusNome] || statusNome}
        </span>
      </div>

      <div className="box-infos">
        <h2>{nome}</h2>
        <p>{descricao}</p>

        <div className="box-infos__local">
          <HiOutlineLocationMarker />
          <span>{localNome}</span>
        </div>

        <div className="box-infos__data">
          <HiOutlineCalendar />
          <span>{dataFormatada}</span>
        </div>

        {statusNome === "Disponível" ? (
          <Link
            to={`/item/${id}`}
            className="box-infos__redirect Disponível"
            title="Ver detalhes"
          >
            Ver detalhes
          </Link>
        ) : (
          <div className={`box-infos__redirect ${statusNome}`}>
            {statusText[statusNome] || statusNome}
          </div>
        )}
      </div>
    </li>
  );
}
