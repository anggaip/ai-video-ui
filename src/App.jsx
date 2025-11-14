import React, { useState } from "react";
import "./index.css";

const MODE = {
  TEXT: "text-to-video",
  IMAGE: "image-to-video",
};

const stylePresets = [
  "Cinematic",
  "Anime",
  "Realistic",
  "3D Render",
  "Pixel Art",
  "Sketch",
];

const colorMoods = [
  {
    label: "Neon Pulse",
    tagline: "Magenta x Cyan glow",
    gradient: "linear-gradient(135deg, #f472b6, #22d3ee)",
  },
  {
    label: "Golden Hour",
    tagline: "Soft amber haze",
    gradient: "linear-gradient(135deg, #fbbf24, #fb923c)",
  },
  {
    label: "Midnight Steel",
    tagline: "Cool sci-fi teal",
    gradient: "linear-gradient(135deg, #38bdf8, #6366f1)",
  },
  {
    label: "Analog Dream",
    tagline: "Muted film grains",
    gradient: "linear-gradient(135deg, #f5d0fe, #e879f9)",
  },
];

const cameraMoves = [
  "Locked-Off",
  "Slow Dolly",
  "Orbit",
  "Handheld",
  "Crane Sweep",
];

const modelPresets = [
  { label: "VEO 3.1 Ultra", value: "veo-3.1-ultra" },
  { label: "VEO 3.1 Pro", value: "veo-3.1-pro" },
  { label: "VEO 3.1 Fast", value: "veo-3.1-fast" },
];

const aspectToClass = (value) => (value ? value.replace(/[^0-9]/g, "_") : "16_9");

function App() {
  const [mode, setMode] = useState(MODE.TEXT);
  const [prompt, setPrompt] = useState("");
  const [negativePrompt, setNegativePrompt] = useState("");
  const [duration, setDuration] = useState(10);
  const [resolution, setResolution] = useState("1080p");
  const [aspect, setAspect] = useState("16:9");
  const [motion, setMotion] = useState(60);
  const [seed, setSeed] = useState("");
  const [selectedStyles, setSelectedStyles] = useState(["Cinematic"]);
  const [colorMood, setColorMood] = useState(colorMoods[0].label);
  const [cameraMove, setCameraMove] = useState(cameraMoves[1]);
  const [grain, setGrain] = useState(12);
  const [fps, setFps] = useState(24);
  const [modelVersion, setModelVersion] = useState(modelPresets[1].value);
  const [guidance, setGuidance] = useState(12);
  const [isGenerating, setIsGenerating] = useState(false);
  const [imageFileName, setImageFileName] = useState("");
  const [previewStatus, setPreviewStatus] = useState("Ready");
  const [previewJob, setPreviewJob] = useState(null);

  const handleToggleStyle = (style) => {
    setSelectedStyles((prev) =>
      prev.includes(style)
        ? prev.filter((s) => s !== style)
        : [...prev, style]
    );
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFileName(file.name);
    }
  };

  const handleRandomSeed = () => {
    const random = Math.floor(Math.random() * 999999);
    setSeed(String(random));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!prompt.trim() && mode === MODE.TEXT) return;
    if (!imageFileName && mode === MODE.IMAGE) return;

    const payload = {
      mode,
      prompt,
      negativePrompt,
      duration,
      resolution,
      aspect,
      motion,
      seed: seed || null,
      styles: selectedStyles,
      colorMood,
      cameraMove,
      grain,
      fps,
      modelVersion,
      guidance,
      // image: (nanti tinggal kamu kirim file / url di sini)
    };

    console.log("Generate payload:", payload);

    // Simulasi proses generate
    setIsGenerating(true);
    setPreviewStatus("Generating...");
    setPreviewJob({
      id: Date.now(),
      ...payload,
    });

    // Di real case, ini diganti dengan call API + handle promise
    setTimeout(() => {
      setIsGenerating(false);
      setPreviewStatus("Completed");
    }, 1600);
  };

  const handleNewProject = () => {
    setPrompt("");
    setNegativePrompt("");
    setDuration(10);
    setResolution("1080p");
    setAspect("16:9");
    setMotion(60);
    setSeed("");
    setSelectedStyles(["Cinematic"]);
    setColorMood(colorMoods[0].label);
    setCameraMove(cameraMoves[1]);
    setGrain(12);
    setFps(24);
    setModelVersion(modelPresets[1].value);
    setGuidance(12);
    setImageFileName("");
    setPreviewStatus("Ready");
    setPreviewJob(null);
  };

  const previewDuration = previewJob?.duration ?? duration;
  const previewResolution = previewJob?.resolution ?? resolution;
  const previewAspect = previewJob?.aspect ?? aspect;
  const previewAspectClass = aspectToClass(previewAspect);

  return (
    <div className="ai-app">
      {/* Topbar */}
      <header className="ai-header">
        <div className="ai-logo">
          <span className="ai-logo-mark">🎥</span>
          <div>
            <div className="ai-logo-title">NovaMotion</div>
            <div className="ai-logo-subtitle">AI Video Studio</div>
          </div>
        </div>
        <div className="ai-header-actions">
          <button
            type="button"
            className="ai-ghost-button"
            onClick={handleNewProject}
          >
            + New Project
          </button>
          <button type="button" className="ai-primary-button">
            Export All
          </button>
        </div>
      </header>

      <section className="ai-meta-band">
        <div className="ai-meta-card">
          <span className="ai-meta-label">Shots Rendered Today</span>
          <strong className="ai-meta-value">2,184</strong>
          <span className="ai-meta-delta">+18% vs yesterday</span>
        </div>
        <div className="ai-meta-card">
          <span className="ai-meta-label">Look Presets Saved</span>
          <strong className="ai-meta-value">36</strong>
          <span className="ai-meta-delta">Studio Library</span>
        </div>
        <div className="ai-meta-card wide">
          <span className="ai-meta-label">Creative Console</span>
          <strong className="ai-meta-hero">
            Build stylized videos with palette + motion controls
          </strong>
          <p>
            Blend text or reference image, then fine-tune camera moves, mood, and
            texture in one panel.
          </p>
        </div>
      </section>

      {/* Mode Switcher */}
      <div className="ai-mode-switcher">
        <button
          type="button"
          className={`ai-mode-tab ${mode === MODE.TEXT ? "active" : ""}`}
          onClick={() => setMode(MODE.TEXT)}
        >
          <span className="ai-mode-icon">⌨️</span>
          Text to Video
        </button>
        <button
          type="button"
          className={`ai-mode-tab ${mode === MODE.IMAGE ? "active" : ""}`}
          onClick={() => setMode(MODE.IMAGE)}
        >
          <span className="ai-mode-icon">🖼️</span>
          Image to Video
        </button>
      </div>

      {/* Main Layout */}
      <main className="ai-main">
        {/* Left: Controls */}
        <section className="ai-panel ai-panel-left">
          <form className="ai-form" onSubmit={handleSubmit}>
            {/* Prompt / Image */}
            <div className="ai-card">
              <div className="ai-card-header">
                <h2>{mode === MODE.TEXT ? "Prompt" : "Source Image & Prompt"}</h2>
                <span className="ai-badge subtle">Step 1</span>
              </div>

              {mode === MODE.IMAGE && (
                <div className="ai-field">
                  <label className="ai-label">Source Image</label>
                  <label className="ai-upload">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                    <div className="ai-upload-body">
                      <div className="ai-upload-icon">⤒</div>
                      <div className="ai-upload-text">
                        <span>
                          {imageFileName || "Drop image here or click to upload"}
                        </span>
                        <small>PNG, JPG, WEBP • up to 20 MB</small>
                      </div>
                    </div>
                  </label>
                </div>
              )}

              <div className="ai-field">
                <label className="ai-label">
                  {mode === MODE.TEXT ? "Describe your scene" : "Motion prompt"}
                </label>
                <textarea
                  className="ai-textarea"
                  rows={4}
                  placeholder={
                    mode === MODE.TEXT
                      ? "Contoh: A cinematic shot of a neon-lit city in the rain, camera slowly dolly forward..."
                      : "Contoh: Slowly orbit around the character, subtle camera shake, light particles floating..."
                  }
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
              </div>

              <div className="ai-field">
                <label className="ai-label">
                  Negative Prompt <span className="ai-label-optional">(opsional)</span>
                </label>
                <input
                  className="ai-input"
                  placeholder="Contoh: low quality, blurry, artifacts, text watermark"
                  value={negativePrompt}
                  onChange={(e) => setNegativePrompt(e.target.value)}
                />
              </div>
            </div>

            {/* Settings */}
            <div className="ai-card">
              <div className="ai-card-header">
                <h2>Video Settings</h2>
                <span className="ai-badge subtle">Step 2</span>
              </div>

              <div className="ai-field-grid">
                <div className="ai-field">
                  <label className="ai-label">Duration (seconds)</label>
                  <div className="ai-range-row">
                    <input
                      type="range"
                      min="3"
                      max="16"
                      value={duration}
                      onChange={(e) => setDuration(Number(e.target.value))}
                    />
                    <span className="ai-range-value">{duration}s</span>
                  </div>
                </div>

                <div className="ai-field">
                  <label className="ai-label">Resolution</label>
                  <select
                    className="ai-select"
                    value={resolution}
                    onChange={(e) => setResolution(e.target.value)}
                  >
                    <option value="720p">1280×720 (HD)</option>
                    <option value="1080p">1920×1080 (Full HD)</option>
                    <option value="4k">3840×2160 (4K)</option>
                  </select>
                </div>

                <div className="ai-field">
                  <label className="ai-label">Aspect Ratio</label>
                  <select
                    className="ai-select"
                    value={aspect}
                    onChange={(e) => setAspect(e.target.value)}
                  >
                    <option value="16:9">16:9 (Landscape)</option>
                    <option value="9:16">9:16 (Vertical)</option>
                    <option value="1:1">1:1 (Square)</option>
                    <option value="2.39:1">2.39:1 (CinemaScope)</option>
                  </select>
                </div>

                <div className="ai-field">
                  <label className="ai-label">Motion Level</label>
                  <div className="ai-range-row">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={motion}
                      onChange={(e) => setMotion(Number(e.target.value))}
                    />
                    <span className="ai-range-value">
                      {motion <= 30
                        ? "Static"
                        : motion <= 70
                        ? "Smooth"
                        : "Dynamic"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="ai-field">
                <label className="ai-label">Style Presets</label>
                <div className="ai-chips">
                  {stylePresets.map((style) => (
                    <button
                      key={style}
                      type="button"
                      className={`ai-chip ${
                        selectedStyles.includes(style) ? "active" : ""
                      }`}
                      onClick={() => handleToggleStyle(style)}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              <div className="ai-field ai-field-inline">
                <div className="ai-field">
                  <label className="ai-label">
                    Seed <span className="ai-label-optional">(opsional)</span>
                  </label>
                  <input
                    className="ai-input"
                    placeholder="Random seed"
                    value={seed}
                    onChange={(e) => setSeed(e.target.value)}
                  />
                </div>
                <button
                  type="button"
                  className="ai-ghost-button small"
                  onClick={handleRandomSeed}
                >
                  🎲 Random
                </button>
              </div>
            </div>

            {/* Creative Controls */}
            <div className="ai-card ai-card-creative">
              <div className="ai-card-header">
                <h2>Creative Styling</h2>
                <span className="ai-badge subtle">Step 3</span>
              </div>

              <div className="ai-field">
                <label className="ai-label">Look Palette</label>
                <div className="ai-mood-grid">
                  {colorMoods.map((mood) => (
                    <button
                      key={mood.label}
                      type="button"
                      className={`ai-mood-card ${
                        colorMood === mood.label ? "active" : ""
                      }`}
                      onClick={() => setColorMood(mood.label)}
                    >
                      <span
                        className="ai-mood-spark"
                        style={{ backgroundImage: mood.gradient }}
                      />
                      <div>
                        <div className="ai-mood-name">{mood.label}</div>
                        <div className="ai-mood-copy">{mood.tagline}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="ai-field">
                <label className="ai-label">Camera Move</label>
                <div className="ai-chips compact">
                  {cameraMoves.map((move) => (
                    <button
                      key={move}
                      type="button"
                      className={`ai-chip ${
                        cameraMove === move ? "active" : ""
                      }`}
                      onClick={() => setCameraMove(move)}
                    >
                      {move}
                    </button>
                  ))}
                </div>
              </div>

              <div className="ai-field">
                <label className="ai-label">Texture Grain</label>
                <div className="ai-range-row">
                  <input
                    type="range"
                    min="0"
                    max="30"
                    value={grain}
                    onChange={(e) => setGrain(Number(e.target.value))}
                  />
                  <span className="ai-range-value">{grain}%</span>
                </div>
              </div>
            </div>

            {/* Generate Button */}
            <div className="ai-generate-row">
              <button
                type="submit"
                className="ai-primary-button big"
                disabled={isGenerating}
              >
                {isGenerating ? "Generating..." : "Generate Video"}
              </button>
              <span className="ai-helper-text">
                Job akan dikirim ke engine AI kamu. Integrasi tinggal sambungkan
                ke API di handler form ini.
              </span>
            </div>
          </form>
        </section>

        {/* Right: Preview / History */}
        <section className="ai-panel ai-panel-right">
          <div className="ai-card ai-preview-card">
            <div className="ai-card-header">
              <h2>Preview</h2>
              <span
                className={`ai-badge status ${
                  previewStatus === "Completed"
                    ? "ok"
                    : previewStatus === "Generating..."
                    ? "pending"
                    : "idle"
                }`}
              >
                {previewStatus}
              </span>
            </div>

            <div className={`ai-preview-frame aspect-${previewAspectClass}`}>
              <div className="ai-preview-inner">
                {previewStatus === "Generating..." && (
                  <div className="ai-preview-loader">
                    <div className="ai-spinner" />
                    <span>Rendering video...</span>
                  </div>
                )}

                {previewStatus === "Completed" && (
                  <div className="ai-preview-completed">
                    <div className="ai-preview-thumbnail" />
                    <div className="ai-preview-meta">
                      <div className="ai-preview-title">
                        {mode === MODE.TEXT ? "Generated from prompt" : "Generated from image"}
                      </div>
                      <div className="ai-preview-subtitle">
                        {previewDuration}s • {previewResolution.toUpperCase()} • {previewAspect}
                      </div>
                      <div className="ai-preview-traits">
                        <span className="ai-pill">
                          {previewJob?.colorMood || colorMood}
                        </span>
                        <span className="ai-pill">
                          {previewJob?.cameraMove || cameraMove}
                        </span>
                        <span className="ai-pill">
                          Grain {previewJob?.grain ?? grain}%
                        </span>
                        <span className="ai-pill">
                          {previewJob?.modelVersion || modelVersion}
                        </span>
                        <span className="ai-pill">
                          {previewJob?.fps ?? fps} fps
                        </span>
                      </div>
                      {previewJob?.styles?.length > 0 && (
                        <div className="ai-preview-tags">
                          {previewJob.styles.map((style) => (
                            <span key={style} className="ai-tag">
                              {style}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {previewStatus === "Ready" && (
                  <div className="ai-preview-placeholder">
                    <span className="ai-preview-icon">▶️</span>
                    <p>Belum ada video. Isi prompt dan klik “Generate Video”.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="ai-card ai-advanced-card">
            <div className="ai-card-header">
              <h2>Advanced Settings</h2>
              <span className="ai-badge subtle">Fine control</span>
            </div>
            <div className="ai-field">
              <label className="ai-label">Target Model</label>
              <select
                className="ai-select"
                value={modelVersion}
                onChange={(e) => setModelVersion(e.target.value)}
              >
                {modelPresets.map((model) => (
                  <option key={model.value} value={model.value}>
                    {model.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="ai-field">
              <label className="ai-label">Frames per second</label>
              <div className="ai-range-row">
                <input
                  type="range"
                  min="12"
                  max="60"
                  step="6"
                  value={fps}
                  onChange={(e) => setFps(Number(e.target.value))}
                />
                <span className="ai-range-value">{fps} fps</span>
              </div>
            </div>
            <div className="ai-field">
              <label className="ai-label">Guidance Scale</label>
              <div className="ai-range-row">
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={guidance}
                  onChange={(e) => setGuidance(Number(e.target.value))}
                />
                <span className="ai-range-value">{guidance}</span>
              </div>
            </div>
          </div>

          <div className="ai-card ai-history-card">
            <div className="ai-card-header">
              <h2>Recent Jobs</h2>
              <span className="ai-badge subtle">Mock</span>
            </div>
            <ul className="ai-history-list">
              <li className="ai-history-item">
                <div>
                  <div className="ai-history-title">Cyberpunk Rain Alley</div>
                  <div className="ai-history-meta">Text • 8s • 1080p • 16:9</div>
                </div>
                <button className="ai-ghost-button tiny" type="button">
                  Load
                </button>
              </li>
              <li className="ai-history-item">
                <div>
                  <div className="ai-history-title">Studio Portrait to Moving Shot</div>
                  <div className="ai-history-meta">Image • 6s • 720p • 9:16</div>
                </div>
                <button className="ai-ghost-button tiny" type="button">
                  Load
                </button>
              </li>
              <li className="ai-history-item">
                <div>
                  <div className="ai-history-title">Low-Poly Desert Landscape</div>
                  <div className="ai-history-meta">Text • 12s • 4K • 21:9</div>
                </div>
                <button className="ai-ghost-button tiny" type="button">
                  Load
                </button>
              </li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
