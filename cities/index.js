/* The cities in the series. The homepage builds its chooser from this list and js/boot.js loads a city's files from it.
   To add a city follow PLAYBOOK.md, then add an entry here. `stats` is filled in by: node tools/check.js <id> --stats
   `aka` lists older or other names, so the homepage search finds the city by them. */
window.CITIES = [
  {
    id: 'bengaluru', no: 1, name: 'Bengaluru', aka: ['Bangalore', 'Bengalooru'], region: 'Karnataka, India', span: 'c. 890 – 2026',
    line: 'From a hero stone in Begur to the Pink Line: forts, sieges, a cantonment, tanks drained and suburbs laid out, year by year.',
    files: ['geo', 'city', 'eras', 'places', 'events-1', 'events-2', 'events-3', 'events-4'],
    stats: { events: 223, eras: 17, places: 91 }
  },
  {
    id: 'kolkata', no: 2, name: 'Kolkata', aka: ['Calcutta'], region: 'West Bengal, India', span: 'c. 1495 – 2026',
    line: 'Three villages on the Hooghly become the capital of British India, then a city of partition, politics and the country’s first metro.',
    files: ['geo', 'city', 'eras', 'places', 'events-1', 'events-2', 'events-3', 'events-3b', 'events-4'],
    stats: { events: 288, eras: 12, places: 95 }
  },
  {
    id: 'mumbai', no: 3, name: 'Mumbai', aka: ['Bombay'], region: 'Maharashtra, India', span: 'c. 150 – 2026',
    line: 'Seven tidal islands joined by causeways and reclamation: a Portuguese dowry becomes the Company’s port, a mill city, and a metropolis that keeps building into the sea.',
    files: ['geo', 'city', 'eras', 'places', 'events-1', 'events-2', 'events-3', 'events-3b', 'events-4'],
    stats: { events: 345, eras: 13, places: 100 }
  },
  {
    id: 'delhi', no: 4, name: 'Delhi', aka: ['Shahjahanabad', 'New Delhi', 'Old Delhi', 'Dilli', 'Indraprastha'], region: 'National Capital Territory, India', span: 'c. 400 – 2026',
    line: 'City after city on the same plain: Lal Kot, Siri, Tughlaqabad, Firozabad, Shahjahanabad, then an imperial capital and a metropolis of thirty million.',
    files: ['geo', 'city', 'eras', 'places', 'events-1', 'events-1b', 'events-2', 'events-3', 'events-3b', 'events-4'],
    stats: { events: 457, eras: 23, places: 131 }
  },
  {
    id: 'newyork', no: 5, name: 'New York', aka: ['New Amsterdam', 'New York City', 'NYC', 'Manhattan', 'Brooklyn'], region: 'New York, USA', span: 'c. 250 – 2026',
    line: 'A Dutch trading post at the tip of a Lenape island becomes a British garrison, a canal port, five boroughs joined by bridges and subways, and a skyline rebuilt again and again.',
    files: ['geo', 'city', 'eras', 'places', 'events-1', 'events-2', 'events-3', 'events-3b', 'events-4'],
    stats: { events: 488, eras: 21, places: 142 }
  }
];
