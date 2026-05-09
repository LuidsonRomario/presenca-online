import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://hgyzdbataldqyvuetghm.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhneXpkYmF0YWxkcXl2dWV0Z2htIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgyNjk0NjAsImV4cCI6MjA5Mzg0NTQ2MH0.JevKq0brGdQS85A41NT1SOllrrK2-IshO5bjG3duJug'

export const supabase = createClient(supabaseUrl, supabaseKey)