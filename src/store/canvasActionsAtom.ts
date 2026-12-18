import { atom } from "jotai";

type TCanvasGetBlobAtom = () => Promise<Blob>;

export const canvasGetBlobAtom = atom<TCanvasGetBlobAtom | null>(null);
