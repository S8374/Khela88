import bgImage from "../../../assets/video_background_banner.jpg";
import Image from "../../../assets/video_banner_bd.png";

const HomeVideo = () => {
    return (
        <div className="mx-auto max-w-[750px] lg:max-w-6xl px-4 py-6">
        <div
            className="flex lg:flex-row flex-col items-center px-4 gap-6 py-3 bg-cover bg-no-repeat bg-center w-full rounded-md"
            style={{ backgroundImage: `url(${bgImage})` }}
        >
            <div className="lg:w-1/2">
                <img src={Image} alt="Banner" />
            </div>
            <div className="lg:w-1/2 w-full aspect-video">
                <iframe
                    className="w-full h-full rounded-xl shadow-lg border-0"
                    src="https://www.youtube.com/embed/SQ8WLYSwfRQ"
                    title="YouTube video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>
        </div>
        </div>
    );
};

export default HomeVideo;
