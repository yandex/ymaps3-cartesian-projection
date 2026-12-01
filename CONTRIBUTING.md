# Contributing

Install dependencies with the version of Node.js specified in `.nvmrc`.

```sh
nvm use
npm ci
npm run lint
npm test
```

To run the examples or build the browser bundles, put your Maps JS API key in
`APIKEY` in a local `.env` file or export it in your shell. Configure your key
for the origin used by the local examples. [Get a Maps JS API key](https://yandex.com/maps-api/docs/js-api/quickstart.html).

```sh
npm start
npm run build
npm pack --dry-run
```

## GitHub Actions

CI runs on pull requests into `main` and on pushes to `main`. It uses the
repository's `APIKEY` secret for the Webpack build. Pull requests from forks
run lint, unit tests and the ESM build without credentials.

Maintainers can run `npm run bump` from a clean, up-to-date `main` to commit a
patch version and push the release tag. The tag must match the package version
without a `v` prefix. The release workflow publishes via
[npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/).

## Development loader

```js
// Add loader at the beginning of the loader queue
ymaps3.import.loaders.unshift(async (pkg) => {
    // Process only this package
    if (!pkg.includes('@yandex/ymaps3-cartesian-projection')) return;

    // Load script directly. You can use another CDN
    await ymaps3.import.script(`/dist/index.js`);

    // Return result object
    return window['@yandex/ymaps3-cartesian-projection'];
});
```
