-- ============================================================================
-- SCRIPTS SQL POUR REVUE CTO — DONNÉES DE RÉFÉRENCE (SEED DATA) PHASE C
-- ============================================================================
-- À exécuter APRÈS 01-create-tables-phase-c.sql sur instance DEV isolée
-- ============================================================================

-- ------------------------------------------------------------
-- 1. GOUVERNANCE — POSTES DE RÉFÉRENCE
-- ------------------------------------------------------------

INSERT INTO governance_positions (school_id, code, name, department, description, is_active) VALUES
    ('SCHOOL_ID_PLACEHOLDER', 'director_general', 'Directeur Général', 'Direction', 'Responsable global de l\'établissement', true),
    ('SCHOOL_ID_PLACEHOLDER', 'director_academic', 'Directeur des Études', 'Pédagogie', 'Supervision pédagogique', true),
    ('SCHOOL_ID_PLACEHOLDER', 'director_admin', 'Directeur Administratif', 'Administration', 'Gestion administrative et RH', true),
    ('SCHOOL_ID_PLACEHOLDER', 'accountant', 'Comptable', 'Finance', 'Comptabilité et trésorerie', true),
    ('SCHOOL_ID_PLACEHOLDER', 'cashier', 'Caissier', 'Finance', 'Encaissements et caisse', true),
    ('SCHOOL_ID_PLACEHOLDER', 'teacher', 'Enseignant', 'Pédagogie', 'Enseignement en classe', true),
    ('SCHOOL_ID_PLACEHOLDER', 'librarian', 'Bibliothécaire', 'Logistique', 'Gestion CDI', true),
    ('SCHOOL_ID_PLACEHOLDER', 'nurse', 'Infirmier(ère)', 'Santé', 'Infirmerie scolaire', true),
    ('SCHOOL_ID_PLACEHOLDER', 'hr_manager', 'Gestionnaire RH', 'RH', 'Gestion ressources humaines', true),
    ('SCHOOL_ID_PLACEHOLDER', 'it_manager', 'Responsable IT', 'Informatique', 'Infrastructure et support', true)
ON CONFLICT (school_id, code) DO NOTHING;

-- ------------------------------------------------------------
-- 2. GOUVERNANCE — LIGNES HIÉRARCHIQUES
-- ------------------------------------------------------------

INSERT INTO governance_reporting_lines (school_id, subordinate_position_id, superior_position_id, reporting_type)
SELECT
    gp1.school_id,
    gp1.id AS subordinate_position_id,
    gp2.id AS superior_position_id,
    'hierarchical' AS reporting_type
FROM governance_positions gp1
JOIN governance_positions gp2 ON gp2.code = CASE
    WHEN gp1.code IN ('director_academic', 'director_admin', 'accountant', 'cashier', 'teacher', 'librarian', 'nurse', 'hr_manager', 'it_manager')
    THEN 'director_general'
    WHEN gp1.code = 'cashier' THEN 'accountant'
    WHEN gp1.code = 'teacher' THEN 'director_academic'
    WHEN gp1.code IN ('librarian', 'nurse') THEN 'director_admin'
    ELSE NULL
END
WHERE gp1.school_id = 'SCHOOL_ID_PLACEHOLDER'
  AND gp1.code != 'director_general'
  AND gp2.code IS NOT NULL
ON CONFLICT DO NOTHING;

-- ------------------------------------------------------------
-- 3. LOGISTIQUE — SITES & BÂTIMENTS
-- ------------------------------------------------------------

INSERT INTO logistics_sites (school_id, name, code, type, address, is_active) VALUES
    ('SCHOOL_ID_PLACEHOLDER', 'Site Principal', 'MAIN', 'main', '123 Avenue Mohammed V, Casablanca', true),
    ('SCHOOL_ID_PLACEHOLDER', 'Annexe Primaire', 'ANNEX-P', 'annex', '45 Rue des Écoles, Casablanca', true),
    ('SCHOOL_ID_PLACEHOLDER', 'Complexe Sportif', 'SPORT', 'sports', '78 Boulevard des Sports, Casablanca', true),
    ('SCHOOL_ID_PLACEHOLDER', 'Bâtiment Administration', 'ADMIN', 'admin', '12 Place Administrative, Casablanca', true)
ON CONFLICT (school_id, code) DO NOTHING;

INSERT INTO logistics_buildings (school_id, site_id, name, code, floors, rooms_count, area_sqm, year_built, condition, is_active) VALUES
    ('SCHOOL_ID_PLACEHOLDER', (SELECT id FROM logistics_sites WHERE school_id = 'SCHOOL_ID_PLACEHOLDER' AND code = 'MAIN'), 'Bâtiment A - Secondaire', 'BLD-A', 3, 24, 3600, 2010, 'good', true),
    ('SCHOOL_ID_PLACEHOLDER', (SELECT id FROM logistics_sites WHERE school_id = 'SCHOOL_ID_PLACEHOLDER' AND code = 'MAIN'), 'Bâtiment B - Primaire', 'BLD-B', 2, 18, 2400, 2010, 'good', true),
    ('SCHOOL_ID_PLACEHOLDER', (SELECT id FROM logistics_sites WHERE school_id = 'SCHOOL_ID_PLACEHOLDER' AND code = 'MAIN'), 'Bâtiment C - Sciences', 'BLD-C', 2, 12, 1800, 2015, 'excellent', true),
    ('SCHOOL_ID_PLACEHOLDER', (SELECT id FROM logistics_sites WHERE school_id = 'SCHOOL_ID_PLACEHOLDER' AND code = 'MAIN'), 'Bâtiment D - Admin', 'BLD-D', 2, 10, 1200, 2010, 'fair', true),
    ('SCHOOL_ID_PLACEHOLDER', (SELECT id FROM logistics_sites WHERE school_id = 'SCHOOL_ID_PLACEHOLDER' AND code = 'ANNEX-P'), 'Annexe - Maternelle', 'ANN-M', 1, 8, 800, 2018, 'excellent', true),
    ('SCHOOL_ID_PLACEHOLDER', (SELECT id FROM logistics_sites WHERE school_id = 'SCHOOL_ID_PLACEHOLDER' AND code = 'ANNEX-P'), 'Annexe - Élémentaire', 'ANN-E', 2, 12, 1200, 2018, 'excellent', true),
    ('SCHOOL_ID_PLACEHOLDER', (SELECT id FROM logistics_sites WHERE school_id = 'SCHOOL_ID_PLACEHOLDER' AND code = 'SPORT'), 'Gymnase', 'GYM', 1, 4, 1200, 2012, 'good', true),
    ('SCHOOL_ID_PLACEHOLDER', (SELECT id FROM logistics_sites WHERE school_id = 'SCHOOL_ID_PLACEHOLDER' AND code = 'SPORT'), 'Vestiaires', 'VEST', 1, 6, 400, 2012, 'fair', true)
ON CONFLICT (school_id, code) DO NOTHING;

-- ------------------------------------------------------------
-- 4. PÉDAGOGIE — MATIÈRES DE RÉFÉRENCE
-- ------------------------------------------------------------

INSERT INTO academics_subjects (school_id, code, name, category, coefficient, hours_per_week, is_active) VALUES
    ('SCHOOL_ID_PLACEHOLDER', 'MATH', 'Mathématiques', 'Sciences exactes', 5, 6, true),
    ('SCHOOL_ID_PLACEHOLDER', 'PHYS', 'Physique-Chimie', 'Sciences exactes', 4, 4, true),
    ('SCHOOL_ID_PLACEHOLDER', 'SVT', 'Sciences de la Vie et de la Terre', 'Sciences exactes', 3, 3, true),
    ('SCHOOL_ID_PLACEHOLDER', 'FR', 'Français', 'Langues', 5, 5, true),
    ('SCHOOL_ID_PLACEHOLDER', 'AR', 'Arabe', 'Langues', 4, 4, true),
    ('SCHOOL_ID_PLACEHOLDER', 'EN', 'Anglais', 'Langues', 3, 3, true),
    ('SCHOOL_ID_PLACEHOLDER', 'HG', 'Histoire-Géographie', 'Sciences humaines', 3, 3, true),
    ('SCHOOL_ID_PLACEHOLDER', 'PHIL', 'Philosophie', 'Sciences humaines', 2, 2, true),
    ('SCHOOL_ID_PLACEHOLDER', 'EPS', 'Éducation Physique', 'Sport', 2, 2, true),
    ('SCHOOL_ID_PLACEHOLDER', 'ART', 'Arts Plastiques', 'Artistique', 1, 1, true)
ON CONFLICT (school_id, code) DO NOTHING;

-- ------------------------------------------------------------
-- 5. FINANCE — PLAN COMPTABLE (BASE OHADA/MAROC)
-- ------------------------------------------------------------

INSERT INTO finance_chart_of_accounts (school_id, code, name, type, parent_code, is_active) VALUES
    -- ACTIFS
    ('SCHOOL_ID_PLACEHOLDER', '1000', 'Actifs', 'asset', NULL, true),
    ('SCHOOL_ID_PLACEHOLDER', '1100', 'Trésorerie', 'asset', '1000', true),
    ('SCHOOL_ID_PLACEHOLDER', '1110', 'Caisse', 'asset', '1100', true),
    ('SCHOOL_ID_PLACEHOLDER', '1120', 'Banque - Compte courant', 'asset', '1100', true),
    ('SCHOOL_ID_PLACEHOLDER', '1200', 'Créances clients', 'asset', '1000', true),
    ('SCHOOL_ID_PLACEHOLDER', '1210', 'Élèves - Factures émises', 'asset', '1200', true),
    ('SCHOOL_ID_PLACEHOLDER', '1220', 'Fournisseurs - Avoirs à recevoir', 'asset', '1200', true),
    -- PASSIFS
    ('SCHOOL_ID_PLACEHOLDER', '2000', 'Passifs', 'liability', NULL, true),
    ('SCHOOL_ID_PLACEHOLDER', '2100', 'Dettes fournisseurs', 'liability', '2000', true),
    ('SCHOOL_ID_PLACEHOLDER', '2200', 'Dettes fiscales et sociales', 'liability', '2000', true),
    -- CAPITAUX PROPRES
    ('SCHOOL_ID_PLACEHOLDER', '3000', 'Capitaux propres', 'equity', NULL, true),
    ('SCHOOL_ID_PLACEHOLDER', '3100', 'Capital social', 'equity', '3000', true),
    ('SCHOOL_ID_PLACEHOLDER', '3200', 'Réserves et report à nouveau', 'equity', '3000', true),
    -- PRODUITS
    ('SCHOOL_ID_PLACEHOLDER', '4000', 'Produits', 'revenue', NULL, true),
    ('SCHOOL_ID_PLACEHOLDER', '4100', 'Produits scolaires', 'revenue', '4000', true),
    ('SCHOOL_ID_PLACEHOLDER', '4110', 'Frais de scolarité', 'revenue', '4100', true),
    ('SCHOOL_ID_PLACEHOLDER', '4120', 'Frais de cantine', 'revenue', '4100', true),
    ('SCHOOL_ID_PLACEHOLDER', '4130', 'Frais de transport', 'revenue', '4100', true),
    -- CHARGES
    ('SCHOOL_ID_PLACEHOLDER', '5000', 'Charges', 'expense', NULL, true),
    ('SCHOOL_ID_PLACEHOLDER', '5100', 'Charges de personnel', 'expense', '5000', true),
    ('SCHOOL_ID_PLACEHOLDER', '5200', 'Charges de fonctionnement', 'expense', '5000', true),
    ('SCHOOL_ID_PLACEHOLDER', '5300', 'Amortissements', 'expense', '5000', true)
ON CONFLICT (school_id, code) DO NOTHING;

-- ------------------------------------------------------------
-- 6. FINANCE — EXERCICE COMPTABLE
-- ------------------------------------------------------------

INSERT INTO finance_fiscal_years (school_id, name, start_date, end_date, status, is_current) VALUES
    ('SCHOOL_ID_PLACEHOLDER', 'Exercice 2026-2027', '2026-09-01', '2027-08-31', 'open', true),
    ('SCHOOL_ID_PLACEHOLDER', 'Exercice 2025-2026', '2025-09-01', '2026-08-31', 'closed', false),
    ('SCHOOL_ID_PLACEHOLDER', 'Exercice 2024-2025', '2024-09-01', '2025-08-31', 'locked', false)
ON CONFLICT (school_id, name) DO NOTHING;

-- ------------------------------------------------------------
-- 7. FINANCE — BUDGETS
-- ------------------------------------------------------------

INSERT INTO finance_budgets (school_id, name, code, fiscal_year_id, category, allocated_amount, committed_amount, spent_amount, status, manager_id) VALUES
    ('SCHOOL_ID_PLACEHOLDER', 'Fonctionnement général', 'BUD-FUNC-2026', (SELECT id FROM finance_fiscal_years WHERE school_id = 'SCHOOL_ID_PLACEHOLDER' AND is_current = true), 'Fonctionnement', 850000, 420000, 310000, 'active', NULL),
    ('SCHOOL_ID_PLACEHOLDER', 'Investissements pédagogiques', 'BUD-PED-2026', (SELECT id FROM finance_fiscal_years WHERE school_id = 'SCHOOL_ID_PLACEHOLDER' AND is_current = true), 'Pédagogie', 450000, 380000, 120000, 'active', NULL),
    ('SCHOOL_ID_PLACEHOLDER', 'Équipements informatiques', 'BUD-IT-2026', (SELECT id FROM finance_fiscal_years WHERE school_id = 'SCHOOL_ID_PLACEHOLDER' AND is_current = true), 'Informatique', 300000, 290000, 285000, 'overrun', NULL),
    ('SCHOOL_ID_PLACEHOLDER', 'Maintenance bâtiments', 'BUD-MAINT-2026', (SELECT id FROM finance_fiscal_years WHERE school_id = 'SCHOOL_ID_PLACEHOLDER' AND is_current = true), 'Maintenance', 200000, 80000, 45000, 'active', NULL),
    ('SCHOOL_ID_PLACEHOLDER', 'Fournitures bureau', 'BUD-OFFICE-2026', (SELECT id FROM finance_fiscal_years WHERE school_id = 'SCHOOL_ID_PLACEHOLDER' AND is_current = true), 'Fournitures', 120000, 65000, 58000, 'active', NULL),
    ('SCHOOL_ID_PLACEHOLDER', 'Formation continue', 'BUD-TRAIN-2026', (SELECT id FROM finance_fiscal_years WHERE school_id = 'SCHOOL_ID_PLACEHOLDER' AND is_current = true), 'Formation', 80000, 25000, 18000, 'active', NULL)
ON CONFLICT (school_id, code) DO NOTHING;

-- ------------------------------------------------------------
-- 8. FINANCE — FOURNISSEURS
-- ------------------------------------------------------------

INSERT INTO finance_suppliers (school_id, name, code, category, contact_name, email, phone, payment_terms, rating, is_active) VALUES
    ('SCHOOL_ID_PLACEHOLDER', 'Papeterie El Maarif', 'SUP-001', 'Fournitures bureau', 'M. Alami', 'contact@papeterie-elm.ma', '05 22 12 34 56', '30 jours fin de mois', 4.5, true),
    ('SCHOOL_ID_PLACEHOLDER', 'InfoTech Distribution', 'SUP-002', 'Informatique', 'Mme Benani', 'achats@infotech.ma', '05 22 98 76 54', '45 jours', 4.2, true),
    ('SCHOOL_ID_PLACEHOLDER', 'Matériel Pédagogique SA', 'SUP-003', 'Équipements pédagogiques', 'M. Cherkaoui', 'commercial@matped.ma', '05 22 45 67 89', '30 jours', 4.7, true),
    ('SCHOOL_ID_PLACEHOLDER', 'BTP Maintenance', 'SUP-004', 'Maintenance bâtiments', 'M. Doukkali', 'devis@btp-maint.ma', '05 22 33 44 55', '60 jours', 3.8, true),
    ('SCHOOL_ID_PLACEHOLDER', 'Formation Pro', 'SUP-005', 'Formation', 'Mme El Fassi', 'contact@formpro.ma', '05 22 11 22 33', 'À réception facture', 4.3, true)
ON CONFLICT (school_id, code) DO NOTHING;

-- ------------------------------------------------------------
-- 9. RH — QUALIFICATIONS
-- ------------------------------------------------------------

INSERT INTO hr_qualifications (school_id, code, name, category, level, issuing_body, validity_months, required_for_roles, is_active) VALUES
    ('SCHOOL_ID_PLACEHOLDER', 'DIP-CAPES', 'CAPES Mathématiques', 'diploma', 'Master', 'Éducation Nationale', NULL, ARRAY['teacher'], true),
    ('SCHOOL_ID_PLACEHOLDER', 'DIP-CAPES-PHYS', 'CAPES Physique-Chimie', 'diploma', 'Master', 'Éducation Nationale', NULL, ARRAY['teacher'], true),
    ('SCHOOL_ID_PLACEHOLDER', 'DIP-AGREG', 'Agrégation Mathématiques', 'diploma', 'Master', 'Éducation Nationale', NULL, ARRAY['teacher'], true),
    ('SCHOOL_ID_PLACEHOLDER', 'CERT-PED', 'Certificat Pédagogique', 'certification', 'Licence', 'Ministère Formation', 60, ARRAY['teacher'], true),
    ('SCHOOL_ID_PLACEHOLDER', 'CERT-PSC1', 'Premiers Secours (PSC1)', 'certification', 'Niveau 1', 'Croix Rouge', 36, ARRAY['teacher', 'supervisor', 'admin_staff'], true),
    ('SCHOOL_ID_PLACEHOLDER', 'LIC-TEACH', 'Licence d\'enseignement', 'license', 'National', 'Académie', 12, ARRAY['teacher_contract'], true),
    ('SCHOOL_ID_PLACEHOLDER', 'FORM-HACCP', 'Formation HACCP', 'training', 'Niveau 2', 'Organisme agréé', 24, ARRAY['canteen_staff', 'intendant'], true),
    ('SCHOOL_ID_PLACEHOLDER', 'COMP-CLASS', 'Gestion de classe', 'competency', 'Avancé', 'Interne', NULL, ARRAY['teacher', 'deputy_director'], true),
    ('SCHOOL_ID_PLACEHOLDER', 'COMP-DIGITAL', 'Outils numériques pédagogiques', 'competency', 'Intermédiaire', 'Interne', NULL, ARRAY['teacher'], true),
    ('SCHOOL_ID_PLACEHOLDER', 'DIP-PHD', 'Doctorat (PhD)', 'diploma', 'Doctorat', 'Université', NULL, ARRAY['research_teacher', 'academic_director'], true)
ON CONFLICT (school_id, code) DO NOTHING;

-- ------------------------------------------------------------
-- 10. RH — ÉLÉMENTS DE PAIE (MAROC)
-- ------------------------------------------------------------

INSERT INTO hr_payroll_elements (school_id, code, name, category, type, base_code, rate, amount, is_active, description) VALUES
    -- BASE
    ('SCHOOL_ID_PLACEHOLDER', 'BASE', 'Salaire de base', 'base', 'fixed', NULL, NULL, 0, true, 'Salaire indiciaire selon grade/échelon'),
    -- PRIMES / INDEMNITÉS
    ('SCHOOL_ID_PLACEHOLDER', 'IND-RES', 'Indemnité de résidence', 'allowance', 'percentage', 'BASE', 3, NULL, true, '3% du salaire de base (zone 1)'),
    ('SCHOOL_ID_PLACEHOLDER', 'SUP-FAM', 'Supplément familial', 'allowance', 'fixed', NULL, NULL, 200, true, 'Par enfant à charge (plafond 3)'),
    ('SCHOOL_ID_PLACEHOLDER', 'PRIME-ANC', 'Prime d\'ancienneté', 'allowance', 'percentage', 'BASE', 1, NULL, true, '1% par an d\'ancienneté (max 25%)'),
    ('SCHOOL_ID_PLACEHOLDER', 'PRIME-REND', 'Prime de rendement', 'allowance', 'variable', NULL, NULL, NULL, true, 'Selon évaluation annuelle (0-15%)'),
    ('SCHOOL_ID_PLACEHOLDER', 'HEURES-SUP', 'Heures supplémentaires', 'allowance', 'variable', NULL, NULL, NULL, true, 'Majoration 25% puis 50%'),
    -- COTISATIONS SOCIALES (PART SALARIALE)
    ('SCHOOL_ID_PLACEHOLDER', 'CNSS', 'Cotisation CNSS', 'social', 'percentage', 'GROSS', 4.48, NULL, true, 'Part salariale CNSS (plafond 6 000 MAD)'),
    ('SCHOOL_ID_PLACEHOLDER', 'AMO', 'Assurance Maladie (AMO)', 'social', 'percentage', 'GROSS', 2.26, NULL, true, 'Part salariale AMO'),
    ('SCHOOL_ID_PLACEHOLDER', 'RETRAITE', 'Cotisation Retraite (CIMR/RCAR)', 'social', 'percentage', 'GROSS', 10, NULL, true, 'Part salariale régime retraite'),
    -- IMPÔTS
    ('SCHOOL_ID_PLACEHOLDER', 'IR', 'Impôt sur le Revenu', 'tax', 'percentage', 'NET_TAXABLE', 0, NULL, true, 'Barème progressif selon tranches'),
    -- AUTRES
    ('SCHOOL_ID_PLACEHOLDER', 'MUTUELLE', 'Mutuelle', 'social', 'fixed', NULL, NULL, 150, true, 'Cotisation mutuelle (optionnel)'),
    ('SCHOOL_ID_PLACEHOLDER', 'SYNDICAT', 'Syndicat', 'deduction', 'percentage', 'GROSS', 1, NULL, true, 'Cotisation syndicale (si adhérent)')
ON CONFLICT (school_id, code) DO NOTHING;

-- ------------------------------------------------------------
-- 11. LOGISTIQUE — STOCK MÉDICAMENTS
-- ------------------------------------------------------------

INSERT INTO logistics_medication_stock (school_id, name, category, current_stock, min_stock, max_stock, unit, expiry_date, batch_number, location, is_controlled, prescription_required) VALUES
    ('SCHOOL_ID_PLACEHOLDER', 'Paracétamol 500mg', 'analgesic', 120, 50, 200, 'comprimés', '2027-12-31', 'PAR-2026-045', 'Armoire A1', false, false),
    ('SCHOOL_ID_PLACEHOLDER', 'Ibuprofène 200mg', 'analgesic', 80, 30, 150, 'comprimés', '2027-06-30', 'IBU-2026-032', 'Armoire A1', false, false),
    ('SCHOOL_ID_PLACEHOLDER', 'Ventoline 100µg', 'emergency', 15, 10, 30, 'inhalateurs', '2027-03-31', 'VEN-2026-018', 'Armoire Urgences', false, true),
    ('SCHOOL_ID_PLACEHOLDER', 'Bétadine solution', 'antiseptic', 8, 5, 20, 'flacons 100ml', '2026-12-31', 'BET-2026-012', 'Armoire A2', false, false),
    ('SCHOOL_ID_PLACEHOLDER', 'Compresses stériles', 'bandage', 45, 20, 100, 'sachets 10', '2028-12-31', 'COM-2026-067', 'Armoire A2', false, false),
    ('SCHOOL_ID_PLACEHOLDER', 'Pansements adhésifs', 'bandage', 35, 20, 80, 'boîtes 20', '2028-06-30', 'PAN-2026-045', 'Armoire A2', false, false),
    ('SCHOOL_ID_PLACEHOLDER', 'Glucose oral 15g', 'emergency', 25, 15, 50, 'sachets', '2027-09-30', 'GLU-2026-023', 'Armoire Urgences', false, false),
    ('SCHOOL_ID_PLACEHOLDER', 'Midazolam buccal 10mg', 'emergency', 5, 3, 10, 'seringues', '2026-11-30', 'MID-2026-005', 'Armoire Sécurisée', true, true)
ON CONFLICT DO NOTHING;

-- ------------------------------------------------------------
-- 12. GOUVERNANCE — CLASSIFICATION DONNÉES (RGPD)
-- ------------------------------------------------------------

INSERT INTO privacy_data_classifications (school_id, name, level, description, examples, handling_requirements, retention_ref, is_active) VALUES
    ('SCHOOL_ID_PLACEHOLDER', 'Données publiques', 'public', 'Information destinées à être accessibles par tous', ARRAY['Site web public', 'Brochures', 'Communiqués de presse', 'Calendrier scolaire public'], ARRAY['Aucune restriction', 'Peut être publiée librement'], 'ret-6', true),
    ('SCHOOL_ID_PLACEHOLDER', 'Données internes', 'internal', 'Information pour usage interne uniquement', ARRAY['Memos internes', 'Procédures', 'Listes de diffusion staff', 'Plannings internes'], ARRAY['Accès personnel autorisé seulement', 'Non partageable externement'], 'ret-6', true),
    ('SCHOOL_ID_PLACEHOLDER', 'Données confidentielles', 'confidential', 'Information sensible nécessitant protection renforcée', ARRAY['Dossiers élèves', 'Notes', 'Factures', 'Contrats', 'Données RH'], ARRAY['Accès selon besoin (need-to-know)', 'Chiffrement au repos', 'Journalisation accès', 'Formation personnel'], 'ret-1,ret-2,ret-3,ret-4', true),
    ('SCHOOL_ID_PLACEHOLDER', 'Données restreintes (secret médical, biométrique)', 'restricted', 'Information hautement sensible - protection maximale', ARRAY['Dossiers médicaux (PAI)', 'Données biométriques', 'Données judiciaire', 'Secrets industriels'], ARRAY['Accès nominatif strict', 'Chiffrement bout-en-bout', 'Double authentification', 'Audit trail complet', 'DPO notification'], 'ret-7', true)
ON CONFLICT DO NOTHING;

-- ------------------------------------------------------------
-- 13. GOUVERNANCE — DROITS PERSONNES (RGPD CHAPITRE 3)
-- ------------------------------------------------------------

INSERT INTO privacy_data_subject_rights (school_id, right_type, description, legal_basis, applicable_to, exceptions, response_timeframe, is_implemented, implementation_notes) VALUES
    ('SCHOOL_ID_PLACEHOLDER', 'access', 'Droit d\'accès aux données personnelles', 'RGPD Art. 15', ARRAY['Élèves', 'Parents', 'Personnel', 'Anciens élèves'], ARRAY['Données tierces', 'Secret des affaires', 'Sécurité nationale'], '1 mois (prorogeable 2 mois)', true, 'Formulaire en ligne + portail parent/élève + procédure secrétariat'),
    ('SCHOOL_ID_PLACEHOLDER', 'rectification', 'Droit de rectification des données inexactes', 'RGPD Art. 16', ARRAY['Tous'], ARRAY['Données historiques verrouillées', 'Preuves légales'], '1 mois', true, 'Correction via portail ou demande secrétariat/DPO'),
    ('SCHOOL_ID_PLACEHOLDER', 'erasure', 'Droit à l\'effacement (droit à l\'oubli)', 'RGPD Art. 17', ARRAY['Tous'], ARRAY['Obligation légale conservation', 'Exercice droits légaux', 'Intérêt public'], '1 mois', true, 'Vérification exceptions par DPO avant suppression'),
    ('SCHOOL_ID_PLACEHOLDER', 'portability', 'Droit à la portabilité des données', 'RGPD Art. 20', ARRAY['Élèves', 'Personnel'], ARRAY['Données non automatisées', 'Traitement intérêt public'], '1 mois', true, 'Export JSON/CSV structuré via portail ou DPO'),
    ('SCHOOL_ID_PLACEHOLDER', 'restriction', 'Droit à la limitation du traitement', 'RGPD Art. 18', ARRAY['Tous'], ARRAY['Traitement nécessaire droits tiers', 'Intérêt public majeur'], '1 mois', true, 'Marquage "restreint" en base - exclusion traitements non essentiels'),
    ('SCHOOL_ID_PLACEHOLDER', 'objection', 'Droit d\'opposition au traitement', 'RGPD Art. 21', ARRAY['Tous'], ARRAY['Motifs légitimes impérieux', 'Droits légaux'], '1 mois', true, 'Opt-out listes diffusion, profilage, marketing direct'),
    ('SCHOOL_ID_PLACEHOLDER', 'automated_decision', 'Droit de ne pas faire l\'objet d\'une décision automatisée', 'RGPD Art. 22', ARRAY['Élèves (orientation)', 'Personnel (évaluation)'], ARRAY['Contractuel', 'Autorisé loi', 'Consentement explicite'], '1 mois', true, 'Révision humaine systématique décisions algorithmiques (ex: affectation classes)')
ON CONFLICT (school_id, right_type) DO NOTHING;

-- ------------------------------------------------------------
-- 14. GROUPE — POLITIQUES COMMUNES
-- ------------------------------------------------------------

INSERT INTO group_policies (code, name, category, description, version, status, applicable_schools, created_by) VALUES
    ('POL-HR-001', 'Politique de recrutement', 'RH', 'Procédures standardisées de recrutement pour tous les établissements du groupe', '2.1', 'active', ARRAY[]::UUID[], NULL),
    ('POL-FIN-001', 'Politique achats et dépenses', 'Finance', 'Seuils de validation, fournisseurs référencés, processus achats', '1.5', 'active', ARRAY[]::UUID[], NULL),
    ('POL-PED-001', 'Programmes et évaluations communs', 'Pédagogie', 'Référentiels communs, examens harmonisés, progression type', '3.0', 'active', ARRAY[]::UUID[], NULL),
    ('POL-SEC-001', 'Politique sécurité et protection données', 'Sécurité', 'RGPD, habilitations, continuité, gestion incidents', '1.2', 'active', ARRAY[]::UUID[], NULL),
    ('POL-COM-001', 'Charte communication groupe', 'Communication', 'Identité visuelle, ton, canaux officiels, gestion crise', '1.0', 'draft', ARRAY[]::UUID[], NULL)
ON CONFLICT (code) DO NOTHING;

-- ------------------------------------------------------------
-- FIN DES DONNÉES DE RÉFÉRENCE
-- ============================================================================