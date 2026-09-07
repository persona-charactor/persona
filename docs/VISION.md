# Personal Vision & Principles Layer — Phase 12

---

## 1. Core Principles: User Sovereignty & Identity Alignment

The Personal Vision layer is the North Star of the Persona Operating System.

### Epistemic Separation Rule:
- **User-Authored Only**: The Vision Statement, Core Principles, and Core Areas are 100% authored and edited by the user.
- **Zero AI Overwrite**: The AI Companion or Adaptive Engine NEVER modifies, truncates, or overwrites the user's vision statement without explicit, direct user submission.
- **Context Injection Boundary**: Vision statements are injected into LLM reasoning contexts inside safe XML boundary blocks:
  `<user_data context="personal_vision">`
  preventing any possibility of prompt injection or persona hijack.

---

## 2. Data Schema

```typescript
export interface PersonalVision {
  id: string;
  accountId: string;
  statement: string;
  principles: string[];
  coreAreas: string[];
  updatedAt: string;
  createdAt: string;
}
```

---

## 3. Integration with Daily Cadence

1. **Morning Horizon Check**: Displayed in the Life Command Center `Vision` tab to re-center mindset before starting work.
2. **Next Move Context**: When the user clicks "Ask AI Why", the AI Companion verifies whether the recommended next move aligns directly with the stated vision principles.
