import { ofType } from 'redux-observable';
import type { Epic } from 'redux-observable';
import { delay, map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import {
  INCREMENT_ASYNC,
  incrementAsyncSuccess,
  incrementAsyncFailure,
} from '../actions/counter.actions';
import type { RootState } from '../reducers';

// Epic to handle async increment
export const incrementAsyncEpic: Epic<any, any, RootState> = (action$) =>
  action$.pipe(
    ofType(INCREMENT_ASYNC),
    delay(1000), // Simulate async operation with 1 second delay
    map(() => {
      // Simulate success - increment by 1
      return incrementAsyncSuccess(1);
    }),
    catchError((error) => {
      return of(incrementAsyncFailure(error.message || 'Unknown error'));
    })
  );
