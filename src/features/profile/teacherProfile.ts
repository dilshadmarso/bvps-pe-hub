const KEY='bvps-pe-hub.teacher';
export const getTeacherProfile=()=>localStorage.getItem(KEY);
export const setTeacherProfile=(initials:string)=>localStorage.setItem(KEY,initials);
export const clearTeacherProfile=()=>localStorage.removeItem(KEY);
