(() => {
 const campuses = {
  "reston": {
    "name": "Reston",
    "lead": "Nicole Maamari",
    "path": "/",
    "address": "11579 Cedar Chase Rd, Herndon, VA 20170",
    "visit": "We look forward to meeting you. Allow about 45 minutes for your visit. You can park in the family lot."
  },
  "chantilly": {
    "name": "Chantilly",
    "lead": "Carla",
    "path": "/preschool-chantilly-va",
    "address": "4550 Walney Road, Chantilly, VA 20151",
    "visit": "We look forward to meeting you. Your tour takes 45 minutes. Allow up to an hour if you have questions. You can park on site."
  },
  "montclair": {
    "name": "Montclair",
    "lead": "Megan",
    "path": "/preschool-montclair-va",
    "address": "3551 Waterway Drive, Montclair, VA 22025",
    "visit": "We look forward to meeting you. Allow about 45 minutes for your visit. You can park on site."
  }
};
 const kind = document.body.dataset.kind;
 const isTour = kind === 'tour';
 if (!isTour && new URLSearchParams(location.search).get('type') === 'tour') {
   location.replace('/thank-you-scheduled' + location.search);
   return;
 }
 document.getElementById('phone').addEventListener('click', () => {
   const campus = data?.campus;
   if (current) window.dataLayer.push({event:'school_call_click', campus});
 });
 let data;
 try { data = JSON.parse(sessionStorage.getItem('illuminate-result')); } catch {}
 const age = Date.now() - data?.at;
 const current = data?.kind === kind && age >= 0 && age < 1800000 &&
   Object.prototype.hasOwnProperty.call(campuses, data.campus);
 if (!current) return;
 const { name, path, address, visit } = campuses[data.campus];
 const el = id => document.getElementById(id);
 el('campus').textContent = name + ' campus';
 el('school').textContent = 'Illuminate Montessori at ' + name;
 el('street').textContent = address;
 document.querySelector('address').hidden = false;
 el('back').href = isTour ? path : path + '#booking';
 el('back').textContent = isTour ? 'Back to the ' + name + ' campus' : 'Schedule a tour';
 if (!isTour) {
   el('copy').textContent = 'A member of our ' + name + ' team will ' +
     (data.hasPhone === false ? 'reply to the email address you provided.' :
      'get back to you by email or call you at the number you provided.');
   el('tour-invite').hidden = false;
   return;
 }
 el('copy').textContent = visit;
 el('meet').textContent = 'Tell ' + campuses[data.campus].lead +
   ' what your child enjoys and share any questions you have about starting school.';
 if (data.slot && Number.isFinite(Date.parse(data.slot))) {
   el('time').textContent = new Date(data.slot).toLocaleString('en-US', {
     dateStyle: 'full', timeStyle: 'short', timeZone: 'America/New_York'
   }) + ' Eastern';
   el('time').hidden = false;
 }
})();
