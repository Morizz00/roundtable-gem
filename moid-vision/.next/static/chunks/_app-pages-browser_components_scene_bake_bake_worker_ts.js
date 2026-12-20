/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (function() { // webpackBootstrap
/******/ 	// runtime can't be in strict mode because a global variable is assign and maybe created.
/******/ 	var __webpack_modules__ = ({

/***/ "(app-pages-browser)/./components/scene/bake/bake.worker.ts":
/*!**********************************************!*\
  !*** ./components/scene/bake/bake.worker.ts ***!
  \**********************************************/
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval(__webpack_require__.ts("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _surface__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./surface */ \"(app-pages-browser)/./components/scene/bake/surface.ts\");\n\nself.onmessage = (e)=>{\n    const data = (0,_surface__WEBPACK_IMPORTED_MODULE_0__.bakeSurface)(e.data);\n    self.postMessage({\n        key: e.data.key,\n        data,\n        width: e.data.width,\n        height: e.data.height\n    }, [\n        data.buffer\n    ]);\n};\n\n\n;\n    // Wrapped in an IIFE to avoid polluting the global scope\n    ;\n    (function () {\n        var _a, _b;\n        // Legacy CSS implementations will `eval` browser code in a Node.js context\n        // to extract CSS. For backwards compatibility, we need to check we're in a\n        // browser context before continuing.\n        if (typeof self !== 'undefined' &&\n            // AMP / No-JS mode does not inject these helpers:\n            '$RefreshHelpers$' in self) {\n            // @ts-ignore __webpack_module__ is global\n            var currentExports = module.exports;\n            // @ts-ignore __webpack_module__ is global\n            var prevSignature = (_b = (_a = module.hot.data) === null || _a === void 0 ? void 0 : _a.prevSignature) !== null && _b !== void 0 ? _b : null;\n            // This cannot happen in MainTemplate because the exports mismatch between\n            // templating and execution.\n            self.$RefreshHelpers$.registerExportsForReactRefresh(currentExports, module.id);\n            // A module can be accepted automatically based on its exports, e.g. when\n            // it is a Refresh Boundary.\n            if (self.$RefreshHelpers$.isReactRefreshBoundary(currentExports)) {\n                // Save the previous exports signature on update so we can compare the boundary\n                // signatures. We avoid saving exports themselves since it causes memory leaks (https://github.com/vercel/next.js/pull/53797)\n                module.hot.dispose(function (data) {\n                    data.prevSignature =\n                        self.$RefreshHelpers$.getRefreshBoundarySignature(currentExports);\n                });\n                // Unconditionally accept an update to this module, we'll check if it's\n                // still a Refresh Boundary later.\n                // @ts-ignore importMeta is replaced in the loader\n                module.hot.accept();\n                // This field is set when the previous version of this module was a\n                // Refresh Boundary, letting us know we need to check for invalidation or\n                // enqueue an update.\n                if (prevSignature !== null) {\n                    // A boundary can become ineligible if its exports are incompatible\n                    // with the previous exports.\n                    //\n                    // For example, if you add/remove/change exports, we'll want to\n                    // re-execute the importing modules, and force those components to\n                    // re-render. Similarly, if you convert a class component to a\n                    // function, we want to invalidate the boundary.\n                    if (self.$RefreshHelpers$.shouldInvalidateReactRefreshBoundary(prevSignature, self.$RefreshHelpers$.getRefreshBoundarySignature(currentExports))) {\n                        module.hot.invalidate();\n                    }\n                    else {\n                        self.$RefreshHelpers$.scheduleUpdate();\n                    }\n                }\n            }\n            else {\n                // Since we just executed the code for the module, it's possible that the\n                // new exports made it ineligible for being a boundary.\n                // We only care about the case when we were _previously_ a boundary,\n                // because we already accepted this update (accidental side effect).\n                var isNoLongerABoundary = prevSignature !== null;\n                if (isNoLongerABoundary) {\n                    module.hot.invalidate();\n                }\n            }\n        }\n    })();\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwcC1wYWdlcy1icm93c2VyKS8uL2NvbXBvbmVudHMvc2NlbmUvYmFrZS9iYWtlLndvcmtlci50cyIsIm1hcHBpbmdzIjoiOztBQUEwRDtBQUUxREMsS0FBS0MsU0FBUyxHQUFHLENBQUNDO0lBQ2hCLE1BQU1DLE9BQU9KLHFEQUFXQSxDQUFDRyxFQUFFQyxJQUFJO0lBQzlCSCxLQUEyQkksV0FBVyxDQUFDO1FBQUVDLEtBQUtILEVBQUVDLElBQUksQ0FBQ0UsR0FBRztRQUFFRjtRQUFNRyxPQUFPSixFQUFFQyxJQUFJLENBQUNHLEtBQUs7UUFBRUMsUUFBUUwsRUFBRUMsSUFBSSxDQUFDSSxNQUFNO0lBQUMsR0FBRztRQUM3R0osS0FBS0ssTUFBTTtLQUNaO0FBQ0giLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9fTl9FLy4vY29tcG9uZW50cy9zY2VuZS9iYWtlL2Jha2Uud29ya2VyLnRzPzhmZGIiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgYmFrZVN1cmZhY2UsIHR5cGUgQmFrZVJlcXVlc3QgfSBmcm9tIFwiLi9zdXJmYWNlXCI7XG5cbnNlbGYub25tZXNzYWdlID0gKGU6IE1lc3NhZ2VFdmVudDxCYWtlUmVxdWVzdD4pID0+IHtcbiAgY29uc3QgZGF0YSA9IGJha2VTdXJmYWNlKGUuZGF0YSk7XG4gIChzZWxmIGFzIHVua25vd24gYXMgV29ya2VyKS5wb3N0TWVzc2FnZSh7IGtleTogZS5kYXRhLmtleSwgZGF0YSwgd2lkdGg6IGUuZGF0YS53aWR0aCwgaGVpZ2h0OiBlLmRhdGEuaGVpZ2h0IH0sIFtcbiAgICBkYXRhLmJ1ZmZlcixcbiAgXSk7XG59O1xuIl0sIm5hbWVzIjpbImJha2VTdXJmYWNlIiwic2VsZiIsIm9ubWVzc2FnZSIsImUiLCJkYXRhIiwicG9zdE1lc3NhZ2UiLCJrZXkiLCJ3aWR0aCIsImhlaWdodCIsImJ1ZmZlciJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(app-pages-browser)/./components/scene/bake/bake.worker.ts\n"));

/***/ }),

/***/ "(app-pages-browser)/./components/scene/bake/surface.ts":
/*!******************************************!*\
  !*** ./components/scene/bake/surface.ts ***!
  \******************************************/
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval(__webpack_require__.ts("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   bakeSurface: function() { return /* binding */ bakeSurface; }\n/* harmony export */ });\n/**\r\n * CPU surface baker for planets (pure functions, runs inside a Web Worker).\r\n * Output: equirectangular RGBA8, R = albedo, G = height. Keeping this off the\r\n * GPU keeps fragment shaders tiny, which matters a lot on Windows/ANGLE where\r\n * big unrolled noise loops can stall shader compilation for many seconds.\r\n */ function mulberry(seed) {\n    let a = Math.floor(seed * 1e6) >>> 0;\n    return ()=>{\n        a |= 0;\n        a = a + 0x6d2b79f5 | 0;\n        let t = Math.imul(a ^ a >>> 15, 1 | a);\n        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;\n        return ((t ^ t >>> 14) >>> 0) / 4294967296;\n    };\n}\nfunction makeNoise(seed) {\n    const r = mulberry(seed);\n    const perm = new Uint8Array(512);\n    const p = Array.from({\n        length: 256\n    }, (_, i)=>i);\n    for(let i = 255; i > 0; i--){\n        const j = Math.floor(r() * (i + 1));\n        [p[i], p[j]] = [\n            p[j],\n            p[i]\n        ];\n    }\n    for(let i = 0; i < 512; i++)perm[i] = p[i & 255];\n    const vals = new Float32Array(256).map(()=>r() * 2 - 1);\n    const f = (t)=>t * t * (3 - 2 * t);\n    return (x, y, z)=>{\n        const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);\n        const xf = f(x - xi), yf = f(y - yi), zf = f(z - zi);\n        const X = xi & 255, Y = yi & 255, Z = zi & 255;\n        const v = (dx, dy, dz)=>vals[perm[perm[perm[X + dx] + Y + dy] + Z + dz]];\n        const l = (a, b, t)=>a + (b - a) * t;\n        return l(l(l(v(0, 0, 0), v(1, 0, 0), xf), l(v(0, 1, 0), v(1, 1, 0), xf), yf), l(l(v(0, 0, 1), v(1, 0, 1), xf), l(v(0, 1, 1), v(1, 1, 1), xf), yf), zf);\n    };\n}\nfunction bakeSurface(req) {\n    const { width: W, height: H, seed } = req;\n    const noise = makeNoise(seed);\n    const fbm = (x, y, z, oct)=>{\n        let a = 0.5, s = 0;\n        for(let i = 0; i < oct; i++){\n            s += a * noise(x, y, z);\n            x = x * 2.03 + 1.7;\n            y = y * 2.03 + 9.2;\n            z = z * 2.03 + 3.1;\n            a *= 0.5;\n        }\n        return s;\n    };\n    const albedo = new Float32Array(W * H);\n    const height = new Float32Array(W * H);\n    const dirs = new Float32Array(W * H * 3);\n    for(let j = 0; j < H; j++){\n        const lat = (j / (H - 1) - 0.5) * Math.PI; // -pi/2 .. pi/2 (row 0 = south)\n        const cl = Math.cos(lat), sl = Math.sin(lat);\n        for(let i = 0; i < W; i++){\n            const lon = i / W * Math.PI * 2 - Math.PI;\n            const x = cl * Math.cos(lon), y = sl, z = cl * Math.sin(lon);\n            const k = j * W + i;\n            dirs[k * 3] = x;\n            dirs[k * 3 + 1] = y;\n            dirs[k * 3 + 2] = z;\n            const base = fbm(x * 1.8, y * 1.8, z * 1.8, 5);\n            const fine = fbm(x * 7 + 4, y * 7, z * 7, 3);\n            let a = 0.62 + 0.42 * base + 0.12 * fine;\n            if (req.bands > 0) {\n                const warp = fbm(x * 1.2, y * 5, z * 1.2, 3);\n                a *= 1 + req.bands * 0.24 * Math.sin(y * 24 + warp * 5);\n            }\n            albedo[k] = a;\n            height[k] = base * 0.5 + fine * 0.15;\n        }\n    }\n    // stamp craters (correct on the sphere, not distorted at the poles)\n    const r = mulberry(seed + 0.123);\n    for(let c = 0; c < req.craters; c++){\n        const u = r() * 2 - 1;\n        const th = r() * Math.PI * 2;\n        const s = Math.sqrt(1 - u * u);\n        const cx = s * Math.cos(th), cy = u, cz = s * Math.sin(th);\n        const rad = req.craterSize * (0.25 + Math.pow(r(), 2.4) * 1.9);\n        const depth = 0.6 + r() * 0.5;\n        const clat = Math.asin(cy);\n        const clon = Math.atan2(cz, cx);\n        const reach = rad * 1.6;\n        const j0 = Math.max(0, Math.floor(((clat - reach) / Math.PI + 0.5) * (H - 1)));\n        const j1 = Math.min(H - 1, Math.ceil(((clat + reach) / Math.PI + 0.5) * (H - 1)));\n        const cosl = Math.max(Math.cos(clat) - Math.sin(reach), 0.02);\n        const dLon = Math.min(Math.PI, reach / cosl);\n        const i0 = Math.floor((clon - dLon + Math.PI) / (Math.PI * 2) * W);\n        const i1 = Math.ceil((clon + dLon + Math.PI) / (Math.PI * 2) * W);\n        for(let j = j0; j <= j1; j++){\n            for(let ii = i0; ii <= i1; ii++){\n                const i = (ii % W + W) % W;\n                const k = j * W + i;\n                const dot = dirs[k * 3] * cx + dirs[k * 3 + 1] * cy + dirs[k * 3 + 2] * cz;\n                const d = Math.acos(Math.min(1, Math.max(-1, dot))) / rad;\n                if (d > 1.6) continue;\n                const bowl = d < 1 ? (d * d - 1) * depth * 0.7 : 0;\n                const lip = Math.exp(-Math.pow((d - 1) / 0.22, 2)) * 0.22 * depth;\n                const ray = d > 1 ? Math.exp(-(d - 1) * 3) * 0.06 : 0;\n                height[k] += bowl + lip;\n                albedo[k] *= 1 + (d < 1 ? -0.08 * (1 - d) : 0) + lip * 0.2 + ray;\n            }\n        }\n    }\n    const out = new Uint8Array(W * H * 4);\n    for(let k = 0; k < W * H; k++){\n        out[k * 4] = Math.max(0, Math.min(255, albedo[k] * 200));\n        const h16 = Math.round(Math.max(0, Math.min(1, height[k] * 0.35 + 0.5)) * 65535);\n        out[k * 4 + 1] = h16 >> 8; // high byte\n        out[k * 4 + 2] = h16 & 255; // low byte\n        out[k * 4 + 3] = 255;\n    }\n    return out;\n}\n\n\n;\n    // Wrapped in an IIFE to avoid polluting the global scope\n    ;\n    (function () {\n        var _a, _b;\n        // Legacy CSS implementations will `eval` browser code in a Node.js context\n        // to extract CSS. For backwards compatibility, we need to check we're in a\n        // browser context before continuing.\n        if (typeof self !== 'undefined' &&\n            // AMP / No-JS mode does not inject these helpers:\n            '$RefreshHelpers$' in self) {\n            // @ts-ignore __webpack_module__ is global\n            var currentExports = module.exports;\n            // @ts-ignore __webpack_module__ is global\n            var prevSignature = (_b = (_a = module.hot.data) === null || _a === void 0 ? void 0 : _a.prevSignature) !== null && _b !== void 0 ? _b : null;\n            // This cannot happen in MainTemplate because the exports mismatch between\n            // templating and execution.\n            self.$RefreshHelpers$.registerExportsForReactRefresh(currentExports, module.id);\n            // A module can be accepted automatically based on its exports, e.g. when\n            // it is a Refresh Boundary.\n            if (self.$RefreshHelpers$.isReactRefreshBoundary(currentExports)) {\n                // Save the previous exports signature on update so we can compare the boundary\n                // signatures. We avoid saving exports themselves since it causes memory leaks (https://github.com/vercel/next.js/pull/53797)\n                module.hot.dispose(function (data) {\n                    data.prevSignature =\n                        self.$RefreshHelpers$.getRefreshBoundarySignature(currentExports);\n                });\n                // Unconditionally accept an update to this module, we'll check if it's\n                // still a Refresh Boundary later.\n                // @ts-ignore importMeta is replaced in the loader\n                module.hot.accept();\n                // This field is set when the previous version of this module was a\n                // Refresh Boundary, letting us know we need to check for invalidation or\n                // enqueue an update.\n                if (prevSignature !== null) {\n                    // A boundary can become ineligible if its exports are incompatible\n                    // with the previous exports.\n                    //\n                    // For example, if you add/remove/change exports, we'll want to\n                    // re-execute the importing modules, and force those components to\n                    // re-render. Similarly, if you convert a class component to a\n                    // function, we want to invalidate the boundary.\n                    if (self.$RefreshHelpers$.shouldInvalidateReactRefreshBoundary(prevSignature, self.$RefreshHelpers$.getRefreshBoundarySignature(currentExports))) {\n                        module.hot.invalidate();\n                    }\n                    else {\n                        self.$RefreshHelpers$.scheduleUpdate();\n                    }\n                }\n            }\n            else {\n                // Since we just executed the code for the module, it's possible that the\n                // new exports made it ineligible for being a boundary.\n                // We only care about the case when we were _previously_ a boundary,\n                // because we already accepted this update (accidental side effect).\n                var isNoLongerABoundary = prevSignature !== null;\n                if (isNoLongerABoundary) {\n                    module.hot.invalidate();\n                }\n            }\n        }\n    })();\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwcC1wYWdlcy1icm93c2VyKS8uL2NvbXBvbmVudHMvc2NlbmUvYmFrZS9zdXJmYWNlLnRzIiwibWFwcGluZ3MiOiI7Ozs7QUFBQTs7Ozs7Q0FLQyxHQVdELFNBQVNBLFNBQVNDLElBQVk7SUFDNUIsSUFBSUMsSUFBSUMsS0FBS0MsS0FBSyxDQUFDSCxPQUFPLFNBQVM7SUFDbkMsT0FBTztRQUNMQyxLQUFLO1FBQ0xBLElBQUksSUFBSyxhQUFjO1FBQ3ZCLElBQUlHLElBQUlGLEtBQUtHLElBQUksQ0FBQ0osSUFBS0EsTUFBTSxJQUFLLElBQUlBO1FBQ3RDRyxJQUFJLElBQUtGLEtBQUtHLElBQUksQ0FBQ0QsSUFBS0EsTUFBTSxHQUFJLEtBQUtBLEtBQU1BO1FBQzdDLE9BQU8sQ0FBQyxDQUFDQSxJQUFLQSxNQUFNLEVBQUUsTUFBTyxLQUFLO0lBQ3BDO0FBQ0Y7QUFFQSxTQUFTRSxVQUFVTixJQUFZO0lBQzdCLE1BQU1PLElBQUlSLFNBQVNDO0lBQ25CLE1BQU1RLE9BQU8sSUFBSUMsV0FBVztJQUM1QixNQUFNQyxJQUFJQyxNQUFNQyxJQUFJLENBQUM7UUFBRUMsUUFBUTtJQUFJLEdBQUcsQ0FBQ0MsR0FBR0MsSUFBTUE7SUFDaEQsSUFBSyxJQUFJQSxJQUFJLEtBQUtBLElBQUksR0FBR0EsSUFBSztRQUM1QixNQUFNQyxJQUFJZCxLQUFLQyxLQUFLLENBQUNJLE1BQU9RLENBQUFBLElBQUk7UUFDaEMsQ0FBQ0wsQ0FBQyxDQUFDSyxFQUFFLEVBQUVMLENBQUMsQ0FBQ00sRUFBRSxDQUFDLEdBQUc7WUFBQ04sQ0FBQyxDQUFDTSxFQUFFO1lBQUVOLENBQUMsQ0FBQ0ssRUFBRTtTQUFDO0lBQzdCO0lBQ0EsSUFBSyxJQUFJQSxJQUFJLEdBQUdBLElBQUksS0FBS0EsSUFBS1AsSUFBSSxDQUFDTyxFQUFFLEdBQUdMLENBQUMsQ0FBQ0ssSUFBSSxJQUFJO0lBQ2xELE1BQU1FLE9BQU8sSUFBSUMsYUFBYSxLQUFLQyxHQUFHLENBQUMsSUFBTVosTUFBTSxJQUFJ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LEtBQUsrRSxHQUFHLENBQUMsR0FBRy9FLEtBQUtpRixHQUFHLENBQUMsR0FBR3hDLE1BQU0sQ0FBQ2UsRUFBRSxHQUFHLE9BQU8sUUFBUTtRQUMxRXVDLEdBQUcsQ0FBQ3ZDLElBQUksSUFBSSxFQUFFLEdBQUd3QyxPQUFPLEdBQUcsWUFBWTtRQUN2Q0QsR0FBRyxDQUFDdkMsSUFBSSxJQUFJLEVBQUUsR0FBR3dDLE1BQU0sS0FBSyxXQUFXO1FBQ3ZDRCxHQUFHLENBQUN2QyxJQUFJLElBQUksRUFBRSxHQUFHO0lBQ25CO0lBQ0EsT0FBT3VDO0FBQ1QiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9fTl9FLy4vY29tcG9uZW50cy9zY2VuZS9iYWtlL3N1cmZhY2UudHM/ZmFiYiJdLCJzb3VyY2VzQ29udGVudCI6WyIvKipcclxuICogQ1BVIHN1cmZhY2UgYmFrZXIgZm9yIHBsYW5ldHMgKHB1cmUgZnVuY3Rpb25zLCBydW5zIGluc2lkZSBhIFdlYiBXb3JrZXIpLlxyXG4gKiBPdXRwdXQ6IGVxdWlyZWN0YW5ndWxhciBSR0JBOCwgUiA9IGFsYmVkbywgRyA9IGhlaWdodC4gS2VlcGluZyB0aGlzIG9mZiB0aGVcclxuICogR1BVIGtlZXBzIGZyYWdtZW50IHNoYWRlcnMgdGlueSwgd2hpY2ggbWF0dGVycyBhIGxvdCBvbiBXaW5kb3dzL0FOR0xFIHdoZXJlXHJcbiAqIGJpZyB1bnJvbGxlZCBub2lzZSBsb29wcyBjYW4gc3RhbGwgc2hhZGVyIGNvbXBpbGF0aW9uIGZvciBtYW55IHNlY29uZHMuXHJcbiAqL1xyXG5leHBvcnQgdHlwZSBCYWtlUmVxdWVzdCA9IHtcclxuICBrZXk6IHN0cmluZztcclxuICBzZWVkOiBudW1iZXI7XHJcbiAgd2lkdGg6IG51bWJlcjtcclxuICBoZWlnaHQ6IG51bWJlcjtcclxuICBjcmF0ZXJzOiBudW1iZXI7IC8vIGNvdW50IG9mIGNyYXRlcnNcclxuICBjcmF0ZXJTaXplOiBudW1iZXI7IC8vIHR5cGljYWwgYW5ndWxhciByYWRpdXMgKHJhZGlhbnMpXHJcbiAgYmFuZHM6IG51bWJlcjsgLy8gMC4uMSBnYXMtZ2lhbnQgYmFuZGluZ1xyXG59O1xyXG5cclxuZnVuY3Rpb24gbXVsYmVycnkoc2VlZDogbnVtYmVyKSB7XHJcbiAgbGV0IGEgPSBNYXRoLmZsb29yKHNlZWQgKiAxZTYpID4+PiAwO1xyXG4gIHJldHVybiAoKSA9PiB7XHJcbiAgICBhIHw9IDA7XHJcbiAgICBhID0gKGEgKyAweDZkMmI3OWY1KSB8IDA7XHJcbiAgICBsZXQgdCA9IE1hdGguaW11bChhIF4gKGEgPj4+IDE1KSwgMSB8IGEpO1xyXG4gICAgdCA9ICh0ICsgTWF0aC5pbXVsKHQgXiAodCA+Pj4gNyksIDYxIHwgdCkpIF4gdDtcclxuICAgIHJldHVybiAoKHQgXiAodCA+Pj4gMTQpKSA+Pj4gMCkgLyA0Mjk0OTY3Mjk2O1xyXG4gIH07XHJcbn1cclxuXHJcbmZ1bmN0aW9uIG1ha2VOb2lzZShzZWVkOiBudW1iZXIpIHtcclxuICBjb25zdCByID0gbXVsYmVycnkoc2VlZCk7XHJcbiAgY29uc3QgcGVybSA9IG5ldyBVaW50OEFycmF5KDUxMik7XHJcbiAgY29uc3QgcCA9IEFycmF5LmZyb20oeyBsZW5ndGg6IDI1NiB9LCAoXywgaSkgPT4gaSk7XHJcbiAgZm9yIChsZXQgaSA9IDI1NTsgaSA+IDA7IGktLSkge1xyXG4gICAgY29uc3QgaiA9IE1hdGguZmxvb3IocigpICogKGkgKyAxKSk7XHJcbiAgICBbcFtpXSwgcFtqXV0gPSBbcFtqXSwgcFtpXV07XHJcbiAgfVxyXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgNTEyOyBpKyspIHBlcm1baV0gPSBwW2kgJiAyNTVdO1xyXG4gIGNvbnN0IHZhbHMgPSBuZXcgRmxvYXQzMkFycmF5KDI1NikubWFwKCgpID0+IHIoKSAqIDIgLSAxKTtcclxuICBjb25zdCBmID0gKHQ6IG51bWJlcikgPT4gdCAqIHQgKiAoMyAtIDIgKiB0KTtcclxuICByZXR1cm4gKHg6IG51bWJlciwgeTogbnVtYmVyLCB6OiBudW1iZXIpID0+IHtcclxuICAgIGNvbnN0IHhpID0gTWF0aC5mbG9vcih4KSwgeWkgPSBNYXRoLmZsb29yKHkpLCB6aSA9IE1hdGguZmxvb3Ioeik7XHJcbiAgICBjb25zdCB4ZiA9IGYoeCAtIHhpKSwgeWYgPSBmKHkgLSB5aSksIHpmID0gZih6IC0gemkpO1xyXG4gICAgY29uc3QgWCA9IHhpICYgMjU1LCBZID0geWkgJiAyNTUsIFogPSB6aSAmIDI1NTtcclxuICAgIGNvbnN0IHYgPSAoZHg6IG51bWJlciwgZHk6IG51bWJlciwgZHo6IG51bWJlcikgPT4gdmFsc1twZXJtW3Blcm1bcGVybVtYICsgZHhdICsgWSArIGR5XSArIFogKyBkel1dO1xyXG4gICAgY29uc3QgbCA9IChhOiBudW1iZXIsIGI6IG51bWJlciwgdDogbnVtYmVyKSA9PiBhICsgKGIgLSBhKSAqIHQ7XHJcbiAgICByZXR1cm4gbChcclxuICAgICAgbChsKHYoMCwgMCwgMCksIHYoMSwgMCwgMCksIHhmKSwgbCh2KDAsIDEsIDApLCB2KDEsIDEsIDApLCB4ZiksIHlmKSxcclxuICAgICAgbChsKHYoMCwgMCwgMSksIHYoMSwgMCwgMSksIHhmKSwgbCh2KDAsIDEsIDEpLCB2KDEsIDEsIDEpLCB4ZiksIHlmKSxcclxuICAgICAgemZcclxuICAgICk7XHJcbiAgfTtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGJha2VTdXJmYWNlKHJlcTogQmFrZVJlcXVlc3QpOiBVaW50OEFycmF5IHtcclxuICBjb25zdCB7IHdpZHRoOiBXLCBoZWlnaHQ6IEgsIHNlZWQgfSA9IHJlcTtcclxuICBjb25zdCBub2lzZSA9IG1ha2VOb2lzZShzZWVkKTtcclxuICBjb25zdCBmYm0gPSAoeDogbnVtYmVyLCB5OiBudW1iZXIsIHo6IG51bWJlciwgb2N0OiBudW1iZXIpID0+IHtcclxuICAgIGxldCBhID0gMC41LCBzID0gMDtcclxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgb2N0OyBpKyspIHtcclxuICAgICAgcyArPSBhICogbm9pc2UoeCwgeSwgeik7XHJcbiAgICAgIHggPSB4ICogMi4wMyArIDEuNztcclxuICAgICAgeSA9IHkgKiAyLjAzICsgOS4yO1xyXG4gICAgICB6ID0geiAqIDIuMDMgKyAzLjE7XHJcbiAgICAgIGEgKj0gMC41O1xyXG4gICAgfVxyXG4gICAgcmV0dXJuIHM7XHJcbiAgfTtcclxuXHJcbiAgY29uc3QgYWxiZWRvID0gbmV3IEZsb2F0MzJBcnJheShXICogSCk7XHJcbiAgY29uc3QgaGVpZ2h0ID0gbmV3IEZsb2F0MzJBcnJheShXICogSCk7XHJcbiAgY29uc3QgZGlycyA9IG5ldyBGbG9hdDMyQXJyYXkoVyAqIEggKiAzKTtcclxuXHJcbiAgZm9yIChsZXQgaiA9IDA7IGogPCBIOyBqKyspIHtcclxuICAgIGNvbnN0IGxhdCA9IChqIC8gKEggLSAxKSAtIDAuNSkgKiBNYXRoLlBJOyAvLyAtcGkvMiAuLiBwaS8yIChyb3cgMCA9IHNvdXRoKVxyXG4gICAgY29uc3QgY2wgPSBNYXRoLmNvcyhsYXQpLCBzbCA9IE1hdGguc2luKGxhdCk7XHJcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IFc7IGkrKykge1xyXG4gICAgICBjb25zdCBsb24gPSAoaSAvIFcpICogTWF0aC5QSSAqIDIgLSBNYXRoLlBJO1xyXG4gICAgICBjb25zdCB4ID0gY2wgKiBNYXRoLmNvcyhsb24pLCB5ID0gc2wsIHogPSBjbCAqIE1hdGguc2luKGxvbik7XHJcbiAgICAgIGNvbnN0IGsgPSBqICogVyArIGk7XHJcbiAgICAgIGRpcnNbayAqIDNdID0geDtcclxuICAgICAgZGlyc1trICogMyArIDFdID0geTtcclxuICAgICAgZGlyc1trICogMyArIDJdID0gejtcclxuICAgICAgY29uc3QgYmFzZSA9IGZibSh4ICogMS44LCB5ICogMS44LCB6ICogMS44LCA1KTtcclxuICAgICAgY29uc3QgZmluZSA9IGZibSh4ICogNyArIDQsIHkgKiA3LCB6ICogNywgMyk7XHJcbiAgICAgIGxldCBhID0gMC42MiArIDAuNDIgKiBiYXNlICsgMC4xMiAqIGZpbmU7XHJcbiAgICAgIGlmIChyZXEuYmFuZHMgPiAwKSB7XHJcbiAgICAgICAgY29uc3Qgd2FycCA9IGZibSh4ICogMS4yLCB5ICogNSwgeiAqIDEuMiwgMyk7XHJcbiAgICAgICAgYSAqPSAxICsgcmVxLmJhbmRzICogMC4yNCAqIE1hdGguc2luKHkgKiAyNCArIHdhcnAgKiA1KTtcclxuICAgICAgfVxyXG4gICAgICBhbGJlZG9ba10gPSBhO1xyXG4gICAgICBoZWlnaHRba10gPSBiYXNlICogMC41ICsgZmluZSAqIDAuMTU7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvLyBzdGFtcCBjcmF0ZXJzIChjb3JyZWN0IG9uIHRoZSBzcGhlcmUsIG5vdCBkaXN0b3J0ZWQgYXQgdGhlIHBvbGVzKVxyXG4gIGNvbnN0IHIgPSBtdWxiZXJyeShzZWVkICsgMC4xMjMpO1xyXG4gIGZvciAobGV0IGMgPSAwOyBjIDwgcmVxLmNyYXRlcnM7IGMrKykge1xyXG4gICAgY29uc3QgdSA9IHIoKSAqIDIgLSAxO1xyXG4gICAgY29uc3QgdGggPSByKCkgKiBNYXRoLlBJICogMjtcclxuICAgIGNvbnN0IHMgPSBNYXRoLnNxcnQoMSAtIHUgKiB1KTtcclxuICAgIGNvbnN0IGN4ID0gcyAqIE1hdGguY29zKHRoKSwgY3kgPSB1LCBjeiA9IHMgKiBNYXRoLnNpbih0aCk7XHJcbiAgICBjb25zdCByYWQgPSByZXEuY3JhdGVyU2l6ZSAqICgwLjI1ICsgTWF0aC5wb3cocigpLCAyLjQpICogMS45KTtcclxuICAgIGNvbnN0IGRlcHRoID0gMC42ICsgcigpICogMC41O1xyXG4gICAgY29uc3QgY2xhdCA9IE1hdGguYXNpbihjeSk7XHJcbiAgICBjb25zdCBjbG9uID0gTWF0aC5hdGFuMihjeiwgY3gpO1xyXG4gICAgY29uc3QgcmVhY2ggPSByYWQgKiAxLjY7XHJcbiAgICBjb25zdCBqMCA9IE1hdGgubWF4KDAsIE1hdGguZmxvb3IoKChjbGF0IC0gcmVhY2gpIC8gTWF0aC5QSSArIDAuNSkgKiAoSCAtIDEpKSk7XHJcbiAgICBjb25zdCBqMSA9IE1hdGgubWluKEggLSAxLCBNYXRoLmNlaWwoKChjbGF0ICsgcmVhY2gpIC8gTWF0aC5QSSArIDAuNSkgKiAoSCAtIDEpKSk7XHJcbiAgICBjb25zdCBjb3NsID0gTWF0aC5tYXgoTWF0aC5jb3MoY2xhdCkgLSBNYXRoLnNpbihyZWFjaCksIDAuMDIpO1xyXG4gICAgY29uc3QgZExvbiA9IE1hdGgubWluKE1hdGguUEksIHJlYWNoIC8gY29zbCk7XHJcbiAgICBjb25zdCBpMCA9IE1hdGguZmxvb3IoKChjbG9uIC0gZExvbiArIE1hdGguUEkpIC8gKE1hdGguUEkgKiAyKSkgKiBXKTtcclxuICAgIGNvbnN0IGkxID0gTWF0aC5jZWlsKCgoY2xvbiArIGRMb24gKyBNYXRoLlBJKSAvIChNYXRoLlBJICogMikpICogVyk7XHJcbiAgICBmb3IgKGxldCBqID0gajA7IGogPD0gajE7IGorKykge1xyXG4gICAgICBmb3IgKGxldCBpaSA9IGkwOyBpaSA8PSBpMTsgaWkrKykge1xyXG4gICAgICAgIGNvbnN0IGkgPSAoKGlpICUgVykgKyBXKSAlIFc7XHJcbiAgICAgICAgY29uc3QgayA9IGogKiBXICsgaTtcclxuICAgICAgICBjb25zdCBkb3QgPSBkaXJzW2sgKiAzXSAqIGN4ICsgZGlyc1trICogMyArIDFdICogY3kgKyBkaXJzW2sgKiAzICsgMl0gKiBjejtcclxuICAgICAgICBjb25zdCBkID0gTWF0aC5hY29zKE1hdGgubWluKDEsIE1hdGgubWF4KC0xLCBkb3QpKSkgLyByYWQ7XHJcbiAgICAgICAgaWYgKGQgPiAxLjYpIGNvbnRpbnVlO1xyXG4gICAgICAgIGNvbnN0IGJvd2wgPSBkIDwgMSA/IChkICogZCAtIDEpICogZGVwdGggKiAwLjcgOiAwO1xyXG4gICAgICAgIGNvbnN0IGxpcCA9IE1hdGguZXhwKC1NYXRoLnBvdygoZCAtIDEpIC8gMC4yMiwgMikpICogMC4yMiAqIGRlcHRoO1xyXG4gICAgICAgIGNvbnN0IHJheSA9IGQgPiAxID8gTWF0aC5leHAoLShkIC0gMSkgKiAzKSAqIDAuMDYgOiAwO1xyXG4gICAgICAgIGhlaWdodFtrXSArPSBib3dsICsgbGlwO1xyXG4gICAgICAgIGFsYmVkb1trXSAqPSAxICsgKGQgPCAxID8gLTAuMDggKiAoMSAtIGQpIDogMCkgKyBsaXAgKiAwLjIgKyByYXk7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9XHJcblxyXG4gIGNvbnN0IG91dCA9IG5ldyBVaW50OEFycmF5KFcgKiBIICogNCk7XHJcbiAgZm9yIChsZXQgayA9IDA7IGsgPCBXICogSDsgaysrKSB7XHJcbiAgICBvdXRbayAqIDRdID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMjU1LCBhbGJlZG9ba10gKiAyMDApKTtcclxuICAgIGNvbnN0IGgxNiA9IE1hdGgucm91bmQoTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgaGVpZ2h0W2tdICogMC4zNSArIDAuNSkpICogNjU1MzUpO1xyXG4gICAgb3V0W2sgKiA0ICsgMV0gPSBoMTYgPj4gODsgLy8gaGlnaCBieXRlXHJcbiAgICBvdXRbayAqIDQgKyAyXSA9IGgxNiAmIDI1NTsgLy8gbG93IGJ5dGVcclxuICAgIG91dFtrICogNCArIDNdID0gMjU1O1xyXG4gIH1cclxuICByZXR1cm4gb3V0O1xyXG59XHJcbiJdLCJuYW1lcyI6WyJtdWxiZXJyeSIsInNlZWQiLCJhIiwiTWF0aCIsImZsb29yIiwidCIsImltdWwiLCJtYWtlTm9pc2UiLCJyIiwicGVybSIsIlVpbnQ4QXJyYXkiLCJwIiwiQXJyYXkiLCJmcm9tIiwibGVuZ3RoIiwiXyIsImkiLCJqIiwidmFscyIsIkZsb2F0MzJBcnJheSIsIm1hcCIsImYiLCJ4IiwieSIsInoiLCJ4aSIsInlpIiwiemkiLCJ4ZiIsInlmIiwiemYiLCJYIiwiWSIsIloiLCJ2IiwiZHgiLCJkeSIsImR6IiwibCIsImIiLCJiYWtlU3VyZmFjZSIsInJlcSIsIndpZHRoIiwiVyIsImhlaWdodCIsIkgiLCJub2lzZSIsImZibSIsIm9jdCIsInMiLCJhbGJlZG8iLCJkaXJzIiwibGF0IiwiUEkiLCJjbCIsImNvcyIsInNsIiwic2luIiwibG9uIiwiayIsImJhc2UiLCJmaW5lIiwiYmFuZHMiLCJ3YXJwIiwiYyIsImNyYXRlcnMiLCJ1IiwidGgiLCJzcXJ0IiwiY3giLCJjeSIsImN6IiwicmFkIiwiY3JhdGVyU2l6ZSIsInBvdyIsImRlcHRoIiwiY2xhdCIsImFzaW4iLCJjbG9uIiwiYXRhbjIiLCJyZWFjaCIsImowIiwibWF4IiwiajEiLCJtaW4iLCJjZWlsIiwiY29zbCIsImRMb24iLCJpMCIsImkxIiwiaWkiLCJkb3QiLCJkIiwiYWNvcyIsImJvd2wiLCJsaXAiLCJleHAiLCJyYXkiLCJvdXQiLCJoMTYiLCJyb3VuZCJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(app-pages-browser)/./components/scene/bake/surface.ts\n"));

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			if (cachedModule.error !== undefined) throw cachedModule.error;
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		var threw = true;
/******/ 		try {
/******/ 			var execOptions = { id: moduleId, module: module, factory: __webpack_modules__[moduleId], require: __webpack_require__ };
/******/ 			__webpack_require__.i.forEach(function(handler) { handler(execOptions); });
/******/ 			module = execOptions.module;
/******/ 			execOptions.factory.call(module.exports, module, module.exports, execOptions.require);
/******/ 			threw = false;
/******/ 		} finally {
/******/ 			if(threw) delete __webpack_module_cache__[moduleId];
/******/ 		}
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = __webpack_module_cache__;
/******/ 	
/******/ 	// expose the module execution interceptor
/******/ 	__webpack_require__.i = [];
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	!function() {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = function(exports, definition) {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/get javascript update chunk filename */
/******/ 	!function() {
/******/ 		// This function allow to reference all chunks
/******/ 		__webpack_require__.hu = function(chunkId) {
/******/ 			// return url for filenames based on template
/******/ 			return "static/webpack/" + chunkId + "." + __webpack_require__.h() + ".hot-update.js";
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/get mini-css chunk filename */
/******/ 	!function() {
/******/ 		// This function allow to reference async chunks
/******/ 		__webpack_require__.miniCssF = function(chunkId) {
/******/ 			// return url for filenames based on template
/******/ 			return undefined;
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/get update manifest filename */
/******/ 	!function() {
/******/ 		__webpack_require__.hmrF = function() { return "static/webpack/" + __webpack_require__.h() + ".26e4e37b68f6165b.hot-update.json"; };
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/getFullHash */
/******/ 	!function() {
/******/ 		__webpack_require__.h = function() { return "e4f934826185f9da"; }
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	!function() {
/******/ 		__webpack_require__.o = function(obj, prop) { return Object.prototype.hasOwnProperty.call(obj, prop); }
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	!function() {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = function(exports) {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/trusted types policy */
/******/ 	!function() {
/******/ 		var policy;
/******/ 		__webpack_require__.tt = function() {
/******/ 			// Create Trusted Type policy if Trusted Types are available and the policy doesn't exist yet.
/******/ 			if (policy === undefined) {
/******/ 				policy = {
/******/ 					createScript: function(script) { return script; },
/******/ 					createScriptURL: function(url) { return url; }
/******/ 				};
/******/ 				if (typeof trustedTypes !== "undefined" && trustedTypes.createPolicy) {
/******/ 					policy = trustedTypes.createPolicy("nextjs#bundler", policy);
/******/ 				}
/******/ 			}
/******/ 			return policy;
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/trusted types script */
/******/ 	!function() {
/******/ 		__webpack_require__.ts = function(script) { return __webpack_require__.tt().createScript(script); };
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/trusted types script url */
/******/ 	!function() {
/******/ 		__webpack_require__.tu = function(url) { return __webpack_require__.tt().createScriptURL(url); };
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/hot module replacement */
/******/ 	!function() {
/******/ 		var currentModuleData = {};
/******/ 		var installedModules = __webpack_require__.c;
/******/ 		
/******/ 		// module and require creation
/******/ 		var currentChildModule;
/******/ 		var currentParents = [];
/******/ 		
/******/ 		// status
/******/ 		var registeredStatusHandlers = [];
/******/ 		var currentStatus = "idle";
/******/ 		
/******/ 		// while downloading
/******/ 		var blockingPromises = 0;
/******/ 		var blockingPromisesWaiting = [];
/******/ 		
/******/ 		// The update info
/******/ 		var currentUpdateApplyHandlers;
/******/ 		var queuedInvalidatedModules;
/******/ 		
/******/ 		__webpack_require__.hmrD = currentModuleData;
/******/ 		
/******/ 		__webpack_require__.i.push(function (options) {
/******/ 			var module = options.module;
/******/ 			var require = createRequire(options.require, options.id);
/******/ 			module.hot = createModuleHotObject(options.id, module);
/******/ 			module.parents = currentParents;
/******/ 			module.children = [];
/******/ 			currentParents = [];
/******/ 			options.require = require;
/******/ 		});
/******/ 		
/******/ 		__webpack_require__.hmrC = {};
/******/ 		__webpack_require__.hmrI = {};
/******/ 		
/******/ 		function createRequire(require, moduleId) {
/******/ 			var me = installedModules[moduleId];
/******/ 			if (!me) return require;
/******/ 			var fn = function (request) {
/******/ 				if (me.hot.active) {
/******/ 					if (installedModules[request]) {
/******/ 						var parents = installedModules[request].parents;
/******/ 						if (parents.indexOf(moduleId) === -1) {
/******/ 							parents.push(moduleId);
/******/ 						}
/******/ 					} else {
/******/ 						currentParents = [moduleId];
/******/ 						currentChildModule = request;
/******/ 					}
/******/ 					if (me.children.indexOf(request) === -1) {
/******/ 						me.children.push(request);
/******/ 					}
/******/ 				} else {
/******/ 					console.warn(
/******/ 						"[HMR] unexpected require(" +
/******/ 							request +
/******/ 							") from disposed module " +
/******/ 							moduleId
/******/ 					);
/******/ 					currentParents = [];
/******/ 				}
/******/ 				return require(request);
/******/ 			};
/******/ 			var createPropertyDescriptor = function (name) {
/******/ 				return {
/******/ 					configurable: true,
/******/ 					enumerable: true,
/******/ 					get: function () {
/******/ 						return require[name];
/******/ 					},
/******/ 					set: function (value) {
/******/ 						require[name] = value;
/******/ 					}
/******/ 				};
/******/ 			};
/******/ 			for (var name in require) {
/******/ 				if (Object.prototype.hasOwnProperty.call(require, name) && name !== "e") {
/******/ 					Object.defineProperty(fn, name, createPropertyDescriptor(name));
/******/ 				}
/******/ 			}
/******/ 			fn.e = function (chunkId, fetchPriority) {
/******/ 				return trackBlockingPromise(require.e(chunkId, fetchPriority));
/******/ 			};
/******/ 			return fn;
/******/ 		}
/******/ 		
/******/ 		function createModuleHotObject(moduleId, me) {
/******/ 			var _main = currentChildModule !== moduleId;
/******/ 			var hot = {
/******/ 				// private stuff
/******/ 				_acceptedDependencies: {},
/******/ 				_acceptedErrorHandlers: {},
/******/ 				_declinedDependencies: {},
/******/ 				_selfAccepted: false,
/******/ 				_selfDeclined: false,
/******/ 				_selfInvalidated: false,
/******/ 				_disposeHandlers: [],
/******/ 				_main: _main,
/******/ 				_requireSelf: function () {
/******/ 					currentParents = me.parents.slice();
/******/ 					currentChildModule = _main ? undefined : moduleId;
/******/ 					__webpack_require__(moduleId);
/******/ 				},
/******/ 		
/******/ 				// Module API
/******/ 				active: true,
/******/ 				accept: function (dep, callback, errorHandler) {
/******/ 					if (dep === undefined) hot._selfAccepted = true;
/******/ 					else if (typeof dep === "function") hot._selfAccepted = dep;
/******/ 					else if (typeof dep === "object" && dep !== null) {
/******/ 						for (var i = 0; i < dep.length; i++) {
/******/ 							hot._acceptedDependencies[dep[i]] = callback || function () {};
/******/ 							hot._acceptedErrorHandlers[dep[i]] = errorHandler;
/******/ 						}
/******/ 					} else {
/******/ 						hot._acceptedDependencies[dep] = callback || function () {};
/******/ 						hot._acceptedErrorHandlers[dep] = errorHandler;
/******/ 					}
/******/ 				},
/******/ 				decline: function (dep) {
/******/ 					if (dep === undefined) hot._selfDeclined = true;
/******/ 					else if (typeof dep === "object" && dep !== null)
/******/ 						for (var i = 0; i < dep.length; i++)
/******/ 							hot._declinedDependencies[dep[i]] = true;
/******/ 					else hot._declinedDependencies[dep] = true;
/******/ 				},
/******/ 				dispose: function (callback) {
/******/ 					hot._disposeHandlers.push(callback);
/******/ 				},
/******/ 				addDisposeHandler: function (callback) {
/******/ 					hot._disposeHandlers.push(callback);
/******/ 				},
/******/ 				removeDisposeHandler: function (callback) {
/******/ 					var idx = hot._disposeHandlers.indexOf(callback);
/******/ 					if (idx >= 0) hot._disposeHandlers.splice(idx, 1);
/******/ 				},
/******/ 				invalidate: function () {
/******/ 					this._selfInvalidated = true;
/******/ 					switch (currentStatus) {
/******/ 						case "idle":
/******/ 							currentUpdateApplyHandlers = [];
/******/ 							Object.keys(__webpack_require__.hmrI).forEach(function (key) {
/******/ 								__webpack_require__.hmrI[key](
/******/ 									moduleId,
/******/ 									currentUpdateApplyHandlers
/******/ 								);
/******/ 							});
/******/ 							setStatus("ready");
/******/ 							break;
/******/ 						case "ready":
/******/ 							Object.keys(__webpack_require__.hmrI).forEach(function (key) {
/******/ 								__webpack_require__.hmrI[key](
/******/ 									moduleId,
/******/ 									currentUpdateApplyHandlers
/******/ 								);
/******/ 							});
/******/ 							break;
/******/ 						case "prepare":
/******/ 						case "check":
/******/ 						case "dispose":
/******/ 						case "apply":
/******/ 							(queuedInvalidatedModules = queuedInvalidatedModules || []).push(
/******/ 								moduleId
/******/ 							);
/******/ 							break;
/******/ 						default:
/******/ 							// ignore requests in error states
/******/ 							break;
/******/ 					}
/******/ 				},
/******/ 		
/******/ 				// Management API
/******/ 				check: hotCheck,
/******/ 				apply: hotApply,
/******/ 				status: function (l) {
/******/ 					if (!l) return currentStatus;
/******/ 					registeredStatusHandlers.push(l);
/******/ 				},
/******/ 				addStatusHandler: function (l) {
/******/ 					registeredStatusHandlers.push(l);
/******/ 				},
/******/ 				removeStatusHandler: function (l) {
/******/ 					var idx = registeredStatusHandlers.indexOf(l);
/******/ 					if (idx >= 0) registeredStatusHandlers.splice(idx, 1);
/******/ 				},
/******/ 		
/******/ 				//inherit from previous dispose call
/******/ 				data: currentModuleData[moduleId]
/******/ 			};
/******/ 			currentChildModule = undefined;
/******/ 			return hot;
/******/ 		}
/******/ 		
/******/ 		function setStatus(newStatus) {
/******/ 			currentStatus = newStatus;
/******/ 			var results = [];
/******/ 		
/******/ 			for (var i = 0; i < registeredStatusHandlers.length; i++)
/******/ 				results[i] = registeredStatusHandlers[i].call(null, newStatus);
/******/ 		
/******/ 			return Promise.all(results);
/******/ 		}
/******/ 		
/******/ 		function unblock() {
/******/ 			if (--blockingPromises === 0) {
/******/ 				setStatus("ready").then(function () {
/******/ 					if (blockingPromises === 0) {
/******/ 						var list = blockingPromisesWaiting;
/******/ 						blockingPromisesWaiting = [];
/******/ 						for (var i = 0; i < list.length; i++) {
/******/ 							list[i]();
/******/ 						}
/******/ 					}
/******/ 				});
/******/ 			}
/******/ 		}
/******/ 		
/******/ 		function trackBlockingPromise(promise) {
/******/ 			switch (currentStatus) {
/******/ 				case "ready":
/******/ 					setStatus("prepare");
/******/ 				/* fallthrough */
/******/ 				case "prepare":
/******/ 					blockingPromises++;
/******/ 					promise.then(unblock, unblock);
/******/ 					return promise;
/******/ 				default:
/******/ 					return promise;
/******/ 			}
/******/ 		}
/******/ 		
/******/ 		function waitForBlockingPromises(fn) {
/******/ 			if (blockingPromises === 0) return fn();
/******/ 			return new Promise(function (resolve) {
/******/ 				blockingPromisesWaiting.push(function () {
/******/ 					resolve(fn());
/******/ 				});
/******/ 			});
/******/ 		}
/******/ 		
/******/ 		function hotCheck(applyOnUpdate) {
/******/ 			if (currentStatus !== "idle") {
/******/ 				throw new Error("check() is only allowed in idle status");
/******/ 			}
/******/ 			return setStatus("check")
/******/ 				.then(__webpack_require__.hmrM)
/******/ 				.then(function (update) {
/******/ 					if (!update) {
/******/ 						return setStatus(applyInvalidatedModules() ? "ready" : "idle").then(
/******/ 							function () {
/******/ 								return null;
/******/ 							}
/******/ 						);
/******/ 					}
/******/ 		
/******/ 					return setStatus("prepare").then(function () {
/******/ 						var updatedModules = [];
/******/ 						currentUpdateApplyHandlers = [];
/******/ 		
/******/ 						return Promise.all(
/******/ 							Object.keys(__webpack_require__.hmrC).reduce(function (
/******/ 								promises,
/******/ 								key
/******/ 							) {
/******/ 								__webpack_require__.hmrC[key](
/******/ 									update.c,
/******/ 									update.r,
/******/ 									update.m,
/******/ 									promises,
/******/ 									currentUpdateApplyHandlers,
/******/ 									updatedModules
/******/ 								);
/******/ 								return promises;
/******/ 							}, [])
/******/ 						).then(function () {
/******/ 							return waitForBlockingPromises(function () {
/******/ 								if (applyOnUpdate) {
/******/ 									return internalApply(applyOnUpdate);
/******/ 								} else {
/******/ 									return setStatus("ready").then(function () {
/******/ 										return updatedModules;
/******/ 									});
/******/ 								}
/******/ 							});
/******/ 						});
/******/ 					});
/******/ 				});
/******/ 		}
/******/ 		
/******/ 		function hotApply(options) {
/******/ 			if (currentStatus !== "ready") {
/******/ 				return Promise.resolve().then(function () {
/******/ 					throw new Error(
/******/ 						"apply() is only allowed in ready status (state: " +
/******/ 							currentStatus +
/******/ 							")"
/******/ 					);
/******/ 				});
/******/ 			}
/******/ 			return internalApply(options);
/******/ 		}
/******/ 		
/******/ 		function internalApply(options) {
/******/ 			options = options || {};
/******/ 		
/******/ 			applyInvalidatedModules();
/******/ 		
/******/ 			var results = currentUpdateApplyHandlers.map(function (handler) {
/******/ 				return handler(options);
/******/ 			});
/******/ 			currentUpdateApplyHandlers = undefined;
/******/ 		
/******/ 			var errors = results
/******/ 				.map(function (r) {
/******/ 					return r.error;
/******/ 				})
/******/ 				.filter(Boolean);
/******/ 		
/******/ 			if (errors.length > 0) {
/******/ 				return setStatus("abort").then(function () {
/******/ 					throw errors[0];
/******/ 				});
/******/ 			}
/******/ 		
/******/ 			// Now in "dispose" phase
/******/ 			var disposePromise = setStatus("dispose");
/******/ 		
/******/ 			results.forEach(function (result) {
/******/ 				if (result.dispose) result.dispose();
/******/ 			});
/******/ 		
/******/ 			// Now in "apply" phase
/******/ 			var applyPromise = setStatus("apply");
/******/ 		
/******/ 			var error;
/******/ 			var reportError = function (err) {
/******/ 				if (!error) error = err;
/******/ 			};
/******/ 		
/******/ 			var outdatedModules = [];
/******/ 			results.forEach(function (result) {
/******/ 				if (result.apply) {
/******/ 					var modules = result.apply(reportError);
/******/ 					if (modules) {
/******/ 						for (var i = 0; i < modules.length; i++) {
/******/ 							outdatedModules.push(modules[i]);
/******/ 						}
/******/ 					}
/******/ 				}
/******/ 			});
/******/ 		
/******/ 			return Promise.all([disposePromise, applyPromise]).then(function () {
/******/ 				// handle errors in accept handlers and self accepted module load
/******/ 				if (error) {
/******/ 					return setStatus("fail").then(function () {
/******/ 						throw error;
/******/ 					});
/******/ 				}
/******/ 		
/******/ 				if (queuedInvalidatedModules) {
/******/ 					return internalApply(options).then(function (list) {
/******/ 						outdatedModules.forEach(function (moduleId) {
/******/ 							if (list.indexOf(moduleId) < 0) list.push(moduleId);
/******/ 						});
/******/ 						return list;
/******/ 					});
/******/ 				}
/******/ 		
/******/ 				return setStatus("idle").then(function () {
/******/ 					return outdatedModules;
/******/ 				});
/******/ 			});
/******/ 		}
/******/ 		
/******/ 		function applyInvalidatedModules() {
/******/ 			if (queuedInvalidatedModules) {
/******/ 				if (!currentUpdateApplyHandlers) currentUpdateApplyHandlers = [];
/******/ 				Object.keys(__webpack_require__.hmrI).forEach(function (key) {
/******/ 					queuedInvalidatedModules.forEach(function (moduleId) {
/******/ 						__webpack_require__.hmrI[key](
/******/ 							moduleId,
/******/ 							currentUpdateApplyHandlers
/******/ 						);
/******/ 					});
/******/ 				});
/******/ 				queuedInvalidatedModules = undefined;
/******/ 				return true;
/******/ 			}
/******/ 		}
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	!function() {
/******/ 		__webpack_require__.p = "/_next/";
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/react refresh */
/******/ 	!function() {
/******/ 		if (__webpack_require__.i) {
/******/ 		__webpack_require__.i.push(function(options) {
/******/ 			var originalFactory = options.factory;
/******/ 			options.factory = function(moduleObject, moduleExports, webpackRequire) {
/******/ 				var hasRefresh = typeof self !== "undefined" && !!self.$RefreshInterceptModuleExecution$;
/******/ 				var cleanup = hasRefresh ? self.$RefreshInterceptModuleExecution$(moduleObject.id) : function() {};
/******/ 				try {
/******/ 					originalFactory.call(this, moduleObject, moduleExports, webpackRequire);
/******/ 				} finally {
/******/ 					cleanup();
/******/ 				}
/******/ 			}
/******/ 		})
/******/ 		}
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/compat */
/******/ 	
/******/ 	
/******/ 	// noop fns to prevent runtime errors during initialization
/******/ 	if (typeof self !== "undefined") {
/******/ 		self.$RefreshReg$ = function () {};
/******/ 		self.$RefreshSig$ = function () {
/******/ 			return function (type) {
/******/ 				return type;
/******/ 			};
/******/ 		};
/******/ 	}
/******/ 	
/******/ 	/* webpack/runtime/css loading */
/******/ 	!function() {
/******/ 		var createStylesheet = function(chunkId, fullhref, resolve, reject) {
/******/ 			var linkTag = document.createElement("link");
/******/ 		
/******/ 			linkTag.rel = "stylesheet";
/******/ 			linkTag.type = "text/css";
/******/ 			var onLinkComplete = function(event) {
/******/ 				// avoid mem leaks.
/******/ 				linkTag.onerror = linkTag.onload = null;
/******/ 				if (event.type === 'load') {
/******/ 					resolve();
/******/ 				} else {
/******/ 					var errorType = event && (event.type === 'load' ? 'missing' : event.type);
/******/ 					var realHref = event && event.target && event.target.href || fullhref;
/******/ 					var err = new Error("Loading CSS chunk " + chunkId + " failed.\n(" + realHref + ")");
/******/ 					err.code = "CSS_CHUNK_LOAD_FAILED";
/******/ 					err.type = errorType;
/******/ 					err.request = realHref;
/******/ 					linkTag.parentNode.removeChild(linkTag)
/******/ 					reject(err);
/******/ 				}
/******/ 			}
/******/ 			linkTag.onerror = linkTag.onload = onLinkComplete;
/******/ 			linkTag.href = fullhref;
/******/ 		
/******/ 			document.head.appendChild(linkTag);
/******/ 			return linkTag;
/******/ 		};
/******/ 		var findStylesheet = function(href, fullhref) {
/******/ 			var existingLinkTags = document.getElementsByTagName("link");
/******/ 			for(var i = 0; i < existingLinkTags.length; i++) {
/******/ 				var tag = existingLinkTags[i];
/******/ 				var dataHref = tag.getAttribute("data-href") || tag.getAttribute("href");
/******/ 				if(tag.rel === "stylesheet" && (dataHref === href || dataHref === fullhref)) return tag;
/******/ 			}
/******/ 			var existingStyleTags = document.getElementsByTagName("style");
/******/ 			for(var i = 0; i < existingStyleTags.length; i++) {
/******/ 				var tag = existingStyleTags[i];
/******/ 				var dataHref = tag.getAttribute("data-href");
/******/ 				if(dataHref === href || dataHref === fullhref) return tag;
/******/ 			}
/******/ 		};
/******/ 		var loadStylesheet = function(chunkId) {
/******/ 			return new Promise(function(resolve, reject) {
/******/ 				var href = __webpack_require__.miniCssF(chunkId);
/******/ 				var fullhref = __webpack_require__.p + href;
/******/ 				if(findStylesheet(href, fullhref)) return resolve();
/******/ 				createStylesheet(chunkId, fullhref, resolve, reject);
/******/ 			});
/******/ 		}
/******/ 		// no chunk loading
/******/ 		
/******/ 		var oldTags = [];
/******/ 		var newTags = [];
/******/ 		var applyHandler = function(options) {
/******/ 			return { dispose: function() {
/******/ 				for(var i = 0; i < oldTags.length; i++) {
/******/ 					var oldTag = oldTags[i];
/******/ 					if(oldTag.parentNode) oldTag.parentNode.removeChild(oldTag);
/******/ 				}
/******/ 				oldTags.length = 0;
/******/ 			}, apply: function() {
/******/ 				for(var i = 0; i < newTags.length; i++) newTags[i].rel = "stylesheet";
/******/ 				newTags.length = 0;
/******/ 			} };
/******/ 		}
/******/ 		__webpack_require__.hmrC.miniCss = function(chunkIds, removedChunks, removedModules, promises, applyHandlers, updatedModulesList) {
/******/ 			applyHandlers.push(applyHandler);
/******/ 			chunkIds.forEach(function(chunkId) {
/******/ 				var href = __webpack_require__.miniCssF(chunkId);
/******/ 				var fullhref = __webpack_require__.p + href;
/******/ 				var oldTag = findStylesheet(href, fullhref);
/******/ 				if(!oldTag) return;
/******/ 				promises.push(new Promise(function(resolve, reject) {
/******/ 					var tag = createStylesheet(chunkId, fullhref, function() {
/******/ 						tag.as = "style";
/******/ 						tag.rel = "preload";
/******/ 						resolve();
/******/ 					}, reject);
/******/ 					oldTags.push(oldTag);
/******/ 					newTags.push(tag);
/******/ 				}));
/******/ 			});
/******/ 		}
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/importScripts chunk loading */
/******/ 	!function() {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded chunks
/******/ 		// "1" means "already loaded"
/******/ 		var installedChunks = __webpack_require__.hmrS_importScripts = __webpack_require__.hmrS_importScripts || {
/******/ 			"_app-pages-browser_components_scene_bake_bake_worker_ts": 1
/******/ 		};
/******/ 		
/******/ 		// no chunk install function needed
/******/ 		// no chunk loading
/******/ 		
/******/ 		function loadUpdateChunk(chunkId, updatedModulesList) {
/******/ 			var success = false;
/******/ 			self["webpackHotUpdate_N_E"] = function(_, moreModules, runtime) {
/******/ 				for(var moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						currentUpdate[moduleId] = moreModules[moduleId];
/******/ 						if(updatedModulesList) updatedModulesList.push(moduleId);
/******/ 					}
/******/ 				}
/******/ 				if(runtime) currentUpdateRuntime.push(runtime);
/******/ 				success = true;
/******/ 			};
/******/ 			// start update chunk loading
/******/ 			importScripts(__webpack_require__.tu(__webpack_require__.p + __webpack_require__.hu(chunkId)));
/******/ 			if(!success) throw new Error("Loading update chunk failed for unknown reason");
/******/ 		}
/******/ 		
/******/ 		var currentUpdateChunks;
/******/ 		var currentUpdate;
/******/ 		var currentUpdateRemovedChunks;
/******/ 		var currentUpdateRuntime;
/******/ 		function applyHandler(options) {
/******/ 			if (__webpack_require__.f) delete __webpack_require__.f.importScriptsHmr;
/******/ 			currentUpdateChunks = undefined;
/******/ 			function getAffectedModuleEffects(updateModuleId) {
/******/ 				var outdatedModules = [updateModuleId];
/******/ 				var outdatedDependencies = {};
/******/ 		
/******/ 				var queue = outdatedModules.map(function (id) {
/******/ 					return {
/******/ 						chain: [id],
/******/ 						id: id
/******/ 					};
/******/ 				});
/******/ 				while (queue.length > 0) {
/******/ 					var queueItem = queue.pop();
/******/ 					var moduleId = queueItem.id;
/******/ 					var chain = queueItem.chain;
/******/ 					var module = __webpack_require__.c[moduleId];
/******/ 					if (
/******/ 						!module ||
/******/ 						(module.hot._selfAccepted && !module.hot._selfInvalidated)
/******/ 					)
/******/ 						continue;
/******/ 					if (module.hot._selfDeclined) {
/******/ 						return {
/******/ 							type: "self-declined",
/******/ 							chain: chain,
/******/ 							moduleId: moduleId
/******/ 						};
/******/ 					}
/******/ 					if (module.hot._main) {
/******/ 						return {
/******/ 							type: "unaccepted",
/******/ 							chain: chain,
/******/ 							moduleId: moduleId
/******/ 						};
/******/ 					}
/******/ 					for (var i = 0; i < module.parents.length; i++) {
/******/ 						var parentId = module.parents[i];
/******/ 						var parent = __webpack_require__.c[parentId];
/******/ 						if (!parent) continue;
/******/ 						if (parent.hot._declinedDependencies[moduleId]) {
/******/ 							return {
/******/ 								type: "declined",
/******/ 								chain: chain.concat([parentId]),
/******/ 								moduleId: moduleId,
/******/ 								parentId: parentId
/******/ 							};
/******/ 						}
/******/ 						if (outdatedModules.indexOf(parentId) !== -1) continue;
/******/ 						if (parent.hot._acceptedDependencies[moduleId]) {
/******/ 							if (!outdatedDependencies[parentId])
/******/ 								outdatedDependencies[parentId] = [];
/******/ 							addAllToSet(outdatedDependencies[parentId], [moduleId]);
/******/ 							continue;
/******/ 						}
/******/ 						delete outdatedDependencies[parentId];
/******/ 						outdatedModules.push(parentId);
/******/ 						queue.push({
/******/ 							chain: chain.concat([parentId]),
/******/ 							id: parentId
/******/ 						});
/******/ 					}
/******/ 				}
/******/ 		
/******/ 				return {
/******/ 					type: "accepted",
/******/ 					moduleId: updateModuleId,
/******/ 					outdatedModules: outdatedModules,
/******/ 					outdatedDependencies: outdatedDependencies
/******/ 				};
/******/ 			}
/******/ 		
/******/ 			function addAllToSet(a, b) {
/******/ 				for (var i = 0; i < b.length; i++) {
/******/ 					var item = b[i];
/******/ 					if (a.indexOf(item) === -1) a.push(item);
/******/ 				}
/******/ 			}
/******/ 		
/******/ 			// at begin all updates modules are outdated
/******/ 			// the "outdated" status can propagate to parents if they don't accept the children
/******/ 			var outdatedDependencies = {};
/******/ 			var outdatedModules = [];
/******/ 			var appliedUpdate = {};
/******/ 		
/******/ 			var warnUnexpectedRequire = function warnUnexpectedRequire(module) {
/******/ 				console.warn(
/******/ 					"[HMR] unexpected require(" + module.id + ") to disposed module"
/******/ 				);
/******/ 			};
/******/ 		
/******/ 			for (var moduleId in currentUpdate) {
/******/ 				if (__webpack_require__.o(currentUpdate, moduleId)) {
/******/ 					var newModuleFactory = currentUpdate[moduleId];
/******/ 					/** @type {TODO} */
/******/ 					var result;
/******/ 					if (newModuleFactory) {
/******/ 						result = getAffectedModuleEffects(moduleId);
/******/ 					} else {
/******/ 						result = {
/******/ 							type: "disposed",
/******/ 							moduleId: moduleId
/******/ 						};
/******/ 					}
/******/ 					/** @type {Error|false} */
/******/ 					var abortError = false;
/******/ 					var doApply = false;
/******/ 					var doDispose = false;
/******/ 					var chainInfo = "";
/******/ 					if (result.chain) {
/******/ 						chainInfo = "\nUpdate propagation: " + result.chain.join(" -> ");
/******/ 					}
/******/ 					switch (result.type) {
/******/ 						case "self-declined":
/******/ 							if (options.onDeclined) options.onDeclined(result);
/******/ 							if (!options.ignoreDeclined)
/******/ 								abortError = new Error(
/******/ 									"Aborted because of self decline: " +
/******/ 										result.moduleId +
/******/ 										chainInfo
/******/ 								);
/******/ 							break;
/******/ 						case "declined":
/******/ 							if (options.onDeclined) options.onDeclined(result);
/******/ 							if (!options.ignoreDeclined)
/******/ 								abortError = new Error(
/******/ 									"Aborted because of declined dependency: " +
/******/ 										result.moduleId +
/******/ 										" in " +
/******/ 										result.parentId +
/******/ 										chainInfo
/******/ 								);
/******/ 							break;
/******/ 						case "unaccepted":
/******/ 							if (options.onUnaccepted) options.onUnaccepted(result);
/******/ 							if (!options.ignoreUnaccepted)
/******/ 								abortError = new Error(
/******/ 									"Aborted because " + moduleId + " is not accepted" + chainInfo
/******/ 								);
/******/ 							break;
/******/ 						case "accepted":
/******/ 							if (options.onAccepted) options.onAccepted(result);
/******/ 							doApply = true;
/******/ 							break;
/******/ 						case "disposed":
/******/ 							if (options.onDisposed) options.onDisposed(result);
/******/ 							doDispose = true;
/******/ 							break;
/******/ 						default:
/******/ 							throw new Error("Unexception type " + result.type);
/******/ 					}
/******/ 					if (abortError) {
/******/ 						return {
/******/ 							error: abortError
/******/ 						};
/******/ 					}
/******/ 					if (doApply) {
/******/ 						appliedUpdate[moduleId] = newModuleFactory;
/******/ 						addAllToSet(outdatedModules, result.outdatedModules);
/******/ 						for (moduleId in result.outdatedDependencies) {
/******/ 							if (__webpack_require__.o(result.outdatedDependencies, moduleId)) {
/******/ 								if (!outdatedDependencies[moduleId])
/******/ 									outdatedDependencies[moduleId] = [];
/******/ 								addAllToSet(
/******/ 									outdatedDependencies[moduleId],
/******/ 									result.outdatedDependencies[moduleId]
/******/ 								);
/******/ 							}
/******/ 						}
/******/ 					}
/******/ 					if (doDispose) {
/******/ 						addAllToSet(outdatedModules, [result.moduleId]);
/******/ 						appliedUpdate[moduleId] = warnUnexpectedRequire;
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 			currentUpdate = undefined;
/******/ 		
/******/ 			// Store self accepted outdated modules to require them later by the module system
/******/ 			var outdatedSelfAcceptedModules = [];
/******/ 			for (var j = 0; j < outdatedModules.length; j++) {
/******/ 				var outdatedModuleId = outdatedModules[j];
/******/ 				var module = __webpack_require__.c[outdatedModuleId];
/******/ 				if (
/******/ 					module &&
/******/ 					(module.hot._selfAccepted || module.hot._main) &&
/******/ 					// removed self-accepted modules should not be required
/******/ 					appliedUpdate[outdatedModuleId] !== warnUnexpectedRequire &&
/******/ 					// when called invalidate self-accepting is not possible
/******/ 					!module.hot._selfInvalidated
/******/ 				) {
/******/ 					outdatedSelfAcceptedModules.push({
/******/ 						module: outdatedModuleId,
/******/ 						require: module.hot._requireSelf,
/******/ 						errorHandler: module.hot._selfAccepted
/******/ 					});
/******/ 				}
/******/ 			}
/******/ 		
/******/ 			var moduleOutdatedDependencies;
/******/ 		
/******/ 			return {
/******/ 				dispose: function () {
/******/ 					currentUpdateRemovedChunks.forEach(function (chunkId) {
/******/ 						delete installedChunks[chunkId];
/******/ 					});
/******/ 					currentUpdateRemovedChunks = undefined;
/******/ 		
/******/ 					var idx;
/******/ 					var queue = outdatedModules.slice();
/******/ 					while (queue.length > 0) {
/******/ 						var moduleId = queue.pop();
/******/ 						var module = __webpack_require__.c[moduleId];
/******/ 						if (!module) continue;
/******/ 		
/******/ 						var data = {};
/******/ 		
/******/ 						// Call dispose handlers
/******/ 						var disposeHandlers = module.hot._disposeHandlers;
/******/ 						for (j = 0; j < disposeHandlers.length; j++) {
/******/ 							disposeHandlers[j].call(null, data);
/******/ 						}
/******/ 						__webpack_require__.hmrD[moduleId] = data;
/******/ 		
/******/ 						// disable module (this disables requires from this module)
/******/ 						module.hot.active = false;
/******/ 		
/******/ 						// remove module from cache
/******/ 						delete __webpack_require__.c[moduleId];
/******/ 		
/******/ 						// when disposing there is no need to call dispose handler
/******/ 						delete outdatedDependencies[moduleId];
/******/ 		
/******/ 						// remove "parents" references from all children
/******/ 						for (j = 0; j < module.children.length; j++) {
/******/ 							var child = __webpack_require__.c[module.children[j]];
/******/ 							if (!child) continue;
/******/ 							idx = child.parents.indexOf(moduleId);
/******/ 							if (idx >= 0) {
/******/ 								child.parents.splice(idx, 1);
/******/ 							}
/******/ 						}
/******/ 					}
/******/ 		
/******/ 					// remove outdated dependency from module children
/******/ 					var dependency;
/******/ 					for (var outdatedModuleId in outdatedDependencies) {
/******/ 						if (__webpack_require__.o(outdatedDependencies, outdatedModuleId)) {
/******/ 							module = __webpack_require__.c[outdatedModuleId];
/******/ 							if (module) {
/******/ 								moduleOutdatedDependencies =
/******/ 									outdatedDependencies[outdatedModuleId];
/******/ 								for (j = 0; j < moduleOutdatedDependencies.length; j++) {
/******/ 									dependency = moduleOutdatedDependencies[j];
/******/ 									idx = module.children.indexOf(dependency);
/******/ 									if (idx >= 0) module.children.splice(idx, 1);
/******/ 								}
/******/ 							}
/******/ 						}
/******/ 					}
/******/ 				},
/******/ 				apply: function (reportError) {
/******/ 					// insert new code
/******/ 					for (var updateModuleId in appliedUpdate) {
/******/ 						if (__webpack_require__.o(appliedUpdate, updateModuleId)) {
/******/ 							__webpack_require__.m[updateModuleId] = appliedUpdate[updateModuleId];
/******/ 						}
/******/ 					}
/******/ 		
/******/ 					// run new runtime modules
/******/ 					for (var i = 0; i < currentUpdateRuntime.length; i++) {
/******/ 						currentUpdateRuntime[i](__webpack_require__);
/******/ 					}
/******/ 		
/******/ 					// call accept handlers
/******/ 					for (var outdatedModuleId in outdatedDependencies) {
/******/ 						if (__webpack_require__.o(outdatedDependencies, outdatedModuleId)) {
/******/ 							var module = __webpack_require__.c[outdatedModuleId];
/******/ 							if (module) {
/******/ 								moduleOutdatedDependencies =
/******/ 									outdatedDependencies[outdatedModuleId];
/******/ 								var callbacks = [];
/******/ 								var errorHandlers = [];
/******/ 								var dependenciesForCallbacks = [];
/******/ 								for (var j = 0; j < moduleOutdatedDependencies.length; j++) {
/******/ 									var dependency = moduleOutdatedDependencies[j];
/******/ 									var acceptCallback =
/******/ 										module.hot._acceptedDependencies[dependency];
/******/ 									var errorHandler =
/******/ 										module.hot._acceptedErrorHandlers[dependency];
/******/ 									if (acceptCallback) {
/******/ 										if (callbacks.indexOf(acceptCallback) !== -1) continue;
/******/ 										callbacks.push(acceptCallback);
/******/ 										errorHandlers.push(errorHandler);
/******/ 										dependenciesForCallbacks.push(dependency);
/******/ 									}
/******/ 								}
/******/ 								for (var k = 0; k < callbacks.length; k++) {
/******/ 									try {
/******/ 										callbacks[k].call(null, moduleOutdatedDependencies);
/******/ 									} catch (err) {
/******/ 										if (typeof errorHandlers[k] === "function") {
/******/ 											try {
/******/ 												errorHandlers[k](err, {
/******/ 													moduleId: outdatedModuleId,
/******/ 													dependencyId: dependenciesForCallbacks[k]
/******/ 												});
/******/ 											} catch (err2) {
/******/ 												if (options.onErrored) {
/******/ 													options.onErrored({
/******/ 														type: "accept-error-handler-errored",
/******/ 														moduleId: outdatedModuleId,
/******/ 														dependencyId: dependenciesForCallbacks[k],
/******/ 														error: err2,
/******/ 														originalError: err
/******/ 													});
/******/ 												}
/******/ 												if (!options.ignoreErrored) {
/******/ 													reportError(err2);
/******/ 													reportError(err);
/******/ 												}
/******/ 											}
/******/ 										} else {
/******/ 											if (options.onErrored) {
/******/ 												options.onErrored({
/******/ 													type: "accept-errored",
/******/ 													moduleId: outdatedModuleId,
/******/ 													dependencyId: dependenciesForCallbacks[k],
/******/ 													error: err
/******/ 												});
/******/ 											}
/******/ 											if (!options.ignoreErrored) {
/******/ 												reportError(err);
/******/ 											}
/******/ 										}
/******/ 									}
/******/ 								}
/******/ 							}
/******/ 						}
/******/ 					}
/******/ 		
/******/ 					// Load self accepted modules
/******/ 					for (var o = 0; o < outdatedSelfAcceptedModules.length; o++) {
/******/ 						var item = outdatedSelfAcceptedModules[o];
/******/ 						var moduleId = item.module;
/******/ 						try {
/******/ 							item.require(moduleId);
/******/ 						} catch (err) {
/******/ 							if (typeof item.errorHandler === "function") {
/******/ 								try {
/******/ 									item.errorHandler(err, {
/******/ 										moduleId: moduleId,
/******/ 										module: __webpack_require__.c[moduleId]
/******/ 									});
/******/ 								} catch (err2) {
/******/ 									if (options.onErrored) {
/******/ 										options.onErrored({
/******/ 											type: "self-accept-error-handler-errored",
/******/ 											moduleId: moduleId,
/******/ 											error: err2,
/******/ 											originalError: err
/******/ 										});
/******/ 									}
/******/ 									if (!options.ignoreErrored) {
/******/ 										reportError(err2);
/******/ 										reportError(err);
/******/ 									}
/******/ 								}
/******/ 							} else {
/******/ 								if (options.onErrored) {
/******/ 									options.onErrored({
/******/ 										type: "self-accept-errored",
/******/ 										moduleId: moduleId,
/******/ 										error: err
/******/ 									});
/******/ 								}
/******/ 								if (!options.ignoreErrored) {
/******/ 									reportError(err);
/******/ 								}
/******/ 							}
/******/ 						}
/******/ 					}
/******/ 		
/******/ 					return outdatedModules;
/******/ 				}
/******/ 			};
/******/ 		}
/******/ 		__webpack_require__.hmrI.importScripts = function (moduleId, applyHandlers) {
/******/ 			if (!currentUpdate) {
/******/ 				currentUpdate = {};
/******/ 				currentUpdateRuntime = [];
/******/ 				currentUpdateRemovedChunks = [];
/******/ 				applyHandlers.push(applyHandler);
/******/ 			}
/******/ 			if (!__webpack_require__.o(currentUpdate, moduleId)) {
/******/ 				currentUpdate[moduleId] = __webpack_require__.m[moduleId];
/******/ 			}
/******/ 		};
/******/ 		__webpack_require__.hmrC.importScripts = function (
/******/ 			chunkIds,
/******/ 			removedChunks,
/******/ 			removedModules,
/******/ 			promises,
/******/ 			applyHandlers,
/******/ 			updatedModulesList
/******/ 		) {
/******/ 			applyHandlers.push(applyHandler);
/******/ 			currentUpdateChunks = {};
/******/ 			currentUpdateRemovedChunks = removedChunks;
/******/ 			currentUpdate = removedModules.reduce(function (obj, key) {
/******/ 				obj[key] = false;
/******/ 				return obj;
/******/ 			}, {});
/******/ 			currentUpdateRuntime = [];
/******/ 			chunkIds.forEach(function (chunkId) {
/******/ 				if (
/******/ 					__webpack_require__.o(installedChunks, chunkId) &&
/******/ 					installedChunks[chunkId] !== undefined
/******/ 				) {
/******/ 					promises.push(loadUpdateChunk(chunkId, updatedModulesList));
/******/ 					currentUpdateChunks[chunkId] = true;
/******/ 				} else {
/******/ 					currentUpdateChunks[chunkId] = false;
/******/ 				}
/******/ 			});
/******/ 			if (__webpack_require__.f) {
/******/ 				__webpack_require__.f.importScriptsHmr = function (chunkId, promises) {
/******/ 					if (
/******/ 						currentUpdateChunks &&
/******/ 						__webpack_require__.o(currentUpdateChunks, chunkId) &&
/******/ 						!currentUpdateChunks[chunkId]
/******/ 					) {
/******/ 						promises.push(loadUpdateChunk(chunkId));
/******/ 						currentUpdateChunks[chunkId] = true;
/******/ 					}
/******/ 				};
/******/ 			}
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.hmrM = function() {
/******/ 			if (typeof fetch === "undefined") throw new Error("No browser support: need fetch API");
/******/ 			return fetch(__webpack_require__.p + __webpack_require__.hmrF()).then(function(response) {
/******/ 				if(response.status === 404) return; // no update available
/******/ 				if(!response.ok) throw new Error("Failed to fetch update manifest " + response.statusText);
/******/ 				return response.json();
/******/ 			});
/******/ 		};
/******/ 	}();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// module cache are used so entry inlining is disabled
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	var __webpack_exports__ = __webpack_require__("(app-pages-browser)/./components/scene/bake/bake.worker.ts");
/******/ 	_N_E = __webpack_exports__;
/******/ 	
/******/ })()
;