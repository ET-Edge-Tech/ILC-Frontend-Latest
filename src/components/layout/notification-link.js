// Where a bell notification takes the person. The portal writes each notification with a fixed title and a kind, so the
// page is worked out here, once, for the person's role. Returns null when there is no sensible page (the notification
// is then only marked as read).

const MEMBER = {
  'Welcome to ILC': '/dashboard',
  'Interest sent': '/events',
  'You are attending': '/events',
  'Photo not approved': '/events',
  'Photo approved': '/resources?section=glimpses',
  'An introduction': '/council',
  'Your relationship manager': '/dashboard',
  'Profile approved': '/dashboard',
  'Profile needs changes': '/profile',
  'Membership extended': '/profile',
};
const MEMBER_BY_TYPE = { meeting: '/meetings', event: '/events', broadcast: '/dashboard', spoc: '/dashboard', approval: '/dashboard', welcome: '/dashboard', general: '/dashboard' };

const SPOC = {
  'Signals need your attention': '/spoc/signals',
  'ET Edge interest': '/spoc/et-edge',
  'Photos to approve': '/spoc/photos',
  'New member assigned': '/spoc/members',
  'Members handed over to you': '/spoc/members',
  'Members handed over': '/spoc/members',
  Tomorrow: '/spoc/today',
};

const ADMIN = {
  'ET Edge interest': '/admin/et-edge',
  'Photos to approve': '/admin/photos',
  'Event booking': '/admin/events',
  'New member created': '/admin/members',
  'New admin created': '/admin/members',
  'New member approved': '/admin/members',
  'Member approved': '/admin/members',
  'Members approved': '/admin/members',
  'Bulk upload completed': '/admin/members',
  'SPOC assigned': '/admin/spocs',
  'Broadcast finished': '/admin/broadcast',
};

export function notificationLink(n, role) {
  const title = n.title ?? '';
  if (role === 'CEO') {
    // Meeting notices share one page; the other kinds have a sensible page by kind.
    return MEMBER[title] ?? MEMBER_BY_TYPE[n.type] ?? null;
  }
  if (role === 'SPOC') {
    if (SPOC[title]) return SPOC[title];
    if (n.type === 'tip' || n.type === 'ops' || title.startsWith('Reminder:') || title.startsWith('Tip:')) return '/spoc/today';
    return null;
  }
  if (role === 'ADMIN' || role === 'SUPER_ADMIN') {
    if (title.startsWith('Security:')) return role === 'SUPER_ADMIN' ? '/admin/audit-logs' : null;
    return ADMIN[title] ?? null;
  }
  return null;
}
