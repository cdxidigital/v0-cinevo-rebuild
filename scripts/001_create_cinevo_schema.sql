-- Create tables for CINEVO media platform

-- User profiles
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Media library
CREATE TABLE IF NOT EXISTS public.media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  media_type TEXT NOT NULL CHECK (media_type IN ('movie', 'series', 'episode')),
  genre TEXT,
  poster_url TEXT,
  backdrop_url TEXT,
  duration INTEGER, -- in minutes
  release_date DATE,
  imdb_rating NUMERIC,
  source_type TEXT NOT NULL CHECK (source_type IN ('local', 'streaming', 'torrent')), 
  source_url TEXT NOT NULL,
  file_path TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  is_favorite BOOLEAN DEFAULT FALSE,
  watch_status TEXT DEFAULT 'unwatched' CHECK (watch_status IN ('unwatched', 'watching', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Watch history
CREATE TABLE IF NOT EXISTS public.watch_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  media_id UUID NOT NULL REFERENCES public.media(id) ON DELETE CASCADE,
  current_time INTEGER DEFAULT 0, -- in seconds
  duration INTEGER,
  watched_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, media_id)
);

-- Collections/playlists
CREATE TABLE IF NOT EXISTS public.collections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  cover_image_url TEXT,
  is_public BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Collection items
CREATE TABLE IF NOT EXISTS public.collection_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_id UUID NOT NULL REFERENCES public.collections(id) ON DELETE CASCADE,
  media_id UUID NOT NULL REFERENCES public.media(id) ON DELETE CASCADE,
  position INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(collection_id, media_id)
);

-- Server connections (for importing from personal servers)
CREATE TABLE IF NOT EXISTS public.server_connections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  server_url TEXT NOT NULL,
  api_key TEXT,
  connection_type TEXT CHECK (connection_type IN ('jellyfin', 'plex', 'emby', 'local', 'custom')),
  is_active BOOLEAN DEFAULT TRUE,
  last_sync TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.watch_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collection_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.server_connections ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "profiles_select_own"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "profiles_insert_own"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "profiles_update_own"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "profiles_delete_own"
  ON public.profiles FOR DELETE
  USING (auth.uid() = id);

-- RLS Policies for media
CREATE POLICY "media_select_own"
  ON public.media FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "media_insert_own"
  ON public.media FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "media_update_own"
  ON public.media FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "media_delete_own"
  ON public.media FOR DELETE
  USING (auth.uid() = user_id);

-- RLS Policies for watch_history
CREATE POLICY "watch_history_select_own"
  ON public.watch_history FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "watch_history_insert_own"
  ON public.watch_history FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "watch_history_update_own"
  ON public.watch_history FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "watch_history_delete_own"
  ON public.watch_history FOR DELETE
  USING (auth.uid() = user_id);

-- RLS Policies for collections
CREATE POLICY "collections_select_own"
  ON public.collections FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "collections_insert_own"
  ON public.collections FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "collections_update_own"
  ON public.collections FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "collections_delete_own"
  ON public.collections FOR DELETE
  USING (auth.uid() = user_id);

-- RLS Policies for collection_items (through collections)
CREATE POLICY "collection_items_select_own"
  ON public.collection_items FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.collections 
    WHERE id = collection_id AND user_id = auth.uid()
  ));

CREATE POLICY "collection_items_insert_own"
  ON public.collection_items FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.collections 
    WHERE id = collection_id AND user_id = auth.uid()
  ));

CREATE POLICY "collection_items_delete_own"
  ON public.collection_items FOR DELETE
  USING (EXISTS (
    SELECT 1 FROM public.collections 
    WHERE id = collection_id AND user_id = auth.uid()
  ));

-- RLS Policies for server_connections
CREATE POLICY "server_connections_select_own"
  ON public.server_connections FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "server_connections_insert_own"
  ON public.server_connections FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "server_connections_update_own"
  ON public.server_connections FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "server_connections_delete_own"
  ON public.server_connections FOR DELETE
  USING (auth.uid() = user_id);

-- Profile trigger
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, username, display_name)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data ->> 'username', new.email),
    COALESCE(new.raw_user_meta_data ->> 'display_name', NULL)
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
