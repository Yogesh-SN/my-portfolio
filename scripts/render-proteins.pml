load 1GZX.pdb, hb
remove solvent
remove not polymer.protein
hide everything
show cartoon, hb
set cartoon_fancy_helices, 1
set cartoon_smooth_loops, 1
set cartoon_loop_radius, 0.16
set cartoon_rect_length, 1.25
set cartoon_rect_width, 0.24
set antialias, 2
set ray_trace_mode, 0
set ray_shadows, 0
set ray_opaque_background, off
set ray_trace_fog, 0
set depth_cue, 0
set spec_reflect, 0.15
set spec_power, 50
set ambient, 0.55
set direct, 0.55
bg_color white
color 0xD94E8A, chain A
color 0xCDBB2A, chain B
color 0x39A957, chain C
color 0x25A9C2, chain D
orient hb
zoom hb, 3
png haemoglobin-1gzx.png, width=1400, height=1200, dpi=150, ray=1
quit

# --- EgVIT1 (PDB 6IU3): Eucalyptus grandis vacuolar iron transporter ---
load 6IU3.pdb, vit
remove solvent
hide everything
show cartoon, polymer.protein
set cartoon_fancy_helices, 1
set cartoon_smooth_loops, 1
set cartoon_loop_radius, 0.16
set cartoon_rect_length, 1.25
set cartoon_rect_width, 0.24
set antialias, 2
set ray_trace_mode, 0
set ray_shadows, 0
set ray_opaque_background, off
set ray_trace_fog, 0
set depth_cue, 0
set spec_reflect, 0.15
set spec_power, 50
set ambient, 0.6
set direct, 0.5
bg_color white
color 0x25A9C2, polymer.protein and resi 1-58
color 0x39A957, polymer.protein and resi 59-116
color 0xCDBB2A, polymer.protein and resi 117-174
color 0xD94E8A, polymer.protein and resi 175-260
show spheres, resn ZN
color 0x6B4FA3, resn ZN
set sphere_scale, 0.38, resn ZN
orient polymer.protein
turn y, -70
turn x, -10
zoom polymer.protein, 2
png vit1-6iu3.png, width=1400, height=1200, dpi=150, ray=1
quit
