(() => {
 const campuses = {
  "reston": {
    "name": "Reston",
    "path": "/",
    "phone": "703-404-9733",
    "address": "11579 Cedar Chase Rd, Herndon, VA 20170",
    "visit": "We look forward to meeting you. Allow about 45 minutes for your visit. You can park in the family lot."
  },
  "chantilly": {
    "name": "Chantilly",
    "path": "/preschool-chantilly-va",
    "phone": "571-676-5809",
    "address": "4550 Walney Road, Chantilly, VA 20151",
    "visit": "We look forward to meeting you. Allow 45–60 minutes for your visit. You can park on site."
  },
  "montclair": {
    "name": "Montclair",
    "path": "/preschool-montclair-va",
    "phone": "703-546-1627",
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
 let data;
 try { data = JSON.parse(sessionStorage.getItem('illuminate-result')); } catch {}
 const age = Date.now() - data?.at;
 if (data?.kind !== kind || !(age >= 0 && age < 1800000) ||
     !Object.prototype.hasOwnProperty.call(campuses, data.campus)) return;
 const { name, path, phone, address, visit } = campuses[data.campus];
 const el = id => document.getElementById(id);
 el('campus').textContent = name + ' campus';
 el('campus').hidden = false;
 el('school').textContent = 'Illuminate Montessori at ' + name;
 el('street').textContent = address;
 el('phone').textContent = phone;
 el('phone').href = 'tel:' + phone.replace(/-/g, '');
 document.querySelector('address').hidden = false;
 el('back').href = isTour ? path : path + '#booking';
 el('back').textContent = isTour ? 'Back to the ' + name + ' campus' : 'Schedule a tour';
 if (!isTour) {
   el('copy').textContent = 'The ' + name + ' team will reply by email. If you’d also like to see the classrooms, choose a time for a tour.';
   return;
 }
 el('title').textContent = 'Your ' + name + ' tour is booked';
 el('copy').textContent = visit;
 if (data.slot && Number.isFinite(Date.parse(data.slot))) {
   el('time').textContent = new Date(data.slot).toLocaleString('en-US', {
     dateStyle: 'full', timeStyle: 'short', timeZone: 'America/New_York'
   }) + ' Eastern';
   el('time').hidden = false;
 }
})();
