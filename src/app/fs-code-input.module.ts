import { NgModule } from '@angular/core';

import { FsCodeInputComponent } from './components/code-input/code-input.component';


/**
 * Compatibility module for consumers that still import FsCodeInputModule.
 *
 * The component went standalone, which dropped this module and would break
 * every consumer built against the old surface — @firestitch/signin,
 * @firestitch/2fa and @firestitch/password-reset all import it, and their
 * ^18.0.0 range resolves straight to a version without it. Standalone
 * components cannot be declared, only imported and re-exported, so this is a
 * pass-through rather than the original declarations block.
 *
 * Import the component directly in new code.
 */
@NgModule({
  imports: [
    FsCodeInputComponent,
  ],
  exports: [
    FsCodeInputComponent,
  ],
})
export class FsCodeInputModule {}
