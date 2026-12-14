export type SceneType='sunny'|'partly'|'cloudy'|'rain'|'heavy'|'storm'|'haze'|'night'|'neutral';
export const sceneImages:Record<SceneType,string|null>={sunny:'/visuals/weather/sunny.webp',partly:'/visuals/weather/sunny.webp',cloudy:'/visuals/weather/cloudy.webp',rain:'/visuals/weather/rain.webp',heavy:'/visuals/weather/rain.webp',storm:'/visuals/weather/storm.webp',haze:'/visuals/weather/haze.webp',night:'/visuals/weather/sunny.webp',neutral:null};
export function weatherScene(condition:string,now=Date.now()):SceneType {
 const value=condition.trim().toLowerCase();
 const hour=Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Singapore',hour:'2-digit',hourCycle:'h23'}).format(now));
 if(/thunder|storm|lightning/.test(value))return 'storm';
 if(/heavy|intense/.test(value)&&/rain|shower/.test(value))return 'heavy';
 if(/rain|shower|drizzle/.test(value))return 'rain';
 if(/haz[ey]|mist|fog/.test(value))return 'haze';
 if(/fair \(night\)|clear night|^night$/.test(value))return 'night';
 if(/partly|partially/.test(value)&&/cloud/.test(value))return 'partly';
 if(/cloud|overcast/.test(value))return 'cloudy';
 if(/fair \(day\)|fair and warm/.test(value))return 'sunny';
 if(/fair|sunny|clear/.test(value))return hour<7||hour>=19?'night':'sunny';
 return 'neutral';
}
export const sceneLabels:Record<SceneType,string>={sunny:'FAIR / SUNNY',partly:'PARTLY CLOUDY',cloudy:'CLOUDY',rain:'RAIN / SHOWERS',heavy:'HEAVY RAIN',storm:'THUNDERY SHOWERS',haze:'HAZE / MIST',night:'FAIR AT NIGHT',neutral:'WEATHER UNAVAILABLE'};
