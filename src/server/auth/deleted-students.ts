import { AsyncLocalStorage } from 'node:async_hooks';

/**
 * Deleted children are hidden everywhere (StudentScopeService filters them out). Staff with
 * students.view_all may still look at a deleted child until it is permanently erased: their
 * read-only routes run inside withDeletedStudents(), which lifts that filter for the call only.
 */
const scope = new AsyncLocalStorage<true>();

export function withDeletedStudents<T>(fn: () => Promise<T>): Promise<T> {
  return scope.run(true, fn);
}

export function deletedStudentsVisible(): boolean {
  return scope.getStore() === true;
}
