import React from "react";
import ReactPlayer from "react-player";

export default function SharedPlayer({ url, style = {}, ...props }) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: "1440px",
        textAlign: "left",
        aspectRatio: "426 / 240",
        marginTop: "10px",
        marginBottom: 0,
        padding: 0,
        ...style
      }}
    >
      <ReactPlayer
        url={url}
        controls={true}
        width="100%"
        height="100%"
        style={{ margin: 0, padding: 0 }}
        {...props}
      />
    </div>
  );
}