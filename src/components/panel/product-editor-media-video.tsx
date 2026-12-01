"use client";

export function ProductEditorMediaVideo({
  productSku,
  videoPreview,
  savedVideo,
  clearVideo,
  setClearVideo,
}: {
  productSku: string | undefined;
  videoPreview: string | null;
  savedVideo: boolean;
  clearVideo: boolean;
  setClearVideo: (checked: boolean) => void;
}) {
  return (
    <>
      {videoPreview || (savedVideo && !clearVideo) ? (
        <video
          src={videoPreview ?? `/panel/video/${productSku}`}
          controls
          className="mt-2 max-h-48 w-full max-w-md rounded-[10px] bg-canvas"
        />
      ) : null}
      {savedVideo ? (
        <label className="mt-1.5 flex items-center gap-2 text-[11px]">
          <input
            type="checkbox"
            name="clearVideo"
            checked={clearVideo}
            className="h-3.5 w-3.5"
            onChange={(event) => setClearVideo(event.target.checked)}
          />
          Quitar video al guardar
        </label>
      ) : null}
    </>
  );
}