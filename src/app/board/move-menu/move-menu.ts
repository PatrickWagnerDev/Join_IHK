import { Component, DestroyRef, computed, inject, input, output } from '@angular/core';
import { TaskStatus } from '../../models/task-data';
import { Dropdown } from '../../shared/dropdown';
import { STATUS_LABELS } from '../../shared/task-labels';

const TASK_STATUSES = Object.keys(STATUS_LABELS) as TaskStatus[];

@Component({
  selector: 'app-move-menu',
  templateUrl: './move-menu.html',
  styleUrl: './move-menu.scss',
  host: {
    '(keydown.escape)': 'closeListOnEscape($event)',
    '(click)': '$event.stopPropagation()',
    '(keydown.enter)': '$event.stopPropagation()',
    '(mousedown)': '$event.stopPropagation()',
    '(touchstart)': '$event.stopPropagation()',
  },
})
export class MoveMenu extends Dropdown {
  readonly currentStatus = input.required<TaskStatus>();
  readonly statusSelected = output<TaskStatus>();
  protected readonly statusLabels = STATUS_LABELS;
  protected readonly targetStatuses = computed(() =>
    TASK_STATUSES.filter((status) => status !== this.currentStatus()));

  /**
   * Closes the menu on a click outside of it.
   * @param clickEvent - Click event of the document.
   */
  private readonly handleDocumentClick = (clickEvent: MouseEvent): void => this.closeOnOutsideClick(clickEvent);

  /** Listens in the capture phase, so clicks stopped by other menus still arrive. */
  constructor() {
    super();
    document.addEventListener('click', this.handleDocumentClick, true);
    inject(DestroyRef).onDestroy(() => document.removeEventListener('click', this.handleDocumentClick, true));
  }

  /**
   * Closes the menu and reports the chosen column.
   * @param newStatus - Status of the chosen column.
   */
  protected selectStatus(newStatus: TaskStatus): void {
    this.closeList();
    this.statusSelected.emit(newStatus);
  }
}
