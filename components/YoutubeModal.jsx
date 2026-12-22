'use client'
import { XIcon } from "lucide-react"

const YoutubeModal = ({ setShowModal, seleccion, link }) => {

    const handleSubmit = () => {
        seleccion(false);
    }

    function toYouTubeEmbedUrl(param) {

        try {
            const url = new URL(param.trim());
            const host = url.hostname.replace(/^www\./, "");

            // Evitar la portada o rutas sin video
            if (host === "youtube.com" && url.pathname === "/") return null;

            let videoId = null;

            if (host === "youtu.be") {
                videoId = url.pathname.split("/").filter(Boolean)[0];
            } else if (host === "youtube.com" || host === "m.youtube.com") {
                if (url.pathname === "/watch") {
                    videoId = url.searchParams.get("v");
                } else if (url.pathname.startsWith("/embed/")) {
                    videoId = url.pathname.split("/")[2];
                } else if (url.pathname.startsWith("/shorts/")) {
                    videoId = url.pathname.split("/")[2];
                }
            }

            if (!videoId || videoId.length !== 11) return null;
            return `https://www.youtube.com/embed/${encodeURIComponent(videoId)}`;
        } catch {
            return null;
        }
    }


    return (
        <>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                {/* Contenedor del Modal - Cambiado a max-w-2xl para que el video se luzca */}
                <div className="bg-white p-6 rounded-xl shadow-2xl flex flex-col gap-4 text-slate-700 w-full max-w-2xl mx-auto animate-in fade-in zoom-in duration-200">

                    {/* Contenedor del Video con aspecto 16:9 responsivo */}
                    <div className="w-full aspect-video rounded-lg overflow-hidden bg-black shadow-inner">

                <iframe 
                width="560" 
                height="315" 
                src={toYouTubeEmbedUrl(link)} 
                title="YouTube video player" 
                frameborder="0" 
                allow="accelerometer; 
                autoplay; 
                clipboard-write; 
                encrypted-media; 
                gyroscope; 
                picture-in-picture; web-share" 
                referrerpolicy="strict-origin-when-cross-origin" allowfullscreen>

                </iframe>

                    </div>

                    {/* Acciones */}
                    <div className="flex justify-end gap-2 mt-2">
                        <button
                            onClick={() => handleSubmit()}
                            className="border border-slate-300 text-slate-700 text-sm font-medium px-6 py-2.5 rounded-md hover:bg-slate-100 active:scale-95 transition-all"
                        >
                            Cerrar
                        </button>
                    </div>
                </div>
            </div>
            <XIcon size={30} className="absolute top-5 right-5 text-slate-500 hover:text-slate-700 cursor-pointer" onClick={() => setShowModal(false)} />
        </>
    )
}

export default YoutubeModal