import { RefObject } from "react";
import "./denuncias.css"

interface DenunciasProps {
    ReportRef:RefObject<HTMLDialogElement | null>;
    reportDetails:string;
    messageReported:string;
    reason:string;
    setReason: React.Dispatch<React.SetStateAction<string>>;
    setReportDetails: React.Dispatch<React.SetStateAction<string>>;
}

const Denuncias = ({ReportRef, reportDetails, messageReported, reason, setReason, setReportDetails}: DenunciasProps) => {
    function closePopup() {
        const report_popup = ReportRef.current;
        if (!report_popup || !report_popup.open) return;
        // anima a saída e só então fecha de verdade
        report_popup.dataset.closing = "true";
        window.setTimeout(() => {
        report_popup.close();
        delete report_popup.dataset.closing;
        }, 180);
    }
    return(
        <dialog
            ref={ReportRef}
            className="home-dialog"
            onClick={(event) => {
                // clicar fora da caixa (no fundo escurecido) fecha o pop-up
                if (event.target === ReportRef.current) closePopup();
            }}
        >
        <form className="home-form">
            <h2>Denunciar publicação de {messageReported} </h2>

            <label className="home-label">
            Motivo da denuncia
            <input
                className="home-input"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                placeholder="Ex: Bullying"
            />
            </label>

            <label className="home-label">
            Detalhamento
            <textarea
                className="home-textarea"
                value={reportDetails}
                onChange={(event) => setReportDetails(event.target.value)}
                rows={4}
                placeholder="A publicação me ofendeu por conta de..."
            />
            </label>

            <div className="home-actions">
            <button
                type="button"
                onClick={() => {closePopup()}}
                className="home-btn secondary"
            >
                Cancelar
            </button>
            <button type="button" className="home-btn primary" onClick={() => {closePopup()}}>
                Enviar
            </button>
            </div>
        </form>
        </dialog>
    )
}


export default Denuncias