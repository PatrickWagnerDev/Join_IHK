import { signal } from '@angular/core';
import { TASK_ERROR_MESSAGES } from './validators/task-validators';

export class Saver {
  readonly isSaving = signal(false);
  readonly errorText = signal('');

  /**
   * Runs a save action and keeps the saving state and error text up to date.
   * @param saveAction - Action that saves and returns true on success.
   * @returns True if saving succeeded.
   */
  async runSave(saveAction: () => Promise<boolean>): Promise<boolean> {
    this.isSaving.set(true);
    this.errorText.set('');
    const IS_SAVED = await saveAction();
    this.isSaving.set(false);
    if (!IS_SAVED) this.errorText.set(TASK_ERROR_MESSAGES['saveFailed']);
    return IS_SAVED;
  }
}
