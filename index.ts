export type CategoryType="Romantic 90s"|"Bollywood Dance"|"Late Night 90s"|"Sad Songs"|"Love Classics"|"Movie Memories"|"Playback Legends"|"Forgotten Gems";
export interface Track{id:string;title:string;artist:string;movie:string;category:CategoryType;duration:number;cover:string;audioUrl:string;year:number;isDemo?:boolean;}
export type CurrentTab="home"|"radio"|"playlist"|"favorites"|"about";