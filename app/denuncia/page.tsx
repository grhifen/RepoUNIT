"use client";

import Image from "next/image";
//import setaretorno from "/setaretorno.png";
import setaretorno from "@/public/assets/setaretorno.png";
import { useSearchParams } from "next/navigation"
import { useRouter } from "next/navigation"
import { useState } from "react";
import "./denuncias.css"

const TeladeDenuncias = () => {
  const router = useRouter();
  const params = useSearchParams();
  const denunciado = params.get("reportedname");
  const [ ativado, setAtivado ] = useState<number>(-1);
  const [ alerta, setAlerta ] = useState<boolean>(false);
  const [ texto, setTexto ] = useState<string>("");

  const botoes = ["Bullying", "Discriminação", "Conteúdo sexual", "Ameaça", "Violência Extrema", "Outro Motivo"];

  const ligarBotao = (index: number) => {
    setAtivado(index);
  };

  const mapearTextoDetalhamento = (value: string) => {
    setTexto(value);
  };

  const voltarPagina = () => {
    router.back();
  };

  const sleep = (ms:number) => {
    return new Promise((resolve) => {setTimeout(resolve, ms)});
  };

  const notificar = async () => {
    setAlerta(true);
    await sleep(2000);
    setAlerta(false);
    console.log(texto, ativado);
    setTexto("");
    voltarPagina();
  };

  return(
    <>
     <div className="containercompleto">
      <Image
        src={setaretorno}
        alt="Icone de retorno para a página anterior"
        className="imagememsi"
        onClick={voltarPagina}
      />
      <div className="containersuperior">
        <div className="textoprincipal">Denunciar a mensagem de {denunciado} por...</div>
      </div>
      <div className="conteudointerno">
        <div className="tema">Categorias:</div>
        <div className="containerbotoes">
          {botoes.map((nome, index) => {
            return(
              <button
                key={index}
                className={index == ativado ? "botaoativo" : "botao"}
                onClick={() => ligarBotao(index)}
              >
                {nome}
              </button>
            )
          })}
        </div>
        <div className="tema" id="mensagemdetalhamento">Detalhamento:</div>
        <textarea value={texto} onChange={(e) => mapearTextoDetalhamento(e.target.value)} id="detalhamentotexto" placeholder="Detalhe sua denúncia" />
        <div className="botaoenviar" onClick={notificar}>Enviar</div>
      </div>
     </div>
     {!alerta || <div className="aviso">Sua denuncia foi registrada</div>}
    </>
  );
}

export default TeladeDenuncias
