# 🤖 AIZEN-OS - Sistema Operacional de Inteligência

Uma plataforma **multi-agente**, **mobile-first** com capacidades de **auto-reprogramação**, **síntese de voz** e **orquestração inteligente de tarefas**.

## 🎯 Features Principais

✅ **Auto-Reprogramação Dinâmica** - Gere, modifique e faça deploy de código via prompts naturais
✅ **Orquestrador de Agentes** - Sincronize múltiplos agentes (BI, DevOps, UX, Security, VoiceAI)
✅ **Dashboard Mobile** - Interface otimizada para Android com estética JARVIS
✅ **Síntese de Voz** - Integração ElevenLabs com voz Aizen Sousuke
✅ **API Bridge** - Integração WhatsApp/Instagram para notificações
✅ **Meta-Reasoning** - Validação proativa de decisões e detecção de inconsistências
✅ **Monitoramento Real-Time** - WebSocket para métricas em tempo real

## 🚀 Quick Start

### Backend
```bash
npm install
npm run dev
```

### Mobile
```bash
cd mobile
expo start
```

### Web
```bash
cd web
npm run dev
```

## 📋 Endpoints Principais

| Método | Rota | Descrição |
|--------|------|----------|
| GET | `/api/metrics` | Obter métricas de qualidade |
| POST | `/api/reprogrammer` | Gerar novo componente |
| POST | `/api/reprogrammer/modify` | Modificar código existente |
| POST | `/api/reprogrammer/deploy` | Fazer deploy de código |
| POST | `/api/voice` | Síntese de voz |
| POST | `/api/orchestrator/execute` | Executar tarefa multi-agente |
| POST | `/api/monitoring/start` | Iniciar monitoramento |

## 📝 Comandos de Teste

```bash
# Obter métricas
curl http://localhost:5000/api/metrics

# Gerar componente
curl -X POST http://localhost:5000/api/reprogrammer \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Um botão azul com hover", "componentType": "react"}'

# Fazer deploy
curl -X POST http://localhost:5000/api/reprogrammer/deploy \
  -H "Content-Type: application/json" \
  -d '{"codeId": "comp_123", "environment": "staging"}'
```

## 🏗️ Arquitetura

```
AIZEN-OS
├── Backend (Node.js + Express)
│   ├── auto-reprogrammer/ (Code Generation)
│   ├── orchestrator/ (Agent Management)
│   ├── meta-reasoning/ (Decision Validation)
│   ├── voice/ (Voice Synthesis)
│   ├── api-bridge/ (WhatsApp/Instagram)
│   └── utils/ (Logger, Helpers)
├── Mobile (React Native - Expo)
│   ├── screens/
│   ├── components/
│   ├── services/
│   └── app.json
├── Web (React + Three.js)
│   ├── src/
│   ├── public/
│   └── package.json
├── Database
│   └── schema.sql
└── docs/
    └── API.md
```

## 🔐 Segurança

- JWT para autenticação
- Validação de prompts via Meta-Reasoning
- Rate limiting em endpoints
- CORS configurado
- Logs de auditoria completos
- Sanitização de inputs

## 📞 Suporte

Contato: `01sergiodn-boop@github.com`

---

**"A solução já estava evidente..."** - AIZEN-OS
