import base64
import io
from datetime import datetime
from typing import Dict, Any, List, Iterable

import numpy as np

from ..utils.kafka import create_frames_consumer, create_detection_producer
from ..utils.privacy import blur_regions
from ..utils.s3_client import upload_encrypted_clip
from ..config import settings
from .detection_pipeline import DetectionPipeline

try:
    import cv2  # type: ignore

    _HAS_CV2 = True
except ImportError:  # pragma: no cover - optional dependency
    cv2 = None  # type: ignore
    _HAS_CV2 = False


def frame_from_message(msg: Dict[str, Any]) -> np.ndarray:
    """
    Expect frames as base64-encoded JPEG to keep MQ messages small.
    If OpenCV is not available, raise a clear error.
    """
    data = base64.b64decode(msg["frame_jpeg_b64"])
    nparr = np.frombuffer(data, np.uint8)
    if not _HAS_CV2:
        raise RuntimeError("OpenCV (cv2) is required to decode JPEG frames.")
    frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)  # type: ignore[arg-type]
    if frame is None:
        raise ValueError("Failed to decode frame")
    return frame


def _non_target_boxes(events: Iterable[Dict[str, Any]]) -> List[tuple]:
    boxes: List[tuple] = []
    for e in events:
        if e.get("type") == "FACE_DETECTED":
            bbox = e.get("attributes", {}).get("bbox")
            if bbox and len(bbox) == 4:
                boxes.append(tuple(int(v) for v in bbox))
    return boxes


def process_stream() -> None:
    consumer = create_frames_consumer(group_id="ai-service")
    producer = create_detection_producer()
    pipeline = DetectionPipeline()

    for msg in consumer:
        payload = msg.value
        frame = frame_from_message(payload)
        metadata = payload.get("metadata", {})

        events = pipeline.run(frame, metadata)

        # Privacy: blur non-target faces before any storage
        non_target_boxes = _non_target_boxes(events)
        if non_target_boxes:
            frame = blur_regions(frame, non_target_boxes)

        should_save_clip = any(
            e["type"] in ("WEAPON_DETECTED", "STAMPede_RISK", "WATCHLIST_MATCH")
            for e in events
        )
        clip_url = None

        if should_save_clip and _HAS_CV2:
            # For brevity, upload current frame as "clip"
            ok, jpeg = cv2.imencode(".jpg", frame)  # type: ignore[arg-type]
            if ok:
                buf = io.BytesIO(jpeg.tobytes())
                key = f"alerts/{metadata.get('cameraId')}/{datetime.utcnow().isoformat()}.jpg"
                clip_url = upload_encrypted_clip(buf, key)

        for event in events:
            if clip_url:
                event.setdefault("attributes", {})["clipUrl"] = clip_url
            producer.send(settings.kafka_detection_topic, event)

        producer.flush()

