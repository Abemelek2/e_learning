# Environment Variables Setup Guide

This guide explains how to set up all the required environment variables for the e-learning platform using Supabase.

## Supabase Setup

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Create a new project:
   - Choose organization
   - Set project name
   - Set database password
   - Choose region closest to your users
   - Wait for project creation

3. Once created, go to Project Settings > Database to find your database URL:
```bash
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-ID].supabase.co:5432/postgres"
```

4. Go to Project Settings > API to get your API keys:
```bash
NEXT_PUBLIC_SUPABASE_URL="https://[YOUR-PROJECT-ID].supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
```

5. Enable Storage:
   - Go to Storage in Supabase Dashboard
   - Create a new bucket called 'course-content'
   - Set bucket public/private access as needed

## NextAuth Setup

1. Generate a secure secret key:
```bash
openssl rand -base64 32
```
2. Set up NextAuth variables:
```bash
NEXTAUTH_SECRET="paste-your-generated-secret-here"
NEXTAUTH_URL="http://localhost:3000"  # Change in production
```

## MUX Video Setup

1. Go to [MUX Dashboard](https://dashboard.mux.com)
2. Sign up or login to your account
3. Navigate to Settings > Access Tokens
4. Generate a new token pair with appropriate permissions
5. Configure MUX variables:
```bash
MUX_TOKEN_ID="your-mux-token"           # From generated token pair
MUX_TOKEN_SECRET="your-mux-secret"      # From generated token pair
```

## Local Development Setup

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Fill in all the values in your `.env` file:
```bash
# Supabase
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-ID].supabase.co:5432/postgres"
NEXT_PUBLIC_SUPABASE_URL="https://[YOUR-PROJECT-ID].supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"

# NextAuth
NEXTAUTH_SECRET="your-generated-secret"
NEXTAUTH_URL="http://localhost:3000"

# MUX Video
MUX_TOKEN_ID="your-mux-token"
MUX_TOKEN_SECRET="your-mux-secret"
```

## Setting up Supabase Authentication

1. Go to Authentication > Settings in Supabase Dashboard
2. Configure Email Authentication:
   - Enable Email signup
   - Set up SMTP settings if you want custom email templates
   - Configure password policy

3. Set up OAuth providers (optional):
   - Google
   - GitHub
   - etc.

## Setting up Supabase Storage

1. Create storage buckets:
```sql
-- Run in Supabase SQL editor
insert into storage.buckets (id, name, public) 
values ('course-content', 'course-content', false);

-- Set up storage policies
create policy "Authenticated users can upload course content"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'course-content');

create policy "Authenticated users can view course content"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'course-content');
```

## Security Notes

1. Never commit the `.env` file to version control
2. Keep your service role key secure - it has admin privileges
3. Use anon key for client-side operations only
4. Set up proper RLS (Row Level Security) policies in Supabase

## Production Considerations

1. Use proper production URLs for `NEXTAUTH_URL`
2. Set up proper Supabase RLS policies
3. Configure proper storage bucket policies
4. Enable monitoring and logging in Supabase
5. Set up database backups
6. Configure proper CORS settings

## Troubleshooting

If you encounter issues:

1. Verify all environment variables are set correctly
2. Check Supabase dashboard for service status
3. Verify RLS policies are configured correctly
4. Check storage bucket permissions
5. Verify NextAuth configuration
6. Check Supabase logs for errors

For more detailed setup instructions or troubleshooting:
- [Supabase Documentation](https://supabase.com/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [MUX Documentation](https://docs.mux.com)
- [Supabase Storage Guide](https://supabase.com/docs/guides/storage)
- [Supabase Auth Guide](https://supabase.com/docs/guides/auth)