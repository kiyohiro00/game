// Blenderから書き出したGLBを量子化+meshoptで圧縮する:  node pack.mjs 入力.glb 出力.glb
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { weld, dedup, prune, reorder, quantize, meshopt } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import { statSync } from 'fs';
await MeshoptEncoder.ready; await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const [, , a, b] = process.argv, doc = await io.read(a);
for (const m of doc.getRoot().listMaterials()) { m.setDoubleSided(true); for (const e of m.listExtensions()) if (!/clearcoat|emissive/.test(e.extensionName)) m.setExtension(e.extensionName, null); }
await doc.transform(dedup(), weld(), prune({ keepAttributes: true }), meshopt({ encoder: MeshoptEncoder, level: 'high', quantizePosition: 14, quantizeNormal: 12, quantizeTexcoord: 15, quantizeColor: 8 }));
await io.write(b, doc); console.log((statSync(b).size / 1e6).toFixed(2) + ' MB');
