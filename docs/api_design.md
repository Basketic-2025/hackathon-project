# API Design (Node.js + Express)

## Base URL
`/api/v1`

## 1. Farm Profile

### `GET /profile`
Returns the current user's farm profile.

### `PUT /profile`
Updates farm details.
**Request:**
```json
{
  "location": "Kenya, Rift Valley",
  "size": 5,
  "unit": "hectares",
  "crops": ["maize", "beans"],
  "livestock": [{"type": "cows", "count": 4}],
  "inputs": {
    "fertilizer_type": "DAP",
    "fertilizer_amount": 500
  }
}
```

## 2. Baselines

### `POST /baseline/calculate`
Triggers emission/cost calculation based on current profile.
**Response:**
```json
{
  "emissions": {
    "total_co2e": 1200,
    "breakdown": {"fertilizer": 800, "fuel": 200, "livestock": 200}
  },
  "costs": {
    "total_usd": 450,
    "breakdown": {"inputs": 300, "fuel": 150}
  }
}
```

## 3. Recommendations

### `POST /recommendations/generate`
Calls LLM to generate specific advice.
**Response:**
```json
{
  "recommendations": [
    {
      "id": "rec_001",
      "type": "win-win",
      "title": "Switch to Precision Fertilizer Application",
      "description": "Apply fertilizer only near the roots.",
      "impact": "Save $50/acre, Reduce CO2 by 10%"
    }
  ]
}
```

## 4. Chatbot

### `POST /chat/message`
Handles both text and voice (if voice is sent as blob, otherwise text).

**Request:**
```json
{
  "message": "How can I reduce my fertilizer costs?",
  "language": "sw",
  "context_id": "session_123"
}
```

**Response:**
```json
{
  "text": "Unaweza kutumia mbolea kidogo kwa kuweka karibu na mizizi...",
  "audio_url": "/api/audio/response_123.mp3", // Optional if server-side TTS
  "suggested_actions": ["View Fertilizer Guide"]
}
```

## 5. Voice Services (Optional Proxy)

### `POST /voice/stt`
Accepts audio blob, returns text.

### `POST /voice/tts`
Accepts text, returns audio blob.

