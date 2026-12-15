/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS asset tooling. */
// Run locally after changing Finder tags. Builds consume the checked-in manifest,
// so Linux deployment never needs Finder metadata or FFmpeg.
const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const sharp = require('sharp');
const root = path.join(__dirname, '..');
const sourceRoot = process.argv[2] ? path.resolve(process.argv[2]) : path.join(root, 'public/images');
const output = path.join(root, 'public/images/sketchbook-media');
const orderFile = path.join(root, 'lib/sketchbook-sources.json');
const folders = { graphic: 'sketchbook-graphic', motion: 'sketchbook-motion&video' };
function command(name, args) { return execFileSync(name, args, { maxBuffer: 32 * 1024 * 1024, stdio: ['pipe','pipe','pipe'] }); }
function finderTags(file) {
  try {
    const hex = command('xattr', ['-px', 'com.apple.metadata:_kMDItemUserTags', file]).toString().replace(/\s/g, '');
    const tags = JSON.parse(execFileSync('plutil', ['-convert', 'json', '-o', '-', '--', '-'], { input: Buffer.from(hex, 'hex') }));
    return { withAI: tags.some(tag => tag.endsWith('\n4')), video: tags.some(tag => tag.endsWith('\n6')) };
  } catch { return { withAI: false, video: false }; }
}
async function exists(file) { try { await fs.access(file); return true; } catch { return false; } }
async function main() {
  if (process.platform !== 'darwin') throw new Error('Run sketchbook:sync on macOS to read Finder blue tags; deploy the generated manifest.');
  await fs.mkdir(output, { recursive: true });
  const sources = await exists(orderFile) ? JSON.parse(await fs.readFile(orderFile, 'utf8')) : [];
  const known = new Set(sources.map(item => `${item.form}/${item.file}`));
  const posters = new Set(sources.filter(item => item.poster).map(item => `${item.form}/${item.poster}`));
  for (const [form, directory] of Object.entries(folders)) {
    const files = (await fs.readdir(path.join(sourceRoot, directory))).filter(file => /\.(jpe?g|png|webp|gif|avif|mp4|mov|webm)$/i.test(file)).sort((a,b) => a.localeCompare(b, 'zh-CN', { numeric: true }));
    for (const file of files) if (!known.has(`${form}/${file}`) && !posters.has(`${form}/${file}`)) sources.push({ form, file });
  }
  const items = [];
  for (const item of sources) {
    const source = path.join(sourceRoot, folders[item.form], item.file);
    if (!await exists(source)) throw new Error(`Missing source (remove its entry from sketchbook-sources.json if intentional): ${source}`);
    const bytes = await fs.readFile(source);
    const id = `${item.form}-${crypto.createHash('sha256').update(item.file).update(bytes).digest('hex').slice(0,12)}`;
    const isVideo = /\.(mp4|mov|webm)$/i.test(item.file) || (item.form === 'motion' && /\.gif$/i.test(item.file));
    const tags = finderTags(source);
    const base = { id, form: item.form, withAI: tags.withAI, alt: item.title || path.parse(item.file).name };
    if (isVideo) {
      const info = JSON.parse(command('ffprobe', ['-v','quiet','-show_streams','-show_format','-of','json',source]));
      const stream = info.streams.find(stream => stream.codec_type === 'video');
      const rotation = Number(stream.tags?.rotate || stream.side_data_list?.find(data => data.rotation)?.rotation || 0);
      const rotated = Math.abs(rotation) % 180 === 90;
      const width = rotated ? stream.height : stream.width, height = rotated ? stream.width : stream.height;
      const duration = Number(info.format.duration);
      const kind = tags.video ? 'video' : (item.playback || 'loop');
      if (!['loop','video'].includes(kind)) throw new Error(`Invalid playback for ${item.file}`);
      const target = path.join(output, `${id}.mp4`);
      if (!await exists(target)) command('ffmpeg', ['-v','error','-y','-i',source,'-map','0:v:0','-map','0:a?','-vf',"scale='trunc(min(1920,iw)/2)*2':-2",'-c:v','libx264','-preset','medium','-crf','20','-threads','2','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',target]);
      const posterPath = path.join(output, `${id}-poster.webp`);
      if (item.poster) {
        await sharp(path.join(sourceRoot, folders[item.form], item.poster)).rotate().resize({width:1600,withoutEnlargement:true}).webp({quality:88}).toFile(posterPath);
      } else if (!await exists(posterPath)) {
        const frame = command('ffmpeg', ['-v','error','-ss',String(Math.min(.5,duration/2)),'-i',source,'-frames:v','1','-f','image2pipe','-vcodec','png','-']);
        await sharp(frame).resize({width:1600,withoutEnlargement:true}).webp({quality:88}).toFile(posterPath);
      }
      items.push({...base, kind, width, height, duration, src:`/images/sketchbook-media/${id}.mp4`, poster:`/images/sketchbook-media/${id}-poster.webp`});
    } else {
      const target = path.join(output, `${id}.webp`);
      if (!await exists(target)) await sharp(source,{animated:true}).rotate().resize({width:2000,withoutEnlargement:true}).webp({quality:88}).toFile(target);
      const converted = await sharp(target).metadata();
      items.push({...base, kind:'image', width:converted.width, height:converted.pageHeight || converted.height, src:`/images/sketchbook-media/${id}.webp`});
    }
  }
  await fs.writeFile(orderFile, JSON.stringify(sources,null,2)+'\n');
  await fs.writeFile(path.join(root,'lib/sketchbook-media.json'),JSON.stringify(items,null,2)+'\n');
  console.log(`Synced ${items.length} works; ${items.filter(item=>item.withAI).length} with AI. Original media and Finder tags remain untouched.`);
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
