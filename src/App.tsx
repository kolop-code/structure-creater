import {JSX} from "react";
import {SceneViewer} from "./components/SceneViewer";
import {setMinecraftServerVersion} from "../public/utilities/minecraftRenderer";

export function App(): JSX.Element {

    setMinecraftServerVersion("26.4")

    return (
        <>
            <SceneViewer/>
        </>
    );
}
