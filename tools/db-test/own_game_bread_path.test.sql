DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM "GameCuration" WHERE "gameSlug" = 'g9k-bread-path' AND "hasResultSdk" AND "scoreOrder"::text = 'DESC') THEN
        RAISE EXCEPTION 'bread path: wrong or missing curation row';
    END IF;
END $$;
