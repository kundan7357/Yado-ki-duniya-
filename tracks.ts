import {Track} from "../types";
const covers=[
"https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
"https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80",
"https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80",
"https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80",
"https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=800&q=80",
"https://images.unsplash.com/photo-1539375665275-f9de415ef9ac?auto=format&fit=crop&w=800&q=80",
"https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80",
"https://images.unsplash.com/photo-1487180144351-b8472da7d491?auto=format&fit=crop&w=800&q=80"];
const names=[["Pehli Yaad","Suroor Ensemble","Dil Ki Awaaz","Romantic 90s",1995],["Raat Ka Jadoo","Playback Legend","Safar 1998","Bollywood Dance",1998],["Khamosh Raat","Suroor Kumar","Raat Ke Humsafar","Late Night 90s",1993],["Dard Ki Dhun","Anuradha V.","Dard-e-Dil","Sad Songs",1992],["Pehla Pyaar","S. P. Melody","Pyar Ka Mausam","Love Classics",1996],["Cassette Rewind","The 90s Ensemble","Cinema Magic","Movie Memories",1999],["Golden Voice","Udit & Alka Harmony","Aashique Yaadein","Playback Legends",1994],["Gumnam Melody","Uncredited Maestro","Gumnam Melody","Forgotten Gems",1991]] as const;
export const DEMO_TRACKS:Track[]=names.map((n,i)=>({id:`demo-${i+1}`,title:n[0],artist:n[1],movie:n[2],category:n[3],year:n[4],duration:210+i*9,cover:covers[i],audioUrl:`/audio/demo-0${i+1}.mp3`,isDemo:true}));