import dynamic from "next/dynamic";
import useDeferredCanvas from "@/utils/useDeferredCanvas";
const EarthCanvas = dynamic(() => import("./canvas/Earth"), { ssr: false });

function EarthContainer({ isMobile }) {
	const canvas = useDeferredCanvas();
	return (
		<div
			className="xl:w-1/2 w-full md:w-2/3 md:h-auto h-[550px]"
			ref={canvas.ref}
		>
			{canvas.ready && <EarthCanvas isMobile={isMobile} active={canvas.visible} />}
		</div>
	);
}

export default EarthContainer;
