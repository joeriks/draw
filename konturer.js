"use strict";

// Tight boxes around the facial details that can be isolated from the outline.
// The whiskers that join the silhouette are revealed with the silhouette.
const faceZones = {
  sittande: [[96, 137, 19, 23], [179, 137, 19, 23], [121, 168, 52, 21]],
  liggande: [[62, 141, 16, 23], [121, 156, 18, 23], [67, 179, 44, 21], [166, 178, 42, 11], [162, 196, 35, 19]],
  stracker: [[100, 251, 15, 20], [150, 268, 17, 21], [101, 286, 39, 21], [189, 290, 38, 13], [184, 306, 31, 19]],
  gaende: [[67, 145, 17, 22], [110, 167, 41, 10], [107, 185, 35, 18]],
  boll: [[198, 165, 35, 26], [107, 198, 38, 26], [158, 209, 50, 26]]
};

// Each layer keeps pixels at their original coordinates in the finished image.
function makeContourLayers(image, region, detailBounds) {
  const [left, top, width, height] = region;
  const source = document.createElement("canvas");
  source.width = width;
  source.height = height;
  const context = source.getContext("2d", { willReadFrequently: true });
  context.drawImage(image, left, top, width, height, 0, 0, width, height);
  const { data } = context.getImageData(0, 0, width, height);
  const outlineDistance = findOutsideDistance(data, width, height);
  const layers = Array.from({ length: 3 }, () => context.createImageData(width, height));

  for (let pixel = 0; pixel < width * height; pixel++) {
    const offset = pixel * 4;
    const green = data[offset + 1];
    const coverage = Math.min(1, (108 - green) / 22);
    if (coverage <= 0 || data[offset] > 151 || data[offset + 3] < 128) continue;

    const x = pixel % width;
    const y = Math.floor(pixel / width);
    const face = detailBounds.some(([left, top, width, height]) =>
      x >= left - 2 && x < left + width + 2 && y >= top - 2 && y < top + height + 2);
    const firstLayer = face ? 2 : outlineDistance[pixel] ? 0 : 1;
    for (let layer = firstLayer; layer < layers.length; layer++) {
      const ink = layers[layer].data;
      ink[offset] = data[offset];
      ink[offset + 1] = green;
      ink[offset + 2] = data[offset + 2];
      ink[offset + 3] = data[offset + 3] * coverage;
    }
  }

  return layers.map(layer => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d").putImageData(layer, 0, 0);
    return canvas;
  });
}

function findOutsideDistance(colors, width, height) {
  const count = width * height;
  const distance = new Uint8Array(count);
  const queue = new Int32Array(count);
  let length = 0;
  let growIntoCat = false;

  function visit(index, nextDistance) {
    if (distance[index]) return;
    const offset = index * 4;
    if (!growIntoCat && colors[offset + 3] >= 128 && colors[offset] - colors[offset + 2] >= 24) return;
    distance[index] = nextDistance;
    queue[length++] = index;
  }

  function visitNeighbors(index, nextDistance) {
    const x = index % width;
    if (x > 0) visit(index - 1, nextDistance);
    if (x < width - 1) visit(index + 1, nextDistance);
    if (index >= width) visit(index - width, nextDistance);
    if (index < count - width) visit(index + width, nextDistance);
  }

  // Flood the empty space around the cat, then walk a few pixels inward to capture its outline.
  visit(0, 1);
  for (let index = 0; index < length; index++) visitNeighbors(queue[index], 1);
  growIntoCat = true;
  for (let index = 0; index < length; index++) {
    const pixel = queue[index];
    if (distance[pixel] < 10) visitNeighbors(pixel, distance[pixel] + 1);
  }
  return distance;
}
