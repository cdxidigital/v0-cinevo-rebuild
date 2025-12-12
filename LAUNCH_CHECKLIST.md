# CINEVO Beta Launch Checklist

## Pre-Launch Testing (24 Hours)

### Authentication Testing
- [ ] User signup flow works correctly
- [ ] Email verification sends and validates
- [ ] Password reset functionality works
- [ ] Login persists sessions properly
- [ ] Logout clears all sessions

### Media Import Testing
- [ ] Local file upload works
- [ ] Multiple file formats supported (MP4, MKV, AVI, MOV)
- [ ] Server connections (Jellyfin, Plex, Emby) sync properly
- [ ] Manual media entry creates entries
- [ ] Media metadata displays correctly

### Media Player Testing
- [ ] Video playback works smoothly
- [ ] Play/pause controls respond
- [ ] Seek bar works accurately
- [ ] Volume controls function
- [ ] Fullscreen mode activates
- [ ] Watch history saves position
- [ ] Resume playback from saved position

### Dashboard Testing
- [ ] Library displays all media
- [ ] Filtering by type (movies/series) works
- [ ] Favorites toggle functions
- [ ] Search functionality finds media
- [ ] Collections create and organize properly
- [ ] Tab navigation works smoothly

### Settings & Analytics
- [ ] Profile settings save changes
- [ ] Privacy settings toggle correctly
- [ ] Storage usage displays accurately
- [ ] Analytics data calculates correctly
- [ ] Recently watched updates in real-time

### Responsive Design
- [ ] Mobile layout adapts correctly
- [ ] Tablet interface displays properly
- [ ] Desktop UI renders as intended
- [ ] Touch controls work on mobile
- [ ] Navigation menu accessible on all devices

### Performance & Security
- [ ] Load times under 3 seconds
- [ ] No console errors
- [ ] RLS policies protect user data
- [ ] API endpoints require authentication
- [ ] File uploads validated server-side

## Deployment Steps

1. **Database Setup**
   \`\`\`bash
   # Run migration script
   psql $DATABASE_URL < scripts/001_create_cinevo_schema.sql
   \`\`\`

2. **Environment Variables**
   - Set `NEXT_PUBLIC_SUPABASE_URL`
   - Set `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Set `SUPABASE_SERVICE_ROLE_KEY`
   - Set `NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL` (dev only)

3. **Vercel Deployment**
   \`\`\`bash
   vercel deploy --prod
   \`\`\`

4. **CDN & Performance**
   - Enable automatic image optimization
   - Configure cache headers
   - Enable compression

5. **Monitoring**
   - Set up error tracking (Sentry)
   - Enable analytics
   - Monitor API performance

## Post-Launch (48 Hours)

- Monitor error logs
- Check user feedback
- Monitor database performance
- Verify all integrations working
- Check API response times

## Feature Flags for Future

- [ ] Advanced AI recommendations
- [ ] Subtitle management
- [ ] Multi-user household profiles
- [ ] Parental controls
- [ ] 4K streaming optimization
- [ ] Offline download support

## Known Limitations (Beta)

1. Subtitle support coming in v1.1
2. Limited to 500GB storage (expandable later)
3. Single device streaming only
4. No offline downloading yet
5. AI recommendations in development
