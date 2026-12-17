import test from 'node:test';
import assert from 'node:assert/strict';
import {createLatestRequest} from './latest-request.mjs';
test('late response cannot overwrite newer data', async () => {
  let old;
  const frames=[];
  const request=createLatestRequest(q=>q==='old'?new Promise(r=>old=r):Promise.resolve('new data'),s=>frames.push(s));
  const first=request('old');
  await request('new');
  old('stale');
  await first;
  assert.deepEqual(frames.at(-1),{status:'success',query:'new',data:'new data'});
});
test('latest failure becomes an error state',async()=>{
  const frames=[];
  await createLatestRequest(async()=>{throw Error('offline')},s=>frames.push(s))('q');
  assert.equal(frames.at(-1).status,'error');
});
