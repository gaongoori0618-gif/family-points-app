import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';
export default async function handler(req:VercelRequest,res:VercelResponse){
 const secret=process.env.CRON_SECRET;
 if(secret && req.headers.authorization!==`Bearer ${secret}`) return res.status(401).json({error:'unauthorized'});
 const url=process.env.SUPABASE_URL, key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!url||!key)return res.status(500).json({error:'Missing Supabase server environment variables'});
 const db=createClient(url,key,{auth:{persistSession:false}});
 const {data:expired,error}=await db.from('album').select('id,photo_paths').lte('expires_at',new Date().toISOString());
 if(error)return res.status(500).json({error:error.message});
 const paths=(expired||[]).flatMap(x=>x.photo_paths||[]);
 if(paths.length){const {error:removeError}=await db.storage.from('proofs').remove(paths);if(removeError)return res.status(500).json({error:removeError.message});}
 if(expired?.length){const {error:deleteError}=await db.from('album').delete().in('id',expired.map(x=>x.id));if(deleteError)return res.status(500).json({error:deleteError.message});}
 return res.status(200).json({deleted_albums:expired?.length||0,deleted_photos:paths.length});
}
