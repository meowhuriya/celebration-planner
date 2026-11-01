"use client";

import {
  useState,
  useCallback,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";
import type { FloorItem, Room } from "@/lib/floor";
import {
  snapToGrid,
  clampToRoom,
  roundFloat,
} from "@/lib/floor";

export type DragMode =
  | {
      type: "move";
      itemId: string;
      startX: number;
      startY: number;
      itemStartX: number;
      itemStartY: number;
    }
  | {
      type: "resize";
      itemId: string;
      corner: "nw" | "ne" | "se" | "sw";
      startX: number;
      startY: number;
      itemStartX: number;
      itemStartY: number;
      itemStartW: number;
      itemStartH: number;
    }
  | {
      type: "rotate";
      itemId: string;
      startAngle: number;
      itemStartRot: number;
      cx: number;
      cy: number;
    };

interface UseVenueCanvasInteractionsOptions {
  room: Room;
  svgRef: RefObject<SVGSVGElement | null>;
  snapEnabled: boolean;
  onSelect: (id: string | null) => void;
  onMoveItem: (id: string, x: number, y: number, snap?: boolean) => void;
  onResizeItem: (id: string, w: number, h: number, snap?: boolean) => void;
  onRotateItem: (id: string, rotation: number) => void;
  onDeleteItem: (id: string) => void;
  onUndo: () => void;
  onRedo: () => void;
  onAnnounce: (msg: string) => void;
}

export function useVenueCanvasInteractions({
  room,
  svgRef,
  snapEnabled,
  onSelect,
  onMoveItem,
  onResizeItem,
  onRotateItem,
  onDeleteItem,
  onUndo,
  onRedo,
  onAnnounce,
}: UseVenueCanvasInteractionsOptions) {
  const [dragMode, setDragMode] = useState<DragMode | null>(null);
  const [transientItem, setTransientItem] = useState<FloorItem | null>(null);

  // Convert client pointer coordinates to SVG room meter coordinates
  const clientToMeters = useCallback(
    (clientX: number, clientY: number) => {
      if (!svgRef.current) return { x: 0, y: 0 };
      const rect = svgRef.current.getBoundingClientRect();

      let vbX = 0;
      let vbY = 0;
      let vbWidth = room.widthM;
      let vbHeight = room.heightM;

      const baseVal = svgRef.current.viewBox?.baseVal;
      if (baseVal && baseVal.width > 0) {
        vbX = baseVal.x;
        vbY = baseVal.y;
        vbWidth = baseVal.width;
        vbHeight = baseVal.height;
      } else {
        const vbAttr = svgRef.current.getAttribute("viewBox");
        if (vbAttr) {
          const parts = vbAttr.split(/[\s,]+/).map(Number);
          if (parts.length === 4 && !parts.some(isNaN)) {
            [vbX, vbY, vbWidth, vbHeight] = parts;
          }
        }
      }

      const rectW = rect.width || 800;
      const rectH = rect.height || 600;
      const pxX = clientX - rect.left;
      const pxY = clientY - rect.top;
      const meterX = vbX + (pxX / rectW) * vbWidth;
      const meterY = vbY + (pxY / rectH) * vbHeight;
      return { x: meterX, y: meterY };
    },
    [room.widthM, room.heightM, svgRef]
  );

  const handlePointerDownItem = useCallback(
    (e: ReactPointerEvent<SVGElement>, item: FloorItem) => {
      e.stopPropagation();
      onSelect(item.id);

      if (item.locked) return;

      if ("setPointerCapture" in e.currentTarget) {
        e.currentTarget.setPointerCapture(e.pointerId);
      }

      const { x: mX, y: mY } = clientToMeters(e.clientX, e.clientY);
      setDragMode({
        type: "move",
        itemId: item.id,
        startX: mX,
        startY: mY,
        itemStartX: item.x,
        itemStartY: item.y,
      });
      setTransientItem(item);
    },
    [clientToMeters, onSelect]
  );

  const handlePointerDownResize = useCallback(
    (
      e: ReactPointerEvent<SVGElement>,
      item: FloorItem,
      corner: "nw" | "ne" | "se" | "sw"
    ) => {
      e.stopPropagation();
      if (item.locked) return;

      if ("setPointerCapture" in e.currentTarget) {
        e.currentTarget.setPointerCapture(e.pointerId);
      }

      const { x: mX, y: mY } = clientToMeters(e.clientX, e.clientY);
      setDragMode({
        type: "resize",
        itemId: item.id,
        corner,
        startX: mX,
        startY: mY,
        itemStartX: item.x,
        itemStartY: item.y,
        itemStartW: item.w,
        itemStartH: item.h,
      });
      setTransientItem(item);
    },
    [clientToMeters]
  );

  const handlePointerDownRotate = useCallback(
    (e: ReactPointerEvent<SVGElement>, item: FloorItem) => {
      e.stopPropagation();
      if (item.locked) return;

      if ("setPointerCapture" in e.currentTarget) {
        e.currentTarget.setPointerCapture(e.pointerId);
      }

      const { x: mX, y: mY } = clientToMeters(e.clientX, e.clientY);
      const cx = item.x + item.w / 2;
      const cy = item.y + item.h / 2;
      const startAngle = (Math.atan2(mY - cy, mX - cx) * 180) / Math.PI;

      setDragMode({
        type: "rotate",
        itemId: item.id,
        startAngle,
        itemStartRot: item.rotation,
        cx,
        cy,
      });
      setTransientItem(item);
    },
    [clientToMeters]
  );

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      if (!dragMode || !transientItem) return;

      const { x: mX, y: mY } = clientToMeters(e.clientX, e.clientY);
      const snap = e.altKey ? false : snapEnabled;

      if (dragMode.type === "move") {
        const dx = mX - dragMode.startX;
        const dy = mY - dragMode.startY;
        const rawX = dragMode.itemStartX + dx;
        const rawY = dragMode.itemStartY + dy;
        const nextX = snap ? snapToGrid(rawX) : roundFloat(rawX);
        const nextY = snap ? snapToGrid(rawY) : roundFloat(rawY);
        const clamped = clampToRoom(
          { ...transientItem, x: nextX, y: nextY },
          room
        );
        setTransientItem(clamped);
      } else if (dragMode.type === "resize") {
        const dx = mX - dragMode.startX;
        const dy = mY - dragMode.startY;
        let nextW = dragMode.itemStartW;
        let nextH = dragMode.itemStartH;

        if (dragMode.corner === "se") {
          nextW = Math.max(0.6, dragMode.itemStartW + dx);
          nextH = Math.max(0.6, dragMode.itemStartH + dy);
        } else if (dragMode.corner === "sw") {
          nextW = Math.max(0.6, dragMode.itemStartW - dx);
          nextH = Math.max(0.6, dragMode.itemStartH + dy);
        } else if (dragMode.corner === "ne") {
          nextW = Math.max(0.6, dragMode.itemStartW + dx);
          nextH = Math.max(0.6, dragMode.itemStartH - dy);
        } else if (dragMode.corner === "nw") {
          nextW = Math.max(0.6, dragMode.itemStartW - dx);
          nextH = Math.max(0.6, dragMode.itemStartH - dy);
        }

        if (transientItem.type === "roundTable") {
          const maxDim = Math.max(nextW, nextH);
          nextW = maxDim;
          nextH = maxDim;
        }

        const finalW = snap ? snapToGrid(nextW) : roundFloat(nextW);
        const finalH = snap ? snapToGrid(nextH) : roundFloat(nextH);
        const clamped = clampToRoom(
          { ...transientItem, w: finalW, h: finalH },
          room
        );
        setTransientItem(clamped);
      } else if (dragMode.type === "rotate") {
        const curAngle =
          (Math.atan2(mY - dragMode.cy, mX - dragMode.cx) * 180) / Math.PI;
        const deltaAngle = curAngle - dragMode.startAngle;
        let nextRot = (dragMode.itemStartRot + deltaAngle) % 360;
        if (nextRot < 0) nextRot += 360;
        if (snap) {
          nextRot = Math.round(nextRot / 15) * 15;
        }
        setTransientItem({ ...transientItem, rotation: roundFloat(nextRot) });
      }
    },
    [dragMode, transientItem, clientToMeters, snapEnabled, room]
  );

  const handlePointerUp = useCallback(() => {
    if (!dragMode || !transientItem) return;

    if (dragMode.type === "move") {
      onMoveItem(transientItem.id, transientItem.x, transientItem.y, false);
      onAnnounce(
        `Moved ${transientItem.label} to ${transientItem.x} by ${transientItem.y} meters`
      );
    } else if (dragMode.type === "resize") {
      onResizeItem(transientItem.id, transientItem.w, transientItem.h, false);
      onAnnounce(
        `Resized ${transientItem.label} to ${transientItem.w} by ${transientItem.h} meters`
      );
    } else if (dragMode.type === "rotate") {
      onRotateItem(transientItem.id, transientItem.rotation);
      onAnnounce(
        `Rotated ${transientItem.label} to ${Math.round(transientItem.rotation)} degrees`
      );
    }

    setDragMode(null);
    setTransientItem(null);
  }, [dragMode, transientItem, onMoveItem, onResizeItem, onRotateItem, onAnnounce]);

  const handleItemKeyDown = useCallback(
    (e: KeyboardEvent<SVGElement>, item: FloorItem) => {
      const isCmdOrCtrl = e.metaKey || e.ctrlKey;

      if (isCmdOrCtrl && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) {
          onRedo();
          onAnnounce("Redid last action");
        } else {
          onUndo();
          onAnnounce("Undid last action");
        }
        return;
      }

      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        onDeleteItem(item.id);
        onAnnounce(`Deleted ${item.label}`);
        return;
      }

      if (e.key.toLowerCase() === "r" && !item.locked) {
        e.preventDefault();
        const step = e.shiftKey ? -15 : 15;
        let nextRot = (item.rotation + step) % 360;
        if (nextRot < 0) nextRot += 360;
        onRotateItem(item.id, nextRot);
        onAnnounce(`Rotated ${item.label} to ${nextRot} degrees`);
        return;
      }

      if (
        ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key) &&
        !item.locked
      ) {
        e.preventDefault();
        const step = e.shiftKey ? 1.0 : 0.25;
        let nextX = item.x;
        let nextY = item.y;

        if (e.key === "ArrowUp") nextY -= step;
        if (e.key === "ArrowDown") nextY += step;
        if (e.key === "ArrowLeft") nextX -= step;
        if (e.key === "ArrowRight") nextX += step;

        onMoveItem(item.id, nextX, nextY, true);
        onAnnounce(`Nudged ${item.label} to ${nextX} by ${nextY} meters`);
      }
    },
    [onRedo, onUndo, onDeleteItem, onRotateItem, onMoveItem, onAnnounce]
  );

  return {
    transientItem,
    handlePointerDownItem,
    handlePointerDownResize,
    handlePointerDownRotate,
    handlePointerMove,
    handlePointerUp,
    handleItemKeyDown,
  };
}
