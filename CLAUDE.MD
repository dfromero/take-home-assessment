## 📌 Project Context  
This project contains a backend + frontend setup for interacting with Ethereum wallets and sending transactions. A recent technical assessment identified multiple high-priority issues. Claude MUST follow the standards in this file when generating or modifying code.

---

# ✅ CORE OBJECTIVES FOR CLAUDE  
Claude MUST ensure that **all fixes, features, and refactors align with the following priorities**, in order:

1. Apply and correctly configure middleware.  
2. Fix private key handling (never allow raw private keys in requests).  
3. Standardize error responses across controllers, services, and middleware.  
4. Implement provider caching.  
5. Add RPC/API request timeouts.  
6. Improve frontend error handling & UX.  
7. Add copy-to-clipboard utilities.  
8. Add API documentation (Swagger/OpenAPI).

These rules override any previous defaults.

---

# 🛡️ BACKEND REQUIREMENTS

## 1. Middleware Usage (HIGH PRIORITY)
Middleware files **must be actively applied** inside `server.js` in the following order:

1. securityHeaders  
2. rateLimiter  
3. logger  
4. validator  
5. compression (if added)  
6. errorHandler (should always be last)

**Claude must never create middleware files without wiring them in properly.**

---

## 2. Private Key Security Rules
**Never accept or process private keys through an API endpoint.**

Claude must enforce at least one of these options based on the task:

- Remove endpoints that accept private keys (`/wallet/send`).
- Migrate to **client-side signing** using MetaMask / WalletConnect.
- If the user insists on server-side signing, enforce:
  - Authentication
  - Strict rate limits
  - Warnings in comments
  - KMS/Vault-based key storage (never `.env` or request body)

If a request attempts to process a private key, Claude must add comments explaining why this is insecure.

---

## 3. Error Response Standardization  
All backend responses must follow:

```json
{
  "success": false,
  "error": {
    "message": "description of the error",
    "code": "ERR_CODE"
  }
}

Success responses:

{
  "success": true,
  "data": { ... }
}

Claude must reject any inconsistent formats.

⸻

4. Provider Caching

Claude must ensure Web3/Ethers providers use:
	•	A single cached instance per chain/network.
	•	Never re-create providers inside request handlers.

⸻

5. Environment Variable Validation

Claude must generate a /config/validateEnv.js that:
	•	Checks required .env vars on startup.
	•	Throws startup errors if missing.

⸻

6. Request Timeouts

Claude must enforce:
	•	RPC timeouts (ethers/axios)
	•	API timeouts (Express or middleware-based)

Timeouts must default to 10–15 seconds unless specified.

⸻

7. API Structure & Versioning

Endpoints must follow:

/api/v1/wallet/balance
/api/v1/transaction/send

Claude must NOT create unversioned routes.

⸻

8. Compression

Claude should add:

import compression from 'compression';
app.use(compression());

unless instructed otherwise.

⸻

9. Enhanced Health Check

The health endpoint must return:

{
  "status": "ok",
  "uptime": 12345,
  "rpc": "reachable",
  "environment": "production"
}

Claude must include DB/RPC checks if relevant.

⸻

🎨 FRONTEND REQUIREMENTS

1. Global Error Handling

Claude must add:
	•	Global error boundary
	•	API wrapper that standardizes error formats
	•	Retry logic for failed RPC/API calls (configurable)

⸻

2. Copy-to-Clipboard Utilities

All addresses, tx hashes, and keys must include:

navigator.clipboard.writeText(value)

with small tooltip/notification UI.

⸻

3. Input Validation

Claude must validate:
	•	Ethereum addresses
	•	Numbers and amounts
	•	Required fields before submitting forms

Never submit API requests without frontend validation.

⸻

4. Loading States

Claude must always include:
	•	Buttons with “Loading…” state
	•	Skeletons or spinners for long async calls

⸻

5. Transaction Polling

Claude must implement:
	•	Polling for confirmations
	•	Visual UI to show pending → confirmed → final

Never assume immediate finality.

⸻

🧪 TESTING REQUIREMENTS

Claude must ensure:
	•	Unit tests for controllers, services, middleware
	•	Integration tests for transaction flows
	•	Mocks for provider interactions

Testing cannot rely on real RPC providers.

⸻

📝 API DOCUMENTATION

Claude must generate Swagger/OpenAPI docs with:
	•	Examples
	•	Error response schemas
	•	Versioning (/api/v1)

Swagger must be served at /docs.

⸻

🔐 SECURITY REQUIREMENTS

Claude must enforce:
	•	Strict CORS rules (specific allowed origins only)
	•	Per-endpoint rate limiting
	•	Request ID logging
	•	Replace console.log with Winston/Pino

All logs must include timestamp + request ID.

⸻

✔️ FINAL INSTRUCTIONS FOR CLAUDE

When writing or modifying code:

Claude MUST:
	•	Follow the priority list strictly.
	•	Apply middleware correctly.
	•	Enforce security around private keys.
	•	Maintain consistent error format.
	•	Use provider caching.
	•	Add request timeouts.
	•	Improve frontend UX as described.
	•	Add Swagger documentation when touching API routes.

Claude MUST NOT:
	•	Allow raw private keys in request bodies.
	•	Introduce new routes without versioning.
	•	Recreate providers inside request handlers.
	•	Return inconsistent error structures.
	•	Leave middleware unused.
