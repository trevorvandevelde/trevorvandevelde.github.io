export function photosFromContext(context, projectName) {
  return context.keys()
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map(key => {
      const image = context(key);
      const filename = key.replace(/^\.\//, "");
      return {
        key,
        src: typeof image === "string" ? image : image.default,
        alt: `${projectName} photo: ${filename.replace(/\.[^.]+$/, "")}`,
      };
    });
}
