# 01 - Configuration Chromium (Playwright MCP)

## Mission SMS-RECETTE-027 — MadrassaOS SMS PRO

### A. Environnement vérifié

| Élément | Version | Preuve |
|---------|---------|--------|
| OpenCode CLI | v2.5.1 | `opencode --version` |
| Node.js | v26.15.0 | `node --version` |
| npm | 11.21.3 | `npm --version` |
| Playwright MCP | @playwright/mcp@0.0.87 | `npm view @playwright/mcp dist-tags` → latest: 0.0.87 |
| Playwright / Chromium | 1.66.0-alpha-2026-12-10 | `playwright install chromium` réussi |
| Navigateur système (secours) | Chrome 159.0.8154.59 | Détecté sur le poste |

### B. Configuration MCP sauvegardée et modifiée

**Sauvegarde effectuée avant modification :**
- `C:\Users\Admin\.config\opencode\opencode.json.bak-SMS-RECETTE-027-20261215-080040`

**Configuration finale active** (`C:\Users\Admin\.config\opencode\opencode.json`) :

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "playwright": {
        "type": "local",
        "command": [
          "npx",
          "-y",
          "@playwright/mcp@0.0.87",
          "--browser",
          "chromium",
          "--isolated",
          "--allowed-hosts",
          "*"
        ],
        "enabled": true
      }
    }
  }
}
```

- Version épinglée : `@playwright/mcp@0.0.87` (reproductibilité garantie)
- Navigateur : `chromium` (installé via `playwright install chromium`, binaire dans `C:\Users\Admin\AppData\Local\ms-playwright\chromium-1259`)
- Mode : headed (visible à l'écran), pas de headless
- Sessions isolées : `--isolated` (pas de persistance disque, profil en mémoire)
- Aucun autre connecteur MCP remplacé
- Dépendance Edge / port 9222 : non requise

### C. Preuve de fonctionnement — Ouverture de MadrassaOS

**URL testée :** `https://madrassaos.vercel.app/auth/login`

**Résultat :**
- Page chargée avec succès (HTTP 200)
- Titre : `MadrassaOS · Horizon`
- Snapshot d'accessibilité lu :
  - Lien "MadrassaOS" → `/`
  - Bouton langue "fr" (pressé), "ar", "en"
  - Heading "Connexion sécurisée"
  - Textbox "Adresse e-mail" (required, placeholder `nom@etablissement.ma`)
  - Textbox "Mot de passe" (required)
  - Bouton "Se connecter"
  - Alert : "Vérification MFA requise pour ce rôle sensible"
- Erreur console : 1 (favicon 404, mineure, non bloquante)

**Capture d'écran :** `recette-027/preuve-madrassaos-login.png` (full page, 222 Ko)

### D. Règle persistante ajoutée

Une règle a été ajoutée dans les instructions persistantes du projet : pour toute recette navigateur, Chromium via Playwright MCP est le navigateur obligatoire (visible, pas de headless, sessions isolées par rôle).

### E. Statut

**PASS** — Chromium est installé, configuré, et prouvé fonctionnel par une navigation réelle et une capture d'écran.
