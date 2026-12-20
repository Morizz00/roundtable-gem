import { bakeSurface, type BakeRequest } from "./surface";

self.onmessage = (e: MessageEvent<BakeRequest>) => {
  const data = bakeSurface(e.data);
  (self as unknown as Worker).postMessage({ key: e.data.key, data, width: e.data.width, height: e.data.height }, [
    data.buffer,
  ]);
};
