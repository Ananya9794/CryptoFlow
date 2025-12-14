import React from 'react'
import "./FeatureComponent.css"
import { IoAnalyticsOutline } from "react-icons/io5";
import { FaLock } from "react-icons/fa";
import { RiShining2Fill } from "react-icons/ri";
import { FaPortrait } from "react-icons/fa";
import { GrStorage } from "react-icons/gr";
import { AiOutlineAlert } from "react-icons/ai";
import { FiDownload } from "react-icons/fi";
import { LuWallet } from "react-icons/lu";
import { SiProgress } from "react-icons/si";

const icons = {
    IoAnalyticsOutline: IoAnalyticsOutline,
    FaLock : FaLock ,
    RiShining2Fill : RiShining2Fill ,
    FaPortrait  : FaPortrait , 
    AiOutlineAlert   : AiOutlineAlert ,
    GrStorage  : GrStorage , 
    FiDownload  : FiDownload , 
    LuWallet  : LuWallet , 
    SiProgress  : SiProgress , 
};
const FeatureComponent = (props) => {
    const IconComponent = icons[props.data.icon];
  return (
    <>
    <div className='common-box'>
         <span>{IconComponent && <IconComponent />}</span>
        <h3>{props.data.heading}</h3>
        <p>{props.data.content}</p>
    </div>
    </>
  )
}

export default FeatureComponent;
