from typing import List, Tuple

import numpy as np

try:
    import cv2  # type: ignore

    _HAS_CV2 = True
except ImportError:  # pragma: no cover - optional dependency
    cv2 = None  # type: ignore
    _HAS_CV2 = False


def blur_regions(frame: np.ndarray, boxes: List[Tuple[int, int, int, int]]) -> np.ndarray:
    """
    Apply Gaussian blur to a list of (x1, y1, x2, y2) regions.
    If OpenCV is not available, returns the frame unchanged.
    """
    if not _HAS_CV2 or not boxes:
        return frame

    out = frame.copy()
    for (x1, y1, x2, y2) in boxes:
        roi = out[y1:y2, x1:x2]
        if roi.size == 0:
            continue
        roi = cv2.GaussianBlur(roi, (31, 31), 0)  # type: ignore[arg-type]
        out[y1:y2, x1:x2] = roi
    return out

