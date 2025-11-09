import * as stream from 'stream';
import * as _napi_rs_canvas from '@napi-rs/canvas';
import { SKRSContext2D, Path2D, CanvasGradient, Image, CanvasTextAlign, CanvasTextBaseline, LoadImageOptions } from '@napi-rs/canvas';
import { ReadStream } from 'fs';

/**
 * CanvCass by lianecagara
 * ========
 * A high-level napi-rs canvas wrapper with quality of life features.
 */
declare class CanvCass implements CanvCass.Rect {
    #private;
    /**
     * Registers a new font file to the system.
     * @param font contains a relative path and name of the font file.
     */
    static registerFont(font: CanvCass.Font): void;
    /**
     * Reference to napi-rs canvas GlobalFonts
     */
    static fonts: _napi_rs_canvas.IGlobalFonts;
    /**
     * Creates a multi-purpose rect object that contains important layout-related coordinates like left, top, width, height, right, bottom, centerX, and centerY
     * @param basis The reference partial data like width, height, top and left
     * @returns a rect.
     */
    static createRect(basis: Partial<CanvCass.MakeRectParam>): CanvCass.Rect;
    /**
     * Creates a CanvCass instance with just width and height.
     * @param width
     * @param height
     */
    constructor(width: number, height: number);
    /**
     * Creates a CanvCass instance with width, height and background.
     * @param config
     */
    constructor({ width, height, background }: CanvCass.CreateConfig);
    /**
     * @returns The pre-made canvas size.
     */
    static premade(): CanvCass;
    /**
     * Changes the resolution of the canvas, might cost more memory.
     * @param size the multiplier for current resolution.l
     */
    changeScale(size: number): void;
    /**
     * Resets transform and width and height of the canvas.
     */
    reset(): void;
    /**
     * Default width.
     */
    static preW: number;
    /**
     * Default height.
     */
    static preH: number;
    /**
     * Exposes the configuration (do not modify.)
     */
    get config(): CanvCass.CreateConfig;
    /**
     * Exposes the current canvas width (might not be reliable when scaled.)
     */
    get realWidth(): number;
    /**
     * Exposes the current canvas height (might not be reliable when scaled.)
     */
    get realHeight(): number;
    /**
     * Exposes the configuration width. (Read-only)
     */
    get width(): number;
    /**
     * Exposes the configuration width. (Read-only)
     */
    get height(): number;
    /**
     * Left (X) coordinates of the canvas. Always zero.
     */
    get left(): number;
    /**
     * Top (Y) coordinates of the canvas. Always zero.
     */
    get top(): number;
    /**
     * Right (X) coordinates of the canvas. Always equal to the width.
     */
    get right(): number;
    /**
     * Bottom (Y) coordinates of the canvas. Always equal to the height.
     */
    get bottom(): number;
    /**
     * Center (X) coordinates of the canvas. Always equal to the width/2.
     */
    get centerX(): number;
    /**
     * Center (Y) coordinates of the canvas. Always equal to the height/2.
     */
    get centerY(): number;
    /**
     * Draws the default background.
     */
    drawBackground(): Promise<void>;
    /**
     * Creates an isolated rect object using canvas rect-related properties.
     */
    get rect(): CanvCass.Rect;
    setBlendMode(compositeOperation: SKRSContext2D["globalCompositeOperation"]): void;
    resetBlendMode(): void;
    /**
     * Gives (unsafe) access to the actual canvas context. Automatically saves and restore. DO NOT USE SAVE AND RESTORE inside.
     * * @param cb the callback that might use the context.
     */
    withContext(cb: (ctx: SKRSContext2D) => void): void;
    /**
     * Returns a png buffer of the canvas.
     */
    toPng(): Buffer<ArrayBufferLike>;
    /**
     * Creates and returns a ReadStream of the canvas (uses the disk temporarily.)
     */
    toStream(): Promise<ReadStream>;
    /**
     * Draws or paints a box or a rectangular 2d shape with the specificed rect and fill/stroke.
     */
    drawBox(style?: {
        rect: CanvCass.Rect;
    } & Partial<CanvCass.DrawBoxInlineParam>): void;
    /**
     * Draws or paints a box or a rectangular 2d shape with the specificed rect-creation config and fill/stroke.
     */
    drawBox(style: CanvCass.DrawBoxInlineParam): void;
    /**
     * Draws or paints a box or a rectangular 2d shape with the legacy fillRect/strokeRect format but with style as 5th argument.
     */
    drawBox(left: number, top: number, width: number, height: number, style?: Partial<CanvCass.DrawBoxInlineParam>): void;
    /**
     * Draws any polygon possible using points.
     * @param points
     * @param style
     */
    drawPolygon(points: number[][], style?: CanvCass.DrawParam): void;
    /**
     * A high-level way to draw a line.
     * @param start
     * @param end
     * @param style
     */
    drawLine(start: [number, number], end: [number, number], style?: CanvCass.DrawParam): void;
    drawLine(points: [number, number][], style?: CanvCass.DrawParam): void;
    drawFromPath(path: Path2D, style?: {
        fill?: CanvCass.Color;
        stroke?: CanvCass.Color;
        strokeWidth?: number;
    }): void;
    /**
     * Draws a 360° circle with the specificed cx, cy and radius.
     * @param center
     * @param radius
     * @param style
     */
    drawCircle(center: [number, number], radius: number, style?: CanvCass.DrawCircleParamN): void;
    /**
     * Draws a 360° circle with the specificed config object.
     */
    drawCircle(config: CanvCass.DrawCircleParam): void;
    /**
     * A high level way of drawing a child with proper layout (flex-like) by providing a container and a children.
     * @param container
     * @param children
     */
    drawFlexbox(container: {
        rect: CanvCass.Rect;
        flexDirection?: "row" | "column";
        justifyContent?: "flex-start" | "center" | "flex-end" | "space-between" | "space-around";
        alignItems?: "flex-start" | "center" | "flex-end" | "stretch";
        gap?: number;
    }, children: Array<(Partial<CanvCass.MakeRectParam> & {
        fill?: CanvCass.Color;
    }) | ((rect: CanvCass.Rect, index: number) => void)>): void;
    setFont(family: string): void;
    resetFont(): void;
    /**
     * Another High-Level function that fills text and breaking the text automatically if a width is specified.
     * @param text The content
     * @param x the reference x.
     * @param y the reference y.
     * @param options More customization like align, vAlign, breakMaxWidth and breakTo.
     */
    drawText(text: string, x: number, y: number, options?: Partial<CanvCass.DrawTextParam>): CanvCass.DrawTextResult;
    /**
     * Another High-Level function that fills text and breaking the text automatically if a width is specified.
     * @param text The content
     * @param options X, Y and customization like align, vAlign, breakMaxWidth and breakTo.
     */
    drawText(text: string, options: Partial<CanvCass.DrawTextParam>): CanvCass.DrawTextResult;
    /**
     * Another High-Level function that fills text and breaking the text automatically if a width is specified.
     * @param config Text, X, Y and customization like align, vAlign, breakMaxWidth and breakTo.
     */
    drawText(config: CanvCass.DrawTextParam): CanvCass.DrawTextResult;
    /**
     * Creats a slightly dim gradient, perfect for photo overlays.
     * @param rect
     * @param options
     * @returns a canvas gradient.
     */
    createDim(rect: CanvCass.Rect, options?: {
        fadeStart?: number;
        fadeEnd?: number;
        color?: string;
    }): CanvasGradient;
    /**
     * Converts any CanvCass Rect into a Path2D.
     * @param rect
     * @returns A Path2D
     */
    static rectToPath(rect: CanvCass.Rect): Path2D;
    /**
     * Creates a circle path 2D.
     * @param center
     * @param radius
     * @returns
     */
    static createCirclePath(center: [number, number], radius: number): Path2D;
    /**
     * Creates a cornered rectangle path 2D.
     * @param radius - The radius of the corners
     * @param rect - The reference rect.
     * @returns A Path2D object representing the cornered rectangle
     */
    static createCorneredRectPath(radius: number, rect: CanvCass.Rect): Path2D;
    static colorA: string;
    static colorB: string;
    defaultGradient(width: number, height: number): CanvasGradient;
    /**
     * Typically measures a text with a given config.
     * @param style
     */
    measureText(style: CanvCass.MeasureTextParam): _napi_rs_canvas.TextMetrics;
    /**
     * Splits lines based on max width and text config.
     * @param style
     * @param maxW
     * @returns
     */
    splitBreak(style: CanvCass.MeasureTextParam, maxW: number): string[];
    /**
     * Splits lines based on max width and text config.
     * @param style
     * @param maxW
     * @returns
     */
    splitBreakDetailed(style: CanvCass.MeasureTextParam, maxW: number): {
        lines: string[];
        maxWidth: number;
    };
    splitBreakOld(style: CanvCass.MeasureTextParam, maxW: number): string[];
    /**
     * Generates an angled gradient.
     * @param width
     * @param height
     * @param angleRad
     * @param colorStops
     * @returns
     */
    tiltedGradient(width: number, height: number, angleRad: number, colorStops: [number, string][]): CanvasGradient;
    /**
     * Draws any image src, Image, or Buffer.
     * @param image
     * @param left
     * @param top
     * @param options
     */
    drawImage(image: Image, left: number, top: number, options?: CanvCass.DrawImageConfig): Promise<void>;
    /**
     * Draws any image src, Image, or Buffer.
     * @param image
     * @param left
     * @param top
     * @param options
     */
    drawImage(src: string | Buffer, left: number, top: number, options?: CanvCass.DrawImageConfig): Promise<void>;
    withClip(path: Path2D, cb: () => void): void;
    withClipAsync(path: Path2D, cb: () => Promise<void>): Promise<void>;
}
declare namespace CanvCass {
    interface Font {
        name: string;
        path: string;
    }
    interface CreateConfig {
        width: number;
        height: number;
        background?: string | null;
    }
    type MakeRectParam = {
        width: number;
        height: number;
        top?: number;
        left?: number;
        centerX?: number;
        centerY?: number;
        right?: number;
        bottom?: number;
    };
    interface DrawParam {
        stroke?: string;
        fill?: Color;
        strokeWidth?: number;
    }
    type DrawBoxInlineParam = DrawParam & MakeRectParam & {
        cornerRadius?: number;
    };
    type DrawBoxParam = DrawParam & {
        cornerRadius?: number;
    };
    interface Rect {
        width: number;
        height: number;
        centerX: number;
        centerY: number;
        top: number;
        left: number;
        bottom: number;
        right: number;
    }
    interface DrawCircleParam extends DrawParam {
        center: [number, number];
        radius: number;
    }
    interface DrawCircleParamN extends DrawParam {
        center?: [number, number];
        radius?: number;
    }
    interface DrawTextResult extends DrawTextParam {
        rect: Rect;
        lines: string[];
        linePos: [number, number][];
        lineHeight: number;
        direction: number;
        newY: number;
    }
    interface DrawTextParam {
        /**
         * The text you wanna draw.
         */
        text: string;
        /**
         * Space between characters
         */
        letterSpacing?: number;
        /**
         * Reference X (depends on align.)
         */
        x: number;
        /**
         * Reference Y (depends on baseline and vAlign.)
         */
        y: number;
        /**
         * The line spacing whenever a line breaks.
         */
        yMargin?: number;
        /**
         * Maximum width before the text or line breaks. Default to Infinity.
         */
        breakMaxWidth?: number;
        /**
         * Changes whether the text will break naturally (to bottom) or opposite (top)
         */
        breakTo?: "top" | "bottom" | "center";
        /**
         * Don't use this no matter what.
         */
        cssFont?: string;
        /**
         * Default stable font options (for the sake of standardization.)
         */
        fontType?: "cbold" | "cnormal" | "css" | "auto";
        /**
         * Use a font family, default Cassieah/Cassieah-Bold
         */
        fontFamily?: string;
        /**
         * Font size.
         */
        size?: number;
        /**
         * Color to fill. (default white.)
         */
        fill?: Color;
        /**
         * Color to stroke (default transparent.)
         */
        stroke?: string;
        /**
         * Stroke width, self explanatory, a stroke thickness.
         */
        strokeWidth?: number;
        /**
         * Text alignment or where it goes.
         */
        align?: CanvasTextAlign;
        /**
         * Don't use this no matter what.
         */
        baseline?: CanvasTextBaseline;
        /**
         * Aligns the text vertically based on half of the font size.
         */
        vAlign?: "middle" | "top" | "bottom";
    }
    interface MeasureTextParam {
        text: string;
        cssFont?: string;
        fontType?: DrawTextParam["fontType"];
        size?: number;
    }
    function lineYs(height: number, lines: number, offset?: number): number[];
    interface DrawImageConfig {
        width?: number;
        height?: number;
        clipTo?: Path2D;
        maximizeFit?: boolean;
        cropWidth?: number;
        cropHeight?: number;
        sourceOffsetLeft?: number;
        sourceOffsetTop?: number;
        left?: number;
        top?: number;
    }
    /**
     * In case you don't know what a color is, it is a color.. for Canvas.
     */
    type Color = string | CanvasGradient;
    /**
     * Loads an image 5 times before it gives up.
     * @param source Whatever, string, URL instance, a Buffer? ArrayBufferLike? Uint8Arrays, and finally Image of napi-rs canvas.
     * @param options More options you don't even need.
     * @returns The normalized napi-rs Image instance. It is NOT a stream. You may only use it for drawImage.
     */
    function loadImage(source: string | URL | Buffer | ArrayBufferLike | Uint8Array | Image | stream.Readable, options?: LoadImageOptions): Promise<Image | undefined>;
}

export { CanvCass };
