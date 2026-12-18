import dynamic from "next/dynamic";
import useDeferredCanvas from "@/utils/useDeferredCanvas";
const PlayerCanvas = dynamic(() => import("./canvas/Player"), { ssr: false });

function PlayerContainer({ isMobile }) {
  const canvas = useDeferredCanvas();
  return (
    <div
      className="about-media-entry md:w-1/3 w-full md:h-auto h-[440px] cursor-pointer"
      ref={canvas.ref}
    >
      {canvas.ready && <PlayerCanvas isMobile={isMobile} active={canvas.visible} />}
    </div>
  );
}

export default PlayerContainer;
