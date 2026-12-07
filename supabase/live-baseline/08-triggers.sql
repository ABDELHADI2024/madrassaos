-- Live catalog; review dependencies before restore.
CREATE TRIGGER v2_class_open_year BEFORE INSERT OR UPDATE ON classes FOR EACH ROW EXECUTE FUNCTION v2_class_open_year();
CREATE TRIGGER trg_update_invoice_status_on_invoice BEFORE INSERT OR UPDATE OF amount_due, due_date ON invoices FOR EACH ROW EXECUTE FUNCTION update_invoice_status_on_invoice();
CREATE TRIGGER trg_update_invoice_status AFTER INSERT OR UPDATE ON payments FOR EACH ROW EXECUTE FUNCTION update_invoice_status();
CREATE TRIGGER v3_branding_check_uploaded_logo BEFORE INSERT OR UPDATE OF draft ON school_branding FOR EACH ROW EXECUTE FUNCTION v3_branding_validate_logo();
CREATE TRIGGER trg_sync_student_active_status BEFORE INSERT OR UPDATE ON students FOR EACH ROW EXECUTE FUNCTION sync_student_active_status();
