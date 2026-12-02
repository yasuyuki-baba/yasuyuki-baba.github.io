const canvas = document.querySelector(".signal canvas");
const context = canvas?.getContext("2d");

if (context) {
  const { width, height } = canvas;
  const ribbonCount = 17;
  const points = 200;

  for (let ribbon = 0; ribbon < ribbonCount; ribbon += 1) {
    const spread = ribbon / (ribbonCount - 1);
    context.beginPath();

    for (let point = 0; point <= points; point += 1) {
      const t = point / points;
      const envelope = 0.28 + 0.72 * Math.sin(Math.PI * t) ** 1.4;
      const phase = t * Math.PI * 5.2 - spread * 1.8;
      const oscillation = Math.sin(phase) + 0.23 * Math.sin(phase * 2);
      const x = width * (0.06 + t * 0.88);
      const y = height * (0.43 + spread * 0.17) + (62 + spread * 47) * oscillation * envelope;

      if (point === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }

    context.lineWidth = 1.45;
    context.strokeStyle = `rgba(216, 255, 94, ${0.24 + spread * 0.58})`;
    context.stroke();
  }
}
