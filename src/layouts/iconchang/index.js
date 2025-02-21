
import React,{useEffect} from "react";
import logoicon from '../../assets/img/download.png'
const Changicon = () =>{
    useEffect (()=>{
        changeFavicon(logoicon);
    },[]);

    const changeFavicon = (iconURL) => {
        let link = document.querySelector("link[rel~='icon']");
        if (!link) {
          link = document.createElement("link");
          link.rel = "icon";
          document.head.appendChild(link);
        }
        link.href = iconURL;
      };

      return(
        <div>
            <button onClick={() => changeFavicon("logoicon")} >
                Set New Icon
            </button>
            <button onClick={() => changeFavicon("/second-icon.ico")} >
                Set Second Icon
            </button>
        </div>
      )
}

export default Changicon;