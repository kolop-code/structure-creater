import {JSX, useEffect, useRef} from "react";
import {createScene, getThree} from "block-model-renderer";
import {getMinecraftAssets} from "../../public/utilities/minecraftRenderer";
import {loadAsync} from "jszip";
import {loadScene} from "../../public/utilities/utilities";

export function SceneViewer():JSX.Element {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    let assets;
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        let animationFrame = 0;
        let renderer: InstanceType<Awaited<ReturnType<typeof getThree>>["WebGLRenderer"]> | null = null;
        let disposed = false;

        let assets = null;

        async function initialize() {
            const THREE = await getThree();

            const scene = new THREE.Scene();
            scene.background = new THREE.Color(0x87ceeb);

            const camera = new THREE.PerspectiveCamera(
                60,
                1,
                0.1,
                1000
            );

            camera.position.set(160, 160, 160);
            camera.lookAt(0, 0, 0);

            renderer = new THREE.WebGLRenderer({
                canvas,
                antialias: true
            });

            renderer.setPixelRatio(
                Math.min(window.devicePixelRatio, 2)
            );

            const file = await fetch("test.nbt")
                .then(res => res.blob())
            const decoded = await loadScene(file)
                .then(result => result);

            console.log(decoded);

            assets = await getMinecraftAssets();

            // Create Minecraft scene
            const handle = await createScene(assets, [
                { id: "grass_block", pos: [0, 0, 0] },
                { id: "dirt", pos: [0, -1, 0] },
                { id: "stone", pos: [1, 0, 0] },
                { id: "oak_log", pos: [0, 1, 0] }
            ]);

            // Add Minecraft models to Three.js scene
            scene.add(handle?.group);

            // Resize handling
            const resizeObserver = new ResizeObserver(() => {
                if (!canvas || !renderer) return;

                const width = canvas.clientWidth;
                const height = canvas.clientHeight;

                if (!width || !height) return;

                camera.aspect = width / height;
                camera.updateProjectionMatrix();

                renderer.setSize(width, height, false);
            });

            if (canvas) resizeObserver.observe(canvas);

            // Rendering loop
            function render() {
                if (disposed || !renderer) return;

                renderer.render(scene, camera);
                animationFrame = requestAnimationFrame(render);
            }

            render();

            // Cleanup
            return () => resizeObserver.disconnect();
        }

        let cleanup: (() => void) | undefined;

        initialize().then(result => {
            cleanup = result;
        });

        return () => {
            disposed = true;
            cancelAnimationFrame(animationFrame);
            cleanup?.();
            renderer?.dispose();
        };
    }, [assets]);

    return (
        <canvas ref={canvasRef} style={{
            width: "100%",
            height: "100%",
            display: "block"
        }}/>
    );
}