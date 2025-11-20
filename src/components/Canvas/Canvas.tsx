"use client";

import { Layer } from "@/types";
import { useEffect, useRef, useState } from "react";

type Props = {
  layers: Layer[];
  zoomInPercent: number;
  widthInPx: number;
  heightInPx: number;
  onLayerClick?: (layerId: string, styles: string) => void;
};

/**
 * The Canvas component renders an iframe that serves as a canvas area.
 * It allows rendering and interaction with layers inside the iframe.
 * @param param0
 * @returns
 */
export default function Canvas({
  layers,
  onLayerClick,
  zoomInPercent,
  widthInPx,
  heightInPx,
}: Props) {
  // The container ref to hold the iframe
  // We use a ref to avoid re-creating the iframe on every render
  const iframeContainerRef = useRef<HTMLDivElement>(null);

  // A ref to hold the style element for dynamic styles,
  // such as for example, zoom
  const styleElementRef = useRef<HTMLStyleElement | null>(null);

  // Initialize the iframe on component mount
  useEffect(() => {
    const iframe = document.createElement("iframe");
    iframe.src = "about:blank";
    iframe.id = "canvas-iframe";
    iframe.setAttribute(
      "style",
      `border: none; width: ${widthInPx}px; height: ${heightInPx}px; overflow: hidden; background: white;`
    );
    if (iframeContainerRef.current) {
      iframeContainerRef.current.appendChild(iframe);
    }
    // add content to iframe
    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(
        `<!DOCTYPE html>
        <html>
            <head>
                <title>Canvas Iframe</title>
                <script src="https://code.jquery.com/jquery-3.7.1.js"></script>
                <script src="https://code.jquery.com/ui/1.14.1/jquery-ui.js"></script>
                <script type="text/javascript">
                  const initListeners = () => {
                    try {$("[draggable]").draggable("destroy")} catch (e) {}
                    $("[draggable]").draggable();
                    $("body").off("click", "*");
                    $("body").on("click", "*", function(event) {
                      event.stopPropagation();
                      const element = event.target;
                      const draggableAttr = element.getAttribute("draggable");
                      if (draggableAttr !== null) {
                        const id = element.id;
                        const params = {
                          type: "layerClicked",
                          id: id,
                          styles: element.getAttribute("style") || ""
                        }
                        window.parent.postMessage(params, "*");
                      }
                    });
                  }
                  $(document).ready(function() {
                    initListeners();
                  });
                  // Listen for messages from parent to re-initialize listeners
                  window.addEventListener("message", (event) => {
                    if (event.data.type === "initListeners") {
                        initListeners();
                    }
                  });
                </script>
                <script type="text/javascript">
                  if (window.parent.rerendered === undefined) {
                    window.parent.rerendered = 0;
                  }
                  window.parent.rerendered += 1;
                  console.log("Iframe loaded. Rerender count: " + window.parent.rerendered);
                </script>
            </head>
            <body style="margin:0; overflow:hidden;"></body>
        </html>`
      );
      doc.close();
    }
    return () => {
      if (iframeContainerRef.current) {
        iframeContainerRef.current.removeChild(iframe);
      }
    };
  }, []);

  useEffect(() => {
    if (!styleElementRef.current) {
      const styleEl = document.createElement("style");
      document.head.appendChild(styleEl);
      styleElementRef.current = styleEl;
    }
    // Example: set zoom level
    styleElementRef.current.innerHTML = `
      #canvas-iframe {
        zoom: 0.6;
      }
    `;
    return () => {
      if (styleElementRef.current) {
        document.head.removeChild(styleElementRef.current);
        styleElementRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (styleElementRef.current) {
      styleElementRef.current.innerHTML = `
      #canvas-iframe { 
        zoom: ${zoomInPercent / 100};
      }
    `;
    }
    return () => {
      if (styleElementRef.current) {
        document.head.removeChild(styleElementRef.current);
        styleElementRef.current = null;
      }
    };
  }, [zoomInPercent]);

  // Listen for messages from the iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "layerClicked") {
        onLayerClick?.(event.data.id, event.data.styles);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  // When there are changes to the layers prop,
  // we need to update the content inside the iframe,
  // and re-trigger the draggable functionality,
  // and re-attach the click listeners.
  // However, we should not re-create all elements every time;
  // we will only update the layers that have changed, and
  // add or remove elements as necessary.
  useEffect(() => {
    const iframe = iframeContainerRef.current?.querySelector("iframe");
    const doc = iframe?.contentDocument || iframe?.contentWindow?.document;
    if (doc) {
      const body = doc.body;
      layers.forEach((layer) => {
        let element = doc.getElementById(layer.id);
        if (!element) {
          if (layer.isDeleted) {
            // If the layer is marked as deleted but the element doesn't exist, skip.
            return;
          }
          // Create new element
          if (layer.type === "text") {
            element = doc.createElement("div");
            element.id = layer.id;
            element.setAttribute("draggable", "true");
            element.innerText = layer.content;
            element.setAttribute("style", layer.styles);
            body.appendChild(element);
          }
        } else {
          if (layer.isDeleted) {
            // Remove element
            element.remove();
            return;
          }
          // How do we know if the layer has changed?
          // We can compare the styles for simplicity.
          if (layer.styles !== element.getAttribute("style")) {
            element.setAttribute("style", layer.styles);
          } else {
            if (layer.type === "text" && element.innerText !== layer.content) {
              element.innerText = layer.content;
            }
          }
        }
      });
      // Re-initialize draggable and click listeners
      iframe?.contentWindow?.postMessage({ type: "initListeners" }, "*");
    }
  }, [layers]);
  return (
    <>
      <div ref={iframeContainerRef}>
        {/* The iframe will be appended here */}
      </div>
    </>
  );
}
