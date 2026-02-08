import io
from typing import BinaryIO

import boto3
from cryptography.fernet import Fernet

from ..config import settings


session = boto3.session.Session(
    aws_access_key_id=settings.aws_access_key_id,
    aws_secret_access_key=settings.aws_secret_access_key,
    region_name=settings.aws_region,
)
s3_client = session.client("s3")

fernet = Fernet(settings.clip_encryption_key.encode("utf-8"))


def upload_encrypted_clip(fileobj: BinaryIO, key: str) -> str:
    """
    Encrypts clip bytes in-memory and uploads to S3.
    Returns the s3:// URL (or HTTPS URL in a real deployment).
    """
    data = fileobj.read()
    encrypted = fernet.encrypt(data)
    buf = io.BytesIO(encrypted)

    s3_client.upload_fileobj(buf, settings.s3_bucket, key)
    return f"s3://{settings.s3_bucket}/{key}"

