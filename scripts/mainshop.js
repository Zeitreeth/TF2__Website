import {
  ViewerApp,
  addBasePlugins,
  AssetManagerPlugin,
  AssetManagerBasicPopupPlugin,
  Vector3,
  Color,
} from "webgi";

async function setupViewer() {
  const viewer = new ViewerApp({
    canvas: document.getElementById("canvas1"),
  });

  await addBasePlugins(viewer);
  await viewer.addPlugin(AssetManagerBasicPopupPlugin);
  viewer.renderer.refreshPipeline();

  const manager = await viewer.getPlugin(AssetManagerPlugin);

  // Load environment map
  await viewer.setEnvironmentMap("./assets/autumn forest.hdr");

  // Load your GLB
  await viewer.load("./assets/tf2_level_1_sentry.glb");

  // Camera setup
  viewer.scene.activeCamera.position = new Vector3(1, 1.25, -5);
  viewer.scene.activeCamera.target = new Vector3(0, 0, 0);
  const options = viewer.scene.activeCamera.getCameraOptions();
  options.fov = 25;
  viewer.scene.activeCamera.setCameraOptions(options);

  const controls = viewer.scene.activeCamera.controls;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1;
  controls.enableDamping = true;
  controls.rotateSpeed = 2;
  controls.enableZoom = true;
  controls.enablePan = true;
  controls.minDistance = 1;
  controls.maxDistance = 12;

  // Find the actual TF2REDcolor material on the mesh
  let tf2RedMaterial = null;
  viewer.scene.traverse((obj) => {
    if (obj.isMesh && obj.material.name === "TF2REDcolor") {
      tf2RedMaterial = obj.material;
    }
  });

  if (!tf2RedMaterial) console.warn("TF2REDcolor material not found!");

  // Function to change color
  function changeColor(hex) {
    if (!tf2RedMaterial) return;
    tf2RedMaterial.color = new Color(hex);
    viewer.scene.setDirty(); // force redraw
  }

  // Button events
  document.querySelector(".red")?.addEventListener("click", () => changeColor(0xff2a2a));
  document.querySelector(".blue")?.addEventListener("click", () => changeColor(0x0070ff));
  document.querySelector(".green")?.addEventListener("click", () => changeColor(0x00c853));
}

setupViewer();