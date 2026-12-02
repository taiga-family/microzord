"use strict";
(self["webpackChunkdemo"] = self["webpackChunkdemo"] || []).push([[117],{

/***/ 3117:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  ReactInstallationModule: () => (/* binding */ ReactInstallationModule)
});

// EXTERNAL MODULE: consume shared module (default) @angular/router@=19.2.9 (strict) (singleton) (fallback: ./node_modules/@angular/router/fesm2022/router.mjs)
var router_mjs_ = __webpack_require__(3010);
// EXTERNAL MODULE: ./apps/demo/src/app/shared/host-child-warning/host-child-warning.module.ts
var host_child_warning_module = __webpack_require__(16);
// EXTERNAL MODULE: consume shared module (default) @angular/core@=19.2.9 (strict) (singleton) (fallback: ./node_modules/@angular/core/fesm2022/core.mjs)
var core_mjs_ = __webpack_require__(1316);
// EXTERNAL MODULE: ./node_modules/@taiga-ui/core/fesm2022/taiga-ui-core-components-link.mjs
var taiga_ui_core_components_link = __webpack_require__(4724);
// EXTERNAL MODULE: ./node_modules/@taiga-ui/addon-doc/fesm2022/taiga-ui-addon-doc-components.mjs + 101 modules
var taiga_ui_addon_doc_components = __webpack_require__(3358);
// EXTERNAL MODULE: ./apps/demo/src/app/shared/host-child-warning/host-child-warning.component.ts
var host_child_warning_component = __webpack_require__(5245);
;// ./apps/demo/src/app/modules/react-installation/react-installation.component.ts





let ReactInstallationComponent = /*#__PURE__*/(() => {
  var _ReactInstallationComponent;
  class ReactInstallationComponent {}
  _ReactInstallationComponent = ReactInstallationComponent;
  _ReactInstallationComponent.ɵfac = function ReactInstallationComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReactInstallationComponent)();
  };
  _ReactInstallationComponent.ɵcmp = /*@__PURE__*/core_mjs_["ɵɵdefineComponent"]({
    type: _ReactInstallationComponent,
    selectors: [["react-installation"]],
    standalone: false,
    decls: 35,
    vars: 0,
    consts: [["header", "React Installation"], ["routerLink", "/react-child", "tuiLink", ""], ["routerLink", "/native-installation", "tuiLink", ""], [1, "tui-space_top-4"], ["href", "https://github.com/taiga-family/microzord/tree/main/libs/react", "target", "_blank", "tuiLink", ""]],
    template: function ReactInstallationComponent_Template(rf, ctx) {
      if (rf & 1) {
        core_mjs_["ɵɵelementStart"](0, "tui-doc-page", 0)(1, "p")(2, "strong");
        core_mjs_["ɵɵtext"](3, "microzord");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](4, " has an ideomatic React wrapper which turns any React element into a child application. ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](5, "section")(6, "h2");
        core_mjs_["ɵɵtext"](7, "Package installation");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](8, "p");
        core_mjs_["ɵɵtext"](9, "Install the core package if you do not have it yet:");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](10, "code");
        core_mjs_["ɵɵtext"](11, "npm i @microzord/core");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](12, "p");
        core_mjs_["ɵɵtext"](13, "Install React package for ideomatic working with React (React 18 and later are supported):");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](14, "code");
        core_mjs_["ɵɵtext"](15, "npm i @microzord/react");
        core_mjs_["ɵɵelementEnd"]()();
        core_mjs_["ɵɵelementStart"](16, "section")(17, "h2");
        core_mjs_["ɵɵtext"](18, "What is next");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](19, "p");
        core_mjs_["ɵɵtext"](20, " The React package covers the child side: follow ");
        core_mjs_["ɵɵelementStart"](21, "a", 1);
        core_mjs_["ɵɵtext"](22, " React as a child ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](23, " to prepare your application to be inserted in another app. ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](24, "p");
        core_mjs_["ɵɵtext"](25, " To render other applications inside a React app, use the ");
        core_mjs_["ɵɵelementStart"](26, "a", 2);
        core_mjs_["ɵɵtext"](27, " core package ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](28, " API directly. ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelement"](29, "host-child-warning", 3);
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](30, "section")(31, "h2");
        core_mjs_["ɵɵtext"](32, "See also");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](33, "a", 4);
        core_mjs_["ɵɵtext"](34, " React library source code ");
        core_mjs_["ɵɵelementEnd"]()()();
      }
    },
    dependencies: [taiga_ui_core_components_link/* TuiLink */.Jc, taiga_ui_addon_doc_components/* TuiDocPage */.e3, host_child_warning_component/* HostChildWarningComponent */.y, router_mjs_.RouterLink],
    encapsulation: 2,
    changeDetection: 0
  });
  return ReactInstallationComponent;
})();
;// ./apps/demo/src/app/modules/react-installation/react-installation.module.ts







let ReactInstallationModule = /*#__PURE__*/(() => {
  var _ReactInstallationModule;
  class ReactInstallationModule {}
  _ReactInstallationModule = ReactInstallationModule;
  _ReactInstallationModule.ɵfac = function ReactInstallationModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReactInstallationModule)();
  };
  _ReactInstallationModule.ɵmod = /*@__PURE__*/core_mjs_["ɵɵdefineNgModule"]({
    type: _ReactInstallationModule
  });
  _ReactInstallationModule.ɵinj = /*@__PURE__*/core_mjs_["ɵɵdefineInjector"]({
    imports: [taiga_ui_addon_doc_components/* TuiDocAPI */.mh, taiga_ui_addon_doc_components/* TuiDocAPIItem */.sN, taiga_ui_addon_doc_components/* TuiDocCopy */.ye, taiga_ui_addon_doc_components/* TuiDocTab */.mg, taiga_ui_addon_doc_components/* TuiDocDemo */.aD, taiga_ui_addon_doc_components/* TuiDocCode */.MN, taiga_ui_addon_doc_components/* TuiDocExample */.FS, taiga_ui_addon_doc_components/* TuiDocPage */.e3, taiga_ui_addon_doc_components/* TuiDocNavigation */.pz, taiga_ui_addon_doc_components/* TuiDocMain */.gf, host_child_warning_module/* HostChildWarningModule */.T, router_mjs_.RouterModule.forChild([{
      path: '',
      component: ReactInstallationComponent
    }])]
  });
  return ReactInstallationModule;
})();

/***/ })

}]);