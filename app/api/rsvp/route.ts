import mongoose from 'mongoose';
const RSVP=mongoose.models.RSVP||mongoose.model('RSVP',new mongoose.Schema({id:{type:String,unique:true},name:String,attendance:String,wishes:String},{timestamps:true}));
const say=(message:string,status=200)=>Response.json({message},{status});
export async function POST(req:Request){
 const b=await req.json().catch(()=>null);const s=(v:unknown,n:number)=>typeof v==='string'?v.trim().slice(0,n):'';
 const d={id:s(b?.id,40),name:s(b?.name,80),attendance:s(b?.attendance,10),wishes:s(b?.wishes,500)};
 if(!d.id||!d.name||!['accept','decline'].includes(d.attendance))return say('Please enter your name and choose a reply.',400);
 if(!process.env.MONGODB_URI)return say('Replies are not connected yet. Please try later.',503);
 try{await mongoose.connect(process.env.MONGODB_URI);await RSVP.init();await RSVP.create(d);return say('Thank you! Your reply has been received.')}
 catch(e){if((e as {code?:number}).code===11000)return say('We have already received your reply.',409);console.error(e);return say('Something went wrong. Please try again.',500)}}
