import { supabase } from '@/lib/supabase'
import HomeClient from '@/components/HomeClient'

async function getUpcomingClasses() {
  try {
    const today = new Date().toISOString().split('T')[0]
    const { data, error } = await supabase
      .from('classes')
      .select('*')
      .gte('date', today)
      .order('date', { ascending: true })
      .order('time', { ascending: true })
      .limit(3)

    if (error) {
      console.error('Error fetching classes:', error)
      return []
    }
    return data || []
  } catch (err) {
    console.error('Failed to fetch classes:', err)
    return []
  }
}

export default async function HomePage() {
  const upcomingClasses = await getUpcomingClasses()
  return <HomeClient upcomingClasses={upcomingClasses} />
}
