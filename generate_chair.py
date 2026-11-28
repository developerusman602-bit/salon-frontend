import trimesh
import os

# 1. The Leather Seat (Deep Red)
seat = trimesh.creation.box(extents=[1.5, 0.4, 1.5])
seat.apply_translation([0, 0.8, 0])
seat.visual.material = trimesh.visual.material.PBRMaterial(
    baseColorFactor=[0.6, 0.05, 0.05, 1.0], # Deep Red
    metallicFactor=0.1, roughnessFactor=0.8
)

# 2. The Leather Backrest
backrest = trimesh.creation.box(extents=[1.5, 2, 0.3])
backrest.apply_translation([0, 1.9, -0.6])
backrest.visual.material = trimesh.visual.material.PBRMaterial(
    baseColorFactor=[0.6, 0.05, 0.05, 1.0],
    metallicFactor=0.1, roughnessFactor=0.8
)

# 3. The Metal Base (Hydraulic stand)
base = trimesh.creation.cylinder(radius=0.2, height=1.2)
base.apply_translation([0, -0.2, 0])
base.visual.material = trimesh.visual.material.PBRMaterial(
    baseColorFactor=[0.8, 0.8, 0.8, 1.0], # Silver
    metallicFactor=1.0, roughnessFactor=0.2
)

# 4. The Base Disc (Floor)
disc = trimesh.creation.cylinder(radius=1.2, height=0.1)
disc.apply_translation([0, -0.8, 0])
disc.visual.material = trimesh.visual.material.PBRMaterial(
    baseColorFactor=[0.8, 0.8, 0.8, 1.0],
    metallicFactor=1.0, roughnessFactor=0.2
)

# 5. The Footrest
footrest = trimesh.creation.box(extents=[1.2, 0.1, 0.6])
footrest.apply_translation([0, 0.2, 1.0])
footrest.visual.material = trimesh.visual.material.PBRMaterial(
    baseColorFactor=[0.8, 0.8, 0.8, 1.0],
    metallicFactor=1.0, roughnessFactor=0.2
)

# Combine and export
scene = trimesh.Scene([seat, backrest, base, disc, footrest])

# Create the models folder if it doesn't exist
os.makedirs("public/models", exist_ok=True)

output_path = "public/models/barber-chair.glb"
scene.export(output_path)
print(f"✅ Successfully created 3D chair at: {output_path}")