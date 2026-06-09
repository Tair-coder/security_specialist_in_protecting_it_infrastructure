export const manifest = {
  screens: {
    scr_iqeqov: { name: "Corporate Mail", route: "/", state: { "stage": 1 }, position: { "x": 1560, "y": 220 } },
    scr_dc749t: { name: "Email Analysis", route: "/", state: { "stage": 2 }, position: { "x": 2960, "y": 220 } },
    scr_fdqely: { name: "SOC Dashboard", route: "/", state: { "stage": 3 }, position: { "x": 160, "y": 220 } },
    scr_2tiv2y: { name: "Incident Report", route: "/", state: { "stage": 4 }, position: { "x": 4360, "y": 220 } }
  },
  sections: {
    sec_n4l2uk: { name: "Email Security Operations", x: 0, y: 0, width: 5720, height: 1180 }
  },
  layers: [
  { kind: "section", id: "sec_n4l2uk", children: [
    { kind: "screen", id: "scr_fdqely" },
    { kind: "screen", id: "scr_iqeqov" },
    { kind: "screen", id: "scr_dc749t" },
    { kind: "screen", id: "scr_2tiv2y" }]
  }]

};