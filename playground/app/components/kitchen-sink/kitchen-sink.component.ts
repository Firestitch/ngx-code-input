import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatButton } from '@angular/material/button';

import { FsFormModule } from '@firestitch/form';
import { FsMessage } from '@firestitch/message';

import { Observable, of, throwError } from 'rxjs';

import { FsCodeInputComponent } from '../../../../src/app/components/code-input/code-input.component';


@Component({
    selector: 'kitchen-sink',
    templateUrl: './kitchen-sink.component.html',
    styleUrls: ['./kitchen-sink.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [FsCodeInputComponent, FormsModule, FsFormModule, MatButton],
})
export class KitchenSinkComponent {

  public code: any = '';

  // Checked on submit, the way a real host checks the code against its API.
  public validateCode = (): Observable<any> => {
    return this.code === '123456'
      ? of(true)
      : throwError(() => 'That code is not valid');
  };

  public submit = () => {
    this._message.success(`Submitted: ${this.code}`);

    return of(true);
  };

  private _message = inject(FsMessage);

  public changed(code) {
    console.log('Changed', code);
  }

  public completed(code) {
    this._message.success(`Code completed: ${code}`);
  }

  public completedLast(code) {
    this._message.success(`Code completed last: ${code}`);
  }
}
