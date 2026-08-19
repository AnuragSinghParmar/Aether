# Architecture Decisions

### 1. Why this ingestion strategy over the obvious alternative you rejected?
I went with chunked multipart uploads that stream directly to disk/storage. The obvious alternative I rejected was just buffering the entire `multipart/form-data` request in memory before writing it. While buffering is much faster to implement for a quick prototype, I rejected it because it would instantly crash the Node server (OOM errors) if someone tried to upload a massive 10GB video file—which is a core use case for a personal cloud product. Streaming chunks keeps the memory footprint flat regardless of file size.

### 2. One trade-off you made under the time limit, and what you'd do with a real week.
Due to the time limit, I didn't implement true resumable uploads or robust retry logic on the frontend if a specific chunk fails mid-transfer. Right now, if the network drops on a large file, it fails gracefully but the user has to restart the upload. With a full week, I'd implement the TUS protocol (or build a chunk-tracking state in Redis/DB) so the client can pause, resume, and recover from dropped connections without losing their upload progress.

### 3. Where did you use AI tools, and what did you personally verify or change afterward?
I used AI (Cursor/Claude) mainly to scaffold the boilerplate for the React Three Fiber components (like the base canvas, lighting setup, and math for the shattered particles) and to generate the initial CSS grid layouts for the pricing/specs sections to save time. 

However, I had to personally intervene and rewrite a lot of it. For example, I manually tuned the Three.js `MeshTransmissionMaterial` parameters (thickness, chromatic aberration) to get the glass aesthetic exactly right. I also had to completely rewrite the scroll animations—the AI initially used Framer Motion's `whileInView` which clashed badly with the fixed 3D canvas and made text invisible, so I manually fixed the z-index stacking context and wrote custom GSAP scroll triggers using `THREE.MathUtils.damp` to ensure the scroll-tracking was frame-rate independent and smooth.
