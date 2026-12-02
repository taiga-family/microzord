"use strict";
(self["webpackChunkdemo"] = self["webpackChunkdemo"] || []).push([[551],{

/***/ 4551:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  ReactChildModule: () => (/* binding */ ReactChildModule)
});

// EXTERNAL MODULE: consume shared module (default) @angular/router@=19.2.9 (strict) (singleton) (fallback: ./node_modules/@angular/router/fesm2022/router.mjs)
var router_mjs_ = __webpack_require__(3010);
// EXTERNAL MODULE: consume shared module (default) @angular/core@=19.2.9 (strict) (singleton) (fallback: ./node_modules/@angular/core/fesm2022/core.mjs)
var core_mjs_ = __webpack_require__(1316);
// EXTERNAL MODULE: ./node_modules/@taiga-ui/core/fesm2022/taiga-ui-core-components-link.mjs
var taiga_ui_core_components_link = __webpack_require__(4724);
// EXTERNAL MODULE: ./node_modules/@taiga-ui/addon-doc/fesm2022/taiga-ui-addon-doc-components.mjs + 101 modules
var taiga_ui_addon_doc_components = __webpack_require__(3358);
;// ./apps/demo/src/app/modules/react-child/react-child.component.ts




const CODE = `import {createApp} from '@microzord/react';
import {App} from './app';

export default createApp('my-remote-app', <App />);
`;
const EXPOSE_CODE = `// module-federation.config.js
module.exports = {
  name: 'remoteReact',
  exposes: {
    './remote-react-app': 'apps/remote-react/src/app/remote-react-app',
  },
};
`;
const WEBPACK_CODE = `module.exports = composePlugins(
  withNx(),
  withReact(),
  withModuleFederation(config, {
    dts: false,
    filename: 'remoteEntry.mjs',
    library: {type: 'module'},
    remoteType: 'module',
  }),
  (mergedConfig) => ({
    ...mergedConfig,
    experiments: {...(mergedConfig.experiments ?? {}), outputModule: true},
    output: {...mergedConfig.output, scriptType: 'module'},
  }),
);
`;
const HOST_CODE = `{
  name: 'remote-react',
  load: () => import('remote-react/remote-react-app').then((x) => x.default),
}`;
let ReactChildComponent = /*#__PURE__*/(() => {
  var _ReactChildComponent;
  class ReactChildComponent {
    constructor() {
      this.code = CODE;
      this.exposeCode = EXPOSE_CODE;
      this.webpackCode = WEBPACK_CODE;
      this.hostCode = HOST_CODE;
    }
  }
  _ReactChildComponent = ReactChildComponent;
  _ReactChildComponent.ɵfac = function ReactChildComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReactChildComponent)();
  };
  _ReactChildComponent.ɵcmp = /*@__PURE__*/core_mjs_["ɵɵdefineComponent"]({
    type: _ReactChildComponent,
    selectors: [["react-child"]],
    standalone: false,
    decls: 61,
    vars: 4,
    consts: [["header", "React Child"], ["routerLink", "/angular-host", "tuiLink", ""], ["routerLink", "/react-installation", "tuiLink", ""], ["filename", "my-remote-app.tsx", 3, "code"], ["filename", "module-federation.config.js", 3, "code"], ["filename", "webpack.config.js", 3, "code"], ["filename", "app.module.ts", 3, "code"], ["href", "https://github.com/taiga-family/microzord/tree/main/apps/remote-react", "target", "_blank", "tuiLink", ""], ["href", "https://github.com/taiga-family/microzord/tree/main/apps/host", "target", "_blank", "tuiLink", ""]],
    template: function ReactChildComponent_Template(rf, ctx) {
      if (rf & 1) {
        core_mjs_["ɵɵelementStart"](0, "tui-doc-page", 0)(1, "p");
        core_mjs_["ɵɵtext"](2, "Here you can read how to setup your application to be inserted into another app.");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](3, "p");
        core_mjs_["ɵɵtext"](4, " A React application can be hosted by any microzord host, for example an ");
        core_mjs_["ɵɵelementStart"](5, "a", 1);
        core_mjs_["ɵɵtext"](6, " Angular one ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](7, " . ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](8, "section")(9, "h2");
        core_mjs_["ɵɵtext"](10, "Installation");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](11, " See ");
        core_mjs_["ɵɵelementStart"](12, "a", 2);
        core_mjs_["ɵɵtext"](13, " React package installation ");
        core_mjs_["ɵɵelementEnd"]()();
        core_mjs_["ɵɵelementStart"](14, "section")(15, "h2");
        core_mjs_["ɵɵtext"](16, "Child application entry point");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](17, "p");
        core_mjs_["ɵɵtext"](18, " You should create file with an application and expose it via module federation. Microzord provides ");
        core_mjs_["ɵɵelementStart"](19, "code");
        core_mjs_["ɵɵtext"](20, "createApp");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](21, " helper which wraps a React element into a microzord child application. ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelement"](22, "tui-doc-code", 3);
        core_mjs_["ɵɵelementStart"](23, "p");
        core_mjs_["ɵɵtext"](24, " On bootstrap the element is rendered with ");
        core_mjs_["ɵɵelementStart"](25, "code");
        core_mjs_["ɵɵtext"](26, "react-dom/client");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](27, " into the container provided by the host, on destroy it is unmounted. Lifecycle hooks ( ");
        core_mjs_["ɵɵelementStart"](28, "code");
        core_mjs_["ɵɵtext"](29, "bootstrapped");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](30, " , ");
        core_mjs_["ɵɵelementStart"](31, "code");
        core_mjs_["ɵɵtext"](32, "destroyed");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](33, " ) are emitted as for children of other frameworks. ");
        core_mjs_["ɵɵelementEnd"]()();
        core_mjs_["ɵɵelementStart"](34, "section")(35, "h2");
        core_mjs_["ɵɵtext"](36, "Expose via module federation");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](37, "p");
        core_mjs_["ɵɵtext"](38, "Expose the file with your application so that a host can load it:");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelement"](39, "tui-doc-code", 4);
        core_mjs_["ɵɵelementStart"](40, "p");
        core_mjs_["ɵɵtext"](41, " If the host consumes remotes as ES modules (like an Angular app built by Nx module federation), make the remote emit an ESM entry: ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelement"](42, "tui-doc-code", 5);
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](43, "section")(44, "h2");
        core_mjs_["ɵɵtext"](45, "Register on the host");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](46, "p");
        core_mjs_["ɵɵtext"](47, "On the host side register the application with the same load function as for any other child:");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelement"](48, "tui-doc-code", 6);
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](49, "section")(50, "h2");
        core_mjs_["ɵɵtext"](51, "Examples");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](52, "ul")(53, "li")(54, "a", 7);
        core_mjs_["ɵɵtext"](55, " apps/remote-react ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](56, " \u2014 React child with a counter ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](57, "li")(58, "a", 8);
        core_mjs_["ɵɵtext"](59, " apps/host ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](60, " \u2014 an Angular host that registers React and Angular children side by side ");
        core_mjs_["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        core_mjs_["ɵɵadvance"](22);
        core_mjs_["ɵɵproperty"]("code", ctx.code);
        core_mjs_["ɵɵadvance"](17);
        core_mjs_["ɵɵproperty"]("code", ctx.exposeCode);
        core_mjs_["ɵɵadvance"](3);
        core_mjs_["ɵɵproperty"]("code", ctx.webpackCode);
        core_mjs_["ɵɵadvance"](6);
        core_mjs_["ɵɵproperty"]("code", ctx.hostCode);
      }
    },
    dependencies: [taiga_ui_core_components_link/* TuiLink */.Jc, taiga_ui_addon_doc_components/* TuiDocCode */.MN, taiga_ui_addon_doc_components/* TuiDocPage */.e3, router_mjs_.RouterLink],
    encapsulation: 2,
    changeDetection: 0
  });
  return ReactChildComponent;
})();
;// ./apps/demo/src/app/modules/react-child/react-child.module.ts






let ReactChildModule = /*#__PURE__*/(() => {
  var _ReactChildModule;
  class ReactChildModule {}
  _ReactChildModule = ReactChildModule;
  _ReactChildModule.ɵfac = function ReactChildModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReactChildModule)();
  };
  _ReactChildModule.ɵmod = /*@__PURE__*/core_mjs_["ɵɵdefineNgModule"]({
    type: _ReactChildModule
  });
  _ReactChildModule.ɵinj = /*@__PURE__*/core_mjs_["ɵɵdefineInjector"]({
    imports: [taiga_ui_addon_doc_components/* TuiDocAPI */.mh, taiga_ui_addon_doc_components/* TuiDocAPIItem */.sN, taiga_ui_addon_doc_components/* TuiDocCopy */.ye, taiga_ui_addon_doc_components/* TuiDocTab */.mg, taiga_ui_addon_doc_components/* TuiDocDemo */.aD, taiga_ui_addon_doc_components/* TuiDocCode */.MN, taiga_ui_addon_doc_components/* TuiDocExample */.FS, taiga_ui_addon_doc_components/* TuiDocPage */.e3, taiga_ui_addon_doc_components/* TuiDocNavigation */.pz, taiga_ui_addon_doc_components/* TuiDocMain */.gf, router_mjs_.RouterModule.forChild([{
      path: '',
      component: ReactChildComponent
    }])]
  });
  return ReactChildModule;
})();

/***/ })

}]);