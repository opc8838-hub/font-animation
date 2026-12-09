# Vinyl Deck assets

The unmodified `vinyl-deck.js` bundle is from npm `vinyl-deck@0.1.2`. The shared render layers and 211 arm poses are from the upstream graphite XL set. The two plinths were rendered from the upstream scene with its acrylic and walnut material variants, with the same camera and crop as the XL layers. The upstream source, code, and deck renders are MIT. The bundled Low Tide demo audio and cover are CC0, as are the included mechanical sound samples. See the upstream [asset licences](https://github.com/madebyalexander/vinyl-deck#licences) and the adjacent [MIT notice](LICENSE.txt).

图层取自上游 [e753794](https://github.com/madebyalexander/vinyl-deck/tree/e7537942fa6900d5ffca382a16e165a45f55c20d)。重渲染机身时，把 studio.exr 改为 Blender 安装目录里的环境贴图路径，材质传 acrylic 或 walnut。

    blender -b --factory-startup -P scripts/render-vinyl-deck-material.py -- upstream/tools/assets/deck.py upstream/demo/assets/graphite-xl/manifest.json output studio.exr acrylic 3 72

把 2038 × 1322 的 RGBA 输出保存为材质目录里的 deck@2x.webp。将它缩到 1019 × 661 并保存为 deck.webp。两个材质的清单共用唱片、反光、轴钉和唱臂图层。

CellMotion 盘标使用本站的 logo-web.webp 字标排版，位于 media/cellmotion-label.webp。默认音轨沿用上游 Low Tide。

石墨黑回归版直接使用同机位的上游 graphite-xl 底座。三个材质目录共用唱片、高光、轴钉与 211 张唱臂姿态图。
