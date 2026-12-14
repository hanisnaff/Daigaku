-- Allow the document formats accepted by the Notes upload UI.
-- This changes bucket metadata only; it does not make the bucket public.
UPDATE storage.buckets
SET allowed_mime_types = (
  SELECT ARRAY(
    SELECT DISTINCT mime_type
    FROM unnest(
      COALESCE(allowed_mime_types, ARRAY[]::text[])
      || ARRAY[
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      ]::text[]
    ) AS allowed_mime(mime_type)
    ORDER BY mime_type
  )
)
WHERE id = 'daigaku-private';
