"use client";

import {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type {
  CustomDesignBox,
  CustomDesignState,
} from "@/lib/custom-design/types";
import {
  calculateDownscaleDimensions,
  reencodeImageThroughCanvas,
  validateCardFile,
} from "@/lib/custom-design/validation";
import {
  clampBox,
  qrSizeCheck,
  snapBoxToCenter,
  type QrSizeCheckResult,
} from "@/lib/custom-design/placement";
import {
  clearCustomDesign,
  loadCustomDesign,
  saveCustomDesign,
} from "@/lib/custom-design/storage";
import { loadImage } from "@/lib/custom-design/render";

export function useCustomDesignState() {
  const [designState, setDesignState] = useState<CustomDesignState | null>(null);
  const [selectedBox, setSelectedBox] = useState<"name" | "qr">("name");
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string>("");
  const [storageNotice, setStorageNotice] = useState<string>("");
  const [snappedCenter, setSnappedCenter] = useState<{
    x: boolean;
    y: boolean;
  }>({
    x: false,
    y: false,
  });

  const previewContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragRef = useRef<{
    isDragging: boolean;
    dragType: "move" | "resize";
    handle?: "tl" | "tr" | "bl" | "br";
    boxType: "name" | "qr";
    startX: number;
    startY: number;
    initialBox: CustomDesignBox;
  } | null>(null);

  // Load saved design from IndexedDB on mount
  useEffect(() => {
    let isMounted = true;
    loadCustomDesign().then(({ design, storageType }) => {
      if (!isMounted) return;
      if (design) {
        setDesignState(design);
      }
      if (storageType === "memory") {
        setStorageNotice(
          "IndexedDB is unavailable. Your custom design is safely stored in temporary memory for this session."
        );
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Save design on update
  const persistDesign = useCallback((nextState: CustomDesignState) => {
    setDesignState(nextState);
    saveCustomDesign(nextState).then(({ storageType, warning }) => {
      if (warning) setStorageNotice(warning);
      else if (storageType === "memory") {
        setStorageNotice(
          "IndexedDB is unavailable. Your custom design is safely stored in temporary memory."
        );
      } else {
        setStorageNotice("");
      }
    });
  }, []);

  // Handle file upload with magic byte check & canvas metadata stripping
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError("");
    setIsUploading(true);

    try {
      // 1. Safe binary magic bytes & dimension validator
      const validation = await validateCardFile(file);
      if (!validation.valid) {
        setUploadError(validation.error);
        setIsUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = "";
        return;
      }

      // 2. Load into HTMLImageElement
      const objectUrl = URL.createObjectURL(
        new Blob([validation.buffer], { type: validation.mimeType })
      );
      const img = await loadImage(objectUrl);
      URL.revokeObjectURL(objectUrl);

      // 3. Downscale math (max 2,000 px on longest side)
      const { width: targetWidth, height: targetHeight } =
        calculateDownscaleDimensions(validation.width, validation.height, 2000);

      // 4. Re-encode through canvas to strip metadata & EXIF
      const cleanDataUrl = reencodeImageThroughCanvas(
        img,
        targetWidth,
        targetHeight
      );

      // 5. Initialize sensible default box positions
      const defaultNameBox: CustomDesignBox = {
        x: Math.round(targetWidth * 0.15),
        y: Math.round(targetHeight * 0.22),
        width: Math.round(targetWidth * 0.7),
        height: Math.max(50, Math.round(targetHeight * 0.08)),
      };

      const qrSize = Math.max(140, Math.round(targetWidth * 0.22));
      const defaultQrBox: CustomDesignBox = {
        x: Math.round(targetWidth / 2 - qrSize / 2),
        y: Math.round(targetHeight * 0.72),
        width: qrSize,
        height: qrSize,
      };

      const newState: CustomDesignState = {
        imageSrc: cleanDataUrl,
        imageWidth: targetWidth,
        imageHeight: targetHeight,
        originalFileName: file.name,
        nameBox: defaultNameBox,
        qrBox: defaultQrBox,
        nameFontFamily: "Playfair Display, serif",
        nameFontSize: Math.max(24, Math.round(targetWidth * 0.038)),
        nameColor: "#2B1B14",
        nameAlign: "center",
        namePill: true,
        namePillColor: "rgba(255, 255, 255, 0.92)",
        nameTemplate: "Dear {name}",
        qrHasQuietZone: true,
        updatedAt: Date.now(),
      };

      persistDesign(newState);
      setIsUploading(false);
    } catch {
      setUploadError(
        "Failed to process your image. Please try again with another file."
      );
      setIsUploading(false);
    }
  };

  // Remove current design
  const handleRemoveDesign = async () => {
    await clearCustomDesign();
    setDesignState(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Update a box position or dimension with clamping & center snapping
  const updateBox = useCallback(
    (
      boxType: "name" | "qr",
      updater: (prev: CustomDesignBox) => CustomDesignBox,
      options?: { snap?: boolean }
    ) => {
      if (!designState) return;

      const currentBox =
        boxType === "name" ? designState.nameBox : designState.qrBox;
      let newBox = updater(currentBox);

      // QR box is strictly square (1:1)
      if (boxType === "qr") {
        const side = Math.max(newBox.width, newBox.height);
        newBox = { ...newBox, width: side, height: side };
      }

      // Center snap check
      if (options?.snap) {
        const snap = snapBoxToCenter(
          newBox,
          designState.imageWidth,
          designState.imageHeight,
          Math.max(6, Math.round(designState.imageWidth * 0.015))
        );
        newBox = snap;
        setSnappedCenter({
          x: snap.snappedToCenterX,
          y: snap.snappedToCenterY,
        });
      } else {
        newBox = clampBox(
          newBox,
          designState.imageWidth,
          designState.imageHeight
        );
        setSnappedCenter({ x: false, y: false });
      }

      const nextState: CustomDesignState = {
        ...designState,
        [boxType === "name" ? "nameBox" : "qrBox"]: newBox,
        updatedAt: Date.now(),
      };
      persistDesign(nextState);
    },
    [designState, persistDesign]
  );

  // Keyboard nudging for accessible box movement (1px, or 10px with Shift)
  const handleBoxKeyDown = (
    e: ReactKeyboardEvent<HTMLDivElement>,
    boxType: "name" | "qr"
  ) => {
    const step = e.shiftKey ? 10 : 1;
    let handled = false;

    if (e.key === "ArrowLeft") {
      updateBox(boxType, (b) => ({ ...b, x: b.x - step }), { snap: true });
      handled = true;
    } else if (e.key === "ArrowRight") {
      updateBox(boxType, (b) => ({ ...b, x: b.x + step }), { snap: true });
      handled = true;
    } else if (e.key === "ArrowUp") {
      updateBox(boxType, (b) => ({ ...b, y: b.y - step }), { snap: true });
      handled = true;
    } else if (e.key === "ArrowDown") {
      updateBox(boxType, (b) => ({ ...b, y: b.y + step }), { snap: true });
      handled = true;
    }

    if (handled) {
      e.preventDefault();
      setSelectedBox(boxType);
    }
  };

  // Convert screen coordinates into base image coordinate space
  const getScaleFactor = useCallback(() => {
    if (!previewContainerRef.current || !designState) return 1;
    const displayedWidth = previewContainerRef.current.clientWidth || 1;
    return designState.imageWidth / displayedWidth;
  }, [designState]);

  // Pointer drag start
  const handlePointerDown = (
    e: ReactPointerEvent<HTMLDivElement>,
    boxType: "name" | "qr",
    dragType: "move" | "resize",
    handle?: "tl" | "tr" | "bl" | "br"
  ) => {
    e.stopPropagation();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);

    setSelectedBox(boxType);
    const box = boxType === "name" ? designState!.nameBox : designState!.qrBox;

    dragRef.current = {
      isDragging: true,
      dragType,
      handle,
      boxType,
      startX: e.clientX,
      startY: e.clientY,
      initialBox: { ...box },
    };
  };

  // Pointer drag move
  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current?.isDragging || !designState) return;

    const { dragType, handle, boxType, startX, startY, initialBox } =
      dragRef.current;
    const scale = getScaleFactor();
    const deltaX = (e.clientX - startX) * scale;
    const deltaY = (e.clientY - startY) * scale;

    if (dragType === "move") {
      updateBox(
        boxType,
        () => ({
          ...initialBox,
          x: initialBox.x + deltaX,
          y: initialBox.y + deltaY,
        }),
        { snap: true }
      );
    } else if (dragType === "resize" && handle) {
      updateBox(
        boxType,
        () => {
          let newX = initialBox.x;
          let newY = initialBox.y;
          let newW = initialBox.width;
          let newH = initialBox.height;

          if (handle === "br") {
            newW = Math.max(30, initialBox.width + deltaX);
            newH = Math.max(30, initialBox.height + deltaY);
          } else if (handle === "bl") {
            newW = Math.max(30, initialBox.width - deltaX);
            newH = Math.max(30, initialBox.height + deltaY);
            newX = initialBox.x + (initialBox.width - newW);
          } else if (handle === "tr") {
            newW = Math.max(30, initialBox.width + deltaX);
            newH = Math.max(30, initialBox.height - deltaY);
            newY = initialBox.y + (initialBox.height - newH);
          } else if (handle === "tl") {
            newW = Math.max(30, initialBox.width - deltaX);
            newH = Math.max(30, initialBox.height - deltaY);
            newX = initialBox.x + (initialBox.width - newW);
            newY = initialBox.y + (initialBox.height - newH);
          }

          if (boxType === "qr") {
            const side = Math.max(newW, newH);
            return { x: newX, y: newY, width: side, height: side };
          }
          return { x: newX, y: newY, width: newW, height: newH };
        },
        { snap: false }
      );
    }
  };

  const handlePointerUp = () => {
    if (dragRef.current?.isDragging) {
      dragRef.current = null;
      setSnappedCenter({ x: false, y: false });
    }
  };

  // QR Size Check
  const qrCheck: QrSizeCheckResult = useMemo(() => {
    if (!designState) return { isTooSmall: false, recommendedSize: 150 };
    return qrSizeCheck(designState.imageWidth, designState.qrBox);
  }, [designState]);

  return {
    designState,
    setDesignState,
    selectedBox,
    setSelectedBox,
    isUploading,
    uploadError,
    storageNotice,
    snappedCenter,
    previewContainerRef,
    fileInputRef,
    persistDesign,
    handleFileUpload,
    handleRemoveDesign,
    updateBox,
    handleBoxKeyDown,
    getScaleFactor,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    qrCheck,
  };
}
