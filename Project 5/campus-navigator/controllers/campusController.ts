import { buildings, getBuilding, getFloor, searchRooms, RoomKind } from '@/data/campusData';
export const CampusController = { getBuildings:()=>buildings, getBuilding, getFloor, search:(query:string,kind:RoomKind)=>searchRooms(query,kind) };
