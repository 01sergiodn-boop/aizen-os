-- METRICS TABLE
CREATE TABLE metrics (
  id SERIAL PRIMARY KEY,
  fcr FLOAT NOT NULL,
  tma FLOAT NOT NULL,
  rechamadas INT NOT NULL,
  satisfacao FLOAT NOT NULL,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- AGENTS TABLE
CREATE TABLE agents (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  type VARCHAR(100) NOT NULL,
  status VARCHAR(50) DEFAULT 'idle',
  priority INT DEFAULT 5,
  last_update TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- CODE HISTORY TABLE
CREATE TABLE code_history (
  id SERIAL PRIMARY KEY,
  code_id VARCHAR(100) UNIQUE,
  file_path TEXT,
  modification TEXT,
  reason TEXT,
  status VARCHAR(50),
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- VOICE LOGS TABLE
CREATE TABLE voice_logs (
  id SERIAL PRIMARY KEY,
  text TEXT NOT NULL,
  voice_id VARCHAR(100),
  duration INT,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- MESSAGE QUEUE TABLE
CREATE TABLE message_queue (
  id SERIAL PRIMARY KEY,
  channel VARCHAR(50),
  recipient VARCHAR(200),
  message TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_metrics_timestamp ON metrics(timestamp);
CREATE INDEX idx_code_history_status ON code_history(status);
