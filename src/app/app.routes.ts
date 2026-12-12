import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { SezComponent } from './pages/sez/sez.component';
import { PipeComponent } from './pages/pipe/pipe.component';
import { SubsurfaceComponent } from './pages/subsurface/subsurface.component';
import { SustainabilityComponent } from './pages/sustainability/sustainability.component';
import { TrainingComponent } from './pages/training/training.component';
import { HandheldComponent } from './pages/handheld/handheld.component';
import { ErtComponent } from './pages/ert/ert.component';
import { GeoComponent } from './pages/geo/geo.component';
import { GrtComponent } from './pages/grt/grt.component';
import { GeoreaderComponent } from './pages/georeader/georeader.component';
import { GprComponent } from './pages/gpr/gpr.component';
import { DetailsComponent } from './pages/details/details.component';

/** `data.bodyId` reproduces the <body id> of the original page, which the CSS relies on. */
export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Red Raven Operative', data: { bodyId: 'home' } },
  { path: 'sez', component: SezComponent, title: 'Red Raven Operative', data: { bodyId: 'body' } },
  { path: 'pipe', component: PipeComponent, title: 'Red Raven Operative', data: { bodyId: 'body' } },
  { path: 'subsurface', component: SubsurfaceComponent, title: 'Red Raven Operative', data: { bodyId: 'body' } },
  { path: 'sustainability', component: SustainabilityComponent, title: 'Red Raven Operative', data: { bodyId: 'body' } },
  { path: 'training', component: TrainingComponent, title: 'Red Raven Operative', data: { bodyId: 'body' } },
  { path: 'handheld', component: HandheldComponent, title: 'Red Raven Operative', data: { bodyId: 'body' } },
  { path: 'ert', component: ErtComponent, title: 'Red Raven Operative', data: { bodyId: 'body' } },
  { path: 'geo', component: GeoComponent, title: 'Red Raven Operative', data: { bodyId: 'body' } },
  { path: 'grt', component: GrtComponent, title: 'Red Raven Operative', data: { bodyId: 'body' } },
  { path: 'georeader', component: GeoreaderComponent, title: 'Red Raven Operative', data: { bodyId: 'body' } },
  { path: 'gpr', component: GprComponent, title: 'Red Raven Operative', data: { bodyId: 'body' } },
  { path: 'details', component: DetailsComponent, title: 'Red Raven Operative', data: { bodyId: 'body' } },

  // old .html addresses keep working
  { path: 'home.html', redirectTo: '' },
  { path: 'sez.html', redirectTo: 'sez' },
  { path: 'pipe.html', redirectTo: 'pipe' },
  { path: 'subsurface.html', redirectTo: 'subsurface' },
  { path: 'sustainability.html', redirectTo: 'sustainability' },
  { path: 'training.html', redirectTo: 'training' },
  { path: 'handheld.html', redirectTo: 'handheld' },
  { path: 'ert.html', redirectTo: 'ert' },
  { path: 'geo.html', redirectTo: 'geo' },
  { path: 'grt.html', redirectTo: 'grt' },
  { path: 'georeader.html', redirectTo: 'georeader' },
  { path: 'gpr.html', redirectTo: 'gpr' },
  { path: 'details.html', redirectTo: 'details' },
  { path: '**', redirectTo: '' },
];
