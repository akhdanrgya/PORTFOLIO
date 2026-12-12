import { supabaseServer } from '@/lib/supabaseServer';
import SiteShell from '@/components/site/SiteShell';
import AboutClient from '@/components/portfolio/pages/AboutClient';
import type { About } from '@/lib/supabase';

export const revalidate = 60;

export default async function AboutPage() {
  const { data } = await supabaseServer
    .from('about')
    .select('*')
    .order('updated_at', { ascending: false })
    .limit(1)
    .single();

  const about = (data as About) ?? null;

  return (
    <SiteShell>
      <AboutClient about={about} />
    </SiteShell>
  );
}
