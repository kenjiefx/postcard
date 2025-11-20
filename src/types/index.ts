export type PostCard = {
  layers: Layer[];
  size: {
    type: "facebook:post";
    widthInPx: 768;
    heightInPx: 816;
    exportSize: "203mm 216mm";
  };
};

export type Layer = {
  id: string;
  styles: string;
  isDeleted: boolean;
} & ({ type: "text"; content: string } | { type: "image" } | { type: "shape" });

/**
 * Data structure representing the currently staged layer.
 */
export type StagedLayerData = {
  /**
   * The ID of the staged layer.
   */
  id: string;
  /**
   * The styles associated with the staged layer.
   */
  styles: string;
};
