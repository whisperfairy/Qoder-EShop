import { combineEpics } from 'redux-observable';
import { incrementAsyncEpic } from './counter.epic';

// Root Epic - combines all epics
export const rootEpic = combineEpics(
  incrementAsyncEpic
  // Add more epics here as needed
);
