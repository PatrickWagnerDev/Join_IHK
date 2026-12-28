import { TestBed } from '@angular/core/testing';
import { SubtaskEditor } from './subtask-editor';

/**
 * Creates the subtask editor.
 * @returns The component.
 */
function createEditor(): SubtaskEditor {
  const EDITOR_FIXTURE = TestBed.createComponent(SubtaskEditor);
  EDITOR_FIXTURE.detectChanges();
  return EDITOR_FIXTURE.componentInstance;
}

describe('SubtaskEditor', () => {
  it('adds a trimmed subtask and clears the input', () => {
    const SUBTASK_EDITOR_COMPONENT = createEditor();
    SUBTASK_EDITOR_COMPONENT.draftTitle.set('  Contact Form  ');
    SUBTASK_EDITOR_COMPONENT.addSubtask();
    expect(SUBTASK_EDITOR_COMPONENT.value()).toEqual([{ title: 'Contact Form', done: false }]);
    expect(SUBTASK_EDITOR_COMPONENT.draftTitle()).toBe('');
  });

  it('rejects a subtask that is longer than 40 characters and shows an error', () => {
    const SUBTASK_EDITOR_COMPONENT = createEditor();
    SUBTASK_EDITOR_COMPONENT.draftTitle.set('a'.repeat(41));
    SUBTASK_EDITOR_COMPONENT.addSubtask();
    expect(SUBTASK_EDITOR_COMPONENT.value()).toEqual([]);
    expect(SUBTASK_EDITOR_COMPONENT['titleError']()).toBe('Subtask must not be longer than 40 characters');
  });

  it('accepts a subtask with exactly 40 characters', () => {
    const SUBTASK_EDITOR_COMPONENT = createEditor();
    SUBTASK_EDITOR_COMPONENT.draftTitle.set('a'.repeat(40));
    SUBTASK_EDITOR_COMPONENT.addSubtask();
    expect(SUBTASK_EDITOR_COMPONENT.value().length).toBe(1);
    expect(SUBTASK_EDITOR_COMPONENT['titleError']()).toBe('');
  });

  it('sets the maxlength and shows the counter while typing', () => {
    const EDITOR_FIXTURE = TestBed.createComponent(SubtaskEditor);
    EDITOR_FIXTURE.componentInstance.draftTitle.set('abc');
    EDITOR_FIXTURE.detectChanges();
    expect(EDITOR_FIXTURE.nativeElement.querySelector('.subtask-input').getAttribute('maxlength')).toBe('40');
    expect(EDITOR_FIXTURE.nativeElement.querySelector('.char-counter').textContent).toBe('3/40');
  });

  it('ignores an empty subtask', () => {
    const SUBTASK_EDITOR_COMPONENT = createEditor();
    SUBTASK_EDITOR_COMPONENT.draftTitle.set('   ');
    SUBTASK_EDITOR_COMPONENT.addSubtask();
    expect(SUBTASK_EDITOR_COMPONENT.value()).toEqual([]);
  });

  it('prevents the form submit on enter and adds the subtask', () => {
    const SUBTASK_EDITOR_COMPONENT = createEditor();
    const ENTER_EVENT = new KeyboardEvent('keydown', { key: 'Enter', cancelable: true });
    SUBTASK_EDITOR_COMPONENT.draftTitle.set('Write Legal Imprint');
    SUBTASK_EDITOR_COMPONENT.addOnEnter(ENTER_EVENT);
    expect(ENTER_EVENT.defaultPrevented).toBe(true);
    expect(SUBTASK_EDITOR_COMPONENT.value().length).toBe(1);
  });

  it('edits the title of a subtask', () => {
    const SUBTASK_EDITOR_COMPONENT = createEditor();
    SUBTASK_EDITOR_COMPONENT.value.set([{ title: 'Old', done: false }]);
    SUBTASK_EDITOR_COMPONENT.startEdit(0);
    SUBTASK_EDITOR_COMPONENT.editTitle.set('New');
    SUBTASK_EDITOR_COMPONENT.saveEdit();
    expect(SUBTASK_EDITOR_COMPONENT.value()).toEqual([{ title: 'New', done: false }]);
    expect(SUBTASK_EDITOR_COMPONENT.editingIndex()).toBeNull();
  });

  it('deletes a subtask that is saved with an empty title', () => {
    const SUBTASK_EDITOR_COMPONENT = createEditor();
    SUBTASK_EDITOR_COMPONENT.value.set([{ title: 'Old', done: false }]);
    SUBTASK_EDITOR_COMPONENT.startEdit(0);
    SUBTASK_EDITOR_COMPONENT.editTitle.set('  ');
    SUBTASK_EDITOR_COMPONENT.saveEdit();
    expect(SUBTASK_EDITOR_COMPONENT.value()).toEqual([]);
  });

  it('deletes a subtask', () => {
    const SUBTASK_EDITOR_COMPONENT = createEditor();
    SUBTASK_EDITOR_COMPONENT.value.set([{ title: 'First', done: false }, { title: 'Second', done: false }]);
    SUBTASK_EDITOR_COMPONENT.deleteSubtask(0);
    expect(SUBTASK_EDITOR_COMPONENT.value()).toEqual([{ title: 'Second', done: false }]);
  });
});
