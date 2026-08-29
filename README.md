<div style="text-align: center;">

# The Blender to Godot Pipeline

### Presented by Admiral Potato

</div>

----

## About the presenter: Admiral Potato

#### Design Scientist, Computer Literacy Mentor, Digital Personal Empowerment Advocate

Admiral is a senior systems engineer and architect at ~~REDACTED~~ technology startup. His skills range from custom circuit board design to motion graphics programming to enterprise-scale monkey business. He helps run the Salt Lake City Blender User Group, and mentors two or more nights a week on the 801Labs Hackerspace Discord server helping students learn about Linux, programming, networking, digital self empowerment, and cyber security. Admiral has always been a huge advocate for free and accessible education, computer literacy, and the use of free and open source tools to empower individuals.

----

## Admiral's experience relevant to Blender & Godot

- I have about 20 years experience with Blender using it for Motion Graphics, Game Dev, and 3D printing
- I am still kind of a novice with Godot. And in starting to learn it, I have experienced a lot of pain points, but I am taking the time to work through them, and factor them out

I present to you a collection of solutions that make this pipeline easier, particularly if any of you are new to Godot as well.

----

## What 3D formats does Godot support?

1. Godot can use blend files themselves, if you point it to your Blender binary.

2. Binary GLTF, also known as GLB files. <- this is the good one

3. Others; FBX(eww, Autodesk), DAE(COLLADA, also Autodesk)(rip), OBJ(Wavefront)

Options 1 and 2 may seem attractive for most Godot users. But what are the benefits/detractors for working with each?

----

## Pipeline: Separate blend files, one per asset:

#### Benefits:

- You save your blend file and that's it. Godot will actually automatically use Blender's GLTF/GLB exporter to make the GLB it will use internally.
- Using version control for individual assets will be less likely to cause merge conflicts if different artists are working on separate blend files.

#### Detractors:

- You would need one blend file per asset, but Blender users frequently manage entire scenes end even libraries worth of content in Blender in a single file. For the Blender native, it would be cumbersome to have to either switch between multiple Blender instances, or constantly be opening and closing blend files to manage multiple assets.
- Less control over export settings to Godot, such as whether modifiers should or should not be baked into the export.

----

## Pipeline: One blend file -> multiple GLB files

#### Benefits:

- Blender natives get to manage all of the assets in the project in a very natural way, and they'll to be able to work faster as a result.
- Fine-grain control of which assets you're exporting, and you can manage their export settings all together in the same blend file.

For each asset, you can specify output path, whether to apply modifiers, and texture compression settings.

----

## Pipeline: One blend file -> multiple GLB files

#### Detractors:

- Now you have one big binary blend file for most of the assets in your scene. If two artists working are on that same blend file at the same time and trying to check in their changes in version control, they're going to have an `adventure` syncing their changes. To fix this, you'll need to have both copies of the file, and to have one of the artists telling you what objects or materials or animations from their file you need to import into the other to resolve the issue, and this might be a bit of a nightmare if they did a lot of work.

----

## Blender's Collection Exports: A Pipeline Superpower!

Blender 4.2 (released in July 2024) introduced the idea of "Collection Exporters", and this is the best thing that has ever happened to using Blender in a game asset pipeline. This is a such a superpower that accelerates your whole team, unless you're already using a fancier script that does something more efficient.

Don't use Blender's `File -> Export -> *` options anymore. Blender doesn't even remember the settings you put in there from one launch to another. But when you use collection exporters, the settings that you put into the exporter are SAVED INTO YOUR BLEND FILE, allowing you to use different export settings per collection!

After setting up collection export settings for several different assets, using `File -> Export All Collections` will regenerate all of your assets at once!

So which approach do I choose? **I choose the One Blend File -> Multiple GLB File pipeline** because it's the one with more fine-grain control of the workflow, and it's more Blender native/productive.

----

<div style="text-align: center;">

## Getting hands-on:<br>We'll be playing with KennyNL's Racing Starter Kit!

Great advice when starting writing as a creative hobby: **Read, read, read**! It's the same advice for learning to work in a new language, framework, or engine! Find an open source project in the context you want to learn, and **Read, read, read**!

<div style="max-width: 30dvw; margin: auto;">

[![A QR code to KennyNL's Racing Starter Kit](images/qrcode-kennynl-racing_starter_kit.svg)](https://github.com/KenneyNL/Starter-Kit-Racing)

</div>

[https://github.com/KenneyNL/Starter-Kit-Racing](https://github.com/KenneyNL/Starter-Kit-Racing)

</div>

----

<div style="text-align: center;">

## DEMO TIME!

### Show the general project layout, demo the gameplay

</div>

----

## Important: No blend files where Godot can see them!

Every time you switch to Godot, it will look at the changes to the filesystem to see whether it needs to re-import any changed assets. If you've just saved your blend file in a place where Godot can see it, Godot will re-import that file and show you a blocking "re-importing" dialog that will take longer and longer as the size of the your blend file grows, and this will get more painful over time.

So a pattern I have used productively is to create a folder named `project_files` for holding (blend, krita, psd, whatever) inside my Godot project folder, and then create a new empty file named `.gdignore` inside that `project_files` folder. Anyone familiar with Git might think you'd put the `.gdignore` at the top of the project and list the paths Godot should ignore as lines of text - but that's not how the `.gdignore` file works. The presence of an empty file named `.gdignore` in a folder is all that's needed for Godot to ignore and completely hide that folder in the project resources.

----

## DEMO TIME!

- Make a `project_files/.gdignore`
- Save `project_files/assets.blend`
- Make a ramp for the car, and put it into Godot
- But we're going to see that the car runs right through it.
- Remember to show `Debug -> Visible Collision Shapes`

----

## Godot's "Import Hints", or "useful suffixes for your 3D objects"

Godot has some useful processes for working with imported assets. As long as your exported objects are named with certain suffixes, they can have flags or settings applied to them automatically on import. Godot calls these object suffixes "Import Hints". You put a suffix on the object to tell Godot how to interpret that part of the import.

- `-col` Concave Triangle Mesh Collision, is a relatively expensive way to add collision to a non-moving object. Too many may hurt your game performance.
- `-convcol` Convex Collision with an automatically generated mesh, is the most efficient way to add collision to a non-moving object.
- `-rigid` Rigid Body physics with automatically generated Convex Collision.
- `-noimp` No Import will exclude an object from the import process.

Both the `-col` and `-convcol` may have an optional `only` added to the end (`-colonly -convcolonly`) to allow for a high resolution display mesh, but a low resolution collision mesh.

----

## DEMO TIME!

- Add the `-convcol` import hint to the ramp, then export and demo
- Make a halfpipe, add the `-convcol`, then export and demo
- Export modifiers, Add the `-col` import hint halfpipe, then export and demo
- Add Suzanne, add `-rigid` import hint, then export and demo

...but there's a problem. The car can't interact with the rigid bodies but to be pushed around!

----

## Collision Layers in Kenny's Racing Starter

To make the car push the objects around, add the car to the collision layer 1, since Suzanne cannot be put into any other layer, because neither is there a hint suffix to specify collision layers, nor is there a setting in the Godot scene importer hints that allows you to set the collision layers that something will be on.

----

## DEMO TIME!

- Visit the Vehicle Scene
- Select the Sphere collider
- Add the 1st Collision Layer to the Sphere
- Save and Demo

Point out that the laptop is probably getting hot with the dense Suzanne automatically generated colliders.

----

## Godot's import hints do not stack. :(

There is a problem with not being able to combine `-convcol` and `-rigid`, so the solution is to open the "import editor" in Godot and change the object type of the static physics root of the Suzanne to be RigidBody3D.

----

## DEMO TIME!

- Add a sphere to the Suzanne group
- Parent Suzanne to the Sphere, this is how she'll get motion from physics
- Add `-convcolonly` import hint to Sphere
- Add shrinkwrap and decimate modifiers to Sphere
- Export and go to Godot. Double click on the character-suzanne GLB in the Filesystem browser to open the Import Hints settings.
- Click on the Sphere item in the node tree.
- Select `RigidBody3D`, Save/reimport and demo

----

<div style="text-align: center;">

## Reference material on "Import Hints"

<div style="display: flex; flex-direction: row; justify-content: space-evenly;">

<div style="width: 37dvw;">

<div style="max-width: 30dvw; margin: auto;">

[![A QR code to a YouTube video titled: A few tips about import hints: Godot 4 Tutorial](images/qrcode-godot_4_import_hints_youtube_video.svg)](https://www.youtube.com/watch?v=_vUHghj2YB0)

</div>

A few tips about import hints: Godot 4 Tutorial<br />[https://www.youtube.com/watch?v=_vUHghj2YB0](https://www.youtube.com/watch?v=_vUHghj2YB0)

</div>

<div style="width: 37dvw;">

<div style="max-width: 30dvw; margin: auto;">

[![A QR code to The latest version of the docs on Import Hints:](images/qrcode-godot_4_import_hints_docs.svg)](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_3d_scenes/node_type_customization.html)

</div>

The latest version of the docs on Import Hints:<br />[https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_3d_scenes/node_type_customization.html](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/importing_3d_scenes/node_type_customization.html)

</div>

</div>

</div>

----

## One of the most important things you can learn about working with imported assets in Godot: DO NOT ever pick "New Inherited"

When you double click on an asset in a SCENE OUTLINER and Godot gives you a dialog that says "This asset cannot be edited directly, would you like to make a NEW INHERITED scene so you can EDIT IT?" the answer is ALWAYS NO. You can say "Open Anyway", and that will allow you to open and explore the contents of the asset scene, but DO NOT ATTEMPT TO MAKE CHANGES.

This would break your whole import/export pipeline. If you need to make changes, do it via the "import settings" dialog that can be opened by double-clicking the asset in the FileSystem panel in Godot. Changes to the import settings that you make here will be save in a "sidecar" file next to your GLB, which will preserve the import settings even as the GLB is replaced by Blender's export. If your file is named `goat.glb`, you'll get an import settings file named `goat.glb.import` that should be version controlled along with the rest of the project.

----



<div style="text-align: center;">

## Thanks for learning with me!<br />These slides can be found here:


<div style="max-width: 30dvw; margin: auto;">

[![A QR code linking to this presentation online](images/qrcode-blender_to_godot_pipeline_presentation_2026.svg)](https://github.com/AdmiralPotato/blender_to_godot_pipeline_presentation_2026
)

</div>

[https://github.com/AdmiralPotato/blender_to_godot_pipeline_presentation_2026
](https://github.com/AdmiralPotato/blender_to_godot_pipeline_presentation_2026) <br />Email me at **admiral@nuclearpixel.com** or Discord me at `admiralpotato_dc801` with questions!

</div>
