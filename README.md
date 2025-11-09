# ✅ **CanvCass — Full API Documentation (Premium Edition)**

*A high-level napi-rs canvas wrapper with streamlined drawing utilities, smart layout helpers, text breaking, gradients, clipping, image tools, and more.*

Everything is organized progressively so absolute beginners can learn without drowning, while experts can find everything quickly.

---

# **TABLE OF CONTENTS**

1. [Introduction](#introduction)
2. [Creating a Canvas](#creating-a-canvas)
3. [Canvas Geometry & Config](#canvas-geometry--config)
4. [Rect Tools](#rect-tools)
5. [Context, Blending & Export](#context-blending--export)
6. [Drawing Shapes](#drawing-shapes)
7. [Text Rendering](#text-rendering)
8. [Images](#images)
9. [Gradients](#gradients)
10. [Paths](#paths)
11. [Clipping](#clipping)
12. [Layout (Flexbox-like)](#layout-flexbox-like)
13. [Measurements & Text Utilities](#measurements--text-utilities)
14. [Fonts](#fonts)
15. [Loading Images](#loading-images)
16. [All Types & Interfaces](#all-types--interfaces)

---

# **Introduction**

CanvCass is a **high-level drawing layer** built on top of **@napi-rs/canvas**, giving you:

✅ Easier drawing APIs
✅ Layout-aware rectangles
✅ Smart text rendering with auto line breaks
✅ Clean image loading & drawing
✅ Gradients (straight, dim, angled)
✅ Path helpers
✅ Blend modes
✅ Flexbox-like layout
✅ Clipping helpers

This documentation teaches you **from the ground up**, starting with the simplest operations and building toward advanced drawing.

---

# **Creating a Canvas**

---

## **Constructor Overload 1 — Fixed Size**

```ts
constructor(width: number, height: number)
```

### ✅ Explanation

Creates a new canvas with the given width and height.

### ✅ Example

```ts
const canvas = new CanvCass(800, 600);
```

---

## **Constructor Overload 2 — With Background Config**

```ts
constructor(config: CanvCass.CreateConfig)
```

### ✅ Explanation

Creates a canvas with width, height, and optional background.

### ✅ Example

```ts
const canvas = new CanvCass({
  width: 800,
  height: 600,
  background: '#1a1a1a'
});
```

---

## **Premade Canvas**

```ts
static premade(): CanvCass
```

### ✅ Explanation

Creates a default-sized canvas using internal static `preW` and `preH`.

### ✅ Example

```ts
const canvas = CanvCass.premade();
```

---

## **Change Resolution / Scale**

```ts
changeScale(size: number): void
```

### ✅ Explanation

Scales the internal canvas resolution. Useful for higher DPI exports; increases memory.

### ✅ Example

```ts
canvas.changeScale(2); // high resolution
```

---

## **Reset Canvas**

```ts
reset(): void
```

### ✅ Explanation

Resets canvas width, height, and transform matrix to defaults.

### ✅ Example

```ts
canvas.reset();
```

---

# **Canvas Geometry & Config**

Every property below is **read-only**.

---

## **Canvas Config**

```ts
readonly config: CanvCass.CreateConfig
```

### ✅ Explanation

The configuration object passed during construction.

---

## **Width / Height**

```ts
readonly width: number
readonly height: number
readonly realWidth: number
readonly realHeight: number
```

### ✅ Explanation

* `width`/`height` = intended logical size
* `realWidth`/`realHeight` = scaled size

### ✅ Example

```ts
console.log(canvas.width, canvas.realWidth);
```

---

## **Canvas Edges**

```ts
readonly left: number      // always 0
readonly top: number       // always 0
readonly right: number     // == width
readonly bottom: number    // == height
```

### ✅ Example

```ts
console.log(canvas.right, canvas.bottom);
```

---

## **Canvas Center**

```ts
readonly centerX: number   // width / 2
readonly centerY: number   // height / 2
```

### ✅ Example

```ts
console.log(canvas.centerX, canvas.centerY);
```

---

## **Canvas Rect**

```ts
readonly rect: CanvCass.Rect
```

### ✅ Explanation

Returns a full rect representing the entire canvas.

### ✅ Example

```ts
const full = canvas.rect;
console.log(full.centerX);
```

---

# **Rect Tools**

---

## **Create Rect**

```ts
static createRect(basis: Partial<CanvCass.MakeRectParam>): CanvCass.Rect
```

### ✅ Explanation

Builds a complete rect even with partial input (auto-completes right/center/etc.)

### ✅ Example

```ts
const rect = CanvCass.createRect({ width: 200, height: 100, left: 50 });
```

---

# **Context, Blending & Export**

---

## **Set Blend Mode**

```ts
setBlendMode(op: SKRSContext2D["globalCompositeOperation"]): void
```

### ✅ Example

```ts
canvas.setBlendMode('multiply');
```

---

## **Reset Blend Mode**

```ts
resetBlendMode(): void
```

---

## **Temporary Context Access**

```ts
withContext(cb: (ctx: SKRSContext2D) => void): void
```

### ✅ Explanation

Automatically saves/restores state.
⚠️ DO NOT call `save()` or `restore()` inside the callback.

### ✅ Example

```ts
canvas.withContext(ctx => {
  ctx.fillStyle = 'red';
  ctx.fillRect(0, 0, 100, 100);
});
```

---

## **Export to PNG**

```ts
toPng(): Buffer<ArrayBufferLike>
```

### ✅ Example

```ts
require('fs').writeFileSync('output.png', canvas.toPng());
```

---

## **Export to Stream**

```ts
toStream(): Promise<ReadStream>
```

### ✅ Example

```ts
const stream = await canvas.toStream();
stream.pipe(fs.createWriteStream('output.png'));
```

---

# **Drawing Shapes**

---

## ✅ **drawBackground**

```ts
drawBackground(): Promise<void>
```

### ✅ Example

```ts
await canvas.drawBackground();
```

---

## ✅ **drawBox** (Multiple Overloads)

### **Overload 1 — Rect Object**

```ts
drawBox(style?: { rect: CanvCass.Rect } & Partial<CanvCass.DrawBoxInlineParam>): void
```

### **Overload 2 — Inline Rect Creation**

```ts
drawBox(style: CanvCass.DrawBoxInlineParam): void
```

### **Overload 3 — "Legacy" Format**

```ts
drawBox(left: number, top: number, width: number, height: number, style?: Partial<CanvCass.DrawBoxInlineParam>): void
```

### ✅ Explanation

Draw rectangles with optional fill, stroke, and corner radius.

### ✅ Example

```ts
canvas.drawBox({
  left: 50, top: 50, width: 200, height: 120,
  fill: 'purple', stroke: 'white', strokeWidth: 3
});
```

---

## ✅ **drawPolygon**

```ts
drawPolygon(points: number[][], style?: CanvCass.DrawParam): void
```

### ✅ Example

```ts
canvas.drawPolygon(
  [[0,0],[100,50],[50,100]],
  { fill: 'lime', stroke: 'black', strokeWidth: 2 }
);
```

---

## ✅ **drawLine**

```ts
drawLine(start: [number, number], end: [number, number], style?: CanvCass.DrawParam): void
drawLine(points: [number, number][], style?: CanvCass.DrawParam): void
```

### ✅ Example

```ts
canvas.drawLine([10,10], [200,80], { stroke: 'red', strokeWidth: 4 });
```

---

## ✅ **drawFromPath**

```ts
drawFromPath(
  path: Path2D,
  style?: { fill?: CanvCass.Color; stroke?: CanvCass.Color; strokeWidth?: number }
): void
```

### ✅ Example

```ts
const path = new Path2D();
path.rect(50, 50, 200, 100);
canvas.drawFromPath(path, { fill: 'cyan' });
```

---

## ✅ **drawCircle**

```ts
drawCircle(center: [number, number], radius: number, style?: CanvCass.DrawCircleParamN): void
drawCircle(config: CanvCass.DrawCircleParam): void
```

### ✅ Example

```ts
canvas.drawCircle([150,150], 80, { fill: 'gold', stroke: 'black', strokeWidth: 4 });
```

---

# **Text Rendering**

This section is HUGE — and fully complete.

---

## ✅ **setFont**

```ts
setFont(family: string): void
```

### ✅ Example

```ts
canvas.setFont('Arial');
```

---

## ✅ **resetFont**

```ts
resetFont(): void
```

### ✅ Example

```ts
canvas.resetFont();
```

---

## ✅ **drawText** (3 Overloads)

```ts
drawText(text: string, x: number, y: number, options?: Partial<CanvCass.DrawTextParam>): CanvCass.DrawTextResult
drawText(text: string, options: Partial<CanvCass.DrawTextParam>): CanvCass.DrawTextResult
drawText(config: CanvCass.DrawTextParam): CanvCass.DrawTextResult
```

### ✅ Explanation

Draws text with:

* Auto line wrapping
* Alignment
* Vertical alignment
* Stroke
* Letter spacing
* Line height
* Direction control
* Font type presets

### ✅ Simple Example

```ts
canvas.drawText("Hello World", 100, 80, {
  size: 32,
  fill: 'white',
  align: 'center'
});
```

### ✅ Multiline Example

```ts
canvas.drawText({
  text: "This text wraps automatically.",
  x: 50,
  y: 100,
  breakMaxWidth: 200,
  fill: 'white'
});
```

---

# **Images**

## ✅ drawImage (overloads)

```ts
drawImage(image: Image, left: number, top: number, options?: CanvCass.DrawImageConfig): Promise<void>
drawImage(src: string | Buffer, left: number, top: number, options?: CanvCass.DrawImageConfig): Promise<void>
```

### ✅ Explanation

Draw images from file paths, buffers, or napi-rs `Image` objects. Supports cropping, resizing, and clip masks.

### ✅ Example

```ts
await canvas.drawImage('photo.jpg', 0, 0, { width: 300 });
```

---

# **Gradients**

---

## ✅ **createDim**

```ts
createDim(
  rect: CanvCass.Rect,
  options?: { fadeStart?: number; fadeEnd?: number; color?: string }
): CanvasGradient
```

### ✅ Example

```ts
const dim = canvas.createDim(canvas.rect, { color: 'black', fadeEnd: 0.8 });
```

---

## ✅ **defaultGradient**

```ts
defaultGradient(width: number, height: number): CanvasGradient
```

### ✅ Example

```ts
ctx.fillStyle = canvas.defaultGradient(800, 600);
```

---

## ✅ **tiltedGradient**

```ts
tiltedGradient(
  width: number,
  height: number,
  angleRad: number,
  colorStops: [number, string][]
): CanvasGradient
```

### ✅ Example

```ts
const grad = canvas.tiltedGradient(400, 400, Math.PI/3, [
  [0, 'red'],
  [1, 'blue']
]);
```

---

# **Paths**

---

## ✅ rectToPath

```ts
static rectToPath(rect: CanvCass.Rect): Path2D
```

### ✅ Example

```ts
const path = CanvCass.rectToPath(rect);
```

---

## ✅ createCirclePath

```ts
static createCirclePath(center: [number, number], radius: number): Path2D
```

---

## ✅ createCorneredRectPath

```ts
static createCorneredRectPath(radius: number, rect: CanvCass.Rect): Path2D
```

---

# **Clipping**

---

## ✅ withClip

```ts
withClip(path: Path2D, cb: () => void): void
```

---

## ✅ withClipAsync

```ts
withClipAsync(path: Path2D, cb: () => Promise<void>): Promise<void>
```

---

# **Layout (Flexbox-like)**

---

## ✅ drawFlexbox

```ts
drawFlexbox(
  container: {
    rect: CanvCass.Rect;
    flexDirection?: "row" | "column";
    justifyContent?: "flex-start" | "center" | "flex-end" | "space-between" | "space-around";
    alignItems?: "flex-start" | "center" | "flex-end" | "stretch";
    gap?: number;
  },
  children: Array<
    (Partial<CanvCass.MakeRectParam> & { fill?: CanvCass.Color }) |
    ((rect: CanvCass.Rect, index: number) => void)
  >
): void
```

### ✅ Example

```ts
canvas.drawFlexbox(
  { rect: canvas.rect, flexDirection: 'row', gap: 10 },
  [
    { width: 100, height: 100, fill: 'red' },
    { width: 100, height: 100, fill: 'blue' }
  ]
);
```

---

# **Measurements & Text Utilities**

---

## ✅ measureText

```ts
measureText(style: CanvCass.MeasureTextParam): _napi_rs_canvas.TextMetrics
```

---

## ✅ splitBreak

```ts
splitBreak(style: CanvCass.MeasureTextParam, maxW: number): string[]
```

---

## ✅ splitBreakDetailed

```ts
splitBreakDetailed(
  style: CanvCass.MeasureTextParam,
  maxW: number
): { lines: string[]; maxWidth: number }
```

---

## ✅ splitBreakOld

```ts
splitBreakOld(style: CanvCass.MeasureTextParam, maxW: number): string[]
```

---

## ✅ lineYs

```ts
static lineYs(height: number, lines: number, offset?: number): number[]
```

---

# **Fonts**

---

## ✅ registerFont

```ts
static registerFont(font: CanvCass.Font): void
```

### ✅ Example

```ts
CanvCass.registerFont({
  name: 'Roboto',
  path: './fonts/Roboto.ttf'
});
```

---

## ✅ Global Fonts

```ts
static fonts: _napi_rs_canvas.IGlobalFonts
```

---

# **Loading Images**

---

## ✅ loadImage

```ts
function loadImage(
  source: string | URL | Buffer | ArrayBufferLike | Uint8Array | Image | stream.Readable,
  options?: LoadImageOptions
): Promise<Image | undefined>
```

### ✅ Example

```ts
const img = await CanvCass.loadImage('photo.png');
```

# **Credits**

**CanvCass** was created and maintained by **Liane Cagara**.

Special thanks to:

* **@napi-rs/canvas** — for providing the high-performance Node.js canvas foundation.
* **Node.js** — for powering the runtime environment.
* **TypeScript** — for enabling precise type safety and developer-friendly APIs.
* **Open Source Contributors** — whose libraries, ideas, and inspiration made this project possible.

> Inspired by the simplicity of browser Canvas APIs and the power of server-side rendering.


