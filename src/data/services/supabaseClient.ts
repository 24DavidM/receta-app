import {createClient} from '@supabase/supabase-js'
import "react-native-url-polyfill/auto";

// Obtenemos las credenciales de Supabase desde las variables de entorno
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

// Validamos que las variables de entorno estén definidas
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error("Falta de definir las variables de entorno de Supabase en el .env SUPABASE_URL o SUPABASE_ANON_KEY");
}

// Creamos el cliente de Supabase
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY,{
    auth: {
        // No usamos AsyncStorage
        storage: undefined,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
})
