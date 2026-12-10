import { beforeEach,describe,expect,it } from 'vitest';import { clearTeacherProfile,getTeacherProfile,setTeacherProfile } from './teacherProfile';
describe('teacher profile',()=>{beforeEach(()=>localStorage.clear());it('persists and clears teacher initials',()=>{setTeacherProfile('DS');expect(getTeacherProfile()).toBe('DS');clearTeacherProfile();expect(getTeacherProfile()).toBeNull()})});
