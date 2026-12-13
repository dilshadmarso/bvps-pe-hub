export type VenueName = string;
export type Teacher = { initials:string; name:string; levels:string[] };
export type ScheduleLesson = { id:string; week:'A'|'B'|'C'; day:string; start:string; end:string; teacher:string; className:string; venue:VenueName; venueColour?:string; category?:import('./commitments').Category };
export type WeatherSnapshot = { condition:'sunny'|'cloudy'|'rain'|'storm'|'haze'; temperature:number; psi:number; psiLabel:string; lightning:string };
export type PeNote = { id:string; text:string; tone?:'info'|'alert' };
export type SowItem = { id:string; level:string; week:number; periods:number|null; learningArea:string; activity:string };
export type AssessmentItem = { id:string; title:string; level:string; description:string; criteria:string[] };
