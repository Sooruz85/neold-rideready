-- Enable Row Level Security on all tables
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE rdv ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Allow service role to insert leads" ON leads;
DROP POLICY IF EXISTS "Allow service role to insert events" ON events;
DROP POLICY IF EXISTS "Allow service role to insert rdv" ON rdv;
DROP POLICY IF EXISTS "Allow service role to select leads" ON leads;
DROP POLICY IF EXISTS "Allow service role to select events" ON events;
DROP POLICY IF EXISTS "Allow service role to select rdv" ON rdv;

-- Create policies for service role (API server-side)
CREATE POLICY "Allow service role to insert leads" ON leads
    FOR INSERT WITH CHECK (auth.role() = 'service_role');

CREATE POLICY "Allow service role to insert events" ON events
    FOR INSERT WITH CHECK (auth.role() = 'service_role');

CREATE POLICY "Allow service role to insert rdv" ON rdv
    FOR INSERT WITH CHECK (auth.role() = 'service_role');

CREATE POLICY "Allow service role to select leads" ON leads
    FOR SELECT USING (auth.role() = 'service_role');

CREATE POLICY "Allow service role to select events" ON events
    FOR SELECT USING (auth.role() = 'service_role');

CREATE POLICY "Allow service role to select rdv" ON rdv
    FOR SELECT USING (auth.role() = 'service_role');

-- Optional: Allow anonymous read access to analytics views (for public dashboard)
-- Uncomment if you want to create a public analytics dashboard
-- CREATE POLICY "Allow anonymous read access to analytics_summary" ON analytics_summary
--     FOR SELECT USING (true);

-- CREATE POLICY "Allow anonymous read access to conversion_funnel" ON conversion_funnel
--     FOR SELECT USING (true);

-- Create a function to get lead statistics (for internal use)
CREATE OR REPLACE FUNCTION get_lead_stats()
RETURNS TABLE (
    total_leads BIGINT,
    optin_leads BIGINT,
    conversion_rate NUMERIC,
    avg_distance NUMERIC,
    top_sources TEXT[]
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COUNT(*) as total_leads,
        COUNT(CASE WHEN optin = true THEN 1 END) as optin_leads,
        ROUND(
            (COUNT(CASE WHEN optin = true THEN 1 END)::NUMERIC / COUNT(*)) * 100, 
            2
        ) as conversion_rate,
        ROUND(AVG(km), 2) as avg_distance,
        ARRAY(
            SELECT source 
            FROM (
                SELECT source, COUNT(*) as cnt
                FROM leads 
                GROUP BY source 
                ORDER BY cnt DESC 
                LIMIT 5
            ) top_sources
        ) as top_sources
    FROM leads;
END;
$$;

-- Grant execute permission to service role
GRANT EXECUTE ON FUNCTION get_lead_stats() TO service_role;

-- Create a function to get event statistics
CREATE OR REPLACE FUNCTION get_event_stats(days INTEGER DEFAULT 30)
RETURNS TABLE (
    event_name TEXT,
    event_count BIGINT,
    unique_users BIGINT
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    RETURN QUERY
    SELECT 
        e.name as event_name,
        COUNT(*) as event_count,
        COUNT(DISTINCT e.lead_id) as unique_users
    FROM events e
    WHERE e.created_at >= NOW() - INTERVAL '1 day' * days
    GROUP BY e.name
    ORDER BY event_count DESC;
END;
$$;

-- Grant execute permission to service role
GRANT EXECUTE ON FUNCTION get_event_stats(INTEGER) TO service_role;
