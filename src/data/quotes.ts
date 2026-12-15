export type QuoteFrequency='daily'|'three-days'|'weekly';
export const quotes=[
 'Small moments of encouragement can make a lasting difference.',
 'Give every learner a chance to experience progress.',
 'Practice builds confidence, one attempt at a time.',
 'A good question can open a new way of thinking.',
 'Notice effort before you notice the result.',
 'Make movement a habit, not just a lesson.',
 'Rest is part of getting better.',
 'Listen carefully before offering a solution.',
 'Make room for every student to participate.',
 'A clear routine gives learners room to explore.',
 'Celebrate improvement without comparing children.',
 'Teach the skill and nurture the confidence to try it.',
 'A little preparation makes more time for learning.',
 'Good teamwork begins with making space for others.',
 'Mistakes are useful when we learn from them.',
 'Keep expectations clear and encouragement genuine.',
 'Give feedback that helps someone take the next step.',
 'Movement is for everyone, at every level.',
 'A thoughtful pause can improve the next decision.',
 'Be curious about what your students already know.',
 'Every lesson offers a chance to learn something new.',
 'Consistency matters more than a perfect lesson.',
 'Let students discover what they can do.',
 'Make the simple things worth doing well.',
 'A supportive team makes difficult work easier.',
 'Adjust the challenge, not the belief in the learner.',
 'The best encouragement is specific and sincere.',
 'Good habits grow through small repeated choices.',
 'Teach with patience and plan with purpose.',
 'Find time to notice the quieter successes.',
 'A safe space gives learners courage to experiment.',
 'Show students how to help one another improve.',
 'Leave room for play, curiosity and discovery.',
 'Progress looks different for different learners.',
 'Take care of yourself as you care for others.',
 'Make feedback an invitation to try again.',
 'Build understanding before asking for speed.',
 'A well-timed question can be better than an answer.',
 'Keep learning alongside the people you teach.',
 'Value participation as well as performance.',
 'Strong teams share responsibility and celebrate effort.',
 'A fresh start is available in every lesson.'
] as const;
export function quoteFor(frequency:QuoteFrequency='daily',date=new Date()){
 const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Singapore',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(date);
 const get=(type:string)=>Number(parts.find(p=>p.type===type)?.value);
 const day=Math.floor(Date.UTC(get('year'),get('month')-1,get('day'))/86400000);
 const index=frequency==='weekly'?Math.floor((day+3)/7):frequency==='three-days'?Math.floor(day/3):day;
 return quotes[((index%quotes.length)+quotes.length)%quotes.length];
}
export const quoteLabel=(f:QuoteFrequency)=>f==='weekly'?'Quote of the week':f==='three-days'?'A moment of reflection':'Quote of the day';
