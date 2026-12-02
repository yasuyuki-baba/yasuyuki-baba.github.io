const canvas = document.querySelector(".signal canvas");
const context = canvas?.getContext("2d");

if (context) {
  const { width, height } = canvas;
  const center = height / 2;
  const left = width / 16;
  const right = width - left;

  context.strokeStyle = "#a6ff7355";
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(left, center);
  context.lineTo(right, center);
  context.stroke();

  const levels = [0, 1, 0, -1, 0, 1, 0, -1, 0, 1, 0];
  const step = (right - left) / levels.length;
  context.beginPath();
  context.moveTo(left, center);

  for (const [index, level] of levels.entries()) {
    const x = left + index * step;
    const y = center - level * height * 0.24;
    context.lineTo(x, y);
    context.lineTo(x + step, y);
  }

  context.strokeStyle = "#b8ff8a";
  context.lineWidth = 3;
  context.shadowColor = "#87ff57";
  context.shadowBlur = 14;
  context.stroke();
}
