from kafka import KafkaConsumer, KafkaProducer
from ..config import settings
import json


def create_frames_consumer(group_id: str) -> KafkaConsumer:
    return KafkaConsumer(
        settings.kafka_frames_topic,
        bootstrap_servers=settings.kafka_bootstrap_servers.split(","),
        group_id=group_id,
        value_deserializer=lambda v: json.loads(v.decode("utf-8")),
        auto_offset_reset="latest",
        enable_auto_commit=True,
    )


def create_detection_producer() -> KafkaProducer:
    return KafkaProducer(
        bootstrap_servers=settings.kafka_bootstrap_servers.split(","),
        value_serializer=lambda v: json.dumps(v).encode("utf-8"),
    )

