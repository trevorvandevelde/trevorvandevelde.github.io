const projectPhotoContexts = {
  hackingGrains: require.context("./pictures/hackingGrains", false, /\.(jpe?g|png|gif|webp|avif|bmp)$/i),
  cockpit: require.context("./pictures/cockpit", false, /\.(jpe?g|png|gif|webp|avif|bmp)$/i),
  superlubricity: require.context("./pictures/SUPERLUBRICITY", false, /\.(jpe?g|png|gif|webp|avif|bmp)$/i),
  marionettes: require.context("./pictures/MARIONETTES", false, /\.(jpe?g|png|gif|webp|avif|bmp)$/i),
};

export default projectPhotoContexts;
