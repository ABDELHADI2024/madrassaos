import {expect,it} from 'vitest';
import {isOwnSchoolPath} from './path';
it('allows a file from this school',()=>expect(isOwnSchoolPath('s','s/classes/file.pdf')).toBe(true));
it.each([null,'','s2/file','s/../other/file','s/%2e%2e/file','s//file','s/a?b','s/a\\b'])('rejects invalid document path %s',path=>{
  expect(isOwnSchoolPath('s',path)).toBe(false);
});
