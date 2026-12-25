
// const { createProxyMiddleware } = require("http-proxy-middleware");

// module.exports = function (app) {
//     app.use(
//         createProxyMiddleware({
//             target: "http://13.232.89.218:8080",
//             changeOrigin: true,
//         })
//     );
// };



// const { createProxyMiddleware } = require("http-proxy-middleware");

// module.exports = function (app) {
//     app.use(
//         createProxyMiddleware({
//             target: "http://13.232.89.218:8080",
//             changeOrigin: true,
//             pathFilter: (path) => path !== "/",
//         })
//     );
// };


const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function (app) {
    app.use(
        createProxyMiddleware({
            target: "http://13.232.89.218:8080",
            changeOrigin: true,
            pathFilter: [
            "/auth/**",
            "/api/auth/**",
            "/posts/**",
            "/connections/**",
            "/user/**"
        ]
        })
    );
};