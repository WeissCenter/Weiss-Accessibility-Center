import { provideZoneChangeDetection } from "@angular/core";
import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './src/app/app.component';

bootstrapApplication(AppComponent, {providers: [provideZoneChangeDetection()]}).catch((error) => console.error(error));
