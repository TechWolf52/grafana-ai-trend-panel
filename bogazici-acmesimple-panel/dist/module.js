/* [create-plugin] version: 6.6.0 */
          /* [create-plugin] plugin: bogazici-acmesimple-panel@1.0.0 */
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
define(["@emotion/css","@grafana/data","@grafana/ui","module","react"], (__WEBPACK_EXTERNAL_MODULE__emotion_css__, __WEBPACK_EXTERNAL_MODULE__grafana_data__, __WEBPACK_EXTERNAL_MODULE__grafana_ui__, __WEBPACK_EXTERNAL_MODULE_amd_module__, __WEBPACK_EXTERNAL_MODULE_react__) => { return /******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./components/SimplePanel.tsx"
/*!************************************!*\
  !*** ./components/SimplePanel.tsx ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   SimplePanel: () => (/* binding */ SimplePanel)\n/* harmony export */ });\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _emotion_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/css */ \"@emotion/css\");\n/* harmony import */ var _emotion_css__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_emotion_css__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _grafana_ui__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @grafana/ui */ \"@grafana/ui\");\n/* harmony import */ var _grafana_ui__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_grafana_ui__WEBPACK_IMPORTED_MODULE_2__);\n\n\n\n// --- AI / MATH FUNCTION ---\nfunction calculateTrendAI(values) {\n    if (values.length < 2) return {\n        trend: 'Not enough data',\n        prediction: 0,\n        slope: 0\n    };\n    const n = values.length;\n    let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;\n    values.forEach((y, x)=>{\n        sumX += x;\n        sumY += y;\n        sumXY += x * y;\n        sumXX += x * x;\n    });\n    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);\n    const intercept = (sumY - slope * sumX) / n;\n    const nextValue = slope * n + intercept;\n    return {\n        slope: slope,\n        prediction: nextValue.toFixed(2),\n        trend: slope > 0 ? 'Trending UP 📈' : 'Trending DOWN 📉'\n    };\n}\nconst SimplePanel = ({ options, data, width, height })=>{\n    const theme = (0,_grafana_ui__WEBPACK_IMPORTED_MODULE_2__.useStyles2)(getStyles);\n    const numbers = data.series.map((series)=>series.fields.find((field)=>field.type === 'number')).flatMap((field)=>(field === null || field === void 0 ? void 0 : field.values.toArray()) || []).filter((v)=>typeof v === 'number');\n    const aiResult = numbers.length > 0 ? calculateTrendAI(numbers) : {\n        trend: 'No Data',\n        prediction: '0',\n        slope: 0\n    };\n    const currentValue = numbers.length > 0 ? numbers[numbers.length - 1] : 10;\n    const radius = Math.min(Math.abs(currentValue) * 2, height / 4);\n    return /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n        className: (0,_emotion_css__WEBPACK_IMPORTED_MODULE_1__.cx)(theme.wrapper, (0,_emotion_css__WEBPACK_IMPORTED_MODULE_1__.css)`\n          width: ${width}px;\n          height: ${height}px;\n          position: relative;\n        `)\n    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"svg\", {\n        className: theme.svg,\n        width: width,\n        height: height,\n        xmlns: \"http://www.w3.org/2000/svg\",\n        viewBox: `-${width / 2} -${height / 2} ${width} ${height}`\n    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"g\", null, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"circle\", {\n        style: {\n            fill: options.circleColor,\n            stroke: aiResult.slope > 0 ? '#56ff56' : '#ff5656',\n            strokeWidth: 6,\n            cursor: 'pointer',\n            transition: 'all 0.5s ease'\n        },\n        r: radius,\n        onClick: ()=>{\n            alert(`AI Report:\\nCurrent Value: ${currentValue}\\nPrediction: ${aiResult.prediction}\\nTrend: ${aiResult.trend}`);\n        }\n    }))), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n        className: theme.textBox\n    }, /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n        style: {\n            fontSize: '12px'\n        }\n    }, \"Current: \", currentValue), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n        style: {\n            fontWeight: 'bold',\n            fontSize: '14px',\n            margin: '5px 0'\n        }\n    }, \"AI Prediction: \", aiResult.prediction), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n        style: {\n            color: aiResult.slope > 0 ? '#56ff56' : '#ff5656'\n        }\n    }, aiResult.trend), /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"div\", {\n        style: {\n            fontWeight: 'bold',\n            color: 'orange',\n            marginTop: '10px',\n            fontSize: '10px'\n        }\n    }, \"Developed by Alara Aşkın - Fall 2025\")));\n};\nconst getStyles = ()=>{\n    return {\n        wrapper: (0,_emotion_css__WEBPACK_IMPORTED_MODULE_1__.css)`\n      position: relative;\n      background-color: #222;\n      border-radius: 8px;\n    `,\n        svg: (0,_emotion_css__WEBPACK_IMPORTED_MODULE_1__.css)`\n      position: absolute;\n      top: 0;\n      left: 0;\n    `,\n        textBox: (0,_emotion_css__WEBPACK_IMPORTED_MODULE_1__.css)`\n      position: absolute;\n      bottom: 0;\n      left: 0;\n      padding: 10px;\n      color: white;\n      font-family: sans-serif;\n    `\n    };\n};\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9jb21wb25lbnRzL1NpbXBsZVBhbmVsLnRzeCIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7O0FBQTBCO0FBR2E7QUFDRTtBQUl6Qyw2QkFBNkI7QUFDN0IsU0FBU0ksaUJBQWlCQyxNQUFnQjtJQUN4QyxJQUFJQSxPQUFPQyxNQUFNLEdBQUcsR0FBRyxPQUFPO1FBQUVDLE9BQU87UUFBbUJDLFlBQVk7UUFBR0MsT0FBTztJQUFFO0lBRWxGLE1BQU1DLElBQUlMLE9BQU9DLE1BQU07SUFDdkIsSUFBSUssT0FBTyxHQUFHQyxPQUFPLEdBQUdDLFFBQVEsR0FBR0MsUUFBUTtJQUUzQ1QsT0FBT1UsT0FBTyxDQUFDLENBQUNDLEdBQUdDO1FBQ2pCTixRQUFRTTtRQUNSTCxRQUFRSTtRQUNSSCxTQUFTSSxJQUFJRDtRQUNiRixTQUFTRyxJQUFJQTtJQUNmO0lBRUEsTUFBTVIsUUFBUSxDQUFDQyxJQUFJRyxRQUFRRixPQUFPQyxJQUFHLElBQU1GLENBQUFBLElBQUlJLFFBQVFILE9BQU9BLElBQUc7SUFDakUsTUFBTU8sWUFBWSxDQUFDTixPQUFPSCxRQUFRRSxJQUFHLElBQUtEO0lBRTFDLE1BQU1TLFlBQVlWLFFBQVFDLElBQUlRO0lBRTlCLE9BQU87UUFDTFQsT0FBT0E7UUFDUEQsWUFBWVcsVUFBVUMsT0FBTyxDQUFDO1FBQzlCYixPQUFPRSxRQUFRLElBQUksbUJBQW1CO0lBQ3hDO0FBQ0Y7QUFFTyxNQUFNWSxjQUErQixDQUFDLEVBQUVDLE9BQU8sRUFBRUMsSUFBSSxFQUFFQyxLQUFLLEVBQUVDLE1BQU0sRUFBRTtJQUMzRSxNQUFNQyxRQUFRdkIsdURBQVVBLENBQUN3QjtJQUV6QixNQUFNQyxVQUFVTCxLQUFLTSxNQUFNLENBQ3hCQyxHQUFHLENBQUMsQ0FBQ0QsU0FBV0EsT0FBT0UsTUFBTSxDQUFDQyxJQUFJLENBQUMsQ0FBQ0MsUUFBVUEsTUFBTUMsSUFBSSxLQUFLLFdBQzdEQyxPQUFPLENBQUMsQ0FBQ0YsUUFBVUEsQ0FBQUEsa0JBQUFBLDRCQUFBQSxNQUFPNUIsTUFBTSxDQUFDK0IsT0FBTyxPQUFNLEVBQUUsRUFDaERDLE1BQU0sQ0FBQyxDQUFDQyxJQUFNLE9BQU9BLE1BQU07SUFFOUIsTUFBTUMsV0FBV1gsUUFBUXRCLE1BQU0sR0FBRyxJQUFJRixpQkFBaUJ3QixXQUFXO1FBQUVyQixPQUFPO1FBQVdDLFlBQVk7UUFBS0MsT0FBTztJQUFFO0lBRWhILE1BQU0rQixlQUFlWixRQUFRdEIsTUFBTSxHQUFHLElBQUlzQixPQUFPLENBQUNBLFFBQVF0QixNQUFNLEdBQUcsRUFBRSxHQUFHO0lBQ3hFLE1BQU1tQyxTQUFTQyxLQUFLQyxHQUFHLENBQUNELEtBQUtFLEdBQUcsQ0FBQ0osZ0JBQWdCLEdBQUdmLFNBQVM7SUFFN0QscUJBQ0UsMkRBQUNvQjtRQUNDQyxXQUFXNUMsZ0RBQUVBLENBQ1h3QixNQUFNcUIsT0FBTyxFQUNiOUMsaURBQUcsQ0FBQztpQkFDSyxFQUFFdUIsTUFBTTtrQkFDUCxFQUFFQyxPQUFPOztRQUVuQixDQUFDO3FCQUdILDJEQUFDdUI7UUFDQ0YsV0FBV3BCLE1BQU1zQixHQUFHO1FBQ3BCeEIsT0FBT0E7UUFDUEMsUUFBUUE7UUFDUndCLE9BQU07UUFDTkMsU0FBUyxDQUFDLENBQUMsRUFBRTFCLFFBQVEsRUFBRSxFQUFFLEVBQUVDLFNBQVMsRUFBRSxDQUFDLEVBQUVELE1BQU0sQ0FBQyxFQUFFQyxRQUFRO3FCQUUxRCwyREFBQzBCLHlCQUNDLDJEQUFDQztRQUNDQyxPQUFPO1lBQ0hDLE1BQU1oQyxRQUFRaUMsV0FBVztZQUN6QkMsUUFBUWpCLFNBQVM5QixLQUFLLEdBQUcsSUFBSSxZQUFZO1lBQ3pDZ0QsYUFBYTtZQUNiQyxRQUFRO1lBQ1JDLFlBQVk7UUFDaEI7UUFDQUMsR0FBR25CO1FBQ0hvQixTQUFTO1lBQ0xDLE1BQU0sQ0FBQywyQkFBMkIsRUFBRXRCLGFBQWEsY0FBYyxFQUFFRCxTQUFTL0IsVUFBVSxDQUFDLFNBQVMsRUFBRStCLFNBQVNoQyxLQUFLLEVBQUU7UUFDcEg7d0JBS04sMkRBQUNzQztRQUFJQyxXQUFXcEIsTUFBTXFDLE9BQU87cUJBQzNCLDJEQUFDbEI7UUFBSVEsT0FBTztZQUFFVyxVQUFVO1FBQU87T0FBRyxhQUFVeEIsNkJBRTVDLDJEQUFDSztRQUFJUSxPQUFPO1lBQUVZLFlBQVk7WUFBUUQsVUFBVTtZQUFRRSxRQUFRO1FBQVE7T0FBRyxtQkFDcEQzQixTQUFTL0IsVUFBVSxpQkFFdEMsMkRBQUNxQztRQUFJUSxPQUFPO1lBQUVjLE9BQU81QixTQUFTOUIsS0FBSyxHQUFHLElBQUksWUFBWTtRQUFVO09BQzVEOEIsU0FBU2hDLEtBQUssaUJBR2xCLDJEQUFDc0M7UUFBSVEsT0FBTztZQUFFWSxZQUFZO1lBQVFFLE9BQU87WUFBVUMsV0FBVztZQUFRSixVQUFVO1FBQU87T0FBRztBQU1sRyxFQUFFO0FBRUYsTUFBTXJDLFlBQVk7SUFDaEIsT0FBTztRQUNMb0IsU0FBUzlDLGlEQUFHLENBQUM7Ozs7SUFJYixDQUFDO1FBQ0QrQyxLQUFLL0MsaURBQUcsQ0FBQzs7OztJQUlULENBQUM7UUFDRDhELFNBQVM5RCxpREFBRyxDQUFDOzs7Ozs7O0lBT2IsQ0FBQztJQUNIO0FBQ0YiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9ib2dhemljaS1hY21lc2ltcGxlLXBhbmVsLy4vY29tcG9uZW50cy9TaW1wbGVQYW5lbC50c3g/MjIxYyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgUGFuZWxQcm9wcyB9IGZyb20gJ0BncmFmYW5hL2RhdGEnO1xuaW1wb3J0IHsgU2ltcGxlT3B0aW9ucyB9IGZyb20gJy4uL3R5cGVzJzsgLy8gRml4ZWQgcGF0aFxuaW1wb3J0IHsgY3NzLCBjeCB9IGZyb20gJ0BlbW90aW9uL2Nzcyc7XG5pbXBvcnQgeyB1c2VTdHlsZXMyIH0gZnJvbSAnQGdyYWZhbmEvdWknO1xuXG5pbnRlcmZhY2UgUHJvcHMgZXh0ZW5kcyBQYW5lbFByb3BzPFNpbXBsZU9wdGlvbnM+IHt9XG5cbi8vIC0tLSBBSSAvIE1BVEggRlVOQ1RJT04gLS0tXG5mdW5jdGlvbiBjYWxjdWxhdGVUcmVuZEFJKHZhbHVlczogbnVtYmVyW10pIHtcbiAgaWYgKHZhbHVlcy5sZW5ndGggPCAyKSByZXR1cm4geyB0cmVuZDogJ05vdCBlbm91Z2ggZGF0YScsIHByZWRpY3Rpb246IDAsIHNsb3BlOiAwIH07XG5cbiAgY29uc3QgbiA9IHZhbHVlcy5sZW5ndGg7XG4gIGxldCBzdW1YID0gMCwgc3VtWSA9IDAsIHN1bVhZID0gMCwgc3VtWFggPSAwO1xuXG4gIHZhbHVlcy5mb3JFYWNoKCh5LCB4KSA9PiB7XG4gICAgc3VtWCArPSB4O1xuICAgIHN1bVkgKz0geTtcbiAgICBzdW1YWSArPSB4ICogeTtcbiAgICBzdW1YWCArPSB4ICogeDtcbiAgfSk7XG5cbiAgY29uc3Qgc2xvcGUgPSAobiAqIHN1bVhZIC0gc3VtWCAqIHN1bVkpIC8gKG4gKiBzdW1YWCAtIHN1bVggKiBzdW1YKTtcbiAgY29uc3QgaW50ZXJjZXB0ID0gKHN1bVkgLSBzbG9wZSAqIHN1bVgpIC8gbjtcbiAgXG4gIGNvbnN0IG5leHRWYWx1ZSA9IHNsb3BlICogbiArIGludGVyY2VwdDtcblxuICByZXR1cm4ge1xuICAgIHNsb3BlOiBzbG9wZSxcbiAgICBwcmVkaWN0aW9uOiBuZXh0VmFsdWUudG9GaXhlZCgyKSxcbiAgICB0cmVuZDogc2xvcGUgPiAwID8gJ1RyZW5kaW5nIFVQIPCfk4gnIDogJ1RyZW5kaW5nIERPV04g8J+TiSdcbiAgfTtcbn1cblxuZXhwb3J0IGNvbnN0IFNpbXBsZVBhbmVsOiBSZWFjdC5GQzxQcm9wcz4gPSAoeyBvcHRpb25zLCBkYXRhLCB3aWR0aCwgaGVpZ2h0IH0pID0+IHtcbiAgY29uc3QgdGhlbWUgPSB1c2VTdHlsZXMyKGdldFN0eWxlcyk7XG5cbiAgY29uc3QgbnVtYmVycyA9IGRhdGEuc2VyaWVzXG4gICAgLm1hcCgoc2VyaWVzKSA9PiBzZXJpZXMuZmllbGRzLmZpbmQoKGZpZWxkKSA9PiBmaWVsZC50eXBlID09PSAnbnVtYmVyJykpXG4gICAgLmZsYXRNYXAoKGZpZWxkKSA9PiBmaWVsZD8udmFsdWVzLnRvQXJyYXkoKSB8fCBbXSlcbiAgICAuZmlsdGVyKCh2KSA9PiB0eXBlb2YgdiA9PT0gJ251bWJlcicpO1xuXG4gIGNvbnN0IGFpUmVzdWx0ID0gbnVtYmVycy5sZW5ndGggPiAwID8gY2FsY3VsYXRlVHJlbmRBSShudW1iZXJzKSA6IHsgdHJlbmQ6ICdObyBEYXRhJywgcHJlZGljdGlvbjogJzAnLCBzbG9wZTogMCB9O1xuICBcbiAgY29uc3QgY3VycmVudFZhbHVlID0gbnVtYmVycy5sZW5ndGggPiAwID8gbnVtYmVyc1tudW1iZXJzLmxlbmd0aCAtIDFdIDogMTA7XG4gIGNvbnN0IHJhZGl1cyA9IE1hdGgubWluKE1hdGguYWJzKGN1cnJlbnRWYWx1ZSkgKiAyLCBoZWlnaHQgLyA0KTsgXG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2XG4gICAgICBjbGFzc05hbWU9e2N4KFxuICAgICAgICB0aGVtZS53cmFwcGVyLFxuICAgICAgICBjc3NgXG4gICAgICAgICAgd2lkdGg6ICR7d2lkdGh9cHg7XG4gICAgICAgICAgaGVpZ2h0OiAke2hlaWdodH1weDtcbiAgICAgICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgICAgIGBcbiAgICAgICl9XG4gICAgPlxuICAgICAgPHN2Z1xuICAgICAgICBjbGFzc05hbWU9e3RoZW1lLnN2Z31cbiAgICAgICAgd2lkdGg9e3dpZHRofVxuICAgICAgICBoZWlnaHQ9e2hlaWdodH1cbiAgICAgICAgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiXG4gICAgICAgIHZpZXdCb3g9e2AtJHt3aWR0aCAvIDJ9IC0ke2hlaWdodCAvIDJ9ICR7d2lkdGh9ICR7aGVpZ2h0fWB9XG4gICAgICA+XG4gICAgICAgIDxnPlxuICAgICAgICAgIDxjaXJjbGVcbiAgICAgICAgICAgIHN0eWxlPXt7IFxuICAgICAgICAgICAgICAgIGZpbGw6IG9wdGlvbnMuY2lyY2xlQ29sb3IsIC8vIDEuIFVzZXMgeW91ciBNYW51YWwgQ29sb3Igc2V0dGluZ1xuICAgICAgICAgICAgICAgIHN0cm9rZTogYWlSZXN1bHQuc2xvcGUgPiAwID8gJyM1NmZmNTYnIDogJyNmZjU2NTYnLCAvLyAyLiBBSSBjb250cm9scyB0aGUgQk9SREVSIChOZW9uIEdyZWVuL1JlZClcbiAgICAgICAgICAgICAgICBzdHJva2VXaWR0aDogNiwgLy8gMy4gVGhpY2sgYm9yZGVyIHNvIHlvdSBjYW4gY2xlYXJseSBzZWUgdGhlIEFJIHByZWRpY3Rpb25cbiAgICAgICAgICAgICAgICBjdXJzb3I6ICdwb2ludGVyJyxcbiAgICAgICAgICAgICAgICB0cmFuc2l0aW9uOiAnYWxsIDAuNXMgZWFzZSdcbiAgICAgICAgICAgIH19XG4gICAgICAgICAgICByPXtyYWRpdXN9XG4gICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiB7XG4gICAgICAgICAgICAgICAgYWxlcnQoYEFJIFJlcG9ydDpcXG5DdXJyZW50IFZhbHVlOiAke2N1cnJlbnRWYWx1ZX1cXG5QcmVkaWN0aW9uOiAke2FpUmVzdWx0LnByZWRpY3Rpb259XFxuVHJlbmQ6ICR7YWlSZXN1bHQudHJlbmR9YCk7XG4gICAgICAgICAgICB9fVxuICAgICAgICAgIC8+XG4gICAgICAgIDwvZz5cbiAgICAgIDwvc3ZnPlxuXG4gICAgICA8ZGl2IGNsYXNzTmFtZT17dGhlbWUudGV4dEJveH0+XG4gICAgICAgIDxkaXYgc3R5bGU9e3sgZm9udFNpemU6ICcxMnB4JyB9fT5DdXJyZW50OiB7Y3VycmVudFZhbHVlfTwvZGl2PlxuICAgICAgICBcbiAgICAgICAgPGRpdiBzdHlsZT17eyBmb250V2VpZ2h0OiAnYm9sZCcsIGZvbnRTaXplOiAnMTRweCcsIG1hcmdpbjogJzVweCAwJyB9fT5cbiAgICAgICAgICAgQUkgUHJlZGljdGlvbjoge2FpUmVzdWx0LnByZWRpY3Rpb259XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IHN0eWxlPXt7IGNvbG9yOiBhaVJlc3VsdC5zbG9wZSA+IDAgPyAnIzU2ZmY1NicgOiAnI2ZmNTY1NicgfX0+XG4gICAgICAgICAgIHthaVJlc3VsdC50cmVuZH1cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBzdHlsZT17eyBmb250V2VpZ2h0OiAnYm9sZCcsIGNvbG9yOiAnb3JhbmdlJywgbWFyZ2luVG9wOiAnMTBweCcsIGZvbnRTaXplOiAnMTBweCcgfX0+XG4gICAgICAgICAgICBEZXZlbG9wZWQgYnkgQWxhcmEgQcWfa8SxbiAtIEZhbGwgMjAyNVxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICApO1xufTtcblxuY29uc3QgZ2V0U3R5bGVzID0gKCkgPT4ge1xuICByZXR1cm4ge1xuICAgIHdyYXBwZXI6IGNzc2BcbiAgICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICAgIGJhY2tncm91bmQtY29sb3I6ICMyMjI7XG4gICAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgYCxcbiAgICBzdmc6IGNzc2BcbiAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgIHRvcDogMDtcbiAgICAgIGxlZnQ6IDA7XG4gICAgYCxcbiAgICB0ZXh0Qm94OiBjc3NgXG4gICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICBib3R0b206IDA7XG4gICAgICBsZWZ0OiAwO1xuICAgICAgcGFkZGluZzogMTBweDtcbiAgICAgIGNvbG9yOiB3aGl0ZTtcbiAgICAgIGZvbnQtZmFtaWx5OiBzYW5zLXNlcmlmO1xuICAgIGAsXG4gIH07XG59O1xuIl0sIm5hbWVzIjpbIlJlYWN0IiwiY3NzIiwiY3giLCJ1c2VTdHlsZXMyIiwiY2FsY3VsYXRlVHJlbmRBSSIsInZhbHVlcyIsImxlbmd0aCIsInRyZW5kIiwicHJlZGljdGlvbiIsInNsb3BlIiwibiIsInN1bVgiLCJzdW1ZIiwic3VtWFkiLCJzdW1YWCIsImZvckVhY2giLCJ5IiwieCIsImludGVyY2VwdCIsIm5leHRWYWx1ZSIsInRvRml4ZWQiLCJTaW1wbGVQYW5lbCIsIm9wdGlvbnMiLCJkYXRhIiwid2lkdGgiLCJoZWlnaHQiLCJ0aGVtZSIsImdldFN0eWxlcyIsIm51bWJlcnMiLCJzZXJpZXMiLCJtYXAiLCJmaWVsZHMiLCJmaW5kIiwiZmllbGQiLCJ0eXBlIiwiZmxhdE1hcCIsInRvQXJyYXkiLCJmaWx0ZXIiLCJ2IiwiYWlSZXN1bHQiLCJjdXJyZW50VmFsdWUiLCJyYWRpdXMiLCJNYXRoIiwibWluIiwiYWJzIiwiZGl2IiwiY2xhc3NOYW1lIiwid3JhcHBlciIsInN2ZyIsInhtbG5zIiwidmlld0JveCIsImciLCJjaXJjbGUiLCJzdHlsZSIsImZpbGwiLCJjaXJjbGVDb2xvciIsInN0cm9rZSIsInN0cm9rZVdpZHRoIiwiY3Vyc29yIiwidHJhbnNpdGlvbiIsInIiLCJvbkNsaWNrIiwiYWxlcnQiLCJ0ZXh0Qm94IiwiZm9udFNpemUiLCJmb250V2VpZ2h0IiwibWFyZ2luIiwiY29sb3IiLCJtYXJnaW5Ub3AiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./components/SimplePanel.tsx\n\n}");

/***/ },

/***/ "./module.ts"
/*!*******************!*\
  !*** ./module.ts ***!
  \*******************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   plugin: () => (/* binding */ plugin)\n/* harmony export */ });\n/* harmony import */ var grafana_public_path__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! grafana-public-path */ \"./node_modules/grafana-public-path.js\");\n/* harmony import */ var _grafana_data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @grafana/data */ \"@grafana/data\");\n/* harmony import */ var _grafana_data__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_grafana_data__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _components_SimplePanel__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/SimplePanel */ \"./components/SimplePanel.tsx\");\n/*** IMPORTS FROM imports-loader ***/\n\n\n\n\nconst plugin = new _grafana_data__WEBPACK_IMPORTED_MODULE_1__.PanelPlugin(_components_SimplePanel__WEBPACK_IMPORTED_MODULE_2__.SimplePanel).setPanelOptions((builder)=>{\n    return builder.addTextInput({\n        path: 'text',\n        name: 'Simple text option',\n        description: 'Description of panel option',\n        defaultValue: 'Default value of text input option'\n    }).addColorPicker({\n        path: 'circleColor',\n        name: 'Circle Color',\n        description: 'Pick a color for the circle',\n        defaultValue: 'red'\n    }).addBooleanSwitch({\n        path: 'showSeriesCount',\n        name: 'Show series counter',\n        defaultValue: false\n    }).addRadio({\n        path: 'seriesCountSize',\n        defaultValue: 'sm',\n        name: 'Series counter size',\n        settings: {\n            options: [\n                {\n                    value: 'sm',\n                    label: 'Small'\n                },\n                {\n                    value: 'md',\n                    label: 'Medium'\n                },\n                {\n                    value: 'lg',\n                    label: 'Large'\n                }\n            ]\n        },\n        showIf: (config)=>config.showSeriesCount\n    });\n});\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9tb2R1bGUudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7QUFBNEM7QUFFVztBQUVoRCxNQUFNRSxTQUFTLElBQUlGLHNEQUFXQSxDQUFnQkMsZ0VBQVdBLEVBQUVFLGVBQWUsQ0FBQyxDQUFDQztJQUNqRixPQUFPQSxRQUNKQyxZQUFZLENBQUM7UUFDWkMsTUFBTTtRQUNOQyxNQUFNO1FBQ05DLGFBQWE7UUFDYkMsY0FBYztJQUNoQixHQUNDQyxjQUFjLENBQUM7UUFDZEosTUFBTTtRQUNOQyxNQUFNO1FBQ05DLGFBQWE7UUFDYkMsY0FBYztJQUNoQixHQUNDRSxnQkFBZ0IsQ0FBQztRQUNoQkwsTUFBTTtRQUNOQyxNQUFNO1FBQ05FLGNBQWM7SUFDaEIsR0FDQ0csUUFBUSxDQUFDO1FBQ1JOLE1BQU07UUFDTkcsY0FBYztRQUNkRixNQUFNO1FBQ05NLFVBQVU7WUFDUkMsU0FBUztnQkFDUDtvQkFDRUMsT0FBTztvQkFDUEMsT0FBTztnQkFDVDtnQkFDQTtvQkFDRUQsT0FBTztvQkFDUEMsT0FBTztnQkFDVDtnQkFDQTtvQkFDRUQsT0FBTztvQkFDUEMsT0FBTztnQkFDVDthQUNEO1FBQ0g7UUFDQUMsUUFBUSxDQUFDQyxTQUFXQSxPQUFPQyxlQUFlO0lBQzVDO0FBQ0osR0FBRyIsInNvdXJjZXMiOlsid2VicGFjazovL2JvZ2F6aWNpLWFjbWVzaW1wbGUtcGFuZWwvLi9tb2R1bGUudHM/YzIxNCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBQYW5lbFBsdWdpbiB9IGZyb20gJ0BncmFmYW5hL2RhdGEnO1xuaW1wb3J0IHsgU2ltcGxlT3B0aW9ucyB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgU2ltcGxlUGFuZWwgfSBmcm9tICcuL2NvbXBvbmVudHMvU2ltcGxlUGFuZWwnO1xuXG5leHBvcnQgY29uc3QgcGx1Z2luID0gbmV3IFBhbmVsUGx1Z2luPFNpbXBsZU9wdGlvbnM+KFNpbXBsZVBhbmVsKS5zZXRQYW5lbE9wdGlvbnMoKGJ1aWxkZXIpID0+IHtcbiAgcmV0dXJuIGJ1aWxkZXJcbiAgICAuYWRkVGV4dElucHV0KHtcbiAgICAgIHBhdGg6ICd0ZXh0JyxcbiAgICAgIG5hbWU6ICdTaW1wbGUgdGV4dCBvcHRpb24nLFxuICAgICAgZGVzY3JpcHRpb246ICdEZXNjcmlwdGlvbiBvZiBwYW5lbCBvcHRpb24nLFxuICAgICAgZGVmYXVsdFZhbHVlOiAnRGVmYXVsdCB2YWx1ZSBvZiB0ZXh0IGlucHV0IG9wdGlvbicsXG4gICAgfSlcbiAgICAuYWRkQ29sb3JQaWNrZXIoe1xuICAgICAgcGF0aDogJ2NpcmNsZUNvbG9yJyxcbiAgICAgIG5hbWU6ICdDaXJjbGUgQ29sb3InLFxuICAgICAgZGVzY3JpcHRpb246ICdQaWNrIGEgY29sb3IgZm9yIHRoZSBjaXJjbGUnLFxuICAgICAgZGVmYXVsdFZhbHVlOiAncmVkJyxcbiAgICB9KVxuICAgIC5hZGRCb29sZWFuU3dpdGNoKHtcbiAgICAgIHBhdGg6ICdzaG93U2VyaWVzQ291bnQnLFxuICAgICAgbmFtZTogJ1Nob3cgc2VyaWVzIGNvdW50ZXInLFxuICAgICAgZGVmYXVsdFZhbHVlOiBmYWxzZSxcbiAgICB9KVxuICAgIC5hZGRSYWRpbyh7XG4gICAgICBwYXRoOiAnc2VyaWVzQ291bnRTaXplJyxcbiAgICAgIGRlZmF1bHRWYWx1ZTogJ3NtJyxcbiAgICAgIG5hbWU6ICdTZXJpZXMgY291bnRlciBzaXplJyxcbiAgICAgIHNldHRpbmdzOiB7XG4gICAgICAgIG9wdGlvbnM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICB2YWx1ZTogJ3NtJyxcbiAgICAgICAgICAgIGxhYmVsOiAnU21hbGwnLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgdmFsdWU6ICdtZCcsXG4gICAgICAgICAgICBsYWJlbDogJ01lZGl1bScsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICB2YWx1ZTogJ2xnJyxcbiAgICAgICAgICAgIGxhYmVsOiAnTGFyZ2UnLFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9LFxuICAgICAgc2hvd0lmOiAoY29uZmlnKSA9PiBjb25maWcuc2hvd1Nlcmllc0NvdW50LFxuICAgIH0pO1xufSk7XG4iXSwibmFtZXMiOlsiUGFuZWxQbHVnaW4iLCJTaW1wbGVQYW5lbCIsInBsdWdpbiIsInNldFBhbmVsT3B0aW9ucyIsImJ1aWxkZXIiLCJhZGRUZXh0SW5wdXQiLCJwYXRoIiwibmFtZSIsImRlc2NyaXB0aW9uIiwiZGVmYXVsdFZhbHVlIiwiYWRkQ29sb3JQaWNrZXIiLCJhZGRCb29sZWFuU3dpdGNoIiwiYWRkUmFkaW8iLCJzZXR0aW5ncyIsIm9wdGlvbnMiLCJ2YWx1ZSIsImxhYmVsIiwic2hvd0lmIiwiY29uZmlnIiwic2hvd1Nlcmllc0NvdW50Il0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./module.ts\n\n}");

/***/ },

/***/ "./node_modules/grafana-public-path.js"
/*!*********************************************!*\
  !*** ./node_modules/grafana-public-path.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var amd_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! amd-module */ \"amd-module\");\n/* harmony import */ var amd_module__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(amd_module__WEBPACK_IMPORTED_MODULE_0__);\n\n\n\n__webpack_require__.p =\n  (amd_module__WEBPACK_IMPORTED_MODULE_0___default()) && (amd_module__WEBPACK_IMPORTED_MODULE_0___default().uri)\n    ? amd_module__WEBPACK_IMPORTED_MODULE_0___default().uri.slice(0, amd_module__WEBPACK_IMPORTED_MODULE_0___default().uri.lastIndexOf('/') + 1)\n    : 'public/plugins/bogazici-acmesimple-panel/';\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9ub2RlX21vZHVsZXMvZ3JhZmFuYS1wdWJsaWMtcGF0aC5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQ3VDOztBQUV2QyxxQkFBdUI7QUFDdkIsRUFBRSxtREFBYSxJQUFJLHVEQUFpQjtBQUNwQyxNQUFNLHFEQUFpQixVQUFVLHFEQUFpQjtBQUNsRCIsInNvdXJjZXMiOlsid2VicGFjazovL2JvZ2F6aWNpLWFjbWVzaW1wbGUtcGFuZWwvLi9ub2RlX21vZHVsZXMvZ3JhZmFuYS1wdWJsaWMtcGF0aC5qcz85M2UzIl0sInNvdXJjZXNDb250ZW50IjpbIlxuaW1wb3J0IGFtZE1ldGFNb2R1bGUgZnJvbSAnYW1kLW1vZHVsZSc7XG5cbl9fd2VicGFja19wdWJsaWNfcGF0aF9fID1cbiAgYW1kTWV0YU1vZHVsZSAmJiBhbWRNZXRhTW9kdWxlLnVyaVxuICAgID8gYW1kTWV0YU1vZHVsZS51cmkuc2xpY2UoMCwgYW1kTWV0YU1vZHVsZS51cmkubGFzdEluZGV4T2YoJy8nKSArIDEpXG4gICAgOiAncHVibGljL3BsdWdpbnMvYm9nYXppY2ktYWNtZXNpbXBsZS1wYW5lbC8nO1xuIl0sIm5hbWVzIjpbXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./node_modules/grafana-public-path.js\n\n}");

/***/ },

/***/ "@emotion/css"
/*!*******************************!*\
  !*** external "@emotion/css" ***!
  \*******************************/
(module) {

module.exports = __WEBPACK_EXTERNAL_MODULE__emotion_css__;

/***/ },

/***/ "@grafana/data"
/*!********************************!*\
  !*** external "@grafana/data" ***!
  \********************************/
(module) {

module.exports = __WEBPACK_EXTERNAL_MODULE__grafana_data__;

/***/ },

/***/ "@grafana/ui"
/*!******************************!*\
  !*** external "@grafana/ui" ***!
  \******************************/
(module) {

module.exports = __WEBPACK_EXTERNAL_MODULE__grafana_ui__;

/***/ },

/***/ "amd-module"
/*!*************************!*\
  !*** external "module" ***!
  \*************************/
(module) {

module.exports = __WEBPACK_EXTERNAL_MODULE_amd_module__;

/***/ },

/***/ "react"
/*!************************!*\
  !*** external "react" ***!
  \************************/
(module) {

module.exports = __WEBPACK_EXTERNAL_MODULE_react__;

/***/ }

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
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		__webpack_require__.p = "public/plugins/bogazici-acmesimple-panel/";
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval-source-map devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./module.ts");
/******/ 	
/******/ 	return __webpack_exports__;
/******/ })()
;
});;