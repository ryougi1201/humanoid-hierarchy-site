const demos = [
  {
    title: "Latent interpolation between two motion demos",
    category: "interpolation",
    layer: "L2 / L3 latent interpolation",
    video: "assets/videos/latent_interpolation_demo10_16_same_start.mp4",
    poster: "assets/posters/latent_interpolation_demo10_16_same_start.jpg",
    description:
      "A fixed starting pose with latent codes interpolated between two sampled behaviors, showing smooth transitions through the learned action manifold.",
  },
  {
    title: "Speed interpolation with L3, horizon 10",
    category: "interpolation",
    layer: "L3, k=10",
    video: "assets/videos/speed_latent_l3_k10.mp4",
    poster: "assets/posters/speed_latent_l3_k10.jpg",
    description:
      "A higher-level speed latent sweeps from slower walking to faster running while the lower decoder stack remains frozen.",
  },
  {
    title: "Speed interpolation with L2, horizon 5",
    category: "interpolation",
    layer: "L2, k=5",
    video: "assets/videos/speed_latent_l2_k5.mp4",
    poster: "assets/posters/speed_latent_l2_k5.jpg",
    description:
      "The mid-level temporal interface controls short action sequences through the L1 latent action decoder.",
  },
  {
    title: "Speed interpolation with L3, horizon 5",
    category: "interpolation",
    layer: "L3, k=5",
    video: "assets/videos/speed_latent_l3_k5.mp4",
    poster: "assets/posters/speed_latent_l3_k5.jpg",
    description:
      "A shorter-horizon high-level latent provides another view of how temporal compression changes downstream control.",
  },
  {
    title: "L3 latent traversal",
    category: "hierarchy",
    layer: "L3 latent dimensions",
    video: "assets/videos/l3_latent_traversal.mp4",
    poster: "assets/posters/l3_latent_traversal.jpg",
    description:
      "Single latent directions produce coherent changes in full-body behavior after recursive decoding through lower-level interfaces.",
  },
  {
    title: "Jump and speed composition",
    category: "composition",
    layer: "L3 speed + lower-level jump",
    video: "assets/videos/jump_speed_composition.mp4",
    poster: "assets/posters/jump_speed_composition.jpg",
    description:
      "Locomotion control is combined with a jump primitive, illustrating reuse of learned interfaces for behavior composition.",
  },
  {
    title: "Arm wave and speed composition",
    category: "composition",
    layer: "L3 speed + L1 upper-body control",
    video: "assets/videos/wave_speed_composition.mp4",
    poster: "assets/posters/wave_speed_composition.jpg",
    description:
      "Upper-body motion is overlaid with locomotion, demonstrating partial-body composition through the decoder stack.",
  },
  {
    title: "Punch and speed composition",
    category: "composition",
    layer: "L3 speed + upper-body strike",
    video: "assets/videos/punch_speed_composition.mp4",
    poster: "assets/posters/punch_speed_composition.jpg",
    description:
      "A locomotion behavior is combined with an upper-body punching motion while maintaining full-body balance.",
  },
  {
    title: "Temporal latent grafting",
    category: "transition",
    layer: "L3 temporal composition",
    video: "assets/videos/temporal_latent_graft.mp4",
    poster: "assets/posters/temporal_latent_graft.jpg",
    description:
      "Short temporal windows are inserted into a longer locomotion behavior, showing transitions between reusable latent segments.",
  },
];

const grid = document.querySelector("#demo-grid");
const buttons = Array.from(document.querySelectorAll(".filter-button"));

function renderDemos(filter = "all") {
  const selected = filter === "all" ? demos : demos.filter((demo) => demo.category === filter);
  grid.innerHTML = selected
    .map(
      (demo) => `
        <article class="demo-card" data-category="${demo.category}">
          <video controls muted loop playsinline preload="metadata" poster="${demo.poster}">
            <source src="${demo.video}" type="video/mp4" />
          </video>
          <div class="demo-body">
            <div class="demo-meta">
              <span class="tag ${demo.category}">${demo.category}</span>
              <span class="tag">${demo.layer}</span>
            </div>
            <h3>${demo.title}</h3>
            <p>${demo.description}</p>
          </div>
        </article>
      `
    )
    .join("");
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderDemos(button.dataset.filter);
  });
});

renderDemos();
