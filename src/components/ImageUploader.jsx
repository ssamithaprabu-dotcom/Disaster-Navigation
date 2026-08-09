import React, { useRef, useState } from 'react';
import { UploadCloud, Image as ImageIcon, X, Sparkles, Check } from 'lucide-react';
import { SAMPLE_HAZARD_PRESETS } from '../data/hazards';

export function ImageUploader({ image, onImageChange, onSelectPreset }) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file) => {
    const reader = new FileReader();
    reader.onload = () => {
      onImageChange({
        file,
        previewUrl: reader.result,
        name: file.name,
        size: (file.size / 1024).toFixed(1) + " KB"
      });
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleClear = () => {
    onImageChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-4">
      {/* Uploader Box */}
      {!image ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200 ${
            isDragging
              ? "border-accent bg-accent/10 shadow-glow-accent"
              : "border-border-subtle hover:border-accent/50 bg-background-primary/50 hover:bg-background-primary/80"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
          <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-accent/15 border border-accent/30 text-accent flex items-center justify-center">
            <UploadCloud className="w-6 h-6" />
          </div>
          <p className="text-sm font-semibold text-text-primary mb-1">
            Drag & drop a road image
          </p>
          <p className="text-xs text-text-secondary mb-3">
            or <span className="text-accent underline font-medium">Browse Files</span> from device (PNG, JPG, WebP)
          </p>
          <span className="inline-block text-[11px] text-text-muted bg-white/5 px-2.5 py-1 rounded-full border border-white/5">
            AI Vision Model ready for instant road surface analysis
          </span>
        </div>
      ) : (
        /* Image Preview Box */
        <div className="relative rounded-xl overflow-hidden border border-border-subtle bg-background-primary/80 group">
          <div className="relative h-48 sm:h-56 w-full overflow-hidden">
            <img
              src={image.previewUrl}
              alt="Road Hazard Preview"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background-card via-transparent to-black/40" />

            {/* Remove button */}
            <button
              type="button"
              onClick={handleClear}
              className="absolute top-3 right-3 p-1.5 rounded-full bg-background-card/90 text-text-secondary hover:text-white hover:bg-red-500/80 border border-white/10 transition-colors shadow-lg"
              title="Remove image"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3 flex items-center justify-between text-xs bg-background-card/90 border-t border-border-subtle">
            <div className="flex items-center gap-2 truncate">
              <ImageIcon className="w-4 h-4 text-accent shrink-0" />
              <span className="font-medium text-text-primary truncate">{image.name}</span>
            </div>
            <span className="text-text-muted font-mono shrink-0">{image.size}</span>
          </div>
        </div>
      )}

      {/* Preset Disaster Test Samples for instant 1-click upload */}
      <div>
        <div className="flex items-center gap-1.5 mb-2 text-xs font-semibold text-text-secondary">
          <Sparkles className="w-3.5 h-3.5 text-accent" />
          <span>Or select a sample disaster test image:</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {SAMPLE_HAZARD_PRESETS.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                onImageChange({
                  file: null,
                  previewUrl: preset.imageUrl,
                  name: preset.imageName,
                  size: "Sample 420 KB",
                  presetType: preset.type
                });
                if (onSelectPreset) {
                  onSelectPreset(preset);
                }
              }}
              className="relative group rounded-lg overflow-hidden border border-border-subtle hover:border-accent p-1.5 bg-background-card text-left transition-all hover:scale-[1.02]"
            >
              <img
                src={preset.imageUrl}
                alt={preset.type}
                className="w-full h-16 object-cover rounded mb-1.5"
              />
              <p className="text-[11px] font-bold text-text-primary truncate">{preset.type}</p>
              <p className="text-[10px] text-text-muted truncate">{preset.location}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
