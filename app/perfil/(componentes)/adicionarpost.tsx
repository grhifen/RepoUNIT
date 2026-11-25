"use client"
import { useEffect, useRef, useState, type ChangeEvent, type Ref } from "react"
import "./adicionarpost.css"
import { url } from "inspector";

export default function AdicionarPost({ posts_exemplo, ref }: { posts_exemplo: post[], ref: Ref }) {

  const descricaoREF = useRef(null);
  const [imagesURL, setimagesURL] = useState<string[] | null>(null);
  
  const handleFileSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;

    if (!files) return;

    
    let url: string[] = [];
    let count = 0;
    for (const file of files) {

      if (! file.type.startsWith("image/")) {
        alert("coloque apenas imagens");
        return;
      }

      url[count] = URL.createObjectURL(file);
      count += 1;
    };

    setimagesURL(url);
    url.forEach((elemento) => {console.log(elemento)});
  };

  const autoresizing = () => {
    const textarea = descricaoREF.current;
    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${textarea!.scrollHeight}px`;
  };

  return (
    <dialog id="dialog" ref={ref}>
      <form method="dialog" id="grid">
        <div id="ladoEsquerdo">
            {
              !imagesURL ? null:
            imagesURL.map((url) => {
              return <img key={url} src={url} alt="" />;
            })
            }
        </div>
        <div id="ladoDireito">
          <label htmlFor="descricao">descrição: </label>
          <textarea id="adicionar-descricao" ref={descricaoREF} onChange={autoresizing} />
          <label htmlFor="arquivo">arquivo: </label>
          <input type="file" id="arquivo" name="arquivo" onChange={handleFileSelect} style={{ display: "none" }} multiple/>
        </div>
        <button type="submit">adicionar post</button>
      </form>
    </dialog>
  );
}