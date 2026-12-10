export type MobileRole = 'parent' | 'teacher' | 'student' | 'director' | 'staff';

export type MobileTabKey = 'home' | 'pedagogy' | 'messages' | 'finance' | 'context';

export type PedagogySubTab = 'grades' | 'homework' | 'timetable' | 'attendance';

export interface MobileSchool {
  id: string;
  name: string;
  commercial_name: string | null;
  primary_color: string | null;
  secondary_color: string | null;
  accent_color: string | null;
  logo_url: string | null;
  code: string | null;
  currency_code: string | null;
}

export interface MobileStudent {
  id: string;
  school_id: string;
  first_name: string;
  last_name: string;
  student_number: string | null;
  class_id: string | null;
  class_name: string | null;
}

export interface MobileUserContext {
  schools: MobileSchool[];
  rolesBySchool: Record<string, MobileRole[]>;
  studentsBySchool: Record<string, MobileStudent[]>;
  isPlatformAdmin: boolean;
}

export interface MobileGradeItem {
  id: string;
  evaluation_title: string;
  subject_name: string;
  score: number | null;
  max_score: number;
  special_status: 'numeric' | 'absent' | 'exempt' | 'not_entered';
  evaluation_status: string;
  comment: string | null;
  created_at: string;
}

export interface MobileHomeworkItem {
  id: string;
  title: string;
  instructions: string;
  due_at: string;
  subject_name: string;
  class_name: string;
  submission_status: 'pending' | 'submitted' | 'reviewed' | 'returned';
  teacher_feedback: string | null;
}

export interface MobileTimetableSlot {
  id: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  room: string | null;
  subject_name: string;
  class_name: string;
}

export interface MobileAttendanceItem {
  id: string;
  attendance_date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  late_minutes: number;
  note: string | null;
  justification_status: 'none' | 'pending' | 'accepted' | 'rejected';
  justification_reason: string | null;
}

export interface MobileMessageItem {
  id: string;
  sender_user_id: string;
  recipient_user_id: string | null;
  subject: string;
  body: string;
  is_announcement: boolean;
  read_at: string | null;
  created_at: string;
}

export interface MobileInvoiceItem {
  id: string;
  invoice_number: string;
  due_date: string;
  total_cents: number;
  paid_cents: number;
  status: string;
  student_id: string;
}

export interface MobileTeacherClass {
  id: string;
  name: string;
  level: string | null;
}

export interface MobileTeacherOverview {
  classes: MobileTeacherClass[];
  timetable: MobileTimetableSlot[];
  homework: MobileHomeworkItem[];
  attendanceCount: number;
}

export interface MobileNotificationPrefs {
  grades_enabled: boolean;
  attendance_enabled: boolean;
  homework_enabled: boolean;
  finance_enabled: boolean;
  messages_enabled: boolean;
  quiet_hours_start?: string | null;
  quiet_hours_end?: string | null;
}

export interface DeepLinkTarget {
  tab: MobileTabKey;
  subTab?: PedagogySubTab;
  schoolId?: string;
  studentId?: string;
}
