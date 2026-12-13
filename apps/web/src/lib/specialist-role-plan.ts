// Proposed provisioning contract, NOT runtime grants. Service-specific permissions require RLS and action migration first.
export const SPECIALIST_ROLE_PLAN = [
 {code:'surveillant_general',read:['attendance.read','discipline.read','communication.read'],write:['attendance.manage','discipline.manage','communication.send'],blockedBy:['Separate recording from justification approval']},
 {code:'surveillant',read:['attendance.read'],write:['attendance.manage'],blockedBy:['attendance.manage currently also permits justification review; split before provisioning']},
 {code:'hr',read:['hr.read'],write:['hr.manage'],blockedBy:['Verify employee and leave RLS and approval separation']},
 {code:'communication',read:['communication.read'],write:['communication.send'],blockedBy:['Verify recipient scopes and task permissions']},
 {code:'librarian',read:['library.read'],write:['library.manage'],blockedBy:['New scoped permissions, page guards, actions and RLS']},
 {code:'transport_manager',read:['transport.read'],write:['transport.manage'],blockedBy:['New scoped permissions, page guards, actions and RLS']},
 {code:'canteen_manager',read:['canteen.read'],write:['canteen.manage'],blockedBy:['New scoped permissions, page guards, actions and RLS']},
 {code:'nurse',read:['health.read'],write:['health.manage'],blockedBy:['New confidential health scope, page guards, actions and RLS']},
] as const;
