import * as i0 from "@angular/core";
import { ChangeDetectionStrategy, Component, Directive, ElementRef, EventEmitter, HostListener, Inject, Injectable, Input, NgModule, Output, PLATFORM_ID, Renderer2, ViewChild, ViewChildren, ViewEncapsulation, signal } from "@angular/core";
import { BehaviorSubject, Subject, Subscription, takeUntil } from "rxjs";
import * as i1 from "@angular/common";
import { AsyncPipe, CommonModule, DOCUMENT, isPlatformBrowser } from "@angular/common";
import * as i2 from "@angular/forms";
import { FormsModule } from "@angular/forms";
var WeissAccessibilityCenterService = class WeissAccessibilityCenterService {
	document;
	platformId;
	isBrowser;
	weissAccessibilityThemes = [
		{
			name: "Default light",
			value: "default"
		},
		{
			name: "Default dark",
			value: "dynamic-dark"
		},
		{
			name: "High contrast",
			value: "high-contrast"
		},
		{
			name: "Monochrome",
			value: "monochrome"
		}
	];
	weissAccessibilityFontSizes = [
		{
			name: "Decrease to 85%",
			value: "smaller"
		},
		{
			name: "Default at 100%",
			value: "default"
		},
		{
			name: "Increase to 125%",
			value: "large"
		},
		{
			name: "Increase to 150%",
			value: "larger"
		},
		{
			name: "Increase to 200%",
			value: "largest"
		}
	];
	weissAccessibilitySpacing = [
		{
			name: "Compact spacing",
			value: "compact"
		},
		{
			name: "Cozy spacing",
			value: "default"
		},
		{
			name: "Comfort spacing",
			value: "comfort"
		},
		{
			name: "Extra-comfort spacing",
			value: "extra-comfort"
		}
	];
	weissAccessibilityLayouts = [{
		name: "Default layout",
		value: "default"
	}, {
		name: "Single column",
		value: "mobile"
	}];
	weissAccessibilityLanguages = [
		{
			name: "العربية",
			value: "ar"
		},
		{
			name: "中文",
			value: "zh-CN"
		},
		{
			name: "English",
			value: "en"
		},
		{
			name: "Español",
			value: "es"
		},
		{
			name: "Français",
			value: "fr"
		},
		{
			name: "Русский",
			value: "ru"
		}
	];
	defaultWeissAccessibilitySettings = {
		fontSize: "default",
		theme: "default",
		spacing: "default",
		language: "en",
		layout: "default"
	};
	defaultId = "weiss-accessibility-center";
	targetIdSubject = new BehaviorSubject(this.defaultId);
	targetId$ = this.targetIdSubject.asObservable();
	setTargetId(id) {
		this.targetIdSubject.next(id || this.defaultId);
	}
	accessibilitySettingsSubject;
	weissAccessibilitySettings$;
	target = null;
	showWeissAccessibilityCenter = new BehaviorSubject(false);
	showWeissAccessibilityCenter$ = this.showWeissAccessibilityCenter.asObservable();
	toggleWeissAccessibilityCenter(targetElement, forceClose = false) {
		if (forceClose) this.showWeissAccessibilityCenter.next(false);
		else this.showWeissAccessibilityCenter.next(!this.showWeissAccessibilityCenter.value);
		if (targetElement) this.target = targetElement.closest("button, [tabindex]") || targetElement;
		if (!this.target) this.target = this.document.getElementById("weiss-a11y-toggle");
		if (!this.showWeissAccessibilityCenter.value) {
			if (this.target) {
				this.target.focus();
				this.target = null;
			}
		}
	}
	constructor(document, platformId) {
		this.document = document;
		this.platformId = platformId;
		this.isBrowser = isPlatformBrowser(this.platformId);
		const savedSettings = this.getSavedSettings();
		this.accessibilitySettingsSubject = new BehaviorSubject(savedSettings);
		this.weissAccessibilitySettings$ = this.accessibilitySettingsSubject.asObservable();
		this.applySettings(savedSettings);
	}
	updateSettings(newSettings) {
		const updatedSettings = {
			...this.accessibilitySettingsSubject.value,
			...newSettings
		};
		this.accessibilitySettingsSubject.next(updatedSettings);
		if (this.isBrowser) try {
			localStorage.setItem("weiss-accessibility-settings", JSON.stringify(updatedSettings));
		} catch {}
		this.applySettings(updatedSettings);
	}
	getCurrentSettings() {
		return this.accessibilitySettingsSubject.value;
	}
	getSavedSettings() {
		this.defaultWeissAccessibilitySettings.language = this.getSupportedLanguage();
		if (!this.isBrowser) return this.defaultWeissAccessibilitySettings;
		try {
			const savedSettings = JSON.parse(localStorage.getItem("weiss-accessibility-settings") || "null");
			return savedSettings ? {
				...this.defaultWeissAccessibilitySettings,
				...savedSettings
			} : this.defaultWeissAccessibilitySettings;
		} catch {
			return this.defaultWeissAccessibilitySettings;
		}
	}
	applySettings(settings) {
		const root = this.document.documentElement;
		root.setAttribute("data-weiss-accessibility-font-size", settings.fontSize);
		root.setAttribute("data-weiss-accessibility-theme", settings.theme);
		root.setAttribute("data-weiss-accessibility-spacing", settings.spacing);
		root.setAttribute("data-weiss-accessibility-language", settings.language);
		root.setAttribute("data-weiss-accessibility-layout", settings.layout);
	}
	resetSettings(onlyThese = []) {
		if (onlyThese.length === 0) this.updateSettings(this.defaultWeissAccessibilitySettings);
		else {
			const resetSettings = {};
			onlyThese.forEach((setting) => {
				resetSettings[setting] = this.defaultWeissAccessibilitySettings[setting];
			});
			this.updateSettings(resetSettings);
		}
	}
	getBrowserLanguage() {
		if (this.isBrowser) {
			const language = navigator.language || navigator.languages[0];
			return this.normalizeLanguageCode(language);
		}
		return "en";
	}
	normalizeLanguageCode(languageCode) {
		return languageCode.split("-")[0];
	}
	getSupportedLanguage() {
		const browserLanguage = this.getBrowserLanguage();
		const foundLanguage = this.weissAccessibilityLanguages.find((lang) => lang.value === browserLanguage);
		if (foundLanguage) return foundLanguage.value;
		return "en";
	}
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.3.4",
		ngImport: i0,
		type: WeissAccessibilityCenterService,
		deps: [{ token: DOCUMENT }, { token: PLATFORM_ID }],
		target: i0.ɵɵFactoryTarget.Injectable
	});
	static ɵprov = i0.ɵɵngDeclareInjectable({
		minVersion: "12.0.0",
		version: "22.3.4",
		ngImport: i0,
		type: WeissAccessibilityCenterService,
		providedIn: "root"
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.3.4",
	ngImport: i0,
	type: WeissAccessibilityCenterService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => [{
		type: Document,
		decorators: [{
			type: Inject,
			args: [DOCUMENT]
		}]
	}, {
		type: Object,
		decorators: [{
			type: Inject,
			args: [PLATFORM_ID]
		}]
	}]
});
var PanelComponent = class PanelComponent {
	weissAccessibilityCenterService;
	data;
	closeLabel;
	resetAllLabel;
	resetStatusMessage;
	statusMessageChange = new EventEmitter();
	panelContent;
	accordionButtons;
	multiSelectable = false;
	ngOnChanges(changes) {
		if (!changes["data"]) return;
		this.multiSelectable = this.data?.multiSelectableAccordions ?? false;
		this.moduleKeys = Object.keys(this.data?.modules ?? {});
		const previous = this.expand;
		this.expand = {};
		let hasOpenSection = false;
		for (const key of this.moduleKeys) {
			this.expand[key] = !!previous[key] && (this.multiSelectable || !hasOpenSection);
			if (this.expand[key]) hasOpenSection = true;
		}
	}
	scrollElementIntoView(element) {
		element.scrollIntoView({
			behavior: "smooth",
			block: "center"
		});
	}
	handleKeyboardEvent(event, sectionId) {
		if (event.key === "Enter" || event.key === " ") setTimeout(() => {
			const contentElement = document.getElementById(sectionId);
			if (contentElement && !contentElement.hidden) this.scrollElementIntoView(contentElement);
		}, 0);
	}
	moduleKeys = [];
	expand = {};
	constructor(weissAccessibilityCenterService) {
		this.weissAccessibilityCenterService = weissAccessibilityCenterService;
	}
	close() {
		this.weissAccessibilityCenterService.toggleWeissAccessibilityCenter(null, true);
	}
	onAccordionClick(event, module) {
		event.stopPropagation();
		this.toggleSection(module);
	}
	toggleSection(module) {
		const shouldExpand = !this.expand[module];
		if (!this.multiSelectable) this.moduleKeys.forEach((key) => {
			this.expand[key] = false;
		});
		this.expand[module] = shouldExpand;
	}
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.3.4",
		ngImport: i0,
		type: PanelComponent,
		deps: [{ token: WeissAccessibilityCenterService }],
		target: i0.ɵɵFactoryTarget.Component
	});
	static ɵcmp = i0.ɵɵngDeclareComponent({
		minVersion: "17.0.0",
		version: "22.3.4",
		type: PanelComponent,
		isStandalone: true,
		selector: "weiss-accessibility-panel",
		inputs: {
			data: "data",
			closeLabel: "closeLabel",
			resetAllLabel: "resetAllLabel",
			resetStatusMessage: "resetStatusMessage"
		},
		outputs: { statusMessageChange: "statusMessageChange" },
		viewQueries: [{
			propertyName: "panelContent",
			first: true,
			predicate: ["accessibilityPanel"],
			descendants: true
		}, {
			propertyName: "accordionButtons",
			predicate: ["accordionButton"],
			descendants: true
		}],
		usesOnChanges: true,
		ngImport: i0,
		template: "<section class=\"weiss-accessibility-center-panel\" [ngClass]=\"{'weiss-accessibility-center-panel--right': data?.position === 'end' || data?.position === 'right', 'weiss-accessibility-center-panel--left': data?.position === 'start' || data?.position === 'left'}\">\n  <div class=\"weiss-accessibility-center-panel__header display-flex flex-column\">\n    <div class=\"display-flex flex-align-start gap-1 flex-justify\">\n      <h2 id=\"accessibilityCenterTitle\" class=\"margin-0\" tabindex=\"-1\" data-weiss-initial-focus=\"true\">\n        {{data?.title}}\n      </h2>\n      <button type=\"button\" class=\"usa-button usa-button--unstyled width-auto text-no-underline margin-left-auto\"\n        #closeButton (click)=\"close()\">\n        {{ closeLabel || 'Close' }}\n        <svg xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\" width=\"24\" height=\"24\"\n          viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"\n          stroke-linejoin=\"round\" class=\"icon icon-tabler icons-tabler-outline icon-tabler-x\">\n          <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n          <path d=\"M18 6l-12 12\" />\n          <path d=\"M6 6l12 12\" />\n        </svg>\n      </button>\n    </div>\n    <p>{{data?.description}}</p>\n  </div>\n  <div #accessibilityPanel class=\"display-flex flex-1 overflow-auto flex-column weiss-accessibility-center-panel__content\">\n    <div class=\"display-flex flex-column gap-1 usa-accordion usa-accordion--bordered\" [ngClass]=\"{'usa-accordion--multiselectable': multiSelectable}\" role=\"list\" [attr.data-allow-multiple]=\"multiSelectable ? '' : null\">\n      @if (data?.modules?.fontSize) {\n        <span role=\"listitem\">\n          <h3 class=\"usa-accordion__heading\">\n            <button type=\"button\" #accordionButton class=\"usa-accordion__button display-flex flex-align-center gap-1\"\n              aria-controls=\"accessibilityText\" [attr.aria-expanded]=\"expand['fontSize']\"\n              (click)=\"onAccordionClick($event, 'fontSize')\" (keydown)=\"handleKeyboardEvent($event, 'accessibilityText')\">\n              <svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"\n                class=\"icon\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" stroke-width=\"2.25\"\n                stroke=\"currentColor\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n                <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n                <path d=\"M3 7v-2h13v2\" />\n                <path d=\"M10 5v14\" />\n                <path d=\"M12 19h-4\" />\n                <path d=\"M15 13v-1h6v1\" />\n                <path d=\"M18 12v7\" />\n                <path d=\"M17 19h2\" />\n              </svg>\n              {{data?.modules?.fontSize?.title}}\n            </button>\n          </h3>\n          <div id=\"accessibilityText\" class=\"usa-accordion__content usa-prose\" [hidden]=\"!expand['fontSize']\">\n            <form>\n              <fieldset class=\"usa-fieldset usa-prose display-flex flex-column gap-05 usa-prose\">\n                <legend class=\"usa-legend margin-top-0 margin-bottom-2\">\n                  {{data?.modules?.fontSize?.description}}\n                </legend>\n                @for (item of data?.modules?.fontSize?.data; track item) {\n                  <div class=\"usa-radio margin-top-0\">\n                    <input class=\"usa-radio__input usa-radio__input--tile\"\n                      id=\"accessibility-font-size-{{item.value}}\" type=\"radio\"\n                      #radioInput\n                      name=\"accessibility-font-size\"\n                      [ngModel]=\"(weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.fontSize\"\n                      (ngModelChange)=\"weissAccessibilityCenterService.updateSettings({ fontSize: $any($event) })\"\n                      [value]=\"item.value\" />\n                    <label class=\"usa-radio__label\"\n                    for=\"accessibility-font-size-{{item.value}}\">{{item.name}}</label>\n                  </div>\n                }\n              </fieldset>\n            </form>\n          </div>\n        </span>\n      }\n      @if (data?.modules?.spacing) {\n        <span role=\"listitem\">\n          <h3 class=\"usa-accordion__heading\">\n            <button type=\"button\" #accordionButton class=\"usa-accordion__button display-flex flex-align-center gap-1\"\n              aria-controls=\"accessibilitySpacing\" [attr.aria-expanded]=\"expand['spacing']\"\n              (click)=\"onAccordionClick($event, 'spacing')\" (keydown)=\"handleKeyboardEvent($event, 'accessibilitySpacing')\">\n              <svg  aria-hidden=\"true\"  xmlns=\"http://www.w3.org/2000/svg\"  width=\"24\"  height=\"24\"  viewBox=\"0 0 24 24\"  fill=\"none\"  stroke=\"currentColor\"  stroke-width=\"2\"  stroke-linecap=\"round\"  stroke-linejoin=\"round\"  class=\"icon\"><path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\"/><path d=\"M8 7l4 -4l4 4\" /><path d=\"M8 17l4 4l4 -4\" /><path d=\"M12 3l0 18\" /></svg>\n              {{data?.modules?.spacing?.title}}\n            </button>\n          </h3>\n          <div id=\"accessibilitySpacing\" class=\"usa-accordion__content usa-prose\" [hidden]=\"!expand['spacing']\">\n            <form>\n              <fieldset class=\"usa-fieldset usa-prose display-flex flex-column gap-05 usa-prose\">\n                <legend class=\"usa-legend margin-top-0 margin-bottom-2\">\n                  {{data?.modules?.spacing?.description}}\n                </legend>\n                @for (item of data?.modules?.spacing?.data; track item) {\n                  <div class=\"usa-radio margin-top-0\">\n                    <input class=\"usa-radio__input usa-radio__input--tile\"\n                      id=\"accessibility-spacing-{{item.value}}\" type=\"radio\"\n                      #radioInput\n                      name=\"accessibility-spacing\"\n                      [ngModel]=\"(weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.spacing\"\n                      (ngModelChange)=\"weissAccessibilityCenterService.updateSettings({ spacing: $any($event) })\"\n                      [value]=\"item.value\" />\n                    <label class=\"usa-radio__label\"\n                    for=\"accessibility-spacing-{{item.value}}\">{{item.name}}</label>\n                  </div>\n                }\n              </fieldset>\n            </form>\n          </div>\n        </span>\n      }\n      @if (data?.modules?.theme) {\n        <span role=\"listitem\">\n          <h3 class=\"usa-accordion__heading\">\n            <button type=\"button\" #accordionButton class=\"usa-accordion__button display-flex flex-align-center gap-1\" aria-controls=\"accessibilityTheme\" [attr.aria-expanded]=\"expand['theme']\" (click)=\"onAccordionClick($event, 'theme')\" (keydown)=\"handleKeyboardEvent($event, 'accessibilityTheme')\">\n              <svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"\n                class=\"icon\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" stroke-width=\"2.25\"\n              stroke=\"currentColor\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\"/><path d=\"M19 3h-4a2 2 0 0 0 -2 2v12a4 4 0 0 0 8 0v-12a2 2 0 0 0 -2 -2\" /><path d=\"M13 7.35l-2 -2a2 2 0 0 0 -2.828 0l-2.828 2.828a2 2 0 0 0 0 2.828l9 9\" /><path d=\"M7.3 13h-2.3a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h12\" /><path d=\"M17 17l0 .01\" /></svg>\n              {{data?.modules?.theme?.title}}\n            </button>\n          </h3>\n          <div id=\"accessibilityTheme\" [hidden]=\"!expand['theme']\" class=\"usa-accordion__content usa-prose\">\n            <form>\n              <fieldset class=\"usa-fieldset usa-prose display-flex flex-column gap-05 usa-prose\">\n                <legend class=\"usa-legend margin-top-0 margin-bottom-2\">\n                  {{data?.modules?.theme?.description}}\n                </legend>\n                @for (item of data?.modules?.theme?.data; track item) {\n                  <div class=\"usa-radio margin-top-0\">\n                    <input class=\"usa-radio__input usa-radio__input--tile\"\n                      id=\"accessibility-theme-{{item.value}}\" type=\"radio\" name=\"accessibility-theme\"\n                      #radioInput\n                      [ngModel]=\"(weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.theme\"\n                      (ngModelChange)=\"weissAccessibilityCenterService.updateSettings({ theme: $any($event) })\"\n                      [value]=\"item.value\" />\n                    <label class=\"usa-radio__label\"\n                    for=\"accessibility-theme-{{item.value}}\">{{item.name}}</label>\n                  </div>\n                }\n              </fieldset>\n            </form>\n          </div>\n        </span>\n      }\n      @if (data?.modules?.layout) {\n        <span role=\"listitem\">\n          <h3 class=\"usa-accordion__heading\">\n            <button type=\"button\" #accordionButton class=\"usa-accordion__button display-flex flex-align-center gap-1\"\n              aria-controls=\"accessibilityLayout\" [attr.aria-expanded]=\"expand['layout']\"\n              (click)=\"onAccordionClick($event, 'layout')\" (keydown)=\"handleKeyboardEvent($event, 'accessibilityLayout')\">\n              <svg  aria-hidden=\"true\"  xmlns=\"http://www.w3.org/2000/svg\"  width=\"24\"  height=\"24\"  viewBox=\"0 0 24 24\"  fill=\"none\"  stroke=\"currentColor\"  stroke-width=\"2\"  stroke-linecap=\"round\"  stroke-linejoin=\"round\"  class=\"icon\"><path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\"/><path d=\"M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z\" /><path d=\"M12 4l0 16\" /></svg>\n              {{data?.modules?.layout?.title}}\n            </button>\n          </h3>\n          <div id=\"accessibilityLayout\" [hidden]=\"!expand['layout']\" class=\"usa-accordion__content usa-prose\">\n            <form>\n              <fieldset class=\"usa-fieldset usa-prose display-flex flex-column gap-05 usa-prose\">\n                <legend class=\"usa-legend margin-top-0 margin-bottom-2\">\n                  {{data?.modules?.layout?.description}}\n                </legend>\n                @for (item of data?.modules?.layout?.data; track item) {\n                  <div class=\"usa-radio margin-top-0\">\n                    <input class=\"usa-radio__input usa-radio__input--tile\"\n                      id=\"accessibility-layout-{{item.value}}\" type=\"radio\" name=\"accessibility-layout\"\n                      #radioInput\n                      [ngModel]=\"(weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.layout\"\n                      (ngModelChange)=\"weissAccessibilityCenterService.updateSettings({ layout: $any($event) })\"\n                      [value]=\"item.value\" />\n                    <label class=\"usa-radio__label\"\n                    for=\"accessibility-layout-{{item.value}}\">{{item.name}}</label>\n                  </div>\n                }\n              </fieldset>\n            </form>\n          </div>\n        </span>\n      }\n    </div>\n  </div>\n  <div class=\"display-flex margin-top-2 gap-2 padding-x-2 padding-bottom-2\">\n    <button type=\"button\" class=\"usa-button usa-button--unstyled\"\n    (click)=\"weissAccessibilityCenterService.resetSettings(moduleKeys); statusMessageChange.emit(resetStatusMessage)\">{{ resetAllLabel || 'Reset all settings' }}</button>\n    <button type=\"button\" class=\"usa-button usa-button--unstyled\" (click)=\"close()\">{{ closeLabel || 'Close' }}</button>\n  </div>\n",
		styles: [":root{--weiss-accessibility-panel-background: var(--usa-base-lightest);--weiss-accessibility-panel-border-color: var(--usa-border-color-lighter);--weiss-accessibility-panel-border-width: var(--usa-spacing-1px);--weiss-accessibility-panel-border-radius: var(--usa-border-radius-lg);--weiss-accessibility-panel-shadow: var(--usa-box-shadow-2);--weiss-accessibility-panel-max-width: var(--usa-spacing-mobile);--weiss-accessibility-panel-content-gap: var(--usa-spacing-1);--weiss-accessibility-panel-content-padding-y: var(--usa-spacing-2);--weiss-accessibility-panel-content-padding-x: var(--usa-spacing-105);--weiss-accessibility-panel-header-font-size: var(--usa-h3-font-size);--weiss-accessibility-panel-header-font-weight: var(--usa-h3-font-weight);--weiss-accessibility-panel-header-line-height: var(--usa-h3-font-line-height);--weiss-accessibility-panel-content-font-size: var(--usa-body-font-size);--weiss-accessibility-panel-content-font-weight: var(--usa-body-font-weight);--weiss-accessibility-panel-content-line-height: var(--usa-body-font-line-height);--weiss-accessibility-panel-category-header-font-size: var(--usa-h4-font-size);--weiss-accessibility-panel-category-header-font-weight: var(--usa-h4-font-weight);--weiss-accessibility-panel-category-header-line-height: var(--usa-h4-font-line-height);--weiss-accessibility-panel-accent-border-color: var(--usa-gold);--weiss-accessibility-panel-accent-border-width: var(--usa-spacing-05);--weiss-accessibility-panel-content-background: var(--usa-white)}.weiss-accessibility-center-panel{position:fixed;overflow:auto;top:0;height:100vh;width:100%;max-width:var(--weiss-accessibility-panel-max-width);display:flex;flex-direction:column;gap:0px;z-index:999;background:var(--weiss-accessibility-panel-background);box-shadow:var(--weiss-accessibility-panel-shadow)}.weiss-accessibility-center-panel.weiss-accessibility-center-panel--left{left:0;border-right:var(--weiss-accessibility-panel-border-width) solid var(--weiss-accessibility-panel-border-color);border-radius:0 var(--weiss-accessibility-panel-border-radius) var(--weiss-accessibility-panel-border-radius) 0}.weiss-accessibility-center-panel.weiss-accessibility-center-panel--right{right:0;border-left:var(--weiss-accessibility-panel-border-width) solid var(--weiss-accessibility-panel-border-color);border-radius:var(--weiss-accessibility-panel-border-radius) 0 0 var(--weiss-accessibility-panel-border-radius)}.weiss-accessibility-center-panel{--usa-accordion-padding-x: var(--weiss-accessibility-panel-content-padding-x);--usa-accordion-padding-y: var(--weiss-accessibility-panel-content-padding-y);--usa-accordion-button-padding-x: var(--usa-accordion-padding-x)}.weiss-accessibility-center-panel .usa-accordion+.usa-accordion,.weiss-accessibility-center-panel .usa-accordion+.usa-accordion--bordered{margin-top:var(--usa-spacing-0)}.weiss-accessibility-center-panel .weiss-accessibility-center-panel__header{--usa-button-gap: var(--usa-spacing-2px);padding:var(--weiss-accessibility-panel-content-padding-y) var(--weiss-accessibility-panel-content-padding-x);gap:var(--usa-spacing-105)}.weiss-accessibility-center-panel .weiss-accessibility-center-panel__header h2{font-size:var(--weiss-accessibility-panel-header-font-size);font-weight:var(--weiss-accessibility-panel-header-font-weight);line-height:var(--weiss-accessibility-panel-header-line-height);padding:0}.weiss-accessibility-center-panel .weiss-accessibility-center-panel__header p{margin:0;padding:0;font-size:var(--weiss-accessibility-panel-content-font-size);font-weight:var(--weiss-accessibility-panel-content-font-weight);line-height:var(--weiss-accessibility-panel-content-line-height)}.weiss-accessibility-center-panel .weiss-accessibility-center-panel__content{padding:calc(var(--weiss-accessibility-panel-content-padding-y) + var(--weiss-accessibility-panel-accent-border-width)) var(--weiss-accessibility-panel-content-padding-x) var(--weiss-accessibility-panel-content-padding-y);gap:var(--weiss-accessibility-panel-content-gap);background:var(--weiss-accessibility-panel-content-background);border-top:var(--weiss-accessibility-panel-accent-border-width) solid var(--weiss-accessibility-panel-accent-border-color)}.weiss-accessibility-center-panel .weiss-accessibility-center-panel__content ul{gap:var(--weiss-accessibility-panel-content-gap)}.weiss-accessibility-center-panel .weiss-accessibility-center-panel__content h3{font-size:var(--weiss-accessibility-panel-category-header-font-size);font-weight:var(--weiss-accessibility-panel-category-header-font-weight);line-height:var(--weiss-accessibility-panel-category-header-line-height);padding:0}.weiss-accessibility-center-panel .weiss-accessibility-center-panel__content p{margin:0;padding:0;font-size:var(--weiss-accessibility-panel-content-font-size);font-weight:var(--weiss-accessibility-panel-content-font-weight);line-height:var(--weiss-accessibility-panel-content-line-height)}\n"],
		dependencies: [
			{
				kind: "ngmodule",
				type: CommonModule
			},
			{
				kind: "directive",
				type: i1.NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			},
			{
				kind: "ngmodule",
				type: FormsModule
			},
			{
				kind: "directive",
				type: i2.ɵNgNoValidate,
				selector: "form:not([ngNoForm]):not([ngNativeValidate])"
			},
			{
				kind: "directive",
				type: i2.DefaultValueAccessor,
				selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
			},
			{
				kind: "directive",
				type: i2.RadioControlValueAccessor,
				selector: "input[type=radio]:not([ngNoCva])[formControlName],input[type=radio]:not([ngNoCva])[formControl],input[type=radio]:not([ngNoCva])[ngModel]",
				inputs: [
					"name",
					"formControlName",
					"value"
				]
			},
			{
				kind: "directive",
				type: i2.NgControlStatus,
				selector: "[formControlName],[ngModel],[formControl]"
			},
			{
				kind: "directive",
				type: i2.NgControlStatusGroup,
				selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]"
			},
			{
				kind: "directive",
				type: i2.NgModel,
				selector: "[ngModel]:not([formControlName]):not([formControl])",
				inputs: [
					"name",
					"disabled",
					"ngModel",
					"ngModelOptions"
				],
				outputs: ["ngModelChange"],
				exportAs: ["ngModel"]
			},
			{
				kind: "directive",
				type: i2.NgForm,
				selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]",
				inputs: ["ngFormOptions"],
				outputs: ["ngSubmit"],
				exportAs: ["ngForm"]
			},
			{
				kind: "pipe",
				type: i1.AsyncPipe,
				name: "async"
			}
		],
		changeDetection: i0.ChangeDetectionStrategy.OnPush,
		encapsulation: i0.ViewEncapsulation.None
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.3.4",
	ngImport: i0,
	type: PanelComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "weiss-accessibility-panel",
			standalone: true,
			imports: [
				CommonModule,
				FormsModule,
				AsyncPipe
			],
			changeDetection: ChangeDetectionStrategy.OnPush,
			encapsulation: ViewEncapsulation.None,
			template: "<section class=\"weiss-accessibility-center-panel\" [ngClass]=\"{'weiss-accessibility-center-panel--right': data?.position === 'end' || data?.position === 'right', 'weiss-accessibility-center-panel--left': data?.position === 'start' || data?.position === 'left'}\">\n  <div class=\"weiss-accessibility-center-panel__header display-flex flex-column\">\n    <div class=\"display-flex flex-align-start gap-1 flex-justify\">\n      <h2 id=\"accessibilityCenterTitle\" class=\"margin-0\" tabindex=\"-1\" data-weiss-initial-focus=\"true\">\n        {{data?.title}}\n      </h2>\n      <button type=\"button\" class=\"usa-button usa-button--unstyled width-auto text-no-underline margin-left-auto\"\n        #closeButton (click)=\"close()\">\n        {{ closeLabel || 'Close' }}\n        <svg xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\" width=\"24\" height=\"24\"\n          viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"\n          stroke-linejoin=\"round\" class=\"icon icon-tabler icons-tabler-outline icon-tabler-x\">\n          <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n          <path d=\"M18 6l-12 12\" />\n          <path d=\"M6 6l12 12\" />\n        </svg>\n      </button>\n    </div>\n    <p>{{data?.description}}</p>\n  </div>\n  <div #accessibilityPanel class=\"display-flex flex-1 overflow-auto flex-column weiss-accessibility-center-panel__content\">\n    <div class=\"display-flex flex-column gap-1 usa-accordion usa-accordion--bordered\" [ngClass]=\"{'usa-accordion--multiselectable': multiSelectable}\" role=\"list\" [attr.data-allow-multiple]=\"multiSelectable ? '' : null\">\n      @if (data?.modules?.fontSize) {\n        <span role=\"listitem\">\n          <h3 class=\"usa-accordion__heading\">\n            <button type=\"button\" #accordionButton class=\"usa-accordion__button display-flex flex-align-center gap-1\"\n              aria-controls=\"accessibilityText\" [attr.aria-expanded]=\"expand['fontSize']\"\n              (click)=\"onAccordionClick($event, 'fontSize')\" (keydown)=\"handleKeyboardEvent($event, 'accessibilityText')\">\n              <svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"\n                class=\"icon\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" stroke-width=\"2.25\"\n                stroke=\"currentColor\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n                <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n                <path d=\"M3 7v-2h13v2\" />\n                <path d=\"M10 5v14\" />\n                <path d=\"M12 19h-4\" />\n                <path d=\"M15 13v-1h6v1\" />\n                <path d=\"M18 12v7\" />\n                <path d=\"M17 19h2\" />\n              </svg>\n              {{data?.modules?.fontSize?.title}}\n            </button>\n          </h3>\n          <div id=\"accessibilityText\" class=\"usa-accordion__content usa-prose\" [hidden]=\"!expand['fontSize']\">\n            <form>\n              <fieldset class=\"usa-fieldset usa-prose display-flex flex-column gap-05 usa-prose\">\n                <legend class=\"usa-legend margin-top-0 margin-bottom-2\">\n                  {{data?.modules?.fontSize?.description}}\n                </legend>\n                @for (item of data?.modules?.fontSize?.data; track item) {\n                  <div class=\"usa-radio margin-top-0\">\n                    <input class=\"usa-radio__input usa-radio__input--tile\"\n                      id=\"accessibility-font-size-{{item.value}}\" type=\"radio\"\n                      #radioInput\n                      name=\"accessibility-font-size\"\n                      [ngModel]=\"(weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.fontSize\"\n                      (ngModelChange)=\"weissAccessibilityCenterService.updateSettings({ fontSize: $any($event) })\"\n                      [value]=\"item.value\" />\n                    <label class=\"usa-radio__label\"\n                    for=\"accessibility-font-size-{{item.value}}\">{{item.name}}</label>\n                  </div>\n                }\n              </fieldset>\n            </form>\n          </div>\n        </span>\n      }\n      @if (data?.modules?.spacing) {\n        <span role=\"listitem\">\n          <h3 class=\"usa-accordion__heading\">\n            <button type=\"button\" #accordionButton class=\"usa-accordion__button display-flex flex-align-center gap-1\"\n              aria-controls=\"accessibilitySpacing\" [attr.aria-expanded]=\"expand['spacing']\"\n              (click)=\"onAccordionClick($event, 'spacing')\" (keydown)=\"handleKeyboardEvent($event, 'accessibilitySpacing')\">\n              <svg  aria-hidden=\"true\"  xmlns=\"http://www.w3.org/2000/svg\"  width=\"24\"  height=\"24\"  viewBox=\"0 0 24 24\"  fill=\"none\"  stroke=\"currentColor\"  stroke-width=\"2\"  stroke-linecap=\"round\"  stroke-linejoin=\"round\"  class=\"icon\"><path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\"/><path d=\"M8 7l4 -4l4 4\" /><path d=\"M8 17l4 4l4 -4\" /><path d=\"M12 3l0 18\" /></svg>\n              {{data?.modules?.spacing?.title}}\n            </button>\n          </h3>\n          <div id=\"accessibilitySpacing\" class=\"usa-accordion__content usa-prose\" [hidden]=\"!expand['spacing']\">\n            <form>\n              <fieldset class=\"usa-fieldset usa-prose display-flex flex-column gap-05 usa-prose\">\n                <legend class=\"usa-legend margin-top-0 margin-bottom-2\">\n                  {{data?.modules?.spacing?.description}}\n                </legend>\n                @for (item of data?.modules?.spacing?.data; track item) {\n                  <div class=\"usa-radio margin-top-0\">\n                    <input class=\"usa-radio__input usa-radio__input--tile\"\n                      id=\"accessibility-spacing-{{item.value}}\" type=\"radio\"\n                      #radioInput\n                      name=\"accessibility-spacing\"\n                      [ngModel]=\"(weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.spacing\"\n                      (ngModelChange)=\"weissAccessibilityCenterService.updateSettings({ spacing: $any($event) })\"\n                      [value]=\"item.value\" />\n                    <label class=\"usa-radio__label\"\n                    for=\"accessibility-spacing-{{item.value}}\">{{item.name}}</label>\n                  </div>\n                }\n              </fieldset>\n            </form>\n          </div>\n        </span>\n      }\n      @if (data?.modules?.theme) {\n        <span role=\"listitem\">\n          <h3 class=\"usa-accordion__heading\">\n            <button type=\"button\" #accordionButton class=\"usa-accordion__button display-flex flex-align-center gap-1\" aria-controls=\"accessibilityTheme\" [attr.aria-expanded]=\"expand['theme']\" (click)=\"onAccordionClick($event, 'theme')\" (keydown)=\"handleKeyboardEvent($event, 'accessibilityTheme')\">\n              <svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"\n                class=\"icon\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" stroke-width=\"2.25\"\n              stroke=\"currentColor\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\"/><path d=\"M19 3h-4a2 2 0 0 0 -2 2v12a4 4 0 0 0 8 0v-12a2 2 0 0 0 -2 -2\" /><path d=\"M13 7.35l-2 -2a2 2 0 0 0 -2.828 0l-2.828 2.828a2 2 0 0 0 0 2.828l9 9\" /><path d=\"M7.3 13h-2.3a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h12\" /><path d=\"M17 17l0 .01\" /></svg>\n              {{data?.modules?.theme?.title}}\n            </button>\n          </h3>\n          <div id=\"accessibilityTheme\" [hidden]=\"!expand['theme']\" class=\"usa-accordion__content usa-prose\">\n            <form>\n              <fieldset class=\"usa-fieldset usa-prose display-flex flex-column gap-05 usa-prose\">\n                <legend class=\"usa-legend margin-top-0 margin-bottom-2\">\n                  {{data?.modules?.theme?.description}}\n                </legend>\n                @for (item of data?.modules?.theme?.data; track item) {\n                  <div class=\"usa-radio margin-top-0\">\n                    <input class=\"usa-radio__input usa-radio__input--tile\"\n                      id=\"accessibility-theme-{{item.value}}\" type=\"radio\" name=\"accessibility-theme\"\n                      #radioInput\n                      [ngModel]=\"(weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.theme\"\n                      (ngModelChange)=\"weissAccessibilityCenterService.updateSettings({ theme: $any($event) })\"\n                      [value]=\"item.value\" />\n                    <label class=\"usa-radio__label\"\n                    for=\"accessibility-theme-{{item.value}}\">{{item.name}}</label>\n                  </div>\n                }\n              </fieldset>\n            </form>\n          </div>\n        </span>\n      }\n      @if (data?.modules?.layout) {\n        <span role=\"listitem\">\n          <h3 class=\"usa-accordion__heading\">\n            <button type=\"button\" #accordionButton class=\"usa-accordion__button display-flex flex-align-center gap-1\"\n              aria-controls=\"accessibilityLayout\" [attr.aria-expanded]=\"expand['layout']\"\n              (click)=\"onAccordionClick($event, 'layout')\" (keydown)=\"handleKeyboardEvent($event, 'accessibilityLayout')\">\n              <svg  aria-hidden=\"true\"  xmlns=\"http://www.w3.org/2000/svg\"  width=\"24\"  height=\"24\"  viewBox=\"0 0 24 24\"  fill=\"none\"  stroke=\"currentColor\"  stroke-width=\"2\"  stroke-linecap=\"round\"  stroke-linejoin=\"round\"  class=\"icon\"><path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\"/><path d=\"M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z\" /><path d=\"M12 4l0 16\" /></svg>\n              {{data?.modules?.layout?.title}}\n            </button>\n          </h3>\n          <div id=\"accessibilityLayout\" [hidden]=\"!expand['layout']\" class=\"usa-accordion__content usa-prose\">\n            <form>\n              <fieldset class=\"usa-fieldset usa-prose display-flex flex-column gap-05 usa-prose\">\n                <legend class=\"usa-legend margin-top-0 margin-bottom-2\">\n                  {{data?.modules?.layout?.description}}\n                </legend>\n                @for (item of data?.modules?.layout?.data; track item) {\n                  <div class=\"usa-radio margin-top-0\">\n                    <input class=\"usa-radio__input usa-radio__input--tile\"\n                      id=\"accessibility-layout-{{item.value}}\" type=\"radio\" name=\"accessibility-layout\"\n                      #radioInput\n                      [ngModel]=\"(weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.layout\"\n                      (ngModelChange)=\"weissAccessibilityCenterService.updateSettings({ layout: $any($event) })\"\n                      [value]=\"item.value\" />\n                    <label class=\"usa-radio__label\"\n                    for=\"accessibility-layout-{{item.value}}\">{{item.name}}</label>\n                  </div>\n                }\n              </fieldset>\n            </form>\n          </div>\n        </span>\n      }\n    </div>\n  </div>\n  <div class=\"display-flex margin-top-2 gap-2 padding-x-2 padding-bottom-2\">\n    <button type=\"button\" class=\"usa-button usa-button--unstyled\"\n    (click)=\"weissAccessibilityCenterService.resetSettings(moduleKeys); statusMessageChange.emit(resetStatusMessage)\">{{ resetAllLabel || 'Reset all settings' }}</button>\n    <button type=\"button\" class=\"usa-button usa-button--unstyled\" (click)=\"close()\">{{ closeLabel || 'Close' }}</button>\n  </div>\n",
			styles: [":root{--weiss-accessibility-panel-background: var(--usa-base-lightest);--weiss-accessibility-panel-border-color: var(--usa-border-color-lighter);--weiss-accessibility-panel-border-width: var(--usa-spacing-1px);--weiss-accessibility-panel-border-radius: var(--usa-border-radius-lg);--weiss-accessibility-panel-shadow: var(--usa-box-shadow-2);--weiss-accessibility-panel-max-width: var(--usa-spacing-mobile);--weiss-accessibility-panel-content-gap: var(--usa-spacing-1);--weiss-accessibility-panel-content-padding-y: var(--usa-spacing-2);--weiss-accessibility-panel-content-padding-x: var(--usa-spacing-105);--weiss-accessibility-panel-header-font-size: var(--usa-h3-font-size);--weiss-accessibility-panel-header-font-weight: var(--usa-h3-font-weight);--weiss-accessibility-panel-header-line-height: var(--usa-h3-font-line-height);--weiss-accessibility-panel-content-font-size: var(--usa-body-font-size);--weiss-accessibility-panel-content-font-weight: var(--usa-body-font-weight);--weiss-accessibility-panel-content-line-height: var(--usa-body-font-line-height);--weiss-accessibility-panel-category-header-font-size: var(--usa-h4-font-size);--weiss-accessibility-panel-category-header-font-weight: var(--usa-h4-font-weight);--weiss-accessibility-panel-category-header-line-height: var(--usa-h4-font-line-height);--weiss-accessibility-panel-accent-border-color: var(--usa-gold);--weiss-accessibility-panel-accent-border-width: var(--usa-spacing-05);--weiss-accessibility-panel-content-background: var(--usa-white)}.weiss-accessibility-center-panel{position:fixed;overflow:auto;top:0;height:100vh;width:100%;max-width:var(--weiss-accessibility-panel-max-width);display:flex;flex-direction:column;gap:0px;z-index:999;background:var(--weiss-accessibility-panel-background);box-shadow:var(--weiss-accessibility-panel-shadow)}.weiss-accessibility-center-panel.weiss-accessibility-center-panel--left{left:0;border-right:var(--weiss-accessibility-panel-border-width) solid var(--weiss-accessibility-panel-border-color);border-radius:0 var(--weiss-accessibility-panel-border-radius) var(--weiss-accessibility-panel-border-radius) 0}.weiss-accessibility-center-panel.weiss-accessibility-center-panel--right{right:0;border-left:var(--weiss-accessibility-panel-border-width) solid var(--weiss-accessibility-panel-border-color);border-radius:var(--weiss-accessibility-panel-border-radius) 0 0 var(--weiss-accessibility-panel-border-radius)}.weiss-accessibility-center-panel{--usa-accordion-padding-x: var(--weiss-accessibility-panel-content-padding-x);--usa-accordion-padding-y: var(--weiss-accessibility-panel-content-padding-y);--usa-accordion-button-padding-x: var(--usa-accordion-padding-x)}.weiss-accessibility-center-panel .usa-accordion+.usa-accordion,.weiss-accessibility-center-panel .usa-accordion+.usa-accordion--bordered{margin-top:var(--usa-spacing-0)}.weiss-accessibility-center-panel .weiss-accessibility-center-panel__header{--usa-button-gap: var(--usa-spacing-2px);padding:var(--weiss-accessibility-panel-content-padding-y) var(--weiss-accessibility-panel-content-padding-x);gap:var(--usa-spacing-105)}.weiss-accessibility-center-panel .weiss-accessibility-center-panel__header h2{font-size:var(--weiss-accessibility-panel-header-font-size);font-weight:var(--weiss-accessibility-panel-header-font-weight);line-height:var(--weiss-accessibility-panel-header-line-height);padding:0}.weiss-accessibility-center-panel .weiss-accessibility-center-panel__header p{margin:0;padding:0;font-size:var(--weiss-accessibility-panel-content-font-size);font-weight:var(--weiss-accessibility-panel-content-font-weight);line-height:var(--weiss-accessibility-panel-content-line-height)}.weiss-accessibility-center-panel .weiss-accessibility-center-panel__content{padding:calc(var(--weiss-accessibility-panel-content-padding-y) + var(--weiss-accessibility-panel-accent-border-width)) var(--weiss-accessibility-panel-content-padding-x) var(--weiss-accessibility-panel-content-padding-y);gap:var(--weiss-accessibility-panel-content-gap);background:var(--weiss-accessibility-panel-content-background);border-top:var(--weiss-accessibility-panel-accent-border-width) solid var(--weiss-accessibility-panel-accent-border-color)}.weiss-accessibility-center-panel .weiss-accessibility-center-panel__content ul{gap:var(--weiss-accessibility-panel-content-gap)}.weiss-accessibility-center-panel .weiss-accessibility-center-panel__content h3{font-size:var(--weiss-accessibility-panel-category-header-font-size);font-weight:var(--weiss-accessibility-panel-category-header-font-weight);line-height:var(--weiss-accessibility-panel-category-header-line-height);padding:0}.weiss-accessibility-center-panel .weiss-accessibility-center-panel__content p{margin:0;padding:0;font-size:var(--weiss-accessibility-panel-content-font-size);font-weight:var(--weiss-accessibility-panel-content-font-weight);line-height:var(--weiss-accessibility-panel-content-line-height)}\n"]
		}]
	}],
	ctorParameters: () => [{ type: WeissAccessibilityCenterService }],
	propDecorators: {
		data: [{ type: Input }],
		closeLabel: [{ type: Input }],
		resetAllLabel: [{ type: Input }],
		resetStatusMessage: [{ type: Input }],
		statusMessageChange: [{ type: Output }],
		panelContent: [{
			type: ViewChild,
			args: ["accessibilityPanel"]
		}],
		accordionButtons: [{
			type: ViewChildren,
			args: ["accordionButton"]
		}]
	}
});
var StripComponent = class StripComponent {
	weissAccessibilityCenterService;
	data;
	closeLabel;
	resetLabel;
	resetStatusMessage;
	statusMessageChange = new EventEmitter();
	moduleKeys = [];
	selectedModule = void 0;
	dynamicTabIndex = 3;
	moduleOrder = [
		"fontSize",
		"spacing",
		"theme",
		"layout",
		"language"
	];
	closeSelectionPanel = false;
	showSelectionPanel = false;
	toggleModule(item) {
		if (!this.showSelectionPanel) this.showSelectionPanel = true;
		else if (this.selectedModule === item) this.showSelectionPanel = false;
		this.selectedModule = item;
	}
	get dynamicTabIndexValue() {
		let tabIndex = -1;
		if (this.selectedModule === "fontSize") tabIndex = 3;
		else if (this.selectedModule === "spacing") tabIndex = 5;
		else if (this.selectedModule === "theme") tabIndex = 7;
		else if (this.selectedModule === "layout") tabIndex = 9;
		return tabIndex;
	}
	constructor(weissAccessibilityCenterService) {
		this.weissAccessibilityCenterService = weissAccessibilityCenterService;
	}
	close() {
		this.weissAccessibilityCenterService.toggleWeissAccessibilityCenter(null, true);
	}
	onSettingsChange(module, value) {
		const updatedSettings = { [module]: value };
		this.weissAccessibilityCenterService.updateSettings(updatedSettings);
	}
	ngOnChanges(changes) {
		if (changes["data"]) {
			this.moduleKeys = Object.keys(this.data?.modules ?? {});
			if (this.selectedModule && !this.moduleKeys.includes(this.selectedModule)) {
				this.showSelectionPanel = false;
				this.selectedModule = void 0;
			}
		}
		if (changes["closeSelectionPanel"] && changes["closeSelectionPanel"].currentValue === true) this.showSelectionPanel = false;
	}
	get initialModule() {
		if (!this.data?.modules) return null;
		return this.moduleOrder.find((module) => !!this.data?.modules?.[module]) ?? null;
	}
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.3.4",
		ngImport: i0,
		type: StripComponent,
		deps: [{ token: WeissAccessibilityCenterService }],
		target: i0.ɵɵFactoryTarget.Component
	});
	static ɵcmp = i0.ɵɵngDeclareComponent({
		minVersion: "17.0.0",
		version: "22.3.4",
		type: StripComponent,
		isStandalone: true,
		selector: "weiss-accessibility-strip",
		inputs: {
			data: "data",
			closeLabel: "closeLabel",
			resetLabel: "resetLabel",
			resetStatusMessage: "resetStatusMessage",
			closeSelectionPanel: "closeSelectionPanel"
		},
		outputs: { statusMessageChange: "statusMessageChange" },
		usesOnChanges: true,
		ngImport: i0,
		template: "<!-- axe-linter-disable -->\n<section class=\"weiss-accessibility-center-strip-wrapper\"\n  [ngClass]=\"{'weiss-accessibility-center-strip--right': data?.position === 'end' || data?.position === 'right', 'weiss-accessibility-center-strip--left': data?.position === 'start' || data?.position === 'left'}\">\n  <div class=\"weiss-accessibility-center-strip\">\n    <h2 id=\"accessibilityCenterTitle\" class=\"visually-hidden\">{{data?.title}}</h2>\n    <!-- Positive tabindex values intentionally used to create a linear navigation order when panel expands -->\n    <button tabindex=\"1\" #closeButton aria-controls=\"accessibilityCenter\" type=\"button\"\n      style=\"flex-direction: column;top:var(--usa-spacing-1)\" class=\"usa-button padding-1 usa-button--unstyled \"\n      (click)=\"close()\">\n      <svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" class=\"icon icon-tabler icon-tabler-x\" width=\"24\" height=\"24\"\n        viewBox=\"0 0 24 24\" stroke-width=\"3\" style=\"width:var(--usa-spacing-3);height:var(--usa-spacing-3)\"\n        stroke=\"currentColor\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n        <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n        <path d=\"M18 6l-12 12\" />\n        <path d=\"M6 6l12 12\" />\n      </svg>\n      {{ closeLabel || 'Close' }}\n    </button>\n    <div class=\"content\">\n      @if (data?.modules?.fontSize) {\n        <button type=\"button\" tabindex=\"2\"\n          [ngClass]=\"{'bg-a11y-active': (weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.fontSize !== 'default'}\"\n          style=\"flex-direction: column;\"\n          class=\"usa-button padding-y-105 padding-x-105 usa-button--unstyled width-full\"\n          [attr.data-weiss-initial-focus]=\"initialModule === 'fontSize' ? 'true' : null\"\n          (click)=\"toggleModule('fontSize')\"\n          aria-describedby=\"fontSizeDescriptor\">\n          <span class=\"display-inline-block\">\n            <svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"\n              class=\"icon icon-tabler icon-tabler-text-size\" width=\"24\" height=\"24\"\n              style=\"--usa-button-icon-size:var(--usa-spacing-4)\" viewBox=\"0 0 24 24\" stroke-width=\"2.25\"\n              stroke=\"currentColor\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n              <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n              <path d=\"M3 7v-2h13v2\" />\n              <path d=\"M10 5v14\" />\n              <path d=\"M12 19h-4\" />\n              <path d=\"M15 13v-1h6v1\" />\n              <path d=\"M18 12v7\" />\n              <path d=\"M17 19h2\" />\n            </svg>\n          </span>\n          {{data?.modules?.fontSize?.title}}\n        </button>\n      }\n      <span class=\"visually-hidden\" id=\"fontSizeDescriptor\">{{data?.modules?.fontSize?.description}}</span>\n\n\n      @if (data?.modules?.spacing) {\n        <button type=\"button\" tabindex=\"4\"\n          (click)=\"toggleModule('spacing')\"\n          [ngClass]=\"{'bg-a11y-active': (weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.spacing !== 'default'}\"\n          style=\"flex-direction: column;\"\n          class=\"usa-button padding-y-105 padding-x-105 usa-button--unstyled width-full\"\n          aria-describedby=\"spacingDescriptor\"\n          [attr.data-weiss-initial-focus]=\"initialModule === 'spacing' ? 'true' : null\">\n          <span class=\"display-inline-block\">\n            <svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"\n              class=\"icon icon-tabler icon-tabler-text-size\" width=\"24\" height=\"24\"\n              style=\"--usa-button-icon-size:var(--usa-spacing-4)\" viewBox=\"0 0 24 24\" stroke-width=\"2.25\"\n              stroke=\"currentColor\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n              <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n              <path d=\"M8 7l4 -4l4 4\" />\n              <path d=\"M8 17l4 4l4 -4\" />\n              <path d=\"M12 3l0 18\" />\n            </svg>\n          </span>\n          {{data?.modules?.spacing?.title}}\n        </button>\n      }\n      <span class=\"visually-hidden\" id=\"spacingDescriptor\">{{data?.modules?.spacing?.description}}</span>\n\n      @if (data?.modules?.theme) {\n        <button type=\"button\" tabindex=\"6\"\n          (click)=\"toggleModule('theme')\"\n          [ngClass]=\"{'bg-a11y-active': (weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.theme !== 'default'}\"\n          style=\"flex-direction: column;\"\n          class=\"usa-button padding-y-105 padding-x-105 usa-button--unstyled width-full\"\n          aria-describedby=\"themeDescriptor\"\n          [attr.data-weiss-initial-focus]=\"initialModule === 'theme' ? 'true' : null\">\n          <span class=\"display-inline-block\">\n            <svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"\n              class=\"icon icon-tabler icon-tabler-text-size\" width=\"24\" height=\"24\"\n              style=\"--usa-button-icon-size:var(--usa-spacing-4)\" viewBox=\"0 0 24 24\" stroke-width=\"2\"\n              stroke=\"currentColor\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n              <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n              <path d=\"M19 3h-4a2 2 0 0 0 -2 2v12a4 4 0 0 0 8 0v-12a2 2 0 0 0 -2 -2\" />\n              <path d=\"M13 7.35l-2 -2a2 2 0 0 0 -2.828 0l-2.828 2.828a2 2 0 0 0 0 2.828l9 9\" />\n              <path d=\"M7.3 13h-2.3a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h12\" />\n              <path d=\"M17 17l0 .01\" />\n            </svg>\n          </span>\n          {{data?.modules?.theme?.title}}\n        </button>\n      }\n      <span class=\"visually-hidden\" id=\"themeDescriptor\">{{data?.modules?.theme?.description}}</span>\n\n      @if (data?.modules?.layout) {\n        <button type=\"button\" tabindex=\"8\"\n          (click)=\"toggleModule('layout')\"\n          [ngClass]=\"{'bg-a11y-active': (weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.layout !== 'default'}\"\n          style=\"flex-direction: column;\"\n          class=\"usa-button padding-y-105 padding-x-105 usa-button--unstyled width-full\"\n          aria-describedby=\"layoutDescriptor\"\n          [attr.data-weiss-initial-focus]=\"initialModule === 'layout' ? 'true' : null\">\n          <span class=\"display-inline-block\">\n            <svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"\n              class=\"icon icon-tabler icon-tabler-text-size\" width=\"24\" height=\"24\"\n              style=\"--usa-button-icon-size:var(--usa-spacing-4)\" viewBox=\"0 0 24 24\" stroke-width=\"2\"\n              stroke=\"currentColor\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n              <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n              <path d=\"M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z\" />\n              <path d=\"M12 4l0 16\" />\n            </svg>\n          </span>\n          {{data?.modules?.layout?.title}}\n        </button>\n      }\n      <span class=\"visually-hidden\" id=\"layoutDescriptor\">{{data?.modules?.layout?.description}}</span>\n    </div>\n    <button type=\"button\" style=\"flex-direction: column;\"\n      class=\"usa-button padding-y-105 padding-x-205 usa-button--unstyled width-full\" tabindex=\"10\"\n    (click)=\"weissAccessibilityCenterService.resetSettings(moduleKeys); statusMessageChange.emit(resetStatusMessage)\">{{ resetLabel || 'Reset' }}</button>\n\n  </div>\n  @if (showSelectionPanel) {\n    <div class=\"weiss-accessibility-center-strip-selection-panel\">\n      <form>\n        @for (module of moduleKeys; track module) {\n          @if (selectedModule === module) {\n            <fieldset class=\"usa-fieldset usa-prose display-flex flex-column gap-05 usa-prose\">\n              <legend class=\"usa-legend margin-top-0 margin-bottom-2\">\n                {{data?.modules?.[module]?.description}}\n              </legend>\n              @for (item of data?.modules?.[module]?.data; track item) {\n                <div class=\"usa-radio margin-top-0\">\n                  <input [tabIndex]=\"dynamicTabIndexValue\" class=\"usa-radio__input usa-radio__input--tile\"\n                    id=\"accessibility-{{module}}-{{item.value}}\" type=\"radio\" name=\"accessibility-{{module}}\"\n                    [ngModel]=\"(weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.[module]\"\n                    (ngModelChange)=\"onSettingsChange(module, $any($event))\" [value]=\"item.value\" />\n                  <label class=\"usa-radio__label\"\n                  for=\"accessibility-{{module}}-{{item.value}}\">{{item.name}}</label>\n                </div>\n              }\n            </fieldset>\n          }\n        }\n      </form>\n    </div>\n  }\n</section>\n<!-- axe-linter-enable -->",
		styles: [":root{--weiss-accessibility-center-strip-background: var(--usa-primary-dark);--weiss-accessibility-strip-border-width: var(--usa-spacing-2px);--weiss-accessibility-strip-border-color: var(--usa-primary-darkest);--weiss-accessibility-center-strip-selection-background: var(--usa-white)}.weiss-accessibility-center-strip-wrapper{top:0;position:fixed;height:100dvh;min-height:100dvh;z-index:999;display:flex;max-width:100vw}.weiss-accessibility-center-strip-wrapper.weiss-accessibility-center-strip--left{left:0}.weiss-accessibility-center-strip-wrapper.weiss-accessibility-center-strip--left .weiss-accessibility-center-strip-selection-panel,.weiss-accessibility-center-strip-wrapper.weiss-accessibility-center-strip--left .weiss-accessibility-center-strip{border-right:var(--weiss-accessibility-strip-border-width) solid var(--weiss-accessibility-strip-border-color)}.weiss-accessibility-center-strip-wrapper.weiss-accessibility-center-strip--right{right:0;flex-direction:row-reverse}.weiss-accessibility-center-strip-wrapper.weiss-accessibility-center-strip--right .weiss-accessibility-center-strip-selection-panel,.weiss-accessibility-center-strip-wrapper.weiss-accessibility-center-strip--right .weiss-accessibility-center-strip{border-left:var(--weiss-accessibility-strip-border-width) solid var(--weiss-accessibility-strip-border-color)}.weiss-accessibility-center-strip{display:flex;flex-direction:column;min-width:calc(var(--usa-spacing-10) + var(--usa-spacing-3));justify-content:space-between;align-items:center;height:100%;overflow:hidden;background:var(--weiss-accessibility-center-strip-background);gap:var(--usa-spacing-05);padding:0 var(--usa-spacing-05);transition:max-width .25s ease-in,min-width .25s ease-in;will-change:visibility,max-width,min-width;position:relative}.weiss-accessibility-center-strip .content{display:flex;flex-direction:column;justify-content:center;align-items:stretch;width:100%;height:100%;gap:var(--usa-spacing-05);padding:0;list-style:none}.weiss-accessibility-center-strip button.usa-button{text-align:center}.weiss-accessibility-center-strip button.usa-button svg{fill:none}.weiss-accessibility-center-strip button.bg-a11y-active,.weiss-accessibility-center-strip .bg-a11y-active{background-color:var(--weiss-accessibility-center-button-open-background-color);--usa-link-color: var(--weiss-accessibility-center-button-open-color);--usa-link-hover-color: var(--weiss-accessibility-center-button-open-color);--usa-link-active-color: var(--weiss-accessibility-center-button-open-color)}.weiss-accessibility-center-strip{--usa-button-font-size: var(--usa-font-size-2xs);--usa-button-gap: var(--usa-spacing-0);--usa-link-color: var(--usa-white);--usa-link-visited-color: var(--usa-white);--usa-link-active-color: var(--usa-white);--usa-link-hover-color: var(--usa-primary-lighter);--usa-button-outline-offset: calc(var(--usa-focus-width) * -1)}.weiss-accessibility-center-strip-selection-panel{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:var(--usa-spacing-05);padding:var(--usa-spacing-05) var(--usa-spacing-105);background:var(--weiss-accessibility-center-strip-selection-background);width:100%;max-width:var(--usa-spacing-mobile);height:100%}\n"],
		dependencies: [
			{
				kind: "ngmodule",
				type: CommonModule
			},
			{
				kind: "directive",
				type: i1.NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			},
			{
				kind: "ngmodule",
				type: FormsModule
			},
			{
				kind: "directive",
				type: i2.ɵNgNoValidate,
				selector: "form:not([ngNoForm]):not([ngNativeValidate])"
			},
			{
				kind: "directive",
				type: i2.DefaultValueAccessor,
				selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
			},
			{
				kind: "directive",
				type: i2.RadioControlValueAccessor,
				selector: "input[type=radio]:not([ngNoCva])[formControlName],input[type=radio]:not([ngNoCva])[formControl],input[type=radio]:not([ngNoCva])[ngModel]",
				inputs: [
					"name",
					"formControlName",
					"value"
				]
			},
			{
				kind: "directive",
				type: i2.NgControlStatus,
				selector: "[formControlName],[ngModel],[formControl]"
			},
			{
				kind: "directive",
				type: i2.NgControlStatusGroup,
				selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]"
			},
			{
				kind: "directive",
				type: i2.NgModel,
				selector: "[ngModel]:not([formControlName]):not([formControl])",
				inputs: [
					"name",
					"disabled",
					"ngModel",
					"ngModelOptions"
				],
				outputs: ["ngModelChange"],
				exportAs: ["ngModel"]
			},
			{
				kind: "directive",
				type: i2.NgForm,
				selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]",
				inputs: ["ngFormOptions"],
				outputs: ["ngSubmit"],
				exportAs: ["ngForm"]
			},
			{
				kind: "pipe",
				type: i1.AsyncPipe,
				name: "async"
			}
		],
		changeDetection: i0.ChangeDetectionStrategy.OnPush,
		encapsulation: i0.ViewEncapsulation.None
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.3.4",
	ngImport: i0,
	type: StripComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "weiss-accessibility-strip",
			standalone: true,
			imports: [
				CommonModule,
				FormsModule,
				AsyncPipe
			],
			changeDetection: ChangeDetectionStrategy.OnPush,
			encapsulation: ViewEncapsulation.None,
			template: "<!-- axe-linter-disable -->\n<section class=\"weiss-accessibility-center-strip-wrapper\"\n  [ngClass]=\"{'weiss-accessibility-center-strip--right': data?.position === 'end' || data?.position === 'right', 'weiss-accessibility-center-strip--left': data?.position === 'start' || data?.position === 'left'}\">\n  <div class=\"weiss-accessibility-center-strip\">\n    <h2 id=\"accessibilityCenterTitle\" class=\"visually-hidden\">{{data?.title}}</h2>\n    <!-- Positive tabindex values intentionally used to create a linear navigation order when panel expands -->\n    <button tabindex=\"1\" #closeButton aria-controls=\"accessibilityCenter\" type=\"button\"\n      style=\"flex-direction: column;top:var(--usa-spacing-1)\" class=\"usa-button padding-1 usa-button--unstyled \"\n      (click)=\"close()\">\n      <svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" class=\"icon icon-tabler icon-tabler-x\" width=\"24\" height=\"24\"\n        viewBox=\"0 0 24 24\" stroke-width=\"3\" style=\"width:var(--usa-spacing-3);height:var(--usa-spacing-3)\"\n        stroke=\"currentColor\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n        <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n        <path d=\"M18 6l-12 12\" />\n        <path d=\"M6 6l12 12\" />\n      </svg>\n      {{ closeLabel || 'Close' }}\n    </button>\n    <div class=\"content\">\n      @if (data?.modules?.fontSize) {\n        <button type=\"button\" tabindex=\"2\"\n          [ngClass]=\"{'bg-a11y-active': (weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.fontSize !== 'default'}\"\n          style=\"flex-direction: column;\"\n          class=\"usa-button padding-y-105 padding-x-105 usa-button--unstyled width-full\"\n          [attr.data-weiss-initial-focus]=\"initialModule === 'fontSize' ? 'true' : null\"\n          (click)=\"toggleModule('fontSize')\"\n          aria-describedby=\"fontSizeDescriptor\">\n          <span class=\"display-inline-block\">\n            <svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"\n              class=\"icon icon-tabler icon-tabler-text-size\" width=\"24\" height=\"24\"\n              style=\"--usa-button-icon-size:var(--usa-spacing-4)\" viewBox=\"0 0 24 24\" stroke-width=\"2.25\"\n              stroke=\"currentColor\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n              <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n              <path d=\"M3 7v-2h13v2\" />\n              <path d=\"M10 5v14\" />\n              <path d=\"M12 19h-4\" />\n              <path d=\"M15 13v-1h6v1\" />\n              <path d=\"M18 12v7\" />\n              <path d=\"M17 19h2\" />\n            </svg>\n          </span>\n          {{data?.modules?.fontSize?.title}}\n        </button>\n      }\n      <span class=\"visually-hidden\" id=\"fontSizeDescriptor\">{{data?.modules?.fontSize?.description}}</span>\n\n\n      @if (data?.modules?.spacing) {\n        <button type=\"button\" tabindex=\"4\"\n          (click)=\"toggleModule('spacing')\"\n          [ngClass]=\"{'bg-a11y-active': (weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.spacing !== 'default'}\"\n          style=\"flex-direction: column;\"\n          class=\"usa-button padding-y-105 padding-x-105 usa-button--unstyled width-full\"\n          aria-describedby=\"spacingDescriptor\"\n          [attr.data-weiss-initial-focus]=\"initialModule === 'spacing' ? 'true' : null\">\n          <span class=\"display-inline-block\">\n            <svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"\n              class=\"icon icon-tabler icon-tabler-text-size\" width=\"24\" height=\"24\"\n              style=\"--usa-button-icon-size:var(--usa-spacing-4)\" viewBox=\"0 0 24 24\" stroke-width=\"2.25\"\n              stroke=\"currentColor\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n              <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n              <path d=\"M8 7l4 -4l4 4\" />\n              <path d=\"M8 17l4 4l4 -4\" />\n              <path d=\"M12 3l0 18\" />\n            </svg>\n          </span>\n          {{data?.modules?.spacing?.title}}\n        </button>\n      }\n      <span class=\"visually-hidden\" id=\"spacingDescriptor\">{{data?.modules?.spacing?.description}}</span>\n\n      @if (data?.modules?.theme) {\n        <button type=\"button\" tabindex=\"6\"\n          (click)=\"toggleModule('theme')\"\n          [ngClass]=\"{'bg-a11y-active': (weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.theme !== 'default'}\"\n          style=\"flex-direction: column;\"\n          class=\"usa-button padding-y-105 padding-x-105 usa-button--unstyled width-full\"\n          aria-describedby=\"themeDescriptor\"\n          [attr.data-weiss-initial-focus]=\"initialModule === 'theme' ? 'true' : null\">\n          <span class=\"display-inline-block\">\n            <svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"\n              class=\"icon icon-tabler icon-tabler-text-size\" width=\"24\" height=\"24\"\n              style=\"--usa-button-icon-size:var(--usa-spacing-4)\" viewBox=\"0 0 24 24\" stroke-width=\"2\"\n              stroke=\"currentColor\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n              <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n              <path d=\"M19 3h-4a2 2 0 0 0 -2 2v12a4 4 0 0 0 8 0v-12a2 2 0 0 0 -2 -2\" />\n              <path d=\"M13 7.35l-2 -2a2 2 0 0 0 -2.828 0l-2.828 2.828a2 2 0 0 0 0 2.828l9 9\" />\n              <path d=\"M7.3 13h-2.3a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h12\" />\n              <path d=\"M17 17l0 .01\" />\n            </svg>\n          </span>\n          {{data?.modules?.theme?.title}}\n        </button>\n      }\n      <span class=\"visually-hidden\" id=\"themeDescriptor\">{{data?.modules?.theme?.description}}</span>\n\n      @if (data?.modules?.layout) {\n        <button type=\"button\" tabindex=\"8\"\n          (click)=\"toggleModule('layout')\"\n          [ngClass]=\"{'bg-a11y-active': (weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.layout !== 'default'}\"\n          style=\"flex-direction: column;\"\n          class=\"usa-button padding-y-105 padding-x-105 usa-button--unstyled width-full\"\n          aria-describedby=\"layoutDescriptor\"\n          [attr.data-weiss-initial-focus]=\"initialModule === 'layout' ? 'true' : null\">\n          <span class=\"display-inline-block\">\n            <svg aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"\n              class=\"icon icon-tabler icon-tabler-text-size\" width=\"24\" height=\"24\"\n              style=\"--usa-button-icon-size:var(--usa-spacing-4)\" viewBox=\"0 0 24 24\" stroke-width=\"2\"\n              stroke=\"currentColor\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n              <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n              <path d=\"M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z\" />\n              <path d=\"M12 4l0 16\" />\n            </svg>\n          </span>\n          {{data?.modules?.layout?.title}}\n        </button>\n      }\n      <span class=\"visually-hidden\" id=\"layoutDescriptor\">{{data?.modules?.layout?.description}}</span>\n    </div>\n    <button type=\"button\" style=\"flex-direction: column;\"\n      class=\"usa-button padding-y-105 padding-x-205 usa-button--unstyled width-full\" tabindex=\"10\"\n    (click)=\"weissAccessibilityCenterService.resetSettings(moduleKeys); statusMessageChange.emit(resetStatusMessage)\">{{ resetLabel || 'Reset' }}</button>\n\n  </div>\n  @if (showSelectionPanel) {\n    <div class=\"weiss-accessibility-center-strip-selection-panel\">\n      <form>\n        @for (module of moduleKeys; track module) {\n          @if (selectedModule === module) {\n            <fieldset class=\"usa-fieldset usa-prose display-flex flex-column gap-05 usa-prose\">\n              <legend class=\"usa-legend margin-top-0 margin-bottom-2\">\n                {{data?.modules?.[module]?.description}}\n              </legend>\n              @for (item of data?.modules?.[module]?.data; track item) {\n                <div class=\"usa-radio margin-top-0\">\n                  <input [tabIndex]=\"dynamicTabIndexValue\" class=\"usa-radio__input usa-radio__input--tile\"\n                    id=\"accessibility-{{module}}-{{item.value}}\" type=\"radio\" name=\"accessibility-{{module}}\"\n                    [ngModel]=\"(weissAccessibilityCenterService.weissAccessibilitySettings$ | async)?.[module]\"\n                    (ngModelChange)=\"onSettingsChange(module, $any($event))\" [value]=\"item.value\" />\n                  <label class=\"usa-radio__label\"\n                  for=\"accessibility-{{module}}-{{item.value}}\">{{item.name}}</label>\n                </div>\n              }\n            </fieldset>\n          }\n        }\n      </form>\n    </div>\n  }\n</section>\n<!-- axe-linter-enable -->",
			styles: [":root{--weiss-accessibility-center-strip-background: var(--usa-primary-dark);--weiss-accessibility-strip-border-width: var(--usa-spacing-2px);--weiss-accessibility-strip-border-color: var(--usa-primary-darkest);--weiss-accessibility-center-strip-selection-background: var(--usa-white)}.weiss-accessibility-center-strip-wrapper{top:0;position:fixed;height:100dvh;min-height:100dvh;z-index:999;display:flex;max-width:100vw}.weiss-accessibility-center-strip-wrapper.weiss-accessibility-center-strip--left{left:0}.weiss-accessibility-center-strip-wrapper.weiss-accessibility-center-strip--left .weiss-accessibility-center-strip-selection-panel,.weiss-accessibility-center-strip-wrapper.weiss-accessibility-center-strip--left .weiss-accessibility-center-strip{border-right:var(--weiss-accessibility-strip-border-width) solid var(--weiss-accessibility-strip-border-color)}.weiss-accessibility-center-strip-wrapper.weiss-accessibility-center-strip--right{right:0;flex-direction:row-reverse}.weiss-accessibility-center-strip-wrapper.weiss-accessibility-center-strip--right .weiss-accessibility-center-strip-selection-panel,.weiss-accessibility-center-strip-wrapper.weiss-accessibility-center-strip--right .weiss-accessibility-center-strip{border-left:var(--weiss-accessibility-strip-border-width) solid var(--weiss-accessibility-strip-border-color)}.weiss-accessibility-center-strip{display:flex;flex-direction:column;min-width:calc(var(--usa-spacing-10) + var(--usa-spacing-3));justify-content:space-between;align-items:center;height:100%;overflow:hidden;background:var(--weiss-accessibility-center-strip-background);gap:var(--usa-spacing-05);padding:0 var(--usa-spacing-05);transition:max-width .25s ease-in,min-width .25s ease-in;will-change:visibility,max-width,min-width;position:relative}.weiss-accessibility-center-strip .content{display:flex;flex-direction:column;justify-content:center;align-items:stretch;width:100%;height:100%;gap:var(--usa-spacing-05);padding:0;list-style:none}.weiss-accessibility-center-strip button.usa-button{text-align:center}.weiss-accessibility-center-strip button.usa-button svg{fill:none}.weiss-accessibility-center-strip button.bg-a11y-active,.weiss-accessibility-center-strip .bg-a11y-active{background-color:var(--weiss-accessibility-center-button-open-background-color);--usa-link-color: var(--weiss-accessibility-center-button-open-color);--usa-link-hover-color: var(--weiss-accessibility-center-button-open-color);--usa-link-active-color: var(--weiss-accessibility-center-button-open-color)}.weiss-accessibility-center-strip{--usa-button-font-size: var(--usa-font-size-2xs);--usa-button-gap: var(--usa-spacing-0);--usa-link-color: var(--usa-white);--usa-link-visited-color: var(--usa-white);--usa-link-active-color: var(--usa-white);--usa-link-hover-color: var(--usa-primary-lighter);--usa-button-outline-offset: calc(var(--usa-focus-width) * -1)}.weiss-accessibility-center-strip-selection-panel{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:var(--usa-spacing-05);padding:var(--usa-spacing-05) var(--usa-spacing-105);background:var(--weiss-accessibility-center-strip-selection-background);width:100%;max-width:var(--usa-spacing-mobile);height:100%}\n"]
		}]
	}],
	ctorParameters: () => [{ type: WeissAccessibilityCenterService }],
	propDecorators: {
		data: [{ type: Input }],
		closeLabel: [{ type: Input }],
		resetLabel: [{ type: Input }],
		resetStatusMessage: [{ type: Input }],
		statusMessageChange: [{ type: Output }],
		closeSelectionPanel: [{ type: Input }]
	}
});
function createAccessibilityOptions(service, t) {
	const tr = (key, fallback) => t ? t(key, fallback) : fallback;
	const mapOptionNames = (prefix, options) => options.map((opt) => ({
		...opt,
		name: tr(`${prefix}Option${pascal(opt.value)}`, opt.name)
	}));
	return {
		displayType: "panel",
		overlay: true,
		position: "end",
		include: [
			"fontSize",
			"theme",
			"spacing",
			"layout"
		],
		title: tr("title", "Accessibility settings"),
		description: tr("description", "Adjust the settings below to customize the appearance of this website."),
		multiSelectableAccordions: false,
		fontSize: {
			title: tr("fontSizeTitle", "Text size"),
			description: tr("fontSizeDescription", "The text-size setting allows you to adjust how big or small the words appear on the screen."),
			data: mapOptionNames("fontSize", service.weissAccessibilityFontSizes)
		},
		theme: {
			title: tr("themeTitle", "Color theme"),
			description: tr("themeDescription", "The color theme setting allows you to adjust the color scheme of the website."),
			data: mapOptionNames("theme", service.weissAccessibilityThemes)
		},
		spacing: {
			title: tr("spacingTitle", "Spacing"),
			description: tr("spacingDescription", "The spacing setting lets you adjust the distance between elements on the page."),
			data: mapOptionNames("spacing", service.weissAccessibilitySpacing)
		},
		layout: {
			title: tr("layoutTitle", "Layout"),
			description: tr("layoutDescription", "The layout setting allows you to change how content is arranged on the screen."),
			data: mapOptionNames("layout", service.weissAccessibilityLayouts)
		}
	};
}
function pascal(value) {
	return value.split(/[^a-zA-Z0-9]/g).filter(Boolean).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("");
}
var WeissAccessibilityCenterComponent = class WeissAccessibilityCenterComponent {
	weissAccessibilityCenterService;
	renderer;
	centerEl;
	options;
	title;
	description;
	displayType;
	overlay;
	position;
	modules;
	fontSize;
	theme;
	spacing;
	layout;
	multiSelectableAccordions;
	languageMap;
	selectedLanguage;
	currentOptions;
	visible = signal(false, ...ngDevMode ? [{ debugName: "visible" }] : /* istanbul ignore next */ []);
	get showWeissAccessibilityCenter() {
		return this.visible();
	}
	set showWeissAccessibilityCenter(show) {
		this.visible.set(show);
	}
	data;
	firstFocusableElement = null;
	lastFocusableElement = null;
	initialFocusElement = null;
	focusableElementsString = "a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [tabindex=\"0\"], [contenteditable], li[tabindex=\"0\"], li[tabindex=\"-1\"], tr[tabindex=\"0\"], tr[tabindex=\"-1\"]";
	statusMessage = "";
	forceCloseSelectionPanel = false;
	focusTimeoutId = null;
	destroy$ = new Subject();
	accessibleName = "Weiss Accessibility Center";
	get closeLabel() {
		return this.translationFn("closeLabel", "Close");
	}
	get resetAllLabel() {
		return this.translationFn("resetAllLabel", "Reset all settings");
	}
	get resetLabel() {
		return this.translationFn("resetLabel", "Reset");
	}
	get resetStatusMessage() {
		return this.translationFn("resetStatusMessage", "All settings have been reset to default.");
	}
	getTranslation(key, fallback) {
		if (this.languageMap && this.selectedLanguage && this.languageMap[this.selectedLanguage] && this.languageMap[this.selectedLanguage][key]) return this.languageMap[this.selectedLanguage][key];
		return fallback;
	}
	constructor(weissAccessibilityCenterService, renderer) {
		this.weissAccessibilityCenterService = weissAccessibilityCenterService;
		this.renderer = renderer;
		this.currentOptions = createAccessibilityOptions(this.weissAccessibilityCenterService, this.translationFn);
		this.setupOptions();
		this.weissAccessibilityCenterService.showWeissAccessibilityCenter$.pipe(takeUntil(this.destroy$)).subscribe((show) => {
			this.showWeissAccessibilityCenter = show;
			this.forceCloseSelectionPanel = !show;
			if (!show && this.focusTimeoutId !== null) {
				clearTimeout(this.focusTimeoutId);
				this.focusTimeoutId = null;
			}
			if (show) {
				const focusableElements = this.centerEl?.nativeElement.querySelectorAll(this.focusableElementsString);
				this.initialFocusElement = this.getInitialFocusElement();
				this.firstFocusableElement = focusableElements[0];
				this.lastFocusableElement = focusableElements[focusableElements.length - 1];
				this.focusTimeoutId = window.setTimeout(() => {
					(this.initialFocusElement ?? this.firstFocusableElement)?.focus();
					this.focusTimeoutId = null;
				}, 0);
			} else this.initialFocusElement = null;
		});
	}
	ngAfterViewInit() {
		this.renderer.setAttribute(this.centerEl.nativeElement, "id", "weiss-accessibility-center");
		this.weissAccessibilityCenterService.targetId$.pipe(takeUntil(this.destroy$)).subscribe((id) => {
			const value = id ?? "weiss-accessibility-center";
			this.renderer.setAttribute(this.centerEl.nativeElement, "id", value);
		});
	}
	onStatusMessageChange(newMessage) {
		this.statusMessage = newMessage;
	}
	scrollElementIntoView(element) {
		element.scrollIntoView({
			behavior: "smooth",
			block: "center"
		});
	}
	handleKeyboardEvent(event) {
		if (this.showWeissAccessibilityCenter) {
			const deepActiveElement = document.activeElement;
			if (event.key === "Tab") {
				if (event.shiftKey) {
					if (deepActiveElement === this.firstFocusableElement || deepActiveElement === this.initialFocusElement) {
						event.preventDefault();
						this.lastFocusableElement?.focus();
					}
				} else if (deepActiveElement === this.lastFocusableElement) {
					event.preventDefault();
					this.firstFocusableElement?.focus();
				}
				this.scrollElementIntoView(deepActiveElement);
			} else if (event.key === "Escape") {
				this.weissAccessibilityCenterService.toggleWeissAccessibilityCenter(null, true);
				this.statusMessage = "Accessibility center closed";
			} else if (event.key === "ArrowUp" || event.key === "ArrowDown") setTimeout(() => {
				const activeElement = document.activeElement;
				if (activeElement && this.centerEl.nativeElement.contains(activeElement)) this.scrollElementIntoView(activeElement);
			}, 0);
		}
	}
	getInitialFocusElement() {
		return this.centerEl?.nativeElement.querySelector("[data-weiss-initial-focus=\"true\"]") ?? null;
	}
	ngOnChanges(changes) {
		if (changes["options"] && changes["options"].currentValue !== changes["options"].previousValue) this.setupOptions();
		else if (changes["title"] && changes["title"].currentValue !== changes["title"].previousValue) this.setupOptions();
		else if (changes["description"] && changes["description"].currentValue !== changes["description"].previousValue) this.setupOptions();
		else if (changes["displayType"] && changes["displayType"].currentValue !== changes["displayType"].previousValue) this.setupOptions();
		else if (changes["modules"] && changes["modules"].currentValue !== changes["modules"].previousValue) this.setupOptions();
		else if (changes["fontSize"] && changes["fontSize"].currentValue !== changes["fontSize"].previousValue) this.setupOptions();
		else if (changes["theme"] && changes["theme"].currentValue !== changes["theme"].previousValue) this.setupOptions();
		else if (changes["spacing"] && changes["spacing"].currentValue !== changes["spacing"].previousValue) this.setupOptions();
		else if (changes["layout"] && changes["layout"].currentValue !== changes["layout"].previousValue) this.setupOptions();
		else if (changes["overlay"] && changes["overlay"].currentValue !== changes["overlay"].previousValue) this.setupOptions();
		else if (changes["position"] && changes["position"].currentValue !== changes["position"].previousValue) this.setupOptions();
		else if (changes["multiSelectableAccordions"] && changes["multiSelectableAccordions"].currentValue !== changes["multiSelectableAccordions"].previousValue) this.setupOptions();
		else if (changes["languageMap"] && changes["languageMap"].currentValue !== changes["languageMap"].previousValue || changes["selectedLanguage"] && changes["selectedLanguage"].currentValue !== changes["selectedLanguage"].previousValue) this.setupOptions();
	}
	setupOptions() {
		const mergedOptions = {
			...createAccessibilityOptions(this.weissAccessibilityCenterService, this.translationFn),
			...this.options
		};
		mergedOptions.title = this.translationFn("title", this.title ?? mergedOptions.title ?? "Accessibility settings");
		mergedOptions.description = this.translationFn("description", this.description ?? mergedOptions.description ?? "Adjust the settings below to customize the appearance of this website.");
		if (this.displayType) mergedOptions.displayType = this.displayType;
		if (this.overlay !== void 0) mergedOptions.overlay = this.overlay;
		if (this.multiSelectableAccordions) mergedOptions.multiSelectableAccordions = this.multiSelectableAccordions;
		if (this.position) mergedOptions.position = this.position;
		if (this.modules) mergedOptions.include = this.modules;
		if (this.fontSize) {
			mergedOptions.fontSize = this.fontSize;
			if (mergedOptions.include && !mergedOptions.include.includes("fontSize")) mergedOptions.include.push("fontSize");
		}
		if (this.theme) {
			mergedOptions.theme = this.theme;
			if (mergedOptions.include && !mergedOptions.include.includes("theme")) mergedOptions.include.push("theme");
		}
		if (this.spacing) {
			mergedOptions.spacing = this.spacing;
			if (mergedOptions.include && !mergedOptions.include.includes("spacing")) mergedOptions.include.push("spacing");
		}
		if (this.layout) {
			mergedOptions.layout = this.layout;
			if (mergedOptions.include && !mergedOptions.include.includes("layout")) mergedOptions.include.push("layout");
		}
		this.currentOptions = mergedOptions;
		this.data = this.buildData();
	}
	buildData() {
		const includedModules = this.currentOptions.include || [];
		let moduleData = {};
		includedModules.forEach((module) => {
			moduleData[module] = this.currentOptions[module];
		});
		return {
			title: this.currentOptions.title ?? "Accessibility settings",
			description: this.currentOptions.description ?? "",
			modules: moduleData,
			multiSelectableAccordions: this.currentOptions.multiSelectableAccordions || false,
			position: this.currentOptions.position || "end"
		};
	}
	translationFn = (key, fallback) => {
		if (this.languageMap && this.selectedLanguage && this.languageMap[this.selectedLanguage] && this.languageMap[this.selectedLanguage][key]) return this.languageMap[this.selectedLanguage][key];
		return fallback;
	};
	ngOnDestroy() {
		if (this.focusTimeoutId !== null) {
			clearTimeout(this.focusTimeoutId);
			this.focusTimeoutId = null;
		}
		this.destroy$.next();
		this.destroy$.complete();
	}
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.3.4",
		ngImport: i0,
		type: WeissAccessibilityCenterComponent,
		deps: [{ token: WeissAccessibilityCenterService }, { token: Renderer2 }],
		target: i0.ɵɵFactoryTarget.Component
	});
	static ɵcmp = i0.ɵɵngDeclareComponent({
		minVersion: "17.0.0",
		version: "22.3.4",
		type: WeissAccessibilityCenterComponent,
		isStandalone: true,
		selector: "weiss-accessibility-center",
		inputs: {
			options: "options",
			title: "title",
			description: "description",
			displayType: "displayType",
			overlay: "overlay",
			position: "position",
			modules: "modules",
			fontSize: "fontSize",
			theme: "theme",
			spacing: "spacing",
			layout: "layout",
			multiSelectableAccordions: "multiSelectableAccordions",
			languageMap: "languageMap",
			selectedLanguage: "selectedLanguage"
		},
		host: { listeners: { "keydown": "handleKeyboardEvent($event)" } },
		viewQueries: [{
			propertyName: "centerEl",
			first: true,
			predicate: ["center"],
			descendants: true,
			read: ElementRef
		}],
		usesOnChanges: true,
		ngImport: i0,
		template: `
    <div
      role="dialog"
      aria-labelledby="accessibilityCenterTitle"
      aria-modal="true"
      [attr.name]="accessibleName"
      [hidden]="!showWeissAccessibilityCenter"
      #center
    >
      @if (currentOptions.overlay) {
        <div
          class="background-overlay"
          (click)="weissAccessibilityCenterService.toggleWeissAccessibilityCenter(null, true)"
        ></div>
      }
      @if (currentOptions.displayType === 'panel') {
        <weiss-accessibility-panel
          (statusMessageChange)="onStatusMessageChange($event)"
          [data]="data"
          [closeLabel]="closeLabel"
          [resetAllLabel]="resetAllLabel"
          [resetStatusMessage]="resetStatusMessage"
        ></weiss-accessibility-panel>
      }
      @if (currentOptions.displayType === 'strip') {
        <weiss-accessibility-strip
          [closeSelectionPanel]="forceCloseSelectionPanel"
          (statusMessageChange)="onStatusMessageChange($event)"
          [data]="data"
          [closeLabel]="closeLabel"
          [resetLabel]="resetLabel"
          [resetStatusMessage]="resetStatusMessage"
        ></weiss-accessibility-strip>
      }
      @if (currentOptions.displayType === 'popover') {
        <!-- <weiss-accessibility-popover></weiss-accessibility-popover> -->
      }
      <div
        aria-live="polite"
        role="status"
        aria-atomic="true"
        id="statusMessage"
        class="visually-hidden"
      >
        {{ statusMessage }}
      </div>
    </div>
  `,
		isInline: true,
		dependencies: [{
			kind: "component",
			type: PanelComponent,
			selector: "weiss-accessibility-panel",
			inputs: [
				"data",
				"closeLabel",
				"resetAllLabel",
				"resetStatusMessage"
			],
			outputs: ["statusMessageChange"]
		}, {
			kind: "component",
			type: StripComponent,
			selector: "weiss-accessibility-strip",
			inputs: [
				"data",
				"closeLabel",
				"resetLabel",
				"resetStatusMessage",
				"closeSelectionPanel"
			],
			outputs: ["statusMessageChange"]
		}],
		changeDetection: i0.ChangeDetectionStrategy.OnPush,
		encapsulation: i0.ViewEncapsulation.None
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.3.4",
	ngImport: i0,
	type: WeissAccessibilityCenterComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "weiss-accessibility-center",
			standalone: true,
			template: `
    <div
      role="dialog"
      aria-labelledby="accessibilityCenterTitle"
      aria-modal="true"
      [attr.name]="accessibleName"
      [hidden]="!showWeissAccessibilityCenter"
      #center
    >
      @if (currentOptions.overlay) {
        <div
          class="background-overlay"
          (click)="weissAccessibilityCenterService.toggleWeissAccessibilityCenter(null, true)"
        ></div>
      }
      @if (currentOptions.displayType === 'panel') {
        <weiss-accessibility-panel
          (statusMessageChange)="onStatusMessageChange($event)"
          [data]="data"
          [closeLabel]="closeLabel"
          [resetAllLabel]="resetAllLabel"
          [resetStatusMessage]="resetStatusMessage"
        ></weiss-accessibility-panel>
      }
      @if (currentOptions.displayType === 'strip') {
        <weiss-accessibility-strip
          [closeSelectionPanel]="forceCloseSelectionPanel"
          (statusMessageChange)="onStatusMessageChange($event)"
          [data]="data"
          [closeLabel]="closeLabel"
          [resetLabel]="resetLabel"
          [resetStatusMessage]="resetStatusMessage"
        ></weiss-accessibility-strip>
      }
      @if (currentOptions.displayType === 'popover') {
        <!-- <weiss-accessibility-popover></weiss-accessibility-popover> -->
      }
      <div
        aria-live="polite"
        role="status"
        aria-atomic="true"
        id="statusMessage"
        class="visually-hidden"
      >
        {{ statusMessage }}
      </div>
    </div>
  `,
			encapsulation: ViewEncapsulation.None,
			changeDetection: ChangeDetectionStrategy.OnPush,
			imports: [PanelComponent, StripComponent]
		}]
	}],
	ctorParameters: () => [{ type: WeissAccessibilityCenterService }, { type: Renderer2 }],
	propDecorators: {
		centerEl: [{
			type: ViewChild,
			args: ["center", { read: ElementRef }]
		}],
		options: [{ type: Input }],
		title: [{ type: Input }],
		description: [{ type: Input }],
		displayType: [{ type: Input }],
		overlay: [{ type: Input }],
		position: [{ type: Input }],
		modules: [{ type: Input }],
		fontSize: [{ type: Input }],
		theme: [{ type: Input }],
		spacing: [{ type: Input }],
		layout: [{ type: Input }],
		multiSelectableAccordions: [{ type: Input }],
		languageMap: [{ type: Input }],
		selectedLanguage: [{ type: Input }],
		handleKeyboardEvent: [{
			type: HostListener,
			args: ["keydown", ["$event"]]
		}]
	}
});
var WeissAccessibilityToggleDirective = class WeissAccessibilityToggleDirective {
	el;
	renderer;
	accessibilityService;
	targetId;
	ariaExpanded = false;
	subscription = new Subscription();
	constructor(el, renderer, accessibilityService) {
		this.el = el;
		this.renderer = renderer;
		this.accessibilityService = accessibilityService;
	}
	ngOnInit() {
		this.renderer.setAttribute(this.el.nativeElement, "aria-expanded", "false");
		this.renderer.setAttribute(this.el.nativeElement, "aria-haspopup", "true");
		if (!this.el.nativeElement.id) this.renderer.setAttribute(this.el.nativeElement, "id", "weiss-a11y-toggle");
		this.pushTargetIdToService();
		this.updateAriaControls();
		this.makeElementFocusable();
		this.subscription = this.accessibilityService.showWeissAccessibilityCenter$.subscribe((visible) => {
			this.ariaExpanded = visible;
			this.renderer.setAttribute(this.el.nativeElement, "aria-expanded", String(this.ariaExpanded));
			if (visible) this.renderer.addClass(this.el.nativeElement, "weiss-a11y-active");
			else this.renderer.removeClass(this.el.nativeElement, "weiss-a11y-active");
		});
	}
	ngOnChanges(changes) {
		if (changes["targetId"]) {
			this.pushTargetIdToService();
			this.updateAriaControls();
		}
	}
	pushTargetIdToService() {
		this.accessibilityService.setTargetId(this.targetId ?? null);
	}
	updateAriaControls() {
		if (this.targetId) this.renderer.setAttribute(this.el.nativeElement, "aria-controls", this.targetId);
		else this.renderer.removeAttribute(this.el.nativeElement, "aria-controls");
	}
	makeElementFocusable() {
		const nodeName = this.el.nativeElement.nodeName.toLowerCase();
		if (![
			"a",
			"button",
			"input",
			"textarea",
			"select"
		].includes(nodeName)) {
			if (!this.el.nativeElement.hasAttribute("tabindex")) this.renderer.setAttribute(this.el.nativeElement, "tabindex", "0");
			if (!this.el.nativeElement.hasAttribute("role")) this.renderer.setAttribute(this.el.nativeElement, "role", "button");
		}
	}
	onClick(target = this.el.nativeElement) {
		this.accessibilityService.toggleWeissAccessibilityCenter(target);
	}
	onKeyDown(event) {
		if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
			event.preventDefault();
			this.accessibilityService.toggleWeissAccessibilityCenter(this.el.nativeElement);
		}
	}
	ngOnDestroy() {
		this.subscription.unsubscribe();
	}
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.3.4",
		ngImport: i0,
		type: WeissAccessibilityToggleDirective,
		deps: [
			{ token: ElementRef },
			{ token: Renderer2 },
			{ token: WeissAccessibilityCenterService }
		],
		target: i0.ɵɵFactoryTarget.Directive
	});
	static ɵdir = i0.ɵɵngDeclareDirective({
		minVersion: "14.0.0",
		version: "22.3.4",
		type: WeissAccessibilityToggleDirective,
		isStandalone: true,
		selector: "[weissA11yToggle]",
		inputs: { targetId: ["weissA11yToggle", "targetId"] },
		host: { listeners: {
			"click": "onClick()",
			"keydown": "onKeyDown($event)"
		} },
		usesOnChanges: true,
		ngImport: i0
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.3.4",
	ngImport: i0,
	type: WeissAccessibilityToggleDirective,
	decorators: [{
		type: Directive,
		args: [{
			selector: "[weissA11yToggle]",
			standalone: true
		}]
	}],
	ctorParameters: () => [
		{ type: ElementRef },
		{ type: Renderer2 },
		{ type: WeissAccessibilityCenterService }
	],
	propDecorators: {
		targetId: [{
			type: Input,
			args: ["weissA11yToggle"]
		}],
		onClick: [{
			type: HostListener,
			args: ["click"]
		}],
		onKeyDown: [{
			type: HostListener,
			args: ["keydown", ["$event"]]
		}]
	}
});
var WeissAccessibilityCenterModule = class WeissAccessibilityCenterModule {
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.3.4",
		ngImport: i0,
		type: WeissAccessibilityCenterModule,
		deps: [],
		target: i0.ɵɵFactoryTarget.NgModule
	});
	static ɵmod = i0.ɵɵngDeclareNgModule({
		minVersion: "14.0.0",
		version: "22.3.4",
		ngImport: i0,
		type: WeissAccessibilityCenterModule,
		imports: [
			CommonModule,
			FormsModule,
			AsyncPipe,
			WeissAccessibilityCenterComponent,
			WeissAccessibilityToggleDirective,
			StripComponent,
			PanelComponent
		],
		exports: [WeissAccessibilityCenterComponent, WeissAccessibilityToggleDirective]
	});
	static ɵinj = i0.ɵɵngDeclareInjector({
		minVersion: "12.0.0",
		version: "22.3.4",
		ngImport: i0,
		type: WeissAccessibilityCenterModule,
		providers: [WeissAccessibilityCenterService],
		imports: [
			CommonModule,
			FormsModule,
			WeissAccessibilityCenterComponent,
			StripComponent,
			PanelComponent
		]
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.3.4",
	ngImport: i0,
	type: WeissAccessibilityCenterModule,
	decorators: [{
		type: NgModule,
		args: [{
			declarations: [],
			imports: [
				CommonModule,
				FormsModule,
				AsyncPipe,
				WeissAccessibilityCenterComponent,
				WeissAccessibilityToggleDirective,
				StripComponent,
				PanelComponent
			],
			providers: [WeissAccessibilityCenterService],
			exports: [WeissAccessibilityCenterComponent, WeissAccessibilityToggleDirective]
		}]
	}]
});
export { WeissAccessibilityCenterComponent, WeissAccessibilityCenterModule, WeissAccessibilityCenterService, WeissAccessibilityToggleDirective };

//# sourceMappingURL=weiss-accessibility-center.mjs.map