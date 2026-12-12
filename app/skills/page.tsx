import { supabaseServer } from '@/lib/supabaseServer';
import SiteShell from '@/components/site/SiteShell';
import SkillsClient from '@/components/portfolio/pages/SkillsClient';
import type { Skill } from '@/lib/supabase';

export const revalidate = 60;

export default async function SkillsPage() {
  const { data } = await supabaseServer.from('skills').select('*').order('order_index');

  const skills = (data as Skill[]) ?? [];

  return (
    <SiteShell>
      <SkillsClient skills={skills} />
    </SiteShell>
  );
}
