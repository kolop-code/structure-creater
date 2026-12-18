import {ChangeEvent, JSX, useId, useState} from "react";

type StructureFilePickerProps = {
    onFileSelect?: (file: File) => void;
};

/** Lets the user select a Minecraft structure file from their computer. */
export function StructureFilePicker({onFileSelect}: StructureFilePickerProps): JSX.Element {
    const inputId = useId();
    const [fileName, setFileName] = useState("");

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.currentTarget.files?.[0];
        if (!file) return;

        setFileName(file.name);
        onFileSelect?.(file);
    };

    return (
        <div className="file-picker">
            <label htmlFor={inputId}>Choose a structure file (.nbt or .schem)</label>
            <input
                className="file-picker__input"
                id={inputId}
                type="file"
                accept=".nbt,.schem"
                onChange={handleChange}
            />
            {/*{fileName && <span aria-live="polite">Selected: {fileName}</span>}*/}
        </div>
    );
}
