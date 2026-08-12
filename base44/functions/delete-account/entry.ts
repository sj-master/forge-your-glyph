import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    // Clean up all user data
    try {
      await base44.asServiceRole.entities.Creation.deleteMany({ created_by_id: user.id });
    } catch (e) { console.log('Creation cleanup:', e.message); }

    try {
      await base44.asServiceRole.entities.FavoriteSymbol.deleteMany({ created_by_id: user.id });
    } catch (e) { console.log('FavoriteSymbol cleanup:', e.message); }

    try {
      await base44.asServiceRole.entities.UserProfile.deleteMany({ created_by_id: user.id });
    } catch (e) { console.log('UserProfile cleanup:', e.message); }

    // Attempt user account deletion
    try {
      await base44.asServiceRole.users.delete(user.id);
    } catch (e) {
      console.log('User delete attempt:', e.message);
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error('delete-account error:', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});