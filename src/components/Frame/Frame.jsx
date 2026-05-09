import React from "react";
import { Ellipse, Maximize, Minimize, Minus, Settings, X } from "lucide-react";
import './frame.css'
import { FiMinus } from "react-icons/fi";
import { CiMaximize2 } from "react-icons/ci";

function Frame() {
    const minimize = () => window?.electronAPI?.minimize();
    const maximize = () => window?.electronAPI?.maximize();
    const close = () => window?.electronAPI?.close();

    return (
        <div className="frame-cont">
            <div className="panel">
            </div>
            <div className="frames">    
                <div className="minimize" onClick={minimize}>
                    <FiMinus color="rgba(255, 255, 255, 0.651)" size={18.5} />
                </div>
                <div className="maximize" onClick={maximize}>
                    <CiMaximize2 size={18.5} color="rgb(255, 255, 255)" />
                </div>
                <div className="close" onClick={close}>
                    <X size={18.5} color="rgba(255, 255, 255, 0.644)" />
                </div>
            </div>
        </div>
    );
}

export default Frame;