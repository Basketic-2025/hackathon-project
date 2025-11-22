# Data Models

## 1. User
```json
{
  "id": "uuid",
  "name": "John Doe",
  "preferred_language": "en", // or 'sw', 'es'
  "created_at": "timestamp"
}
```

## 2. FarmProfile
```json
{
  "user_id": "uuid",
  "location": {
    "country": "string",
    "region": "string",
    "lat_long": "string" // Optional
  },
  "assets": {
    "land_size": "number",
    "land_unit": "hectares", // 'acres', 'hectares'
    "crops": ["string"], // e.g., ['maize', 'wheat']
    "livestock": [
      { "type": "cow", "count": 10 },
      { "type": "goat", "count": 5 }
    ],
    "machinery": ["tractor_diesel", "pump_electric"]
  },
  "usage": {
    "fertilizer": { "type": "string", "annual_amount": "number" },
    "fuel": { "type": "diesel", "annual_liters": "number" }
  }
}
```

## 3. SimulationResult (Emissions/Costs)
```json
{
  "profile_id": "uuid",
  "calculated_at": "timestamp",
  "emissions_total": "number", // kg CO2e
  "emissions_breakdown": {
    "soil": "number",
    "enteric_fermentation": "number", // livestock
    "energy": "number"
  },
  "cost_total": "number",
  "cost_breakdown": {
    "inputs": "number",
    "energy": "number"
  }
}
```

## 4. Recommendation
```json
{
  "id": "uuid",
  "category": "win-win", // 'win-win', 'emission-focus', 'cost-focus'
  "title": "string",
  "short_desc": "string",
  "detailed_desc": "string",
  "impact_metrics": {
    "cost_savings_percent": "number",
    "emission_reduction_percent": "number"
  },
  "difficulty": "medium" // 'low', 'medium', 'high'
}
```

## 5. ActionPlanItem
```json
{
  "id": "uuid",
  "user_id": "uuid",
  "recommendation_id": "uuid",
  "status": "pending", // 'pending', 'in_progress', 'completed'
  "target_date": "date",
  "notes": "string"
}
```

