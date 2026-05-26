# AIZEN-OS API Documentation

## Base URL
```
http://localhost:5000
```

## Endpoints

### 1. Get Metrics
**GET** `/api/metrics`

Retorna as métricas de qualidade do sistema.

**Response:**
```json
{
  "fcr": 87.5,
  "tma": 245.3,
  "rechamadas": 12,
  "satisfacao": 4.2,
  "agents": [...],
  "timestamp": "2026-05-26T10:30:00Z"
}
```

### 2. Generate Component
**POST** `/api/reprogrammer`

Gera um novo componente React baseado em um prompt.

**Request:**
```json
{
  "prompt": "Um botão azul com efeito hover",
  "componentType": "react"
}
```

**Response:**
```json
{
  "success": true,
  "code": "export default function...",
  "validation": {
    "isValid": true,
    "errors": [],
    "codeQuality": 100
  }
}
```

### 3. Modify Code
**POST** `/api/reprogrammer/modify`

Modifica um arquivo de código existente.

**Request:**
```json
{
  "filePath": "./src/components/Button.jsx",
  "modification": "Adicionar animação de rotação",
  "reason": "Melhorar experiência do usuário"
}
```

### 4. Deploy Code
**POST** `/api/reprogrammer/deploy`

Faz deploy de um componente gerado.

**Request:**
```json
{
  "codeId": "comp_1234567890",
  "environment": "staging"
}
```

**Response:**
```json
{
  "success": true,
  "codeId": "comp_1234567890",
  "environment": "staging",
  "path": "./deployments/staging/comp_1234567890.jsx",
  "timestamp": "2026-05-26T10:30:00Z"
}
```

### 5. Voice Synthesis
**POST** `/api/voice`

Sintetiza texto em áudio.

**Request:**
```json
{
  "text": "A solução já estava evidente",
  "voiceId": "aizen"
}
```

**Response:** Audio stream (MP3)

### 6. Execute Task
**POST** `/api/orchestrator/execute`

Executa uma tarefa coordenada por múltiplos agentes.

**Request:**
```json
{
  "task": "Analisar métricas de qualidade",
  "agents": ["BI", "Security"],
  "priority": 8
}
```

### 7. Start Monitoring
**POST** `/api/monitoring/start`

Inicia o protocolo de monitoramento contínuo.

**Response:**
```json
{
  "status": "monitoring_active"
}
```

## Error Handling

Todos os erros retornam com status HTTP apropriado:

```json
{
  "error": "Descrição do erro",
  "details": "Detalhes adicionais (opcional)"
}
```

## Authentication

Futuras versões incluirão autenticação JWT. Atualmente, não há autenticação requerida.
