export interface FileData {
  id: string;
  file: File;
  name: string; // File name
  size: number; // File size
  directory: boolean;
  previewUrl: string; // File preview url
  progress: number; // Upload progress
  loaded: number;
  source: 'files' | 'defaultList'; // File source
  // Upload status
  status: 'pending' | 'checking' | 'uploading' | 'completed' | 'error' | 'cancelled' | 'paused';
  speed: string; // Upload speed
  remainingTime: string; // Remaining upload time
  startTime: null | number;
  useChunked: boolean; // Whether to use chunked upload
  chunks: number; // Chunk index list
  currentChunk: number; // Current chunk index
  uploadedChunks: number;
  xhr: null | XMLHttpRequest; // HTTP request
  extendData: Record<string, any>; // Extension data provided by caller
  chunkQueue: number[]; // Chunk upload queue
  activeChunks: number; // Current active chunk upload count
  uploadedChunkSet: Set<number>; // Record successfully uploaded chunk indexes
  lastUpdateTime: null | number;
  lastUploadedBytes: number;
  chunkProgressMap: Map<number, number>; // Store real-time upload progress for each chunk
  speedSamples: number[]; // Speed sample array for smooth calculation
  lastSpeedUpdateTime: null | number;
  fileIcon: Record<string, any>; // File preview icon
}
