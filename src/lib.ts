import {createClient} from '@supabase/supabase-js';
const url=import.meta.env.VITE_SUPABASE_URL as string|undefined;const key=import.meta.env.VITE_SUPABASE_ANON_KEY as string|undefined;
export const configured=Boolean(url&&key);export const supabase=configured?createClient(url!,key!):null;
export const missions=[
{id:'walk',name:'마리 산책시키기',points:1,min:1,max:2,guide:'산책 도중 마리와 함께 있는 사진을 찍어 주세요.'},
{id:'play',name:'마리 놀아주기',points:.5,min:1,max:2,guide:'마리와 즐겁게 놀아주는 모습을 찍어 주세요.'},
{id:'pad',name:'마리 패드 갈아주기',points:.5,min:2,max:2,guide:'첫 번째는 갈기 전, 두 번째는 갈아준 후 사진을 선택해 주세요.'},
{id:'food',name:'주말 아침에 마리 밥 주기',points:1,min:1,max:2,guide:'마리에게 밥을 주는 모습을 찍어 주세요.'},
{id:'dishes',name:'설거지 하기',points:2,min:2,max:2,guide:'첫 번째는 설거지 전, 두 번째는 설거지 후 사진을 선택해 주세요.'},
{id:'room',name:'매일 방정리 하기',points:1,min:2,max:2,guide:'첫 번째는 정리 전, 두 번째는 정리 후 사진을 선택해 주세요.'},
{id:'trash',name:'모든 쓰레기 버리기',points:1,min:2,max:2,guide:'첫 번째는 버리기 전, 두 번째는 버린 후 사진을 선택해 주세요.'}
] as const;
export const won=(p:number)=>Math.floor(p/3)*1000;export const fmt=(p:number)=>Number(p).toFixed(1).replace(/\.0$/,'');
