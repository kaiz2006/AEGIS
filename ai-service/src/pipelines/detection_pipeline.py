from typing import Dict, Any, List

import numpy as np

from ..models.face_detection import FaceDetector


class DetectionPipeline:
    """
    Orchestrates multiple detection models on a single frame and
    returns structured detection events.
    """

    def __init__(self) -> None:
        self.face_detector = FaceDetector()
        # TODO: weapon / abandoned object / crowd / zone models

    def run(self, frame: np.ndarray, metadata: Dict[str, Any]) -> List[Dict[str, Any]]:
        events: List[Dict[str, Any]] = []
        faces = self.face_detector.detect(frame)

        for face in faces:
            event_type = "WATCHLIST_MATCH" if face.get("is_watchlist_match") else "FACE_DETECTED"
            events.append(
                {
                    "id": metadata.get("frameId"),
                    "type": event_type,
                    "model": "face_detector_v1",
                    "confidence": float(face.get("confidence", 0.0)),
                    "locationId": metadata.get("locationId"),
                    "cameraId": metadata.get("cameraId"),
                    "timestamp": metadata.get("timestamp"),
                    "attributes": {
                        "bbox": face.get("bbox"),
                        "is_watchlist_match": face.get("is_watchlist_match", False),
                    },
                }
            )

        # TODO: weapon, abandoned object, crowd, time-restricted zone detections

        return events

