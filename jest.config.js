module.exports = {
    ...require('@yandex/ymaps3-cli/jest.config'),
    // Cartesian unit tests do not need the Maps JS API.
    setupFiles: []
};
