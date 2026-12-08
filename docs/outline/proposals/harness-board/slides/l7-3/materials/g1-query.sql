SELECT COUNT(*) AS dataset_count
FROM datasets
WHERE LOWER(robot_type) LIKE '%g1%';

SELECT id, robot_type, 'https://' || 'huggingface.co' || '/datasets/' || id AS source
FROM datasets
WHERE LOWER(robot_type) LIKE '%g1%'
ORDER BY id;
