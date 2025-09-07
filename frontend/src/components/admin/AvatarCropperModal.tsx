import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

type Props = {
  imageFile: File;
  onCancel: () => void;
  onConfirm: (blob: Blob) => void;
};

// Simple avatar cropper with pan/zoom and circular live preview. Exports exact masked PNG.
export const AvatarCropperModal: React.FC<Props> = ({ imageFile, onCancel, onConfirm }) => {
  const [imageUrl, setImageUrl] = useState<string>('');
  const [scale, setScale] = useState<number>(1);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const panStartRef = useRef<{ x: number; y: number } | null>(null);

  const previewSize = 320; // px for on-screen preview
  const exportSize = 600;  // px for exported PNG (higher res)

  const imgRef = useRef<HTMLImageElement | null>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const url = URL.createObjectURL(imageFile);
    setImageUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [imageFile]);

  // Load image element
  useEffect(() => {
    if (!imageUrl) return;
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      // initial scale to cover preview circle
      const minScale = getMinScaleToCover(img.width, img.height, previewSize);
      setScale(minScale);
      setOffset({ x: 0, y: 0 });
      drawPreview();
    };
    img.src = imageUrl;
  }, [imageUrl]);

  const getMinScaleToCover = (imgW: number, imgH: number, box: number) => {
    const scaleX = box / imgW;
    const scaleY = box / imgH;
    return Math.max(scaleX, scaleY);
  };

  const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));

  const drawPreview = () => {
    const canvas = previewCanvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;

    canvas.width = previewSize;
    canvas.height = previewSize;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Clip to circle for live preview
    ctx.save();
    ctx.beginPath();
    ctx.arc(previewSize / 2, previewSize / 2, previewSize / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    // Draw background for transparency visualization
    ctx.fillStyle = '#0b0b0b';
    ctx.fillRect(0, 0, previewSize, previewSize);

    // Compute draw size and position
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    const cx = previewSize / 2 + offset.x;
    const cy = previewSize / 2 + offset.y;
    const x = cx - drawW / 2;
    const y = cy - drawH / 2;

    ctx.drawImage(img, x, y, drawW, drawH);
    ctx.restore();

    // Optional: draw circular frame overlay
    ctx.beginPath();
    ctx.arc(previewSize / 2, previewSize / 2, previewSize / 2 - 2, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  // Redraw on transform changes
  useEffect(() => {
    drawPreview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scale, offset.x, offset.y]);

  const onWheel: React.WheelEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault();
    if (!imgRef.current) return;
    const minScale = getMinScaleToCover(imgRef.current.width, imgRef.current.height, previewSize);
    const maxScale = minScale * 4;
    const nextScale = clamp(scale * (e.deltaY < 0 ? 1.05 : 0.95), minScale, maxScale);
    setScale(nextScale);
  };

  const onPointerDown: React.PointerEventHandler<HTMLDivElement> = (e) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setIsPanning(true);
    panStartRef.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
  };

  const onPointerMove: React.PointerEventHandler<HTMLDivElement> = (e) => {
    if (!isPanning || !panStartRef.current) return;
    const nx = e.clientX - panStartRef.current.x;
    const ny = e.clientY - panStartRef.current.y;
    setOffset({ x: nx, y: ny });
  };

  const onPointerUp: React.PointerEventHandler<HTMLDivElement> = (e) => {
    setIsPanning(false);
    panStartRef.current = null;
  };

  const handleConfirm = async () => {
    const img = imgRef.current;
    if (!img) return;

    // Render at exportSize with circular mask using same transforms
    const canvas = document.createElement('canvas');
    canvas.width = exportSize;
    canvas.height = exportSize;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.beginPath();
    ctx.arc(exportSize / 2, exportSize / 2, exportSize / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    // Background fill for outside area (transparent export)
    ctx.clearRect(0, 0, exportSize, exportSize);

    // Scale offsets proportionally from preview to export
    const scaleFactor = exportSize / previewSize;
    const drawW = img.width * scale * scaleFactor;
    const drawH = img.height * scale * scaleFactor;
    const cx = exportSize / 2 + offset.x * scaleFactor;
    const cy = exportSize / 2 + offset.y * scaleFactor;
    const x = cx - drawW / 2;
    const y = cy - drawH / 2;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, x, y, drawW, drawH);
    ctx.restore();

    canvas.toBlob((blob) => {
      if (blob) onConfirm(blob);
    }, 'image/png');
  };

  return (
    <div className="fixed inset-0 z-[10000] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-background rounded-lg border border-border/30 shadow-2xl">
        <div className="p-4 border-b border-border/20 flex items-center justify-between">
          <h3 className="text-lg font-semibold">Adjust Profile Image</h3>
        </div>
        <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Live circular preview */}
          <div className="flex flex-col items-center gap-4">
            <div
              className="relative"
              style={{ width: previewSize, height: previewSize }}
              onWheel={onWheel}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
            >
              <canvas
                ref={previewCanvasRef}
                className="block rounded-full border border-border/30 shadow-lg select-none touch-none"
                style={{ width: previewSize, height: previewSize }}
              />
              <div className="absolute -inset-2 rounded-full pointer-events-none border-2 border-white/10" />
            </div>
            <div className="w-full">
              <label className="text-sm text-muted-foreground">Zoom</label>
              <input
                type="range"
                min={0}
                max={100}
                defaultValue={0}
                onChange={(e) => {
                  if (!imgRef.current) return;
                  const minScale = getMinScaleToCover(imgRef.current.width, imgRef.current.height, previewSize);
                  const maxScale = minScale * 4;
                  const t = Number(e.target.value) / 100; // 0..1
                  const next = minScale * Math.pow(maxScale / minScale, t);
                  setScale(next);
                }}
                className="w-full"
              />
            </div>
            <p className="text-xs text-muted-foreground text-center">Tip: drag to reposition, scroll to zoom</p>
          </div>

          {/* Guide text / side preview */}
          <div className="space-y-4">
            <div className="text-sm text-muted-foreground">
              The image will be saved exactly as shown in the circular preview.
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" onClick={onCancel}>Cancel</Button>
              <Button onClick={handleConfirm}>Save</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvatarCropperModal;


