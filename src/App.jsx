import { Navbar, Welcome, Dock, Home } from "#components";
import {gsap } from 'gsap';
import {Draggable} from "gsap/draggable";
import {
    Safari,
    Terminal,
    Finder,
    PdfFile,
    TxtFile,
    ImgFile,
    Contact,
    Photos,
} from "#windows";

gsap.registerPlugin(Draggable);
const App = () => {
    return (
        <main>
            <Navbar />
            <Welcome />
            <Home />
            <Dock />
            <Terminal />
            <Safari />
            <Finder />
            <PdfFile />
            <TxtFile />
            <ImgFile />
            <Contact />
            <Photos />
        </main>
    )
};
export default App;
