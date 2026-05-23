"use client";

import { useEffect, useRef } from "react";

export default function AdsterraBanner({ adKey, width, height }) {
  const bannerRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    if (!adKey || !bannerRef.current) {
      return undefined;
    }

    const bannerElement = bannerRef.current;
    const frameElement = frameRef.current;

    if (!frameElement) {
      return undefined;
    }

    frameElement.replaceChildren();

    const optionsScript = document.createElement("script");
    optionsScript.innerHTML = `
      atOptions = {
        'key' : '${adKey}',
        'format' : 'iframe',
        'height' : ${height},
        'width' : ${width},
        'params' : {}
      };
    `;

    const invokeScript = document.createElement("script");
    invokeScript.src = `https://consumptionbackwardsentiments.com/${adKey}/invoke.js`;
    invokeScript.async = true;

    frameElement.append(optionsScript, invokeScript);

    const resizeObserver = new ResizeObserver(([entry]) => {
      const availableWidth = entry.contentRect.width;
      const scale = Math.min(1, availableWidth / width);

      frameElement.style.transform = `scale(${scale})`;
      bannerElement.style.height = `${height * scale}px`;
    });

    resizeObserver.observe(bannerElement);

    return () => {
      resizeObserver.disconnect();
      frameElement.replaceChildren();
    };
  }, [adKey, height, width]);

  if (!adKey) {
    return null;
  }

  return (
    <div
      className="relative flex w-full justify-center overflow-hidden"
      style={{ height }}
      ref={bannerRef}
    >
      <div
        ref={frameRef}
        style={{
          width,
          height,
          transformOrigin: "top center",
        }}
      />
    </div>
  );
}
