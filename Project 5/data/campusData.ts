export type RoomKind = 'classroom' | 'office' | 'restroom' | 'elevator' | 'stairs' | 'entrance';
export type Room = { id:string; name:string; number?:string; kind:RoomKind; details:string; accessible?:boolean; person?:string };
export type Floor = { id:string; number:number; rooms:Room[] };
export type Building = { id:string; name:string; code:string; summary:string; location:{x:number;y:number}; floors:Floor[] };
export const buildings: Building[] = [
 {id:'bcb',name:'Billy C. Black',code:'BCB',summary:'Classrooms & faculty offices',location:{x:58,y:35},floors:[
  {id:'bcb-1',number:1,rooms:[
   {id:'101',name:'Room 101',number:'101',kind:'classroom',details:'Lecture hall · Seats 60'},
   {id:'104',name:'Room 104',number:'104',kind:'classroom',details:'Seminar room · Seats 24'},
   {id:'elevator',name:'Main Elevator',kind:'elevator',details:'Near the north entrance',accessible:true},
   {id:'stairs',name:'East Stairwell',kind:'stairs',details:'Connects floors 1-3'},
   {id:'restroom',name:'Restroom',kind:'restroom',details:'Across from Room 101',accessible:true},
   {id:'north',name:'North Entrance',kind:'entrance',details:'Main accessible entry',accessible:true},
   {id:'office-118',name:'Dr. Maya Thompson',number:'118',kind:'office',details:'Academic advising office',person:'Maya Thompson'}]},
  {id:'bcb-2',number:2,rooms:[{id:'201',name:'Room 201',number:'201',kind:'classroom',details:'Computer lab · Seats 32'},{id:'214',name:'Prof. Daniel Lee',number:'214',kind:'office',details:'Computer Science faculty office',person:'Daniel Lee'}]},
  {id:'bcb-3',number:3,rooms:[{id:'301',name:'Room 301',number:'301',kind:'classroom',details:'Lecture room · Seats 40'},{id:'312',name:'Dr. Elena Ruiz',number:'312',kind:'office',details:'Graduation advising',person:'Elena Ruiz'}]}]},
 {id:'hayden',name:'Hayden Library',code:'HAY',summary:'Library, study spaces & services',location:{x:30,y:55},floors:[{id:'hay-1',number:1,rooms:[{id:'h101',name:'Learning Lab',number:'L101',kind:'classroom',details:'Workshop room · Seats 28'},{id:'h110',name:'Research Help Desk',number:'110',kind:'office',details:'Research support office'}]}]},
 {id:'coe',name:'Centerpoint',code:'CTR',summary:'Student services & advising',location:{x:72,y:66},floors:[{id:'ctr-1',number:1,rooms:[{id:'c120',name:'Admissions Office',number:'120',kind:'office',details:'Visitor and admissions support'},{id:'c125',name:'Room 125',number:'125',kind:'classroom',details:'Presentation room · Seats 45'}]}]}
];
export const getBuilding=(id:string)=>buildings.find(b=>b.id===id);
export const getFloor=(buildingId:string,floorId:string)=>getBuilding(buildingId)?.floors.find(f=>f.id===floorId);
export const searchRooms=(query:string,kind:RoomKind)=>{const q=query.trim().toLowerCase();return buildings.flatMap(building=>building.floors.flatMap(floor=>floor.rooms.filter(room=>room.kind===kind && (!q || [room.name,room.number,room.person,building.name,building.code].filter(Boolean).some(v=>String(v).toLowerCase().includes(q)))).map(room=>({room,building,floor}))));};
