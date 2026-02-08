from typing import List, Dict, Any

import numpy as np


class FaceDetector:
    """
    Placeholder face detector.
    In production, load a real model and watchlist matcher here.
    """

    def __init__(self) -> None:
        self.model = None

    def detect(self, frame: np.ndarray) -> List[Dict[str, Any]]:
        # TODO: implement real face + watchlist detection
        return []

