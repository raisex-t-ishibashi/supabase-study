import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL
const supabaseKey = process.env.SUPABASE_KEY // anon key or service_role key

const supabase = createClient(supabaseUrl, supabaseKey)

// fetch data
const fetch = async () => {
  const {data, error} = await supabase
    .from('notes')
    .select()

  console.log('fetched:', data)
}
await fetch()

// retrieve one row of data
const retrieveOne = async () => {
  const {data, error} = await supabase
    .from('notes')
    .select()
    .order('id', { ascending: false })
    .limit(1)
    .single()

  console.log('retrieved one:', data)
}
await retrieveOne()

// retrieve as csv
const retrieveAsCsv = async () => {
  const {data, error} = await supabase
    .from('notes')
    .select()
    .order('id', { ascending: true })
    .csv()
  
  console.log('retrieved as csv:', data)
}
await retrieveAsCsv()

// select data
const select = async () => {
  const {data, error} = await supabase
    .from('notes')
    .select('id, title')
    .eq('id', 2)

  console.log('selected:', data)
}
await select()

// delete data
const del = async () => {
  const {data, error} = await supabase
    .from('notes')
    .delete()
    .eq('id', 3)
    .select()
    
  console.log('deleted:', data)
}
await del()

// insert data
const insert = async () => {
  const {data, error} = await supabase
    .from('notes')
    .insert({ id: 3, created_at: '2025-10-03T09:37:00+00:00', title: 'test_title3', body: 'test_body3' })
    .select()

  console.log('inserted:', data)
}
await insert()

// update data
const update = async () => {
  const {data, error} = await supabase
    .from('notes')
    .update({ title: 'test_test_test'})
    .eq('id', 3)
    .select()

  console.log('updated:', data)
}
await update()

// upsert data
const upsert = async () => {
  const {data, error} = await supabase
    .from('notes')
    .upsert({ id: 3, title: 'test_test_test_test', body: 'test_test_test_test' })
    .select()

  console.log('upserted:', data)
}
await upsert()
