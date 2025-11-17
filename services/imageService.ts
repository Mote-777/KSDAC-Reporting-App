export const getImageDimensions = (dataUrl: string): Promise<{ width: number, height: number }> => {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
            resolve({ width: img.width, height: img.height });
        };
        img.onerror = (err) => {
            console.error("Could not get image dimensions, falling back to 1:1.", err);
            resolve({ width: 500, height: 500 }); // Fallback
        };
        img.src = dataUrl;
    });
};

function drawRoundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) {
    if (width < 2 * radius) radius = width / 2;
    if (height < 2 * radius) radius = height / 2;
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + width, y, x + width, y + height, radius);
    ctx.arcTo(x + width, y + height, x, y + height, radius);
    ctx.arcTo(x, y + height, x, y, radius);
    ctx.arcTo(x, y, x + width, y, radius);
    ctx.closePath();
}

export const applyFrameAndGetBase64 = async (imageUrl: string, frame: any, frameThickness: number = 2, maxDim: number = 1000): Promise<string> => {
    if (!frame || frame.id === 'none' || !frame.pptx) {
        return imageUrl;
    }

    try {
        const img = new Image();
        img.crossOrigin = "anonymous";
        await new Promise<void>((resolve, reject) => { 
            img.onload = () => resolve();
            img.onerror = reject;
            img.src = imageUrl; 
        });

        let scaledWidth = img.width;
        let scaledHeight = img.height;

        if (scaledWidth > maxDim || scaledHeight > maxDim) {
            const aspectRatio = img.width / img.height;
            if (aspectRatio >= 1) {
                scaledWidth = maxDim;
                scaledHeight = maxDim / aspectRatio;
            } else {
                scaledHeight = maxDim;
                scaledWidth = maxDim * aspectRatio;
            }
        }

        const BASE_THICKNESS_PPTX = 2;
        const thicknessMultiplier = (frameThickness || BASE_THICKNESS_PPTX) / BASE_THICKNESS_PPTX;

        const {
            padding: basePadding = 0,
            bottomPadding: baseBottomPadding,
            fill,
            gradient,
            borderRadius = 0,
        } = frame.pptx;

        const padding = basePadding * thicknessMultiplier;
        const finalBottomPadding = (baseBottomPadding ?? basePadding) * thicknessMultiplier;

        const canvasWidth = scaledWidth + padding * 2;
        const canvasHeight = scaledHeight + padding + finalBottomPadding;

        const canvas = document.createElement('canvas');
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) return imageUrl;

        if (borderRadius > 0) {
            drawRoundedRect(ctx, 0, 0, canvasWidth, canvasHeight, borderRadius);
            ctx.clip(); // Clip to rounded rectangle path
        }

        if (gradient) {
            const grad = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight);
            const step = 1 / (gradient.length - 1);
            gradient.forEach((color: string, index: number) => {
                grad.addColorStop(index * step, `#${color}`);
            });
            ctx.fillStyle = grad;
        } else if (fill) {
            ctx.fillStyle = `#${fill}`;
        }
        if (fill || gradient) {
            ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        }

        ctx.drawImage(img, padding, padding, scaledWidth, scaledHeight);

        return canvas.toDataURL('image/png');

    } catch(error) {
        console.error("Error applying frame to image, returning original.", error);
        return imageUrl;
    }
};
