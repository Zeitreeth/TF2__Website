import { gsap } from "gsap";
import { _numWithUnitExp } from "gsap/gsap-core";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ViewerApp,
  AssetManagerPlugin,
  addBasePlugins,
  ScrollableCameraViewPlugin,
  VariationConfiguratorPlugin,
  FrameFadePlugin,
  LoadingScreenPlugin,
  PickingPlugin,
  TweakpaneUiPlugin,
  MaterialConfiguratorPlugin,

  // Import THREE.js internals
  Color,
  Texture,
  Vector3
} from 'webgi';

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

async function setupViewer() {
  const viewer = new ViewerApp({
      canvas: document.getElementById('web-canvas'),
  });

  await addBasePlugins(viewer);
  await viewer.addPlugin(ScrollableCameraViewPlugin);

  // const manager = await viewer.getPlugin(AssetManagerPlugin);
  // This must be called after adding any plugin that changes the render pipeline.
  viewer.renderer.refreshPipeline();

  // Load an environment map if not set in the glb file
  await viewer.setEnvironmentMap("./assets/autumn forest.hdr");

  // await manager.addFromPath("./assets/casio watch.glb");
  const model = await viewer.load("./assets/casio g-shock watch.glb");
  model.visible = false;

  // let scrollSection = document.getElementById("scrollSection");
  // await viewer.getPlugin(new ScrollableCameraViewPlugin(scrollSection));

  // ScrollTrigger for controlling GLB model visibility in specific section
  ScrollTrigger.create({
    trigger: '#view1', // The section where the model should be in-active
    start: '50% bottom', // When the top of the section reaches the center of the viewport
    end: '-50% 60px', // When the bottom of the section leaves the center of the viewport
    onEnter: () => {
      model.visible = false;
      console.log('Model disabled when entering section while scrolling downwards');
    },
    onLeave: () => {
      model.visible = true;
      console.log('Model remains disabled when leaving section while scrolling downwards');
    },
    onEnterBack: () => {
      model.visible = true;
      console.log('Model remains disabled outside section while scrolling upwards');
    },
    onLeaveBack: () => {
      model.visible = false;
      console.log('Model re-enabled when re-entering section again while scrolling upwards');
    },
    markers: {
      startColor: "orange",
      endColor: "blue",
      fontSize: "20px",
      indent: 100,
    }
  });
}

setupViewer();

window.onscroll = function() {
  if(document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
      document.querySelector('.back-to-top').style.display = 'block';
  } else {
      document.querySelector('.back-to-top').style.display = 'none';
  }
};

let scrollSpeed = 1.0;

// Add an event listener for the 'wheel' event
document.addEventListener('wheel', function(event) {
  // Prevent default scrolling behavior
  event.preventDefault();

  // Calculate the new scroll position
  let delta = event.deltaY;
  let scrollPosition = window.scrollY + (delta * scrollSpeed);

  // Set the new scroll position
  window.scrollTo({
    top: scrollPosition,
    behavior: 'smooth'
  });
},
{ passive: false });

setupViewer("canvas1", "./assets/tf2_level_1_sentry.glb");
