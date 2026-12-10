#Personal Website 


This website was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

The homepage's featured photo gallery is configured by the `featuredProjects` list
in `src/Home.js`, using pictures in `src/pictures/home/`. Import a picture and add an entry with its title, image,
descriptive alt text, year, and project page path. Images appear newest first;
entries from the same year keep their listed order.

The Hacking Grains, COCKPIT, SUPERLUBRICITY, and MARIONETTE(S) project galleries automatically
include image files placed directly in their respective folders under
`src/pictures/`. Images are ordered by filename; rebuild and redeploy the site
after adding or removing files. Alt text is generated from the project name and
filename, so descriptive filenames improve accessibility.

Edit `src/News.js` to update the News page's event list. Replace each
`url="/"` placeholder with the event's URL. To use a picture preview, import it
and add an `image={{ src: imageName, alt: "Description" }}` prop to the
`NewsItem`. Without a picture, a URL shows an embedded preview; entries with
neither have no preview. Entries with `url="/"` or no URL are not links.

