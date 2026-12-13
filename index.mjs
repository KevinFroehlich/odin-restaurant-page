/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ var __webpack_modules__ = ({

/***/ "./src/images/homeImage.jpg"
/*!**********************************!*\
  !*** ./src/images/homeImage.jpg ***!
  \**********************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "fc239074faba9147b8a3.jpg";

/***/ },

/***/ "./src/images/menu1.jpeg"
/*!*******************************!*\
  !*** ./src/images/menu1.jpeg ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "78860bd910796a9844f5.jpeg";

/***/ },

/***/ "./src/images/menu2.jpg"
/*!******************************!*\
  !*** ./src/images/menu2.jpg ***!
  \******************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "555ed76229f37a93ea08.jpg";

/***/ },

/***/ "./src/about.js"
/*!**********************!*\
  !*** ./src/about.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   About: () => (/* binding */ About)\n/* harmony export */ });\nfunction About() {\n    const contentContainer = document.querySelector(\"#content\")\n    contentContainer.innerHTML = \"\"\n\n    const address = document.createElement(\"p\")\n    address.textContent = \"Name: Derp Derpmann, email: derp@derpmann.com\"\n    const reasonForPage = document.createElement(\"h1\")\n    reasonForPage.textContent = \"This is a restaurant created by people who enjoy the pleasures of making food, for people who like eating it.\"\n\n    contentContainer.append(reasonForPage, address)\n}\n\n;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvYWJvdXQuanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vb2Rpbi1yZXN0YXVyYW50LXBhZ2UvLi9zcmMvYWJvdXQuanM/NTExOSJdLCJzb3VyY2VzQ29udGVudCI6WyJmdW5jdGlvbiBBYm91dCgpIHtcbiAgICBjb25zdCBjb250ZW50Q29udGFpbmVyID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNjb250ZW50XCIpXG4gICAgY29udGVudENvbnRhaW5lci5pbm5lckhUTUwgPSBcIlwiXG5cbiAgICBjb25zdCBhZGRyZXNzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIilcbiAgICBhZGRyZXNzLnRleHRDb250ZW50ID0gXCJOYW1lOiBEZXJwIERlcnBtYW5uLCBlbWFpbDogZGVycEBkZXJwbWFubi5jb21cIlxuICAgIGNvbnN0IHJlYXNvbkZvclBhZ2UgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaDFcIilcbiAgICByZWFzb25Gb3JQYWdlLnRleHRDb250ZW50ID0gXCJUaGlzIGlzIGEgcmVzdGF1cmFudCBjcmVhdGVkIGJ5IHBlb3BsZSB3aG8gZW5qb3kgdGhlIHBsZWFzdXJlcyBvZiBtYWtpbmcgZm9vZCwgZm9yIHBlb3BsZSB3aG8gbGlrZSBlYXRpbmcgaXQuXCJcblxuICAgIGNvbnRlbnRDb250YWluZXIuYXBwZW5kKHJlYXNvbkZvclBhZ2UsIGFkZHJlc3MpXG59XG5cbmV4cG9ydCB7IEFib3V0IH0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/about.js\n\n}");

/***/ },

/***/ "./src/homepage.js"
/*!*************************!*\
  !*** ./src/homepage.js ***!
  \*************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Homepage: () => (/* binding */ Homepage)\n/* harmony export */ });\n/* harmony import */ var _images_homeImage_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/homeImage.jpg */ \"./src/images/homeImage.jpg\");\n\n\nfunction Homepage() {\n    const contentContainer = document.querySelector(\"#content\")\n    contentContainer.innerHTML = \"\"\n\n    const image = document.createElement(\"img\")\n    image.src = _images_homeImage_jpg__WEBPACK_IMPORTED_MODULE_0__\n    image.style.height = \"20%\"\n    image.style.width = \"20%\"\n    contentContainer.append(image)\n\n    const headline = document.createElement(\"h1\")\n    headline.textContent = \"Best Restaurant\"\n    contentContainer.append(headline)\n\n    const text = document.createElement(\"p\")\n    text.textContent = \"This is the best Restaurant ever.\"\n    contentContainer.append(text)\n}\n\n;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaG9tZXBhZ2UuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBOEM7O0FBRTlDO0FBQ0E7QUFDQTs7QUFFQTtBQUNBLGdCQUFnQixrREFBUztBQUN6QjtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vb2Rpbi1yZXN0YXVyYW50LXBhZ2UvLi9zcmMvaG9tZXBhZ2UuanM/ZWU2ZiJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgaG9tZUltYWdlIGZyb20gXCIuL2ltYWdlcy9ob21lSW1hZ2UuanBnXCJcblxuZnVuY3Rpb24gSG9tZXBhZ2UoKSB7XG4gICAgY29uc3QgY29udGVudENvbnRhaW5lciA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjY29udGVudFwiKVxuICAgIGNvbnRlbnRDb250YWluZXIuaW5uZXJIVE1MID0gXCJcIlxuXG4gICAgY29uc3QgaW1hZ2UgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaW1nXCIpXG4gICAgaW1hZ2Uuc3JjID0gaG9tZUltYWdlXG4gICAgaW1hZ2Uuc3R5bGUuaGVpZ2h0ID0gXCIyMCVcIlxuICAgIGltYWdlLnN0eWxlLndpZHRoID0gXCIyMCVcIlxuICAgIGNvbnRlbnRDb250YWluZXIuYXBwZW5kKGltYWdlKVxuXG4gICAgY29uc3QgaGVhZGxpbmUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaDFcIilcbiAgICBoZWFkbGluZS50ZXh0Q29udGVudCA9IFwiQmVzdCBSZXN0YXVyYW50XCJcbiAgICBjb250ZW50Q29udGFpbmVyLmFwcGVuZChoZWFkbGluZSlcblxuICAgIGNvbnN0IHRleHQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKVxuICAgIHRleHQudGV4dENvbnRlbnQgPSBcIlRoaXMgaXMgdGhlIGJlc3QgUmVzdGF1cmFudCBldmVyLlwiXG4gICAgY29udGVudENvbnRhaW5lci5hcHBlbmQodGV4dClcbn1cblxuZXhwb3J0IHsgSG9tZXBhZ2UgfSJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/homepage.js\n\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _homepage_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./homepage.js */ \"./src/homepage.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _about_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./about.js */ \"./src/about.js\");\n\n\n\n\n\nconst homeBtn = document.querySelector(\"#home-button\")\nhomeBtn.addEventListener(\"click\", _homepage_js__WEBPACK_IMPORTED_MODULE_0__.Homepage)\nconst menuBtn = document.querySelector(\"#menu-button\")\nmenuBtn.addEventListener(\"click\", _menu_js__WEBPACK_IMPORTED_MODULE_1__.Menu)\nconst aboutBtn = document.querySelector(\"#about-button\")\naboutBtn.addEventListener(\"click\", _about_js__WEBPACK_IMPORTED_MODULE_2__.About )\n\n;(0,_homepage_js__WEBPACK_IMPORTED_MODULE_0__.Homepage)()//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFxQjtBQUNtQjtBQUNSO0FBQ0U7O0FBRWxDO0FBQ0Esa0NBQWtDLGtEQUFRO0FBQzFDO0FBQ0Esa0NBQWtDLDBDQUFJO0FBQ3RDO0FBQ0EsbUNBQW1DLDRDQUFLOztBQUV4Qyx1REFBUSIsInNvdXJjZXMiOlsid2VicGFjazovL29kaW4tcmVzdGF1cmFudC1wYWdlLy4vc3JjL2luZGV4LmpzP2VkOGQiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFwiLi9zdHlsZXMuY3NzXCJcbmltcG9ydCB7IEhvbWVwYWdlIH0gZnJvbSBcIi4vaG9tZXBhZ2UuanNcIlxuaW1wb3J0IHsgTWVudSB9IGZyb20gXCIuL21lbnUuanNcIlxuaW1wb3J0IHsgQWJvdXQgfSBmcm9tIFwiLi9hYm91dC5qc1wiXG5cbmNvbnN0IGhvbWVCdG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI2hvbWUtYnV0dG9uXCIpXG5ob21lQnRuLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCBIb21lcGFnZSlcbmNvbnN0IG1lbnVCdG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI21lbnUtYnV0dG9uXCIpXG5tZW51QnRuLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCBNZW51KVxuY29uc3QgYWJvdXRCdG4gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI2Fib3V0LWJ1dHRvblwiKVxuYWJvdXRCdG4uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIEFib3V0IClcblxuSG9tZXBhZ2UoKSJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Menu: () => (/* binding */ Menu)\n/* harmony export */ });\n/* harmony import */ var _images_menu1_jpeg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/menu1.jpeg */ \"./src/images/menu1.jpeg\");\n/* harmony import */ var _images_menu2_jpg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./images/menu2.jpg */ \"./src/images/menu2.jpg\");\n\n\n\nfunction Menu() {\n    const contentContainer = document.querySelector(\"#content\")\n    contentContainer.innerHTML = \"\"\n\n    const menuOne = document.createElement(\"div\")\n    const menuOneImage = document.createElement(\"img\")\n    menuOneImage.src = _images_menu1_jpeg__WEBPACK_IMPORTED_MODULE_0__\n    menuOneImage.style.height = \"10%\"\n    menuOneImage.style.width = \"10%\"\n\n    const menuOneHeader = document.createElement(\"h1\")\n    menuOneHeader.textContent = \"Perfect tree-shaped Cuisine for absolute legends\"\n\n    const menuOneText = document.createElement(\"p\")\n    menuOneText.textContent = \"This is the perfect food for people who enjoy nice walks in the woods, big leafy objects and nature in general.\"\n\n    menuOne.append(menuOneImage, menuOneHeader, menuOneText)\n\n    const menuTwo = document.createElement(\"div\")\n    const menuTwoImage = document.createElement(\"img\")\n    menuTwoImage.src = _images_menu2_jpg__WEBPACK_IMPORTED_MODULE_1__\n    menuTwoImage.style.height = \"10%\"\n    menuTwoImage.style.width = \"10%\"\n\n    const menuTwoHeader = document.createElement(\"h1\")\n    menuTwoHeader.textContent = \"Best sausages for sausage fans out there.\"\n    const menuTwoText = document.createElement(\"p\")\n    menuTwoText.textContent = \"This is the perfect food for Sausage Connoisseurs, unbeatable in terms of taste and shape.\"\n\n    menuTwo.append(menuTwoImage, menuTwoHeader, menuTwoText)\n    contentContainer.append(menuOne, menuTwo)\n    \n}\n\n;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbWVudS5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7QUFBNEM7QUFDRDs7QUFFM0M7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQSx1QkFBdUIsK0NBQVU7QUFDakM7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7O0FBRUE7QUFDQTtBQUNBLHVCQUF1Qiw4Q0FBVTtBQUNqQztBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBOztBQUVBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vb2Rpbi1yZXN0YXVyYW50LXBhZ2UvLi9zcmMvbWVudS5qcz8yM2U0Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBtZW51MUltYWdlIGZyb20gXCIuL2ltYWdlcy9tZW51MS5qcGVnXCJcbmltcG9ydCBtZW51MkltYWdlIGZyb20gXCIuL2ltYWdlcy9tZW51Mi5qcGdcIlxuXG5mdW5jdGlvbiBNZW51KCkge1xuICAgIGNvbnN0IGNvbnRlbnRDb250YWluZXIgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI2NvbnRlbnRcIilcbiAgICBjb250ZW50Q29udGFpbmVyLmlubmVySFRNTCA9IFwiXCJcblxuICAgIGNvbnN0IG1lbnVPbmUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpXG4gICAgY29uc3QgbWVudU9uZUltYWdlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImltZ1wiKVxuICAgIG1lbnVPbmVJbWFnZS5zcmMgPSBtZW51MUltYWdlXG4gICAgbWVudU9uZUltYWdlLnN0eWxlLmhlaWdodCA9IFwiMTAlXCJcbiAgICBtZW51T25lSW1hZ2Uuc3R5bGUud2lkdGggPSBcIjEwJVwiXG5cbiAgICBjb25zdCBtZW51T25lSGVhZGVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgxXCIpXG4gICAgbWVudU9uZUhlYWRlci50ZXh0Q29udGVudCA9IFwiUGVyZmVjdCB0cmVlLXNoYXBlZCBDdWlzaW5lIGZvciBhYnNvbHV0ZSBsZWdlbmRzXCJcblxuICAgIGNvbnN0IG1lbnVPbmVUZXh0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIilcbiAgICBtZW51T25lVGV4dC50ZXh0Q29udGVudCA9IFwiVGhpcyBpcyB0aGUgcGVyZmVjdCBmb29kIGZvciBwZW9wbGUgd2hvIGVuam95IG5pY2Ugd2Fsa3MgaW4gdGhlIHdvb2RzLCBiaWcgbGVhZnkgb2JqZWN0cyBhbmQgbmF0dXJlIGluIGdlbmVyYWwuXCJcblxuICAgIG1lbnVPbmUuYXBwZW5kKG1lbnVPbmVJbWFnZSwgbWVudU9uZUhlYWRlciwgbWVudU9uZVRleHQpXG5cbiAgICBjb25zdCBtZW51VHdvID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKVxuICAgIGNvbnN0IG1lbnVUd29JbWFnZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJpbWdcIilcbiAgICBtZW51VHdvSW1hZ2Uuc3JjID0gbWVudTJJbWFnZVxuICAgIG1lbnVUd29JbWFnZS5zdHlsZS5oZWlnaHQgPSBcIjEwJVwiXG4gICAgbWVudVR3b0ltYWdlLnN0eWxlLndpZHRoID0gXCIxMCVcIlxuXG4gICAgY29uc3QgbWVudVR3b0hlYWRlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJoMVwiKVxuICAgIG1lbnVUd29IZWFkZXIudGV4dENvbnRlbnQgPSBcIkJlc3Qgc2F1c2FnZXMgZm9yIHNhdXNhZ2UgZmFucyBvdXQgdGhlcmUuXCJcbiAgICBjb25zdCBtZW51VHdvVGV4dCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpXG4gICAgbWVudVR3b1RleHQudGV4dENvbnRlbnQgPSBcIlRoaXMgaXMgdGhlIHBlcmZlY3QgZm9vZCBmb3IgU2F1c2FnZSBDb25ub2lzc2V1cnMsIHVuYmVhdGFibGUgaW4gdGVybXMgb2YgdGFzdGUgYW5kIHNoYXBlLlwiXG5cbiAgICBtZW51VHdvLmFwcGVuZChtZW51VHdvSW1hZ2UsIG1lbnVUd29IZWFkZXIsIG1lbnVUd29UZXh0KVxuICAgIGNvbnRlbnRDb250YWluZXIuYXBwZW5kKG1lbnVPbmUsIG1lbnVUd28pXG4gICAgXG59XG5cbmV4cG9ydCB7IE1lbnUgfSJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/menu.js\n\n}");

/***/ }

/******/ });
/************************************************************************/
/******/ // The module cache
/******/ const __webpack_module_cache__ = {};
/******/ 
/******/ // The require function
/******/ function __webpack_require__(moduleId) {
/******/ 	// Check if module is in cache
/******/ 	const cachedModule = __webpack_module_cache__[moduleId];
/******/ 	if (cachedModule !== undefined) {
/******/ 		return cachedModule.exports;
/******/ 	}
/******/ 	// Create a new module (and put it into the cache)
/******/ 	const module = __webpack_module_cache__[moduleId] = {
/******/ 		// no module.id needed
/******/ 		// no module.loaded needed
/******/ 		exports: {}
/******/ 	};
/******/ 
/******/ 	// Execute the module function
/******/ 	if (!(moduleId in __webpack_modules__)) {
/******/ 		delete __webpack_module_cache__[moduleId];
/******/ 		const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 		e.code = 'MODULE_NOT_FOUND';
/******/ 		throw e;
/******/ 	}
/******/ 	__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 
/******/ 	// Return the exports of the module
/******/ 	return module.exports;
/******/ }
/******/ 
/************************************************************************/
/******/ /* webpack/runtime/define property getters */
/******/ // define getter/value functions for harmony exports
/******/ __webpack_require__.d = (exports, definition) => {
/******/ 	for(var key in definition) {
/******/ 		if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 			Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 		}
/******/ 	}
/******/ };
/******/ 
/******/ /* webpack/runtime/hasOwnProperty shorthand */
/******/ __webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 
/******/ /* webpack/runtime/make namespace object */
/******/ // define __esModule on exports
/******/ __webpack_require__.r = (exports) => {
/******/ 	Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ };
/******/ 
/******/ /* webpack/runtime/publicPath */
/******/ (() => {
/******/ 	let scriptUrl;
/******/ 	if (typeof import.meta.url === "string") scriptUrl = import.meta.url
/******/ 	// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 	// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 	if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 	__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ })();
/******/ 
/************************************************************************/
/******/ 
/******/ // startup
/******/ // Load entry module and return exports
/******/ // This entry module can't be inlined because the eval-source-map devtool is used.
/******/ let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 
