import { WindowControls } from "#components/index.js";
import WindowWrapper from "#constants/hoc/WindowWrapper.jsx";
import useWindowStore from "#store/window.js";

const PdfFile = () => {
    const { windows } = useWindowStore();
    const file = windows.pdffile.data;

    return (
        <>
            <div id="window-header">
                <WindowControls target="pdffile" />
                <h2>{file?.name || "PDF document"}</h2>
                <a href={file?.href} download className="cursor-pointer">
                    Download
                </a>
            </div>
            <iframe
                src={file?.href}
                title={file?.name || "PDF preview"}
            />
        </>
    );
};

const PdfFileWindow = WindowWrapper(PdfFile, "pdffile");
export default PdfFileWindow;
