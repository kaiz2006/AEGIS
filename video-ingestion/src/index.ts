/* Minimal RTSP ingestion skeleton.
 * In production, you would either use an ffmpeg wrapper or a dedicated
 * service written in Go/C++ for performance.
 */
import { Kafka } from 'kafkajs';

type StreamConfig = {
  url: string;
  cameraId: string;
  locationId: string;
};

async function main() {
  const kafka = new Kafka({
    clientId: 'aegis-video-ingestion',
    brokers: (process.env.KAFKA_BROKERS || 'kafka:9092').split(','),
  });
  const producer = kafka.producer();
  await producer.connect();

  const streams: StreamConfig[] = JSON.parse(
    process.env.STREAM_CONFIG || '[]',
  );

  if (!Array.isArray(streams) || streams.length === 0) {
    // eslint-disable-next-line no-console
    console.warn('No RTSP streams configured (STREAM_CONFIG is empty).');
  }

  // This skeleton does not actually decode RTSP; it only illustrates
  // how frames SHOULD be published once decoded.
  // Replace this with real frame extraction and JPEG encoding logic.
  for (const stream of streams) {
    // eslint-disable-next-line no-console
    console.log(`Configured stream for camera ${stream.cameraId} at ${stream.url}`);
  }

  // Keep process alive for now.
  // In a real implementation you would spawn workers per RTSP stream.
}

void main();

