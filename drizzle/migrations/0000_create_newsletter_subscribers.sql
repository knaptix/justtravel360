CREATE TABLE public.newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT newsletter_subscribers_email_format CHECK (
    email = lower(btrim(email))
    AND length(email) BETWEEN 6 AND 254
    AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  )
);
GRANT INSERT ON public.newsletter_subscribers TO anon;
GRANT ALL ON public.newsletter_subscribers TO service_role;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
CREATE UNIQUE INDEX newsletter_subscribers_email_unique ON public.newsletter_subscribers (lower(email));
CREATE POLICY "Visitors can subscribe with a valid email"
  ON public.newsletter_subscribers
  FOR INSERT
  TO anon
  WITH CHECK (
    email = lower(btrim(email))
    AND length(email) BETWEEN 6 AND 254
    AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  );