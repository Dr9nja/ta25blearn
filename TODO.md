### TODO:

- [ ] Add Rick and Morty API (to look prev lesson i've missed)
- [ ] Pick an API on `github.com/public-apis/public-apis` with no Auth and with CORS.
- [ ] Use Spaceflight News Api [link here](https://spaceflightnewsapi.net/)
- [ ] Create a new page `src/pages/SpeceFlightAPI` to use as a page for API. `src/index.js` should route itself using `import.meta.glob` that will appear in `RouterTabs.vue`
- [ ] Use async funtion, if API has limits, try to make less POST requests.
- [ ] To fit onto already exist Bulma design sheet and use `src/components/SpaceFlightAPICard.vue`
- [ ] Get data via defineProps
- [ ] Add error handler, so no just error code will appear, but reason of fail
- [ ] Replace `<Suspence>` with `onMounted` with try/catch
- [ ] Documented work in commits.

## Grading, or what to test before hand in

- [ ] Page works and tab is in tabs
- [ ] Data comes from thr new `SpaceflightAPI`
- [ ] API responses are human-readable
- [ ] Separated components from props
- [ ] At least one action
- [ ] Working error handler (fallback)
- [ ] Documeneted
