SELECT COUNT(*) AS dataset_count FROM (
SELECT d.id, d.robot_type, d.fps,
       'https://huggingface.co/datasets/' || d.id AS source
FROM datasets d
WHERE d.robot_type IN ('bi_so_follower', 'so100', 'so100_follower', 'so101_follower', 'so_follower')
  AND d.fps = 30
  AND EXISTS (
    SELECT 1 FROM cameras c
    WHERE c.dataset_id = d.id AND LOWER(c.camera) LIKE '%wrist%'
  )
ORDER BY d.id
);

SELECT d.id, d.robot_type, d.fps,
       'https://huggingface.co/datasets/' || d.id AS source
FROM datasets d
WHERE d.robot_type IN ('bi_so_follower', 'so100', 'so100_follower', 'so101_follower', 'so_follower')
  AND d.fps = 30
  AND EXISTS (
    SELECT 1 FROM cameras c
    WHERE c.dataset_id = d.id AND LOWER(c.camera) LIKE '%wrist%'
  )
ORDER BY d.id;
