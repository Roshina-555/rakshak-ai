-- =================================================================
-- RAKSHAK AI — PostgreSQL Database Schema
-- Production-ready schema with indexes, constraints & audit fields
-- =================================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =================================================================
-- USERS & AUTH
-- =================================================================
CREATE TABLE users (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email           VARCHAR(255) UNIQUE NOT NULL,
    name            VARCHAR(255) NOT NULL,
    phone           VARCHAR(20),
    password_hash   TEXT NOT NULL,
    role            VARCHAR(50) NOT NULL DEFAULT 'citizen'
                    CHECK (role IN ('citizen','police','cyber_cell','rbi','bank','telecom','admin')),
    is_active       BOOLEAN DEFAULT TRUE,
    is_verified     BOOLEAN DEFAULT FALSE,
    aadhaar_hash    TEXT,                    -- Hashed, not stored in plaintext
    state           VARCHAR(100),
    district        VARCHAR(100),
    police_station  VARCHAR(255),
    badge_number    VARCHAR(50),             -- For police users
    last_login      TIMESTAMPTZ,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_district ON users(state, district);


-- =================================================================
-- COMPLAINTS / SCAM REPORTS
-- =================================================================
CREATE TABLE complaints (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    complaint_no    VARCHAR(20) UNIQUE NOT NULL, -- e.g. CMP-2024-7821
    user_id         UUID REFERENCES users(id) ON DELETE SET NULL,
    is_anonymous    BOOLEAN DEFAULT FALSE,

    -- Content
    content_type    VARCHAR(50) NOT NULL,        -- sms | email | whatsapp | url | phone | file | voice | video
    content_text    TEXT,
    file_path       TEXT,
    phone_number    VARCHAR(20),
    url             TEXT,

    -- AI Analysis
    risk_score      SMALLINT CHECK (risk_score BETWEEN 0 AND 100),
    fraud_probability DECIMAL(4,3) CHECK (fraud_probability BETWEEN 0 AND 1),
    ai_confidence   DECIMAL(4,3) CHECK (ai_confidence BETWEEN 0 AND 1),
    fraud_category  VARCHAR(100),
    fraud_subcategory VARCHAR(100),
    explanation     TEXT,
    indicators      JSONB DEFAULT '[]',
    recommendations JSONB DEFAULT '[]',
    
    -- Status
    status          VARCHAR(50) DEFAULT 'open'
                    CHECK (status IN ('open','under_investigation','closed','false_positive','referred')),
    assigned_to     UUID REFERENCES users(id),
    priority        VARCHAR(20) DEFAULT 'medium'
                    CHECK (priority IN ('critical','high','medium','low')),

    -- Location
    reported_state  VARCHAR(100),
    reported_district VARCHAR(100),
    lat             DECIMAL(9,6),
    lng             DECIMAL(9,6),

    -- Processing
    processing_agents JSONB DEFAULT '[]',
    processing_time_ms INTEGER,
    
    -- Timestamps
    reported_at     TIMESTAMPTZ DEFAULT NOW(),
    resolved_at     TIMESTAMPTZ,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_complaints_user ON complaints(user_id);
CREATE INDEX idx_complaints_category ON complaints(fraud_category);
CREATE INDEX idx_complaints_risk ON complaints(risk_score DESC);
CREATE INDEX idx_complaints_status ON complaints(status);
CREATE INDEX idx_complaints_location ON complaints(reported_state, reported_district);
CREATE INDEX idx_complaints_reported_at ON complaints(reported_at DESC);
CREATE INDEX idx_complaints_geo ON complaints USING GIST (
    ll_to_earth(lat::float8, lng::float8)
) WHERE lat IS NOT NULL AND lng IS NOT NULL;


-- =================================================================
-- CURRENCY SCANS
-- =================================================================
CREATE TABLE currency_scans (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scan_id         VARCHAR(20) UNIQUE NOT NULL,
    user_id         UUID REFERENCES users(id),
    file_path       TEXT NOT NULL,
    denomination    VARCHAR(20),            -- ₹10 | ₹50 | ₹100 | ₹200 | ₹500 | ₹2000
    verdict         VARCHAR(20)             -- GENUINE | COUNTERFEIT | SUSPECTED
                    CHECK (verdict IN ('GENUINE','COUNTERFEIT','SUSPECTED')),
    confidence      DECIMAL(4,3),
    feature_results JSONB DEFAULT '[]',    -- Array of {name, status, detail}
    fake_regions    JSONB DEFAULT '[]',
    rbi_reference   TEXT,
    annotated_image TEXT,                  -- Path to annotated image
    location_state  VARCHAR(100),
    location_district VARCHAR(100),
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_currency_verdict ON currency_scans(verdict);
CREATE INDEX idx_currency_location ON currency_scans(location_state, location_district);


-- =================================================================
-- VOICE ANALYSES
-- =================================================================
CREATE TABLE voice_analyses (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    analysis_id     VARCHAR(20) UNIQUE NOT NULL,
    user_id         UUID REFERENCES users(id),
    file_path       TEXT NOT NULL,
    duration_seconds DECIMAL(8,2),
    
    -- Results
    transcript      TEXT,
    is_deepfake     BOOLEAN,
    is_ai_generated BOOLEAN,
    deepfake_confidence DECIMAL(4,3),
    govt_impersonation BOOLEAN,
    impersonated_entity VARCHAR(100),
    
    -- Emotion profile
    fear_score      DECIMAL(4,3),
    urgency_score   DECIMAL(4,3),
    threat_score    DECIMAL(4,3),
    manipulation_score DECIMAL(4,3),
    
    flagged_keywords JSONB DEFAULT '[]',
    overall_risk    SMALLINT,
    verdict         TEXT,
    
    created_at      TIMESTAMPTZ DEFAULT NOW()
);


-- =================================================================
-- FRAUD SUSPECTS (linked to Neo4j graph)
-- =================================================================
CREATE TABLE suspects (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    neo4j_node_id   VARCHAR(100) UNIQUE,   -- Reference to Neo4j node
    name            VARCHAR(255),
    aliases         JSONB DEFAULT '[]',
    phone_numbers   JSONB DEFAULT '[]',
    email_addresses JSONB DEFAULT '[]',
    upi_ids         JSONB DEFAULT '[]',
    bank_accounts   JSONB DEFAULT '[]',
    imei_numbers    JSONB DEFAULT '[]',
    ip_addresses    JSONB DEFAULT '[]',
    last_known_state VARCHAR(100),
    last_known_district VARCHAR(100),
    risk_score      SMALLINT,
    fraud_ring_id   UUID,
    status          VARCHAR(50) DEFAULT 'active',
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_suspects_risk ON suspects(risk_score DESC);


-- =================================================================
-- FRAUD RINGS
-- =================================================================
CREATE TABLE fraud_rings (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ring_id         VARCHAR(20) UNIQUE NOT NULL,
    name            VARCHAR(255),
    primary_fraud_type VARCHAR(100),
    estimated_amount_lakhs DECIMAL(12,2),
    active_since    DATE,
    states_active   JSONB DEFAULT '[]',
    members_count   INTEGER DEFAULT 0,
    risk_score      SMALLINT,
    status          VARCHAR(50) DEFAULT 'active',
    created_at      TIMESTAMPTZ DEFAULT NOW()
);


-- =================================================================
-- GEO FRAUD HOTSPOTS (materialized for performance)
-- =================================================================
CREATE TABLE geo_hotspots (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    state           VARCHAR(100) NOT NULL,
    district        VARCHAR(100),
    city            VARCHAR(100),
    lat             DECIMAL(9,6),
    lng             DECIMAL(9,6),
    total_cases     INTEGER DEFAULT 0,
    risk_score      SMALLINT,
    primary_fraud   VARCHAR(100),
    last_updated    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_hotspots_state ON geo_hotspots(state);
CREATE INDEX idx_hotspots_risk ON geo_hotspots(risk_score DESC);


-- =================================================================
-- AUDIT TRAIL
-- =================================================================
CREATE TABLE audit_log (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id     UUID REFERENCES users(id),
    action      VARCHAR(100) NOT NULL,
    resource    VARCHAR(100),
    resource_id UUID,
    ip_address  INET,
    user_agent  TEXT,
    status_code SMALLINT,
    details     JSONB,
    timestamp   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_audit_user ON audit_log(user_id);
CREATE INDEX idx_audit_timestamp ON audit_log(timestamp DESC);
CREATE INDEX idx_audit_action ON audit_log(action);


-- =================================================================
-- TRIGGER: Auto-update updated_at
-- =================================================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_complaints_updated_at BEFORE UPDATE ON complaints FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_suspects_updated_at BEFORE UPDATE ON suspects FOR EACH ROW EXECUTE FUNCTION update_updated_at();
