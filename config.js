window.ACADEMY_CONFIG = Object.freeze({url:"https://rjncxzsvwiylnwwyfgks.supabase.co",publishableKey:"sb_publishable_i39bVXKTKd8aqvVvMWy29Q_0_LQNmn-"});

window.AcademySession = (() => {
 const flag='academySessionOnly';
 const temporary=()=>sessionStorage.getItem(flag)==='1';
 const storage={getItem(k){return temporary()?sessionStorage.getItem(k):localStorage.getItem(k)},setItem(k,v){if(temporary()){localStorage.removeItem(k);sessionStorage.setItem(k,v)}else{sessionStorage.removeItem(k);localStorage.setItem(k,v)}},removeItem(k){sessionStorage.removeItem(k);localStorage.removeItem(k)}};
 return {storage,choose(keep){if(keep)sessionStorage.removeItem(flag);else sessionStorage.setItem(flag,'1')}};
})();
