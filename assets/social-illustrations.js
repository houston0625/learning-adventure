/* 第三、四單元的原創示意圖。物件以 120×106 的範圍繪製。 */
const SocialArt = (() => {
  const drawings = {
    hotpot: '<path d="M42 34q-10-9 0-19m19 19q-10-9 0-19m19 19q-10-9 0-19" fill="none" stroke="#9e7060" stroke-width="3" stroke-linecap="round"/><ellipse cx="60" cy="57" rx="55" ry="32" fill="#e2aa75"/><ellipse cx="60" cy="56" rx="34" ry="17" fill="#9c534b"/><path d="M27 56q5 22 18 25h30q13-3 18-25" fill="#a85347"/><ellipse cx="60" cy="55" rx="30" ry="12" fill="#ffd48e"/><path d="m47 53 6-6m13 12 8-7m-18 7 8-7" stroke="#738c50" stroke-width="4" stroke-linecap="round"/>',
    waterLantern: '<path d="M9 77q9-5 18 0t18 0 18 0 18 0 18 0 13 0M14 90q10-5 20 0t20 0 20 0 20 0 15 0" fill="none" stroke="#679bb7" stroke-width="4" stroke-linecap="round"/><path d="M23 63h74l-12 13H35z" fill="#87515b"/><path d="M42 32h36v30H42z" fill="#ffcf72" stroke="#a95958" stroke-width="4"/><path d="m36 32 24-15 24 15zM51 60V34m18 26V34" fill="none" stroke="#a95958" stroke-width="4" stroke-linejoin="round"/>',
    moonCake: '<circle cx="86" cy="30" r="17" fill="#ffdc83"/><path d="M13 72v9q0 14 40 14t40-14v-9" fill="#ac6843"/><path d="M15 69c0-8 8-8 12-12 5-6 17-2 26-4 10 2 21-2 27 4 4 4 13 4 13 12 0 11-18 18-40 18s-38-7-38-18Z" fill="#dea25e" stroke="#a86744" stroke-width="3"/><path d="M38 70q15-17 30 0-15 13-30 0Zm15-8v15" fill="none" stroke="#a86744" stroke-width="3"/>',
    temple: '<path d="M5 45Q18 49 26 36L60 19 94 36Q102 49 115 45L105 54H15Z" fill="#a84d4b"/><path d="M19 54h82v40H19z" fill="#edc08a"/><path d="M16 54h88M32 55v38m56-38v38" fill="none" stroke="#b6544d" stroke-width="7"/><path d="M49 94V66h22v28" fill="#503b50"/><path d="M9 95h102" stroke="#795f66" stroke-width="5" stroke-linecap="round"/>',
    street: '<path d="M7 40h33v53H7zm34-9h38v62H41zm39 9h33v53H80z" fill="#ba604e"/><path d="M7 46h106M7 57h106M7 68h106" stroke="#edaa81" stroke-width="2"/><path d="M14 93V75q9-14 18 0v18m17 0V72q11-18 22 0v21m17 0V75q9-14 18 0v18" fill="#674a47"/><path d="M13 52h18m21-8h16m21 8h18M4 94h112" stroke="#fff0d5" stroke-width="4" stroke-linecap="round"/>',
    shop: '<path d="M12 43h96v51H12z" fill="#f5cf94" stroke="#a97756" stroke-width="3"/><path d="M14 29h92l8 22H6z" fill="#d8806c"/><path d="M23 31l-3 20m21-20-1 20m20-20v20m20-20 1 20m17-20 3 20" stroke="#fff2d9" stroke-width="5"/><path d="M25 65h38v21H25z" fill="#7198a6"/><path d="M77 94V63h17v31" fill="#8b6255"/>',
    arcade: '<path d="M12 94V47q0-21 26-21h44q26 0 26 21v47H92V58q-1-22-32-22T28 58v36Z" fill="#bd6658"/><path d="M10 93h100M15 68h13m65 1h13M22 34l11 10m64-10L87 45M60 24v13" fill="none" stroke="#efd2a6" stroke-width="3"/><path d="M37 84h47" stroke="#9fa98a" stroke-width="4" stroke-linecap="round"/>',
    room: '<path d="M15 89V48L60 22l45 26v41z" fill="#f1d8a4" stroke="#946f5f" stroke-width="3"/><path d="m13 48 47-28 47 28M19 61h82" fill="none" stroke="#b36659" stroke-width="5"/><path d="M39 58V45h18v13m12 21V67h21v12m-67 0h74" fill="none" stroke="#6d8497" stroke-width="4"/>',
    church: '<path d="M22 92V55L60 29l38 26v37z" fill="#ded5c2"/><path d="m14 58 46-33 46 33M60 25V8m-8 8h16" fill="none" stroke="#754c59" stroke-width="5" stroke-linecap="round"/><path d="M49 92V72q11-17 22 0v20z" fill="#9c5a51"/><circle cx="60" cy="49" r="6" fill="#79acbf"/><path d="M18 94h84" stroke="#797485" stroke-width="5" stroke-linecap="round"/>',
    rainbow: '<g fill="none" stroke-width="7"><path d="M10 84a50 50 0 0 1 100 0" stroke="#eb7683"/><path d="M18 84a42 42 0 0 1 84 0" stroke="#f2a760"/><path d="M26 84a34 34 0 0 1 68 0" stroke="#f2ce66"/><path d="M34 84a26 26 0 0 1 52 0" stroke="#8fc486"/><path d="M42 84a18 18 0 0 1 36 0" stroke="#81b9da"/></g>',
    calendar: '<rect x="14" y="24" width="92" height="72" rx="12" fill="#fff6df" stroke="#7994bb" stroke-width="3"/><path d="M14 37q0-13 12-13h68q12 0 12 13v10H14z" fill="#6588bf"/><path d="M36 17v15m48-15v15" stroke="#364e74" stroke-width="5" stroke-linecap="round"/><path d="M32 62h55M32 78h55M49 55v31m21-31v31" stroke="#bbd1e0" stroke-width="3"/><rect x="51" y="64" width="17" height="12" rx="3" fill="#f7c66b"/>',
    field: '<path d="M5 87Q24 67 51 68q31-4 64 19L101 97H8z" fill="#94bc65"/><path d="M12 88h96M27 80h68m-72 13 18-17m51 17-19-17" stroke="#e8e4a6" stroke-width="2"/><path d="M61 76V21m-6 43q-17-2-21-17 18 2 21 17m9-8q18-2 22-18-18 2-22 18" fill="#788b4e" stroke="#788b4e" stroke-width="2"/><path d="M60 54Q45 49 45 39m16 5q15-3 17-15M60 35Q50 28 52 21m9 8 8-12" stroke="#c7954b" stroke-width="5" stroke-linecap="round" fill="none"/>',
    fish: '<path d="M14 69q-5 4-9 0m7 18q12-8 25 0t25 0 25 0 25 0" fill="none" stroke="#99d1dd" stroke-width="4" stroke-linecap="round"/><path d="M15 54Q50 18 88 48l23-15-4 39-20-13Q49 84 15 54Z" fill="#58a1c0"/><path d="M45 40l19-14 12 13m-29 30 15-13 8 12" fill="#6bb6cc"/><circle cx="34" cy="50" r="4" fill="#293f63"/>',
    lantern: '<path d="M59 10v17m0 51v15m-9-3-4 10m22-10 4 10" stroke="#a57847" stroke-width="3" stroke-linecap="round"/><ellipse cx="59" cy="53" rx="37" ry="29" fill="#e98176"/><ellipse cx="59" cy="53" rx="22" ry="29" fill="none" stroke="#ffcf8f" stroke-width="3"/><path d="M59 26v53M44 24h30M44 81h30" stroke="#ffcf8f" stroke-width="3"/>',
    book: '<path d="M59 36Q39 19 10 30v53q29-11 49 6 23-17 51-6V30Q80 19 59 36Z" fill="#fffae9" stroke="#537e87" stroke-width="4" stroke-linejoin="round"/><path d="M59 36v53m-39-45q16-5 30 5m-30 8q16-5 30 5m21-13q14-10 29-5m-29 18q14-10 29-5" fill="none" stroke="#b2cdd2" stroke-width="3" stroke-linecap="round"/>',
    letter: '<rect x="12" y="28" width="96" height="57" rx="10" fill="#fff2da" stroke="#be8876" stroke-width="3"/><path d="m14 33 42 33q4 3 8 0l42-33" fill="none" stroke="#be8876" stroke-width="3"/><path d="M60 67q-19-13-11-20 6-5 11 2 5-7 11-2 8 7-11 20" fill="#db7c86"/>',
    earth: '<circle cx="60" cy="55" r="40" fill="#7cb6d8"/><path d="m31 32 13-8 13 7 3 11-9 6 7 10-7 11-2 17-13-12-1-16-12-8zm49-9 14 13 5 15-14 3-7 11-11-2 2-13 7-7-5-9z" fill="#92c388"/><path d="M25 72q31 30 63 2" fill="none" stroke="#c7e4f0" stroke-width="3" opacity=".7"/>',
    sun: '<circle cx="60" cy="53" r="22" fill="#f5bf56"/><path d="M60 16v9m0 56v9M24 53h9m54 0h9M35 28l7 7m36 36 7 7m0-50-7 7M42 71l-7 7" stroke="#e6a747" stroke-width="5" stroke-linecap="round"/>',
    moon: '<circle cx="60" cy="54" r="35" fill="#7d86b9"/><path d="M69 30a26 26 0 1 0 16 37A29 29 0 0 1 69 30Z" fill="#ffedaa"/><path d="M83 40v10m-5-5h10M36 49h6m-3-3v6" stroke="#fff2b9" stroke-width="2" stroke-linecap="round"/>'
  };
  function icon(name, x, y, scale = 1) {
    return '<g aria-hidden="true" transform="translate('+x+','+y+') scale('+scale+')">'+drawings[name]+'</g>';
  }
  function landscape(width, height, unit, night = false) {
    const y = height * .72;
    const faith = unit === 3;
    const sky = night ? '#c8c9ed' : faith ? '#f9e3dc' : '#d6eaf6';
    const hills = faith ? '#ddc0c9' : '#b9d9d8';
    return '<rect width="'+width+'" height="'+height+'" fill="'+sky+'"/>'+
      Pik.cloud(width*.17,height*.21,.76)+Pik.cloud(width*.78,height*.16,.85)+
      '<path d="M0 '+y+'Q'+width*.16+' '+height*.35+' '+width*.37+' '+y+'Q'+width*.62+' '+height*.31+' '+width+' '+y+'V'+height+'H0Z" fill="'+hills+'"/>'+
      '<path d="M0 '+(y+14)+'Q'+width*.42+' '+(y-32)+' '+width+' '+(y+14)+'V'+height+'H0Z" fill="#a5c887"/>'+
      '<path d="M0 '+(height*.88)+'Q'+width*.43+' '+height*.69+' '+width+' '+height*.91+'V'+height+'H0Z" fill="#f4dbb2"/>';
  }
  function cover(target, icons, unit, wide = false) {
    const width = wide ? 1000 : 320;
    const height = wide ? 300 : 180;
    const size = wide ? 1.23 : .78;
    const step = wide ? 172 : 90;
    const art = icons.map((key, index) => icon(key, width*.52 + (index-(icons.length-1)/2)*step - 60*size, wide ? 99 : 35, size)).join('');
    const crew = wide
      ? Pik.shuffle([...Pik.KEYS]).map((key, i) => Pik.pikAt(key, 148+100*i,289,.52,i%2 ? '' : 'wave')).join('')
      : Pik.pikAt(Pik.next(),57,170,.36,'wave')+Pik.pikAt(Pik.next(),267,174,.32);
    target.innerHTML = landscape(width,height,unit)+art+crew;
  }
  return {icon,landscape,cover};
})();
