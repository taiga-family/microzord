"use strict";
(self["webpackChunkdemo"] = self["webpackChunkdemo"] || []).push([[685],{

/***/ 685:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  AngularChildModule: () => (/* binding */ AngularChildModule)
});

// EXTERNAL MODULE: consume shared module (default) @angular/router@=19.2.9 (strict) (singleton) (fallback: ./node_modules/@angular/router/fesm2022/router.mjs)
var router_mjs_ = __webpack_require__(3010);
// EXTERNAL MODULE: consume shared module (default) @angular/core@=19.2.9 (strict) (singleton) (fallback: ./node_modules/@angular/core/fesm2022/core.mjs)
var core_mjs_ = __webpack_require__(1316);
// EXTERNAL MODULE: ./node_modules/@taiga-ui/core/fesm2022/taiga-ui-core-components-link.mjs
var taiga_ui_core_components_link = __webpack_require__(4724);
// EXTERNAL MODULE: ./node_modules/@taiga-ui/addon-doc/fesm2022/taiga-ui-addon-doc-components.mjs + 101 modules
var taiga_ui_addon_doc_components = __webpack_require__(3358);
;// ./apps/demo/src/app/modules/angular-child/angular-child.component.ts




const CODE = `import {createApp} from '@microzord/angular/child';
import {platformBrowser} from '@angular/platform-browser';
import {AppModule} from './app.module';

export const myRemoteApp = createApp(
  opts => platformBrowser().bootstrapModule(AppModule, opts),
  'my-remote-app',
);
`;
const STANDALONE_CODE = `import {provideRouter} from '@angular/router';
import {createStandaloneApp} from '@microzord/angular/child';
import {AppComponent} from './app.component';

export const myRemoteApp = createStandaloneApp(AppComponent, 'my-remote-app', [
  provideRouter([]),
]);
`;
const ZONELESS_CODE = `import {provideExperimentalZonelessChangeDetection} from '@angular/core';
import {provideRouter} from '@angular/router';
import {createStandaloneApp} from '@microzord/angular/child';
import {AppComponent} from './app.component';

export const myRemoteApp = createStandaloneApp(AppComponent, 'my-remote-app', [
  provideRouter([]),
  provideExperimentalZonelessChangeDetection(),
]);
`;
const EXPOSE_CODE = `// module-federation.config.js
module.exports = {
  name: 'my-remote-app',
  exposes: {
    './my-remote-app': 'apps/my-remote-app/src/app/my-remote-app.ts',
  },
};
`;
const MODULE_CODE = `export {RemoteModule} from './remote.module';
`;
const MODULE_HOST_CODE = `MicrozordHostModule.register({
  modules: [
    {
      name: 'remote-module',
      load: () => import('my-remote-app/remote-module').then((m) => m.RemoteModule),
    },
  ],
})`;
const MODULE_TEMPLATE_CODE = '<ng-container [microzordNgModule]="moduleName" />';
let AngularChildComponent = /*#__PURE__*/(() => {
  var _AngularChildComponent;
  class AngularChildComponent {
    constructor() {
      this.code = CODE;
      this.exposeCode = EXPOSE_CODE;
      this.moduleCode = MODULE_CODE;
      this.moduleHostCode = MODULE_HOST_CODE;
      this.moduleTemplateCode = MODULE_TEMPLATE_CODE;
      this.standaloneCode = STANDALONE_CODE;
      this.zonelessCode = ZONELESS_CODE;
    }
  }
  _AngularChildComponent = AngularChildComponent;
  _AngularChildComponent.ɵfac = function AngularChildComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AngularChildComponent)();
  };
  _AngularChildComponent.ɵcmp = /*@__PURE__*/core_mjs_["ɵɵdefineComponent"]({
    type: _AngularChildComponent,
    selectors: [["angular-child"]],
    standalone: false,
    decls: 118,
    vars: 7,
    consts: [["header", "Angular Child"], ["routerLink", "/angular-host", "tuiLink", ""], ["routerLink", "/angular-installation", "tuiLink", ""], ["filename", "my-remote-app.ts", 3, "code"], ["filename", "module-federation.config.js", 3, "code"], ["filename", "my-zoneless-remote-app.ts", 3, "code"], ["appearance", "warning", "size", "m", "tuiNotification", "", 1, "tui-space_top-4"], ["filename", "remote-module.ts", 3, "code"], ["filename", "app.module.ts", 3, "code"], ["filename", "some.component.html", 3, "code"], ["href", "https://github.com/taiga-family/microzord/tree/main/apps/remote", "target", "_blank", "tuiLink", ""], ["href", "https://github.com/taiga-family/microzord/tree/main/apps/remote-standalone", "target", "_blank", "tuiLink", ""], ["href", "https://github.com/taiga-family/microzord/tree/main/apps/remote-standalone-zoneless", "target", "_blank", "tuiLink", ""], ["href", "https://github.com/taiga-family/microzord/tree/main/apps/host", "target", "_blank", "tuiLink", ""]],
    template: function AngularChildComponent_Template(rf, ctx) {
      if (rf & 1) {
        core_mjs_["ɵɵelementStart"](0, "tui-doc-page", 0)(1, "p");
        core_mjs_["ɵɵtext"](2, "Here you can read how to setup your application to be inserted into another app.");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](3, "p");
        core_mjs_["ɵɵtext"](4, " If you want to make your Angular application a host of other applications, see ");
        core_mjs_["ɵɵelementStart"](5, "a", 1);
        core_mjs_["ɵɵtext"](6, " Angular as a host ");
        core_mjs_["ɵɵelementEnd"]()();
        core_mjs_["ɵɵelementStart"](7, "section")(8, "h2");
        core_mjs_["ɵɵtext"](9, "Installation");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](10, " See ");
        core_mjs_["ɵɵelementStart"](11, "a", 2);
        core_mjs_["ɵɵtext"](12, " Angular package installation ");
        core_mjs_["ɵɵelementEnd"]()();
        core_mjs_["ɵɵelementStart"](13, "section")(14, "h2");
        core_mjs_["ɵɵtext"](15, "Child application entry point");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](16, "p");
        core_mjs_["ɵɵtext"](17, " You should create file with an application and expose it via module federation. Microzord provides ");
        core_mjs_["ɵɵelementStart"](18, "code");
        core_mjs_["ɵɵtext"](19, "createApp");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](20, " helper to convert your application to microzord child application. ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelement"](21, "tui-doc-code", 3);
        core_mjs_["ɵɵelementStart"](22, "p");
        core_mjs_["ɵɵtext"](23, " Now you can build your application as usual and dist folder of your app will contain ");
        core_mjs_["ɵɵelementStart"](24, "strong");
        core_mjs_["ɵɵtext"](25, "microzord.json");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](26, " assets map. ");
        core_mjs_["ɵɵelementEnd"]()();
        core_mjs_["ɵɵelementStart"](27, "section")(28, "h2");
        core_mjs_["ɵɵtext"](29, "Expose via module federation");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](30, "p");
        core_mjs_["ɵɵtext"](31, "Expose the file with your application so that a host can load it:");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelement"](32, "tui-doc-code", 4);
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](33, "section")(34, "h2");
        core_mjs_["ɵɵtext"](35, "Standalone approach");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](36, "p");
        core_mjs_["ɵɵtext"](37, " If your application is built with standalone components, you can skip root modules entirely: pass your root component to the ");
        core_mjs_["ɵɵelementStart"](38, "code");
        core_mjs_["ɵɵtext"](39, "createStandaloneApp");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](40, " helper instead of converting an ");
        core_mjs_["ɵɵelementStart"](41, "code");
        core_mjs_["ɵɵtext"](42, "NgModule");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](43, " with ");
        core_mjs_["ɵɵelementStart"](44, "code");
        core_mjs_["ɵɵtext"](45, "createApp");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](46, " . ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelement"](47, "tui-doc-code", 3);
        core_mjs_["ɵɵelementStart"](48, "p");
        core_mjs_["ɵɵtext"](49, " The helper accepts the root component, its selector and optional providers which are used during ");
        core_mjs_["ɵɵelementStart"](50, "code");
        core_mjs_["ɵɵtext"](51, "bootstrapApplication()");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](52, " : a router, change detection configuration, anything else your app needs. From the host point of view both helpers are interchangeable, so a host can register module-based and standalone children side by side. ");
        core_mjs_["ɵɵelementEnd"]()();
        core_mjs_["ɵɵelementStart"](53, "section")(54, "h2");
        core_mjs_["ɵɵtext"](55, "Zoneless change detection");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](56, "p");
        core_mjs_["ɵɵtext"](57, " A standalone child can work without zone.js at all: add ");
        core_mjs_["ɵɵelementStart"](58, "code");
        core_mjs_["ɵɵtext"](59, "provideExperimentalZonelessChangeDetection()");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](60, " to the providers and drop the zone.js polyfill from the child build. ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelement"](61, "tui-doc-code", 5);
        core_mjs_["ɵɵelementStart"](62, "p");
        core_mjs_["ɵɵtext"](63, " Such a child schedules its own change detection via ");
        core_mjs_["ɵɵelementStart"](64, "code");
        core_mjs_["ɵɵtext"](65, "ApplicationRef");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](66, " , so it coexists with a host that still uses zone.js. ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](67, "div", 6);
        core_mjs_["ɵɵtext"](68, " Zoneless change detection reacts to signals, ");
        core_mjs_["ɵɵelementStart"](69, "code");
        core_mjs_["ɵɵtext"](70, "markForCheck()");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](71, " and scheduled ");
        core_mjs_["ɵɵelementStart"](72, "code");
        core_mjs_["ɵɵtext"](73, "ApplicationRef.tick()");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](74, " calls. Plain asynchronous state updates won't re-render the view unless you touch one of these. ");
        core_mjs_["ɵɵelementEnd"]()();
        core_mjs_["ɵɵelementStart"](75, "section")(76, "h2");
        core_mjs_["ɵɵtext"](77, "Lazy modules");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](78, "p");
        core_mjs_["ɵɵtext"](79, " Besides a full application a child can expose a plain Angular module: a lighter fragment that is created inside the host application itself, so it uses the host dependency injection, zone and change detection without a separate bootstrap. ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](80, "p");
        core_mjs_["ɵɵtext"](81, "Expose a file that exports the module:");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelement"](82, "tui-doc-code", 7);
        core_mjs_["ɵɵelementStart"](83, "p");
        core_mjs_["ɵɵtext"](84, " On the host register it in the ");
        core_mjs_["ɵɵelementStart"](85, "code");
        core_mjs_["ɵɵtext"](86, "modules");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](87, " list of ");
        core_mjs_["ɵɵelementStart"](88, "code");
        core_mjs_["ɵɵtext"](89, "MicrozordHostModule.register()");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](90, " and render with the ");
        core_mjs_["ɵɵelementStart"](91, "code");
        core_mjs_["ɵɵtext"](92, "[microzordNgModule]");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](93, " directive. Its input is the registration name and it is reactive, so modules can be swapped at runtime: ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelement"](94, "tui-doc-code", 8)(95, "tui-doc-code", 9);
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](96, "section")(97, "h2");
        core_mjs_["ɵɵtext"](98, "Examples");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](99, "ul")(100, "li")(101, "a", 10);
        core_mjs_["ɵɵtext"](102, " apps/remote ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](103, " \u2014 module-based child with a lazy module and an app ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](104, "li")(105, "a", 11);
        core_mjs_["ɵɵtext"](106, " apps/remote-standalone ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](107, " \u2014 standalone child bootstrapped with ");
        core_mjs_["ɵɵelementStart"](108, "code");
        core_mjs_["ɵɵtext"](109, "createStandaloneApp");
        core_mjs_["ɵɵelementEnd"]()();
        core_mjs_["ɵɵelementStart"](110, "li")(111, "a", 12);
        core_mjs_["ɵɵtext"](112, " apps/remote-standalone-zoneless ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](113, " \u2014 the same child without zone.js ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵelementStart"](114, "li")(115, "a", 13);
        core_mjs_["ɵɵtext"](116, " apps/host ");
        core_mjs_["ɵɵelementEnd"]();
        core_mjs_["ɵɵtext"](117, " \u2014 a host that registers all sample children at once ");
        core_mjs_["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        core_mjs_["ɵɵadvance"](21);
        core_mjs_["ɵɵproperty"]("code", ctx.code);
        core_mjs_["ɵɵadvance"](11);
        core_mjs_["ɵɵproperty"]("code", ctx.exposeCode);
        core_mjs_["ɵɵadvance"](15);
        core_mjs_["ɵɵproperty"]("code", ctx.standaloneCode);
        core_mjs_["ɵɵadvance"](14);
        core_mjs_["ɵɵproperty"]("code", ctx.zonelessCode);
        core_mjs_["ɵɵadvance"](21);
        core_mjs_["ɵɵproperty"]("code", ctx.moduleCode);
        core_mjs_["ɵɵadvance"](12);
        core_mjs_["ɵɵproperty"]("code", ctx.moduleHostCode);
        core_mjs_["ɵɵadvance"]();
        core_mjs_["ɵɵproperty"]("code", ctx.moduleTemplateCode);
      }
    },
    dependencies: [taiga_ui_core_components_link/* TuiLink */.Jc, taiga_ui_addon_doc_components/* TuiDocCode */.MN, taiga_ui_addon_doc_components/* TuiDocPage */.e3, router_mjs_.RouterLink],
    encapsulation: 2,
    changeDetection: 0
  });
  return AngularChildComponent;
})();
;// ./apps/demo/src/app/modules/angular-child/angular-child.module.ts






let AngularChildModule = /*#__PURE__*/(() => {
  var _AngularChildModule;
  class AngularChildModule {}
  _AngularChildModule = AngularChildModule;
  _AngularChildModule.ɵfac = function AngularChildModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AngularChildModule)();
  };
  _AngularChildModule.ɵmod = /*@__PURE__*/core_mjs_["ɵɵdefineNgModule"]({
    type: _AngularChildModule
  });
  _AngularChildModule.ɵinj = /*@__PURE__*/core_mjs_["ɵɵdefineInjector"]({
    imports: [taiga_ui_addon_doc_components/* TuiDocAPI */.mh, taiga_ui_addon_doc_components/* TuiDocAPIItem */.sN, taiga_ui_addon_doc_components/* TuiDocCopy */.ye, taiga_ui_addon_doc_components/* TuiDocTab */.mg, taiga_ui_addon_doc_components/* TuiDocDemo */.aD, taiga_ui_addon_doc_components/* TuiDocCode */.MN, taiga_ui_addon_doc_components/* TuiDocExample */.FS, taiga_ui_addon_doc_components/* TuiDocPage */.e3, taiga_ui_addon_doc_components/* TuiDocNavigation */.pz, taiga_ui_addon_doc_components/* TuiDocMain */.gf, router_mjs_.RouterModule.forChild([{
      path: '',
      component: AngularChildComponent
    }])]
  });
  return AngularChildModule;
})();

/***/ })

}]);