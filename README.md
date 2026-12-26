# One-Click Material Baker

**A texture baker for Blender 4.5 and later.** Select a mesh, pick the maps and click **Bake Maps**. Bake a whole selection into one material or turn a single node output into an image.

![A red 1968 Mustang turning beside three of its baked texture maps](media/hero.gif)

**[Download the add-on 1.0.0](https://vladislavmaltsev3d.github.io/one-click-material-baker/downloads/one_click_baker-1.0.0.zip)** · [Live demos](https://vladislavmaltsev3d.github.io/one-click-material-baker/) · [Practice file](https://vladislavmaltsev3d.github.io/one-click-material-baker/downloads/Material-Baker-Lab-1.0.blend) · [Illustrated guide](https://vladislavmaltsev3d.github.io/one-click-material-baker/downloads/One-Click-Material-Baker-1.0.0.html) · [Map reference](#texture-maps)

Use `one_click_baker-1.0.0.zip` for **Install from Disk**. GitHub’s **Code → Download ZIP** packages the entire website. The [installer in this repository](downloads/one_click_baker-1.0.0.zip) includes the Python source and the GPL-3.0-or-later license. [Check file hashes](downloads/SHA256SUMS.txt).

## Seven maps in one click

1. In Blender, go to **Edit → Preferences → Add-ons → Install from Disk**. Select the extension ZIP and enable it.
2. Select a mesh in Object Mode. In the 3D Viewport or Shader Editor, press **N** and open the **Baker** tab.
3. Pick a resolution and leave **Auto UV** on. To use a particular UV layer, choose **Custom UV** and select it by name.
4. Click **Bake Maps**. Enable **Auto Replace** first if you want to assign the baked Principled material.

![Baking a ceramic material from the 3D Viewport](media/blender.gif)

The extension uses the Python tools and Cycles included with Blender. The workflow clips skip the wait while Cycles bakes. The practice file and guide are separate from the add-on installer.

## 36 parts. One material.

Select several meshes to switch to **Bake Selected**. The parts stay separate objects.

![A workshop radio opens into an exploded view of its components](media/parts.gif)

| [Shared Atlas](media/atlas.gif) | [Separate Sets](media/separate.gif) |
| --- | --- |
| Packs one UV tile and assigns one shared material. Include a map for every property that changes from one piece to the next. | Writes one folder and texture set per object. Enable **Auto Replace** to assign each baked material. |

![Three glazes sharing an atlas and then using individual albedo maps](media/sets.gif)

## A material or one output

**Auto Replace** builds a Principled setup using the exported images. It remembers the original material for rebaking.

![A procedural glaze becomes a textured Principled material](media/replace.gif)

**Bake Active Node** is in the Shader Editor. A single wired output is picked automatically. If several are wired, choose one. **Auto Replace Links** redirects that output’s connections and keeps the original node. The image appears beside it in a red **BAKE RESULT** frame.

![The Noise Texture Factor output is baked, while its Color connection stays in place](media/node.gif)

## Texture maps

[Explore all twelve maps](https://vladislavmaltsev3d.github.io/one-click-material-baker/#channels) on the same electric GT. Look for the matte orange wrap, the metallic wheels and the glass.

![Twelve baked maps shown on a teal and orange electric GT](media/maps.gif)

| Channel | File and use |
| --- | --- |
| [Albedo](media/maps/albedo.jpg) | Base color without lighting, sRGB PNG |
| [Roughness](media/maps/roughness.jpg) | Surface roughness, linear PNG |
| [Specular](media/maps/specular.jpg) | Specular IOR Level, linear PNG |
| [Metallic](media/maps/metallic.jpg) | Metallic weight, linear PNG |
| [Normal](media/maps/normal.jpg) | Tangent space, OpenGL +Y, 16-bit PNG |
| [Height](media/maps/height.jpg) | Height before displacement scale and midlevel, 16-bit PNG |
| [Displacement](media/maps/displacement.jpg) | Signed offset, 32-bit OpenEXR |
| [AO](media/maps/ao.jpg) | Ambient occlusion, linear PNG |
| [Alpha](media/maps/alpha.jpg) | Opacity, linear PNG |
| [Emission](media/maps/emission.jpg) | Color with emission strength, linear HDR OpenEXR |
| [Transmission](media/maps/transmission.jpg) | Transmission weight, linear PNG |
| [Lit Appearance](media/maps/appearance.jpg) | Combined Cycles shading under the current lights, linear HDR OpenEXR |

The first seven maps are checked by default. The linked images show the 4K atlas on the model with light shading for clarity. This shading only affects the previews. The normal preview converts tangent-space normals into camera space. Middle gray shows zero in the displacement preview. Each run writes a new folder under **//Bakes** by default, or **Documents/Bakes** for an unsaved file. Open **Bake Report.txt** for the target UV, file formats and any estimates.

The baker follows the active material output through groups and Mix Shaders. When a shader lacks a channel, the baker uses available signals or a default. **Estimate Missing Relief** uses albedo brightness if there is no authored relief. One Principled material can approximate a layered or view-dependent shader, so compare the highlights before export.

## Engine Pack

![Occlusion, roughness and metallic on the GT combine into a single ORM texture](media/packing.gif)

| Target | Output |
| --- | --- |
| glTF / Godot | ORM with occlusion in red, roughness in green and metallic in blue |
| Unreal Engine | ORM and a DirectX normal when Normal is enabled |
| Unity URP / Built-in | Metallic in RGB and smoothness in alpha |
| Unity HDRP | Metallic, occlusion, zero and smoothness in RGBA |

[Watch an Unreal bake](media/pack.gif). Import packed textures with sRGB off. See **Texture Pack.json** for the channel layout.

## Try the lab

Download [Material Baker Lab](https://vladislavmaltsev3d.github.io/one-click-material-baker/downloads/Material-Baker-Lab-1.0.blend) and open it with the add-on enabled. The ceramic pieces are already selected. Click **Bake Selected** or switch scenes to try the radio. Save the [HTML guide](https://vladislavmaltsev3d.github.io/one-click-material-baker/downloads/One-Click-Material-Baker-1.0.0.html) and open it in a browser to read it offline.

| Original | Baked |
| --- | --- |
| ![Original glazed vessels](media/glazes-source.jpg) | ![The same three vessels with baked textures](media/glazes-baked.jpg) |
| ![Original radio](media/workshop-source.jpg) | ![Radio after a shared atlas bake](media/workshop-baked.jpg) |
| ![Original car paint](media/mustang-source.jpg) | ![Car paint with a baked Principled material](media/mustang-baked.jpg) |

## Credits

**Lazy 3D** · One-Click Material Baker

The cover and comparison use [Ford Mustang 1968 Cabrio car by AIR3D](https://www.blendkit.com/asset-gallery-detail/c11f19c9-f1b1-428e-a148-33abd28381c0/). The map and engine examples use [Luxury Electric Car – Black by Ibrohim Toxirov](https://www.blendkit.com/asset-gallery-detail/c3c28d91-3547-4b7b-9cc3-68d00d7a6993/) with custom paint, stripes, glass and lights. Both cars are available separately from BlenderKit under its [Royalty Free license](https://www.blendkit.com/docs/licenses/). The practice file includes the ceramics and the radio.

The engine texture layouts draw on [Mat-Baker by SANJAYA3D](https://github.com/sanjaya3d/Mat-Baker).
