export const TRANSCRIPTION_MODEL_IDS = ["whisper-1", "gpt-transcribe"] as const;

export type TranscriptionModelId = (typeof TRANSCRIPTION_MODEL_IDS)[number];

export const TRANSCRIPTION_MODEL_LABELS: Record<TranscriptionModelId, string> = {
  "whisper-1": "Whisper 1",
  "gpt-transcribe": "GPT Transcribe",
};

export const TRANSCRIPTION_MODEL_DESCRIPTIONS: Record<
  TranscriptionModelId,
  string
> = {
  "whisper-1": "$0.006/min · Legacy, retires Feb 26, 2027",
  "gpt-transcribe": "Latest OpenAI model · Recommended",
};
