import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import Replicate from 'replicate';
import path from 'path';
import fs from 'fs';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

// Serve static files (frontend)
app.use(express.static(path.resolve('.')));

const replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN || '' });

// Simple health check
app.get('/api/health', (req, res) => {
  const hasToken = Boolean(process.env.REPLICATE_API_TOKEN);
  res.json({ ok: true, replicateAuth: hasToken });
});

app.post('/api/transform', upload.single('image'), async (req, res) => {
  try {
    if (!process.env.REPLICATE_API_TOKEN) {
      return res.status(500).json({ error: 'Missing REPLICATE_API_TOKEN' });
    }

    const style = req.body.style || '';
    const prompt = req.body.prompt || '';
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: 'No image uploaded' });
    }

    // Compose a style-forward prompt
    const stylePrompt = `Interior room redesign in ${style} style. ${prompt}`.trim();

    // Upload the image to Replicate's file storage to get a URL (more compatible than base64)
    const tmpDir = path.resolve('./.tmp');
    if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir, { recursive: true });
    const tmpPath = path.join(tmpDir, `${Date.now()}-${file.originalname || 'input'}`);
    fs.writeFileSync(tmpPath, file.buffer);
    const imageStream = fs.createReadStream(tmpPath);
    const uploaded = await replicate.files.upload(imageStream, { filename: path.basename(tmpPath) });
    const imageUrlForModel = uploaded?.url || uploaded;

    // SDXL image-to-image via Replicate (unversioned for broader availability)
    const model = 'stability-ai/stable-diffusion-xl';

    const output = await replicate.run(model, {
      input: {
        prompt: stylePrompt,
        image: imageUrlForModel,
        strength: 0.6,
        scheduler: 'K_EULER_ANCESTRAL',
        num_inference_steps: 30,
        guidance_scale: 7,
        negative_prompt: 'blurry, distorted, deformed, worst quality, low quality, text, watermark, logo'
      }
    });

    // Replicate returns an array of image URLs for SDXL models
    const imageUrl = Array.isArray(output) ? output[0] : output;
    return res.json({ imageUrl });
  } catch (err) {
    console.error('Generation failed:', err);
    const details = err?.response?.data || err?.message || String(err);
    return res.status(500).json({ error: 'Generation failed', details });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});


