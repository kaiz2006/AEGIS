from pydantic import BaseSettings


class Settings(BaseSettings):
    kafka_bootstrap_servers: str = "kafka:9092"
    kafka_frames_topic: str = "video.frames"
    kafka_detection_topic: str = "detection.events"
    s3_bucket: str = "aegis-clips"
    aws_access_key_id: str = "local"
    aws_secret_access_key: str = "local"
    aws_region: str = "us-east-1"
    clip_encryption_key: str = "dev-key-change"
    privacy_blur_strength: int = 25

    class Config:
        env_file = ".env"


settings = Settings()

