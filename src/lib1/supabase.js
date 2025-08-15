import { createClient } from "@supabase/supabase-js";
import Constants from 'expo-constants'


const supabaseUrl = Constants.expoConfig?.extra?.supabaseUrl;
const supabaseAnonKey = Constants.expoConfig?.extra?.supabaseAnonKey;


if(!supabaseUrl || !supabaseAnonKey){
console.error ('Missing Supabase config');
throw new Error ('Supabase Url and Anon Key Must be provided');
}else{
console.log('supabase initialize', supabaseUrl);
}

export const supabase = createClient (supabaseUrl,supabaseAnonKey,
{
    db:{
        schema:'public'},
});