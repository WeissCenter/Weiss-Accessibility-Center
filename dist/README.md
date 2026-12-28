# Weiss Accessibility Center

**USWDS+ is required to use the Weiss Accessibility Center**
  
A reusable Angular component for managing accessibility options such as font size, theme, layout, spacing, and language. The component allows for flexible configuration with default options that can be customized or overridden as needed.

  

## Features

  

-  **Adjustable Font Size**: Users can adjust text size for improved readability.

-  **Theme Switching**: Choose between predefined themes (e.g., light and dark).

-  **Layout Customization**: Modify layout for user comfort.

-  **Spacing Control**: Adjust spacing between elements.

-  **Flexible Configuration**: Build off of default options or pass in specific, partial configurations.

  

## Installation and compatibility

Version 1.6.0 requires Angular 17 through 22 and RxJS 7.8. Angular 15 and 16 cannot compile the new control flow templates. If your application uses either version, keep your current library version until you upgrade Angular.

After the release tag is published, install the package from GitHub.

```bash
npm install git+https://github.com/WeissCenter/Weiss-Accessibility-Center.git#v1.6.0
```

### Upgrading from 1.5.x

- Keep existing standalone component and directive imports or the NgModule wrapper. Import public types from `weiss-accessibility-center` instead of referencing generated declaration files directly.
- Applications that use Zone.js must provide their own Angular-compatible version. The library also works in zoneless applications.
- The GitHub package includes compiled styles under `dist/assets`. Keep your USWDS+ defaults before the center styles.
- Angular 22 builds the library in partial compilation mode. We tested the packed library in sample apps on Angular 17.0.0, 17.3.12, 18.2.14, 19.2.25, 20.3.17, 21.1.2 and 22.3.4. Angular [recommends using an application compiler at least as new as the library compiler](https://angular.dev/tools/libraries/creating-libraries). Verify older applications with their production build before rollout.

## Local development

Use Node.js 24.16.0 with the repository's Angular 22 and TypeScript 6 tooling. From the repository root, run the following commands with nvm installed.

```bash
nvm install
nvm use
npm ci --engine-strict
npm run test:types
npm test -- --runInBand
npm run build
```

The Angular library builder reads `src/package.json` and writes the compiled package to `dist`. The root manifest points GitHub installs at that output. Keep versions and dependencies in both manifests aligned and commit the rebuilt distribution with each release. Run the library build before building the demo because the library build clears `dist`.

The npm overrides update the glob matching libraries used by Jest and its coverage tooling. Revisit them when Jest and `test-exclude` accept patched versions directly.

## Local Demo Playground

Run the repo-local Angular playground when you want to test accessibility center changes without deploying another consuming project:

```bash
npm run demo
```

The playground imports the component and directive from `src/public-api.ts`, uses USWDS component structures for its page controls and sample content, and lets you change display type, position, overlay behavior, accordion behavior, and included feature modules before launching the accessibility center.

The demo loads vanilla USWDS CSS and JavaScript, token defaults from `demo/a11y-center-tokens.scss`, project or generated CSS from `demo/styles.scss`, and then the accessibility center stylesheet from `src/lib/index.scss`. Keep generated USWDS+ CSS before `src/lib/index.scss` so the accessibility center's runtime CSS variables can override the project defaults.

To verify the playground build without starting the dev server:

```bash
npm run build:demo
```

## Usage

### Preferred: Standalone Usage

Import the component and directive directly into a standalone component (or any component that declares `imports`). No need to add `CommonModule`, `FormsModule`, or `AsyncPipe` — these are handled internally by the library.

```typescript
import { Component } from '@angular/core';
import { WeissAccessibilityCenterComponent, WeissAccessibilityToggleDirective } from 'weiss-accessibility-center';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    WeissAccessibilityCenterComponent,
    WeissAccessibilityToggleDirective
  ],
  template: `
    <button class="usa-button" weissA11yToggle>
      Toggle Accessibility Center
    </button>

    <weiss-accessibility-center [options]="options"></weiss-accessibility-center>
  `
})
export class AppComponent {
  options = { displayType: 'panel' };
}
```

You can also add these imports at feature component level in a router-driven, `bootstrapApplication` setup.

### Legacy: NgModule Usage

### 1. Import the Module

Note: `WeissAccessibilityCenterModule` is provided as a legacy wrapper for apps still using NgModules. Prefer the standalone approach above for new integrations.

### Migration: NgModule → Standalone

Moving an existing app from the legacy NgModule wrapper to preferred standalone usage is straightforward.

1) Remove the module import and use standalone imports in your component.

Before (NgModule):

```typescript
// app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { WeissAccessibilityCenterModule } from 'weiss-accessibility-center';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, WeissAccessibilityCenterModule],
  bootstrap: [AppComponent]
})
export class AppModule {}
```

After (Standalone component):

```typescript
// app.component.ts
import { Component } from '@angular/core';
import { WeissAccessibilityCenterComponent, WeissAccessibilityToggleDirective } from 'weiss-accessibility-center';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [WeissAccessibilityCenterComponent, WeissAccessibilityToggleDirective],
  template: `
    <button class="usa-button" weissA11yToggle>
      Toggle Accessibility Center
    </button>

    <weiss-accessibility-center [options]="options"></weiss-accessibility-center>
  `
})
export class AppComponent {
  options = { displayType: 'panel' };
}
```

If your app already uses `bootstrapApplication`:

```typescript
// main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app.component';

bootstrapApplication(AppComponent);
```

Notes:
- Prefer standalone imports going forward; the NgModule wrapper remains only for legacy compatibility.
- Internal dependencies (`CommonModule`, `FormsModule`, `AsyncPipe`) are included by the library; you do not need to import them yourself when using standalone.

  

In your Angular project, import the `WeissAccessibilityCenterModule` into your app’s module:

  

```typescript

import { WeissAccessibilityCenterModule } from  'weiss-accessibility-center';

@NgModule({
declarations: [...],
imports: [
WeissAccessibilityCenterModule,
...
],
bootstrap: [AppComponent]
})

export  class  AppModule {}

```

For the GitHub installation, load the center in your project's main Sass stylesheet after the USWDS+ modules. If your project uses CSS imports, list the center stylesheet last in the Angular workspace styles array instead.

```scss

@use 'weiss-accessibility-center/dist/assets/index';

```

  

### 2. Add the Component

  

Add the <weiss-accessibility-center> component to your template. The options object builds off of default settings, meaning you can pass in specific options or override them as needed:

  

```html

<weiss-accessibility-center  [options]="options"></weiss-accessibility-center>

```

  

**Example of Passing a Specific Option:**

You can also pass individual options directly in the template:

  

```html

<weiss-accessibility-center  [displayType]="'strip'"></weiss-accessibility-center>

```

  

### 3. Configure the Options

  

The options object can be partial or full. Defaults are built into the component, and you can override specific parts as needed:

  

```typescript

this.options = {
  displayType: 'panel', // Can be 'panel' or 'strip'
  overlay: true,
  position: 'right',
  include: ['fontSize', 'theme', 'spacing'],
  multiSelectableAccordions: false,
  fontSize: {
    title: 'Font Size',
    description: 'Adjust the font size.',
    data: [
      { name: 'Small', value: 'small' },
      { name: 'Medium', value: 'medium' },
      { name: 'Large', value: 'large' }
    ]
  },
  theme: {
    title: 'Theme',
    description: 'Switch between themes.',
    data: [
      { name: 'Light', value: 'light' },
      { name: 'Dark', value: 'dark' }
    ]
  }
};

```

  

### 4. Accessing Default Module Data from the Service

You can retrieve the default arrays for the module data directly from the WeissAccessibilityCenterService. This allows for dynamic access to default values, enabling flexibility in setting up the accessibility modules:

  

```typescript

import { WeissAccessibilityCenterService } from  'weiss-accessibility-center';

constructor(private weissAccessibilityCenterService: WeissAccessibilityCenterService) {}

ngOnInit(): void {
  // Access default font size settings
  this.fontSizeDefaults = this.weissAccessibilityCenterService.getDefaultFontSizeOptions();
  // Access other default module data similarly
  this.themeDefaults = this.weissAccessibilityCenterService.getDefaultThemeOptions();
}

```

  

### 5. Use the Directive to Toggle the Accessibility Center

You can use the weissA11yToggle directive on any button or focusable element to toggle the visibility of the Accessibility Center:

```html

<button  type="button"  class="usa-button"  weissA11yToggle>Toggle Accessibility Center</button>

```
  

### 6. Supported Accessibility Center Options

The options object supports customization for several modules such as font size, theme, spacing, layout, and language. You can either pass in custom values or rely on the default settings provided by the service.

| Property | Description  | Defaults
|:--|:--|:--|
| **title** | The title of the accessibility center | 'Accessibility Center'
| **description** | A brief description of the accessibility center | 'Adjust accessibility settings.'
| **displayType** | The display type of the accessibility center ('panel', 'strip') | 'panel'
| **overlay** | Whether to display an overlay when the accessibility center is open | true
| **multiSelectableAccordions** | Whether multiple accordion items can be open at the same time | false
| **position** | The position of the accessibility center ('left', 'right') | 'right'
| **include** | The modules to include in the accessibility center ('fontSize', 'spacing', 'theme', 'layout') | ['fontSize', 'theme', 'spacing']
| **fontSize** | The font size module configuration | See below
| **theme** | The theme module configuration | See below
| **spacing** | The spacing module configuration | See below
| **layout** | The layout module configuration | See below
| **languageMap** | An object mapping language codes to translation strings for the accessibility center | See below
| **selectedLanguage** | The currently selected language code (e.g., 'en', 'es') | 'en'

#### Language Map Support

The host application controls the document’s `lang` and `dir` attributes. Update them when the page content changes language. The center stores language preferences separately in `data-weiss-accessibility-language`.

You can pass a `languageMap` input to the accessibility center to provide custom translations for different languages. The component will use the provided map to swap out text dynamically when the selected language changes.

**Example:**

```typescript
languageMap = {
  en: {
    // Center level
    title: 'Accessibility Center',
    description: 'Adjust accessibility settings.',

    // Module titles & descriptions
    fontSizeTitle: 'Font Size',
    fontSizeDescription: 'Adjust the font size.',
    themeTitle: 'Theme',
    themeDescription: 'Switch between themes.',
    spacingTitle: 'Spacing',
    spacingDescription: 'Adjust spacing between elements.',
    layoutTitle: 'Layout',
    layoutDescription: 'Change how content is arranged.',

    // Option labels (pattern: <module>Option<PascalCase(value)>)
    fontSizeOptionDefault: 'Default at 100%',
    fontSizeOptionSmaller: 'Decrease to 85%',
    fontSizeOptionLarge: 'Increase to 125%',
    fontSizeOptionLarger: 'Increase to 150%',
    fontSizeOptionLargest: 'Increase to 200%',
    themeOptionDefault: 'Default light',
    themeOptionDynamicDark: 'Default dark',
    themeOptionHighContrast: 'High contrast',
    themeOptionMonochrome: 'Monochrome',

    // Action labels
    closeLabel: 'Close',
    resetAllLabel: 'Reset all settings',
    resetLabel: 'Reset',
    resetStatusMessage: 'Options Reset'
  },
  es: {
    title: 'Centro de Accesibilidad',
    description: 'Ajusta la configuración de accesibilidad.',
    fontSizeTitle: 'Tamaño de fuente',
    fontSizeDescription: 'Ajusta el tamaño de la fuente.',
    themeTitle: 'Tema',
    themeDescription: 'Cambia entre temas.'
  }
};

selectedLanguage = 'en'; // or 'es', etc.

// Usage in template:
<weiss-accessibility-center
  [languageMap]="languageMap"
  [selectedLanguage]="selectedLanguage"
  [options]="options"
></weiss-accessibility-center>
```

**Required/Supported Keys:**

- `title`: Title for the accessibility center
- `description`: Description text
- `fontSizeTitle`, `fontSizeDescription`: Font size module text
- `themeTitle`, `themeDescription`: Theme module text
- `spacingTitle`, `spacingDescription`: Spacing module text
- `layoutTitle`, `layoutDescription`: Layout module text
- `closeLabel`: Label for close buttons
- `resetAllLabel`: Label for panel reset-all button
- `resetLabel`: Label for strip view reset button
- `resetStatusMessage`: Live-region status message when reset occurs
- Option labels follow: `<module>Option<PascalCase(optionValue)>` (e.g., `themeOptionDynamicDark`, `fontSizeOptionLargest`)

When the `selectedLanguage` input changes, the component will automatically update all relevant text using the provided `languageMap`.

```typescript
fontSize: {
  title: 'Font Size',
  description: 'Adjust the font size.',
  data: [
    { name: 'Small', value: 'small' },
    { name: 'Medium', value: 'medium' },
    { name: 'Large', value: 'large' }
  ]
}
```

### 8. Supported Theme Options
The theme module supports customizing the theme options. You can pass in an array
of objects with a name and value for each option:

```typescript
theme: {
  title: 'Theme',
  description: 'Switch between themes.',
  data: [
    { name: 'Light', value: 'light' },
    { name: 'Dark', value: 'dark' }
  ]
}
```

### 9. Supported Spacing Options
The spacing module supports customizing the spacing options. You can pass in an array of objects with a name and value for each option:

```typescript
spacing: {
  title: 'Spacing',
  description: 'Adjust the spacing between elements.',
  data: [
    { name: 'Small', value: 'small' },
    { name: 'Medium', value: 'medium' },
    { name: 'Large', value: 'large' }
  ]
}
```

### 10. Supported Layout Options
The layout module supports customizing the layout options. You can pass in an array
of objects with a name and value for each option:

```typescript
layout: {
  title: 'Layout',
  description: 'Modify the layout for user comfort.',
  data: [
    { name: 'Standard', value: 'standard' },
    { name: 'Compact', value: 'compact' }
  ]
}
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
