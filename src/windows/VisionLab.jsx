import { useEffect, useRef, useState } from "react";
import { ImagePlus, RotateCcw, ShieldCheck, SlidersHorizontal } from "lucide-react";
import WindowWrapper from "#constants/hoc/WindowWrapper.jsx";
import { WindowControls } from "#components/index.js";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const filters = [
    { id: "original", name: "Original" },
    { id: "grayscale", name: "Grayscale" },
    { id: "contrast", name: "High contrast" },
    { id: "edges", name: "Edges" },
];

const VisionLab = () => {
    const [file, setFile] = useState(null);
    const [mode, setMode] = useState("original");
    const [error, setError] = useState("");
    const [dimensions, setDimensions] = useState(null);
    const canvasRef = useRef(null);

    useEffect(() => {
        if (!file || !canvasRef.current) return undefined;

        const imageUrl = URL.createObjectURL(file);
        const image = new Image();
        image.onload = () => {
            const canvas = canvasRef.current;
            if (!canvas) return;

            const scale = Math.min(1, 1200 / Math.max(image.naturalWidth, image.naturalHeight));
            const width = Math.max(1, Math.round(image.naturalWidth * scale));
            const height = Math.max(1, Math.round(image.naturalHeight * scale));
            canvas.width = width;
            canvas.height = height;
            const context = canvas.getContext("2d", { willReadFrequently: true });
            if (!context) {
                setError("This browser could not create an image-processing canvas.");
                return;
            }

            context.drawImage(image, 0, 0, width, height);
            setDimensions({ width: image.naturalWidth, height: image.naturalHeight });
            setError("");

            if (mode === "original") return;

            const frame = context.getImageData(0, 0, width, height);
            const pixels = frame.data;
            const source = new Uint8ClampedArray(pixels);
            const luminanceAt = (x, y) => {
                const offset = (y * width + x) * 4;
                return 0.299 * source[offset] + 0.587 * source[offset + 1] + 0.114 * source[offset + 2];
            };

            for (let y = 0; y < height; y += 1) {
                for (let x = 0; x < width; x += 1) {
                    const offset = (y * width + x) * 4;
                    const luminance = luminanceAt(x, y);

                    if (mode === "grayscale") {
                        pixels[offset] = luminance;
                        pixels[offset + 1] = luminance;
                        pixels[offset + 2] = luminance;
                    } else if (mode === "contrast") {
                        const value = Math.max(0, Math.min(255, (luminance - 128) * 1.8 + 128));
                        pixels[offset] = value;
                        pixels[offset + 1] = value;
                        pixels[offset + 2] = value;
                    } else if (mode === "edges") {
                        const right = luminanceAt(Math.min(width - 1, x + 1), y);
                        const below = luminanceAt(x, Math.min(height - 1, y + 1));
                        const value = Math.min(255, Math.hypot(right - luminance, below - luminance) * 2.5);
                        pixels[offset] = value;
                        pixels[offset + 1] = value;
                        pixels[offset + 2] = value;
                    }
                }
            }

            context.putImageData(frame, 0, 0);
        };
        image.onerror = () => setError("The selected file could not be decoded as an image.");
        image.src = imageUrl;

        return () => {
            image.onload = null;
            image.onerror = null;
            URL.revokeObjectURL(imageUrl);
        };
    }, [file, mode]);

    const selectImage = (event) => {
        const selected = event.target.files?.[0];
        if (!selected) return;

        if (!selected.type.startsWith("image/")) {
            setError("Choose a supported image file.");
            event.target.value = "";
            return;
        }

        if (selected.size > MAX_FILE_SIZE) {
            setError("Choose an image smaller than 10 MB.");
            event.target.value = "";
            return;
        }

        setFile(selected);
        setDimensions(null);
        setError("");
    };

    return (
        <>
            <div id="window-header">
                <WindowControls target="visionlab" />
                <h2>Vision Lab</h2>
                <span className="vision-local"><ShieldCheck size={14} /> On-device</span>
            </div>
            <section className="vision-window">
                <div className="vision-heading">
                    <div>
                        <p className="eyebrow"><SlidersHorizontal size={13} /> IMAGE PROCESSING PLAYGROUND</p>
                        <h3>See an image differently.</h3>
                        <p>Try lightweight computer-vision filters directly in your browser.</p>
                    </div>
                    {file && (
                        <button
                            type="button"
                            className="vision-reset"
                            onClick={() => {
                                setFile(null);
                                setDimensions(null);
                                setMode("original");
                                setError("");
                            }}
                        >
                            <RotateCcw size={14} /> Reset
                        </button>
                    )}
                </div>

                {!file ? (
                    <label className="vision-upload">
                        <input type="file" accept="image/*" onChange={selectImage} aria-label="Choose an image to process" />
                        <span className="vision-upload-icon"><ImagePlus size={25} /></span>
                        <strong>Drop an image into the lab</strong>
                        <span>or browse files · JPG, PNG, WebP · up to 10 MB</span>
                    </label>
                ) : (
                    <div className="vision-workspace">
                        <div className="vision-preview">
                            <canvas ref={canvasRef} aria-label={`${mode} image preview`} />
                        </div>
                        <div className="vision-controls">
                            <div>
                                <h4>Processing</h4>
                                <p>Choose a filter to apply to your image.</p>
                            </div>
                            <div className="vision-filters" role="group" aria-label="Image processing filter">
                                {filters.map((filter) => (
                                    <button
                                        key={filter.id}
                                        type="button"
                                        aria-pressed={mode === filter.id}
                                        className={mode === filter.id ? "selected" : ""}
                                        onClick={() => setMode(filter.id)}
                                    >
                                        {filter.name}
                                    </button>
                                ))}
                            </div>
                            <dl className="vision-metadata">
                                <div><dt>File</dt><dd>{file.name}</dd></div>
                                <div><dt>Dimensions</dt><dd>{dimensions ? `${dimensions.width} × ${dimensions.height}` : "Loading…"}</dd></div>
                                <div><dt>Size</dt><dd>{(file.size / 1024 / 1024).toFixed(2)} MB</dd></div>
                            </dl>
                            <label className="vision-replace">
                                <input type="file" accept="image/*" onChange={selectImage} aria-label="Choose a different image" />
                                Choose another image
                            </label>
                        </div>
                    </div>
                )}

                {error && <p className="vision-error" role="alert">{error}</p>}
                <div className="vision-note">
                    <ShieldCheck size={16} />
                    <p>Your image stays in this browser. Filters are pixel operations; object detection and AI descriptions need a model backend that is not connected yet.</p>
                </div>
            </section>
        </>
    );
};

export default WindowWrapper(VisionLab, "visionlab");
