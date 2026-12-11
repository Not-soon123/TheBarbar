// ===== Photo.jsx: shows a photo. If the file is missing, it shows a neat placeholder instead =====
import { useState } from "react";

// "label" (a letter) or "icon" is what the placeholder shows. "position" decides which part of the photo stays visible when it is cropped.
function Photo({ src, alt, label, icon = "fa-scissors", position = "center", className = "" }) {
  const [failed, setFailed] = useState(false); // becomes true if the image could not load

  if (!src || failed) {
    return (
      <div className={"photo placeholder " + className} role="img" aria-label={alt}>
        {label ? <span>{label}</span> : <i className={"fa-solid " + icon}></i>}
      </div>
    );
  }
  return (
    <img className={"photo " + className} src={src} alt={alt} loading="lazy"
      style={{ objectPosition: position }} onError={() => setFailed(true)} />
  );
}

export default Photo;
