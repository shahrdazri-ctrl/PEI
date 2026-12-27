// Street View source: Sunlit flats on Summer (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=7veiD6YfyDihEuydOHIZVg&heading=65&pitch=0&fov=100
// Upper Walthen. A projecting porch on the west and an apartment with
// window triplets, a for-rent sign and a sheltered grouping of letterboxes.
{
  let homeBase = frontage(p, 141.241, -13.874, 8.365, 8.372, 5.599, 2.238, 0xf1f2ee, true, 0x6b645b, 0.596)
  for (let n of [-2.046, 2.143]) pane(homeBase, n, 4.697, 0.089, 0.85, 1.319, 1, white, true), shutterPair(homeBase, n, 4.697, 0.159, 0.906, 1.386, 0x424a42)
  pane(homeBase, -2.074, 2.007, 0.099, 1.617, 1.449, 2, white, true), shutterPair(homeBase, -2.074, 2.016, 0.179, 1.681, 1.461, 0x435047), door(homeBase, 0.414, 0.836, 0.131, 0x80564a), steps(homeBase, 0.418, 0.223, 0.767, 1.454, 4, 0.26, iron), wallLantern(homeBase, -0.321, 2.681, 0.102)
  let extension = group(1.869, 0, 1.112, 0, homeBase)
  walls(extension, 2.226, 1.153, 3.147, 0xefece2, 0.575), pane(extension, -0.039, 2.181, 0.083, 0.97, 0.829, 1), box(extension, 0, 3.53, -0.645, 2.526, 0.143, 1.923, 0x776959, "roof").rotation.x = 0.503, box(extension, 0, 3.108, 0.194, 2.649, 0.145, 0.129, white)
  let a = group(-4.217, 0, -4.181, -pi * 0.5, homeBase)
  for (let n of [-2.244, 2.172]) pane(a, n, 4.694, 0.111, 0.64, 1.292, 1)
  pane(a, 2.237, 2.532, 0.091, 0.87, 0.979, 2), gableVent(a, 0, 6.898, 0.579, iron)
  let u = group(-0.981, 0, 2.151, 0, a)
  walls(u, 4.59, 2.237, 3.448, 0xe9e8df, 0.453), hip(u, 4.651, 2.299, 3.392, 0.611, 0x65625c), pane(u, 0.119, 2.289, 0.091, 1.406, 1.442, 2, white, true)
  for (let n of [-1, 1]) pane(group(n * 2.324, 0, -1.115, n * pi * 0.5, u), 0, 2.256, 0.095, 0.889, 1.374)
  let d = group(6.867, 0, -2.944, 0, homeBase)
  walls(d, 5.372, 6.364, 3.014, 0xebece7, 0.278), hip(d, 5.473, 6.321, 3.017, 1.506, 0x535253), pane(d, 0, 1.948, 0.113, 1.837, 1.413, 2), chimneypot(homeBase, -0.025, 7.511, -3.666, 0.791, 1.931)
  for (let n of [141.84, 142.579]) container(p, n, -12.242, n < 142 ? 0x3b3934 : 0x32442f)
  borderPath(p, 141.496, -5.078, 141.547, -12.693, 0.961, 0xb3a292), plant(p, 128.277, -6.779, 3.722, 10.615, 0x41632e), plant(p, 132.947, -15.276, 1.302, 1.568, 0x718332), plant(p, 147.557, -11.762, 1.616, 2.53, 0x597327), floweringBorder(p, [[132.953, -17.294], [132.37, -15.537], [134.185, -15.381]], 0.783, 0.703, 0x67722c, [0xe1dbb0, 0xe7e7dd, 0xf3e9bc])
}
{
  let homeBase = frontage(p, 141.664, 15.68, 14.581, 13.107, 7.407, 0.401, 0xeee9d9, true, 0x6b6665, 0.187)
  for (let u of [-4.081, 4.161]) for (let d of [0.879, 3.417, 6.017]) {
    let n = d < 1 ? 3.259 : 3.021
    box(homeBase, u, d, 0.061, n + 0.163, 1.399, 0.11, 0xd3cec1), pane(homeBase, u, d, 0.133, 1.94, 1.204, 1)
    for (let M of [-1, 1]) pane(homeBase, u + M * 1.318, d, 0.124, 0.431, 1.199)
  }
  door(homeBase, 0.023, 0.57, 0.114, 0xdfe2df, true), pane(homeBase, 0.013, 5.131, 0.1, 1.812, 1.392, 1), pane(homeBase, 0.014, 4.145, 0.113, 1.796, 0.343, 4), steps(homeBase, 0.02, 0.092, 0.565, 2.288, 3, 0.392, iron), box(homeBase, 0, 3.292, 0.823, 3.587, 0.167, 1.611, 0x646364, "roof").rotation.x = 0.141
  for (let u of [-1.624, 1.629]) post(homeBase, u, 1.811, 1.437, 0.041, 2.847, white)
  let extension = group(7.339, 0, -6.344, pi / 2, homeBase)
  for (let u of [0.85, 3.214, 5.939]) pane(extension, -9e-3, u, 0.102, 0.633, 1.021)
  pane(extension, -3.537, 0.804, 0.078, 0.627, 0.788)
  for (let u of [-1, 1]) drain(homeBase, u * 7.31, 7.443)
  apronLot(p, 124.802, 134.152, 7.312, 13.617, 0xab998b, "lot", 0.026), park(p, 132.387, 10.313, 0.117, 0x314157, 0), borderPath(p, 141.573, 7.492, 141.734, 14.365, 1.062, 0xd0c6b5), plant(p, 139.832, 8.168, 4.78, 15.943, 0x677734), plant(p, 143.814, 8.423, 4.214, 16.408, 0x5e7529), beam(p, [139.844, 0.111, 8.175], [139.327, 6.62, 7.839], 0.176, 0x756958), box(p, 143.834, 1.473, 7.955, 0.756, 0.624, 0.054, white), decal(p, 143.844, 1.496, 7.912, 0.717, 0.279, "FOR RENT", "#284672", "#ffffff", pi)
  let a = group(123.841, 0, 12.66, -pi * 0.5, p)
  for (let u of [-0.512, -0.156, 0.229, 0.599]) {
    box(a, u, 0.443, 0, 0.344, 0.871, 0.408, 0x877f6a, "wood")
    for (let d of [0.267, 0.591]) box(a, u, d, 0.21, 0.281, 0.162, 0.083, 0xe7ddc8)
  }
  for (let u of [-0.77, 0.813]) box(a, u, 0.693, 0, 0.096, 1.384, 0.099, 0x766749, "wood")
  hip(group(0, 0, 0.291, 0, a), 1.301, 0.398, 1.398, 0.308, 0x697d56)
}
