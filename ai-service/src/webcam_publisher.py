import base64
import json
import time
from datetime import datetime
from typing import Dict, Any
from uuid import uuid4

import cv2  # type: ignore
from kafka import KafkaProducer

from .config import settings


def build_message(frame_jpeg: bytes) -> Dict[str, Any]:
  """Builds the JSON payload expected by the AI service consumer."""
  return {
      "frame_jpeg_b64": base64.b64encode(frame_jpeg).decode("ascii"),
      "metadata": {
          "frameId": str(uuid4()),
          "timestamp": datetime.utcnow().isoformat(),
          "cameraId": "LAPTOP_CAM_1",
          "locationId": "LOCAL_LAPTOP",
      },
  }


def main() -> None:
  cap = cv2.VideoCapture(0)
  if not cap.isOpened():
      raise RuntimeError("Could not open laptop camera (index 0)")

  producer = KafkaProducer(
      bootstrap_servers=settings.kafka_bootstrap_servers.split(","),
      value_serializer=lambda v: json.dumps(v).encode("utf-8"),
  )

  try:
      while True:
          ret, frame = cap.read()
          if not ret:
              print("Failed to read frame from camera")
              time.sleep(0.1)
              continue

          # Optionally resize to reduce bandwidth
          frame_resized = cv2.resize(frame, (640, 360))
          ok, jpeg = cv2.imencode(".jpg", frame_resized)
          if not ok:
              print("Failed to encode frame to JPEG")
              continue

          message = build_message(jpeg.tobytes())
          producer.send(settings.kafka_frames_topic, value=message)

          # ~10 FPS
          time.sleep(0.1)
  finally:
      cap.release()
      producer.close()


if __name__ == "__main__":
  main()

