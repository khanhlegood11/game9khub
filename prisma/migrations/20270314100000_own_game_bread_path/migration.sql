-- 8 Chặng Đường Bánh Thánh (g9k-bread-path, docs/nghiep-vu/167): điểm cao hơn là tốt hơn. Chỉ thêm hàng.
INSERT INTO "GameCuration" ("gameSlug", "shelf", "ageRating", "primarySkill", "secondarySkill", "scoreOrder", "hasResultSdk")
VALUES ('g9k-bread-path', 'SHELF', 'ALL', 'REFLEX', 'LOGIC', 'DESC', true)
ON CONFLICT ("gameSlug") DO NOTHING;
