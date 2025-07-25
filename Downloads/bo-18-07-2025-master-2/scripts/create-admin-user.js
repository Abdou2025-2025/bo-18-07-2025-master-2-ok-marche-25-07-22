const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.VITE_SUPABASE_ANON_KEY || '';

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('Veuillez définir VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY dans votre environnement.');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function createAdmin() {
  const { data, error } = await supabase.auth.signUp({
    email: 'admin@test.fr',
    password: '123456',
    options: {
      data: { name: 'Admin', role: 'admin' }
    }
  });

  if (error) {
    console.error("Erreur lors de la création de l'utilisateur admin :", error.message);
    process.exit(1);
  }
  console.log('Utilisateur admin créé avec succès :', data.user?.email);
}

createAdmin(); 