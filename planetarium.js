/** This controls the planetarium banner on the homepage, providing information on time of day, date, and what the night sky currently looks like in Tamriel.*/

const constellations = [
  
  {
    name: "The Serpent",
    month: 0,
    stars: [[0,0], [15,45], [10,-45], [-25,1], [-26,-5]],
    lines: [[0,1], [0,2], [0,3], [0,4]]
  },
  {
    name: "The Ritual",
    month: 1,
    stars: [[0,0], [25,40], [-20,50], [-35,40], [35,-25], [34,-47], [-10,-55]],
    lines: [[0,1], [1,2], [2,3], [0,4], [4,5], [5,6]]
  },
  {
    name: "The Lover",
    month: 2,
    stars: [[-10,20], [-25,10], [-34,18], [-28,40], [-16, 47], [15,46], [25,30], [15,16], [17,-8], [5, -7], [2, -60], [-23, -45]],
    lines: [[0,1], [1,2], [2,3], [3,4], [4,5], [5,6], [6,7], [7,8], [8,9], [9,10], [10,11]]
  },
  {
    name: "The Lord",
    month: 3,
    stars: [],
    lines: []
  },
  {
    name: "The Mage",
    month: 4,
    stars: [],
    lines: []
  },
  {
    name: "The Shadow",
    month: 5,
    stars: [[25,25], [20,50], [40,-5], [0,-40], [-35,-5]],
    lines: [[0,1], [0,2], [2,3], [3,4]]
  },
  {
    name: "The Steed",
    month: 6,
    stars: [],
    lines: []
  },
  {
    name: "The Apprentice",
    month: 7,
    stars: [[2,0], [0,40], [-16,7], [-14,-4], [20,20], [26,36], [29,5], [9,-18]],
    lines: [[0, 1], [0, 2], [2, 3], [3,0], [0,4], [4,5], [4,6], [6,0], [0,7]] 
  },
  {
    name: "The Warrior",
    month: 8,
    stars: [],
    lines: []
  },
  {
    name: "The Lady",
    month: 9,
    stars: [[25,25], [15,50], [-25,-25], [35,-65]],
    lines: [[0,1], [0,2], [2,3]]
  },
  {
    name: "The Tower",
    month: 10,
    stars: [],
    lines: []
  },
  {
    name: "The Atronach",
    month: 11,
    stars: [],
    lines: []
  },
    {
    name: "The Thief",
    month: 12,
    stars: [[0,0], [1,12], [-8, 12], [15,40], [-40, 4], [-15,-10], [-20,-20], [80,40], [95,-10], [35,3.5], [48,-15], [34,-27], [-10,-55], [5,-70], [46,-35], [65,-9], [70,-37], [90,-45], [95,-47], [100,-48]],
    lines: [[0,1], [0,2], [1,2], [1,3], [2,3], [0,4], [0,5], [5,6], [0,7], [7,8], [0,9], [9,10], [10,11], [0,11], [11,14], [11,12], [12,13], [9,15], [15,16], [16,17], [17,18], [18,19]]
  },
];

