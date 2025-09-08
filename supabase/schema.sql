-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create leads table
CREATE TABLE IF NOT EXISTS leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    km NUMERIC NOT NULL,
    utm JSONB DEFAULT '{}',
    source TEXT DEFAULT 'direct',
    optin BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create events table
CREATE TABLE IF NOT EXISTS events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lead_id UUID REFERENCES leads(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    payload JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create rdv table
CREATE TABLE IF NOT EXISTS rdv (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lead_id UUID REFERENCES leads(id) ON DELETE SET NULL,
    slot TEXT NOT NULL,
    location TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at);
CREATE INDEX IF NOT EXISTS idx_events_lead_id ON events(lead_id);
CREATE INDEX IF NOT EXISTS idx_events_name ON events(name);
CREATE INDEX IF NOT EXISTS idx_events_created_at ON events(created_at);
CREATE INDEX IF NOT EXISTS idx_rdv_lead_id ON rdv(lead_id);
CREATE INDEX IF NOT EXISTS idx_rdv_created_at ON rdv(created_at);

-- Create a view for analytics
CREATE OR REPLACE VIEW analytics_summary AS
SELECT 
    DATE(created_at) as date,
    COUNT(*) as total_leads,
    COUNT(CASE WHEN optin = true THEN 1 END) as optin_leads,
    COUNT(DISTINCT source) as unique_sources,
    AVG(km) as avg_distance
FROM leads 
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- Create a view for conversion funnel
CREATE OR REPLACE VIEW conversion_funnel AS
SELECT 
    'quiz_start' as step,
    COUNT(*) as count
FROM events 
WHERE name = 'view_quiz'
UNION ALL
SELECT 
    'quiz_submit' as step,
    COUNT(*) as count
FROM events 
WHERE name = 'submit_quiz'
UNION ALL
SELECT 
    'simulator_view' as step,
    COUNT(*) as count
FROM events 
WHERE name IN ('view_tco', 'view_fmd')
UNION ALL
SELECT 
    'rdv_book' as step,
    COUNT(*) as count
FROM events 
WHERE name = 'book_rdv';
