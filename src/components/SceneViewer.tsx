import {JSX, useEffect, useRef} from "react";
import {createScene, SceneHandle} from "block-model-renderer";
import {getMinecraftAssets} from "../../public/utilities/minecraftRenderer";
import {loadScene} from "../../public/utilities/utilities";

export function SceneViewer():JSX.Element {

    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {

        async function render() {
            const assets = await getMinecraftAssets();
            const file = await fetch("test.nbt")
                .then(res => res.blob())

            const array = await loadScene(file);

            const handle = await createScene(assets, array);

            // canvasRef.current = handle;
        }

        render();
    });

    return (
        <canvas ref={canvasRef}/>
    );
}